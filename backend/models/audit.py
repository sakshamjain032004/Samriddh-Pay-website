from pydantic import BaseModel, Field
from typing import Optional, Dict, Any
from datetime import datetime, timezone
import secrets

class AuditLogEntry(BaseModel):
    event_id: str = Field(default_factory=lambda: f"AUDIT-{secrets.token_hex(6).upper()}")
    actor_user_id: Optional[str] = None
    action: str
    entity_type: Optional[str] = None
    entity_id: Optional[str] = None
    ip_address: Optional[str] = "127.0.0.1"
    user_agent: Optional[str] = "System"
    metadata: Dict[str, Any] = Field(default_factory=dict)
    mode: str = "PILOT_SIMULATION"
    timestamp: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
