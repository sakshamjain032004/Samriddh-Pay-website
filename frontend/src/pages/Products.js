import React from "react";
import { useNavigate } from "react-router-dom";
import { PageShell, PageHeader } from "@/components/PageShell";
import { Section, Reveal } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { CTASection } from "@/components/marketing/HomeSections";
import { 
  Wheat, Store, Building2, CheckCircle2, ShieldCheck, ArrowRight,
  ReceiptText, Wallet, Smartphone, LineChart, FileText, Database,
  Cpu, Lock, Activity, Sparkles
} from "lucide-react";

export default function Products() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const suites = [
    {
      id: "farmer",
      title: isHi ? "किसान सूट (Farmer Product Suite)" : "Farmer Product Suite",
      badge: isHi ? "वर्तमान डेमो" : "CURRENT DEMO",
      badgeColor: "bg-emerald-50 text-emerald-800 border-emerald-200",
      icon: Wheat,
      color: "emerald",
      desc: isHi
        ? "छोटे व सीमांत किसानों के लिए स्थानीय भाषा में अत्यंत सरल और पारदर्शी मोबाइल-आधारित क्रेडिट व खरीद अनुभव।"
        : "A simple, transparent mobile interface enabling smallholders to discover seasonal credit and purchase inputs.",
      features: [
        {
          name: isHi ? "डिजिटल प्रोफाइल व भूमि विवरण" : "Digital Profile & Land Records",
          desc: isHi ? "बुवाई चक्र, भूमि रकबा और फसल चयन की त्वरित डिजिटल प्रविष्टि।" : "Fast recording of landholding, cropping pattern, and seasonal input needs."
        },
        {
          name: isHi ? "क्रेडिट पात्रता मूल्यांकन" : "Credit Eligibility Discovery",
          desc: isHi ? "बिना सिबिल स्कोर को प्रभावित किए संभावित मौसमी क्रेडिट सीमा का पारदर्शी पूर्वावलोकन।" : "Indicative seasonal credit limit discovery with zero credit score impact."
        },
        {
          name: isHi ? "स्मार्ट इनवॉइस खरीद चेकआउट" : "Smart Invoice Farm Purchases",
          desc: isHi ? "सत्यापित कृषि सेवा केंद्र पर केवल प्रमाणित खाद, बीज व कीटनाशकों की खरीद।" : "Restricted closed-loop purchases of certified seeds, fertilizers and crop inputs."
        },
        {
          name: isHi ? "भुगतान व पुनर्भुगतान ट्रैकिंग" : "Repayment & Ledger Visibility",
          desc: isHi ? "डिजिटल रसीदें, आगामी फसल कटाई भुगतान तिथियां और वित्तीय साख निर्माण।" : "Itemized digital receipts, harvest-linked schedules, and credit health history."
        }
      ],
      ctaText: isHi ? "किसान पोर्टल देखें" : "Explore Farmer Experience",
      ctaTo: "/farmer/login"
    },
    {
      id: "merchant",
      title: isHi ? "व्यापारी सूट (Merchant Product Suite)" : "Merchant Product Suite",
      badge: isHi ? "पायलट आर्किटेक्चर" : "PILOT ARCHITECTURE",
      badgeColor: "bg-indigo-50 text-indigo-800 border-indigo-200",
      icon: Store,
      color: "indigo",
      desc: isHi
        ? "कृषि सेवा केंद्रों व ग्रामीण इनपुट खुदरा विक्रेताओं के लिए आधुनिक डिजिटल पॉइंट-ऑफ-सेल (POS) और उधारी जोखिम कम करने का समाधान।"
        : "Specialized retail toolkit empowering Krishi Seva Kendras with smart invoicing, reduced merchant credit exposure, and planned direct settlement.",
      features: [
        {
          name: isHi ? "मर्चेंट ऑनबोर्डिंग व लाइसेंस सत्यापन" : "Merchant Onboarding & Licensing",
          desc: isHi ? "दुकान का जियो-टैगिंग, उर्वरक/कीटनाशक बिक्री लाइसेंस व बैंक खाता सत्यापन।" : "Geo-tagging, retail license authentication, and bank account verification."
        },
        {
          name: isHi ? "स्मार्ट इनवॉइसिंग व ग्राहक लेनदेन" : "Customer Transactions & Smart Invoicing",
          desc: isHi ? "डिजिटल बिलिंग, आइटम-वार इनपुट प्रविष्टि और ग्राहक के ओटीपी द्वारा त्वरित अनुमोदन।" : "Itemized billing, product verification, and customer OTP authorization."
        },
        {
          name: isHi ? "उधारी जोखिम नियंत्रण बहीखाता" : "Collection & Risk Ledger",
          desc: isHi ? "पारंपरिक असुरक्षित उधारी जोखिम को कम करना; सभी लेनदेन का पारदर्शी डिजिटल रिकॉर्ड।" : "Designed to reduce unsecured merchant credit exposure from working capital."
        },
        {
          name: isHi ? "प्रत्यक्ष बैंक सेटलमेंट दृश्यता" : "Direct Settlement Visibility",
          desc: isHi ? "नियोजित प्रत्यक्ष बैंक ट्रांसफर ट्रैकिंग, दैनिक संकलन और कार्यशील पूंजी प्रबंधन।" : "Planned direct merchant settlement tracking and daily reconciliation ledger."
        }
      ],
      ctaText: isHi ? "व्यापारी पोर्टल देखें" : "Explore Merchant Experience",
      ctaTo: "/merchant/login"
    },
    {
      id: "partner",
      title: isHi ? "साझेदार व लेंडर सूट (Partner & Lender Suite)" : "Partner & Lender Suite",
      badge: isHi ? "पायलट आर्किटेक्चर" : "PILOT ARCHITECTURE",
      badgeColor: "bg-purple-50 text-purple-800 border-purple-200",
      icon: Building2,
      color: "purple",
      desc: isHi
        ? "विनियमित वित्तीय साझेदारों के लिए संरचित अंतिम-उपयोग नियंत्रण और ऑडिट-रेडी डिजिटल ऋण वितरण इंफ्रास्ट्रक्चर।"
        : "Institutional technology rails designed to connect regulated lenders to agricultural credit with structured end-use controls.",
      features: [
        {
          name: isHi ? "विनियमित ऋणदाता एडेप्टर (Lender Adapter)" : "Regulated Lender Adapter API",
          desc: isHi ? "बैंकों/एनबीएफसी के कोर बैंकिंग और अंडरराइटिंग इंजनों से सुरक्षित एपीआई एकीकरण।" : "Standardized, idempotent adapter interface for partner underwriter connectivity."
        },
        {
          name: isHi ? "बंद-लूप लेनदेन इंफ्रास्ट्रक्चर" : "Closed-Loop Transaction Protocol",
          desc: isHi ? "नकद रिसाव में कमी; फंड केवल अधिकृत मर्चेंट को सत्यापित इनवॉइस पर संरेखित होता है।" : "Restricts capital disbursement exclusively to licensed input invoices."
        },
        {
          name: isHi ? "ऑडिट योग्य ट्रांजैक्शन व सुरक्षा लॉग्स" : "Auditable Transaction & Idempotency Logs",
          desc: isHi ? "लागू डिजिटल लेंडिंग सिद्धांतों के अनुरूप प्रत्येक इवेंट का समय-अंकित रिकॉर्ड।" : "Auditable system activity logging designed with applicable digital lending principles."
        },
        {
          name: isHi ? "पायलट एनालिटिक्स व पोर्टफोलियो स्वास्थ्य" : "Pilot Analytics & Portfolio Health",
          desc: isHi ? "फसलवार संकलन, क्षेत्रवार प्रदर्शन और संभावित जोखिम का अग्रिम विश्लेषण।" : "District-level catchment metrics, collection health, and risk monitoring."
        }
      ],
      ctaText: isHi ? "संस्थागत साझेदारी चर्चा" : "Request Partner Discussion",
      ctaTo: "/contact"
    }
  ];

  return (
    <PageShell>
      <PageHeader 
        eyebrow={isHi ? "उत्पाद अवसंरचना" : "Product Ecosystem"} 
        title={isHi ? "ग्रामीण भारत के लिए पूर्ण कृषि क्रेडिट व वाणिज्य सूट" : "Purpose-Built Agri-Credit Infrastructure"} 
        subtitle={isHi 
          ? "किसानों, कृषि व्यापारियों और वित्तीय संस्थानों के लिए तीन परस्पर जुड़े हुए मॉड्यूल — एक ही भरोसेमंद नेटवर्क में।" 
          : "Three interconnected modules uniting smallholder farmers, Krishi Seva Kendras, and regulated lenders into a single transparent ecosystem."} 
      />

      <Section>
        <div className="space-y-16">
          {suites.map((s, idx) => (
            <Reveal key={s.id} delay={idx * 100}>
              <div className="rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 soft-shadow hover:border-indigo-200 transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                  <div className="flex items-center gap-4">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700 font-bold">
                      <s.icon className="h-7 w-7" />
                    </span>
                    <div>
                      <h2 className="font-display text-2xl font-bold text-slate-900">{s.title}</h2>
                      <p className="text-sm text-slate-500 mt-0.5">{s.desc}</p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center self-start sm:self-auto rounded-full px-3.5 py-1 text-xs font-bold border ${s.badgeColor}`}>
                    {s.badge}
                  </span>
                </div>

                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                  {s.features.map((f, i) => (
                    <div key={i} className="rounded-2xl border border-slate-100 bg-slate-50/70 p-5 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center gap-2 text-indigo-700 font-semibold text-xs mb-2">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          <span>{isHi ? `सुविधा ${i + 1}` : `Module 0${i + 1}`}</span>
                        </div>
                        <h3 className="font-display text-base font-bold text-slate-900 leading-snug">{f.name}</h3>
                        <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">{f.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-slate-500">
                    <ShieldCheck className="h-4 w-4 text-emerald-600" />
                    <span>{isHi ? "फेज 1 डेटा आर्किटेक्चर व आरबीएसी अनुपालन" : "Phase 1 Role-Based Data Architecture"}</span>
                  </div>
                  <Button 
                    onClick={() => navigate(s.ctaTo)} 
                    className="bg-indigo-600 text-white hover:bg-indigo-700 font-semibold"
                  >
                    {s.ctaText} <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Button>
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
