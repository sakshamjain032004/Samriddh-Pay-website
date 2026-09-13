import React, { useEffect } from "react";
import { AuthShell } from "@/components/AuthShell";
import { ForgotForm } from "@/components/auth/AuthForms";
import { IMG } from "@/data/demo";

export default function ForgotPassword() {
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <AuthShell role="farmer" image={IMG.fields2} tagline="We'll Help You Get Back In.">
      <ForgotForm />
    </AuthShell>
  );
}
