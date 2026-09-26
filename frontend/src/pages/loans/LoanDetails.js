import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { PageShell } from "@/components/PageShell";
import { Button } from "@/components/ui/button";
import { LOAN_PRODUCTS } from "@/data/demo";
import { ArrowLeft, ChevronRight, Calculator, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function LoanDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const product = LOAN_PRODUCTS.find(p => p.id === id);

  const [amount, setAmount] = useState(100000);
  const [tenure, setTenure] = useState(12);
  const [rate, setRate] = useState(10.5);
  
  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  useEffect(() => {
    const P = amount;
    const R = (rate / 12) / 100;
    const N = tenure;
    
    if (P > 0 && R > 0 && N > 0) {
      const calculatedEmi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
      setEmi(Math.round(calculatedEmi));
      setTotalInterest(Math.round((calculatedEmi * N) - P));
    } else {
      setEmi(0);
      setTotalInterest(0);
    }
  }, [amount, tenure, rate]);

  const getProductTitle = (pid, defaultType) => {
    if (lang !== "hi") return defaultType;
    switch(pid) {
      case "lp1": return "फसल एवं मौसमी इनपुट क्रेडिट";
      case "lp2": return "कृषि उपकरण एवं मशीनरी लोन";
      case "lp3": return "सिंचाई एवं सौर पंप फाइनेंसिंग";
      case "lp4": return "ग्रामीण व्यापार / कार्यशील पूंजी";
      default: return defaultType;
    }
  };

  if (!product) return (
    <PageShell>
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold">{lang === "hi" ? "क्रेडिट उत्पाद नहीं मिला" : "Loan Product Not Found"}</h2>
          <Button onClick={() => navigate('/loan-options')} className="mt-4">{lang === "hi" ? "विकल्पों पर वापस जाएं" : "Back to Options"}</Button>
        </div>
      </div>
    </PageShell>
  );

  return (
    <PageShell>
      <div className="min-h-screen bg-slate-50 pt-28 pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          
          <Link to="/loan-options" className="inline-flex items-center text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">
            <ArrowLeft className="mr-1.5 h-4 w-4" /> {lang === "hi" ? "सभी क्रेडिट विकल्पों पर वापस जाएं" : "Back to Financing Options"}
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-3">
            
            {/* Left: Details */}
            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 soft-shadow">
                <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 mb-4 border border-indigo-100">
                  {lang === "hi" ? "मानक क्रेडिट उत्पाद — लेंडर नीतियों के अधीन" : "Indicative Product — Subject to lender onboarding"}
                </div>
                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
                  {getProductTitle(product.id, product.type)}
                </h1>
                <p className="mt-2 text-slate-600 leading-relaxed text-sm sm:text-base">
                  {lang === "hi" 
                    ? "खेती और ग्रामीण आवश्यकताओं को ध्यान में रखकर तैयार किया गया सरल और सुरक्षित क्रेडिट समाधान।" 
                    : `Ideal for ${product.eligibility.toLowerCase()}. Financing designed specifically for rural and agricultural needs.`}
                </p>

                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4 border-y border-slate-100 py-6 text-xs sm:text-sm">
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                      {lang === "hi" ? "ऋण सीमा" : "Amount Range"}
                    </p>
                    <p className="mt-1 font-bold text-slate-900 font-mono">{product.amountRange}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                      {lang === "hi" ? "अवधि" : "Tenure"}
                    </p>
                    <p className="mt-1 font-semibold text-slate-900">{product.tenure}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                      {lang === "hi" ? "संभावित दर" : "Indicative Rate"}
                    </p>
                    <p className="mt-1 font-semibold text-slate-900">{product.indicativeRate}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                      {lang === "hi" ? "प्रोसेसिंग शुल्क" : "Processing Fee"}
                    </p>
                    <p className="mt-1 font-semibold text-slate-900">{product.fees}</p>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-base sm:text-lg font-bold text-slate-900">
                    {lang === "hi" ? "आमतौर पर आवश्यक दस्तावेज़" : "Documents Usually Required"}
                  </h3>
                  <ul className="mt-3 space-y-2 text-sm text-slate-600 list-disc list-inside">
                    <li>{lang === "hi" ? "पहचान पत्र (आधार कार्ड / पैन कार्ड)" : "KYC Documents (Aadhaar / PAN)"}</li>
                    <li>{lang === "hi" ? "बैंक पासबुक या बैंक स्टेटमेंट (पिछले 6 माह)" : "Bank statements (Last 6 months)"}</li>
                    <li>{lang === "hi" ? "भूमि रिकॉर्ड / खतौनी (किसान क्रेडिट हेतु)" : "Land ownership proof (for Farmer loans)"}</li>
                    <li>{lang === "hi" ? "दुकान/व्यापार रजिस्ट्रेशन (व्यापारियों हेतु)" : "Business registration (for Merchant loans)"}</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Right: EMI Calculator */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 rounded-3xl border border-slate-200 bg-white p-6 soft-shadow-lg">
                <div className="flex items-center gap-2 text-indigo-600 mb-5">
                  <Calculator className="h-5 w-5" />
                  <h2 className="font-bold text-slate-900">
                    {lang === "hi" ? "ईएमआई कैलकुलेटर" : "EMI Calculator"}
                  </h2>
                </div>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs sm:text-sm">
                      <label className="font-semibold text-slate-700">{lang === "hi" ? "क्रेडिट राशि" : "Loan Amount"}</label>
                      <span className="font-bold text-slate-900 font-mono">₹{amount.toLocaleString('en-IN')}</span>
                    </div>
                    <input 
                      type="range" min="10000" max="500000" step="10000" 
                      value={amount} onChange={e => setAmount(Number(e.target.value))}
                      className="mt-2.5 w-full accent-indigo-600"
                    />
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-xs sm:text-sm">
                      <label className="font-semibold text-slate-700">{lang === "hi" ? "अवधि (महीने)" : "Tenure (Months)"}</label>
                      <span className="font-bold text-slate-900 font-mono">{tenure} {lang === "hi" ? "माह" : "M"}</span>
                    </div>
                    <input 
                      type="range" min="6" max="60" step="6" 
                      value={tenure} onChange={e => setTenure(Number(e.target.value))}
                      className="mt-2.5 w-full accent-indigo-600"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs sm:text-sm">
                      <label className="font-semibold text-slate-700">{lang === "hi" ? "ब्याज दर (%)" : "Interest Rate (%)"}</label>
                      <span className="font-bold text-slate-900 font-mono">{rate}%</span>
                    </div>
                    <input 
                      type="range" min="8" max="24" step="0.5" 
                      value={rate} onChange={e => setRate(Number(e.target.value))}
                      className="mt-2.5 w-full accent-indigo-600"
                    />
                  </div>
                </div>

                <div className="mt-6 rounded-2xl bg-indigo-50/70 p-4 text-center border border-indigo-100">
                  <p className="text-xs sm:text-sm text-indigo-900 font-medium">
                    {lang === "hi" ? "अनुमानित मासिक किस्त (EMI)" : "Estimated Monthly EMI"}
                  </p>
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={emi}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="mt-1 font-display text-2xl sm:text-3xl font-black text-indigo-600 font-mono"
                    >
                      ₹{emi.toLocaleString('en-IN')}
                    </motion.div>
                  </AnimatePresence>
                  
                  <div className="mt-3 flex justify-between text-xs text-slate-500 border-t border-indigo-100 pt-2.5">
                    <span>{lang === "hi" ? "कुल ब्याज" : "Total Interest"}</span>
                    <span className="font-semibold text-slate-700 font-mono">₹{totalInterest.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="mt-1 flex justify-between text-xs text-slate-500">
                    <span>{lang === "hi" ? "कुल भुगतान" : "Total Repayment"}</span>
                    <span className="font-semibold text-slate-700 font-mono">₹{(amount + totalInterest).toLocaleString('en-IN')}</span>
                  </div>
                </div>
                
                <div className="mt-3 text-[11px] text-slate-500 text-center flex items-center justify-center gap-1">
                  <Info className="h-3 w-3 shrink-0 text-slate-400" /> 
                  <span>{lang === "hi" ? "केवल अनुमान। वास्तविक शर्तें लेंडर पर निर्भर हैं।" : "Estimate only. Actual terms vary by lender."}</span>
                </div>

                <div className="mt-5">
                  <Button onClick={() => navigate('/apply')} className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold h-11" size="lg">
                    {lang === "hi" ? "आवेदन शुरू करें →" : "Start Application →"}
                  </Button>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>
    </PageShell>
  );
}
