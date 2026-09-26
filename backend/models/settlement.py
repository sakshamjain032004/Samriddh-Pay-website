from pydantic import BaseModel, Field
from typing import List, Optional
from datetime import datetime, timezone
import random
from backend.models.enums import SettlementStatus

class SettlementCreate(BaseModel):
    amount: float = Field(..., gt=0)
    bank_account_mask: Optional[str] = "•••• 4471"


class Settlement(BaseModel):
    settlement_id: str = Field(default_factory=lambda: f"SETTL-SP-{datetime.now(timezone.utc).strftime('%Y%m%d')}-{random.randint(1000, 9999)}")
    merchant_id: str
    amount: float
    bank_account_mask: str = "•••• 4471"
    status: SettlementStatus = SettlementStatus.PENDING
    transaction_ids: List[str] = Field(default_factory=list)
    payout_window: str = "T+1 Morning Batch (06:00 AM)"
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    settled_at: Optional[str] = None
