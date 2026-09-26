import React, { useState, useRef, useEffect } from "react";
import { Globe, Check } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function LanguageSelector() {
  const { lang, setLang } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentLabel = lang === "hi" ? "हिन्दी" : "English";

  return (
    <div className="relative inline-block text-left" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Select Language"
        className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white/95 px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-700 shadow-sm transition-all hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-indigo-700 focus:outline-none"
      >
        <Globe className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-indigo-600" />
        <span>{currentLabel}</span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-36 overflow-hidden rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl transition-all">
          <button
            onClick={() => {
              setLang("hi");
              setIsOpen(false);
            }}
            className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs sm:text-sm font-medium transition-colors ${
              lang === "hi"
                ? "bg-indigo-50 font-bold text-indigo-700"
                : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            <span>🇮🇳 हिन्दी</span>
            {lang === "hi" && <Check className="h-3.5 w-3.5 text-indigo-600" />}
          </button>
          <button
            onClick={() => {
              setLang("en");
              setIsOpen(false);
            }}
            className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs sm:text-sm font-medium transition-colors ${
              lang === "en"
                ? "bg-indigo-50 font-bold text-indigo-700"
                : "text-slate-700 hover:bg-slate-100"
            }`}
          >
            <span>🇬🇧 English</span>
            {lang === "en" && <Check className="h-3.5 w-3.5 text-indigo-600" />}
          </button>
        </div>
      )}
    </div>
  );
}
