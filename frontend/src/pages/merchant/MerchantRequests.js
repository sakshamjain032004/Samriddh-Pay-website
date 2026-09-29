import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { api, inr } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { MerchantNav } from "@/components/merchant/MerchantNav";
import {
  Inbox, ChevronRight, MapPin, Sprout, Calendar,
  Clock, CheckCircle2, AlertCircle, RefreshCw, Filter, User
} from "lucide-react";

export default function MerchantRequests() {
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const isHi = lang === "hi";

  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("All");

  const statuses = [
    "All", "New", "Under Review", "Response Ready", "Awaiting Farmer", "Pilot Fulfillment", "Completed (Demo)"
  ];

  const DEFAULT_REQUESTS = [
    {
      id: "REQ-MR-101",
      farmer_masked_name: "Rajesh K•••• (Farmer)",
      village: "Rampur Grant",
      district: "Sitapur",
      crop: "Wheat",
      category: "Fertilizers",
      product_name: "IFFCO DAP 50kg Bags",
      quantity: "20 Bags",
      indicative_amount: 27000.0,
      status: "New",
      farmer_need_id: "NEED-SP-2026-081",
      created_at: "2026-09-28T09:30:00Z"
    },
    {
      id: "REQ-MR-102",
      farmer_masked_name: "Suresh P•••• (Farmer)",
      village: "Maholi",
      district: "Sitapur",
      crop: "Wheat",
      category: "Seeds",
      product_name: "Certified HD-2967 Wheat Seed",
      quantity: "10 Bags (40kg each)",
      indicative_amount: 16000.0,
      status: "Under Review",
      farmer_need_id: "NEED-SP-2026-092",
      created_at: "2026-09-27T14:15:00Z"
    },
    {
      id: "REQ-MR-103",
      farmer_masked_name: "Mahesh Y•••• (Farmer)",
      village: "Sitapur",
      district: "Sitapur",
      crop: "Mustard",
      category: "Crop Protection",
      product_name: "Chlorpyrifos 20% EC (1 Litre)",
      quantity: "5 Litres",
      indicative_amount: 2400.0,
      status: "Pilot Fulfillment",
      farmer_need_id: "NEED-SP-2026-104",
      created_at: "2026-09-26T11:00:00Z"
    }
  ];

  const loadRequests = async () => {
    setLoading(true);
    try {
      const res = await api.get("/merchant/requests");
      if (res.data?.requests && res.data.requests.length > 0) {
        setRequests(res.data.requests);
      } else {
        setRequests(DEFAULT_REQUESTS);
      }
    } catch {
      setRequests(DEFAULT_REQUESTS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRequests();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const getStatusBadge = (st) => {
    switch (st) {
      case "New":
        return { label: isHi ? "नया अनुरोध" : "New Request", color: "bg-blue-50 text-blue-700 border-blue-200" };
      case "Under Review":
        return { label: isHi ? "समीक्षाधीन" : "Under Review", color: "bg-amber-50 text-amber-700 border-amber-200" };
      case "Response Ready":
        return { label: isHi ? "प्रतिक्रिया तैयार" : "Response Ready", color: "bg-purple-50 text-purple-700 border-purple-200" };
      case "Awaiting Farmer":
        return { label: isHi ? "किसान प्रतिक्रिया प्रतीक्षित" : "Awaiting Farmer", color: "bg-indigo-50 text-indigo-700 border-indigo-200" };
      case "Pilot Fulfillment":
        return { label: isHi ? "पायलट पूर्ति" : "Pilot Fulfillment", color: "bg-emerald-50 text-emerald-700 border-emerald-200" };
      case "Completed (Demo)":
        return { label: isHi ? "पूर्ण (डेमो रिकॉर्ड)" : "Completed (Demo)", color: "bg-slate-100 text-slate-700 border-slate-300" };
      default:
        return { label: st, color: "bg-slate-100 text-slate-700 border-slate-200" };
    }
  };

  const filtered = requests.filter(r => filterStatus === "All" || r.status === filterStatus);

  return (
    <div className="min-h-screen bg-slate-50">
      <MerchantNav
        title={isHi ? "किसान इनपुट आवश्यकता अनुरोध" : "Farmer Input Requirements & Inquiries"}
        subtitle={isHi ? "किसान 2.0 से प्राप्त खाद, बीज, व उपकरण आवश्यकताओं की समीक्षा करें" : "Inbound farmer input requests connected from Farmer 2.0 Farm Needs"}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Conceptual Integration Banner */}
        <div className="mb-6 rounded-2xl bg-indigo-50/80 border border-indigo-200 p-4 text-xs text-indigo-950 flex items-start gap-3">
          <Inbox className="w-5 h-5 text-indigo-700 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong>{isHi ? "किसान ↔ मर्चेंट पायलट मिलान:" : "Farmer ↔ Merchant Pilot Matching:"}</strong>{" "}
            {isHi
              ? "यहाँ सूचीबद्ध अनुरोध किसान 2.0 (फार्म आवश्यकताएं) से श्रेणी व जिले के आधार पर पायलट मैच किए गए हैं। किसान की व्यक्तिगत गोपनीयता बनाए रखने हेतु नाम मास्क किया गया है।"
              : "Inbound requests displayed here originate from Farmer 2.0 Farm Needs and are matched by crop category & district. Farmer identities are masked for privacy during pilot evaluation."}
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
          <span className="text-xs font-bold text-slate-500 mr-1 flex items-center gap-1 shrink-0">
            <Filter className="w-3.5 h-3.5" /> {isHi ? "स्थिति:" : "Status:"}
          </span>
          {statuses.map((st) => (
            <button
              key={st}
              onClick={() => setFilterStatus(st)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                filterStatus === st
                  ? "bg-indigo-600 text-white font-bold"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              {st === "All" ? (isHi ? "सभी अनुरोध" : "All Requests")
                : st === "New" ? (isHi ? "नया" : "New")
                : st === "Under Review" ? (isHi ? "समीक्षाधीन" : "Under Review")
                : st === "Response Ready" ? (isHi ? "प्रतिक्रिया तैयार" : "Response Ready")
                : st === "Pilot Fulfillment" ? (isHi ? "पायलट पूर्ति" : "Pilot Fulfillment")
                : st === "Completed (Demo)" ? (isHi ? "पूर्ण (डेमो)" : "Completed (Demo)")
                : st}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center">
            <RefreshCw className="w-8 h-8 animate-spin text-indigo-600 mx-auto mb-3" />
            <p className="text-sm text-slate-500">{isHi ? "अनुरोध लोड हो रहे हैं..." : "Loading farmer requests..."}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-sm">
            <Inbox className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-bold text-slate-800 text-base">{isHi ? "कोई अनुरोध नहीं मिला" : "No farmer requests found"}</h3>
            <p className="text-xs text-slate-500 mt-1">
              {isHi ? "चयनित स्थिति में फिलहाल कोई इनपुट अनुरोध नहीं है।" : "There are currently no inbound requests for this status filter."}
            </p>
          </div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((req) => {
              const badge = getStatusBadge(req.status);
              return (
                <div
                  key={req.id}
                  onClick={() => navigate(`/merchant/requests/${req.id}`)}
                  className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:border-indigo-400 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    {/* Top Row: Request ID & Status Badge */}
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                      <div>
                        <span className="font-mono text-xs font-bold text-indigo-700">{req.id}</span>
                        <div className="text-[11px] text-slate-400 mt-0.5">{req.created_at ? req.created_at.slice(0, 10) : "2026-09-28"}</div>
                      </div>
                      <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${badge.color}`}>
                        {badge.label}
                      </span>
                    </div>

                    {/* Farmer & Location */}
                    <div className="mt-3.5 space-y-2 text-xs">
                      <div className="flex items-center gap-2 text-slate-900 font-bold">
                        <User className="w-3.5 h-3.5 text-indigo-600 shrink-0" />
                        <span>{req.farmer_masked_name}</span>
                        <span className="text-[10px] font-normal text-slate-400 ml-auto bg-slate-50 px-1.5 py-0.5 rounded">
                          {isHi ? "मास्क्ड" : "Masked"}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-slate-600">
                        <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        <span>{req.village}, {req.district}</span>
                      </div>

                      <div className="flex items-center gap-2 text-slate-600">
                        <Sprout className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                        <span>{isHi ? "फसल:" : "Crop:"} <strong className="text-slate-800">{req.crop}</strong></span>
                      </div>
                    </div>

                    {/* Requirement Summary Box */}
                    <div className="mt-4 p-3.5 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5 text-xs">
                      <div className="text-slate-500 font-medium">{isHi ? "अनुरोधित उत्पाद:" : "Requested Product:"}</div>
                      <div className="font-bold text-slate-900 text-sm">{req.product_name}</div>
                      <div className="flex justify-between items-center text-slate-600 pt-1 border-t border-slate-200/60">
                        <span>{isHi ? "मात्रा:" : "Quantity:"} <strong>{req.quantity}</strong></span>
                        <span className="font-bold text-indigo-700">
                          {inr(req.indicative_amount)} <span className="text-[10px] font-normal text-slate-400">({isHi ? "संकेतात्मक" : "Est."})</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Footer */}
                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-indigo-600">
                    <span className="text-[11px] text-slate-400">
                      {isHi ? "पायलट अनुरोध (डेमो)" : "Pilot Request (Demo)"}
                    </span>
                    <span className="flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      {isHi ? "विवरण व समीक्षा →" : "View Details →"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
