import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PageShell } from "@/components/PageShell";
import { Button } from "@/components/ui/button";
import { LOAN_PRODUCTS } from "@/data/demo";
import { Wheat, Tractor, Droplets, Store, ChevronRight, ShieldCheck, Activity } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

const iconMap = {
  Wheat, Tractor, Droplets, Store
};

export default function LoanDiscovery() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const getProductTitle = (id, defaultType) => {
    if (lang !== "hi") return defaultType;
    switch(id) {
      case "lp1": return "फसल एवं मौसमी इनपुट क्रेडिट";
      case "lp2": return "कृषि उपकरण एवं मशीनरी लोन";
      case "lp3": return "सिंचाई एवं सौर पंप फाइनेंसिंग";
      case "lp4": return "ग्रामीण व्यापार / कार्यशील पूंजी";
      default: return defaultType;
    }
  };

  const getEligibilityText = (id, defaultText) => {
    if (lang !== "hi") return defaultText;
    switch(id) {
      case "lp1": return "सत्यापित भूमि रिकॉर्ड वाले किसान";
      case "lp2": return "ट्रैक्टर/मशीनरी खरीदने वाले किसान";
      case "lp3": return "ड्रिप/सोलर पंप लगाने वाले किसान";
      case "lp4": return "कृषि व्यापारी और ग्रामीण उद्यमी";
      default: return defaultText;
    }
  };

  return (
    <PageShell>
      <div className="min-h-screen bg-slate-50 pt-28 pb-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          
          <div className="text-center mb-12">
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-slate-900">
              {lang === "hi" ? "आपके लिए उपलब्ध क्रेडिट विकल्प" : "Financing Options for You"}
            </h1>
            <p className="mt-3 text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
              {lang === "hi" 
                ? "आपकी पात्रता के आधार पर खेती, उपकरण और ग्रामीण जरूरतों के लिए सही विकल्प चुनें।" 
                : "Based on your indicative eligibility, explore these potential financing solutions tailored for agriculture and rural businesses."}
            </p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700 border border-indigo-100">
              <Activity className="h-3.5 w-3.5" /> 
              {lang === "hi" ? "क्रेडिट कैटलॉग" : "CREDIT CATALOG"}
            </div>
            <div className="mt-3 mx-auto max-w-xl rounded-xl bg-amber-50/90 border border-amber-200/80 px-3.5 py-2 text-xs text-amber-900 leading-snug">
              {lang === "hi"
                ? "डेमो मोड: यह अनुभव प्रदर्शन डेटा का उपयोग करता है। यह वास्तविक क्रेडिट निर्णय, ऋण स्वीकृति, ऋण वितरण या वित्तीय लेनदेन का प्रतिनिधित्व नहीं करता।"
                : "Demo Mode: This experience uses demonstration data and does not represent a live credit decision, loan approval, disbursement, or financial transaction."}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {LOAN_PRODUCTS.map(product => {
              const Icon = iconMap[product.icon] || Wheat;
              return (
                <div key={product.id} className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 sm:p-7 soft-shadow hover:border-indigo-300 transition-all hover:shadow-md">
                  <div>
                    <div className="flex items-start justify-between">
                      <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                        <Icon className="h-6 w-6" />
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 border border-emerald-200">
                        {lang === "hi" ? "सरल प्रक्रिया" : "Standard Terms"}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-lg sm:text-xl font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {getProductTitle(product.id, product.type)}
                    </h3>
                    
                    <div className="mt-5 grid grid-cols-2 gap-4 text-xs sm:text-sm">
                      <div>
                        <p className="text-xs text-slate-400 uppercase tracking-wider font-semibold">
                          {lang === "hi" ? "संभावित राशि" : "Indicative Amount"}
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
                          {lang === "hi" ? "पात्रता" : "Eligibility"}
                        </p>
                        <p className="mt-1 text-slate-600 line-clamp-1" title={getEligibilityText(product.id, product.eligibility)}>
                          {getEligibilityText(product.id, product.eligibility)}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-8 border-t border-slate-100 pt-5">
                    <Button 
                      onClick={() => navigate(`/loan/${product.id}`)} 
                      className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-semibold transition-colors h-11"
                    >
                      {lang === "hi" ? "विवरण देखें और ईएमआई जानें" : "View Details & Calculate EMI"} <ChevronRight className="ml-1.5 h-4 w-4" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 rounded-2xl bg-indigo-50/70 border border-indigo-100 p-6 flex flex-col md:flex-row items-center gap-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-sm">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-bold text-indigo-950 text-base">
                {lang === "hi" ? "पारदर्शी नियम एवं सूचना" : "Important Transparency Notice"}
              </h4>
              <p className="mt-1 text-xs sm:text-sm text-indigo-800 leading-relaxed">
                {lang === "hi" ? (
                  <>
                    समृद्ध पे एक डिजिटल क्रेडिट प्लेटफॉर्म (LSP) है जो किसानों और ग्रामीण व्यापारियों को पंजीकृत वित्तीय संस्थानों से जोड़ता है। <strong>हम किसी भी ऋण की 100% गारंटी नहीं देते।</strong> अंतिम पात्रता, ब्याज दर और स्वीकृति पूरी तरह से लेंडर की नीतियों और दस्तावेज़ सत्यापन पर निर्भर करती है।
                  </>
                ) : (
                  <>
                    Samriddh Pay is a digital credit platform connecting borrowers with verified lending partners. <strong>We do not guarantee loan approval.</strong> Final eligibility, interest rates, and approval are strictly subject to lender policies and verification.
                  </>
                )}
              </p>
            </div>
          </div>

        </div>
      </div>
    </PageShell>
  );
}
