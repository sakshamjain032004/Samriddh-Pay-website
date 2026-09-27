import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardShell, StatusPill } from "@/components/dashboard/DashboardShell";
import { PayModal } from "@/components/dashboard/PayModal";
import { useAuth } from "@/context/AuthContext";
import { api, inr } from "@/lib/api";
import { FARMER_DEMO } from "@/data/demo";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Home, History, Receipt, User, LifeBuoy, Wallet, CheckCircle2, Store,
  ArrowUpRight, PlayCircle, Download, Activity, FileText, ChevronRight, ShieldCheck, Tractor,
  FlaskConical, Truck
} from "lucide-react";
import { VideoModal } from "@/components/VideoModal";

const NAV = [
  { id: "dashboard", label: "Overview", icon: Home },
  { id: "credit", label: "Credit & Loans", icon: Activity },
  { id: "payments", label: "Payments", icon: History },
  { id: "profile", label: "Profile", icon: User },
  { id: "support", label: "Support", icon: LifeBuoy },
];

function Field({ label, value }) {
  return (
    <div className="rounded-xl border border-slate-100 bg-slate-50 p-3">
      <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">{label}</p>
      <p className="mt-1 font-medium text-slate-900">{value}</p>
    </div>
  );
}

function EmptyState({ icon: Icon, title, desc }) {
  return (
    <div className="flex flex-col items-center justify-center p-10 text-center">
      <span className="flex h-12 w-12 items-center justify-center rounded-full bg-slate-50"><Icon className="h-6 w-6 text-slate-400" /></span>
      <h3 className="mt-4 font-bold text-slate-900">{title}</h3>
      <p className="mt-1 text-sm text-slate-500">{desc}</p>
    </div>
  );
}

export default function FarmerDashboard() {
  const { user, demoRole } = useAuth();
  const navigate = useNavigate();
  const isDemo = demoRole === "farmer";
  const name = isDemo ? FARMER_DEMO.name : (user?.name || "Farmer");

  const [summary, setSummary] = useState(isDemo ? FARMER_DEMO.summary : null);
  const [payments, setPayments] = useState(isDemo ? FARMER_DEMO.payments : []);
  const [loading, setLoading] = useState(!isDemo);
  const [pay, setPay] = useState(false);
  const [video, setVideo] = useState(false);

  // New Credit states
  const [creditProfile, setCreditProfile] = useState(isDemo ? FARMER_DEMO.creditProfile : null);
  const [activeLoans, setActiveLoans] = useState(isDemo ? FARMER_DEMO.activeLoans : []);

  const load = useCallback(async () => {
    if (isDemo) return;
    setLoading(true);
    try {
      const [s, p] = await Promise.all([api.get("/farmer/summary"), api.get("/farmer/payments")]);
      setSummary(s.data);
      setPayments(p.data.payments);
      // Ideally load credit data from Supabase here for prod
    } catch { /* handled by interceptor / empty state */ }
    finally { setLoading(false); }
  }, [isDemo]);

  useEffect(() => { load(); }, [load]);

  const completePayment = async ({ party, amount }) => {
    if (isDemo) {
      const txn = { id: "d" + Date.now(), merchant_name: party, amount, status: "Successful", created_at: new Date().toISOString().slice(0, 10), reference: "SP" + Math.floor(Math.random() * 1e10) };
      setPayments([txn, ...payments]);
      setSummary((s) => ({ ...s, total_paid: (s?.total_paid || 0) + amount, successful: (s?.successful || 0) + 1 }));
      return true;
    }
    try {
      await api.post("/farmer/pay", { merchant_name: party, amount });
      toast.success("Payment successful");
      await load();
      return true;
    } catch (e) {
      toast.error("Payment could not be processed");
      return false;
    }
  };

  const receipts = payments.filter((p) => p.status === "Successful");

  return (
    <DashboardShell role="farmer" nav={NAV} displayName={name}>
      {/* 1. Overview & Credit Top Section */}
      <section id="sec-dashboard" className="scroll-mt-24">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm text-slate-400">Welcome back,</p>
            <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">{name}</h1>
          </div>
          {isDemo && (
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
              <Activity className="h-3.5 w-3.5" /> DEMO MODE
            </div>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          
          {/* Main Credit Card */}
          <div className="lg:col-span-2 overflow-hidden rounded-3xl border border-indigo-100 bg-indigo-600 p-8 text-white relative shadow-[0_8px_30px_rgba(79,70,229,0.3)]">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-indigo-500/50 blur-2xl" />
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <p className="text-indigo-200 font-medium">Indicative Eligibility</p>
                <h2 className="mt-2 font-display text-4xl font-bold">
                  {creditProfile ? `₹2,50,000` : "Assess Now"}
                </h2>
                <p className="mt-2 text-sm text-indigo-200 max-w-sm">
                  Based on your demo credit profile and verified agricultural activity. Subject to final lender approval.
                </p>
              </div>
              
              <div className="mt-8 flex gap-3">
                <Button onClick={() => navigate('/loan-options')} className="bg-white text-indigo-900 hover:bg-slate-50">
                  Explore Loans
                </Button>
                <Button onClick={() => navigate('/check-eligibility')} className="bg-indigo-700 text-white hover:bg-indigo-800 border-none">
                  Check Credit Score
                </Button>
              </div>
            </div>
          </div>

          {/* Active Loan Card */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 soft-shadow flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-50">
                  <Tractor className="h-5 w-5 text-green-600" />
                </div>
                <StatusPill status="Active" />
              </div>
              <h3 className="font-bold text-slate-900">Crop Loan (Demo)</h3>
              <p className="text-sm text-slate-500 mt-1">Next EMI: 15 Oct 2025</p>
            </div>
            
            <div className="mt-6">
              <div className="flex justify-between text-sm mb-2">
                <span className="font-semibold text-slate-900">₹8,450</span>
                <span className="text-slate-500">EMI Amount</span>
              </div>
              <Button className="w-full bg-slate-900 hover:bg-slate-800" onClick={() => setPay(true)}>
                Pay EMI Now
              </Button>
            </div>
          </div>

        </div>
      </section>

      {/* 2. Credit Details & Progress */}
      <section id="sec-credit" className="mt-10 scroll-mt-24">
        <h2 className="mb-4 font-display text-lg font-bold text-slate-900">Your Credit Health</h2>
        
        <div className="grid gap-6 md:grid-cols-3">
          {/* Score Snapshot */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 soft-shadow flex items-center gap-6">
            <div className="relative flex h-20 w-20 items-center justify-center rounded-full border-4 border-green-500 bg-green-50 shrink-0">
              <span className="font-display text-2xl font-bold text-green-700">{creditProfile?.score || "—"}</span>
            </div>
            <div>
              <h3 className="font-bold text-slate-900">Good Profile</h3>
              <p className="text-sm text-slate-500 mt-1">Repayment history indicates low credit risk.</p>
              <button onClick={() => navigate('/check-eligibility')} className="mt-3 text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center">
                View Report <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Document Status */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 soft-shadow flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50">
                  <FileText className="h-5 w-5 text-slate-600" />
                </span>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">KYC Documents</h3>
                  <p className="text-xs text-slate-500">Aadhaar & Land Verified</p>
                </div>
              </div>
              <CheckCircle2 className="h-5 w-5 text-green-500" />
            </div>
            <p className="text-xs text-slate-500 mt-3">Verified for seasonal credit limit & subsidy eligibility.</p>
          </div>

          {/* Soil Testing & Free Pickup Card */}
          <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 soft-shadow flex flex-col justify-between">
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-600 text-white shrink-0 shadow-sm">
                <FlaskConical className="h-5 w-5" />
              </span>
              <div>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full mb-1">
                  <Truck className="h-3 w-3" /> Free Pickup
                </span>
                <h3 className="font-bold text-slate-900 text-sm">Soil Health Testing</h3>
                <p className="text-xs text-slate-600 mt-0.5">₹299, ₹599 & ₹1,199 packages with free farm pickup.</p>
              </div>
            </div>
            <button 
              onClick={() => navigate('/soil-test')} 
              className="mt-3 text-xs font-bold text-emerald-800 hover:text-emerald-950 flex items-center"
            >
              Book Soil Test Now <ChevronRight className="h-4 w-4 ml-0.5" />
            </button>
          </div>
        </div>
      </section>

      {/* 3. Secondary: Payments Overhaul (Preserved old functionality, but demoted visually) */}
      <section id="sec-payments" className="mt-12 scroll-mt-24">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="font-display text-lg font-bold text-slate-900">Payments & Collections</h2>
            <p className="text-sm text-slate-500">Manage your merchant payments and receipts.</p>
          </div>
          <Button onClick={() => setPay(true)} size="sm" className="bg-slate-900 hover:bg-slate-800">
            Make Payment
          </Button>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white soft-shadow">
          {payments.length === 0 ? (
            <EmptyState icon={Receipt} title="No payments yet" desc="Your payment history will appear here once you make a payment." />
          ) : (
            <div className="divide-y divide-slate-100">
              {payments.map((p) => (
                <div key={p.id} className="flex items-center justify-between px-6 py-4">
                  <div className="flex items-center gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50">
                      <Store className="h-4 w-4 text-slate-600" />
                    </span>
                    <div>
                      <p className="font-semibold text-slate-900">{p.merchant_name}</p>
                      <p className="text-xs text-slate-400">{(p.created_at || "").slice(0, 10)} · Ref: {p.reference}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-slate-900">{inr(p.amount)}</span>
                    <StatusPill status={p.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. Profile & Support */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <section id="sec-profile" className="scroll-mt-24">
          <h2 className="mb-4 font-display text-lg font-bold text-slate-900">Profile</h2>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 soft-shadow">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-xl font-bold text-white">{name.slice(0, 1)}</span>
              <div>
                <p className="font-bold text-slate-900">{name}</p>
                <p className="text-sm text-slate-500">Farmer / Customer Account</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Mobile" value={isDemo ? "+91 98765 43210" : (user?.mobile || "—")} />
              <Field label="State/Region" value={isDemo ? "Uttar Pradesh" : "—"} />
            </div>
          </div>
        </section>

        <section id="sec-support" className="scroll-mt-24">
          <h2 className="mb-4 font-display text-lg font-bold text-slate-900">Support</h2>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 soft-shadow text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 mb-4">
              <LifeBuoy className="h-6 w-6 text-slate-600" />
            </div>
            <h3 className="font-bold text-slate-900">Need Help?</h3>
            <p className="text-sm text-slate-500 mt-2 mb-6">Our support team is available 24/7 to help you with loan queries and payments.</p>
            <Button variant="outline" className="w-full border-indigo-200 text-indigo-700">Contact Support</Button>
          </div>
        </section>
      </div>

      <PayModal isOpen={pay} onClose={() => setPay(false)} onComplete={completePayment} />
      <VideoModal isOpen={video} onClose={() => setVideo(false)} />
    </DashboardShell>
  );
}
