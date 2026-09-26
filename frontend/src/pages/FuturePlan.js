import React from "react";
import { PageShell } from "@/components/PageShell";
import {
  FutureHeroSection,
  NorthStarSection,
  TransformationSection,
  Phase1Section,
  Phase2Section,
  Phase3Section,
  Phase4Section,
  PartnershipSection,
  TrustSection,
  TimelineSection,
  ExpansionSection,
  PreviewsSection,
  CreditLoopSection,
  ImpactKpiSection,
  InnovationSection,
  FutureCTASection
} from "@/components/marketing/FuturePlanSections";

export default function FuturePlan() {
  return (
    <PageShell>
      <FutureHeroSection />
      <NorthStarSection />
      <TransformationSection />
      <Phase1Section />
      <Phase2Section />
      <Phase3Section />
      <Phase4Section />
      <PartnershipSection />
      <TrustSection />
      <TimelineSection />
      <ExpansionSection />
      <PreviewsSection />
      <CreditLoopSection />
      <ImpactKpiSection />
      <InnovationSection />
      <FutureCTASection />
    </PageShell>
  );
}
