import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import {
  Store, LayoutDashboard, UserCheck, ShieldCheck, Package,
  Boxes, Inbox, Landmark, Bell, Menu, X, ArrowLeft, Globe
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function MerchantNav({ title, subtitle, completionPct = null }) {
  const loc = useLocation();
  const navigate = useNavigate();
  const { lang, setLang } = useLanguage();
  const { user, logout } = useAuth();
  const isHi = lang === "hi";
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const links = [
    { to: "/merchant/dashboard", label: isHi ? "डैशबोर्ड" : "Dashboard", icon: LayoutDashboard },
    { to: "/merchant/profile", label: isHi ? "व्यापार प्रोफ़ाइल" : "Profile", icon: UserCheck },
    { to: "/merchant/shop", label: isHi ? "मेरी दुकान" : "Shop / Kendra", icon: Store },
    { to: "/merchant/kyc", label: isHi ? "डेमो केवाईसी" : "Demo KYC", icon: ShieldCheck },
    { to: "/merchant/products", label: isHi ? "उत्पाद कैटलॉग" : "Products", icon: Package },
    { to: "/merchant/inventory", label: isHi ? "इन्वेंटरी" : "Inventory", icon: Boxes },
    { to: "/merchant/requests", label: isHi ? "किसान अनुरोध" : "Farmer Requests", icon: Inbox },
    { to: "/merchant/settlements", label: isHi ? "सेटलमेंट (पायलट)" : "Settlements", icon: Landmark },
    { to: "/merchant/notifications", label: isHi ? "सूचनाएं" : "Notifications", icon: Bell },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Control Bar */}
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/merchant/dashboard")}
              className="flex items-center gap-2 group text-left"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-600 to-indigo-800 flex items-center justify-center text-white shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform">
                <Store className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display font-bold text-slate-900 text-sm sm:text-base leading-tight">
                    {user?.business_name || (isHi ? "शक्ति कृषि सेवा केंद्र" : "Shakti Krishi Seva Kendra")}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full border border-indigo-200">
                    {isHi ? "मर्चेंट 2.0" : "Merchant 2.0"}
                  </span>
                </div>
                <p className="text-[11px] text-slate-500 font-medium">
                  {isHi ? "सीतापुर, उत्तर प्रदेश • पायलट मोड" : "Sitapur, UP • Pilot Mode"}
                </p>
              </div>
            </button>
          </div>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {completionPct !== null && (
              <div className="hidden md:flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1.5 rounded-full text-xs">
                <span className="text-slate-500 font-medium">{isHi ? "सेटअप:" : "Setup:"}</span>
                <span className="font-bold text-indigo-700">{completionPct}%</span>
                <div className="w-16 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-600 rounded-full transition-all duration-300"
                    style={{ width: `${completionPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Language Selector Toggle */}
            <button
              onClick={() => setLang(isHi ? "en" : "hi")}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-indigo-600" />
              <span>{isHi ? "English" : "हिन्दी"}</span>
            </button>

            {/* Logout button */}
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className="text-xs text-slate-600 hover:text-red-600 hidden sm:inline-flex"
            >
              {isHi ? "लॉगआउट" : "Log out"}
            </Button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-600 hover:bg-slate-100"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Desktop Navigation Tabs */}
        <nav className="hidden lg:flex items-center gap-1 overflow-x-auto py-2 border-t border-slate-100 no-scrollbar">
          {links.map((link) => {
            const Icon = link.icon;
            const isActive = loc.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-sm shadow-indigo-600/20 font-bold"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-slate-400"}`} />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 shadow-xl">
          <div className="space-y-1">
            {links.map((link) => {
              const Icon = link.icon;
              const isActive = loc.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                    isActive
                      ? "bg-indigo-600 text-white font-bold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? "text-white" : "text-slate-400"}`} />
                  <span>{link.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between">
            <Button
              variant="outline"
              size="sm"
              onClick={logout}
              className="w-full text-xs text-red-600 border-red-200 hover:bg-red-50"
            >
              {isHi ? "लॉगआउट करें" : "Sign Out"}
            </Button>
          </div>
        </div>
      )}

      {/* Page Title & Subtitle Bar (if provided) */}
      {(title || subtitle) && (
        <div className="bg-slate-50/80 border-t border-slate-100 py-3.5 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              {title && (
                <h1 className="text-base sm:text-lg font-bold font-display text-slate-900">
                  {title}
                </h1>
              )}
              {subtitle && (
                <p className="text-xs text-slate-500 mt-0.5">{subtitle}</p>
              )}
            </div>
            <Link
              to="/merchant/dashboard"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{isHi ? "मर्चेंट डैशबोर्ड पर वापस" : "Back to Dashboard"}</span>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
