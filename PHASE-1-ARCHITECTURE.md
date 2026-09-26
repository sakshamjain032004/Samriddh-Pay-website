# Samriddh Pay 2.0 — Phase 1 Architecture
**System Layer:** Backend Foundation & Data Architecture  
**Target Standard:** Multi-Role, Modular, Closed-Loop Pilot Platform  
**Document Code:** `SP-P1-ARCH-2026`  

---

## 1. Architectural Overview

Phase 1 refactors the Samriddh Pay backend from a monolithic script into a clean, layered, modular service architecture while preserving all legacy endpoint contracts and demo credentials.

```
                           +----------------------------------------+
                           |           React 19 Frontend            |
                           |   (Portals: Farmer, Merchant, Public)  |
                           +-------------------+--------------------+
                                               |
                                     HTTP / JSON (REST)
                                               |
+----------------------------------------------v-----------------------------------------------+
|                                      FastAPI Gateway                                         |
|                                    `backend/server.py`                                       |
+----------------------------------------------------------------------------------------------+
         |                        |                        |                        |
         v                        v                        v                        v
+------------------+     +------------------+     +------------------+     +------------------+
|    Auth Router   |     |   Farmer Router  |     |  Merchant Router |     |   Admin Router   |
| `routes/auth.py` |     | `routes/farmer.py`|    |`routes/merchant` |     | `routes/admin.py`|
+------------------+     +------------------+     +------------------+     +------------------+
         |                        |                        |                        |
         +------------------------+-----------+------------+------------------------+
                                              |
                   +--------------------------v--------------------------+
                   |             Cross-Cutting Service Layer             |
                   |  - Audit Service (`services/audit_service.py`)      |
                   |  - Idempotency (`services/idempotency_service.py`)  |
                   |  - Lender Adapter (`services/lender_adapter.py`)    |
                   +--------------------------+--------------------------+
                                              |
                   +--------------------------v--------------------------+
                   |                 Domain Data Models                  |
                   |  - Pydantic v2 Models (`backend/models/`)           |
                   |  - Centralized Enums (Roles, Statuses, Categories)  |
                   +--------------------------+--------------------------+
                                              |
                   +--------------------------v--------------------------+
                   |           Resilient Persistence Layer               |
                   |      (`backend/database.py` - ResilientDBProxy)     |
                   |     Motor MongoDB Client  <-->  In-Memory MockDB    |
                   +-----------------------------------------------------+
```

---

## 2. Directory Layout & Module Responsibilities

| Path | Responsibility |
| :--- | :--- |
| `backend/config.py` | Central configuration, environment secrets with safe fallbacks, CORS origins, demo account credentials. |
| `backend/database.py` | `ResilientDBProxy` providing seamless auto-fallback between real Motor/MongoDB connection and in-memory mock store. Database index initialization. |
| `backend/dependencies.py` | Bcrypt hashing, JWT token lifecycle, `get_current_user`, `require_role`, and `require_active_account` guards. |
| `backend/models/enums.py` | Single source of truth for `UserRole`, `AccountStatus`, `ApplicationStatus`, `EligibleCategory`, `OrderStatus`, `TransactionStatus`, `TransactionType`, `SettlementStatus`. |
| `backend/models/common.py` | Standard API response (`ApiResponse`) and error (`ErrorResponse`) envelopes. |
| `backend/models/user.py` | `RegisterRequest`, `LoginRequest`, `PublicUser`. |
| `backend/models/farmer.py` | `FarmerProfileCreate`, `FarmerProfile`. |
| `backend/models/merchant.py` | `MerchantProfileCreate`, `MerchantProfile`. |
| `backend/models/credit.py` | `CreditApplicationCreate`, `CreditApplication`, `CreditLimit`, `CreditUsage`. |
| `backend/models/order.py` | `OrderCreate`, `Order`, `OrderItem`. |
| `backend/models/transaction.py`| `PaymentTransaction`, `PaymentRequest`, `CollectionRequest`. |
| `backend/models/settlement.py` | `SettlementCreate`, `Settlement`. |
| `backend/models/audit.py` | `AuditLogEntry`. |
| `backend/models/notification.py`| `Notification`, `SupportTicket`. |
| `backend/services/audit_service.py` | Tamper-evident logging of security, authentication, application, and transaction events. |
| `backend/services/idempotency_service.py`| Deduplication and idempotency key caching. |
| `backend/services/lender_adapter.py` | Abstract `BaseLenderAdapter` interface and `MockPilotLenderAdapter` simulation implementation. |
| `backend/routes/auth.py` | Role-based registration, login, and `/api/auth/me`. |
| `backend/routes/farmer.py` | Farmer dashboard summary, payments list, pay execution, profile, credit applications, and credit limits. |
| `backend/routes/merchant.py` | Merchant dashboard metrics, transaction history, weekly activity, payment collection, profile, and settlements. |
| `backend/routes/admin.py` | Admin user listing, credit application review, system audit logs, and platform summary metrics. |
| `backend/routes/public.py` | Root `/api/`, `/api/contact`, and `/api/system/pilot-status`. |
| `backend/server.py` | Main application assembly, startup indexer, demo account seeder, CORS middleware. |

---

## 3. Role-Based Access Control (RBAC) Architecture

### Roles Matrix
- **`FARMER` (`"farmer"`):** Rural borrowers. Allowed access only to `/api/farmer/*` routes and public routes.
- **`MERCHANT` (`"merchant"`):** Agri-input retailers & Mandi commission agents. Allowed access only to `/api/merchant/*` routes and public routes.
- **`ADMIN` (`"admin"`):** Operational staff. Allowed access to `/api/admin/*` and monitoring endpoints.
- **`LENDER` (`"lender"`):** NBFC/Banking partner representatives. Reserved for Phase 6 portfolio and risk reviews.

### Account Status State Machine
```
   [ User Registers ]
           |
           v
     PENDING_KYC
           |
      (Admin Review)
      /            \
     v              v
  ACTIVE        REJECTED
     |
  (Violation)
     |
     v
 SUSPENDED
```

Users with `SUSPENDED` status are blocked by `require_active_account` dependency across all authenticated actions.

---

## 4. Database Collections & Index Strategy

| Collection | Key Indexed Fields | Purpose |
| :--- | :--- | :--- |
| `users` | `mobile` + `role` (Compound), `email` | User identity credentials & active roles |
| `farmer_profiles` | `user_id` | Arable landholdings, crop cycles, district |
| `merchant_profiles` | `user_id` | Store details, category, settlement bank |
| `credit_applications` | `application_id` (Unique), `farmer_id` + `created_at`, `status` | Loan requests & review states |
| `credit_limits` | `farmer_id` (Unique) | Approved, available, and utilized credit lines |
| `credit_usage` | `farmer_id`, `order_id` | Ledger debits against credit lines |
| `orders` | `order_id` (Unique), `farmer_id`, `merchant_id`, `status` | Closed-loop purchase orders |
| `order_items` | `order_id`, `category` | Item-level agricultural category enforcement |
| `payment_transactions` | `transaction_id` (Unique), `idempotency_key`, `farmer_id`, `merchant_id` | Immutable payment records |
| `settlements` | `settlement_id` (Unique), `merchant_id`, `created_at` | Merchant T+1 bank settlement batches |
| `audit_logs` | `event_id` (Unique), `actor_user_id` + `timestamp`, `action` | Immutable security & audit trail |
| `notifications` | `user_id`, `created_at` | In-app user notifications |
| `support_tickets` | `ticket_id`, `user_id`, `status` | Farmer & merchant grievance tickets |
| `transactions` (Legacy) | `farmer_id`, `merchant_id` | Backward compatibility with existing frontend |
| `contact_messages` | `email`, `created_at` | Public inquiries & partnership requests |

---

## 5. Lender Adapter Abstraction

The `BaseLenderAdapter` in `backend/services/lender_adapter.py` establishes an interface decoupling the core application from specific banking APIs:
- `evaluate_indicative_eligibility(farmer_profile)`
- `submit_application(application_data)`
- `fetch_application_status(partner_reference)`
- `get_repayment_schedule(loan_account_number)`

The default implementation `MockPilotLenderAdapter` calculates indicative borrowing power (~₹50,000 per arable acre) purely for pilot simulation, clearly flagging `is_simulation: True` with zero false claims of live banking connectivity.
