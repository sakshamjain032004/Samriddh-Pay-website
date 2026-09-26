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
    { label: lang === "hi" ? "क्रेडिट" : "Credit", to: "/check-eligibility" },
    { label: lang === "hi" ? "लोन" : "Loans", to: "/loan-options" },
    { label: lang === "hi" ? "योजनाएँ" : "Plans", to: "/future-plan" },
    { label: lang === "hi" ? "हमारे बारे में" : "About Us", to: "/about" },
  ];

  const loginText = strings?.login || (lang === "hi" ? "लॉग इन करें" : "Log In");
  const getStartedText = strings?.getStarted || (lang === "hi" ? "शुरू करें →" : "Get Started →");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-indigo-100/70 bg-white/90 backdrop-blur-md shadow-sm" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-1.5 lg:flex">
          {navItems.map((n) => {
            const active = loc.pathname === n.to;
            return (
              <Link
                key={n.to}
                to={n.to}
                data-testid={`nav-${n.to.replace('/', '') || 'home'}`}
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active ? "text-indigo-600 bg-indigo-50/60" : "text-slate-700 hover:text-indigo-600 hover:bg-slate-50"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <LanguageSelector />
          <div className="hidden items-center gap-2.5 lg:flex">
            <Button
              variant="ghost"
              onClick={() => navigate("/login")}
              data-testid="nav-login-btn"
              className="text-slate-700 font-medium hover:bg-indigo-50 hover:text-indigo-700"
            >
              {loginText}
            </Button>
            <Button
              onClick={() => navigate("/login")}
              data-testid="nav-get-started-btn"
              className="bg-indigo-600 font-semibold text-white shadow-[0_4px_14px_rgba(79,70,229,0.35)] hover:bg-indigo-700 transition-all active:scale-[0.98]"
            >
              {getStartedText}
            </Button>
          </div>

          <div className="lg:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" data-testid="nav-mobile-toggle" aria-label="Open menu">
                  <Menu className="h-6 w-6 text-slate-800" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <div className="mt-6 flex flex-col gap-2">
                  {navItems.map((n) => (
                    <Link
                      key={n.to}
                      to={n.to}
                      onClick={() => setOpen(false)}
                      className="rounded-lg px-3 py-2.5 text-base font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
                    >
                      {n.label}
                    </Link>
                  ))}
                  <Link 
                    to="/contact" 
                    onClick={() => setOpen(false)} 
                    className="rounded-lg px-3 py-2.5 text-base font-semibold text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    {lang === "hi" ? "संपर्क करें" : "Contact"}
                  </Link>
                  <Button
                    onClick={() => { setOpen(false); navigate("/login"); }}
                    className="mt-4 bg-indigo-600 text-white font-semibold hover:bg-indigo-700"
                    data-testid="nav-mobile-login-btn"
                  >
                    {loginText} / {getStartedText}
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
