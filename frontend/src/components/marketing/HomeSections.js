import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Eyebrow, SectionHeading, Section, Reveal } from "@/components/ui-bits";
import { PhoneMockup, PaymentSuccessCard, MerchantPreview } from "@/components/mockups";
import { VideoModal } from "@/components/VideoModal";
import { IMG } from "@/data/demo";
import { useLanguage } from "@/context/LanguageContext";
import {
  Sprout, PlayCircle, ShieldCheck, Signal, Zap, Users, ArrowRight,
  Layers, EyeOff, MapPin, Workflow, Wallet, Store, ReceiptText, LineChart,
  CheckCircle2, Smartphone, BarChart3, Wheat, Building2, Leaf, ArrowUpRight,
  Check, FileText, Sparkles, Clock, Compass, Shield
} from "lucide-react";

/* ------------------------------ HERO ------------------------------ */
export function Hero() {
  const navigate = useNavigate();
  const [video, setVideo] = useState(false);
  const { lang, strings } = useLanguage();
  const h = strings?.hero || {};

  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pb-24">
      <div className="absolute inset-0 -z-10 bg-grid-faint" />
      <div className="absolute -top-32 right-0 -z-10 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl" />
      <div className="absolute top-40 -left-20 -z-10 h-80 w-80 rounded-full bg-green-200/30 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-emerald-800 shadow-sm">
            {h.badge || (lang === "hi" ? "🌱 किसानों के लिए आसान क्रेडिट" : "🌱 Easy Credit for Farmers")}
          </div>

          <h1 className="mt-5 font-display text-3xl sm:text-5xl lg:text-6xl font-black leading-[1.15] tracking-tight text-slate-900">
            {lang === "hi" ? (
              <>
                किसान की जरूरत,{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  उसके हिसाब से क्रेडिट
                </span>
              </>
            ) : (
              <>
                Credit Built Around{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                  Farmers' Needs
                </span>
              </>
            )}
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {h.description || (lang === "hi"
              ? "अपनी पात्रता जानें, सही क्रेडिट विकल्प देखें और अपने आवेदन को आसानी से ट्रैक करें।"
              : "Check your eligibility, explore the right credit options, and easily track your application.")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              onClick={() => navigate("/check-eligibility")}
              data-testid="hero-explore-btn"
              className="h-12 bg-indigo-600 px-6 text-sm sm:text-base font-semibold text-white shadow-[0_6px_20px_rgba(79,70,229,0.35)] hover:bg-indigo-700 active:scale-[0.98] transition-all"
            >
              {h.primaryBtn || (lang === "hi" ? "अपनी पात्रता जांचें →" : "Check My Eligibility →")}
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate("/loan-options")}
              data-testid="hero-watch-demo-btn"
              className="h-12 border-slate-300 px-6 text-sm sm:text-base font-medium text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 transition-all"
            >
              {h.secondaryBtn || (lang === "hi" ? "क्रेडिट विकल्प देखें" : "Explore Credit Options")}
            </Button>
          </div>

          <p className="mt-6 flex items-center gap-2 font-display text-sm font-medium text-slate-500">
            <span className="inline-block h-2 w-2 rounded-full bg-emerald-500"></span>
            {h.supportingText || (lang === "hi" ? "किसान की तरक्की, देश की प्रगति" : "Growing Farmers, Growing India")} 🇮🇳
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl soft-shadow-lg sm:aspect-[5/5] border border-slate-100">
            <img src={IMG.heroFarmer} alt="Indian farmer in agricultural field" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-950/30 via-transparent to-transparent" />
          </div>
          <PhoneMockup className="absolute -right-4 -top-6 hidden sm:block animate-float-slow" />
          <PaymentSuccessCard className="absolute -bottom-8 -left-4 hidden md:block" />
          <div className="absolute bottom-4 right-4 rounded-xl border border-white/60 bg-white/95 px-3.5 py-2.5 backdrop-blur soft-shadow sm:right-6">
            <div className="flex items-center gap-2.5">
              <Leaf className="h-4 w-4 text-emerald-600 shrink-0" />
              <span className="text-xs font-semibold text-slate-800 leading-tight">
                {lang === "hi" ? "सरल. सुरक्षित.\nभारत के किसानों के लिए।" : "Simple. Secure.\nBuilt for Bharat."}
              </span>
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
  const items = [
    { 
      icon: ShieldCheck, 
      title: lang === "hi" ? "डीपीआईआईटी मान्यता" : "DPIIT Recognized", 
      desc: lang === "hi" ? "स्टार्टअप इंडिया (आवेदित)" : "Startup India (Applied)" 
    },
    { 
      icon: Signal, 
      title: lang === "hi" ? "यूपी स्टार्टअप नीति" : "UP Startup Policy", 
      desc: lang === "hi" ? "StartinUP एवं एग्रीटेक फंड" : "Aligned with StartinUP & AgTech Seed Fund" 
    },
    { 
      icon: Zap, 
      title: lang === "hi" ? "डिजिटल इंडिया" : "Digital India", 
      desc: lang === "hi" ? "ग्रामीण डिजिटल कनेक्टिविटी" : "Empowering Rural Connectivity" 
    },
    { 
      icon: Users, 
      title: lang === "hi" ? "किसान कल्याण मिशन" : "Kisan Kalyan Mission", 
      desc: lang === "hi" ? "किसानों के सशक्तिकरण हेतु" : "Built for Farmers First" 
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
              <p className="text-sm font-bold text-slate-900">{it.title}</p>
              <p className="text-xs text-slate-600 mt-0.5">{it.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------- CREDIT ELIGIBILITY SECTION ---------------------- */
export function CreditEligibilitySection() {
  const navigate = useNavigate();
  const { lang, strings } = useLanguage();
  const el = strings?.eligibilitySection || {};

  return (
    <Section className="bg-slate-50 border-b border-slate-100">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div>
            <Eyebrow className="text-indigo-700 bg-indigo-50 border-indigo-200">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
              {el.eyebrow || (lang === "hi" ? "पात्रता मूल्यांकन" : "Eligibility Assessment")}
            </Eyebrow>
            <h2 className="mt-4 font-display text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
              {el.heading || (lang === "hi" ? "जानें, आप कितने क्रेडिट के लिए पात्र हैं" : "See How Much Credit You May Qualify For")}
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              {el.description || (lang === "hi" ? "कुछ आसान जानकारी भरें और अपनी संभावित क्रेडिट पात्रता के बारे में जानें।" : "Share a few simple details to understand your potential credit eligibility.")}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button
                size="lg"
                onClick={() => navigate("/check-eligibility")}
                className="h-12 bg-indigo-600 px-6 font-semibold text-white shadow-[0_4px_14px_rgba(79,70,229,0.35)] hover:bg-indigo-700 transition-all"
              >
                {el.button || (lang === "hi" ? "पात्रता जांचें →" : "Check Eligibility →")}
              </Button>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs sm:text-sm text-slate-500">
              <Shield className="h-4 w-4 text-emerald-600 shrink-0" />
              <span>{el.zeroImpact || (lang === "hi" ? "आपके सिबिल स्कोर पर कोई प्रभाव नहीं पड़ेगा।" : "Zero impact on your existing credit score.")}</span>
            </div>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <div className="rounded-3xl border border-indigo-100 bg-white p-6 sm:p-8 shadow-xl relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-100 pb-5">
              <div>
                <span className="text-xs uppercase font-bold tracking-wider text-indigo-600">
                  {lang === "hi" ? "त्वरित जांच" : "Quick Check"}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
                  {el.quickCardTitle || (lang === "hi" ? "संभावित क्रेडिट सीमा" : "Indicative Credit Range")}
                </h3>
              </div>
              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 border border-emerald-200">
                {lang === "hi" ? "2 मिनट में" : "2 Mins"}
              </span>
            </div>

            <div className="my-6 space-y-4">
              <div className="rounded-2xl bg-indigo-50/60 p-4 border border-indigo-100">
                <div className="text-xs text-indigo-700 font-semibold mb-1">
                  {lang === "hi" ? "अनुमानित क्रेडिट राशि" : "Potential Credit Amount"}
                </div>
                <div className="text-2xl sm:text-3xl font-black text-indigo-950 font-mono">
                  ₹25,000 - ₹5,00,000
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  {lang === "hi" ? "खेती की जमीन और फसल चक्र के आधार पर" : "Based on landholding & cropping pattern"}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm">
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span>{lang === "hi" ? "कागजरहित प्रक्रिया" : "Paperless Flow"}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span>{lang === "hi" ? "पारदर्शी शर्तें" : "Transparent Terms"}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span>{lang === "hi" ? "कृषि सेवा केंद्र पर मान्य" : "At Verified Krishi Kendras"}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-700">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" />
                  <span>{lang === "hi" ? "सीधा बैंक ट्रांसफर" : "Direct Settlement"}</span>
                </div>
              </div>
            </div>

            <Button
              variant="outline"
              onClick={() => navigate("/check-eligibility")}
              className="w-full border-indigo-200 text-indigo-700 hover:bg-indigo-50 font-semibold"
            >
              {el.button || (lang === "hi" ? "पात्रता जांचें →" : "Check Eligibility →")}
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
  const { lang, strings } = useLanguage();
  const op = strings?.optionsSection || {};
  const categories = op.categories || [];

  return (
    <Section>
      <Reveal>
        <div className="max-w-3xl mx-auto text-center">
          <Eyebrow className="text-indigo-700 bg-indigo-50 border-indigo-200">
            <Wallet className="h-3.5 w-3.5 text-indigo-600" />
            {op.eyebrow || (lang === "hi" ? "क्रेडिट विकल्प" : "Credit Solutions")}
          </Eyebrow>
          <h2 className="mt-4 font-display text-2xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            {op.heading || (lang === "hi" ? "अपनी जरूरत के हिसाब से सही विकल्प चुनें" : "Choose the Right Option for Your Needs")}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            {op.description || (lang === "hi" ? "खेती, बीज, उपकरण और दूसरी जरूरतों के लिए उपलब्ध क्रेडिट विकल्प देखें।" : "Explore available credit options for farming, seeds, equipment, and other needs.")}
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
                  {lang === "hi" ? "सीमा" : "Limit"}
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
          {op.button || (lang === "hi" ? "सभी विकल्प देखें →" : "Explore All Options →")}
        </Button>
      </div>
    </Section>
  );
}

/* ---------------------------- HOW IT WORKS ---------------------------- */
export function HowItWorksSection() {
  const { lang, strings } = useLanguage();
  const hw = strings?.howItWorks || {};
  const steps = hw.steps || [
    { n: "01", title: "Enter Your Details", desc: "Share a few required details." },
    { n: "02", title: "Check Your Eligibility", desc: "Understand the available options." },
    { n: "03", title: "Choose an Option", desc: "Choose what fits your needs." },
    { n: "04", title: "Track Your Application", desc: "Easily check your application status." },
  ];

  return (
    <Section className="bg-slate-900 text-white">
      <Reveal>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow className="border-white/15 bg-white/10 text-emerald-400">
            {hw.eyebrow || (lang === "hi" ? "सरल प्रक्रिया" : "Simple Steps")}
          </Eyebrow>
          <h2 className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl font-black">
            {hw.heading || (lang === "hi" ? "क्रेडिट लेना आसान है" : "Getting Credit Is Simple")}
          </h2>
          <p className="mt-3 text-base text-slate-300">
            {lang === "hi" ? "4 आसान चरणों में अपनी खेती की जरूरत पूरी करें।" : "Four simple steps to manage your agricultural financing."}
          </p>
        </div>
      </Reveal>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 90}>
            <div className="relative h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur hover:bg-white/10 transition-colors">
              <span className="font-mono text-3xl font-extrabold text-indigo-400">{s.n}</span>
              <h3 className="mt-3 font-display text-lg font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------ WHY ------------------------------ */
export function WhySection() {
  const { lang, strings } = useLanguage();
  const ws = strings?.whySection || {};
  const cards = ws.cards || [
    { title: "Simple Process", desc: "Follow simple steps and move forward with ease." },
    { title: "Clear Information", desc: "Understand your options in simple language." },
    { title: "Track Your Application", desc: "Check your application status anytime." },
    { title: "Built for Farmers", desc: "An experience designed around farmers' needs." },
  ];

  return (
    <Section className="bg-slate-50">
      <Reveal>
        <div className="text-center max-w-2xl mx-auto mb-12">
          <Eyebrow className="text-indigo-700 bg-indigo-50 border-indigo-200">
            {ws.eyebrow || (lang === "hi" ? "हमारा भरोसा" : "Our Trust")}
          </Eyebrow>
          <h2 className="mt-4 font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900">
            {ws.heading || (lang === "hi" ? "क्यों चुनें समृद्ध पे?" : "Why Samriddh Pay?")}
          </h2>
          <p className="mt-3 text-base text-slate-600">
            {lang === "hi" 
              ? "पारदर्शी, सरल और पूरी तरह किसानों की आवश्यकताओं के अनुकूल।" 
              : "Transparent, simple, and built exclusively around agricultural realities."}
          </p>
        </div>
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 80}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 soft-shadow hover:border-indigo-300 transition-all flex flex-col justify-between">
              <div>
                <div className="h-10 w-10 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-4 font-bold text-lg">
                  {i + 1}
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.desc}</p>
              </div>
              <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-emerald-600">
                <Check className="h-4 w-4" /> {lang === "hi" ? "सत्यापित सुरक्षा" : "Verified Security"}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------- ROLE EXPERIENCE ------------------------- */
export function RoleExperienceSection() {
  const navigate = useNavigate();
  const { lang } = useLanguage();

  const farmer = lang === "hi" 
    ? ["पात्रता जांच", "क्रेडिट सीमा", "स्मार्ट इनवॉइस भुगतान", "डिजिटल रसीद", "आवेदन स्थिति", "किसान सहायता"]
    : ["Check Eligibility", "Credit Limit", "Smart Invoice Payment", "Digital Receipts", "Application Status", "Farmer Support"];

  const merchant = lang === "hi"
    ? ["डिजिटल बिलिंग", "खाद-बीज बिक्री", "सीधा बैंक ट्रांसफर", "लेनदेन इतिहास", "स्टॉक प्रबंधन", "दुकानदार सहायता"]
    : ["Digital Invoicing", "Agri-Input Sales", "Direct Settlement", "Transaction Ledger", "Stock Monitoring", "Merchant Support"];

  return (
    <Section>
      <Reveal>
        <SectionHeading 
          eyebrow={lang === "hi" ? "दो विशेष अनुभव" : "Two Tailored Experiences"} 
          title={lang === "hi" ? "किसानों और व्यापारियों के लिए विशेष सुविधाएँ" : "Built Differently for Farmers and Merchants"} 
          subtitle={lang === "hi" ? "किसानों के लिए बेहद आसान, और व्यापारियों के लिए आधुनिक।" : "One ecosystem, two focused experiences — simple for farmers, powerful for businesses."} 
        />
      </Reveal>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="flex h-full flex-col rounded-3xl border border-emerald-100 bg-gradient-to-br from-emerald-50/60 to-white p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100"><Wheat className="h-6 w-6 text-emerald-700" /></span>
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {lang === "hi" ? "किसान भाई" : "Farmer / Customer"}
                </h3>
                <p className="text-sm text-slate-500">
                  {lang === "hi" ? "सरल, सुरक्षित और मोबाइल पर उपलब्ध" : "Simple, accessible & mobile-first"}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {lang === "hi" 
                ? "बिना किसी बैंक की दौड़-भाग के खाद, बीज और कृषि इनपुट के लिए त्वरित क्रेडिट प्राप्त करें।"
                : "Get fast seasonal credit for fertilizers, seeds and agricultural inputs without endless bank visits."}
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-2.5">
              {farmer.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" /> {f}
                </li>
              ))}
            </ul>
            <Button onClick={() => navigate("/farmer/login")} data-testid="role-farmer-btn" className="mt-6 w-fit bg-emerald-600 text-white hover:bg-emerald-700 font-semibold">
              <Smartphone className="h-4 w-4 mr-1.5" /> {lang === "hi" ? "किसान पोर्टल देखें" : "Explore Farmer Experience"}
            </Button>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="flex h-full flex-col rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50/60 to-white p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100"><Building2 className="h-6 w-6 text-indigo-700" /></span>
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  {lang === "hi" ? "कृषि सेवा केंद्र / व्यापारी" : "Merchant / Agri-Business"}
                </h3>
                <p className="text-sm text-slate-500">
                  {lang === "hi" ? "आसान डिजिटल बिलिंग और सीधा बैंक भुगतान" : "Professional, data-driven & efficient"}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {lang === "hi"
                ? "किसानों को स्मार्ट इनवॉइस पर क्रेडिट बिक्री करें और सीधा बैंक खाते में सुरक्षित भुगतान प्राप्त करें।"
                : "Create verified smart invoices, offer credit checkouts to farmers, and receive instant direct settlements."}
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-2.5">
              {merchant.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600" /> {f}
                </li>
              ))}
            </ul>
            <Button onClick={() => navigate("/merchant/login")} data-testid="role-merchant-btn" className="mt-6 w-fit bg-indigo-600 text-white hover:bg-indigo-700 font-semibold">
              <BarChart3 className="h-4 w-4 mr-1.5" /> {lang === "hi" ? "व्यापारी पोर्टल देखें" : "Explore Merchant Experience"}
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ------------------------------ CTA ------------------------------ */
export function CTASection() {
  const navigate = useNavigate();
  const [video, setVideo] = useState(false);
  const { lang, strings } = useLanguage();
  const c = strings?.cta || {};

  return (
    <Section>
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-14 sm:px-12 shadow-2xl">
          <div className="absolute inset-0 -z-0 opacity-25">
            <img src={IMG.heroFarmer} alt="" className="h-full w-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/95 to-indigo-950/80" />
          <div className="relative grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-2xl sm:text-4xl font-extrabold text-white leading-tight">
                {c.heading || (lang === "hi" ? "अपनी अगली खेती की जरूरत के लिए तैयार हैं?" : "Ready for Your Next Farming Need?")}
              </h2>
              <p className="mt-4 max-w-lg text-base text-slate-300 leading-relaxed">
                {c.description || (lang === "hi" ? "आज ही अपनी पात्रता जांचें और उपलब्ध क्रेडिट विकल्पों को समझें।" : "Check your eligibility and explore available credit options today.")}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Button
                size="lg"
                onClick={() => navigate("/check-eligibility")}
                data-testid="cta-get-started-btn"
                className="h-12 bg-white px-6 font-bold text-indigo-700 hover:bg-indigo-50 shadow-lg active:scale-[0.98] transition-all"
              >
                {c.button || (lang === "hi" ? "शुरू करें →" : "Get Started →")}
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => setVideo(true)}
                data-testid="cta-watch-demo-btn"
                className="h-12 border-white/30 bg-white/5 px-6 font-medium text-white hover:bg-white/10 backdrop-blur"
              >
                <PlayCircle className="h-5 w-5 mr-1.5" />
                {c.demoButton || (lang === "hi" ? "डेमो वीडियो देखें" : "Watch Product Demo")}
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
      <VideoModal open={video} onOpenChange={setVideo} />
    </Section>
  );
}

/* ---------------------------- PROBLEM ---------------------------- */
export function ProblemSection() {
  const { lang } = useLanguage();
  const cards = lang === "hi" ? [
    { icon: Layers, title: "जटिल प्रक्रिया", desc: "पारंपरिक बैंकिंग में अनगिनत कागजात और बैंक के चक्कर।" },
    { icon: EyeOff, title: "पारदर्शिता की कमी", desc: "छुपे हुए शुल्क और आवेदन की स्थिति न पता चलना।" },
    { icon: MapPin, title: "समय पर न मिलना", desc: "बुवाई के समय समय पर पूंजी न मिलने से फसल नुकसान।" },
    { icon: Workflow, title: "महाजन पर निर्भरता", desc: "मजबूरन 36%-60% वार्षिक ब्याज पर कर्ज लेना।" },
  ] : [
    { icon: Layers, title: "Credit Complexity", desc: "Excessive paperwork and multiple branch visits." },
    { icon: EyeOff, title: "Limited Visibility", desc: "Lack of clear status tracking and hidden charges." },
    { icon: MapPin, title: "Critical Sowing Delays", desc: "Late credit access severely impacts seasonal yields." },
    { icon: Workflow, title: "Informal Debt Trap", desc: "High reliance on 36%-60% local moneylenders." },
  ];

  return (
    <Section className="bg-slate-50">
      <Reveal>
        <SectionHeading 
          eyebrow={lang === "hi" ? "मुख्य समस्या" : "The Core Problem"} 
          title={lang === "hi" ? "किसानों को समय पर आसान क्रेडिट की आवश्यकता है" : "Agricultural Credit Needs a Simpler Experience"} 
          subtitle={lang === "hi" ? "छोटे और सीमांत किसानों को बुवाई के समय त्वरित और पारदर्शी सहायता चाहिए।" : "Farmers face multiple challenges accessing timely, fair financing."} 
        />
      </Reveal>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 80}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 soft-shadow hover:-translate-y-1 transition-transform">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 mb-4">
                <c.icon className="h-5 w-5" />
              </span>
              <h3 className="font-display text-base font-bold text-slate-900">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{c.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------------------------- SOLUTION ---------------------------- */
export function SolutionSection() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const steps = lang === "hi" ? [
    { icon: Users, title: "किसान भाई", sub: "पात्रता जांचते हैं" },
    { icon: Store, title: "कृषि सेवा केंद्र", sub: "स्मार्ट बिल बनाते हैं" },
    { icon: Sprout, title: "समृद्ध पे", sub: "क्रेडिट सत्यापित करता है" },
    { icon: CheckCircle2, title: "सीधा बैंक ट्रांसफर", sub: "दुकानदार को भुगतान" },
  ] : [
    { icon: Users, title: "Farmer", sub: "Checks Eligibility" },
    { icon: Store, title: "Krishi Kendra", sub: "Creates Smart Invoice" },
    { icon: Sprout, title: "Samriddh Pay", sub: "Verifies Credit Loop" },
    { icon: CheckCircle2, title: "Direct Settlement", sub: "Disburses to Merchant" },
  ];

  return (
    <Section>
      <Reveal>
        <SectionHeading 
          eyebrow={lang === "hi" ? "हमारा समाधान" : "The Solution"} 
          title={lang === "hi" ? "समृद्ध पे का बंद-लूप क्रेडिट मॉडल" : "Introducing Samriddh Pay"} 
          subtitle={lang === "hi" ? "क्रेडिट सीधा खाद-बीज दुकानदार को जाता है, बिना किसी नकदी रिसाव के।" : "A unified credit rail connecting farmers, merchants, and lending partners."} 
        />
      </Reveal>
      <Reveal delay={120}>
        <div className="mt-12 flex flex-col items-center justify-center gap-4 rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50/60 to-emerald-50/40 p-8 md:flex-row md:gap-4">
          {steps.map((s, i) => (
            <React.Fragment key={s.title}>
              <div className="flex flex-col items-center text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white soft-shadow text-indigo-600 mb-2">
                  <s.icon className="h-7 w-7" />
                </span>
                <p className="text-sm font-bold text-slate-900">{s.title}</p>
                <p className="text-xs text-slate-500">{s.sub}</p>
              </div>
              {i < steps.length - 1 && <ArrowRight className="hidden h-5 w-5 shrink-0 text-indigo-300 md:block" />}
            </React.Fragment>
          ))}
        </div>
      </Reveal>
      <div className="mt-8 text-center">
        <Button onClick={() => navigate("/how-it-works")} className="bg-indigo-600 text-white hover:bg-indigo-700 font-semibold px-6">
          {lang === "hi" ? "प्रक्रिया विस्तार से देखें" : "See How It Works"} <ArrowRight className="ml-1.5 h-4 w-4" />
        </Button>
      </div>
    </Section>
  );
}

/* ---------------------------- ECOSYSTEM ---------------------------- */
export function EcosystemSection() {
  const { lang } = useLanguage();
  const mods = lang === "hi" ? [
    { icon: Wallet, title: "किसान क्रेडिट", desc: "खाद, बीज और उपकरणों के लिए तत्काल डिजिटल क्रेडिट।" },
    { icon: BarChart3, title: "व्यापारी डैशबोर्ड", desc: "डिजिटल इनवॉइस, ग्राहक रिकॉर्ड और सीधा बैंक सेटलमेंट।" },
    { icon: ReceiptText, title: "स्मार्ट रसीदें", desc: "पारदर्शी डिजिटल रसीदें और आसान पुनर्भुगतान ट्रैकिंग।" },
    { icon: LineChart, title: "वित्तीय साख निर्माण", desc: "समय पर भुगतान से भविष्य में बड़ी क्रेडिट पात्रता।" },
  ] : [
    { icon: Wallet, title: "Farmer Credit", desc: "Fast seasonal financing for inputs and machinery." },
    { icon: BarChart3, title: "Merchant Dashboard", desc: "Smart invoices, customer ledger and bank settlement." },
    { icon: ReceiptText, title: "Smart Invoicing", desc: "Transparent digital receipts and repayment schedules." },
    { icon: LineChart, title: "Credit Health", desc: "Build formal credit footprint for future expansion." },
  ];

  return (
    <Section className="bg-slate-50">
      <Reveal>
        <SectionHeading 
          eyebrow={lang === "hi" ? "हमारी सेवाएँ" : "Our Products"} 
          title={lang === "hi" ? "कृषि वित्तपोषण का सम्पूर्ण डिजिटल तंत्र" : "A Complete Ecosystem for Rural Financing"} 
          subtitle={lang === "hi" ? "कृषि मूल्य श्रृंखला के हर हिस्से के लिए उपयुक्त समाधान।" : "Purpose-built solutions for every stakeholder in the agricultural economy."} 
        />
      </Reveal>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {mods.map((m, i) => (
          <Reveal key={m.title} delay={i * 80}>
            <div className="group h-full overflow-hidden rounded-2xl border border-slate-200 bg-white soft-shadow hover:-translate-y-1 transition-all">
              <div className="flex h-32 items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700 text-white">
                <m.icon className="h-10 w-10" />
              </div>
              <div className="p-5">
                <h3 className="font-display text-base font-bold text-slate-900">{m.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{m.desc}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------- TARGET MARKET ------------------------- */
export function TargetMarketSection() {
  const { lang } = useLanguage();
  const seg = lang === "hi" ? [
    { icon: Wheat, title: "किसान", desc: "छोटे और सीमांत किसान जिन्हें समय पर इनपुट क्रेडिट चाहिए।" },
    { icon: Handshake, title: "एफपीओ (FPO)", desc: "किसान उत्पादक संगठन जो सामूहिक खरीद करते हैं।" },
    { icon: Store, title: "कृषि सेवा केंद्र", desc: "खाद, बीज और कीटनाशक के अधिकृत डीलर।" },
    { icon: Building2, title: "ग्रामीण व्यापारी", desc: "स्थानीय ग्रामीण दुकानदार और उपकरण प्रदाता।" },
    { icon: LineChart, title: "कृषि व्यवसाय", desc: "कृषि सप्लाई चेन से जुड़ी कंपनियां और प्रोसेसिंग इकाइयाँ।" },
  ] : [
    { icon: Wheat, title: "Farmers", desc: "Individual growers needing timely input credit." },
    { icon: Handshake, title: "FPOs", desc: "Farmer Producer Organisations managing collective inputs." },
    { icon: Store, title: "Agri-input Dealers", desc: "Authorized sellers of seeds, fertilizers and equipment." },
    { icon: Building2, title: "Rural Merchants", desc: "Local retailers and rural service providers." },
    { icon: LineChart, title: "Agri-businesses", desc: "Enterprises across the agricultural value chain." },
  ];

  return (
    <Section className="bg-slate-50">
      <Reveal>
        <SectionHeading 
          eyebrow={lang === "hi" ? "हम किन्हें सेवा देते हैं" : "Who We Serve"} 
          title={lang === "hi" ? "सम्पूर्ण कृषि तंत्र के लिए समर्पित" : "Built for the Agricultural Ecosystem"} 
          subtitle={lang === "hi" ? "ग्रामीण अर्थव्यवस्था के हर भागीदार के लिए अनुकूलित।" : "Focused segments across the rural economy."} 
        />
      </Reveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {seg.map((s, i) => (
          <Reveal key={s.title} delay={i * 70}>
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-5 text-center soft-shadow hover:-translate-y-1 transition-transform">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700 mb-3">
                <s.icon className="h-6 w-6" />
              </span>
              <h3 className="font-display text-sm font-bold text-slate-900">{s.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------- COMPARISON ------------------------- */
export function ComparisonSection() {
  const { lang } = useLanguage();
  const rows = lang === "hi"
    ? ["कृषि पर केंद्रित", "सरल ग्रामीण भाषा/UX", "दुकानदार टूल्स", "पारदर्शी लेनदेन", "उद्देश्य-आधारित क्रेडिट"]
    : ["Agriculture Focus", "Rural-first UX", "Merchant Tools", "Transaction Visibility", "Purpose-bound Credit"];

  const cols = [
    { name: lang === "hi" ? "सामान्य पेमेंट ऐप्स" : "Generic Payment Apps", vals: [false, false, true, true, false] },
    { name: lang === "hi" ? "पारंपरिक बैंक प्रक्रिया" : "Traditional Bank Loans", vals: [true, false, false, false, false] },
    { name: lang === "hi" ? "समृद्ध पे" : "Samriddh Pay", vals: [true, true, true, true, true], highlight: true },
  ];

  return (
    <Section>
      <Reveal>
        <SectionHeading 
          eyebrow={lang === "hi" ? "हमारी विशेषता" : "Differentiation"} 
          title={lang === "hi" ? "समृद्ध पे दूसरों से अलग क्यों है?" : "How Samriddh Pay Compares"} 
          subtitle={lang === "hi" ? "विशेष रूप से भारतीय किसानों की वास्तविकताओं को समझकर बनाया गया।" : "A focused, purpose-built approach to agricultural credit."} 
        />
      </Reveal>
      <Reveal delay={100}>
        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[640px] overflow-hidden rounded-2xl border border-slate-200 soft-shadow">
            <thead>
              <tr className="bg-slate-50">
                <th className="p-4 text-left text-sm font-semibold text-slate-600">{lang === "hi" ? "सुविधा" : "Capability"}</th>
                {cols.map((c) => (
                  <th key={c.name} className={`p-4 text-center text-sm font-bold ${c.highlight ? "bg-indigo-600 text-white" : "text-slate-800"}`}>
                    {c.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={r} className="border-t border-slate-100 bg-white">
                  <td className="p-4 text-sm font-medium text-slate-800">{r}</td>
                  {cols.map((c) => (
                    <td key={c.name} className={`p-4 text-center ${c.highlight ? "bg-indigo-50/60" : ""}`}>
                      {c.vals[ri] ? <Check className="mx-auto h-5 w-5 text-emerald-600" /> : <span className="text-slate-300 font-bold">—</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </Section>
  );
}
