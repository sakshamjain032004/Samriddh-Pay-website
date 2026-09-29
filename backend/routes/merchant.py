from fastapi import APIRouter, Request, HTTPException, Depends, Header, status
from datetime import datetime, timezone, timedelta
import random
import uuid
from typing import Optional, List, Dict, Any

from backend.database import db
from backend.dependencies import require_role
from backend.models.transaction import CollectionRequest, PaymentTransaction
from backend.models.merchant import (
    MerchantProfileCreate, MerchantProfileUpdate, MerchantProfile,
    MerchantShopUpdate, MerchantShop,
    MerchantKYCUpdate, MerchantKYC,
    MerchantProductCreate, MerchantProductUpdate, MerchantProduct,
    MerchantInventoryUpdate,
    MerchantRequestResponse, MerchantRequest,
    MerchantNotification, MerchantSettlementRecord
)
from backend.models.settlement import SettlementCreate, Settlement
from backend.models.enums import UserRole, TransactionStatus, SettlementStatus
from backend.services.audit_service import log_audit_event
from backend.services.idempotency_service import check_idempotency, save_idempotency

router = APIRouter(prefix="/merchant", tags=["Merchant"])

# -------------------------------------------------------------
# ISOLATED PILOT MATCHING LOGIC (SECTION 11)
# -------------------------------------------------------------
DEMO_MERCHANT_MATCHING_RULES = {
    "engine": "Samriddh-Pay-Pilot-Matching-v2",
    "description": "Deterministic rules for pilot merchant matching with farmer input requirements",
    "matching_criteria": [
        "farmer_need.category == merchant_product.category",
        "merchant.district == farmer.district or farmer.district in merchant.service_areas",
        "merchant_product.is_active == True",
        "merchant_product.available_stock > 0"
    ],
    "status_label": "Pilot Merchant Match",
    "status_label_hi": "पायलट मर्चेंट मिलान",
    "is_guaranteed": False,
    "disclaimer": "Pilot match based on agricultural category and operational district. Does not guarantee product availability, pricing, or lending approval.",
    "disclaimer_hi": "कृषि श्रेणी और परिचालन जिले पर आधारित पायलट मिलान। उत्पाद की उपलब्धता, मूल्य निर्धारण या ऋण स्वीकृति की गारंटी नहीं देता है।"
}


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


def compute_stock_status(stock: int, alert: int) -> str:
    if stock <= 0:
        return "Out of Stock"
    if stock <= alert:
        return "Low Stock"
    return "In Stock"


# -------------------------------------------------------------
# SEEDING HELPER FOR NEW / EXISTING MERCHANTS
# -------------------------------------------------------------
async def ensure_merchant_seed_data(user_id: str, user: dict):
    # 1. Profile
    profile = await db.merchant_profiles.find_one({"user_id": user_id})
    if not profile:
        profile_obj = MerchantProfile(
            user_id=user_id,
            business_name=user.get("business_name") or "Shakti Krishi Seva Kendra",
            owner_name=user.get("name") or "Vikram Sharma",
            mobile=user.get("mobile") or "9000000002",
            email=user.get("email") or "vikram.shakti@agri-example.com",
            business_address="Shop 14, Main Mandi Road, Rampur Grant",
            village="Rampur Grant",
            tehsil="Maholi",
            district="Sitapur",
            state="Uttar Pradesh",
            pincode="261001",
            business_type="Krishi Seva Kendra",
            years_in_business=7,
            categories_served=["Fertilizers", "Seeds", "Crop Protection", "Irrigation"],
            operating_hours="08:00 AM - 08:00 PM",
            kyc_status="Demo Verification",
            is_demo=True
        )
        await db.merchant_profiles.insert_one(profile_obj.model_dump())

    # 2. Shop
    shop = await db.merchant_shops.find_one({"merchant_id": user_id})
    if not shop:
        shop_obj = MerchantShop(
            merchant_id=user_id,
            shop_name=user.get("business_name") or "Shakti Krishi Seva Kendra",
            shop_address="Shop 14, Main Mandi Road, Rampur Grant",
            village="Rampur Grant",
            district="Sitapur",
            state="Uttar Pradesh",
            pincode="261001",
            store_type="Krishi Seva Kendra (Authorized Dealer)",
            contact_number=user.get("mobile") or "9000000002",
            opening_time="08:00 AM",
            closing_time="08:00 PM",
            weekly_off="Sunday",
            service_areas=["Rampur Grant", "Maholi", "Sitapur", "Misrikh"],
            categories_served=["Fertilizers", "Seeds", "Crop Protection", "Irrigation Tools"],
            store_description="Authorized dealer for certified seeds, IFFCO fertilizers, crop protection solutions and micro-irrigation systems in Sitapur district.",
            delivery_mode="Pilot / Planned",
            is_demo=True
        )
        await db.merchant_shops.insert_one(shop_obj.model_dump())

    # 3. KYC
    kyc = await db.merchant_kyc.find_one({"merchant_id": user_id})
    if not kyc:
        kyc_obj = MerchantKYC(
            merchant_id=user_id,
            government_id_type="Aadhaar Card (Simulated / Masked)",
            government_id_mask="•••• •••• 9182",
            pan_mask="•••••912K",
            gstin_mask="09•••••••1Z5",
            trade_license_no="UP/AGRI/2023/8891",
            bank_name="State Bank of India",
            bank_account_mask="•••• 4471",
            ifsc_mask="SBIN0••••••",
            verification_status="Demo Verification",
            is_demo=True
        )
        await db.merchant_kyc.insert_one(kyc_obj.model_dump())

    # 4. Products (Seed 6 diverse realistic products if none)
    count = await db.merchant_products.count_documents({"merchant_id": user_id})
    if count == 0:
        sample_products = [
            {
                "id": "PRD-SP-001",
                "merchant_id": user_id,
                "product_name": "DAP Fertilizer 50kg (IFFCO)",
                "category": "Fertilizers",
                "brand": "IFFCO",
                "sku": "FERT-DAP-50",
                "unit": "50 kg Bag",
                "selling_price": 1350.0,
                "available_stock": 45,
                "min_stock_alert": 10,
                "description": "High-grade diammonium phosphate for foundational root nutrition.",
                "is_active": True,
                "stock_status": "In Stock",
                "is_demo": True,
                "created_at": datetime.now(timezone.utc).isoformat(),
                "updated_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": "PRD-SP-002",
                "merchant_id": user_id,
                "product_name": "Certified HD-2967 Wheat Seed (40kg)",
                "category": "Seeds",
                "brand": "National Seeds Corp",
                "sku": "SEED-WHT-40",
                "unit": "40 kg Bag",
                "selling_price": 1600.0,
                "available_stock": 28,
                "min_stock_alert": 8,
                "description": "Certified high yield, rust-resistant wheat seed suitable for North India plains.",
                "is_active": True,
                "stock_status": "In Stock",
                "is_demo": True,
                "created_at": datetime.now(timezone.utc).isoformat(),
                "updated_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": "PRD-SP-003",
                "merchant_id": user_id,
                "product_name": "Neem Coated Urea (45kg)",
                "category": "Fertilizers",
                "brand": "KRIBHCO",
                "sku": "FERT-UREA-45",
                "unit": "45 kg Bag",
                "selling_price": 266.5,
                "available_stock": 4,
                "min_stock_alert": 15,
                "description": "Government subsidized neem-coated urea for slow nitrogen release.",
                "is_active": True,
                "stock_status": "Low Stock",
                "is_demo": True,
                "created_at": datetime.now(timezone.utc).isoformat(),
                "updated_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": "PRD-SP-004",
                "merchant_id": user_id,
                "product_name": "Broad Spectrum Herbicide (1 Litre)",
                "category": "Crop Protection",
                "brand": "UPL",
                "sku": "CROP-HERB-01",
                "unit": "1 Litre Bottle",
                "selling_price": 780.0,
                "available_stock": 18,
                "min_stock_alert": 5,
                "description": "Pre-emergence and early post-emergence weed control.",
                "is_active": True,
                "stock_status": "In Stock",
                "is_demo": True,
                "created_at": datetime.now(timezone.utc).isoformat(),
                "updated_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": "PRD-SP-005",
                "merchant_id": user_id,
                "product_name": "Inline Drip Lateral Pipe (16mm, 400m)",
                "category": "Irrigation",
                "brand": "Jain Irrigation",
                "sku": "IRRI-DRIP-400",
                "unit": "Roll",
                "selling_price": 3400.0,
                "available_stock": 0,
                "min_stock_alert": 3,
                "description": "UV stabilized pressure compensating drip tubing for row crops.",
                "is_active": True,
                "stock_status": "Out of Stock",
                "is_demo": True,
                "created_at": datetime.now(timezone.utc).isoformat(),
                "updated_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": "PRD-SP-006",
                "merchant_id": user_id,
                "product_name": "Knapsack Battery Sprayer (16 Litre)",
                "category": "Farm Equipment",
                "brand": "Kisan Kraft",
                "sku": "EQP-SPRAY-16",
                "unit": "Piece",
                "selling_price": 2850.0,
                "available_stock": 12,
                "min_stock_alert": 4,
                "description": "12V 8Ah rechargeable battery operated agricultural sprayer with adjustable nozzles.",
                "is_active": True,
                "stock_status": "In Stock",
                "is_demo": True,
                "created_at": datetime.now(timezone.utc).isoformat(),
                "updated_at": datetime.now(timezone.utc).isoformat()
            }
        ]
        await db.merchant_products.insert_many(sample_products)

    # 5. Farmer Requests (Seed realistic inbound requests conceptually matched with Farmer 2.0)
    req_count = await db.merchant_requests.count_documents({"merchant_id": user_id})
    if req_count == 0:
        now = datetime.now(timezone.utc)
        sample_requests = [
            {
                "id": "REQ-MR-1001",
                "merchant_id": user_id,
                "farmer_id": "farmer-demo-01",
                "farmer_masked_name": "Ramesh K. (Farmer)",
                "village": "Rampur Grant",
                "district": "Sitapur",
                "crop": "Wheat (Rabi 2026)",
                "category": "Fertilizers",
                "product_name": "DAP & Urea Fertilizer (50kg)",
                "quantity": "4 Bags",
                "indicative_amount": 5800.0,
                "status": "New",
                "farmer_need_id": "NEED-SAMPLE-01",
                "merchant_notes": None,
                "response_quote": None,
                "timeline": [
                    {"status": "New", "timestamp": now.isoformat(), "note": "Pilot request received from Farmer Need matching"}
                ],
                "is_demo": True,
                "created_at": now.isoformat(),
                "updated_at": now.isoformat()
            },
            {
                "id": "REQ-MR-1002",
                "merchant_id": user_id,
                "farmer_id": "farmer-demo-02",
                "farmer_masked_name": "Suresh P. (Farmer)",
                "village": "Maholi",
                "district": "Sitapur",
                "crop": "Mustard (Sarson)",
                "category": "Seeds",
                "product_name": "Certified Mustard Seed (Pusa Bold)",
                "quantity": "10 kg",
                "indicative_amount": 1850.0,
                "status": "Under Review",
                "farmer_need_id": "NEED-SAMPLE-02",
                "merchant_notes": "Stock available at shop warehouse.",
                "response_quote": 1800.0,
                "timeline": [
                    {"status": "New", "timestamp": (now - timedelta(hours=6)).isoformat(), "note": "Pilot request generated"},
                    {"status": "Under Review", "timestamp": (now - timedelta(hours=2)).isoformat(), "note": "Merchant marked review in progress"}
                ],
                "is_demo": True,
                "created_at": (now - timedelta(hours=6)).isoformat(),
                "updated_at": (now - timedelta(hours=2)).isoformat()
            },
            {
                "id": "REQ-MR-1003",
                "merchant_id": user_id,
                "farmer_id": "farmer-demo-03",
                "farmer_masked_name": "Geeta D. (Farmer)",
                "village": "Misrikh",
                "district": "Sitapur",
                "crop": "Potato (Aloo)",
                "category": "Crop Protection",
                "product_name": "Fungicide for Late Blight (500g)",
                "quantity": "2 Packs",
                "indicative_amount": 1450.0,
                "status": "Response Ready",
                "farmer_need_id": "NEED-SAMPLE-03",
                "merchant_notes": "Ready for counter pickup or pilot fulfillment.",
                "response_quote": 1400.0,
                "timeline": [
                    {"status": "New", "timestamp": (now - timedelta(days=1)).isoformat(), "note": "Pilot request generated"},
                    {"status": "Under Review", "timestamp": (now - timedelta(hours=14)).isoformat(), "note": "Under review"},
                    {"status": "Response Ready", "timestamp": (now - timedelta(hours=3)).isoformat(), "note": "Quotation sent"}
                ],
                "is_demo": True,
                "created_at": (now - timedelta(days=1)).isoformat(),
                "updated_at": (now - timedelta(hours=3)).isoformat()
            }
        ]
        await db.merchant_requests.insert_many(sample_requests)

    # 6. Notifications
    notif_count = await db.merchant_notifications.count_documents({"merchant_id": user_id})
    if notif_count == 0:
        sample_notifs = [
            {
                "id": "NOTIF-M-01",
                "merchant_id": user_id,
                "category": "Farmer Request",
                "title": "New Inbound Farmer Request (Wheat Fertilizers)",
                "title_hi": "नया किसान इनपुट अनुरोध प्राप्त (गेहूं उर्वरक)",
                "message": "Farmer Ramesh K. requested 4 bags of DAP & Urea in Rampur Grant. Tap to review.",
                "message_hi": "किसान रमेश के. ने रामपुर ग्रांट में 4 बोरी डीएपी व यूरिया का अनुरोध किया है। समीक्षा हेतु टैप करें।",
                "link": "/merchant/requests",
                "read": False,
                "created_at": datetime.now(timezone.utc).isoformat()
            },
            {
                "id": "NOTIF-M-02",
                "merchant_id": user_id,
                "category": "Inventory Alert",
                "title": "Low Stock Alert: Neem Coated Urea",
                "title_hi": "कम स्टॉक अलर्ट: नीम कोटेड यूरिया",
                "message": "Stock level for Neem Coated Urea is down to 4 bags (below threshold of 15).",
                "message_hi": "नीम कोटेड यूरिया का स्टॉक घटकर 4 बोरी रह गया है (न्यूनतम सीमा 15)।",
                "link": "/merchant/inventory",
                "read": False,
                "created_at": (datetime.now(timezone.utc) - timedelta(hours=4)).isoformat()
            },
            {
                "id": "NOTIF-M-03",
                "merchant_id": user_id,
                "category": "Action Required",
                "title": "Demo KYC Profile Ready for Review",
                "title_hi": "डेमो केवाईसी प्रोफ़ाइल समीक्षा हेतु तैयार",
                "message": "Your demo business verification details are configured in pilot simulation mode.",
                "message_hi": "आपके डेमो व्यवसाय सत्यापन विवरण पायलट सिमुलेशन मोड में कॉन्फ़िगर किए गए हैं।",
                "link": "/merchant/kyc",
                "read": True,
                "created_at": (datetime.now(timezone.utc) - timedelta(days=1)).isoformat()
            }
        ]
        await db.merchant_notifications.insert_many(sample_notifs)


# -------------------------------------------------------------
# 1. MERCHANT PROFILE ROUTES
# -------------------------------------------------------------
@router.get("/profile")
async def get_merchant_profile(user: dict = Depends(require_role("merchant"))):
    user_id = str(user["_id"])
    await ensure_merchant_seed_data(user_id, user)
    profile = await db.merchant_profiles.find_one({"user_id": user_id})
    if profile:
        profile.pop("_id", None)
        return profile
    raise HTTPException(status_code=404, detail="Merchant profile not found")


@router.put("/profile")
async def update_merchant_profile(
    body: MerchantProfileUpdate,
    request: Request,
    user: dict = Depends(require_role("merchant"))
):
    user_id = str(user["_id"])
    update_data = {k: v for k, v in body.model_dump().items() if v is not None}
    update_data["updated_at"] = datetime.now(timezone.utc).isoformat()

    await db.merchant_profiles.update_one({"user_id": user_id}, {"$set": update_data}, upsert=True)
    await log_audit_event("MERCHANT_PROFILE_UPDATED", user_id, "MerchantProfile", user_id, update_data, request)

    updated = await db.merchant_profiles.find_one({"user_id": user_id})
    if updated:
        updated.pop("_id", None)
    return {"message": "Merchant profile updated successfully / मर्चेंट प्रोफ़ाइल सफलतापूर्वक अपडेट हुई", "profile": updated}


# -------------------------------------------------------------
# 2. SHOP / KRISHI KENDRA ROUTES
# -------------------------------------------------------------
@router.get("/shop")
async def get_merchant_shop(user: dict = Depends(require_role("merchant"))):
    user_id = str(user["_id"])
    await ensure_merchant_seed_data(user_id, user)
    shop = await db.merchant_shops.find_one({"merchant_id": user_id})
    if shop:
        shop.pop("_id", None)
        return shop
    raise HTTPException(status_code=404, detail="Shop details not found")


@router.put("/shop")
async def update_merchant_shop(
    body: MerchantShopUpdate,
    request: Request,
    user: dict = Depends(require_role("merchant"))
):
    user_id = str(user["_id"])
    update_data = {k: v for k, v in body.model_dump().items() if v is not None}
    update_data["updated_at"] = datetime.now(timezone.utc).isoformat()

    await db.merchant_shops.update_one({"merchant_id": user_id}, {"$set": update_data}, upsert=True)
    await log_audit_event("MERCHANT_SHOP_UPDATED", user_id, "MerchantShop", user_id, update_data, request)

    updated = await db.merchant_shops.find_one({"merchant_id": user_id})
    if updated:
        updated.pop("_id", None)
    return {"message": "Shop details updated successfully / दुकान का विवरण सफलतापूर्वक अपडेट हुआ", "shop": updated}


# -------------------------------------------------------------
# 3. DEMO KYC ROUTES
# -------------------------------------------------------------
@router.get("/kyc")
async def get_merchant_kyc(user: dict = Depends(require_role("merchant"))):
    user_id = str(user["_id"])
    await ensure_merchant_seed_data(user_id, user)
    kyc = await db.merchant_kyc.find_one({"merchant_id": user_id})
    if kyc:
        kyc.pop("_id", None)
        return kyc
    raise HTTPException(status_code=404, detail="KYC details not found")


@router.put("/kyc")
async def update_merchant_kyc(
    body: MerchantKYCUpdate,
    request: Request,
    user: dict = Depends(require_role("merchant"))
):
    user_id = str(user["_id"])
    update_data = {k: v for k, v in body.model_dump().items() if v is not None}
    # Enforce safe non-lending demo status
    update_data["verification_status"] = "Demo Verification"
    update_data["updated_at"] = datetime.now(timezone.utc).isoformat()

    await db.merchant_kyc.update_one({"merchant_id": user_id}, {"$set": update_data}, upsert=True)
    await log_audit_event("MERCHANT_KYC_UPDATED", user_id, "MerchantKYC", user_id, update_data, request)

    updated = await db.merchant_kyc.find_one({"merchant_id": user_id})
    if updated:
        updated.pop("_id", None)
    return {"message": "Demo KYC updated / डेमो केवाईसी विवरण सहेजा गया", "kyc": updated}


# -------------------------------------------------------------
# 4. PRODUCT CATALOG ROUTES
# -------------------------------------------------------------
@router.get("/products")
async def get_merchant_products(user: dict = Depends(require_role("merchant"))):
    user_id = str(user["_id"])
    await ensure_merchant_seed_data(user_id, user)
    products = await db.merchant_products.find({"merchant_id": user_id}).sort("created_at", -1).to_list(200)
    for p in products:
        p.pop("_id", None)
    return {"products": products, "count": len(products)}


@router.post("/products")
async def create_merchant_product(
    body: MerchantProductCreate,
    request: Request,
    user: dict = Depends(require_role("merchant"))
):
    user_id = str(user["_id"])
    sku = body.sku or f"SKU-{body.category[:3].upper()}-{random.randint(100, 999)}"
    stock_status = compute_stock_status(body.available_stock, body.min_stock_alert)

    prod = MerchantProduct(
        merchant_id=user_id,
        product_name=body.product_name.strip(),
        category=body.category,
        brand=body.brand.strip(),
        sku=sku,
        unit=body.unit,
        selling_price=float(body.selling_price),
        available_stock=int(body.available_stock),
        min_stock_alert=int(body.min_stock_alert),
        description=body.description,
        is_active=body.is_active,
        stock_status=stock_status,
        is_demo=True
    )

    doc = prod.model_dump()
    await db.merchant_products.insert_one(dict(doc))
    await log_audit_event("MERCHANT_PRODUCT_CREATED", user_id, "MerchantProduct", prod.id, {"name": prod.product_name}, request)

    return {"message": "Product added to catalog / उत्पाद कैटलॉग में जोड़ा गया", "product": doc}


@router.put("/products/{product_id}")
async def update_merchant_product(
    product_id: str,
    body: MerchantProductUpdate,
    request: Request,
    user: dict = Depends(require_role("merchant"))
):
    user_id = str(user["_id"])
    existing = await db.merchant_products.find_one({"id": product_id, "merchant_id": user_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Product not found or access denied")

    update_data = {k: v for k, v in body.model_dump().items() if v is not None}
    new_stock = update_data.get("available_stock", existing.get("available_stock", 0))
    new_alert = update_data.get("min_stock_alert", existing.get("min_stock_alert", 5))
    update_data["stock_status"] = compute_stock_status(new_stock, new_alert)
    update_data["updated_at"] = datetime.now(timezone.utc).isoformat()

    await db.merchant_products.update_one({"id": product_id, "merchant_id": user_id}, {"$set": update_data})
    await log_audit_event("MERCHANT_PRODUCT_UPDATED", user_id, "MerchantProduct", product_id, update_data, request)

    updated = await db.merchant_products.find_one({"id": product_id, "merchant_id": user_id})
    if updated:
        updated.pop("_id", None)
    return {"message": "Product updated / उत्पाद विवरण अपडेट हुआ", "product": updated}


@router.delete("/products/{product_id}")
async def delete_merchant_product(
    product_id: str,
    request: Request,
    user: dict = Depends(require_role("merchant"))
):
    user_id = str(user["_id"])
    res = await db.merchant_products.delete_one({"id": product_id, "merchant_id": user_id})
    if res.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Product not found or access denied")

    await log_audit_event("MERCHANT_PRODUCT_DELETED", user_id, "MerchantProduct", product_id, {}, request)
    return {"message": "Product removed from catalog / उत्पाद हटा दिया गया", "id": product_id}


# -------------------------------------------------------------
# 5. INVENTORY MANAGEMENT ROUTES
# -------------------------------------------------------------
@router.get("/inventory")
async def get_merchant_inventory(user: dict = Depends(require_role("merchant"))):
    user_id = str(user["_id"])
    await ensure_merchant_seed_data(user_id, user)
    products = await db.merchant_products.find({"merchant_id": user_id}).sort("product_name", 1).to_list(500)

    total_products = len(products)
    active_products = len([p for p in products if p.get("is_active", True)])
    low_stock = len([p for p in products if p.get("stock_status") == "Low Stock"])
    out_of_stock = len([p for p in products if p.get("stock_status") == "Out of Stock"])
    est_value = sum(p.get("selling_price", 0.0) * p.get("available_stock", 0) for p in products)

    clean_items = []
    for p in products:
        p.pop("_id", None)
        clean_items.append(p)

    return {
        "summary": {
            "total_products": total_products,
            "active_products": active_products,
            "low_stock": low_stock,
            "out_of_stock": out_of_stock,
            "estimated_inventory_value": round(est_value, 2)
        },
        "inventory": clean_items
    }


@router.put("/inventory/{product_id}")
async def update_merchant_inventory_stock(
    product_id: str,
    body: MerchantInventoryUpdate,
    request: Request,
    user: dict = Depends(require_role("merchant"))
):
    user_id = str(user["_id"])
    existing = await db.merchant_products.find_one({"id": product_id, "merchant_id": user_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Product not found in merchant inventory")

    alert = body.min_stock_alert if body.min_stock_alert is not None else existing.get("min_stock_alert", 5)
    stock_status = compute_stock_status(body.available_stock, alert)

    update_fields = {
        "available_stock": int(body.available_stock),
        "stock_status": stock_status,
        "updated_at": datetime.now(timezone.utc).isoformat()
    }
    if body.min_stock_alert is not None:
        update_fields["min_stock_alert"] = int(body.min_stock_alert)
    if body.selling_price is not None:
        update_fields["selling_price"] = float(body.selling_price)
    if body.is_active is not None:
        update_fields["is_active"] = bool(body.is_active)

    await db.merchant_products.update_one({"id": product_id, "merchant_id": user_id}, {"$set": update_fields})
    await log_audit_event("MERCHANT_INVENTORY_STOCK_UPDATED", user_id, "MerchantProduct", product_id, update_fields, request)

    updated = await db.merchant_products.find_one({"id": product_id, "merchant_id": user_id})
    if updated:
        updated.pop("_id", None)
    return {"message": "Stock updated successfully / स्टॉक सफलतापूर्वक अपडेट हुआ", "product": updated}


# -------------------------------------------------------------
# 6. FARMER REQUESTS & LIFECYCLE ROUTES
# -------------------------------------------------------------
@router.get("/requests")
async def get_merchant_requests(user: dict = Depends(require_role("merchant"))):
    user_id = str(user["_id"])
    await ensure_merchant_seed_data(user_id, user)
    requests = await db.merchant_requests.find({"merchant_id": user_id}).sort("created_at", -1).to_list(100)
    for r in requests:
        r.pop("_id", None)
    return {"requests": requests, "count": len(requests)}


@router.get("/requests/{request_id}")
async def get_merchant_request_detail(
    request_id: str,
    user: dict = Depends(require_role("merchant"))
):
    user_id = str(user["_id"])
    req = await db.merchant_requests.find_one({"id": request_id, "merchant_id": user_id})
    if not req:
        raise HTTPException(status_code=404, detail="Request not found or access denied")
    req.pop("_id", None)
    return {"request": req}


@router.post("/requests/{request_id}/response")
async def respond_to_farmer_request(
    request_id: str,
    body: MerchantRequestResponse,
    request: Request,
    user: dict = Depends(require_role("merchant"))
):
    user_id = str(user["_id"])
    existing = await db.merchant_requests.find_one({"id": request_id, "merchant_id": user_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Request not found or access denied")

    valid_statuses = ["New", "Under Review", "Response Ready", "Awaiting Farmer", "Pilot Fulfillment", "Completed (Demo)"]
    if body.status not in valid_statuses:
        raise HTTPException(status_code=400, detail=f"Invalid lifecycle status. Allowed: {valid_statuses}")

    now_iso = datetime.now(timezone.utc).isoformat()
    new_entry = {
        "status": body.status,
        "timestamp": now_iso,
        "note": body.notes or f"Merchant updated status to {body.status}"
    }

    timeline = existing.get("timeline", [])
    timeline.append(new_entry)

    update_fields = {
        "status": body.status,
        "merchant_notes": body.notes,
        "response_quote": body.response_quote,
        "timeline": timeline,
        "updated_at": now_iso
    }

    await db.merchant_requests.update_one({"id": request_id, "merchant_id": user_id}, {"$set": update_fields})
    await log_audit_event("MERCHANT_REQUEST_RESPONDED", user_id, "MerchantRequest", request_id, update_fields, request)

    updated = await db.merchant_requests.find_one({"id": request_id, "merchant_id": user_id})
    if updated:
        updated.pop("_id", None)
    return {"message": "Response submitted successfully / मर्चेंट प्रतिक्रिया सफलतापूर्वक दर्ज हुई", "request": updated}


@router.put("/requests/{request_id}/status")
async def update_request_status(
    request_id: str,
    body: Dict[str, Any],
    request: Request,
    user: dict = Depends(require_role("merchant"))
):
    user_id = str(user["_id"])
    target_status = body.get("status")
    note = body.get("note", f"Status changed to {target_status}")

    valid_statuses = ["New", "Under Review", "Response Ready", "Awaiting Farmer", "Pilot Fulfillment", "Completed (Demo)"]
    if target_status not in valid_statuses:
        raise HTTPException(status_code=400, detail=f"Invalid status. Must be one of: {valid_statuses}")

    existing = await db.merchant_requests.find_one({"id": request_id, "merchant_id": user_id})
    if not existing:
        raise HTTPException(status_code=404, detail="Request not found or access denied")

    now_iso = datetime.now(timezone.utc).isoformat()
    timeline = existing.get("timeline", [])
    timeline.append({"status": target_status, "timestamp": now_iso, "note": note})

    update_fields = {
        "status": target_status,
        "timeline": timeline,
        "updated_at": now_iso
    }
    await db.merchant_requests.update_one({"id": request_id, "merchant_id": user_id}, {"$set": update_fields})
    await log_audit_event("MERCHANT_REQUEST_STATUS_UPDATED", user_id, "MerchantRequest", request_id, update_fields, request)

    updated = await db.merchant_requests.find_one({"id": request_id, "merchant_id": user_id})
    if updated:
        updated.pop("_id", None)
    return {"message": "Request status updated / अनुरोध स्थिति अपडेट हुई", "request": updated}


# -------------------------------------------------------------
# 7. NOTIFICATIONS
# -------------------------------------------------------------
@router.get("/notifications")
async def get_merchant_notifications(user: dict = Depends(require_role("merchant"))):
    user_id = str(user["_id"])
    await ensure_merchant_seed_data(user_id, user)
    notifs = await db.merchant_notifications.find({"merchant_id": user_id}).sort("created_at", -1).to_list(100)
    for n in notifs:
        n.pop("_id", None)
    return {"notifications": notifs, "count": len(notifs)}


@router.put("/notifications/{notif_id}/read")
async def mark_notification_read(
    notif_id: str,
    user: dict = Depends(require_role("merchant"))
):
    user_id = str(user["_id"])
    await db.merchant_notifications.update_one({"id": notif_id, "merchant_id": user_id}, {"$set": {"read": True}})
    return {"ok": True, "id": notif_id}


# -------------------------------------------------------------
# 8. VIEW-ONLY PILOT SETTLEMENTS (SECTION 13)
# -------------------------------------------------------------
@router.get("/settlements")
async def get_merchant_settlements(user: dict = Depends(require_role("merchant"))):
    user_id = str(user["_id"])
    now = datetime.now(timezone.utc)
    records = await db.settlements.find({"merchant_id": user_id}).sort("created_at", -1).to_list(100)

    sample_settlements = [
        {
            "id": "SETTL-DEMO-01",
            "transaction_id": "TXN-SP-2026-0925-110",
            "indicative_order_value": 42800.0,
            "indicative_merchant_amount": 42800.0,
            "status": "Pilot",
            "expected_timeline": "T+1 Morning Pilot Batch",
            "bank_mask": "•••• 4471",
            "created_at": (now - timedelta(days=1)).strftime("%Y-%m-%d"),
            "is_demo": True
        },
        {
            "id": "SETTL-DEMO-02",
            "transaction_id": "TXN-SP-2026-0926-204",
            "indicative_order_value": 38200.0,
            "indicative_merchant_amount": 38200.0,
            "status": "Planned",
            "expected_timeline": "T+1 Morning Pilot Batch",
            "bank_mask": "•••• 4471",
            "created_at": now.strftime("%Y-%m-%d"),
            "is_demo": True
        },
        {
            "id": "SETTL-DEMO-03",
            "transaction_id": "TXN-SP-2026-0924-089",
            "indicative_order_value": 51600.0,
            "indicative_merchant_amount": 51600.0,
            "status": "Demo Completed",
            "expected_timeline": "Completed (Simulated Record)",
            "bank_mask": "•••• 4471",
            "created_at": (now - timedelta(days=3)).strftime("%Y-%m-%d"),
            "is_demo": True
        }
    ]

    return {
        "settlements": sample_settlements,
        "disclaimer_en": "Settlement information shown here is part of the pilot/demo architecture. No real merchant payout or bank settlement is processed through this screen.",
        "disclaimer_hi": "यहाँ दिखाई गई सेटलमेंट जानकारी पायलट/डेमो आर्किटेक्चर का हिस्सा है। इस स्क्रीन के माध्यम से कोई वास्तविक मर्चेंट भुगतान या बैंक सेटलमेंट प्रोसेस नहीं किया जाता है।",
        "pilot_mode": True
    }


# -------------------------------------------------------------
# 9. JOURNEY STATUS & PROFILE COMPLETION (SECTION 15)
# -------------------------------------------------------------
@router.get("/journey-status")
async def get_merchant_journey_status(user: dict = Depends(require_role("merchant"))):
    user_id = str(user["_id"])
    await ensure_merchant_seed_data(user_id, user)

    profile = await db.merchant_profiles.find_one({"user_id": user_id})
    shop = await db.merchant_shops.find_one({"merchant_id": user_id})
    kyc = await db.merchant_kyc.find_one({"merchant_id": user_id})
    products_count = await db.merchant_products.count_documents({"merchant_id": user_id})

    score = 0
    # Step weights:
    # 1. Mobile auth: 15% (done upon login)
    score += 15
    # 2. Business profile: 20%
    has_profile = bool(profile and profile.get("business_name") and profile.get("district"))
    if has_profile: score += 20
    # 3. Shop details: 20%
    has_shop = bool(shop and shop.get("shop_address") and shop.get("service_areas"))
    if has_shop: score += 20
    # 4. Demo KYC: 20%
    has_kyc = bool(kyc and kyc.get("pan_mask"))
    if has_kyc: score += 20
    # 5. Product catalog & Inventory: 25%
    has_products = products_count >= 1
    if has_products: score += 25

    pct = min(100, score)
    status_msg = "Merchant journey completed" if pct == 100 else f"Profile {pct}% completed"
    status_msg_hi = "मर्चेंट प्रोफ़ाइल और सेटअप पूर्ण" if pct == 100 else f"प्रोफ़ाइल {pct}% पूर्ण"

    steps = [
        {"id": "auth", "title": "Mobile Authentication", "title_hi": "मोबाइल प्रमाणीकरण", "status": "completed", "target": "/merchant/dashboard"},
        {"id": "profile", "title": "Business Profile", "title_hi": "व्यवसाय प्रोफ़ाइल", "status": "completed" if has_profile else "pending", "target": "/merchant/profile"},
        {"id": "shop", "title": "Shop & Krishi Kendra", "title_hi": "दुकान व सेवा केंद्र", "status": "completed" if has_shop else "pending", "target": "/merchant/shop"},
        {"id": "kyc", "title": "Demo KYC", "title_hi": "डेमो केवाईसी", "status": "completed" if has_kyc else "pending", "target": "/merchant/kyc"},
        {"id": "products", "title": "Product Catalog & Stock", "title_hi": "उत्पाद कैटलॉग व स्टॉक", "status": "completed" if has_products else "pending", "target": "/merchant/products"}
    ]

    return {
        "title": "Merchant Profile & Setup Completion",
        "title_hi": "मर्चेंट प्रोफ़ाइल और सेटअप पूर्णता",
        "completion_percentage": pct,
        "status_label": status_msg,
        "status_label_hi": status_msg_hi,
        "steps": steps,
        "disclaimer_en": "Profile completion indicates portal setup status only. It does not imply credit approval, financing eligibility, or merchant licensing.",
        "disclaimer_hi": "प्रोफ़ाइल पूर्णता केवल पोर्टल सेटअप स्थिति दर्शाती है। यह क्रेडिट स्वीकृति, वित्तपोषण पात्रता या मर्चेंट लाइसेंसिंग का संकेत नहीं देती है।"
    }


# -------------------------------------------------------------
# 10. COMPREHENSIVE MERCHANT DASHBOARD (SECTION 14)
# -------------------------------------------------------------
@router.get("/dashboard")
async def get_merchant_dashboard(user: dict = Depends(require_role("merchant"))):
    user_id = str(user["_id"])
    await ensure_merchant_seed_data(user_id, user)

    # 1. Profile & Shop
    profile = await db.merchant_profiles.find_one({"user_id": user_id})
    shop = await db.merchant_shops.find_one({"merchant_id": user_id})

    # 2. Products & Inventory Stats
    products = await db.merchant_products.find({"merchant_id": user_id}).to_list(500)
    total_products = len(products)
    active_products = len([p for p in products if p.get("is_active", True)])
    low_stock_list = [p for p in products if p.get("stock_status") == "Low Stock"]
    out_of_stock_list = [p for p in products if p.get("stock_status") == "Out of Stock"]
    est_value = sum(p.get("selling_price", 0.0) * p.get("available_stock", 0) for p in products)

    # 3. Inbound Requests
    requests = await db.merchant_requests.find({"merchant_id": user_id}).sort("created_at", -1).to_list(10)
    new_requests = [r for r in requests if r.get("status") == "New"]
    pilot_fulfillment = [r for r in requests if r.get("status") == "Pilot Fulfillment"]

    for r in requests:
        r.pop("_id", None)
    for p in low_stock_list:
        p.pop("_id", None)

    # 4. Profile Completion
    journey = await get_merchant_journey_status(user)

    # 5. Notifications
    notifs = await db.merchant_notifications.find({"merchant_id": user_id}).sort("created_at", -1).to_list(5)
    for n in notifs:
        n.pop("_id", None)

    # 6. Legacy / Pilot Summary Metrics
    txns = await db.transactions.find({"merchant_id": user_id}).to_list(2000)
    if not txns:
        txns = await db.payment_transactions.find({"merchant_id": user_id}).to_list(2000)

    today = datetime.now(timezone.utc).date().isoformat()
    todays_collection = sum(
        t.get("amount", 0.0) for t in txns
        if str(t.get("status", "")).upper() in ("SUCCESS", "SUCCESSFUL") and str(t.get("created_at", "")).startswith(today)
    )

    clean_profile = dict(profile) if profile else {}
    clean_profile.pop("_id", None)
    clean_shop = dict(shop) if shop else {}
    clean_shop.pop("_id", None)

    return {
        "merchant": {
            "business_name": clean_profile.get("business_name", "Shakti Krishi Seva Kendra"),
            "owner_name": clean_profile.get("owner_name", "Vikram Sharma"),
            "mobile": clean_profile.get("mobile", "9000000002"),
            "district": clean_profile.get("district", "Sitapur"),
            "business_type": clean_profile.get("business_type", "Krishi Seva Kendra"),
            "kyc_status": "Demo Verification"
        },
        "shop": clean_shop,
        "kpis": {
            "completion_percentage": journey["completion_percentage"],
            "active_products": active_products,
            "total_products": total_products,
            "low_stock_count": len(low_stock_list),
            "out_of_stock_count": len(out_of_stock_list),
            "new_farmer_requests": len(new_requests),
            "total_requests": len(requests),
            "estimated_inventory_value": round(est_value, 2),
            "todays_indicative_collection": round(todays_collection, 2)
        },
        "pilot_matching": DEMO_MERCHANT_MATCHING_RULES,
        "recent_requests": requests[:5],
        "inventory_alerts": low_stock_list[:5],
        "notifications": notifs,
        "journey": journey,
        "settlement_status": "Pilot (Simulated T+1)",
        "pilot_notice": "Merchant 2.0 operates within a simulated pilot architecture. No real bank or lender APIs are engaged."
    }


# -------------------------------------------------------------
# 11. LEGACY / COMPATIBILITY ROUTES (PRESERVE PHASE 1 FOUNDATION)
# -------------------------------------------------------------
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
