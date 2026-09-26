import React from "react";
import { useNavigate } from "react-router-dom";
import { PageShell, PageHeader } from "@/components/PageShell";
import { Section, Reveal } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { CTASection } from "@/components/marketing/HomeSections";
import { 
  LineChart, TrendingUp, Smartphone, Wheat, Store, Landmark,
  ShieldCheck, ArrowRight, Info, CheckCircle2, MapPin
} from "lucide-react";

export default function Market() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const drivers = isHi ? [
    { 
      icon: Smartphone, 
      title: "ग्रामीण डिजिटल कनेक्टिविटी", 
      desc: "गाँवों में स्मार्टफोन और यूपीआई डिजिटल भुगतानों का तीव्र प्रसार, जिससे किसान व दुकानदार तकनीक-सक्षम हो चुके हैं।" 
    },
    { 
      icon: Landmark, 
      title: "डिजिटल सार्वजनिक अवसंरचना", 
      desc: "पीएम-किसान, आधार और डिजिटाइज़्ड भूलेख रिकॉर्ड्स की उपलब्धता, जिससे किसान पहचान का सत्यापन पारदर्शी हुआ है।" 
    },
    { 
      icon: Store, 
      title: "कृषि इनपुट खुदरा घनत्व", 
      desc: "उत्तर प्रदेश में 50,000+ पंजीकृत कृषि सेवा केंद्र और उर्वरक खुदरा विक्रेता, जो किसानों के पहले संपर्क बिंदु हैं।" 
    },
    { 
      icon: ShieldCheck, 
      title: "आरबीआई डिजिटल लेंडिंग नीति", 
      desc: "नियामक ढांचे द्वारा विनियमित ऋणदाताओं और तकनीकी सेवा प्रदाताओं (LSP) के बीच पारदर्शी बंद-लूप साझेदारी को प्रोत्साहन।" 
    },
  ] : [
    { 
      icon: Smartphone, 
      title: "Rural Digital Penetration", 
      desc: "Rapid expansion of smartphone literacy and UPI adoption across tier-3 to tier-6 rural trade touchpoints." 
    },
    { 
      icon: Landmark, 
      title: "Public Digital Infrastructure", 
      desc: "Aadhaar e-KYC, PM-Kisan registry, and digitized land records (Bhulekh) enabling paperless verification." 
    },
    { 
      icon: Store, 
      title: "High Retail Input Density", 
      desc: "50,000+ licensed Krishi Seva Kendras and input retailers across Uttar Pradesh acting as grassroots commerce hubs." 
    },
    { 
      icon: ShieldCheck, 
      title: "Regulatory Tailwinds (RBI LSP)", 
      desc: "Clear guidelines fostering technology-led lending facilitation with 100% auditable end-use tracking." 
    },
  ];

  const pilotAssumptions = [
    {
      title: isHi ? "लक्षित पायलट भूगोल" : "Target Pilot Catchment",
      metric: isHi ? "15 कृषि प्रधान जिले" : "15 Agrarian Districts",
      sub: isHi ? "मध्य एवं पूर्वी उत्तर प्रदेश (सघन फसल उत्पादन क्षेत्र)" : "Central & Eastern Uttar Pradesh high-intensity belts",
      source: isHi ? "पायलट रोलआउट योजना" : "Pilot Rollout Plan"
    },
    {
      title: isHi ? "लक्षित मर्चेंट नेटवर्क" : "Target Merchant Network",
      metric: isHi ? "100 - 500 कृषि सेवा केंद्र" : "100 - 500 Krishi Kendras",
      sub: isHi ? "लाइसेंस प्राप्त खुदरा विक्रेता (उर्वरक/कीटनाशक)" : "Licensed agri-input retailers for Phase 1-2 pilot",
      source: isHi ? "प्रारंभिक ऑनबोर्डिंग लक्ष्य" : "Initial Onboarding Target"
    },
    {
      title: isHi ? "मौसमी क्रेडिट चक्र" : "Seasonal Credit Tenor",
      metric: isHi ? "90 - 120 दिन" : "90 - 120 Days",
      sub: isHi ? "खरीफ व रबी बुवाई से फसल कटाई के बीच का समय" : "Mapped strictly to sowing-to-harvest cash realization",
      source: isHi ? "फसल मौसमी चक्र" : "Cropping Season Cycle"
    }
  ];

  return (
    <PageShell>
      <PageHeader 
        eyebrow={isHi ? "बाज़ार संदर्भ व अवसर" : "Market & Opportunity"} 
        title={isHi ? "भारतीय कृषि वित्त: संरचनात्मक आवश्यकता व पायलट परिप्रेक्ष्य" : "Agricultural Finance Opportunity & Pilot Context"} 
        subtitle={isHi 
          ? "उत्तर प्रदेश के कृषि प्रधान क्षेत्र में मौसमी इनपुट क्रेडिट और खुदरा आपूर्ति श्रृंखला का वस्तुपरक विश्लेषण।" 
          : "An evidence-grounded perspective on seasonal input financing, retail density, and rural commerce digitisation in Uttar Pradesh."} 
      />

      {/* Transparency Note */}
      <section className="bg-slate-50 border-b border-slate-200 py-4 text-xs text-slate-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center gap-2">
          <Info className="h-4 w-4 text-indigo-600 shrink-0" />
          <span>
            <strong>{isHi ? "डेटा अनुशासन प्रकटीकरण:" : "Data Transparency Notice:"}</strong>{" "}
            {isHi 
              ? "समृद्ध पे किसी भी काल्पनिक बाज़ार आकार या अपुष्ट टीएएम (TAM) का दावा नहीं करता है। नीचे दिए गए आंकड़े सार्वजनिक कृषि जनगणना और पायलट योजना मान्यताओं पर आधारित हैं।" 
              : "Samriddh Pay strictly adheres to credible data reporting. The metrics below represent contextual public agricultural census baselines and internal pilot rollout assumptions."}
          </span>
        </div>
      </section>

      {/* Macro Landscape Grid */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div>
              <span className="text-xs uppercase font-bold tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                {isHi ? "पायलट प्राथमिकता क्षेत्र: उत्तर प्रदेश" : "Pilot Priority: Uttar Pradesh"}
              </span>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-slate-900 leading-tight">
                {isHi 
                  ? "भारत का सबसे बड़ा कृषि राज्य, जहाँ मौसमी क्रेडिट की सबसे अधिक आवश्यकता है" 
                  : "India's Largest Agrarian Economy with Critical Seasonal Credit Friction"}
              </h2>
              <p className="mt-4 text-slate-600 leading-relaxed text-sm sm:text-base">
                {isHi 
                  ? "कृषि जनगणना के अनुसार उत्तर प्रदेश में 2.3 करोड़ से अधिक भूमिधारक किसान परिवार हैं, जिनमें से 85% से अधिक छोटे और सीमांत किसान (2 हेक्टेयर से कम भूमि) हैं। प्रत्येक बुवाई सीजन (रबी एवं खरीफ) में बीज, डीएपी, यूरिया और कृषि-रसायनों की तत्काल खरीद के लिए नकदी की गंभीर चुनौती उत्पन्न होती है।"
                  : "According to official Agricultural Census data, Uttar Pradesh is home to over 2.3 Crore landholding farming families, of which over 85% are small and marginal farmers (<2 hectares). During narrow sowing cycles (Kharif and Rabi), immediate liquidity constraints force reliance on high-interest informal loans or delayed sowing."}
              </p>
              
              <div className="mt-6 space-y-3 border-t border-slate-100 pt-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-700">
                    <strong>{isHi ? "मौसमी नकदी कमी:" : "Seasonal Liquidity Gap:"}</strong> {isHi ? "बुवाई के समय खाद-बीज खरीदने हेतु तत्काल तरलता की आवश्यकता।" : "Heavy upfront expense window concentrated in 3-4 critical weeks."}
                  </p>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-slate-700">
                    <strong>{isHi ? "दुकानदार उधारी भार:" : "Merchant Ledger Burden:"}</strong> {isHi ? "कृषि सेवा केंद्र अनौपचारिक बहीखाते में करोड़ों की उधारी अटकाने को विवश।" : "Retailers routinely carry unsecured seasonal debt on their balance sheet."}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Pilot Planning Assumptions Card */}
          <Reveal delay={150}>
            <div className="rounded-3xl border border-slate-200 bg-white p-8 soft-shadow relative overflow-hidden">
              <div className="border-b border-slate-100 pb-4 mb-6">
                <span className="text-xs uppercase font-bold tracking-wider text-indigo-600">
                  {isHi ? "प्रारंभिक पायलट योजना (फेज 1 - 2)" : "Initial Pilot Scope (Phase 1 - 2)"}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">
                  {isHi ? "पायलट कैचमेंट योजना मान्यताएं" : "Pilot Catchment Planning Baselines"}
                </h3>
              </div>

              <div className="space-y-6">
                {pilotAssumptions.map((pa, idx) => (
                  <div key={idx} className="rounded-2xl bg-slate-50 p-5 border border-slate-100">
                    <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
                      <span>{pa.title}</span>
                      <span className="font-mono text-[10px] bg-slate-200/80 px-2 py-0.5 rounded text-slate-700 font-semibold">{pa.source}</span>
                    </div>
                    <div className="text-2xl font-black text-indigo-950 font-display">
                      {pa.metric}
                    </div>
                    <p className="text-xs text-slate-600 mt-1">{pa.sub}</p>
                  </div>
                ))}
              </div>

              <p className="mt-6 text-[11px] text-slate-400 text-center">
                {isHi ? "*वाणिज्यिक स्केलिंग अनुमान पायलट सत्यापन के उपरांत प्रकाशित किए जाएंगे।" : "*Commercial market sizing will be empirically calibrated post field pilot."}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Why Now / Catalysts */}
        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="font-display text-2xl font-bold text-slate-900">
              {isHi ? "अब यह समाधान क्यों संभव है? (मार्केट ड्राइवर्स)" : "Why Now? Structural Growth Drivers"}
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              {isHi ? "डिजिटल क्रांति और विनियामक स्पष्टता ने ग्रामीण फिनटेक के लिए नए द्वार खोले हैं।" : "India's digital public infrastructure creates the foundation for closed-loop credit."}
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {drivers.map((d, i) => (
              <Reveal key={d.title} delay={i * 80}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 soft-shadow hover:border-indigo-300 transition-colors flex flex-col justify-between">
                  <div>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 mb-4">
                      <d.icon className="h-5 w-5" />
                    </span>
                    <h4 className="font-display text-base font-bold text-slate-900 leading-snug">{d.title}</h4>
                    <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{d.desc}</p>
                  </div>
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
