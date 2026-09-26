import React from "react";
import { useNavigate } from "react-router-dom";
import { PageShell, PageHeader } from "@/components/PageShell";
import { Section, Reveal } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { CTASection } from "@/components/marketing/HomeSections";
import { 
  Coins, Briefcase, Building2, HeartHandshake, ShieldCheck, 
  ArrowRight, CheckCircle2, TrendingUp, Info, Scale
} from "lucide-react";

export default function BusinessModel() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const revenueStreams = isHi ? [
    {
      icon: Coins,
      title: "1. ऋणदाता प्रौद्योगिकी सेवा शुल्क (LSP Origination Fee)",
      tag: "पार्टनर-आधारित",
      desc: "विनियमित ऋणदाता साझेदारों (बैंकों/एनबीएफसी) से डिजिटल ऑनबोर्डिंग, अंतिम-उपयोग सत्यापन और तकनीकी सेवा प्रदाता (LSP) के रूप में सुविधा शुल्क।",
      points: [
        "आरबीआई डिजिटल लेंडिंग फ्रेमवर्क के अनुरूप",
        "सत्यापित इनपुट इनवॉइस पर ओरिजिनेशन व सर्विसिंग शुल्क",
        "शून्य नकदी रिसाव से ऋणदाता के एनपीए नियंत्रण में सहायक"
      ]
    },
    {
      icon: Briefcase,
      title: "2. मर्चेंट व्यापार सुविधा व विशेष इनपुट मार्जिन",
      tag: "व्यापार पारिस्थितिकी",
      desc: "नियंत्रित उर्वरकों (यूरिया/डीएपी) पर 0% शुल्क ताकि किसान व मर्चेंट पर कोई भार न पड़े; गैर-नियंत्रित हाइब्रिड बीजों व कृषि रसायनों पर सूक्ष्म व्यापार मार्जिन।",
      points: [
        "सब्सिडाइज्ड यूरिया/डीएपी पर 0% शुल्क (किसान हितैषी नीति)",
        "प्रमाणित कीटनाशक व बीजों की डिजिटल बिक्री पर 1.5%–2.5% ट्रेड मार्जिन",
        "दुकानदारों के लिए उधारी जोखिम पूरी तरह समाप्त"
      ]
    },
    {
      icon: Building2,
      title: "3. एफपीओ व बी2बी कृषि उद्यम अवसंरचना",
      tag: "संस्थागत बी2बी",
      desc: "किसान उत्पादक संगठनों (FPOs) और इनपुट कंपनियों के लिए सामूहिक खरीद, डिजिटल इनवॉइसिंग और इन्वेंट्री ट्रैकिंग समाधान।",
      points: [
        "एफपीओ स्तर पर थोक इनपुट आपूर्ति का डिजिटल समाधान",
        "आपूर्ति श्रृंखला में पारदर्शिता और वास्तविक समय में स्टॉक दृश्यता",
        "सदस्य स्तर पर क्रेडिट उपभोग का पारदर्शी ऑडिट"
      ]
    },
    {
      icon: HeartHandshake,
      title: "4. भविष्य की इकोसिस्टम सेवाएं (मंडी व कटाई उपरांत)",
      tag: "दीर्घकालिक योजना",
      desc: "फसल कटाई के उपरांत मंडी भुगतान समन्वय, उपज मूल्यांकन और कृषि उपकरण लीजिंग इंफ्रास्ट्रक्चर।",
      points: [
        "मंडी व्यापारियों व एफपीओ के साथ डिजिटल सेटलमेंट लिंकेज",
        "फसल कटाई पर स्वचालित पुनर्भुगतान समन्वय",
        "आधुनिक कृषि मशीनरी लीजिंग के लिए डिजिटल क्रेडिट"
      ]
    }
  ] : [
    {
      icon: Coins,
      title: "1. Partner-Led Lending Technology Fee (LSP)",
      tag: "Partner-Led",
      desc: "Technology origination, profile verification, and end-use monitoring fees from regulated banking/NBFC partners under RBI LSP guidelines.",
      points: [
        "Fully aligned with RBI digital lending regulations",
        "Fee earned on verified input purchase originations",
        "Assists lenders in drastically reducing rural credit default risks"
      ]
    },
    {
      icon: Briefcase,
      title: "2. Merchant Trade & Value-Added Input Margin",
      tag: "Merchant Ecosystem",
      desc: "0% fee on price-regulated fertilizers (Urea/DAP) to preserve farmer welfare; paired with modest trade facilitation margin on hybrid seeds & agro-chemicals.",
      points: [
        "0% platform fee on regulated subsidized fertilizers",
        "1.5%–2.5% trade margin on specialty inputs, seeds & equipment",
        "Merchants gain 100% elimination of unsecured credit defaults"
      ]
    },
    {
      icon: Building2,
      title: "3. Enterprise B2B & FPO Workflow SaaS",
      tag: "B2B Infrastructure",
      desc: "Aggregated procurement invoicing, digital inventory ledger tools, and input supply telemetry for agri-enterprises and FPOs.",
      points: [
        "Bulk procurement automation for Farmer Producer Organisations",
        "Real-time input delivery and fulfillment tracking",
        "Member-level credit allocation and verifiable audit ledger"
      ]
    },
    {
      icon: HeartHandshake,
      title: "4. Future Value-Added Ecosystem Services",
      tag: "Future Roadmap",
      desc: "Post-harvest mandi linkage settlement, harvest-linked recovery coordination, and agricultural machinery leasing infrastructure.",
      points: [
        "Digital settlement linkages with mandi buyers and aggregators",
        "Automated post-harvest repayment reconciliation",
        "Micro-credit infrastructure for agricultural equipment rentals"
      ]
    }
  ];

  const stages = [
    {
      phase: isHi ? "वर्तमान स्थिति" : "Stage 1: Current",
      label: isHi ? "प्रोटोटाइप व तकनीकी सत्यापन" : "Prototype Validation",
      status: isHi ? "सक्रिय" : "Active",
      statusColor: "bg-emerald-100 text-emerald-800",
      desc: isHi 
        ? "शून्य वाणिज्यिक मुद्रीकरण। बहु-भूमिका आर्किटेक्चर, सिमुलेटेड डेटा प्रवाह और सुरक्षा प्रोटोकॉल का तकनीकी सत्यापन।" 
        : "Zero commercial monetization. Technical validation of RBAC schemas, simulated credit discovery, and audit endpoints."
    },
    {
      phase: isHi ? "पायलट चरण" : "Stage 2: Pilot Model",
      label: isHi ? "100 - 500 कृषि सेवा केंद्र" : "100 - 500 Krishi Kendras",
      status: isHi ? "पायलट-तैयार" : "Pilot-Ready",
      statusColor: "bg-indigo-100 text-indigo-800",
      desc: isHi 
        ? "विनियमित ऋणदाता साझेदारी के साथ उत्तर प्रदेश के 15 लक्षित जिलों में फील्ड परीक्षण; ओरिजिनेशन व सेटलमेंट मॉडल का सत्यापन।" 
        : "Controlled field pilot across target agrarian UP districts with regulated NBFC partners; testing unit economics."
    },
    {
      phase: isHi ? "वाणिज्यिक विस्तार" : "Stage 3: Full Scale",
      label: isHi ? "क्षेत्रीय व अखिल भारतीय विस्तार" : "Pan-Regional Scale",
      status: isHi ? "आगामी" : "Future",
      statusColor: "bg-slate-100 text-slate-700",
      desc: isHi 
        ? "बहु-ऋणदाता सिंडिकेशन, एफपीओ बी2बी अनुबंध और संपूर्ण बंद-लूप वाणिज्य इंफ्रास्ट्रक्चर का व्यापक विस्तार।" 
        : "Multi-lender syndication, scaled enterprise FPO pipelines, and full-spectrum input commerce infrastructure."
    }
  ];

  return (
    <PageShell>
      <PageHeader 
        eyebrow={isHi ? "बिजनेस मॉडल" : "Business Model"} 
        title={isHi ? "टिकाऊ, पारदर्शी और साझेदारी-आधारित अर्थशास्त्र" : "A Sustainable, Partner-Led Economic Model"} 
        subtitle={isHi 
          ? "विनियमित ऋणदाता साझेदारी, शून्य उधारी जोखिम और पारदर्शी मर्चेंट व्यापार सुविधा पर आधारित।" 
          : "Built around regulated lender technology enablement, merchant trade empowerment, and zero cash diversion."} 
      />

      {/* Regulatory Demarcation Banner */}
      <section className="bg-slate-50 border-b border-slate-200 py-4 text-xs text-slate-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center gap-2">
          <Scale className="h-4 w-4 text-indigo-600 shrink-0" />
          <span>
            <strong>{isHi ? "नियामक स्पष्टता:" : "Regulatory Guardrail:"}</strong>{" "}
            {isHi 
              ? "समृद्ध पे अपनी बैलेंस शीट से कोई प्रत्यक्ष ऋण नहीं देता है। समृद्धि पे एक तकनीकी अवसंरचना (Technology Service Provider) है जो विनियमित वित्तीय संस्थानों और व्यापारियों को जोड़ती है।" 
              : "Samriddh Pay does not lend from its own balance sheet or act as an NBFC. It operates strictly as a technology infrastructure provider facilitating transactions between regulated lenders and verified retail merchants."}
          </span>
        </div>
      </section>

      {/* The 4 Economic Pillars */}
      <Section>
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase font-bold tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
            {isHi ? "राजस्व स्रोत" : "Value Creation Pillars"}
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-slate-900">
            {isHi ? "समृद्ध पे किस प्रकार मूल्य सृजन करता है?" : "How Samriddh Pay Generates Value"}
          </h2>
          <p className="mt-3 text-base text-slate-600">
            {isHi 
              ? "किसानों पर कोई अनुचित भार डाले बिना पारदर्शी और नैतिक मुद्रीकरण।" 
              : "Ethical, transparent monetization that protects smallholder interests and merchant livelihoods."}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {revenueStreams.map((s, idx) => (
            <Reveal key={s.title} delay={idx * 90}>
              <div className="h-full rounded-3xl border border-slate-200 bg-white p-8 soft-shadow flex flex-col justify-between hover:border-indigo-300 transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700">
                      <s.icon className="h-6 w-6" />
                    </span>
                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700">
                      {s.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-xl font-bold text-slate-900 mb-2 leading-snug">{s.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-6">{s.desc}</p>
                  
                  <div className="space-y-2.5 border-t border-slate-100 pt-5">
                    {s.points.map((pt, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {/* 3-Stage Evolution Model */}
        <div className="mt-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="font-display text-2xl font-bold text-slate-900">
              {isHi ? "व्यावसायिक मॉडल का चरणबद्ध विकास" : "Three-Stage Evolutionary Roadmap"}
            </h3>
            <p className="mt-2 text-sm text-slate-600">
              {isHi ? "वर्तमान प्रोटोटाइप से लेकर पायलट और दीर्घकालिक विस्तार तक की स्पष्ट दिशा।" : "Clear distinction between current demonstration, pilot model, and future scaling."}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {stages.map((st, i) => (
              <Reveal key={st.phase} delay={i * 90}>
                <div className="h-full rounded-2xl border border-slate-200 bg-white p-6 soft-shadow flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-mono font-bold text-slate-400">{st.phase}</span>
                      <span className={`text-xs font-bold px-2.5 py-0.5 rounded-full ${st.statusColor}`}>{st.status}</span>
                    </div>
                    <h4 className="font-display text-lg font-bold text-slate-900">{st.label}</h4>
                    <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">{st.desc}</p>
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
