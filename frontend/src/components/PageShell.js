import React, { useEffect } from "react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { useReveal } from "@/hooks/useReveal";

export function PageShell({ children }) {
  const ref = useReveal();
  useEffect(() => { window.scrollTo(0, 0); }, []);
  return (
    <div className="min-h-screen bg-white" ref={ref}>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

// Simple hero header for interior marketing pages.
export function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <section className="relative overflow-hidden bg-slate-50 pt-32 pb-14">
      <div className="absolute inset-0 -z-10 bg-grid-faint opacity-60" />
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        {eyebrow && (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            {eyebrow}
          </span>
        )}
        <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-500">{subtitle}</p>}
      </div>
    </section>
  );
}
