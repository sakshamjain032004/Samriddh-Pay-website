# Samriddh Pay 2.0 — Phase 1 API Changes & Compatibility Specification
**Document Code:** `SP-P1-API-2026`  
**Base URL:** `/api`  
**Compatibility Standard:** Strict 100% Backward Compatibility with Existing Frontend  

---

## 1. Preserved Legacy Endpoints (Zero Breaking Changes)

All existing frontend API contracts are preserved without changes to their request shapes or response payloads:

### Public
| Method | Endpoint | Description | Status |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/` | Health check & service metadata | Preserved & enriched with `mode: PILOT_SIMULATION` |
| `POST` | `/api/contact` | Contact & inquiry submission | Preserved & integrated with audit logging |

### Authentication
| Method | Endpoint | Payload | Response Contract | Status |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | `name`, `mobile`, `password`, `role`, `email?`, `business_name?` | `{"token": str, "user": {...}}` | Preserved + auto-seeds profile |
| `POST` | `/api/auth/login` | `identifier`, `password`, `role` | `{"token": str, "user": {...}}` | Preserved + role/status validation |
| `GET` | `/api/auth/me` | Bearer Token in `Authorization` | `{"user": {...}}` | Preserved |

### Farmer Operations
| Method | Endpoint | Payload | Response Contract | Status |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/farmer/summary` | Bearer Token (`farmer`) | `{"total_paid": num, "successful": num, "pending": num, "saved_merchants": num}` | 100% Preserved |
| `GET` | `/api/farmer/payments` | Bearer Token (`farmer`) | `{"payments": [ { id, merchant_name, amount, status, reference, created_at } ]}` | 100% Preserved |
| `POST` | `/api/farmer/pay` | `merchant_name`, `amount`, `note?` | `{"payment": { id, merchant_name, amount, status, reference, created_at }}` | Preserved + Idempotency support |

### Merchant Operations
| Method | Endpoint | Payload | Response Contract | Status |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/api/merchant/summary` | Bearer Token (`merchant`) | `{"todays_collection", "total_collection", "total_transactions", "successful", "pending_failed"}` | 100% Preserved |
| `GET` | `/api/merchant/transactions` | Bearer Token (`merchant`) | `{"transactions": [ { id, customer_name, amount, status, reference, created_at } ]}` | 100% Preserved |
| `GET` | `/api/merchant/activity` | Bearer Token (`merchant`) | `{"activity": [ { "day": "Mon", "amount": 0.0 }, ... ]}` | 100% Preserved |
| `POST` | `/api/merchant/collect` | `customer_name`, `amount`, `note?` | `{"transaction": { id, customer_name, amount, status, reference, created_at }}` | Preserved + Idempotency support |

---

## 2. New Phase 1 Foundation Endpoints

These new endpoints provide the database-backed domain foundation without altering existing frontend screens:

### Farmer Domain Foundation
- **`GET /api/farmer/profile`**
  - **Auth:** `require_role("farmer")`
  - **Returns:** `{ user_id, farmer_name, mobile, village, district, state, landholding_area, landholding_unit, crop_details, kyc_status }`
- **`POST /api/farmer/profile`**
  - **Auth:** `require_role("farmer")`
  - **Payload:** `{ farmer_name, mobile, village?, district?, state?, landholding_area?, crop_details? }`
  - **Returns:** `{ ok: true, message: "Profile updated successfully" }`
- **`GET /api/farmer/credit-applications`**
  - **Auth:** `require_role("farmer")`
  - **Returns:** `{ applications: [ { application_id, requested_amount, purpose, status, created_at } ] }`
- **`POST /api/farmer/credit-applications`**
  - **Auth:** `require_role("farmer")`
  - **Payload:** `{ requested_amount: float, purpose: str, tenure_months: int }`
  - **Returns:** `{ ok: true, application_id: str, status: "SUBMITTED" }`
- **`GET /api/farmer/credit-limit`**
  - **Auth:** `require_role("farmer")`
  - **Returns:** `{ approved_limit: float, available_limit: float, used_limit: float, status: str }`

### Merchant Domain Foundation
- **`GET /api/merchant/profile`**
  - **Auth:** `require_role("merchant")`
  - **Returns:** `{ user_id, business_name, owner_name, mobile, district, business_category, settlement_details }`
- **`GET /api/merchant/settlements`**
  - **Auth:** `require_role("merchant")`
  - **Returns:** `{ settlements: [ { id, amount, bank, status, created_at } ] }`
- **`POST /api/merchant/request-settlement`**
  - **Auth:** `require_role("merchant")`
  - **Payload:** `{ amount: float, bank_account_mask?: str }`
  - **Returns:** `{ ok: true, settlement_id: str, message: "Settlement scheduled for T+1 morning batch" }`

### Admin Operations Foundation
- **`GET /api/admin/users`**
  - **Auth:** `require_role("admin")`
  - **Params:** `role?: str`, `limit?: int`
  - **Returns:** `{ users: [ { id, name, mobile, email, role, status, business_name, created_at } ] }`
- **`GET /api/admin/credit-applications`**
  - **Auth:** `require_role("admin")`
  - **Params:** `status?: str`, `limit?: int`
  - **Returns:** `{ applications: [ ... ] }`
- **`POST /api/admin/credit-applications/{application_id}/review`**
  - **Auth:** `require_role("admin")`
  - **Payload:** `{ status: "APPROVED" | "REJECTED" | "UNDER_REVIEW", approved_limit?: float, review_notes?: str }`
  - **Returns:** `{ ok: true, application_id: str, status: str }`
- **`GET /api/admin/audit-logs`**
  - **Auth:** `require_role("admin")`
  - **Returns:** `{ audit_logs: [ { event_id, action, actor_user_id, entity_type, entity_id, ip_address, timestamp } ] }`
- **`GET /api/admin/system-summary`**
  - **Auth:** `require_role("admin")`
  - **Returns:** `{ total_users, farmers, merchants, total_transactions, total_credit_applications, pending_reviews }`

### System & Transparency
- **`GET /api/system/pilot-status`**
  - **Auth:** None (Public)
  - **Returns:** Pilot parameters, StartInUP scheme alignment, zero external gateway disclaimers, and supported regional clusters.

---

## 3. Idempotency Specification
Transactions submitted to `POST /api/farmer/pay` and `POST /api/merchant/collect` accept an optional header `X-Idempotency-Key` or body parameter `idempotency_key`.
- If an operation with the same key was already processed, the backend returns the stored result payload with `{ "idempotent_replay": true }` to prevent accidental double billing.
