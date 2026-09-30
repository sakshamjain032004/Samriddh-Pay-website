import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { VideoModal } from "@/components/VideoModal";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { LanguageSelector } from "@/components/LanguageSelector";
import { Wheat, Store, ArrowRight, CheckCircle2, PlayCircle, Sparkles } from "lucide-react";

export default function LoginGateway() {
  const navigate = useNavigate();
  const { startDemo } = useAuth();
  const { lang } = useLanguage();
  const [video, setVideo] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const isHindi = lang === "hi";

  const goDemo = (role) => {
    startDemo(role);
    navigate(`/${role}/dashboard`);
  };

  const roles = [
    {
      key: "farmer",
      route: "/farmer/login",
      icon: Wheat,
      badgeText: isHindi ? "किसान" : "FARMER",
      roleLabel: isHindi ? "किसान / ग्राहक" : "Farmer / Customer",
      headline: isHindi
        ? "आपका खेत। आपकी ज़रूरतें। एक आसान सफर।"
        : "Your farm. Your needs. One simple journey.",
      image: "/assets/farmer-login-hero.jpg",
      imageAlt: isHindi ? "खेत में भारतीय किसान" : "Indian farmer in green crop field",
      benefits: isHindi
        ? [
            "अपनी किसान प्रोफ़ाइल प्रबंधित करें",
            "सांकेतिक पात्रता देखें",
            "अपने आवेदन ट्रैक करें",
          ]
        : [
            "Manage your farm profile",
            "Explore indicative eligibility",
            "Track your applications",
          ],
      ctaText: isHindi ? "किसान के रूप में जारी रखें" : "Continue as Farmer",
      accent: "emerald",
    },
    {
      key: "merchant",
      route: "/merchant/login",
      icon: Store,
      badgeText: isHindi ? "मर्चेंट" : "MERCHANT",
      roleLabel: isHindi ? "मर्चेंट / व्यवसाय" : "Merchant / Business",
      headline: isHindi
        ? "एक स्मार्ट डिजिटल वर्कस्पेस के साथ अपना व्यवसाय बढ़ाएं।"
        : "Grow your business with a smarter digital workspace.",
      image: "/assets/merchant-login-hero.jpg",
      imageAlt: isHindi ? "कृषि सेवा केंद्र दुकान में मर्चेंट" : "Agri-retail merchant at digital storefront",
      benefits: isHindi
        ? [
            "उत्पाद और इन्वेंटरी प्रबंधित करें",
            "किसानों के अनुरोध प्राप्त करें",
            "मर्चेंट गतिविधि ट्रैक करें",
          ]
        : [
            "Manage products & inventory",
            "Receive farmer requests",
            "Track merchant activity",
          ],
      ctaText: isHindi ? "मर्चेंट के रूप में जारी रखें" : "Continue as Merchant",
      accent: "indigo",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-50/70 font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900 flex flex-col justify-between">
      {/* Subtle Background Glows */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-faint opacity-40" />
      <div className="pointer-events-none absolute -top-32 right-1/4 -z-10 h-96 w-96 rounded-full bg-indigo-100/40 blur-3xl" />
      <div className="pointer-events-none absolute top-48 left-1/4 -z-10 h-80 w-80 rounded-full bg-emerald-100/30 blur-3xl" />

      {/* Main Container */}
      <div className="mx-auto w-full max-w-5xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
        
        {/* 1. Page Header */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="shrink-0 transition-transform duration-200 hover:scale-[1.02]">
            <Logo />
          </div>

          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <LanguageSelector />
            <button
              onClick={() => navigate("/")}
              data-testid="gateway-home-btn"
              className="inline-flex items-center gap-1 rounded-full px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
              aria-label={isHindi ? "होम पर वापस जाएं" : "Back to Home"}
            >
              <span>{isHindi ? "← होम पर वापस जाएं" : "← Back to Home"}</span>
            </button>
          </div>
        </header>

        {/* 2. Main Heading & Subheading */}
        <div className="mt-9 sm:mt-12 text-center max-w-2xl mx-auto">
          <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight text-slate-900 leading-tight">
            {isHindi ? "समृद्ध पे में आपका स्वागत है" : "Welcome to Samriddh Pay"}
          </h1>
          <p className="mt-2.5 sm:mt-3 text-base sm:text-lg font-medium text-slate-500">
            {isHindi ? "अपनी यात्रा चुनें" : "Choose your journey"}
          </p>
        </div>

        {/* 3. Role Selection Cards (Two-Column Balanced Grid) */}
        <div className="mt-8 sm:mt-11 grid gap-6 sm:gap-8 md:grid-cols-2 items-stretch">
          {roles.map((r) => {
            const isFarmer = r.key === "farmer";
            const RoleIcon = r.icon;

            return (
              <div
                key={r.key}
                data-testid={`gateway-card-${r.key}`}
                tabIndex={0}
                role="region"
                aria-label={r.roleLabel}
                onKeyDown={(e) => {
                  if (e.key === "Enter") navigate(r.route);
                }}
                className={`group relative flex flex-col overflow-hidden rounded-2xl sm:rounded-3xl border bg-white shadow-sm transition-all duration-200 ease-out hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-within:ring-2 ${
                  isFarmer
                    ? "border-slate-200/90 hover:border-emerald-300 focus-within:ring-emerald-500"
                    : "border-slate-200/90 hover:border-indigo-300 focus-within:ring-indigo-500"
                }`}
              >
                {/* Top Image Banner with Small Badge */}
                <div className="relative h-48 sm:h-52 w-full overflow-hidden rounded-t-2xl sm:rounded-t-3xl bg-slate-100">
                  <img
                    src={r.image}
                    alt={r.imageAlt}
                    className={`h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] ${
                      isFarmer ? "object-[center_14%]" : "object-[center_16%]"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 via-slate-950/15 to-transparent pointer-events-none" />

                  {/* Role Badge Overlay */}
                  <div className="absolute top-3.5 left-3.5">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-[11px] font-bold tracking-wide uppercase shadow-md backdrop-blur-sm ${
                        isFarmer
                          ? "text-emerald-800 border border-emerald-100/90"
                          : "text-indigo-800 border border-indigo-100/90"
                      }`}
                    >
                      <RoleIcon className={`h-3.5 w-3.5 ${isFarmer ? "text-emerald-600" : "text-indigo-600"}`} />
                      <span>{r.badgeText}</span>
                    </span>
                  </div>
                </div>

                {/* Card Content Area */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  {/* Role Label */}
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${
                      isFarmer ? "text-emerald-700" : "text-indigo-700"
                    }`}
                  >
                    {r.roleLabel}
                  </span>

                  {/* Card Headline */}
                  <h2 className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-slate-900 leading-snug">
                    {r.headline}
                  </h2>

                  {/* 3 Concise Benefits */}
                  <ul className="mt-5 space-y-2.5 flex-1">
                    {r.benefits.map((b, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-600 leading-snug">
                        <CheckCircle2
                          className={`h-4 w-4 mt-0.5 shrink-0 ${
                            isFarmer ? "text-emerald-600" : "text-indigo-600"
                          }`}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <div className="mt-6 sm:mt-7">
                    <button
                      onClick={() => navigate(r.route)}
                      data-testid={`gateway-continue-${r.key}`}
                      className={`group/btn flex w-full items-center justify-center gap-2 rounded-xl py-3.5 px-5 text-sm sm:text-base font-semibold text-white shadow-sm transition-all duration-200 active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                        isFarmer
                          ? "bg-emerald-600 hover:bg-emerald-700 hover:shadow-emerald-600/20 focus:ring-emerald-500"
                          : "bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-600/20 focus:ring-indigo-500"
                      }`}
                    >
                      <span>{r.ctaText}</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-1 group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4. Streamlined Secondary Exploration / Demo Section */}
        <div className="mt-9 sm:mt-11 rounded-2xl sm:rounded-3xl border border-slate-200/90 bg-white/80 p-5 sm:p-6 backdrop-blur-sm shadow-sm max-w-4xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700">
                <Sparkles className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">
                  {isHindi ? "पहले प्लेटफॉर्म को समझना चाहते हैं?" : "Want to explore the platform first?"}
                </p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {isHindi
                    ? "बिना खाता बनाए डेमो मोड में हमारे इंटरैक्टिव वर्कफ़्लो को आज़माएं।"
                    : "Try our interactive workflows in demonstration mode — no account needed."}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 shrink-0">
              <Button
                variant="outline"
                onClick={() => goDemo("farmer")}
                data-testid="gateway-farmer-demo"
                className="rounded-xl border-emerald-200 text-emerald-700 hover:bg-emerald-50 text-xs sm:text-sm font-semibold h-9 px-3.5"
              >
                {isHindi ? "किसान डेमो" : "Farmer Demo"}
              </Button>
              <Button
                variant="outline"
                onClick={() => goDemo("merchant")}
                data-testid="gateway-merchant-demo"
                className="rounded-xl border-indigo-200 text-indigo-700 hover:bg-indigo-50 text-xs sm:text-sm font-semibold h-9 px-3.5"
              >
                {isHindi ? "मर्चेंट डेमो" : "Merchant Demo"}
              </Button>
              <Button
                variant="ghost"
                onClick={() => setVideo(true)}
                data-testid="gateway-watch-demo"
                className="rounded-xl text-slate-600 hover:text-indigo-600 text-xs sm:text-sm font-semibold h-9 px-3"
              >
                <PlayCircle className="h-4 w-4 mr-1 text-slate-500" />
                {isHindi ? "वीडियो डेमो" : "Watch Tour"}
              </Button>
            </div>
          </div>
        </div>

      </div>

      {/* Safe bottom spacer for mobile and Voice Assistant */}
      <div className="h-10 sm:h-12" />

      {/* Video Modal */}
      <VideoModal open={video} onOpenChange={setVideo} />
    </div>
  );
}
