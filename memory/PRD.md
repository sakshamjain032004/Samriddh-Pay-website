# Samriddh Pay — PRD

## Problem Statement (original)
Build SAMRIDDH PAY: an agriculture-focused digital payment platform for farmers, customers, merchants and agri-businesses, submitted to a UP Government startup/funding scheme (deadline 16 September). Must feel like a serious early-stage Indian AgriTech+FinTech startup with a full marketing site, role-based auth, two distinct dashboards, demo mode, product storytelling, and funding credibility. Reference image is the visual source of truth: indigo/purple dominant + soft agricultural green accents on light surfaces, rounded cards, soft shadows.

## User Choices
- Auth: Full working JWT auth (mobile/email + password) with MongoDB.
- Payments: Fully simulated/mock (UI-ready for a real gateway later).
- Demo video: Polished placeholder modal (accepts real MP4 later).
- Market/funding/KPI/team numbers: `[INSERT VERIFIED DATA]` placeholders (no fabrication).
- Palette: indigo/purple primary + agricultural green accents (per reference).

## Architecture
- Frontend: React 19 + React Router 7, Tailwind + shadcn/ui, framer-motion-free CSS animations, Recharts for merchant analytics. Fonts: Outfit (display) + Plus Jakarta Sans (body) + JetBrains Mono (amounts/refs).
- Backend: FastAPI + MongoDB (motor). JWT Bearer tokens (localStorage `sp_token`). Role-based guards (farmer/merchant). bcrypt password hashing.
- Auth API: /api/auth/register, /login, /me. Farmer API: /farmer/summary|payments|pay. Merchant API: /merchant/summary|transactions|activity|collect. /api/contact.
- Demo mode: frontend-only via AuthContext (no token), clearly marked DEMO MODE banner + sample data.

## User Personas
- Farmer/Customer: low-friction, mobile-first payments, receipts, history.
- Merchant/Agri-business: data-rich dashboard, collections, transactions, requests, settlements, reports, analytics.
- Funding evaluator: needs Problem→Solution→Product→Market→Model→Roadmap→Funding→Outcomes→Team + instant demo access.

## Implemented (2026-09-13)
- Marketing site: Home (hero with product UI mockups, trust strip, problem, solution flow, ecosystem, role experiences, 5-step how-it-works, why, target market, comparison table, CTA), plus routes: /products, /how-it-works, /solutions, /market, /business-model, /roadmap, /impact, /about, /contact.
- Auth: Login Gateway (role chooser + demo buttons + video), Farmer Login, Merchant Login, role Registration, Forgot Password (demo flow). Working JWT login/register.
- Farmer Dashboard: greeting, Make a Payment + Scan & Pay, summary stats, recent payments, receipts, profile, support, watch-demo; mock payment modal.
- Merchant Dashboard: metric cards, Recharts weekly activity chart, transactions table (mobile cards), payment requests, settlements, reports, business profile, support; collect-payment modal.
- Demo Mode for both roles with DEMO MODE banner and sample data.
- Video modal placeholder on Home, Gateway, and both dashboards.
- Seeded test accounts: farmer 9000000001/Farmer@123, merchant 9000000002/Merchant@123.
- Verified: backend 21/21 pytest pass; all required frontend flows pass.

## Backlog / Remaining (prioritized)
- P1: Add real MP4 URL to VideoModal when footage is ready.
- P1: Populate `[INSERT VERIFIED DATA]` placeholders (market size, funding %, KPIs, team, contact) with verified figures.
- P2: OTP-based farmer login option; Scan & Pay real QR scanner.
- P2: Merchant settlement/payment-request backed by real endpoints (currently demo-static).
- P2: MongoDB indexes on transactions.farmer_id / merchant_id for scale.
- P3: Downloadable PDF receipts/reports (currently toast placeholders).

## Next Tasks
- Await user feedback on visual fidelity vs reference; plug real content into placeholders.
