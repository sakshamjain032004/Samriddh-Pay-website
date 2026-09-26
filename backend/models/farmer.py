from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime, timezone
from backend.models.enums import AccountStatus

class FarmerProfileCreate(BaseModel):
    farmer_name: str
    mobile: str
    village: Optional[str] = None
    district: Optional[str] = "Lucknow"
    state: Optional[str] = "Uttar Pradesh"
    pincode: Optional[str] = None
    landholding_area: Optional[float] = 0.0
    landholding_unit: Optional[str] = "Acres"  # Acres | Bigha
    crop_details: Optional[List[str]] = Field(default_factory=lambda: ["Wheat", "Mustard"])


class FarmerProfile(BaseModel):
    user_id: str
    farmer_name: str
    mobile: str
    village: Optional[str] = None
    district: Optional[str] = "Lucknow"
    state: Optional[str] = "Uttar Pradesh"
    pincode: Optional[str] = None
    landholding_area: Optional[float] = 0.0
    landholding_unit: Optional[str] = "Acres"
    crop_details: List[str] = Field(default_factory=list)
    kyc_status: str = "PENDING_VERIFICATION"
    profile_status: str = AccountStatus.ACTIVE.value
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    updated_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
