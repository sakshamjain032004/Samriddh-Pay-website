import React from "react";
import { Link } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { Linkedin, Twitter, Instagram, Youtube } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { lang, strings } = useLanguage();
  const f = strings?.footer || {};

  const links = [
    { label: lang === "hi" ? "होम" : "Home", to: "/" },
    { label: lang === "hi" ? "उत्पाद" : "Products", to: "/products" },
    { label: lang === "hi" ? "प्रक्रिया" : "How It Works", to: "/how-it-works" },
    { label: lang === "hi" ? "समाधान" : "Solutions", to: "/solutions" },
    { label: lang === "hi" ? "बाज़ार विश्लेषण" : "Market", to: "/market" },
    { label: lang === "hi" ? "बिजनेस मॉडल" : "Business Model", to: "/business-model" },
    { label: lang === "hi" ? "रोडमैप" : "Roadmap", to: "/future-plan" },
    { label: lang === "hi" ? "प्रभाव (Impact)" : "Impact", to: "/impact" },
    { label: lang === "hi" ? "निवेशक" : "Investors", to: "/investors" },
    { label: lang === "hi" ? "पिच डेक" : "Pitch Deck", to: "/pitch-deck" },
    { label: lang === "hi" ? "हमारे बारे में" : "About Us", to: "/about" },
    { label: lang === "hi" ? "संपर्क करें" : "Contact", to: "/contact" },
  ];

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-5 items-start">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-600">
              {lang === "hi"
                ? "किसानों, सत्यापित कृषि व्यापारियों और विनियमित ऋणदाताओं को जोड़ने वाला पारदर्शी बंद-लूप डिजिटल क्रेडिट इंफ्रास्ट्रक्चर।"
                : "Closed-loop agricultural credit and commerce infrastructure connecting farmers, verified merchants, and regulated lending partners."}
            </p>
            <div className="mt-4 text-xs text-slate-500 space-y-1">
              <p><strong>{lang === "hi" ? "पंजीकृत कार्यालय:" : "Registered Office:"}</strong> {lang === "hi" ? "टीएमयू यूनिवर्सिटी, मुरादाबाद, उत्तर प्रदेश" : "TMU University, Moradabad, UP"}</p>
              <p><strong>{lang === "hi" ? "ईमेल:" : "Email:"}</strong> <a href="mailto:sahajjain316@gmail.com" className="hover:text-indigo-600 transition">sahajjain316@gmail.com</a></p>
              <p><strong>{lang === "hi" ? "फोन:" : "Phone:"}</strong> <a href="tel:8982885204" className="hover:text-indigo-600 transition">+91 89828 85204</a></p>
            </div>
            <div className="mt-5 flex gap-2">
              {[Linkedin, Twitter, Instagram, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="social link"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-600"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 grid grid-cols-2 sm:grid-cols-4 gap-6">
            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-900">{lang === "hi" ? "प्लेटफॉर्म" : "Platform"}</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link to="/products" className="hover:text-indigo-600 transition">{lang === "hi" ? "उत्पाद विवरण" : "Products"}</Link></li>
                <li><Link to="/how-it-works" className="hover:text-indigo-600 transition">{lang === "hi" ? "प्रक्रिया" : "How It Works"}</Link></li>
                <li><Link to="/solutions" className="hover:text-indigo-600 transition">{lang === "hi" ? "समाधान" : "Solutions"}</Link></li>
                <li><Link to="/soil-test" className="hover:text-indigo-600 transition">{lang === "hi" ? "मिट्टी परीक्षण (सॉयल टेस्ट)" : "Soil Testing"}</Link></li>
                <li><Link to="/check-eligibility" className="hover:text-indigo-600 transition">{lang === "hi" ? "पात्रता जांच" : "Check Eligibility"}</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-900">{lang === "hi" ? "रणनीति व योजना" : "Strategy"}</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link to="/future-plan" className="hover:text-indigo-600 transition">{lang === "hi" ? "9-फेज रोडमैप" : "9-Phase Roadmap"}</Link></li>
                <li><Link to="/market" className="hover:text-indigo-600 transition">{lang === "hi" ? "बाज़ार विश्लेषण" : "Market Analysis"}</Link></li>
                <li><Link to="/business-model" className="hover:text-indigo-600 transition">{lang === "hi" ? "बिजनेस मॉडल" : "Business Model"}</Link></li>
                <li><Link to="/impact" className="hover:text-indigo-600 transition">{lang === "hi" ? "प्रभाव मूल्यांकन" : "Impact Metrics"}</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-900">{lang === "hi" ? "कंपनी व निवेशक" : "Company"}</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link to="/about" className="hover:text-indigo-600 transition">{lang === "hi" ? "हमारे बारे में" : "About Us"}</Link></li>
                <li><Link to="/investors" className="hover:text-indigo-600 transition">{lang === "hi" ? "निवेशक जानकारी" : "Investor Relations"}</Link></li>
                <li><Link to="/pitch-deck" className="hover:text-indigo-600 transition">{lang === "hi" ? "पिच डेक (18 स्लाइड)" : "Pitch Deck"}</Link></li>
                <li><Link to="/contact" className="hover:text-indigo-600 transition">{lang === "hi" ? "संपर्क करें" : "Contact Us"}</Link></li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold text-slate-900">{lang === "hi" ? "पोर्टल लॉगिन" : "Portals"}</h4>
              <ul className="space-y-2 text-sm text-slate-600">
                <li><Link to="/farmer/login" className="hover:text-indigo-600 transition">{lang === "hi" ? "किसान पोर्टल" : "Farmer Portal"}</Link></li>
                <li><Link to="/merchant/login" className="hover:text-indigo-600 transition">{lang === "hi" ? "व्यापारी पोर्टल" : "Merchant Portal"}</Link></li>
                <li><Link to="/login" className="hover:text-indigo-600 transition">{lang === "hi" ? "भूमिका चयन" : "Role Selector"}</Link></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Regulatory Disclosure Banner */}
        <div className="mt-10 rounded-2xl bg-slate-50 border border-slate-200/80 p-5 text-xs text-slate-600 leading-relaxed">
          <p className="font-semibold text-slate-800 mb-1">
            {lang === "hi" ? "नियामक एवं तकनीकी प्रकटीकरण (Regulatory & Product Notice):" : "Regulatory & Infrastructure Notice:"}
          </p>
          <p>
            {lang === "hi"
              ? "समृद्ध पे एक तकनीकी प्लेटफ़ॉर्म है, बैंक या एनबीएफसी नहीं। क्रेडिट उत्पाद, पात्रता, ऋण निर्णय, वितरण और पुनर्भुगतान लागू शर्तों तथा विनियमित ऋणदाता साझेदारों पर निर्भर होंगे। वेबसाइट पर दिखाए गए डेमो फीचर्स में प्रदर्शन डेटा का उपयोग किया जा सकता है।"
              : "Samriddh Pay is a technology platform and is not a bank or NBFC. Credit products, eligibility, lending decisions, disbursement, and repayment are subject to applicable terms and regulated lending partners. Demonstration features shown on this website may use simulated data."}
          </p>
        </div>

        {/* Quick Links Strip */}
        <div className="mt-8 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-slate-600">
          {links.map((l, idx) => (
            <Link key={idx} to={l.to} className="hover:text-indigo-600 transition">
              {l.label}
            </Link>
          ))}
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 sm:flex-row text-xs text-slate-500">
          <p>© 2026 {lang === "hi" ? "समृद्ध पे" : "Samriddh Pay"}. {lang === "hi" ? "सर्वाधिकार सुरक्षित। लागू यूपी स्टार्टअप (StartinUP) कार्यक्रम आवश्यकताओं और डिजिटल इंडिया सिद्धांतों के संरेखण में संरचित।" : "All rights reserved. Designed for alignment with applicable StartInUP startup program requirements and Digital India principles."}</p>
          <div className="flex gap-4">
            <Link to="/about" className="hover:text-indigo-600">{lang === "hi" ? "गोपनीयता नीति" : "Privacy Policy"}</Link>
            <Link to="/about" className="hover:text-indigo-600">{lang === "hi" ? "नियम एवं शर्तें" : "Terms & Conditions"}</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
