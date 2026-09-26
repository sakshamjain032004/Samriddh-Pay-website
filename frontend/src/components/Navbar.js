import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ArrowRight } from "lucide-react";
import { LanguageSelector } from "@/components/LanguageSelector";
import { useLanguage } from "@/context/LanguageContext";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const navigate = useNavigate();
  const { lang, strings } = useLanguage();

  const navItems = [
    { label: lang === "hi" ? "होम" : "Home", to: "/" },
    { label: lang === "hi" ? "उत्पाद" : "Products", to: "/products" },
    { label: lang === "hi" ? "प्रक्रिया" : "How It Works", to: "/how-it-works" },
    { label: lang === "hi" ? "समाधान" : "Solutions", to: "/solutions" },
    { label: lang === "hi" ? "रोडमैप" : "Roadmap", to: "/future-plan" },
    { label: lang === "hi" ? "निवेशक" : "Investors", to: "/investors" },
    { label: lang === "hi" ? "हमारे बारे में" : "About Us", to: "/about" },
  ];

  const loginText = strings?.login || (lang === "hi" ? "लॉग इन" : "Log In");
  const checkEligibilityText = lang === "hi" ? "पात्रता जांचें" : "Check Eligibility";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-indigo-100/70 bg-white/95 backdrop-blur-md shadow-sm" : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 xl:gap-1.5 lg:flex">
          {navItems.map((n) => {
            const active = loc.pathname === n.to;
            return (
              <Link
                key={n.to}
                to={n.to}
                data-testid={`nav-${n.to.replace('/', '') || 'home'}`}
                className={`rounded-lg px-2.5 py-1.5 xl:px-3 text-xs xl:text-sm font-semibold transition-colors ${
                  active ? "text-indigo-600 bg-indigo-50/70" : "text-slate-700 hover:text-indigo-600 hover:bg-slate-50"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5">
          <LanguageSelector />
          <div className="hidden items-center gap-2 lg:flex">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/login")}
              data-testid="nav-login-btn"
              className="text-slate-700 font-medium hover:bg-indigo-50 hover:text-indigo-700 text-xs xl:text-sm"
            >
              {loginText}
            </Button>
            <Button
              size="sm"
              onClick={() => navigate("/check-eligibility")}
              data-testid="nav-eligibility-btn"
              className="bg-indigo-600 font-semibold text-white shadow-[0_4px_12px_rgba(79,70,229,0.3)] hover:bg-indigo-700 transition-all active:scale-[0.98] text-xs xl:text-sm"
            >
              {checkEligibilityText} →
            </Button>
          </div>

          <div className="lg:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" data-testid="nav-mobile-toggle" aria-label="Open menu">
                  <Menu className="h-6 w-6 text-slate-800" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 overflow-y-auto">
                <div className="mt-6 flex flex-col gap-1.5">
                  <div className="pb-3 border-b border-slate-100">
                    <span className="text-xs uppercase font-bold tracking-wider text-slate-400">
                      {lang === "hi" ? "नेविगेशन" : "Navigation"}
                    </span>
                  </div>
                  {navItems.map((n) => (
                    <Link
                      key={n.to}
                      to={n.to}
                      onClick={() => setOpen(false)}
                      className={`rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                        loc.pathname === n.to ? "bg-indigo-50 text-indigo-700 font-bold" : "text-slate-700 hover:bg-slate-50"
                      }`}
                    >
                      {n.label}
                    </Link>
                  ))}
                  <Link 
                    to="/contact" 
                    onClick={() => setOpen(false)} 
                    className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    {lang === "hi" ? "संपर्क करें" : "Contact"}
                  </Link>

                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2">
                    <Button
                      onClick={() => { setOpen(false); navigate("/check-eligibility"); }}
                      className="w-full bg-indigo-600 text-white font-semibold hover:bg-indigo-700 text-sm shadow-md"
                      data-testid="nav-mobile-eligibility-btn"
                    >
                      {checkEligibilityText} →
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => { setOpen(false); navigate("/login"); }}
                      className="w-full border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 text-sm"
                      data-testid="nav-mobile-login-btn"
                    >
                      {loginText}
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
