import React, { useEffect } from "react";
import { AuthShell } from "@/components/AuthShell";
import { LoginForm } from "@/components/auth/AuthForms";
import { IMG } from "@/data/demo";

export default function FarmerLogin() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <AuthShell
      role="farmer"
      image="/assets/farmer-login-hero.jpg"
      tagline="किसान की समृद्धि, हर लेन-देन में • Easy Credit for a Growing Farmer"
    >
      <LoginForm role="farmer" />
    </AuthShell>
  );
}
