import React, { useEffect } from "react";
import { useParams, Navigate } from "react-router-dom";
import { AuthShell } from "@/components/AuthShell";
import { RegisterForm } from "@/components/auth/AuthForms";
import { IMG } from "@/data/demo";

export default function Register() {
  const { role } = useParams();
  useEffect(() => { window.scrollTo(0, 0); }, []);
  if (role !== "farmer" && role !== "merchant") return <Navigate to="/login" replace />;
  const isFarmer = role === "farmer";
  return (
    <AuthShell
      role={role}
      image={isFarmer ? "/assets/farmer-login-hero.jpg" : "/assets/merchant-login-hero.jpg"}
      tagline={isFarmer ? "Join a Smarter Way to Pay." : "Take Your Business Digital."}
    >
      <RegisterForm role={role} />
    </AuthShell>
  );
}
