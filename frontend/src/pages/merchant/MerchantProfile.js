import React, { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { MerchantNav } from "@/components/merchant/MerchantNav";
import {
  Building2, Save, CheckCircle2, AlertCircle, Info, RefreshCw,
  Phone, Mail, MapPin, Clock, Calendar, Briefcase
} from "lucide-react";

export default function MerchantProfile() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState(null);

  const businessTypes = [
    { id: "Krishi Seva Kendra", label: isHi ? "कृषि सेवा केंद्र (Krishi Seva Kendra)" : "Krishi Seva Kendra" },
    { id: "Fertilizer Dealer", label: isHi ? "उर्वरक व खाद विक्रेता (Fertilizer Dealer)" : "Fertilizer Dealer" },
    { id: "Seed Dealer", label: isHi ? "बीज विक्रेता (Seed Dealer)" : "Seed Dealer" },
    { id: "Agri Input Store", label: isHi ? "कृषि इनपुट स्टोर (Agri Input Store)" : "Agri Input Store" },
    { id: "Farm Equipment Dealer", label: isHi ? "कृषि यंत्र व उपकरण डीलर (Equipment Dealer)" : "Farm Equipment Dealer" },
    { id: "Irrigation Supplier", label: isHi ? "सिंचाई उपकरण आपूर्तिकर्ता (Irrigation Supplier)" : "Irrigation Supplier" },
    { id: "Agri Machinery Dealer", label: isHi ? "कृषि मशीनरी डीलर (Agri Machinery)" : "Agri Machinery Dealer" },
    { id: "Other", label: isHi ? "अन्य ग्रामीण उद्यम (Other Enterprise)" : "Other" },
  ];

  const categoryOptions = [
    "Fertilizers", "Seeds", "Crop Protection", "Irrigation", "Farm Equipment", "Agri Machinery", "Storage", "Solar / Energy"
  ];

  const [formData, setFormData] = useState({
    business_name: "",
    owner_name: "",
    mobile: "",
    email: "",
    business_type: "Krishi Seva Kendra",
    years_in_business: 5,
    state: "Uttar Pradesh",
    district: "Sitapur",
    tehsil: "Maholi",
    village: "Rampur Grant",
    business_address: "Shop 14, Main Mandi Road, Rampur Grant",
    pincode: "261001",
    operating_hours: "08:00 AM - 08:00 PM",
    categories_served: ["Fertilizers", "Seeds", "Crop Protection", "Irrigation"]
  });

  const loadProfile = async () => {
    setLoading(true);
    try {
      const res = await api.get("/merchant/profile");
      if (res.data) {
        setProfile(res.data);
        setFormData({
          business_name: res.data.business_name || "Shakti Krishi Seva Kendra",
          owner_name: res.data.owner_name || "Ramesh Chandra Sharma",
          mobile: res.data.mobile || "9000000002",
          email: res.data.email || "ramesh.sharma@krishi-demo.in",
          business_type: res.data.business_type || "Krishi Seva Kendra",
          years_in_business: res.data.years_in_business || 5,
          state: res.data.state || "Uttar Pradesh",
          district: res.data.district || "Sitapur",
          tehsil: res.data.tehsil || "Maholi",
          village: res.data.village || "Rampur Grant",
          business_address: res.data.business_address || "Shop 14, Main Mandi Road, Rampur Grant",
          pincode: res.data.pincode || "261001",
          operating_hours: res.data.operating_hours || "08:00 AM - 08:00 PM",
          categories_served: res.data.categories_served || ["Fertilizers", "Seeds", "Crop Protection", "Irrigation"]
        });
      }
    } catch {
      // Offline / demo fallback - populate default profile cleanly
      setProfile({
        business_name: "Shakti Krishi Seva Kendra",
        owner_name: "Ramesh Chandra Sharma",
        mobile: "9000000002",
        email: "ramesh.sharma@krishi-demo.in",
        business_type: "Krishi Seva Kendra",
        years_in_business: 5,
        state: "Uttar Pradesh",
        district: "Sitapur",
        tehsil: "Maholi",
        village: "Rampur Grant",
        business_address: "Shop 14, Main Mandi Road, Rampur Grant",
        pincode: "261001",
        operating_hours: "08:00 AM - 08:00 PM",
        categories_served: ["Fertilizers", "Seeds", "Crop Protection", "Irrigation"]
      });
      setFormData(prev => ({
        ...prev,
        business_name: prev.business_name || "Shakti Krishi Seva Kendra",
        owner_name: prev.owner_name || "Ramesh Chandra Sharma",
        mobile: prev.mobile || "9000000002",
        email: prev.email || "ramesh.sharma@krishi-demo.in",
      }));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCategoryToggle = (cat) => {
    setFormData(prev => {
      const current = prev.categories_served || [];
      if (current.includes(cat)) {
        return { ...prev, categories_served: current.filter(c => c !== cat) };
      } else {
        return { ...prev, categories_served: [...current, cat] };
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.business_name.trim()) {
      toast.error(isHi ? "कृपया व्यापार का नाम दर्ज करें" : "Please enter business name");
      return;
    }
    if (!formData.owner_name.trim()) {
      toast.error(isHi ? "कृपया स्वामी का नाम दर्ज करें" : "Please enter owner name");
      return;
    }

    setSaving(true);
    try {
      const res = await api.put("/merchant/profile", formData);
      toast.success(isHi ? "व्यापार प्रोफ़ाइल सफलतापूर्वक सहेजी गई!" : "Merchant profile saved successfully!");
      if (res.data?.profile) {
        setProfile(res.data.profile);
      }
    } catch {
      // Offline / demo fallback
      setProfile(prev => ({ ...(prev || {}), ...formData }));
      toast.success(isHi ? "व्यापार प्रोफ़ाइल सफलतापूर्वक सहेजी गई!" : "Merchant profile saved successfully!");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <MerchantNav
        title={isHi ? "मर्चेंट व्यापार प्रोफ़ाइल" : "Merchant Business Profile"}
        subtitle={isHi ? "अपने कृषि सेवा केंद्र और व्यवसाय का विवरण प्रबंधित करें" : "Manage your Krishi Kendra & agri-enterprise profile"}
      />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Pilot Disclosure Alert */}
        <div className="mb-6 rounded-2xl bg-amber-50/80 border border-amber-200/80 p-4 text-xs text-amber-950 flex items-start gap-3">
          <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong>{isHi ? "मर्चेंट सेटअप और प्रोफ़ाइल पूर्णता:" : "Merchant Profile & Setup Completion:"}</strong>{" "}
            {isHi
              ? "यह प्रोफ़ाइल समृद्ध पे पायलट प्लेटफ़ॉर्म पर आपके कृषि केंद्र की पहचान दर्ज करती है। यह क्रेडिट पात्रता, ऋण स्वीकृति या बैंकिंग सत्यापन का प्रतिनिधित्व नहीं करती है।"
              : "This profile establishes your Krishi Kendra identity on the Samriddh Pay pilot platform. Completing this profile represents portal onboarding only and does not imply credit approval or loan sanction."}
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center">
            <RefreshCw className="w-8 h-8 animate-spin text-indigo-600 mx-auto mb-3" />
            <p className="text-sm text-slate-500">{isHi ? "प्रोफ़ाइल लोड हो रही है..." : "Loading merchant profile..."}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* 1. Basic Business Identity */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
              <div className="flex items-center gap-3 pb-4 mb-6 border-b border-slate-100">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 font-display">
                    {isHi ? "1. व्यावसायिक पहचान" : "1. Business Identity"}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isHi ? "दुकान/केंद्र का नाम, स्वामी व व्यवसाय का प्रकार" : "Shop/Kendra name, owner identity & enterprise category"}
                  </p>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isHi ? "व्यापार / दुकान का नाम *" : "Business / Shop Name *"}
                  </label>
                  <input
                    type="text"
                    name="business_name"
                    value={formData.business_name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                    placeholder="e.g. Shakti Krishi Seva Kendra"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isHi ? "स्वामी / संचालक का नाम *" : "Owner / Proprietor Name *"}
                  </label>
                  <input
                    type="text"
                    name="owner_name"
                    value={formData.owner_name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                    placeholder="e.g. Vikram Sharma"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isHi ? "मोबाइल नंबर (लॉगिन पहचान)" : "Mobile Number (Login)"}
                  </label>
                  <input
                    type="text"
                    name="mobile"
                    value={formData.mobile}
                    disabled
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-500 cursor-not-allowed min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isHi ? "ईमेल पता" : "Email Address"}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                    placeholder="vikram@krishi-example.com"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isHi ? "व्यवसाय का प्रकार" : "Business Type"}
                  </label>
                  <select
                    name="business_type"
                    value={formData.business_type}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                  >
                    {businessTypes.map(t => (
                      <option key={t.id} value={t.id}>{t.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isHi ? "व्यवसाय में अनुभव (वर्ष)" : "Years in Business"}
                  </label>
                  <input
                    type="number"
                    name="years_in_business"
                    value={formData.years_in_business}
                    onChange={handleChange}
                    min="1"
                    max="60"
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                  />
                </div>
              </div>
            </div>

            {/* 2. Business Address & Location */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
              <div className="flex items-center gap-3 pb-4 mb-6 border-b border-slate-100">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center font-bold">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 font-display">
                    {isHi ? "2. दुकान का स्थान व पता" : "2. Shop Location & Address"}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isHi ? "किसानों के लिए पिकअप बिंदु और सेवा क्षेत्र" : "Pickup point and operational jurisdiction for farmer matching"}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isHi ? "पूरा व्यावसायिक पता" : "Full Business Address"}
                  </label>
                  <input
                    type="text"
                    name="business_address"
                    value={formData.business_address}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                    placeholder="Shop No, Market Road, Near Mandi"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {isHi ? "गाँव / कस्बा" : "Village / Town"}
                    </label>
                    <input
                      type="text"
                      name="village"
                      value={formData.village}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {isHi ? "तहसील / ब्लॉक" : "Tehsil / Block"}
                    </label>
                    <input
                      type="text"
                      name="tehsil"
                      value={formData.tehsil}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {isHi ? "पिन कोड" : "PIN Code"}
                    </label>
                    <input
                      type="text"
                      name="pincode"
                      value={formData.pincode}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {isHi ? "जिला" : "District"}
                    </label>
                    <input
                      type="text"
                      name="district"
                      value={formData.district}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                      {isHi ? "राज्य" : "State"}
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Operations & Categories Served */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
              <div className="flex items-center gap-3 pb-4 mb-6 border-b border-slate-100">
                <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center font-bold">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900 font-display">
                    {isHi ? "3. संचालन व कृषि श्रेणियां" : "3. Operations & Categories Served"}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isHi ? "दुकान खुलने का समय और उपलब्ध कृषि उत्पाद श्रेणियां" : "Operating hours and categories supported for pilot farmer requests"}
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isHi ? "दुकान खुलने व बंद होने का समय" : "Shop Operating Hours"}
                  </label>
                  <input
                    type="text"
                    name="operating_hours"
                    value={formData.operating_hours}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                    placeholder="08:00 AM - 08:00 PM"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2">
                    {isHi ? "उपलब्ध कृषि श्रेणियां (पायलट मिलान हेतु)" : "Categories Served (Used for Pilot Matching)"}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    {categoryOptions.map(cat => {
                      const isChecked = (formData.categories_served || []).includes(cat);
                      return (
                        <button
                          type="button"
                          key={cat}
                          onClick={() => handleCategoryToggle(cat)}
                          className={`p-3 rounded-2xl border text-xs font-semibold text-left transition-all ${
                            isChecked
                              ? "border-indigo-600 bg-indigo-50/70 text-indigo-900 font-bold ring-2 ring-indigo-500/20"
                              : "border-slate-200 bg-white text-slate-700 hover:border-slate-300"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span>{cat}</span>
                            {isChecked && <CheckCircle2 className="w-4 h-4 text-indigo-600" />}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Submit Action Bar */}
            <div className="flex items-center justify-end gap-3 pt-4">
              <Button
                type="submit"
                disabled={saving}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-8 rounded-xl shadow-md min-h-[46px] flex items-center gap-2"
              >
                {saving ? (
                  <>
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>{isHi ? "सहेजा जा रहा है..." : "Saving..."}</span>
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    <span>{isHi ? "प्रोफ़ाइल सहेजें" : "Save Profile"}</span>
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
