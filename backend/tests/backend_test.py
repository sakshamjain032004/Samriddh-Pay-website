"""Samriddh Pay backend API tests."""
import os
import time
import pytest
import requests

BASE_URL = os.environ.get("REACT_APP_BACKEND_URL", "").rstrip("/")
if not BASE_URL:
    env_path = os.path.join(os.path.dirname(__file__), "..", "..", "frontend", ".env")
    if os.path.exists(env_path):
        with open(env_path) as f:
            for line in f:
                if line.startswith("REACT_APP_BACKEND_URL="):
                    BASE_URL = line.split("=", 1)[1].strip().rstrip("/")
    elif os.path.exists("/app/frontend/.env"):
        with open("/app/frontend/.env") as f:
            for line in f:
                if line.startswith("REACT_APP_BACKEND_URL="):
                    BASE_URL = line.split("=", 1)[1].strip().rstrip("/")
    if not BASE_URL:
        BASE_URL = "http://localhost:8000"
API = f"{BASE_URL}/api"

FARMER = {"identifier": "9000000001", "password": "Farmer@123", "role": "farmer"}
MERCHANT = {"identifier": "9000000002", "password": "Merchant@123", "role": "merchant"}


@pytest.fixture(scope="module")
def farmer_token():
    r = requests.post(f"{API}/auth/login", json=FARMER, timeout=15)
    assert r.status_code == 200, r.text
    data = r.json()
    assert "token" in data and data["user"]["role"] == "farmer"
    return data["token"]


@pytest.fixture(scope="module")
def merchant_token():
    r = requests.post(f"{API}/auth/login", json=MERCHANT, timeout=15)
    assert r.status_code == 200, r.text
    data = r.json()
    assert "token" in data and data["user"]["role"] == "merchant"
    return data["token"]


def auth(t): return {"Authorization": f"Bearer {t}"}


# ---------------- Auth ----------------
class TestAuth:
    def test_root(self):
        r = requests.get(f"{API}/", timeout=10)
        assert r.status_code == 200
        assert r.json().get("status") == "ok"

    def test_login_farmer(self, farmer_token):
        assert isinstance(farmer_token, str) and len(farmer_token) > 20

    def test_login_merchant(self, merchant_token):
        assert isinstance(merchant_token, str) and len(merchant_token) > 20

    def test_login_wrong_password(self):
        r = requests.post(f"{API}/auth/login", json={**FARMER, "password": "wrong"}, timeout=10)
        assert r.status_code == 401

    def test_login_wrong_role(self):
        # farmer creds with merchant role should fail
        r = requests.post(f"{API}/auth/login", json={**FARMER, "role": "merchant"}, timeout=10)
        assert r.status_code == 401

    def test_me_farmer(self, farmer_token):
        r = requests.get(f"{API}/auth/me", headers=auth(farmer_token), timeout=10)
        assert r.status_code == 200
        assert r.json()["user"]["role"] == "farmer"

    def test_me_no_token(self):
        r = requests.get(f"{API}/auth/me", timeout=10)
        assert r.status_code == 401

    def test_register_farmer_success_and_duplicate(self):
        mobile = f"9111{int(time.time()) % 1000000:06d}"
        payload = {"name": "TEST_Farmer", "mobile": mobile, "password": "Passw0rd", "role": "farmer"}
        r = requests.post(f"{API}/auth/register", json=payload, timeout=10)
        assert r.status_code == 200, r.text
        assert "token" in r.json()
        # duplicate
        r2 = requests.post(f"{API}/auth/register", json=payload, timeout=10)
        assert r2.status_code == 409

    def test_register_merchant_success(self):
        mobile = f"9222{int(time.time()) % 1000000:06d}"
        payload = {"name": "TEST_Merchant", "mobile": mobile, "password": "Passw0rd",
                   "role": "merchant", "business_name": "TEST_Biz"}
        r = requests.post(f"{API}/auth/register", json=payload, timeout=10)
        assert r.status_code == 200
        assert r.json()["user"]["role"] == "merchant"

    def test_register_short_password(self):
        mobile = f"9333{int(time.time()) % 1000000:06d}"
        r = requests.post(f"{API}/auth/register", json={
            "name": "x", "mobile": mobile, "password": "abc", "role": "farmer"
        }, timeout=10)
        assert r.status_code in (400, 422)


# ---------------- Role guards ----------------
class TestRoleGuards:
    def test_farmer_cannot_merchant(self, farmer_token):
        r = requests.get(f"{API}/merchant/summary", headers=auth(farmer_token), timeout=10)
        assert r.status_code == 403

    def test_merchant_cannot_farmer(self, merchant_token):
        r = requests.get(f"{API}/farmer/summary", headers=auth(merchant_token), timeout=10)
        assert r.status_code == 403


# ---------------- Farmer ----------------
class TestFarmer:
    def test_summary(self, farmer_token):
        r = requests.get(f"{API}/farmer/summary", headers=auth(farmer_token), timeout=10)
        assert r.status_code == 200
        d = r.json()
        for k in ("total_paid", "successful", "pending", "saved_merchants"):
            assert k in d

    def test_payments(self, farmer_token):
        r = requests.get(f"{API}/farmer/payments", headers=auth(farmer_token), timeout=10)
        assert r.status_code == 200
        assert isinstance(r.json()["payments"], list)

    def test_pay_and_verify(self, farmer_token):
        r = requests.post(f"{API}/farmer/pay", headers=auth(farmer_token),
                          json={"merchant_name": "TEST_Merchant_X", "amount": 123.45}, timeout=10)
        assert r.status_code == 200
        p = r.json()["payment"]
        assert p["status"] == "Successful"
        assert p["merchant_name"] == "TEST_Merchant_X"
        # verify in list
        r2 = requests.get(f"{API}/farmer/payments", headers=auth(farmer_token), timeout=10)
        names = [x["merchant_name"] for x in r2.json()["payments"]]
        assert "TEST_Merchant_X" in names

    def test_pay_invalid_amount(self, farmer_token):
        r = requests.post(f"{API}/farmer/pay", headers=auth(farmer_token),
                          json={"merchant_name": "x", "amount": 0}, timeout=10)
        assert r.status_code == 400


# ---------------- Merchant ----------------
class TestMerchant:
    def test_summary(self, merchant_token):
        r = requests.get(f"{API}/merchant/summary", headers=auth(merchant_token), timeout=10)
        assert r.status_code == 200
        d = r.json()
        for k in ("todays_collection", "total_collection", "total_transactions", "successful", "pending_failed"):
            assert k in d

    def test_transactions(self, merchant_token):
        r = requests.get(f"{API}/merchant/transactions", headers=auth(merchant_token), timeout=10)
        assert r.status_code == 200
        assert isinstance(r.json()["transactions"], list)

    def test_activity(self, merchant_token):
        r = requests.get(f"{API}/merchant/activity", headers=auth(merchant_token), timeout=10)
        assert r.status_code == 200
        act = r.json()["activity"]
        assert len(act) == 7

    def test_collect(self, merchant_token):
        r = requests.post(f"{API}/merchant/collect", headers=auth(merchant_token),
                          json={"customer_name": "TEST_Cust", "amount": 555}, timeout=10)
        assert r.status_code == 200
        assert r.json()["transaction"]["status"] == "Successful"


# ---------------- Contact ----------------
class TestContact:
    def test_contact_ok(self):
        r = requests.post(f"{API}/contact",
                          json={"name": "TEST_x", "email": "t@t.com", "message": "hi"}, timeout=10)
        assert r.status_code == 200
        assert r.json()["ok"] is True
