import React, { useEffect, useState, useCallback } from "react";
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
  Home, ArrowLeftRight, Send, Landmark, FileBarChart, Building2, LifeBuoy,
  TrendingUp, Wallet, CheckCircle2, AlertTriangle, PlayCircle, PlusCircle,
  Inbox, Download, Phone,
} from "lucide-react";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "transactions", label: "Transactions", icon: ArrowLeftRight },
  { id: "requests", label: "Payment Requests", icon: Send },
  { id: "settlements", label: "Settlements", icon: Landmark },
  { id: "reports", label: "Reports", icon: FileBarChart },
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

export default function MerchantDashboard() {
  const { user, demoRole } = useAuth();
  const isDemo = demoRole === "merchant";
  const name = isDemo ? MERCHANT_DEMO.name : (user?.business_name || user?.name || "Merchant");

  const [summary, setSummary] = useState(isDemo ? MERCHANT_DEMO.summary : null);
  const [txns, setTxns] = useState(isDemo ? MERCHANT_DEMO.transactions : []);
  const [activity, setActivity] = useState(isDemo ? MERCHANT_DEMO.activity : []);
  const [loading, setLoading] = useState(!isDemo);
  const [collect, setCollect] = useState(false);
  const [video, setVideo] = useState(false);

  const requests = MERCHANT_DEMO.requests;
  const settlements = MERCHANT_DEMO.settlements;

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
      {/* Dashboard */}
      <section id="sec-dashboard" className="scroll-mt-24">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm text-slate-400">Good Morning,</p>
            <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">{name}</h1>
            <p className="mt-1 text-sm text-slate-500">Here's your business performance today.</p>
          </div>
          <Button onClick={() => setCollect(true)} className="bg-indigo-600 text-white hover:bg-indigo-700" data-testid="merchant-collect-btn">
            <PlusCircle className="h-4 w-4" /> Collect Payment
          </Button>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Metric icon={Wallet} tone="indigo" label="Today's Collection" value={loading ? "—" : inr(summary?.todays_collection)} delta={isDemo ? "12%" : null} />
          <Metric icon={ArrowLeftRight} tone="indigo" label="Total Transactions" value={loading ? "—" : (summary?.total_transactions ?? 0)} delta={isDemo ? "8%" : null} />
          <Metric icon={CheckCircle2} tone="green" label="Successful" value={loading ? "—" : (summary?.successful ?? 0)} delta={isDemo ? "6%" : null} />
          <Metric icon={AlertTriangle} tone="amber" label="Pending / Failed" value={loading ? "—" : (summary?.pending_failed ?? 0)} />
        </div>

        {/* Chart */}
        <div className="mt-4 grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-100 bg-white p-5 soft-shadow lg:col-span-2">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-slate-900">Transaction Activity</h3>
              <span className="text-xs text-slate-400">This Week</span>
            </div>
            {activity.length === 0 ? (
              <EmptyState icon={FileBarChart} title="No activity yet" desc="Your weekly transaction volume will appear here." />
            ) : (
              <div className="h-56">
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
          <div className="flex flex-col justify-between rounded-2xl border border-indigo-100 bg-indigo-50/60 p-5">
            <div className="flex items-center gap-2">
              <PlayCircle className="h-5 w-5 text-indigo-600" />
              <p className="text-sm font-bold text-slate-900">Product Demo</p>
            </div>
            <p className="mt-2 text-xs text-slate-500">See how Samriddh Pay powers agri-merchants end to end.</p>
            <Button onClick={() => setVideo(true)} size="sm" className="mt-3 w-fit bg-indigo-600 text-white hover:bg-indigo-700" data-testid="merchant-watch-demo-card">Watch 30s Demo</Button>
          </div>
        </div>
      </section>

      {/* Transactions */}
      <section id="sec-transactions" className="mt-10 scroll-mt-24">
        <h2 className="mb-3 font-display text-lg font-bold text-slate-900">Recent Transactions</h2>
        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white soft-shadow">
          {txns.length === 0 ? (
            <EmptyState icon={Inbox} title="No transactions yet" desc="Payments collected from customers will appear here." />
          ) : (
            <>
              {/* Desktop table */}
              <table className="hidden w-full sm:table">
                <thead>
                  <tr className="border-b border-slate-100 text-left text-xs font-semibold text-slate-400">
                    <th className="px-4 py-3">Customer</th><th className="px-4 py-3">Amount</th><th className="px-4 py-3">Date &amp; Time</th><th className="px-4 py-3">Reference</th><th className="px-4 py-3 text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {txns.map((t) => (
                    <tr key={t.id} data-testid={`merchant-txn-${t.id}`}>
                      <td className="px-4 py-3 text-sm font-semibold text-slate-800">{t.customer_name}</td>
                      <td className="px-4 py-3 font-mono text-sm font-bold text-slate-900">{inr(t.amount)}</td>
                      <td className="px-4 py-3 text-xs text-slate-500">{fmt(t.created_at)}</td>
                      <td className="px-4 py-3 font-mono text-xs text-slate-400">{t.reference}</td>
                      <td className="px-4 py-3 text-right"><StatusPill status={t.status} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {/* Mobile cards */}
              <div className="divide-y divide-slate-100 sm:hidden">
                {txns.map((t) => (
                  <div key={t.id} className="flex items-center justify-between px-4 py-3">
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{t.customer_name}</p>
                      <p className="font-mono text-[0.7rem] text-slate-400">{fmt(t.created_at)}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-sm font-bold text-slate-900">{inr(t.amount)}</p>
                      <StatusPill status={t.status} />
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Payment Requests */}
      <section id="sec-requests" className="mt-10 scroll-mt-24">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-slate-900">Payment Requests</h2>
          <Button onClick={() => setCollect(true)} size="sm" variant="outline" className="border-indigo-200 text-indigo-700 hover:bg-indigo-50" data-testid="merchant-new-request"><Send className="h-3.5 w-3.5" /> New Request</Button>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {requests.map((r) => (
            <div key={r.id} className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-4 soft-shadow">
              <div>
                <p className="text-sm font-semibold text-slate-800">{r.customer_name}</p>
                <p className="font-mono text-xs text-slate-400">Requested {r.created_at}</p>
              </div>
              <div className="text-right">
                <p className="font-mono text-sm font-bold text-slate-900">{inr(r.amount)}</p>
                <StatusPill status={r.status} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Settlements */}
      <section id="sec-settlements" className="mt-10 scroll-mt-24">
        <h2 className="mb-3 font-display text-lg font-bold text-slate-900">Settlement Status</h2>
        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white soft-shadow">
          <div className="divide-y divide-slate-100">
            {settlements.map((s) => (
              <div key={s.id} className="flex items-center justify-between px-4 py-3.5">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-50"><Landmark className="h-4 w-4 text-indigo-600" /></span>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">Bank {s.bank}</p>
                    <p className="font-mono text-[0.7rem] text-slate-400">{s.created_at}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-sm font-bold text-slate-900">{inr(s.amount)}</span>
                  <StatusPill status={s.status} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reports */}
      <section id="sec-reports" className="mt-10 scroll-mt-24">
        <h2 className="mb-3 font-display text-lg font-bold text-slate-900">Reports</h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {[["Daily Collection Report", "Today's transactions & totals"], ["Weekly Summary", "7-day performance overview"], ["Settlement Statement", "Bank settlement records"]].map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-slate-100 bg-white p-5 soft-shadow">
              <FileBarChart className="h-5 w-5 text-indigo-600" />
              <p className="mt-2 text-sm font-bold text-slate-900">{t}</p>
              <p className="text-xs text-slate-500">{d}</p>
              <button onClick={() => toast.success("Report exported (demo)")} className="mt-3 flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:underline" data-testid={`report-${t.toLowerCase().replace(/\s+/g, "-")}`}><Download className="h-3.5 w-3.5" /> Export</button>
            </div>
          ))}
        </div>
      </section>

      {/* Business Profile */}
      <section id="sec-profile" className="mt-10 scroll-mt-24">
        <h2 className="mb-3 font-display text-lg font-bold text-slate-900">Business Profile</h2>
        <div className="rounded-2xl border border-slate-100 bg-white p-6 soft-shadow">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-600 text-xl font-bold text-white">{name.slice(0, 1)}</span>
            <div>
              <p className="font-display text-lg font-bold text-slate-900">{name}</p>
              <p className="text-sm text-slate-500">Merchant / Agri-Business Account</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Field label="Mobile" value={isDemo ? "90000 00002" : (user?.mobile || "—")} />
            <Field label="Email" value={isDemo ? "sharma@samriddh.test" : (user?.email || "—")} />
          </div>
        </div>
      </section>

      {/* Support */}
      <section id="sec-support" className="mt-10 mb-6 scroll-mt-24">
        <h2 className="mb-3 font-display text-lg font-bold text-slate-900">Support</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-100 bg-white p-5 soft-shadow">
            <Phone className="h-5 w-5 text-indigo-600" />
            <p className="mt-2 text-sm font-bold text-slate-900">Business Support</p>
            <p className="text-xs text-slate-500">Dedicated help for merchants. [INSERT VERIFIED PHONE]</p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-5 soft-shadow">
            <LifeBuoy className="h-5 w-5 text-green-600" />
            <p className="mt-2 text-sm font-bold text-slate-900">Documentation</p>
            <p className="text-xs text-slate-500">Guides on collections, settlements and reports.</p>
          </div>
        </div>
      </section>

      <PayModal open={collect} onOpenChange={setCollect} role="merchant" onComplete={completeCollect} />
      <VideoModal open={video} onOpenChange={setVideo} />
    </DashboardShell>
  );
}

function fmt(iso) {
  if (!iso) return "—";
  const d = new Date(iso);
  if (isNaN(d)) return String(iso).slice(0, 16).replace("T", " ");
  return d.toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

function Field({ label, value }) {
  return (
    <div className="rounded-xl bg-slate-50 p-3">
      <p className="text-xs text-slate-400">{label}</p>
      <p className="text-sm font-semibold text-slate-800">{value}</p>
    </div>
  );
}

function EmptyState({ icon: Icon, title, desc }) {
  return (
    <div className="flex flex-col items-center px-6 py-12 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-50"><Icon className="h-7 w-7 text-slate-300" /></span>
      <p className="mt-4 text-sm font-semibold text-slate-700">{title}</p>
      <p className="mt-1 max-w-xs text-xs text-slate-400">{desc}</p>
    </div>
  );
}
