import React, { useEffect } from "react";
import { AuthShell } from "@/components/AuthShell";
import { LoginForm } from "@/components/auth/AuthForms";
import { IMG } from "@/data/demo";

export default function MerchantLogin() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <AuthShell role="merchant" image="/assets/merchant-shop.jpg" tagline="Grow Your Business with Every Payment.">
      <LoginForm role="merchant" />
    </AuthShell>
  );
}
