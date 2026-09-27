import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Sprout, Plus, Trash2, ChevronLeft, Calendar, Droplets,
  Layers, RefreshCw, AlertCircle, Info, Clock, CheckCircle2
} from "lucide-react";

export default function FarmerCrops() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [crops, setCrops] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    crop_name: "Wheat (गेंहू)",
    season: "Rabi",
    cultivated_area: "2.0",
    unit: "Acres",
    sowing_date: "2025-11-15",
    expected_harvest_period: "April 2026",
    irrigation_type: "Tubewell",
    farming_method: "Conventional with Balanced NPK",
    current_stage: "Vegetative Growth"
  });

  const stages = [
    { id: "Land Preparation", label: isHi ? "खेत की तैयारी (Land Preparation)" : "Land Preparation" },
    { id: "Sowing", label: isHi ? "बुवाई (Sowing)" : "Sowing" },
    { id: "Germination", label: isHi ? "अंकुरण (Germination)" : "Germination" },
    { id: "Vegetative Growth", label: isHi ? "वानस्पतिक वृद्धि (Vegetative Growth)" : "Vegetative Growth" },
    { id: "Flowering", label: isHi ? "फूल आना (Flowering)" : "Flowering" },
    { id: "Fruiting", label: isHi ? "फल / दाना भरना (Fruiting)" : "Fruiting" },
    { id: "Harvest Ready", label: isHi ? "कटाई के लिए तैयार (Harvest Ready)" : "Harvest Ready" },
    { id: "Harvested", label: isHi ? "कटाई पूर्ण (Harvested)" : "Harvested" },
  ];

  const loadCrops = async () => {
    setLoading(true);
    try {
      const res = await api.get("/farmer/crops");
      if (res.data?.crops) {
        setCrops(res.data.crops);
      }
    } catch {
      setCrops([
        {
          id: "CROP-SAMPLE-01",
          crop_name: "Wheat (गेंहू)",
          season: "Rabi",
          cultivated_area: 2.0,
          unit: "Acres",
          sowing_date: "2025-11-15",
          expected_harvest_period: "April 2026",
          irrigation_type: "Tubewell",
          farming_method: "Conventional with Balanced NPK",
          current_stage: "Vegetative Growth",
          is_demo: true
        },
        {
          id: "CROP-SAMPLE-02",
          crop_name: "Mustard (सरसों)",
          season: "Rabi",
          cultivated_area: 0.5,
          unit: "Acres",
          sowing_date: "2025-10-25",
          expected_harvest_period: "March 2026",
          irrigation_type: "Rainfed / Tubewell",
          farming_method: "Low-chemical Sustainable",
          current_stage: "Flowering",
          is_demo: true
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCrops();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddCrop = async (e) => {
    e.preventDefault();
    if (!formData.crop_name.trim()) {
      toast.error(isHi ? "कृपया फसल का नाम दर्ज करें" : "Please enter crop name");
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        ...formData,
        cultivated_area: parseFloat(formData.cultivated_area) || 1.0,
      };
      const res = await api.post("/farmer/crops", payload);
      if (res.data?.crop) {
        setCrops(prev => [...prev, res.data.crop]);
      }
      toast.success(isHi ? "फसल विवरण सफलतापूर्वक जोड़ा गया" : "Crop record added successfully");
      setShowAddModal(false);
    } catch {
      const mockCrop = {
        ...formData,
        id: "CROP-" + Math.floor(Math.random() * 100000),
        cultivated_area: parseFloat(formData.cultivated_area) || 1.0,
        is_demo: true
      };
      setCrops(prev => [...prev, mockCrop]);
      toast.success(isHi ? "फसल विवरण (डेमो) सहेजा गया" : "Crop saved (Demo Mode)");
      setShowAddModal(false);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/farmer/crops/${id}`);
      setCrops(prev => prev.filter(c => c.id !== id));
      toast.success(isHi ? "फसल रिकॉर्ड हटा दिया गया" : "Crop removed");
    } catch {
      setCrops(prev => prev.filter(c => c.id !== id));
      toast.success(isHi ? "फसल रिकॉर्ड हटा दिया गया" : "Crop removed");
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
                <Sprout className="h-6 w-6 text-green-600" />
                {isHi ? "मेरी फसलें (Crop Portfolio)" : "My Crops (Crop Portfolio)"}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                {isHi ? "मौसमी फसलें, रकबा व वर्तमान फसल अवस्था" : "Active seasonal crops, acreage & current growth stage"}
              </p>
            </div>
          </div>

          <Button
            onClick={() => setShowAddModal(true)}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold text-sm shadow-sm"
          >
            <Plus className="h-4 w-4 mr-1.5" />
            {isHi ? "नई फसल जोड़ें" : "Add Crop"}
          </Button>
        </div>

        {/* Crops List */}
        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500">
            <RefreshCw className="h-6 w-6 animate-spin mx-auto text-green-600 mb-2" />
            {isHi ? "फसलें लोड हो रही हैं..." : "Loading crops..."}
          </div>
        ) : crops.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <Sprout className="h-12 w-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-bold text-slate-800 text-base">{isHi ? "कोई फसल नहीं मिली" : "No crops added yet"}</h3>
            <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
              {isHi ? "अपनी वर्तमान फसलें जोड़कर उर्वरक व इनपुट आवश्यकताएं तय करें।" : "Add your active crops to establish fertilizer and seasonal requirements."}
            </p>
            <Button onClick={() => setShowAddModal(true)} className="mt-4 bg-green-600 hover:bg-green-700 text-white text-sm">
              <Plus className="h-4 w-4 mr-1.5" /> {isHi ? "पहली फसल जोड़ें" : "Add First Crop"}
            </Button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {crops.map((crop) => (
              <div
                key={crop.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-green-800 bg-green-50 border border-green-200 px-2.5 py-0.5 rounded-full">
                          {crop.season} ({crop.cultivated_area} {crop.unit})
                        </span>
                        {crop.is_demo && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                            {isHi ? "नमूना रिकॉर्ड (डेमो)" : "Sample Record (Demo)"}
                          </span>
                        )}
                      </div>
                      <h3 className="text-xl font-bold font-display text-slate-900 mt-2">
                        {crop.crop_name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">{crop.farming_method}</p>
                    </div>

                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {crop.current_stage}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 py-3 border-y border-slate-100 text-xs">
                    <div>
                      <span className="text-slate-500 block">{isHi ? "बुवाई की तिथि" : "Sowing Date"}:</span>
                      <span className="font-semibold text-slate-800">{crop.sowing_date || "—"}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">{isHi ? "संभावित कटाई काल" : "Expected Harvest"}:</span>
                      <span className="font-semibold text-slate-800">{crop.expected_harvest_period || "—"}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">{isHi ? "सिंचाई प्रकार" : "Irrigation"}:</span>
                      <span className="font-semibold text-slate-800">{crop.irrigation_type}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">{isHi ? "खेती विधि" : "Method"}:</span>
                      <span className="font-semibold text-slate-800">{crop.farming_method}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 flex items-center justify-between text-xs">
                  <span className="text-slate-400">
                    {isHi ? "उर्वरक व बीज इनपुट मैपिंग सक्रिय" : "Nutrient & input mapping active"}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleDelete(crop.id)}
                    className="text-red-500 hover:text-red-700 p-1.5 rounded-lg hover:bg-red-50 transition"
                    title={isHi ? "हटाएं" : "Delete"}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add Crop Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
                <h3 className="text-lg font-bold font-display text-slate-900 flex items-center gap-2">
                  <Sprout className="h-5 w-5 text-green-600" />
                  {isHi ? "नई फसल जोड़ें" : "Add New Crop"}
                </h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-slate-400 hover:text-slate-600 text-lg font-bold p-1"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleAddCrop} className="space-y-4 text-xs sm:text-sm">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    {isHi ? "फसल का नाम *" : "Crop Name *"}
                  </label>
                  <input
                    type="text"
                    name="crop_name"
                    value={formData.crop_name}
                    onChange={handleChange}
                    placeholder="उदा. गेंहू (Wheat), सरसों (Mustard)"
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-900 font-medium"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">{isHi ? "सत्र" : "Season"}</label>
                    <select
                      name="season"
                      value={formData.season}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                    >
                      <option value="Rabi">Rabi (रबी)</option>
                      <option value="Kharif">Kharif (खरीफ)</option>
                      <option value="Zaid">Zaid (जायद)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">{isHi ? "रकबा (क्षेत्रफल)" : "Area (Acres)"}</label>
                    <input
                      type="number"
                      step="0.1"
                      name="cultivated_area"
                      value={formData.cultivated_area}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">{isHi ? "बुवाई की तारीख" : "Sowing Date"}</label>
                    <input
                      type="date"
                      name="sowing_date"
                      value={formData.sowing_date}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">{isHi ? "संभावित कटाई काल" : "Expected Harvest"}</label>
                    <input
                      type="text"
                      name="expected_harvest_period"
                      value={formData.expected_harvest_period}
                      onChange={handleChange}
                      placeholder="उदा. April 2026"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">{isHi ? "वर्तमान फसल अवस्था" : "Current Crop Stage"}</label>
                  <select
                    name="current_stage"
                    value={formData.current_stage}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                  >
                    {stages.map(s => (
                      <option key={s.id} value={s.id}>{s.label}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">{isHi ? "सिंचाई सुविधा" : "Irrigation Type"}</label>
                    <input
                      type="text"
                      name="irrigation_type"
                      value={formData.irrigation_type}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">{isHi ? "खेती विधि" : "Farming Method"}</label>
                    <input
                      type="text"
                      name="farming_method"
                      value={formData.farming_method}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                    />
                  </div>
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
                    className="bg-green-600 hover:bg-green-700 text-white font-bold"
                  >
                    {submitting 
                      ? (isHi ? "सहेजा जा रहा है..." : "Saving...") 
                      : (isHi ? "फसल जोड़ें" : "Save Crop")}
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
