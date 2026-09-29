import React, { useState, useEffect, useCallback } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { api, inr } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { MerchantNav } from "@/components/merchant/MerchantNav";
import {
  ArrowLeft, Inbox, MapPin, Sprout, Calendar,
  Clock, CheckCircle2, AlertCircle, RefreshCw, Send,
  ShieldCheck, FileText, Check, DollarSign, MessageSquare
} from "lucide-react";

export default function MerchantRequestDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [request, setRequest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(false);

  // Quote / Response Modal State
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [quoteAmount, setQuoteAmount] = useState("");
  const [quoteStatus, setQuoteStatus] = useState("Response Ready");
  const [quoteNotes, setQuoteNotes] = useState("");

  const SAMPLE_DETAIL = {
    id: id || "REQ-MR-101",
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
    timeline: [
      { status: "New", timestamp: "2026-09-28T09:30:00Z", note: "Pilot request received from Farmer 2.0 Farm Needs" }
    ],
    created_at: "2026-09-28T09:30:00Z"
  };

  const loadDetail = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get(`/merchant/requests/${id}`);
      if (res.data?.request) {
        setRequest(res.data.request);
        setQuoteAmount(res.data.request.response_quote || res.data.request.indicative_amount || "");
        setQuoteNotes(res.data.request.merchant_notes || "");
      } else {
        setRequest(SAMPLE_DETAIL);
        setQuoteAmount(27000);
      }
    } catch {
      setRequest(SAMPLE_DETAIL);
      setQuoteAmount(27000);
    } finally {
      setLoading(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  useEffect(() => {
    loadDetail();
  }, [loadDetail]);

  const handleStatusChange = async (newStatus, noteText) => {
    setActionLoading(true);
    const nowIso = new Date().toISOString();
    try {
      await api.put(`/merchant/requests/${id}/status`, {
        status: newStatus,
        note: noteText || `Merchant updated status to ${newStatus}`
      });
      await loadDetail();
    } catch {
      // Local fallback for demo
      setRequest(prev => prev ? {
        ...prev,
        status: newStatus,
        timeline: [...(prev.timeline || []), { status: newStatus, timestamp: nowIso, note: noteText || `Status changed to ${newStatus}` }]
      } : prev);
    } finally {
      toast.success(isHi ? `स्थिति बदलकर "${newStatus}" कर दी गई` : `Status updated to ${newStatus}`);
      setActionLoading(false);
    }
  };

  const handleSendQuote = async (e) => {
    e.preventDefault();
    if (!quoteAmount || isNaN(quoteAmount) || Number(quoteAmount) <= 0) {
      toast.error(isHi ? "कृपया एक मान्य कोटेशन राशि दर्ज करें" : "Please enter a valid quotation amount");
      return;
    }

    setActionLoading(true);
    const nowIso = new Date().toISOString();
    try {
      await api.post(`/merchant/requests/${id}/response`, {
        status: quoteStatus,
        response_quote: Number(quoteAmount),
        notes: quoteNotes || (isHi ? "मर्चेंट द्वारा कोटेशन व उपलब्धता की पुष्टि" : "Merchant confirmed quote and stock availability")
      });
      await loadDetail();
    } catch {
      // Local fallback for demo
      setRequest(prev => prev ? {
        ...prev,
        status: quoteStatus,
        response_quote: Number(quoteAmount),
        merchant_notes: quoteNotes || "Merchant confirmed quote and stock availability",
        timeline: [...(prev.timeline || []), { status: quoteStatus, timestamp: nowIso, note: `Quote ₹${quoteAmount} sent by merchant` }]
      } : prev);
    } finally {
      toast.success(isHi ? "प्रतिक्रिया व कोटेशन सफलतापूर्वक भेजा गया" : "Quote and response submitted successfully");
      setQuoteModalOpen(false);
      setActionLoading(false);
    }
  };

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

  return (
    <div className="min-h-screen bg-slate-50">
      <MerchantNav
        title={isHi ? "अनुरोध विवरण व प्रतिक्रिया" : "Request Details & Merchant Response"}
        subtitle={isHi ? "किसान इनपुट आवश्यकता की समीक्षा करें एवं कोटेशन प्रेषित करें" : "Review farmer input request and send quotation or fulfillment update"}
      />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Navigation Breadcrumb */}
        <div className="flex items-center justify-between mb-6">
          <Link
            to="/merchant/requests"
            className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-indigo-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isHi ? "सभी किसान अनुरोधों पर वापस जाएं" : "Back to Farmer Requests"}</span>
          </Link>
          <span className="text-xs text-slate-400 font-mono">
            ID: {id}
          </span>
        </div>

        {loading ? (
          <div className="bg-white rounded-3xl p-16 border border-slate-200 text-center">
            <RefreshCw className="w-8 h-8 animate-spin text-indigo-600 mx-auto mb-3" />
            <p className="text-sm text-slate-500">{isHi ? "विवरण लोड हो रहा है..." : "Loading request details..."}</p>
          </div>
        ) : !request ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
            <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-3" />
            <h3 className="font-bold text-slate-800 text-base">{isHi ? "अनुरोध नहीं मिला" : "Request not found"}</h3>
            <p className="text-xs text-slate-500 mt-1">{isHi ? "यह अनुरोध मौजूद नहीं है या पहुंच अस्वीकृत है।" : "This request does not exist or you don't have access."}</p>
            <Button onClick={() => navigate("/merchant/requests")} className="mt-4 bg-indigo-600 text-white">
              {isHi ? "अनुरोध सूची देखें" : "View Requests List"}
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Header Hero Card */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
                <div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm font-bold text-indigo-700 bg-indigo-50 px-3 py-1 rounded-xl border border-indigo-100">
                      {request.id}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusBadge(request.status).color}`}>
                      {getStatusBadge(request.status).label}
                    </span>
                  </div>
                  <h1 className="mt-3 text-xl sm:text-2xl font-display font-bold text-slate-900">
                    {request.product_name}
                  </h1>
                  <p className="text-xs text-slate-500 mt-1">
                    {isHi ? "प्राप्त दिनांक:" : "Received Date:"} {request.created_at ? request.created_at.slice(0, 10) : "2026-09-28"} • {isHi ? "पायलट मिलान" : "Pilot Match"}
                  </p>
                </div>

                <div className="text-left sm:text-right bg-slate-50 sm:bg-transparent p-4 sm:p-0 rounded-2xl border sm:border-0 border-slate-100">
                  <span className="text-xs text-slate-500 block">{isHi ? "अनुमानित आवश्यकता मूल्य" : "Indicative Requirement Value"}</span>
                  <span className="text-2xl font-mono font-bold text-slate-900">{inr(request.indicative_amount)}</span>
                  <span className="text-[11px] text-slate-400 block mt-0.5">{isHi ? "प्रतीकात्मक पायलट अनुमान" : "Indicative Pilot Estimate"}</span>
                </div>
              </div>

              {/* Pilot Matching Disclaimer Alert */}
              <div className="mt-6 rounded-2xl bg-amber-50/80 border border-amber-200 p-4 text-xs text-amber-900 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <strong>{isHi ? "पायलट मिलान सूचना:" : "Pilot Match Notice:"}</strong>{" "}
                  {isHi
                    ? "कृषि श्रेणी और परिचालन जिले पर आधारित पायलट मिलान। यह उत्पाद की उपलब्धता, अंतिम मूल्य निर्धारण या ऋण स्वीकृति की गारंटी नहीं देता है।"
                    : "Pilot match based on agricultural category and operational district. Does not guarantee product availability, pricing, or lending approval."}
                </div>
              </div>
            </div>

            {/* Two Column Layout: Farmer & Requirement Details */}
            <div className="grid gap-6 md:grid-cols-2">
              {/* Farmer Info Card */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-4">
                    <FileText className="w-4 h-4 text-indigo-600" />
                    {isHi ? "किसान पहचान (मास्क की गई)" : "Farmer Identity (Masked)"}
                  </h2>
                  <div className="space-y-3 text-xs">
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-500">{isHi ? "किसान नाम:" : "Farmer Name:"}</span>
                      <span className="font-semibold text-slate-900">{request.farmer_masked_name || "Ramesh K••••"}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-500">{isHi ? "ग्राम / तहसील:" : "Village / Tehsil:"}</span>
                      <span className="font-semibold text-slate-900">{request.village || "Rampur Grant"}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-500">{isHi ? "जिला व राज्य:" : "District & State:"}</span>
                      <span className="font-semibold text-slate-900">{request.district || "Sitapur"}, Uttar Pradesh</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-500">{isHi ? "संबद्ध फार्म आवश्यकता ID:" : "Linked Farm Need ID:"}</span>
                      <span className="font-mono text-indigo-600 font-semibold">{request.farmer_need_id || "NEED-DEMO-2026"}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-3 bg-slate-50 rounded-xl text-[11px] text-slate-500">
                  {isHi ? "गोपनीयता नीति: पायलट मूल्यांकन के दौरान किसान संपर्क विवरण सुरक्षित व मास्क रहता है।" : "Privacy Note: Farmer contact details remain masked during initial pilot matching."}
                </div>
              </div>

              {/* Requirement Specification Card */}
              <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
                <div>
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-4">
                    <Sprout className="w-4 h-4 text-emerald-600" />
                    {isHi ? "इनपुट आवश्यकता विनिर्देश" : "Input Requirement Specification"}
                  </h2>
                  <div className="space-y-3 text-xs">
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-500">{isHi ? "कृषि श्रेणी:" : "Category:"}</span>
                      <span className="font-semibold text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-lg border border-indigo-100">{request.category}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-500">{isHi ? "मांगी गई मात्रा:" : "Requested Quantity:"}</span>
                      <span className="font-semibold text-slate-900">{request.quantity}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-500">{isHi ? "फसल:" : "Target Crop:"}</span>
                      <span className="font-semibold text-slate-900">{request.crop}</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-slate-100">
                      <span className="text-slate-500">{isHi ? "वर्तमान कोटेशन:" : "Current Quoted Price:"}</span>
                      <span className="font-bold text-emerald-700 font-mono">
                        {request.response_quote ? inr(request.response_quote) : (isHi ? "अभी कोट नहीं किया" : "Not Quoted Yet")}
                      </span>
                    </div>
                  </div>
                </div>

                {request.merchant_notes && (
                  <div className="mt-4 p-3 bg-indigo-50/60 rounded-xl text-xs text-indigo-950 border border-indigo-100">
                    <span className="font-bold block text-indigo-900">{isHi ? "आपकी पिछली टिप्पणी:" : "Your Previous Note:"}</span>
                    <p className="mt-0.5">{request.merchant_notes}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Action Bar & Controls */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
              <h2 className="text-base font-bold text-slate-900 mb-2">
                {isHi ? "मर्चेंट प्रतिक्रिया एवं स्थिति प्रबंधन" : "Merchant Response & Status Actions"}
              </h2>
              <p className="text-xs text-slate-500 mb-6">
                {isHi
                  ? "इस अनुरोध की समीक्षा करें, कोटेशन राशि प्रदान करें अथवा पायलट पूर्ति चरण में आगे बढ़ाएं।"
                  : "Review this inbound requirement, provide a price quotation or progress through pilot fulfillment."}
              </p>

              <div className="flex flex-wrap gap-3">
                {/* 1. Mark Under Review */}
                {request.status === "New" && (
                  <Button
                    onClick={() => handleStatusChange("Under Review", isHi ? "मर्चेंट द्वारा स्टॉक व आवश्यकता की समीक्षा प्रारंभ की गई" : "Merchant started review of requirements")}
                    disabled={actionLoading}
                    variant="outline"
                    className="border-amber-300 text-amber-800 hover:bg-amber-50 rounded-xl text-xs"
                  >
                    <Clock className="w-3.5 h-3.5 mr-1.5" />
                    {isHi ? "समीक्षा प्रारंभ करें" : "Start Review"}
                  </Button>
                )}

                {/* 2. Open Quote Modal */}
                <Button
                  onClick={() => setQuoteModalOpen(true)}
                  disabled={actionLoading}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs shadow-md shadow-indigo-600/20"
                >
                  <Send className="w-3.5 h-3.5 mr-1.5" />
                  {request.response_quote
                    ? (isHi ? "कोटेशन अपडेट करें / जवाब दें" : "Update Quote / Respond")
                    : (isHi ? "कोटेशन व प्रतिक्रिया भेजें" : "Send Response / Quote")}
                </Button>

                {/* 3. Advance to Pilot Fulfillment */}
                {["Under Review", "Response Ready", "Awaiting Farmer"].includes(request.status) && (
                  <Button
                    onClick={() => handleStatusChange("Pilot Fulfillment", isHi ? "पायलट पूर्ति चरण में आगे बढ़ाया गया" : "Advanced to pilot fulfillment stage")}
                    disabled={actionLoading}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs shadow-md shadow-emerald-600/20"
                  >
                    <Sprout className="w-3.5 h-3.5 mr-1.5" />
                    {isHi ? "पायलट पूर्ति में आगे बढ़ाएं" : "Advance to Pilot Fulfillment"}
                  </Button>
                )}

                {/* 4. Mark Completed (Demo) */}
                {request.status === "Pilot Fulfillment" && (
                  <Button
                    onClick={() => handleStatusChange("Completed (Demo)", isHi ? "पायलट पूर्ति सफलतापूर्वक पूर्ण (डेमो रिकॉर्ड)" : "Pilot fulfillment completed (Demo record)")}
                    disabled={actionLoading}
                    className="bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
                    {isHi ? "पूर्ण चिह्नित करें (डेमो)" : "Mark Completed (Demo)"}
                  </Button>
                )}
              </div>
            </div>

            {/* Lifecycle Timeline */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
              <h2 className="text-base font-bold text-slate-900 mb-6 flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-600" />
                {isHi ? "अनुरोध जीवनचक्र टाइमलाइन" : "Request Lifecycle Timeline"}
              </h2>

              <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-3 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
                {(request.timeline || []).map((step, idx) => (
                  <div key={idx} className="relative flex items-start gap-4">
                    <div className="absolute -left-6 sm:-left-8 top-1 w-6 h-6 rounded-full bg-white border-2 border-indigo-600 flex items-center justify-center text-[10px] font-bold text-indigo-700">
                      {idx + 1}
                    </div>
                    <div className="flex-1 bg-slate-50 rounded-2xl p-4 border border-slate-100">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${getStatusBadge(step.status).color}`}>
                          {getStatusBadge(step.status).label}
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono">
                          {step.timestamp ? step.timestamp.replace("T", " ").slice(0, 19) : "2026-09-28"}
                        </span>
                      </div>
                      <p className="mt-2 text-xs text-slate-700 leading-relaxed font-medium">
                        {step.note || (isHi ? "स्थिति अपडेट की गई" : "Status updated")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Regulatory & Pilot Boundary Banner */}
            <div className="rounded-2xl border border-slate-200 bg-slate-100/80 p-4 text-xs text-slate-600">
              <p className="font-semibold text-slate-800">
                {isHi ? "पायलट आर्किटेक्चर सूचना:" : "Pilot Architecture Notice:"}
              </p>
              <p className="mt-1 leading-relaxed">
                {isHi
                  ? "समृद्ध पे मर्चेंट 2.0 किसान और कृषि सेवा केंद्र के बीच इनपुट आवश्यकताओं का समन्वय करता है। कोई ऋण संवितरण या प्रत्यक्ष भुगतान इस पोर्टल पर निष्पादित नहीं होता है। सभी वित्तीय सुविधाएं विनियमित भागीदार बैंकों/एनबीएफसी के माध्यम से ही संभव हैं।"
                  : "Samriddh Pay Merchant 2.0 coordinates agricultural input requirements between farmers and Krishi Kendras. No loan disbursement or direct payments are processed on this portal. All financial facilities remain subject to regulated partner banks/NBFCs."}
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Quote / Response Modal */}
      {quoteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <h3 className="text-lg font-display font-bold text-slate-900">
                {isHi ? "कोटेशन एवं प्रतिक्रिया दर्ज करें" : "Submit Quote & Response"}
              </h3>
              <button
                onClick={() => setQuoteModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSendQuote} className="mt-6 space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isHi ? "कोटेशन राशि (₹)" : "Quotation Price (₹)"}
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-slate-400 text-xs font-bold">₹</span>
                  <input
                    type="number"
                    step="0.01"
                    required
                    value={quoteAmount}
                    onChange={(e) => setQuoteAmount(e.target.value)}
                    className="w-full pl-8 pr-4 py-2 border border-slate-200 rounded-xl text-sm font-mono font-bold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                    placeholder="e.g. 5800"
                  />
                </div>
                <p className="text-[11px] text-slate-400 mt-1">
                  {isHi ? "अनुमानित किसान आवश्यकता:" : "Indicative Farmer Requirement:"} {inr(request?.indicative_amount)}
                </p>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isHi ? "प्रतिक्रिया स्थिति" : "Response Status"}
                </label>
                <select
                  value={quoteStatus}
                  onChange={(e) => setQuoteStatus(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs font-semibold focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                >
                  <option value="Response Ready">{isHi ? "प्रतिक्रिया तैयार (Response Ready)" : "Response Ready"}</option>
                  <option value="Awaiting Farmer">{isHi ? "किसान पुष्टि प्रतीक्षित (Awaiting Farmer)" : "Awaiting Farmer"}</option>
                  <option value="Pilot Fulfillment">{isHi ? "पायलट पूर्ति (Pilot Fulfillment)" : "Pilot Fulfillment"}</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {isHi ? "मर्चेंट टिप्पणी / स्टॉक व डिलीवरी विवरण" : "Merchant Notes / Stock & Delivery Details"}
                </label>
                <textarea
                  rows={3}
                  value={quoteNotes}
                  onChange={(e) => setQuoteNotes(e.target.value)}
                  placeholder={isHi ? "जैसे: स्टॉक में उपलब्ध है, दुकान से तुरंत संग्रह किया जा सकता है।" : "e.g., In stock, ready for pickup at shop. Certified seed batch available."}
                  className="w-full px-3 py-2 border border-slate-200 rounded-xl text-xs focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                />
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setQuoteModalOpen(false)}
                  className="rounded-xl text-xs"
                >
                  {isHi ? "रद्द करें" : "Cancel"}
                </Button>
                <Button
                  type="submit"
                  disabled={actionLoading}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs shadow-md shadow-indigo-600/20"
                >
                  {actionLoading ? (
                    <RefreshCw className="w-3.5 h-3.5 animate-spin mr-1.5" />
                  ) : (
                    <Check className="w-3.5 h-3.5 mr-1.5" />
                  )}
                  {isHi ? "जवाब प्रेषित करें" : "Submit Response"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
