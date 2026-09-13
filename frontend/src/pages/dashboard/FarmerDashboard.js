import React, { useEffect, useState, useCallback } from "react";
import { DashboardShell, StatusPill } from "@/components/dashboard/DashboardShell";
import { PayModal } from "@/components/dashboard/PayModal";
import { useAuth } from "@/context/AuthContext";
import { api, inr } from "@/lib/api";
import { FARMER_DEMO } from "@/data/demo";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Home, History, Receipt, User, LifeBuoy, Wallet, CheckCircle2, Clock, Store,
  QrCode, ArrowUpRight, PlayCircle, Download, Phone, Inbox,
} from "lucide-react";
import { VideoModal } from "@/components/VideoModal";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: Home },
  { id: "payments", label: "Payment History", icon: History },
  { id: "receipts", label: "Receipts", icon: Receipt },
  { id: "profile", label: "Profile", icon: User },
  { id: "support", label: "Help & Support", icon: LifeBuoy },
];

function StatCard({ icon: Icon, label, value, tone }) {
  const tones = { green: "bg-green-50 text-green-600", indigo: "bg-indigo-50 text-indigo-600", amber: "bg-amber-50 text-amber-600", slate: "bg-slate-100 text-slate-600" };
  return (
    <div className="rounded-2xl border border-slate-100 bg-white p-4 soft-shadow">
      <div className="flex items-center justify-between">
        <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${tones[tone]}`}><Icon className="h-4.5 w-4.5" style={{ width: 18, height: 18 }} /></span>
      </div>
      <p className="mt-3 font-mono text-2xl font-bold text-slate-900">{value}</p>
      <p className="text-xs text-slate-400">{label}</p>
    </div>
  );
}

export default function FarmerDashboard() {
  const { user, demoRole } = useAuth();
  const isDemo = demoRole === "farmer";
  const name = isDemo ? FARMER_DEMO.name : (user?.name || "Farmer");

  const [summary, setSummary] = useState(isDemo ? FARMER_DEMO.summary : null);
  const [payments, setPayments] = useState(isDemo ? FARMER_DEMO.payments : []);
  const [loading, setLoading] = useState(!isDemo);
  const [pay, setPay] = useState(false);
  const [video, setVideo] = useState(false);

  const load = useCallback(async () => {
    if (isDemo) return;
    setLoading(true);
    try {
      const [s, p] = await Promise.all([api.get("/farmer/summary"), api.get("/farmer/payments")]);
      setSummary(s.data);
      setPayments(p.data.payments);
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
      {/* Dashboard */}
      <section id="sec-dashboard" className="scroll-mt-24">
        <p className="text-sm text-slate-400">Good Morning,</p>
        <h1 className="font-display text-2xl font-bold text-slate-900 sm:text-3xl">{name}</h1>
        <p className="mt-1 text-sm text-slate-500">Here's your payment activity at a glance.</p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <button onClick={() => setPay(true)} data-testid="farmer-make-payment" className="flex items-center justify-between rounded-2xl bg-gradient-to-br from-green-600 to-emerald-700 p-5 text-left text-white shadow-[0_8px_24px_rgba(22,163,74,0.3)] transition-transform hover:-translate-y-0.5">
            <div>
              <p className="text-lg font-bold">Make a Payment</p>
              <p className="text-sm text-white/80">Pay any merchant instantly</p>
            </div>
            <ArrowUpRight className="h-8 w-8" />
          </button>
          <button onClick={() => { toast.info("Point your camera at a merchant QR (simulated)"); setPay(true); }} data-testid="farmer-scan-pay" className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-5 text-left text-slate-800 transition-transform hover:-translate-y-0.5 soft-shadow">
            <div>
              <p className="text-lg font-bold">Scan &amp; Pay</p>
              <p className="text-sm text-slate-500">Pay using a QR code</p>
            </div>
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50"><QrCode className="h-6 w-6 text-green-600" /></span>
          </button>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <StatCard icon={Wallet} tone="indigo" label="Total Payments" value={loading ? "—" : inr(summary?.total_paid)} />
          <StatCard icon={CheckCircle2} tone="green" label="Successful" value={loading ? "—" : (summary?.successful ?? 0)} />
          <StatCard icon={Clock} tone="amber" label="Pending" value={loading ? "—" : (summary?.pending ?? 0)} />
          <StatCard icon={Store} tone="slate" label="Merchants" value={loading ? "—" : (summary?.saved_merchants ?? 0)} />
        </div>

        {/* Watch demo strip */}
        <div className="mt-4 flex items-center justify-between rounded-2xl border border-indigo-100 bg-indigo-50/60 p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white"><PlayCircle className="h-5 w-5 text-indigo-600" /></span>
            <div>
              <p className="text-sm font-bold text-slate-900">See how Samriddh Pay works</p>
              <p className="text-xs text-slate-500">Watch our 30-second product demo</p>
            </div>
          </div>
          <Button onClick={() => setVideo(true)} size="sm" className="bg-indigo-600 text-white hover:bg-indigo-700" data-testid="farmer-watch-demo-card">Watch Demo</Button>
        </div>
      </section>

      {/* Payment History */}
      <section id="sec-payments" className="mt-10 scroll-mt-24">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-slate-900">Recent Payments</h2>
        </div>
        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white soft-shadow">
          {payments.length === 0 ? (
            <EmptyState icon={Inbox} title="No payments yet" desc="Your payment history will appear here once you make a payment." />
          ) : (
            <div className="divide-y divide-slate-100">
              {payments.map((p) => (
                <div key={p.id} className="flex items-center justify-between px-4 py-3.5" data-testid={`farmer-payment-${p.id}`}>
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-50"><Store className="h-4 w-4 text-green-600" /></span>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{p.merchant_name}</p>
                      <p className="font-mono text-[0.7rem] text-slate-400">{(p.created_at || "").slice(0, 10)} · {p.reference}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-slate-900">{inr(p.amount)}</span>
                    <StatusPill status={p.status} />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Receipts */}
      <section id="sec-receipts" className="mt-10 scroll-mt-24">
        <h2 className="mb-3 font-display text-lg font-bold text-slate-900">Receipts</h2>
        <div className="overflow-hidden rounded-2xl border border-slate-100 bg-white soft-shadow">
          {receipts.length === 0 ? (
            <EmptyState icon={Receipt} title="No receipts yet" desc="Digital receipts for successful payments will appear here." />
          ) : (
            <div className="grid gap-3 p-4 sm:grid-cols-2">
              {receipts.map((r) => (
                <div key={r.id} className="flex items-center justify-between rounded-xl border border-slate-100 p-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{r.merchant_name}</p>
                    <p className="font-mono text-xs text-slate-400">{inr(r.amount)} · {r.reference}</p>
                  </div>
                  <button onClick={() => toast.success("Receipt downloaded (demo)")} className="flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50" data-testid={`receipt-download-${r.id}`}>
                    <Download className="h-3.5 w-3.5" /> Receipt
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Profile */}
      <section id="sec-profile" className="mt-10 scroll-mt-24">
        <h2 className="mb-3 font-display text-lg font-bold text-slate-900">Profile</h2>
        <div className="rounded-2xl border border-slate-100 bg-white p-6 soft-shadow">
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green-600 text-xl font-bold text-white">{name.slice(0, 1)}</span>
            <div>
              <p className="font-display text-lg font-bold text-slate-900">{name}</p>
              <p className="text-sm text-slate-500">Farmer / Customer Account</p>
            </div>
          </div>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <Field label="Mobile" value={isDemo ? "90000 00001" : (user?.mobile || "—")} />
            <Field label="Email" value={isDemo ? "ramesh@samriddh.test" : (user?.email || "—")} />
          </div>
        </div>
      </section>

      {/* Support */}
      <section id="sec-support" className="mt-10 mb-6 scroll-mt-24">
        <h2 className="mb-3 font-display text-lg font-bold text-slate-900">Help &amp; Support</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-100 bg-white p-5 soft-shadow">
            <Phone className="h-5 w-5 text-green-600" />
            <p className="mt-2 text-sm font-bold text-slate-900">Talk to Support</p>
            <p className="text-xs text-slate-500">Reach our team for payment help. [INSERT VERIFIED PHONE]</p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-5 soft-shadow">
            <LifeBuoy className="h-5 w-5 text-indigo-600" />
            <p className="mt-2 text-sm font-bold text-slate-900">Common Questions</p>
            <p className="text-xs text-slate-500">How to pay, track and download receipts.</p>
          </div>
        </div>
      </section>

      <PayModal open={pay} onOpenChange={setPay} role="farmer" onComplete={completePayment} />
      <VideoModal open={video} onOpenChange={setVideo} />
    </DashboardShell>
  );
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
