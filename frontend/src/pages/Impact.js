import React from "react";
import { useNavigate } from "react-router-dom";
import { PageShell, PageHeader } from "@/components/PageShell";
import { Section, Reveal } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { CTASection } from "@/components/marketing/HomeSections";
import { 
  Users, Store, Sprout, LineChart, Landmark, ShieldCheck, 
  ArrowRight, Info, CheckCircle2, TrendingDown, Target
} from "lucide-react";

export default function Impact() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const categories = [
    {
      id: "farmer-access",
      icon: Users,
      title: isHi ? "1. किसान वित्तीय पहुंच (Farmer Access)" : "1. Farmer Access & Coverage",
      badge: isHi ? "पायलट लक्ष्य (Pilot Target)" : "Pilot Target",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
      targetValue: isHi ? "5,000+ छोटे व सीमांत किसान" : "5,000+ Small & Marginal Farmers",
      desc: isHi
        ? "ऐसे किसानों को प्राथमिकता देना जिनके पास 2 हेक्टेयर से कम भूमि है और जिन्हें बैंक शाखाओं से समय पर मौसमी ऋण मिलने में कठिनाई होती है।"
        : "Prioritizing smallholders (<2 ha) who face structural branch-level underwriting delays during narrow sowing windows.",
      measurement: isHi 
        ? "मापन पद्धति: ऑनबोर्ड किए गए किसानों की संख्या और औसत टर्नअराउंड समय।" 
        : "Measurement Method: Registered farmer volume and approval turnaround time."
    },
    {
      id: "merchant-participation",
      icon: Store,
      title: isHi ? "2. व्यापारी सहभागिता (Merchant Participation)" : "2. Merchant Participation & Network",
      badge: isHi ? "पायलट केपीआई (Pilot KPI)" : "Pilot KPI",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      targetValue: isHi ? "100 - 500 सत्यापित कृषि केंद्र" : "100 - 500 Verified Krishi Kendras",
      desc: isHi
        ? "स्थानीय खाद-बीज विक्रेताओं को डिजिटल बिलिंग और उधारी जोखिम में कमी वाले सुरक्षित बंद-लूप नेटवर्क पर लाना।"
        : "Enrolling licensed retail input dealers onto digital smart invoicing to reduce informal credit defaults.",
      measurement: isHi 
        ? "मापन पद्धति: सक्रिय व्यापारी ऑनबोर्डिंग, दैनिक बिलिंग वॉल्यूम और नियोजित सेटलमेंट विश्वसनीयता।" 
        : "Measurement Method: Active merchant POS transactions and direct settlement reliability."
    },
    {
      id: "purchase-enablement",
      icon: Sprout,
      title: isHi ? "3. कृषि खरीद सशक्तीकरण (Purchase Enablement)" : "3. Agricultural Purchase Enablement",
      badge: isHi ? "मूल्यांकन किया जाना है (To be measured)" : "To be measured",
      badgeColor: "bg-amber-50 text-amber-700 border-amber-200",
      targetValue: isHi ? "बुवाई के समय समयबद्ध इनपुट आपूर्ति" : "Timely Seasonal Sowing Input Fulfillment",
      desc: isHi
        ? "समय पर बीज और उर्वरक उपलब्ध होने से बुवाई में होने वाली देरी को रोकना और प्रति हेक्टेयर फसल उत्पादकता में सुधार करना।"
        : "Quantifying how timely seasonal input access prevents critical sowing delays and elevates crop harvest yields.",
      measurement: isHi 
        ? "मापन पद्धति: बुवाई से पहले इनपुट खरीद का समय और किसान संतुष्टि सर्वेक्षण।" 
        : "Measurement Method: Input purchase timeliness relative to agricultural sowing dates."
    },
    {
      id: "transaction-visibility",
      icon: LineChart,
      title: isHi ? "4. डिजिटल लेनदेन दृश्यता (Transaction Visibility)" : "4. Digital Transaction Visibility & Audit",
      badge: isHi ? "पायलट लक्ष्य (Pilot Target)" : "Pilot Target",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
      targetValue: isHi ? "संरचित बंद-लूप अंतिम-उपयोग नियंत्रण" : "Structured End-Use Controls & Traceability",
      desc: isHi
        ? "सभी क्रेडिट लेनदेन को प्रमाणित डिजिटल इनवॉइस से जोड़ना, ताकि नकदी रिसाव या गैर-कृषि उपभोग में कमी लाई जा सके।"
        : "Ensuring every rupee of credit maps to itemized certified farm supplies with dual-party OTP validation.",
      measurement: isHi 
        ? "मापन पद्धति: इनवॉइस-लिंक्ड चेकआउट प्रतिशत और सिस्टम ऑडिट लॉग्स की प्रामाणिकता।" 
        : "Measurement Method: Invoice-level audit completeness and cash diversion reduction rate."
    },
    {
      id: "financial-inclusion",
      icon: Landmark,
      title: isHi ? "5. ब्याज लागत में कमी व समावेशन (Cost Reduction)" : "5. Rural Inclusion & Interest Relief",
      badge: isHi ? "लक्षित प्रभाव (Target Impact)" : "Target Impact",
      badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
      targetValue: isHi ? "पायलट केपीआई: ब्याज लागत में महत्वपूर्ण कमी" : "Pilot KPI: Substantial Borrowing Cost Relief",
      desc: isHi
        ? "किसानों को अनौपचारिक साहूकारों की अत्यधिक ब्याज दरों के चक्र से मुक्त कर विनियमित संस्थागत दरों से जोड़ना।"
        : "Transitioning rural borrowers from informal credit carrying high borrowing costs to institutional financing.",
      measurement: isHi 
        ? "मापन पद्धति: किसानों द्वारा बचाई गई ब्याज राशि और औपचारिक क्रेडिट इतिहास निर्माण।" 
        : "Measurement Method: Estimated borrowing cost savings and formal credit history creation."
    }
  ];

  return (
    <PageShell>
      <PageHeader 
        eyebrow={isHi ? "प्रभाव मूल्यांकन" : "Measurable Impact"} 
        title={isHi ? "वास्तविक ग्रामीण अर्थव्यवस्था पर मापने योग्य प्रभाव" : "Measurable Impact on the Rural Economy"} 
        subtitle={isHi 
          ? "काल्पनिक दावों के स्थान पर साक्ष्य-आधारित पायलट केपीआई (KPIs) और स्पष्ट मूल्यांकन मेट्रिक्स।" 
          : "Evidence-grounded pilot benchmarks engineered to evaluate farmer welfare, merchant resilience, and structured input controls."} 
      />

      {/* Transparency Banner */}
      <section className="bg-slate-50 border-b border-slate-200 py-4 text-xs text-slate-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center gap-2">
          <Info className="h-4 w-4 text-indigo-600 shrink-0" />
          <span>
            <strong>{isHi ? "मापन सिद्धांत:" : "Impact Integrity Principle:"}</strong>{" "}
            {isHi 
              ? "समृद्ध पे पूर्व-अनुभवहीन उपलब्धियों के झूठे दावे नहीं करता। सभी प्रभाव लक्ष्य 'पायलट केपीआई' और 'मापे जाने योग्य मेट्रिक्स' के रूप में पारदर्शी रूप से प्रस्तुत किए गए हैं।" 
              : "Samriddh Pay does not present projected estimates as historical results. All indicators are categorized as verified Pilot KPIs or Targets to be measured during field rollout."}
          </span>
        </div>
      </section>

      {/* Impact Categories Grid */}
      <Section>
        <div className="space-y-8 max-w-5xl mx-auto">
          {categories.map((c, idx) => (
            <Reveal key={c.id} delay={idx * 80}>
              <div className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-9 soft-shadow hover:border-indigo-300 transition-colors">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
                  <div className="flex items-center gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-700">
                      <c.icon className="h-6 w-6" />
                    </span>
                    <div>
                      <h3 className="font-display text-xl font-bold text-slate-900 leading-snug">{c.title}</h3>
                    </div>
                  </div>

                  <span className={`inline-flex items-center self-start sm:self-auto rounded-full px-3 py-1 text-xs font-bold border ${c.badgeColor}`}>
                    {c.badge}
                  </span>
                </div>

                <div className="mt-6 grid gap-6 md:grid-cols-2 items-center">
                  <div>
                    <span className="text-xs uppercase font-bold tracking-wider text-slate-400 block mb-1">
                      {isHi ? "लक्षित परिणाम / बेंचमार्क:" : "Target Benchmark:"}
                    </span>
                    <div className="text-2xl font-black text-indigo-950 font-display">
                      {c.targetValue}
                    </div>
                    <p className="mt-3 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {c.desc}
                    </p>
                  </div>

                  <div className="rounded-2xl bg-slate-50 p-5 border border-slate-100">
                    <span className="text-xs font-bold text-slate-700 block mb-1">
                      {isHi ? "फील्ड मापन दृष्टिकोण:" : "Empirical Field Protocol:"}
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {c.measurement}
                    </p>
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
