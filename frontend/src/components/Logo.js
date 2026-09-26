import React from "react";
import { Link } from "react-router-dom";
import { Sprout } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Logo({ light = false, compact = false, className = "" }) {
  const { lang, strings } = useLanguage();
  const subtitle = strings?.logoSubtitle || (lang === "hi" 
    ? "किसान की तरक्की, आसान क्रेडिट के साथ" 
    : "Easy Credit for a Growing Farmer");

  return (
    <Link to="/" className={`flex items-center gap-2.5 group ${className}`} data-testid="brand-logo">
      <span className="relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-700 shadow-[0_4px_14px_rgba(79,70,229,0.35)]">
        <Sprout className="h-5 w-5 text-white" strokeWidth={2.4} />
      </span>
      {!compact && (
        <span className="leading-tight">
          <span className={`block font-display text-[1.15rem] font-extrabold tracking-tight ${light ? "text-white" : "text-slate-900"}`}>
            {lang === "hi" ? "समृद्ध" : "Samriddh"}<span className="text-indigo-500"> {lang === "hi" ? "पे" : "Pay"}</span>
          </span>
          <span className={`block text-[0.62rem] sm:text-[0.65rem] font-medium tracking-normal ${light ? "text-indigo-200" : "text-slate-500"}`}>
            {subtitle}
          </span>
        </span>
      )}
    </Link>
  );
}
