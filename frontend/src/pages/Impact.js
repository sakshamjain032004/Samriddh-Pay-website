import React from "react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { ImpactSection, TeamSection } from "@/components/marketing/PitchSections";
import { CTASection } from "@/components/marketing/HomeSections";

export default function Impact() {
  return (
    <PageShell>
      <PageHeader eyebrow="Impact" title="Building a Stronger Agricultural Future" subtitle="Enabling digital financial inclusion and powering rural prosperity." />
      <ImpactSection />
      <TeamSection />
      <CTASection />
    </PageShell>
  );
}
