import React from "react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { EcosystemSection, RoleExperienceSection, ComparisonSection, CTASection } from "@/components/marketing/HomeSections";

export default function Products() {
  return (
    <PageShell>
      <PageHeader eyebrow="Products" title="A Complete Payment Toolkit for Agriculture" subtitle="Purpose-built modules for farmers, merchants and agri-businesses — designed to work together as one ecosystem." />
      <EcosystemSection />
      <RoleExperienceSection />
      <ComparisonSection />
      <CTASection />
    </PageShell>
  );
}
