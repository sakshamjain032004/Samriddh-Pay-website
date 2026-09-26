import React from "react";
import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { Linkedin, Twitter, Instagram, Youtube } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { lang, strings } = useLanguage();
  const f = strings?.footer || {};

  const links = [
    { label: f.links?.home || (lang === "hi" ? "होम" : "Home"), to: "/" },
    { label: f.links?.credit || (lang === "hi" ? "क्रेडिट" : "Credit"), to: "/check-eligibility" },
    { label: f.links?.loans || (lang === "hi" ? "लोन" : "Loans"), to: "/loan-options" },
    { label: f.links?.plans || (lang === "hi" ? "योजनाएँ" : "Plans"), to: "/future-plan" },
    { label: f.links?.about || (lang === "hi" ? "हमारे बारे में" : "About Us"), to: "/about" },
    { label: f.links?.contact || (lang === "hi" ? "संपर्क करें" : "Contact"), to: "/contact" },
    { label: f.links?.privacy || (lang === "hi" ? "गोपनीयता नीति" : "Privacy Policy"), to: "/about" },
    { label: f.links?.terms || (lang === "hi" ? "नियम एवं शर्तें" : "Terms & Conditions"), to: "/about" },
  ];

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5 items-start">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              {lang === "hi"
                ? "किसानों और ग्रामीण व्यापारियों के लिए पारदर्शी, आसान और भरोसेमंद डिजिटल क्रेडिट अनुभव।"
                : "A simple, transparent and trusted digital credit experience for farmers and rural businesses across Bharat."}
            </p>
            <div className="mt-4 text-xs text-slate-500 space-y-1">
              <p><strong>{lang === "hi" ? "पंजीकृत कार्यालय:" : "Registered Office:"}</strong> Level 4, IT Park, Gomti Nagar, Lucknow, UP - 226010</p>
              <p><strong>{lang === "hi" ? "ईमेल:" : "Email:"}</strong> support@samriddhpay.in</p>
            </div>
            <div className="mt-5 flex gap-2">
              {[Linkedin, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social link"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-900">{lang === "hi" ? "क्रेडिट सेवाएँ" : "Credit"}</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link to="/check-eligibility" className="hover:text-indigo-600 transition">{lang === "hi" ? "पात्रता जांच" : "Check Eligibility"}</Link></li>
                <li><Link to="/loan-options" className="hover:text-indigo-600 transition">{lang === "hi" ? "लोन विकल्प" : "Loan Options"}</Link></li>
                <li><Link to="/future-plan" className="hover:text-indigo-600 transition">{lang === "hi" ? "योजनाएँ" : "Plans"}</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-900">{lang === "hi" ? "कंपनी" : "Company"}</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link to="/" className="hover:text-indigo-600 transition">{lang === "hi" ? "होम" : "Home"}</Link></li>
                <li><Link to="/about" className="hover:text-indigo-600 transition">{lang === "hi" ? "हमारे बारे में" : "About Us"}</Link></li>
                <li><Link to="/contact" className="hover:text-indigo-600 transition">{lang === "hi" ? "संपर्क करें" : "Contact"}</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-900">{lang === "hi" ? "कानूनी" : "Legal"}</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link to="/about" className="hover:text-indigo-600 transition">{lang === "hi" ? "गोपनीयता नीति" : "Privacy Policy"}</Link></li>
                <li><Link to="/about" className="hover:text-indigo-600 transition">{lang === "hi" ? "नियम एवं शर्तें" : "Terms & Conditions"}</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-900">{lang === "hi" ? "पोर्टल" : "Portals"}</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link to="/farmer/login" className="hover:text-indigo-600 transition">{lang === "hi" ? "किसान लॉगिन" : "Farmer Login"}</Link></li>
                <li><Link to="/merchant/login" className="hover:text-indigo-600 transition">{lang === "hi" ? "व्यापारी लॉगिन" : "Merchant Login"}</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Quick Links Strip requested by user */}
        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-slate-600">
          {links.map((l, idx) => (
            <Link key={idx} to={l.to} className="hover:text-indigo-600 transition">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 sm:flex-row text-xs text-slate-500">
          <p>© 2026 {lang === "hi" ? "समृद्ध पे" : "Samriddh Pay"}. {lang === "hi" ? "सर्वाधिकार सुरक्षित। डिजिटल एग्रीकल्चर मिशन व स्टार्टअप इंडिया (आवेदित)।" : "All rights reserved. Supported by Startup India (Applied)."}</p>
          <div className="flex gap-4">
            <Link to="/about" className="hover:text-indigo-600">{lang === "hi" ? "गोपनीयता नीति" : "Privacy Policy"}</Link>
            <Link to="/about" className="hover:text-indigo-600">{lang === "hi" ? "नियम एवं शर्तें" : "Terms & Conditions"}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
