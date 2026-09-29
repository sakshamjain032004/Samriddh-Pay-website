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
      {/* Brand / image panel (Desktop) */}
      <div className="relative hidden overflow-hidden lg:flex lg:flex-col justify-between bg-slate-950 p-8 xl:p-10 text-white">
        <div className="absolute inset-0">
          <img src={image} alt="Samriddh Pay" className="h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-black/40" />
        </div>
        
        <div className="relative z-10 flex items-center justify-between">
          <Logo light />
          <span className={`text-xs font-semibold px-3 py-1 rounded-full border backdrop-blur-md ${isFarmer ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" : "bg-indigo-500/20 text-indigo-300 border-indigo-500/40"}`}>
            {isHindi ? (isFarmer ? "किसान पोर्टल" : "मर्चेंट पोर्टल") : (isFarmer ? "Farmer Portal" : "Merchant Portal")}
          </span>
        </div>

        <div className="relative z-10 mt-auto pt-8">
          <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-5 border border-white/15 shadow-2xl">
            <h2 className="font-display text-xl sm:text-2xl font-bold leading-tight text-white">
              {tagline || (isHindi ? (isFarmer ? "किसान की तरक्की, आसान क्रेडिट के साथ" : "आपके व्यापार की नई उड़ान") : (isFarmer ? "Easy Credit for a Growing Farmer" : "Grow Your Business with Every Payment"))}
            </h2>
            <div className="mt-4 grid grid-cols-3 gap-2 pt-3 border-t border-white/10">
              {badges.map(([Icon, t]) => (
                <div key={t} className="flex items-center gap-2 text-xs text-white/90">
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${isFarmer ? "bg-emerald-500/30 text-emerald-300" : "bg-indigo-500/30 text-indigo-300"}`}><Icon className="h-3.5 w-3.5" /></span>
                  <span className="line-clamp-1">{t}</span>
                </div>
              ))}
            </div>
          </div>
          <p className="mt-4 text-[11px] text-white/60">© {new Date().getFullYear()} Samriddh Pay — Designed for alignment with applicable digital lending principles & StartinUP requirements.</p>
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

        {/* Mobile hero image banner */}
        {image && (
          <div className="lg:hidden w-full overflow-hidden border-b border-slate-100 bg-slate-900">
            <img src={image} alt="Samriddh Pay" className="w-full h-44 sm:h-56 object-cover object-center" />
          </div>
        )}

        <div className="flex flex-1 items-center justify-center px-5 py-8 sm:px-10">
          <div className="w-full max-w-md">{children}</div>
        </div>
      </div>
    </div>
  );
}
