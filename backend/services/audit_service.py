import logging
import secrets
from datetime import datetime, timezone
from typing import Optional, Dict, Any
from fastapi import Request
from backend.database import db

logger = logging.getLogger("samriddh.audit")

async def log_audit_event(
    action: str,
    actor_user_id: Optional[str] = None,
    entity_type: Optional[str] = None,
    entity_id: Optional[str] = None,
    metadata: Optional[Dict[str, Any]] = None,
    request: Optional[Request] = None
) -> str:
    """Logs an auditable event to the immutable audit_logs collection."""
    ip = "127.0.0.1"
    user_agent = "System"
    if request:
        if request.client:
            ip = request.client.host
        user_agent = request.headers.get("User-Agent", "Unknown")

    event_id = f"AUDIT-{secrets.token_hex(6).upper()}"
    # Ensure sensitive fields like password are never logged
    sanitized_metadata = dict(metadata or {})
    for secret_key in ("password", "password_hash", "token", "jwt", "secret"):
        if secret_key in sanitized_metadata:
            sanitized_metadata[secret_key] = "[REDACTED]"

    doc = {
        "event_id": event_id,
        "action": action,
        "actor_user_id": actor_user_id,
        "entity_type": entity_type,
        "entity_id": entity_id,
        "ip_address": ip,
        "user_agent": user_agent,
        "metadata": sanitized_metadata,
        "mode": "PILOT_SIMULATION",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }

    try:
        await db.audit_logs.insert_one(doc)
    except Exception as e:
        logger.error(f"Failed to record audit log: {e}")

    return event_id
