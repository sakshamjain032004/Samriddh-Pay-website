import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import {
  Calculator, ChevronLeft, ShieldAlert, CheckCircle2, AlertTriangle,
  Info, ArrowRight, FileCheck, Layers, Sprout, MapPin, FlaskConical, ShoppingCart
} from "lucide-react";

export default function FarmerEligibility() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  useEffect(() => {
    async function fetchEligibility() {
      try {
        const res = await api.get("/farmer/eligibility");
        if (res.data) {
          setData(res.data);
        }
      } catch {
        setData({
          status: isHi ? "संकेतात्मक मूल्यांकन उपलब्ध" : "Indicative assessment available",
          indicative_amount: 97500,
          indicative_amount_display: "₹97,500",
          assessment_type: "Deterministic Demo Assessment (Non-binding)",
          profile_completeness_factors: [
            {
              title: isHi ? "भूमि प्रोफाइल (खसरा 248/1)" : "Land Profile (Khasra 248/1)",
              status: "Completed",
              impact: "High Positive",
              detail: isHi ? "2.5 एकड़ कृषि भूमि व खसरा संख्या 248/1 दर्ज।" : "2.5 Acre cultivated area with Khasra 248/1 recorded."
            },
            {
              title: isHi ? "फसल विविधीकरण (गेंहू व सरसों)" : "Crop Portfolio (Wheat & Mustard)",
              status: "Completed",
              impact: "Positive",
              detail: isHi ? "2 मौसमी फसलें (रबी सीजन) सक्रिय दर्ज।" : "2 seasonal crops recorded for upcoming harvest."
            },
            {
              title: isHi ? "मृदा स्वास्थ्य स्थिति" : "Soil Health Assessment",
              status: "Active Demo",
              impact: "Positive",
              detail: isHi ? "मुफ़्त मिट्टी नमूना पिकअप। पिकअप की उपलब्धता सेवा क्षेत्र और पायलट संचालन पर निर्भर करती है।" : "Free Soil Sample Pickup. Pickup availability depends on the service area and pilot operations."
            },
            {
              title: isHi ? "मौसमी कृषि इनपुट मांग" : "Seasonal Farm Requirement",
              status: "Active",
              impact: "Direct Input Match",
              detail: isHi ? "खाद एवं बीज मांग वाउचर मैपिंग उपलब्ध (नमूना रिकॉर्ड)।" : "Fertilizer & seed demand mapped to indicative voucher (Sample Record)."
            }
          ],
          disclaimer: "This is a demo/indicative assessment based on sample platform rules. It is not a loan approval, sanction, credit guarantee, or commitment to provide financing. Final credit decisions, if applicable, depend on the applicable regulated lending partner, product criteria, document verification and underwriting process.",
          disclaimer_hi: "यह नमूना प्लेटफ़ॉर्म नियमों पर आधारित एक डेमो/सांकेतिक मूल्यांकन है। यह कोई ऋण स्वीकृति, मंज़ूरी, क्रेडिट गारंटी या वित्तपोषण प्रदान करने की प्रतिबद्धता नहीं है। अंतिम ऋण निर्णय, यदि लागू हो, संबंधित विनियमित ऋण भागीदार (बैंक/NBFC), उत्पाद मानदंडों, दस्तावेज़ सत्यापन और अंडरराइटिंग प्रक्रिया पर निर्भर करते हैं।"
        });
      } finally {
        setLoading(false);
      }
    }
    fetchEligibility();
  }, [isHi]);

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
                <Calculator className="h-6 w-6 text-indigo-600" />
                {isHi ? "सांकेतिक मौसमी इनपुट मूल्यांकन (Demo Assessment)" : "Demo Indicative Input Assessment"}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                {isHi ? "नमूना प्लेटफ़ॉर्म नियमों पर आधारित पारदर्शी गैर-बाध्यकारी मूल्यांकन" : "Transparent, non-binding demo assessment based on sample platform rules"}
              </p>
            </div>
          </div>
        </div>

        {/* Regulatory & Non-Binding Notice */}
        <div className="rounded-2xl border border-amber-300 bg-amber-50/90 p-5 text-xs text-amber-950 flex items-start gap-3 shadow-sm">
          <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
          <div className="space-y-1.5">
            <p className="font-bold text-amber-950 text-sm">
              {isHi ? "महत्वपूर्ण प्रकटीकरण (Demo Indicative Notice):" : "Important Assessment Disclosure:"}
            </p>
            <p className="leading-relaxed text-amber-900 font-medium">
              {isHi
                ? "यह नमूना प्लेटफ़ॉर्म नियमों पर आधारित एक डेमो/सांकेतिक मूल्यांकन है। यह कोई ऋण स्वीकृति, मंज़ूरी, क्रेडिट गारंटी या वित्तपोषण प्रदान करने की प्रतिबद्धता नहीं है।"
                : "This is a demo/indicative assessment based on sample platform rules. It is not a loan approval, sanction, credit guarantee, or commitment to provide financing."}
            </p>
            <p className="leading-relaxed text-amber-900/90">
              {isHi
                ? "अंतिम ऋण निर्णय, यदि लागू हो, संबंधित विनियमित ऋण भागीदार (बैंक/NBFC), उत्पाद मानदंडों, दस्तावेज़ सत्यापन और अंडरराइटिंग प्रक्रिया पर निर्भर करते हैं।"
                : "Final credit decisions, if applicable, depend on the applicable regulated lending partner, product criteria, document verification and underwriting process."}
            </p>
          </div>
        </div>

        {/* Indicative Assessment Banner Card */}
        <div className="rounded-3xl bg-gradient-to-br from-indigo-900 via-indigo-800 to-slate-900 text-white p-8 shadow-xl relative overflow-hidden">
          <div className="absolute right-0 top-0 h-64 w-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-indigo-200 border border-white/10 mb-3">
                <FileCheck className="h-3.5 w-3.5 text-emerald-400" />
                {isHi ? "डेमो मूल्यांकन: गैर-बाध्यकारी" : "Status: Demo Indicative Assessment (Non-binding)"}
              </span>
              <p className="text-sm text-indigo-200 font-medium">
                {isHi ? "सांकेतिक मौसमी इनपुट मूल्यांकन (अनुमानित सीमा):" : "Indicative Seasonal Input Assessment (Estimate):"}
              </p>
              <h2 className="text-4xl sm:text-5xl font-extrabold font-display tracking-tight text-white mt-1">
                {data?.indicative_amount_display || "₹97,500"}
              </h2>
              <p className="text-xs text-indigo-200/80 mt-2 max-w-md leading-relaxed">
                {isHi 
                  ? "यह राशि आपकी 2.5 एकड़ भूमि और रबी फसल इनपुट आवश्यकताओं के आधार पर नमूना नियमों द्वारा आकलित की गई है। यह ऋण स्वीकृति नहीं है।"
                  : "Assessed based on 2.5 acre sample landholding and seasonal input rules. Not a credit approval or loan sanction."}
              </p>
            </div>

            <div className="flex flex-col gap-3 shrink-0">
              <Button
                onClick={() => navigate("/farmer/applications")}
                className="bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-bold px-6 py-5 text-sm rounded-xl shadow-lg"
              >
                {isHi ? "पायलट अनुरोध जमा करें →" : "Submit Pilot Request →"}
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/farmer/farm-needs")}
                className="border-white/20 text-white hover:bg-white/10 text-xs"
              >
                {isHi ? "इनपुट आवश्यकताएं संशोधित करें" : "Update Farm Inputs"}
              </Button>
            </div>
          </div>
        </div>

        {/* Factor Breakdown Explanation */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-bold font-display text-slate-900">
              {isHi ? "मूल्यांकन के पारदर्शी आधार (Transparent Breakdown)" : "How This Indicative Value Was Assessed"}
            </h3>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {isHi 
                ? "आपका मूल्यांकन पारदर्शी कारकों पर आधारित है जिसमें कोई अप्रमाणित या गुप्त गणना नहीं है।"
                : "A deterministic breakdown of data factors contributing to your indicative assessment."}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {data?.profile_completeness_factors?.map((factor, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-100 bg-slate-50/70 p-5 space-y-2 hover:border-indigo-100 transition"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 text-sm">{factor.title}</h4>
                  <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    {factor.impact}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {factor.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Strict Compliance Anti-Guarantee Callout */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex items-start gap-4">
          <ShieldAlert className="h-6 w-6 text-slate-400 shrink-0 mt-0.5" />
          <div className="text-xs text-slate-600 space-y-1">
            <h4 className="font-bold text-slate-900 text-sm">
              {isHi ? "पारदर्शिता एवं गैर-ऋणदाता प्रकटीकरण" : "Non-Lender & Zero False Claims Disclosure"}
            </h4>
            <p className="leading-relaxed">
              {isHi
                ? "समृद्ध पे (Samriddh Pay) कोई बैंक या एनबीएफसी नहीं है और स्वयं ऋण स्वीकृत या वितरित नहीं करता है। सभी औपचारिक क्रेडिट निर्णय पूरी तरह से संबंधित विनियमित ऋणदाता साझेदारों के विवेकाधिकार, केवाईसी और औपचारिक अंडरराइटिंग प्रक्रिया पर निर्भर करते हैं।"
                : "Samriddh Pay is a digital technology platform and not a bank or NBFC. Samriddh Pay does not approve or disburse credit. Final credit decisions rest exclusively with regulated lending partners subject to document verification and underwriting."}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
