from pydantic import BaseModel, Field
from typing import Optional, Dict, Any
from datetime import datetime, timezone
from backend.models.enums import AccountStatus

class MerchantProfileCreate(BaseModel):
    business_name: str
    owner_name: str
    mobile: str
    business_address: Optional[str] = None
    village: Optional[str] = None
    district: Optional[str] = "Lucknow"
    state: Optional[str] = "Uttar Pradesh"
    pincode: Optional[str] = None
    business_category: Optional[str] = "Agri Inputs & Fertilizers"
    settlement_bank_mask: Optional[str] = "•••• 4471"


class MerchantProfile(BaseModel):
    user_id: str
    business_name: str
    owner_name: str
    mobile: str
    business_address: Optional[str] = None
    village: Optional[str] = None
    district: Optional[str] = "Lucknow"
    state: Optional[str] = "Uttar Pradesh"
    pincode: Optional[str] = None
    business_category: str = "Agri Inputs & Fertilizers"
    kyc_status: str = "PENDING_VERIFICATION"
    merchant_status: str = AccountStatus.ACTIVE.value
    settlement_details: Dict[str, Any] = Field(default_factory=lambda: {
        "bank_name": "State Bank of India",
        "account_mask": "•••• 4471",
        "payout_window": "T+1 Morning"
    })
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    updated_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
