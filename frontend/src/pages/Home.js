import React from "react";
import { PageShell } from "@/components/PageShell";
import {
  Hero, TrustStrip, CreditEligibilitySection, CreditOptionsSection,
  HowItWorksSection, WhySection, RoleExperienceSection, CTASection,
} from "@/components/marketing/HomeSections";

export default function Home() {
  return (
    <PageShell>
      <Hero />
      <TrustStrip />
      <CreditEligibilitySection />
      <CreditOptionsSection />
      <HowItWorksSection />
      <WhySection />
      <RoleExperienceSection />
      <CTASection />
    </PageShell>
  );
}
