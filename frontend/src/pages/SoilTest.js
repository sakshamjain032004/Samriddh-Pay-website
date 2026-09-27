import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { 
  Sprout, FlaskConical, Truck, Calendar, Clock, MapPin, 
  CheckCircle2, AlertCircle, ArrowRight, ArrowLeft, FileText, 
  ShieldCheck, Sparkles, Info, ChevronRight, PackageCheck, 
  ClipboardList, Check, Layers
} from "lucide-react";
import { toast } from "sonner";

export default function SoilTest() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  // Tab: "book" or "orders"
  const [activeTab, setActiveTab] = useState("book");

  // Step: 1 = Package, 2 = Farm & Land KYC, 3 = Pickup & Slot, 4 = Summary/Confirm, 5 = Success Tracking
  const [step, setStep] = useState(1);

  // Selected package
  const [selectedPkg, setSelectedPkg] = useState("advanced");

  // Form State
  const [formData, setFormData] = useState({
    farmerName: "Rajesh Kumar",
    mobileNumber: "9000000001",
    state: "Uttar Pradesh",
    district: "Sitapur",
    tehsil: "Biswan",
    village: "Rampur Grant",
    gramPanchayat: "Rampur GP",
    khasraNumber: "248/1",
    landSize: "2.5 Acres",
    cropPlanned: "Wheat (गेंहू)",
    houseAddress: "Near Primary School, North Patti",
    landmark: "Old Banyan Tree",
    pinCode: "261201",
    pickupLocationType: "Farm Gate (खेत की मेड़ पर)",
    preferredDate: "2026-09-30",
    timeSlot: "Morning (8:00 AM - 11:00 AM)",
    docAttached: "Bhulekh / Khatauni Copy (Simulated)",
  });

  // Submitted Orders list for "My Soil Tests"
  const [orders, setOrders] = useState([
    {
      id: "ST-DEMO-001",
      packageName: isHi ? "एडवांस्ड सॉयल एनालिसिस" : "Advanced Soil Analysis",
      pkgKey: "advanced",
      fee: "₹1,999",
      pickupFee: "FREE",
      pickupStatus: isHi ? "डेमो पिकअप अनुरोध भेजा गया" : "Demo Pickup Requested",
      sampleStatus: isHi ? "लंबित" : "Pending",
      reportStatus: isHi ? "उपलब्ध नहीं (जांच लंबित)" : "Not Available",
      pickupDate: "2026-09-29",
      timeSlot: "Morning (8:00 AM - 11:00 AM)",
      location: "Rampur Grant, Sitapur, UP",
      khasra: "248/1",
      createdAt: "2026-09-27",
    }
  ]);

  const [activeOrderDetail, setActiveOrderDetail] = useState(null);

  // 3 Packages Configuration
  const packages = [
    {
      id: "normal",
      name: isHi ? "नॉर्मल" : "Normal",
      fullName: isHi ? "नॉर्मल सॉयल चेक" : "Normal Soil Check",
      price: "₹799",
      priceNum: 799,
      badge: isHi ? "मुफ़्त पिकअप" : "FREE PICKUP",
      badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
      description: isHi 
        ? "प्राथमिक मिट्टी जांच और आवश्यक पोषक तत्वों का आधारभूत परीक्षण।" 
        : "Essential foundational soil testing for primary nutrient health.",
      features: isHi ? [
        "प्राथमिक मिट्टी जांच (pH, EC, कार्बन)",
        "डिजिटल सॉयल रिपोर्ट",
        "मूल पोषक तत्व सिफारिशें",
        "मुफ़्त मिट्टी नमूना पिकअप शामिल"
      ] : [
        "Basic Soil Check (pH, EC, Organic Carbon)",
        "Digital Soil Report",
        "Basic Recommendations",
        "FREE SAMPLE PICKUP INCLUDED"
      ]
    },
    {
      id: "advanced",
      name: isHi ? "एडवांस्ड" : "Advanced",
      fullName: isHi ? "एडवांस्ड सॉयल एनालिसिस" : "Advanced Soil Analysis",
      price: "₹1,999",
      priceNum: 1999,
      badge: isHi ? "मुफ़्त पिकअप • सबसे लोकप्रिय" : "FREE PICKUP • POPULAR",
      badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
      popular: true,
      description: isHi 
        ? "एनपीके और सूक्ष्म पोषक तत्वों का समग्र विश्लेषण एवं फसल अनुसार सलाह।" 
        : "Comprehensive NPK & micronutrient profile with crop-oriented guidance.",
      features: isHi ? [
        "एडवांस्ड सॉयल एनालिसिस (NPK + 5 सूक्ष्म पोषक तत्व)",
        "विस्तारित पोषक तत्व अवलोकन",
        "विस्तृत डिजिटल रिपोर्ट",
        "फसल-अनुकूल उर्वरक सिफारिशें",
        "मुफ़्त मिट्टी नमूना पिकअप शामिल"
      ] : [
        "Advanced Soil Analysis (NPK + 5 Micronutrients)",
        "Expanded Nutrient Overview",
        "Digital Report",
        "Crop-oriented Recommendations",
        "FREE SAMPLE PICKUP INCLUDED"
      ]
    },
    {
      id: "premium",
      name: isHi ? "प्रीमियम एक्यूरेट" : "Premium Accurate",
      fullName: isHi ? "प्रीमियम एक्यूरेट सॉयल एनालिसिस" : "Premium Accurate Soil Analysis",
      price: "₹3,999",
      priceNum: 3999,
      badge: isHi ? "मुफ़्त पिकअप • संपूर्ण प्रोफाइल" : "FREE PICKUP • DETAILED",
      badgeColor: "bg-purple-50 text-purple-700 border-purple-200",
      description: isHi 
        ? "14+ मापदंडों की विस्तृत वैज्ञानिक जांच और संपूर्ण उर्वरक नियोजन मार्गदर्शन।" 
        : "Detailed multi-parameter chemical & physical profiling with seasonal fertilizer planning.",
      features: isHi ? [
        "विस्तृत वैज्ञानिक मृदा विश्लेषण (14+ मापदंड)",
        "विस्तारित संपूर्ण पोषक तत्व प्रोफ़ाइल",
        "विस्तृत डिजिटल रिपोर्ट",
        "फसल-विशिष्ट वैज्ञानिक व्याख्या",
        "उर्वरक एवं लागत नियोजन मार्गदर्शन",
        "मुफ़्त मिट्टी नमूना पिकअप शामिल"
      ] : [
        "Detailed Soil Analysis (14+ Parameters)",
        "Expanded Nutrient Profile",
        "Detailed Digital Report",
        "Crop-specific Interpretation",
        "Fertilizer Planning Guidance",
        "FREE SAMPLE PICKUP INCLUDED"
      ]
    }
  ];

  const currentPkgObj = packages.find(p => p.id === selectedPkg) || packages[1];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleUseLandLocation = () => {
    setFormData(prev => ({
      ...prev,
      houseAddress: `${prev.village}, Tehsil ${prev.tehsil}, Khasra ${prev.khasraNumber}`,
      landmark: `Near Panchayat Bhawan, ${prev.village}`,
      pickupLocationType: `Farm Plot (Khasra ${prev.khasraNumber})`
    }));
    toast.success(isHi ? "खेत का पता पिकअप स्थान के रूप में सेट किया गया!" : "Land location applied to pickup address!");
  };

  const handleConfirmOrder = () => {
    const newId = `ST-DEMO-${Math.floor(100 + Math.random() * 900)}`;
    const newOrder = {
      id: newId,
      packageName: currentPkgObj.fullName,
      pkgKey: currentPkgObj.id,
      fee: currentPkgObj.price,
      pickupFee: "FREE",
      pickupStatus: isHi ? "डेमो पिकअप अनुरोध भेजा गया" : "Demo Pickup Requested",
      sampleStatus: isHi ? "लंबित" : "Pending",
      reportStatus: isHi ? "उपलब्ध नहीं (जांच लंबित)" : "Not Available",
      pickupDate: formData.preferredDate,
      timeSlot: formData.timeSlot,
      location: `${formData.village}, ${formData.district}, ${formData.state}`,
      khasra: formData.khasraNumber,
      createdAt: new Date().toISOString().slice(0, 10),
    };

    setOrders([newOrder, ...orders]);
    setStep(5);
    toast.success(isHi ? "मिट्टी नमूना पिकअप अनुरोध सफलतापूर्वक दर्ज किया गया!" : "Soil sample pickup request placed successfully!");
  };

  // 7 Stages of Pickup Journey
  const journeyStages = [
    { title: isHi ? "1. पैकेज चयन" : "1. Select Package", sub: isHi ? "जांच विकल्प चुना" : "Package selected" },
    { title: isHi ? "2. खेत का विवरण" : "2. Farm Details", sub: isHi ? "खसरा व फसल डेटा" : "Khasra & land KYC" },
    { title: isHi ? "3. नमूना पिकअप" : "3. Sample Pickup", sub: isHi ? "मुफ़्त पिकअप शामिल" : "Free pickup option" },
    { title: isHi ? "4. शेड्यूल पिकअप" : "4. Schedule Pickup", sub: isHi ? "तारीख व समय स्लॉट" : "Date & time slot" },
    { title: isHi ? "5. नमूना एकत्र" : "5. Sample Collected", sub: isHi ? "एजेंट द्वारा संग्रह" : "Field agent collection" },
    { title: isHi ? "6. लैब परीक्षण" : "6. Lab Processing", sub: isHi ? "रासायनिक विश्लेषण" : "Nutrient analysis" },
    { title: isHi ? "7. डिजिटल रिपोर्ट" : "7. Digital Report", sub: isHi ? "ऐप पर रिपोर्ट कार्ड" : "Card on dashboard" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      <Navbar />

      <main className="pt-24 pb-16">
        {/* Hero Banner */}
        <section className="bg-gradient-to-b from-indigo-950 via-slate-900 to-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-1 text-xs font-semibold text-emerald-400 mb-3">
                  <Truck className="h-3.5 w-3.5" />
                  {isHi ? "मुफ़्त मिट्टी नमूना पिकअप सुविधा उपलब्ध" : "Free Soil Sample Pickup Included"}
                </div>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                  {isHi ? "मृदा स्वास्थ्य परीक्षण एवं मुफ़्त खेत पिकअप सेवा" : "Soil Health Testing & Free Sample Pickup"}
                </h1>
                <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed">
                  {isHi 
                    ? "वैज्ञानिक मिट्टी परीक्षण से जानें अपनी जमीन की वास्तविक स्थिति। चुने गए मिट्टी जांच पैकेज के साथ आपके खेत/निर्धारित स्थान से नमूना पिकअप पूरी तरह मुफ़्त शामिल है।"
                    : "Scientific soil analysis for targeted fertilization. Sample pickup directly from your farm or location is included at zero extra cost with every testing package."}
                </p>
              </div>

              {/* Demo Mode Badge */}
              <div className="self-start md:self-auto rounded-2xl bg-amber-500/10 border border-amber-500/20 p-4 max-w-xs text-xs text-amber-200">
                <div className="flex items-center gap-1.5 font-bold text-amber-300 mb-1">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{isHi ? "पायलट / डेमो सेवा" : "Pilot / Demo Service"}</span>
                </div>
                <p className="leading-snug text-amber-200/90">
                  {isHi 
                    ? "यह अनुभव प्रदर्शन एवं पायलट रूपरेखा हेतु है। कोई वास्तविक पेमेंट गेटवे या लॉजिस्टिक्स एजेंट लागू नहीं है।"
                    : "This interface demonstrates the planned pilot workflow. Real field logistics and payment rails are simulated."}
                </p>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="mt-8 flex gap-3 border-b border-slate-800 pb-0">
              <button
                type="button"
                onClick={() => { setActiveTab("book"); setStep(1); }}
                className={`flex items-center gap-2 pb-3 px-2 text-sm font-semibold border-b-2 transition-colors ${
                  activeTab === "book"
                    ? "border-emerald-400 text-emerald-400 font-bold"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <FlaskConical className="h-4 w-4" />
                {isHi ? "मिट्टी जांच बुक करें" : "Book Soil Test"}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("orders")}
                className={`flex items-center gap-2 pb-3 px-2 text-sm font-semibold border-b-2 transition-colors ${
                  activeTab === "orders"
                    ? "border-emerald-400 text-emerald-400 font-bold"
                    : "border-transparent text-slate-400 hover:text-slate-200"
                }`}
              >
                <ClipboardList className="h-4 w-4" />
                {isHi ? `मेरी मिट्टी जांच (${orders.length})` : `My Soil Tests (${orders.length})`}
              </button>
            </div>
          </div>
        </section>

        {/* Content Body */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
          {activeTab === "book" ? (
            <>
              {/* Stepper Wizard Indicator */}
              <div className="mb-8 sm:mb-10 bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 border border-slate-200/80 shadow-sm">
                {/* Stepper Node Bar */}
                <div className="relative">
                  {/* Progress Line Track */}
                  <div className="absolute left-4 right-4 sm:left-8 sm:right-8 top-4 sm:top-5 h-1 -translate-y-1/2 bg-slate-100 rounded-full -z-0">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-500 to-indigo-600 rounded-full transition-all duration-300"
                      style={{ width: `${((step - 1) / 4) * 100}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between relative z-10 w-full">
                    {[
                      { s: 1, title: isHi ? "पैकेज चुनें" : "Package", full: isHi ? "1. पैकेज चुनें" : "1. Choose Package" },
                      { s: 2, title: isHi ? "खेत विवरण" : "Farm KYC", full: isHi ? "2. खेत का विवरण" : "2. Farm Details" },
                      { s: 3, title: isHi ? "पिकअप स्लॉट" : "Pickup", full: isHi ? "3. पिकअप स्लॉट" : "3. Free Pickup" },
                      { s: 4, title: isHi ? "समीक्षा" : "Review", full: isHi ? "4. ऑर्डर समीक्षा" : "4. Review Order" },
                      { s: 5, title: isHi ? "ट्रैकिंग" : "Tracking", full: isHi ? "5. पिकअप ट्रैकिंग" : "5. Live Tracking" }
                    ].map((st) => {
                      const isCompleted = step > st.s;
                      const isCurrent = step === st.s;
                      const isClickable = isCompleted;

                      return (
                        <div 
                          key={st.s} 
                          onClick={() => isClickable && setStep(st.s)}
                          className={`flex flex-col items-center group ${isClickable ? "cursor-pointer" : ""}`}
                        >
                          <div className={`flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full text-xs sm:text-sm font-bold transition-all duration-200 ${
                            isCompleted
                              ? "bg-emerald-600 text-white shadow-sm ring-2 ring-emerald-100 group-hover:scale-105"
                              : isCurrent
                              ? "bg-indigo-600 text-white ring-4 ring-indigo-100 shadow-md scale-105"
                              : "bg-white text-slate-400 border-2 border-slate-200"
                          }`}>
                            {isCompleted ? <Check className="h-4 w-4 stroke-[3]" /> : st.s}
                          </div>

                          {/* Desktop / Tablet Label */}
                          <span className={`hidden sm:block mt-2 text-xs font-semibold text-center whitespace-nowrap transition-colors ${
                            isCurrent 
                              ? "text-indigo-900 font-bold" 
                              : isCompleted 
                              ? "text-emerald-800 font-medium" 
                              : "text-slate-400"
                          }`}>
                            {st.full}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Mobile Active Step Sub-Indicator */}
                <div className="mt-3.5 pt-3 border-t border-slate-100 sm:hidden flex items-center justify-between text-xs">
                  <span className="font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-100">
                    {isHi ? `चरण ${step} / 5` : `Step ${step} of 5`}
                  </span>
                  <span className="font-semibold text-slate-700 truncate max-w-[220px]">
                    {[
                      isHi ? "1. पैकेज चुनें" : "1. Choose Package",
                      isHi ? "2. खेत का विवरण (KYC)" : "2. Farm Details",
                      isHi ? "3. पिकअप स्लॉट" : "3. Free Pickup",
                      isHi ? "4. ऑर्डर समीक्षा" : "4. Review Order",
                      isHi ? "5. पिकअप ट्रैकिंग" : "5. Live Tracking"
                    ][step - 1]}
                  </span>
                </div>
              </div>

              {/* STEP 1: SELECT PACKAGE */}
              {step === 1 && (
                <div className="space-y-10">
                  <div className="text-center max-w-2xl mx-auto">
                    <span className="text-xs uppercase font-bold tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                      {isHi ? "चरण 1: मिट्टी जांच पैकेज" : "Step 1: Soil Test Packages"}
                    </span>
                    <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-slate-900">
                      {isHi ? "अपनी जरूरत के अनुसार उपयुक्त मिट्टी जांच चुनें" : "Select Your Soil Testing Package"}
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">
                      {isHi 
                        ? "सभी पैकेजों में आपके खेत से मुफ़्त नमूना पिकअप (Free Sample Pickup) सम्मिलित है।" 
                        : "All three testing packages include Free Soil Sample Pickup directly from your farm or location."}
                    </p>
                  </div>

                  {/* 3 Package Cards */}
                  <div className="grid gap-6 lg:grid-cols-3">
                    {packages.map((pkg) => {
                      const isSelected = selectedPkg === pkg.id;
                      return (
                        <div 
                          key={pkg.id}
                          onClick={() => setSelectedPkg(pkg.id)}
                          className={`relative rounded-3xl bg-white p-7 transition-all cursor-pointer flex flex-col justify-between ${
                            isSelected 
                              ? "border-2 border-indigo-600 shadow-xl shadow-indigo-950/10 ring-4 ring-indigo-600/10 -translate-y-1" 
                              : "border-2 border-slate-200 hover:border-indigo-300 hover:shadow-md"
                          }`}
                        >
                          {pkg.popular && (
                            <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-indigo-600 text-white text-[11px] font-bold px-3 py-0.5 tracking-wide shadow-sm">
                              {isHi ? "सर्वाधिक अनुशंसित" : "MOST POPULAR"}
                            </span>
                          )}

                          <div>
                            {/* Card Header with Radio Indicator */}
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h3 className="font-display text-xl font-bold text-slate-900">{pkg.name}</h3>
                                <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${pkg.badgeColor} mt-1.5 inline-block`}>
                                  {pkg.badge}
                                </span>
                              </div>

                              {/* Prominent Radio Selection Pill */}
                              <label
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedPkg(pkg.id);
                                }}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border cursor-pointer transition-all ${
                                  isSelected 
                                    ? "border-indigo-600 bg-indigo-50 text-indigo-700 font-bold ring-2 ring-indigo-500/20" 
                                    : "border-slate-300 bg-slate-50 text-slate-700 hover:border-indigo-400 hover:bg-white"
                                }`}
                              >
                                <input
                                  type="radio"
                                  name="soilPackageSelection"
                                  checked={isSelected}
                                  onChange={() => setSelectedPkg(pkg.id)}
                                  className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 cursor-pointer accent-indigo-600"
                                />
                                <span className="text-xs font-semibold select-none">
                                  {isSelected 
                                    ? (isHi ? "चयनित" : "Selected") 
                                    : (isHi ? "यह चुनें" : "Select")}
                                </span>
                              </label>
                            </div>

                            <p className="mt-3 text-xs text-slate-500 leading-relaxed min-h-[36px]">
                              {pkg.description}
                            </p>

                            <div className="mt-5 pb-5 border-b border-slate-100 flex items-baseline gap-2">
                              <span className="text-3xl font-extrabold text-slate-900 font-display">{pkg.price}</span>
                              <span className="text-xs text-slate-500">{isHi ? "प्रति नमूना जांच" : "/ soil test"}</span>
                            </div>

                            <div className="mt-5 space-y-2.5">
                              {pkg.features.map((feat, idx) => (
                                <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                                  <span className={feat.includes("FREE") || feat.includes("मुफ़्त") ? "font-bold text-emerald-800" : ""}>
                                    {feat}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Action Button on EVERY card */}
                          <div className="mt-8 pt-4 border-t border-slate-100 flex flex-col gap-2">
                            {isSelected ? (
                              <Button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setStep(2);
                                }}
                                className="w-full min-h-[46px] text-sm font-bold rounded-xl transition-all shadow-md bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-600/25 flex items-center justify-center gap-1.5"
                              >
                                <span>{isHi ? `✓ ${pkg.name} चुना गया (आगे बढ़ें) →` : `✓ ${pkg.name} Selected (Continue) →`}</span>
                              </Button>
                            ) : (
                              <Button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setSelectedPkg(pkg.id);
                                }}
                                className="w-full min-h-[46px] text-sm font-bold rounded-xl transition-all border-2 border-indigo-600 bg-white text-indigo-700 hover:bg-indigo-50 hover:text-indigo-800 flex items-center justify-center gap-1.5"
                              >
                                <span>{isHi ? `यह ${pkg.name} पैकेज चुनें (${pkg.price})` : `Select ${pkg.name} (${pkg.price})`}</span>
                              </Button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Free Pickup Guarantee Banner */}
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-md">
                        <Truck className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="font-bold text-emerald-950 text-base">
                            {isHi ? "मुफ़्त मिट्टी नमूना पिकअप गारंटी" : "Free Soil Sample Pickup Guarantee"}
                          </h4>
                          <span className="text-xs font-bold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2.5 py-0.5 rounded-full">
                            {isHi ? `चयनित: ${currentPkgObj.name} (${currentPkgObj.price})` : `Selected: ${currentPkgObj.name} (${currentPkgObj.price})`}
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-emerald-900/80 mt-0.5">
                          {isHi 
                            ? "कोई छिपा हुआ शुल्क नहीं। पिकअप आपके खेत/घर से पूरी तरह मुफ़्त शामिल है।"
                            : "Zero hidden pickup or delivery charges. Sample collection is included in the package fee."}
                        </p>
                      </div>
                    </div>
                    <Button 
                      onClick={() => setStep(2)}
                      className="bg-emerald-700 hover:bg-emerald-800 text-white min-h-[46px] px-6 text-sm font-bold shadow-md whitespace-nowrap"
                    >
                      {isHi ? `${currentPkgObj.name} के साथ आगे बढ़ें →` : `Proceed with ${currentPkgObj.name} →`}
                    </Button>
                  </div>

                  {/* How Free Pickup Works Section */}
                  <div className="bg-white rounded-3xl p-8 border border-slate-200/80 shadow-sm">
                    <div className="text-center max-w-xl mx-auto mb-8">
                      <h3 className="font-display text-xl font-bold text-slate-900">
                        {isHi ? "मुफ़्त मिट्टी नमूना पिकअप कैसे काम करता है?" : "How Free Sample Pickup Works"}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {isHi ? "सरल 5-चरणीय प्रक्रिया" : "Simple 5-step operational workflow"}
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                      {[
                        { num: "01", title: isHi ? "जांच बुक करें" : "Book Your Test", desc: isHi ? "पैकेज व खेत विवरण चुनें" : "Select package & farm details" },
                        { num: "02", title: isHi ? "पिकअप स्थान चुनें" : "Select Location", desc: isHi ? "खेत या घर का पता दें" : "Set farm or residence spot" },
                        { num: "03", title: isHi ? "पिकअप प्रक्रिया शुरू" : "Pickup Begins", desc: isHi ? "निर्धारित स्लॉट पर नमूना संग्रह" : "Sample collected at slot" },
                        { num: "04", title: isHi ? "लैब जांच" : "Lab Testing", desc: isHi ? "अधिकृत लैब में रासायनिक परीक्षण" : "Certified nutrient analysis" },
                        { num: "05", title: isHi ? "डिजिटल रिपोर्ट" : "Digital Report", desc: isHi ? "ऐप व व्हाट्सएप पर रिपोर्ट प्राप्त" : "Report card on your portal" },
                      ].map((item, i) => (
                        <div key={i} className="rounded-2xl border border-slate-100 bg-slate-50 p-4 text-center">
                          <span className="inline-block text-xs font-black text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full mb-2">
                            {item.num}
                          </span>
                          <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                          <p className="mt-1 text-xs text-slate-500">{item.desc}</p>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 flex-wrap gap-2">
                      <div className="flex items-center gap-1.5">
                        <Info className="h-4 w-4 text-slate-400 shrink-0" />
                        <span>
                          {isHi 
                            ? "यहां दिखाई गई पिकअप सेवा नियोजित/पायलट सेवा वर्कफ़्लो का हिस्सा है।"
                            : "Pickup service shown here is part of the planned/pilot service workflow."}
                        </span>
                      </div>
                      <span className="text-slate-400">
                        {isHi 
                          ? "पिकअप की उपलब्धता सेवा क्षेत्र और पायलट संचालन पर निर्भर करेगी।"
                          : "Pickup availability depends on the service area and pilot operations."}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: FARM & LAND DETAILS (KYC & KHASRA) */}
              {step === 2 && (
                <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                    <div>
                      <span className="text-xs uppercase font-bold tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                        {isHi ? "चरण 2: खेत व किसान सत्यापन" : "Step 2: Farm & Land Details"}
                      </span>
                      <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
                        {isHi ? "खेत एवं खसरा सत्यापन विवरण" : "Farm & Khasra Verification"}
                      </h2>
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={handleUseLandLocation}
                      className="text-xs text-indigo-700 border-indigo-200 hover:bg-indigo-50"
                    >
                      {isHi ? "डेमो विवरण भरें" : "Use Demo Farmer"}
                    </Button>
                  </div>

                  <div className="space-y-5">
                    {/* Basic Info */}
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          {isHi ? "किसान का नाम" : "Farmer Name"}
                        </label>
                        <input 
                          type="text" 
                          name="farmerName"
                          value={formData.farmerName} 
                          onChange={handleInputChange}
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          {isHi ? "मोबाइल नंबर (ओटीपी सूचना हेतु)" : "Mobile Number"}
                        </label>
                        <input 
                          type="tel" 
                          name="mobileNumber"
                          value={formData.mobileNumber} 
                          onChange={handleInputChange}
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                        />
                      </div>
                    </div>

                    {/* Geographical Location */}
                    <div className="grid gap-4 sm:grid-cols-3">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">{isHi ? "राज्य" : "State"}</label>
                        <input 
                          type="text" 
                          name="state"
                          value={formData.state} 
                          onChange={handleInputChange}
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">{isHi ? "जिला" : "District"}</label>
                        <input 
                          type="text" 
                          name="district"
                          value={formData.district} 
                          onChange={handleInputChange}
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">{isHi ? "तहसील" : "Tehsil"}</label>
                        <input 
                          type="text" 
                          name="tehsil"
                          value={formData.tehsil} 
                          onChange={handleInputChange}
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">{isHi ? "ग्राम / गांव का नाम" : "Village"}</label>
                        <input 
                          type="text" 
                          name="village"
                          value={formData.village} 
                          onChange={handleInputChange}
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">{isHi ? "ग्राम पंचायत" : "Gram Panchayat"}</label>
                        <input 
                          type="text" 
                          name="gramPanchayat"
                          value={formData.gramPanchayat} 
                          onChange={handleInputChange}
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                        />
                      </div>
                    </div>

                    {/* Khasra / Land records */}
                    <div className="p-4 rounded-2xl bg-indigo-50/50 border border-indigo-100 space-y-4">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-indigo-700" />
                        <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-900">
                          {isHi ? "खसरा व भूलेख विवरण (भूमि सत्यापन)" : "Land Record & Khasra KYC"}
                        </h4>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-3">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">{isHi ? "खसरा संख्या" : "Khasra Number"}</label>
                          <input 
                            type="text" 
                            name="khasraNumber"
                            value={formData.khasraNumber} 
                            onChange={handleInputChange}
                            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">{isHi ? "रकबा (एकड़ / बीघा)" : "Land Area"}</label>
                          <input 
                            type="text" 
                            name="landSize"
                            value={formData.landSize} 
                            onChange={handleInputChange}
                            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">{isHi ? "नियोजित फसल" : "Planned Crop"}</label>
                          <input 
                            type="text" 
                            name="cropPlanned"
                            value={formData.cropPlanned} 
                            onChange={handleInputChange}
                            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                          />
                        </div>
                      </div>

                      <div className="pt-2">
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          {isHi ? "भूलेख / खतौनी दस्तावेज़ (सिमुलेटेड अपलोड)" : "Attach Khasra / Khatauni Record (Simulated)"}
                        </label>
                        <div className="flex items-center gap-2 p-2.5 rounded-xl border border-dashed border-indigo-200 bg-white text-xs text-indigo-700">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                          <span>{formData.docAttached}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <Button 
                      variant="ghost" 
                      onClick={() => setStep(1)}
                      className="min-h-[44px] text-slate-600"
                    >
                      <ArrowLeft className="h-4 w-4 mr-1.5" />
                      {isHi ? "पीछे जाएं" : "Back"}
                    </Button>
                    <Button 
                      onClick={() => setStep(3)}
                      className="min-h-[44px] bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 shadow-md"
                    >
                      {isHi ? "मुफ़्त पिकअप शेड्यूल करें →" : "Proceed to Free Pickup →"}
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 3: PICKUP LOCATION & TIME SCHEDULER */}
              {step === 3 && (
                <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-sm">
                  <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
                    <div>
                      <span className="text-xs uppercase font-bold tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                        {isHi ? "चरण 3: मुफ़्त नमूना पिकअप" : "Step 3: Free Sample Pickup"}
                      </span>
                      <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
                        {isHi ? "पिकअप स्थान एवं समय निर्धारण" : "Pickup Location & Slot Scheduler"}
                      </h2>
                    </div>

                    <Button 
                      variant="outline"
                      size="sm"
                      onClick={handleUseLandLocation}
                      className="text-xs font-semibold text-emerald-700 border-emerald-300 hover:bg-emerald-50"
                    >
                      <MapPin className="h-3.5 w-3.5 mr-1" />
                      {isHi ? "खेत का स्थान उपयोग करें" : "Use Land Location"}
                    </Button>
                  </div>

                  <div className="space-y-6">
                    {/* Free Pickup Banner */}
                    <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4 flex items-center gap-3">
                      <Truck className="h-5 w-5 text-emerald-700 shrink-0" />
                      <div className="text-xs text-emerald-950">
                        <strong>{isHi ? "मुफ़्त पिकअप शामिल है:" : "Free Soil Sample Pickup Included:"}</strong>{" "}
                        {isHi 
                          ? "आपके द्वारा चुने गए पैकेज के साथ आपके खेत/स्थान से नमूना पिकअप का कोई अतिरिक्त चार्ज नहीं लिया जाएगा।"
                          : "Pickup from your farm/location is included with the selected soil testing package at no extra fee."}
                      </div>
                    </div>

                    {/* Address Fields */}
                    <div className="space-y-4">
                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          {isHi ? "मकान / खेत का पता (पिकअप बिंदु)" : "House / Farm Address (Pickup Point)"}
                        </label>
                        <input 
                          type="text" 
                          name="houseAddress"
                          value={formData.houseAddress} 
                          onChange={handleInputChange}
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                        />
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            {isHi ? "नजदीकी लैंडमार्क" : "Landmark"}
                          </label>
                          <input 
                            type="text" 
                            name="landmark"
                            value={formData.landmark} 
                            onChange={handleInputChange}
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            {isHi ? "पिन कोड" : "PIN Code"}
                          </label>
                          <input 
                            type="text" 
                            name="pinCode"
                            value={formData.pinCode} 
                            onChange={handleInputChange}
                            className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-semibold text-slate-700 mb-1">
                          {isHi ? "पसंदीदा पिकअप स्थान प्रकार" : "Preferred Pickup Location Type"}
                        </label>
                        <select 
                          name="pickupLocationType"
                          value={formData.pickupLocationType} 
                          onChange={handleInputChange}
                          className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px] bg-white"
                        >
                          <option value="Farm Gate (खेत की मेड़ पर)">Farm Gate (खेत की मेड़ पर)</option>
                          <option value="Village Residence (गांव का मकान)">Village Residence (गांव का मकान)</option>
                          <option value="Nearby Krishi Seva Kendra (नजदीकी कृषि केंद्र)">Nearby Krishi Seva Kendra (नजदीकी कृषि केंद्र)</option>
                        </select>
                      </div>
                    </div>

                    {/* Date and Time Slot Picker */}
                    <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4">
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                        <Clock className="h-4 w-4 text-indigo-600" />
                        {isHi ? "पसंदीदा तारीख एवं समय स्लॉट" : "Preferred Pickup Date & Time Slot"}
                      </h4>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            {isHi ? "पसंदीदा पिकअप तारीख" : "Preferred Date"}
                          </label>
                          <input 
                            type="date" 
                            name="preferredDate"
                            value={formData.preferredDate} 
                            onChange={handleInputChange}
                            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-slate-700 mb-1">
                            {isHi ? "पसंदीदा समय स्लॉट" : "Preferred Time Slot"}
                          </label>
                          <select 
                            name="timeSlot"
                            value={formData.timeSlot} 
                            onChange={handleInputChange}
                            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                          >
                            <option value="Morning (8:00 AM - 11:00 AM)">Morning (8:00 AM – 11:00 AM)</option>
                            <option value="Afternoon (12:00 PM - 3:00 PM)">Afternoon (12:00 PM – 3:00 PM)</option>
                            <option value="Evening (3:00 PM - 6:00 PM)">Evening (3:00 PM – 6:00 PM)</option>
                          </select>
                        </div>
                      </div>

                      <p className="text-[11px] text-slate-500 leading-snug">
                        * {isHi 
                          ? "यह प्रोटोटाइप शेड्यूलिंग स्लॉट है। अनुरोध के पश्चात 'डेमो पिकअप अनुरोध' स्थिति जनरेट होगी।" 
                          : "These are prototype scheduling slots. Upon confirmation, a simulated 'Demo Pickup Requested' status is created."}
                      </p>
                    </div>

                    <div className="text-xs text-slate-500 bg-slate-100 p-3 rounded-xl flex items-center gap-2">
                      <Info className="h-4 w-4 text-slate-500 shrink-0" />
                      <span>
                        {isHi 
                          ? "पिकअप की उपलब्धता सेवा क्षेत्र और पायलट संचालन पर निर्भर करेगी।"
                          : "Pickup availability depends on the service area and pilot operations."}
                      </span>
                    </div>
                  </div>

                  <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <Button 
                      variant="ghost" 
                      onClick={() => setStep(2)}
                      className="min-h-[44px] text-slate-600"
                    >
                      <ArrowLeft className="h-4 w-4 mr-1.5" />
                      {isHi ? "पीछे जाएं" : "Back"}
                    </Button>
                    <Button 
                      onClick={() => setStep(4)}
                      className="min-h-[44px] bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 shadow-md"
                    >
                      {isHi ? "ऑर्डर की समीक्षा करें →" : "Review Order Summary →"}
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 4: ORDER SUMMARY & CONFIRMATION */}
              {step === 4 && (
                <div className="max-w-2xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xl">
                  <div className="text-center pb-6 border-b border-slate-100">
                    <span className="text-xs uppercase font-bold tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                      {isHi ? "चरण 4: ऑर्डर विवरण" : "Step 4: Order Summary"}
                    </span>
                    <h2 className="mt-2 font-display text-2xl font-bold text-slate-900">
                      {isHi ? "मिट्टी जांच ऑर्डर एवं पिकअप पुष्टि" : "Soil Test Order & Pickup Confirmation"}
                    </h2>
                    <p className="mt-1 text-xs text-slate-500">
                      {isHi ? "कृपया अपने ऑर्डर और पिकअप विवरण की जांच करें" : "Review your package, pickup location, and scheduled slot"}
                    </p>
                  </div>

                  {/* Summary Details */}
                  <div className="py-6 space-y-4 text-sm">
                    <div className="flex justify-between items-center py-2 border-b border-slate-100">
                      <span className="text-slate-600">{isHi ? "चुना गया पैकेज:" : "Package:"}</span>
                      <span className="font-bold text-slate-900">{currentPkgObj.fullName}</span>
                    </div>

                    <div className="flex justify-between items-center py-2 border-b border-slate-100">
                      <span className="text-slate-600">{isHi ? "मिट्टी जांच शुल्क (Testing Fee):" : "Testing Fee:"}</span>
                      <span className="font-bold text-slate-900">{currentPkgObj.price}</span>
                    </div>

                    <div className="flex justify-between items-center py-2 border-b border-slate-100">
                      <span className="text-slate-600">{isHi ? "मिट्टी नमूना पिकअप (Sample Pickup):" : "Sample Pickup:"}</span>
                      <span className="font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full text-xs">
                        {isHi ? "मुफ़्त (FREE)" : "FREE"}
                      </span>
                    </div>

                    <div className="flex justify-between items-center py-3 bg-slate-50 px-4 rounded-xl font-bold text-base">
                      <span className="text-slate-800">{isHi ? "कुल देय राशि:" : "Total Payable:"}</span>
                      <span className="text-indigo-700 font-display text-xl">{currentPkgObj.price}</span>
                    </div>

                    <div className="pt-2 space-y-2 text-xs text-slate-600">
                      <div className="flex justify-between">
                        <span className="text-slate-500">{isHi ? "किसान का नाम:" : "Farmer:"}</span>
                        <span className="font-medium text-slate-800">{formData.farmerName} ({formData.mobileNumber})</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">{isHi ? "खसरा संख्या:" : "Khasra Number:"}</span>
                        <span className="font-medium text-slate-800">{formData.khasraNumber} ({formData.village}, {formData.district})</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">{isHi ? "पिकअप स्थान:" : "Pickup Location:"}</span>
                        <span className="font-medium text-slate-800">{formData.houseAddress}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">{isHi ? "पिकअप तारीख व समय:" : "Scheduled Slot:"}</span>
                        <span className="font-medium text-slate-800">{formData.preferredDate} · {formData.timeSlot}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">{isHi ? "शुरुआती स्थिति:" : "Initial Status:"}</span>
                        <span className="font-bold text-amber-700">{isHi ? "डेमो पिकअप अनुरोध (Demo Pickup Request)" : "Demo Pickup Request"}</span>
                      </div>
                    </div>

                    {/* Disclaimer Alert */}
                    <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200/80 text-xs text-amber-900 leading-snug">
                      <strong>{isHi ? "डेमो मोड सूचना:" : "Demo Mode Notice:"}</strong>{" "}
                      {isHi 
                        ? "यह ऑर्डर सिमुलेशन है। कोई वास्तविक पेमेंट गेटवे या फ़ील्ड एजेंट लागू नहीं है। पुष्टि करने पर यह ऑर्डर 'मेरी मिट्टी जांच' सूची में जुड़ जाएगा।"
                        : "This order is simulated for demonstration. No real financial debit occurs. Confirming adds this record to 'My Soil Tests'."}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <Button 
                      variant="ghost" 
                      onClick={() => setStep(3)}
                      className="min-h-[44px] text-slate-600"
                    >
                      <ArrowLeft className="h-4 w-4 mr-1.5" />
                      {isHi ? "पीछे जाएं" : "Back"}
                    </Button>
                    <Button 
                      onClick={handleConfirmOrder}
                      className="min-h-[44px] bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 shadow-md"
                    >
                      {isHi ? "पिकअप अनुरोध की पुष्टि करें" : "Confirm Pickup Request"}
                    </Button>
                  </div>
                </div>
              )}

              {/* STEP 5: SUCCESS & LIVE TRACKING */}
              {step === 5 && (
                <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/80 shadow-xl">
                  <div className="text-center pb-6 border-b border-slate-100">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mb-4 shadow-sm">
                      <CheckCircle2 className="h-8 w-8" />
                    </div>
                    <span className="text-xs uppercase font-bold tracking-wider text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                      {isHi ? "सफलतापूर्वक दर्ज" : "Request Placed Successfully"}
                    </span>
                    <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-slate-900">
                      {isHi ? "मिट्टी नमूना पिकअप अनुरोध स्वीकार हुआ" : "Soil Sample Pickup Request Confirmed"}
                    </h2>
                    <p className="mt-1 text-sm text-slate-600">
                      {isHi 
                        ? `ऑर्डर आईडी: ${orders[0]?.id || "ST-DEMO-001"} · पैकेज: ${currentPkgObj.fullName}`
                        : `Order ID: ${orders[0]?.id || "ST-DEMO-001"} · Package: ${currentPkgObj.fullName}`}
                    </p>
                  </div>

                  {/* 7-Stage Visual Timeline */}
                  <div className="py-8">
                    <h3 className="font-bold text-slate-900 text-sm mb-6 flex items-center gap-2">
                      <Layers className="h-4 w-4 text-indigo-600" />
                      {isHi ? "नमूना पिकअप एवं जांच स्थिति ट्रैकर (7 चरण):" : "Sample Pickup & Testing Journey Tracker (7 Stages):"}
                    </h3>

                    <div className="space-y-4">
                      {journeyStages.map((stage, i) => {
                        const isDone = i <= 3; // First 4 done or active
                        const isCurrent = i === 3; // Currently "Scheduled"
                        return (
                          <div key={i} className="flex items-start gap-3">
                            <div className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold shrink-0 mt-0.5 ${
                              isDone 
                                ? "bg-emerald-600 text-white" 
                                : isCurrent
                                ? "bg-indigo-600 text-white ring-4 ring-indigo-50"
                                : "bg-slate-100 text-slate-400 border border-slate-200"
                            }`}>
                              {isDone ? <Check className="h-3.5 w-3.5" /> : i + 1}
                            </div>
                            <div className="flex-1 pb-3 border-b border-slate-100 flex items-center justify-between">
                              <div>
                                <p className={`text-sm font-semibold ${isDone ? "text-slate-900" : "text-slate-400"}`}>
                                  {stage.title}
                                </p>
                                <p className="text-xs text-slate-500">{stage.sub}</p>
                              </div>
                              <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                                i === 0 || i === 1 || i === 2
                                  ? "bg-emerald-50 text-emerald-700"
                                  : i === 3
                                  ? "bg-indigo-50 text-indigo-700 animate-pulse"
                                  : "bg-slate-100 text-slate-400"
                              }`}>
                                {i < 3 
                                  ? (isHi ? "पूर्ण" : "Completed") 
                                  : i === 3 
                                  ? (isHi ? "डेमो पिकअप अनुरोध भेजा गया" : "Demo Pickup Requested") 
                                  : (isHi ? "लंबित" : "Upcoming")}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-4 flex-wrap">
                    <Button 
                      variant="outline"
                      onClick={() => {
                        setStep(1);
                        setActiveTab("orders");
                      }}
                      className="min-h-[44px] text-slate-700"
                    >
                      <ClipboardList className="h-4 w-4 mr-1.5" />
                      {isHi ? "मेरी मिट्टी जांच सूची देखें" : "View in My Soil Tests"}
                    </Button>

                    <Button 
                      onClick={() => {
                        setStep(1);
                        setActiveTab("book");
                      }}
                      className="min-h-[44px] bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
                    >
                      {isHi ? "नया परीक्षण बुक करें" : "Book Another Test"}
                    </Button>
                  </div>
                </div>
              )}
            </>
          ) : (
            /* TAB: MY SOIL TESTS */
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-display text-2xl font-bold text-slate-900">
                    {isHi ? "मेरी मिट्टी जांच एवं पिकअप स्थिति" : "My Soil Tests & Pickup Status"}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isHi ? "आपके द्वारा बुक किए गए मिट्टी परीक्षण और पिकअप स्थिति" : "Track sample collection, testing progress, and digital soil health cards."}
                  </p>
                </div>
                <Button 
                  onClick={() => { setActiveTab("book"); setStep(1); }}
                  size="sm"
                  className="bg-indigo-600 text-white font-semibold min-h-[40px]"
                >
                  + {isHi ? "नया टेस्ट बुक करें" : "Book New Test"}
                </Button>
              </div>

              {orders.length === 0 ? (
                <div className="bg-white rounded-3xl p-12 text-center border border-slate-200">
                  <FlaskConical className="h-12 w-12 text-slate-400 mx-auto mb-3" />
                  <h3 className="font-bold text-slate-800">{isHi ? "कोई परीक्षण रिकॉर्ड नहीं मिला" : "No soil tests yet"}</h3>
                  <p className="text-xs text-slate-500 mt-1">{isHi ? "मुफ़्त पिकअप के साथ पहला टेस्ट बुक करें" : "Book your first test with free sample pickup"}</p>
                </div>
              ) : (
                <div className="grid gap-4 md:grid-cols-2">
                  {orders.map((ord) => (
                    <div 
                      key={ord.id}
                      className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:border-indigo-300 transition-colors flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                          <div>
                            <span className="text-xs font-mono font-bold text-indigo-700">{ord.id}</span>
                            <h3 className="font-display text-base font-bold text-slate-900 mt-0.5">{ord.packageName}</h3>
                          </div>
                          <span className="text-lg font-black text-slate-900 font-display">{ord.fee}</span>
                        </div>

                        <div className="py-4 space-y-2 text-xs">
                          <div className="flex justify-between items-center">
                            <span className="text-slate-500">{isHi ? "पिकअप स्थिति:" : "Pickup Status:"}</span>
                            <span className="font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                              {ord.pickupStatus}
                            </span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-500">{isHi ? "नमूना स्थिति:" : "Sample Status:"}</span>
                            <span className="font-medium text-slate-700">{ord.sampleStatus}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-500">{isHi ? "डिजिटल रिपोर्ट:" : "Report Status:"}</span>
                            <span className="font-medium text-slate-500">{ord.reportStatus}</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-500">{isHi ? "पिकअप समय:" : "Scheduled Slot:"}</span>
                            <span className="font-medium text-slate-700">{ord.pickupDate} ({ord.timeSlot})</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-slate-500">{isHi ? "खेत/स्थान:" : "Location:"}</span>
                            <span className="font-medium text-slate-700">{ord.location}</span>
                          </div>
                        </div>
                      </div>

                      <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                          {isHi ? "मुफ़्त पिकअप शामिल" : "Free Pickup Included"}
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setActiveOrderDetail(ord)}
                          className="text-xs font-bold text-indigo-600 hover:text-indigo-800"
                        >
                          {isHi ? "विवरण देखें →" : "View Details →"}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Order Detail Modal */}
              {activeOrderDetail && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
                  <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl border border-slate-200">
                    <div className="flex items-center justify-between pb-4 border-b border-slate-100">
                      <div>
                        <span className="text-xs font-mono font-bold text-indigo-600">{activeOrderDetail.id}</span>
                        <h3 className="font-display text-lg font-bold text-slate-900">{activeOrderDetail.packageName}</h3>
                      </div>
                      <span className="text-lg font-bold text-slate-900">{activeOrderDetail.fee}</span>
                    </div>

                    <div className="py-5 space-y-3 text-xs text-slate-700">
                      <div className="flex justify-between">
                        <span className="text-slate-500">{isHi ? "पिकअप स्थिति:" : "Pickup Status:"}</span>
                        <span className="font-bold text-amber-700">{activeOrderDetail.pickupStatus}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">{isHi ? "नमूना पिकअप शुल्क:" : "Pickup Fee:"}</span>
                        <span className="font-bold text-emerald-700">{isHi ? "मुफ़्त (FREE)" : "FREE"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">{isHi ? "पिकअप तारीख:" : "Pickup Date:"}</span>
                        <span className="font-semibold">{activeOrderDetail.pickupDate} ({activeOrderDetail.timeSlot})</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">{isHi ? "खसरा संख्या:" : "Khasra Number:"}</span>
                        <span className="font-semibold">{activeOrderDetail.khasra}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">{isHi ? "स्थान:" : "Location:"}</span>
                        <span className="font-semibold">{activeOrderDetail.location}</span>
                      </div>
                      <div className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-slate-500 text-[11px] leading-relaxed">
                        {isHi 
                          ? "पायलट मोड: अधिकृत फील्ड एजेंट आपके निर्धारित स्लॉट पर खेत/स्थान से मिट्टी का नमूना एकत्र करेगा।" 
                          : "Pilot Mode: An authorized sample collection agent will arrive at your designated slot to collect the soil core."}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 flex justify-end">
                      <Button
                        onClick={() => setActiveOrderDetail(null)}
                        className="bg-slate-900 text-white text-xs font-semibold px-5"
                      >
                        {isHi ? "बंद करें" : "Close"}
                      </Button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
