from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime, timezone
import secrets
from backend.models.enums import ApplicationStatus, AccountStatus

class CreditApplicationCreate(BaseModel):
    requested_amount: float = Field(..., gt=0)
    purpose: str = "Crop Inputs & Seasonal Planting"
    tenure_months: int = 12
    land_area_acres: Optional[float] = None
    crop_season: Optional[str] = "Kharif 2026"


class CreditApplication(BaseModel):
    application_id: str = Field(default_factory=lambda: f"APP-{datetime.now(timezone.utc).strftime('%Y%m')}-{secrets.token_hex(4).upper()}")
    farmer_id: str
    user_id: str
    requested_amount: float
    purpose: str
    tenure_months: int = 12
    status: ApplicationStatus = ApplicationStatus.SUBMITTED
    review_notes: Optional[str] = "Application submitted for pilot evaluation"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    updated_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class CreditLimit(BaseModel):
    farmer_id: str
    approved_limit: float = 0.0
    available_limit: float = 0.0
    used_limit: float = 0.0
    status: str = "ACTIVE"
    effective_date: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    lender_reference: Optional[str] = "PILOT-INTERNAL-LEDGER"
    updated_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class CreditUsage(BaseModel):
    usage_id: str = Field(default_factory=lambda: f"USE-{secrets.token_hex(5).upper()}")
    farmer_id: str
    order_id: Optional[str] = None
    transaction_id: Optional[str] = None
    amount: float
    category: str
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
