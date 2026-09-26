# SAMRIDDH PAY 2.0 AUDIT REPORT
**Auditor Role:** Senior Product Architect, Fintech UX Designer, Full-Stack Engineer & Startup MVP Auditor  
**Repository:** `Samriddh-Pay-website`  
**Evaluation Target:** Transition from Prototype/MVP to Funded Pilot-Stage AgriCredit + Farmer Commerce Platform  
**Status:** Audit Completed — Architecture Baseline Established  

---

## A. CURRENT PRODUCT

### 1. What Currently Exists
The repository currently represents an **AgriTech + Rural FinTech prototype** developed with React 19 on the frontend and FastAPI + MongoDB (Motor) on the backend, complemented by Supabase Auth integration.

- **Public Marketing & Investor Portal:**
  - Landing page (`/`) with agricultural credit messaging, value proposition, ecosystem breakdown, and social proof.
  - Institutional pages: Products (`/products`), How It Works (`/how-it-works`), Solutions (`/solutions`), Market (`/market`), Business Model (`/business-model`), Future Plan (`/future-plan`), Impact (`/impact`), About (`/about`), Contact (`/contact`), Investors (`/investors`), and Pitch Deck (`/pitch-deck`).
  - Interactive multi-lingual toggle (Hindi `hi` / English `en`) via `LanguageContext.js`.
  - Floating bilingual Voice Assistant (`VoiceAssistant.js`) with Web Speech API audio synthesis and contextual FAQ guidance.
- **Authentication System:**
  - Unified gateway (`/login`), dedicated Farmer portal (`/farmer/login`), Merchant portal (`/merchant/login`), registration (`/:role/register`), and password recovery (`/forgot-password`).
  - Dual-layer authentication: Supabase client-side authentication with automatic fallback to local FastAPI MongoDB JWT tokens (`sp_token`).
- **Digital Credit & Loan Discovery Module (Frontend Prototype):**
  - Eligibility Assessment (`/check-eligibility` in `frontend/src/pages/credit/EligibilityCheck.js`): A 4-step animated credit score simulation (Consent → Assessing → Score 742 → Indicative Eligibility ₹2,50,000).
  - Loan Product Catalog (`/loan-options` in `frontend/src/pages/loans/LoanDiscovery.js`): 4 credit products (Crop Loan, Farm Equipment, Irrigation/Solar, Rural Working Capital).
  - Loan Calculator & Details (`/loan/:id` in `frontend/src/pages/loans/LoanDetails.js`): Dynamic EMI & interest calculator.
  - Multi-step Loan Application (`/apply` in `frontend/src/pages/application/LoanApplication.js`): 5-step form (Personal, Agri/Business, Loan Req, KYC Docs, Review) ending in an application submission screen.
- **Farmer & Merchant Portals:**
  - Farmer Dashboard (`/farmer/dashboard`): Credit eligibility card, active loan overview, payment history, and a payment modal (`PayModal.js`).
  - Merchant Dashboard (`/merchant/dashboard`): Metric cards, 7-day collection activity chart via Recharts, customer transaction records, settlement history tab, and a collection modal.
- **Backend API (`backend/server.py`):**
  - FastAPI server with JWT authentication (HS256, 7-day TTL), bcrypt password hashing, and basic role-guard dependencies (`require_role("farmer")`, `require_role("merchant")`).

---

### 2. What Works
- **Routing & Navigation:** React Router v7 routes work without runtime crashes. Public marketing pages and slides navigate cleanly.
- **Language Switching:** Switching between Hindi and English toggles navigation, buttons, and credit catalog text across the primary screens.
- **Bilingual Auth Gateway:** Mobile/email login interface correctly directs farmers and merchants to their respective portals.
- **Demo Mode Engine:** Evaluators can click "Try Farmer Demo" or "Try Merchant Demo" to enter dashboards populated with mock data from `data/demo.js` without entering live credentials.
- **Pitch Deck Slide System:** Slide deck (`/pitch-deck`) renders cleanly in full-screen format with top brand header and slide controls pinned.
- **Basic Ledger Persistence:** When connected to MongoDB, `POST /api/farmer/pay` and `POST /api/merchant/collect` write transaction records to MongoDB and serialize them back in reverse chronological order.

---

### 3. What Appears Incomplete / Simulated
- **Credit Assessment is 100% Mock:** `EligibilityCheck.js` and `LoanApplication.js` use `setTimeout` and hardcoded targets (Score: 742, Limit: ₹2,50,000). No backend underwriting engine, credit bureau adapter, or land record API is connected.
- **Loan Applications Are Not Persisted:** Submitting the 5-step application in `LoanApplication.js` executes `setTimeout` and navigates to `/farmer/dashboard`. Data is discarded; no backend endpoint or database collection receives it.
- **No Eligible Product Binding / Closed-Loop Control:** `PayModal.js` contains a free-text input for merchant name and an open amount. There is no SKU validation, product category enforcement (seeds, fertilizer, equipment), or verification that the recipient is a licensed agri-dealer.
- **No Merchant Catalog or Discovery:** Farmers cannot search, browse, or select verified merchants. They must manually type the merchant name into a text input.
- **No Orders or Fulfillment Workflow:** There is no concept of a purchase order, invoice, delivery confirmation, or dealer dispatch. Payments exist only as unlinked transaction rows.
- **Settlements are Static Mockups:** In `MerchantDashboard.js`, `const settlements = isDemo ? MERCHANT_DEMO.settlements : [];`. Live logged-in merchants see an empty state because the backend has no settlement models or payout endpoints.
- **Repayment is Non-Functional:** The "Pay EMI Now" button on the Farmer Dashboard merely re-opens the general merchant `PayModal.js` rather than linking to an active loan schedule or repayment ledger.
- **Soil Testing & Agri-Services:** Mentioned in marketing materials, but zero UI screens, endpoints, or data models exist in the codebase.
- **Admin Console is 100% Missing:** There is no admin panel, admin role, or staff interface for verifying farmers, onboarding merchants, reviewing loans, or viewing system-wide audit logs.

---

## B. CURRENT USER ROLES

| Role | Implementation Status | Existing Capabilities | Missing Capabilities |
| :--- | :--- | :--- | :--- |
| **Farmer** (`role: "farmer"`) | Partial (Prototype) | Login/Register, view mock credit score, view payment history, make mock payments to arbitrary names. | Real KYC verification, credit line drawdown, browsable merchant catalog, order tracking, loan repayment schedules. |
| **Merchant** (`role: "merchant"`) | Partial (Prototype) | Login/Register, record manual collection, view 7-day revenue chart, view static mock settlements in demo mode. | Store onboarding verification, product catalog management, digital invoicing, real bank payout/settlement requests. |
| **Admin** (`role: "admin"`) | **Completely Missing** | None. Zero code, zero models, zero routes. | User verification, merchant approval, credit line assignment, dispute resolution, audit trail inspection. |
| **Lender / NBFC Partner** | **Completely Missing** | None. | Loan portfolio review, disbursement authorization, risk parameters, NPA tracking. |

---

## C. CURRENT ARCHITECTURE

```
                                  +------------------------------------+
                                  |      React 19 Frontend SPA         |
                                  |    (Tailwind + Radix + Recharts)   |
                                  +-----------------+------------------+
                                                    |
                         +--------------------------+--------------------------+
                         |                                                     |
                         v                                                     v
          +-------------------------------+                     +-------------------------------+
          |         Supabase Auth         |                     |         FastAPI Backend       |
          |  (Email/Password & Sessions)  |                     |        `backend/server.py`    |
          +-------------------------------+                     +---------------+---------------+
                                                                                |
                                                                                v
                                                                +-------------------------------+
                                                                |       MongoDB Database        |
                                                                |  (users, txns, contact_msgs)  |
                                                                +-------------------------------+
```

### 1. Frontend
- **Framework:** React 19.0.0 with React Router v7.15.0 (`@craco/craco` build tooling).
- **Styling & UI:** TailwindCSS v3.4.17 with Radix UI headless components, Lucide icons, and Recharts.
- **State Management:** React Context (`AuthContext.js` for dual Supabase/JWT authentication, `LanguageContext.js` for localization).
- **API Client:** Axios instance in `frontend/src/lib/api.js` attaching Bearer token from `localStorage.getItem("sp_token")`.

### 2. Backend
- **Framework:** FastAPI 0.110+ on Python 3.12 with Uvicorn.
- **Database Driver:** Motor 3.3.1 (Async MongoDB driver).
- **Authentication:** HS256 JWT tokens created using PyJWT with a 7-day expiration. Passwords hashed using bcrypt.
- **Dependencies:** Pydantic v2 schemas, python-dotenv, starlette CORS middleware.

### 3. Database & Schemas
The database contains only three active collections:
1. `db.users`:
   ```json
   {
     "_id": "ObjectId",
     "name": "string",
     "mobile": "string",
     "email": "string | null",
     "business_name": "string | null",
     "role": "farmer | merchant",
     "password_hash": "string (bcrypt)",
     "created_at": "ISO string"
   }
   ```
2. `db.transactions`:
   ```json
   {
     "_id": "ObjectId",
     "farmer_id": "string",
     "farmer_name": "string",
     "merchant_id": "string (for merchant collections)",
     "merchant_name": "string",
     "customer_name": "string (for merchant collections)",
     "amount": "float",
     "note": "string | null",
     "status": "Successful | Pending | Failed",
     "reference": "SP[10-digit random number]",
     "created_at": "ISO string"
   }
   ```
3. `db.contact_messages`:
   ```json
   {
     "_id": "ObjectId",
     "name": "string",
     "email": "string",
     "message": "string",
     "org": "string | null",
     "created_at": "ISO string"
   }
   ```

### 4. APIs
- Public: `GET /api/`, `POST /api/contact`
- Auth: `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- Farmer: `GET /api/farmer/summary`, `GET /api/farmer/payments`, `POST /api/farmer/pay`
- Merchant: `GET /api/merchant/summary`, `GET /api/merchant/transactions`, `GET /api/merchant/activity`, `POST /api/merchant/collect`

### 5. Authentication Architecture
- **Dual-Engine Complexity:** `AuthContext.js` first queries Supabase via `supabase.auth.getSession()`. If no active Supabase session is detected, it falls back to inspecting `localStorage.getItem("sp_token")` against `GET /api/auth/me`.
- **Token Handling:** JWT access tokens are stored in `localStorage`, creating exposure to cross-site scripting (XSS) extraction.
- **Session Duration:** Token expiration is hardcoded to 7 days without refresh token rotation or revocation mechanics.

---

## D. CURRENT FARMER JOURNEY

```
1. Discovery       Farmer visits Home (/) or clicks "अपनी पात्रता जांचें" (Check Eligibility)
      ↓
2. Assessment      Farmer navigates to /check-eligibility
                   → Clicks "मूल्यांकन शुरू करें" (Begin Assessment)
                   → Sees 1.8s loading animation
                   → Watches simulated score count up to 742
                   → Sees simulated indicative eligibility: ₹2,50,000
      ↓
3. Catalog         Farmer clicks "क्रेडिट विकल्प देखें" → Navigates to /loan-options
                   → Views 4 static loan cards
                   → Clicks "विवरण व EMI कैलकुलेटर" on Crop Loan → /loan/lp1
      ↓
4. Application     Farmer clicks "डिजिटल आवेदन करें" → Navigates to /apply
                   → Fills 5-step form (Personal, Farm, Loan, KYC, Review)
                   → Submits form → Simulated success checkmark appears
                   → Clicks "डैशबोर्ड पर जाएं" → Navigates to /farmer/dashboard
      ↓
5. Dashboard       Farmer arrives at /farmer/dashboard (either in Demo Mode or authed)
                   → Views static ₹2,50,000 indicative eligibility banner
                   → Views active crop loan EMI card (Next EMI: ₹8,450)
                   → Clicks "Pay EMI Now" or "Make Payment"
      ↓
6. Payment Modal   Opens PayModal.js
                   → Manually enters recipient name (free text) and amount (e.g., ₹2,500)
                   → Clicks "Pay Now"
                   → Frontend posts to /api/farmer/pay (or appends to React state if Demo Mode)
                   → Transaction marked "Successful" with random SP-ref
      ↓
7. Outcome         Transaction appears in "Payments & Collections" history table.
                   No order is created, no merchant is notified, and no repayment is deducted.
```

---

## E. CURRENT MERCHANT JOURNEY

```
1. Access          Merchant visits /login or /merchant/login
                   → Enters credentials or clicks "Try Merchant Demo"
      ↓
2. Dashboard       Lands on /merchant/dashboard
                   → Views summary metrics: Today's Collection, Total Collection, Transactions
                   → Reviews 7-day volume bar chart (Recharts)
      ↓
3. Collection      Clicks "Collect Payment"
                   → Opens PayModal.js (configured for Merchant role)
                   → Enters Customer Name and Amount
                   → Clicks "Request Collection"
                   → Calls POST /api/merchant/collect
                   → Success dialog appears; Today's collection counter increments
      ↓
4. Transactions    Merchant scrolls to "Recent Transactions" table
                   → Views list of customer payments with status pills
      ↓
5. Settlements     Merchant scrolls to "Recent Settlements" section
                   → If Demo Mode: Views 3 hardcoded mock settlements (SETTL-01, etc.)
                   → If Real Auth: Views empty state ("No settlements. Your bank settlements will appear here.")
                   → No button or mechanism exists to initiate a bank transfer or payout
```

---

## F. CURRENT ADMIN JOURNEY

**Current State: Non-Existent.**
- There is no admin login, no back-office console, and no system dashboard.
- Admins currently have to inspect MongoDB directly via command-line shell or Compass to view registered users, transaction records, or contact messages.
- There are no tools to approve merchants, set credit limits, audit payments, or review loan submissions.

---

## G. FEATURE GAP ANALYSIS

| Required Samriddh Pay 2.0 Feature | Existing | Partial | Missing | Recommended Action |
| :--- | :---: | :---: | :---: | :--- |
| **Farmer Onboarding & Identity** | | ✅ | | Replace open text registration with OTP-verified mobile onboarding and verified identity fields (Aadhaar / Farmer ID). |
| **Authentication & RBAC** | | ✅ | | Unify dual Supabase/MongoDB auth into a single auditable auth layer with explicit Role-Based Access Control (`FARMER`, `MERCHANT`, `ADMIN`, `LENDER`). |
| **Farmer Profile & Landholdings** | | | ❌ | Create `farmer_profiles` schema storing landholding (acres), crop cycle (Kharif/Rabi), district, and bank account details. |
| **Credit Eligibility Engine** | | ✅ | | Connect the animated `/check-eligibility` frontend to a rule-based backend credit assessment service instead of client-side `setTimeout`. |
| **Credit Application Lifecycle** | | ✅ | | Persist multi-step loan applications from `/apply` into a `credit_applications` collection with workflow states (`SUBMITTED`, `UNDER_REVIEW`, `APPROVED`, `REJECTED`). |
| **Credit Limit & Wallet Balance** | | | ❌ | Implement approved credit limit tracking and available credit balance on the farmer profile. |
| **Eligible Purchase Rules** | | | ❌ | Enforce closed-loop purchasing: credit can only be spent on verified agricultural input categories (Seeds, Fertilizers, Pesticides, Equipment). |
| **Verified Merchant Network** | | | ❌ | Build a verified merchant directory allowing farmers to search, browse, and select registered Mandi stores / Kisan Seva Kendras. |
| **Merchant Payment (Closed Loop)** | | ✅ | | Replace free-text `PayModal.js` with structured checkout verifying merchant ID, checking available credit limit, and generating audit-stamped receipts. |
| **Marketplace & Orders** | | | ❌ | Introduce an `orders` schema capturing items, quantities, merchant details, total price, and credit authorization. |
| **Order Fulfillment** | | | ❌ | Implement merchant order acceptance, OTP delivery confirmation, and status transitions (`PENDING`, `DISPATCHED`, `COMPLETED`). |
| **Repayment Visibility & Tracking** | | | ❌ | Implement loan repayment schedules, EMI breakdown, repayment ledger, and a functional "Pay EMI" workflow. |
| **Soil Testing & Agri-Services** | | | ❌ | Build booking workflow and report viewing module for soil health testing and advisories. |
| **Notifications & Alerts** | | | ❌ | Introduce in-app notification center and SMS/WhatsApp alert dispatch for approvals, debits, and settlements. |
| **Merchant Onboarding & KYC** | | ✅ | | Upgrade merchant registration to collect GSTIN / Fertilizer License, Mandi trade license, and verified bank account (IFSC). |
| **Merchant Dashboard** | ✅ | | | Preserve existing charts and metrics; bind them to real order items, real customer profiles, and credit transactions. |
| **Settlement & Batching** | | ✅ | | Implement T+1 settlement batching engine with payout states (`PENDING`, `PROCESSING`, `SETTLED`) replacing static UI mockups. |
| **Reconciliation Engine** | | | ❌ | Create end-of-day ledger reconciliation comparing merchant collections against bank settlement batches. |
| **Admin Console** | | | ❌ | Build `/admin` console for user management, merchant verification, loan approvals, and system-wide visibility. |
| **Audit Logs** | | | ❌ | Implement immutable `audit_logs` collection capturing security events, credit line changes, and transactions. |
| **Support & Grievance** | | ✅ | | Connect static support cards to a ticketing system with categorized rural support workflows. |
| **Security & Rate Limiting** | | ✅ | | Implement brute-force protection on auth endpoints, strong password complexity, and CSRF/token hardening. |

---

## H. UI/UX GAP ANALYSIS

1. **Weak Trust Signals in Checkout:**
   - In `PayModal.js`, the text `"Payments are simulated in this demo build — no real money moves"` undermines confidence during live demonstrations.
   - It should be replaced with a professional badge: `"पायलट मोड (Pilot Mode) — Closed-Loop Agricultural Credit Ledger"`.
2. **Confusing Free-Text Payee Inputs:**
   - Farmers must type the recipient's name manually into a blank text input. A rural user may misspell store names or enter arbitrary text. Payee selection must be powered by a merchant directory or QR code scanning.
3. **Template-Like Credit Assessment:**
   - The credit assessment animation in `EligibilityCheck.js` always produces the exact same score (`742`) and amount (`₹2,50,000`) regardless of what the user inputs, creating an artificial feel.
4. **Disconnected Repayment Action:**
   - On the Farmer Dashboard, clicking "Pay EMI Now" opens the standard merchant payment modal rather than displaying the loan account number, installment breakdown, or interest calculation.
5. **Incomplete Hindi Localization:**
   - While public marketing pages have Hindi translations, dashboards contain mixed terminology (e.g., "Indicative Eligibility", "Recharts", "Soft Shadow", "Working Capital"). All financial terms must have clear Hindi equivalents (`अनुमानित पात्रता`, `कार्यशील पूंजी`, `दैनिक संकलन`).
6. **Mobile Table Density:**
   - The merchant transaction table on smaller screens relies on horizontal scrollbars rather than responsive mobile cards, making field viewing on budget smartphones cumbersome.

---

## I. SECURITY GAP ANALYSIS

| Security Domain | Current Implementation | Risk / Vulnerability | Required Remediation |
| :--- | :--- | :--- | :--- |
| **Authentication** | HS256 JWT stored in `localStorage` + client Supabase SDK. | Token vulnerable to theft via XSS; long 7-day expiry without revocation. | Transition to httpOnly secure cookies or implement short-lived tokens with refresh token rotation. |
| **Authorization / RBAC** | Dependency checks `user.get("role") == role` on route entry. | No fine-grained permissions; no admin role; no merchant verification checks before accepting payments. | Enforce structured RBAC middleware (`FARMER`, `MERCHANT`, `ADMIN`, `LENDER`) with account status checks (`PENDING_KYC`, `ACTIVE`, `SUSPENDED`). |
| **Brute-Force & Rate Limiting** | None. Unlimited POST requests allowed on `/api/auth/login`. | Susceptible to credential stuffing and automated dictionary attacks. | Implement IP and identifier sliding-window rate limiting on all authentication routes. |
| **Password Policy** | Only requires `len(password) >= 6`. | Allows weak passwords (e.g. `123456`), failing financial security standards. | Enforce minimum 8 characters, at least 1 digit, and at least 1 special character with bilingual validation feedback. |
| **Input Validation** | Basic Pydantic models with loose string fields. | Free-text merchant names allow arbitrary string injections and orphaned transaction records. | Validate Indian mobile numbers (`^\d{10}$`), sanitize text, and enforce foreign key validation on merchant IDs. |
| **Audit Trails** | `logger.info()` console outputs only. | No persistent, searchable, or tamper-evident record of administrative actions or logins. | Create an indexed `audit_logs` collection storing timestamped security and financial events. |
| **Environment & Secrets** | Secrets read via `os.environ[...]` without defaults. | Application crashes on startup if `.env` is omitted; CORS defaults to wildcard `*`. | Provide secure default fallbacks for local development, restrict CORS to trusted domains, and keep production secrets in environment variables. |

---

## J. TECHNICAL RISKS

1. **Dual Authentication Desynchronization:**
   - Running Supabase alongside local FastAPI/MongoDB JWT authentication creates split state. If a farmer registers in Supabase, their profile may not exist in MongoDB, breaking foreign-key references during payments.
2. **Transaction Integrity Without Ledger Balances:**
   - Current transactions are standalone documents inserted without debit/credit ledger validation. If a farmer spends beyond their credit limit, no database-level constraint prevents it.
3. **Database Scalability & Unindexed Queries:**
   - `backend/server.py` queries `db.transactions.find({"farmer_id": ...})` without an index on `farmer_id` or `merchant_id`, which will cause query performance degradation under production volume.
4. **Vercel / Production Deployment Divergence:**
   - The frontend is deployed to Vercel while the backend runs independently. Any mismatch in API route contracts or CORS headers will break production without affecting local testing.

---

## K. RECOMMENDED MIGRATION PLAN

```
+---------------------------------------------------------------------------------------------------+
|                                 SAMRIDDH PAY 2.0 MIGRATION ROADMAP                                |
+---------------------------------------------------------------------------------------------------+
|  Phase 1: Foundation & Data Architecture (Schemas, RBAC, Ledger Engine)                          |
|       ↓                                                                                           |
|  Phase 2: Public Website & Positioning (Unified bilingual messaging, credibility badges)         |
|       ↓                                                                                           |
|  Phase 3: Farmer 2.0 Experience (Verified KYC, Real Eligibility, Credit Wallet)                   |
|       ↓                                                                                           |
|  Phase 4: Merchant 2.0 Experience (Store Profile, Closed-loop Collections, Invoicing)             |
|       ↓                                                                                           |
|  Phase 5: Admin Operations Console (KYC verification, merchant approvals, credit assignment)     |
|       ↓                                                                                           |
|  Phase 6: Credit Underwriting & Lender Adapter Architecture (Rules engine, loan tracking)        |
|       ↓                                                                                           |
|  Phase 7: Orders, Closed-Loop Commerce & Settlement Engine (Order workflow, T+1 payouts)         |
|       ↓                                                                                           |
|  Phase 8: Security Hardening & Automated Testing (Rate limiting, audit logs, pytest suite)        |
|       ↓                                                                                           |
|  Phase 9: Pilot & Demonstration Preparation (Seed data, field testing script, evaluator guide)   |
+---------------------------------------------------------------------------------------------------+
```

---

### PHASE 1: Foundation & Data Architecture
- **Objective:** Establish the modular backend foundation, unified data schemas, and role architecture without breaking existing endpoints.
- **Files/Components Affected:**
  - `backend/server.py`: Modularize into route handlers (`routes/auth.py`, `routes/farmer.py`, `routes/merchant.py`, `routes/admin.py`).
  - Database Schemas: Define models for `users`, `farmer_profiles`, `merchant_profiles`, `credit_limits`, `orders`, `settlements`, `audit_logs`.
- **Dependencies:** Motor/MongoDB, Pydantic v2.
- **Risks:** Breaking legacy demo accounts if backwards-compatible fallback serializers are not provided.
- **Expected Result:** Database indexes configured; clean modular API structure supporting multi-role operations.

---

### PHASE 2: Homepage & Public Website
- **Objective:** Align marketing, product narratives, and trust signals with the AgriCredit + Farmer Commerce positioning.
- **Files/Components Affected:**
  - `frontend/src/components/marketing/HomeSections.js`
  - `frontend/src/pages/Home.js`, `frontend/src/pages/Products.js`, `frontend/src/pages/Solutions.js`
  - `frontend/src/components/Navbar.js`, `frontend/src/components/Footer.js`
- **Dependencies:** `LanguageContext.js` strings dictionary.
- **Risks:** Discrepancies between advertised features and implemented MVP capabilities.
- **Expected Result:** Cohesive, professional public portal clearly articulating the closed-loop credit model for UP rural agri-corridors.

---

### PHASE 3: Farmer Experience
- **Objective:** Upgrade the farmer journey from simulation to a functional digital credit workflow.
- **Files/Components Affected:**
  - `frontend/src/pages/credit/EligibilityCheck.js`: Bind to real backend scoring endpoint.
  - `frontend/src/pages/application/LoanApplication.js`: Persist applications to backend.
  - `frontend/src/pages/dashboard/FarmerDashboard.js`: Display approved credit limit, available balance, active loans, and repayments.
  - `frontend/src/components/dashboard/PayModal.js`: Enforce merchant selection and category-based credit drawdown.
- **Dependencies:** Phase 1 schemas; authenticated farmer session.
- **Risks:** UX friction if forms become too complex for rural users.
- **Expected Result:** Intuitive, bilingual farmer interface with verified identity, transparent credit eligibility, and clear repayment tracking.

---

### PHASE 4: Merchant Experience
- **Objective:** Enable agri-dealers to manage store profiles, generate invoices, track customer credit purchases, and view settlements.
- **Files/Components Affected:**
  - `frontend/src/pages/dashboard/MerchantDashboard.js`
  - `frontend/src/components/dashboard/PayModal.js`
  - Backend merchant routes.
- **Dependencies:** Verified merchant profile schema; transaction engine.
- **Risks:** Overcomplicating inventory controls for traditional Mandi commission agents.
- **Expected Result:** Practical digital billing and settlement dashboard built for rural agri-input retailers.

---

### PHASE 5: Admin Console
- **Objective:** Create the operational command center for platform administrators.
- **Files/Components Affected:**
  - Create `frontend/src/pages/admin/AdminDashboard.js`
  - Create `frontend/src/components/admin/AdminShell.js`
  - Add `/admin` routes in `frontend/src/App.js`
  - Add `/api/admin/*` endpoints in backend.
- **Dependencies:** RBAC middleware (`role: "admin"`).
- **Risks:** Unauthorized access if route guards are not strictly enforced.
- **Expected Result:** Comprehensive administrative oversight for KYC verification, merchant approvals, credit overrides, and audit log inspection.

---

### PHASE 6: Credit & Transaction Architecture
- **Objective:** Implement the double-entry closed-loop ledger and modular lender adapter engine.
- **Files/Components Affected:**
  - `backend/server.py` (or `backend/ledger/engine.py`)
  - `backend/models/transaction.py`
- **Dependencies:** Phase 1 database models.
- **Risks:** Race conditions on simultaneous balance updates if transactions are not handled atomically.
- **Expected Result:** Immutable ledger records with standard financial status enums (`PENDING`, `SUCCESS`, `FAILED`, `CANCELLED`, `REFUNDED`) and unique references (`TXN-SP-YYYYMMDD-XXXXXX`).

---

### PHASE 7: Orders, Settlement & Repayment
- **Objective:** Complete the commerce and settlement cycle from purchase order to T+1 bank disbursement and loan repayment.
- **Files/Components Affected:**
  - Order management endpoints: `/api/orders/create`, `/api/orders/:id/fulfill`
  - Settlement service: `/api/merchant/settlements`, `/api/merchant/request-settlement`
  - Repayment service: `/api/farmer/loans/:id/repay`
- **Dependencies:** Phase 3 Farmer dashboard & Phase 4 Merchant dashboard.
- **Risks:** Data mismatch between order amounts and ledger settlement totals.
- **Expected Result:** Complete end-to-end lifecycle: Farmer Credit → Merchant Order → Delivery Confirmation → T+1 Settlement → Farmer EMI Repayment.

---

### PHASE 8: Security & Testing
- **Objective:** Fortify the application against vulnerabilities and implement automated test coverage.
- **Files/Components Affected:**
  - `backend/server.py`: Rate limiting, password complexity enforcement, audit logging.
  - `backend/tests/`: Automated pytest suite covering authentication, RBAC, transaction validation, and ledger balance consistency.
  - `frontend/src/lib/api.js`: Standardized error handling and token refresh logic.
- **Dependencies:** Pytest, HTTPX, passlib.
- **Risks:** Breaking legacy unit tests during schema refactoring.
- **Expected Result:** Resilient security posture compliant with fintech data protection standards and 100% passing test suites.

---

### PHASE 9: Pilot & Demonstration Preparation
- **Objective:** Prepare seed datasets, demonstration scripts, and evaluator runbooks for field pilots and UP StartInUP evaluation panels.
- **Files/Components Affected:**
  - `backend/seed_pilot.py` (Seeding realistic Lucknow–Barabanki farmer and merchant clusters)
  - `README.md` & `PILOT_RUNBOOK.md`
- **Dependencies:** All previous phases.
- **Risks:** Missing environment configurations during evaluator walkthroughs.
- **Expected Result:** One-click deployment and reproducible demo environment proving readiness for seed grant deployment.

---

## L. DO NOT CHANGE YET

The following core components must **NOT** be modified or replaced until the respective phase is approved:

1. **`frontend/src/pages/PitchDeck.js`:** The slide layout, viewport locking, and ₹5L–₹15L seed funding milestones must remain untouched.
2. **`frontend/src/components/VoiceAssistant.js`:** The speech synthesis configuration and excluded route triggers must be preserved.
3. **`frontend/src/data/demo.js`:** Seed mock data relied upon by evaluators during standalone frontend inspection must not be deleted.
4. **`frontend/src/context/LanguageContext.js`:** The foundational Hindi translations dictionary must be preserved and only extended.
5. **Existing Seed Credentials:** Test credentials (`9000000001` / `Farmer@123` and `9000000002` / `Merchant@123`) must remain functional across all future updates.
6. **Vercel Remote Deployment:** Under no circumstances should any code be deployed or pushed to Vercel without explicit prior instruction.

---

**AUDIT COMPLETE — NO SYSTEM CODE MODIFIED.**
