import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Eyebrow, SectionHeading, Section, Reveal } from "@/components/ui-bits";
import { PhoneMockup, PaymentSuccessCard, MerchantPreview } from "@/components/mockups";
import { VideoModal } from "@/components/VideoModal";
import { IMG } from "@/data/demo";
import {
  Sprout, PlayCircle, ShieldCheck, Signal, Zap, Users, ArrowRight,
  Layers, EyeOff, MapPin, Workflow, Wallet, Store, ReceiptText, LineChart,
  CheckCircle2, Smartphone, BarChart3, Wheat, Building2, Leaf, ArrowUpRight,
  Handshake, X, Check,
} from "lucide-react";

/* ------------------------------ HERO ------------------------------ */
export function Hero() {
  const navigate = useNavigate();
  const [video, setVideo] = useState(false);
  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-32 lg:pb-24">
      <div className="absolute inset-0 -z-10 bg-grid-faint" />
      <div className="absolute -top-32 right-0 -z-10 h-96 w-96 rounded-full bg-indigo-200/40 blur-3xl" />
      <div className="absolute top-40 -left-20 -z-10 h-80 w-80 rounded-full bg-green-200/30 blur-3xl" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="animate-fade-up">
          <Eyebrow><Sprout className="h-3.5 w-3.5 text-green-600" /> Empowering Rural India</Eyebrow>
          <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Digital Payments for a{" "}
            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Smarter Agricultural Economy
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Samriddh Pay is building a simpler, more transparent payment experience for farmers, merchants
            and businesses across the agricultural ecosystem.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button
              size="lg"
              onClick={() => navigate("/login")}
              data-testid="hero-explore-btn"
              className="h-12 bg-indigo-600 px-6 text-base text-white shadow-[0_6px_20px_rgba(79,70,229,0.35)] hover:bg-indigo-700"
            >
              Explore Samriddh Pay <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => setVideo(true)}
              data-testid="hero-watch-demo-btn"
              className="h-12 border-slate-300 px-6 text-base text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700"
            >
              <PlayCircle className="h-5 w-5" /> Watch Product Demo
            </Button>
          </div>
          <p className="mt-6 font-display text-sm italic text-slate-500">
            <span className="text-green-700">Kisan ki Samriddhi,</span> Desh ki Pragati 🇮🇳
          </p>
        </div>

        <div className="relative mx-auto w-full max-w-xl">
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl soft-shadow-lg sm:aspect-[5/5]">
            <img src={IMG.heroFarmer} alt="Farmer using Samriddh Pay" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-900/25 via-transparent to-transparent" />
          </div>
          <PhoneMockup className="absolute -right-4 -top-6 hidden sm:block animate-float-slow" />
          <PaymentSuccessCard className="absolute -bottom-8 -left-4 hidden md:block" />
          <div className="absolute bottom-4 right-4 rounded-xl border border-white/40 bg-white/90 px-3 py-2 backdrop-blur soft-shadow sm:right-6">
            <div className="flex items-center gap-2">
              <Leaf className="h-4 w-4 text-green-600" />
              <span className="text-xs font-semibold text-slate-700">Simple. Secure.<br />Built for Bharat.</span>
            </div>
          </div>
        </div>
      </div>
      <VideoModal open={video} onOpenChange={setVideo} />
    </section>
  );
}

/* --------------------------- TRUST STRIP --------------------------- */
export function TrustStrip() {
  const items = [
    { icon: ShieldCheck, title: "Secure & Reliable", desc: "Your transactions are safe" },
    { icon: Signal, title: "Built for Rural India", desc: "Designed for real users" },
    { icon: Zap, title: "Faster Payments", desc: "Simple and efficient" },
    { icon: Users, title: "Growing Together", desc: "For a prosperous tomorrow" },
  ];
  return (
    <div className="border-y border-slate-100 bg-white">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-6 px-4 py-8 sm:px-6 lg:grid-cols-4 lg:px-8">
        {items.map((it) => (
          <div key={it.title} className="flex items-start gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50">
              <it.icon className="h-5 w-5 text-indigo-600" />
            </span>
            <div>
              <p className="text-sm font-bold text-slate-900">{it.title}</p>
              <p className="text-xs text-slate-500">{it.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------------------- PROBLEM ---------------------------- */
export function ProblemSection() {
  const cards = [
    { icon: Layers, title: "Payment Complexity", desc: "Multiple apps and processes create confusion." },
    { icon: EyeOff, title: "Limited Visibility", desc: "Lack of real-time transaction tracking." },
    { icon: MapPin, title: "Rural Access Challenges", desc: "Complex interfaces not suited for rural users." },
    { icon: Workflow, title: "Disconnected Workflows", desc: "Farmers, merchants and businesses are not well connected." },
  ];
  return (
    <Section className="bg-slate-50">
      <Reveal><SectionHeading eyebrow="The Problem" title="Agricultural Payments Need a Better Experience" subtitle="Farmers and rural businesses face multiple challenges in digital payments." /></Reveal>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c, i) => (
          <Reveal key={c.title} delay={i * 80}>
            <div className="h-full rounded-2xl border border-slate-100 bg-white p-6 soft-shadow transition-transform hover:-translate-y-1">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50">
                <c.icon className="h-5 w-5 text-indigo-600" />
              </span>
              <h3 className="mt-4 font-display text-base font-bold text-slate-900">{c.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">{c.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------------------------- SOLUTION ---------------------------- */
export function SolutionSection() {
  const navigate = useNavigate();
  const steps = [
    { icon: Users, title: "Farmer / Customer", sub: "Initiates Payment" },
    { icon: Sprout, title: "Samriddh Pay", sub: "Processes Securely" },
    { icon: CheckCircle2, title: "Real-time", sub: "Confirmation" },
    { icon: Store, title: "Merchant", sub: "Receives Payment" },
  ];
  return (
    <Section>
      <Reveal><SectionHeading eyebrow="The Solution" title="Introducing Samriddh Pay" subtitle="A unified payment ecosystem connecting farmers, customers, merchants and agri-businesses." /></Reveal>
      <Reveal delay={120}>
        <div className="mt-12 flex flex-col items-center justify-center gap-4 rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50/60 to-green-50/40 p-8 md:flex-row md:gap-2">
          {steps.map((s, i) => (
            <React.Fragment key={s.title}>
              <div className="flex flex-col items-center text-center">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white soft-shadow">
                  <s.icon className="h-7 w-7 text-indigo-600" />
                </span>
                <p className="mt-3 text-sm font-bold text-slate-900">{s.title}</p>
                <p className="text-xs text-slate-500">{s.sub}</p>
              </div>
              {i < steps.length - 1 && <ArrowRight className="hidden h-5 w-5 shrink-0 text-indigo-300 md:block" />}
            </React.Fragment>
          ))}
        </div>
      </Reveal>
      <div className="mt-8 text-center">
        <Button onClick={() => navigate("/how-it-works")} data-testid="solution-how-it-works-btn" className="bg-indigo-600 text-white hover:bg-indigo-700">
          See How It Works <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </Section>
  );
}

/* ---------------------------- ECOSYSTEM ---------------------------- */
export function EcosystemSection() {
  const mods = [
    { icon: Wallet, title: "Farmer Payments", desc: "Simple, secure and accessible payments." },
    { icon: BarChart3, title: "Merchant Dashboard", desc: "Manage your business with real-time insights." },
    { icon: ReceiptText, title: "Transaction Management", desc: "Track, reconcile and manage transactions." },
    { icon: LineChart, title: "Payment Insights", desc: "Data-driven growth for agri-businesses." },
  ];
  return (
    <Section className="bg-slate-50">
      <Reveal><SectionHeading eyebrow="Our Products" title="A Complete Ecosystem for Agricultural Payments" subtitle="Purpose-built solutions for every stakeholder in the agricultural value chain." /></Reveal>
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {mods.map((m, i) => (
          <Reveal key={m.title} delay={i * 80}>
            <div className="group h-full overflow-hidden rounded-2xl border border-slate-100 bg-white soft-shadow transition-transform hover:-translate-y-1">
              <div className="flex h-32 items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-700">
                <m.icon className="h-10 w-10 text-white/90" />
              </div>
              <div className="p-5">
                <h3 className="font-display text-base font-bold text-slate-900">{m.title}</h3>
                <p className="mt-1.5 text-sm text-slate-500">{m.desc}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-indigo-600">
                  Learn More <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------- ROLE EXPERIENCE ------------------------- */
export function RoleExperienceSection() {
  const navigate = useNavigate();
  const farmer = ["Make Payment", "Payment History", "Payment Status", "Receipts", "Profile", "Support"];
  const merchant = ["Collections", "Transactions", "Payment Requests", "Settlement Status", "Analytics & Reports", "Business Profile"];
  return (
    <Section>
      <Reveal><SectionHeading eyebrow="Two Tailored Experiences" title="Built Differently for Farmers and Merchants" subtitle="One ecosystem, two focused experiences — simple for farmers, powerful for businesses." /></Reveal>
      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="flex h-full flex-col rounded-3xl border border-green-100 bg-gradient-to-br from-green-50/60 to-white p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-100"><Wheat className="h-6 w-6 text-green-700" /></span>
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900">Farmer / Customer</h3>
                <p className="text-sm text-slate-500">Simple, accessible & mobile-first</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">Make payments, track transactions and manage receipts — without complex analytics or clutter.</p>
            <ul className="mt-5 grid grid-cols-2 gap-2.5">
              {farmer.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle2 className="h-4 w-4 shrink-0 text-green-600" /> {f}</li>
              ))}
            </ul>
            <Button onClick={() => navigate("/farmer/login")} data-testid="role-farmer-btn" className="mt-6 w-fit bg-green-600 text-white hover:bg-green-700">
              <Smartphone className="h-4 w-4" /> Explore Farmer Experience
            </Button>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="flex h-full flex-col rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50/60 to-white p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100"><Building2 className="h-6 w-6 text-indigo-700" /></span>
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900">Merchant / Agri-Business</h3>
                <p className="text-sm text-slate-500">Professional, data-driven & efficient</p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-600">Accept payments, monitor collections and understand your business with clean, actionable analytics.</p>
            <ul className="mt-5 grid grid-cols-2 gap-2.5">
              {merchant.map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-slate-700"><CheckCircle2 className="h-4 w-4 shrink-0 text-indigo-600" /> {f}</li>
              ))}
            </ul>
            <Button onClick={() => navigate("/merchant/login")} data-testid="role-merchant-btn" className="mt-6 w-fit bg-indigo-600 text-white hover:bg-indigo-700">
              <BarChart3 className="h-4 w-4" /> Explore Merchant Experience
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ---------------------------- HOW IT WORKS ---------------------------- */
export function HowItWorksSection() {
  const steps = [
    { n: "01", title: "Customer initiates payment", desc: "The farmer or customer starts a payment from their phone." },
    { n: "02", title: "Samriddh Pay processes payment", desc: "The transaction is routed securely through the platform." },
    { n: "03", title: "Payment status is verified", desc: "Each payment is validated and confirmed in real time." },
    { n: "04", title: "Merchant receives confirmation", desc: "The merchant is instantly notified of the payment." },
    { n: "05", title: "Transaction is recorded", desc: "A digital record and receipt are generated for both sides." },
  ];
  return (
    <Section className="bg-slate-900 text-white">
      <Reveal>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow className="border-white/15 bg-white/10 text-indigo-200">How It Works</Eyebrow>
          <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl lg:text-4xl">A Clear, Transparent Payment Flow</h2>
          <p className="mt-4 text-base text-slate-300">Five simple steps from payment to confirmation.</p>
        </div>
      </Reveal>
      <div className="mt-14 grid gap-6 md:grid-cols-5">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 90}>
            <div className="relative h-full rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur">
              <span className="font-mono text-3xl font-bold text-indigo-400/70">{s.n}</span>
              <h3 className="mt-3 font-display text-base font-bold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------ WHY ------------------------------ */
export function WhySection() {
  const items = [
    "Agriculture-first", "Rural-first", "Simple payments", "Transaction visibility",
    "Merchant tools", "Transparent workflows", "Scalable platform",
  ];
  return (
    <Section>
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <div>
            <Eyebrow>Why Samriddh Pay</Eyebrow>
            <h2 className="mt-4 font-display text-2xl font-bold text-slate-900 sm:text-3xl lg:text-4xl">Designed Around Agriculture, Not Retrofitted for It</h2>
            <p className="mt-4 text-base leading-relaxed text-slate-500">Most payment tools are built for urban commerce. Samriddh Pay starts with the realities of rural and agricultural payments — and builds up from there.</p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {items.map((i) => (
                <span key={i} className="inline-flex items-center gap-1.5 rounded-full border border-indigo-100 bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 soft-shadow">
                  <CheckCircle2 className="h-4 w-4 text-green-600" /> {i}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <div className="relative">
            <div className="overflow-hidden rounded-3xl soft-shadow-lg">
              <img src={IMG.fields2} alt="Agricultural fields" className="h-80 w-full object-cover" />
            </div>
            <MerchantPreview className="absolute -bottom-8 -left-6 hidden sm:block" />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

/* ------------------------- TARGET MARKET ------------------------- */
export function TargetMarketSection() {
  const seg = [
    { icon: Wheat, title: "Farmers", desc: "Individual growers making and receiving payments." },
    { icon: Handshake, title: "FPOs", desc: "Farmer Producer Organisations managing group payments." },
    { icon: Store, title: "Agri-input Dealers", desc: "Sellers of seeds, fertilizers and equipment." },
    { icon: Building2, title: "Rural Merchants", desc: "Local shops and service providers." },
    { icon: LineChart, title: "Agri-businesses", desc: "Enterprises across the agricultural value chain." },
  ];
  return (
    <Section className="bg-slate-50">
      <Reveal><SectionHeading eyebrow="Who We Serve" title="Built for the Agricultural Ecosystem" subtitle="Focused segments across the rural and agricultural economy." /></Reveal>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
        {seg.map((s, i) => (
          <Reveal key={s.title} delay={i * 70}>
            <div className="h-full rounded-2xl border border-slate-100 bg-white p-5 text-center soft-shadow transition-transform hover:-translate-y-1">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50"><s.icon className="h-6 w-6 text-green-700" /></span>
              <h3 className="mt-3 font-display text-sm font-bold text-slate-900">{s.title}</h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-500">{s.desc}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------- COMPARISON ------------------------- */
export function ComparisonSection() {
  const rows = ["Agriculture Focus", "Rural-first UX", "Merchant Tools", "Transaction Visibility", "Agricultural Use Cases"];
  const cols = [
    { name: "Generic Payment Apps", vals: [false, false, true, true, false] },
    { name: "Generic Payment Gateways", vals: [false, false, true, false, false] },
    { name: "Samriddh Pay", vals: [true, true, true, true, true], highlight: true },
  ];
  return (
    <Section>
      <Reveal><SectionHeading eyebrow="Differentiation" title="How Samriddh Pay Compares" subtitle="A focused approach to agricultural payments." /></Reveal>
      <Reveal delay={100}>
        <div className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[640px] overflow-hidden rounded-2xl border border-slate-100 soft-shadow">
            <thead>
              <tr className="bg-slate-50">
                <th className="p-4 text-left text-sm font-semibold text-slate-500">Capability</th>
                {cols.map((c) => (
                  <th key={c.name} className={`p-4 text-center text-sm font-bold ${c.highlight ? "bg-indigo-600 text-white" : "text-slate-700"}`}>{c.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((r, ri) => (
                <tr key={r} className="border-t border-slate-100 bg-white">
                  <td className="p-4 text-sm font-medium text-slate-700">{r}</td>
                  {cols.map((c) => (
                    <td key={c.name} className={`p-4 text-center ${c.highlight ? "bg-indigo-50/60" : ""}`}>
                      {c.vals[ri] ? <Check className="mx-auto h-5 w-5 text-green-600" /> : <X className="mx-auto h-5 w-5 text-slate-300" />}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Reveal>
    </Section>
  );
}

/* ------------------------------ CTA ------------------------------ */
export function CTASection() {
  const navigate = useNavigate();
  const [video, setVideo] = useState(false);
  return (
    <Section>
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-slate-900 px-6 py-14 sm:px-12">
          <div className="absolute inset-0 -z-0 opacity-25">
            <img src={IMG.heroFarmer} alt="" className="h-full w-full object-cover" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/90 to-indigo-900/70" />
          <div className="relative grid items-center gap-8 lg:grid-cols-2">
            <div>
              <h2 className="font-display text-3xl font-bold text-white lg:text-4xl">Be Part of a Smarter,<br />More Prosperous Tomorrow</h2>
              <p className="mt-4 max-w-lg text-base text-slate-300">Explore the Samriddh Pay experience and help build a stronger agricultural economy.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <Button size="lg" onClick={() => navigate("/login")} data-testid="cta-get-started-btn" className="h-12 bg-white px-6 text-base text-indigo-700 hover:bg-indigo-50">
                Get Started <ArrowUpRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" onClick={() => setVideo(true)} data-testid="cta-watch-demo-btn" className="h-12 border-white/30 bg-white/5 px-6 text-base text-white hover:bg-white/10">
                <PlayCircle className="h-5 w-5" /> Watch Product Demo
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
      <VideoModal open={video} onOpenChange={setVideo} />
    </Section>
  );
}
