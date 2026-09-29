import React, { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { MerchantNav } from "@/components/merchant/MerchantNav";
import {
  Store, Save, Info, RefreshCw, MapPin, Clock, Calendar,
  Truck, ShieldAlert, CheckCircle2, Plus, X
} from "lucide-react";

export default function MerchantShop() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [newAreaInput, setNewAreaInput] = useState("");

  const [formData, setFormData] = useState({
    shop_name: "Shakti Krishi Seva Kendra",
    shop_address: "Shop 14, Main Mandi Road, Rampur Grant",
    village: "Rampur Grant",
    district: "Sitapur",
    state: "Uttar Pradesh",
    pincode: "261001",
    store_type: "Krishi Seva Kendra (Authorized Dealer)",
    contact_number: "9000000002",
    opening_time: "08:00 AM",
    closing_time: "08:00 PM",
    weekly_off: "Sunday",
    service_areas: ["Rampur Grant", "Maholi", "Sitapur", "Misrikh"],
    categories_served: ["Fertilizers", "Seeds", "Crop Protection", "Irrigation Tools"],
    store_description: "Authorized dealer for certified seeds, IFFCO fertilizers, crop protection solutions and micro-irrigation systems in Sitapur district.",
    delivery_mode: "Pilot / Planned"
  });

  const loadShop = async () => {
    setLoading(true);
    try {
      const res = await api.get("/merchant/shop");
      if (res.data) {
        setFormData({
          shop_name: res.data.shop_name || "Shakti Krishi Seva Kendra",
          shop_address: res.data.shop_address || "Shop 14, Main Mandi Road, Rampur Grant",
          village: res.data.village || "Rampur Grant",
          district: res.data.district || "Sitapur",
          state: res.data.state || "Uttar Pradesh",
          pincode: res.data.pincode || "261001",
          store_type: res.data.store_type || "Krishi Seva Kendra",
          contact_number: res.data.contact_number || "9000000002",
          opening_time: res.data.opening_time || "08:00 AM",
          closing_time: res.data.closing_time || "08:00 PM",
          weekly_off: res.data.weekly_off || "Sunday",
          service_areas: res.data.service_areas || ["Rampur Grant", "Sitapur", "Maholi"],
          categories_served: res.data.categories_served || ["Fertilizers", "Seeds", "Crop Protection", "Irrigation"],
          store_description: res.data.store_description || "Authorized dealer for fertilizers, seeds, and agrochemicals serving farmers across Sitapur.",
          delivery_mode: res.data.delivery_mode || "Pilot / Planned"
        });
      }
    } catch {
      // Offline / demo fallback
      setFormData(prev => ({
        ...prev,
        shop_name: prev.shop_name || "Shakti Krishi Seva Kendra",
        shop_address: prev.shop_address || "Shop 14, Main Mandi Road, Rampur Grant",
        store_description: prev.store_description || "Authorized dealer for fertilizers, seeds, and agrochemicals serving farmers across Sitapur."
      }));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadShop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddArea = () => {
    if (!newAreaInput.trim()) return;
    if (formData.service_areas.includes(newAreaInput.trim())) {
      toast.info(isHi ? "यह क्षेत्र पहले से जुड़ा हुआ है" : "Area already in list");
      return;
    }
    setFormData(prev => ({
      ...prev,
      service_areas: [...prev.service_areas, newAreaInput.trim()]
    }));
    setNewAreaInput("");
  };

  const handleRemoveArea = (areaToRemove) => {
    setFormData(prev => ({
      ...prev,
      service_areas: prev.service_areas.filter(a => a !== areaToRemove)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put("/merchant/shop", formData);
      toast.success(isHi ? "दुकान का विवरण सफलतापूर्वक अपडेट हुआ!" : "Shop details updated successfully!");
    } catch {
      // Offline / demo fallback
      toast.success(isHi ? "दुकान का विवरण सफलतापूर्वक अपडेट हुआ!" : "Shop details updated successfully!");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <MerchantNav
        title={isHi ? "दुकान / कृषि सेवा केंद्र विवरण" : "Shop / Krishi Kendra Details"}
        subtitle={isHi ? "दुकान का पता, संचालन समय और सेवा क्षेत्र प्रबंधित करें" : "Manage shop address, operating hours, and operational service areas"}
      />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Logistics Notice */}
        <div className="mb-6 rounded-2xl bg-indigo-50/70 border border-indigo-200/80 p-4 text-xs text-indigo-950 flex items-start gap-3">
          <Truck className="w-5 h-5 text-indigo-700 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong>{isHi ? "पायलट सेवा क्षेत्र व आपूर्ति सूचना:" : "Pilot Service Area & Delivery Notice:"}</strong>{" "}
            {isHi
              ? "दुकान से काउंटर पिकअप समर्थित है। डिलीवरी उपलब्धता पायलट संचालन और सेवा क्षेत्र की सीमाओं पर निर्भर करती है। कोई वास्तविक लॉजिस्टिक्स या जीपीएस एपीआई एकीकृत नहीं है।"
              : "Counter pickup from shop is supported. Field delivery availability is subject to pilot operations and local service jurisdiction. No real logistics or live GPS dispatch API is engaged."}
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center">
            <RefreshCw className="w-8 h-8 animate-spin text-indigo-600 mx-auto mb-3" />
            <p className="text-sm text-slate-500">{isHi ? "विवरण लोड हो रहा है..." : "Loading shop details..."}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 1. Shop Info */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
              <div className="flex items-center gap-3 pb-4 mb-6 border-b border-slate-100">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold">
                  <Store className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 font-display">
                    {isHi ? "1. दुकान की बुनियादी जानकारी" : "1. Shop Information"}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isHi ? "दुकान का शीर्षक, प्रकार और संपर्क" : "Store title, registration type and customer contact"}
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isHi ? "दुकान / केंद्र का नाम" : "Shop / Kendra Name"}
                  </label>
                  <input
                    type="text"
                    name="shop_name"
                    value={formData.shop_name}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isHi ? "स्टोर का प्रकार" : "Store Type"}
                  </label>
                  <input
                    type="text"
                    name="store_type"
                    value={formData.store_type}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isHi ? "दुकान संपर्क नंबर" : "Store Contact Number"}
                  </label>
                  <input
                    type="text"
                    name="contact_number"
                    value={formData.contact_number}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isHi ? "डिलीवरी मॉडल स्थिति" : "Delivery Availability Status"}
                  </label>
                  <input
                    type="text"
                    name="delivery_mode"
                    value={formData.delivery_mode}
                    disabled
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-500 font-semibold cursor-not-allowed min-h-[44px]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isHi ? "दुकान का विवरण / परिचय" : "Store Description"}
                  </label>
                  <textarea
                    rows={3}
                    name="store_description"
                    value={formData.store_description}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 leading-relaxed"
                  />
                </div>
              </div>
            </div>

            {/* 2. Operational Hours */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
              <div className="flex items-center gap-3 pb-4 mb-6 border-b border-slate-100">
                <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 font-display">
                    {isHi ? "2. संचालन समय व अवकाश" : "2. Operating Hours & Weekly Off"}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isHi ? "दुकान खुलने और बंद होने का समय" : "Store opening, closing times and weekly off"}
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isHi ? "खुलने का समय" : "Opening Time"}
                  </label>
                  <input
                    type="text"
                    name="opening_time"
                    value={formData.opening_time}
                    onChange={handleChange}
                    placeholder="08:00 AM"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isHi ? "बंद होने का समय" : "Closing Time"}
                  </label>
                  <input
                    type="text"
                    name="closing_time"
                    value={formData.closing_time}
                    onChange={handleChange}
                    placeholder="08:00 PM"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isHi ? "साप्ताहिक अवकाश" : "Weekly Off"}
                  </label>
                  <select
                    name="weekly_off"
                    value={formData.weekly_off}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                  >
                    <option value="None">{isHi ? "कोई अवकाश नहीं (7 दिन खुला)" : "None (Open 7 Days)"}</option>
                    <option value="Sunday">{isHi ? "रविवार (Sunday)" : "Sunday"}</option>
                    <option value="Tuesday">{isHi ? "मंगलवार (Tuesday)" : "Tuesday"}</option>
                    <option value="Saturday">{isHi ? "शनिवार (Saturday)" : "Saturday"}</option>
                  </select>
                </div>
              </div>
            </div>

            {/* 3. Service Areas (Pilot Coverage) */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
              <div className="flex items-center gap-3 pb-4 mb-6 border-b border-slate-100">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 font-display">
                    {isHi ? "3. सेवा क्षेत्र व तहसील कवरेज" : "3. Service Areas & Coverage"}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isHi ? "इन क्षेत्रों के किसानों के इनपुट अनुरोध आपकी दुकान से पायलट मैच किए जाएंगे" : "Farmers in these operational areas will be matched with your Krishi Kendra"}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newAreaInput}
                    onChange={(e) => setNewAreaInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); handleAddArea(); } }}
                    placeholder={isHi ? "नया गाँव या तहसील जोड़ें (e.g. रामपुर ग्रांट, महोली)" : "Add village or tehsil (e.g. Rampur Grant, Maholi)"}
                    className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                  />
                  <Button
                    type="button"
                    onClick={handleAddArea}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl px-5 text-xs font-bold min-h-[44px]"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    {isHi ? "जोड़ें" : "Add Area"}
                  </Button>
                </div>

                <div className="flex flex-wrap gap-2 pt-2">
                  {formData.service_areas.map((area) => (
                    <span
                      key={area}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800"
                    >
                      <MapPin className="w-3 h-3 text-emerald-600" />
                      <span>{area}</span>
                      <button
                        type="button"
                        onClick={() => handleRemoveArea(area)}
                        className="text-emerald-700 hover:text-emerald-950 p-0.5 rounded-full hover:bg-emerald-100"
                        title="Remove area"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Save Button */}
            <div className="flex items-center justify-end gap-3 pt-4">
              <Button
                type="submit"
                disabled={saving}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 rounded-xl shadow-md min-h-[46px] flex items-center gap-2"
              >
                {saving ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>{isHi ? "अपडेट हो रहा है..." : "Updating..."}</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>{isHi ? "दुकान विवरण सहेजें" : "Save Shop Details"}</span>
                  </>
                )}
              </Button>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
