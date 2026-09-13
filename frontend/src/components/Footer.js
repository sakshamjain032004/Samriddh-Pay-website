import React from "react";
import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { Linkedin, Twitter, Instagram, Youtube } from "lucide-react";

const COLS = [
  { title: "Product", links: [["Products", "/products"], ["How It Works", "/how-it-works"], ["Solutions", "/solutions"], ["Login", "/login"]] },
  { title: "Company", links: [["About", "/about"], ["Impact", "/impact"], ["Contact", "/contact"], ["Market", "/market"]] },
  { title: "For Evaluators", links: [["Business Model", "/business-model"], ["Roadmap", "/roadmap"], ["Farmer Demo", "/login"], ["Merchant Demo", "/login"]] },
];

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
              Building a simpler, more transparent digital payment experience for farmers, merchants and
              businesses across the agricultural ecosystem.
            </p>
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
          {COLS.map((c) => (
            <div key={c.title}>
              <h4 className="text-sm font-semibold text-slate-900">{c.title}</h4>
              <ul className="mt-4 space-y-2.5">
                {c.links.map(([label, to]) => (
                  <li key={label}>
                    <Link to={to} className="text-sm text-slate-500 transition-colors hover:text-indigo-600">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 sm:flex-row">
          <p className="text-xs text-slate-400">© 2025 Samriddh Pay. All rights reserved. An early-stage AgriTech + FinTech initiative.</p>
          <div className="flex gap-5">
            <Link to="/about" className="text-xs text-slate-400 hover:text-indigo-600">Privacy Policy</Link>
            <Link to="/about" className="text-xs text-slate-400 hover:text-indigo-600">Terms &amp; Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
