from pydantic import BaseModel, Field
from typing import Optional, Dict, Any, List
from datetime import datetime, timezone
import uuid
from backend.models.enums import AccountStatus

# -------------------------------------------------------------
# Merchant Profile Models
# -------------------------------------------------------------
class MerchantProfileCreate(BaseModel):
    business_name: str
    owner_name: str
    mobile: str
    email: Optional[str] = None
    business_address: Optional[str] = None
    village: Optional[str] = None
    district: Optional[str] = "Sitapur"
    state: Optional[str] = "Uttar Pradesh"
    tehsil: Optional[str] = "Maholi"
    pincode: Optional[str] = "261001"
    business_type: Optional[str] = "Krishi Seva Kendra"  # Krishi Seva Kendra, Fertilizer Dealer, Seed Dealer, Agri Input Store, Farm Equipment Dealer, Irrigation Supplier, Agri Machinery Dealer, Other
    business_category: Optional[str] = "Agri Inputs & Fertilizers"
    years_in_business: Optional[int] = 5
    categories_served: Optional[List[str]] = Field(default_factory=lambda: [
        "Fertilizers", "Seeds", "Crop Protection", "Irrigation"
    ])
    operating_hours: Optional[str] = "08:00 AM - 08:00 PM"
    settlement_bank_mask: Optional[str] = "•••• 4471"


class MerchantProfileUpdate(BaseModel):
    business_name: Optional[str] = None
    owner_name: Optional[str] = None
    mobile: Optional[str] = None
    email: Optional[str] = None
    business_address: Optional[str] = None
    village: Optional[str] = None
    district: Optional[str] = None
    state: Optional[str] = None
    tehsil: Optional[str] = None
    pincode: Optional[str] = None
    business_type: Optional[str] = None
    business_category: Optional[str] = None
    years_in_business: Optional[int] = None
    categories_served: Optional[List[str]] = None
    operating_hours: Optional[str] = None


class MerchantProfile(BaseModel):
    user_id: str
    business_name: str = "Shakti Krishi Seva Kendra"
    owner_name: str = "Vikram Sharma"
    mobile: str = "9000000002"
    email: Optional[str] = "vikram.shakti@agri-example.com"
    business_address: Optional[str] = "Shop 14, Main Mandi Road, Rampur Grant"
    village: Optional[str] = "Rampur Grant"
    tehsil: Optional[str] = "Maholi"
    district: Optional[str] = "Sitapur"
    state: Optional[str] = "Uttar Pradesh"
    pincode: Optional[str] = "261001"
    business_type: str = "Krishi Seva Kendra"
    business_category: str = "Agri Inputs & Fertilizers"
    years_in_business: int = 7
    categories_served: List[str] = Field(default_factory=lambda: [
        "Fertilizers", "Seeds", "Crop Protection", "Irrigation"
    ])
    operating_hours: str = "08:00 AM - 08:00 PM"
    kyc_status: str = "Demo Verification"
    merchant_status: str = AccountStatus.ACTIVE.value
    settlement_details: Dict[str, Any] = Field(default_factory=lambda: {
        "bank_name": "State Bank of India",
        "account_mask": "•••• 4471",
        "payout_window": "T+1 Morning"
    })
    is_demo: bool = True
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    updated_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


# -------------------------------------------------------------
# Shop / Krishi Kendra Models
# -------------------------------------------------------------
class MerchantShopUpdate(BaseModel):
    shop_name: Optional[str] = None
    shop_address: Optional[str] = None
    village: Optional[str] = None
    district: Optional[str] = None
    state: Optional[str] = None
    pincode: Optional[str] = None
    store_type: Optional[str] = None
    contact_number: Optional[str] = None
    opening_time: Optional[str] = None
    closing_time: Optional[str] = None
    weekly_off: Optional[str] = None
    service_areas: Optional[List[str]] = None
    categories_served: Optional[List[str]] = None
    store_description: Optional[str] = None
    delivery_mode: Optional[str] = None


class MerchantShop(BaseModel):
    merchant_id: str
    shop_name: str = "Shakti Krishi Seva Kendra"
    shop_address: str = "Shop 14, Main Mandi Road, Rampur Grant"
    village: str = "Rampur Grant"
    district: str = "Sitapur"
    state: str = "Uttar Pradesh"
    pincode: str = "261001"
    store_type: str = "Krishi Seva Kendra (Authorized Dealer)"
    contact_number: str = "9000000002"
    opening_time: str = "08:00 AM"
    closing_time: str = "08:00 PM"
    weekly_off: str = "Sunday"
    service_areas: List[str] = Field(default_factory=lambda: ["Rampur Grant", "Maholi", "Sitapur", "Misrikh"])
    categories_served: List[str] = Field(default_factory=lambda: ["Fertilizers", "Seeds", "Crop Protection", "Irrigation Tools"])
    store_description: str = "Authorized dealer for certified seeds, IFFCO fertilizers, crop protection solutions and micro-irrigation systems in Sitapur district."
    delivery_mode: str = "Pilot / Planned"
    is_demo: bool = True
    updated_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


# -------------------------------------------------------------
# Demo KYC Models
# -------------------------------------------------------------
class MerchantKYCUpdate(BaseModel):
    government_id_type: Optional[str] = None
    government_id_mask: Optional[str] = None
    pan_mask: Optional[str] = None
    gstin_mask: Optional[str] = None
    trade_license_no: Optional[str] = None
    bank_name: Optional[str] = None
    bank_account_mask: Optional[str] = None
    ifsc_mask: Optional[str] = None


class MerchantKYC(BaseModel):
    merchant_id: str
    government_id_type: str = "Aadhaar Card (Simulated / Masked)"
    government_id_mask: str = "•••• •••• 9182"
    pan_mask: str = "•••••912K"
    gstin_mask: str = "09•••••••1Z5"
    trade_license_no: str = "UP/AGRI/2023/8891"
    bank_name: str = "State Bank of India"
    bank_account_mask: str = "•••• 4471"
    ifsc_mask: str = "SBIN0••••••"
    verification_status: str = "Demo Verification"
    disclaimer_en: str = "Demo verification only. No government, bank, tax authority, credit bureau, or third-party verification has been performed."
    disclaimer_hi: str = "यह केवल डेमो सत्यापन है। किसी सरकारी संस्था, बैंक, कर प्राधिकरण, क्रेडिट ब्यूरो या तीसरे पक्ष द्वारा वास्तविक सत्यापन नहीं किया गया है।"
    is_demo: bool = True
    updated_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


# -------------------------------------------------------------
# Product Catalog Models
# -------------------------------------------------------------
class MerchantProductCreate(BaseModel):
    product_name: str
    category: str  # Seeds, Fertilizers, Crop Protection, Irrigation, Farm Equipment, Agricultural Machinery, Solar / Energy, Storage, Other
    brand: str
    sku: Optional[str] = None
    unit: str  # e.g. "50 kg Bag", "1 Litre Bottle", "Pack", "Unit"
    selling_price: float
    available_stock: int = 10
    min_stock_alert: int = 5
    description: Optional[str] = None
    is_active: bool = True


class MerchantProductUpdate(BaseModel):
    product_name: Optional[str] = None
    category: Optional[str] = None
    brand: Optional[str] = None
    sku: Optional[str] = None
    unit: Optional[str] = None
    selling_price: Optional[float] = None
    available_stock: Optional[int] = None
    min_stock_alert: Optional[int] = None
    description: Optional[str] = None
    is_active: Optional[bool] = None


class MerchantProduct(BaseModel):
    id: str = Field(default_factory=lambda: "PRD-" + uuid.uuid4().hex[:8].upper())
    merchant_id: str
    product_name: str
    category: str
    brand: str
    sku: str
    unit: str
    selling_price: float
    available_stock: int
    min_stock_alert: int = 5
    description: Optional[str] = None
    is_active: bool = True
    stock_status: str = "In Stock"  # In Stock, Low Stock, Out of Stock
    is_demo: bool = True
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    updated_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class MerchantInventoryUpdate(BaseModel):
    available_stock: int
    min_stock_alert: Optional[int] = None
    selling_price: Optional[float] = None
    is_active: Optional[bool] = None


# -------------------------------------------------------------
# Farmer Request Models
# -------------------------------------------------------------
class MerchantRequestResponse(BaseModel):
    status: str  # New, Under Review, Response Ready, Awaiting Farmer, Pilot Fulfillment, Completed (Demo)
    notes: Optional[str] = None
    response_quote: Optional[float] = None


class MerchantRequest(BaseModel):
    id: str = Field(default_factory=lambda: "REQ-MR-" + uuid.uuid4().hex[:8].upper())
    merchant_id: str
    farmer_id: str
    farmer_masked_name: str = "Ramesh K. (Farmer)"
    village: str = "Rampur Grant"
    district: str = "Sitapur"
    crop: str = "Wheat"
    category: str = "Fertilizers"
    product_name: str = "DAP & Urea Fertilizer (50kg)"
    quantity: str = "4 Bags"
    indicative_amount: float = 5800.0
    status: str = "New"  # New, Under Review, Response Ready, Awaiting Farmer, Pilot Fulfillment, Completed (Demo)
    farmer_need_id: Optional[str] = None
    merchant_notes: Optional[str] = None
    response_quote: Optional[float] = None
    timeline: List[Dict[str, str]] = Field(default_factory=lambda: [
        {"status": "New", "timestamp": datetime.now(timezone.utc).isoformat(), "note": "Pilot request received from farmer need"}
    ])
    is_demo: bool = True
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    updated_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


# -------------------------------------------------------------
# Notification Models
# -------------------------------------------------------------
class MerchantNotification(BaseModel):
    id: str = Field(default_factory=lambda: "NOTIF-M-" + uuid.uuid4().hex[:8].upper())
    merchant_id: str
    category: str  # Action Required, Farmer Request, Inventory Alert, System Update, Pilot Update
    title: str
    title_hi: str
    message: str
    message_hi: str
    link: Optional[str] = None
    read: bool = False
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


# -------------------------------------------------------------
# Settlement Pilot Models
# -------------------------------------------------------------
class MerchantSettlementRecord(BaseModel):
    id: str
    merchant_id: str
    transaction_id: str
    indicative_order_value: float
    indicative_merchant_amount: float
    status: str = "Pilot"  # Not Applicable, Planned, Pilot, Demo Completed
    expected_timeline: str = "T+1 Pilot Batch"
    bank_mask: str = "•••• 4471"
    disclaimer_en: str = "Settlement information shown here is part of the pilot/demo architecture. No real merchant payout or bank settlement is processed through this screen."
    disclaimer_hi: str = "यहाँ दिखाई गई सेटलमेंट जानकारी पायलट/डेमो आर्किटेक्चर का हिस्सा है। इस स्क्रीन के माध्यम से कोई वास्तविक मर्चेंट भुगतान या बैंक सेटलमेंट प्रोसेस नहीं किया जाता है।"
    created_at: str
    is_demo: bool = True
