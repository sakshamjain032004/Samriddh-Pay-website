from fastapi import APIRouter, Request, HTTPException, Depends, Header, status
from datetime import datetime, timezone, timedelta
import random
from typing import Optional
from backend.database import db
from backend.dependencies import require_role
from backend.models.transaction import CollectionRequest, PaymentTransaction
from backend.models.merchant import MerchantProfileCreate, MerchantProfile
from backend.models.settlement import SettlementCreate, Settlement
from backend.models.enums import UserRole, TransactionStatus, SettlementStatus
from backend.services.audit_service import log_audit_event
from backend.services.idempotency_service import check_idempotency, save_idempotency

router = APIRouter(prefix="/merchant", tags=["Merchant"])

def serialize_txn(t: dict) -> dict:
    raw_status = str(t.get("status", "Successful"))
    status_str = "Successful" if raw_status.upper() in ("SUCCESS", "SUCCESSFUL") else ("Pending" if raw_status.upper() == "PENDING" else "Failed")
    return {
        "id": str(t.get("_id", t.get("transaction_id", ""))),
        "merchant_name": t.get("merchant_name"),
        "customer_name": t.get("customer_name"),
        "farmer_name": t.get("farmer_name"),
        "amount": t.get("amount"),
        "status": status_str,
        "category": t.get("category", "Produce Sale"),
        "note": t.get("note"),
        "reference": t.get("reference") or t.get("reference_id") or "SP" + str(random.randint(10**9, 10**10 - 1)),
        "created_at": t.get("created_at"),
    }


@router.get("/summary")
async def merchant_summary(user: dict = Depends(require_role("merchant"))):
    user_id = str(user["_id"])
    txns = await db.transactions.find({"merchant_id": user_id}).to_list(2000)
    if not txns:
        txns = await db.payment_transactions.find({"merchant_id": user_id}).to_list(2000)

    today = datetime.now(timezone.utc).date().isoformat()
    todays = sum(
        t["amount"] for t in txns
        if str(t.get("status", "")).upper() in ("SUCCESS", "SUCCESSFUL") and str(t.get("created_at", "")).startswith(today)
    )
    total_collection = sum(
        t["amount"] for t in txns
        if str(t.get("status", "")).upper() in ("SUCCESS", "SUCCESSFUL")
    )
    successful = len([t for t in txns if str(t.get("status", "")).upper() in ("SUCCESS", "SUCCESSFUL")])
    pending = len([t for t in txns if str(t.get("status", "")).upper() in ("PENDING", "FAILED")])

    return {
        "todays_collection": round(todays, 2),
        "total_collection": round(total_collection, 2),
        "total_transactions": len(txns),
        "successful": successful,
        "pending_failed": pending,
        "pilot_mode": True
    }


@router.get("/transactions")
async def merchant_transactions(user: dict = Depends(require_role("merchant"))):
    user_id = str(user["_id"])
    txns = await db.transactions.find({"merchant_id": user_id}).sort("created_at", -1).to_list(500)
    if not txns:
        txns = await db.payment_transactions.find({"merchant_id": user_id}).sort("created_at", -1).to_list(500)

    return {"transactions": [serialize_txn(t) for t in txns]}


@router.get("/activity")
async def merchant_activity(user: dict = Depends(require_role("merchant"))):
    user_id = str(user["_id"])
    txns = await db.transactions.find({"merchant_id": user_id}).to_list(2000)
    if not txns:
        txns = await db.payment_transactions.find({"merchant_id": user_id}).to_list(2000)

    days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    buckets = {d: 0.0 for d in days}
    for t in txns:
        if str(t.get("status", "")).upper() in ("SUCCESS", "SUCCESSFUL"):
            try:
                dt = datetime.fromisoformat(t["created_at"])
                buckets[days[dt.weekday()]] += float(t.get("amount", 0.0))
            except Exception:
                pass

    return {"activity": [{"day": d, "amount": round(buckets[d], 2)} for d in days]}


@router.post("/collect")
async def merchant_collect(
    body: CollectionRequest,
    request: Request,
    user: dict = Depends(require_role("merchant")),
    x_idempotency_key: Optional[str] = Header(None)
):
    if body.amount <= 0:
        raise HTTPException(status_code=400, detail="Amount must be greater than zero / राशि शून्य से अधिक होनी चाहिए")

    idem_key = x_idempotency_key or body.idempotency_key
    if idem_key:
        cached = await check_idempotency(idem_key, "merchant_collect")
        if cached:
            return {"transaction": cached, "idempotent_replay": True}

    now = datetime.now(timezone.utc)
    user_id = str(user["_id"])
    ref = "SP" + str(random.randint(10**9, 10**10 - 1))
    txn_id = f"TXN-SP-{now.strftime('%Y%m%d')}-{random.randint(100000, 999999)}"

    txn_doc = {
        "transaction_id": txn_id,
        "reference": ref,
        "reference_id": ref,
        "merchant_id": user_id,
        "merchant_name": user.get("business_name") or user.get("name"),
        "customer_name": body.customer_name.strip(),
        "amount": round(body.amount, 2),
        "category": body.category or "Produce Sale",
        "note": body.note,
        "status": "Successful",
        "idempotency_key": idem_key,
        "mode": "PILOT_SIMULATION",
        "created_at": now.isoformat(),
    }

    await db.payment_transactions.insert_one(txn_doc)
    legacy_res = await db.transactions.insert_one(dict(txn_doc))
    txn_doc["_id"] = legacy_res.inserted_id

    response_payload = serialize_txn(txn_doc)
    if idem_key:
        await save_idempotency(idem_key, "merchant_collect", response_payload)

    await log_audit_event("MERCHANT_COLLECTION_RECORDED", user_id, "PaymentTransaction", txn_id, {
        "amount": body.amount, "customer": body.customer_name, "reference": ref
    }, request)

    return {"transaction": response_payload}


@router.get("/profile")
async def get_merchant_profile(user: dict = Depends(require_role("merchant"))):
    user_id = str(user["_id"])
    profile = await db.merchant_profiles.find_one({"user_id": user_id})
    if not profile:
        prof = MerchantProfile(
            user_id=user_id,
            business_name=user.get("business_name") or f"{user.get('name', 'Merchant')}'s Agri Store",
            owner_name=user.get("name", "Merchant"),
            mobile=user.get("mobile", "")
        )
        await db.merchant_profiles.insert_one(prof.model_dump())
        return prof.model_dump()
    return profile


@router.get("/settlements")
async def get_settlements(user: dict = Depends(require_role("merchant"))):
    user_id = str(user["_id"])
    records = await db.settlements.find({"merchant_id": user_id}).sort("created_at", -1).to_list(100)
    if not records:
        # Seed realistic pilot settlement entries for demonstration
        now = datetime.now(timezone.utc)
        sample_settlements = [
            {"id": "SETTL-01", "amount": 42800, "bank": "•••• 4471", "status": "Settled", "created_at": (now - timedelta(days=1)).strftime("%Y-%m-%d")},
            {"id": "SETTL-02", "amount": 38200, "bank": "•••• 4471", "status": "In Transit", "created_at": now.strftime("%Y-%m-%d")},
            {"id": "SETTL-03", "amount": 51600, "bank": "•••• 4471", "status": "Settled", "created_at": (now - timedelta(days=3)).strftime("%Y-%m-%d")},
        ]
        return {"settlements": sample_settlements, "pilot_mode": True}

    return {
        "settlements": [
            {
                "id": str(s.get("settlement_id", s.get("_id", ""))),
                "amount": s.get("amount"),
                "bank": s.get("bank_account_mask", "•••• 4471"),
                "status": s.get("status", "Settled"),
                "created_at": str(s.get("created_at", ""))[:10]
            }
            for s in records
        ],
        "pilot_mode": True
    }


@router.post("/request-settlement")
async def request_settlement(
    body: SettlementCreate,
    request: Request,
    user: dict = Depends(require_role("merchant"))
):
    user_id = str(user["_id"])
    settlement_obj = Settlement(
        merchant_id=user_id,
        amount=body.amount,
        bank_account_mask=body.bank_account_mask or "•••• 4471",
        status=SettlementStatus.PENDING
    )

    await db.settlements.insert_one(settlement_obj.model_dump())
    await log_audit_event("SETTLEMENT_REQUESTED", user_id, "Settlement", settlement_obj.settlement_id, {
        "amount": body.amount
    }, request)

    return {
        "ok": True,
        "settlement_id": settlement_obj.settlement_id,
        "message": "Settlement scheduled for T+1 morning batch / सेटलमेंट अगले कार्य दिवस हेतु निर्धारित किया गया"
    }
