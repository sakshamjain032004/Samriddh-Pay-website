import React from "react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { ProblemSection, SolutionSection, RoleExperienceSection, WhySection, TargetMarketSection, CTASection } from "@/components/marketing/HomeSections";

export default function Solutions() {
  return (
    <PageShell>
      <PageHeader eyebrow="Solutions" title="Solving Real Agricultural Payment Problems" subtitle="From payment complexity to disconnected workflows — a focused solution for the rural economy." />
      <ProblemSection />
      <SolutionSection />
      <RoleExperienceSection />
      <WhySection />
      <TargetMarketSection />
      <CTASection />
    </PageShell>
  );
}
