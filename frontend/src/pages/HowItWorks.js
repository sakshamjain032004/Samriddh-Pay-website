import React from "react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { HowItWorksSection, SolutionSection, CTASection } from "@/components/marketing/HomeSections";

export default function HowItWorks() {
  return (
    <PageShell>
      <PageHeader eyebrow="How It Works" title="From Payment to Confirmation in Five Steps" subtitle="A clear, transparent flow that keeps farmers and merchants in sync." />
      <SolutionSection />
      <HowItWorksSection />
      <CTASection />
    </PageShell>
  );
}
