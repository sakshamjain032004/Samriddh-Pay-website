from fastapi import APIRouter, Request
from datetime import datetime, timezone
from pydantic import BaseModel
from typing import Optional
from backend.database import db
from backend.services.audit_service import log_audit_event

router = APIRouter(tags=["Public & System"])

class ContactRequest(BaseModel):
    name: str
    email: str
    message: str
    org: Optional[str] = None


@router.get("/")
async def root():
    return {
        "service": "Samriddh Pay API",
        "status": "ok",
        "mode": "PILOT_SIMULATION",
        "version": "2.0.0-pilot",
        "policy_alignment": "UP StartInUP Startup Policy",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }


@router.post("/contact")
async def contact(body: ContactRequest, request: Request):
    doc = body.model_dump()
    doc["created_at"] = datetime.now(timezone.utc).isoformat()
    await db.contact_messages.insert_one(doc)
    await log_audit_event("CONTACT_SUBMISSION", None, "ContactMessage", None, {"email": body.email, "name": body.name}, request)
    return {"ok": True, "message": "Thank you. Our team will reach out shortly / धन्यवाद। हमारी टीम शीघ्र संपर्क करेगी।"}


@router.get("/system/pilot-status")
async def pilot_status():
    return {
        "project": "Samriddh Pay",
        "version": "2.0.0-pilot",
        "scheme": "UP StartInUP Startup Policy",
        "target_grant": "₹5,00,000 to ₹15,00,000",
        "architecture_mode": "PILOT_SIMULATION_LEDGER",
        "is_production_gateway": False,
        "disclaimer": "This system operates on an internal closed-loop double-entry simulation ledger for field pilots in the Lucknow-Barabanki agri corridor. No live banking funds are routed without RBI-approved Payment Aggregator integration.",
        "cost_model": "100% Free Open-Source Architecture (Zero recurring fees)",
        "features": [
            "Bilingual Hindi & English UI",
            "Role-isolated Farmer, Merchant & Admin Architecture",
            "Centralized Domain Models across 15 Collections",
            "Lender Adapter Abstraction Layer",
            "Audit Trail Logging & Idempotency Foundation",
            "Automated Pytest Quality Verification Suite"
        ],
        "regions": ["Lucknow", "Barabanki", "Sitapur", "Unnao", "Rae Bareli"]
    }
