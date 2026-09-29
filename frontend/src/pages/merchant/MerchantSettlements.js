import React, { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { api, inr } from "@/lib/api";
import { MerchantNav } from "@/components/merchant/MerchantNav";
import {
  Landmark, ShieldAlert, CheckCircle2, Clock, Calendar,
  Building, RefreshCw, AlertCircle, ArrowUpRight, ShieldCheck, Info
} from "lucide-react";

export default function MerchantSettlements() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [settlements, setSettlements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [disclaimer, setDisclaimer] = useState({ en: "", hi: "" });

  const DEFAULT_SETTLEMENTS = [
    {
      id: "SETTL-DEMO-01",
      transaction_id: "TXN-SP-2026-0925-110",
      indicative_order_value: 42800.0,
      indicative_merchant_amount: 42800.0,
      status: "Pilot",
      expected_timeline: "T+1 Morning Pilot Batch",
      bank_mask: "•••• 4471",
      created_at: "2026-09-28",
      is_demo: true
    },
    {
      id: "SETTL-DEMO-02",
      transaction_id: "TXN-SP-2026-0926-204",
      indicative_order_value: 38200.0,
      indicative_merchant_amount: 38200.0,
      status: "Planned",
      expected_timeline: "T+1 Morning Pilot Batch",
      bank_mask: "•••• 4471",
      created_at: "2026-09-29",
      is_demo: true
    },
    {
      id: "SETTL-DEMO-03",
      transaction_id: "TXN-SP-2026-0924-089",
      indicative_order_value: 51600.0,
      indicative_merchant_amount: 51600.0,
      status: "Demo Completed",
      expected_timeline: "Completed (Simulated Record)",
      bank_mask: "•••• 4471",
      created_at: "2026-09-26",
      is_demo: true
    }
  ];

  useEffect(() => {
    async function loadSettlements() {
      setLoading(true);
      try {
        const res = await api.get("/merchant/settlements");
        if (res.data?.settlements && res.data.settlements.length > 0) {
          setSettlements(res.data.settlements);
        } else {
          setSettlements(DEFAULT_SETTLEMENTS);
        }
        if (res.data?.disclaimer_en) {
          setDisclaimer({
            en: res.data.disclaimer_en,
            hi: res.data.disclaimer_hi
          });
        }
      } catch {
        setSettlements(DEFAULT_SETTLEMENTS);
      } finally {
        setLoading(false);
      }
    }
    loadSettlements();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const totalCompleted = settlements
    .filter(s => s.status === "Demo Completed")
    .reduce((acc, curr) => acc + (curr.indicative_merchant_amount || 0), 0);

  const totalInPilot = settlements
    .filter(s => s.status === "Pilot" || s.status === "Planned")
    .reduce((acc, curr) => acc + (curr.indicative_merchant_amount || 0), 0);

  const getStatusBadge = (st) => {
    switch (st) {
      case "Demo Completed":
        return { label: isHi ? "डेमो पूर्ण" : "Demo Completed", color: "bg-emerald-50 text-emerald-700 border-emerald-200" };
      case "Pilot":
        return { label: isHi ? "पायलट बैच" : "Pilot Batch", color: "bg-indigo-50 text-indigo-700 border-indigo-200" };
      case "Planned":
        return { label: isHi ? "नियोजित" : "Planned", color: "bg-amber-50 text-amber-700 border-amber-200" };
      default:
        return { label: st, color: "bg-slate-100 text-slate-700 border-slate-200" };
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <MerchantNav
        title={isHi ? "मर्चेंट सेटलमेंट (पायलट वास्तुकला)" : "Merchant Settlements (Pilot Architecture)"}
        subtitle={isHi ? "विनियमित बैंकिंग भागीदार समन्वय एवं पायलट सेटलमेंट रिकॉर्ड" : "View-only pilot settlement architecture and simulated ledger records"}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* MANDATORY PROMINENT DISCLAIMER */}
        <div className="mb-8 rounded-3xl bg-amber-50/90 border border-amber-300 p-6 text-amber-950 shadow-sm flex items-start gap-4">
          <ShieldAlert className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-1.5 leading-relaxed text-xs sm:text-sm">
            <h3 className="font-bold text-amber-900 text-sm sm:text-base">
              {isHi ? "महत्वपूर्ण विनियामक एवं पायलट अस्वीकरण (Regulatory & Pilot Disclaimer)" : "Important Regulatory & Pilot Disclaimer"}
            </h3>
            <p className="font-medium text-amber-900">
              {disclaimer.hi || "यहाँ दिखाई गई सेटलमेंट जानकारी पायलट/डेमो आर्किटेक्चर का हिस्सा है। इस स्क्रीन के माध्यम से कोई वास्तविक मर्चेंट भुगतान या बैंक सेटलमेंट प्रोसेस नहीं किया जाता है।"}
            </p>
            <p className="text-amber-800 text-xs">
              {disclaimer.en || "Settlement information shown here is part of the pilot/demo architecture. No real merchant payout or bank settlement is processed through this screen."}
            </p>
          </div>
        </div>

        {/* Top Summary Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold">{isHi ? "डेमो पूर्ण सेटलमेंट" : "Demo Settled (Simulated)"}</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            </div>
            <p className="text-2xl font-display font-bold text-slate-900 font-mono">{inr(totalCompleted)}</p>
            <span className="text-[11px] text-slate-400 mt-1 block">{isHi ? "सिम्युलेटेड रिकॉर्ड्स" : "Simulated Records"}</span>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold">{isHi ? "पायलट / नियोजित बैच" : "Pilot / In Pipeline"}</span>
              <Clock className="w-4 h-4 text-indigo-600" />
            </div>
            <p className="text-2xl font-display font-bold text-indigo-700 font-mono">{inr(totalInPilot)}</p>
            <span className="text-[11px] text-slate-400 mt-1 block">{isHi ? "T+1 पायलट प्रोसेसिंग" : "T+1 Pilot Processing"}</span>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold">{isHi ? "संबद्ध सेटलमेंट खाता" : "Linked Settlement Bank"}</span>
              <Building className="w-4 h-4 text-slate-600" />
            </div>
            <p className="text-base font-bold text-slate-900">State Bank of India</p>
            <span className="text-xs text-slate-500 mt-1 block font-mono">A/C: •••• 4471</span>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm">
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold">{isHi ? "सेटलमेंट चक्र" : "Settlement Frequency"}</span>
              <Calendar className="w-4 h-4 text-indigo-600" />
            </div>
            <p className="text-base font-bold text-slate-900">{isHi ? "पायलट बैच (T+1)" : "Pilot Batch (T+1)"}</p>
            <span className="text-[11px] text-slate-400 mt-1 block">{isHi ? "पूर्वाह्न 10:00 बजे" : "Morning Batch 10:00 AM"}</span>
          </div>
        </div>

        {/* Settlement Records Table / Cards */}
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden mb-8">
          <div className="p-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900">
                {isHi ? "पायलट सेटलमेंट लेजर" : "Pilot Settlement Ledger"}
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {isHi ? "सिम्युलेटेड ट्रांजेक्शन व पायलट वितरण रिकॉर्ड" : "Simulated transactions and planned disbursement timeline"}
              </p>
            </div>
            <span className="text-xs font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
              {isHi ? "केवल दृश्य (View Only)" : "View-Only Architecture"}
            </span>
          </div>

          {loading ? (
            <div className="p-12 text-center">
              <RefreshCw className="w-8 h-8 animate-spin text-indigo-600 mx-auto mb-3" />
              <p className="text-sm text-slate-500">{isHi ? "सेटलमेंट लोड हो रहे हैं..." : "Loading settlements..."}</p>
            </div>
          ) : settlements.length === 0 ? (
            <div className="p-12 text-center text-slate-500 text-sm">
              {isHi ? "कोई सेटलमेंट रिकॉर्ड उपलब्ध नहीं है।" : "No settlement records available."}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="bg-slate-50 text-slate-500 font-bold border-b border-slate-100">
                    <th className="py-3.5 px-6">{isHi ? "सेटलमेंट ID" : "Settlement ID"}</th>
                    <th className="py-3.5 px-6">{isHi ? "संबद्ध ट्रांजेक्शन" : "Linked Transaction"}</th>
                    <th className="py-3.5 px-6">{isHi ? "ऑर्डर मूल्य" : "Order Value"}</th>
                    <th className="py-3.5 px-6">{isHi ? "मर्चेंट राशि" : "Merchant Amount"}</th>
                    <th className="py-3.5 px-6">{isHi ? "स्थिति" : "Status"}</th>
                    <th className="py-3.5 px-6">{isHi ? "अपेक्षित टाइमलाइन" : "Expected Timeline"}</th>
                    <th className="py-3.5 px-6">{isHi ? "खाता" : "Bank A/C"}</th>
                    <th className="py-3.5 px-6">{isHi ? "दिनांक" : "Date"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {settlements.map((s) => {
                    const badge = getStatusBadge(s.status);
                    return (
                      <tr key={s.id} className="hover:bg-slate-50/60 transition-colors">
                        <td className="py-4 px-6 font-mono font-bold text-indigo-700">{s.id}</td>
                        <td className="py-4 px-6 font-mono text-slate-600">{s.transaction_id}</td>
                        <td className="py-4 px-6 font-mono text-slate-600">{inr(s.indicative_order_value)}</td>
                        <td className="py-4 px-6 font-mono font-bold text-slate-900">{inr(s.indicative_merchant_amount)}</td>
                        <td className="py-4 px-6">
                          <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${badge.color}`}>
                            {badge.label}
                          </span>
                        </td>
                        <td className="py-4 px-6 text-slate-600">{s.expected_timeline}</td>
                        <td className="py-4 px-6 font-mono text-slate-500">{s.bank_mask}</td>
                        <td className="py-4 px-6 text-slate-500">{s.created_at}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Future Regulated Banking Integration Explanation Card */}
        <div className="rounded-3xl bg-slate-900 text-white p-6 sm:p-8 shadow-xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-400/30 flex items-center justify-center text-indigo-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg">
                {isHi ? "भविष्य की विनियमित बैंकिंग व सेटलमेंट वास्तुकला" : "Future Regulated Banking & Settlement Architecture"}
              </h3>
              <p className="text-xs text-slate-400">
                {isHi ? "समृद्ध पे की गैर-कस्टोडियल भूमिका (Non-Custodial Role)" : "Samriddh Pay's Non-Custodial Operating Model"}
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 mt-6 text-xs text-slate-300">
            <div className="bg-slate-800/80 rounded-2xl p-4 border border-slate-700/50">
              <span className="font-bold text-indigo-400 block mb-1">
                {isHi ? "1. शून्य कस्टडी (Zero Custody)" : "1. Zero Custody of Funds"}
              </span>
              <p className="leading-relaxed text-slate-400">
                {isHi
                  ? "समृद्ध पे कभी भी ग्राहक या मर्चेंट का धन अपने खातों में नहीं रखता है। सभी भुगतान भारतीय रिजर्व बैंक (RBI) द्वारा लाइसेंस प्राप्त बैंकों अथवा अधिकृत भुगतान गेटवे के माध्यम से रूट किए जाते हैं।"
                  : "Samriddh Pay never pools or holds merchant funds. All payment transactions are routed through RBI-licensed banking partners and authorized payment aggregators."}
              </p>
            </div>

            <div className="bg-slate-800/80 rounded-2xl p-4 border border-slate-700/50">
              <span className="font-bold text-indigo-400 block mb-1">
                {isHi ? "2. विनियमित एस्क्रो / नोडल खाता" : "2. Regulated Escrow / Nodal Settlement"}
              </span>
              <p className="leading-relaxed text-slate-400">
                {isHi
                  ? "ऋणदाता से मर्चेंट को होने वाला भुगतान सीधे विनियमित बैंक एस्क्रो से मर्चेंट के सत्यापित बैंक खाते (State Bank of India •••• 4471) में ट्रांसफर होता है।"
                  : "Disbursements from lending partners move directly from regulated nodal/escrow accounts to the merchant's verified bank account upon verified delivery."}
              </p>
            </div>

            <div className="bg-slate-800/80 rounded-2xl p-4 border border-slate-700/50">
              <span className="font-bold text-indigo-400 block mb-1">
                {isHi ? "3. पूर्ण ऑडिट ट्रेल (Full Audit Trail)" : "3. Verifiable Audit Trail"}
              </span>
              <p className="leading-relaxed text-slate-400">
                {isHi
                  ? "प्रत्येक सेटलमेंट बैच में अपरिवर्तनीय संदर्भ ID, यूटीआर (UTR) नंबर और टाइमस्टैम्प शामिल होते हैं, जिससे पूर्ण वित्तीय पारदर्शिता बनी रहती है।"
                  : "Every settlement batch maintains an immutable audit trail with transaction reference IDs, UTR timestamps, and dual-party cryptographic verification."}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
