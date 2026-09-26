import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowRight, ArrowLeft, Sprout, ShieldCheck, PieChart, Users, LineChart, 
  Target, Banknote, Smartphone, Handshake, Eye, AlertTriangle, TrendingUp, 
  Zap, Rocket, Wallet, Map, Printer, LayoutGrid, MonitorPlay, CheckCircle2, ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: "title",
    tag: "Agri-FinTech Infrastructure",
    title: "Samriddh Pay",
    subtitle: "Closed-Loop Digital Agri-Credit Rail for Bharat",
    content: "Connecting Regulated Lenders, Verified Krishi Seva Kendras, and Farmers in a 100% Traceable Credit Ecosystem with Zero Cash Leakage.",
    details: [
      "Operating as an RBI-compliant Lending Service Provider (LSP)",
      "Instant working capital at Point-of-Sale for agricultural inputs",
      "Aligned with UP Startup Policy (StartinUP) & Digital Agriculture Mission"
    ],
    icon: <Sprout className="w-16 h-16 text-emerald-400 mb-4" />,
    bg: "bg-slate-900",
    text: "text-white"
  },
  {
    id: "vision",
    tag: "Grassroots Mission",
    title: "Our Vision",
    subtitle: "Formalizing Rural Seasonal Credit",
    content: "To empower every smallholder farmer in Uttar Pradesh and rural India with instant, collateral-free seasonal credit at verified agri-retail counters—eliminating predatory informal debt.",
    details: [
      "Replace 36%-60% local moneylender exploitation with formal credit",
      "Turn 10,000+ rural Krishi Seva Kendras into digital financial hubs",
      "Build alternative credit underwriting based on real farming data"
    ],
    icon: <Eye className="w-16 h-16 text-emerald-500 mb-4" />,
    bg: "bg-emerald-50",
    text: "text-slate-900"
  },
  {
    id: "problem",
    tag: "Ground Reality",
    title: "The Core Problem",
    subtitle: "The Sowing Season Liquidity Crisis in UP",
    content: "82% of small and marginal farmers face cash shortages right during sowing season when seeds and fertilizers must be purchased immediately.",
    details: [
      "No Bureau Footprint: 80%+ farmers have no CIBIL score for instant credit",
      "KCC Delays: Traditional bank loans take 3 to 4 weeks with heavy branch visits",
      "Time-Critical Loss: A 10-day delay in sowing seeds reduces crop yield by 15-20%",
      "Forced Moneylender Trap: Farmers turn to local Arhatiyas charging 3% - 5% monthly interest"
    ],
    icon: <PieChart className="w-16 h-16 text-rose-500 mb-4" />,
    bg: "bg-white",
    text: "text-slate-900"
  },
  {
    id: "landscape",
    tag: "Lender Challenge",
    title: "Why Banks & NBFCs Struggle",
    subtitle: "The Cash Diversion & NPA Dilemma",
    content: "When formal institutions disburse cash directly into rural accounts, over 40% of funds are diverted to non-agricultural family expenses.",
    details: [
      "Zero End-Use Visibility: Banks have no idea if money was spent on seeds or social events",
      "High Rural NPAs: Fund diversion pushes agricultural loan defaults to 12% - 16%",
      "Lenders Retreat: Risk-averse NBFCs avoid smallholder seasonal loans without collateral"
    ],
    icon: <AlertTriangle className="w-16 h-16 text-orange-500 mb-4" />,
    bg: "bg-orange-50",
    text: "text-slate-900"
  },
  {
    id: "solution",
    tag: "Core Innovation",
    title: "Our Solution: Smart Invoices",
    subtitle: "100% Purpose-Driven Closed-Loop Credit",
    content: "We anchor credit strictly to verified agricultural purchases. Credit never touches the farmer in cash—it is disbursed directly to verified Krishi Seva Kendras via Smart Invoices.",
    details: [
      "Zero Cash Leakage: 100% of the loan is converted directly into certified seeds & inputs",
      "Lender Security: Direct Regulated Entity (Bank/NBFC) settlement to merchant bank account",
      "Zero Paperwork: 5-minute digital check-out directly at the fertilizer/seed counter"
    ],
    icon: <ShieldCheck className="w-16 h-16 text-emerald-500 mb-4" />,
    bg: "bg-slate-50",
    text: "text-slate-900"
  },
  {
    id: "how-it-works",
    tag: "Seamless Experience",
    title: "How It Works",
    subtitle: "The 4-Step Instant Credit Flow",
    content: "A smooth, 5-minute digital interaction designed specifically for rural literacy levels.",
    details: [
      "1. Instant Eligibility: Farmer checks credit limit via Aadhaar OTP & landholding parameters",
      "2. Smart Invoice Generation: Verified merchant adds seeds/fertilizers to the invoice",
      "3. Dual Authorization: Farmer confirms purchase via instant SMS/voice OTP",
      "4. Direct Bank Disbursal: Partner NBFC settles funds directly into merchant's bank account"
    ],
    icon: <Smartphone className="w-16 h-16 text-indigo-500 mb-4" />,
    bg: "bg-indigo-50",
    text: "text-slate-900"
  },
  {
    id: "market",
    tag: "Market Sizing",
    title: "Uttar Pradesh Market Opportunity",
    subtitle: "Massive Agrarian Demand in Bharat's Heartland",
    content: "Uttar Pradesh is India's largest agrarian state with over 2.33 Crore operational landholdings and an unmatched rural input market.",
    details: [
      "TAM: ₹45,000 Cr+ annual agri-input retail spend across Uttar Pradesh",
      "SAM: ₹4,500 Cr seasonal credit requirement across 15 high-density agrarian districts",
      "SOM (36 Months): ₹50 Cr annual disbursal run-rate targeting 1,200 Krishi Seva Kendras"
    ],
    icon: <Target className="w-16 h-16 text-orange-500 mb-4" />,
    bg: "bg-white",
    text: "text-slate-900"
  },
  {
    id: "kcc-positioning",
    tag: "Competitive Defense",
    title: "KCC vs. Samriddh Pay",
    subtitle: "Complementing, Not Competing with Kisan Credit Card",
    content: "While KCC offers subsidized rates (4% net), its bureaucratic delays and rigid limits leave critical gaps during peak sowing season.",
    details: [
      "Turnaround Time: KCC takes 20-30 days; Samriddh Pay takes under 5 minutes at counter",
      "Collateral & Records: KCC requires extensive revenue records; Samriddh offers micro-tickets (₹5,000 - ₹25,000)",
      "Bridge Loan Role: We act as an instant seasonal bridge facility when KCC renewal is delayed or exhausted"
    ],
    icon: <Zap className="w-16 h-16 text-indigo-600 mb-4" />,
    bg: "bg-indigo-50",
    text: "text-slate-900"
  },
  {
    id: "business-model",
    tag: "Revenue Engine",
    title: "Ground-Tested Business Model",
    subtitle: "Friction-Free Merchant Adoption & Dual Revenue",
    content: "Designed realistically around Indian agri-input pricing regulations and merchant margins.",
    details: [
      "0% Fee on Regulated Fertilizers: Retailers keep 100% margin on price-capped Urea/DAP (ensures zero resistance to adoption)",
      "1.5% - 2.5% Trade Discount on Agrochemicals & Seeds: High-margin input brands provide platform take-rate",
      "2.0% - 2.5% NBFC Sourcing Fee: Paid by partner lending institutions for verified, zero-leakage loan origination"
    ],
    icon: <Banknote className="w-16 h-16 text-emerald-600 mb-4" />,
    bg: "bg-emerald-50",
    text: "text-slate-900"
  },
  {
    id: "unit-economics",
    tag: "Financial Viability",
    title: "Unit Economics",
    subtitle: "Highly Profitable Unit Dynamics",
    content: "Natural merchant-led distribution keeps Customer Acquisition Cost (CAC) exceptionally low.",
    details: [
      "Average Ticket Size: ₹12,000 per seasonal sowing cycle",
      "Blended Platform Take-rate: 3.8% (₹450 - ₹500 revenue per transaction)",
      "CAC per Farmer: Under ₹120 (Merchants onboard their own trusted farmer customer base)",
      "Customer LTV: ₹1,400+ across 3 crop cycles (Kharif, Rabi, Zaid)"
    ],
    icon: <TrendingUp className="w-16 h-16 text-blue-600 mb-4" />,
    bg: "bg-white",
    text: "text-slate-900"
  },
  {
    id: "anti-fraud",
    tag: "Risk Mitigation",
    title: "Anti-Collusion Fraud Shield",
    subtitle: "Solving the Fake Invoice & Cash-Out Threat",
    content: "Proprietary physical and digital safeguards prevent merchant-farmer collusion and cash diversion.",
    details: [
      "Shop Geo-Fencing: Disbursals only unlock when farmer's mobile GPS is physically present inside the registered shop",
      "Krishi Seva Kendra Authentication: Only merchants with verified state fertilizer/seed licenses are onboarded",
      "Transaction Velocity Monitoring: Flags abnormal repeat invoices and seasonal purchase discrepancies"
    ],
    icon: <ShieldCheck className="w-16 h-16 text-purple-600 mb-4" />,
    bg: "bg-slate-900",
    text: "text-white"
  },
  {
    id: "gtm",
    tag: "Execution Plan",
    title: "Go-To-Market Strategy",
    subtitle: "B2B2C District Rollout in Uttar Pradesh",
    content: "A disciplined, cluster-based rollout starting in high-output agrarian corridors of UP.",
    details: [
      "Phase 1 Pilot: Onboard 50 Krishi Seva Kendras across Barabanki & Meerut districts",
      "Merchant Viral Loop: Each registered dealer onboards 40-50 verified farmers from their daily footfall",
      "Phase 2 Scale: Expand to 500+ dealers across 5 central and western UP districts"
    ],
    icon: <Rocket className="w-16 h-16 text-purple-600 mb-4" />,
    bg: "bg-purple-50",
    text: "text-slate-900"
  },
  {
    id: "regulatory",
    tag: "Compliance",
    title: "Regulatory & Legal Alignment",
    subtitle: "100% RBI Digital Lending Compliant",
    content: "Engineered from day one to operate strictly within Reserve Bank of India (RBI) frameworks.",
    details: [
      "LSP Framework: Operating strictly as a Lending Service Provider for Regulated Entities (REs)",
      "Zero Fund Pooling: All loan disbursements execute directly from the Bank/NBFC account to the merchant",
      "DPIIT Registered: Eligible for Startup India Seed Fund Scheme (SISFS) and state incentives"
    ],
    icon: <ShieldCheck className="w-16 h-16 text-blue-600 mb-4" />,
    bg: "bg-white",
    text: "text-slate-900"
  },
  {
    id: "policy-alignment",
    tag: "UP Government Synergy",
    title: "Strategic Alignment: UP Startup Policy",
    subtitle: "Fostering Grassroots Prosperity under StartinUP",
    content: "Directly advancing Uttar Pradesh's vision of doubling farmer income and modernizing rural commerce.",
    details: [
      "StartinUP Framework: Applying for Seed Capital Assistance (₹15 Lakhs) and Sustenance Allowance",
      "Kisan Kalyan Mission: Formalizing rural agri-transactions and increasing digital literacy",
      "Center of Excellence (CoE): Seeking incubation partnership with premier UP institutes (IIT Kanpur / IIM Lucknow)"
    ],
    icon: <LineChart className="w-16 h-16 text-emerald-600 mb-4" />,
    bg: "bg-emerald-50",
    text: "text-slate-900"
  },
  {
    id: "roadmap",
    tag: "Milestones",
    title: "Product Roadmap (Next 12 Months)",
    subtitle: "Clear, Milestone-Driven Execution",
    content: "Achieving proven product-market fit with disciplined capital allocation.",
    details: [
      "Q1: Launch Merchant POS App, finalize NBFC API sandbox & onboard 25 Krishi Kendras",
      "Q2: Deploy Farmer Hindi Voice UI, onboard 500 farmers, ₹25 Lakhs pilot disbursal",
      "Q3: Calibrate Anti-Collusion Geo-Shield & expand to 3 adjoining districts",
      "Q4: Reach 100+ active Krishi Seva Kendras, 5,000 farmers & ₹1.5 Cr monthly disbursal run-rate"
    ],
    icon: <Map className="w-16 h-16 text-indigo-500 mb-4" />,
    bg: "bg-slate-50",
    text: "text-slate-900"
  },
  {
    id: "team",
    tag: "Core Capability",
    title: "The Execution Team",
    subtitle: "Balanced Mix of Agri-Domain & Full-Stack Tech",
    content: "Founders with deep grassroots agricultural roots and robust technical execution capability.",
    details: [
      "Sahaj: Agri-Supply Chain & Rural Dealer Distribution Lead",
      "Saksham: Full-Stack Architect & Financial Systems Engineering",
      "Harsh: Growth Strategy, Unit Economics & NBFC Partnerships",
      "Govind: Senior Agri-Input Advisor & Krishi Kendra Relations"
    ],
    icon: <Users className="w-16 h-16 text-indigo-500 mb-4" />,
    bg: "bg-white",
    text: "text-slate-900"
  },
  {
    id: "ask",
    tag: "Seed Funding Proposal",
    title: "Seed Capital Ask: ₹5,00,000 - ₹15,00,000",
    subtitle: "Under UP Startup Policy (StartinUP) Milestone Tranches",
    content: "100% tied to tangible, verifiable development milestones under state incubator oversight.",
    details: [
      "Phase 1 Foundation (₹5,00,000): Hardened NBFC LSP Integrations, 25 Krishi Kendras & 500-Farmer Pilot in Lucknow/Barabanki",
      "Phase 2 Scale (₹5,00,000): Anti-Collusion Geo-Shield deployment, 50 Kendras & ₹50L Disbursal Volume",
      "Phase 3 Multi-District (₹5,00,000): 100+ Kendras, 5,000+ Farmers across 3 UP agrarian districts (Sitapur, Barabanki, Unnao)"
    ],
    icon: <Wallet className="w-16 h-16 text-emerald-500 mb-4" />,
    bg: "bg-emerald-50",
    text: "text-slate-900"
  },
  {
    id: "closing",
    tag: "Next Step",
    title: "Join Bharat's Agri Revolution",
    subtitle: "Empowering Uttar Pradesh's Farmers Together",
    content: "With the mentorship of the UP Startup Mission and state incubation partners, Samriddh Pay is ready to build the trusted financial rail for rural India.",
    details: [
      "100% Traceable seasonal credit",
      "Zero cash diversion and sub-2% target NPAs",
      "Formalizing rural financial inclusion from the grassroots up"
    ],
    icon: <Handshake className="w-16 h-16 text-indigo-400 mb-4" />,
    bg: "bg-slate-900",
    text: "text-white"
  }
];

export default function PitchDeck() {
  const [current, setCurrent] = useState(0);
  const [viewMode, setViewMode] = useState('slide'); // 'slide' or 'grid'

  const next = () => setCurrent(c => (c < slides.length - 1 ? c + 1 : c));
  const prev = () => setCurrent(c => (c > 0 ? c - 1 : c));

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (viewMode !== 'slide') return;
      if (e.key === 'ArrowRight' || e.key === ' ') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [viewMode]);

  const slide = slides[current];

  return (
    <div 
      className={`w-full ${slide.bg} ${slide.text} transition-colors duration-300 ${
        viewMode === 'slide' 
          ? 'h-screen h-[100dvh] max-h-screen overflow-hidden flex flex-col justify-between' 
          : 'min-h-screen overflow-y-auto flex flex-col justify-between'
      }`}
    >
      {/* Top Header Bar */}
      <header className="shrink-0 px-4 py-2.5 sm:px-8 border-b border-slate-700/20 flex items-center justify-between z-20 bg-inherit">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2 group">
            <Sprout className={`w-5 h-5 sm:w-6 sm:h-6 ${slide.bg === 'bg-slate-900' ? 'text-emerald-400' : 'text-indigo-600'}`} />
            <span className={`font-extrabold text-base sm:text-lg tracking-tight ${slide.bg === 'bg-slate-900' ? 'text-white' : 'text-slate-900'}`}>
              Samriddh Pay
            </span>
            <span className="hidden sm:inline-block ml-1 text-xs uppercase px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-400 font-semibold">
              Pitch Deck
            </span>
          </Link>
          <Link 
            to="/" 
            className="text-xs px-2.5 py-1 rounded-md border border-slate-500/20 hover:bg-black/10 opacity-70 hover:opacity-100 transition"
          >
            ← Back to Website
          </Link>
        </div>

        {/* View mode toggle & Print action */}
        <div className="flex items-center gap-2 sm:gap-3">
          <button 
            onClick={() => setViewMode(viewMode === 'slide' ? 'grid' : 'slide')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-500/30 text-xs font-medium hover:bg-black/10 transition-colors cursor-pointer"
          >
            {viewMode === 'slide' ? <LayoutGrid className="w-3.5 h-3.5" /> : <MonitorPlay className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">{viewMode === 'slide' ? "Overview Grid" : "Presentation View"}</span>
          </button>
          
          <button 
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-medium shadow-sm transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print / Save PDF</span>
          </button>
        </div>
      </header>

      {/* Main Body */}
      {viewMode === 'slide' ? (
        <main className="flex-1 min-h-0 flex items-center justify-center px-4 py-2 sm:px-8 sm:py-3 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="max-w-3xl w-full flex flex-col items-center text-center my-auto"
            >
              <div className="[&>svg]:w-9 [&>svg]:h-9 sm:[&>svg]:w-11 sm:[&>svg]:h-11 [&>svg]:mb-1 sm:[&>svg]:mb-2">
                {slide.icon}
              </div>
              
              <div className="inline-block px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-bold tracking-wider uppercase mb-1.5 sm:mb-2 bg-black/10 text-indigo-400">
                {slide.tag}
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black mb-1 sm:mb-1.5 tracking-tight leading-tight">
                {slide.title}
              </h1>

              <h2 className="text-sm sm:text-base md:text-lg font-semibold mb-2 sm:mb-3 opacity-90 text-emerald-500">
                {slide.subtitle}
              </h2>

              <p className="text-xs sm:text-sm md:text-base leading-relaxed opacity-90 max-w-2xl mb-2.5 sm:mb-3.5">
                {slide.content}
              </p>

              {/* Bullet Details Box */}
              {slide.details && slide.details.length > 0 && (
                <div className="w-full max-w-2xl text-left bg-black/10 backdrop-blur-sm rounded-xl p-3 sm:p-4 border border-white/10 shadow-sm">
                  <div className="text-[10px] sm:text-xs uppercase font-bold tracking-wider opacity-60 mb-2 text-indigo-300">
                    Key Value Drivers & Data Points
                  </div>
                  <ul className="space-y-1.5 sm:space-y-2">
                    {slide.details.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs sm:text-sm">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span className="opacity-95 leading-snug">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      ) : (
        /* Overview Grid View for Committee Review */
        <main className="flex-1 p-6 md:p-12 overflow-y-auto max-w-7xl mx-auto w-full">
          <div className="mb-6 text-center">
            <h2 className="text-2xl font-bold">Slide Overview & Committee Summary</h2>
            <p className="text-sm opacity-75">Click any slide to jump directly into presentation mode.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {slides.map((s, idx) => (
              <div 
                key={s.id} 
                onClick={() => { setCurrent(idx); setViewMode('slide'); }}
                className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 hover:border-indigo-400 transition cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider">{s.tag}</span>
                    <span className="text-xs font-mono opacity-60">#{idx + 1}</span>
                  </div>
                  <h3 className="text-lg font-bold mb-1">{s.title}</h3>
                  <h4 className="text-xs font-semibold text-emerald-400 mb-3">{s.subtitle}</h4>
                  <p className="text-xs line-clamp-3 opacity-80 mb-4">{s.content}</p>
                </div>
                <div className="flex items-center text-xs text-indigo-300 font-semibold gap-1">
                  View Slide <ChevronRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* Bottom Navigation Controls */}
      <footer className="shrink-0 px-4 py-2.5 sm:px-8 border-t border-slate-700/20 flex flex-row justify-between items-center z-20 bg-inherit select-none">
        <div className="flex items-center gap-3">
          <span className="text-xs font-mono font-medium opacity-70">
            Slide {current + 1} of {slides.length}
          </span>
          <div className="hidden sm:flex gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Jump to slide ${i + 1}`}
                className={`h-2 transition-all rounded-full cursor-pointer ${
                  i === current 
                    ? 'w-7 bg-emerald-500' 
                    : 'w-2 bg-slate-500/40 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <span className="hidden md:inline-block text-xs opacity-50 mr-2">Use ← / → keys or Space</span>
          <button 
            onClick={prev} 
            disabled={current === 0} 
            className="p-2 sm:p-2.5 rounded-full border border-slate-500/30 hover:bg-black/10 disabled:opacity-20 transition cursor-pointer"
            title="Previous Slide"
          >
            <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button 
            onClick={next} 
            disabled={current === slides.length - 1} 
            className="p-2 sm:p-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white disabled:opacity-20 transition shadow-md cursor-pointer"
            title="Next Slide"
          >
            <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </footer>
    </div>
  );
}
