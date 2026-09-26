from fastapi import APIRouter, Request, HTTPException, Depends, status
from datetime import datetime, timezone
import random
from backend.database import db
from backend.dependencies import (
    hash_password, verify_password, create_token, get_current_user, public_user
)
from backend.models.user import RegisterRequest, LoginRequest
from backend.models.enums import UserRole, AccountStatus
from backend.models.farmer import FarmerProfile
from backend.models.merchant import MerchantProfile
from backend.models.credit import CreditLimit
from backend.services.audit_service import log_audit_event

router = APIRouter(prefix="/auth", tags=["Authentication"])

@router.post("/register")
async def register(body: RegisterRequest, request: Request):
    try:
        norm_role = UserRole.normalize(body.role)
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid role. Must be 'farmer', 'merchant', 'admin', or 'lender'"
        )

    mobile = body.mobile.strip()
    email = body.email.strip().lower() if body.email else None

    # Check duplicate
    existing = await db.users.find_one({"mobile": mobile, "role": norm_role.value})
    if existing:
        await log_audit_event("REGISTER_DUPLICATE_FAILED", None, "User", mobile, {"role": norm_role.value}, request)
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this mobile number already exists for this role / इस नंबर के साथ खाता पहले से मौजूद है"
        )

    user_doc = {
        "name": body.name.strip(),
        "mobile": mobile,
        "email": email,
        "business_name": body.business_name.strip() if body.business_name else None,
        "role": norm_role.value,
        "status": AccountStatus.ACTIVE.value,
        "password_hash": hash_password(body.password),
        "created_at": datetime.now(timezone.utc).isoformat(),
        "updated_at": datetime.now(timezone.utc).isoformat()
    }

    result = await db.users.insert_one(user_doc)
    user_id = str(result.inserted_id)
    user_doc["_id"] = user_id

    # Automatically initialize domain profile foundation based on role
    if norm_role == UserRole.FARMER:
        farmer_prof = FarmerProfile(
            user_id=user_id,
            farmer_name=body.name.strip(),
            mobile=mobile,
            village="Lucknow Rural",
            district="Lucknow",
            state="Uttar Pradesh",
            landholding_area=2.5,
            crop_details=["Wheat", "Mustard"]
        )
        await db.farmer_profiles.insert_one(farmer_prof.model_dump())
        # Initialize zero credit limit
        await db.credit_limits.insert_one(CreditLimit(farmer_id=user_id).model_dump())

    elif norm_role == UserRole.MERCHANT:
        merch_prof = MerchantProfile(
            user_id=user_id,
            business_name=body.business_name or f"{body.name}'s Agri Store",
            owner_name=body.name.strip(),
            mobile=mobile,
            district="Lucknow",
            state="Uttar Pradesh",
            business_category="Agri Inputs & Fertilizers"
        )
        await db.merchant_profiles.insert_one(merch_prof.model_dump())

    token = create_token(user_id, norm_role.value)
    await log_audit_event("REGISTER_SUCCESS", user_id, "User", user_id, {"role": norm_role.value}, request)

    return {
        "token": token,
        "user": public_user(user_doc),
        "pilot_mode": True
    }


@router.post("/login")
async def login(body: LoginRequest, request: Request):
    ident = body.identifier.strip()
    try:
        norm_role = UserRole.normalize(body.role)
    except ValueError:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid role / अमान्य खाता प्रकार"
        )

    user = await db.users.find_one({
        "role": norm_role.value,
        "$or": [{"mobile": ident}, {"email": ident.lower()}]
    })

    if not user or not verify_password(body.password, user.get("password_hash", "")):
        await log_audit_event("LOGIN_FAILED", None, "User", ident, {"role": norm_role.value}, request)
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid credentials. Please check and try again / अमान्य विवरण। कृपया जांचें और पुनः प्रयास करें"
        )

    # Check suspended
    if user.get("status") == AccountStatus.SUSPENDED.value:
        await log_audit_event("LOGIN_SUSPENDED_BLOCKED", str(user["_id"]), "User", str(user["_id"]), {}, request)
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account is suspended. Please contact support / खाता निलंबित है"
        )

    user_id = str(user["_id"])
    token = create_token(user_id, user.get("role", norm_role.value))
    await log_audit_event("LOGIN_SUCCESS", user_id, "User", user_id, {"role": user.get("role")}, request)

    return {
        "token": token,
        "user": public_user(user),
        "pilot_mode": True
    }


@router.get("/me")
async def me(user: dict = Depends(get_current_user)):
    return {
        "user": public_user(user),
        "pilot_mode": True
    }
