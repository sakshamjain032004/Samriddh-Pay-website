import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { PageShell, PageHeader } from "@/components/PageShell";
import { Section, Reveal } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Presentation, ShieldCheck, LineChart, Banknote, ArrowRight, Download } from "lucide-react";
import { CTASection } from "@/components/marketing/HomeSections";

export default function Investors() {
  const navigate = useNavigate();
  return (
    <PageShell>
      <PageHeader 
        eyebrow="Investor Relations" 
        title="Invest in the Future of Rural India" 
        subtitle="Samriddh Pay is building the digital financial infrastructure for Bharat, connecting credit, verified merchants, and farmers." 
      />
      
      <Section className="bg-slate-50 border-b border-slate-100">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div>
              <h2 className="text-3xl font-extrabold text-slate-900 mb-6">Strategic Alignment: UP Startup Policy (StartinUP)</h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                Samriddh Pay is strategically aligned with the <strong>UP Startup Policy (StartinUP)</strong>, <strong>Digital India</strong>, and the <strong>Kisan Kalyan Mission</strong>. 
                By digitizing seasonal agri-credit at Krishi Seva Kendras with closed-loop end-use verification, we solve the rural credit deficit without cash leakage.
              </p>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <ShieldCheck className="w-48 h-48 text-indigo-600" />
              </div>
              <div className="relative z-10 space-y-6">
                <div>
                  <div className="text-sm font-bold text-indigo-600 mb-1">Total Addressable Market (TAM)</div>
                  <div className="text-4xl font-extrabold text-slate-900">₹45,000 Cr+</div>
                  <div className="text-sm text-slate-500 mt-1">Annual Agri-input retail market in Uttar Pradesh (2.3 Cr+ farmers)</div>
                </div>
                <div className="h-px bg-slate-100" />
                <div>
                  <div className="text-sm font-bold text-indigo-600 mb-1">Serviceable Addressable Market (SAM)</div>
                  <div className="text-3xl font-bold text-slate-800">₹4,500 Cr</div>
                  <div className="text-sm text-slate-500 mt-1">Seasonal credit gap across 15 high-density agrarian UP districts</div>
                </div>
                <div className="h-px bg-slate-100" />
                <div>
                  <div className="text-sm font-bold text-emerald-600 mb-1">Serviceable Obtainable Market (SOM)</div>
                  <div className="text-2xl font-bold text-slate-800">₹50 Cr Disbursal</div>
                  <div className="text-sm text-slate-500 mt-1">Targeting 1,200 Krishi Seva Kendras in 36 months</div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-extrabold text-slate-900">Why Invest in Samriddh Pay?</h2>
          <p className="mt-4 text-slate-600 text-lg">A robust business model with zero cash leakage.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <Reveal delay={100}>
            <div className="bg-white rounded-2xl p-8 border border-slate-200 soft-shadow text-center h-full">
              <div className="mx-auto w-16 h-16 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mb-6">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Closed-Loop Ecosystem</h3>
              <p className="text-slate-600">Credit is disbursed via "Smart Invoices" directly to verified Krishi Seva Kendras under strict RBI LSP guidelines. Zero cash diversion, reducing lender NPAs to under 2%.</p>
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="bg-white rounded-2xl p-8 border border-slate-200 soft-shadow text-center h-full">
              <div className="mx-auto w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mb-6">
                <Banknote className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Ground-Tested Monetization</h3>
              <p className="text-slate-600">0% fee on price-regulated fertilizer bags to drive merchant adoption, paired with 2% trade margin on agro-chemicals/seeds and 2.5% NBFC origination fee.</p>
            </div>
          </Reveal>
          <Reveal delay={300}>
            <div className="bg-white rounded-2xl p-8 border border-slate-200 soft-shadow text-center h-full">
              <div className="mx-auto w-16 h-16 bg-purple-50 text-purple-600 rounded-full flex items-center justify-center mb-6">
                <LineChart className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Anti-Collusion Fraud Shield</h3>
              <p className="text-slate-600">Shop-level geo-fencing, dual OTP authorization, and Krishi Seva Kendra license authentication eliminate fake bills and illegal cash-out collusion.</p>
            </div>
          </Reveal>
        </div>
      </Section>

      <CTASection />
    </PageShell>
  );
}
