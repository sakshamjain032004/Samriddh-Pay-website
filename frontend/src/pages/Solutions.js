import React from "react";
import { useNavigate } from "react-router-dom";
import { PageShell, PageHeader } from "@/components/PageShell";
import { Section, Reveal } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { CTASection } from "@/components/marketing/HomeSections";
import { 
  Wheat, Store, Building2, Users2, CheckCircle2, XCircle, 
  ArrowRight, ShieldCheck, HeartHandshake, HelpCircle
} from "lucide-react";

export default function Solutions() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const stakeholders = [
    {
      id: "farmers",
      icon: Wheat,
      title: isHi ? "किसानों के लिए (For Farmers)" : "For Smallholder Farmers",
      subtitle: isHi ? "बुवाई के समय समयबद्ध व पारदर्शी वित्तीय सहायता" : "Timely, fair financing during critical sowing seasons",
      question: isHi ? "समृद्ध पे मेरे लिए क्या समस्या हल करता है?" : "What problem does Samriddh Pay solve for me?",
      problemList: isHi ? [
        "अनौपचारिक साहूकारों की अत्यधिक ब्याज दरों का भारी कर्जजाल।",
        "बैंक शाखाओं के हफ्तों चलने वाले चक्कर और कागजी औपचारिकताएं।",
        "बुवाई के सही समय पर नकदी न होने से फसल चक्र में देरी व कम पैदावार।"
      ] : [
        "Informal agricultural credit carrying high borrowing costs from local moneylenders.",
        "Weeks of paperwork delays at bank branches during narrow sowing windows.",
        "Inability to purchase quality seeds and fertilizers on time, hurting yields."
      ],
      solutionList: isHi ? [
        "भूमि व फसल चक्र के आधार पर डिजिटल सांकेतिक पात्रता मूल्यांकन।",
        "नजदीकी सत्यापित कृषि सेवा केंद्र पर प्रमाणित खाद-बीज की सुरक्षित खरीद।",
        "फसल कटाई के बाद आसान और पारदर्शी पुनर्भुगतान की सुविधा।"
      ] : [
        "Indicative credit eligibility discovery based on land and crop season.",
        "Reliable access to authentic inputs at verified Krishi Seva Kendras.",
        "Harvest-linked, transparent repayment schedules with zero hidden charges."
      ],
      ctaText: isHi ? "अपनी पात्रता जांचें" : "Check Eligibility",
      ctaTo: "/check-eligibility"
    },
    {
      id: "merchants",
      icon: Store,
      title: isHi ? "खाद-बीज विक्रेताओं के लिए (For Retail Merchants)" : "For Krishi Seva Kendras & Merchants",
      subtitle: isHi ? "उधारी जोखिम में कमी और कार्यशील पूंजी का स्पष्ट चक्र" : "Reduce informal credit risk and improve working capital",
      question: isHi ? "समृद्ध पे मेरी दुकान के लिए क्या लाभ पहुंचाता है?" : "What problem does Samriddh Pay solve for my shop?",
      problemList: isHi ? [
        "किसानों को अनौपचारिक उधारी देने पर पूंजी का महीनों तक अटकना।",
        "उधारी न चुकाए जाने या विवाद होने पर दुकानदार द्वारा स्वयं नुकसान उठाना।",
        "सीमित कार्यशील पूंजी के कारण सीजन में नई इन्वेंट्री खरीदने में असमर्थता।"
      ] : [
        "Unsecured informal ledger ('udhaari') freezes working capital for months.",
        "Merchants absorb informal debt defaults from their own retail margins.",
        "Trapped working capital prevents purchasing fresh inventory during peak season."
      ],
      solutionList: isHi ? [
        "किसानों को क्रेडिट पर स्मार्ट इनवॉइस बिलिंग; उधारी जोखिम में कमी।",
        "प्रत्येक अधिकृत बिक्री का नियोजित प्रत्यक्ष बैंक सेटलमेंट।",
        "डिजिटल खाता बही और पायलट केपीआई: मर्चेंट लेनदेन में वृद्धि।"
      ] : [
        "Smart invoice checkout designed to reduce merchant credit exposure through regulated lending flow.",
        "Planned direct merchant settlement directly into the verified bank account, subject to partner rails.",
        "Itemized digital billing and pilot KPI: merchant transaction growth."
      ],
      ctaText: isHi ? "मर्चेंट ऑनबोर्डिंग विवरण" : "Merchant Onboarding",
      ctaTo: "/merchant/login"
    },
    {
      id: "lenders",
      icon: Building2,
      title: isHi ? "विनियमित वित्तीय संस्थानों के लिए (For Lending Partners)" : "For Regulated Lending Partners",
      subtitle: isHi ? "संरचित अंतिम-उपयोग नियंत्रण और एनपीए जोखिम प्रबंधन" : "Structured end-use controls and institutional risk management",
      question: isHi ? "समृद्ध पे बैंक या एनबीएफसी के लिए क्यों अनिवार्य है?" : "What problem does Samriddh Pay solve for lenders?",
      problemList: isHi ? [
        "ग्रामीण नकद ऋणों में अनियंत्रित नकदी का गैर-कृषि उपभोग में रिसाव।",
        "दूरदराज के ग्रामीण क्षेत्रों में उच्च परिचालन व ग्राहक अधिग्रहण लागत।",
        "फसल कटाई पर ऋण वसूली में पारदर्शिता और डेटा की भारी कमी।"
      ] : [
        "High cash diversion: unmonitored cash credit can divert into non-farm consumption.",
        "Prohibitive last-mile operational and physical underwriting costs in rural areas.",
        "Lack of granular, auditable transaction and repayment telemetry."
      ],
      solutionList: isHi ? [
        "बंद-लूप स्मार्ट इनवॉइस: पैसा केवल सत्यापित कृषि इनपुट पर संरेखित होता है।",
        "जियो-टैग्ड मर्चेंट नेटवर्क और दोहरी सहमति सुरक्षा (Dual-Party OTP)।",
        "डिजिटल लेंडिंग सिद्धांतों के अनुरूप ऑडिट योग्य लॉग्स; पायलट केपीआई: पोर्टफोलियो गुणवत्ता।"
      ] : [
        "Closed-loop invoicing is designed to channel funds exclusively to authorized farm inputs.",
        "Geo-fenced merchant verification and dual-party authorization shield against fraud.",
        "Auditable transaction logs and pilot KPI: portfolio quality measured after field deployment."
      ],
      ctaText: isHi ? "लेंडर पार्टनरशिप चर्चा" : "Lender Partnership",
      ctaTo: "/contact"
    },
    {
      id: "fpo",
      icon: Users2,
      title: isHi ? "कृषि संगठनों व एफपीओ के लिए (For FPOs & Ecosystem)" : "For FPOs & Agricultural Ecosystems",
      subtitle: isHi ? "सदस्य किसानों का वित्तीय सशक्तीकरण और सामूहिक इनपुट आपूर्ति" : "Collective input procurement and member credit empowerment",
      question: isHi ? "समृद्ध पे एफपीओ व कृषि उद्यमों की कैसे मदद करता है?" : "What problem does Samriddh Pay solve for FPOs?",
      problemList: isHi ? [
        "किसान सदस्यों के पास सामूहिक खरीद के समय पर्याप्त नकदी का अभाव।",
        "अलग-अलग सदस्यों के इनपुट उपयोग और भुगतान का जटिल मैन्युअल हिसाब।",
        "वित्तीय संस्थानों द्वारा छोटे एफपीओ को क्रेडिट देने में संकोच।"
      ] : [
        "Member farmers lack upfront seasonal cash during bulk procurement cycles.",
        "Manual recordkeeping of individual inputs and delayed member payments.",
        "Traditional banks hesitate to extend working lines to emerging FPOs."
      ],
      solutionList: isHi ? [
        "सदस्य स्तर पर व्यक्तिगत क्रेडिट सीमा जिससे सामूहिक खरीद आसान होती है।",
        "डिजिटल इनवॉइसिंग और वास्तविक समय में इनपुट वितरण का पारदर्शी डेटा।",
        "मजबूत डिजिटल वित्तीय इतिहास जिससे संस्थागत ऋणदाताओं से समर्थन आसान होता है।"
      ] : [
        "Member-level credit discovery facilitating smooth collective bulk ordering.",
        "Digital ledger providing real-time visibility into member input fulfillment.",
        "Verifiable transaction history enhancing FPO creditworthiness with lenders."
      ],
      ctaText: isHi ? "पार्टनर संपर्क करें" : "Partner With Us",
      ctaTo: "/contact"
    }
  ];

  return (
    <PageShell>
      <PageHeader 
        eyebrow={isHi ? "हितधारक समाधान" : "Stakeholder Solutions"} 
        title={isHi ? "प्रत्येक हितधारक की वास्तविक जमीनी समस्या का समाधान" : "Solving Real Agricultural Financing Friction"} 
        subtitle={isHi 
          ? "किसान, व्यापारी, वित्तीय संस्थान और एफपीओ — प्रत्येक के लिए स्पष्ट मूल्य और पारदर्शी परिणाम।" 
          : "Tailored value propositions engineered to eliminate cash leakage, protect working capital, and foster rural prosperity."} 
      />

      <Section>
        <div className="space-y-16">
          {stakeholders.map((s, idx) => (
            <Reveal key={s.id} delay={idx * 100}>
              <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 soft-shadow hover:border-indigo-200 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700 font-bold">
                      <s.icon className="h-7 w-7" />
                    </span>
                    <div>
                      <h2 className="font-display text-2xl font-bold text-slate-900">{s.title}</h2>
                      <p className="text-sm text-slate-500 mt-0.5">{s.subtitle}</p>
                    </div>
                  </div>
                  <Button 
                    onClick={() => navigate(s.ctaTo)} 
                    variant="outline"
                    className="self-start sm:self-auto border-indigo-200 text-indigo-700 hover:bg-indigo-50 font-semibold"
                  >
                    {s.ctaText} →
                  </Button>
                </div>

                <div className="mt-6 mb-6">
                  <span className="inline-flex items-center gap-1.5 text-xs uppercase font-bold tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                    <HelpCircle className="h-3.5 w-3.5" /> {s.question}
                  </span>
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                  {/* The Problem Column */}
                  <div className="rounded-2xl bg-rose-50/60 border border-rose-100 p-6">
                    <h3 className="font-display text-base font-bold text-rose-900 flex items-center gap-2 mb-4">
                      <XCircle className="h-5 w-5 text-rose-600 shrink-0" />
                      {isHi ? "पारंपरिक प्रणाली में समस्या (Before Samriddh Pay)" : "The Structural Friction (Before)"}
                    </h3>
                    <ul className="space-y-3">
                      {s.problemList.map((p, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                          <span className="h-1.5 w-1.5 rounded-full bg-rose-500 mt-2 shrink-0"></span>
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* The Samriddh Pay Solution Column */}
                  <div className="rounded-2xl bg-emerald-50/60 border border-emerald-100 p-6">
                    <h3 className="font-display text-base font-bold text-emerald-950 flex items-center gap-2 mb-4">
                      <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                      {isHi ? "समृद्ध पे का समाधान (With Samriddh Pay)" : "The Samriddh Pay Solution (After)"}
                    </h3>
                    <ul className="space-y-3">
                      {s.solutionList.map((sol, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
                          <span>{sol}</span>
                        </li>
                      ))}
                    </ul>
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
