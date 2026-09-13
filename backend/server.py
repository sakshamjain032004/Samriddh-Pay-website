from dotenv import load_dotenv
from pathlib import Path
import os

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

from fastapi import FastAPI, APIRouter, Request, HTTPException, Depends
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field, BeforeValidator, ConfigDict
from typing import List, Optional, Annotated, Any
from datetime import datetime, timezone, timedelta
from bson import ObjectId
import logging
import random
import bcrypt
import jwt

# ---------------------------------------------------------------------------
# Database
# ---------------------------------------------------------------------------
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

JWT_SECRET = os.environ['JWT_SECRET']
JWT_ALGORITHM = "HS256"
TOKEN_TTL_DAYS = 7

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(name)s - %(levelname)s - %(message)s')
logger = logging.getLogger("samriddh")

app = FastAPI(title="Samriddh Pay API")
api = APIRouter(prefix="/api")

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------
PyObjectId = Annotated[str, BeforeValidator(str)]


def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    try:
        return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))
    except Exception:
        return False


def create_token(user_id: str, role: str) -> str:
    payload = {
        "sub": user_id,
        "role": role,
        "exp": datetime.now(timezone.utc) + timedelta(days=TOKEN_TTL_DAYS),
        "type": "access",
    }
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def public_user(doc: dict) -> dict:
    return {
        "id": str(doc["_id"]),
        "name": doc.get("name"),
        "role": doc.get("role"),
        "mobile": doc.get("mobile"),
        "email": doc.get("email"),
        "business_name": doc.get("business_name"),
        "created_at": doc.get("created_at"),
    }


async def get_current_user(request: Request) -> dict:
    auth_header = request.headers.get("Authorization", "")
    token = auth_header[7:] if auth_header.startswith("Bearer ") else None
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    try:
        payload = jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Session expired. Please login again.")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid session")
    user = await db.users.find_one({"_id": ObjectId(payload["sub"])})
    if not user:
        raise HTTPException(status_code=401, detail="User not found")
    return user


def require_role(role: str):
    async def checker(user: dict = Depends(get_current_user)) -> dict:
        if user.get("role") != role:
            raise HTTPException(status_code=403, detail=f"This area is for {role} accounts only.")
        return user
    return checker


# ---------------------------------------------------------------------------
# Schemas
# ---------------------------------------------------------------------------
class RegisterRequest(BaseModel):
    name: str
    mobile: str
    password: str
    role: str  # 'farmer' | 'merchant'
    email: Optional[str] = None
    business_name: Optional[str] = None


class LoginRequest(BaseModel):
    identifier: str  # mobile or email
    password: str
    role: str


class PaymentRequest(BaseModel):
    merchant_name: str
    amount: float
    note: Optional[str] = None


class CollectionRequest(BaseModel):
    customer_name: str
    amount: float
    note: Optional[str] = None


# ---------------------------------------------------------------------------
# Auth routes
# ---------------------------------------------------------------------------
@api.get("/")
async def root():
    return {"service": "Samriddh Pay API", "status": "ok"}


@api.post("/auth/register")
async def register(body: RegisterRequest):
    if body.role not in ("farmer", "merchant"):
        raise HTTPException(status_code=400, detail="Invalid role")
    mobile = body.mobile.strip()
    email = body.email.strip().lower() if body.email else None
    if len(body.password) < 6:
        raise HTTPException(status_code=400, detail="Password must be at least 6 characters")
    existing = await db.users.find_one({"mobile": mobile, "role": body.role})
    if existing:
        raise HTTPException(status_code=409, detail="An account with this mobile number already exists.")
    doc = {
        "name": body.name.strip(),
        "mobile": mobile,
        "email": email,
        "business_name": body.business_name.strip() if body.business_name else None,
        "role": body.role,
        "password_hash": hash_password(body.password),
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    result = await db.users.insert_one(doc)
    doc["_id"] = result.inserted_id
    token = create_token(str(result.inserted_id), body.role)
    return {"token": token, "user": public_user(doc)}


@api.post("/auth/login")
async def login(body: LoginRequest):
    ident = body.identifier.strip().lower()
    user = await db.users.find_one({
        "role": body.role,
        "$or": [{"mobile": body.identifier.strip()}, {"email": ident}],
    })
    if not user or not verify_password(body.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid credentials. Please check and try again.")
    token = create_token(str(user["_id"]), user["role"])
    return {"token": token, "user": public_user(user)}


@api.get("/auth/me")
async def me(user: dict = Depends(get_current_user)):
    return {"user": public_user(user)}


# ---------------------------------------------------------------------------
# Farmer routes (mock payments)
# ---------------------------------------------------------------------------
@api.get("/farmer/summary")
async def farmer_summary(user: dict = Depends(require_role("farmer"))):
    txns = await db.transactions.find({"farmer_id": str(user["_id"])}).to_list(1000)
    total = sum(t["amount"] for t in txns if t["status"] == "Successful")
    successful = len([t for t in txns if t["status"] == "Successful"])
    pending = len([t for t in txns if t["status"] == "Pending"])
    merchants = len({t["merchant_name"] for t in txns})
    return {
        "total_paid": total,
        "successful": successful,
        "pending": pending,
        "saved_merchants": merchants,
    }


@api.get("/farmer/payments")
async def farmer_payments(user: dict = Depends(require_role("farmer"))):
    txns = await db.transactions.find({"farmer_id": str(user["_id"])}).sort("created_at", -1).to_list(200)
    return {"payments": [serialize_txn(t) for t in txns]}


@api.post("/farmer/pay")
async def farmer_pay(body: PaymentRequest, user: dict = Depends(require_role("farmer"))):
    if body.amount <= 0:
        raise HTTPException(status_code=400, detail="Amount must be greater than zero")
    now = datetime.now(timezone.utc)
    txn = {
        "farmer_id": str(user["_id"]),
        "farmer_name": user.get("name"),
        "merchant_name": body.merchant_name.strip(),
        "amount": round(body.amount, 2),
        "note": body.note,
        "status": "Successful",
        "reference": "SP" + str(random.randint(10**9, 10**10 - 1)),
        "created_at": now.isoformat(),
    }
    result = await db.transactions.insert_one(txn)
    txn["_id"] = result.inserted_id
    return {"payment": serialize_txn(txn)}


# ---------------------------------------------------------------------------
# Merchant routes (mock collections / analytics)
# ---------------------------------------------------------------------------
@api.get("/merchant/summary")
async def merchant_summary(user: dict = Depends(require_role("merchant"))):
    txns = await db.transactions.find({"merchant_id": str(user["_id"])}).to_list(2000)
    today = datetime.now(timezone.utc).date().isoformat()
    todays = sum(t["amount"] for t in txns if t["status"] == "Successful" and str(t.get("created_at", "")).startswith(today))
    total_collection = sum(t["amount"] for t in txns if t["status"] == "Successful")
    successful = len([t for t in txns if t["status"] == "Successful"])
    pending = len([t for t in txns if t["status"] in ("Pending", "Failed")])
    return {
        "todays_collection": todays,
        "total_collection": total_collection,
        "total_transactions": len(txns),
        "successful": successful,
        "pending_failed": pending,
    }


@api.get("/merchant/transactions")
async def merchant_transactions(user: dict = Depends(require_role("merchant"))):
    txns = await db.transactions.find({"merchant_id": str(user["_id"])}).sort("created_at", -1).to_list(500)
    return {"transactions": [serialize_txn(t) for t in txns]}


@api.get("/merchant/activity")
async def merchant_activity(user: dict = Depends(require_role("merchant"))):
    txns = await db.transactions.find({"merchant_id": str(user["_id"]), "status": "Successful"}).to_list(2000)
    days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    buckets = {d: 0 for d in days}
    for t in txns:
        try:
            dt = datetime.fromisoformat(t["created_at"])
            buckets[days[dt.weekday()]] += t["amount"]
        except Exception:
            pass
    return {"activity": [{"day": d, "amount": round(buckets[d], 2)} for d in days]}


@api.post("/merchant/collect")
async def merchant_collect(body: CollectionRequest, user: dict = Depends(require_role("merchant"))):
    if body.amount <= 0:
        raise HTTPException(status_code=400, detail="Amount must be greater than zero")
    now = datetime.now(timezone.utc)
    txn = {
        "merchant_id": str(user["_id"]),
        "merchant_name": user.get("business_name") or user.get("name"),
        "customer_name": body.customer_name.strip(),
        "amount": round(body.amount, 2),
        "note": body.note,
        "status": "Successful",
        "reference": "SP" + str(random.randint(10**9, 10**10 - 1)),
        "created_at": now.isoformat(),
    }
    result = await db.transactions.insert_one(txn)
    txn["_id"] = result.inserted_id
    return {"transaction": serialize_txn(txn)}


# ---------------------------------------------------------------------------
# Contact
# ---------------------------------------------------------------------------
class ContactRequest(BaseModel):
    name: str
    email: str
    message: str
    org: Optional[str] = None


@api.post("/contact")
async def contact(body: ContactRequest):
    doc = body.model_dump()
    doc["created_at"] = datetime.now(timezone.utc).isoformat()
    await db.contact_messages.insert_one(doc)
    return {"ok": True, "message": "Thank you. Our team will reach out shortly."}


def serialize_txn(t: dict) -> dict:
    return {
        "id": str(t["_id"]),
        "merchant_name": t.get("merchant_name"),
        "customer_name": t.get("customer_name"),
        "farmer_name": t.get("farmer_name"),
        "amount": t.get("amount"),
        "status": t.get("status"),
        "note": t.get("note"),
        "reference": t.get("reference"),
        "created_at": t.get("created_at"),
    }


# ---------------------------------------------------------------------------
# Startup: indexes + demo accounts
# ---------------------------------------------------------------------------
async def seed_demo_account(role: str, mobile: str, password: str, name: str, email: str, business_name: str = None):
    existing = await db.users.find_one({"mobile": mobile, "role": role})
    if existing:
        if not verify_password(password, existing["password_hash"]):
            await db.users.update_one({"_id": existing["_id"]}, {"$set": {"password_hash": hash_password(password)}})
        return str(existing["_id"])
    doc = {
        "name": name, "mobile": mobile, "email": email, "role": role,
        "business_name": business_name,
        "password_hash": hash_password(password),
        "created_at": datetime.now(timezone.utc).isoformat(),
    }
    result = await db.users.insert_one(doc)
    return str(result.inserted_id)


@app.on_event("startup")
async def startup():
    await db.users.create_index([("mobile", 1), ("role", 1)])
    # Seed test accounts so evaluators/testers can log in against real backend
    farmer_id = await seed_demo_account(
        "farmer", os.environ["FARMER_DEMO_MOBILE"], os.environ["FARMER_DEMO_PASSWORD"],
        "Ramesh Kumar", "ramesh@samriddh.test")
    merchant_id = await seed_demo_account(
        "merchant", os.environ["MERCHANT_DEMO_MOBILE"], os.environ["MERCHANT_DEMO_PASSWORD"],
        "Sharma Agri Store", "sharma@samriddh.test", business_name="Sharma Agri Store")

    # Seed a few transactions for the test accounts if none exist
    if await db.transactions.count_documents({"farmer_id": farmer_id}) == 0:
        base = datetime.now(timezone.utc)
        samples = [
            ("Sharma Agri Store", 2500, "Successful", 0),
            ("Kisan Seeds", 1200, "Successful", 2),
            ("Agro Mart", 850, "Pending", 3),
            ("Green Fertilizers", 3400, "Successful", 6),
        ]
        for m, amt, st, days_ago in samples:
            await db.transactions.insert_one({
                "farmer_id": farmer_id, "farmer_name": "Ramesh Kumar",
                "merchant_name": m, "amount": amt, "status": st,
                "reference": "SP" + str(random.randint(10**9, 10**10 - 1)),
                "created_at": (base - timedelta(days=days_ago)).isoformat(),
            })
    if await db.transactions.count_documents({"merchant_id": merchant_id}) == 0:
        base = datetime.now(timezone.utc)
        customers = ["Amit Verma", "Rakesh Singh", "Neha Traders", "Priya Devi", "Sunil Yadav", "Mohan Lal"]
        for i in range(24):
            await db.transactions.insert_one({
                "merchant_id": merchant_id, "merchant_name": "Sharma Agri Store",
                "customer_name": random.choice(customers),
                "amount": random.choice([850, 1200, 2300, 1750, 3400, 640, 5200]),
                "status": random.choices(["Successful", "Pending", "Failed"], weights=[85, 10, 5])[0],
                "reference": "SP" + str(random.randint(10**9, 10**10 - 1)),
                "created_at": (base - timedelta(days=random.randint(0, 6), hours=random.randint(0, 20))).isoformat(),
            })
    logger.info("Startup complete. Demo accounts seeded.")


@app.on_event("shutdown")
async def shutdown():
    client.close()


app.include_router(api)
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)
