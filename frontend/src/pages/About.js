import React from "react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { TeamSection, ImpactSection } from "@/components/marketing/PitchSections";
import { Section, Reveal } from "@/components/ui-bits";
import { CTASection } from "@/components/marketing/HomeSections";
import { Target, Eye, ShieldCheck } from "lucide-react";

export default function About() {
  const values = [
    { icon: Target, title: "Our Mission", desc: "To make agricultural payments simpler, more transparent and accessible for everyone in the rural economy." },
    { icon: Eye, title: "Our Vision", desc: "A connected agricultural economy where farmers and merchants transact with confidence and clarity." },
    { icon: ShieldCheck, title: "Our Approach", desc: "Evidence-based, rural-first product development validated through real pilots — no shortcuts, no fabricated claims." },
  ];
  return (
    <PageShell>
      <PageHeader eyebrow="About Us" title="An Early-Stage AgriTech + FinTech Initiative" subtitle="Samriddh Pay is building a simpler, more transparent digital payment experience for the agricultural ecosystem." />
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
      <CTASection />
    </PageShell>
  );
}
