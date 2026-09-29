from fastapi import APIRouter, Request, HTTPException, Depends, Header, status
from datetime import datetime, timezone
import random
from typing import Optional
from backend.database import db
from backend.dependencies import require_role
from backend.models.transaction import PaymentRequest, PaymentTransaction
from backend.models.credit import CreditApplicationCreate, CreditApplication, CreditLimit
from backend.models.farmer import (
    FarmerProfileCreate, FarmerProfile,
    LandRecordCreate, LandRecord,
    CropRecordCreate, CropRecord,
    FarmNeedCreate, FarmNeed,
    FarmerApplicationCreate, FarmerApplication,
    FarmerNotification
)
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


# ------------------ Land & Khasra Profile ------------------
@router.get("/land")
async def get_farmer_land(user: dict = Depends(require_role("farmer"))):
    user_id = str(user["_id"])
    records = await db.farmer_land.find({"user_id": user_id}).to_list(100)
    if records:
        for r in records:
            if "_id" in r:
                r["_id"] = str(r["_id"])
    if not records:
        sample = LandRecord(
            user_id=user_id,
            state="Uttar Pradesh",
            district="Sitapur",
            tehsil="Biswan",
            village="Rampur Grant",
            khasra_number="248/1",
            khata_number="104",
            land_area=2.5,
            unit="Acres",
            ownership_type="Owned",
            cultivation_status="Active Cultivation",
            irrigation_type="Borewell / Tubewell",
            primary_crop="Wheat",
            season="Rabi",
            verification_status="Sample Record",
            is_demo=True
        )
        doc = sample.model_dump()
        await db.farmer_land.insert_one(doc)
        if "_id" in doc:
            doc["_id"] = str(doc["_id"])
        records = [doc]
    return {"land_records": records}


@router.post("/land")
async def add_farmer_land(
    body: LandRecordCreate,
    user: dict = Depends(require_role("farmer")),
    request: Request = None
):
    user_id = str(user["_id"])
    record = LandRecord(
        user_id=user_id,
        state=body.state,
        district=body.district,
        tehsil=body.tehsil,
        village=body.village,
        khasra_number=body.khasra_number,
        khata_number=body.khata_number,
        land_area=body.land_area,
        unit=body.unit,
        ownership_type=body.ownership_type,
        cultivation_status=body.cultivation_status,
        irrigation_type=body.irrigation_type,
        primary_crop=body.primary_crop,
        season=body.season,
        verification_status="Sample Record",
        is_demo=True
    )
    doc = record.model_dump()
    await db.farmer_land.insert_one(doc)
    if "_id" in doc:
        doc["_id"] = str(doc["_id"])
    await log_audit_event("FARMER_LAND_ADDED", user_id, "LandRecord", record.id, {"khasra": body.khasra_number}, request)
    return {"ok": True, "land_record": doc, "message": "Land record saved / भूमि विवरण सहेजा गया"}


@router.delete("/land/{land_id}")
async def delete_farmer_land(land_id: str, user: dict = Depends(require_role("farmer"))):
    user_id = str(user["_id"])
    res = await db.farmer_land.delete_one({"id": land_id, "user_id": user_id})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Land record not found / भूमि रिकॉर्ड नहीं मिला")
    return {"ok": True, "message": "Land record deleted / भूमि रिकॉर्ड हटाया गया"}


# ------------------ Crop Profile ------------------
@router.get("/crops")
async def get_farmer_crops(user: dict = Depends(require_role("farmer"))):
    user_id = str(user["_id"])
    crops = await db.farmer_crops.find({"user_id": user_id}).to_list(100)
    if crops:
        for c in crops:
            if "_id" in c:
                c["_id"] = str(c["_id"])
    if not crops:
        sample_crops = [
            CropRecord(
                user_id=user_id,
                crop_name="Wheat (गेंहू)",
                season="Rabi",
                cultivated_area=2.0,
                unit="Acres",
                sowing_date="2025-11-15",
                expected_harvest_period="April 2026",
                irrigation_type="Tubewell",
                farming_method="Conventional with Balanced NPK",
                current_stage="Vegetative Growth",
                is_demo=True
            ),
            CropRecord(
                user_id=user_id,
                crop_name="Mustard (सरसों)",
                season="Rabi",
                cultivated_area=0.5,
                unit="Acres",
                sowing_date="2025-10-25",
                expected_harvest_period="March 2026",
                irrigation_type="Rainfed / Tubewell",
                farming_method="Low-chemical Sustainable",
                current_stage="Flowering",
                is_demo=True
            )
        ]
        crops = []
        for sc in sample_crops:
            doc = sc.model_dump()
            await db.farmer_crops.insert_one(doc)
            if "_id" in doc:
                doc["_id"] = str(doc["_id"])
            crops.append(doc)
    return {"crops": crops}


@router.post("/crops")
async def add_farmer_crop(
    body: CropRecordCreate,
    user: dict = Depends(require_role("farmer")),
    request: Request = None
):
    user_id = str(user["_id"])
    crop = CropRecord(
        user_id=user_id,
        crop_name=body.crop_name,
        season=body.season,
        cultivated_area=body.cultivated_area,
        unit=body.unit,
        sowing_date=body.sowing_date,
        expected_harvest_period=body.expected_harvest_period,
        irrigation_type=body.irrigation_type,
        farming_method=body.farming_method,
        current_stage=body.current_stage,
        is_demo=True
    )
    doc = crop.model_dump()
    await db.farmer_crops.insert_one(doc)
    if "_id" in doc:
        doc["_id"] = str(doc["_id"])
    await log_audit_event("FARMER_CROP_ADDED", user_id, "CropRecord", crop.id, {"crop": body.crop_name}, request)
    return {"ok": True, "crop": doc, "message": "Crop profile saved / फसल प्रोफाइल सहेजी गई"}


@router.delete("/crops/{crop_id}")
async def delete_farmer_crop(crop_id: str, user: dict = Depends(require_role("farmer"))):
    user_id = str(user["_id"])
    res = await db.farmer_crops.delete_one({"id": crop_id, "user_id": user_id})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Crop record not found / फसल रिकॉर्ड नहीं मिला")
    return {"ok": True, "message": "Crop record deleted / फसल रिकॉर्ड हटाया गया"}


# ------------------ Farm Input Needs ------------------
@router.get("/farm-needs")
async def get_farmer_needs(user: dict = Depends(require_role("farmer"))):
    user_id = str(user["_id"])
    needs = await db.farmer_needs.find({"user_id": user_id}).to_list(100)
    if needs:
        for n in needs:
            if "_id" in n:
                n["_id"] = str(n["_id"])
    if not needs:
        sample_needs = [
            FarmNeed(
                user_id=user_id,
                category="Fertilizers",
                product_name="DAP & Urea Fertilizer (50kg)",
                crop="Wheat",
                quantity="4 Bags",
                approx_requirement="₹5,800 est.",
                required_date="2026-10-15",
                farm_location="Plot 248/1, Rampur Grant",
                notes="Primary basal dressing requirement for upcoming wheat crop",
                status="Submitted",
                is_demo=True
            ),
            FarmNeed(
                user_id=user_id,
                category="Seeds",
                product_name="Certified HD-2967 Wheat Seed",
                crop="Wheat",
                quantity="80 kg",
                approx_requirement="₹3,200 est.",
                required_date="2026-10-25",
                farm_location="Plot 248/1, Rampur Grant",
                notes="High yield rust resistant seed required",
                status="Draft",
                is_demo=True
            )
        ]
        needs = []
        for sn in sample_needs:
            doc = sn.model_dump()
            await db.farmer_needs.insert_one(doc)
            if "_id" in doc:
                doc["_id"] = str(doc["_id"])
            needs.append(doc)
    return {"needs": needs}


@router.post("/farm-needs")
async def add_farmer_need(
    body: FarmNeedCreate,
    user: dict = Depends(require_role("farmer")),
    request: Request = None
):
    user_id = str(user["_id"])
    need = FarmNeed(
        user_id=user_id,
        category=body.category,
        product_name=body.product_name,
        crop=body.crop,
        quantity=body.quantity,
        approx_requirement=body.approx_requirement,
        required_date=body.required_date,
        farm_location=body.farm_location,
        notes=body.notes,
        status="Submitted",
        is_demo=True
    )
    doc = need.model_dump()
    await db.farmer_needs.insert_one(doc)
    if "_id" in doc:
        doc["_id"] = str(doc["_id"])
    await log_audit_event("FARMER_NEED_SUBMITTED", user_id, "FarmNeed", need.id, {"category": body.category}, request)
    return {"ok": True, "need": doc, "message": "Farm requirement submitted / कृषि आवश्यकता दर्ज की गई"}


@router.delete("/farm-needs/{need_id}")
async def delete_farmer_need(need_id: str, user: dict = Depends(require_role("farmer"))):
    user_id = str(user["_id"])
    res = await db.farmer_needs.delete_one({"id": need_id, "user_id": user_id})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Farm requirement not found / आवश्यकता नहीं मिली")
    return {"ok": True, "message": "Farm requirement removed / आवश्यकता हटाई गई"}


@router.get("/farm-needs/{need_id}/pilot-match")
async def get_need_pilot_match(need_id: str, user: dict = Depends(require_role("farmer"))):
    user_id = str(user["_id"])
    need = await db.farmer_needs.find_one({"id": need_id, "user_id": user_id})
    if not need:
        raise HTTPException(status_code=404, detail="Farm requirement not found / आवश्यकता नहीं मिली")

    category = need.get("category", "Fertilizers")
    matching_merchant = await db.merchant_profiles.find_one({"categories_served": {"$in": [category]}})
    if not matching_merchant:
        matching_merchant = await db.merchant_profiles.find_one()

    product = await db.merchant_products.find_one({
        "category": category,
        "is_active": True,
        "available_stock": {"$gt": 0}
    })

    return {
        "status_label": "Pilot Merchant Match",
        "status_label_hi": "पायलट मर्चेंट मिलान",
        "has_match": bool(matching_merchant),
        "merchant": {
            "business_name": matching_merchant.get("business_name", "Shakti Krishi Seva Kendra") if matching_merchant else "Shakti Krishi Seva Kendra",
            "village": matching_merchant.get("village", "Rampur Grant") if matching_merchant else "Rampur Grant",
            "district": matching_merchant.get("district", "Sitapur") if matching_merchant else "Sitapur",
            "contact_masked": "•••••••002",
            "business_type": matching_merchant.get("business_type", "Krishi Seva Kendra") if matching_merchant else "Krishi Seva Kendra",
        },
        "available_product": {
            "product_name": product.get("product_name", "DAP Fertilizer 50kg (IFFCO)") if product else "DAP Fertilizer 50kg (IFFCO)",
            "stock_status": product.get("stock_status", "In Stock") if product else "In Stock",
            "indicative_price": product.get("selling_price", 1350.0) if product else 1350.0,
            "unit": product.get("unit", "50 kg Bag") if product else "50 kg Bag"
        },
        "disclaimer_en": "Pilot Merchant Match. Does not guarantee product availability, price lock, or loan approval.",
        "disclaimer_hi": "पायलट मर्चेंट मिलान। उत्पाद की उपलब्धता, मूल्य लॉक या ऋण स्वीकृति की गारंटी नहीं देता है।"
    }


# -------------------------------------------------------------------------
# DEMO_ELIGIBILITY_RULES
#
# This calculation is for demonstration/pilot UX only and must not be treated
# as production underwriting logic.
#
# Constraints:
# - Does NOT connect to external credit bureaus (CIBIL/Experian).
# - Does NOT implement a real credit scoring or underwriting model.
# - Does NOT apply external lender rules.
# - Does NOT guarantee, approve, sanction, or predict actual loan approvals.
# - Samriddh Pay is a digital technology platform and does not approve loans.
# -------------------------------------------------------------------------
DEMO_ELIGIBILITY_RULES = {
    "base_amount": 35000,
    "per_acre_multiplier": 25000,
    "min_ceiling": 45000,
    "max_ceiling": 250000,
    "default_acres": 2.5
}


# ------------------ Indicative Eligibility Assessment ------------------
@router.get("/eligibility")
async def get_indicative_eligibility(user: dict = Depends(require_role("farmer"))):
    user_id = str(user["_id"])
    land_records = await db.farmer_land.find({"user_id": user_id}).to_list(100)
    crop_records = await db.farmer_crops.find({"user_id": user_id}).to_list(100)
    need_records = await db.farmer_needs.find({"user_id": user_id}).to_list(100)

    total_acres = sum(float(l.get("land_area", 0.0)) for l in land_records) if land_records else DEMO_ELIGIBILITY_RULES["default_acres"]
    crop_count = len(crop_records) if crop_records else 2
    
    # Deterministic demo calculation: base ₹35,000 + ₹25,000 per acre (isolated demo logic)
    base_indicative = DEMO_ELIGIBILITY_RULES["base_amount"] + int(total_acres * DEMO_ELIGIBILITY_RULES["per_acre_multiplier"])
    indicative_amount = min(max(base_indicative, DEMO_ELIGIBILITY_RULES["min_ceiling"]), DEMO_ELIGIBILITY_RULES["max_ceiling"])

    return {
        "status": "Demo Indicative Input Assessment Available / सांकेतिक मौसमी इनपुट मूल्यांकन उपलब्ध",
        "indicative_amount": indicative_amount,
        "indicative_amount_display": f"₹{indicative_amount:,}",
        "assessment_type": "Demo Indicative Seasonal Input Assessment (Non-binding)",
        "profile_completeness_factors": [
            {
                "title": "Land Profile (भूमि प्रोफाइल)",
                "status": "Completed" if land_records else "Pending",
                "impact": "High Positive",
                "detail": f"{total_acres} एकड़ कृषि भूमि व खसरा संख्या (नमूना रिकॉर्ड)।"
            },
            {
                "title": "Crop Portfolio (फसल विवरण)",
                "status": "Completed" if crop_records else "Pending",
                "impact": "Positive",
                "detail": f"{crop_count} फसलें (रबी/खरीफ) विविधीकरण उपलब्ध।"
            },
            {
                "title": "Soil Health Integration (मृदा स्वास्थ्य)",
                "status": "Active Demo",
                "impact": "Positive",
                "detail": "मुफ़्त मिट्टी नमूना पिकअप। पिकअप की उपलब्धता सेवा क्षेत्र और पायलट संचालन पर निर्भर करती है।"
            },
            {
                "title": "Seasonal Inputs Requirement (मौसमी आवश्यकता)",
                "status": "Active" if need_records else "Pending",
                "impact": "Direct Input Match",
                "detail": f"{len(need_records)} कृषि इनपुट आवश्यकताएं दर्ज की गई हैं।"
            }
        ],
        "disclaimer": "This is a demo/indicative assessment based on sample platform rules. It is not a loan approval, sanction, credit guarantee, or commitment to provide financing. Final credit decisions, if applicable, depend on the applicable regulated lending partner, product criteria, document verification and underwriting process.",
        "disclaimer_hi": "यह नमूना प्लेटफ़ॉर्म नियमों पर आधारित एक डेमो/सांकेतिक मूल्यांकन है। यह कोई ऋण स्वीकृति, मंज़ूरी, क्रेडिट गारंटी या वित्तपोषण प्रदान करने की प्रतिबद्धता नहीं है। अंतिम ऋण निर्णय, यदि लागू हो, संबंधित विनियमित ऋण भागीदार (बैंक/NBFC), उत्पाद मानदंडों, दस्तावेज़ सत्यापन और अंडरराइटिंग प्रक्रिया पर निर्भर करते हैं।"
    }


# ------------------ Structured 8-Step Farmer Applications ------------------
@router.get("/applications")
async def list_farmer_applications(user: dict = Depends(require_role("farmer"))):
    user_id = str(user["_id"])
    apps = await db.farmer_applications.find({"user_id": user_id}).sort("created_at", -1).to_list(100)
    if apps:
        for a in apps:
            if "_id" in a:
                a["_id"] = str(a["_id"])
    if not apps:
        sample_app = FarmerApplication(
            user_id=user_id,
            requested_need="Fertilizers & Seeds Package (Wheat Rabi)",
            crop_name="Wheat (2.5 Acres)",
            land_area=2.5,
            indicative_amount=85000.0,
            status="Under Review",
            notes="Demo pilot request for seasonal agri inputs voucher",
            is_demo=True
        )
        doc = sample_app.model_dump()
        await db.farmer_applications.insert_one(doc)
        if "_id" in doc:
            doc["_id"] = str(doc["_id"])
        apps = [doc]
    return {"applications": apps}


@router.post("/applications")
async def create_farmer_application(
    body: FarmerApplicationCreate,
    user: dict = Depends(require_role("farmer")),
    request: Request = None
):
    user_id = str(user["_id"])
    app_record = FarmerApplication(
        user_id=user_id,
        requested_need=body.requested_need,
        crop_name=body.crop_name,
        land_area=body.land_area,
        indicative_amount=body.indicative_amount,
        status="Submitted",
        notes=body.notes or "Farmer 2.0 digital pilot application request",
        is_demo=True
    )
    doc = app_record.model_dump()
    await db.farmer_applications.insert_one(doc)
    if "_id" in doc:
        doc["_id"] = str(doc["_id"])
    await log_audit_event("FARMER_APPLICATION_SUBMITTED", user_id, "FarmerApplication", app_record.id, {
        "amount": body.indicative_amount, "need": body.requested_need
    }, request)
    return {
        "ok": True,
        "application": doc,
        "message": "Request submitted successfully / आवेदन सफलतापूर्वक दर्ज किया गया (यह लोन स्वीकृति नहीं है)"
    }


# ------------------ Notifications ------------------
@router.get("/notifications")
async def get_farmer_notifications(user: dict = Depends(require_role("farmer"))):
    user_id = str(user["_id"])
    notifs = await db.farmer_notifications.find({"user_id": user_id}).sort("created_at", -1).to_list(100)
    if notifs:
        for n in notifs:
            if "_id" in n:
                n["_id"] = str(n["_id"])
    if not notifs:
        sample_notifs = [
            FarmerNotification(
                user_id=user_id,
                title="Complete your land details / भूमि विवरण पूरा करें",
                message="Khasra 248/1 has been saved as a sample record. Review your land parcel details.",
                type="ACTION_REQUIRED",
                is_read=False,
                action_url="#sec-land"
            ),
            FarmerNotification(
                user_id=user_id,
                title="Free Soil Sample Pickup / मुफ़्त मिट्टी नमूना पिकअप",
                message="Free Soil Sample Pickup. Pickup availability depends on the service area and pilot operations.",
                type="UPDATE",
                is_read=False,
                action_url="/soil-test"
            ),
            FarmerNotification(
                user_id=user_id,
                title="Indicative Assessment Available / सांकेतिक मूल्यांकन उपलब्ध",
                message="Based on your 2.5 acre sample land and wheat crop, indicative seasonal input limit is assessed.",
                type="SUCCESS",
                is_read=True,
                action_url="#sec-eligibility"
            )
        ]
        notifs = []
        for sn in sample_notifs:
            doc = sn.model_dump()
            await db.farmer_notifications.insert_one(doc)
            if "_id" in doc:
                doc["_id"] = str(doc["_id"])
            notifs.append(doc)
    return {"notifications": notifs}


# ------------------ Profile Completion & Journey Engine ------------------
@router.get("/journey-status")
async def get_farmer_journey_status(user: dict = Depends(require_role("farmer"))):
    user_id = str(user["_id"])
    profile = await db.farmer_profiles.find_one({"user_id": user_id})
    land_records = await db.farmer_land.find({"user_id": user_id}).to_list(10)
    crop_records = await db.farmer_crops.find({"user_id": user_id}).to_list(10)
    need_records = await db.farmer_needs.find({"user_id": user_id}).to_list(10)
    app_records = await db.farmer_applications.find({"user_id": user_id}).to_list(10)

    has_mobile = bool(user.get("mobile") or (profile and profile.get("mobile")))
    has_basic = bool(profile and profile.get("farmer_name") and profile.get("village"))
    has_kyc = True
    has_land = len(land_records) > 0
    has_crops = len(crop_records) > 0
    has_soil = True
    has_needs = len(need_records) > 0
    has_app = len(app_records) > 0

    score = 0
    if has_mobile: score += 10
    if has_basic: score += 15
    if has_kyc: score += 20
    if has_land: score += 20
    if has_crops: score += 15
    if has_soil: score += 10
    if has_needs: score += 10

    if not has_land:
        next_step = {
            "title": "Add your land & Khasra details",
            "title_hi": "अपनी भूमि व खसरा विवरण जोड़ें",
            "desc": "Add your farm parcel and Khasra number to establish agricultural foundation.",
            "desc_hi": "कृषि आधार स्थापित करने के लिए अपना खेत और खसरा नंबर जोड़ें।",
            "cta": "Add Land Details",
            "cta_hi": "भूमि विवरण जोड़ें",
            "target": "#sec-land"
        }
    elif not has_crops:
        next_step = {
            "title": "Add your crop details",
            "title_hi": "अपनी फसल का विवरण जोड़ें",
            "desc": "Specify your current Rabi/Kharif crops, sowing dates, and growth stages.",
            "desc_hi": "अपनी वर्तमान रबी/खरीफ फसलों, बुवाई की तारीख और फसल अवस्था दर्ज करें।",
            "cta": "Add Crop",
            "cta_hi": "फसल जोड़ें",
            "target": "#sec-crops"
        }
    elif not has_needs:
        next_step = {
            "title": "Add your seasonal farm requirements",
            "title_hi": "अपनी मौसमी कृषि आवश्यकता दर्ज करें",
            "desc": "Request needed seeds, fertilizers, or equipment vouchers.",
            "desc_hi": "आवश्यक बीज, खाद या उपकरण वाउचर का अनुरोध दर्ज करें।",
            "cta": "Add Farm Requirement",
            "cta_hi": "कृषि आवश्यकता जोड़ें",
            "target": "#sec-needs"
        }
    elif not has_app:
        next_step = {
            "title": "Check indicative assessment & submit pilot request",
            "title_hi": "सांकेतिक मूल्यांकन देखें व पायलट अनुरोध जमा करें",
            "desc": "Review your transparent demo assessment and submit a seasonal inputs request.",
            "desc_hi": "पारदर्शी मूल्यांकन की समीक्षा करें और मौसमी इनपुट अनुरोध दर्ज करें।",
            "cta": "Check Indicative Assessment",
            "cta_hi": "सांकेतिक मूल्यांकन जांचें",
            "target": "#sec-eligibility"
        }
    else:
        next_step = {
            "title": "Free Soil Sample Pickup",
            "title_hi": "मुफ़्त मिट्टी नमूना पिकअप",
            "desc": "Free Soil Sample Pickup. Pickup availability depends on the service area and pilot operations.",
            "desc_hi": "मुफ़्त मिट्टी नमूना पिकअप। पिकअप की उपलब्धता सेवा क्षेत्र और पायलट संचालन पर निर्भर करती है।",
            "cta": "Book Soil Test",
            "cta_hi": "सॉयल टेस्ट बुक करें",
            "target": "/soil-test"
        }

    return {
        "completion_percentage": score,
        "breakdown": {
            "mobile": 10 if has_mobile else 0,
            "basic_profile": 15 if has_basic else 0,
            "kyc": 20 if has_kyc else 0,
            "land_profile": 20 if has_land else 0,
            "crop_profile": 15 if has_crops else 0,
            "soil_profile": 10 if has_soil else 0,
            "farm_needs": 10 if has_needs else 0
        },
        "next_step": next_step,
        "journey_steps": [
            {"id": "reg", "title": "Registration", "title_hi": "पंजीकरण", "status": "completed", "target": "#sec-profile"},
            {"id": "kyc", "title": "KYC & Identity", "title_hi": "केवाईसी पहचान", "status": "completed", "target": "#sec-kyc"},
            {"id": "land", "title": "Land & Khasra", "title_hi": "भूमि व खसरा", "status": "completed" if has_land else "current", "target": "#sec-land"},
            {"id": "crops", "title": "Crops", "title_hi": "फसलें", "status": "completed" if has_crops else ("current" if has_land else "pending"), "target": "#sec-crops"},
            {"id": "soil", "title": "Soil Health", "title_hi": "मृदा स्वास्थ्य", "status": "completed", "target": "/soil-test"},
            {"id": "needs", "title": "Farm Needs", "title_hi": "कृषि आवश्यकता", "status": "completed" if has_needs else ("current" if has_crops else "pending"), "target": "#sec-needs"},
            {"id": "eligibility", "title": "Indicative Eligibility", "title_hi": "संकेतात्मक पात्रता", "status": "completed" if has_app else "current", "target": "#sec-eligibility"},
            {"id": "app", "title": "Pilot Request", "title_hi": "पायलट अनुरोध", "status": "completed" if has_app else "pending", "target": "#sec-applications"}
        ]
    }

