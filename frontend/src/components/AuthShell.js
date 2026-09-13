import React from "react";
import { Logo } from "@/components/Logo";
import { IMG } from "@/data/demo";
import { ShieldCheck, Zap, Signal } from "lucide-react";

// Split auth layout: branded image panel (left) + form (right).
export function AuthShell({ children, role = "farmer", tagline, image }) {
  const isFarmer = role === "farmer";
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand / image panel */}
      <div className="relative hidden overflow-hidden lg:block">
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className={`absolute inset-0 ${isFarmer ? "bg-gradient-to-br from-green-900/80 to-indigo-900/80" : "bg-gradient-to-br from-indigo-900/85 to-purple-900/80"}`} />
        <div className="relative flex h-full flex-col justify-between p-10 text-white">
          <Logo light />
          <div>
            <h2 className="font-display text-3xl font-bold leading-tight">{tagline}</h2>
            <div className="mt-8 space-y-3">
              {[[ShieldCheck, "Secure Payments"], [Zap, "Faster & Simpler"], [Signal, "Built for Rural India"]].map(([Icon, t]) => (
                <div key={t} className="flex items-center gap-3 text-sm text-white/90">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15"><Icon className="h-4 w-4" /></span>
                  {t}
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs text-white/60">© 2025 Samriddh Pay — Demo build for evaluation.</p>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex flex-col bg-white">
        <div className="border-b border-slate-100 p-5 lg:hidden">
          <Logo />
        </div>
        <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-10">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>
    </div>
  );
}
