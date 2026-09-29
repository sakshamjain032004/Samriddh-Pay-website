import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { LanguageSelector } from "@/components/LanguageSelector";
import { useLanguage } from "@/context/LanguageContext";
import {
  ShieldCheck,
  Zap,
  Wheat,
  Store,
  Compass,
  Sparkles,
  Boxes,
  Users,
  ArrowLeft,
} from "lucide-react";

export function AuthShell({
  children,
  role = "farmer",
  tagline,
  image,
  isRegister = false,
  isForgotPassword = false,
}) {
  const navigate = useNavigate();
  const isFarmer = role === "farmer";
  const { lang } = useLanguage();
  const isHindi = lang === "hi";

  // Farmer Journey Steps (Product journey visualization only - no approval claims)
  const farmerSteps = isHindi
    ? ["लॉगिन", "प्रोफ़ाइल", "KYC", "खेत", "मिट्टी जांच", "पात्रता", "इनपुट"]
    : ["Login", "Profile", "KYC", "Farm", "Soil Test", "Eligibility", "Inputs"];

  // Merchant Journey Steps (Product journey visualization only)
  const merchantSteps = isHindi
    ? ["लॉगिन", "बिज़नेस प्रोफ़ाइल", "दुकान सेटअप", "डेमो KYC", "उत्पाद", "इन्वेंटरी", "किसान अनुरोध"]
    : ["Login", "Business Profile", "Shop Setup", "Demo KYC", "Products", "Inventory", "Farmer Requests"];

  const journeySteps = isFarmer ? farmerSteps : merchantSteps;

  // 3 Compact Value Points
  const farmerValues = [
    [ShieldCheck, isHindi ? "सुरक्षित डिजिटल अनुभव" : "Secure Digital Experience"],
    [Zap, isHindi ? "आसान और सरल प्रक्रिया" : "Faster & Simpler Process"],
    [Sparkles, isHindi ? "ग्रामीण भारत के लिए बनाया गया" : "Built for Rural India"],
  ];

  const merchantValues = [
    [Store, isHindi ? "अपनी दुकान प्रबंधित करें" : "Manage Your Store"],
    [Boxes, isHindi ? "इन्वेंटरी ट्रैक करें" : "Track Inventory"],
    [Users, isHindi ? "किसानों के अनुरोध संभालें" : "Respond to Farmer Requests"],
  ];

  const valuePoints = isFarmer ? farmerValues : merchantValues;

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-50 font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 lg:grid lg:grid-cols-12">
      {/* ========================================================
          LEFT COLUMN: Visual Storytelling & Role Brand Area (58%)
          ======================================================== */}
      <div className="relative hidden overflow-hidden lg:col-span-7 xl:col-span-7 lg:flex lg:flex-col justify-between bg-slate-950 p-8 xl:p-12 text-white">
        {/* Full-Height Background Image */}
        <div className="absolute inset-0">
          <img
            src={image || (isFarmer ? "/assets/farmer-login-hero.jpg" : "/assets/merchant-login-hero.jpg")}
            alt={isFarmer ? "Indian Farmer in agricultural field" : "Agri-retail merchant in store"}
            className="h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-slate-950/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/40 via-transparent to-slate-950/30" />
        </div>

        {/* Top Header: Logo + Role Badge */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="rounded-xl bg-slate-950/40 px-3 py-1.5 backdrop-blur-md border border-white/10">
            <Logo light />
          </div>
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-1.5 rounded-full border backdrop-blur-md shadow-sm uppercase tracking-wider ${
              isFarmer
                ? "bg-emerald-500/20 text-emerald-300 border-emerald-400/40"
                : "bg-indigo-500/20 text-indigo-300 border-indigo-400/40"
            }`}
          >
            {isFarmer ? <Wheat className="h-3.5 w-3.5" /> : <Store className="h-3.5 w-3.5" />}
            {isHindi
              ? isFarmer
                ? "किसान पोर्टल"
                : "मर्चेंट पोर्टल"
              : isFarmer
              ? "Farmer Portal"
              : "Merchant Portal"}
          </span>
        </div>

        {/* Bottom Area: Brand Message + Product Journey + Value Strip */}
        <div className="relative z-10 mt-auto pt-10 space-y-4">
          
          {/* Main Role Storytelling Box */}
          <div className="rounded-2xl sm:rounded-3xl bg-slate-900/75 backdrop-blur-md p-5 sm:p-6 border border-white/15 shadow-2xl">
            {isFarmer ? (
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  {isHindi ? "किसान की समृद्धि, हर लेन-देन में" : "Easy Credit for a Growing Farmer"}
                </h2>
                <p className="mt-1 text-sm font-medium text-emerald-300">
                  {isHindi ? "Easy Credit for a Growing Farmer" : "किसान की समृद्धि, हर लेन-देन में"}
                </p>
              </div>
            ) : (
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                  {isHindi ? "ग्रामीण व्यापार को बनाएं और स्मार्ट" : "Powering Smarter Rural Commerce"}
                </h2>
                <p className="mt-1 text-sm font-medium text-indigo-300">
                  {isHindi
                    ? "समृद्ध पे के साथ अपनी दुकान, इन्वेंटरी और किसान अनुरोध प्रबंधित करें।"
                    : "Manage your store, inventory and farmer requests with Samriddh Pay."}
                </p>
              </div>
            )}

            {/* Compact Product Journey Visualization (Desktop) */}
            {!isForgotPassword && (
              <div className="mt-4 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-[11px] font-bold text-white/90 uppercase tracking-wider flex items-center gap-1.5">
                    <Compass className={`h-3.5 w-3.5 ${isFarmer ? "text-emerald-400" : "text-indigo-400"}`} />
                    {isHindi
                      ? isFarmer
                        ? "आपकी समृद्ध पे यात्रा"
                        : "आपकी मर्चेंट यात्रा"
                      : isFarmer
                      ? "Your Samriddh Pay Journey"
                      : "Your Merchant Journey"}
                  </span>
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                      isFarmer
                        ? "text-emerald-300 bg-emerald-500/20 border-emerald-500/30"
                        : "text-indigo-300 bg-indigo-500/20 border-indigo-500/30"
                    }`}
                  >
                    {isRegister
                      ? isHindi
                        ? "पंजीकरण"
                        : "Registration"
                      : isHindi
                      ? "चरण 1: लॉगिन"
                      : "Step 1: Login"}
                  </span>
                </div>

                <div className="flex items-center gap-1 overflow-x-auto pb-1 text-[11px]">
                  {journeySteps.map((step, idx) => {
                    const isActive = idx === 0;
                    return (
                      <React.Fragment key={idx}>
                        <div
                          className={`flex items-center gap-1 rounded-lg px-2 py-1 shrink-0 transition-colors ${
                            isActive
                              ? isFarmer
                                ? "bg-emerald-500 text-white font-bold shadow-md shadow-emerald-500/30"
                                : "bg-indigo-600 text-white font-bold shadow-md shadow-indigo-600/30"
                              : "bg-white/5 text-white/70"
                          }`}
                        >
                          <span className="text-[9px] font-mono opacity-80">{idx + 1}.</span>
                          <span className="truncate max-w-[85px]">{step}</span>
                        </div>
                        {idx < journeySteps.length - 1 && (
                          <span className="text-white/30 text-xs shrink-0 px-0.5">→</span>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 3 Compact Value Strip */}
            <div className="mt-4 pt-3.5 border-t border-white/10 grid grid-cols-3 gap-2">
              {valuePoints.map(([Icon, label], idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 p-2 text-xs text-white"
                >
                  <span
                    className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${
                      isFarmer ? "bg-emerald-500/30 text-emerald-300" : "bg-indigo-500/30 text-indigo-300"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <span className="font-medium text-[10px] sm:text-[11px] leading-tight text-white/90 line-clamp-2">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Safe Attribution */}
          <p className="text-[11px] text-white/50 pl-1">
            © {new Date().getFullYear()} Samriddh Pay — Built for Rural Indian Farmers & Commerce
          </p>
        </div>

        {/* Organic Curved Wave Transition (Desktop Only) */}
        <svg
          className="hidden lg:block absolute -right-[1px] top-0 bottom-0 h-full w-10 xl:w-14 z-20 pointer-events-none fill-white"
          viewBox="0 0 100 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,0 C40,200 80,350 40,550 C10,700 70,850 0,1000 L100,1000 L100,0 Z" />
        </svg>
      </div>

      {/* ========================================================
          RIGHT COLUMN: Clean White Authentication Panel (42%)
          ======================================================== */}
      <div className="relative flex flex-col justify-between bg-white lg:col-span-5 xl:col-span-5 min-h-screen">
        
        {/* Top Header Controls: Back to Home + Language Selector */}
        <header className="flex items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/")}
              data-testid="auth-back-home"
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs sm:text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label={isHindi ? "होम पर वापस जाएं" : "Back to Home"}
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{isHindi ? "होम पर वापस जाएं" : "Back to Home"}</span>
            </button>
            <div className="lg:hidden">
              <Logo />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSelector />
          </div>
        </header>

        {/* Mobile Header Image & Role Banner */}
        <div className="lg:hidden relative overflow-hidden bg-slate-900 border-b border-slate-100">
          <img
            src={image || (isFarmer ? "/assets/farmer-login-hero.jpg" : "/assets/merchant-login-hero.jpg")}
            alt="Samriddh Pay"
            className="w-full h-44 sm:h-52 object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
          <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-3 py-1 rounded-full border backdrop-blur-md shadow-sm uppercase ${
                isFarmer
                  ? "bg-emerald-500/25 text-emerald-300 border-emerald-400/40"
                  : "bg-indigo-500/25 text-indigo-300 border-indigo-400/40"
              }`}
            >
              {isFarmer ? <Wheat className="h-3 w-3" /> : <Store className="h-3 w-3" />}
              {isHindi
                ? isFarmer
                  ? "किसान पोर्टल"
                  : "मर्चेंट पोर्टल"
                : isFarmer
                ? "Farmer Portal"
                : "Merchant Portal"}
            </span>
            <span className="text-[10px] font-medium text-white/80">
              {isFarmer
                ? isHindi
                  ? "किसान की समृद्धि"
                  : "Growing Farmer"
                : isHindi
                ? "ग्रामीण व्यापार"
                : "Rural Commerce"}
            </span>
          </div>
        </div>

        {/* Form Container (Vertically Centered) */}
        <div className="flex flex-1 items-center justify-center px-5 py-8 sm:px-8 sm:py-10">
          <div className="w-full max-w-[430px]">{children}</div>
        </div>

        {/* Bottom Safety Spacer for Mobile & Voice Assistant */}
        <div className="h-6 sm:h-8" />
      </div>
    </div>
  );
}
