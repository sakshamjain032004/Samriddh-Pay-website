from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime, timezone
import secrets
import random
from backend.models.enums import TransactionStatus, TransactionType

# Legacy compatibility schemas
class PaymentRequest(BaseModel):
    merchant_name: str
    amount: float
    note: Optional[str] = None
    category: Optional[str] = "Agri Inputs"
    idempotency_key: Optional[str] = None


class CollectionRequest(BaseModel):
    customer_name: str
    amount: float
    note: Optional[str] = None
    category: Optional[str] = "Produce Sale"
    idempotency_key: Optional[str] = None


class PaymentTransaction(BaseModel):
    transaction_id: str = Field(default_factory=lambda: f"TXN-SP-{datetime.now(timezone.utc).strftime('%Y%m%d')}-{random.randint(100000, 999999)}")
    reference_id: str = Field(default_factory=lambda: "SP" + str(random.randint(10**9, 10**10 - 1)))
    farmer_id: Optional[str] = None
    farmer_name: Optional[str] = None
    merchant_id: Optional[str] = None
    merchant_name: Optional[str] = None
    customer_name: Optional[str] = None
    order_id: Optional[str] = None
    credit_application_id: Optional[str] = None
    amount: float = Field(..., gt=0)
    currency: str = "INR"
    category: str = "Agri Inputs"
    type: TransactionType = TransactionType.DIRECT_PAYMENT
    status: TransactionStatus = TransactionStatus.SUCCESS
    note: Optional[str] = None
    idempotency_key: Optional[str] = None
    mode: str = "PILOT_SIMULATION"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
