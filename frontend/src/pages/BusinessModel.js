import React from "react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { BusinessModelSection, FundingSection, KpiSection } from "@/components/marketing/PitchSections";
import { CTASection } from "@/components/marketing/HomeSections";

export default function BusinessModel() {
  return (
    <PageShell>
      <PageHeader eyebrow="Business Model" title="How Samriddh Pay Creates Value" subtitle="A sustainable model and a clear plan for using future funding." />
      <BusinessModelSection />
      <FundingSection />
      <KpiSection />
      <CTASection />
    </PageShell>
  );
}
