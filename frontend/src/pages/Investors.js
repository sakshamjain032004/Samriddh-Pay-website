import React from "react";
import { useNavigate } from "react-router-dom";
import { PageShell, PageHeader } from "@/components/PageShell";
import { Section, Reveal } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { CTASection } from "@/components/marketing/HomeSections";
import { 
  Presentation, ShieldCheck, LineChart, Banknote, ArrowRight, 
  Cpu, Target, Landmark, Building2, CheckCircle2, Info, Scale
} from "lucide-react";

export default function Investors() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const pilars = [
    {
      title: isHi ? "समस्या (The Friction)" : "The Structural Friction",
      desc: isHi 
        ? "बुवाई के समय किसानों के पास मौसमी नकदी की कमी, अनौपचारिक साहूकारों की अत्यधिक ब्याज लागत, और अनियंत्रित नकद ऋणों में गैर-कृषि उपभोग का रिसाव।" 
        : "Severe seasonal cash deficits during sowing, high informal borrowing costs, and unmonitored cash loan diversion."
    },
    {
      title: isHi ? "समाधान (The Solution)" : "The Closed-Loop Solution",
      desc: isHi 
        ? "बंद-लूप स्मार्ट इनवॉइसिंग: क्रेडिट सीधे मर्चेंट के खाते में अधिकृत इनपुट खरीद पर संरेखित होता है, जिससे नकदी रिसाव पर अंकुश लगता है।" 
        : "Smart Invoicing: Credit flows directly to verified Krishi Kendras against itemized agricultural supplies, reducing diversion."
    },
    {
      title: isHi ? "लक्षित हितधारक (Stakeholders)" : "Target Beneficiaries",
      desc: isHi 
        ? "उत्तर प्रदेश के छोटे व सीमांत किसान, लाइसेंसी कृषि सेवा केंद्र, और विनियमित बैंक व एनबीएफसी साझेदार।" 
        : "Smallholder farmers (<2 ha), licensed agri-input retailers across Uttar Pradesh, and partner regulated lending entities."
    },
    {
      title: isHi ? "बिजनेस मॉडल (Unit Economics)" : "Partner-Led Economics",
      desc: isHi 
        ? "विनियमित ऋणदाताओं से एलएसपी ओरिजिनेशन व सर्विसिंग शुल्क, विशेष इनपुट ट्रेड सुविधा मार्जिन (सब्सिडाइज्ड उर्वरकों पर 0% शुल्क)।" 
        : "Lending Service Provider (LSP) tech fee from regulated lenders, paired with modest specialty agro-chemical trade facilitation margin."
    }
  ];

  const techHighlights = [
    {
      title: isHi ? "मॉड्यूलर फास्टएपीआई आर्किटेक्चर" : "Layered FastAPI Architecture",
      desc: isHi ? "अलग-अलग राउट्स (Auth, Farmer, Merchant, Admin, Public) और लेयर्ड सर्विस पैटर्न्स।" : "Clean separation of routes, business services, and data repositories."
    },
    {
      title: isHi ? "आरबीएसी व टोकन प्रमाणीकरण" : "Strict RBAC & JWT Security",
      desc: isHi ? "कस्टमर, मर्चेंट और एडमिन के लिए स्वतंत्र ऑथेंटिकेशन और टोकन सुरक्षा।" : "Role-based dependency injection preventing unauthorized cross-role access."
    },
    {
      title: isHi ? "ऑडिट योग्य ट्रांजैक्शन व आईडेम्पोटेंसी" : "Auditable Transaction Logs & Idempotency",
      desc: isHi ? "प्रत्येक वित्तीय और इनवॉइस इवेंट का क्रिप्टोग्राफिक व समय-अंकित ऑडिट ट्रेल।" : "Full request deduplication and tamper-evident system event logging."
    },
    {
      title: isHi ? "15 डोमेन मॉडल व टेस्ट सूट" : "15 Domain Models & 25 Tests",
      desc: isHi ? "मजबूत डेटा स्कीमा और स्वचालित टेस्ट सूट (25/25 टेस्ट पास)।" : "Pydantic-validated models with automated test suite coverage (25/25 passing)."
    }
  ];

  const fundingAllocation = [
    { cat: isHi ? "पायलट फील्ड पीओएस व टेक्नोलॉजी विकास" : "Pilot Field POS & Tech Rails", pct: "35%" },
    { cat: isHi ? "मर्चेंट ऑनबोर्डिंग व फील्ड सत्यापन ऑपरेशंस" : "Merchant Network & Field Ops", pct: "30%" },
    { cat: isHi ? "सुरक्षा ऑडिट, सर्ट-इन व नियामक अनुपालन" : "Security Audit & Compliance", pct: "20%" },
    { cat: isHi ? "पार्टनर एपीआई लिंकेज व कार्यशील रिज़र्व" : "Partner API Integration & Reserve", pct: "15%" },
  ];

  return (
    <PageShell>
      <PageHeader 
        eyebrow={isHi ? "निवेशक व मूल्यांकनकर्ता संबंध" : "Investor & Grant Relations"} 
        title={isHi ? "ग्रामीण भारत के डिजिटल क्रेडिट इंफ्रास्ट्रक्चर में निवेश" : "Investing in Closed-Loop Agri-Credit Infrastructure"} 
        subtitle={isHi 
          ? "यूपी स्टार्टअप नीति (StartinUP), किसान कल्याण मिशन और डिजिटल इंडिया के संरेखण में संरचित वित्तीय तकनीक।" 
          : "Purpose-built financial infrastructure aligned with the UP Startup Policy, Kisan Kalyan Mission, and Digital India."} 
      />

      {/* Disclaimers & Integrity Strip */}
      <section className="bg-slate-50 border-b border-slate-200 py-4 text-xs text-slate-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center gap-2">
          <Scale className="h-4 w-4 text-indigo-600 shrink-0" />
          <span>
            <strong>{isHi ? "पारदर्शिता सूचना:" : "Investment & Regulatory Disclosure:"}</strong>{" "}
            {isHi 
              ? "समृद्ध पे कोई बैंक या एनबीएफसी नहीं है। सभी क्रेडिट सुविधाएं विनियमित वित्तीय साझेदारों के सहयोग से संचालित की जाती हैं। यह पृष्ठ संस्थागत भागीदारों व मूल्यांकनकर्ताओं हेतु तकनीकी व पायलट रूपरेखा प्रस्तुत करता है।" 
              : "Samriddh Pay is a technology service provider facilitating credit with regulated lending partners. This page outlines technical capabilities and pilot rollout architecture for evaluation purposes; it does not constitute an offer of guaranteed returns."}
          </span>
        </div>
      </section>

      {/* Executive Overview Grid */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <Reveal>
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                {isHi ? "रणनीतिक संरेखण" : "Strategic Alignment"}
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-slate-900 leading-tight">
                {isHi 
                  ? "उत्तर प्रदेश स्टार्टअप नीति (StartinUP) आवश्यकताओं के अनुरूप रूपरेखा" 
                  : "Designed for Alignment with StartinUP Policy Framework"}
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed text-sm sm:text-base">
                {isHi 
                  ? "समृद्ध पे उत्तर प्रदेश के कृषि क्षेत्र में मौसमी क्रेडिट की कमी को दूर करने के लिए निर्मित किया गया है। वर्तमान में पायलट स्टेज में, प्लेटफॉर्म ने फेज 1 के अंतर्गत अपने मजबूत बैकएंड फाउंडेशन, आरबीएसी और 15 डोमेन मॉडल्स का सफल क्रियान्वयन पूर्ण कर लिया है।" 
                  : "Samriddh Pay addresses the core friction in rural agricultural financing. Currently at pilot stage, the platform has completed Phase 1 engineering, establishing a resilient FastAPI architecture, RBAC, domain schemas, and automated test coverage."}
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button 
                  onClick={() => navigate("/pitch-deck")} 
                  className="bg-indigo-600 text-white hover:bg-indigo-700 font-semibold shadow-md"
                >
                  <Presentation className="h-4 w-4 mr-2" />
                  {isHi ? "18-स्लाइड पिच डेक देखें" : "View 18-Slide Pitch Deck"}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => navigate("/future-plan")} 
                  className="border-slate-300 text-slate-700 hover:bg-slate-50"
                >
                  {isHi ? "9-फेज रोडमैप" : "9-Phase Roadmap"}
                </Button>
              </div>
            </div>
          </Reveal>

          {/* Current Stage Card */}
          <Reveal delay={150}>
            <div className="rounded-3xl border border-indigo-100 bg-white p-8 soft-shadow relative overflow-hidden">
              <div className="border-b border-slate-100 pb-4 mb-6">
                <span className="text-xs uppercase font-bold tracking-wider text-emerald-600">
                  {isHi ? "वर्तमान इंजीनियरिंग स्थिति" : "Current Milestone"}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">
                  {isHi ? "फेज 1 पूर्ण • फेज 2 प्रगति पर" : "Phase 1 Complete • Phase 2 Active"}
                </h3>
              </div>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="font-semibold text-slate-700">{isHi ? "आर्किटेक्चर स्थिति:" : "Architecture Status:"}</span>
                  <span className="font-bold text-emerald-700 font-mono">FastAPI Layered Service</span>
                </div>
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="font-semibold text-slate-700">{isHi ? "स्वचालित टेस्ट कवरेज:" : "Automated Test Suite:"}</span>
                  <span className="font-bold text-emerald-700 font-mono">25/25 Passing Tests</span>
                </div>
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="font-semibold text-slate-700">{isHi ? "लक्षित फंडिंग आवश्यकता:" : "Target Funding Requirement:"}</span>
                  <span className="font-bold text-indigo-700 font-mono">₹5L - ₹15L ({isHi ? "प्रस्तावित आवश्यकता" : "Planned Requirement"})</span>
                </div>
                <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-100">
                  <span className="font-semibold text-slate-700">{isHi ? "पायलट नेटवर्क लक्ष्य:" : "Pilot Network Target:"}</span>
                  <span className="font-bold text-slate-800 font-mono">100 - 500 Krishi Kendras</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* 4 Pillars Grid */}
        <div className="mb-20">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="font-display text-2xl font-bold text-slate-900">
              {isHi ? "मुख्य थीसिस सारांश" : "Investment Thesis Pillars"}
            </h3>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pilars.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 soft-shadow flex flex-col justify-between">
                  <div>
                    <h4 className="font-display text-base font-bold text-slate-900 mb-2 leading-snug">{p.title}</h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Technology Highlights */}
        <div className="mb-20 rounded-3xl bg-slate-900 text-white p-8 sm:p-12 shadow-xl">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full border border-emerald-500/20">
              {isHi ? "तकनीकी अवसंरचना" : "Technical Foundation"}
            </span>
            <h3 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-white">
              {isHi ? "ऑडिट-रेडी, मॉड्यूलर और सुरक्षित बैकएंड" : "Audit-Ready, Scalable Technology Foundation"}
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              {isHi ? "फेज 1 में निर्मित मजबूत इंजीनियरिंग मानक जो भविष्य के संस्थागत पैमानों का समर्थन करते हैं।" : "Architected in Phase 1 to support institutional regulated banking integration."}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {techHighlights.map((t, idx) => (
              <div key={idx} className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur">
                <Cpu className="h-5 w-5 text-indigo-400 mb-3" />
                <h4 className="font-display text-base font-bold text-white mb-1.5 leading-snug">{t.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Seed Fund Utilization Plan */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs uppercase font-bold tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
              {isHi ? "लक्षित आवंटन योजना" : "Planned Allocation Framework"}
            </span>
            <h3 className="mt-3 font-display text-2xl font-bold text-slate-900">
              {isHi ? "लक्षित फंडिंग (₹5 लाख - ₹15 लाख) का नियोजित आवंटन" : "Planned Allocation of Target Funding (₹5L - ₹15L Target)"}
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              {isHi ? "पायलट फील्ड परिनियोजन, मर्चेंट सत्यापन और सुरक्षा अनुपालन पर केंद्रित।" : "Focused on field pilot deployment, retail POS integration, and compliance validation."}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {fundingAllocation.map((f, i) => (
              <Reveal key={f.cat} delay={i * 80}>
                <div className="rounded-2xl border border-slate-200 bg-white p-6 soft-shadow text-center">
                  <div className="text-3xl font-black text-indigo-600 font-display mb-2">{f.pct}</div>
                  <h4 className="text-sm font-bold text-slate-900">{f.cat}</h4>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CTASection />
    </PageShell>
  );
}
