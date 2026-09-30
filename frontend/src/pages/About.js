import React from "react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { TeamSection, MentorSection, ImpactSection } from "@/components/marketing/PitchSections";
import { Section, Reveal } from "@/components/ui-bits";
import { CTASection } from "@/components/marketing/HomeSections";
import { Target, Eye, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function About() {
  const { lang } = useLanguage();

  const values = [
    {
      icon: Target,
      title: lang === "hi" ? "हमारा मिशन" : "Our Mission",
      desc: lang === "hi"
        ? "हर किसान के लिए बीज, खाद और कृषि सामग्री की खरीद को आसान, पारदर्शी और किफायती बनाना।"
        : "To make buying agricultural supplies easy, transparent, and fair for every farmer.",
    },
    {
      icon: Eye,
      title: lang === "hi" ? "हमारा दृष्टिकोण" : "Our Vision",
      desc: lang === "hi"
        ? "एक ऐसा भारत जहाँ किसान और स्थानीय कृषि व्यापारी बिना किसी बिचौलिए या छिपे शुल्क के विश्वास के साथ व्यापार करें।"
        : "A future where farmers and local shopkeepers can do business with full trust and zero hidden charges.",
    },
    {
      icon: ShieldCheck,
      title: lang === "hi" ? "हमारा वादा" : "Our Promise",
      desc: lang === "hi"
        ? "हम सीधे किसानों और खुदरा विक्रेताओं से बातचीत कर जमीनी स्तर पर उनकी वास्तविक समस्याओं का समाधान करते हैं।"
        : "We build our solutions by talking directly to farmers and solving their real everyday problems.",
    },
  ];

  return (
    <PageShell>
      <PageHeader
        eyebrow={lang === "hi" ? "हमारे बारे में" : "About Us"}
        title={lang === "hi" ? "भारत के अन्नदाताओं के लिए समर्पित" : "Built for the Farmers of India"}
        subtitle={
          lang === "hi"
            ? "समृद्ध पे किसानों, सत्यापित कृषि सेवा केंद्रों और विनियमित ऋणदाता साझेदारों को जोड़ने वाला एक सुरक्षित बंद-लूप डिजिटल क्रेडिट व वाणिज्य अवसंरचना प्लेटफॉर्म है।"
            : "Samriddh Pay is an agricultural credit and commerce technology infrastructure connecting farmers, verified merchants and regulated lending partners."
        }
      />
      <Section>
        <div className="grid gap-6 lg:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 90}>
              <div className="h-full rounded-2xl border border-slate-100 bg-white p-7 soft-shadow">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50"><v.icon className="h-6 w-6 text-indigo-600" /></span>
                <h3 className="mt-4 font-display text-lg font-bold text-slate-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{v.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>
      <ImpactSection />
      <TeamSection />
      <MentorSection />
      <CTASection />
    </PageShell>
  );
}
