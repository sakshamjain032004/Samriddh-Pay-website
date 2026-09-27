from pydantic import BaseModel, Field
from typing import Optional, List, Dict, Any
from datetime import datetime, timezone
import uuid
from backend.models.enums import AccountStatus

class FarmerProfileCreate(BaseModel):
    farmer_name: str
    mobile: str
    alt_mobile: Optional[str] = None
    dob: Optional[str] = "1988-06-15"
    gender: Optional[str] = "Male"
    state: Optional[str] = "Uttar Pradesh"
    district: Optional[str] = "Sitapur"
    tehsil: Optional[str] = "Biswan"
    village: Optional[str] = "Rampur Grant"
    pincode: Optional[str] = "261201"
    
    # Agricultural Information
    primary_occupation: Optional[str] = "Farming / Agriculture"
    farming_experience_years: Optional[int] = 14
    farmer_type: Optional[str] = "Small Farmer (Indicative classification)"
    irrigation_availability: Optional[str] = "Tubewell & Canal"
    primary_crops: Optional[List[str]] = Field(default_factory=lambda: ["Wheat", "Mustard"])
    secondary_crops: Optional[List[str]] = Field(default_factory=lambda: ["Paddy", "Pulses"])
    farming_season: Optional[str] = "Rabi / Kharif"
    landholding_area: Optional[float] = 2.5
    landholding_unit: Optional[str] = "Acres"
    crop_details: Optional[List[str]] = Field(default_factory=lambda: ["Wheat", "Mustard"])


class FarmerProfile(BaseModel):
    user_id: str
    farmer_name: str
    mobile: str
    alt_mobile: Optional[str] = None
    dob: Optional[str] = "1988-06-15"
    gender: Optional[str] = "Male"
    state: Optional[str] = "Uttar Pradesh"
    district: Optional[str] = "Sitapur"
    tehsil: Optional[str] = "Biswan"
    village: Optional[str] = "Rampur Grant"
    pincode: Optional[str] = "261201"
    
    primary_occupation: Optional[str] = "Farming / Agriculture"
    farming_experience_years: Optional[int] = 14
    farmer_type: Optional[str] = "Small Farmer (Indicative classification)"
    irrigation_availability: Optional[str] = "Tubewell & Canal"
    primary_crops: List[str] = Field(default_factory=lambda: ["Wheat", "Mustard"])
    secondary_crops: List[str] = Field(default_factory=lambda: ["Paddy", "Pulses"])
    farming_season: Optional[str] = "Rabi / Kharif"
    landholding_area: Optional[float] = 2.5
    landholding_unit: Optional[str] = "Acres"
    crop_details: List[str] = Field(default_factory=lambda: ["Wheat", "Mustard"])
    
    kyc_status: str = "SAMPLE_RECORD"  # "PENDING_VERIFICATION", "SUBMITTED", "SAMPLE_RECORD"
    profile_status: str = AccountStatus.ACTIVE.value
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    updated_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


# ------------------ Land & Khasra Models ------------------
class LandRecordCreate(BaseModel):
    state: str = "Uttar Pradesh"
    district: str = "Sitapur"
    tehsil: str = "Biswan"
    village: str = "Rampur Grant"
    khasra_number: str = "248/1"
    khata_number: Optional[str] = "104"
    land_area: float = 2.5
    unit: str = "Acres"  # Acres, Bigha, Hectare
    ownership_type: str = "Owned"  # Owned, Family-owned, Leased, Sharecropped, Other
    cultivation_status: str = "Active Cultivation"
    irrigation_type: str = "Borewell / Tubewell"
    primary_crop: str = "Wheat"
    season: str = "Rabi"
    verification_status: str = "Sample Record"  # Draft, Submitted, Under Review, Needs Correction, Sample Record


class LandRecord(BaseModel):
    id: str = Field(default_factory=lambda: "LAND-" + uuid.uuid4().hex[:8].upper())
    user_id: str
    state: str
    district: str
    tehsil: str
    village: str
    khasra_number: str
    khata_number: Optional[str] = None
    land_area: float
    unit: str = "Acres"
    ownership_type: str = "Owned"
    cultivation_status: str = "Active Cultivation"
    irrigation_type: str = "Borewell / Tubewell"
    primary_crop: str = "Wheat"
    season: str = "Rabi"
    verification_status: str = "Sample Record"
    is_demo: bool = True
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


# ------------------ Crop Profile Models ------------------
class CropRecordCreate(BaseModel):
    crop_name: str = "Wheat"
    season: str = "Rabi"
    cultivated_area: float = 2.5
    unit: str = "Acres"
    sowing_date: Optional[str] = "2025-11-10"
    expected_harvest_period: Optional[str] = "April 2026"
    irrigation_type: str = "Tubewell"
    farming_method: str = "Conventional with Integrated Nutrients"
    current_stage: str = "Vegetative Growth"  # Land Preparation, Sowing, Germination, Vegetative Growth, Flowering, Fruiting, Harvest Ready, Harvested


class CropRecord(BaseModel):
    id: str = Field(default_factory=lambda: "CROP-" + uuid.uuid4().hex[:8].upper())
    user_id: str
    crop_name: str
    season: str
    cultivated_area: float
    unit: str = "Acres"
    sowing_date: Optional[str] = None
    expected_harvest_period: Optional[str] = None
    irrigation_type: str = "Tubewell"
    farming_method: str = "Conventional"
    current_stage: str = "Vegetative Growth"
    is_demo: bool = True
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


# ------------------ Farm Needs Models ------------------
class FarmNeedCreate(BaseModel):
    category: str = "Fertilizers"  # Seeds, Fertilizers, Crop Protection, Irrigation, Farm Equipment, Animal Husbandry, Soil Testing, Other
    product_name: str = "DAP & Zinc Fertilizer"
    crop: str = "Wheat"
    quantity: str = "4 Bags (50kg each)"
    approx_requirement: Optional[str] = "₹5,400 est."
    required_date: Optional[str] = "2026-10-15"
    farm_location: Optional[str] = "Plot 248/1, Rampur Grant"
    notes: Optional[str] = "Needed for upcoming sowing season"
    status: str = "Submitted"  # Draft, Submitted, Under Review, Matched, Ready for Purchase, Completed, Cancelled


class FarmNeed(BaseModel):
    id: str = Field(default_factory=lambda: "NEED-" + uuid.uuid4().hex[:8].upper())
    user_id: str
    category: str
    product_name: str
    crop: str
    quantity: str
    approx_requirement: Optional[str] = None
    required_date: Optional[str] = None
    farm_location: Optional[str] = None
    notes: Optional[str] = None
    status: str = "Submitted"
    is_demo: bool = True
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


# ------------------ Application Models ------------------
class FarmerApplicationCreate(BaseModel):
    requested_need: str
    crop_name: str
    land_area: float
    indicative_amount: float
    notes: Optional[str] = None


class FarmerApplication(BaseModel):
    id: str = Field(default_factory=lambda: "APP-SP-" + uuid.uuid4().hex[:8].upper())
    user_id: str
    requested_need: str
    crop_name: str
    land_area: float
    indicative_amount: float
    status: str = "Submitted"  # Draft, Submitted, Under Review, Additional Information Required, Indicative Eligibility Available, Partner Review, Decision Pending, Completed, Closed
    notes: Optional[str] = None
    is_demo: bool = True
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


# ------------------ Notification Model ------------------
class FarmerNotification(BaseModel):
    id: str = Field(default_factory=lambda: "NOTIF-" + uuid.uuid4().hex[:8].upper())
    user_id: str
    title: str
    message: str
    type: str = "INFO"  # INFO, ACTION_REQUIRED, UPDATE, SUCCESS
    is_read: bool = False
    action_url: Optional[str] = None
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

