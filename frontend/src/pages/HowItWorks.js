import React from "react";
import { useNavigate } from "react-router-dom";
import { PageShell, PageHeader } from "@/components/PageShell";
import { Section, Reveal } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { CTASection } from "@/components/marketing/HomeSections";
import { 
  UserCheck, ShieldCheck, Wallet, Store, ReceiptText, Banknote,
  ArrowRight, CheckCircle2, AlertCircle, Info, Sparkles, ChevronRight
} from "lucide-react";

export default function HowItWorks() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const steps = [
    {
      num: "01",
      badge: isHi ? "वर्तमान डेमो उपलब्ध" : "Current Demo",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      icon: UserCheck,
      title: isHi ? "चरण 1: किसान ऑनबोर्डिंग" : "Step 1: Farmer Onboarding",
      desc: isHi
        ? "किसान अपने मोबाइल नंबर से तुरंत रजिस्टर करते हैं। सरल स्थानीय भाषा इंटरफेस में बुनियादी पहचान दर्ज की जाती है।"
        : "The farmer registers via their mobile number with simple OTP verification and local language preference.",
      details: isHi
        ? ["मोबाइल आधारित त्वरित सत्यापन", "स्थानीय भाषा (हिंदी / अंग्रेजी)", "सुरक्षित क्रेडेंशियल प्रबंधन"]
        : ["Fast mobile OTP verification", "Bilingual local language flow", "Secure role-based credentials"],
      statusDesc: isHi ? "वर्तमान प्रोटोटाइप में लाइव उपलब्ध" : "Available in active prototype"
    },
    {
      num: "02",
      badge: isHi ? "पायलट आर्किटेक्चर" : "Pilot Architecture",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
      icon: ShieldCheck,
      title: isHi ? "चरण 2: प्रोफाइल व कृषि भूमि विवरण" : "Step 2: Profile & Farm Verification",
      desc: isHi
        ? "भूमि का रकबा, प्रमुख फसलें (रबी, खरीफ, जायद) और जिले का चयन। यह डेटा मौसमी इनपुट आवश्यकताओं की गणना करता है।"
        : "Recording landholding acreage, primary cropping patterns (Rabi/Kharif), and geographic district context.",
      details: isHi
        ? ["भूमि जोत का आकार (एकड़/हेक्टेयर)", "मौसमी फसल आवश्यकताएं", "निकटतम कृषि सेवा केंद्र मैपिंग"]
        : ["Landholding acreage recording", "Seasonal crop input demands", "Nearby Krishi Kendra mapping"],
      statusDesc: isHi ? "फेज 1 डोमेन मॉडल में तैयार" : "Structured in Phase 1 schemas"
    },
    {
      num: "03",
      badge: isHi ? "पायलट आर्किटेक्चर" : "Pilot Architecture",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
      icon: Wallet,
      title: isHi ? "चरण 3: क्रेडिट पात्रता मूल्यांकन" : "Step 3: Indicative Credit Eligibility",
      desc: isHi
        ? "फसल लागत मॉडल के आधार पर संभावित क्रेडिट सीमा का निर्धारण। यह क्रेडिट सीधे विनियमित ऋणदाता साझेदारों से जुड़ा होता है।"
        : "Algorithmic determination of seasonal input credit limit based on crop economics and land metrics.",
      details: isHi
        ? ["संभावित सीमा: ₹25,000 - ₹5,00,000", "शून्य सिबिल स्कोर प्रभाव जांच", "विनियमित वित्तीय साझेदार संरेखण"]
        : ["Indicative range: ₹25K - ₹5L", "Zero CIBIL impact discovery", "Regulated lending partner rails"],
      statusDesc: isHi ? "फेज 1 लेंडर एडेप्टर द्वारा संरचित" : "Modeled via lender adapter"
    },
    {
      num: "04",
      badge: isHi ? "वर्तमान डेमो उपलब्ध" : "Current Demo",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      icon: Store,
      title: isHi ? "चरण 4: पात्र कृषि उत्पाद चयन" : "Step 4: Eligible Farm Purchase",
      desc: isHi
        ? "किसान नजदीकी सत्यापित कृषि सेवा केंद्र पर जाकर अपनी जरूरत के खाद, बीज, कीटनाशक या उपकरण चुनते हैं।"
        : "The farmer visits an authorized, geo-fenced Krishi Seva Kendra to select verified farming supplies.",
      details: isHi
        ? ["केवल कृषि इनपुट तक सीमित (खाद, बीज)", "बंद-लूप नियंत्रण (सीधी नकद निकासी नहीं)", "सत्यापित लाइसेंसी दुकानें"]
        : ["Restricted to verified farm inputs", "Closed-loop controls (no cash payout)", "Licensed retail merchant network"],
      statusDesc: isHi ? "बंद-लूप कैटलॉग सुरक्षा" : "Closed-loop input protection"
    },
    {
      num: "05",
      badge: isHi ? "पायलट आर्किटेक्चर" : "Pilot Architecture",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
      icon: ReceiptText,
      title: isHi ? "चरण 5: मर्चेंट स्मार्ट इनवॉइस व दोहरी स्वीकृति" : "Step 5: Smart Invoicing & Dual Auth",
      desc: isHi
        ? "दुकानदार डिजिटल स्मार्ट बिल बनाता है। किसान बिल का विवरण देखकर ओटीपी/पिन द्वारा भुगतान की स्वीकृति देते हैं।"
        : "Merchant generates an itemized smart invoice. Farmer reviews items and authorizes via secure OTP.",
      details: isHi
        ? ["मर्चेंट पीओएस / स्मार्ट बिलिंग", "ओटीपी आधारित दोहरी सहमति", "डिजिटल रसीद दोनों पक्षों को उपलब्ध"]
        : ["Itemized smart bill creation", "Dual OTP confirmation", "Digital ledger receipts"],
      statusDesc: isHi ? "आईडेम्पोटेंसी व ऑडिट लॉग्स सुरक्षित" : "Audit-ready transaction protocol"
    },
    {
      num: "06",
      badge: isHi ? "नियोजित" : "Planned",
      badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
      icon: Banknote,
      title: isHi ? "चरण 6: प्रत्यक्ष सेटलमेंट व पुनर्भुगतान" : "Step 6: Settlement & Repayment Visibility",
      desc: isHi
        ? "विनियमित बैंकिंग चैनल द्वारा दुकानदार को सीधा बैंक सेटलमेंट; किसान फसल कटाई उपरांत आसान किस्तों में भुगतान करते हैं।"
        : "Regulated rails settle directly into merchant's bank account; farmer manages harvest-linked repayments.",
      details: isHi
        ? ["नियोजित सीधा मर्चेंट बैंक सेटलमेंट", "फसल कटाई के बाद पारदर्शी पुनर्भुगतान", "समय पर भुगतान से भविष्य में ऋण सीमा विस्तार"]
        : ["Planned direct merchant settlement", "Harvest-linked farmer repayment", "Credit history builds future limits"],
      statusDesc: isHi ? "विनियमित बैंकिंग एकीकरण आगामी" : "Production rails in later phase"
    }
  ];

  return (
    <PageShell>
      <PageHeader 
        eyebrow={isHi ? "कार्यप्रणाली" : "How It Works"} 
        title={isHi ? "बुवाई से लेकर सेटलमेंट तक की पारदर्शी यात्रा" : "From Onboarding to Settlement in 6 Steps"} 
        subtitle={isHi 
          ? "एक सुरक्षित, बंद-लूप डिजिटल क्रेडिट मॉडल जो किसानों को सही समय पर इनपुट दिलाता है और व्यापारियों की उधारी खत्म करता है।" 
          : "A secure, closed-loop agricultural credit journey designed to eliminate cash leakage and empower rural commerce."} 
      />

      {/* Architecture Transparency Banner */}
      <section className="bg-amber-50/70 border-y border-amber-200/80 py-4">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-amber-900">
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 text-amber-700 shrink-0" />
            <span>
              <strong>{isHi ? "पारदर्शिता सूचना:" : "Operational Demarcation:"}</strong>{" "}
              {isHi 
                ? "समृद्ध पे की प्रक्रिया में वर्तमान प्रोटोटाइप डेमो, फेज 1 पायलट आर्किटेक्चर और आगामी बैंकिंग फेज स्पष्ट रूप से दर्शाए गए हैं।" 
                : "This journey clearly distinguishes current demo capabilities, Phase 1 pilot architectures, and future banking integrations."}
            </span>
          </div>
          <div className="flex items-center gap-3 font-semibold text-xs">
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500"></span> {isHi ? "डेमो लाइव" : "Current Demo"}</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-indigo-500"></span> {isHi ? "पायलट आर्किटेक्चर" : "Pilot Architecture"}</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-purple-500"></span> {isHi ? "नियोजित" : "Planned"}</span>
          </div>
        </div>
      </section>

      {/* The 6 Steps Grid */}
      <Section>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((s, idx) => (
            <Reveal key={s.num} delay={idx * 80}>
              <div className="h-full rounded-3xl border border-slate-200 bg-white p-7 soft-shadow flex flex-col justify-between hover:border-indigo-300 transition-all group">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 font-display font-black text-xl group-hover:scale-105 transition-transform">
                      {s.num}
                    </span>
                    <span className={`rounded-full px-3 py-1 text-xs font-bold border ${s.badgeColor}`}>
                      {s.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900 mb-2 leading-snug">
                    {s.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {s.desc}
                  </p>

                  <div className="space-y-2 border-t border-slate-100 pt-4 mb-4">
                    {s.details.map((d, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-700">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-400">
                  <span>{s.statusDesc}</span>
                  <s.icon className="h-4 w-4 text-slate-400 group-hover:text-indigo-600 transition-colors" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Closed-Loop Core Callout */}
        <Reveal delay={200}>
          <div className="mt-16 rounded-3xl bg-gradient-to-br from-indigo-900 to-slate-900 p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
            <div className="absolute right-0 top-0 -mt-12 -mr-12 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl"></div>
            
            <div className="relative z-10 grid gap-8 lg:grid-cols-3 items-center">
              <div className="lg:col-span-2">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 mb-3">
                  {isHi ? "सुरक्षा सिद्धांत" : "Core Security Principle"}
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  {isHi ? "बंद-लूप (Closed-Loop) क्रेडिट क्या है और यह क्यों आवश्यक है?" : "Why Closed-Loop Agriculture Financing Matters"}
                </h3>
                <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                  {isHi
                    ? "पारंपरिक नकद ऋण में यह तय नहीं होता कि पैसा वास्तव में खाद-बीज पर ही खर्च हुआ या नहीं। समृद्ध पे में क्रेडिट सीधे मर्चेंट के खाते में अधिकृत इनपुट इनवॉइस के विरुद्ध संरेखित करने हेतु डिज़ाइन किया गया है। इससे किसान अनौपचारिक कर्जजाल से बचता है और ऋणदाता को संरचित खरीद दृश्यता प्राप्त होती है।"
                    : "Unlike unmonitored cash loans that can divert into non-farm consumption, Samriddh Pay is designed to channel credit directly to verified agricultural supplies at authorized Krishi Kendras. Farmers receive genuine inputs, merchants process structured digital sales, and lending partners benefit from structured end-use controls."}
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col justify-center">
                <Button 
                  onClick={() => navigate("/check-eligibility")} 
                  className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold shadow-lg"
                >
                  {isHi ? "पात्रता जांचें →" : "Check Eligibility →"}
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => navigate("/contact")} 
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  {isHi ? "पायलट पार्टनरशिप चर्चा" : "Request Pilot Discussion"}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Section>

      <CTASection />
    </PageShell>
  );
}
