import React, { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ArrowRight } from "lucide-react";

const NAV = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "How It Works", to: "/how-it-works" },
  { label: "Solutions", to: "/solutions" },
  { label: "Market", to: "/market" },
  { label: "Impact", to: "/impact" },
  { label: "About", to: "/about" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? "border-b border-indigo-100/70 bg-white/85 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {NAV.map((n) => {
            const active = loc.pathname === n.to;
            return (
              <Link
                key={n.to}
                to={n.to}
                data-testid={`nav-${n.label.toLowerCase().replace(/\s+/g, "-")}`}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  active ? "text-indigo-600" : "text-slate-600 hover:text-indigo-600"
                }`}
              >
                {n.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          <Button
            variant="ghost"
            onClick={() => navigate("/login")}
            data-testid="nav-login-btn"
            className="text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
          >
            Login
          </Button>
          <Button
            onClick={() => navigate("/login")}
            data-testid="nav-get-started-btn"
            className="bg-indigo-600 text-white shadow-[0_4px_14px_rgba(79,70,229,0.35)] hover:bg-indigo-700"
          >
            Get Started <ArrowRight className="h-4 w-4" />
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
              <div className="mt-4 flex flex-col gap-1">
                {NAV.map((n) => (
                  <Link
                    key={n.to}
                    to={n.to}
                    onClick={() => setOpen(false)}
                    className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    {n.label}
                  </Link>
                ))}
                <Link to="/contact" onClick={() => setOpen(false)} className="rounded-lg px-3 py-2.5 text-base font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700">Contact</Link>
                <Button
                  onClick={() => { setOpen(false); navigate("/login"); }}
                  className="mt-3 bg-indigo-600 text-white hover:bg-indigo-700"
                  data-testid="nav-mobile-login-btn"
                >
                  Login / Get Started
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
