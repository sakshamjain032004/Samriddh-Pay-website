from datetime import datetime, timezone
from typing import Optional, Dict, Any
from backend.database import db

# In-memory fast cache for recent idempotency keys
_idempotency_cache: Dict[str, Dict[str, Any]] = {}

async def check_idempotency(key: str, scope: str) -> Optional[dict]:
    """Returns stored result if idempotency key has already been executed."""
    composite_key = f"{scope}:{key}"
    # Check memory cache first
    if composite_key in _idempotency_cache:
        return _idempotency_cache[composite_key]

    # Check database
    existing = await db.payment_transactions.find_one({"idempotency_key": key})
    if existing:
        return {
            "id": str(existing.get("_id", "")),
            "reference": existing.get("reference_id") or existing.get("reference"),
            "amount": existing.get("amount"),
            "status": existing.get("status"),
            "duplicate": True
        }
    return None


async def save_idempotency(key: str, scope: str, response_data: dict):
    composite_key = f"{scope}:{key}"
    _idempotency_cache[composite_key] = response_data
