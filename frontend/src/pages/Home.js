import React from "react";
import { PageShell } from "@/components/PageShell";
import {
  Hero, TrustStrip, ProblemSection, SolutionSection, EcosystemSection,
  RoleExperienceSection, HowItWorksSection, WhySection, TargetMarketSection,
  ComparisonSection, CTASection,
} from "@/components/marketing/HomeSections";

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <TrustStrip />
      <ProblemSection />
      <SolutionSection />
      <EcosystemSection />
      <RoleExperienceSection />
      <HowItWorksSection />
      <WhySection />
      <TargetMarketSection />
      <ComparisonSection />
      <CTASection />
    </PageShell>
  );
}
