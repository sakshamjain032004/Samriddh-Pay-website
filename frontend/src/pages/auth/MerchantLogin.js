import React, { useEffect } from "react";
import { AuthShell } from "@/components/AuthShell";
import { LoginForm } from "@/components/auth/AuthForms";
import { IMG } from "@/data/demo";

export default function MerchantLogin() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <AuthShell
      role="merchant"
      image="/assets/merchant-login-hero.jpg"
      tagline="आपके व्यापार की नई उड़ान • Grow Your Business with Every Payment"
    >
      <LoginForm role="merchant" />
    </AuthShell>
  );
}
