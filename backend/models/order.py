from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime, timezone
import secrets
from backend.models.enums import OrderStatus, EligibleCategory

class OrderItem(BaseModel):
    product_name: str
    category: EligibleCategory = EligibleCategory.SEEDS
    quantity: float = 1.0
    unit: str = "Kg"  # Kg | Bags | Litre | Units
    unit_price: float
    total_price: float


class OrderCreate(BaseModel):
    merchant_id: str
    merchant_name: str
    items: List[OrderItem]
    eligible_category: EligibleCategory = EligibleCategory.SEEDS
    total_amount: float = Field(..., gt=0)
    note: Optional[str] = None


class Order(BaseModel):
    order_id: str = Field(default_factory=lambda: f"ORD-SP-{datetime.now(timezone.utc).strftime('%Y%m')}-{secrets.token_hex(4).upper()}")
    farmer_id: str
    farmer_name: str
    merchant_id: str
    merchant_name: str
    items: List[OrderItem]
    eligible_category: EligibleCategory
    total_amount: float
    status: OrderStatus = OrderStatus.PENDING
    delivery_otp_required: bool = True
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    updated_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
