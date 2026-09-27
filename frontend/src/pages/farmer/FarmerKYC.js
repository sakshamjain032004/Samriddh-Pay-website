import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import {
  ShieldCheck, ChevronLeft, CheckCircle2, FileText, Lock,
  AlertTriangle, Info, Eye, EyeOff, Smartphone, User, MapPin, Sprout
} from "lucide-react";

export default function FarmerKYC() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [activeStep, setActiveStep] = useState(3); // Demo: at documents step
  const [showDocNumbers, setShowDocNumbers] = useState(false);

  const kycSteps = [
    { num: 1, title: isHi ? "मोबाइल सत्यापन" : "Mobile Verification", status: "completed" },
    { num: 2, title: isHi ? "पहचान विवरण" : "Identity Details", status: "completed" },
    { num: 3, title: isHi ? "दस्तावेज व साक्ष्य" : "Documents Checklist", status: "current" },
    { num: 4, title: isHi ? "भूमि व खसरा विवरण" : "Land & Khasra", status: "completed" },
    { num: 5, title: isHi ? "कृषि प्रोफाइल" : "Agricultural Profile", status: "completed" },
    { num: 6, title: isHi ? "समीक्षा एवं सहमति" : "Review & Consent", status: "pending" },
  ];

  const documents = [
    {
      title: isHi ? "सरकारी पहचान पत्र (आधार कार्ड)" : "Government ID (Aadhaar Card)",
      maskedNumber: "XXXX-XXXX-8921",
      status: isHi ? "नमूना रिकॉर्ड (डेमो सत्यापन)" : "Sample Record (Demo Verification)",
      type: "MANDATORY",
      desc: isHi ? "पहचान एवं आवासीय सत्यापन हेतु (नमूना रिकॉर्ड)" : "For identity and residential baseline verification (Sample Record)"
    },
    {
      title: isHi ? "पैन कार्ड (PAN Card)" : "PAN Card (Where Applicable)",
      maskedNumber: "ABCDE****F",
      status: isHi ? "नमूना सत्यापन (डेमो)" : "Sample Verification (Demo)",
      type: "CONDITIONAL",
      desc: isHi ? "उच्च सीमा अथवा विनियमित लेंडर द्वारा आवश्यक होने पर" : "Required for higher credit limit evaluation"
    },
    {
      title: isHi ? "भू-अभिलेख (खतौनी / खसरा 248/1)" : "Land Record (Khatauni / Khasra 248/1)",
      maskedNumber: "UP-REV-2026-***104",
      status: isHi ? "नमूना रिकॉर्ड (डेमो)" : "Sample Record (Demo)",
      type: "MANDATORY",
      desc: isHi ? "कृषि भूमि स्वामित्व एवं जोत का डिजिटल साक्ष्य" : "Digital proof of operational landholding"
    },
    {
      title: isHi ? "फसल व जोत साक्ष्य" : "Crop & Cultivation Proof",
      maskedNumber: "CROP-RABI-2026",
      status: isHi ? "स्व-घोषणा (डेमो)" : "Self-declared (Demo)",
      type: "AGRICULTURAL",
      desc: isHi ? "वर्तमान में बोई गई गेंहू व सरसों फसल" : "Proof of active crop season"
    },
    {
      title: isHi ? "बैंक खाता साक्ष्य (कैंसिल चेक / पासबुक)" : "Bank Account Proof",
      maskedNumber: "••••••••4892 (State Bank of India)",
      status: isHi ? "नमूना सत्यापन (डेमो)" : "Sample Verification (Demo)",
      type: "CONDITIONAL",
      desc: isHi ? "प्रत्यक्ष लाभ या वाउचर मिलान हेतु" : "For direct input voucher settlement"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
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
                <ShieldCheck className="h-6 w-6 text-indigo-600" />
                {isHi ? "केवाईसी एवं डिजिटल पहचान (KYC 2.0)" : "KYC & Identity Verification 2.0"}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                {isHi ? "6-चरणीय सुरक्षित व गोपनीयता-अनुकूल सत्यापन" : "6-step secure, privacy-preserving KYC checklist"}
              </p>
            </div>
          </div>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 shrink-0">
            <CheckCircle2 className="h-4 w-4" />
            {isHi ? "डेमो सत्यापन" : "Demo Verification"}
          </span>
        </div>

        {/* Prominent Demo KYC Notice (Required by Fix #2) */}
        <div className="rounded-2xl border border-amber-300 bg-amber-50/90 p-5 text-xs text-amber-950 flex items-start gap-3 shadow-sm">
          <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="font-bold text-amber-950 text-sm">
              {isHi ? "महत्वपूर्ण केवाईसी प्रकटीकरण (Demo Verification Only):" : "Important KYC Notice:"}
            </p>
            <p className="leading-relaxed text-amber-900 font-medium">
              {isHi
                ? "यह केवल डेमो सत्यापन है। किसी सरकारी संस्था, बैंक, क्रेडिट ब्यूरो या तीसरे पक्ष द्वारा वास्तविक KYC सत्यापन नहीं किया गया है।"
                : "Demo verification only. No government, bank, credit bureau, or third-party KYC verification has been performed."}
            </p>
            <p className="leading-relaxed text-amber-900/80">
              {isHi
                ? "आवश्यक दस्तावेज क्रेडिट उत्पाद और संबंधित विनियमित लेंडिंग पार्टनर (बैंक/NBFC) के आधार पर भिन्न हो सकते हैं। समृद्ध पे किसी भी वास्तविक आधार या पैन संख्या को असुरक्षित रूप से स्टोर नहीं करता है।"
                : "Required documents may vary depending on the credit product and regulated lending partner. Sensitive document numbers are strictly masked and protected in compliance with privacy guidelines."}
            </p>
          </div>
        </div>

        {/* 6-Step Progress Bar */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <h3 className="text-base font-bold font-display text-slate-900">
            {isHi ? "केवाईसी प्रगति यात्रा (KYC Progress Journey)" : "KYC Progress Journey"}
          </h3>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
            {kycSteps.map((s) => (
              <div
                key={s.num}
                className={`p-3.5 rounded-2xl border text-center transition-all ${
                  s.status === "completed"
                    ? "border-emerald-200 bg-emerald-50/60 text-emerald-900"
                    : s.status === "current"
                    ? "border-indigo-600 bg-indigo-50/60 text-indigo-900 ring-2 ring-indigo-500/20"
                    : "border-slate-200 bg-slate-50 text-slate-400"
                }`}
              >
                <div className="mx-auto flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold mb-2 bg-white shadow-xs">
                  {s.status === "completed" ? "✓" : s.num}
                </div>
                <p className="text-xs font-semibold leading-tight">{s.title}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Document Checklist with Masking */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h3 className="text-lg font-bold font-display text-slate-900">
                {isHi ? "दस्तावेज चेकलिस्ट (सुरक्षित मास्क डेटा)" : "Document Checklist (Masked for Privacy)"}
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {isHi ? "गोपनीयता सुरक्षा के लिए संवेदनशील दस्तावेज नंबर हमेशा मास्क रहते हैं।" : "Sensitive numbers are masked to prevent privacy leakage."}
              </p>
            </div>

            <button
              onClick={() => setShowDocNumbers(!showDocNumbers)}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1.5 p-2 rounded-lg hover:bg-indigo-50"
            >
              {showDocNumbers ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              {showDocNumbers ? (isHi ? "मास्क छिपाएं" : "Mask Numbers") : (isHi ? "मास्क देखें" : "View Mask Format")}
            </button>
          </div>

          <div className="space-y-3">
            {documents.map((doc, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-slate-50/50 hover:bg-white transition"
              >
                <div className="flex items-start gap-3.5">
                  <div className="h-10 w-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0 mt-0.5">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-bold text-slate-900 text-sm">{doc.title}</h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        {doc.type}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">{doc.desc}</p>
                    <p className="text-xs font-mono font-bold text-slate-700 mt-1 flex items-center gap-1.5">
                      <Lock className="h-3 w-3 text-slate-400" />
                      {doc.maskedNumber}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 flex items-center gap-2">
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {doc.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Security & RBAC Callout */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex items-start gap-4">
          <Lock className="h-6 w-6 text-slate-400 shrink-0 mt-0.5" />
          <div className="text-xs text-slate-600 space-y-1">
            <h4 className="font-bold text-slate-900 text-sm">
              {isHi ? "डेटा सुरक्षा एवं निजता सुरक्षा (Data Security Standard)" : "Data Security & Privacy Compliance"}
            </h4>
            <p className="leading-relaxed">
              {isHi
                ? "समृद्ध पे डिजिटल व्यक्तिगत डेटा संरक्षण (DPDP) दिशानिर्देशों का पालन करता है। कोई भी दस्तावेज बाहरी अनाधिकृत व्यापारियों अथवा तीसरे पक्ष के साथ साझा नहीं किया जाता।"
                : "Samriddh Pay adheres to digital personal data protection principles. User KYC records are never exposed across roles or commercial third parties."}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
