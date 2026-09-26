import React, { createContext, useContext, useState, useEffect } from "react";

export const translations = {
  hi: {
    // Header
    logoSubtitle: "किसान की तरक्की, आसान क्रेडिट के साथ",
    nav: {
      home: "होम",
      credit: "क्रेडिट",
      loans: "लोन",
      plans: "योजनाएँ",
      about: "हमारे बारे में",
      contact: "संपर्क करें"
    },
    login: "लॉग इन करें",
    getStarted: "शुरू करें →",

    // Hero Section
    hero: {
      badge: "🌱 किसानों के लिए आसान क्रेडिट",
      headlineStart: "किसान की जरूरत,",
      headlineEnd: "उसके हिसाब से क्रेडिट",
      description: "अपनी पात्रता जानें, सही क्रेडिट विकल्प देखें और अपने आवेदन को आसानी से ट्रैक करें।",
      primaryBtn: "अपनी पात्रता जांचें →",
      secondaryBtn: "क्रेडिट विकल्प देखें",
      supportingText: "किसान की तरक्की, देश की प्रगति",
      tagline: "सरल. सुरक्षित. भारत के किसानों के लिए।"
    },

    // Credit Eligibility Section
    eligibilitySection: {
      eyebrow: "पात्रता मूल्यांकन",
      heading: "जानें, आप कितने क्रेडिट के लिए पात्र हैं",
      description: "कुछ आसान जानकारी भरें और अपनी संभावित क्रेडिट पात्रता के बारे में जानें।",
      button: "पात्रता जांचें →",
      quickCardTitle: "त्वरित पात्रता जांच",
      quickCardSub: "बिना किसी कागजी झंझट के 2 मिनट में जानें",
      indicativeRange: "संभावित सीमा: ₹25,000 - ₹5,00,000",
      zeroImpact: "आपके सिबिल स्कोर पर कोई प्रभाव नहीं"
    },

    // Credit Options Section
    optionsSection: {
      eyebrow: "क्रेडिट विकल्प",
      heading: "अपनी जरूरत के हिसाब से सही विकल्प चुनें",
      description: "खेती, बीज, उपकरण और दूसरी जरूरतों के लिए उपलब्ध क्रेडिट विकल्प देखें।",
      button: "सभी विकल्प देखें →",
      categories: [
        {
          title: "फसल एवं मौसमी इनपुट",
          sub: "खाद, बीज और कीटनाशक के लिए",
          range: "₹10,000 - ₹2,00,000",
          tag: "सबसे लोकप्रिय"
        },
        {
          title: "कृषि उपकरण एवं मशीनरी",
          sub: "ट्रैक्टर, थ्रेशर और आधुनिक टूल्स",
          range: "₹50,000 - ₹10,00,000",
          tag: "आसान किस्तें"
        },
        {
          title: "सिंचाई एवं सौर पंप",
          sub: "ड्रिप इरिगेशन, बोरवेल व सोलर पंप",
          range: "₹25,000 - ₹5,00,000",
          tag: "सब्सिडी अनुकूल"
        },
        {
          title: "ग्रामीण व्यवसाय / कार्यशील पूंजी",
          sub: "कृषि सेवा केंद्र व ग्रामीण व्यापारियों हेतु",
          range: "₹1,00,000 - ₹15,00,000",
          tag: "व्यापार विस्तार"
        }
      ]
    },

    // How It Works Section
    howItWorks: {
      eyebrow: "सरल प्रक्रिया",
      heading: "क्रेडिट लेना आसान है",
      steps: [
        {
          n: "01",
          title: "अपनी जानकारी भरें",
          desc: "कुछ जरूरी जानकारी दें।"
        },
        {
          n: "02",
          title: "अपनी पात्रता जानें",
          desc: "उपलब्ध विकल्पों को समझें।"
        },
        {
          n: "03",
          title: "विकल्प चुनें",
          desc: "अपनी जरूरत के अनुसार विकल्प चुनें।"
        },
        {
          n: "04",
          title: "आवेदन ट्रैक करें",
          desc: "अपने आवेदन की स्थिति आसानी से देखें।"
        }
      ]
    },

    // Why Samriddh Pay Section
    whySection: {
      eyebrow: "हमारा भरोसा",
      heading: "क्यों चुनें समृद्ध पे?",
      cards: [
        {
          title: "आसान प्रक्रिया",
          desc: "सरल steps में अपनी जानकारी भरें और आगे बढ़ें।"
        },
        {
          title: "साफ जानकारी",
          desc: "विकल्प और जरूरी जानकारी आसान भाषा में समझें।"
        },
        {
          title: "आवेदन ट्रैक करें",
          desc: "अपने आवेदन की स्थिति कभी भी देखें।"
        },
        {
          title: "किसान-केंद्रित",
          desc: "किसानों की जरूरतों को ध्यान में रखकर बनाया गया अनुभव।"
        }
      ]
    },

    // Final CTA Section
    cta: {
      heading: "अपनी अगली खेती की जरूरत के लिए तैयार हैं?",
      description: "आज ही अपनी पात्रता जांचें और उपलब्ध क्रेडिट विकल्पों को समझें।",
      button: "शुरू करें →",
      demoButton: "डेमो वीडियो देखें"
    },

    // Footer
    footer: {
      brandName: "समृद्ध पे",
      subtitle: "किसान की तरक्की, आसान क्रेडिट के साथ",
      registeredOffice: "पंजीकृत कार्यालय: लेवल 4, आईटी पार्क, गोमती नगर, लखनऊ, उत्तर प्रदेश - 226010",
      investorRel: "निवेशक संपर्क: investors@samriddhpay.in",
      allRights: "© 2026 समृद्ध पे. सर्वाधिकार सुरक्षित। स्टार्टअप इंडिया (आवेदित) द्वारा समर्थित।",
      links: {
        home: "होम",
        credit: "क्रेडिट",
        loans: "लोन",
        plans: "योजनाएँ",
        about: "हमारे बारे में",
        contact: "संपर्क करें",
        privacy: "गोपनीयता नीति",
        terms: "नियम एवं शर्तें"
      }
    },

    // Common / Buttons / Feedback
    common: {
      submit: "जमा करें",
      continue: "आगे बढ़ें",
      back: "पीछे जाएं",
      loading: "लोड हो रहा है...",
      checkNow: "अभी जांचें",
      viewDetails: "विवरण देखें",
      applyNow: "आवेदन करें",
      trackNow: "ट्रैक करें",
      language: "हिन्दी",
      phone: "मोबाइल नंबर",
      aadhaar: "आधार नंबर",
      pincode: "पिन कोड",
      state: "राज्य",
      district: "जिला",
      landSize: "जमीन का आकार (एकड़/बीघा)",
      cropType: "मुख्य फसल",
      successMsg: "सफलतापूर्वक पूरा हुआ!",
      errorMsg: "कृपया सभी आवश्यक विवरण सही से भरें।"
    }
  },

  en: {
    // Header
    logoSubtitle: "Easy Credit for a Growing Farmer",
    nav: {
      home: "Home",
      credit: "Credit",
      loans: "Loans",
      plans: "Plans",
      about: "About Us",
      contact: "Contact"
    },
    login: "Log In",
    getStarted: "Get Started →",

    // Hero Section
    hero: {
      badge: "🌱 Easy Credit for Farmers",
      headlineStart: "Credit Built Around",
      headlineEnd: "Farmers' Needs",
      description: "Check your eligibility, explore the right credit options, and easily track your application.",
      primaryBtn: "Check My Eligibility →",
      secondaryBtn: "Explore Credit Options",
      supportingText: "Growing Farmers, Growing India",
      tagline: "Simple. Secure. Built for Bharat's Farmers."
    },

    // Credit Eligibility Section
    eligibilitySection: {
      eyebrow: "Eligibility Assessment",
      heading: "See How Much Credit You May Qualify For",
      description: "Share a few simple details to understand your potential credit eligibility.",
      button: "Check Eligibility →",
      quickCardTitle: "Instant Eligibility Check",
      quickCardSub: "Know your options in 2 minutes without physical paperwork",
      indicativeRange: "Indicative Range: ₹25,000 - ₹5,00,000",
      zeroImpact: "Zero impact on your existing credit score"
    },

    // Credit Options Section
    optionsSection: {
      eyebrow: "Credit Solutions",
      heading: "Choose the Right Option for Your Needs",
      description: "Explore available credit options for farming, seeds, equipment, and other needs.",
      button: "Explore All Options →",
      categories: [
        {
          title: "Crop & Seasonal Inputs",
          sub: "For seeds, fertilizers and crop nutrition",
          range: "₹10,000 - ₹2,00,000",
          tag: "Most Popular"
        },
        {
          title: "Farm Equipment & Tools",
          sub: "Tractors, rotavators, sprayers & harvesters",
          range: "₹50,000 - ₹10,00,000",
          tag: "Easy EMIs"
        },
        {
          title: "Irrigation & Solar Infrastructure",
          sub: "Drip systems, borewells & solar water pumps",
          range: "₹25,000 - ₹5,00,000",
          tag: "Subsidy Aligned"
        },
        {
          title: "Rural Business & Working Capital",
          sub: "For Krishi Seva Kendras & rural agri-dealers",
          range: "₹1,00,000 - ₹15,00,000",
          tag: "Scale Operations"
        }
      ]
    },

    // How It Works Section
    howItWorks: {
      eyebrow: "Simple Steps",
      heading: "Getting Credit Is Simple",
      steps: [
        {
          n: "01",
          title: "Enter Your Details",
          desc: "Share a few required details."
        },
        {
          n: "02",
          title: "Check Your Eligibility",
          desc: "Understand the available options."
        },
        {
          n: "03",
          title: "Choose an Option",
          desc: "Choose what fits your needs."
        },
        {
          n: "04",
          title: "Track Your Application",
          desc: "Easily check your application status."
        }
      ]
    },

    // Why Samriddh Pay Section
    whySection: {
      eyebrow: "Our Trust",
      heading: "Why Samriddh Pay?",
      cards: [
        {
          title: "Simple Process",
          desc: "Follow simple steps and move forward with ease."
        },
        {
          title: "Clear Information",
          desc: "Understand your options in simple language."
        },
        {
          title: "Track Your Application",
          desc: "Check your application status anytime."
        },
        {
          title: "Built for Farmers",
          desc: "An experience designed around farmers' needs."
        }
      ]
    },

    // Final CTA Section
    cta: {
      heading: "Ready for Your Next Farming Need?",
      description: "Check your eligibility and explore available credit options today.",
      button: "Get Started →",
      demoButton: "Watch Product Demo"
    },

    // Footer
    footer: {
      brandName: "Samriddh Pay",
      subtitle: "Easy Credit for a Growing Farmer",
      registeredOffice: "Registered Office: Level 4, IT Park, Gomti Nagar, Lucknow, UP - 226010",
      investorRel: "Investor Relations: investors@samriddhpay.in",
      allRights: "© 2026 Samriddh Pay. All rights reserved. Recognized by Startup India (Applied).",
      links: {
        home: "Home",
        credit: "Credit",
        loans: "Loans",
        plans: "Plans",
        about: "About Us",
        contact: "Contact",
        privacy: "Privacy Policy",
        terms: "Terms & Conditions"
      }
    },

    // Common / Buttons / Feedback
    common: {
      submit: "Submit",
      continue: "Continue",
      back: "Back",
      loading: "Loading...",
      checkNow: "Check Now",
      viewDetails: "View Details",
      applyNow: "Apply Now",
      trackNow: "Track Now",
      language: "English",
      phone: "Mobile Number",
      aadhaar: "Aadhaar Number",
      pincode: "PIN Code",
      state: "State",
      district: "District",
      landSize: "Land Size (Acres/Bigha)",
      cropType: "Primary Crop",
      successMsg: "Completed successfully!",
      errorMsg: "Please provide valid information."
    }
  }
};

const LanguageContext = createContext({
  lang: "hi",
  setLang: () => {},
  t: () => "",
  strings: translations.hi
});

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem("samriddh_lang");
      return saved === "en" || saved === "hi" ? saved : "hi";
    } catch {
      return "hi";
    }
  });

  const setLang = (newLang) => {
    if (newLang === "en" || newLang === "hi") {
      setLangState(newLang);
      try {
        localStorage.setItem("samriddh_lang", newLang);
      } catch (err) {
        console.error("Failed to save language to localStorage", err);
      }
    }
  };

  const strings = translations[lang] || translations.hi;

  const t = (path, fallback = "") => {
    if (!path) return fallback;
    const parts = path.split(".");
    let curr = strings;
    for (const p of parts) {
      if (curr && typeof curr === "object" && p in curr) {
        curr = curr[p];
      } else {
        return fallback;
      }
    }
    return typeof curr === "string" ? curr : fallback || curr;
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, strings }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return ctx;
}
