from datetime import datetime, timezone, timedelta
from typing import Optional, Dict, Any, List
from fastapi import Request, HTTPException, Depends, status
import bcrypt
import jwt
from backend.config import JWT_SECRET, JWT_ALGORITHM, TOKEN_TTL_DAYS
from backend.database import db, use_mongo
from backend.models.enums import UserRole, AccountStatus
from backend.models.user import PublicUser

def hash_password(password: str) -> str:
    return bcrypt.hashpw(password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")


def verify_password(plain: str, hashed: str) -> bool:
    try:
        return bcrypt.checkpw(plain.encode("utf-8"), hashed.encode("utf-8"))
    except Exception:
        return False


def create_token(user_id: str, role: str, extra: Optional[Dict[str, Any]] = None) -> str:
    payload = {
        "sub": str(user_id),
        "role": str(role).lower(),
        "exp": datetime.now(timezone.utc) + timedelta(days=TOKEN_TTL_DAYS),
        "type": "access",
        "iss": "samriddh-pay-pilot",
    }
    if extra:
        payload.update(extra)
    return jwt.encode(payload, JWT_SECRET, algorithm=JWT_ALGORITHM)


def decode_token(token: str) -> Dict[str, Any]:
    try:
        return jwt.decode(token, JWT_SECRET, algorithms=[JWT_ALGORITHM])
    except jwt.ExpiredSignatureError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Session expired. Please login again / सत्र समाप्त हो गया"
        )
    except jwt.InvalidTokenError:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid session token / अमान्य टोकन"
        )


def public_user(doc: dict) -> dict:
    return {
        "id": str(doc.get("_id", "")),
        "name": doc.get("name"),
        "role": doc.get("role"),
        "mobile": doc.get("mobile"),
        "email": doc.get("email"),
        "business_name": doc.get("business_name"),
        "status": doc.get("status", AccountStatus.ACTIVE.value),
        "created_at": doc.get("created_at"),
        "mode": "PILOT_SIMULATION"
    }


async def get_current_user(request: Request) -> dict:
    auth_header = request.headers.get("Authorization", "")
    token = auth_header[7:] if auth_header.startswith("Bearer ") else None
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated / प्रमाणीकरण नहीं मिला"
        )

    payload = decode_token(token)
    user_id = payload.get("sub")
    if not user_id:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token payload")

    user = None
    if use_mongo:
        try:
            from bson import ObjectId
            user = await db.users.find_one({"_id": ObjectId(user_id)})
        except Exception:
            pass

    if not user:
        user = await db.users.find_one({"_id": user_id})

    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found / उपयोगकर्ता नहीं मिला"
        )

    # Check account status
    acc_status = user.get("status", AccountStatus.ACTIVE.value)
    if acc_status == AccountStatus.SUSPENDED.value:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Account is suspended. Contact support / खाता निलंबित है"
        )

    return user


def require_role(*allowed_roles: str):
    allowed_normalized = [r.lower() for r in allowed_roles]

    async def checker(user: dict = Depends(get_current_user)) -> dict:
        user_role = str(user.get("role", "")).lower()
        if user_role not in allowed_normalized:
            role_desc = "/".join(allowed_roles)
            raise HTTPException(
                status_code=status.HTTP_403_FORBIDDEN,
                detail=f"This area is restricted to {role_desc} accounts only / यह क्षेत्र केवल {role_desc} के लिए है"
            )
        return user

    return checker


def require_active_account(user: dict = Depends(get_current_user)) -> dict:
    acc_status = user.get("status", AccountStatus.ACTIVE.value)
    if acc_status != AccountStatus.ACTIVE.value:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=f"Action requires an ACTIVE account. Current status: {acc_status}"
        )
    return user
