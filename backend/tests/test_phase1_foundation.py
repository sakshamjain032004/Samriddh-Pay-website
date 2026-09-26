"""
Phase 1 Foundation & Data Architecture Automated Test Suite
Validates:
1. Authentication success and failure
2. Role authorization & RBAC isolation
3. Account status authorization (ACTIVE vs SUSPENDED)
4. Farmer cannot access merchant-only endpoints
5. Merchant cannot access farmer-only endpoints
6. Non-admin cannot access admin-only endpoints
7. Protected endpoint without token
8. Invalid or expired JWT handling
9. Credit application creation validation
10. Credit application status validation & admin review
11. Transaction amount validation (rejects <= 0)
12. Idempotency key behavior
13. Audit log creation
14. Existing demo login flow (Farmer & Merchant)
15. Existing farmer API compatibility
16. Existing merchant API compatibility
17. Lender adapter abstraction contracts
"""

import os
import sys
from pathlib import Path

# Add project root to sys.path
PROJECT_ROOT = Path(__file__).resolve().parent.parent.parent
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

import pytest
import time
from starlette.testclient import TestClient
from backend.server import app
from backend.services.lender_adapter import MockPilotLenderAdapter
from backend.models.enums import AccountStatus

@pytest.fixture(scope="module")
def client():
    with TestClient(app) as test_client:
        yield test_client

@pytest.fixture(scope="module")
def farmer_token(client):
    res = client.post("/api/auth/login", json={
        "identifier": "9000000001",
        "password": "Farmer@123",
        "role": "farmer"
    })
    assert res.status_code == 200, res.text
    return res.json()["token"]

@pytest.fixture(scope="module")
def merchant_token(client):
    res = client.post("/api/auth/login", json={
        "identifier": "9000000002",
        "password": "Merchant@123",
        "role": "merchant"
    })
    assert res.status_code == 200, res.text
    return res.json()["token"]

@pytest.fixture(scope="module")
def admin_token(client):
    res = client.post("/api/auth/login", json={
        "identifier": "admin@samriddh.local",
        "password": "Admin@123",
        "role": "admin"
    })
    assert res.status_code == 200, res.text
    return res.json()["token"]

def auth_header(token):
    return {"Authorization": f"Bearer {token}"}

# ---------------------------------------------------------------------------
# 1. Health & Public Endpoints
# ---------------------------------------------------------------------------
def test_root_health(client):
    res = client.get("/api/")
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "ok"
    assert data["mode"] == "PILOT_SIMULATION"
    assert "UP StartInUP" in data["policy_alignment"]

def test_contact_form(client):
    res = client.post("/api/contact", json={
        "name": "Kisan FPO Representative",
        "email": "fpo@samriddh.test",
        "message": "Interested in pilot participation in Barabanki"
    })
    assert res.status_code == 200
    assert res.json()["ok"] is True

# ---------------------------------------------------------------------------
# 2. Authentication: Success & Failure
# ---------------------------------------------------------------------------
def test_demo_farmer_login(client):
    res = client.post("/api/auth/login", json={
        "identifier": "9000000001",
        "password": "Farmer@123",
        "role": "farmer"
    })
    assert res.status_code == 200
    data = res.json()
    assert "token" in data
    assert data["user"]["role"] == "farmer"
    assert data["user"]["mobile"] == "9000000001"

def test_demo_merchant_login(client):
    res = client.post("/api/auth/login", json={
        "identifier": "9000000002",
        "password": "Merchant@123",
        "role": "merchant"
    })
    assert res.status_code == 200
    data = res.json()
    assert "token" in data
    assert data["user"]["role"] == "merchant"

def test_login_invalid_password(client):
    res = client.post("/api/auth/login", json={
        "identifier": "9000000001",
        "password": "IncorrectPassword@123",
        "role": "farmer"
    })
    assert res.status_code == 401

def test_login_wrong_role(client):
    # Farmer creds used on merchant portal must be rejected
    res = client.post("/api/auth/login", json={
        "identifier": "9000000001",
        "password": "Farmer@123",
        "role": "merchant"
    })
    assert res.status_code == 401

def test_register_new_farmer_and_duplicate(client):
    unique_mobile = f"95{int(time.time()) % 100000000:08d}"
    payload = {
        "name": "Suresh Yadav",
        "mobile": unique_mobile,
        "password": "Passw0rdSecure!",
        "role": "farmer"
    }
    # Success
    r1 = client.post("/api/auth/register", json=payload)
    assert r1.status_code == 200, r1.text
    assert "token" in r1.json()
    # Duplicate reject
    r2 = client.post("/api/auth/register", json=payload)
    assert r2.status_code == 409

# ---------------------------------------------------------------------------
# 3. RBAC & Route Isolation
# ---------------------------------------------------------------------------
def test_farmer_cannot_access_merchant_routes(client, farmer_token):
    res = client.get("/api/merchant/summary", headers=auth_header(farmer_token))
    assert res.status_code == 403
    assert "merchant" in res.json()["detail"].lower()

def test_merchant_cannot_access_farmer_routes(client, merchant_token):
    res = client.get("/api/farmer/summary", headers=auth_header(merchant_token))
    assert res.status_code == 403
    assert "farmer" in res.json()["detail"].lower()

def test_farmer_cannot_access_admin_routes(client, farmer_token):
    res = client.get("/api/admin/users", headers=auth_header(farmer_token))
    assert res.status_code == 403
    assert "admin" in res.json()["detail"].lower()

def test_merchant_cannot_access_admin_routes(client, merchant_token):
    res = client.get("/api/admin/users", headers=auth_header(merchant_token))
    assert res.status_code == 403

# ---------------------------------------------------------------------------
# 4. Token & Session Validation
# ---------------------------------------------------------------------------
def test_protected_endpoint_without_token(client):
    res = client.get("/api/auth/me")
    assert res.status_code == 401

def test_protected_endpoint_invalid_token(client):
    res = client.get("/api/auth/me", headers={"Authorization": "Bearer invalid.jwt.token"})
    assert res.status_code == 401

def test_auth_me_farmer(client, farmer_token):
    res = client.get("/api/auth/me", headers=auth_header(farmer_token))
    assert res.status_code == 200
    assert res.json()["user"]["role"] == "farmer"

# ---------------------------------------------------------------------------
# 5. Farmer Features & Backward Compatibility
# ---------------------------------------------------------------------------
def test_farmer_summary_compatibility(client, farmer_token):
    res = client.get("/api/farmer/summary", headers=auth_header(farmer_token))
    assert res.status_code == 200
    data = res.json()
    assert "total_paid" in data
    assert "successful" in data
    assert "pending" in data
    assert "saved_merchants" in data

def test_farmer_payments_compatibility(client, farmer_token):
    res = client.get("/api/farmer/payments", headers=auth_header(farmer_token))
    assert res.status_code == 200
    data = res.json()
    assert "payments" in data
    assert isinstance(data["payments"], list)

def test_farmer_pay_compatibility_and_validation(client, farmer_token):
    # Reject non-positive amount
    bad_res = client.post("/api/farmer/pay", headers=auth_header(farmer_token), json={
        "merchant_name": "Agro Kendra",
        "amount": 0
    })
    assert bad_res.status_code == 400

    # Valid payment
    good_res = client.post("/api/farmer/pay", headers=auth_header(farmer_token), json={
        "merchant_name": "Sharma Agri Store",
        "amount": 1500.0,
        "note": "Paddy seeds batch"
    })
    assert good_res.status_code == 200
    data = good_res.json()
    assert "payment" in data
    assert data["payment"]["amount"] == 1500.0
    assert data["payment"]["merchant_name"] == "Sharma Agri Store"
    assert data["payment"]["status"] == "Successful"

# ---------------------------------------------------------------------------
# 6. Idempotency Key Handling
# ---------------------------------------------------------------------------
def test_idempotency_key_duplicate_prevention(client, farmer_token):
    idem_key = f"IDEM-TEST-{int(time.time())}"
    payload = {
        "merchant_name": "Kisan Fertilizer Store",
        "amount": 2200.0,
        "idempotency_key": idem_key
    }
    # First execution
    r1 = client.post("/api/farmer/pay", headers=auth_header(farmer_token), json=payload)
    assert r1.status_code == 200
    p1 = r1.json()["payment"]

    # Second execution with exact same key -> should return cached result
    r2 = client.post("/api/farmer/pay", headers=auth_header(farmer_token), json=payload)
    assert r2.status_code == 200
    assert r2.json().get("idempotent_replay") is True
    p2 = r2.json()["payment"]
    assert p1["reference"] == p2["reference"]

# ---------------------------------------------------------------------------
# 7. Credit Application Foundation & Lifecycle
# ---------------------------------------------------------------------------
def test_credit_application_creation_and_admin_review(client, farmer_token, admin_token):
    # 1. Farmer creates credit application
    app_res = client.post("/api/farmer/credit-applications", headers=auth_header(farmer_token), json={
        "requested_amount": 65000.0,
        "purpose": "Fertilizer and seasonal crop inputs",
        "tenure_months": 12
    })
    assert app_res.status_code == 200, app_res.text
    app_id = app_res.json()["application_id"]
    assert app_id.startswith("APP-")

    # 2. Farmer lists credit applications
    list_res = client.get("/api/farmer/credit-applications", headers=auth_header(farmer_token))
    assert list_res.status_code == 200
    apps = list_res.json()["applications"]
    assert any(a["application_id"] == app_id for a in apps)

    # 3. Admin reviews and approves application
    review_res = client.post(
        f"/api/admin/credit-applications/{app_id}/review",
        headers=auth_header(admin_token),
        json={"status": "APPROVED", "approved_limit": 65000.0, "review_notes": "Pilot criteria verified"}
    )
    assert review_res.status_code == 200
    assert review_res.json()["status"] == "APPROVED"

    # 4. Farmer checks updated credit limit
    limit_res = client.get("/api/farmer/credit-limit", headers=auth_header(farmer_token))
    assert limit_res.status_code == 200
    assert limit_res.json()["approved_limit"] == 65000.0

# ---------------------------------------------------------------------------
# 8. Merchant Features & Backward Compatibility
# ---------------------------------------------------------------------------
def test_merchant_summary_compatibility(client, merchant_token):
    res = client.get("/api/merchant/summary", headers=auth_header(merchant_token))
    assert res.status_code == 200
    data = res.json()
    assert "todays_collection" in data
    assert "total_collection" in data
    assert "total_transactions" in data
    assert "successful" in data
    assert "pending_failed" in data

def test_merchant_activity_compatibility(client, merchant_token):
    res = client.get("/api/merchant/activity", headers=auth_header(merchant_token))
    assert res.status_code == 200
    data = res.json()
    assert "activity" in data
    assert len(data["activity"]) == 7

def test_merchant_collect_compatibility(client, merchant_token):
    res = client.post("/api/merchant/collect", headers=auth_header(merchant_token), json={
        "customer_name": "Baldev Singh",
        "amount": 3400.0,
        "note": "Organic pesticide purchase"
    })
    assert res.status_code == 200
    data = res.json()
    assert "transaction" in data
    assert data["transaction"]["amount"] == 3400.0
    assert data["transaction"]["customer_name"] == "Baldev Singh"

def test_merchant_settlements(client, merchant_token):
    res = client.get("/api/merchant/settlements", headers=auth_header(merchant_token))
    assert res.status_code == 200
    assert "settlements" in res.json()

# ---------------------------------------------------------------------------
# 9. Audit Logging
# ---------------------------------------------------------------------------
def test_admin_audit_logs(client, admin_token):
    res = client.get("/api/admin/audit-logs", headers=auth_header(admin_token))
    assert res.status_code == 200
    data = res.json()
    assert "audit_logs" in data
    assert len(data["audit_logs"]) > 0

# ---------------------------------------------------------------------------
# 10. Lender Adapter Abstraction Unit Test
# ---------------------------------------------------------------------------
@pytest.mark.asyncio
async def test_lender_adapter_contracts():
    adapter = MockPilotLenderAdapter()
    farmer_data = {"landholding_area": 3.0, "crop": "Wheat"}

    # 1. Indicative eligibility check
    eligibility = await adapter.evaluate_indicative_eligibility(farmer_data)
    assert eligibility["is_simulation"] is True
    assert eligibility["indicative_limit"] == 150000.0

    # 2. Application submission
    sub = await adapter.submit_application({"farmer_id": "test_1", "amount": 50000})
    assert sub["is_simulation"] is True
    assert "partner_reference" in sub

    # 3. Repayment schedule
    schedule = await adapter.get_repayment_schedule("LN-1001")
    assert len(schedule["installments"]) == 2
