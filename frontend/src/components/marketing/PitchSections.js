import React from "react";
import { Section, SectionHeading, Reveal, Eyebrow } from "@/components/ui-bits";
import { IMG } from "@/data/demo";
import { useLanguage } from "@/context/LanguageContext";
import {
  TrendingUp, Smartphone, Wheat, Store, Landmark, Coins, Briefcase, Building2,
  Rocket, FlaskConical, CheckCheck, Globe, ShieldCheck, Cog, Users, Wrench,
  HeartHandshake, Leaf, Target, CircleDollarSign, GraduationCap,
} from "lucide-react";

const PLACEHOLDER = "[INSERT VERIFIED DATA]";

/* ------------------------- MARKET OPPORTUNITY ------------------------- */
/* ------------------------- MARKET OPPORTUNITY ------------------------- */
export function MarketSection() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const drivers = [
    { 
      icon: Smartphone, 
      title: isHi ? "डिजिटल भुगतान वृद्धि" : "Digital Payments Growth", 
      desc: isHi ? "पूरे भारत में डिजिटल भुगतान को तेजी से अपनाना।" : "Rising adoption of digital payments across India." 
    },
    { 
      icon: Wheat, 
      title: isHi ? "ग्रामीण डिजिटलीकरण" : "Rural Digitization", 
      desc: isHi ? "ग्रामीण इलाकों में स्मार्टफोन और इंटरनेट पहुंच का निरंतर विस्तार।" : "Expanding smartphone and internet access in rural areas." 
    },
    { 
      icon: Store, 
      title: isHi ? "कृषि वाणिज्य इकोसिस्टम" : "Agricultural Commerce", 
      desc: isHi ? "एक विशाल, विस्तृत और बढ़ती हुई कृषि व्यापार संरचना।" : "A large, fragmented agricultural trade ecosystem." 
    },
    { 
      icon: Building2, 
      title: isHi ? "मर्चेंट डिजिटलीकरण" : "Merchant Digitization", 
      desc: isHi ? "छोटे व्यापारियों का पारंपरिक नकदी से आधुनिक डिजिटल बिलिंग की ओर स्थानांतरण।" : "Small merchants moving from cash to digital." 
    },
    { 
      icon: Landmark, 
      title: isHi ? "वित्तीय समावेशन नीति" : "Financial Inclusion", 
      desc: isHi ? "समावेशी ग्रामीण वित्तीय संरचना पर नीतिगत व संस्थागत फोकस।" : "Policy focus on inclusive rural finance." 
    },
  ];

  return (
    <Section className="bg-slate-50">
      <Reveal>
        <SectionHeading 
          eyebrow={isHi ? "बाज़ार अवसर" : "Market Opportunity"} 
          title={isHi ? "एक विशाल और बढ़ता हुआ अवसर" : "A Large and Growing Opportunity"} 
          subtitle={isHi 
            ? "समृद्ध पे डिजिटल भुगतान, कृषि और वित्तीय समावेशन के संगम पर कार्य करता है।" 
            : "Samriddh Pay operates at the intersection of digital payments, agriculture and financial inclusion."} 
        />
      </Reveal>
      <div className="mt-12 grid gap-6 lg:grid-cols-3">
        <Reveal>
          <div className="flex h-full flex-col justify-center rounded-3xl bg-gradient-to-br from-indigo-600 to-purple-700 p-8 text-white">
            <Target className="h-8 w-8 text-indigo-200" />
            <p className="mt-4 text-sm text-indigo-200">{isHi ? "कुल प्राप्य बाज़ार (TAM)" : "Total Addressable Market"}</p>
            <p className="mt-1 font-display text-3xl font-bold">{PLACEHOLDER}</p>
            <p className="mt-3 text-sm leading-relaxed text-indigo-100">
              {isHi 
                ? "बाज़ार का आकार केवल सत्यापित स्रोतों से दर्ज किया जाएगा। हम पायलट के माध्यम से वास्तविक अनुमानों की पुष्टि कर रहे हैं।"
                : "Market sizing to be added from verified sources. We are validating bottom-up estimates through pilots."}
            </p>
          </div>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
          {drivers.map((d, i) => (
            <Reveal key={d.title} delay={i * 70}>
              <div className="h-full rounded-2xl border border-slate-100 bg-white p-5 soft-shadow">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50"><d.icon className="h-5 w-5 text-indigo-600" /></span>
                <h3 className="mt-3 font-display text-sm font-bold text-slate-900">{d.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{d.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <p className="mt-6 text-center text-xs text-slate-400">
        {isHi 
          ? "बाज़ार के आँकड़े केवल सत्यापित और प्रमाणिक स्रोतों से ही जोड़े जाएंगे।"
          : "Market statistics will be populated only from verified, citable sources."}
      </p>
    </Section>
  );
}

/* ------------------------- BUSINESS MODEL ------------------------- */
export function BusinessModelSection() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const streams = [
    { 
      icon: Coins, 
      title: isHi ? "लेनदेन शुल्क" : "Transaction Fees", 
      desc: isHi ? "सत्यापित भुगतानों के प्रसंस्करण पर मामूली पारदर्शी शुल्क।" : "A small fee on processed payments." 
    },
    { 
      icon: Briefcase, 
      title: isHi ? "मर्चेंट सेवाएं" : "Merchant Services", 
      desc: isHi ? "व्यापारियों के लिए डिजिटल वर्कस्पेस, इन्वेंटरी और बिलिंग सुविधाएं।" : "Value-added tools and business features for merchants." 
    },
    { 
      icon: Building2, 
      title: isHi ? "बी2बी समाधान" : "B2B Solutions", 
      desc: isHi ? "कृषि सेवा केंद्रों और उत्पादक संगठनों (FPO) हेतु डिजिटल भुगतान इंफ्रास्ट्रक्चर।" : "Payment infrastructure for agri-businesses and FPOs." 
    },
    { 
      icon: HeartHandshake, 
      title: isHi ? "संस्थागत साझेदारियां" : "Enterprise Partnerships", 
      desc: isHi ? "कृषि कंपनियों और वित्तीय संस्थानों के साथ सुरक्षित इंटीग्रेशन।" : "Integrations with agricultural enterprises and institutions." 
    },
  ];

  return (
    <Section>
      <Reveal>
        <SectionHeading 
          eyebrow={isHi ? "बिजनेस मॉडल" : "Business Model"} 
          title={isHi ? "समृद्ध पे कैसे मूल्य सृजन करता है" : "How Samriddh Pay Creates Value"} 
          subtitle={isHi 
            ? "कृषि भुगतान और व्यापार इकोसिस्टम के अनुकूल निर्मित एक टिकाऊ मॉडल।" 
            : "A sustainable model built around the agricultural payment ecosystem."} 
        />
      </Reveal>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {streams.map((s, i) => (
          <Reveal key={s.title} delay={i * 80}>
            <div className="h-full rounded-2xl border border-slate-100 bg-white p-6 soft-shadow transition-transform hover:-translate-y-1">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-700"><s.icon className="h-5 w-5 text-white" /></span>
              <h3 className="mt-4 font-display text-base font-bold text-slate-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-center text-xs text-slate-400">
        {isHi 
          ? "मूल्य निर्धारण और यूनिट इकोनॉमिक्स पायलट के माध्यम से सत्यापित किए जा रहे हैं।"
          : `Pricing and unit economics are being validated through pilots. Figures: ${PLACEHOLDER}.`}
      </p>
    </Section>
  );
}

/* ------------------------------ ROADMAP ------------------------------ */
export function RoadmapSection() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const phases = [
    { 
      icon: Rocket, 
      title: isHi ? "एमवीपी (MVP)" : "MVP", 
      desc: isHi ? "किसानों और व्यापारियों के लिए बुनियादी भुगतान अनुभव।" : "Core farmer and merchant payment experience.", 
      state: isHi ? "वर्तमान" : "Current" 
    },
    { 
      icon: FlaskConical, 
      title: isHi ? "पायलट परीक्षण" : "Pilot", 
      desc: isHi ? "प्रारंभिक किसानों और व्यापारियों के साथ नियंत्रित परीक्षण।" : "Controlled rollout with early farmers and merchants." 
    },
    { 
      icon: CheckCheck, 
      title: isHi ? "सत्यापन व सुधार" : "Validation", 
      desc: isHi ? "वास्तविक उपयोग और प्रतिक्रिया के आधार पर उत्पाद का शोधन।" : "Refine product based on real usage and feedback." 
    },
    { 
      icon: Globe, 
      title: isHi ? "क्षेत्रीय विस्तार" : "Expansion", 
      desc: isHi ? "जिलों और विभिन्न मर्चेंट श्रेणियों में विस्तार।" : "Grow across districts and merchant categories." 
    },
    { 
      icon: TrendingUp, 
      title: isHi ? "वृहत स्तर (Scale)" : "Scale", 
      desc: isHi ? "कृषि अर्थव्यवस्था में प्लेटफॉर्म का समग्र विस्तार।" : "Broaden the platform across the agricultural economy." 
    },
  ];
  return (
    <Section className="bg-slate-50">
      <Reveal>
        <SectionHeading 
          eyebrow={isHi ? "रोडमैप" : "Roadmap"} 
          title={isHi ? "हमारा आगे का मार्ग" : "Our Path Forward"} 
          subtitle={isHi ? "उत्पाद विकास से लेकर व्यापक विस्तार तक चरणबद्ध रणनीति।" : "A phased approach from product to scale."} 
        />
      </Reveal>
      <div className="mt-14 grid gap-6 md:grid-cols-5">
        {phases.map((p, i) => (
          <Reveal key={p.title} delay={i * 90}>
            <div className="relative h-full rounded-2xl border border-slate-100 bg-white p-6 soft-shadow">
              {p.state && <span className="absolute right-3 top-3 rounded-full bg-green-100 px-2 py-0.5 text-[0.6rem] font-bold uppercase text-green-700">{p.state}</span>}
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50"><p.icon className="h-5 w-5 text-indigo-600" /></span>
              <h3 className="mt-4 font-display text-base font-bold text-slate-900">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{p.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------- FUNDING UTILIZATION ------------------------- */
export function FundingSection() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const cats = [
    { icon: Cog, title: isHi ? "उत्पाद विकास" : "Product Development" }, 
    { icon: Wrench, title: isHi ? "प्रौद्योगिकी अवसंरचना" : "Technology Infrastructure" },
    { icon: FlaskConical, title: isHi ? "पायलट एवं सत्यापन" : "Pilot & Validation" }, 
    { icon: Globe, title: isHi ? "बाज़ार प्रवेश" : "Market Entry" },
    { icon: ShieldCheck, title: isHi ? "सुरक्षा एवं अनुपालन" : "Security / Compliance" }, 
    { icon: Users, title: isHi ? "संचालन एवं ऑपरेशंस" : "Operations" },
  ];
  return (
    <Section>
      <Reveal>
        <SectionHeading 
          eyebrow={isHi ? "फंडिंग उपयोग" : "Funding Utilization"} 
          title={isHi ? "फंडिंग से समृद्ध पे को कैसे गति मिलेगी" : "How Funding Will Accelerate Samriddh Pay"} 
          subtitle={isHi ? "एक विश्वसनीय, मापनीय और विनियामक-अनुरूप प्लेटफॉर्म के निर्माण पर केंद्रित।" : "Investment focused on building a reliable, scalable and compliant platform."} 
        />
      </Reveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cats.map((c, i) => (
          <Reveal key={c.title} delay={i * 70}>
            <div className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-5 soft-shadow">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-indigo-50"><c.icon className="h-5 w-5 text-indigo-600" /></span>
              <div>
                <h3 className="font-display text-sm font-bold text-slate-900">{c.title}</h3>
                <p className="font-mono text-xs text-slate-400">{PLACEHOLDER}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <p className="mt-6 text-center text-xs text-slate-400">
        {isHi ? "आवंटन प्रतिशत सत्यापित आंकड़ों के साथ अंतिम रूप दिया जाएगा।" : "Allocation percentages will be finalised with verified figures."}
      </p>
    </Section>
  );
}

/* ------------------------- KPI / OUTCOMES ------------------------- */
export function KpiSection() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const kpis = [
    isHi ? "पायलट उपयोगकर्ता" : "Pilot Users", 
    isHi ? "मर्चेंट ऑनबोर्डिंग" : "Merchant Onboarding", 
    isHi ? "प्रसंस्कृत लेनदेन" : "Transactions Processed", 
    isHi ? "भौगोलिक कवरेज" : "Geographical Coverage", 
    isHi ? "उपयोगकर्ता प्रतिधारण" : "User Retention", 
    isHi ? "उत्पाद मील के पत्थर" : "Product Milestones"
  ];
  return (
    <Section className="bg-slate-900 text-white">
      <Reveal>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow className="border-white/15 bg-white/10 text-indigo-200">{isHi ? "अपेक्षित परिणाम" : "Expected Outcomes"}</Eyebrow>
          <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl lg:text-4xl">{isHi ? "हमारा लक्ष्य क्या है" : "What We Aim to Achieve"}</h2>
          <p className="mt-4 text-base text-slate-300">{isHi ? "सत्यापित लक्ष्यों के साथ स्पष्ट, मापने योग्य परिणाम।" : "Clear, measurable goals to be confirmed with verified targets."}</p>
        </div>
      </Reveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {kpis.map((k, i) => (
          <Reveal key={k} delay={i * 70}>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <CircleDollarSign className="h-6 w-6 text-indigo-400" />
              <p className="mt-3 font-display text-sm font-bold">{k}</p>
              <p className="mt-1 font-mono text-lg font-bold text-indigo-300">[INSERT ACTUAL KPI]</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------ IMPACT ------------------------------ */
export function ImpactSection() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const items = [
    { 
      icon: Landmark, 
      title: isHi ? "सुलभ व उचित क्रेडिट" : "Fair Credit", 
      desc: isHi 
        ? "किसानों को समय पर और पारदर्शी शर्तों के साथ आवश्यक ऋण सहायता उपलब्ध कराना।" 
        : "Helping farmers get the right credit when they need it most." 
    },
    { 
      icon: TrendingUp, 
      title: isHi ? "आसान डिजिटल भुगतान" : "Easy Payments", 
      desc: isHi 
        ? "किसानों और स्थानीय कृषि सेवा केंद्रों के बीच तेज़, सुरक्षित और स्पष्ट लेनदेन।" 
        : "Fast and clear payments between farmers and shopkeepers." 
    },
    { 
      icon: Users, 
      title: isHi ? "सशक्त ग्रामीण समुदाय" : "Stronger Villages", 
      desc: isHi 
        ? "स्थानीय कृषि व्यापार को आधुनिक, विश्वसनीय और लाभकारी डिजिटल साधन देना।" 
        : "Giving local farming communities modern and helpful tools." 
    },
    { 
      icon: Leaf, 
      title: isHi ? "बेहतर फसल व उपज" : "Better Harvests", 
      desc: isHi 
        ? "किसानों को वित्तीय चिंताओं से मुक्त कर अपनी फसल और खेती पर ध्यान केंद्रित करने में सहयोग।" 
        : "Supporting farmers to focus on their crops, not their finances." 
    },
  ];

  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div className="overflow-hidden rounded-3xl soft-shadow-lg">
            <img 
              src={IMG.fieldsAerial} 
              alt={isHi ? "कृषि खेतों का विहंगम दृश्य" : "Aerial view of agricultural fields"} 
              className="h-96 w-full object-cover" 
            />
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div>
            <Eyebrow>{isHi ? "हमारा प्रभाव" : "Our Impact"}</Eyebrow>
            <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl">
              {isHi ? "किसानों के लिए एक बेहतर भविष्य का निर्माण" : "Building a Better Future for Farmers"}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-500">
              {isHi 
                ? "कृषि को आसान, लाभदायक और वित्तीय रूप से सुरक्षित बनाने के लिए समर्पित।" 
                : "Working together to make agriculture easy, profitable, and worry-free."}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {items.map((it) => (
                <div key={it.title} className="rounded-2xl border border-slate-100 bg-white p-5 soft-shadow">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50">
                    <it.icon className="h-5 w-5 text-green-700" />
                  </span>
                  <h3 className="mt-3 font-display text-sm font-bold text-slate-900">{it.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{it.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ------------------------------ TEAM ------------------------------ */
export function TeamSection() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const team = [
    { 
      name: "Sahaj Jain", 
      role: isHi ? "संस्थापक (Founder)" : "Founder", 
      image: "/assets/team/team1.jpg",
      desc: isHi
        ? "बी.एससी. कृषि छात्र एवं संस्थापक, समृद्ध पे। साहज ने किसानों और ग्रामीण ग्राहकों द्वारा अनौपचारिक क्रेडिट की चुनौतियों को पहचाना और मर्चेंट-आधारित रूरल चेकआउट व फाइनेंसिंग मॉडल का नेतृत्व कर रहे हैं।"
        : "B.Sc. Agriculture student and founder of Samriddh Pay. Sahaj identified the challenges farmers and rural customers face with informal credit and is leading the merchant-led rural checkout and financing model." 
    },
    { 
      name: "Saksham Jain", 
      role: isHi ? "सह-संस्थापक एवं प्रौद्योगिकी प्रमुख" : "Co-Founder & Technology Lead", 
      image: "/assets/team/team2.jpg",
      desc: isHi
        ? "समृद्ध पे के प्रौद्योगिकी व उत्पाद विकास (वेबसाइट, फास्टएपीआई व डिजिटल आर्किटेक्चर) का नेतृत्व। साक्षम जटिल वित्तीय प्रक्रियाओं को किसानों के लिए सरल तकनीक में बदलने पर केंद्रित हैं।"
        : "Leads the technology and product development of Samriddh Pay, including the platform architecture. Saksham focuses on turning the concept into a simple, reliable technology solution for merchants and rural customers." 
    },
    { 
      name: "Harsh Jain", 
      role: isHi ? "व्यवसाय एवं रणनीति (Strategy)" : "Business & Strategy", 
      image: "/assets/team/team3.jpg",
      desc: isHi
        ? "व्यवसाय विकास, रणनीति, क्षेत्रीय बाज़ार अनुसंधान और कृषि सेवा केंद्रों व संभावित संस्थागत साझेदारों के साथ संबंधों के विकास में योगदान।"
        : "Contributes to business development, strategy, market research, and the development of relationships with merchants and potential partners." 
    },
    { 
      name: "Govind Agrawal", 
      role: isHi ? "कृषि एवं इनपुट सलाहकार" : "Agriculture & Crop-Input Advisor", 
      image: "/assets/team/team4.jpg",
      desc: isHi
        ? "उर्वरकों, कीटनाशकों और कृषि इनपुट का व्यावहारिक ज्ञान, जिससे समृद्ध पे को किसानों की वास्तविक आवश्यकताओं और खुदरा खरीद व्यवहार को समझने में मार्गदर्शन मिलता है।"
        : "Brings practical knowledge of fertilizers, pesticides, and agricultural inputs, helping Samriddh Pay understand farmers' requirements and the products commonly purchased through local agri-input merchants." 
    },
  ];

  return (
    <Section className="bg-slate-50 border-t border-slate-100">
      <Reveal>
        <SectionHeading 
          eyebrow={isHi ? "हमारी टीम" : "Leadership Team"} 
          title={isHi ? "समृद्ध पे का निर्माण करने वाले लोग" : "The People Building Samriddh Pay"} 
          subtitle={isHi 
            ? "कृषि विशेषज्ञता, तकनीक, व्यावसायिक समझ और ग्रामीण इनपुट के व्यावहारिक ज्ञान का सशक्त संयोजन।" 
            : "A team combining ground agriculture knowledge, engineering, business strategy, and practical understanding of rural trade."} 
        />
      </Reveal>
      
      {/* Core Team Grid (4 members) */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {team.map((t, i) => (
          <Reveal key={t.name} delay={i * 80}>
            <div className="flex h-full flex-col items-center rounded-2xl border border-slate-200 bg-white p-6 text-center soft-shadow">
              {t.image ? (
                <img src={t.image} alt={t.name} className="h-20 w-20 shrink-0 rounded-full object-cover shadow-sm ring-2 ring-indigo-50" />
              ) : (
                <span className="mx-auto flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-indigo-100 to-purple-100">
                  <Users className="h-8 w-8 text-indigo-600" />
                </span>
              )}
              <h3 className="mt-5 font-display text-base font-bold text-slate-900">{t.name}</h3>
              <p className="mt-1 text-sm font-semibold text-indigo-600">{t.role}</p>
              <p className="mt-4 text-xs leading-relaxed text-slate-600">{t.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------ MENTOR ------------------------------ */
export function MentorSection() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const mentor = {
    name: "Dr. Shakuli Saxena",
    role: isHi ? "मेंटर एवं अकादमिक सलाहकार" : "Mentor & Academic Advisor",
    badge: isHi ? "मेंटर (Mentor)" : "Mentor",
    image: "/assets/team/dr-shakuli-saxena.jpg",
    desc: isHi
      ? "ट्रेनिंग एवं प्लेसमेंट प्रमुख, कॉलेज ऑफ एग्रीकल्चर साइंसेज, टीएमयू (तीर्थंकर महावीर यूनिवर्सिटी)। डॉ. सक्सेना समृद्ध पे को कृषि विज्ञान अनुसंधान, टिकाऊ कृषि पद्धतियों और नवाचारों में रणनीतिक मेंटरशिप प्रदान करती हैं।"
      : "Head of Training & Placement Cell and faculty at College of Agriculture Sciences, Teerthanker Mahaveer University (TMU). Dr. Saxena provides strategic mentorship, agricultural research guidance, and institutional direction for Samriddh Pay."
  };

  return (
    <Section className="bg-white border-t border-slate-100">
      <Reveal>
        <SectionHeading 
          eyebrow={isHi ? "मार्गदर्शक / मेंटर" : "Our Mentor"} 
          title={isHi ? "संस्थागत एवं अकादमिक मेंटरशिप" : "Academic & Strategic Mentorship"} 
          subtitle={isHi 
            ? "कॉलेज ऑफ एग्रीकल्चर साइंसेज, टीएमयू (तीर्थंकर महावीर यूनिवर्सिटी) के प्रतिष्ठित मार्गदर्शन में समृद्ध पे का विकास।" 
            : "Distinguished academic guidance and agricultural research mentorship from College of Agriculture Sciences, TMU."} 
        />
      </Reveal>

      <div className="mt-10 max-w-2xl mx-auto">
        <Reveal delay={90}>
          <div className="relative flex flex-col items-center rounded-3xl border border-emerald-200/80 bg-gradient-to-b from-emerald-50/30 via-white to-white p-8 sm:p-10 text-center shadow-lg shadow-emerald-500/5 ring-1 ring-emerald-500/10">
            <div className="absolute top-5 right-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 border border-emerald-300">
                <GraduationCap className="h-3.5 w-3.5 text-emerald-700" />
                {mentor.badge}
              </span>
            </div>
            <div className="relative">
              <img 
                src={mentor.image} 
                alt={mentor.name} 
                className="h-28 w-28 sm:h-32 sm:w-32 shrink-0 rounded-full object-cover shadow-md ring-4 ring-emerald-100" 
              />
            </div>
            <h3 className="mt-5 font-display text-xl sm:text-2xl font-bold text-slate-900">{mentor.name}</h3>
            <p className="mt-1 text-sm sm:text-base font-semibold text-emerald-700">{mentor.role}</p>
            <p className="mt-4 text-xs sm:text-sm leading-relaxed text-slate-600 max-w-lg">{mentor.desc}</p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
