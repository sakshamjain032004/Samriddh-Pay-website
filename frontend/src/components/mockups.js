import React from "react";
import { CheckCircle2, TrendingUp, QrCode, Wallet, ArrowUpRight, Store } from "lucide-react";

// Payment success card — the hero product visual.
export function PaymentSuccessCard({ className = "" }) {
  return (
    <div className={`w-64 rounded-2xl border border-slate-100 bg-white p-5 soft-shadow-lg ${className}`}>
      <div className="flex flex-col items-center text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-green-100">
          <CheckCircle2 className="h-8 w-8 text-green-600" />
        </span>
        <p className="mt-3 text-sm font-medium text-slate-500">Payment Successful</p>
        <p className="mt-1 font-mono text-2xl font-bold text-slate-900">₹2,500</p>
        <p className="mt-1 text-xs text-slate-400">Paid to Sharma Agri Store</p>
        <p className="text-xs text-slate-400">12 Sep 2025, 10:24 AM</p>
        <button className="mt-4 w-full rounded-xl border border-indigo-200 bg-indigo-50 py-2 text-xs font-semibold text-indigo-700">
          View Receipt
        </button>
      </div>
    </div>
  );
}

// Phone mockup showing the farmer payment app UI.
export function PhoneMockup({ className = "" }) {
  return (
    <div className={`relative w-[248px] rounded-[2.2rem] border-[6px] border-slate-900 bg-slate-900 shadow-2xl ${className}`}>
      <div className="overflow-hidden rounded-[1.7rem] bg-gradient-to-b from-indigo-600 to-purple-700">
        <div className="px-4 pb-3 pt-4 text-white">
          <div className="flex items-center justify-between">
            <span className="text-[0.7rem] font-medium opacity-80">Samriddh Pay</span>
            <Wallet className="h-3.5 w-3.5 opacity-80" />
          </div>
          <p className="mt-3 text-[0.65rem] opacity-75">Total Payments</p>
          <p className="font-mono text-2xl font-bold">₹12,500</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-white/15 p-2 text-center">
              <QrCode className="mx-auto h-4 w-4" />
              <p className="mt-1 text-[0.6rem]">Scan &amp; Pay</p>
            </div>
            <div className="rounded-xl bg-white/15 p-2 text-center">
              <ArrowUpRight className="mx-auto h-4 w-4" />
              <p className="mt-1 text-[0.6rem]">Make Payment</p>
            </div>
          </div>
        </div>
        <div className="rounded-t-2xl bg-white px-3 py-3">
          <p className="mb-2 text-[0.62rem] font-semibold text-slate-500">Recent Payments</p>
          {[["Sharma Agri Store", "₹2,500", "Successful"], ["Kisan Seeds", "₹1,200", "Successful"], ["Agro Mart", "₹850", "Pending"]].map(
            ([m, a, s]) => (
              <div key={m} className="flex items-center justify-between border-b border-slate-100 py-1.5 last:border-0">
                <div className="flex items-center gap-2">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-50">
                    <Store className="h-3 w-3 text-indigo-500" />
                  </span>
                  <span className="text-[0.62rem] font-medium text-slate-700">{m}</span>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[0.62rem] font-semibold text-slate-800">{a}</p>
                  <p className={`text-[0.55rem] ${s === "Pending" ? "text-amber-500" : "text-green-600"}`}>{s}</p>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}

// Compact merchant dashboard preview card.
export function MerchantPreview({ className = "" }) {
  const bars = [40, 62, 48, 78, 95, 84, 70];
  return (
    <div className={`w-72 rounded-2xl border border-slate-100 bg-white p-4 soft-shadow-lg ${className}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[0.65rem] font-medium text-slate-400">Today's Collection</p>
          <p className="font-mono text-xl font-bold text-slate-900">₹24,500</p>
        </div>
        <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-2 py-0.5 text-[0.65rem] font-semibold text-green-600">
          <TrendingUp className="h-3 w-3" /> +12%
        </span>
      </div>
      <div className="mt-4 flex h-24 items-end gap-1.5">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-indigo-400 to-indigo-600" style={{ height: `${h}%` }} />
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 text-center">
        {[["Txns", "156"], ["Success", "142"], ["Pending", "14"]].map(([l, v]) => (
          <div key={l} className="rounded-lg bg-slate-50 py-1.5">
            <p className="font-mono text-sm font-bold text-slate-800">{v}</p>
            <p className="text-[0.55rem] text-slate-400">{l}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
