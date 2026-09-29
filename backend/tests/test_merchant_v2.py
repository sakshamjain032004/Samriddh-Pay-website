import os
import sys
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parent.parent.parent
if str(PROJECT_ROOT) not in sys.path:
    sys.path.insert(0, str(PROJECT_ROOT))

import pytest
from starlette.testclient import TestClient
from backend.server import app

@pytest.fixture(scope="module")
def client():
    with TestClient(app) as test_client:
        yield test_client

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
def farmer_token(client):
    res = client.post("/api/auth/login", json={
        "identifier": "9000000001",
        "password": "Farmer@123",
        "role": "farmer"
    })
    assert res.status_code == 200, res.text
    return res.json()["token"]

def auth_header(token):
    return {"Authorization": f"Bearer {token}"}


# 1. Merchant Authentication & RBAC
def test_merchant_authentication(client, merchant_token):
    assert isinstance(merchant_token, str) and len(merchant_token) > 10


def test_merchant_rbac_farmer_cannot_access_merchant(client, farmer_token):
    # Farmer must receive 403 on merchant-only endpoints
    r1 = client.get("/api/merchant/dashboard", headers=auth_header(farmer_token))
    assert r1.status_code == 403

    r2 = client.get("/api/merchant/products", headers=auth_header(farmer_token))
    assert r2.status_code == 403

    r3 = client.get("/api/merchant/inventory", headers=auth_header(farmer_token))
    assert r3.status_code == 403

    r4 = client.get("/api/merchant/requests", headers=auth_header(farmer_token))
    assert r4.status_code == 403


def test_unauthenticated_access_rejected(client):
    r = client.get("/api/merchant/dashboard")
    assert r.status_code in (401, 403)


# 2. Merchant Profile CRUD
def test_merchant_profile_crud(client, merchant_token):
    # GET profile
    r = client.get("/api/merchant/profile", headers=auth_header(merchant_token))
    assert r.status_code == 200
    data = r.json()
    assert "business_name" in data
    assert data["kyc_status"] == "Demo Verification"

    # PUT profile
    r_put = client.put("/api/merchant/profile", headers=auth_header(merchant_token), json={
        "business_name": "Shakti Krishi Seva Kendra Updated",
        "years_in_business": 8
    })
    assert r_put.status_code == 200
    assert r_put.json()["profile"]["business_name"] == "Shakti Krishi Seva Kendra Updated"
    assert r_put.json()["profile"]["years_in_business"] == 8


# 3. Shop CRUD
def test_merchant_shop_crud(client, merchant_token):
    # GET shop
    r = client.get("/api/merchant/shop", headers=auth_header(merchant_token))
    assert r.status_code == 200
    shop = r.json()
    assert "shop_name" in shop
    assert "service_areas" in shop
    assert shop["delivery_mode"] == "Pilot / Planned"

    # PUT shop
    r_put = client.put("/api/merchant/shop", headers=auth_header(merchant_token), json={
        "opening_time": "07:30 AM",
        "closing_time": "08:30 PM",
        "weekly_off": "Sunday"
    })
    assert r_put.status_code == 200
    assert r_put.json()["shop"]["opening_time"] == "07:30 AM"


# 4. Demo KYC
def test_merchant_demo_kyc(client, merchant_token):
    r = client.get("/api/merchant/kyc", headers=auth_header(merchant_token))
    assert r.status_code == 200
    kyc = r.json()
    assert kyc["verification_status"] == "Demo Verification"
    assert "Demo verification only" in kyc["disclaimer_en"]
    assert "डेमो सत्यापन" in kyc["disclaimer_hi"]
    assert "••••" in kyc["pan_mask"]

    # PUT demo KYC
    r_put = client.put("/api/merchant/kyc", headers=auth_header(merchant_token), json={
        "trade_license_no": "UP/AGRI/2026/TEST-99"
    })
    assert r_put.status_code == 200
    assert r_put.json()["kyc"]["trade_license_no"] == "UP/AGRI/2026/TEST-99"
    # Status must remain Demo Verification
    assert r_put.json()["kyc"]["verification_status"] == "Demo Verification"


# 5. Product Catalog & Inventory
def test_merchant_product_catalog_and_inventory(client, merchant_token):
    # GET products
    r = client.get("/api/merchant/products", headers=auth_header(merchant_token))
    assert r.status_code == 200
    products = r.json()["products"]
    assert len(products) >= 1

    # POST new product
    r_add = client.post("/api/merchant/products", headers=auth_header(merchant_token), json={
        "product_name": "Zinc Sulphate 21% (10kg)",
        "category": "Fertilizers",
        "brand": "IFFCO",
        "unit": "10 kg Bag",
        "selling_price": 540.0,
        "available_stock": 25,
        "min_stock_alert": 5,
        "description": "Essential zinc fertilizer for paddy and wheat."
    })
    assert r_add.status_code == 200
    new_prod = r_add.json()["product"]
    new_prod_id = new_prod["id"]
    assert new_prod["stock_status"] == "In Stock"

    # PUT product stock in inventory
    r_inv = client.put(f"/api/merchant/inventory/{new_prod_id}", headers=auth_header(merchant_token), json={
        "available_stock": 3,
        "min_stock_alert": 5
    })
    assert r_inv.status_code == 200
    # 3 <= 5 so status must become "Low Stock"
    assert r_inv.json()["product"]["stock_status"] == "Low Stock"

    # GET inventory summary
    r_inv_get = client.get("/api/merchant/inventory", headers=auth_header(merchant_token))
    assert r_inv_get.status_code == 200
    summary = r_inv_get.json()["summary"]
    assert "total_products" in summary
    assert "estimated_inventory_value" in summary

    # DELETE product
    r_del = client.delete(f"/api/merchant/products/{new_prod_id}", headers=auth_header(merchant_token))
    assert r_del.status_code == 200


# 6. Farmer Requests & Safe Lifecycle
def test_merchant_requests_lifecycle(client, merchant_token):
    # GET requests
    r = client.get("/api/merchant/requests", headers=auth_header(merchant_token))
    assert r.status_code == 200
    requests = r.json()["requests"]
    assert len(requests) >= 1
    req_id = requests[0]["id"]

    # GET request detail
    r_det = client.get(f"/api/merchant/requests/{req_id}", headers=auth_header(merchant_token))
    assert r_det.status_code == 200
    detail = r_det.json()["request"]
    assert "farmer_masked_name" in detail
    assert "indicative_amount" in detail

    # POST response quote
    r_resp = client.post(f"/api/merchant/requests/{req_id}/response", headers=auth_header(merchant_token), json={
        "status": "Response Ready",
        "notes": "Available for counter pickup at Rampur Grant Mandi.",
        "response_quote": 5600.0
    })
    assert r_resp.status_code == 200
    assert r_resp.json()["request"]["status"] == "Response Ready"

    # PUT status update
    r_stat = client.put(f"/api/merchant/requests/{req_id}/status", headers=auth_header(merchant_token), json={
        "status": "Pilot Fulfillment",
        "note": "Package prepared for pilot handoff"
    })
    assert r_stat.status_code == 200
    assert r_stat.json()["request"]["status"] == "Pilot Fulfillment"


# 7. Pilot Settlements & Notifications
def test_merchant_settlements_and_notifications(client, merchant_token):
    # GET settlements
    r = client.get("/api/merchant/settlements", headers=auth_header(merchant_token))
    assert r.status_code == 200
    settls = r.json()
    assert "disclaimer_en" in settls
    assert "disclaimer_hi" in settls
    assert "pilot/demo architecture" in settls["disclaimer_en"]
    assert len(settls["settlements"]) >= 1

    # GET notifications
    r_notif = client.get("/api/merchant/notifications", headers=auth_header(merchant_token))
    assert r_notif.status_code == 200
    notifs = r_notif.json()["notifications"]
    assert len(notifs) >= 1


# 8. Journey Status & Dashboard
def test_merchant_journey_and_dashboard(client, merchant_token):
    # Journey Status
    r_j = client.get("/api/merchant/journey-status", headers=auth_header(merchant_token))
    assert r_j.status_code == 200
    j = r_j.json()
    assert j["title"] == "Merchant Profile & Setup Completion"
    assert "completion_percentage" in j
    assert "disclaimer_en" in j

    # Full Dashboard
    r_dash = client.get("/api/merchant/dashboard", headers=auth_header(merchant_token))
    assert r_dash.status_code == 200
    dash = r_dash.json()
    assert "merchant" in dash
    assert "kpis" in dash
    assert "pilot_matching" in dash
    assert "recent_requests" in dash
    assert "inventory_alerts" in dash


# 9. Farmer-to-Merchant Pilot Match
def test_farmer_to_merchant_pilot_match(client, farmer_token):
    # First get farmer's needs
    r_needs = client.get("/api/farmer/farm-needs", headers=auth_header(farmer_token))
    assert r_needs.status_code == 200
    needs = r_needs.json()["needs"]
    assert len(needs) >= 1
    need_id = needs[0]["id"]

    # Request pilot match
    r_match = client.get(f"/api/farmer/farm-needs/{need_id}/pilot-match", headers=auth_header(farmer_token))
    assert r_match.status_code == 200
    match = r_match.json()
    assert match["status_label"] == "Pilot Merchant Match"
    assert "merchant" in match
    assert "available_product" in match
    assert "Does not guarantee" in match["disclaimer_en"]
