import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  MapPin, Plus, Trash2, ShieldCheck, AlertCircle, FileText, ChevronLeft,
  CheckCircle2, Info, Layers, RefreshCw
} from "lucide-react";

export default function FarmerLand() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const { demoRole } = useAuth();
  const isHi = lang === "hi";
  const isDemo = demoRole === "farmer";

  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [formData, setFormData] = useState({
    state: "Uttar Pradesh",
    district: "Sitapur",
    tehsil: "Biswan",
    village: "Rampur Grant",
    khasra_number: "",
    khata_number: "",
    land_area: "2.5",
    unit: "Acres",
    ownership_type: "Owned",
    cultivation_status: "Active Cultivation",
    irrigation_type: "Borewell / Tubewell",
    primary_crop: "Wheat",
    season: "Rabi",
    verification_status: "Sample Record"
  });

  const loadLand = async () => {
    setLoading(true);
    try {
      const res = await api.get("/farmer/land");
      if (res.data?.land_records) {
        setRecords(res.data.land_records);
      }
    } catch {
      // Fallback sample record for demo/offline
      setRecords([
        {
          id: "LAND-SAMPLE-01",
          state: "Uttar Pradesh",
          district: "Sitapur",
          tehsil: "Biswan",
          village: "Rampur Grant",
          khasra_number: "248/1",
          khata_number: "104",
          land_area: 2.5,
          unit: "Acres",
          ownership_type: "Owned",
          cultivation_status: "Active Cultivation",
          irrigation_type: "Borewell / Tubewell",
          primary_crop: "Wheat (गेंहू)",
          season: "Rabi",
          verification_status: "Sample Record",
          is_demo: true,
          created_at: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLand();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddLand = async (e) => {
    e.preventDefault();
    if (!formData.khasra_number.trim()) {
      toast.error(isHi ? "कृपया खसरा संख्या दर्ज करें" : "Please enter Khasra number");
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        ...formData,
        land_area: parseFloat(formData.land_area) || 1.0,
      };
      const res = await api.post("/farmer/land", payload);
      if (res.data?.land_record) {
        setRecords(prev => [...prev, res.data.land_record]);
      }
      toast.success(isHi ? "भूमि विवरण सफलतापूर्वक जोड़ा गया" : "Land parcel added successfully");
      setShowAddModal(false);
      setFormData(prev => ({ ...prev, khasra_number: "", khata_number: "" }));
    } catch {
      // Offline fallback
      const mockRecord = {
        ...formData,
        id: "LAND-" + Math.floor(Math.random() * 100000),
        land_area: parseFloat(formData.land_area) || 1.0,
        is_demo: true
      };
      setRecords(prev => [...prev, mockRecord]);
      toast.success(isHi ? "भूमि विवरण (डेमो) सहेजा गया" : "Land parcel saved (Demo Mode)");
      setShowAddModal(false);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/farmer/land/${id}`);
      setRecords(prev => prev.filter(r => r.id !== id));
      toast.success(isHi ? "भूमि रिकॉर्ड हटा दिया गया" : "Land record removed");
    } catch {
      setRecords(prev => prev.filter(r => r.id !== id));
      toast.success(isHi ? "भूमि रिकॉर्ड हटा दिया गया" : "Land record removed");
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
                <MapPin className="h-6 w-6 text-emerald-600" />
                {isHi ? "मेरी भूमि व खसरा प्रोफ़ाइल" : "My Land & Khasra Profile"}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                {isHi ? "कृषि भूखंड, खसरा संख्या व सिंचाई विवरण" : "Agricultural land parcels, Khasra numbers & irrigation profile"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
              <ShieldCheck className="h-4 w-4" />
              {isHi ? "डेमो रिकॉर्ड्स" : "Sample Records"}
            </span>
            <Button
              onClick={() => setShowAddModal(true)}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-sm"
            >
              <Plus className="h-4 w-4 mr-1.5" />
              {isHi ? "नया खेत / खसरा जोड़ें" : "Add Land Parcel"}
            </Button>
          </div>
        </div>

        {/* Regulatory & Demo Disclaimer */}
        <div className="rounded-2xl border border-amber-200 bg-amber-50/80 p-4 text-xs text-amber-900 flex items-start gap-3">
          <Info className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-amber-950">
              {isHi ? "डेमो एवं भू-अभिलेख सूचना (Demo / Pilot Notice):" : "Sample Land Records Notice:"}
            </p>
            <p className="mt-0.5 leading-relaxed text-amber-900/90">
              {isHi 
                ? "यहाँ प्रदर्शित सभी भूमि विवरण और खसरा संख्या केवल पायलट डेमो के लिए हैं और यह वास्तविक सरकारी भू-राजस्व सत्यापन नहीं है। सत्यापन केवल संबद्ध विनियमित भागीदार प्रक्रिया के तहत किया जाएगा।"
                : "All land parcels and Khasra numbers shown here are sample/demo records for the pilot prototype and are not verified revenue records. Verification is subject to applicable partner workflows."}
            </p>
          </div>
        </div>

        {/* Land Parcels List */}
        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500">
            <RefreshCw className="h-6 w-6 animate-spin mx-auto text-emerald-600 mb-2" />
            {isHi ? "भूमि विवरण लोड हो रहा है..." : "Loading land records..."}
          </div>
        ) : records.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <Layers className="h-12 w-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-bold text-slate-800 text-base">{isHi ? "कोई भूमि रिकॉर्ड नहीं मिला" : "No land parcels added yet"}</h3>
            <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
              {isHi ? "अपनी कृषि भूमि और खसरा संख्या जोड़कर संकेतात्मक पात्रता को बेहतर बनाएं।" : "Add your agricultural plot and Khasra number to establish your profile."}
            </p>
            <Button onClick={() => setShowAddModal(true)} className="mt-4 bg-emerald-600 hover:bg-emerald-700 text-white text-sm">
              <Plus className="h-4 w-4 mr-1.5" /> {isHi ? "पहला खेत जोड़ें" : "Add First Parcel"}
            </Button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {records.map((land) => (
              <div
                key={land.id}
                className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm hover:shadow-md transition-shadow relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold text-emerald-800 bg-emerald-100/70 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                          खसरा: {land.khasra_number}
                        </span>
                        {land.khata_number && (
                          <span className="text-xs font-medium text-slate-600 bg-slate-100 px-2 py-0.5 rounded-md">
                            खाता: {land.khata_number}
                          </span>
                        )}
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                          {isHi ? "नमूना रिकॉर्ड (डेमो)" : "Sample Record (Demo)"}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold font-display text-slate-900 mt-2">
                        {land.village}, {land.tehsil}
                      </h3>
                      <p className="text-xs text-slate-500">{land.district}, {land.state}</p>
                    </div>

                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-800 border border-amber-200 shrink-0">
                      {isHi ? "नमूना रिकॉर्ड (डेमो)" : "Sample Record (Demo)"}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3 py-3 border-y border-slate-100 text-xs">
                    <div>
                      <span className="text-slate-500 block">{isHi ? "रकबा (क्षेत्रफल)" : "Land Area"}:</span>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-slate-900 text-sm">{land.land_area} {land.unit}</span>
                        <span className="text-[9px] font-semibold text-amber-700 bg-amber-50 px-1.5 py-0.2 rounded border border-amber-200">
                          {isHi ? "डेमो" : "Demo"}
                        </span>
                      </div>
                    </div>
                    <div>
                      <span className="text-slate-500 block">{isHi ? "स्वामित्व प्रकार" : "Ownership"}:</span>
                      <span className="font-semibold text-slate-800">{land.ownership_type}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">{isHi ? "सिंचाई सुविधा" : "Irrigation"}:</span>
                      <span className="font-semibold text-slate-800">{land.irrigation_type}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">{isHi ? "प्रमुख फसल" : "Primary Crop"}:</span>
                      <span className="font-semibold text-slate-800">{land.primary_crop} ({land.season})</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <FileText className="h-3.5 w-3.5 text-slate-400" />
                    <span>{isHi ? "खसरा विलेख: भूलेख संलग्न (डेमो)" : "Doc: Bhulekh Copy (Demo)"}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDelete(land.id)}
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

        {/* Add Land Modal */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
                <h3 className="text-lg font-bold font-display text-slate-900 flex items-center gap-2">
                  <Plus className="h-5 w-5 text-emerald-600" />
                  {isHi ? "नया खेत / खसरा विवरण जोड़ें" : "Add Land & Khasra Details"}
                </h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-slate-400 hover:text-slate-600 text-lg font-bold p-1"
                >
                  ✕
                </button>
              </div>

              <form onSubmit={handleAddLand} className="space-y-4 text-xs sm:text-sm">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">{isHi ? "राज्य" : "State"}</label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800 bg-slate-50"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">{isHi ? "ज़िला" : "District"}</label>
                    <input
                      type="text"
                      name="district"
                      value={formData.district}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">{isHi ? "तहसील" : "Tehsil"}</label>
                    <input
                      type="text"
                      name="tehsil"
                      value={formData.tehsil}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">{isHi ? "गाँव" : "Village"}</label>
                    <input
                      type="text"
                      name="village"
                      value={formData.village}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                      required
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      {isHi ? "खसरा संख्या *" : "Khasra Number *"}
                    </label>
                    <input
                      type="text"
                      name="khasra_number"
                      value={formData.khasra_number}
                      onChange={handleChange}
                      placeholder="उदा. 248/1"
                      className="w-full rounded-xl border border-indigo-300 focus:border-indigo-600 px-3 py-2 text-slate-900 font-semibold"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      {isHi ? "खाता संख्या" : "Khata Number"}
                    </label>
                    <input
                      type="text"
                      name="khata_number"
                      value={formData.khata_number}
                      onChange={handleChange}
                      placeholder="उदा. 104"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      {isHi ? "रकबा (क्षेत्रफल)" : "Land Area"}
                    </label>
                    <input
                      type="number"
                      step="0.1"
                      name="land_area"
                      value={formData.land_area}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                      required
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      {isHi ? "इकाई" : "Unit"}
                    </label>
                    <select
                      name="unit"
                      value={formData.unit}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                    >
                      <option value="Acres">Acres (एकड़)</option>
                      <option value="Bigha">Bigha (बीघा)</option>
                      <option value="Hectare">Hectare (हेक्टेयर)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      {isHi ? "स्वामित्व प्रकार" : "Ownership Type"}
                    </label>
                    <select
                      name="ownership_type"
                      value={formData.ownership_type}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                    >
                      <option value="Owned">Owned (स्वयं का)</option>
                      <option value="Family-owned">Family-owned (पारिवारिक)</option>
                      <option value="Leased">Leased (पट्टे पर)</option>
                      <option value="Sharecropped">Sharecropped (बटाई पर)</option>
                      <option value="Other">Other (अन्य)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      {isHi ? "सिंचाई सुविधा" : "Irrigation Type"}
                    </label>
                    <select
                      name="irrigation_type"
                      value={formData.irrigation_type}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                    >
                      <option value="Borewell / Tubewell">Borewell / Tubewell</option>
                      <option value="Canal">Canal (नहर)</option>
                      <option value="Rainfed">Rainfed (वर्षा आधारित)</option>
                      <option value="Drip / Sprinkler">Drip / Sprinkler</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      {isHi ? "प्रमुख फसल" : "Primary Crop"}
                    </label>
                    <input
                      type="text"
                      name="primary_crop"
                      value={formData.primary_crop}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-700 mb-1">
                      {isHi ? "सत्र" : "Season"}
                    </label>
                    <select
                      name="season"
                      value={formData.season}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                    >
                      <option value="Rabi">Rabi (रबी - गेंहू/सरसों)</option>
                      <option value="Kharif">Kharif (खरीफ - धान/मक्का)</option>
                      <option value="Zaid">Zaid (जायद - सब्जियां/तरबूज)</option>
                      <option value="Annual">Annual (वार्षिक - गन्ना)</option>
                    </select>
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
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold"
                  >
                    {submitting 
                      ? (isHi ? "सहेजा जा रहा है..." : "Saving...") 
                      : (isHi ? "भूमि जोड़ें (सहेजें)" : "Save Parcel")}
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
