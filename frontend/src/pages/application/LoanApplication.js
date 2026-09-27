import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PageShell } from "@/components/PageShell";
import { Button } from "@/components/ui/button";
import { CheckCircle2, ChevronRight, Activity, ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function LoanApplication() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => { window.scrollTo(0, 0); }, [step]);

  const nextStep = () => setStep(s => Math.min(6, s + 1));
  const prevStep = () => setStep(s => Math.max(1, s - 1));

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setStep(6);
    }, 1800);
  };

  const steps = lang === "hi" ? [
    "व्यक्तिगत विवरण",
    "कृषि / व्यापार",
    "क्रेडिट जरूरत",
    "दस्तावेज़ (KYC)",
    "समीक्षा व सबमिट"
  ] : [
    "Personal Details",
    "Agricultural / Business",
    "Loan Requirement",
    "Documents (KYC)",
    "Review & Submit"
  ];

  return (
    <PageShell>
      <div className="min-h-screen bg-slate-50 pt-28 pb-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          
          <div className="mb-6">
            <button onClick={() => navigate(-1)} className="inline-flex items-center text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">
              <ArrowLeft className="mr-1 h-4 w-4" /> {lang === "hi" ? "पीछे जाएं" : "Back"}
            </button>
          </div>

          <div className="text-center mb-8">
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {lang === "hi" ? "डिजिटल क्रेडिट मूल्यांकन सिमुलेशन" : "Indicative Credit Assessment"}
            </h1>
            <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700 border border-indigo-100">
              <Activity className="h-3.5 w-3.5 text-indigo-600" /> {lang === "hi" ? "डेमो मूल्यांकन मोड" : "DEMO SIMULATION"}
            </div>
            <div className="mt-3 mx-auto max-w-xl rounded-xl bg-amber-50/90 border border-amber-200/80 px-3.5 py-2 text-xs text-amber-900 leading-snug">
              {lang === "hi"
                ? "डेमो मोड: यह अनुभव प्रदर्शन डेटा का उपयोग करता है। यह वास्तविक क्रेडिट निर्णय, ऋण स्वीकृति, ऋण वितरण या वित्तीय लेनदेन का प्रतिनिधित्व नहीं करता।"
                : "Demo Mode: This experience uses demonstration data and does not represent a live credit decision, loan approval, disbursement, or financial transaction."}
            </div>
          </div>

          {/* Progress Indicator */}
          {step < 6 && (
            <div className="mb-10">
              <div className="flex items-center justify-between relative">
                <div className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 bg-slate-200 -z-10" />
                <div className="absolute left-0 top-1/2 h-0.5 -translate-y-1/2 bg-indigo-600 -z-10 transition-all duration-500" style={{ width: `${((step - 1) / (steps.length - 1)) * 100}%` }} />
                
                {steps.map((label, i) => (
                  <div key={i} className="flex flex-col items-center">
                    <div className={`flex h-8 w-8 items-center justify-center rounded-full border-2 transition-colors duration-300 ${
                      step > i + 1 ? "bg-indigo-600 border-indigo-600 text-white" :
                      step === i + 1 ? "bg-white border-indigo-600 text-indigo-600 shadow-sm" :
                      "bg-white border-slate-300 text-slate-400"
                    }`}>
                      {step > i + 1 ? <CheckCircle2 className="h-5 w-5" /> : <span className="text-xs font-bold">{i + 1}</span>}
                    </div>
                    <span className="absolute mt-10 hidden text-[11px] font-semibold text-slate-600 sm:block whitespace-nowrap">{label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Form Area */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 soft-shadow-lg relative overflow-hidden mt-12 sm:mt-8">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.form key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-5">
                    {lang === "hi" ? "व्यक्तिगत जानकारी" : "Personal Details"}
                  </h2>
                  <div className="grid gap-4.5 sm:grid-cols-2">
                    <div className="col-span-2">
                      <label className="text-xs sm:text-sm font-semibold text-slate-700">{lang === "hi" ? "पूरा नाम" : "Full Name"}</label>
                      <input type="text" defaultValue="रमेश कुमार" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600" />
                    </div>
                    <div>
                      <label className="text-xs sm:text-sm font-semibold text-slate-700">{lang === "hi" ? "मोबाइल नंबर" : "Mobile Number"}</label>
                      <input type="tel" defaultValue="9876543210" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600" />
                    </div>
                    <div>
                      <label className="text-xs sm:text-sm font-semibold text-slate-700">{lang === "hi" ? "जन्म तिथि" : "Date of Birth"}</label>
                      <input type="date" defaultValue="1982-06-15" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600" />
                    </div>
                  </div>
                  <div className="mt-7 flex justify-end">
                    <Button type="button" onClick={nextStep} className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold h-11 px-6">
                      {lang === "hi" ? "आगे बढ़ें" : "Continue"} <ChevronRight className="ml-1.5 h-4 w-4" />
                    </Button>
                  </div>
                </motion.form>
              )}

              {step === 2 && (
                <motion.form key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-5">
                    {lang === "hi" ? "कृषि एवं आजीविका विवरण" : "Agricultural / Business Details"}
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs sm:text-sm font-semibold text-slate-700">{lang === "hi" ? "मुख्य व्यवसाय / गतिविधि" : "Primary Activity"}</label>
                      <select className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600">
                        <option>{lang === "hi" ? "खेती (फसल उत्पादन)" : "Farming (Crop cultivation)"}</option>
                        <option>{lang === "hi" ? "डेयरी / पशुपालन" : "Dairy / Livestock"}</option>
                        <option>{lang === "hi" ? "कृषि सेवा केंद्र / खाद-बीज दुकान" : "Agri-Retail / Merchant"}</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs sm:text-sm font-semibold text-slate-700">{lang === "hi" ? "वार्षिक अनुमानित आय (₹)" : "Estimated Annual Income (₹)"}</label>
                      <input type="number" defaultValue="450000" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 font-mono" />
                    </div>
                  </div>
                  <div className="mt-7 flex justify-between">
                    <Button type="button" variant="outline" onClick={prevStep} className="h-11">{lang === "hi" ? "पीछे" : "Back"}</Button>
                    <Button type="button" onClick={nextStep} className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold h-11 px-6">
                      {lang === "hi" ? "आगे बढ़ें" : "Continue"} <ChevronRight className="ml-1.5 h-4 w-4" />
                    </Button>
                  </div>
                </motion.form>
              )}

              {step === 3 && (
                <motion.form key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-5">
                    {lang === "hi" ? "क्रेडिट आवश्यकता" : "Loan Requirement"}
                  </h2>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs sm:text-sm font-semibold text-slate-700">{lang === "hi" ? "आवश्यक राशि (₹)" : "Requested Amount"}</label>
                      <input type="number" defaultValue="150000" className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600 font-mono" />
                    </div>
                    <div>
                      <label className="text-xs sm:text-sm font-semibold text-slate-700">{lang === "hi" ? "लोन का उद्देश्य" : "Purpose"}</label>
                      <select className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-sm focus:border-indigo-600 focus:ring-1 focus:ring-indigo-600">
                        <option>{lang === "hi" ? "खाद, बीज एवं मौसमी इनपुट" : "Seeds & Fertilizers"}</option>
                        <option>{lang === "hi" ? "कृषि उपकरण / मशीनरी खरीद" : "Equipment Purchase"}</option>
                        <option>{lang === "hi" ? "दुकान / कार्यशील पूंजी" : "Working Capital"}</option>
                      </select>
                    </div>
                  </div>
                  <div className="mt-7 flex justify-between">
                    <Button type="button" variant="outline" onClick={prevStep} className="h-11">{lang === "hi" ? "पीछे" : "Back"}</Button>
                    <Button type="button" onClick={nextStep} className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold h-11 px-6">
                      {lang === "hi" ? "आगे बढ़ें" : "Continue"} <ChevronRight className="ml-1.5 h-4 w-4" />
                    </Button>
                  </div>
                </motion.form>
              )}

              {step === 4 && (
                <motion.form key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-5">
                    {lang === "hi" ? "दस्तावेज़ सत्यापन (KYC)" : "Documents (KYC)"}
                  </h2>
                  <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                    <p className="text-xs sm:text-sm text-slate-600 mb-3">
                      {lang === "hi" ? "आधार कार्ड या पैन कार्ड अपलोड करें (डेमो मोड)" : "Simulate Document Upload (Demo Mode)"}
                    </p>
                    <Button type="button" variant="outline" className="border-indigo-200 text-indigo-700 bg-white font-medium">
                      {lang === "hi" ? "आधार / पैन फाइल चुनें" : "Upload Aadhaar / PAN"}
                    </Button>
                  </div>
                  <div className="mt-7 flex justify-between">
                    <Button type="button" variant="outline" onClick={prevStep} className="h-11">{lang === "hi" ? "पीछे" : "Back"}</Button>
                    <Button type="button" onClick={nextStep} className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold h-11 px-6">
                      {lang === "hi" ? "आगे बढ़ें" : "Continue"} <ChevronRight className="ml-1.5 h-4 w-4" />
                    </Button>
                  </div>
                </motion.form>
              )}

              {step === 5 && (
                <motion.form key="step5" onSubmit={handleSubmit} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-5">
                    {lang === "hi" ? "विवरण की समीक्षा व पुष्टि" : "Review & Submit"}
                  </h2>
                  <div className="rounded-2xl bg-slate-50 p-5 space-y-3 text-xs sm:text-sm text-slate-700 border border-slate-100">
                    <div className="flex justify-between border-b border-slate-200 pb-2">
                      <span className="font-semibold text-slate-500">{lang === "hi" ? "आवेदक" : "Applicant"}</span>
                      <span className="font-bold">रमेश कुमार</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-200 pb-2">
                      <span className="font-semibold text-slate-500">{lang === "hi" ? "मांगी गई राशि" : "Requested Amount"}</span>
                      <span className="font-bold font-mono">₹1,50,000</span>
                    </div>
                    <div className="flex justify-between border-b border-slate-200 pb-2">
                      <span className="font-semibold text-slate-500">{lang === "hi" ? "उद्देश्य" : "Purpose"}</span>
                      <span className="font-bold">{lang === "hi" ? "खाद, बीज एवं फसल इनपुट" : "Seeds & Fertilizers"}</span>
                    </div>
                  </div>
                  
                  <div className="mt-5 flex items-start gap-2.5">
                    <input type="checkbox" required defaultChecked className="mt-1 rounded border-slate-300 text-indigo-600" />
                    <span className="text-xs text-slate-600 leading-relaxed">
                      {lang === "hi" 
                        ? "मैं पुष्टि करता/करती हूँ कि दी गई जानकारी सत्य है और मैं आवेदन प्रक्रिया आगे बढ़ाने की सहमति देता/देती हूँ।" 
                        : "I confirm that the details provided are correct and authorize lending partners to process my application (Demo only)."}
                    </span>
                  </div>

                  <div className="mt-7 flex justify-between">
                    <Button type="button" variant="outline" onClick={prevStep} disabled={isSubmitting} className="h-11">
                      {lang === "hi" ? "पीछे" : "Back"}
                    </Button>
                    <Button type="submit" disabled={isSubmitting} className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold min-w-[150px] h-11 shadow-md">
                      {isSubmitting 
                        ? (lang === "hi" ? "जमा हो रहा है..." : "Submitting...") 
                        : (lang === "hi" ? "आवेदन सबमिट करें" : "Submit Application")}
                    </Button>
                  </div>
                </motion.form>
              )}

              {step === 6 && (
                <motion.div key="step6" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-6 sm:py-10">
                  <div className="mx-auto flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full bg-emerald-100 mb-5">
                    <CheckCircle2 className="h-8 w-8 sm:h-10 sm:w-10 text-emerald-600" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-2">
                    {lang === "hi" ? "आवेदन सफलतापूर्वक जमा हुआ!" : "Application Submitted!"}
                  </h2>
                  <p className="text-slate-600 text-xs sm:text-sm mb-6 max-w-md mx-auto">
                    {lang === "hi"
                      ? "आपका आवेदन सुरक्षित रूप से प्राप्त हो चुका है और यह वर्तमान में पात्रता सत्यापन के अधीन है।"
                      : "Your application has been received and is currently under credit assessment."}
                  </p>
                  
                  <div className="bg-slate-50 rounded-2xl p-5 text-left max-w-sm mx-auto mb-6 border border-slate-200">
                    <h3 className="font-bold text-xs uppercase text-slate-500 mb-3 tracking-wider">
                      {lang === "hi" ? "आवेदन की स्थिति" : "Application Status"}
                    </h3>
                    
                    <div className="relative pl-5 border-l-2 border-indigo-200 space-y-4 text-xs sm:text-sm">
                      <div className="relative">
                        <div className="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-indigo-600" />
                        <p className="font-bold text-slate-900">{lang === "hi" ? "आवेदन प्राप्त हुआ" : "Application Submitted"}</p>
                        <p className="text-slate-500 text-[11px]">{lang === "hi" ? "आज" : "Today"}</p>
                      </div>
                      <div className="relative">
                        <div className="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-indigo-600" />
                        <p className="font-bold text-slate-900">{lang === "hi" ? "क्रेडिट प्रोफाइल सत्यापन" : "Under Credit Assessment"}</p>
                        <p className="text-indigo-600 font-semibold text-[11px]">{lang === "hi" ? "प्रक्रिया में" : "In Progress"}</p>
                      </div>
                      <div className="relative opacity-60">
                        <div className="absolute -left-[27px] top-1 h-3 w-3 rounded-full bg-slate-300" />
                        <p className="font-bold text-slate-700">{lang === "hi" ? "लेंडर अंतिम स्वीकृति" : "Lender Review"}</p>
                      </div>
                    </div>
                  </div>

                  <Button onClick={() => navigate('/farmer/dashboard')} className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 h-11">
                    {lang === "hi" ? "डैशबोर्ड पर जाएं" : "Go to Dashboard"}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </PageShell>
  );
}
