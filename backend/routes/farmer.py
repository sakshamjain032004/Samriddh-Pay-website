from fastapi import APIRouter, Request, HTTPException, Depends, Header, status
from datetime import datetime, timezone
import random
from typing import Optional
from backend.database import db
from backend.dependencies import require_role
from backend.models.transaction import PaymentRequest, PaymentTransaction
from backend.models.credit import CreditApplicationCreate, CreditApplication, CreditLimit
from backend.models.farmer import FarmerProfileCreate, FarmerProfile
from backend.models.enums import UserRole, TransactionStatus, ApplicationStatus
from backend.services.audit_service import log_audit_event
from backend.services.idempotency_service import check_idempotency, save_idempotency

router = APIRouter(prefix="/farmer", tags=["Farmer"])

def serialize_txn(t: dict) -> dict:
    raw_status = str(t.get("status", "Successful"))
    # Normalize for display
    status_str = "Successful" if raw_status.upper() in ("SUCCESS", "SUCCESSFUL") else ("Pending" if raw_status.upper() == "PENDING" else "Failed")
    return {
        "id": str(t.get("_id", t.get("transaction_id", ""))),
        "merchant_name": t.get("merchant_name"),
        "customer_name": t.get("customer_name"),
        "farmer_name": t.get("farmer_name"),
        "amount": t.get("amount"),
        "status": status_str,
        "category": t.get("category", "Agri Inputs"),
        "note": t.get("note"),
        "reference": t.get("reference") or t.get("reference_id") or "SP" + str(random.randint(10**9, 10**10 - 1)),
        "created_at": t.get("created_at"),
    }


@router.get("/summary")
async def farmer_summary(user: dict = Depends(require_role("farmer"))):
    user_id = str(user["_id"])
    # Check both collections for complete compatibility
    txns = await db.transactions.find({"farmer_id": user_id}).to_list(1000)
    if not txns:
        txns = await db.payment_transactions.find({"farmer_id": user_id}).to_list(1000)

    total = sum(t["amount"] for t in txns if str(t.get("status", "")).upper() in ("SUCCESS", "SUCCESSFUL"))
    successful = len([t for t in txns if str(t.get("status", "")).upper() in ("SUCCESS", "SUCCESSFUL")])
    pending = len([t for t in txns if str(t.get("status", "")).upper() == "PENDING"])
    merchants = len({t.get("merchant_name") for t in txns if t.get("merchant_name")})

    # Fetch credit limit
    limit_doc = await db.credit_limits.find_one({"farmer_id": user_id})
    available_limit = limit_doc.get("available_limit", 0.0) if limit_doc else 0.0

    return {
        "total_paid": round(total, 2),
        "successful": successful,
        "pending": pending,
        "saved_merchants": merchants,
        "available_credit_limit": available_limit,
        "pilot_mode": True
    }


@router.get("/payments")
async def farmer_payments(user: dict = Depends(require_role("farmer"))):
    user_id = str(user["_id"])
    txns = await db.transactions.find({"farmer_id": user_id}).sort("created_at", -1).to_list(200)
    if not txns:
        txns = await db.payment_transactions.find({"farmer_id": user_id}).sort("created_at", -1).to_list(200)

    return {"payments": [serialize_txn(t) for t in txns]}


@router.post("/pay")
async def farmer_pay(
    body: PaymentRequest,
    request: Request,
    user: dict = Depends(require_role("farmer")),
    x_idempotency_key: Optional[str] = Header(None)
):
    if body.amount <= 0:
        raise HTTPException(status_code=400, detail="Amount must be greater than zero / राशि शून्य से अधिक होनी चाहिए")

    idem_key = x_idempotency_key or body.idempotency_key
    if idem_key:
        cached = await check_idempotency(idem_key, "farmer_pay")
        if cached:
            return {"payment": cached, "idempotent_replay": True}

    now = datetime.now(timezone.utc)
    user_id = str(user["_id"])
    ref = "SP" + str(random.randint(10**9, 10**10 - 1))
    txn_id = f"TXN-SP-{now.strftime('%Y%m%d')}-{random.randint(100000, 999999)}"

    txn_doc = {
        "transaction_id": txn_id,
        "reference": ref,
        "reference_id": ref,
        "farmer_id": user_id,
        "farmer_name": user.get("name"),
        "merchant_name": body.merchant_name.strip(),
        "amount": round(body.amount, 2),
        "category": body.category or "Agri Inputs",
        "note": body.note,
        "status": "Successful",
        "idempotency_key": idem_key,
        "mode": "PILOT_SIMULATION",
        "created_at": now.isoformat(),
    }

    # Store in both domain collection and legacy collection for complete compatibility
    await db.payment_transactions.insert_one(txn_doc)
    legacy_res = await db.transactions.insert_one(dict(txn_doc))
    txn_doc["_id"] = legacy_res.inserted_id

    response_payload = serialize_txn(txn_doc)
    if idem_key:
        await save_idempotency(idem_key, "farmer_pay", response_payload)

    await log_audit_event("FARMER_PAYMENT_CREATED", user_id, "PaymentTransaction", txn_id, {
        "amount": body.amount, "merchant": body.merchant_name, "reference": ref
    }, request)

    return {"payment": response_payload}


@router.get("/profile")
async def get_farmer_profile(user: dict = Depends(require_role("farmer"))):
    user_id = str(user["_id"])
    profile = await db.farmer_profiles.find_one({"user_id": user_id})
    if not profile:
        # Create default
        prof = FarmerProfile(
            user_id=user_id,
            farmer_name=user.get("name", "Farmer"),
            mobile=user.get("mobile", "")
        )
        await db.farmer_profiles.insert_one(prof.model_dump())
        return prof.model_dump()
    return profile


@router.post("/profile")
async def update_farmer_profile(
    body: FarmerProfileCreate,
    user: dict = Depends(require_role("farmer")),
    request: Request = None
):
    user_id = str(user["_id"])
    update_data = body.model_dump()
    update_data["updated_at"] = datetime.now(timezone.utc).isoformat()

    await db.farmer_profiles.update_one({"user_id": user_id}, {"$set": update_data})
    await log_audit_event("FARMER_PROFILE_UPDATED", user_id, "FarmerProfile", user_id, {}, request)
    return {"ok": True, "message": "Profile updated successfully / प्रोफ़ाइल सफलतापूर्वक अपडेट की गई"}


@router.get("/credit-applications")
async def list_credit_applications(user: dict = Depends(require_role("farmer"))):
    user_id = str(user["_id"])
    apps = await db.credit_applications.find({"farmer_id": user_id}).sort("created_at", -1).to_list(100)
    return {
        "applications": [
            {
                "application_id": a.get("application_id"),
                "requested_amount": a.get("requested_amount"),
                "purpose": a.get("purpose"),
                "status": a.get("status"),
                "created_at": a.get("created_at")
            }
            for a in apps
        ]
    }


@router.post("/credit-applications")
async def submit_credit_application(
    body: CreditApplicationCreate,
    request: Request,
    user: dict = Depends(require_role("farmer"))
):
    user_id = str(user["_id"])
    app_obj = CreditApplication(
        farmer_id=user_id,
        user_id=user_id,
        requested_amount=body.requested_amount,
        purpose=body.purpose,
        tenure_months=body.tenure_months,
        status=ApplicationStatus.SUBMITTED
    )

    await db.credit_applications.insert_one(app_obj.model_dump())
    await log_audit_event("CREDIT_APPLICATION_SUBMITTED", user_id, "CreditApplication", app_obj.application_id, {
        "amount": body.requested_amount, "purpose": body.purpose
    }, request)

    return {
        "ok": True,
        "application_id": app_obj.application_id,
        "status": app_obj.status.value,
        "message": "Application submitted for pilot evaluation / आवेदन सफलतापूर्वक जमा किया गया"
    }


@router.get("/credit-limit")
async def get_credit_limit(user: dict = Depends(require_role("farmer"))):
    user_id = str(user["_id"])
    limit = await db.credit_limits.find_one({"farmer_id": user_id})
    if not limit:
        return {"approved_limit": 0.0, "available_limit": 0.0, "used_limit": 0.0}
    return {
        "approved_limit": limit.get("approved_limit", 0.0),
        "available_limit": limit.get("available_limit", 0.0),
        "used_limit": limit.get("used_limit", 0.0),
        "status": limit.get("status", "ACTIVE")
    }
