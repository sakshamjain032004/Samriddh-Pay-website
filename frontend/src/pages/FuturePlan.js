import React from "react";
import { useNavigate } from "react-router-dom";
import { PageShell, PageHeader } from "@/components/PageShell";
import { Section, Reveal } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { CTASection } from "@/components/marketing/HomeSections";
import { 
  CheckCircle2, Clock, Sparkles, ArrowRight, ShieldCheck, 
  Layers, Smartphone, Store, ShieldAlert, Cpu, ShoppingBag, 
  Lock, Rocket, Target, Info
} from "lucide-react";

export default function FuturePlan() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const phases = [
    {
      num: 1,
      title: isHi ? "फेज 1: फाउंडेशन व डेटा आर्किटेक्चर" : "Phase 1: Foundation & Data Architecture",
      status: isHi ? "पूर्ण (Complete)" : "Complete",
      statusColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
      statusIcon: CheckCircle2,
      isComplete: true,
      isCurrent: false,
      tag: "FOUNDATION",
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
      title: isHi ? "फेज 2: पब्लिक वेबसाइट व ब्रांड पोजीशनिंग" : "Phase 2: Public Website & Positioning",
      status: isHi ? "वर्तमान (Current)" : "Current",
      statusColor: "bg-indigo-100 text-indigo-800 border-indigo-300 animate-pulse",
      statusIcon: Sparkles,
      isComplete: false,
      isCurrent: true,
      tag: "CURRENT EXECUTION",
      deliverables: isHi ? [
        "कृषि क्रेडिट व वाणिज्य इंफ्रास्ट्रक्चर के रूप में सुदृढ़ स्थिति",
        "बंद-लूप मॉडल व 6-चरणीय प्रक्रिया का स्पष्ट प्रस्तुतीकरण",
        "काल्पनिक दावों का उन्मूलन व डेटा अनुशासन प्रकटीकरण",
        "द्विभाषी (हिंदी/अंग्रेजी) संपूर्ण अनुभव व निवेशक तैयारी"
      ] : [
        "Repositioned as Agri-Credit & Commerce technology infrastructure",
        "Clear 6-step closed-loop journey and 4 core value pillars",
        "Data discipline: removal of unverified metrics and transparent pilot baselines",
        "Comprehensive bilingual (Hindi & English) public pages & investor readiness"
      ]
    },
    {
      num: 3,
      title: isHi ? "फेज 3: किसान पोर्टल 2.0 (Farmer 2.0)" : "Phase 3: Farmer 2.0",
      status: isHi ? "नियोजित (Planned)" : "Planned",
      statusColor: "bg-slate-100 text-slate-700 border-slate-300",
      statusIcon: Clock,
      isComplete: false,
      isCurrent: false,
      tag: "PLANNED",
      deliverables: isHi ? [
        "अत्यंत सरल, ग्रामीण-अनुकूल मोबाइल इंटरफेस (UI/UX)",
        "आवाज-आधारित सहायता (Vernacular Voice Guidance) विस्तार",
        "भूमि व फसल विवरण प्रबंधन और रसीद व्यूअर"
      ] : [
        "Highly intuitive mobile UI designed for low-literacy rural adoption",
        "Expanded vernacular voice assistance and auditory confirmations",
        "Land record integration and transparent digital receipt viewer"
      ]
    },
    {
      num: 4,
      title: isHi ? "फेज 4: मर्चेंट पोर्टल 2.0 (Merchant 2.0)" : "Phase 4: Merchant 2.0",
      status: isHi ? "नियोजित (Planned)" : "Planned",
      statusColor: "bg-slate-100 text-slate-700 border-slate-300",
      statusIcon: Clock,
      isComplete: false,
      isCurrent: false,
      tag: "PLANNED",
      deliverables: isHi ? [
        "कृषि सेवा केंद्र डिजिटल पॉइंट-ऑफ-सेल (POS) बिलिंग कंसोल",
        "उर्वरक/कीटनाशक सरकारी लाइसेंस सत्यापन वर्कफ़्लो",
        "ग्राहक बहीखाता (Customer Ledger) और नियोजित डायरेक्ट सेटलमेंट मॉनिटर"
      ] : [
        "Krishi Seva Kendra specialized digital POS billing interface",
        "Fertilizer & agro-chemical license verification workflow",
        "Digital customer ledger and planned direct settlement monitor"
      ]
    },
    {
      num: 5,
      title: isHi ? "फेज 5: एडमिन ऑपरेशंस कंसोल" : "Phase 5: Admin Operations Console",
      status: isHi ? "नियोजित (Planned)" : "Planned",
      statusColor: "bg-slate-100 text-slate-700 border-slate-300",
      statusIcon: Clock,
      isComplete: false,
      isCurrent: false,
      tag: "PLANNED",
      deliverables: isHi ? [
        "मर्चेंट ऑनबोर्डिंग अनुमोदन कतार व भौतिक सत्यापन",
        "सिस्टम-स्तरीय ऑडिट ट्रांजैक्शन लॉग्स और सुरक्षा अलर्ट",
        "जिलेवार पायलट प्रदर्शन टेलीमेट्री और पोर्टफोलियो दृश्यता"
      ] : [
        "Merchant verification and physical KYC approval queue",
        "System-wide auditable transaction trail and security incident alerts",
        "District-wise pilot operations telemetry and performance console"
      ]
    },
    {
      num: 6,
      title: isHi ? "फेज 6: क्रेडिट व लेनदेन आर्किटेक्चर" : "Phase 6: Credit & Transaction Architecture",
      status: isHi ? "नियोजित (Planned)" : "Planned",
      statusColor: "bg-slate-100 text-slate-700 border-slate-300",
      statusIcon: Clock,
      isComplete: false,
      isCurrent: false,
      tag: "PLANNED",
      deliverables: isHi ? [
        "विनियमित ऋणदाता अंडरराइटिंग एपीआई (Lender Adapter Integration)",
        "गतिशील क्रेडिट सीमा और फसल मौसमी चक्र एल्गोरिदम",
        "डिजिटल लेंडिंग सिद्धांतों के अनुरूप रिपोर्टिंग मॉड्यूल"
      ] : [
        "Regulated lending partner underwriting API adapter integration",
        "Dynamic credit limit modeling based on crop economics",
        "Digital lending guidelines alignment and key fact statement (KFS) generation"
      ]
    },
    {
      num: 7,
      title: isHi ? "फेज 7: ऑर्डर, बंद-लूप वाणिज्य व सेटलमेंट" : "Phase 7: Orders, Closed-Loop Commerce & Settlement",
      status: isHi ? "नियोजित (Planned)" : "Planned",
      statusColor: "bg-slate-100 text-slate-700 border-slate-300",
      statusIcon: Clock,
      isComplete: false,
      isCurrent: false,
      tag: "PLANNED",
      deliverables: isHi ? [
        "स्मार्ट इनवॉइस जनरेशन व आइटम-वार इनपुट सत्यापन",
        "दोहरी प्रमाणीकरण सुरक्षा (OTP Authorization Rail)",
        "विनियमित पेमेंट गेटवे / नोडल एस्क्रो सेटलमेंट निष्पादन"
      ] : [
        "Smart invoice generation with itemized agricultural input validation",
        "Dual-party OTP transaction authorization and geo-fence matching",
        "Regulated payment gateway / nodal escrow settlement execution"
      ]
    },
    {
      num: 8,
      title: isHi ? "फेज 8: सुरक्षा, अनुपालन व स्वचालित परीक्षण" : "Phase 8: Security & Automated Testing",
      status: isHi ? "नियोजित (Planned)" : "Planned",
      statusColor: "bg-slate-100 text-slate-700 border-slate-300",
      statusIcon: Clock,
      isComplete: false,
      isCurrent: false,
      tag: "PLANNED",
      deliverables: isHi ? [
        "तृतीय-पक्ष सर्ट-इन (CERT-In) सुरक्षा ऑडिट व पेनेट्रेशन टेस्टिंग",
        "एंड-टू-एंड ऑटोमेटेड रिग्रेशन टेस्ट सूट (100+ टेस्ट केस)",
        "डेटा एन्क्रिप्शन, की-रोटेशन और आपदा रिकवरी प्रोटोकॉल"
      ] : [
        "Third-party cybersecurity audit & penetration testing (CERT-In standard)",
        "Comprehensive end-to-end automated regression suite (100+ test cases)",
        "Data-at-rest encryption, key rotation, and automated failover recovery"
      ]
    },
    {
      num: 9,
      title: isHi ? "फेज 9: पायलट व प्रदर्शन तैयारी" : "Phase 9: Pilot & Demonstration Preparation",
      status: isHi ? "नियोजित (Planned)" : "Planned",
      statusColor: "bg-slate-100 text-slate-700 border-slate-300",
      statusIcon: Clock,
      isComplete: false,
      isCurrent: false,
      tag: "PLANNED",
      deliverables: isHi ? [
        "उत्तर प्रदेश के लक्षित जिलों में 100+ कृषि सेवा केंद्रों पर ऑन-ग्राउंड पायलट",
        "स्टार्टअप नीति मूल्यांकनकर्ताओं व एनबीएफसी पार्टनर्स हेतु लाइव डेमो कंसोल",
        "पायलट परिणाम, पुनर्भुगतान दर और एनपीए टेलीमेट्री रिपोर्टिंग"
      ] : [
        "On-ground field pilot across 100+ Krishi Seva Kendras in target UP districts",
        "Live pilot demonstration console for StartInUP evaluators and lender partners",
        "Empirical field impact report: repayment rates, turnaround time, and NPA metrics"
      ]
    }
  ];

  return (
    <PageShell>
      <PageHeader 
        eyebrow={isHi ? "मास्टर रोडमैप" : "Master Architecture Roadmap"} 
        title={isHi ? "समृद्ध पे 2.0: 9-फेज निष्पादन योजना" : "The 9-Phase Master Execution Plan"} 
        subtitle={isHi 
          ? "प्रोटोटाइप से लेकर पायलट-तैयार एग्रीटेक इंफ्रास्ट्रक्चर तक की अनुशासित और पारदर्शी इंजीनियरिंग यात्रा।" 
          : "A disciplined, step-by-step product engineering roadmap designed for institutional scalability and regulatory compliance."} 
      />

      {/* Roadmap Discipline Strip */}
      <section className="bg-slate-50 border-b border-slate-200 py-4 text-xs text-slate-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-2">
            <Info className="h-4 w-4 text-indigo-600 shrink-0" />
            <span>
              <strong>{isHi ? "रोडमैप अनुशासन:" : "Roadmap Integrity:"}</strong>{" "}
              {isHi 
                ? "फेज 1 आधिकारिक रूप से पूर्ण व सत्यापित है। फेज 2 वर्तमान में प्रगति पर है। आगामी फेज (3 से 9) योजनाबद्ध हैं और इन्हें समय से पूर्व पूर्ण नहीं दर्शाया गया है।" 
                : "Phase 1 is verified and complete. Phase 2 is the active phase. Future phases (3 to 9) are planned and not falsely marked complete."}
            </span>
          </div>
          <div className="flex items-center gap-3 font-semibold text-xs">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span> {isHi ? "फेज 1: पूर्ण" : "Phase 1: Complete"}</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-indigo-600 animate-ping"></span> {isHi ? "फेज 2: वर्तमान" : "Phase 2: Current"}</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-slate-300"></span> {isHi ? "फेज 3-9: नियोजित" : "Phase 3-9: Planned"}</span>
          </div>
        </div>
      </section>

      {/* 9 Phases Timeline */}
      <Section>
        <div className="space-y-6 max-w-5xl mx-auto">
          {phases.map((p, idx) => (
            <Reveal key={p.num} delay={idx * 50}>
              <div className={`rounded-3xl border p-6 sm:p-8 transition-all ${
                p.isComplete ? "bg-white border-emerald-200 shadow-sm" :
                p.isCurrent ? "bg-indigo-50/40 border-indigo-300 shadow-md ring-2 ring-indigo-500/20" :
                "bg-white border-slate-200/80 shadow-sm opacity-90"
              }`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl font-display font-bold text-sm ${
                      p.isComplete ? "bg-emerald-100 text-emerald-800" :
                      p.isCurrent ? "bg-indigo-600 text-white shadow-md shadow-indigo-200" :
                      "bg-slate-100 text-slate-600"
                    }`}>
                      0{p.num}
                    </span>
                    <div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 leading-snug">
                        {p.title}
                      </h3>
                    </div>
                  </div>

                  <span className={`inline-flex items-center self-start sm:self-auto gap-1.5 rounded-full px-3 py-1 text-xs font-bold border ${p.statusColor}`}>
                    <p.statusIcon className="h-3.5 w-3.5" />
                    {p.status}
                  </span>
                </div>

                <div className="mt-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
                    {isHi ? "प्रमुख डिलिवरेबल्स व तकनीकी लक्ष्य:" : "Key Technical Deliverables:"}
                  </p>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {p.deliverables.map((d, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                        <CheckCircle2 className={`h-4 w-4 shrink-0 mt-0.5 ${
                          p.isComplete ? "text-emerald-600" :
                          p.isCurrent ? "text-indigo-600" :
                          "text-slate-400"
                        }`} />
                        <span>{d}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <CTASection />
    </PageShell>
  );
}
