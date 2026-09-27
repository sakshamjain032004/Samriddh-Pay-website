import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PageShell } from "@/components/PageShell";
import { Button } from "@/components/ui/button";
import { ShieldCheck, CheckCircle2, ChevronRight, Activity, Info } from "lucide-react";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function EligibilityCheck() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const [step, setStep] = useState(1); // 1 = Consent, 2 = Assessing, 3 = Score, 4 = Eligibility
  const [score, setScore] = useState(300);
  const [eligibility, setEligibility] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [step]);

  const handleConsent = () => {
    setStep(2);
    setTimeout(() => {
      setStep(3);
      animateScore();
    }, 1800);
  };

  const animateScore = () => {
    let current = 300;
    const target = 742;
    const stepValue = Math.ceil((target - 300) / 40);
    const interval = setInterval(() => {
      current += stepValue;
      if (current >= target) {
        setScore(target);
        clearInterval(interval);
        setTimeout(() => {
          setStep(4);
          animateEligibility();
        }, 2500);
      } else {
        setScore(current);
      }
    }, 35);
  };

  const animateEligibility = () => {
    let current = 0;
    const target = 250000;
    const stepValue = Math.ceil(target / 40);
    const interval = setInterval(() => {
      current += stepValue;
      if (current >= target) {
        setEligibility(target);
        clearInterval(interval);
      } else {
        setEligibility(current);
      }
    }, 35);
  };

  const factors = lang === "hi" ? [
    { title: "पुनर्भुगतान इतिहास", desc: "कोई विलंबित भुगतान नहीं पाया गया।", status: "Positive" },
    { title: "क्रेडिट उपयोग", desc: "संतुलित और स्वस्थ क्रेडिट उपयोग।", status: "Positive" },
    { title: "कृषि प्रोफाइल", desc: "सत्यापित जोत व भूमि विवरण।", status: "Positive" },
    { title: "मौजूदा देनदारी", desc: "1 सक्रिय नियमित दायित्व।", status: "Neutral" },
  ] : [
    { title: "Repayment History", desc: "No delayed payments found.", status: "Positive" },
    { title: "Credit Utilization", desc: "Healthy credit usage.", status: "Positive" },
    { title: "Agricultural Profile", desc: "Verified land records.", status: "Positive" },
    { title: "Existing Obligations", desc: "1 active regular obligation.", status: "Neutral" },
  ];

  return (
    <PageShell>
      <div className="min-h-screen bg-slate-50 pt-28 pb-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900">
              {lang === "hi" ? "अपनी क्रेडिट पात्रता जांचें" : "Check Your Credit Eligibility"}
            </h1>
            <p className="mt-2 text-slate-600 text-sm sm:text-base">
              {lang === "hi" 
                ? "अपनी प्रोफाइल को समझें और सही क्रेडिट विकल्प आसानी से खोजें" 
                : "Understand your profile and discover suitable credit options"}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700 border border-indigo-100">
              <Activity className="h-3.5 w-3.5 text-indigo-600" /> 
              {lang === "hi" ? "डेमो मूल्यांकन मोड" : "DEMO EVALUATION MODE"}
            </div>
            <div className="mt-3 mx-auto max-w-xl rounded-xl bg-amber-50/90 border border-amber-200/80 px-3.5 py-2 text-xs text-amber-900 leading-snug">
              {lang === "hi"
                ? "डेमो मोड: यह अनुभव प्रदर्शन डेटा का उपयोग करता है। यह वास्तविक क्रेडिट निर्णय, ऋण स्वीकृति, ऋण वितरण या वित्तीय लेनदेन का प्रतिनिधित्व नहीं करता।"
                : "Demo Mode: This experience uses demonstration data and does not represent a live credit decision, loan approval, disbursement, or financial transaction."}
            </div>
          </div>

          {/* Step 1: Consent */}
          {step === 1 && (
            <div className="animate-fade-up rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 soft-shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50">
                <ShieldCheck className="h-6 w-6 text-emerald-600" />
              </div>
              <h2 className="mt-5 font-display text-xl sm:text-2xl font-bold text-slate-900">
                {lang === "hi" ? "आपकी सहमति और सुरक्षा" : "Your Consent Matters"}
              </h2>
              <p className="mt-2 text-slate-600 leading-relaxed text-sm sm:text-base">
                {lang === "hi"
                  ? "हम आपके द्वारा दी गई जानकारी का उपयोग आपकी संभावित क्रेडिट पात्रता आंकने और उचित विकल्प दिखाने के लिए करेंगे।"
                  : "We use authorized information to assess your indicative credit eligibility and present suitable financing options."}
              </p>
              
              <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input type="checkbox" defaultChecked className="mt-1 h-5 w-5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600" />
                  <span className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {lang === "hi" ? (
                      <>
                        मैं समृद्ध पे और इसके भागीदार लेंडर्स को मेरी क्रेडिट जानकारी का उपयोग करने की सहमति देता/देती हूँ। मैं <a href="/about" className="text-indigo-600 font-semibold underline">नियमों</a> और <a href="/about" className="text-indigo-600 font-semibold underline">गोपनीयता नीति</a> से सहमत हूँ।
                      </>
                    ) : (
                      <>
                        I authorize Samriddh Pay and its lending partners to assess my credit profile for indicative eligibility. I agree to the <a href="/about" className="text-indigo-600 font-semibold underline">Terms</a> and <a href="/about" className="text-indigo-600 font-semibold underline">Privacy Policy</a>.
                      </>
                    )}
                  </span>
                </label>
              </div>

              <div className="mt-8">
                <Button onClick={handleConsent} size="lg" className="w-full bg-indigo-600 hover:bg-indigo-700 font-semibold text-white h-12 shadow-md">
                  {lang === "hi" ? "मेरी पात्रता जांचें →" : "Assess My Profile →"}
                </Button>
              </div>
            </div>
          )}

          {/* Step 2: Assessing */}
          {step === 2 && (
            <div className="flex flex-col items-center justify-center rounded-3xl border border-slate-200 bg-white p-12 sm:p-16 text-center soft-shadow-lg">
              <div className="h-14 w-14 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600"></div>
              <h2 className="mt-6 font-display text-xl font-bold text-slate-900">
                {lang === "hi" ? "आपकी प्रोफाइल का आकलन हो रहा है..." : "Assessing your profile..."}
              </h2>
              <p className="mt-2 text-sm text-slate-500 max-w-sm">
                {lang === "hi" 
                  ? "कृषि रिकॉर्ड्स और बुनियादी जानकारी का सुरक्षित मिलान किया जा रहा है।" 
                  : "Retrieving profile signals and assessing agricultural patterns."}
              </p>
            </div>
          )}

          {/* Step 3: Score & Step 4: Eligibility */}
          {(step === 3 || step === 4) && (
            <div className="space-y-6">
              
              {/* Score Card */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 soft-shadow-lg"
              >
                <div className="text-center">
                  <h3 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-500">
                    {lang === "hi" ? "क्रेडिट स्कोर (डेमो)" : "Credit Score (Demo)"}
                  </h3>
                  <div className="mt-3 flex items-center justify-center gap-3">
                    <span className="text-4xl sm:text-5xl font-black text-slate-900 font-mono">{score}</span>
                    {score >= 700 && (
                      <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs sm:text-sm font-bold text-emerald-800">
                        {lang === "hi" ? "अच्छा स्कोर" : "Good"}
                      </span>
                    )}
                  </div>
                  
                  {/* Score Meter */}
                  <div className="mt-6 relative h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                    <div className="absolute top-0 bottom-0 left-0 rounded-full bg-gradient-to-r from-rose-400 via-amber-400 to-emerald-500" style={{ width: '100%' }} />
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-slate-400 font-mono">
                    <span>300 ({lang === "hi" ? "न्यूनतम" : "Min"})</span>
                    <span>900 ({lang === "hi" ? "अधिकतम" : "Max"})</span>
                  </div>

                  <p className="mt-5 text-xs sm:text-sm text-slate-500">
                    {lang === "hi"
                      ? "यह स्कोर आपकी वित्तीय साख और समय पर भुगतान के इतिहास को दर्शाता है।"
                      : "Your credit score is one indicator used to determine available credit options."}
                  </p>
                </div>
              </motion.div>

              {/* Eligibility Card */}
              {step === 4 && (
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-3xl border border-indigo-200 bg-indigo-50/80 p-6 sm:p-8 soft-shadow-lg relative overflow-hidden"
                >
                  <div className="relative z-10 text-center">
                    <h3 className="text-base sm:text-lg font-bold text-indigo-900">
                      {lang === "hi" ? "आपकी संभावित क्रेडिट सीमा" : "Your Indicative Eligibility"}
                    </h3>
                    <div className="mt-2 text-3xl sm:text-5xl font-black text-indigo-700 font-mono">
                      {lang === "hi" ? "₹" : "Up to ₹"}{eligibility.toLocaleString('en-IN')}{lang === "hi" ? " तक" : ""}
                    </div>
                    
                    <div className="mt-5 rounded-2xl bg-white/80 p-4 text-xs sm:text-sm text-slate-700 flex gap-3 text-left border border-indigo-100">
                      <Info className="h-5 w-5 text-indigo-600 shrink-0 mt-0.5" />
                      <p>
                        <strong>{lang === "hi" ? "अनुमानित जानकारी:" : "Estimated:"}</strong>{" "}
                        {lang === "hi" 
                          ? "यह उपलब्ध जानकारी के आधार पर एक अनुमान है। अंतिम पात्रता और शर्तें लेंडर के मूल्यांकन पर निर्भर करती हैं। यह गारंटीकृत लोन नहीं है।" 
                          : "Final eligibility and approval are subject to lender policies and verification. This does not represent a guaranteed loan."}
                      </p>
                    </div>

                    <div className="mt-6">
                      <Button onClick={() => navigate('/loan-options')} size="lg" className="w-full bg-indigo-600 hover:bg-indigo-700 font-bold text-white shadow-lg h-12">
                        {lang === "hi" ? "क्रेडिट विकल्प देखें →" : "Explore Credit Options →"}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Factors (What Influences) */}
              {step === 4 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="mt-8"
                >
                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 mb-4">
                    {lang === "hi" ? "आपकी पात्रता किन बातों पर निर्भर करती है?" : "What Influences Your Eligibility?"}
                  </h3>
                  <div className="grid gap-3.5 sm:grid-cols-2">
                    {factors.map((factor, i) => (
                      <div key={i} className="rounded-2xl border border-slate-200 bg-white p-4.5 sm:p-5 soft-shadow">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-bold text-sm sm:text-base text-slate-900">{factor.title}</h4>
                            <p className="mt-1 text-xs sm:text-sm text-slate-600">{factor.desc}</p>
                          </div>
                          <CheckCircle2 className={`h-5 w-5 shrink-0 ${factor.status === 'Positive' ? 'text-emerald-500' : 'text-amber-500'}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

            </div>
          )}

        </div>
      </div>
    </PageShell>
  );
}
