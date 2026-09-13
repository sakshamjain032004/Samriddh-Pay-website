import React from "react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { RoadmapSection, KpiSection } from "@/components/marketing/PitchSections";
import { CTASection } from "@/components/marketing/HomeSections";

export default function Roadmap() {
  return (
    <PageShell>
      <PageHeader eyebrow="Roadmap" title="Our Path from MVP to Scale" subtitle="A phased plan to build, validate and grow Samriddh Pay responsibly." />
      <RoadmapSection />
      <KpiSection />
      <CTASection />
    </PageShell>
  );
}
