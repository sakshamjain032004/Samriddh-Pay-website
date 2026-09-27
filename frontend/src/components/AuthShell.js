import React from "react";
import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { LanguageSelector } from "@/components/LanguageSelector";
import { useLanguage } from "@/context/LanguageContext";
import { ShieldCheck, Zap, Signal, ArrowLeft } from "lucide-react";

// Split auth layout: branded image panel (left) + form (right).
export function AuthShell({ children, role = "farmer", tagline, image }) {
  const isFarmer = role === "farmer";
  const { lang } = useLanguage();
  const isHindi = lang === "hi";

  const badges = [
    [ShieldCheck, isHindi ? "सुरक्षित डिजिटल भुगतान" : "Secure Digital Transactions"],
    [Zap, isHindi ? "आसान और तेज़ क्रेडिट" : "Faster & Simpler"],
    [Signal, isHindi ? "ग्रामीण भारत के लिए निर्मित" : "Built for Rural India"],
  ];

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Brand / image panel */}
      <div className="relative hidden overflow-hidden lg:block">
        <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className={`absolute inset-0 ${isFarmer ? "bg-gradient-to-br from-green-900/85 to-indigo-900/85" : "bg-gradient-to-br from-indigo-900/85 to-purple-900/85"}`} />
        <div className="relative flex h-full flex-col justify-between p-10 text-white">
          <Logo light />
          <div>
            <h2 className="font-display text-3xl font-bold leading-tight">
              {tagline || (isHindi ? "किसान की तरक्की, आसान क्रेडिट के साथ" : "Easy Credit for a Growing Farmer")}
            </h2>
            <div className="mt-8 space-y-3">
              {badges.map(([Icon, t]) => (
                <div key={t} className="flex items-center gap-3 text-sm text-white/90">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15"><Icon className="h-4 w-4" /></span>
                  {t}
                </div>
              ))}
            </div>
          </div>
          <p className="text-xs text-white/60">© {new Date().getFullYear()} Samriddh Pay — Designed for alignment with applicable digital lending principles & StartinUP requirements.</p>
        </div>
      </div>

      {/* Form panel */}
      <div className="flex flex-col bg-white">
        <div className="border-b border-slate-100 p-4 sm:p-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/login" className="flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-indigo-600 transition-colors">
              <ArrowLeft className="h-4 w-4" /> {isHindi ? "वापस" : "Back"}
            </Link>
            <div className="lg:hidden">
              <Logo />
            </div>
          </div>
          <LanguageSelector />
        </div>
        <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-10">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>
    </div>
  );
}
