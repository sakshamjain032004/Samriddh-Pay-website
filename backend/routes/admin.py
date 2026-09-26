from fastapi import APIRouter, Request, HTTPException, Depends, Query, status
from datetime import datetime, timezone
from pydantic import BaseModel
from typing import Optional
from backend.database import db
from backend.dependencies import require_role
from backend.models.enums import UserRole, ApplicationStatus, AccountStatus
from backend.models.credit import CreditLimit
from backend.services.audit_service import log_audit_event

router = APIRouter(prefix="/admin", tags=["Admin Operations"])

class ApplicationReviewRequest(BaseModel):
    status: str  # APPROVED | REJECTED | UNDER_REVIEW
    approved_limit: Optional[float] = None
    review_notes: Optional[str] = "Reviewed by Administrator"


@router.get("/system-summary")
async def admin_system_summary(user: dict = Depends(require_role("admin"))):
    total_users = await db.users.count_documents()
    farmers = await db.users.count_documents({"role": "farmer"})
    merchants = await db.users.count_documents({"role": "merchant"})
    total_txns = await db.payment_transactions.count_documents()
    total_apps = await db.credit_applications.count_documents()
    pending_apps = await db.credit_applications.count_documents({"status": "SUBMITTED"})

    return {
        "total_users": total_users,
        "farmers": farmers,
        "merchants": merchants,
        "total_transactions": total_txns,
        "total_credit_applications": total_apps,
        "pending_reviews": pending_apps,
        "pilot_mode": True
    }


@router.get("/users")
async def admin_list_users(
    role: Optional[str] = None,
    limit: int = Query(50, ge=1, le=200),
    user: dict = Depends(require_role("admin"))
):
    query = {}
    if role:
        query["role"] = role.lower()

    cursor = db.users.find(query).sort("created_at", -1)
    users = await cursor.to_list(limit)
    return {
        "users": [
            {
                "id": str(u.get("_id", "")),
                "name": u.get("name"),
                "mobile": u.get("mobile"),
                "email": u.get("email"),
                "role": u.get("role"),
                "status": u.get("status", AccountStatus.ACTIVE.value),
                "business_name": u.get("business_name"),
                "created_at": u.get("created_at")
            }
            for u in users
        ]
    }


@router.get("/credit-applications")
async def admin_list_applications(
    status: Optional[str] = None,
    limit: int = Query(50, ge=1, le=200),
    user: dict = Depends(require_role("admin"))
):
    query = {}
    if status:
        query["status"] = status.upper()

    cursor = db.credit_applications.find(query).sort("created_at", -1)
    apps = await cursor.to_list(limit)
    return {"applications": apps}


@router.post("/credit-applications/{application_id}/review")
async def admin_review_application(
    application_id: str,
    body: ApplicationReviewRequest,
    request: Request,
    user: dict = Depends(require_role("admin"))
):
    app_doc = await db.credit_applications.find_one({"application_id": application_id})
    if not app_doc:
        raise HTTPException(status_code=404, detail="Credit application not found")

    new_status = body.status.upper()
    farmer_id = app_doc["farmer_id"]

    await db.credit_applications.update_one(
        {"application_id": application_id},
        {"$set": {
            "status": new_status,
            "review_notes": body.review_notes,
            "reviewed_by": str(user["_id"]),
            "updated_at": datetime.now(timezone.utc).isoformat()
        }}
    )

    # If approved, set credit limit
    if new_status == "APPROVED":
        limit_amount = body.approved_limit or app_doc.get("requested_amount", 50000.0)
        await db.credit_limits.update_one(
            {"farmer_id": farmer_id},
            {"$set": {
                "approved_limit": limit_amount,
                "available_limit": limit_amount,
                "status": "ACTIVE",
                "updated_at": datetime.now(timezone.utc).isoformat()
            }},
            upsert=True
        )

    await log_audit_event(
        "ADMIN_APPLICATION_REVIEW",
        str(user["_id"]),
        "CreditApplication",
        application_id,
        {"status": new_status, "notes": body.review_notes},
        request
    )

    return {
        "ok": True,
        "application_id": application_id,
        "status": new_status,
        "message": f"Application marked as {new_status}"
    }


@router.get("/audit-logs")
async def admin_get_audit_logs(
    limit: int = Query(50, ge=1, le=200),
    user: dict = Depends(require_role("admin"))
):
    cursor = db.audit_logs.find().sort("timestamp", -1)
    logs = await cursor.to_list(limit)
    return {
        "audit_logs": [
            {
                "event_id": l.get("event_id"),
                "action": l.get("action"),
                "actor_user_id": l.get("actor_user_id"),
                "entity_type": l.get("entity_type"),
                "entity_id": l.get("entity_id"),
                "ip_address": l.get("ip_address"),
                "metadata": l.get("metadata"),
                "timestamp": l.get("timestamp")
            }
            for l in logs
        ]
    }
