from pydantic import BaseModel, Field, EmailStr
from typing import Optional
from datetime import datetime, timezone
from backend.models.enums import UserRole, AccountStatus

class RegisterRequest(BaseModel):
    name: str = Field(..., min_length=2, max_length=100)
    mobile: str = Field(..., pattern=r"^\d{10}$")
    password: str = Field(..., min_length=6)
    role: str  # farmer | merchant | admin | lender
    email: Optional[str] = None
    business_name: Optional[str] = None


class LoginRequest(BaseModel):
    identifier: str  # mobile or email
    password: str
    role: str


class PublicUser(BaseModel):
    id: str
    name: Optional[str] = None
    role: str
    mobile: Optional[str] = None
    email: Optional[str] = None
    business_name: Optional[str] = None
    status: str = AccountStatus.ACTIVE.value
    created_at: Optional[str] = None
    mode: str = "PILOT_SIMULATION"
