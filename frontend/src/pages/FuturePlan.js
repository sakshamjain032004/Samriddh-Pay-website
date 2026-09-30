import React from "react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { Section, Reveal } from "@/components/ui-bits";
import { useLanguage } from "@/context/LanguageContext";
import { CTASection } from "@/components/marketing/HomeSections";
import { 
  CheckCircle2, Clock, Sparkles, ShieldCheck, 
  Info, Check, CircleDot, Circle
} from "lucide-react";

export default function FuturePlan() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const phases = [
    {
      num: 1,
      title: isHi ? "फेज 1: फाउंडेशन व कोर इंफ्रास्ट्रक्चर" : "Phase 1: Foundation & Core Infrastructure",
      status: isHi ? "पूर्ण" : "Complete",
      statusType: "complete",
      description: isHi
        ? "मूल बैकएंड आर्किटेक्चर, रोल-आधारित एक्सेस कंट्रोल, डोमेन मॉडल, ऑडिट इंफ्रास्ट्रक्चर और आधारभूत API।"
        : "Core backend architecture, role-based access control, domain models, audit infrastructure and foundational APIs.",
      deliverables: isHi ? [
        "मॉड्यूलर फास्टएपीआई (FastAPI) सर्विस लेयर और आरबीएसी (RBAC)",
        "15 पूर्ण डोमेन मॉडल (किसान, व्यापारी, क्रेडिट, इनवॉइस, ऑडिट)",
        "रेसिलिएंट डेटाबेस प्रॉक्सी और ऑटोमेटेड टेस्ट सूट (25/25 पास)",
        "द्विभाषी प्रमाणीकरण व सुरक्षित क्रेडेंशियल प्रिजर्वेशन"
      ] : [
        "Modular FastAPI service architecture with strict RBAC",
        "15 structured domain models across farmers, merchants, credit, and invoices",
        "Resilient MongoDB proxy and automated test suite (25/25 tests passing)",
        "Bilingual authentication preservation and role separation"
      ]
    },
    {
      num: 2,
      title: isHi ? "फेज 2: पब्लिक प्लेटफॉर्म व किसान सेवाएं" : "Phase 2: Public Platform & Farmer Services",
      status: isHi ? "पूर्ण" : "Complete",
      statusType: "complete",
      description: isHi
        ? "पब्लिक वेबसाइट, द्विभाषी प्रोडक्ट पोजीशनिंग, किसान सेवाएं, मिट्टी जांच वर्कफ़्लो और प्लेटफ़ॉर्म यात्रा।"
        : "Public website, bilingual product positioning, farmer-facing services, soil testing workflow and platform journey.",
      deliverables: isHi ? [
        "पब्लिक वेबसाइट, रिस्पॉन्सिव लेआउट और द्विभाषी (हिंदी/अंग्रेजी) पोजीशनिंग",
        "बंद-लूप कृषि क्रेडिट व वाणिज्य तकनीक मॉडल का स्पष्ट प्रस्तुतीकरण",
        "मिट्टी जांच वर्कफ़्लो, क्रेडिट पात्रता पूर्वावलोकन और प्लेटफ़ॉर्म यात्रा",
        "ज़मीनी दावों का अनुशासन, पायलट मीट्रिक्स ढांचा और पारदर्शी अस्वीकरण"
      ] : [
        "Public website, responsive layouts, and bilingual (Hindi & English) positioning",
        "Closed-loop agri-credit & commerce technology model presentation",
        "Soil testing workflow, credit eligibility preview, and platform journey",
        "Grounded claims discipline, pilot metrics framework, and transparent disclaimers"
      ]
    },
    {
      num: 3,
      title: isHi ? "फेज 3: किसान पोर्टल 2.0 (Farmer 2.0)" : "Phase 3: Farmer 2.0",
      status: isHi ? "पूर्ण" : "Complete",
      statusType: "complete",
      description: isHi
        ? "किसान प्रोफ़ाइल, KYC डेमो, भूमि व खसरा विवरण, फसल प्रोफ़ाइल, मिट्टी स्वास्थ्य, कृषि आवश्यकताएं, सांकेतिक मूल्यांकन और आवेदन ट्रैकिंग।"
        : "Farmer profile, KYC demo, land and Khasra records, crop profile, soil health, farm needs, indicative assessment and application tracking.",
      deliverables: isHi ? [
        "संपूर्ण किसान प्रोफ़ाइल, भूमि रिकॉर्ड और खसरा विवरण प्रबंधन",
        "आधार, पैन और भू-अभिलेख के साथ डेमो KYC सिमुलेशन",
        "फसल प्रोफ़ाइल, मिट्टी स्वास्थ्य ट्रैकिंग और कृषि इनपुट आवश्यकताएं",
        "सांकेतिक क्रेडिट मूल्यांकन और रीयल-टाइम आवेदन स्थिति ट्रैकिंग"
      ] : [
        "Comprehensive farmer profile, land records, and Khasra details",
        "Demo KYC simulation with Aadhaar, PAN, and land passbook flow",
        "Crop profile, soil health tracking, and agricultural input needs",
        "Indicative credit assessment and real-time application status tracking"
      ]
    },
    {
      num: 4,
      title: isHi ? "फेज 4: मर्चेंट पोर्टल 2.0 (Merchant 2.0)" : "Phase 4: Merchant 2.0",
      status: isHi ? "नवीनतम लागू" : "Latest Implemented",
      secondaryBadge: isHi ? "प्रोटोटाइप उत्पाद दायरा" : "Current Product Scope",
      statusType: "latest",
      description: isHi
        ? "मर्चेंट प्रोफ़ाइल, दुकान सेटअप, डेमो KYC, प्रोडक्ट कैटलॉग, इन्वेंटरी, किसान अनुरोध, कोटेशन वर्कफ़्लो, नोटिफिकेशन और पायलट मिलान।"
        : "Merchant profile, shop setup, demo KYC, product catalog, inventory, farmer requests, quotation workflow, notifications and pilot matching.",
      deliverables: isHi ? [
        "मर्चेंट प्रोफ़ाइल, कृषि सेवा केंद्र दुकान सेटअप और व्यावसायिक विवरण",
        "जीएसटी और उर्वरक/कीटनाशक लाइसेंस के साथ मर्चेंट डेमो KYC",
        "संपूर्ण कृषि उत्पाद कैटलॉग और इन्वेंटरी प्रबंधन प्रणाली",
        "किसान अनुरोध इनबॉक्स, कोटेशन बिल्डर वर्कफ़्लो और अलर्ट नोटिफिकेशन"
      ] : [
        "Merchant profile, Krishi Seva Kendra shop setup, and business details",
        "Specialized merchant demo KYC with GSTIN and fertilizer license flows",
        "Complete agricultural product catalog and inventory management",
        "Farmer requests inbox, quotation builder workflow, and notifications"
      ]
    },
    {
      num: 5,
      title: isHi ? "फेज 5: विनियमित ऋण साझेदार इंटीग्रेशन" : "Phase 5: Regulated Lending Partner Integration",
      status: isHi ? "नियोजित" : "Planned",
      statusType: "planned",
      description: isHi
        ? "भाग लेने वाले विनियमित ऋण साझेदारों के लिए भविष्य की इंटीग्रेशन परत, साझेदार की तैयारी और लागू आवश्यकताओं के अधीन।"
        : "Future integration layer for participating regulated lending partners, subject to partner readiness and applicable requirements.",
      deliverables: isHi ? [
        "भाग लेने वाले विनियमित ऋणदाता एडाप्टर इंटीग्रेशन लेयर",
        "नीति-अनुरूप अंडरराइटिंग डेटा पेलोड और मुख्य तथ्य विवरण (KFS) जनरेशन",
        "साझेदार की तैयारी और लागू विनियामक दिशा-निर्देशों के अधीन"
      ] : [
        "Participating regulated lender adapter integration layer",
        "Policy-aligned underwriting data payload and Key Fact Statement (KFS) generation",
        "Subject to partner readiness and applicable regulatory guidelines"
      ]
    },
    {
      num: 6,
      title: isHi ? "फेज 6: प्रोडक्शन KYC व क्रेडिट इंफ्रास्ट्रक्चर" : "Phase 6: Production KYC & Credit Infrastructure",
      status: isHi ? "नियोजित" : "Planned",
      statusType: "planned",
      description: isHi
        ? "उपयुक्त प्रदाता और विनियमित साझेदार इंटीग्रेशन के अधीन भविष्य का प्रोडक्शन-ग्रेड पहचान, सत्यापन और क्रेडिट इंफ्रास्ट्रक्चर।"
        : "Future production-grade identity, verification and credit infrastructure subject to appropriate provider and regulated-partner integration.",
      deliverables: isHi ? [
        "विनियमित साझेदारों के माध्यम से प्रोडक्शन-ग्रेड पहचान सत्यापन इंफ्रास्ट्रक्चर",
        "एकीकृत क्रेडिट ब्यूरो डेटा रिट्रीवल एडाप्टर्स",
        "उपयुक्त प्रदाता साझेदारियों और वैधानिक अनुमोदियों के अधीन"
      ] : [
        "Production-grade identity verification infrastructure via regulated partners",
        "Integrated credit bureau data retrieval adapters",
        "Subject to appropriate provider partnerships and statutory approvals"
      ]
    },
    {
      num: 7,
      title: isHi ? "फेज 7: ऑर्डर, बंद-लूप वाणिज्य व सेटलमेंट" : "Phase 7: Orders, Closed-Loop Commerce & Settlement",
      status: isHi ? "नियोजित" : "Planned",
      statusType: "planned",
      description: isHi
        ? "भविष्य के ऑर्डर, स्मार्ट इनवॉइस और विनियमित सेटलमेंट वर्कफ़्लो, आवश्यक इंटीग्रेशन के अधीन।"
        : "Future order, smart invoicing and regulated settlement workflows, subject to appropriate integrations.",
      deliverables: isHi ? [
        "आइटम-वार कृषि इनपुट सत्यापन के साथ स्मार्ट डिजिटल इनवॉइसिंग",
        "दोहरी-पक्षीय प्रमाणीकरण सुरक्षा रेल और सुरक्षित डिलीवरी पुष्टि",
        "विनियमित पेमेंट गेटवे और एस्क्रो सेटलमेंट वर्कफ़्लो"
      ] : [
        "Smart digital invoice generation with itemized agri-input validation",
        "Dual-party authorization rail and secure delivery confirmation",
        "Regulated payment gateway and escrow settlement workflows"
      ]
    },
    {
      num: 8,
      title: isHi ? "फेज 8: सुरक्षा, अनुपालन व स्वचालित परीक्षण" : "Phase 8: Security, Compliance & Automated Testing",
      status: isHi ? "नियोजित" : "Planned",
      statusType: "planned",
      description: isHi
        ? "विस्तारित सुरक्षा आश्वासन, अनुपालन प्रक्रियाएं और प्रोडक्शन-ग्रेड ऑटोमेटेड टेस्टिंग।"
        : "Expanded security assurance, compliance processes and production-grade automated testing.",
      deliverables: isHi ? [
        "व्यापक तृतीय-पक्ष सुरक्षा आश्वासन और पेनेट्रेशन टेस्टिंग",
        "सभी महत्वपूर्ण व्यावसायिक प्रवाहों पर एंड-टू-एंड ऑटोमेटेड टेस्ट सूट",
        "डेटा सुरक्षा, कुंजी प्रबंधन प्रोटोकॉल और सिस्टम अनुपालन"
      ] : [
        "Comprehensive third-party security assurance and penetration testing",
        "End-to-end automated test suite across all critical business flows",
        "Data protection, key management protocols, and system compliance"
      ]
    },
    {
      num: 9,
      title: isHi ? "फेज 9: पायलट व बड़े पैमाने की तैयारी" : "Phase 9: Pilot & Scale Preparation",
      status: isHi ? "नियोजित" : "Planned",
      statusType: "planned",
      description: isHi
        ? "संरचित फील्ड-पायलट तैयारी, मापन फ्रेमवर्क और जिम्मेदार विस्तार की योजना।"
        : "Structured field-pilot preparation, measurement frameworks and responsible expansion planning.",
      deliverables: isHi ? [
        "उत्तर प्रदेश के लक्षित जिलों में चयनित कृषि सेवा केंद्रों पर संरचित फील्ड-पायलट",
        "वस्तुनिष्ठ मूल्यांकन ढांचा: टर्नअराउंड समय, मर्चेंट अंगीकरण और पुनर्भुगतान",
        "ज़मीनी निष्कर्षों के आधार पर चरणबद्ध विस्तार की योजना"
      ] : [
        "Structured field pilot across selected Krishi Seva Kendras in target UP districts",
        "Objective evaluation framework: turnaround time, merchant adoption, and repayment",
        "Phased expansion planning based on empirical field findings"
      ]
    }
  ];

  return (
    <PageShell>
      <PageHeader 
        eyebrow={isHi ? "प्रोडक्ट रोडमैप" : "Product Roadmap"} 
        title={isHi ? "समृद्ध पे प्रोडक्ट रोडमैप" : "Samriddh Pay Product Roadmap"} 
        subtitle={isHi 
          ? "मूल डिजिटल इंफ्रास्ट्रक्चर से जुड़े हुए कृषि वाणिज्य और वित्तीय तकनीक इकोसिस्टम तक।" 
          : "From foundational infrastructure to a connected agricultural commerce and financial technology ecosystem."} 
      />

      {/* Roadmap Discipline & Integrity Strip */}
      <section className="bg-slate-50 border-y border-slate-200/80 py-4 text-xs text-slate-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-2 max-w-3xl">
            <Info className="h-4 w-4 text-indigo-600 shrink-0 mt-0.5" />
            <span className="leading-relaxed">
              <strong className="text-slate-800">{isHi ? "रोडमैप स्पष्टता व अनुशासन:" : "Roadmap Integrity Notice:"}</strong>{" "}
              {isHi 
                ? "फेज 1 से 4 वर्तमान लागू प्रोटोटाइप के दायरे को दर्शाते हैं। फेज 5 से 9 भविष्य की नियोजित प्रोडक्ट दिशा को दर्शाते हैं और अभी लागू नहीं किए गए हैं।" 
                : "Phases 1 to 4 represent the current implemented prototype scope. Phases 5 to 9 represent planned future product direction and have not been implemented yet."}
            </span>
          </div>

          {/* Compact Legend */}
          <div className="flex items-center gap-4 text-xs font-semibold shrink-0 bg-white px-3.5 py-1.5 rounded-full border border-slate-200/90 shadow-2xs">
            <span className="text-slate-500 font-medium">{isHi ? "रोडमैप स्थिति:" : "Roadmap Status:"}</span>
            <span className="flex items-center gap-1.5 text-emerald-700">
              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
              <span>{isHi ? "पूर्ण (1-3)" : "Complete (1-3)"}</span>
            </span>
            <span className="flex items-center gap-1.5 text-indigo-700">
              <CircleDot className="h-3.5 w-3.5 text-indigo-600" />
              <span>{isHi ? "नवीनतम लागू (4)" : "Latest Implemented (4)"}</span>
            </span>
            <span className="flex items-center gap-1.5 text-slate-500">
              <Circle className="h-3 w-3 text-slate-400" />
              <span>{isHi ? "नियोजित (5-9)" : "Planned (5-9)"}</span>
            </span>
          </div>
        </div>
      </section>

      {/* 9 Phases Master Roadmap Timeline */}
      <Section className="py-12 sm:py-16">
        <div className="space-y-6 max-w-5xl mx-auto">
          {phases.map((p, idx) => {
            const isComplete = p.statusType === "complete";
            const isLatest = p.statusType === "latest";
            const isPlanned = p.statusType === "planned";

            return (
              <Reveal key={p.num} delay={idx * 40}>
                <div 
                  data-testid={`roadmap-phase-${p.num}`}
                  className={`rounded-3xl border transition-all duration-200 p-6 sm:p-8 ${
                    isLatest 
                      ? "bg-gradient-to-br from-indigo-50/70 via-white to-indigo-50/30 border-indigo-300 shadow-lg ring-2 ring-indigo-500/25 relative"
                      : isComplete
                      ? "bg-white border-emerald-200/90 shadow-sm hover:shadow-md"
                      : "bg-slate-50/60 border-slate-200/80 shadow-2xs opacity-90 hover:opacity-100"
                  }`}
                >
                  {/* Top Phase Header Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                    <div className="flex items-center gap-3.5">
                      <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl font-display font-black text-sm tracking-tight ${
                        isLatest 
                          ? "bg-indigo-600 text-white shadow-md shadow-indigo-200" 
                          : isComplete
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-slate-100 text-slate-500"
                      }`}>
                        0{p.num}
                      </span>
                      <div>
                        <div className="flex items-center flex-wrap gap-2">
                          <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                            {p.title}
                          </h3>
                          {p.secondaryBadge && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-100/80 px-2.5 py-0.5 text-[11px] font-bold text-indigo-800 border border-indigo-200">
                              <Sparkles className="h-3 w-3 text-indigo-600" />
                              {p.secondaryBadge}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Status Badge */}
                    <div className="self-start sm:self-auto shrink-0">
                      {isLatest ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-600 px-3.5 py-1 text-xs font-bold text-white shadow-sm border border-indigo-700">
                          <CircleDot className="h-3.5 w-3.5 text-indigo-200" />
                          {p.status}
                        </span>
                      ) : isComplete ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 border border-emerald-200">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                          {p.status}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 border border-slate-200">
                          <Clock className="h-3.5 w-3.5 text-slate-400" />
                          {p.status}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Summary Description */}
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 font-medium">
                    {p.description}
                  </p>

                  {/* Key Technical Deliverables */}
                  <div className="mt-5 pt-4 border-t border-slate-100/90">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-3">
                      {isHi ? "प्रमुख डिलिवरेबल्स व तकनीकी लक्ष्य:" : "Key Technical Deliverables:"}
                    </p>
                    <div className="grid gap-2.5 sm:grid-cols-2">
                      {p.deliverables.map((d, i) => (
                        <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                          <CheckCircle2 className={`h-4 w-4 shrink-0 mt-0.5 ${
                            isLatest ? "text-indigo-600" :
                            isComplete ? "text-emerald-600" :
                            "text-slate-300"
                          }`} />
                          <span className={isPlanned ? "text-slate-500" : "text-slate-800"}>{d}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </Section>

      <CTASection />
    </PageShell>
  );
}
