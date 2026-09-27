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

def auth_header(token):
    return {"Authorization": f"Bearer {token}"}


def test_farmer_profile_endpoints(client, farmer_token):
    # GET profile
    r = client.get("/api/farmer/profile", headers=auth_header(farmer_token))
    assert r.status_code == 200
    data = r.json()
    assert "farmer_name" in data or "user_id" in data

    # POST profile update
    update_payload = {
        "farmer_name": "Ramesh Kumar",
        "mobile": "9000000001",
        "village": "Rampur Grant",
        "district": "Sitapur",
        "state": "Uttar Pradesh",
        "farming_experience_years": 15,
        "farmer_type": "Small Farmer (Indicative classification)",
        "landholding_area": 3.0,
        "landholding_unit": "Acres"
    }
    r2 = client.post("/api/farmer/profile", json=update_payload, headers=auth_header(farmer_token))
    assert r2.status_code == 200
    assert r2.json()["ok"] is True


def test_farmer_land_crud(client, farmer_token):
    # GET initial land records (seeded sample record)
    r = client.get("/api/farmer/land", headers=auth_header(farmer_token))
    assert r.status_code == 200
    records = r.json()["land_records"]
    assert len(records) >= 1
    assert records[0]["khasra_number"] == "248/1"

    # POST new land parcel
    new_land = {
        "state": "Uttar Pradesh",
        "district": "Sitapur",
        "tehsil": "Biswan",
        "village": "Rampur Grant",
        "khasra_number": "249/2",
        "khata_number": "105",
        "land_area": 1.5,
        "unit": "Acres",
        "ownership_type": "Owned",
        "cultivation_status": "Active Cultivation",
        "irrigation_type": "Borewell / Tubewell",
        "primary_crop": "Mustard",
        "season": "Rabi",
        "verification_status": "Sample Record"
    }
    r2 = client.post("/api/farmer/land", json=new_land, headers=auth_header(farmer_token))
    assert r2.status_code == 200
    created_land = r2.json()["land_record"]
    land_id = created_land["id"]

    # DELETE the added land parcel
    r3 = client.delete(f"/api/farmer/land/{land_id}", headers=auth_header(farmer_token))
    assert r3.status_code == 200
    assert r3.json()["ok"] is True


def test_farmer_crops_crud(client, farmer_token):
    # GET crops
    r = client.get("/api/farmer/crops", headers=auth_header(farmer_token))
    assert r.status_code == 200
    crops = r.json()["crops"]
    assert len(crops) >= 1

    # POST new crop
    new_crop = {
        "crop_name": "Gram / Chana (चना)",
        "season": "Rabi",
        "cultivated_area": 1.0,
        "unit": "Acres",
        "sowing_date": "2025-11-01",
        "expected_harvest_period": "March 2026",
        "irrigation_type": "Rainfed",
        "farming_method": "Natural Farming",
        "current_stage": "Sowing"
    }
    r2 = client.post("/api/farmer/crops", json=new_crop, headers=auth_header(farmer_token))
    assert r2.status_code == 200
    created_crop = r2.json()["crop"]
    crop_id = created_crop["id"]

    # DELETE the added crop
    r3 = client.delete(f"/api/farmer/crops/{crop_id}", headers=auth_header(farmer_token))
    assert r3.status_code == 200
    assert r3.json()["ok"] is True


def test_farmer_farm_needs_crud(client, farmer_token):
    # GET needs
    r = client.get("/api/farmer/farm-needs", headers=auth_header(farmer_token))
    assert r.status_code == 200
    needs = r.json()["needs"]
    assert len(needs) >= 1

    # POST new farm need
    new_need = {
        "category": "Seeds",
        "product_name": "Mustard Hybrid Seed Pusa Bold",
        "crop": "Mustard",
        "quantity": "5 kg",
        "approx_requirement": "₹1,200",
        "required_date": "2026-10-10",
        "farm_location": "Plot 248/1",
        "notes": "Quality certified seed requirement",
        "status": "Submitted"
    }
    r2 = client.post("/api/farmer/farm-needs", json=new_need, headers=auth_header(farmer_token))
    assert r2.status_code == 200
    created_need = r2.json()["need"]
    need_id = created_need["id"]

    # DELETE need
    r3 = client.delete(f"/api/farmer/farm-needs/{need_id}", headers=auth_header(farmer_token))
    assert r3.status_code == 200
    assert r3.json()["ok"] is True


def test_farmer_indicative_eligibility(client, farmer_token):
    r = client.get("/api/farmer/eligibility", headers=auth_header(farmer_token))
    assert r.status_code == 200
    data = r.json()
    assert "indicative_amount" in data
    assert "disclaimer" in data
    assert "indicative" in data["disclaimer"].lower()
    assert "not a loan approval" in data["disclaimer"].lower()


def test_farmer_applications(client, farmer_token):
    # GET applications
    r = client.get("/api/farmer/applications", headers=auth_header(farmer_token))
    assert r.status_code == 200
    apps = r.json()["applications"]
    assert len(apps) >= 1

    # POST new application
    app_payload = {
        "requested_need": "Wheat Rabi Fertilizer Voucher",
        "crop_name": "Wheat",
        "land_area": 2.5,
        "indicative_amount": 75000.0,
        "notes": "Seasonal input voucher request"
    }
    r2 = client.post("/api/farmer/applications", json=app_payload, headers=auth_header(farmer_token))
    assert r2.status_code == 200
    assert r2.json()["ok"] is True
    assert "application" in r2.json()


def test_farmer_notifications(client, farmer_token):
    r = client.get("/api/farmer/notifications", headers=auth_header(farmer_token))
    assert r.status_code == 200
    notifs = r.json()["notifications"]
    assert len(notifs) >= 1


def test_farmer_journey_status(client, farmer_token):
    r = client.get("/api/farmer/journey-status", headers=auth_header(farmer_token))
    assert r.status_code == 200
    data = r.json()
    assert "completion_percentage" in data
    assert 0 <= data["completion_percentage"] <= 100
    assert "next_step" in data
    assert "journey_steps" in data
    assert len(data["journey_steps"]) == 8


def test_rbac_merchant_cannot_access_farmer_endpoints(client, merchant_token):
    # Merchants must get 403 on farmer routes
    r = client.get("/api/farmer/land", headers=auth_header(merchant_token))
    assert r.status_code == 403
    r2 = client.get("/api/farmer/crops", headers=auth_header(merchant_token))
    assert r2.status_code == 403
    r3 = client.get("/api/farmer/farm-needs", headers=auth_header(merchant_token))
    assert r3.status_code == 403

