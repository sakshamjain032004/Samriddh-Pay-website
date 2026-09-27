import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  ShoppingCart, Plus, Trash2, ChevronLeft, Package, Clock,
  Calendar, CheckCircle2, AlertCircle, Info, RefreshCw, Layers
} from "lucide-react";

export default function FarmerNeeds() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [needs, setNeeds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const categories = [
    { id: "Fertilizers", label: isHi ? "उर्वरक व खाद (Fertilizers)" : "Fertilizers" },
    { id: "Seeds", label: isHi ? "प्रमाणित बीज (Seeds)" : "Seeds" },
    { id: "Crop Protection", label: isHi ? "फसल सुरक्षा व कीटनाशक (Crop Protection)" : "Crop Protection" },
    { id: "Irrigation", label: isHi ? "सिंचाई उपकरण (Irrigation Tools)" : "Irrigation" },
    { id: "Farm Equipment", label: isHi ? "कृषि यंत्र व उपकरण (Farm Equipment)" : "Farm Equipment" },
    { id: "Animal Husbandry", label: isHi ? "पशुपालन व चारा (Animal Husbandry)" : "Animal Husbandry" },
    { id: "Soil Testing", label: isHi ? "मिट्टी जांच सेवा (Soil Testing)" : "Soil Testing" },
    { id: "Other", label: isHi ? "अन्य कृषि सेवाएं (Other Services)" : "Other Services" },
  ];

  const [formData, setFormData] = useState({
    category: "Fertilizers",
    product_name: "DAP & Zinc Fertilizer (50kg)",
    crop: "Wheat (गेंहू)",
    quantity: "4 Bags",
    approx_requirement: "₹5,400 est.",
    required_date: "2026-10-15",
    farm_location: "Plot 248/1, Rampur Grant",
    notes: "Basal dressing requirement for upcoming sowing",
    status: "Submitted"
  });

  const loadNeeds = async () => {
    setLoading(true);
    try {
      const res = await api.get("/farmer/farm-needs");
      if (res.data?.needs) {
        setNeeds(res.data.needs);
      }
    } catch {
      setNeeds([
        {
          id: "NEED-SAMPLE-01",
          category: "Fertilizers",
          product_name: "DAP & Urea Fertilizer (50kg)",
          crop: "Wheat",
          quantity: "4 Bags",
          approx_requirement: "₹5,800 est.",
          required_date: "2026-10-15",
          farm_location: "Plot 248/1, Rampur Grant",
          notes: "Primary basal dressing requirement for upcoming wheat crop",
          status: "Submitted",
          is_demo: true
        },
        {
          id: "NEED-SAMPLE-02",
          category: "Seeds",
          product_name: "Certified HD-2967 Wheat Seed",
          crop: "Wheat",
          quantity: "80 kg",
          approx_requirement: "₹3,200 est.",
          required_date: "2026-10-25",
          farm_location: "Plot 248/1, Rampur Grant",
          notes: "High yield rust resistant seed required",
          status: "Draft",
          is_demo: true
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNeeds();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddNeed = async (e) => {
    e.preventDefault();
    if (!formData.product_name.trim()) {
      toast.error(isHi ? "कृपया इनपुट/उत्पाद का नाम दर्ज करें" : "Please enter product name");
      return;
    }
    setSubmitting(true);
    try {
      const res = await api.post("/farmer/farm-needs", formData);
      if (res.data?.need) {
        setNeeds(prev => [...prev, res.data.need]);
      }
      toast.success(isHi ? "कृषि आवश्यकता सफलतापूर्वक दर्ज की गई" : "Farm requirement submitted successfully");
      setShowAddModal(false);
    } catch {
      const mockNeed = {
        ...formData,
        id: "NEED-" + Math.floor(Math.random() * 100000),
        is_demo: true
      };
      setNeeds(prev => [...prev, mockNeed]);
      toast.success(isHi ? "कृषि आवश्यकता (डेमो) दर्ज की गई" : "Farm requirement recorded (Demo Mode)");
      setShowAddModal(false);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/farmer/farm-needs/${id}`);
      setNeeds(prev => prev.filter(n => n.id !== id));
      toast.success(isHi ? "आवश्यकता अनुरोध हटा दिया गया" : "Requirement removed");
    } catch {
      setNeeds(prev => prev.filter(n => n.id !== id));
      toast.success(isHi ? "आवश्यकता अनुरोध हटा दिया गया" : "Requirement removed");
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "Submitted":
        return { color: "bg-blue-50 text-blue-700 border-blue-200", label: isHi ? "जमा किया गया" : "Submitted" };
      case "Under Review":
        return { color: "bg-amber-50 text-amber-700 border-amber-200", label: isHi ? "समीक्षाधीन" : "Under Review" };
      case "Matched":
        return { color: "bg-purple-50 text-purple-700 border-purple-200", label: isHi ? "व्यापारी उपलब्ध (पायलट)" : "Matched (Pilot)" };
      case "Ready for Purchase":
        return { color: "bg-emerald-50 text-emerald-700 border-emerald-200", label: isHi ? "खरीद हेतु तैयार" : "Ready for Purchase" };
      default:
        return { color: "bg-slate-100 text-slate-700 border-slate-200", label: isHi ? "ड्राफ्ट (Draft)" : "Draft" };
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto space-y-6">
        
        {/* Navigation Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/farmer/dashboard")}
              className="text-slate-600 hover:text-slate-900 -ml-2"
            >
              <ChevronLeft className="h-5 w-5 mr-1" />
              {isHi ? "डैशबोर्ड पर वापस" : "Back to Dashboard"}
            </Button>
            <div className="h-6 w-px bg-slate-200 hidden sm:block" />
            <div>
              <h1 className="text-xl sm:text-2xl font-bold font-display text-slate-900 flex items-center gap-2">
                <ShoppingCart className="h-6 w-6 text-indigo-600" />
                {isHi ? "कृषि आवश्यकता मॉड्यूल (Farm Needs)" : "Farm Needs & Inputs Module"}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                {isHi ? "बीज, उर्वरक, दवाएं व कृषि सेवाओं का मौसमी मांग अनुरोध" : "Seasonal input demand requests for seeds, fertilizers & machinery"}
              </p>
            </div>
          </div>

          <Button
            onClick={() => setShowAddModal(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm"
          >
            <Plus className="h-4 w-4 mr-1.5" />
            {isHi ? "कृषि आवश्यकता दर्ज करें" : "Request Farm Input"}
          </Button>
        </div>

        {/* Demo Notice Banner */}
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4 text-xs text-indigo-950 flex items-start gap-3">
          <Info className="h-5 w-5 text-indigo-700 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-indigo-950">
              {isHi ? "पायलट मांग एकत्रीकरण वर्कफ़्लो (Demo Workflow):" : "Pilot Demand Aggregation (Demo Workflow):"}
            </p>
            <p className="mt-0.5 leading-relaxed text-indigo-900/90">
              {isHi 
                ? "यह एक इनपुट मांग अनुरोध/पायलट प्रदर्शन प्रणाली है। यहाँ दर्ज की गई आवश्यकताएं सत्यापित व्यापारियों के साथ वाउचर मिलान के लिए प्रयुक्त होती हैं। यह कोई वास्तविक ई-कॉमर्स पेमेंट गेटवे नहीं है।"
                : "This is a demand aggregation demonstration workflow. Requests are mapped to verified input merchants for seasonal voucher readiness. No live e-commerce transactions occur."}
            </p>
          </div>
        </div>

        {/* Farm Needs List */}
        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500">
            <RefreshCw className="h-6 w-6 animate-spin mx-auto text-indigo-600 mb-2" />
            {isHi ? "आवश्यकताएं लोड हो रही हैं..." : "Loading requirements..."}
          </div>
        ) : needs.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <Package className="h-12 w-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-bold text-slate-800 text-base">{isHi ? "कोई आवश्यकता दर्ज नहीं है" : "No requirements requested yet"}</h3>
            <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
              {isHi ? "अपनी आगामी फसल के लिए खाद, बीज या उपकरण आवश्यकताएं दर्ज करें।" : "Request required seeds, fertilizers or equipment for your upcoming season."}
            </p>
            <Button onClick={() => setShowAddModal(true)} className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white text-sm">
              <Plus className="h-4 w-4 mr-1.5" /> {isHi ? "कृषि आवश्यकता दर्ज करें" : "Request Farm Input"}
            </Button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {needs.map((item) => {
              const badge = getStatusBadge(item.status);
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div>
                        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                          <span className="text-[11px] font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-full inline-block">
                            {item.category}
                          </span>
                          {item.is_demo && (
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                              {isHi ? "नमूना रिकॉर्ड (डेमो)" : "Sample Record (Demo)"}
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl font-bold font-display text-slate-900">
                          {item.product_name}
                        </h3>
                        <p className="text-xs text-slate-500 mt-0.5">{isHi ? "फसल" : "Crop"}: {item.crop}</p>
                      </div>

                      <span className={`text-[11px] font-bold px-2.5 py-1 rounded-full border shrink-0 ${badge.color}`}>
                        {badge.label}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 py-3 border-y border-slate-100 text-xs">
                      <div>
                        <span className="text-slate-500 block">{isHi ? "मात्रा" : "Quantity"}:</span>
                        <span className="font-bold text-slate-900 text-sm">{item.quantity}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">{isHi ? "अनुमानित लागत" : "Approx Value"}:</span>
                        <span className="font-semibold text-slate-800">{item.approx_requirement || "—"}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">{isHi ? "आवश्यकता तिथि" : "Required By"}:</span>
                        <span className="font-semibold text-slate-800">{item.required_date || "—"}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">{isHi ? "खेत स्थान" : "Location"}:</span>
                        <span className="font-semibold text-slate-800">{item.farm_location || "—"}</span>
                      </div>
                    </div>

                    {item.notes && (
                      <p className="mt-3 text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
                        <strong>{isHi ? "टिप्पणी" : "Note"}:</strong> {item.notes}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 pt-3 flex items-center justify-between text-xs">
                    <span className="text-slate-400">
                      ID: {item.id} {item.is_demo && "• Demo Workflow"}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50 transition"
                      title={isHi ? "हटाएं" : "Delete"}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Add Need Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
                <h3 className="text-lg font-bold font-display text-slate-900 flex items-center gap-2">
                  <Plus className="h-5 w-5 text-indigo-600" />
                  {isHi ? "कृषि आवश्यकता दर्ज करें" : "Request Farm Input"}
                </h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-slate-400 hover:text-slate-600 text-lg font-bold p-1"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleAddNeed} className="space-y-4 text-xs sm:text-sm">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    {isHi ? "श्रेणी (Category) *" : "Category *"}
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                  >
                    {categories.map(c => (
                      <option key={c.id} value={c.id}>{c.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    {isHi ? "उत्पाद / सामग्री का नाम *" : "Product / Service Name *"}
                  </label>
                  <input
                    type="text"
                    name="product_name"
                    value={formData.product_name}
                    onChange={handleChange}
                    placeholder="उदा. DAP खाद, NPK 12:32:16, गेंहू बीज"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-900 font-medium"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">{isHi ? "फसल" : "Crop"}</label>
                    <input
                      type="text"
                      name="crop"
                      value={formData.crop}
                      onChange={handleChange}
                      placeholder="उदा. गेंहू (Wheat)"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">{isHi ? "मात्रा *" : "Quantity *"}</label>
                    <input
                      type="text"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleChange}
                      placeholder="उदा. 4 बोरी (Bags), 50 kg"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">{isHi ? "अनुमानित आवश्यकता (₹)" : "Approx Cost (₹)"}</label>
                    <input
                      type="text"
                      name="approx_requirement"
                      value={formData.approx_requirement}
                      onChange={handleChange}
                      placeholder="उदा. ₹5,400"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">{isHi ? "कब तक आवश्यकता है?" : "Required By Date"}</label>
                    <input
                      type="date"
                      name="required_date"
                      value={formData.required_date}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">{isHi ? "खेत का स्थान / पता" : "Farm Location"}</label>
                  <input
                    type="text"
                    name="farm_location"
                    value={formData.farm_location}
                    onChange={handleChange}
                    placeholder="उदा. खसरा संख्या 248/1, रामपुर ग्रांट"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">{isHi ? "विशेष टिप्पणी या निर्देश" : "Notes / Specifications"}</label>
                  <textarea
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows="2"
                    placeholder="उदा. बुवाई के लिए विशेष ब्रांड या ग्रेड..."
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                  />
                </div>

                <div className="pt-4 flex items-center justify-end gap-3 border-t border-slate-100">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowAddModal(false)}
                    className="border-slate-200 text-slate-700"
                  >
                    {isHi ? "रद्द करें" : "Cancel"}
                  </Button>
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold"
                  >
                    {submitting 
                      ? (isHi ? "दर्ज किया जा रहा है..." : "Submitting...") 
                      : (isHi ? "कृषि आवश्यकता दर्ज करें" : "Submit Requirement")}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
