import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { 
  ArrowRight, ShieldCheck, CreditCard, BrainCircuit, Users, 
  MapPin, CheckCircle2, Search, Smartphone, Banknote, ShieldAlert,
  Sprout, Tractor, Droplets, Package, Wallet, Settings, Activity,
  LineChart, TrendingUp, RefreshCw, SmartphoneNfc, Landmark, UserCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

// 2. HERO SECTION
export function FutureHeroSection() {
  const { lang } = useLanguage();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="relative overflow-hidden bg-white pt-24 pb-16 lg:pt-32 lg:pb-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-50 via-white to-white opacity-70"></div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8 items-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="max-w-2xl">
            <motion.div variants={fadeUp} className="inline-flex items-center rounded-full border border-indigo-100 bg-indigo-50/50 px-3 py-1 text-sm font-medium text-indigo-800">
              <span className="flex h-2 w-2 rounded-full bg-indigo-600 mr-2"></span>
              {lang === "hi" ? "भविष्य की योजना" : "THE ROAD AHEAD"}
            </motion.div>
            <motion.h1 variants={fadeUp} className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
              {lang === "hi" ? (
                <>ग्रामीण भारत के लिए डिजिटल वित्तीय <span className="text-indigo-600">इंफ्रास्ट्रक्चर</span>।</>
              ) : (
                <>Building the Digital Financial <span className="text-indigo-600">Infrastructure</span> for Rural India.</>
              )}
            </motion.h1>
            <motion.p variants={fadeUp} className="mt-6 text-lg leading-relaxed text-slate-600">
              {lang === "hi"
                ? "समृद्ध पे कृषि-केंद्रित डिजिटल क्रेडिट प्लेटफॉर्म से आगे बढ़कर किसानों, सत्यापित मर्चेंट्स, जोखिम प्रबंधन और विश्वसनीय डिजिटल वित्तीय सेवाओं का एक सुदृढ़ इकोसिस्टम तैयार कर रहा है।"
                : "Samriddh Pay is evolving from an agriculture-focused digital credit platform into a trusted financial ecosystem connecting credit, verified merchant payments, intelligent risk management and digital financial services."}
            </motion.p>
            <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-4">
              <Button
                size="lg"
                onClick={() => scrollTo("roadmap")}
                className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-lg shadow-indigo-200 cursor-pointer active:scale-95 transition-all"
              >
                {lang === "hi" ? "हमारा रोडमैप देखें" : "Explore Our Roadmap"} <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => scrollTo("vision")}
                className="border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer active:scale-95 transition-all"
              >
                {lang === "hi" ? "हमारा दृष्टिकोण" : "See Our Vision"}
              </Button>
            </motion.div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }} className="relative">
            <div className="relative rounded-2xl bg-gradient-to-br from-indigo-50 to-slate-50 p-8 border border-slate-100 shadow-xl">
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col gap-4">
                  <div className="rounded-xl bg-white p-4 shadow-sm border border-slate-100 flex items-center gap-3">
                    <div className="rounded-lg bg-indigo-100 p-2"><CreditCard className="h-5 w-5 text-indigo-600" /></div>
                    <span className="font-semibold text-slate-800">Credit</span>
                  </div>
                  <div className="rounded-xl bg-white p-4 shadow-sm border border-slate-100 flex items-center gap-3">
                    <div className="rounded-lg bg-emerald-100 p-2"><ShieldCheck className="h-5 w-5 text-emerald-600" /></div>
                    <span className="font-semibold text-slate-800">Verified Merchants</span>
                  </div>
                  <div className="rounded-xl bg-indigo-600 p-4 shadow-md flex items-center gap-3 text-white">
                    <div className="rounded-lg bg-white/20 p-2"><TrendingUp className="h-5 w-5 text-white" /></div>
                    <span className="font-semibold">Financial Growth</span>
                  </div>
                </div>
                <div className="flex flex-col gap-4 mt-8">
                  <div className="rounded-xl bg-white p-4 shadow-sm border border-slate-100 flex items-center gap-3">
                    <div className="rounded-lg bg-blue-100 p-2"><SmartphoneNfc className="h-5 w-5 text-blue-600" /></div>
                    <span className="font-semibold text-slate-800">Payments</span>
                  </div>
                  <div className="rounded-xl bg-white p-4 shadow-sm border border-slate-100 flex items-center gap-3">
                    <div className="rounded-lg bg-purple-100 p-2"><BrainCircuit className="h-5 w-5 text-purple-600" /></div>
                    <span className="font-semibold text-slate-800">AI Risk</span>
                  </div>
                  <div className="rounded-xl bg-white p-4 shadow-sm border border-slate-100 flex items-center gap-3">
                    <div className="rounded-lg bg-orange-100 p-2"><RefreshCw className="h-5 w-5 text-orange-600" /></div>
                    <span className="font-semibold text-slate-800">Repayment</span>
                  </div>
                </div>
              </div>
              
              <svg className="absolute inset-0 h-full w-full pointer-events-none opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M 25 25 C 50 25, 50 50, 75 50" stroke="currentColor" strokeWidth="1" fill="none" className="text-indigo-600" strokeDasharray="4 4" />
                <path d="M 25 50 C 50 50, 50 75, 75 75" stroke="currentColor" strokeWidth="1" fill="none" className="text-indigo-600" strokeDasharray="4 4" />
                <path d="M 75 25 C 50 25, 50 50, 25 50" stroke="currentColor" strokeWidth="1" fill="none" className="text-indigo-600" strokeDasharray="4 4" />
              </svg>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// 3. OUR NORTH STAR SECTION
export function NorthStarSection() {
  return (
    <section id="vision" className="bg-slate-50 py-20 border-y border-slate-200 scroll-mt-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer}>
          <motion.h2 variants={fadeUp} className="text-3xl font-bold text-slate-900 sm:text-4xl">Our North Star</motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            "One trusted platform where a farmer can access credit, use it responsibly, pay verified merchants, manage repayments and build a stronger financial future."
          </motion.p>
          
          <motion.div variants={fadeUp} className="mt-16 bg-white rounded-2xl p-8 border border-slate-200 shadow-sm relative">
            <div className="text-center font-bold text-xl text-indigo-700 mb-8 tracking-wider">SAMRIDDH PAY</div>
            
            <div className="flex flex-col md:flex-row justify-center items-start gap-8 relative">
              <div className="hidden md:block absolute top-6 left-[16%] right-[16%] h-0.5 bg-slate-200 z-0"></div>
              
              <div className="flex-1 flex flex-col items-center z-10 w-full">
                <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center border-4 border-white shadow-sm mb-4">
                  <CreditCard className="h-5 w-5 text-indigo-600" />
                </div>
                <h3 className="font-bold text-slate-800 mb-2">CREDIT</h3>
                <div className="bg-slate-50 rounded-lg p-3 text-sm text-slate-600 w-full text-center border border-slate-100">
                  Eligibility<br/>& Financing
                </div>
              </div>
              
              <div className="flex-1 flex flex-col items-center z-10 w-full">
                <div className="h-12 w-12 rounded-full bg-blue-100 flex items-center justify-center border-4 border-white shadow-sm mb-4">
                  <SmartphoneNfc className="h-5 w-5 text-blue-600" />
                </div>
                <h3 className="font-bold text-slate-800 mb-2">PAYMENTS</h3>
                <div className="bg-slate-50 rounded-lg p-3 text-sm text-slate-600 w-full text-center border border-slate-100">
                  Verified<br/>Merchants
                </div>
              </div>
              
              <div className="flex-1 flex flex-col items-center z-10 w-full">
                <div className="h-12 w-12 rounded-full bg-purple-100 flex items-center justify-center border-4 border-white shadow-sm mb-4">
                  <BrainCircuit className="h-5 w-5 text-purple-600" />
                </div>
                <h3 className="font-bold text-slate-800 mb-2">AI</h3>
                <div className="bg-slate-50 rounded-lg p-3 text-sm text-slate-600 w-full text-center border border-slate-100">
                  Risk &<br/>Fraud
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col items-center">
              <div className="h-8 w-px bg-slate-300"></div>
              <div className="bg-white border border-slate-200 shadow-sm rounded-lg py-2 px-6 font-semibold text-slate-700 my-2 z-10">REPAYMENT</div>
              <div className="h-6 w-px bg-slate-300"></div>
              <div className="bg-white border border-slate-200 shadow-sm rounded-lg py-2 px-6 font-semibold text-slate-700 my-2 z-10">CREDIT HEALTH</div>
              <div className="h-6 w-px bg-slate-300"></div>
              <div className="bg-indigo-600 shadow-md rounded-lg py-3 px-8 font-bold text-white mt-2 z-10 text-lg">FINANCIAL GROWTH</div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

// 4. FROM TODAY TO TOMORROW
export function TransformationSection() {
  const steps = [
    { label: "TODAY", title: "Digital Credit Foundation", status: "Current" },
    { label: "NEXT", title: "Smart & Controlled Payments", status: "Building" },
    { label: "THEN", title: "AI-Powered Financial Intelligence", status: "Planned" },
    { label: "FUTURE", title: "Integrated Rural Financial Ecosystem", status: "Long Term" },
    { label: "LONG TERM", title: "Pan-India Rural Financial Network", status: "Long Term" }
  ];

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">From Credit Platform to Rural Financial Ecosystem</h2>
          <p className="mt-4 text-lg text-slate-600">
            Our roadmap is designed to gradually connect credit, payments, intelligence and financial services into one integrated ecosystem.
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-[50%] left-0 right-0 h-1 bg-slate-100 -translate-y-1/2"></div>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 relative z-10">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm flex flex-col h-full"
              >
                <div className="text-xs font-bold tracking-wider text-slate-400 mb-2">{step.label}</div>
                <h3 className="text-lg font-bold text-slate-800 mb-4 flex-grow">{step.title}</h3>
                <div className="mt-auto pt-4 border-t border-slate-100">
                  <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold
                    ${step.status === 'Current' ? 'bg-emerald-100 text-emerald-800' : ''}
                    ${step.status === 'Building' ? 'bg-blue-100 text-blue-800' : ''}
                    ${step.status === 'Planned' ? 'bg-amber-100 text-amber-800' : ''}
                    ${step.status === 'Long Term' ? 'bg-purple-100 text-purple-800' : ''}
                  `}>
                    {step.status}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// 5. PHASE 1
export function Phase1Section() {
  const features = ["Credit Profile", "Indicative Eligibility", "Loan Discovery", "Loan Application", "KYC & Verification", "Application Tracking", "Repayment Tracking", "Credit Health"];
  return (
    <section id="roadmap" className="py-20 bg-slate-50 border-t border-slate-200 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center rounded-full bg-emerald-100 px-3 py-1 text-sm font-semibold text-emerald-800 mb-4">
              Current / Foundation
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Phase 1 — Digital Credit Foundation</h2>
            <p className="mt-4 text-lg text-slate-600">
              Build the core digital credit journey that helps farmers and rural businesses understand their credit profile, discover suitable financing and manage applications digitally.
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {features.map((f, i) => (
            <div key={i} className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm flex items-center gap-3">
              <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
              <span className="font-medium text-slate-700">{f}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 6. PHASE 2
export function Phase2Section() {
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-800 mb-4">
              Building / Planned
            </div>
            <h2 className="text-3xl font-bold text-slate-900">Phase 2 — Smart & Controlled Payments</h2>
            <p className="mt-4 text-lg text-slate-600">
              Connect approved credit with a controlled merchant payment experience designed around verified agricultural purchases.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {['Samriddh Pay Payment Layer', 'Verified Merchant Network', 'Smart Invoice', 'Invoice-Linked Payments', 'Nearby Verified Merchants', 'Digital Receipts', 'Transaction History', 'Controlled Credit Spending'].map((f, i) => (
                <div key={i} className="bg-slate-50 rounded-xl p-4 border border-slate-100 flex items-center gap-3">
                  <div className="h-2 w-2 rounded-full bg-blue-500 shrink-0"></div>
                  <span className="font-medium text-slate-700 text-sm">{f}</span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-slate-500 italic">
              * Production payment functionality will depend on appropriate regulated banking/payment partners and applicable regulatory requirements.
            </p>
          </div>
          
          <div className="bg-slate-50 rounded-2xl p-8 border border-slate-200 relative overflow-hidden">
            <div className="space-y-4 relative z-10">
              {['Merchant Creates Bill', 'Farmer Receives Payment Request', 'Farmer Reviews Bill', 'Farmer Authorizes Payment', 'Verified Merchant Receives Payment', 'Digital Receipt'].map((step, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white border border-blue-200 text-blue-600 font-bold text-sm shadow-sm z-10">
                    {i+1}
                  </div>
                  <div className="flex-1 bg-white rounded-lg p-3 border border-slate-200 shadow-sm font-medium text-slate-700 text-sm">
                    {step}
                  </div>
                </div>
              ))}
              <div className="absolute top-4 bottom-4 left-[15px] w-[2px] bg-blue-100 z-0"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// 7. PHASE 3
export function Phase3Section() {
  return (
    <section className="py-20 bg-slate-900 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center rounded-full bg-purple-500/20 border border-purple-500/30 px-3 py-1 text-sm font-semibold text-purple-300 mb-4">
              Planned
            </div>
            <h2 className="text-3xl font-bold">Phase 3 — AI-Powered Financial Intelligence</h2>
            <p className="mt-4 text-lg text-slate-400">
              AI-powered transaction monitoring designed to identify unusual billing patterns, suspicious activity and potential farmer–merchant collusion.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-slate-800 rounded-2xl p-8 border border-slate-700">
            <h3 className="text-xl font-bold mb-6 text-purple-300">Samriddh AI Fraud Shield <span className="text-xs font-normal text-slate-400 ml-2 px-2 py-1 bg-slate-700 rounded">DEMO DASHBOARD</span></h3>
            
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <div className="flex-1 bg-slate-900 rounded-xl p-4 border border-slate-700 text-center">
                <div className="text-xs text-slate-400 mb-1">Transaction</div>
                <div className="font-mono">TXN-8924</div>
              </div>
              <div className="flex-none flex items-center justify-center"><ArrowRight className="text-slate-600" /></div>
              <div className="flex-1 bg-slate-900 rounded-xl p-4 border border-slate-700 text-center">
                <div className="text-xs text-slate-400 mb-1">Pattern Analysis</div>
                <div className="text-emerald-400"><Search className="h-4 w-4 inline mr-1" /> Active</div>
              </div>
              <div className="flex-none flex items-center justify-center"><ArrowRight className="text-slate-600" /></div>
              <div className="flex-1 bg-slate-900 rounded-xl p-4 border border-slate-700 text-center">
                <div className="text-xs text-slate-400 mb-1">Risk Engine</div>
                <div className="font-bold text-amber-400">62/100</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3 bg-slate-900/50 p-3 rounded-lg border border-slate-700/50">
                <div className="h-3 w-3 rounded-full bg-emerald-500"></div>
                <div className="flex-1 text-sm">Standard Agrochemical Purchase</div>
                <div className="text-xs font-medium text-emerald-400">Low Risk</div>
              </div>
              <div className="flex items-center gap-3 bg-slate-900/50 p-3 rounded-lg border border-amber-900/30">
                <div className="h-3 w-3 rounded-full bg-amber-500"></div>
                <div className="flex-1 text-sm">Unusual time for fertilizer bulk buy</div>
                <div className="text-xs font-medium text-amber-400">Review Recommended</div>
              </div>
              <div className="flex items-center gap-3 bg-slate-900/50 p-3 rounded-lg border border-red-900/30">
                <div className="h-3 w-3 rounded-full bg-red-500"></div>
                <div className="flex-1 text-sm">Velocity mismatch for merchant size</div>
                <div className="text-xs font-medium text-red-400">High Risk</div>
              </div>
            </div>
            <p className="mt-6 text-xs text-slate-500">
              * Note: AI identifies suspicious patterns to trigger additional verification, it does not definitively prove fraud without review.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3">
            {['Transaction Anomaly Detection', 'Invoice Anomaly Detection', 'Merchant Risk Scoring', 'Farmer–Merchant Pattern Analysis', 'Refund Pattern Monitoring', 'Suspicious Activity Alerts', 'Personalized Financial Insights', 'Credit Health Recommendations'].map((item, i) => (
              <div key={i} className="bg-slate-800 rounded-lg p-3.5 border border-slate-700 flex items-center gap-3">
                <BrainCircuit className="h-4 w-4 text-purple-400" />
                <span className="text-sm font-medium text-slate-300">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// 8. PHASE 4
export function Phase4Section() {
  const futureCards = [
    { icon: Sprout, title: "Crop Financing" },
    { icon: Tractor, title: "Equipment Financing" },
    { icon: Droplets, title: "Irrigation Financing" },
    { icon: Package, title: "Agri Input Financing" },
    { icon: Banknote, title: "Merchant Working Capital" },
    { icon: RefreshCw, title: "Supply Chain Finance" },
    { icon: Wallet, title: "Digital Payment Services" },
    { icon: LineChart, title: "Financial Insights" },
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-800 mb-4">
          Future Opportunity
        </div>
        <h2 className="text-3xl font-bold text-slate-900">Phase 4 — Expanding the Financial Ecosystem</h2>
        <p className="mt-4 text-lg text-slate-600 max-w-3xl mx-auto">
          Over time, Samriddh Pay can expand beyond credit discovery into a broader digital financial ecosystem through appropriate regulated partnerships.
        </p>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {futureCards.map((card, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center"
            >
              <div className="h-12 w-12 rounded-full bg-indigo-50 flex items-center justify-center mb-4">
                <card.icon className="h-6 w-6 text-indigo-600" />
              </div>
              <h3 className="font-semibold text-slate-800 text-sm">{card.title}</h3>
              <div className="mt-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">Planned</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 9. PARTNERSHIPS
export function PartnershipSection() {
  return (
    <section className="py-20 bg-white border-t border-slate-200">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-slate-900">Building the Right Financial Partnerships</h2>
        <p className="mt-4 text-lg text-slate-600 mb-16 max-w-2xl mx-auto">
          Samriddh Pay's long-term ecosystem will be built through appropriate partnerships with regulated financial and technology providers.
        </p>

        <div className="relative bg-slate-50 rounded-3xl p-8 md:p-12 border border-slate-200">
          <div className="flex justify-center mb-12 relative z-10">
            <div className="bg-indigo-600 text-white font-bold text-xl py-4 px-8 rounded-xl shadow-lg border-2 border-indigo-700">
              Samriddh Pay
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 relative z-10">
            {['Banking Partners', 'Payment Partners', 'Lending Partners', 'KYC / Identity Partners', 'Credit Info Partners', 'Agriculture Partners'].map((p, i) => (
              <div key={i} className="bg-white rounded-xl p-4 border border-slate-200 shadow-sm font-medium text-slate-700 text-sm flex items-center justify-center h-20 text-center">
                {p}
              </div>
            ))}
          </div>

          <div className="mt-8 text-xs text-slate-400">
            * We only display logos of partners once official, verified agreements are fully established.
          </div>
        </div>
      </div>
    </section>
  );
}

// 10. TRUST & SECURITY
export function TrustSection() {
  const cards = [
    { title: "Verified Merchants", icon: ShieldCheck, desc: "Only onboarded and verified agri-merchants can receive payments." },
    { title: "Invoice-Linked", icon: CheckCircle2, desc: "Credit usage is directly tied to verified agricultural invoices." },
    { title: "Secure Authentication", icon: UserCheck, desc: "Multi-factor authentication and secure digital identity." },
    { title: "Risk Monitoring", icon: Activity, desc: "Continuous monitoring for unusual patterns or anomalies." },
    { title: "Data Privacy", icon: ShieldAlert, desc: "Strict adherence to data protection and consent frameworks." },
    { title: "Audit Trails", icon: LineChart, desc: "Transparent, auditable transaction logs of all financial transactions." }
  ];

  return (
    <section className="py-20 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-slate-900">Trust by Design</h2>
          <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">
            Security, transparency and responsible financial access will remain core principles as the platform scales.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {cards.map((c, i) => (
            <div key={i} className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
              <div className="h-10 w-10 rounded-lg bg-indigo-50 flex items-center justify-center mb-4">
                <c.icon className="h-5 w-5 text-indigo-600" />
              </div>
              <h3 className="font-bold text-slate-800 mb-2">{c.title}</h3>
              <p className="text-sm text-slate-600">{c.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 11. TIMELINE
export function TimelineSection() {
  const years = [
    { year: "2026", title: "Build the Foundation", items: ["Credit Platform", "Farmer & Merchant Accounts", "Eligibility", "Loan Discovery", "Application Tracking"] },
    { year: "2027", title: "Enable Smart Payments", items: ["Verified Merchant Network", "Smart Invoice", "Controlled Payments", "Digital Receipts", "Repayment Automation"] },
    { year: "2028", title: "Scale Intelligence", items: ["AI Fraud Detection", "Advanced Risk Analytics", "Personalized Recommendations", "Merchant Intelligence", "Credit Health Engine"] },
    { year: "2029+", title: "Build the Rural Financial Network", items: ["Multi-state expansion", "Wider partner ecosystem", "More financial products", "Regional-language experience", "Scalable rural financial infrastructure"] }
  ];

  return (
    <section className="py-20 bg-white border-y border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-16">Multi-Year Roadmap</h2>
        
        <div className="grid md:grid-cols-4 gap-8">
          {years.map((y, i) => (
            <div key={i} className="relative">
              <div className="text-5xl font-extrabold text-slate-100 absolute -top-6 -left-4 z-0">{y.year}</div>
              <div className="relative z-10">
                <h3 className="text-2xl font-bold text-indigo-600 mb-2">{y.year}</h3>
                <h4 className="text-lg font-semibold text-slate-800 mb-6">{y.title}</h4>
                <ul className="space-y-3">
                  {y.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-slate-600">
                      <div className="h-1.5 w-1.5 rounded-full bg-indigo-400 mt-1.5 shrink-0"></div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-12 text-center text-sm text-slate-500">
          * Terms like "Target", "Planned", or "Roadmap" indicate strategic goals, not guaranteed achievements.
        </p>
      </div>
    </section>
  );
}

// 12. EXPANSION
export function ExpansionSection() {
  return (
    <section className="py-20 bg-slate-900 text-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold mb-4">From Local Impact to National Scale</h2>
        <p className="text-slate-400 mb-16 text-lg">Planned Expansion (Illustrative)</p>

        <div className="flex flex-col md:flex-row items-center justify-between relative max-w-4xl mx-auto">
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-slate-700 -translate-y-1/2 z-0"></div>
          
          {['Pilot / Initial Market', 'District-Level Network', 'State-Level Expansion', 'Multi-State Network', 'Pan-India Rural Financial Ecosystem'].map((step, i) => (
            <div key={i} className="flex flex-col items-center z-10 my-4 md:my-0 w-full md:w-auto">
              <div className="h-4 w-4 rounded-full bg-indigo-500 border-4 border-slate-900 shadow-[0_0_0_2px_rgba(99,102,241,0.5)] mb-4"></div>
              <div className="text-sm font-medium text-slate-300 w-32 text-center">{step}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 13 & 14. PREVIEWS
export function PreviewsSection() {
  return (
    <section className="py-24 bg-slate-50 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Farmer Dashboard */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Future Farmer Experience</h2>
            <p className="text-slate-600 mb-8">A unified view of credit, payments and financial health.</p>
            
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden max-w-sm mx-auto lg:mx-0 relative">
              <div className="absolute top-2 right-2 bg-slate-800 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider z-20">PRIVATE BETA</div>
              <div className="bg-indigo-600 p-6 text-white pt-10">
                <div className="text-sm text-indigo-200 mb-1">Farmer Dashboard</div>
                <div className="flex justify-between items-end">
                  <div>
                    <div className="text-xs text-indigo-200">Credit Score</div>
                    <div className="text-3xl font-bold">742</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-indigo-200">Credit Health</div>
                    <div className="text-sm font-semibold text-emerald-300">Good</div>
                  </div>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                  <div className="text-xs text-slate-500 mb-1">Indicative Eligibility</div>
                  <div className="text-xl font-bold text-slate-800">Up to ₹2,50,000</div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-orange-50 rounded-xl p-4 border border-orange-100">
                    <div className="text-xs text-orange-600 mb-1">Payment Due</div>
                    <div className="text-lg font-bold text-orange-700">₹8,000</div>
                    <div className="text-[10px] text-orange-600 mt-1">Next EMI: 15 Oct</div>
                  </div>
                  <div className="bg-emerald-50 rounded-xl p-4 border border-emerald-100">
                    <div className="text-xs text-emerald-600 mb-1">Active Loan</div>
                    <div className="text-lg font-bold text-emerald-700">₹75,000</div>
                  </div>
                </div>
                <div className="bg-white rounded-xl p-4 border border-slate-200 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-700">Nearby Verified Merchants</span>
                  <span className="bg-indigo-100 text-indigo-700 font-bold px-2 py-1 rounded-md text-xs">12</span>
                </div>
              </div>
            </div>
          </div>

          {/* Merchant Dashboard */}
          <div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Future Merchant Experience</h2>
            <p className="text-slate-600 mb-8">Business tools for verified agricultural retailers.</p>
            
            <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden max-w-sm mx-auto lg:mx-0 relative">
              <div className="absolute top-2 right-2 bg-slate-800 text-white text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider z-20">PRIVATE BETA</div>
              <div className="bg-emerald-700 p-6 text-white pt-10">
                <div className="flex justify-between items-center mb-6">
                  <div className="text-sm text-emerald-200">Merchant Dashboard</div>
                  <div className="bg-emerald-600 px-2 py-1 rounded text-xs border border-emerald-500"><CheckCircle2 className="h-3 w-3 inline mr-1" />Verified</div>
                </div>
                <div className="text-xs text-emerald-200">Business Risk Score</div>
                <div className="text-3xl font-bold">Excellent</div>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <div className="text-xs text-slate-500 mb-1">Today's Transactions</div>
                    <div className="text-lg font-bold text-slate-800">₹42,500</div>
                  </div>
                  <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
                    <div className="text-xs text-slate-500 mb-1">Pending Bills</div>
                    <div className="text-lg font-bold text-slate-800">3</div>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="bg-white rounded-xl p-3 border border-slate-200 flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-700">Customer Payments</span>
                    <ArrowRight className="h-4 w-4 text-slate-400" />
                  </div>
                  <div className="bg-white rounded-xl p-3 border border-slate-200 flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-700">Settlements</span>
                    <ArrowRight className="h-4 w-4 text-slate-400" />
                  </div>
                  <div className="bg-indigo-50 rounded-xl p-3 border border-indigo-100 flex items-center justify-between">
                    <span className="text-sm font-medium text-indigo-700">Working Capital Options</span>
                    <span className="bg-indigo-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">NEW</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

// 15. CREDIT LOOP
export function CreditLoopSection() {
  return (
    <section className="py-24 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-slate-900 mb-16">The Samriddh Credit Loop</h2>
        
        <div className="max-w-2xl mx-auto bg-slate-50 rounded-full aspect-square border-4 border-dashed border-indigo-200 p-8 relative flex items-center justify-center animate-[spin_120s_linear_infinite]">
          <div className="absolute inset-0 flex items-center justify-center animate-[spin_120s_linear_infinite_reverse]">
            <div className="bg-white shadow-xl rounded-full h-48 w-48 flex items-center justify-center border border-slate-100 flex-col">
              <span className="font-extrabold text-indigo-700 tracking-wider text-sm">THE SAMRIDDH</span>
              <span className="font-extrabold text-indigo-700 tracking-wider text-sm">CREDIT LOOP</span>
            </div>
          </div>
        </div>
        
        <div className="max-w-3xl mx-auto mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
           {['Check Credit', 'Understand Eligibility', 'Get Financing', 'Use Responsibly', 'Repay On Time', 'Improve Credit Health', 'Better Future Eligibility', 'Check Credit Again'].map((s,i) => (
             <div key={i} className="bg-white border border-slate-200 rounded-lg p-3 text-sm font-medium text-slate-700 shadow-sm flex items-center justify-center text-center">
               {s}
             </div>
           ))}
        </div>
      </div>
    </section>
  );
}

// 16 & 17. IMPACT AND KPIS
export function ImpactKpiSection() {
  return (
    <section className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">Future Impact</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {t: "Financial Inclusion", d: "Improve access to digital financial services for underserved rural communities."},
              {t: "Credit Accessibility", d: "Make the credit discovery and application journey easier to understand."},
              {t: "Responsible Credit", d: "Connect eligible credit with transparent, purpose-linked financial journeys."},
              {t: "Rural Commerce", d: "Build trusted digital connections between farmers and verified merchants."},
              {t: "Financial Awareness", d: "Help users understand credit health and repayment behaviour."}
            ].map((c, i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-800 mb-2">{c.t}</h3>
                <p className="text-sm text-slate-600">{c.d}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">How We Plan to Measure Progress</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 lg:gap-6">
            {['Active Farmers', 'Verified Merchants', 'Credit Applications', 'Successful Repayments', 'Digital Transactions', 'Merchant Network Growth', 'Repeat Users', 'Credit Health Improvement', 'Geographic Coverage'].map((k,i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm text-center flex flex-col items-center justify-center h-32">
                <div className="text-sm font-medium text-slate-600 mb-2">{k}</div>
                <div className="text-xs font-bold text-indigo-500 bg-indigo-50 px-2 py-1 rounded">Target KPI</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

// 18. INNOVATION
export function InnovationSection() {
  const cards = [
    { t: "Credit + Payments", d: "Connecting financing with controlled merchant payments." },
    { t: "Agriculture-Focused", d: "Designed around the financial needs of farmers and rural businesses." },
    { t: "AI-Powered Protection", d: "Using intelligent monitoring to identify suspicious transaction patterns." },
    { t: "Verified Ecosystem", d: "Building trusted connections between farmers and verified merchants." }
  ];
  return (
    <section className="py-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-slate-900 text-center mb-12">What Makes the Roadmap Different?</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {cards.map((c,i) => (
            <div key={i} className="bg-slate-50 rounded-2xl p-6 border border-slate-200 text-center">
              <h3 className="font-bold text-indigo-700 mb-3">{c.t}</h3>
              <p className="text-sm text-slate-600">{c.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// 19. FINAL CTA
export function FutureCTASection() {
  const navigate = useNavigate();
  const { lang } = useLanguage();

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section className="bg-indigo-900 py-24 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white via-indigo-900 to-indigo-900"></div>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl md:text-5xl">
          {lang === "hi"
            ? "ग्रामीण भारत के वित्तीय सशक्तिकरण की नई शुरुआत।"
            : "The Future of Rural Finance Starts With Better Access."}
        </h2>
        <p className="mt-6 text-xl text-indigo-200">
          {lang === "hi"
            ? "समृद्ध पे किसानों और ग्रामीण व्यापारियों के लिए एक पारदर्शी, सुरक्षित और सक्षम वित्तीय तंत्र बना रहा है।"
            : "Samriddh Pay is building toward a more connected, transparent and intelligent financial ecosystem for farmers and rural businesses."}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <Button
            size="lg"
            onClick={() => navigate("/check-eligibility")}
            className="bg-white text-indigo-900 hover:bg-slate-100 font-bold cursor-pointer"
          >
            {lang === "hi" ? "क्रेडिट पात्रता जांचें" : "Explore Samriddh Pay"}
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollTo("vision")}
            className="border-indigo-400 text-indigo-100 hover:bg-indigo-800 cursor-pointer"
          >
            {lang === "hi" ? "हमारा दृष्टिकोण" : "View Our Vision"}
          </Button>
        </div>
      </div>
    </section>
  );
}
