import React, { useEffect } from "react";
import { AuthShell } from "@/components/AuthShell";
import { LoginForm } from "@/components/auth/AuthForms";
import { IMG } from "@/data/demo";

export default function FarmerLogin() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <AuthShell role="farmer" image={IMG.farmerPortrait} tagline="Your Payments, Simpler. Brighter Tomorrows.">
      <LoginForm role="farmer" />
    </AuthShell>
  );
}
