import React from "react";
import { useNavigate } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { LanguageSelector } from "@/components/LanguageSelector";
import { useLanguage } from "@/context/LanguageContext";
import { Wheat, Store, ArrowLeft } from "lucide-react";

export function AuthShell({
  children,
  role = "farmer",
  image,
  isRegister = false,
  isForgotPassword = false,
}) {
  const navigate = useNavigate();
  const isFarmer = role === "farmer";
  const { lang } = useLanguage();
  const isHindi = lang === "hi";

  return (
    <div className="relative min-h-screen lg:h-screen overflow-x-hidden bg-slate-50 font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 lg:grid lg:grid-cols-12">
      {/* ========================================================
          LEFT COLUMN: Premium Minimal Visual & Brand Area (50%)
          ======================================================== */}
      <div className="relative hidden overflow-hidden lg:col-span-6 xl:col-span-6 lg:flex lg:flex-col justify-between bg-slate-950 p-6 xl:p-10 text-white lg:h-screen">
        {/* Full-Height Background Image */}
        <div className="absolute inset-0">
          <img
            src={image || (isFarmer ? "/assets/farmer-login-hero.jpg" : "/assets/merchant-login-hero.jpg")}
            alt={isFarmer ? "Indian Farmer in agricultural field" : "Agri-retail merchant in store"}
            className="h-full w-full object-cover object-center"
          />
          {/* Subtle Balanced Gradients for High Readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-slate-950/40" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/40 via-transparent to-slate-950/20" />
        </div>

        {/* Top Header: Logo + Role Badge */}
        <div className="relative z-10 flex items-center justify-between gap-4">
          <div className="rounded-xl bg-slate-950/50 px-3 py-1.5 backdrop-blur-md border border-white/10 shadow-sm">
            <Logo light />
          </div>
          <span
            className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border backdrop-blur-md shadow-sm uppercase tracking-wider ${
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

        {/* Bottom Area: Clean Minimal Brand Messaging (Compact to never clip) */}
        <div className="relative z-10 mt-auto pb-2 sm:pb-3">
          <div className="max-w-md">
            {isFarmer ? (
              <div>
                <h2 className="font-display text-xl sm:text-2xl xl:text-3xl font-extrabold text-white tracking-tight leading-snug drop-shadow-sm">
                  {isHindi ? "किसान की समृद्धि, हर लेन-देन में" : "Easy Credit for a Growing Farmer"}
                </h2>
                <p className="mt-1 text-sm sm:text-base font-semibold text-emerald-300">
                  {isHindi ? "Easy Credit for a Growing Farmer" : "किसान की समृद्धि, हर लेन-देन में"}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-200/90 leading-normal">
                  {isHindi
                    ? "बढ़ते किसानों की ज़रूरतों को ध्यान में रखकर बनाया गया।"
                    : "Built around the needs of growing farmers."}
                </p>
              </div>
            ) : (
              <div>
                <h2 className="font-display text-xl sm:text-2xl xl:text-3xl font-extrabold text-white tracking-tight leading-snug drop-shadow-sm">
                  {isHindi ? "ग्रामीण व्यापार को बनाएं और स्मार्ट" : "Powering Smarter Rural Commerce"}
                </h2>
                <p className="mt-1 text-sm sm:text-base font-semibold text-indigo-300">
                  {isHindi ? "Powering Smarter Rural Commerce" : "ग्रामीण व्यापार को बनाएं और स्मार्ट"}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-slate-200/90 leading-normal">
                  {isHindi
                    ? "समृद्ध पे के साथ अपनी दुकान, उत्पाद और किसान अनुरोध प्रबंधित करें।"
                    : "Manage your store, products and farmer requests with Samriddh Pay."}
                </p>
              </div>
            )}
          </div>

          {/* Footer Safe Attribution */}
          <p className="mt-3 text-[11px] text-white/50">
            © {new Date().getFullYear()} Samriddh Pay — Built for Rural Indian Farmers & Commerce
          </p>
        </div>

        {/* Smooth Subtle Curved Transition (Desktop Only) */}
        <svg
          className="hidden lg:block absolute -right-[1px] top-0 bottom-0 h-full w-8 xl:w-12 z-20 pointer-events-none fill-white"
          viewBox="0 0 100 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path d="M0,0 C35,250 65,400 35,600 C15,750 50,880 0,1000 L100,1000 L100,0 Z" />
        </svg>
      </div>

      {/* ========================================================
          RIGHT COLUMN: Clean Minimal Authentication Panel (50%)
          ======================================================== */}
      <div className="relative flex flex-col justify-between bg-white lg:col-span-6 xl:col-span-6 min-h-screen lg:h-screen lg:overflow-y-auto">
        
        {/* Top Header Controls: Back to Home + Language Selector */}
        <header className="shrink-0 flex items-center justify-between gap-3 border-b border-slate-100 px-4 py-2.5 sm:px-8 sm:py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/")}
              data-testid="auth-back-home"
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs sm:text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              aria-label={isHindi ? "← होम पर वापस जाएं" : "← Back to Home"}
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{isHindi ? "← होम पर वापस जाएं" : "← Back to Home"}</span>
            </button>
            <div className="lg:hidden">
              <Logo />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSelector />
          </div>
        </header>

        {/* Mobile Compact Header Image & Role Banner */}
        <div className="lg:hidden relative overflow-hidden bg-slate-900 border-b border-slate-100">
          <img
            src={image || (isFarmer ? "/assets/farmer-login-hero.jpg" : "/assets/merchant-login-hero.jpg")}
            alt={isFarmer ? "Indian Farmer" : "Agri Retail Merchant"}
            className={`w-full h-44 sm:h-52 object-cover ${
              isFarmer ? "object-[center_14%]" : "object-[center_16%]"
            }`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
            <span
              className={`inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-0.5 rounded-full border backdrop-blur-md shadow-sm uppercase ${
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

        {/* Clean Form Container (Centered with Voice Assistant Clearance) */}
        <div className="flex flex-1 items-center justify-center px-4 py-2 sm:px-6 lg:pr-40 lg:pl-4">
          <div className="w-full max-w-[330px]">{children}</div>
        </div>
      </div>
    </div>
  );
}






