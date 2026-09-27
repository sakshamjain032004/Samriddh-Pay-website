import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { PayModal } from "@/components/dashboard/PayModal";
import { VideoModal } from "@/components/VideoModal";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { api, inr } from "@/lib/api";
import { FARMER_DEMO } from "@/data/demo";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  Home, User, ShieldCheck, MapPin, Sprout, FlaskConical,
  ShoppingCart, Calculator, FileText, Bell, LifeBuoy, CheckCircle2,
  AlertCircle, ChevronRight, Plus, ExternalLink, ArrowRight,
  Truck, Lock, Eye, EyeOff, Activity, Info, Clock, RefreshCw, Trash2
} from "lucide-react";

export default function FarmerDashboard() {
  const { user, demoRole } = useAuth();
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const isDemo = demoRole === "farmer";

  const farmerName = isDemo ? "Ramesh Kumar" : (user?.name || "Ramesh Kumar");

  // Navigation Items
  const NAV = isHi ? [
    { id: "overview", label: "डैशबोर्ड सारांश", icon: Home },
    { id: "profile", label: "मेरी प्रोफ़ाइल", icon: User },
    { id: "kyc", label: "केवाईसी व दस्तावेज", icon: ShieldCheck },
    { id: "land", label: "मेरी भूमि (खसरा)", icon: MapPin },
    { id: "crops", label: "मेरी फसलें", icon: Sprout },
    { id: "soil", label: "मिट्टी स्वास्थ्य व पिकअप", icon: FlaskConical },
    { id: "needs", label: "कृषि आवश्यकताएं", icon: ShoppingCart },
    { id: "eligibility", label: "संकेतात्मक पात्रता", icon: Calculator },
    { id: "applications", label: "आवेदन अनुरोध", icon: FileText },
    { id: "notifications", label: "सूचनाएं", icon: Bell },
    { id: "support", label: "सहायता व दिशानिर्देश", icon: LifeBuoy },
  ] : [
    { id: "overview", label: "Overview", icon: Home },
    { id: "profile", label: "My Profile", icon: User },
    { id: "kyc", label: "KYC & Documents", icon: ShieldCheck },
    { id: "land", label: "My Land & Khasra", icon: MapPin },
    { id: "crops", label: "My Crops", icon: Sprout },
    { id: "soil", label: "Soil Health & Pickup", icon: FlaskConical },
    { id: "needs", label: "Farm Input Needs", icon: ShoppingCart },
    { id: "eligibility", label: "Indicative Eligibility", icon: Calculator },
    { id: "applications", label: "Applications Tracking", icon: FileText },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "support", label: "Help & Support", icon: LifeBuoy },
  ];

  // States
  const [loading, setLoading] = useState(!isDemo);
  const [payModal, setPayModal] = useState(false);
  const [videoModal, setVideoModal] = useState(false);
  const [showDocMask, setShowDocMask] = useState(false);

  // Profile State
  const [profile, setProfile] = useState({
    farmer_name: farmerName,
    mobile: "9000000001",
    alt_mobile: "9876543210",
    dob: "1988-06-15",
    gender: "Male",
    state: "Uttar Pradesh",
    district: "Sitapur",
    tehsil: "Biswan",
    village: "Rampur Grant",
    pincode: "261201",
    primary_occupation: "Farming / Agriculture",
    farming_experience_years: 14,
    farmer_type: "Small Farmer (Indicative classification)",
    irrigation_availability: "Tubewell & Canal",
    primary_crops: ["Wheat", "Mustard"],
    secondary_crops: ["Paddy", "Pulses"],
    farming_season: "Rabi / Kharif",
    landholding_area: 2.5,
    landholding_unit: "Acres",
    kyc_status: "Sample Verification (Demo)"
  });

  // Journey & Progress State
  const [journeyStatus, setJourneyStatus] = useState({
    completion_percentage: 85,
    breakdown: {
      mobile: 10,
      basic_profile: 15,
      kyc: 20,
      land_profile: 20,
      crop_profile: 15,
      soil_profile: 10,
      farm_needs: 10
    },
    next_step: {
      title: "Add your seasonal farm requirements",
      title_hi: "अपनी मौसमी कृषि आवश्यकता दर्ज करें",
      desc: "Request needed seeds, fertilizers, or equipment vouchers.",
      desc_hi: "आवश्यक बीज, खाद या उपकरण वाउचर का अनुरोध दर्ज करें।",
      cta: "Add Farm Requirement",
      cta_hi: "कृषि आवश्यकता जोड़ें",
      target: "/farmer/farm-needs"
    },
    journey_steps: [
      { id: "reg", title: "Registration", title_hi: "पंजीकरण", status: "completed", target: "#sec-profile" },
      { id: "kyc", title: "KYC & Identity", title_hi: "केवाईसी पहचान", status: "completed", target: "#sec-kyc" },
      { id: "land", title: "Land & Khasra", title_hi: "भूमि व खसरा", status: "completed", target: "/farmer/land" },
      { id: "crops", title: "Crops", title_hi: "फसलें", status: "completed", target: "/farmer/crops" },
      { id: "soil", title: "Soil Health", title_hi: "मृदा स्वास्थ्य", status: "completed", target: "/soil-test" },
      { id: "needs", title: "Farm Needs", title_hi: "कृषि आवश्यकता", status: "current", target: "/farmer/farm-needs" },
      { id: "eligibility", title: "Indicative Assessment", title_hi: "सांकेतिक मूल्यांकन", status: "current", target: "/farmer/eligibility" },
      { id: "app", title: "Pilot Input Request", title_hi: "पायलट इनपुट अनुरोध", status: "pending", target: "/farmer/applications" }
    ]
  });

  // Land Records
  const [landRecords, setLandRecords] = useState([
    {
      id: "LAND-SAMPLE-01",
      khasra_number: "248/1",
      khata_number: "104",
      land_area: 2.5,
      unit: "Acres",
      ownership_type: "Owned",
      village: "Rampur Grant",
      tehsil: "Biswan",
      district: "Sitapur",
      state: "Uttar Pradesh",
      irrigation_type: "Borewell / Tubewell",
      primary_crop: "Wheat",
      season: "Rabi",
      verification_status: "Sample Record",
      is_demo: true
    }
  ]);

  // Crop Records
  const [crops, setCrops] = useState([
    {
      id: "CROP-SAMPLE-01",
      crop_name: "Wheat (गेंहू)",
      season: "Rabi",
      cultivated_area: 2.0,
      unit: "Acres",
      current_stage: "Vegetative Growth",
      sowing_date: "2025-11-15",
      expected_harvest_period: "April 2026",
      farming_method: "Conventional with Integrated NPK",
      is_demo: true
    },
    {
      id: "CROP-SAMPLE-02",
      crop_name: "Mustard (सरसों)",
      season: "Rabi",
      cultivated_area: 0.5,
      unit: "Acres",
      current_stage: "Flowering",
      sowing_date: "2025-10-25",
      expected_harvest_period: "March 2026",
      farming_method: "Low-chemical Sustainable",
      is_demo: true
    }
  ]);

  // Farm Needs
  const [needs, setNeeds] = useState([
    {
      id: "NEED-01",
      category: "Fertilizers",
      product_name: "DAP & Urea Fertilizer (50kg)",
      crop: "Wheat",
      quantity: "4 Bags",
      approx_requirement: "₹5,800",
      status: "Submitted",
      is_demo: true
    },
    {
      id: "NEED-02",
      category: "Seeds",
      product_name: "Certified HD-2967 Wheat Seed",
      crop: "Wheat",
      quantity: "80 kg",
      approx_requirement: "₹3,200",
      status: "Draft",
      is_demo: true
    }
  ]);

  // Indicative Eligibility
  const [eligibility, setEligibility] = useState({
    indicative_amount: 97500,
    indicative_amount_display: "₹97,500",
    status: isHi ? "संकेतात्मक मूल्यांकन उपलब्ध" : "Indicative assessment available",
    disclaimer: "This is an indicative/demo assessment and is not a loan approval, sanction, guarantee, or commitment to provide credit."
  });

  // Soil Test Orders
  const [soilOrders, setSoilOrders] = useState([
    {
      id: "ST-DEMO-001",
      packageName: isHi ? "एडवांस्ड सॉयल एनालिसिस" : "Advanced Soil Analysis",
      price: "₹1,999",
      pickupFee: "FREE (₹0)",
      pickupStatus: isHi ? "पिकअप निर्धारित" : "Pickup Scheduled",
      sampleStatus: isHi ? "नमूना जांच प्रक्रियाधीन" : "Sample In Lab",
      reportStatus: isHi ? "सक्रिय डेमो रिपोर्ट उपलब्ध" : "Demo Report Ready",
      slot: "Morning (8:00 AM - 11:00 AM)",
      date: "2026-09-29",
      location: "Plot 248/1, Rampur Grant"
    }
  ]);

  // Applications
  const [applications, setApplications] = useState([
    {
      id: "APP-SP-001",
      requested_need: "Fertilizers & Seeds Package (Wheat Rabi)",
      crop_name: "Wheat (2.5 Acres)",
      indicative_amount: 85000,
      status: "Under Review",
      created_at: "2026-09-27",
      is_demo: true
    }
  ]);

  // Notifications
  const [notifications, setNotifications] = useState([
    {
      id: "NOTIF-01",
      title: isHi ? "भूमि विवरण पूरा करें" : "Complete your land details",
      message: isHi ? "खसरा 248/1 को नमूना रिकॉर्ड के रूप में सहेजा गया है।" : "Khasra 248/1 has been saved as a sample record.",
      type: "ACTION_REQUIRED",
      link: "/farmer/land"
    },
    {
      id: "NOTIF-02",
      title: isHi ? "मुफ़्त मिट्टी नमूना पिकअप" : "Free Soil Sample Pickup",
      message: isHi ? "मुफ़्त मिट्टी नमूना पिकअप। पिकअप की उपलब्धता सेवा क्षेत्र और पायलट संचालन पर निर्भर करती है।" : "Free Soil Sample Pickup. Pickup availability depends on the service area and pilot operations.",
      type: "UPDATE",
      link: "/soil-test"
    }
  ]);

  // Load backend data if available
  const loadDashboardData = useCallback(async () => {
    try {
      const [pRes, jRes, lRes, cRes, nRes, eRes, aRes] = await Promise.allSettled([
        api.get("/farmer/profile"),
        api.get("/farmer/journey-status"),
        api.get("/farmer/land"),
        api.get("/farmer/crops"),
        api.get("/farmer/farm-needs"),
        api.get("/farmer/eligibility"),
        api.get("/farmer/applications")
      ]);

      if (pRes.status === "fulfilled" && pRes.value.data) {
        setProfile(prev => ({ ...prev, ...pRes.value.data }));
      }
      if (jRes.status === "fulfilled" && jRes.value.data) {
        setJourneyStatus(jRes.value.data);
      }
      if (lRes.status === "fulfilled" && lRes.value.data?.land_records?.length) {
        setLandRecords(lRes.value.data.land_records);
      }
      if (cRes.status === "fulfilled" && cRes.value.data?.crops?.length) {
        setCrops(cRes.value.data.crops);
      }
      if (nRes.status === "fulfilled" && nRes.value.data?.needs?.length) {
        setNeeds(nRes.value.data.needs);
      }
      if (eRes.status === "fulfilled" && eRes.value.data) {
        setEligibility(eRes.value.data);
      }
      if (aRes.status === "fulfilled" && aRes.value.data?.applications?.length) {
        setApplications(aRes.value.data.applications);
      }
    } catch {
      // Handled via local demo state
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboardData();
  }, [loadDashboardData]);

  return (
    <DashboardShell role="farmer" nav={NAV} displayName={farmerName}>
      <div className="space-y-8 max-w-7xl mx-auto pb-16">

        {/* ---------------- 1. TOP HEADER & PROFILE COMPLETION ENGINE ---------------- */}
        <section id="sec-overview" className="scroll-mt-24">
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/90 shadow-sm relative overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
              
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {isHi ? "किसान पोर्टल 2.0" : "Farmer Portal 2.0"}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800 border border-emerald-200">
                    <Activity className="h-3 w-3" />
                    {isDemo ? "DEMO MODE (SAMPLE DATA)" : "ACTIVE PILOT"}
                  </span>
                </div>

                <h1 className="mt-2 text-2xl sm:text-4xl font-extrabold font-display text-slate-900 tracking-tight">
                  {isHi ? `राम-राम, ${farmerName}` : `Welcome back, ${farmerName}`}
                </h1>

                <p className="mt-1 text-xs sm:text-sm text-slate-500 max-w-xl">
                  {isHi
                    ? "आपकी कृषि प्रोफ़ाइल, खसरा भूमि, फसलें, मिट्टी स्वास्थ्य व मौसमी इनपुट प्रबंधन केंद्र।"
                    : "Your agricultural identity, Khasra parcels, crops, soil health & seasonal inputs management hub."}
                </p>

                {/* 4 Quick Status Badges */}
                <div className="mt-4 flex flex-wrap items-center gap-2 text-xs">
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold border border-slate-200">
                    <ShieldCheck className="h-3.5 w-3.5 text-indigo-600" />
                    {isHi ? "केवाईसी: डेमो सत्यापन" : "KYC: Demo Verification"}
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold border border-slate-200">
                    <MapPin className="h-3.5 w-3.5 text-blue-600" />
                    {isHi ? "भूमि: 2.5 एकड़ (खसरा 248/1) • नमूना" : "Land: 2.5 Acres (Khasra 248/1) • Demo"}
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold border border-slate-200">
                    <FlaskConical className="h-3.5 w-3.5 text-purple-600" />
                    {isHi ? "मुफ़्त मिट्टी नमूना पिकअप" : "Free Soil Sample Pickup"}
                  </span>
                  <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 text-slate-700 font-semibold border border-slate-200">
                    <Calculator className="h-3.5 w-3.5 text-indigo-600" />
                    {isHi ? "सांकेतिक सीमा: ₹97,500 (डेमो)" : "Indicative Limit: ₹97,500 (Demo)"}
                  </span>
                </div>
              </div>

              {/* Profile Completion Dial / Bar (Fix #6) */}
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200/80 shrink-0 min-w-[260px]">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-slate-700">
                    {isHi ? "किसान प्रोफ़ाइल और यात्रा पूर्णता" : "Farmer Profile & Journey Completion"}
                  </span>
                  <span className="text-sm font-extrabold text-indigo-700 font-display">
                    {journeyStatus.completion_percentage}%
                  </span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-200 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-emerald-500 to-indigo-600 rounded-full transition-all duration-500"
                    style={{ width: `${journeyStatus.completion_percentage}%` }}
                  />
                </div>
                <p className="mt-2 text-[11px] text-slate-500 leading-tight">
                  {journeyStatus.completion_percentage === 100
                    ? (isHi ? "किसान यात्रा पूर्ण (Farmer journey completed)" : "Farmer journey completed")
                    : (isHi
                      ? "यह प्रगति आपकी प्रोफ़ाइल, कृषि विवरण और ऑनबोर्डिंग पूर्णता दर्शाती है। यह कोई ऋण स्वीकृति गारंटी नहीं है।"
                      : "Measures profile, land & onboarding completion. Not a credit guarantee or loan approval probability.")}
                </p>
              </div>

            </div>
          </div>
        </section>

        {/* ---------------- 2. DYNAMIC "NEXT STEP" PRIORITY CARD ---------------- */}
        <div className="rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50/90 to-blue-50/70 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="h-10 w-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm mt-0.5">
              <Clock className="h-5 w-5" />
            </div>
            <div>
              <span className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider">
                {isHi ? "प्राथमिक अगला कदम (Recommended Next Step)" : "Recommended Next Action"}
              </span>
              <h3 className="text-base sm:text-lg font-bold font-display text-slate-900 mt-0.5">
                {isHi ? journeyStatus.next_step?.title_hi : journeyStatus.next_step?.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
                {isHi ? journeyStatus.next_step?.desc_hi : journeyStatus.next_step?.desc}
              </p>
            </div>
          </div>

          <Button
            onClick={() => {
              const target = journeyStatus.next_step?.target;
              if (target?.startsWith("/")) navigate(target);
              else if (target) {
                const el = document.getElementById(target.replace("#", ""));
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }
            }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm px-5 py-2.5 rounded-xl shrink-0 shadow-md"
          >
            {isHi ? journeyStatus.next_step?.cta_hi : journeyStatus.next_step?.cta} →
          </Button>
        </div>

        {/* ---------------- 3. ACTIONABLE 8-STEP FARMER JOURNEY SUMMARY ---------------- */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
          <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
            <div>
              <h3 className="text-base sm:text-lg font-bold font-display text-slate-900">
                {isHi ? "8-चरणीय किसान प्रगति यात्रा (Farmer Journey)" : "8-Step Farmer Journey"}
              </h3>
              <p className="text-xs text-slate-500">
                {isHi ? "पंजीकरण से लेकर मौसमी इनपुट पायलट अनुरोध तक का संपूर्ण चरणबद्ध प्रवाह" : "End-to-end phased journey from registration to seasonal input vouchers"}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
            {journeyStatus.journey_steps?.map((step, idx) => (
              <button
                key={step.id}
                onClick={() => {
                  if (step.target?.startsWith("/")) navigate(step.target);
                  else {
                    const el = document.getElementById(step.target.replace("#", ""));
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                className={`p-3 rounded-2xl border text-left transition-all hover:scale-[1.02] flex flex-col justify-between ${
                  step.status === "completed"
                    ? "border-emerald-200 bg-emerald-50/60 text-emerald-950"
                    : step.status === "current"
                    ? "border-indigo-600 bg-indigo-50/80 text-indigo-950 ring-2 ring-indigo-500/20"
                    : "border-slate-200 bg-slate-50/80 text-slate-500 opacity-80"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-bold">0{idx + 1}</span>
                  {step.status === "completed" ? (
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  ) : step.status === "current" ? (
                    <Clock className="h-3.5 w-3.5 text-indigo-600" />
                  ) : (
                    <div className="h-2 w-2 rounded-full bg-slate-300" />
                  )}
                </div>
                <p className="text-xs font-bold leading-tight line-clamp-2">
                  {isHi ? step.title_hi : step.title}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* ---------------- 4. CORE TWO-COLUMN DASHBOARD GRID ---------------- */}
        <div className="grid gap-8 lg:grid-cols-3">

          {/* LEFT 2 COLUMNS: Profile, Land, Crops, Needs, Soil, Eligibility */}
          <div className="lg:col-span-2 space-y-8">

            {/* CARD 1: My Profile */}
            <section id="sec-profile" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm scroll-mt-24">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100 flex-wrap gap-2">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold font-display text-lg">
                    {farmerName.slice(0, 1)}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-display text-slate-900">
                      {isHi ? "मेरी किसान प्रोफ़ाइल" : "Farmer Profile & Agricultural Data"}
                    </h3>
                    <p className="text-xs text-slate-500">{profile.farmer_type}</p>
                  </div>
                </div>

                <span className="text-xs font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                  {isHi ? "संकेतात्मक वर्गीकरण" : "Indicative classification"}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-slate-400 block">{isHi ? "पूरा नाम" : "Full Name"}</span>
                  <span className="font-bold text-slate-900 text-sm mt-0.5 block">{profile.farmer_name}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-slate-400 block">{isHi ? "मोबाइल नंबर" : "Mobile Number"}</span>
                  <span className="font-bold text-slate-900 text-sm mt-0.5 block">+91 {profile.mobile}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-slate-400 block">{isHi ? "गाँव व ज़िला" : "Village & District"}</span>
                  <span className="font-semibold text-slate-800 text-xs mt-0.5 block">{profile.village}, {profile.district}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-slate-400 block">{isHi ? "खेती का अनुभव" : "Farming Experience"}</span>
                  <span className="font-bold text-slate-900 text-sm mt-0.5 block">{profile.farming_experience_years} {isHi ? "वर्ष" : "Years"}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-slate-400 block">{isHi ? "सिंचाई सुविधा" : "Irrigation"}</span>
                  <span className="font-semibold text-slate-800 text-xs mt-0.5 block">{profile.irrigation_availability}</span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                  <span className="text-slate-400 block">{isHi ? "कुल जोत (रकबा)" : "Total Cultivated Area"}</span>
                  <span className="font-bold text-slate-900 text-sm mt-0.5 block">{profile.landholding_area} {profile.landholding_unit}</span>
                </div>
              </div>
            </section>

            {/* CARD 2: Land & Khasra Profile */}
            <section id="sec-land" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm scroll-mt-24">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <MapPin className="h-5 w-5 text-emerald-600" />
                  <div>
                    <h3 className="text-lg font-bold font-display text-slate-900">
                      {isHi ? "मेरी भूमि (खसरा 248/1)" : "My Land & Khasra Parcels"}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {isHi ? "स्वामित्व, खसरा संख्या व सिंचाई विवरण" : "Ownership status, Khasra numbers & parcel management"}
                    </p>
                  </div>
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => navigate("/farmer/land")}
                  className="border-slate-200 text-slate-700 text-xs hover:bg-slate-50"
                >
                  {isHi ? "भूमि प्रबंधित करें" : "Manage Land"} <ChevronRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </div>

              {landRecords.map((land) => (
                <div key={land.id} className="p-4 rounded-2xl bg-emerald-50/50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-emerald-800 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                        खसरा: {land.khasra_number}
                      </span>
                      <span className="text-xs font-semibold text-slate-600">
                        खाता: {land.khata_number}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                        {isHi ? "नमूना रिकॉर्ड (डेमो)" : "Sample Record (Demo)"}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-slate-900 mt-2">
                      {land.village}, {land.tehsil}, {land.district}
                    </h4>
                    <p className="text-xs text-slate-600 mt-0.5">
                      {land.land_area} {land.unit} • {land.ownership_type} • {land.irrigation_type}
                    </p>
                  </div>

                  <Button
                    size="sm"
                    onClick={() => navigate("/farmer/land")}
                    className="bg-emerald-700 hover:bg-emerald-800 text-white text-xs shrink-0"
                  >
                    {isHi ? "विवरण देखें" : "View Details"}
                  </Button>
                </div>
              ))}
            </section>

            {/* CARD 3: My Crops */}
            <section id="sec-crops" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm scroll-mt-24">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <Sprout className="h-5 w-5 text-green-600" />
                  <div>
                    <h3 className="text-lg font-bold font-display text-slate-900">
                      {isHi ? "मेरी फसलें (Crop Portfolio)" : "My Crops (Crop Portfolio)"}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {isHi ? "वर्तमान रबी/खरीफ फसलें व अवस्था" : "Active seasonal crops & growth stage monitoring"}
                    </p>
                  </div>
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => navigate("/farmer/crops")}
                  className="border-slate-200 text-slate-700 text-xs hover:bg-slate-50"
                >
                  {isHi ? "फसलें देखें" : "View Crops"} <ChevronRight className="h-3.5 w-3.5 ml-1" />
                </Button>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {crops.map((c) => (
                  <div key={c.id} className="p-4 rounded-2xl border border-slate-100 bg-slate-50/70 hover:bg-white transition">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <span className="text-xs font-bold text-green-800 bg-green-50 border border-green-200 px-2 py-0.5 rounded-full">
                          {c.season}
                        </span>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                          {isHi ? "नमूना" : "Demo"}
                        </span>
                      </div>
                      <span className="text-[11px] font-bold text-indigo-700">
                        {c.current_stage}
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-slate-900 mt-2">{c.crop_name}</h4>
                    <p className="text-xs text-slate-500 mt-0.5">{c.cultivated_area} {c.unit} • {c.farming_method}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* CARD 4: Soil Health Dashboard & Free Pickup Integration */}
            <section id="sec-soil" className="bg-white rounded-3xl p-6 sm:p-8 border border-emerald-200/90 shadow-sm scroll-mt-24">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 flex-wrap gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="h-9 w-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                    <FlaskConical className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-lg font-bold font-display text-slate-900">
                        {isHi ? "मृदा स्वास्थ्य (Soil Health Dashboard)" : "Soil Health Dashboard"}
                      </h3>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full">
                        <Truck className="h-3 w-3" /> {isHi ? "मुफ़्त पिकअप" : "Free Soil Pickup"}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">
                      {isHi ? "उपलब्ध रिपोर्ट के आधार पर वैज्ञानिक एनपीके व पोषक तत्व सारांश" : "Based on the available soil test report (Demo Report)"}
                    </p>
                  </div>
                </div>

                <Button
                  size="sm"
                  onClick={() => navigate("/soil-test")}
                  className="bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs"
                >
                  {isHi ? "सॉयल टेस्ट बुक करें" : "Book Soil Test"} <ExternalLink className="h-3.5 w-3.5 ml-1" />
                </Button>
              </div>

              {/* Soil Parameters Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs mb-4">
                <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100 text-center">
                  <span className="text-slate-500 block">pH Level</span>
                  <span className="text-base font-extrabold text-emerald-800 font-display">6.8</span>
                  <span className="text-[10px] text-emerald-700 font-semibold block">{isHi ? "इष्टतम (Optimal)" : "Optimal"}</span>
                </div>
                <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100 text-center">
                  <span className="text-slate-500 block">EC (विद्युत चालकता)</span>
                  <span className="text-base font-extrabold text-emerald-800 font-display">0.42</span>
                  <span className="text-[10px] text-emerald-700 font-semibold block">dS/m (Normal)</span>
                </div>
                <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100 text-center">
                  <span className="text-slate-500 block">Organic Carbon</span>
                  <span className="text-base font-extrabold text-emerald-800 font-display">0.58%</span>
                  <span className="text-[10px] text-emerald-700 font-semibold block">{isHi ? "मध्यम (Medium)" : "Medium"}</span>
                </div>
                <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-100 text-center">
                  <span className="text-slate-500 block">NPK स्थिति</span>
                  <span className="text-base font-extrabold text-emerald-800 font-display">N-P-K</span>
                  <span className="text-[10px] text-emerald-700 font-semibold block">Low-Med-High</span>
                </div>
              </div>

              {/* Service Area Disclaimer (Fix #4) */}
              <p className="text-[11px] text-slate-500 italic">
                {isHi
                  ? "*मुफ़्त मिट्टी नमूना पिकअप। पिकअप की उपलब्धता सेवा क्षेत्र और पायलट संचालन पर निर्भर करती है।"
                  : "*Free Soil Sample Pickup. Pickup availability depends on the service area and pilot operations."}
              </p>
            </section>

            {/* CARD 5: Farm Needs & Input Demand */}
            <section id="sec-needs" className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm scroll-mt-24">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <ShoppingCart className="h-5 w-5 text-indigo-600" />
                  <div>
                    <h3 className="text-lg font-bold font-display text-slate-900">
                      {isHi ? "कृषि आवश्यकताएं (Farm Needs Module)" : "Farm Needs & Seasonal Input Demand"}
                    </h3>
                    <p className="text-xs text-slate-500">
                      {isHi ? "बीज, उर्वरक व दवाओं की मौसमी मांग सूची (Demo Workflow)" : "Recorded seasonal demands for merchant voucher matching (Demo Workflow)"}
                    </p>
                  </div>
                </div>

                <Button
                  size="sm"
                  onClick={() => navigate("/farmer/farm-needs")}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs"
                >
                  <Plus className="h-3.5 w-3.5 mr-1" />
                  {isHi ? "मांग दर्ज करें" : "Request Input"}
                </Button>
              </div>

              <div className="space-y-3">
                {needs.map((item) => (
                  <div key={item.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full">
                          {item.category}
                        </span>
                        <span className="text-xs text-slate-500">{item.crop}</span>
                        {item.is_demo && (
                          <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
                            {isHi ? "नमूना" : "Demo"}
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 mt-1">{item.product_name}</h4>
                      <p className="text-xs text-slate-500">{item.quantity} • {item.approx_requirement}</p>
                    </div>

                    <span className="text-xs font-bold px-3 py-1 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </section>

          </div>

          {/* RIGHT 1 COLUMN: Indicative Eligibility, KYC, Applications, Notifications */}
          <div className="space-y-8">

            {/* CARD 6: Indicative Eligibility Assessment */}
            <section id="sec-eligibility" className="rounded-3xl bg-indigo-900 text-white p-7 shadow-xl relative overflow-hidden scroll-mt-24">
              <div className="absolute right-0 top-0 h-40 w-40 bg-indigo-500/20 rounded-full blur-2xl pointer-events-none" />
              <div className="relative z-10 space-y-4">
                <div>
                  <span className="text-[11px] font-bold text-indigo-200 uppercase tracking-wider">
                    {isHi ? "सांकेतिक मौसमी इनपुट मूल्यांकन (डेमो)" : "Demo Indicative Input Assessment"}
                  </span>
                  <p className="text-xs text-indigo-200 mt-1">{eligibility.status}</p>
                  <h3 className="text-4xl font-extrabold font-display text-white mt-1">
                    {eligibility.indicative_amount_display || "₹97,500"}
                  </h3>
                </div>

                <p className="text-xs text-indigo-200/90 leading-relaxed border-t border-indigo-800 pt-3">
                  {isHi
                    ? "यह नमूना प्लेटफ़ॉर्म नियमों पर आधारित एक डेमो/सांकेतिक मूल्यांकन है। यह कोई ऋण स्वीकृति, मंज़ूरी, क्रेडिट गारंटी या वित्तपोषण प्रदान करने की प्रतिबद्धता नहीं है।"
                    : "This is a demo/indicative assessment based on sample platform rules. It is not a loan approval, sanction, credit guarantee, or commitment to provide financing."}
                </p>

                <Button
                  onClick={() => navigate("/farmer/eligibility")}
                  className="w-full bg-white text-indigo-950 hover:bg-slate-100 font-bold text-xs py-3"
                >
                  {isHi ? "पारदर्शी आधार देखें →" : "View Assessment Factors →"}
                </Button>
              </div>
            </section>

            {/* CARD 7: KYC & Document Security */}
            <section id="sec-kyc" className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm scroll-mt-24 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="h-5 w-5 text-indigo-600" />
                  <h3 className="font-bold font-display text-slate-900 text-base">
                    {isHi ? "केवाईसी व दस्तावेज (डेमो सत्यापन)" : "KYC & Documents (Demo Verification)"}
                  </h3>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => navigate("/farmer/kyc")}
                  className="text-xs text-indigo-600 hover:text-indigo-700"
                >
                  {isHi ? "विवरण देखें" : "View All"}
                </Button>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-3 bg-slate-50 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Lock className="h-3.5 w-3.5 text-slate-400" />
                    <span>Aadhaar (मास्क): XXXX-XXXX-8921</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {isHi ? "डेमो" : "Demo"}
                  </span>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FileText className="h-3.5 w-3.5 text-slate-400" />
                    <span>खतौनी / खसरा 248/1: संलग्न</span>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                    {isHi ? "डेमो" : "Demo"}
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-slate-500 italic">
                {isHi
                  ? "*यह केवल डेमो सत्यापन है। किसी सरकारी संस्था, बैंक, क्रेडिट ब्यूरो द्वारा वास्तविक KYC सत्यापन नहीं किया गया है।"
                  : "*Demo verification only. No government, bank, or bureau KYC verification performed."}
              </p>
            </section>

            {/* CARD 8: Applications Tracking */}
            <section id="sec-applications" className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm scroll-mt-24 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-indigo-600" />
                  <h3 className="font-bold font-display text-slate-900 text-base">
                    {isHi ? "आवेदन अनुरोध" : "Applications"}
                  </h3>
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => navigate("/farmer/applications")}
                  className="text-xs text-indigo-600 hover:text-indigo-700"
                >
                  {isHi ? "सभी देखें" : "View All"}
                </Button>
              </div>

              {applications.map((app) => (
                <div key={app.id} className="p-3.5 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-900">{app.id}</span>
                    <span className="font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200 text-[10px]">
                      {app.status}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{app.requested_need}</p>
                </div>
              ))}
            </section>

            {/* CARD 9: Notifications */}
            <section id="sec-notifications" className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm scroll-mt-24 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Bell className="h-5 w-5 text-indigo-600" />
                  <h3 className="font-bold font-display text-slate-900 text-base">
                    {isHi ? "सूचनाएं" : "Notifications"}
                  </h3>
                </div>
                <span className="text-xs font-bold text-indigo-600">2 New</span>
              </div>

              <div className="space-y-2">
                {notifications.map((n) => (
                  <div key={n.id} className="p-3 bg-indigo-50/40 rounded-xl border border-indigo-100 text-xs">
                    <h5 className="font-bold text-slate-900">{n.title}</h5>
                    <p className="text-slate-600 text-[11px] mt-0.5">{n.message}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* CARD 10 & 11: Support & Help */}
            <section id="sec-support" className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm scroll-mt-24 text-center space-y-3">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                <LifeBuoy className="h-5 w-5" />
              </div>
              <h4 className="font-bold text-slate-900 text-sm">
                {isHi ? "किसान सहायता व दिशानिर्देश" : "Farmer Support & Guidance"}
              </h4>
              <p className="text-xs text-slate-500">
                {isHi ? "खसरा, मृदा जांच या मौसमी इनपुट सहायता के लिए संपर्क करें।" : "Assistance for Khasra mapping, soil test, or input vouchers."}
              </p>
              <Button
                variant="outline"
                onClick={() => navigate("/contact")}
                className="w-full text-xs border-indigo-200 text-indigo-700 hover:bg-indigo-50"
              >
                {isHi ? "सहायता टीम से संपर्क करें" : "Contact Support"}
              </Button>
            </section>

          </div>

        </div>

      </div>

      <PayModal isOpen={payModal} onClose={() => setPayModal(false)} onComplete={() => true} />
      <VideoModal isOpen={videoModal} onClose={() => setVideoModal(false)} />
    </DashboardShell>
  );
}
