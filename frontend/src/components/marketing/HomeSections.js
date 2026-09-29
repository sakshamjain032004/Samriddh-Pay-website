import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Eyebrow, SectionHeading, Section, Reveal } from "@/components/ui-bits";
import { PhoneMockup, PaymentSuccessCard } from "@/components/mockups";
import { VideoModal } from "@/components/VideoModal";
import { IMG } from "@/data/demo";
import { useLanguage } from "@/context/LanguageContext";
import {
  Sprout, PlayCircle, ShieldCheck, Signal, Zap, Users, ArrowRight,
  Layers, EyeOff, MapPin, Workflow, Wallet, Store, ReceiptText, LineChart,
  CheckCircle2, Smartphone, BarChart3, Wheat, Building2, Leaf, ArrowUpRight,
  Check, FileText, Sparkles, Clock, Compass, Shield, CheckCheck, HelpCircle,
  FlaskConical, AlertCircle
} from "lucide-react";

/* ------------------------------ HERO ------------------------------ */
export function Hero() {
  const navigate = useNavigate();
  const [video, setVideo] = useState(false);
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <section className="relative overflow-hidden pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-28 lg:pb-14">
      {/* Background Ambience */}
      <div className="absolute inset-0 -z-10 bg-grid-faint opacity-50" />
      <div className="absolute -top-32 right-0 -z-10 h-96 w-96 rounded-full bg-indigo-200/35 blur-3xl" />
      <div className="absolute top-40 -left-20 -z-10 h-80 w-80 rounded-full bg-emerald-200/25 blur-3xl" />
      
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10 xl:gap-12">
          
          {/* Left Column: Text & CTAs (~45% to 50%) */}
          <div className="animate-fade-up lg:col-span-6 xl:col-span-6 max-w-[580px]">
            
            {/* 1. Hero Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200/80 bg-emerald-50/80 px-3.5 py-1.5 text-xs sm:text-sm font-medium text-emerald-900 shadow-sm">
              <Sprout className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
              <span>{isHi ? "किसानों और ग्रामीण व्यवसायों के लिए" : "Built for Farmers & Rural Businesses"}</span>
            </div>

            {/* 2. Hero Headline */}
            <h1 className="mt-4 sm:mt-5 font-display text-3xl sm:text-4xl lg:text-[48px] xl:text-[54px] font-black leading-[1.12] tracking-tight text-slate-900 max-w-[580px]">
              {isHi ? (
                <>
                  <span className="block text-slate-900">खेती और किसान के लिए</span>
                  <span className="block text-slate-900 mt-1">
                    <span className="bg-gradient-to-r from-emerald-600 via-indigo-600 to-indigo-700 bg-clip-text text-transparent">
                      सुलभ समाधान।
                    </span>
                  </span>
                </>
              ) : (
                <>
                  <span className="block text-slate-900">We’re Farming</span>
                  <span className="block text-slate-900 mt-1">
                    <span className="bg-gradient-to-r from-emerald-600 via-indigo-600 to-indigo-700 bg-clip-text text-transparent">
                      Solutions
                    </span>{" "}
                    for Farmers.
                  </span>
                </>
              )}
            </h1>

            {/* 3. Hero Description */}
            <p className="mt-4 sm:mt-5 max-w-[520px] text-base leading-relaxed text-slate-600 sm:text-[17px]">
              {isHi
                ? "हम किसानों को भरोसेमंद कृषि दुकानदारों और विनियमित ऋण साझेदारों से जोड़ते हैं, ताकि सही समय पर बीज, खाद और खेती की ज़रूरी चीज़ों तक आसान पहुंच मिल सके।"
                : "We connect farmers with trusted agri-retailers and regulated lending partners, making it easier to access the seeds, fertilizers, and farm essentials they need, right when they need them."}
            </p>

            {/* 4. CTAs */}
            <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3">
              <Button
                size="lg"
                onClick={() => navigate("/check-eligibility")}
                data-testid="hero-explore-btn"
                data-analytics="check-eligibility"
                className="group h-12 bg-indigo-600 px-6 text-sm sm:text-base font-semibold text-white shadow-md hover:shadow-lg shadow-indigo-600/25 hover:bg-indigo-700 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 rounded-2xl flex items-center gap-2"
              >
                <span>{isHi ? "सांकेतिक पात्रता जांचें" : "Check Indicative Eligibility"}</span>
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-200" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate("/how-it-works")}
                data-testid="hero-how-it-works-btn"
                data-analytics="how-it-works"
                className="h-12 border-slate-300 bg-white px-6 text-sm sm:text-base font-medium text-slate-700 hover:border-indigo-300 hover:bg-indigo-50/60 hover:text-indigo-700 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 rounded-2xl"
              >
                {isHi ? "प्रक्रिया कैसे काम करती है" : "See How It Works"}
              </Button>
              <Button
                size="lg"
                variant="ghost"
                onClick={() => setVideo(true)}
                data-testid="hero-watch-demo-btn"
                data-analytics="demo-video"
                className="h-12 px-4 text-sm font-medium text-slate-600 hover:text-indigo-600 hover:bg-slate-100/80 transition-all rounded-2xl"
              >
                <PlayCircle className="h-4 w-4 mr-1.5 text-indigo-600" />
                {isHi ? "डेमो देखें" : "Watch Demo"}
              </Button>
            </div>

            {/* 5. Trust Microcopy */}
            <p className="mt-3 text-xs text-slate-500 font-medium tracking-wide">
              {isHi ? "सरल • पारदर्शी • किसान-केंद्रित" : "Simple • Transparent • Farmer-first"}
            </p>

            {/* Supporting Trust Badges */}
            <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1.5 text-slate-700 font-medium">
                <ShieldCheck className="h-4 w-4 text-emerald-600 shrink-0" />
                {isHi ? "संरचित बंद-लूप खरीद नियंत्रण" : "Structured Closed-Loop Input Controls"}
              </span>
              <span className="flex items-center gap-1.5 text-slate-700 font-medium">
                <Building2 className="h-4 w-4 text-indigo-600 shrink-0" />
                {isHi ? "विनियमित ऋणदाता साझेदारी" : "Partner-Led Regulated Credit"}
              </span>
            </div>

            {/* Demo Mode Notice */}
            <div className="mt-3.5 flex items-center gap-2 rounded-xl bg-amber-50/90 border border-amber-200/80 px-3.5 py-2 text-xs text-amber-900 leading-snug max-w-[520px]">
              <AlertCircle className="h-4 w-4 text-amber-600 shrink-0" />
              <span>
                {isHi
                  ? "डेमो मोड: यह अनुभव प्रदर्शन डेटा का उपयोग करता है। यह वास्तविक क्रेडिट निर्णय, ऋण स्वीकृति, ऋण वितरण या वित्तीय लेनदेन का प्रतिनिधित्व नहीं करता।"
                  : "Demo Mode: This experience uses demonstration data and does not represent a live credit decision, loan approval, disbursement, or financial transaction."}
              </span>
            </div>
          </div>

          {/* Right Column: Visual Hero Art (~50% to 55%) */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none lg:col-span-6 xl:col-span-6 flex items-center justify-center">
            <div className="relative w-full aspect-[4/3] sm:aspect-[4/3] lg:aspect-[5/4] xl:aspect-[4/3] max-h-[480px] overflow-hidden rounded-[28px] border border-slate-200/80 bg-slate-100 shadow-[0_20px_50px_rgba(15,23,42,0.12)] ring-1 ring-slate-900/5">
              <img
                src="/assets/hero-farmer-vibrant.jpg"
                alt="Indian farmer holding wheat crops at sunrise"
                className="h-full w-full object-cover object-[75%_30%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/25 via-transparent to-transparent pointer-events-none" />

              {/* Verified Trust Badge inside image bottom right */}
              <div className="absolute bottom-4 right-4 rounded-2xl border border-white/85 bg-white/95 p-3 sm:p-3.5 backdrop-blur-md shadow-lg max-w-xs transition-transform duration-200 hover:scale-[1.02]">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 font-bold shrink-0">
                    <Store className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-xs font-bold text-slate-800">
                      {isHi ? "सत्यापित कृषि सेवा केंद्र" : "Verified Krishi Seva Kendra"}
                    </p>
                    <p className="text-[10px] text-slate-500 mt-0.5">
                      {isHi ? "स्मार्ट इनवॉइस • सीधा बैंक सेटलमेंट" : "Smart Invoice • Direct Settlement"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* 6. Section 12: Business Model Strip Below Hero */}
        <div className="mt-14 sm:mt-16 pt-8 border-t border-slate-200/80">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 lg:gap-6 bg-white/70 backdrop-blur-sm rounded-3xl p-5 sm:p-6 border border-slate-200/80 shadow-sm">
            
            {/* Step 1 */}
            <div className="flex items-center gap-3.5 flex-1">
              <span className="font-mono text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200/90 rounded-xl px-2.5 py-1.5 shrink-0">
                01
              </span>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                  {isHi ? "किसान आवश्यकताएं" : "Farmer Needs"}
                </h4>
                <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-snug">
                  {isHi ? "बीज, खाद व खेती की अनिवार्य वस्तुएं" : "Seeds, fertilizers & farm essentials"}
                </p>
              </div>
            </div>

            {/* Desktop Connector 1 */}
            <div className="hidden md:flex items-center text-slate-300 shrink-0">
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </div>

            {/* Step 2 */}
            <div className="flex items-center gap-3.5 flex-1">
              <span className="font-mono text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200/90 rounded-xl px-2.5 py-1.5 shrink-0">
                02
              </span>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                  {isHi ? "भरोसेमंद कृषि विक्रेता" : "Trusted Agri-Retailer"}
                </h4>
                <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-snug">
                  {isHi ? "स्थानीय कृषि सेवा केंद्रों से प्रामाणिक आपूर्ति" : "Local access to agricultural inputs"}
                </p>
              </div>
            </div>

            {/* Desktop Connector 2 */}
            <div className="hidden md:flex items-center text-slate-300 shrink-0">
              <ArrowRight className="w-4 h-4 text-slate-400" />
            </div>

            {/* Step 3 */}
            <div className="flex items-center gap-3.5 flex-1">
              <span className="font-mono text-xs font-bold text-purple-700 bg-purple-50 border border-purple-200/90 rounded-xl px-2.5 py-1.5 shrink-0">
                03
              </span>
              <div>
                <div className="flex items-center gap-1.5 flex-wrap">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-900">
                    {isHi ? "विनियमित ऋण साझेदार" : "Regulated Lending Partner"}
                  </h4>
                  <span className="text-[9px] sm:text-[10px] font-semibold text-amber-700 bg-amber-50 border border-amber-200/80 px-1.5 py-0.5 rounded-full">
                    {isHi ? "भावी / नियोजित" : "Future / Planned"}
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-slate-500 mt-0.5 leading-snug">
                  {isHi ? "भावी विनियमित वित्तीय संरचना" : "Future regulated financing layer"}
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
      <VideoModal open={video} onOpenChange={setVideo} />
    </section>
  );
}

/* --------------------------- ALIGNMENT STRIP --------------------------- */
export function TrustStrip() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const items = [
    { 
      icon: ShieldCheck, 
      title: isHi ? "StartinUP संरेखित" : "StartinUP Aligned", 
      desc: isHi ? "स्टार्टअप कार्यक्रम आवश्यकताओं के अनुरूप रूपरेखा" : "Designed for startup policy framework alignment" 
    },
    { 
      icon: Store, 
      title: isHi ? "बंद-लूप स्मार्ट इनवॉइस" : "Closed-Loop Invoicing", 
      desc: isHi ? "खाद, बीज व कृषि इनपुट तक सीमित" : "Restricted to Verified Farm Inputs" 
    },
    { 
      icon: Signal, 
      title: isHi ? "डिजिटल लेंडिंग सिद्धांत" : "Digital Lending Principles", 
      desc: isHi ? "लागू डिजिटल लेंडिंग सिद्धांतों के अनुरूप" : "Designed with applicable lending principles" 
    },
    { 
      icon: Users, 
      title: isHi ? "किसान व व्यापारी मंच" : "Multi-Role Architecture", 
      desc: isHi ? "अलग-अलग और समर्पित पोर्टल" : "Role-Based Secure Authorization" 
    },
  ];

  return (
    <div className="border-y border-slate-200 bg-white shadow-sm relative z-20">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
        {items.map((it) => (
          <div key={it.title} className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-50 to-slate-100 border border-slate-200">
              <it.icon className="h-6 w-6 text-indigo-700" />
            </span>
            <div>
              <p className="text-sm font-bold text-slate-900 leading-snug">{it.title}</p>
              <p className="text-xs text-slate-600 mt-1">{it.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------- PROBLEM SECTION ---------------------------- */
export function ProblemSection() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const cards = isHi ? [
    { 
      icon: Workflow, 
      title: "साहूकारों पर निर्भरता (अत्यधिक ब्याज लागत)", 
      desc: "बुवाई के समय तत्काल नकदी न होने पर किसान अनौपचारिक साहूकारों से उच्च ब्याज लागत पर कर्ज लेने को मजबूर होते हैं।" 
    },
    { 
      icon: Layers, 
      title: "बुवाई के समय कागजी देरी", 
      desc: "पारंपरिक बैंक प्रक्रियाओं में हफ्तों लग जाते हैं, जिससे समय पर बीज और खाद की बुवाई का उचित मौसम हाथ से निकल जाता है।" 
    },
    { 
      icon: EyeOff, 
      title: "नकदी रिसाव और उपयोग की अस्पष्टता", 
      desc: "सीधी नकदी का ऋण कई बार गैर-कृषि घरेलू खर्चों में खर्च हो जाता है, जिससे खेती की उत्पादकता और पुनर्भुगतान प्रभावित होता है।" 
    },
    { 
      icon: Store, 
      title: "ग्रामीण दुकानदारों पर उधारी का जोखिम", 
      desc: "स्थानीय खाद-बीज विक्रेता खुद बिना किसी सुरक्षा के उधारी देते हैं, जिससे उनकी पूंजी अटकती है और व्यापार सीमित होता है।" 
    },
  ] : [
    { 
      icon: Workflow, 
      title: "Informal Agricultural Credit", 
      desc: "Lack of timely seasonal liquidity forces smallholders into informal credit carrying high borrowing costs during sowing windows." 
    },
    { 
      icon: Layers, 
      title: "Critical Sowing Delays", 
      desc: "Traditional paper-heavy branch approvals take weeks, frequently missing narrow agrarian weather and sowing windows." 
    },
    { 
      icon: EyeOff, 
      title: "Cash Leakage & Diversion", 
      desc: "Unmonitored cash credit is often diverted into non-farm consumption, leaving farmers under-resourced at harvest time." 
    },
    { 
      icon: Store, 
      title: "Unsecured Merchant Credit Risk", 
      desc: "Agri-retailers bear informal ledger ('udhaari') risk on their own working capital, stalling their growth and inventory cycles." 
    },
  ];

  return (
    <Section className="bg-slate-50 border-b border-slate-100">
      <Reveal>
        <SectionHeading 
          eyebrow={isHi ? "संरचनात्मक चुनौती" : "Structural Deficit"} 
          title={isHi ? "ग्रामीण कृषि वित्त और आपूर्ति श्रृंखला की वास्तविकता" : "The Core Problem in Rural Agricultural Credit"} 
          subtitle={isHi 
            ? "छोटे और सीमांत किसानों को फसल सीजन में पारदर्शी, समयबद्ध और विश्वसनीय खरीद सहायता की आवश्यकता है।" 
            : "Fragmented merchant journeys and slow credit underwriting hold back smallholder productivity."} 
        />
      </Reveal>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 80}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 soft-shadow hover:-translate-y-1 transition-transform flex flex-col justify-between">
              <div>
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 mb-4">
                  <c.icon className="h-5 w-5" />
                </span>
                <h3 className="font-display text-base font-bold text-slate-900 leading-snug">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------------------------- SOLUTION SECTION (4 PILLARS) ---------------------------- */
export function SolutionSection() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const pillars = isHi ? [
    {
      num: "01",
      title: "किसान-केंद्रित डिजिटल क्रेडिट यात्रा",
      what: "भूमि और मौसमी फसल चक्र के आधार पर डिजिटल रूप से त्वरित पात्रता मूल्यांकन।",
      why: "बैंक शाखाओं के अनावश्यक चक्कर समाप्त होते हैं और बुवाई के सही समय पर वित्त उपलब्ध होता है।"
    },
    {
      num: "02",
      title: "सत्यापित कृषि सेवा केंद्र नेटवर्क",
      what: "लाइसेंस प्राप्त और जियो-टैग्ड स्थानीय खाद-बीज खुदरा विक्रेताओं का विश्वसनीय ऑनबोर्डिंग नेटवर्क।",
      why: "किसान को सही मूल्य पर प्रमाणित, उच्च-गुणवत्ता वाले इनपुट मिलते हैं।"
    },
    {
      num: "03",
      title: "बंद-लूप कृषि खरीद (Closed-Loop)",
      what: "क्रेडिट केवल सत्यापित स्मार्ट इनवॉइस के माध्यम से सीधे अधिकृत कृषि उत्पादों पर खर्च होता है।",
      why: "अनियंत्रित नकद रिसाव में कमी आती है और संरचित एंड-यूज़ ट्रेसिबिलिटी सुनिश्चित होती है।"
    },
    {
      num: "04",
      title: "पारदर्शी सेटलमेंट व पुनर्भुगतान अवसंरचना",
      what: "विनियमित भुगतान प्रणालियों के माध्यम से नियोजित प्रत्यक्ष मर्चेंट सेटलमेंट और पारदर्शी पुनर्भुगतान ट्रैकिंग।",
      why: "मर्चेंट के अनौपचारिक उधारी जोखिम को कम करने और स्पष्ट क्रेडिट चक्र बनाए रखने हेतु डिज़ाइन किया गया।"
    }
  ] : [
    {
      num: "01",
      title: "Farmer-Centric Credit Journey",
      what: "Digital pre-qualification based on landholding records and seasonal cropping pattern.",
      why: "Eliminates branch delays and delivers transparent terms precisely when the field needs sowing."
    },
    {
      num: "02",
      title: "Verified Merchant Network",
      what: "Geo-tagged, licensed Krishi Seva Kendras integrated into a secure retail transaction ecosystem.",
      why: "Farmers gain reliable access to authentic seeds, certified fertilizers, and transparent pricing."
    },
    {
      num: "03",
      title: "Closed-Loop Agricultural Purchases",
      what: "Credit is locked strictly to smart invoices for verified farm inputs; direct cash payout is prevented.",
      why: "Structured input controls help prevent cash diversion and ensure funds directly support farming activities."
    },
    {
      num: "04",
      title: "Transparent Settlement & Repayment",
      what: "Planned direct merchant settlement through regulated payment rails, subject to partner integration.",
      why: "Designed to reduce merchant credit exposure and provide auditable transaction tracking for lending partners."
    }
  ];

  return (
    <Section>
      <Reveal>
        <SectionHeading 
          eyebrow={isHi ? "हमारा 4-स्तंभ समाधान" : "4-Pillar Infrastructure"} 
          title={isHi ? "समृद्ध पे: बंद-लूप कृषि क्रेडिट और वाणिज्य रेल" : "The Samriddh Pay Closed-Loop Model"} 
          subtitle={isHi 
            ? "किसानों, व्यापारियों और विनियमित ऋणदाताओं को एक ही डिजिटल सुरक्षा घेरे में जोड़ना।" 
            : "A structured digital infrastructure connecting eligibility, input purchase, and settlement."} 
        />
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {pillars.map((p, i) => (
          <Reveal key={p.num} delay={i * 90}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 soft-shadow flex flex-col justify-between hover:border-indigo-300 transition-colors">
              <div>
                <span className="font-mono text-xs font-black text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md">
                  PILLAR {p.num}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900 leading-snug">{p.title}</h3>
                
                <div className="mt-4 space-y-3 text-xs sm:text-sm">
                  <div>
                    <span className="font-bold text-slate-700 block mb-0.5">
                      {isHi ? "यह क्या करता है:" : "WHAT IT DOES:"}
                    </span>
                    <p className="text-slate-600 leading-relaxed">{p.what}</p>
                  </div>
                  <div>
                    <span className="font-bold text-emerald-700 block mb-0.5">
                      {isHi ? "यह क्यों महत्वपूर्ण है:" : "WHY IT MATTERS:"}
                    </span>
                    <p className="text-slate-600 leading-relaxed">{p.why}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-semibold text-indigo-600">
                <Check className="h-4 w-4 text-emerald-500" />
                {isHi ? "पायलट आर्किटेक्चर सत्यापित" : "Pilot Architecture Ready"}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Button
          size="lg"
          onClick={() => navigate("/how-it-works")}
          className="bg-indigo-600 px-6 font-semibold text-white shadow-md hover:bg-indigo-700"
        >
          {isHi ? "संपूर्ण 6-चरणीय प्रक्रिया देखें" : "Explore Full 6-Step Journey"} <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </Section>
  );
}

/* ---------------------- CREDIT ELIGIBILITY SECTION ---------------------- */
export function CreditEligibilitySection() {
  const navigate = useNavigate();
  const { lang, strings } = useLanguage();
  const isHi = lang === "hi";
  const el = strings?.eligibilitySection || {};

  return (
    <Section className="bg-slate-50 border-b border-slate-100">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div>
            <Eyebrow className="text-indigo-700 bg-indigo-50 border-indigo-200">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
              {el.eyebrow || (isHi ? "पात्रता मूल्यांकन" : "Eligibility Assessment")}
            </Eyebrow>
            <h2 className="mt-4 font-display text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              {el.heading || (isHi ? "जानें, आप कितने कृषि क्रेडिट के लिए पात्र हैं" : "See Indicative Seasonal Credit Limits")}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {el.description || (isHi 
                ? "खेती की भूमि और फसल चक्र के आधार पर कुछ आसान जानकारी भरें और अपनी संभावित क्रेडिट सीमा जानें।" 
                : "Share basic crop and landholding details to evaluate your indicative seasonal credit allowance.")}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                size="lg"
                onClick={() => navigate("/check-eligibility")}
                className="h-12 bg-indigo-600 px-6 font-semibold text-white shadow-[0_4px_14px_rgba(79,70,229,0.35)] hover:bg-indigo-700 transition-all"
              >
                {el.button || (isHi ? "पात्रता जांचें →" : "Check Eligibility →")}
              </Button>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs sm:text-sm text-slate-500">
              <Shield className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>{isHi ? "प्रारंभिक मूल्यांकन पर आपके सिबिल स्कोर पर कोई प्रभाव नहीं पड़ेगा।" : "Indicative assessment does not impact existing credit score."}</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="rounded-3xl border border-indigo-100 bg-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-indigo-600">
                  {isHi ? "पायलट बेंचमार्क" : "Pilot Benchmark"}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
                  {isHi ? "अनुमानित क्रेडिट दायरा" : "Indicative Farm Credit Range"}
                </h3>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
                {isHi ? "2 मिनट में" : "2 Mins"}
              </span>
            </div>

            <div className="my-6 space-y-4">
              <div className="rounded-2xl bg-indigo-50/60 p-4 border border-indigo-100">
                <div className="text-xs text-indigo-700 font-semibold mb-1">
                  {isHi ? "संभावित मौसमी सीमा" : "Indicative Seasonal Credit Limit"}
                </div>
                <div className="text-2xl sm:text-3xl font-black text-indigo-950 font-mono">
                  ₹25,000 - ₹5,00,000
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {isHi ? "जोत आकार और फसल आवश्यकता के अनुसार (विनियमित ऋणदाता मूल्यांकन अधीन)" : "Subject to partner underwriter and landholding verification"}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span>{isHi ? "कागजरहित डिजिटल आवेदन" : "Paperless Application"}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span>{isHi ? "पारदर्शी ब्याज दरें" : "Transparent Terms"}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span>{isHi ? "सत्यापित कृषि केंद्र पर मान्य" : "At Verified Krishi Kendras"}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span>{isHi ? "फसल कटाई उपरांत भुगतान" : "Post-Harvest Repayment"}</span>
                </div>
              </div>
            </div>

            <Button
              variant="outline"
              onClick={() => navigate("/check-eligibility")}
              className="w-full border-indigo-200 text-indigo-700 hover:bg-indigo-50 font-semibold"
            >
              {el.button || (isHi ? "पात्रता जांचें →" : "Check Eligibility →")}
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ------------------------ CREDIT OPTIONS SECTION ------------------------ */
export function CreditOptionsSection() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const categories = isHi ? [
    {
      title: "फसल एवं मौसमी इनपुट",
      sub: "खाद, प्रमाणित बीज और कीटनाशकों के लिए",
      range: "₹10,000 - ₹2,00,000",
      tag: "सर्वाधिक आवश्यक"
    },
    {
      title: "कृषि उपकरण एवं मशीनरी",
      sub: "रोटावेटर, थ्रेशर और आधुनिक कृषि औजार",
      range: "₹50,000 - ₹5,00,000",
      tag: "उपकरण सहायता"
    },
    {
      title: "सिंचाई एवं सौर पंप",
      sub: "ड्रिप सिंचाई, सबमर्सिबल व सोलर उपकरण",
      range: "₹25,000 - ₹3,00,000",
      tag: "सब्सिडी अनुकूल"
    },
    {
      title: "कृषि केंद्र कार्यशील पूंजी",
      sub: "सत्यापित खुदरा विक्रेताओं हेतु मौसमी इन्वेंट्री",
      range: "₹1,00,000 - ₹10,00,000",
      tag: "व्यापारी क्रेडिट"
    }
  ] : [
    {
      title: "Seasonal Crop Inputs",
      sub: "Fertilizers, certified seeds and crop-protection inputs",
      range: "₹10,000 - ₹2,00,000",
      tag: "High Demand"
    },
    {
      title: "Farm Tools & Machinery",
      sub: "Rotavators, sprayers and modern mechanical equipment",
      range: "₹50,000 - ₹5,00,000",
      tag: "Equipment Facility"
    },
    {
      title: "Irrigation & Solar Infrastructure",
      sub: "Drip irrigation kits, borewells and solar pumping sets",
      range: "₹25,000 - ₹3,00,000",
      tag: "Subsidy Aligned"
    },
    {
      title: "Agri-Input Merchant Capital",
      sub: "Seasonal working capital for verified Krishi Kendras",
      range: "₹1,00,000 - ₹10,00,000",
      tag: "Merchant Credit"
    }
  ];

  return (
    <Section>
      <Reveal>
        <div className="max-w-3xl mx-auto text-center">
          <Eyebrow className="text-indigo-700 bg-indigo-50 border-indigo-200">
            <Wallet className="h-3.5 w-3.5 text-indigo-600" />
            {isHi ? "क्रेडिट श्रेणियां" : "Credit Categories"}
          </Eyebrow>
          <h2 className="mt-4 font-display text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            {isHi ? "कृषि आवश्यकताओं के अनुकूल लक्षित विकल्प" : "Targeted Options for Every Farm Requirement"}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            {isHi 
              ? "बुवाई से लेकर कटाई तक, वास्तविक कृषि इनपुट खरीद के लिए संरचित क्रेडिट समाधान।" 
              : "Structured financing mapped directly to farm seasons and verified product purchases."}
          </p>
        </div>
      </Reveal>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {categories.map((c, i) => (
          <Reveal key={c.title} delay={i * 80}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between group hover:border-indigo-300">
              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 mb-3">
                  {c.tag}
                </span>
                <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                  {c.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {c.sub}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100">
                <span className="text-xs text-slate-400 font-medium block">
                  {isHi ? "अनुमानित सीमा" : "Indicative Limit"}
                </span>
                <span className="text-base font-bold text-slate-900 font-mono">
                  {c.range}
                </span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 text-center">
        <Button
          size="lg"
          onClick={() => navigate("/loan-options")}
          className="h-12 bg-indigo-600 px-6 font-semibold text-white shadow-md hover:bg-indigo-700 transition-all"
        >
          {isHi ? "सभी विकल्प देखें →" : "Explore All Options →"}
        </Button>
      </div>
    </Section>
  );
}

/* ------------------------- ROLE EXPERIENCE ------------------------- */
export function RoleExperienceSection() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const farmer = isHi 
    ? ["डिजिटल पात्रता जांच", "फसल-आधारित क्रेडिट सीमा", "स्मार्ट इनवॉइस अनुमोदन", "डिजिटल रसीदें", "फसल कटाई पुनर्भुगतान", "स्थानीय भाषा सहायता"]
    : ["Eligibility Discovery", "Crop-Linked Credit Limit", "Smart Invoice Approval", "Digital Purchase Receipts", "Harvest Repayment Tracking", "Local Language Support"];

  const merchant = isHi
    ? ["कृषि सेवा केंद्र बिलिंग", "डिजिटल खाद-बीज बिक्री", "नियोजित प्रत्यक्ष बैंक सेटलमेंट", "ग्राहक खाता रजिस्टर", "उधारी जोखिम में कमी", "व्यापारी डैशबोर्ड"]
    : ["Krishi Kendra POS Billing", "Digital Input Ledger", "Planned Direct Settlement", "Customer Transaction Ledger", "Reduced Merchant Credit Risk", "Merchant Console"];

  return (
    <Section className="bg-slate-50 border-t border-slate-100">
      <Reveal>
        <SectionHeading 
          eyebrow={isHi ? "दोहरी भूमिका प्रणाली" : "Dual-Role Architecture"} 
          title={isHi ? "किसानों और कृषि व्यापारियों के लिए समर्पित अनुभव" : "Built Differently for Farmers and Merchants"} 
          subtitle={isHi ? "एक ही सुरक्षित इंफ्रास्ट्रक्चर — किसानों के लिए सरल और व्यापारियों के लिए आधुनिक।" : "One unified infrastructure with dedicated experiences for buyers and retail sellers."} 
        />
      </Reveal>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="flex h-full flex-col rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50/70 to-white p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100"><Wheat className="h-6 w-6 text-emerald-700" /></span>
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {isHi ? "किसान पोर्टल" : "Farmer Portal"}
                </h3>
                <p className="text-sm text-slate-500">
                  {isHi ? "सरल, पारदर्शी और मोबाइल-अनुकूल" : "Mobile-first, accessible, and simple"}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {isHi 
                ? "बिना किसी बैंक की दौड़-भाग के आवश्यक खाद, बीज और कृषि इनपुट के लिए त्वरित पात्रता और सुरक्षित खरीद प्राप्त करें।"
                : "Discover seasonal credit limits, verify nearby Krishi Kendras, and authorize smart invoice purchases securely."}
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-2.5">
              {farmer.map((f) => (
                <li key={f} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" /> {f}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button onClick={() => navigate("/farmer/login")} data-testid="role-farmer-btn" className="bg-emerald-600 text-white hover:bg-emerald-700 font-semibold">
                <Smartphone className="h-4 w-4 mr-1.5" /> {isHi ? "किसान लॉगिन" : "Farmer Login"}
              </Button>
              <Button variant="outline" onClick={() => navigate("/check-eligibility")} className="border-emerald-300 text-emerald-800 hover:bg-emerald-50">
                {isHi ? "पात्रता जांचें" : "Check Limit"}
              </Button>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div className="flex h-full flex-col rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50/70 to-white p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100"><Building2 className="h-6 w-6 text-indigo-700" /></span>
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {isHi ? "व्यापारी पोर्टल (कृषि सेवा केंद्र)" : "Merchant Portal (Krishi Seva Kendra)"}
                </h3>
                <p className="text-sm text-slate-500">
                  {isHi ? "डिजिटल बिलिंग, उधारी जोखिम में कमी और नियोजित बैंक सेटलमेंट" : "Smart invoicing, reduced credit risk, and planned direct settlement"}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {isHi
                ? "किसानों को स्मार्ट इनवॉइस पर क्रेडिट बिक्री करें, अपनी उधारी जोखिम को कम करें और नियोजित प्रत्यक्ष बैंक सेटलमेंट की सुविधा पाएं।"
                : "Create itemized smart bills, authorize credit checkouts via farmer OTP, and benefit from planned direct bank settlements."}
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-2.5">
              {merchant.map((f) => (
                <li key={f} className="flex items-center gap-2 text-xs sm:text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600" /> {f}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button onClick={() => navigate("/merchant/login")} data-testid="role-merchant-btn" className="bg-indigo-600 text-white hover:bg-indigo-700 font-semibold">
                <BarChart3 className="h-4 w-4 mr-1.5" /> {isHi ? "व्यापारी लॉगिन" : "Merchant Login"}
              </Button>
              <Button variant="outline" onClick={() => navigate("/contact")} className="border-indigo-300 text-indigo-800 hover:bg-indigo-50">
                {isHi ? "मर्चेंट पार्टनर बनें" : "Join as Merchant"}
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ------------------------------ CTA SECTION ------------------------------ */
export function CTASection() {
  const navigate = useNavigate();
  const [video, setVideo] = useState(false);
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  return (
    <Section>
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-14 sm:px-12 shadow-2xl">
          <div className="absolute inset-0 -z-0 opacity-20">
            <img src={IMG.heroFarmer} alt="" className="h-full w-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/95 to-indigo-950/80" />
          
          <div className="relative grid items-center gap-8 lg:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-500/40 bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-300 mb-3">
                {isHi ? "उत्तर प्रदेश व भारत का ग्रामीण विकास" : "Powering Rural Bharat"}
              </span>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                {isHi ? "आगामी फसल सीजन के लिए तैयार हैं?" : "Ready for the Upcoming Sowing Season?"}
              </h2>
              <p className="mt-4 max-w-lg text-base text-slate-300 leading-relaxed">
                {isHi 
                  ? "आज ही अपनी डिजिटल पात्रता का मूल्यांकन करें और नजदीकी सत्यापित कृषि सेवा केंद्र से जुड़ें।" 
                  : "Check indicative eligibility today and explore verified Krishi Seva Kendra financing."}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Button
                size="lg"
                onClick={() => navigate("/check-eligibility")}
                data-testid="cta-get-started-btn"
                className="h-12 bg-white px-6 font-bold text-indigo-700 hover:bg-indigo-50 shadow-lg active:scale-[0.98] transition-all"
              >
                {isHi ? "पात्रता जांचें →" : "Check Eligibility →"}
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => navigate("/how-it-works")}
                data-testid="cta-how-it-works-btn"
                className="h-12 border-white/30 bg-white/5 px-6 font-medium text-white hover:bg-white/10 backdrop-blur"
              >
                {isHi ? "प्रक्रिया देखें" : "See How It Works"}
              </Button>
              <Button
                size="lg"
                variant="ghost"
                onClick={() => setVideo(true)}
                className="h-12 text-slate-300 hover:text-white hover:bg-white/5"
              >
                <PlayCircle className="h-4 w-4 mr-1.5" />
                {isHi ? "डेमो" : "Demo"}
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
      <VideoModal open={video} onOpenChange={setVideo} />
    </Section>
  );
}
