import os
from pathlib import Path
from dotenv import load_dotenv

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Database Configuration
MONGO_URL = os.environ.get("MONGO_URL", "mongodb://localhost:27017")
DB_NAME = os.environ.get("DB_NAME", "samriddh_pay_db")

# Authentication & Security
JWT_SECRET = os.environ.get("JWT_SECRET", "samriddh_pay_up_startinup_pilot_secret_key_2026")
JWT_ALGORITHM = "HS256"
TOKEN_TTL_DAYS = 7

# CORS Configuration
CORS_ORIGINS_RAW = os.environ.get(
    "CORS_ORIGINS",
    "http://localhost:3000,http://127.0.0.1:3000,https://samriddh-pay-app.vercel.app"
)
CORS_ORIGINS = [o.strip() for o in CORS_ORIGINS_RAW.split(",") if o.strip()]

# Demo & Test Credentials (Protected)
FARMER_DEMO_MOBILE = os.environ.get("FARMER_DEMO_MOBILE", "9000000001")
FARMER_DEMO_PASSWORD = os.environ.get("FARMER_DEMO_PASSWORD", "Farmer@123")
MERCHANT_DEMO_MOBILE = os.environ.get("MERCHANT_DEMO_MOBILE", "9000000002")
MERCHANT_DEMO_PASSWORD = os.environ.get("MERCHANT_DEMO_PASSWORD", "Merchant@123")
ADMIN_DEMO_EMAIL = os.environ.get("ADMIN_DEMO_EMAIL", "admin@samriddh.local")
ADMIN_DEMO_PASSWORD = os.environ.get("ADMIN_DEMO_PASSWORD", "Admin@123")
