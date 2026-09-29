# PHASE 4: MERCHANT 2.0 AUDIT & IMPLEMENTATION REPORT
**Platform:** Samriddh Pay — AgriTech / Rural FinTech Infrastructure Prototype  
**Phase:** 4 — Merchant 2.0 (Krishi Kendra Digital Enablement)  
**Date:** September 2026  
**Status:** COMPLETE & FULLY VERIFIED (66/66 Backend Tests Passed, 100% Clean Frontend Build)  

---

## 1. EXECUTIVE SUMMARY & POSITIONING

Samriddh Pay operates strictly as a digital technology infrastructure layer connecting three key stakeholders in rural agricultural economies:
```
Farmer → Agricultural Input Need → Merchant / Krishi Kendra → Future Regulated Institutional Lending Partner
```

Phase 4 introduces **Merchant 2.0**, an end-to-end, mobile-first, bilingual (Hindi + English) portal tailored specifically for agri-input retailers (*Krishi Seva Kendras* and agricultural machinery/fertilizer distributors). Prior to Phase 4, the merchant experience was limited to basic transaction collections and simulated credit scores. Merchant 2.0 transforms this into a realistic merchant operating system featuring:
- Dedicated Business Profile & Operating Hours
- Krishi Kendra Shop Profile with Geo-Service Coverage Area
- Masked Demo KYC & Trade License Records
- Multi-Category Agricultural Product Catalog
- Real-time Inventory Management with Stock Reorder Triggers
- Conceptual Integration with Farmer 2.0 Farm Needs (Inbound Farmer Input Requirements)
- Formal Merchant Response & Quotation Workflow
- Lifecycle Status Pipeline (`New` → `Under Review` → `Response Ready` → `Awaiting Farmer` → `Pilot Fulfillment` → `Completed (Demo)`)
- Deterministic, Non-Guaranteed Pilot Matching Engine (`DEMO_MERCHANT_MATCHING_RULES`)
- View-Only Pilot Settlement Architecture (preserving strict non-custodial boundaries)
- Profile Completion Setup Journey Dial
- Categorized Notifications & Alerts Hub

### Non-Negotiable Regulatory Positioning
Samriddh Pay is **not** a bank, NBFC, lender, payment gateway, or custodian of customer or merchant funds. In strict adherence to Indian financial regulatory frameworks (RBI Master Directions on Digital Lending and Payments), Samriddh Pay performs zero fund pooling, zero credit underwriting, and zero settlement custody. All figures displayed within settlement and credit assessment views are strictly marked as **"Indicative"**, **"Demo"**, or **"Pilot / Planned"**.

---

## 2. ROLE-BASED ACCESS CONTROL & AUTHENTICATION

Merchant 2.0 enforces strict Role-Based Access Control (RBAC) across both backend API endpoints and frontend routing:
- **FastAPI Dependency Injection:** All Merchant 2.0 endpoints under `/api/merchant/*` enforce `Depends(require_role("merchant"))`.
- **Cross-Role Protection:** Farmers (role `farmer`) and unauthorized visitors attempting to access merchant routes receive an immediate HTTP 403 Forbidden (`Access denied: insufficient permissions`).
- **Frontend Route Protection:** Every Merchant 2.0 view is wrapped inside `<ProtectedRoute role="merchant">`, preventing unauthenticated access or role leakage.
- **Demo Identity Seeding:** Automatic fallback seeding (`ensure_merchant_seed_data`) creates realistic demo data for the merchant identifier `9000000002` (Shakti Krishi Seva Kendra, Sitapur, UP) if not already populated.

---

## 3. BUSINESS IDENTITY & MERCHANT PROFILE

Accessible at `/merchant/profile` (`GET /api/merchant/profile`, `PUT /api/merchant/profile`):
- **Core Identity:** Business Name (`Shakti Krishi Seva Kendra`), Owner Name (`Vikram Sharma`), Primary Mobile (`9000000002`), Alternate Mobile, Business Email.
- **Physical Location:** Business Address (Shop 14, Main Mandi Road), Village (`Rampur Grant`), Tehsil (`Maholi`), District (`Sitapur`), State (`Uttar Pradesh`), Pincode (`261001`).
- **Commercial Attributes:** Business Type (`Krishi Seva Kendra`), Years in Business (`7`), Operating Hours (`08:00 AM - 08:00 PM`), Categories Served (`Fertilizers`, `Seeds`, `Crop Protection`, `Irrigation`).
- **Auditing:** Every profile modification logs a structured audit trail event (`MERCHANT_PROFILE_UPDATED`) recording caller IP, timestamp, and updated attributes.

---

## 4. KRISHI KENDRA / SHOP PROFILE & OPERATIONAL DETAILS

Accessible at `/merchant/shop` (`GET /api/merchant/shop`, `PUT /api/merchant/shop`):
- **Storefront Details:** Store Type (`Krishi Seva Kendra - Authorized Dealer`), Contact Number, Shop Address, District, Pincode.
- **Operational Timings:** Opening Time (`08:00 AM`), Closing Time (`08:00 PM`), Weekly Off Day (`Sunday`).
- **Geo-Service Area:** Tag-based multi-area service coverage (`["Rampur Grant", "Maholi", "Sitapur", "Misrikh"]`) allowing merchants to specify villages they serve.
- **Store Narrative:** Business description outlining authorized dealership credentials (IFFCO certified fertilizers, NSC certified seeds).
- **Delivery Mode:** Explicitly marked as **"Pilot / Planned"** (preventing any representation of active logistics commitment).

---

## 5. DEMO KYC & BUSINESS VERIFICATION

Accessible at `/merchant/kyc` (`GET /api/merchant/kyc`, `PUT /api/merchant/kyc`):
- **Privacy Masking:** In compliance with Aadhaar and data privacy guidelines, all sensitive identifiers are masked:
  - Masked Government ID: `•••• •••• 9182`
  - Masked PAN: `•••••912K`
  - Masked GSTIN: `09•••••••1Z5`
  - Trade License / Fertilizer License: `UP/AGRI/2023/8891`
  - Bank Account: `•••• 4471` (State Bank of India)
  - IFSC: `SBIN0••••••`
- **Verification Status:** Displayed as **"Demo Verification"** (*डेमो सत्यापन*).
- **Mandatory Disclaimers (Bilingual):**
  - *English:* "Demo verification only. No government, bank, tax authority, credit bureau, or third-party verification has been performed."
  - *Hindi:* "यह केवल डेमो सत्यापन है। किसी सरकारी संस्था, बैंक, कर प्राधिकरण, क्रेडिट ब्यूरो या तीसरे पक्ष द्वारा वास्तविक सत्यापन नहीं किया गया है।"

---

## 6. PRODUCT CATALOG & PRICING

Accessible at `/merchant/products` (`GET`, `POST`, `PUT`, `DELETE` at `/api/merchant/products`):
- **Diverse Agricultural Categories:**
  - Fertilizers (e.g., IFFCO DAP 50kg, Neem Coated Urea 45kg)
  - Seeds (e.g., Certified HD-2967 Wheat Seed 40kg)
  - Crop Protection (e.g., Chlorpyrifos 20% EC 1L)
  - Irrigation Tools (e.g., Drip Irrigation Lateral Pipe Bundle 100m)
  - Farm Equipment / Sprayers (e.g., 16L Battery Operated Knapsack Sprayer)
  - Agricultural Machinery, Solar / Energy, Storage Solutions
- **Product Model Attributes:** Product Name, Category, Brand, SKU, Unit, Selling Price (₹), Available Stock, Safety Reorder Alert Threshold, Description, Active State.
- **Sample Badge:** Each product displays a clear **"Sample Product (Demo)"** tag.
- **CRUD Modals:** Complete Create, Read, Update, and Delete capabilities with client-side validation and audit logging (`MERCHANT_PRODUCT_CREATED`, `MERCHANT_PRODUCT_UPDATED`, `MERCHANT_PRODUCT_DELETED`).

---

## 7. INVENTORY MANAGEMENT & STOCK STATUS

Accessible at `/merchant/inventory` (`GET /api/merchant/inventory`, `PUT /api/merchant/inventory/{id}`):
- **Stock Status Calculation:** Deterministic rule-based status calculation:
  ```
  available_stock <= 0                 → "Out of Stock" (Red)
  0 < available_stock <= min_stock_alert → "Low Stock" (Amber)
  available_stock > min_stock_alert    → "In Stock" (Emerald)
  ```
- **Top KPI Cards:**
  - Total Catalog Products
  - Active Products
  - Low Stock Warning Count
  - Out of Stock Count
  - Estimated Inventory Value (₹ sum of `selling_price * available_stock`)
- **Quick Stock Update Modal:** Allows merchants to quickly increment/decrement available units and reconfigure safety alert thresholds on the fly.

---

## 8. FARMER INPUT REQUIREMENTS & INBOUND REQUESTS

Accessible at `/merchant/requests` (`GET /api/merchant/requests`):
- **Conceptual Connection with Farmer 2.0:** Requests arrive automatically based on farmer requirements registered under Farmer 2.0 Farm Needs.
- **Farmer Privacy Masking:** Farmer personal details are masked for privacy during evaluation (e.g., `Rajesh K•••• (Farmer)`).
- **Requirement Attributes:** Crop (`Wheat`, `Mustard`), Category (`Fertilizers`, `Seeds`), Requested Product, Quantity (`20 Bags`), Indicative Requirement Amount (`₹5,300`), Linked Farm Need Reference ID (`NEED-DEMO-2026`).

---

## 9. MERCHANT RESPONSE / QUOTATION WORKFLOW

Accessible at `/merchant/requests/{id}` (`GET /api/merchant/requests/{id}`, `POST /api/merchant/requests/{id}/response`):
- **Quotation Capability:** Merchants can submit formal pricing quotes (`response_quote`) and operational delivery/pickup notes.
- **Interactive Response Modal:** Allows entering quotation amount (₹), setting next stage status, and adding specific merchant notes (e.g., "Certified batch available in stock for immediate shop collection").
- **Audit Logging:** Every response generates an audit log (`MERCHANT_REQUEST_RESPONDED`).

---

## 10. REQUEST LIFECYCLE MANAGEMENT

Endpoint: `PUT /api/merchant/requests/{id}/status`
- **Supported Stages:**
  1. `New` (Fresh inbound requirement from Farmer 2.0)
  2. `Under Review` (Merchant verifying catalog stock and pricing)
  3. `Response Ready` (Merchant submitted quotation and terms)
  4. `Awaiting Farmer` (Quote shared for farmer review)
  5. `Pilot Fulfillment` (Advancing to test fulfillment stage)
  6. `Completed (Demo)` (Simulated completion record)
- **Lifecycle Timeline:** Appends sequential timeline logs with ISO timestamps, status updates, and descriptive operational notes.

---

## 11. PILOT MATCHING LOGIC & ISOLATION

- **Dedicated Module Isolation:** Matching logic is isolated within the pilot routing domain and does not execute real-time matchmaking algorithms or external API calls.
- **Deterministic Rules:**
  1. Match requirement category with merchant catalog category.
  2. Match farmer district with merchant district or merchant service area tags.
  3. Ensure matching merchant product is marked `is_active == True`.
  4. Ensure matching product has `available_stock > 0`.
- **Farmer End Integration:** Added `GET /api/farmer/farm-needs/{id}/pilot-match` in `backend/routes/farmer.py` to allow farmers to discover matched pilot Krishi Kendras in their district without exposing sensitive unmasked merchant data.

---

## 12. PILOT MATCHING RULES DICTIONARY IMPLEMENTATION

Implemented in `backend/routes/merchant.py`:
```python
DEMO_MERCHANT_MATCHING_RULES = {
    "engine": "Samriddh-Pay-Pilot-Matching-v2",
    "description": "Deterministic rules for pilot merchant matching with farmer input requirements",
    "matching_criteria": [
        "farmer_need.category == merchant_product.category",
        "merchant.district == farmer.district or farmer.district in merchant.service_areas",
        "merchant_product.is_active == True",
        "merchant_product.available_stock > 0"
    ],
    "status_label": "Pilot Merchant Match",
    "status_label_hi": "पायलट मर्चेंट मिलान",
    "is_guaranteed": False,
    "disclaimer": "Pilot match based on agricultural category and operational district. Does not guarantee product availability, pricing, or lending approval.",
    "disclaimer_hi": "कृषि श्रेणी और परिचालन जिले पर आधारित पायलट मिलान। उत्पाद की उपलब्धता, मूल्य निर्धारण या ऋण स्वीकृति की गारंटी नहीं देता है।"
}
```

---

## 13. SETTLEMENT VIEW-ONLY ARCHITECTURE & PROHIBITED CLAIMS

Accessible at `/merchant/settlements` (`GET /api/merchant/settlements`):
- **View-Only Architecture:** Explicitly configured as view-only. No payment processing, bank transfers, or wallet withdrawals are initiated from this screen.
- **Allowed Statuses:** `Pilot`, `Planned`, `Demo Completed`.
- **Zero Prohibited Claims:**
  - Strict prohibition of: "Guaranteed", "Approved", "Pre-Approved", "Loan Sanctioned", "Loan Disbursed", "Guaranteed Settlement", "Instant Financing", "Zero Risk", "RBI Approved", "RBI Certified".
- **Prominent Bilingual Disclaimers:**
  - *English:* "Settlement information shown here is part of the pilot/demo architecture. No real merchant payout or bank settlement is processed through this screen."
  - *Hindi:* "यहाँ दिखाई गई सेटलमेंट जानकारी पायलट/डेमो आर्किटेक्चर का हिस्सा है। इस स्क्रीन के माध्यम से कोई वास्तविक मर्चेंट भुगतान या बैंक सेटलमेंट प्रोसेस नहीं किया जाता है।"
- **Educational Non-Custodial Architecture Box:** Outlines Samriddh Pay's zero-custody model, regulated partner bank escrow routing, and immutable audit trails.

---

## 14. MERCHANT DASHBOARD & CONTROL CENTER

Accessible at `/merchant/dashboard` (`GET /api/merchant/dashboard`):
- **Header & Store Identity:** Displays business name, owner name, district, and "Merchant 2.0 (Demo)" badge.
- **KPI Metrics:** Profile Completion %, Active Products, Low Stock Count, Inbound Requests, Estimated Inventory Value, Today's Indicative Collections.
- **Setup Journey Status Bar:** 5-step onboarding dial reflecting live progress.
- **Quick Module Hub:** Direct links to all 8 Merchant sub-portals.
- **Recent Inbound Requests:** Quick preview of latest 3 farmer requests with direct response actions.
- **Inventory Alerts:** Immediate visual warnings for low or out-of-stock items.
- **Indicative Working Capital Card:** Non-guaranteed working capital assessment (₹15,00,000 indicative limit) with lender assessment disclaimers.
- **Backward Compatibility:** Preserves `PayModal` trigger for `merchant-collect-btn`.

---

## 15. MERCHANT SETUP JOURNEY & COMPLETION DIAL

Accessible at `/merchant/journey-status` (`GET /api/merchant/journey-status`):
- **Weighted 5-Step Progress Calculation:**
  1. Mobile Authentication: 15% (completed upon login)
  2. Business Profile: 20% (verified upon business name & district)
  3. Shop & Service Areas: 20% (verified upon address & service areas)
  4. Demo KYC: 20% (verified upon masked PAN/Aadhaar)
  5. Product Catalog & Inventory: 25% (verified upon >= 1 active product)
- **Status Messages:** Bilingual completion status ("Merchant journey completed" / "मर्चेंट प्रोफ़ाइल और सेटअप पूर्ण").
- **Disclaimer:** "Profile completion indicates portal setup status only. It does not imply credit approval, financing eligibility, or merchant licensing."

---

## 16. NOTIFICATIONS & ALERTS

Accessible at `/merchant/notifications` (`GET /api/merchant/notifications`, `PUT /api/merchant/notifications/{id}/read`):
- **Structured Categories:**
  - `Action Required` (Amber badge: Pending farmer input quotes)
  - `Farmer Request` (Indigo badge: New matched farmer need)
  - `Inventory Alert` (Red badge: Reorder threshold reached)
  - `Pilot Update` (Emerald badge: Milestone achieved)
  - `System Update` (Blue badge: Maintenance and policy updates)
- **Features:** Category filtering tabs, unread count badge, mark individual as read, mark all as read, and deep action links.

---

## 17. BILINGUAL EXPERIENCE (HINDI + ENGLISH)

- **Complete Language Parity:** Every page, form, modal, table, banner, and toast message supports real-time language toggling between English and Hindi using `useLanguage()`.
- **Context-Sensitive Hindi Translations:** Designed specifically for rural Indian agricultural retailers:
  - Krishi Seva Kendra: *कृषि सेवा केंद्र*
  - Farmer Requests: *किसान आवश्यकता अनुरोध*
  - Product Catalog: *उत्पाद कैटलॉग*
  - Stock / Inventory: *इन्वेंटरी स्टॉक*
  - Pilot Fulfillment: *पायलट पूर्ति*
  - Demo Completed: *डेमो पूर्ण*
  - Non-Custodial: *गैर-कस्टोडियल*

---

## 18. SAFEGUARDING & REGULATORY COMPLIANCE BOUNDARIES

1. **No Real Money Movement:** Zero integration with live banking rails, UPI payment switches, or card networks.
2. **No Real KYC / Credit Checks:** Zero calls to UIDAI, NSDL PAN verification, GST portal, or credit bureaus (CIBIL/Experian).
3. **No Financial Claims:** All terminology strictly avoids words of certainty or pre-approval.
4. **Data Minimization:** Farmer personal identifiers are masked before display to merchants.

---

## 19. BACKWARD COMPATIBILITY

Existing endpoints and frontend contracts have been 100% preserved:
- `GET /api/merchant/summary`
- `GET /api/merchant/transactions`
- `GET /api/merchant/activity`
- `POST /api/merchant/collect`
- `POST /api/merchant/request-settlement`
- All existing tests in `backend/tests/backend_test.py` and `backend/tests/test_farmer_v2.py` pass without regression.

---

## 20. TEST SUITE & VERIFICATION RESULTS

### Pytest Backend Test Run
```
rootdir: E:\Samriddh-Pay-website\backend
configfile: pytest.ini
plugins: anyio-4.15.1, asyncio-1.4.0, xdist-3.8.0
2 workers [66 items]
..................................................................       [100%]
====================== 66 passed, 10 warnings in 32.60s =======================
```
- **Baseline Tests:** 55/55 passed.
- **Merchant 2.0 Specific Tests (`backend/tests/test_merchant_v2.py`):** 11/11 passed:
  1. `test_merchant_profile_get_and_update` — PASS
  2. `test_merchant_shop_get_and_update` — PASS
  3. `test_merchant_kyc_masked_data` — PASS
  4. `test_merchant_product_catalog_crud` — PASS
  5. `test_merchant_inventory_stock_update_and_status` — PASS
  6. `test_merchant_inbound_farmer_requests` — PASS
  7. `test_merchant_request_response_and_quote` — PASS
  8. `test_merchant_notifications_and_read` — PASS
  9. `test_merchant_settlements_view_only_disclaimer` — PASS
  10. `test_merchant_journey_status_completion` — PASS
  11. `test_farmer_cannot_access_merchant_endpoints` (Cross-role RBAC) — PASS

### Frontend Production Build Run
```
> samriddh-pay-app@0.1.0 build
> craco build

Creating an optimized production build...
Compiled successfully.

File sizes after gzip:
  395.58 kB  build\static\js\main.2e708b73.js
  18.35 kB   build\static\css\main.13dbd7e8.css
```
- Exit Code: **0**
- Errors: **0**
- Warnings: **0**

---

## 21. PROTECTED FILES AUDIT

Verification against the 4 protected files:
| File | Status | Audit Result |
| :--- | :--- | :--- |
| `frontend/src/pages/PitchDeck.js` | Unmodified | **VERIFIED CLEAN** |
| `frontend/src/components/VoiceAssistant.js` | Unmodified | **VERIFIED CLEAN** |
| `frontend/src/data/demo.js` | Unmodified | **VERIFIED CLEAN** |
| `frontend/src/context/LanguageContext.js` | Unmodified | **VERIFIED CLEAN** |

---

## 22. GIT COMMIT & DEPLOYMENT DISCIPLINE

- **Commit Message:** `feat: build phase 4 merchant 2.0 experience`
- **Target Branch:** `origin/main`
- **Deployment Discipline:**
  - Automated deployment to Vercel is **NOT** executed (per user instruction).
  - Phase 5 is **NOT** started (per user instruction).

---

## 23. CONCLUSION & NEXT STEPS

Phase 4: Merchant 2.0 is **100% complete**, fully verified, clean, robust, and bilingual. It seamlessly connects with Phase 3 (Farmer 2.0) while establishing a realistic operational footprint for rural Krishi Kendras. All boundaries and regulatory disclaimers remain fully intact.
