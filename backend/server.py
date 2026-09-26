import logging
import random
from datetime import datetime, timezone, timedelta
from fastapi import FastAPI, APIRouter
from starlette.middleware.cors import CORSMiddleware
from backend.config import (
    CORS_ORIGINS, FARMER_DEMO_MOBILE, FARMER_DEMO_PASSWORD,
    MERCHANT_DEMO_MOBILE, MERCHANT_DEMO_PASSWORD,
    ADMIN_DEMO_EMAIL, ADMIN_DEMO_PASSWORD
)
from backend.database import db, client, use_mongo, create_database_indexes
from backend.dependencies import hash_password, verify_password
from backend.models.enums import UserRole, AccountStatus
from backend.models.farmer import FarmerProfile
from backend.models.merchant import MerchantProfile
from backend.models.credit import CreditLimit
from backend.routes.auth import router as auth_router
from backend.routes.farmer import router as farmer_router
from backend.routes.merchant import router as merchant_router
from backend.routes.admin import router as admin_router
from backend.routes.public import router as public_router

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger("samriddh")

app = FastAPI(
    title="Samriddh Pay API (Pilot Foundation)",
    description="AgriCredit + Farmer Commerce Foundation for UP StartInUP",
    version="2.0.0-pilot"
)

# Include Domain Routers under /api
app.include_router(public_router, prefix="/api")
app.include_router(auth_router, prefix="/api")
app.include_router(farmer_router, prefix="/api")
app.include_router(merchant_router, prefix="/api")
app.include_router(admin_router, prefix="/api")

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=CORS_ORIGINS,
    allow_methods=["*"],
    allow_headers=["*"],
)


async def seed_demo_account(role: str, mobile: str, password: str, name: str, email: str = None, business_name: str = None):
    query = {"role": role}
    if mobile:
        query["mobile"] = mobile
    elif email:
        query["email"] = email

    existing = await db.users.find_one(query)
    if existing:
        if not verify_password(password, existing.get("password_hash", "")):
            await db.users.update_one({"_id": existing["_id"]}, {"$set": {"password_hash": hash_password(password)}})
        user_id = str(existing["_id"])
    else:
        doc = {
            "name": name,
            "mobile": mobile,
            "email": email,
            "role": role,
            "business_name": business_name,
            "status": AccountStatus.ACTIVE.value,
            "password_hash": hash_password(password),
            "created_at": datetime.now(timezone.utc).isoformat(),
            "updated_at": datetime.now(timezone.utc).isoformat()
        }
        res = await db.users.insert_one(doc)
        user_id = str(res.inserted_id)

    # Ensure profile foundation exists
    if role == "farmer":
        p = await db.farmer_profiles.find_one({"user_id": user_id})
        if not p:
            prof = FarmerProfile(
                user_id=user_id,
                farmer_name=name,
                mobile=mobile or "",
                village="Barabanki Agri Cluster",
                district="Barabanki",
                state="Uttar Pradesh",
                landholding_area=3.5,
                crop_details=["Paddy", "Wheat", "Mustard"]
            )
            await db.farmer_profiles.insert_one(prof.model_dump())
        cl = await db.credit_limits.find_one({"farmer_id": user_id})
        if not cl:
            await db.credit_limits.insert_one(CreditLimit(farmer_id=user_id, approved_limit=75000.0, available_limit=75000.0).model_dump())

    elif role == "merchant":
        p = await db.merchant_profiles.find_one({"user_id": user_id})
        if not p:
            prof = MerchantProfile(
                user_id=user_id,
                business_name=business_name or name,
                owner_name=name,
                mobile=mobile or "",
                district="Barabanki",
                state="Uttar Pradesh",
                business_category="Seeds & Fertilizer Retail"
            )
            await db.merchant_profiles.insert_one(prof.model_dump())

    return user_id


@app.on_event("startup")
async def startup():
    logger.info("Initializing Samriddh Pay 2.0 Backend...")
    await create_database_indexes()

    # Seed required protected demo accounts
    farmer_id = await seed_demo_account(
        "farmer", FARMER_DEMO_MOBILE, FARMER_DEMO_PASSWORD,
        "Ramesh Kumar", "ramesh@samriddh.test"
    )
    merchant_id = await seed_demo_account(
        "merchant", MERCHANT_DEMO_MOBILE, MERCHANT_DEMO_PASSWORD,
        "Sharma Agri Store", "sharma@samriddh.test", business_name="Sharma Agri Store"
    )
    # Seed Admin account
    await seed_demo_account(
        "admin", "9000000000", ADMIN_DEMO_PASSWORD,
        "System Administrator", ADMIN_DEMO_EMAIL
    )

    # Seed initial transactions for demo accounts if none exist (for backward compatibility)
    if await db.transactions.count_documents({"farmer_id": farmer_id}) == 0:
        base = datetime.now(timezone.utc)
        samples = [
            ("Sharma Agri Store", 2500, "Successful", 0),
            ("Kisan Seeds Kendra", 1200, "Successful", 2),
            ("Agro Mandi Mart", 850, "Pending", 3),
            ("Green Fertilizers", 3400, "Successful", 6),
        ]
        for m, amt, st, days_ago in samples:
            ref = "SP" + str(random.randint(10**9, 10**10 - 1))
            doc = {
                "farmer_id": farmer_id, "farmer_name": "Ramesh Kumar",
                "merchant_name": m, "amount": amt, "status": st,
                "reference": ref, "reference_id": ref,
                "created_at": (base - timedelta(days=days_ago)).isoformat(),
            }
            await db.transactions.insert_one(doc)
            await db.payment_transactions.insert_one(dict(doc))

    if await db.transactions.count_documents({"merchant_id": merchant_id}) == 0:
        base = datetime.now(timezone.utc)
        customers = ["Amit Verma", "Rakesh Singh", "Neha Traders", "Priya Devi", "Sunil Yadav", "Mohan Lal"]
        for i in range(24):
            ref = "SP" + str(random.randint(10**9, 10**10 - 1))
            doc = {
                "merchant_id": merchant_id, "merchant_name": "Sharma Agri Store",
                "customer_name": random.choice(customers),
                "amount": random.choice([850, 1200, 2300, 1750, 3400, 640, 5200]),
                "status": random.choices(["Successful", "Pending", "Failed"], weights=[85, 10, 5])[0],
                "reference": ref, "reference_id": ref,
                "created_at": (base - timedelta(days=random.randint(0, 6), hours=random.randint(0, 20))).isoformat(),
            }
            await db.transactions.insert_one(doc)
            await db.payment_transactions.insert_one(dict(doc))

    logger.info("Startup complete. Modular routers, database indexes, and seed accounts ready.")


@app.on_event("shutdown")
async def shutdown():
    if use_mongo and client:
        client.close()
