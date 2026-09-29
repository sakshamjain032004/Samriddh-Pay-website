import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { VideoModal } from "@/components/VideoModal";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { LanguageSelector } from "@/components/LanguageSelector";
import { IMG } from "@/data/demo";
import { Wheat, Building2, ArrowRight, CheckCircle2, PlayCircle, FlaskConical } from "lucide-react";

export default function LoginGateway() {
  const navigate = useNavigate();
  const { startDemo } = useAuth();
  const { lang } = useLanguage();
  const [video, setVideo] = useState(false);
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const isHindi = lang === "hi";

  const goDemo = (role) => { startDemo(role); navigate(`/${role}/dashboard`); };

  const roles = [
    {
      key: "farmer",
      icon: Wheat,
      title: isHindi ? "किसान / ग्राहक" : "Farmer / Customer",
      image: "/assets/farmer-login-hero.jpg",
      desc: isHindi
        ? "अपनी क्रेडिट प्रोफाइल चेक करें, बीज व खाद के लिए फाइनेंसिंग खोजें और आवेदन ट्रैक करें।"
        : "Check your credit profile, discover financing options and track applications.",
      points: isHindi
        ? ["पात्रता (Eligibility) चेक करें", "फसल आधारित लोन विकल्प खोजें", "कागजरहित डिजिटल आवेदन", "आसान फसल कटाई भुगतान"]
        : ["Check indicative eligibility", "Discover loan options", "Apply digitally", "Manage your repayment"],
      accent: "green",
    },
    {
      key: "merchant",
      icon: Building2,
      title: isHindi ? "खाद-बीज विक्रेता / मर्चेंट" : "Merchant / Business",
      image: "/assets/merchant-login-hero.jpg",
      desc: isHindi
        ? "वर्किंग कैपिटल विकल्पों को समझें, उधारी जोखिम कम करें और अपना कृषि व्यवसाय बढ़ाएं।"
        : "Explore working capital options, reduce credit exposure, and manage your enterprise.",
      points: isHindi
        ? ["बिजनेस क्रेडिट प्रोफाइल", "नियोजित प्रत्यक्ष बैंक सेटलमेंट", "उधारी जोखिम में कमी", "दुकान की डिजिटल बिक्री"]
        : ["Check business credit", "Planned direct settlement", "Reduced credit risk", "Track store growth"],
      accent: "indigo",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-50">
      <div className="absolute inset-0 -z-10 bg-grid-faint opacity-60" />
      <div className="absolute -top-24 right-0 -z-10 h-80 w-80 rounded-full bg-indigo-200/40 blur-3xl" />
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="flex items-center justify-between">
          <Logo />
          <div className="flex items-center gap-3">
            <LanguageSelector />
            <Button variant="ghost" onClick={() => navigate("/")} className="text-slate-600" data-testid="gateway-home-btn">
              {isHindi ? "← होम पर जाएं" : "← Back to Home"}
            </Button>
          </div>
        </div>

        <div className="mt-10 text-center">
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {isHindi ? "समृद्ध पे में आपका स्वागत है" : "Welcome to Samriddh Pay"}
          </h1>
          <p className="mt-3 text-base text-slate-500">
            {isHindi ? "अपनी आवश्यकता अनुसार विकल्प चुनें" : "Choose how you use Samriddh Pay"}
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {roles.map((r) => {
            const green = r.accent === "green";
            return (
              <div key={r.key} className="group overflow-hidden rounded-3xl border border-slate-100 bg-white soft-shadow transition-transform hover:-translate-y-1" data-testid={`gateway-card-${r.key}`}>
                <div className="relative h-36 overflow-hidden">
                  <img src={r.image} alt={r.title} className="h-full w-full object-cover" />
                  <div className={`absolute inset-0 ${green ? "bg-green-900/45" : "bg-indigo-900/45"}`} />
                  <span className={`absolute left-4 top-4 flex h-11 w-11 items-center justify-center rounded-2xl ${green ? "bg-green-600" : "bg-indigo-600"} text-white shadow-lg`}>
                    <r.icon className="h-6 w-6" />
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-bold text-slate-900">{r.title}</h3>
                  <p className="mt-1.5 text-sm text-slate-500">{r.desc}</p>
                  <ul className="mt-4 space-y-2">
                    {r.points.map((p) => (
                      <li key={p} className="flex items-center gap-2 text-sm text-slate-700">
                        <CheckCircle2 className={`h-4 w-4 ${green ? "text-green-600" : "text-indigo-600"}`} /> {p}
                      </li>
                    ))}
                  </ul>
                  <Button
                    onClick={() => navigate(`/${r.key}/login`)}
                    data-testid={`gateway-continue-${r.key}`}
                    className={`mt-5 w-full text-white cursor-pointer active:scale-95 transition-all ${
                      green ? "bg-green-600 hover:bg-green-700" : "bg-indigo-600 hover:bg-indigo-700"
                    }`}
                  >
                    {isHindi
                      ? `${r.key === "farmer" ? "किसान" : "मर्चेंट"} के रूप में आगे बढ़ें`
                      : `Continue as ${r.key === "farmer" ? "Farmer" : "Merchant"}`}{" "}
                    <ArrowRight className="h-4 w-4 ml-1.5" />
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-3xl border border-amber-200 bg-amber-50/60 p-6">
          <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100"><FlaskConical className="h-5 w-5 text-amber-700" /></span>
              <div>
                <p className="text-sm font-bold text-slate-900">
                  {isHindi ? "पहले प्लेटफॉर्म को समझना चाहते हैं?" : "Want to explore first?"}
                </p>
                <p className="text-xs text-slate-500">
                  {isHindi
                    ? "इंटरैक्टिव डेमो आजमाएं और देखें कि समृद्ध पे कैसे काम करता है — बिना खाता बनाए।"
                    : "Try our interactive demo and see how Samriddh Pay works — no account needed."}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-2">
              <Button variant="outline" onClick={() => goDemo("farmer")} data-testid="gateway-farmer-demo" className="border-green-300 text-green-700 hover:bg-green-50">
                {isHindi ? "किसान डेमो देखें" : "Explore Farmer Demo"}
              </Button>
              <Button variant="outline" onClick={() => goDemo("merchant")} data-testid="gateway-merchant-demo" className="border-indigo-300 text-indigo-700 hover:bg-indigo-50">
                {isHindi ? "मर्चेंट डेमो देखें" : "Explore Merchant Demo"}
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-6 text-center">
          <Button variant="ghost" onClick={() => setVideo(true)} data-testid="gateway-watch-demo" className="text-slate-600 hover:text-indigo-600">
            <PlayCircle className="h-5 w-5 mr-1.5" /> {isHindi ? "प्रोडक्ट वीडियो डेमो देखें" : "Watch Product Demo"}
          </Button>
        </div>
      </div>
      <VideoModal open={video} onOpenChange={setVideo} />
    </div>
  );
}
