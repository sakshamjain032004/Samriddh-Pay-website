import React from "react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { MarketSection, BusinessModelSection, RoadmapSection, FundingSection, KpiSection } from "@/components/marketing/PitchSections";
import { CTASection } from "@/components/marketing/HomeSections";

export default function Market() {
  return (
    <PageShell>
      <PageHeader eyebrow="Market & Opportunity" title="The Opportunity for Samriddh Pay" subtitle="Where we play, how we create value, and the path from pilot to scale." />
      <MarketSection />
      <BusinessModelSection />
      <RoadmapSection />
      <FundingSection />
      <KpiSection />
      <CTASection />
    </PageShell>
  );
}
