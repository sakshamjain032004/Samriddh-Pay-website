import React, { useState } from "react";
import { PageShell, PageHeader } from "@/components/PageShell";
import { Section } from "@/components/ui-bits";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { api, formatApiError } from "@/lib/api";
import { toast } from "sonner";
import { Mail, MapPin, Phone, Loader2, Send, HelpCircle } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export default function Contact() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [intent, setIntent] = useState("farmer");
  const [form, setForm] = useState({ name: "", email: "", org: "", message: "" });
  const [loading, setLoading] = useState(false);
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const intents = [
    { id: "farmer", label: isHi ? "किसान सहायता" : "Farmer Enquiry" },
    { id: "merchant", label: isHi ? "कृषि केंद्र / मर्चेंट" : "Merchant Partnership" },
    { id: "partner", label: isHi ? "ऋणदाता / बैंक / NBFC" : "Lending Partner" },
    { id: "investor", label: isHi ? "निवेशक / ग्रांट" : "Investor / Grant" },
    { id: "general", label: isHi ? "सामान्य जानकारी" : "General Inquiry" },
  ];

  const submit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        name: form.name,
        email: form.email,
        org: form.org ? `[${intent.toUpperCase()}] ${form.org}` : `[${intent.toUpperCase()}]`,
        message: `[Intent: ${intent}]\n${form.message}`
      };
      const { data } = await api.post("/contact", payload);
      toast.success(data.message || (isHi ? "संदेश सफलतापूर्वक भेजा गया" : "Message sent successfully"));
      setForm({ name: "", email: "", org: "", message: "" });
    } catch (err) {
      toast.error(formatApiError(err.response?.data?.detail) || (isHi ? "संदेश नहीं भेजा जा सका" : "Could not send message"));
    } finally {
      setLoading(false);
    }
  };

  const info = [
    { icon: Mail, label: isHi ? "ईमेल" : "Email", value: "sahajjain316@gmail.com", href: "mailto:sahajjain316@gmail.com" },
    { icon: Phone, label: isHi ? "फोन / हेल्पलाइन" : "Phone / Helpline", value: "+91 89828 85204", href: "tel:8982885204" },
    { icon: MapPin, label: isHi ? "कार्यालय" : "Location", value: isHi ? "टीएमयू यूनिवर्सिटी, मुरादाबाद (उत्तर प्रदेश)" : "TMU University, Moradabad, UP" },
  ];

  return (
    <PageShell>
      <PageHeader
        eyebrow={isHi ? "संपर्क व साझेदारी" : "Contact & Partnerships"}
        title={isHi ? "समृद्ध पे टीम से संपर्क करें" : "Connect with Samriddh Pay"}
        subtitle={
          isHi
            ? "किसान सहायता, कृषि सेवा केंद्र ऑनबोर्डिंग, लेंडर पार्टनरशिप या पायलट प्रोजेक्ट के लिए हमसे जुड़ें।"
            : "For farmer support, Krishi Seva Kendra onboarding, lending partner integration, or pilot queries."
        }
      />

      <Section>
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <h3 className="font-display text-xl font-bold text-slate-900">
              {isHi ? "सीधे संपर्क करें" : "Reach Out to Our Team"}
            </h3>
            <p className="mt-2 text-sm text-slate-500 leading-relaxed">
              {isHi
                ? "हमारी टीम किसानों, कृषि व्यापारियों और वित्तीय संस्थानों की सहायता व साझेदारी के लिए सदैव उपलब्ध है।"
                : "Our team operates across Uttar Pradesh to support farmers, agri-input retailers, and lending partners."}
            </p>

            <div className="mt-6 space-y-4">
              {info.map((it) => (
                <div key={it.label} className="flex items-center gap-4 rounded-2xl border border-slate-100 bg-white p-4 soft-shadow">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50"><it.icon className="h-5 w-5 text-indigo-600" /></span>
                  <div>
                    <p className="text-xs font-medium text-slate-400">{it.label}</p>
                    {it.href ? (
                      <a href={it.href} className="text-sm font-semibold text-slate-800 hover:text-indigo-600 transition-colors">
                        {it.value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-slate-800">{it.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 rounded-2xl bg-indigo-50/60 p-4 border border-indigo-100 text-xs text-indigo-950">
              <span className="font-bold block mb-1">
                {isHi ? "पायलट चर्चा व डेमो अनुरोध:" : "Pilot Discussions & Demos:"}
              </span>
              <p className="text-indigo-800">
                {isHi 
                  ? "यदि आप बैंक, एनबीएफसी या इनपुट कंपनी हैं और पायलट साझेदारी करना चाहते हैं, तो 'ऋणदाता' विकल्प चुनकर संदेश भेजें।" 
                  : "If you represent a regulated lending institution or FPO exploring pilot collaboration, select Lending Partner below."}
              </p>
            </div>
          </div>

          <form onSubmit={submit} className="rounded-3xl border border-slate-200 bg-white p-7 sm:p-8 soft-shadow lg:col-span-3" data-testid="contact-form">
            <div className="mb-6">
              <Label className="text-xs uppercase tracking-wider font-bold text-slate-500 mb-2 block">
                {isHi ? "आप किस विषय में संपर्क कर रहे हैं? (उद्देश्य)" : "Contact Intent / Category"}
              </Label>
              <div className="flex flex-wrap gap-2">
                {intents.map((it) => (
                  <button
                    key={it.id}
                    type="button"
                    onClick={() => setIntent(it.id)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition-all border ${
                      intent === it.id 
                        ? "bg-indigo-600 text-white border-indigo-600 shadow-sm" 
                        : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    {it.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <Label htmlFor="c-name">{isHi ? "पूरा नाम" : "Full Name"} *</Label>
                <Input id="c-name" required value={form.name} onChange={set("name")} className="mt-1.5" data-testid="contact-name" placeholder={isHi ? "अपना नाम लिखें" : "Your name"} />
              </div>
              <div>
                <Label htmlFor="c-email">{isHi ? "ईमेल पता" : "Email Address"} *</Label>
                <Input id="c-email" type="email" required value={form.email} onChange={set("email")} className="mt-1.5" data-testid="contact-email" placeholder="you@example.com" />
              </div>
            </div>

            <div className="mt-5">
              <Label htmlFor="c-org">{isHi ? "दुकान / संस्था / एफपीओ का नाम (वैकल्पिक)" : "Shop / Organisation / FPO Name (Optional)"}</Label>
              <Input id="c-org" value={form.org} onChange={set("org")} className="mt-1.5" data-testid="contact-org" placeholder={isHi ? "जैसे: शर्मा कृषि केंद्र / कंपनी का नाम" : "Store / FPO / Company"} />
            </div>

            <div className="mt-5">
              <Label htmlFor="c-msg">{isHi ? "संदेश" : "Message"} *</Label>
              <Textarea id="c-msg" required rows={5} value={form.message} onChange={set("message")} className="mt-1.5" data-testid="contact-message" placeholder={isHi ? "हम आपकी क्या सहायता कर सकते हैं?" : "How can we assist you with our pilot infrastructure?"} />
            </div>

            <Button type="submit" disabled={loading} className="mt-6 w-full bg-indigo-600 text-white hover:bg-indigo-700 font-semibold h-11" data-testid="contact-submit" data-analytics="partner-contact">
              {loading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : <Send className="h-4 w-4 mr-2" />}
              {isHi ? "संदेश भेजें" : "Send Message"}
            </Button>
          </form>
        </div>
      </Section>
    </PageShell>
  );
}
