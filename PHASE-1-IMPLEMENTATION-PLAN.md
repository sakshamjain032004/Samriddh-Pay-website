# Samriddh Pay 2.0 — Phase 1 Implementation Plan
**Workstream:** Foundation & Data Architecture  
**Document Code:** `SP-P1-PLAN-2026`  
**Source of Truth:** [SAMRIDDH_PAY_2.0_AUDIT_REPORT.md](file:///e:/Samriddh-Pay-website/SAMRIDDH_PAY_2.0_AUDIT_REPORT.md)  
**Execution Standard:** Backward Compatible, Modular, Auditable, Pilot-Ready  

---

## 1. Executive Objective
Transform the existing monolithic prototype backend of Samriddh Pay (`backend/server.py`) into a structured, modular, and extensible pilot foundation without breaking:
- Any existing frontend route contracts or workflows.
- Existing demo credentials (`9000000001` / `Farmer@123` and `9000000002` / `Merchant@123`).
- Protected assets ([frontend/src/pages/PitchDeck.js](file:///e:/Samriddh-Pay-website/frontend/src/pages/PitchDeck.js), [frontend/src/components/VoiceAssistant.js](file:///e:/Samriddh-Pay-website/frontend/src/components/VoiceAssistant.js), [frontend/src/data/demo.js](file:///e:/Samriddh-Pay-website/frontend/src/data/demo.js), [frontend/src/context/LanguageContext.js](file:///e:/Samriddh-Pay-website/frontend/src/context/LanguageContext.js)).
- Zero production/Vercel deployment changes.

---

## 2. Protected Files & Constraints Matrix

| Asset | Preservation Rule |
| :--- | :--- |
| **`PitchDeck.js`** | Strictly untouchable. Viewport lock and ₹5L–₹15L StartInUP milestones preserved. |
| **`VoiceAssistant.js`** | Speech synthesis hooks and slide isolation preserved. |
| **`demo.js`** | Static data for client-side demo mode preserved. |
| **`LanguageContext.js`** | Hindi/English vocabulary and string mappings preserved. |
| **Demo Credentials** | Farmer (`9000000001` / `Farmer@123`) & Merchant (`9000000002` / `Merchant@123`) remain active. |
| **API Contracts** | `GET /api/`, `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`, `GET /api/farmer/summary`, `GET /api/farmer/payments`, `POST /api/farmer/pay`, `GET /api/merchant/summary`, `GET /api/merchant/transactions`, `GET /api/merchant/activity`, `POST /api/merchant/collect`, `POST /api/contact` strictly maintained. |

---

## 3. Modular Architecture Design

The backend will be structured into explicit layers:

```
backend/
├── config.py                   # Environment settings, defaults, JWT params
├── database.py                 # Async Motor MongoDB connection with transparent fallback
├── dependencies.py             # Auth dependencies, RBAC guards, user extraction
├── models/                     # Centralized Pydantic v2 schemas and domain models
│   ├── common.py               # Standard API response, error envelopes, timestamps
│   ├── enums.py                # Roles, AccountStatus, ApplicationStatus, OrderStatus, etc.
│   ├── user.py                 # User & profile schemas
│   ├── farmer.py               # Farmer profile & landholdings
│   ├── merchant.py             # Merchant profile & shop details
│   ├── credit.py               # Credit applications, limits & usage
│   ├── order.py                # Orders, order items & eligible categories
│   ├── transaction.py          # Payment transactions & idempotency
│   ├── settlement.py           # Merchant settlement records & batches
│   ├── audit.py                # Security and business audit logs
│   ├── notification.py         # Notifications & alerts
│   └── support.py              # Support tickets
├── routes/                     # Domain route handlers
│   ├── auth.py                 # Authentication (register, login, me, token validation)
│   ├── farmer.py               # Farmer endpoints (summary, payments, pay, profile, apps)
│   ├── merchant.py             # Merchant endpoints (summary, txns, activity, collect, settlements)
│   ├── admin.py                # Admin console foundation (users, apps, audit logs)
│   └── public.py               # Root health check, contact form, system status
├── services/                   # Business logic & services
│   ├── audit_service.py        # Centralized audit logging
│   ├── credit_service.py       # Rule-based credit application management
│   ├── ledger_service.py       # Closed-loop ledger & transaction handling
│   └── lender_adapter.py       # Lender / NBFC interface abstraction
├── tests/                      # Automated test suite
│   ├── test_auth.py            # Auth, tokens, roles, account statuses
│   ├── test_rbac.py            # Role isolation and route guards
│   ├── test_domain_models.py   # Applications, orders, limits, audit logs
│   └── test_backward_compat.py # Verify all legacy endpoints and contracts
└── server.py                   # FastAPI app entry point registering routers & CORS
```

---

## 4. Workstream Breakdown & Implementation Sequence

### Workstream 1: Role & Status Architecture
- **Roles:** `FARMER`, `MERCHANT`, `ADMIN`, `LENDER`.
- **Account Statuses:** `PENDING_KYC`, `ACTIVE`, `SUSPENDED`, `REJECTED`.
- **Behavior:** Reusable FastAPI dependencies (`require_role`, `require_status`) enforcing that Farmers cannot access Merchant routes, Merchants cannot access Farmer routes, and inactive accounts are barred.

### Workstream 2: Database Schema & Index Foundation
Implement 15 standard MongoDB collections with Pydantic v2 domain models and indexes:
1. `users`: Core identity and role credentials.
2. `farmer_profiles`: Landholding, crop details, village, district, KYC status.
3. `merchant_profiles`: Shop name, category, Mandi details, settlement bank account.
4. `credit_applications`: Multi-step applications with states (`DRAFT`, `SUBMITTED`, `UNDER_REVIEW`, `APPROVED`, `REJECTED`, `CANCELLED`).
5. `credit_limits`: Approved, available, and used limits.
6. `credit_usage`: Ledger debits against credit lines.
7. `repayment_schedules`: Installment dates, amounts, status.
8. `orders`: Agricultural purchase orders with verified merchants.
9. `order_items`: Line items categorized into eligible agricultural inputs (`SEEDS`, `FERTILIZERS`, `CROP_PROTECTION`, `FARM_EQUIPMENT`).
10. `payment_transactions`: Immutable transaction ledger with unique IDs (`TXN-SP-YYYYMMDD-XXXXXX`), idempotency keys, and statuses.
11. `settlements`: Merchant batch settlements with states (`PENDING`, `PROCESSING`, `SETTLED`, `FAILED`).
12. `settlement_items`: Transactions grouped into settlement batches.
13. `audit_logs`: Immutable security and financial audit events.
14. `notifications`: In-app notification messages.
15. `support_tickets`: Support requests and queries.
*Compatibility Notice:* Existing `transactions` and `contact_messages` collections remain fully readable and operable.

### Workstream 3: Authentication & Security Foundation
- Dual-auth support preserved (Supabase metadata + MongoDB JWT).
- Standard JWT verification checking signature, expiry, identity, role, and active status.
- Zero password/hash leaks in responses.
- Environment-specific CORS configuration (avoiding wildcard `*` where origins are specified).

### Workstream 4: Lender Adapter Abstraction
- Create abstract base class `BaseLenderAdapter` in `backend/services/lender_adapter.py`.
- Define standard method contracts: `check_indicative_eligibility()`, `submit_credit_application()`, `get_application_status()`, `fetch_repayment_schedule()`.
- Implement `MockPilotLenderAdapter` for internal testing without real external API connectivity.
- No fake regulatory or credit bureau claims.

### Workstream 5: Idempotency & Transaction Safety
- Header `X-Idempotency-Key` or payload `idempotency_key` support.
- Cache and return previous response if identical key is submitted within the time window.
- Validate non-zero positive amounts and verified resource ownership.

### Workstream 6: Verification & Testing
- Minimum 15 automated test cases in `backend/tests/`.
- Verify frontend builds cleanly with `npm run build` / `craco build`.
- Verify backward compatibility for all legacy endpoints and demo accounts.

---

## 5. Definition of Done
1. Modular directory structure established.
2. All 15 collection schemas and domain models defined.
3. Role and Account Status enums strictly enforced.
4. Lender adapter abstraction created.
5. All 12 legacy endpoints responding with exact backward compatibility.
6. Existing demo accounts logging in successfully.
7. Automated pytest test suite passing.
8. Documentation suite generated (`PHASE-1-IMPLEMENTATION-PLAN.md`, `PHASE-1-ARCHITECTURE.md`, `PHASE-1-API-CHANGES.md`, `PHASE-1-COMPLETION-REPORT.md`).
9. No Vercel deployment executed.
10. Execution stopped before Phase 2.
