import React from "react";
import { PageShell } from "@/components/PageShell";
import {
  Hero,
  TrustStrip,
  ProblemSection,
  SolutionSection,
  CreditEligibilitySection,
  CreditOptionsSection,
  RoleExperienceSection,
  CTASection,
} from "@/components/marketing/HomeSections";

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <TrustStrip />
      <ProblemSection />
      <SolutionSection />
      <CreditEligibilitySection />
      <CreditOptionsSection />
      <RoleExperienceSection />
      <CTASection />
    </PageShell>
  );
}
