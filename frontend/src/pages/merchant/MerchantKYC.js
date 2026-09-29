import React, { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { MerchantNav } from "@/components/merchant/MerchantNav";
import {
  ShieldCheck, AlertTriangle, FileText, CheckCircle2,
  Lock, Landmark, RefreshCw, Save, Info, EyeOff
} from "lucide-react";

export default function MerchantKYC() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [kycData, setKycData] = useState(null);

  const [formData, setFormData] = useState({
    government_id_type: "Aadhaar Card (Simulated / Masked)",
    government_id_mask: "•••• •••• 9182",
    pan_mask: "•••••912K",
    gstin_mask: "09•••••••1Z5",
    trade_license_no: "UP/AGRI/2023/8891",
    bank_name: "State Bank of India",
    bank_account_mask: "•••• 4471",
    ifsc_mask: "SBIN0••••••",
    verification_status: "Demo Verification"
  });

  const loadKYC = async () => {
    setLoading(true);
    try {
      const res = await api.get("/merchant/kyc");
      if (res.data) {
        setKycData(res.data);
        setFormData({
          government_id_type: res.data.government_id_type || "Aadhaar Card (Simulated / Masked)",
          government_id_mask: res.data.government_id_mask || "•••• •••• 9182",
          pan_mask: res.data.pan_mask || "•••••912K",
          gstin_mask: res.data.gstin_mask || "09•••••••1Z5",
          trade_license_no: res.data.trade_license_no || "UP/AGRI/2023/8891",
          bank_name: res.data.bank_name || "State Bank of India",
          bank_account_mask: res.data.bank_account_mask || "•••• 4471",
          ifsc_mask: res.data.ifsc_mask || "SBIN0••••••",
          verification_status: "Demo Verification"
        });
      }
    } catch {
      // Offline / demo fallback - keep simulated masks
      setKycData({
        government_id_type: "Aadhaar Card (Simulated / Masked)",
        government_id_mask: "•••• •••• 9182",
        pan_mask: "•••••912K",
        gstin_mask: "09•••••••1Z5",
        trade_license_no: "UP/AGRI/2023/8891",
        bank_name: "State Bank of India",
        bank_account_mask: "•••• 4471",
        ifsc_mask: "SBIN0••••••",
        verification_status: "Demo Verification"
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadKYC();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await api.put("/merchant/kyc", formData);
      toast.success(isHi ? "डेमो केवाईसी रिकॉर्ड सुरक्षित रूप से अपडेट हुआ!" : "Demo KYC details saved successfully!");
    } catch {
      // Offline / demo fallback
      setKycData(prev => ({ ...(prev || {}), ...formData }));
      toast.success(isHi ? "डेमो केवाईसी रिकॉर्ड सुरक्षित रूप से अपडेट हुआ!" : "Demo KYC details saved successfully!");
    } finally {
      setSaving(false);
    }
  };

  const kycDocuments = [
    {
      id: "gov_id",
      title: isHi ? "सरकारी पहचान पत्र (आधार कार्ड)" : "Government Photo ID (Aadhaar)",
      mask: formData.government_id_mask,
      type: formData.government_id_type,
      status: isHi ? "डेमो सत्यापन" : "Demo Verification",
      icon: EyeOff
    },
    {
      id: "pan",
      title: isHi ? "स्थायी खाता संख्या (PAN)" : "Business / Proprietor PAN",
      mask: formData.pan_mask,
      type: isHi ? "आयकर रिकॉर्ड (सिमुलेटेड)" : "Income Tax Record (Simulated)",
      status: isHi ? "डेमो सत्यापन" : "Demo Verification",
      icon: Lock
    },
    {
      id: "license",
      title: isHi ? "कृषि इनपुट डीलरशिप लाइसेंस" : "Agri Input Dealer License",
      mask: formData.trade_license_no,
      type: isHi ? "कृषि विभाग, उत्तर प्रदेश" : "Dept of Agriculture, UP",
      status: isHi ? "डेमो सत्यापन" : "Demo Verification",
      icon: FileText
    },
    {
      id: "gstin",
      title: isHi ? "जीएसटी पहचान संख्या (GSTIN)" : "GST Identification (GSTIN)",
      mask: formData.gstin_mask,
      type: isHi ? "पंजीकृत नियमित डीलर" : "Registered Regular Dealer",
      status: isHi ? "डेमो सत्यापन" : "Demo Verification",
      icon: FileText
    },
    {
      id: "bank",
      title: isHi ? "सेटलमेंट बैंक खाता" : "Settlement Bank Account",
      mask: `${formData.bank_name} (${formData.bank_account_mask})`,
      type: `IFSC: ${formData.ifsc_mask}`,
      status: isHi ? "डेमो सत्यापन" : "Demo Verification",
      icon: Landmark
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <MerchantNav
        title={isHi ? "मर्चेंट डेमो सत्यापन (KYC)" : "Merchant Demo KYC Verification"}
        subtitle={isHi ? "पायलट प्लेटफ़ॉर्म हेतु व्यवसाय व पहचान सत्यापन रिकॉर्ड" : "Business identity & compliance records for pilot platform"}
      />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* MANDATORY LEGAL & REGULATORY DISCLAIMER */}
        <div className="mb-8 rounded-3xl bg-amber-50 border-2 border-amber-300 p-5 sm:p-6 shadow-sm">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-2 text-xs sm:text-sm text-amber-950">
              <div className="font-bold text-sm sm:text-base text-amber-900">
                {isHi ? "डेमो सत्यापन सूचना (अनिवार्य प्रकटीकरण):" : "Demo Verification Notice (Mandatory Disclosure):"}
              </div>
              <p className="leading-relaxed">
                <strong>English:</strong> Demo verification only. No government, bank, tax authority, credit bureau, or third-party verification has been performed.
              </p>
              <p className="leading-relaxed font-hindi">
                <strong>हिन्दी:</strong> यह केवल डेमो सत्यापन है। किसी सरकारी संस्था, बैंक, कर प्राधिकरण, क्रेडिट ब्यूरो या तीसरे पक्ष द्वारा वास्तविक सत्यापन नहीं किया गया है।
              </p>
              <div className="pt-2 text-xs text-amber-800 flex items-center gap-2">
                <span className="font-bold uppercase tracking-wider bg-amber-200/60 px-2.5 py-0.5 rounded-full">
                  {isHi ? "स्थिति: डेमो सत्यापन" : "Status: Demo Verification"}
                </span>
                <span>• {isHi ? "कोई क्रेडिट या बैंकिंग अनुमोदन नहीं" : "No credit or banking sanction"}</span>
              </div>
            </div>
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center">
            <RefreshCw className="w-8 h-8 animate-spin text-indigo-600 mx-auto mb-3" />
            <p className="text-sm text-slate-500">{isHi ? "केवाईसी रिकॉर्ड लोड हो रहा है..." : "Loading KYC records..."}</p>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Document Checklist Cards */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100">
                <div>
                  <h2 className="text-base font-bold text-slate-900 font-display">
                    {isHi ? "सत्यापित डेमो दस्तावेज़ सूची" : "Verified Demo Document Records"}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {isHi ? "सुरक्षित रूप से मास्क किए गए पहचान और अनुपालन प्रमाण" : "Securely masked identity and operational proofs"}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-bold text-emerald-800">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  {isHi ? "डेमो सत्यापन" : "Demo Verification"}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {kycDocuments.map((doc) => {
                  const Icon = doc.icon;
                  return (
                    <div
                      key={doc.id}
                      className="p-4 rounded-2xl border border-slate-200/80 bg-slate-50/50 hover:bg-white hover:border-indigo-300 transition-all flex flex-col justify-between"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <h3 className="text-xs font-bold text-slate-900">{doc.title}</h3>
                          <p className="text-[11px] text-slate-500 mt-0.5">{doc.type}</p>
                          <p className="text-xs font-mono font-bold text-slate-800 mt-2">{doc.mask}</p>
                        </div>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-slate-200/60 flex items-center justify-between text-[11px]">
                        <span className="text-slate-400">{isHi ? "सत्यापन प्रकार:" : "Type:"}</span>
                        <span className="font-semibold text-emerald-700">{doc.status}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Editable License & Bank Details Form */}
            <form onSubmit={handleUpdate} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm space-y-5">
              <div className="pb-4 border-b border-slate-100">
                <h2 className="text-base font-bold text-slate-900 font-display">
                  {isHi ? "व्यापार लाइसेंस व सेटलमेंट विवरण संपादित करें" : "Update Trade License & Settlement Details"}
                </h2>
                <p className="text-xs text-slate-500">
                  {isHi ? "डेमो रिकॉर्ड में लाइसेंस नंबर या बैंक खाता मास्क अपडेट करें" : "Update simulation records for license and settlement mask"}
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isHi ? "उर्वरक / बीज डीलरशिप लाइसेंस संख्या" : "Fertilizer / Seed License Number"}
                  </label>
                  <input
                    type="text"
                    name="trade_license_no"
                    value={formData.trade_license_no}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isHi ? "बैंक का नाम" : "Settlement Bank Name"}
                  </label>
                  <input
                    type="text"
                    name="bank_name"
                    value={formData.bank_name}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isHi ? "खाता संख्या (सुरक्षित मास्क)" : "Account Number (Masked)"}
                  </label>
                  <input
                    type="text"
                    name="bank_account_mask"
                    value={formData.bank_account_mask}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    {isHi ? "आईएफएससी कोड (मास्क)" : "IFSC Code (Masked)"}
                  </label>
                  <input
                    type="text"
                    name="ifsc_mask"
                    value={formData.ifsc_mask}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[44px]"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end pt-3">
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
                      <span>{isHi ? "केवाईसी रिकॉर्ड सहेजें" : "Save KYC Record"}</span>
                    </>
                  )}
                </Button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
