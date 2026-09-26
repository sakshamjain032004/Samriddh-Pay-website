from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime, timezone
import secrets

class Notification(BaseModel):
    notification_id: str = Field(default_factory=lambda: f"NOTIF-{secrets.token_hex(4).upper()}")
    user_id: str
    title: str
    message: str
    category: str = "SYSTEM"  # SYSTEM | CREDIT | ORDER | SETTLEMENT
    read: bool = False
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class SupportTicket(BaseModel):
    ticket_id: str = Field(default_factory=lambda: f"TCK-{secrets.token_hex(4).upper()}")
    user_id: Optional[str] = None
    name: str
    email: Optional[str] = None
    mobile: Optional[str] = None
    category: str = "GENERAL"  # PAYMENT | CREDIT | ONBOARDING | GENERAL
    subject: str
    description: str
    status: str = "OPEN"  # OPEN | IN_PROGRESS | RESOLVED | CLOSED
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
