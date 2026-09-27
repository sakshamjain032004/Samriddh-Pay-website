import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  FileText, Plus, ChevronLeft, CheckCircle2, Clock,
  AlertCircle, Info, RefreshCw, Send, Check
} from "lucide-react";

export default function FarmerApplications() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [apps, setApps] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showWizard, setShowWizard] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  // 8-step wizard form state
  const [wizardData, setWizardData] = useState({
    farmer_name: "Ramesh Kumar",
    mobile: "9000000001",
    village: "Rampur Grant",
    khasra_number: "248/1",
    land_area: 2.5,
    crop_name: "Wheat (गेंहू)",
    requested_need: "Fertilizer & Certified Seed Package (Rabi)",
    soil_tested: "Yes - Advanced Package (Demo)",
    indicative_amount: 85000,
    notes: "Seasonal input voucher request for upcoming sowing"
  });

  const loadApps = async () => {
    setLoading(true);
    try {
      const res = await api.get("/farmer/applications");
      if (res.data?.applications) {
        setApps(res.data.applications);
      }
    } catch {
      setApps([
        {
          id: "APP-SP-001",
          requested_need: "Fertilizers & Seeds Package (Wheat Rabi)",
          crop_name: "Wheat (2.5 Acres)",
          land_area: 2.5,
          indicative_amount: 85000.0,
          status: "Under Review",
          notes: "Demo pilot request for seasonal agri inputs voucher",
          is_demo: true,
          created_at: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadApps();
  }, []);

  const handleStepSubmit = async () => {
    if (currentStep < 8) {
      setCurrentStep(prev => prev + 1);
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post("/farmer/applications", {
        requested_need: wizardData.requested_need,
        crop_name: wizardData.crop_name,
        land_area: parseFloat(wizardData.land_area) || 2.5,
        indicative_amount: parseFloat(wizardData.indicative_amount) || 85000,
        notes: wizardData.notes
      });
      if (res.data?.application) {
        setApps(prev => [res.data.application, ...prev]);
      }
      toast.success(isHi ? "अनुरोध सफलतापूर्वक जमा किया गया (यह लोन स्वीकृति नहीं है)" : "Request submitted (Not a loan approval)");
      setShowWizard(false);
      setCurrentStep(1);
    } catch {
      const mockApp = {
        id: "APP-SP-" + Math.floor(Math.random() * 100000),
        ...wizardData,
        status: "Submitted",
        is_demo: true,
        created_at: new Date().toISOString()
      };
      setApps(prev => [mockApp, ...prev]);
      toast.success(isHi ? "पायलट अनुरोध दर्ज किया गया (डेमो)" : "Pilot request submitted (Demo)");
      setShowWizard(false);
      setCurrentStep(1);
    } finally {
      setSubmitting(false);
    }
  };

  const stepsList = [
    { num: 1, title: isHi ? "किसान प्रोफ़ाइल" : "Farmer Profile" },
    { num: 2, title: isHi ? "भूमि विवरण" : "Land Details" },
    { num: 3, title: isHi ? "फसल विवरण" : "Crop Details" },
    { num: 4, title: isHi ? "कृषि आवश्यकता" : "Farm Need" },
    { num: 5, title: isHi ? "मृदा स्वास्थ्य" : "Soil Health" },
    { num: 6, title: isHi ? "संकेतात्मक पात्रता" : "Eligibility" },
    { num: 7, title: isHi ? "समीक्षा व सहमति" : "Review" },
    { num: 8, title: isHi ? "अनुरोध जमा करें" : "Submit Request" },
  ];

  const getStatusBadge = (status) => {
    switch (status) {
      case "Draft":
      case "DRAFT":
        return { color: "bg-slate-100 text-slate-700 border-slate-200", label: isHi ? "ड्राफ्ट (Draft)" : "Draft" };
      case "Submitted":
      case "SUBMITTED":
        return { color: "bg-blue-50 text-blue-700 border-blue-200", label: isHi ? "अनुरोध जमा (Submitted)" : "Submitted" };
      case "Under Review":
      case "UNDER_REVIEW":
        return { color: "bg-amber-50 text-amber-700 border-amber-200", label: isHi ? "समीक्षाधीन (Under Review)" : "Under Review (Pilot)" };
      case "Additional Information Required":
        return { color: "bg-orange-50 text-orange-700 border-orange-200", label: isHi ? "अतिरिक्त जानकारी आवश्यक" : "Info Required" };
      case "Indicative Eligibility Available":
      case "INDICATIVE_ASSESSMENT":
      case "OFFER_GENERATED":
        return { color: "bg-indigo-50 text-indigo-700 border-indigo-200", label: isHi ? "सांकेतिक मूल्यांकन उपलब्ध" : "Indicative Assessment Available" };
      case "Partner Review":
      case "PARTNER_REVIEW":
        return { color: "bg-purple-50 text-purple-700 border-purple-200", label: isHi ? "साझेदार समीक्षा (नियोजित)" : "Partner Review (Planned)" };
      case "Decision Pending":
      case "DECISION_PENDING":
        return { color: "bg-slate-100 text-slate-700 border-slate-200", label: isHi ? "निर्णय प्रतीक्षारत (पायलट)" : "Decision Pending (Pilot)" };
      case "MERCHANT_LINKED":
        return { color: "bg-purple-50 text-purple-700 border-purple-200", label: isHi ? "नियोजित व्यापारी मिलान (पायलट)" : "Planned Merchant Matching (Pilot)" };
      case "Completed":
      case "COMPLETED":
      case "FULFILLED":
        return { color: "bg-emerald-50 text-emerald-700 border-emerald-200", label: isHi ? "पूर्ण (डेमो रिकॉर्ड)" : "Completed (Demo Record)" };
      default:
        return { color: "bg-slate-100 text-slate-700 border-slate-200", label: status };
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto space-y-6">
        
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
                <FileText className="h-6 w-6 text-indigo-600" />
                {isHi ? "आवेदन एवं अनुरोध ट्रैकिंग" : "Applications & Request Tracking"}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                {isHi ? "8-चरणीय संरचित मौसमी इनपुट पायलट अनुरोध यात्रा" : "8-step structured seasonal input pilot application journey"}
              </p>
            </div>
          </div>

          <Button
            onClick={() => {
              setShowWizard(true);
              setCurrentStep(1);
            }}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-sm"
          >
            <Plus className="h-4 w-4 mr-1.5" />
            {isHi ? "नया आवेदन अनुरोध दर्ज करें" : "Start New Application"}
          </Button>
        </div>

        {/* Regulatory Disclosure Banner */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-700 flex items-start gap-3 shadow-sm">
          <Info className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold text-slate-900">
              {isHi ? "पायलट आवेदन स्थिति सूचना (Non-Lending Demonstration):" : "Pilot Application Notice:"}
            </p>
            <p className="leading-relaxed text-slate-600">
              {isHi
                ? "यहाँ जमा किया गया आवेदन एक मौसमी मांग व डिजिटल क्रेडिट मूल्यांकन अनुरोध है। समृद्ध पे स्वयं कोई ऋण स्वीकृत या वितरित नहीं करता। अंतिम निर्णय विनियमित वित्तीय संस्थान (बैंक/NBFC) के अधिकार क्षेत्र में है।"
                : "Applications submitted here represent seasonal input voucher requests and indicative assessments. Samriddh Pay does not disburse loans. Formal credit decisioning is governed by regulated lending partners."}
            </p>
          </div>
        </div>

        {/* Applications List */}
        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500">
            <RefreshCw className="h-6 w-6 animate-spin mx-auto text-indigo-600 mb-2" />
            {isHi ? "आवेदन लोड हो रहे हैं..." : "Loading applications..."}
          </div>
        ) : apps.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <FileText className="h-12 w-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-bold text-slate-800 text-base">{isHi ? "कोई आवेदन लंबित नहीं है" : "No applications submitted yet"}</h3>
            <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
              {isHi ? "8-चरणीय संरचित यात्रा के माध्यम से मौसमी इनपुट वाउचर अनुरोध जमा करें।" : "Submit your structured seasonal input request through the 8-step journey."}
            </p>
            <Button
              onClick={() => {
                setShowWizard(true);
                setCurrentStep(1);
              }}
              className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white text-sm"
            >
              <Plus className="h-4 w-4 mr-1.5" /> {isHi ? "आवेदन शुरू करें" : "Start Application"}
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            {apps.map((app) => {
              const badge = getStatusBadge(app.status);
              return (
                <div
                  key={app.id}
                  className="bg-white rounded-2xl border border-slate-200/90 p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono font-bold text-slate-500">{app.id}</span>
                        {app.is_demo && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                            {isHi ? "नमूना रिकॉर्ड (डेमो)" : "Sample Record (Demo)"}
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-bold font-display text-slate-900 mt-1">
                        {app.requested_need}
                      </h3>
                      <p className="text-xs text-slate-500">
                        {isHi ? "फसल" : "Crop"}: {app.crop_name} • {app.land_area} {isHi ? "एकड़" : "Acres"}
                      </p>
                    </div>

                    <div className="text-right sm:text-right flex sm:flex-col items-center sm:items-end justify-between">
                      <span className={`text-xs font-bold px-3 py-1 rounded-full border ${badge.color}`}>
                        {badge.label}
                      </span>
                      <span className="text-xs text-slate-400 mt-1 block">
                        {(app.created_at || "").slice(0, 10)}
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 text-xs">
                    <div>
                      <span className="text-slate-500 block">{isHi ? "संकेतात्मक राशि" : "Indicative Amount"}:</span>
                      <span className="font-bold text-slate-900 text-sm">
                        ₹{Number(app.indicative_amount || 85000).toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">{isHi ? "सत्यापन स्तर" : "Stage"}:</span>
                      <span className="font-semibold text-slate-800">
                        {isHi ? "पायलट मूल्यांकन" : "Pilot Evaluation"}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">{isHi ? "वाउचर प्रकार" : "Voucher Type"}:</span>
                      <span className="font-semibold text-slate-800">
                        {isHi ? "बंद-लूप कृषि इनपुट" : "Closed-loop Agri Input"}
                      </span>
                    </div>
                    <div>
                      <span className="text-slate-500 block">{isHi ? "भागीदार स्थिति" : "Partner Review"}:</span>
                      <span className="font-semibold text-slate-800">
                        {isHi ? "समीक्षाधीन (पायलट)" : "Pending Review"}
                      </span>
                    </div>
                  </div>

                  {app.notes && (
                    <p className="text-xs text-slate-600 bg-slate-50 p-3 rounded-xl border border-slate-100">
                      <strong>{isHi ? "टिप्पणी" : "Note"}:</strong> {app.notes}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* 8-Step Structured Application Wizard Modal */}
        {showWizard && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4 border-b border-slate-100 pb-3">
                <div>
                  <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                    {isHi ? `चरण ${currentStep} / 8` : `Step ${currentStep} of 8`}
                  </span>
                  <h3 className="text-lg font-bold font-display text-slate-900">
                    {stepsList[currentStep - 1].title}
                  </h3>
                </div>
                <button
                  onClick={() => setShowWizard(false)}
                  className="text-slate-400 hover:text-slate-600 text-lg font-bold p-1"
                >
                  ✕
                </button>
              </div>

              {/* Progress Dots */}
              <div className="grid grid-cols-8 gap-1.5 mb-6">
                {stepsList.map(s => (
                  <div
                    key={s.num}
                    className={`h-1.5 rounded-full transition-all ${
                      s.num <= currentStep ? "bg-indigo-600" : "bg-slate-200"
                    }`}
                  />
                ))}
              </div>

              {/* Step Content */}
              <div className="space-y-4 text-xs sm:text-sm py-2">
                {currentStep === 1 && (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-500">
                      {isHi ? "अपनी मूल किसान प्रोफ़ाइल की पुष्टि करें।" : "Verify your baseline farmer profile information."}
                    </p>
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                      <p><strong>{isHi ? "किसान का नाम" : "Farmer Name"}:</strong> {wizardData.farmer_name}</p>
                      <p><strong>{isHi ? "मोबाइल" : "Mobile"}:</strong> {wizardData.mobile}</p>
                      <p><strong>{isHi ? "गाँव / क्षेत्र" : "Village / Area"}:</strong> {wizardData.village}</p>
                    </div>
                  </div>
                )}

                {currentStep === 2 && (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-500">
                      {isHi ? "संबद्ध कृषि भूमि व खसरा संख्या की पुष्टि करें।" : "Confirm your agricultural land parcel & Khasra number."}
                    </p>
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2">
                      <p><strong>{isHi ? "खसरा संख्या" : "Khasra Number"}:</strong> {wizardData.khasra_number}</p>
                      <p><strong>{isHi ? "रकबा" : "Land Area"}:</strong> {wizardData.land_area} {isHi ? "एकड़" : "Acres"}</p>
                      <p><strong>{isHi ? "स्वामित्व" : "Ownership"}:</strong> Owned (स्वयं का)</p>
                    </div>
                  </div>
                )}

                {currentStep === 3 && (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-500">
                      {isHi ? "आगामी रबी/खरीफ सत्र के लिए लक्षित फसल चुनें।" : "Select your target crop for the upcoming season."}
                    </p>
                    <input
                      type="text"
                      value={wizardData.crop_name}
                      onChange={(e) => setWizardData(prev => ({ ...prev, crop_name: e.target.value }))}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800"
                    />
                  </div>
                )}

                {currentStep === 4 && (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-500">
                      {isHi ? "आवश्यक इनपुट/सामग्री विवरण दर्ज करें।" : "Enter your required seasonal agricultural inputs."}
                    </p>
                    <input
                      type="text"
                      value={wizardData.requested_need}
                      onChange={(e) => setWizardData(prev => ({ ...prev, requested_need: e.target.value }))}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-800 font-medium"
                    />
                  </div>
                )}

                {currentStep === 5 && (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-500">
                      {isHi ? "मुफ़्त मिट्टी नमूना पिकअप। पिकअप की उपलब्धता सेवा क्षेत्र और पायलट संचालन पर निर्भर करती है।" : "Free Soil Sample Pickup. Pickup availability depends on the service area and pilot operations."}
                    </p>
                    <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200 text-emerald-950 space-y-1">
                      <p className="font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                        {isHi ? "सॉयल रिपोर्ट स्थिति: एडवांस्ड पैकेज (डेमो समर्थित)" : "Status: Advanced Package (Demo Supported)"}
                      </p>
                      <p className="text-xs text-emerald-900/80">
                        {isHi ? "अनुशंसित NPK अनुपात खाद मांग में स्वचालित रूप से मैप है।" : "Recommended NPK ratios are factored into input vouchers."}
                      </p>
                    </div>
                  </div>
                )}

                {currentStep === 6 && (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-500">
                      {isHi ? "संकेतात्मक मौसमी सीमा समीक्षा।" : "Review your deterministic indicative seasonal assessment."}
                    </p>
                    <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-200 text-indigo-950 space-y-2">
                      <span className="text-xs font-semibold text-indigo-700">{isHi ? "संकेतात्मक सीमा:" : "Indicative Amount:"}</span>
                      <h4 className="text-3xl font-extrabold font-display">₹{wizardData.indicative_amount.toLocaleString("en-IN")}</h4>
                      <p className="text-xs text-indigo-900/80">
                        {isHi ? "यह कोई लोन स्वीकृति नहीं है। यह गैर-बाध्यकारी संकेतात्मक मूल्यांकन है।" : "Non-binding assessment. Subject to regulated partner review."}
                      </p>
                    </div>
                  </div>
                )}

                {currentStep === 7 && (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-500">
                      {isHi ? "अनुरोध सारांश की समीक्षा करें और सहमति दें।" : "Review application summary and consent."}
                    </p>
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2 text-xs">
                      <div className="flex justify-between border-b border-slate-200 pb-1.5">
                        <span className="text-slate-500">{isHi ? "किसान" : "Farmer"}:</span>
                        <span className="font-semibold text-slate-900">{wizardData.farmer_name}</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-200 pb-1.5">
                        <span className="text-slate-500">{isHi ? "खसरा" : "Khasra"}:</span>
                        <span className="font-semibold text-slate-900">{wizardData.khasra_number} ({wizardData.land_area} Acres)</span>
                      </div>
                      <div className="flex justify-between border-b border-slate-200 pb-1.5">
                        <span className="text-slate-500">{isHi ? "मांग" : "Requirement"}:</span>
                        <span className="font-semibold text-slate-900">{wizardData.requested_need}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-500">{isHi ? "संकेतात्मक राशि" : "Indicative Value"}:</span>
                        <span className="font-bold text-indigo-700">₹{wizardData.indicative_amount.toLocaleString("en-IN")}</span>
                      </div>
                    </div>
                  </div>
                )}

                {currentStep === 8 && (
                  <div className="space-y-3">
                    <p className="text-xs text-slate-500">
                      {isHi ? "अंतिम घोषणा एवं पायलट अनुरोध जमा करना।" : "Final declaration & request submission."}
                    </p>
                    <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 space-y-2">
                      <p className="font-bold">
                        {isHi ? "घोषणा (Declaration):" : "Declaration:"}
                      </p>
                      <p className="leading-relaxed">
                        {isHi
                          ? "मैं पुष्टि करता हूँ कि प्रदान की गई जानकारी सही है। मैं समझता हूँ कि यह एक पायलट मांग अनुरोध है और यह किसी भी प्रकार का स्वीकृत ऋण नहीं है।"
                          : "I confirm the submitted details are correct. I understand this is a demand request and not a loan sanction."}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Wizard Actions */}
              <div className="pt-4 flex items-center justify-between gap-3 border-t border-slate-100">
                {currentStep > 1 ? (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setCurrentStep(prev => prev - 1)}
                    className="border-slate-200 text-slate-700"
                  >
                    {isHi ? "← पिछला" : "← Previous"}
                  </Button>
                ) : <div />}

                <Button
                  type="button"
                  onClick={handleStepSubmit}
                  disabled={submitting}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold"
                >
                  {currentStep === 8 
                    ? (submitting ? (isHi ? "जमा हो रहा है..." : "Submitting...") : (isHi ? "अनुरोध जमा करें ✓" : "Submit Request ✓"))
                    : (isHi ? "अगला चरण →" : "Next Step →")}
                </Button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
