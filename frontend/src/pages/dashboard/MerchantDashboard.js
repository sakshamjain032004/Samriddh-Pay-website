import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardShell, StatusPill } from "@/components/dashboard/DashboardShell";
import { PayModal } from "@/components/dashboard/PayModal";
import { useAuth } from "@/context/AuthContext";
import { api, inr } from "@/lib/api";
import { MERCHANT_DEMO } from "@/data/demo";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { VideoModal } from "@/components/VideoModal";
import {
  BarChart, Bar, ResponsiveContainer, XAxis, Tooltip, Cell,
} from "recharts";
import {
  Home, ArrowLeftRight, Landmark, Building2, LifeBuoy,
  TrendingUp, Wallet, CheckCircle2, AlertTriangle, PlusCircle,
  Inbox, Activity, ChevronRight, Store, FileText
} from "lucide-react";

const NAV = [
  { id: "dashboard", label: "Overview", icon: Home },
  { id: "business-credit", label: "Business Credit", icon: Activity },
  { id: "transactions", label: "Transactions", icon: ArrowLeftRight },
  { id: "settlements", label: "Settlements", icon: Landmark },
  { id: "profile", label: "Business Profile", icon: Building2 },
  { id: "support", label: "Support", icon: LifeBuoy },
];

function Metric({ icon: Icon, label, value, delta, tone }) {
  const tones = { indigo: "bg-indigo-50 text-indigo-600", green: "bg-green-50 text-green-600", amber: "bg-amber-50 text-amber-600", red: "bg-red-50 text-red-600" };
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4 soft-shadow">
      <div className="flex items-center justify-between">
        <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${tones[tone]}`}><Icon className="h-4.5 w-4.5" style={{ width: 18, height: 18 }} /></span>
        {delta != null && (
          <span className="inline-flex items-center gap-0.5 rounded-full bg-green-50 px-1.5 py-0.5 text-[0.65rem] font-bold text-green-600"><TrendingUp className="h-3 w-3" /> {delta}</span>
        )}
      </div>
      <p className="mt-3 font-mono text-2xl font-bold text-slate-900">{value}</p>
      <p className="text-xs text-slate-400">{label}</p>
    </div>
  );
}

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

export default function MerchantDashboard() {
  const { user, demoRole } = useAuth();
  const navigate = useNavigate();
  const isDemo = demoRole === "merchant";
  const name = isDemo ? MERCHANT_DEMO.name : (user?.business_name || user?.name || "Merchant");

  const [summary, setSummary] = useState(isDemo ? MERCHANT_DEMO.summary : null);
  const [txns, setTxns] = useState(isDemo ? MERCHANT_DEMO.transactions : []);
  const [activity, setActivity] = useState(isDemo ? MERCHANT_DEMO.activity : []);
  const [loading, setLoading] = useState(!isDemo);
  const [collect, setCollect] = useState(false);
  const [video, setVideo] = useState(false);

  // New Credit states
  const [businessCredit, setBusinessCredit] = useState(isDemo ? MERCHANT_DEMO.businessCredit : null);
  const [activeLoans, setActiveLoans] = useState(isDemo ? MERCHANT_DEMO.activeLoans : []);
  const settlements = isDemo ? MERCHANT_DEMO.settlements : [];

  const load = useCallback(async () => {
    if (isDemo) return;
    setLoading(true);
    try {
      const [s, t, a] = await Promise.all([
        api.get("/merchant/summary"), api.get("/merchant/transactions"), api.get("/merchant/activity"),
      ]);
      setSummary(s.data);
      setTxns(t.data.transactions);
      setActivity(a.data.activity);
    } catch { /* empty state */ }
    finally { setLoading(false); }
  }, [isDemo]);

  useEffect(() => { load(); }, [load]);

  const completeCollect = async ({ party, amount }) => {
    if (isDemo) {
      const txn = { id: "m" + Date.now(), customer_name: party, amount, status: "Successful", created_at: new Date().toISOString(), reference: "SP" + Math.floor(Math.random() * 1e10) };
      setTxns([txn, ...txns]);
      setSummary((s) => ({ ...s, todays_collection: (s?.todays_collection || 0) + amount, total_transactions: (s?.total_transactions || 0) + 1, successful: (s?.successful || 0) + 1 }));
      return true;
    }
    try {
      await api.post("/merchant/collect", { customer_name: party, amount });
      toast.success("Collection recorded");
      await load();
      return true;
    } catch { toast.error("Could not record collection"); return false; }
  };

  const maxA = Math.max(1, ...activity.map((a) => a.amount));

  return (
    <DashboardShell role="merchant" nav={NAV} displayName={name}>
      
      {/* 1. Overview & Business Credit */}
      <section id="sec-dashboard" className="scroll-mt-24">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-6">
          <div>
            <p className="text-sm text-slate-400">Good Morning,</p>
            <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">{name}</h1>
          </div>
          {isDemo && (
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700">
              <Activity className="h-3.5 w-3.5" /> DEMO MODE
            </div>
          )}
        </div>

        <div className="grid gap-6 lg:grid-cols-3 mb-10">
          
          {/* Main Credit Card */}
          <div className="lg:col-span-2 overflow-hidden rounded-3xl border border-indigo-100 bg-slate-900 p-8 text-white relative shadow-[0_8px_30px_rgba(15,23,42,0.3)]">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-indigo-500/30 blur-2xl" />
            <div className="relative z-10 flex flex-col h-full justify-between">
              <div>
                <p className="text-slate-400 font-medium">Indicative Working Capital</p>
                <h2 className="mt-2 font-display text-4xl font-bold text-indigo-400">
                  {businessCredit ? `₹15,00,000` : "Assess Now"}
                </h2>
                <p className="mt-2 text-sm text-slate-300 max-w-md">
                  Based on your daily transaction volume and settlement history. Final approval subject to lender assessment.
                </p>
              </div>
              
              <div className="mt-8 flex gap-3">
                <Button onClick={() => navigate('/loan-options')} className="bg-indigo-600 text-white hover:bg-indigo-700 border-none">
                  View Capital Options
                </Button>
              </div>
            </div>
          </div>

          {/* Business Score / Health */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 soft-shadow flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50">
                  <Building2 className="h-5 w-5 text-indigo-600" />
                </div>
                <StatusPill status="Excellent" />
              </div>
              <h3 className="font-bold text-slate-900">Business Health</h3>
              <p className="text-sm text-slate-500 mt-1">Strong transaction volume.</p>
            </div>
            
            <div className="mt-6 flex items-center gap-4">
              <div className="relative flex h-14 w-14 items-center justify-center rounded-full border-4 border-indigo-500 bg-indigo-50">
                <span className="font-display text-lg font-bold text-indigo-700">{businessCredit?.score || "—"}</span>
              </div>
              <p className="text-xs text-slate-500">Business Credit Score (Demo)</p>
            </div>
          </div>

        </div>

        {/* Existing Metrics (Repositioned to secondary context) */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="font-display text-lg font-bold text-slate-900">Collections Summary</h2>
          <Button onClick={() => setCollect(true)} size="sm" className="bg-slate-900 text-white hover:bg-slate-800" data-testid="merchant-collect-btn">
            <PlusCircle className="mr-1 h-4 w-4" /> Collect Payment
          </Button>
        </div>
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Metric icon={Wallet} tone="indigo" label="Today's Collection" value={loading ? "—" : inr(summary?.todays_collection)} delta={isDemo ? "12%" : null} />
          <Metric icon={ArrowLeftRight} tone="indigo" label="Total Transactions" value={loading ? "—" : (summary?.total_transactions ?? 0)} delta={isDemo ? "8%" : null} />
          <Metric icon={CheckCircle2} tone="green" label="Successful" value={loading ? "—" : (summary?.successful ?? 0)} delta={isDemo ? "6%" : null} />
          <Metric icon={AlertTriangle} tone="amber" label="Pending / Failed" value={loading ? "—" : (summary?.pending_failed ?? 0)} />
        </div>
      </section>

      {/* 2. Business Credit (Active Loans) */}
      <section id="sec-business-credit" className="mt-12 scroll-mt-24">
        <h2 className="mb-4 font-display text-lg font-bold text-slate-900">Active Facilities</h2>
        
        <div className="grid gap-6 md:grid-cols-2">
          {activeLoans.map(loan => (
            <div key={loan.id} className="rounded-2xl border border-slate-200 bg-white p-6 soft-shadow flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-50">
                      <Store className="h-5 w-5 text-slate-600" />
                    </span>
                    <div>
                      <h3 className="font-bold text-slate-900">{loan.type}</h3>
                      <p className="text-xs text-slate-500">ID: {loan.id}</p>
                    </div>
                  </div>
                  <StatusPill status="Active" />
                </div>
              </div>
              
              <div className="mt-4 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                <div>
                  <p className="text-xs text-slate-500">Outstanding</p>
                  <p className="font-bold text-slate-900">{inr(loan.outstanding)}</p>
                </div>
                <div>
                  <p className="text-xs text-slate-500">Next EMI</p>
                  <p className="font-bold text-slate-900">{inr(loan.nextEmi)}</p>
                </div>
              </div>
              <Button className="mt-6 w-full bg-slate-100 text-slate-900 hover:bg-slate-200" onClick={() => setCollect(true)}>
                Pay EMI / Dues
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Transaction Activity Chart */}
      <section id="sec-transactions" className="mt-12 scroll-mt-24">
        <div className="rounded-2xl border border-slate-100 bg-white p-6 soft-shadow">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900">Transaction Activity</h3>
              <p className="text-sm text-slate-500">This helps lenders assess your business cash flow.</p>
            </div>
            <span className="text-xs text-slate-400">This Week</span>
          </div>
          {activity.length === 0 ? (
            <EmptyState icon={FileBarChart} title="No activity yet" desc="Your weekly transaction volume will appear here." />
          ) : (
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={activity} margin={{ top: 8, right: 4, left: 4, bottom: 0 }}>
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "#94a3b8" }} />
                  <Tooltip cursor={{ fill: "rgba(79,70,229,0.06)" }} formatter={(v) => [inr(v), "Collection"]} contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12 }} />
                  <Bar dataKey="amount" radius={[6, 6, 0, 0]}>
                    {activity.map((a, i) => (
                      <Cell key={i} fill={a.amount >= maxA * 0.85 ? "#4f46e5" : "#a5b4fc"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </section>

      {/* 4. Settlements */}
      <section id="sec-settlements" className="mt-12 scroll-mt-24">
        <h2 className="mb-4 font-display text-lg font-bold text-slate-900">Recent Settlements</h2>
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white soft-shadow">
          {settlements.length === 0 ? (
            <EmptyState icon={Landmark} title="No settlements" desc="Your bank settlements will appear here." />
          ) : (
            <div className="divide-y divide-slate-100">
              {settlements.map((s) => (
                <div key={s.id} className="flex items-center justify-between px-6 py-4">
                  <div className="flex items-center gap-4">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50">
                      <Landmark className="h-4 w-4 text-slate-600" />
                    </span>
                    <div>
                      <p className="font-semibold text-slate-900">Bank Settlement</p>
                      <p className="text-xs text-slate-400">Account: {s.bank} · {(s.created_at || "").slice(0, 10)}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-bold text-slate-900">{inr(s.amount)}</span>
                    <StatusPill status={s.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 5. Profile & Support */}
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        <section id="sec-profile" className="scroll-mt-24">
          <h2 className="mb-4 font-display text-lg font-bold text-slate-900">Business Profile</h2>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 soft-shadow">
            <div className="flex items-center gap-4 mb-6">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-600 text-xl font-bold text-white">{name.slice(0, 1)}</span>
              <div>
                <p className="font-bold text-slate-900">{name}</p>
                <p className="text-sm text-slate-500">Agri-Merchant Account</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Mobile" value={isDemo ? "+91 98765 11111" : (user?.mobile || "—")} />
              <Field label="GSTIN" value={isDemo ? "09AABCU9603R1ZM" : "—"} />
            </div>
          </div>
        </section>

        <section id="sec-support" className="scroll-mt-24">
          <h2 className="mb-4 font-display text-lg font-bold text-slate-900">Support</h2>
          <div className="rounded-2xl border border-slate-200 bg-white p-6 soft-shadow text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-slate-50 mb-4">
              <LifeBuoy className="h-6 w-6 text-slate-600" />
            </div>
            <h3 className="font-bold text-slate-900">Merchant Helpdesk</h3>
            <p className="text-sm text-slate-500 mt-2 mb-6">Contact our team for queries related to settlements and working capital.</p>
            <Button variant="outline" className="w-full border-indigo-200 text-indigo-700">Contact Support</Button>
          </div>
        </section>
      </div>

      <PayModal isOpen={collect} onClose={() => setCollect(false)} onComplete={completeCollect} />
      <VideoModal isOpen={video} onClose={() => setVideo(false)} />
    </DashboardShell>
  );
}
