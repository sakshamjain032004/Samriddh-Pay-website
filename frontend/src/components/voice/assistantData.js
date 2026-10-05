/**
 * SAMRIDDH PAY — VOICE ASSISTANT 2.0 KNOWLEDGE BASE & INTENT ROUTER
 * 
 * Deterministic, claim-safe, context-aware bilingual guide for the Samriddh Pay platform.
 * Scope: Phase 1 (Core), Phase 2 (Credit Discovery & Soil), Phase 3 (Farmer 2.0), Phase 4 (Merchant 2.0).
 * Phase 5+ features are explicitly designated as Planned / Roadmap.
 */

// Context determination helper
export function resolveAssistantContext(pathname, userRole) {
  if (pathname.startsWith("/farmer")) return "farmer";
  if (pathname.startsWith("/merchant")) return "merchant";
  if (pathname === "/soil-test") return "soil-test";
  if (userRole === "farmer") return "farmer";
  if (userRole === "merchant") return "merchant";
  return "public";
}

// Context-aware welcome messages
export function getWelcomeMessage(context, isHindi) {
  if (context === "farmer") {
    return isHindi
      ? {
          id: "welcome-farmer",
          sender: "bot",
          title: "किसान डैशबोर्ड",
          text: "आप किसान अनुभाग में हैं। किसान प्रोफ़ाइल, खेत व खसरा विवरण, मिट्टी जांच या सांकेतिक मूल्यांकन में मदद चाहिए?",
          actions: [
            { label: "किसान डैशबोर्ड →", to: "/farmer/dashboard" },
            { label: "खेत व खसरा जोड़ें →", to: "/farmer/land" },
          ],
        }
      : {
          id: "welcome-farmer",
          sender: "bot",
          title: "Farmer Dashboard",
          text: "You're in the Farmer section. Need help with your farm profile, land & Khasra records, soil test, or indicative assessment?",
          actions: [
            { label: "Farmer Dashboard →", to: "/farmer/dashboard" },
            { label: "My Land & Khasra →", to: "/farmer/land" },
          ],
        };
  }

  if (context === "merchant") {
    return isHindi
      ? {
          id: "welcome-merchant",
          sender: "bot",
          title: "मर्चेंट डैशबोर्ड",
          text: "आप मर्चेंट अनुभाग में हैं। मैं दुकान विवरण, उत्पाद कैटलॉग, इन्वेंटरी या किसान अनुरोध में मदद कर सकता हूँ।",
          actions: [
            { label: "मर्चेंट डैशबोर्ड →", to: "/merchant/dashboard" },
            { label: "उत्पाद कैटलॉग →", to: "/merchant/products" },
          ],
        }
      : {
          id: "welcome-merchant",
          sender: "bot",
          title: "Merchant Dashboard",
          text: "You're in the Merchant section. I can help with shop details, products, inventory, or farmer requests.",
          actions: [
            { label: "Merchant Dashboard →", to: "/merchant/dashboard" },
            { label: "Product Catalog →", to: "/merchant/products" },
          ],
        };
  }

  if (context === "soil-test") {
    return isHindi
      ? {
          id: "welcome-soil",
          sender: "bot",
          title: "मिट्टी जांच केंद्र",
          text: "आप मिट्टी जांच पेज पर हैं। मैं पैकेज, डोरस्टेप सैंपल पिकअप या जांच प्रक्रिया समझा सकता हूँ।",
          actions: [
            { label: "पैकेज व प्रक्रिया देखें →", to: "/soil-test" },
          ],
        }
      : {
          id: "welcome-soil",
          sender: "bot",
          title: "Soil Testing Service",
          text: "You're viewing Soil Test. I can explain testing packages, sample pickup, or the testing flow.",
          actions: [
            { label: "Explore Packages →", to: "/soil-test" },
          ],
        };
  }

  // Public / Home context default
  return isHindi
    ? {
        id: "welcome-public",
        sender: "bot",
        title: "समृद्ध पे सहायक",
        text: "नमस्ते! मैं समृद्ध पे सहायक हूँ। आप मुझसे किसान प्रक्रिया, मर्चेंट टूल्स, मिट्टी जांच या प्लेटफ़ॉर्म के बारे में पूछ सकते हैं।",
        actions: [
          { label: "प्रक्रिया देखें →", to: "/how-it-works" },
          { label: "सांकेतिक पात्रता →", to: "/check-eligibility" },
        ],
      }
    : {
        id: "welcome-public",
        sender: "bot",
        title: "Samriddh Pay Assistant",
        text: "Hello! I am the Samriddh Pay Assistant. Ask me about our farmer journey, merchant tools, soil testing, or platform workflows.",
        actions: [
          { label: "See How It Works →", to: "/how-it-works" },
          { label: "Check Eligibility →", to: "/check-eligibility" },
        ],
      };
}

// Role-aware Quick Action Chips
export function getQuickPills(context, isHindi) {
  if (context === "farmer") {
    return isHindi
      ? [
          { label: "🌾 किसान प्रोफ़ाइल", q: "किसान प्रोफ़ाइल कैसे प्रबंधित करें?" },
          { label: "📍 खेत व खसरा", q: "खसरा नंबर और जमीन कहां जोड़ें?" },
          { label: "🌱 फसल चक्र", q: "फसल विवरण कैसे दर्ज करें?" },
          { label: "🧪 मिट्टी जांच", q: "मुफ्त मिट्टी जांच कैसे करवाएं?" },
          { label: "📦 कृषि जरूरतें", q: "खाद-बीज आवश्यकताएं कैसे भेजें?" },
          { label: "📋 मेरे आवेदन", q: "आवेदन की स्थिति कहां देखें?" },
          { label: "🔑 लॉगिन मदद", q: "किसान लॉगिन कैसे करें?" },
        ]
      : [
          { label: "🌾 Farm Profile", q: "How to manage my farm profile?" },
          { label: "📍 Land & Khasra", q: "Where can I add my land and Khasra details?" },
          { label: "🌱 Crop Profile", q: "How to record crop cultivation cycles?" },
          { label: "🧪 Soil Test", q: "How does free soil testing work?" },
          { label: "📦 Farm Needs", q: "How to submit seasonal farm needs?" },
          { label: "📋 My Applications", q: "Where can I view my applications?" },
          { label: "🔑 Login Help", q: "How to log in as a farmer?" },
        ];
  }

  if (context === "merchant") {
    return isHindi
      ? [
          { label: "🏪 मेरी दुकान", q: "कृषि केंद्र दुकान प्रोफ़ाइल कैसे देखें?" },
          { label: "📦 उत्पाद सूची", q: "उत्पाद कैटलॉग कैसे प्रबंधित करें?" },
          { label: "📊 इन्वेंटरी स्टॉक", q: "स्टॉक और इन्वेंटरी कैसे ट्रैक करें?" },
          { label: "📨 किसान अनुरोध", q: "किसानों के अनुरोध का जवाब कैसे दें?" },
          { label: "🔔 सूचनाएं", q: "मर्चेंट नोटिफिकेशन कहां देखें?" },
          { label: "💳 सेटलमेंट डेमो", q: "सेटलमेंट डेमो कैसे काम करता है?" },
        ]
      : [
          { label: "🏪 My Shop", q: "How to update Krishi Kendra shop profile?" },
          { label: "📦 Products", q: "How to manage agricultural product catalog?" },
          { label: "📊 Inventory", q: "How to track stock and inventory?" },
          { label: "📨 Farmer Requests", q: "How to respond to farmer input requests?" },
          { label: "🔔 Notifications", q: "Where to view merchant alerts?" },
          { label: "💳 Settlement Demo", q: "How does the settlement demo work?" },
        ];
  }

  // Public / Home context
  return isHindi
    ? [
        { label: "ℹ️ यह कैसे काम करता है?", q: "समृद्ध पे कैसे काम करता है?" },
        { label: "🌾 किसान लॉगिन", q: "किसान लॉगिन कैसे करें?" },
        { label: "🏪 मर्चेंट लॉगिन", q: "मर्चेंट लॉगिन कैसे करें?" },
        { label: "🧪 मिट्टी जांच", q: "मिट्टी जांच कैसे होती है?" },
        { label: "📋 सांकेतिक पात्रता", q: "सांकेतिक पात्रता क्या है?" },
        { label: "🔑 डेमो एक्सेस", q: "डेमो लॉगिन क्रेडेंशियल बताएं" },
      ]
    : [
        { label: "ℹ️ How It Works", q: "How does Samriddh Pay work?" },
        { label: "🌾 Farmer Login", q: "How to log in as a farmer?" },
        { label: "🏪 Merchant Login", q: "How to log in as a merchant?" },
        { label: "🧪 Soil Test", q: "How does soil testing work?" },
        { label: "📋 Indicative Eligibility", q: "How does indicative eligibility work?" },
        { label: "🔑 Demo Access", q: "Show me demo login credentials" },
      ];
}

// Strip markdown & special symbols for clean text-to-speech
export function sanitizeForSpeech(text) {
  if (!text) return "";
  return text
    .replace(/[•*#_`~→←]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * DETERMINISTIC INTENT RESOLVER & KNOWLEDGE BASE
 */
export function resolveIntentAndRespond(rawQuery, isHindi) {
  const q = (rawQuery || "").toLowerCase().trim();

  // 1. SENSITIVE DATA GUARD (Security & Privacy)
  if (
    q.includes("aadhaar") || q.includes("aadhar") || q.includes("आधार") ||
    q.includes("pan card") || q.includes("पैन") ||
    q.includes("otp") || q.includes("ओटीपी") ||
    q.includes("cvv") || q.includes("pin") || q.includes("पिन") ||
    q.includes("password") || q.includes("पासवर्ड")
  ) {
    // Only trigger sensitive guard if user is sharing or asking to enter sensitive data
    if (
      /\d{4}/.test(q) || q.includes("my aadhaar") || q.includes("मेरा आधार") ||
      q.includes("mera aadhaar") || q.includes("enter aadhaar") || q.includes("डालूं") ||
      q.includes("share") || q.includes("शेयर") || q.includes("otp") || q.includes("password")
    ) {
      return isHindi
        ? {
            title: "डेटा गोपनीयता व सुरक्षा",
            text: "सुरक्षा कारणों से कृपया चैट में कभी भी आधार, पैन, ओटीपी या बैंक पासवर्ड साझा न करें। अपनी प्रोफ़ाइल में सुरक्षित डेमो केवाईसी का उपयोग करें।",
            actions: [{ label: "सुरक्षित केवाईसी डेमो →", to: "/farmer/kyc" }],
          }
        : {
            title: "Security & Privacy Notice",
            text: "For your safety, please never share Aadhaar, PAN, OTP, or banking passwords in chat. Please use the secure masked fields in your profile or KYC section.",
            actions: [{ label: "Open Secure KYC Demo →", to: "/farmer/kyc" }],
          };
    }
  }

  // 2. DEMO CREDENTIALS (Strictly on explicit request)
  if (
    (q.includes("demo") || q.includes("डेमो") || q.includes("क्रेडेंशियल") || q.includes("credential")) &&
    (q.includes("password") || q.includes("login") || q.includes("access") || q.includes("पासवर्ड") || q.includes("लॉगिन") || q.includes("user") || q.includes("नंबर") || q.includes("number"))
  ) {
    return isHindi
      ? {
          title: "डेमो क्रेडेंशियल",
          text: "परीक्षण हेतु डेमो क्रेडेंशियल:\n• किसान डेमो: 9000000001 (पासवर्ड: Farmer@123)\n• मर्चेंट डेमो: 9000000002 (पासवर्ड: Merchant@123)\nयह केवल डेमो व प्रोटोटाइप परीक्षण के लिए है।",
          actions: [
            { label: "किसान लॉगिन →", to: "/farmer/login" },
            { label: "मर्चेंट लॉगिन →", to: "/merchant/login" },
          ],
        }
      : {
          title: "Demo Credentials",
          text: "Demo credentials for testing:\n• Farmer Demo: 9000000001 (Password: Farmer@123)\n• Merchant Demo: 9000000002 (Password: Merchant@123)\nThese are strictly for prototype demonstration.",
          actions: [
            { label: "Go to Farmer Login →", to: "/farmer/login" },
            { label: "Go to Merchant Login →", to: "/merchant/login" },
          ],
        };
  }

  // 3. SAFE FINANCIAL RESPONSE POLICY (Disclaimers & Regulation)
  if (
    q.includes("loan milega") || q.includes("loan chahiye") || q.includes("how much loan") ||
    q.includes("can i get a loan") || q.includes("will i get approved") || q.includes("interest rate") ||
    q.includes("ब्याज दर") || q.includes("byaj") || q.includes("byaaj") || q.includes("लोन मिलेगा") ||
    q.includes("लोन चाहिए") || q.includes("approval") || q.includes("sanction") || q.includes("disburs") ||
    q.includes("rbi") || q.includes("cibil") || q.includes("t+1") || q.includes("instant approval") ||
    q.includes("guarantee") || q.includes("गारंटी")
  ) {
    return isHindi
      ? {
          title: "सांकेतिक वित्तीय नीति",
          text: "वर्तमान समृद्ध पे अनुभव डेमो और सांकेतिक वर्कफ़्लो प्रदान करता है। जहां लागू हो, अंतिम क्रेडिट निर्णय संबंधित विनियमित ऋण साझेदार, उत्पाद मानदंड, दस्तावेज़ सत्यापन और अंडरराइटिंग पर निर्भर करेंगे।",
          actions: [
            { label: "सांकेतिक पात्रता जांचें →", to: "/farmer/eligibility" },
            { label: "लोन विकल्प देखें →", to: "/loan-options" },
          ],
        }
      : {
          title: "Financial Framework Notice",
          text: "The current Samriddh Pay experience provides demo and indicative workflows. Final credit decisions, where applicable, would depend on participating regulated lending partners, product criteria, document verification, and underwriting.",
          actions: [
            { label: "Check Indicative Limit →", to: "/farmer/eligibility" },
            { label: "Explore Loan Options →", to: "/loan-options" },
          ],
        };
  }

  // 4. FUTURE ROADMAP / PHASE 5+ QUESTIONS
  if (
    q.includes("phase 5") || q.includes("phase 6") || q.includes("phase 7") ||
    q.includes("future plan") || q.includes("future") || q.includes("roadmap") ||
    q.includes("रोडमैप") || q.includes("भविष्य") || q.includes("coming next") ||
    q.includes("अगला क्या") || q.includes("आगे की योजना")
  ) {
    return isHindi
      ? {
          title: "उत्पाद रोडमैप",
          text: "यह सुविधा भविष्य के रोडमैप का हिस्सा है और अभी लागू नहीं की गई है। वर्तमान संस्करण में चरण 1 से चरण 4 (किसान 2.0 और मर्चेंट 2.0) पूरी तरह सक्रिय हैं।",
          actions: [{ label: "रोडमैप देखें →", to: "/future-plan" }],
        }
      : {
          title: "Product Roadmap",
          text: "That capability is part of the planned roadmap and is not currently implemented. The current release covers Phase 1 through Phase 4 (Farmer 2.0 and Merchant 2.0).",
          actions: [{ label: "View Roadmap →", to: "/future-plan" }],
        };
  }

  // 5. SOIL TESTING
  if (
    q.includes("soil") || q.includes("मिट्टी") || q.includes("mitti") ||
    q.includes("soil test") || q.includes("जांच") || q.includes("sample")
  ) {
    return isHindi
      ? {
          title: "निःशुल्क मिट्टी जांच",
          text: "Soil Test पेज पर पैकेज चुनें, अपने खेत का विवरण भरें और जांच के लिए डोरस्टेप सैंपल पिकअप स्लॉट तय करें। जांच रिपोर्ट के अनुसार संतुलित खाद सुझाव भी मिलते हैं।",
          actions: [{ label: "मिट्टी जांच खोलें →", to: "/soil-test" }],
        }
      : {
          title: "Soil Health Testing",
          text: "On the Soil Test page, select a testing package, submit your farm details, and schedule doorstep sample pickup to receive verified soil health parameters and input guidance.",
          actions: [{ label: "Open Soil Test →", to: "/soil-test" }],
        };
  }

  // 6. FARMER LAND & KHASRA
  if (
    q.includes("khasra") || q.includes("खसरा") || q.includes("land") ||
    q.includes("जमीन") || q.includes("खेत") || q.includes("zameen") ||
    q.includes("jameen") || q.includes("acre") || q.includes("रकबा")
  ) {
    return isHindi
      ? {
          title: "खेत व खसरा विवरण",
          text: "आप My Land & Khasra Records सेक्शन में खसरा नंबर, रकबा (एकड़), मालिकाना हक और सिंचाई के साधन जोड़ व प्रबंधित कर सकते हैं।",
          actions: [{ label: "Land Records खोलें →", to: "/farmer/land" }],
        }
      : {
          title: "Land & Khasra Records",
          text: "You can add and manage your agricultural land parcels, Khasra survey numbers, acreage, ownership type, and irrigation sources in the Land Records section.",
          actions: [{ label: "Open My Land →", to: "/farmer/land" }],
        };
  }

  // 7. FARMER CROPS
  if (
    q.includes("crop") || q.includes("फसल") || q.includes("fasal") ||
    q.includes("rabi") || q.includes("kharif") || q.includes("zaid") ||
    q.includes("बुवाई") || q.includes("रबी") || q.includes("खरीफ") ||
    q.includes("sowing") || q.includes("harvest")
  ) {
    return isHindi
      ? {
          title: "फसल चक्र प्रबंधन",
          text: "Crop Cycles सेक्शन में रबी, खरीफ व जायद की फसलों का रकबा, बुवाई की तारीख, विकास अवस्था और अनुमानित कटाई समय दर्ज कर सकते हैं।",
          actions: [{ label: "फसल चक्र खोलें →", to: "/farmer/crops" }],
        }
      : {
          title: "Crop Cultivation Cycles",
          text: "Track your seasonal crop cultivation cycles across Kharif, Rabi, and Zaid seasons, including sowing dates, growth stages, and estimated harvest timelines.",
          actions: [{ label: "Open Crop Cycles →", to: "/farmer/crops" }],
        };
  }

  // 8. FARM NEEDS (Fertilizer, Seeds, Agri Inputs)
  if (
    q.includes("farm need") || q.includes("fertilizer") || q.includes("khad") ||
    q.includes("खाद") || q.includes("seed") || q.includes("beej") ||
    q.includes("बीज") || q.includes("urea") || q.includes("dap") ||
    q.includes("यूरिया") || q.includes("डीएपी") || q.includes("spray") ||
    q.includes("कीटनाशक") || q.includes("pesticide")
  ) {
    return isHindi
      ? {
          title: "कृषि इनपुट आवश्यकताएं",
          text: "Farm Needs सेक्शन में आगामी बुवाई के लिए आवश्यक यूरिया, डीएपी, बीज या कीटनाशकों की आवश्यकता दर्ज करें ताकि नजदीकी कृषि केंद्र से कोटेशन मिल सके।",
          actions: [{ label: "Farm Needs खोलें →", to: "/farmer/farm-needs" }],
        }
      : {
          title: "Seasonal Farm Needs",
          text: "Submit your seasonal farm requirements such as fertilizers, certified seeds, crop protection, or equipment to coordinate with local Krishi Kendras.",
          actions: [{ label: "Open Farm Needs →", to: "/farmer/farm-needs" }],
        };
  }

  // 9. INDICATIVE ELIGIBILITY
  if (
    q.includes("eligib") || q.includes("patrata") || q.includes("पात्रता") ||
    q.includes("limit") || q.includes("सीमा") || q.includes("indicative")
  ) {
    return isHindi
      ? {
          title: "सांकेतिक इनपुट पात्रता",
          text: "सांकेतिक पात्रता कैलकुलेटर आपकी जमीन, फसल और मिट्टी जांच के आधार पर एक अनुमानित मौसमी इनपुट क्रेडिट सीमा दर्शाता है। यह अंतिम स्वीकृति नहीं है।",
          actions: [{ label: "सांकेतिक पात्रता देखें →", to: "/farmer/eligibility" }],
        }
      : {
          title: "Indicative Input Eligibility",
          text: "The indicative eligibility calculator estimates a seasonal input limit based on your land holding, crop type, and soil test status for planning purposes.",
          actions: [{ label: "Open Indicative Eligibility →", to: "/farmer/eligibility" }],
        };
  }

  // 10. FARMER APPLICATIONS
  if (
    q.includes("application") || q.includes("aavedan") || q.includes("आवेदन") ||
    q.includes("status") || q.includes("स्थिति") || q.includes("track")
  ) {
    return isHindi
      ? {
          title: "आवेदन स्थिति",
          text: "My Applications सेक्शन में आप अपने मौसमी इनपुट आवेदनों की प्रगति और चरणबद्ध स्थिति को ट्रैक कर सकते हैं।",
          actions: [{ label: "आवेदन स्थिति देखें →", to: "/farmer/applications" }],
        }
      : {
          title: "My Applications",
          text: "Track the status of your seasonal input applications across stages from submission and verification to merchant coordination.",
          actions: [{ label: "Open My Applications →", to: "/farmer/applications" }],
        };
  }

  // 11. MERCHANT INVENTORY & STOCK
  if (
    q.includes("inventory") || q.includes("stock") || q.includes("स्टॉक") ||
    q.includes("इन्वेंटरी") || q.includes("reorder") || q.includes("खत्म")
  ) {
    return isHindi
      ? {
          title: "इन्वेंटरी व स्टॉक",
          text: "मर्चेंट इन्वेंटरी सेक्शन में आप उपलब्ध स्टॉक मात्रा, सुरक्षा रीऑर्डर अलर्ट और कृषि सामग्री की उपलब्धता को रीयल-टाइम में ट्रैक कर सकते हैं।",
          actions: [{ label: "इन्वेंटरी खोलें →", to: "/merchant/inventory" }],
        }
      : {
          title: "Inventory & Stock",
          text: "Monitor real-time inventory levels, track available stock units, and receive reorder alerts before essential agricultural inputs run out.",
          actions: [{ label: "Open Inventory →", to: "/merchant/inventory" }],
        };
  }

  // 12. MERCHANT PRODUCTS
  if (
    q.includes("product") || q.includes("catalog") || q.includes("उत्पाद") ||
    q.includes("utpad") || q.includes("price") || q.includes("मूल्य") ||
    q.includes("सामग्री") || q.includes("item")
  ) {
    return isHindi
      ? {
          title: "उत्पाद कैटलॉग",
          text: "मर्चेंट अपने कृषि केंद्र के लिए उर्वरक, बीज, कीटनाशक व उपकरणों के उत्पाद कैटलॉग और मूल्य सूची को प्रबंधित कर सकते हैं।",
          actions: [{ label: "उत्पाद कैटलॉग खोलें →", to: "/merchant/products" }],
        }
      : {
          title: "Product Catalog",
          text: "Maintain your multi-category agricultural product catalog including fertilizers, certified seeds, crop protection, and equipment with current pricing.",
          actions: [{ label: "Open Products →", to: "/merchant/products" }],
        };
  }

  // 13. MERCHANT REQUESTS (Farmer Inbound Requests)
  if (
    q.includes("request") || q.includes("quotation") || q.includes("अनुरोध") ||
    q.includes("कोटेशन") || q.includes("anurodh") || q.includes("inbound")
  ) {
    return isHindi
      ? {
          title: "किसान इनपुट अनुरोध",
          text: "मर्चेंट अपने सेवा क्षेत्र के किसानों द्वारा भेजी गई खाद-बीज आवश्यकताओं की समीक्षा कर सकते हैं और डिजिटल कोटेशन भेज सकते हैं।",
          actions: [{ label: "किसान अनुरोध खोलें →", to: "/merchant/requests" }],
        }
      : {
          title: "Farmer Input Requests",
          text: "Review inbound seasonal input requests from local farmers, prepare price quotations, and update request fulfillment status.",
          actions: [{ label: "Open Farmer Requests →", to: "/merchant/requests" }],
        };
  }

  // 14. MERCHANT SHOP & SERVICE AREA
  if (
    q.includes("shop") || q.includes("store") || q.includes("दुकान") ||
    q.includes("kendra") || q.includes("केंद्र") || q.includes("coverage") ||
    q.includes("tehsil") || q.includes("क्षेत्र")
  ) {
    return isHindi
      ? {
          title: "कृषि केंद्र दुकान प्रोफ़ाइल",
          text: "Shop Details सेक्शन में अपनी दुकान का प्रकार, खुलने-बंद होने का समय और सेवा क्षेत्र के गांवों व तहसीलों को कॉन्फ़िगर करें।",
          actions: [{ label: "दुकान विवरण खोलें →", to: "/merchant/shop" }],
        }
      : {
          title: "Krishi Kendra Storefront",
          text: "Configure your Krishi Kendra storefront details and select the local villages and tehsils included in your service coverage area.",
          actions: [{ label: "Open Shop Details →", to: "/merchant/shop" }],
        };
  }

  // 15. MERCHANT SETTLEMENT DEMO
  if (
    q.includes("settlement") || q.includes("सेटलमेंट") || q.includes("payout") ||
    q.includes("भुगतान") || q.includes("payment demo")
  ) {
    return isHindi
      ? {
          title: "सेटलमेंट डेमो (केवल-दृश्य)",
          text: "सेटलमेंट डैशबोर्ड लेन-देन समाधान और बिलिंग रिकॉर्ड का एक केवल-दृश्य (view-only) प्रोटोटाइप प्रस्तुत करता है। समृद्ध पे स्वयं फंड कस्टडी नहीं रखता।",
          actions: [{ label: "सेटलमेंट डेमो खोलें →", to: "/merchant/settlements" }],
        }
      : {
          title: "Settlement Demo (View-Only)",
          text: "The settlement dashboard provides a view-only demonstration of transaction reconciliation and billing records. Samriddh Pay does not hold or disburse funds.",
          actions: [{ label: "Open Settlement Demo →", to: "/merchant/settlements" }],
        };
  }

  // 16. MERCHANT PROFILE & ONBOARDING
  if (
    q.includes("merchant profile") || q.includes("व्यापारी प्रोफाइल") ||
    q.includes("dealer profile") || q.includes("मर्चेंट प्रोफाइल")
  ) {
    return isHindi
      ? {
          title: "मर्चेंट प्रोफ़ाइल",
          text: "अपने कृषि सेवा केंद्र का आधिकारिक नाम, मालिक का विवरण, संपर्क जानकारी और व्यापारिक घंटे अपडेट करें।",
          actions: [{ label: "मर्चेंट प्रोफ़ाइल खोलें →", to: "/merchant/profile" }],
        }
      : {
          title: "Merchant Profile",
          text: "Manage your registered Krishi Seva Kendra business identity, operating hours, store license details, and contact information.",
          actions: [{ label: "Open Merchant Profile →", to: "/merchant/profile" }],
        };
  }

  // 17. FARMER PROFILE
  if (
    q.includes("farmer profile") || q.includes("किसान प्रोफाइल") ||
    q.includes("farm profile") || q.includes("किसान प्रोफ़ाइल")
  ) {
    return isHindi
      ? {
          title: "किसान प्रोफ़ाइल",
          text: "किसान डैशबोर्ड में आप अपनी व्यक्तिगत जानकारी, गाँव, जिला, राज्य और कृषि प्रोफ़ाइल पूर्णता स्थिति देख सकते हैं।",
          actions: [{ label: "किसान डैशबोर्ड खोलें →", to: "/farmer/dashboard" }],
        }
      : {
          title: "Farmer Profile",
          text: "Your farm profile records basic farmer information, village, district, state, and primary contact details for input planning.",
          actions: [{ label: "Open Farmer Dashboard →", to: "/farmer/dashboard" }],
        };
  }

  // 18. NOTIFICATIONS & ALERTS
  if (
    q.includes("notification") || q.includes("alert") || q.includes("सूचना") ||
    q.includes("अलर्ट") || q.includes("message") || q.includes("संदेश")
  ) {
    return isHindi
      ? {
          title: "सूचनाएं व अलर्ट",
          text: "अपने इनबॉक्स में कृषि सलाह, आवेदन अपडेट, इनपुट आवश्यकता की स्थिति और महत्वपूर्ण सिस्टम अलर्ट देखें।",
          actions: [{ label: "सूचनाएं देखें →", to: "/farmer/notifications" }],
        }
      : {
          title: "Notifications & Alerts",
          text: "View your latest system alerts, input requirement updates, seasonal advisories, and status notifications in one central inbox.",
          actions: [{ label: "Open Notifications →", to: "/farmer/notifications" }],
        };
  }

  // 19. MERCHANT LOGIN
  if (
    (q.includes("merchant") || q.includes("मर्चेंट") || q.includes("dealer") || q.includes("दुकानदार") || q.includes("व्यापारी")) &&
    (q.includes("login") || q.includes("लॉगिन") || q.includes("sign in") || q.includes("साइन इन"))
  ) {
    return isHindi
      ? {
          title: "मर्चेंट लॉगिन",
          text: "कृषि इनपुट व्यापारी अपने 10 अंकों के मोबाइल नंबर और पासवर्ड से लॉगिन कर सकते हैं। डेमो के लिए 9000000002 का उपयोग करें।",
          actions: [{ label: "मर्चेंट लॉगिन पर जाएं →", to: "/merchant/login" }],
        }
      : {
          title: "Merchant Login",
          text: "Agri-input merchants and Krishi Seva Kendra dealers can access their merchant dashboard with their registered mobile number and password.",
          actions: [{ label: "Go to Merchant Login →", to: "/merchant/login" }],
        };
  }

  // 20. FARMER LOGIN
  if (
    q.includes("farmer login") || q.includes("किसान लॉगिन") ||
    (q.includes("login") && (q.includes("farmer") || q.includes("kisan") || q.includes("किसान"))) ||
    q === "login" || q === "लॉगिन" || q.includes("how to log in")
  ) {
    return isHindi
      ? {
          title: "किसान लॉगिन",
          text: "किसान अपने 10 अंकों के मोबाइल नंबर और पासवर्ड से लॉगिन कर सकते हैं। डेमो एक्सेस हेतु 9000000001 (पासवर्ड: Farmer@123) उपलब्ध है।",
          actions: [{ label: "किसान लॉगिन पर जाएं →", to: "/farmer/login" }],
        }
      : {
          title: "Farmer Login",
          text: "Farmers can log in using their 10-digit mobile number and password. For quick demo access, use 9000000001 with password Farmer@123.",
          actions: [{ label: "Go to Farmer Login →", to: "/farmer/login" }],
        };
  }

  // 21. PRESENTATION: "WHAT CAN A FARMER DO?"
  if (
    q.includes("what can a farmer do") || q.includes("farmer kya kar sakta") ||
    q.includes("किसान क्या कर सकता") || q.includes("farmer feature")
  ) {
    return isHindi
      ? {
          title: "किसान सुविधाएँ (Farmer 2.0)",
          text: "किसान अपनी प्रोफ़ाइल पूरी कर सकते हैं, खसरा व जमीन जोड़ सकते हैं, फसल चक्र दर्ज कर सकते हैं, मुफ्त मिट्टी जांच बुक कर सकते हैं, और सांकेतिक इनपुट पात्रता देख सकते हैं।",
          actions: [
            { label: "किसान डैशबोर्ड →", to: "/farmer/dashboard" },
            { label: "मिट्टी जांच →", to: "/soil-test" },
          ],
        }
      : {
          title: "Farmer 2.0 Capabilities",
          text: "A farmer can complete their agricultural profile, record land and Khasra details, track crop cycles, request free soil testing, submit seasonal input needs, and view indicative credit assessments.",
          actions: [
            { label: "Farmer Dashboard →", to: "/farmer/dashboard" },
            { label: "Soil Testing →", to: "/soil-test" },
          ],
        };
  }

  // 22. PRESENTATION: "WHAT CAN A MERCHANT DO?"
  if (
    q.includes("what can a merchant do") || q.includes("merchant kya kar sakta") ||
    q.includes("मर्चेंट क्या कर सकता") || q.includes("दुकानदार क्या कर सकता") ||
    q.includes("merchant feature")
  ) {
    return isHindi
      ? {
          title: "मर्चेंट सुविधाएँ (Merchant 2.0)",
          text: "कृषि सेवा केंद्र संचालक अपनी दुकान का विवरण व सेवा क्षेत्र सेट कर सकते हैं, उत्पाद कैटलॉग बना सकते हैं, इन्वेंटरी स्टॉक ट्रैक कर सकते हैं, और किसानों के इनपुट अनुरोधों को कोटेशन दे सकते हैं।",
          actions: [
            { label: "मर्चेंट डैशबोर्ड →", to: "/merchant/dashboard" },
            { label: "उत्पाद कैटलॉग →", to: "/merchant/products" },
          ],
        }
      : {
          title: "Merchant 2.0 Capabilities",
          text: "An agri-merchant can manage their Krishi Kendra profile, set geo-coverage areas, maintain a product catalog, track inventory stock, and respond to inbound farmer input requests with quotations.",
          actions: [
            { label: "Merchant Dashboard →", to: "/merchant/dashboard" },
            { label: "Product Catalog →", to: "/merchant/products" },
          ],
        };
  }

  // 23. PRESENTATION: "WHAT IS SAMRIDDH PAY?" / GENERAL PLATFORM
  if (
    q.includes("what is samriddh") || q.includes("samriddh pay kya hai") ||
    q.includes("समृद्ध पे क्या है") || q.includes("how it works") ||
    q.includes("kaise kaam karta") || q.includes("how does it work") ||
    q.includes("about") || q.includes("बारे में") || q.includes("प्लेटफॉर्म")
  ) {
    return isHindi
      ? {
          title: "समृद्ध पे का परिचय",
          text: "समृद्ध पे किसानों, स्थानीय कृषि सेवा केंद्रों और भविष्य के विनियमित ऋण साझेदारों को जोड़ने वाला एक डिजिटल इंफ्रास्ट्रक्चर प्लेटफॉर्म है। वर्तमान प्रोटोटाइप कृषि इनपुट यात्रा के किसान और मर्चेंट वर्कफ़्लो को प्रदर्शित करता है।",
          actions: [
            { label: "प्रक्रिया देखें →", to: "/how-it-works" },
            { label: "सांकेतिक पात्रता →", to: "/check-eligibility" },
          ],
        }
      : {
          title: "About Samriddh Pay",
          text: "Samriddh Pay is a digital infrastructure platform connecting farmers, agri-retailers, and future regulated lending partners. The current prototype covers farmer and merchant workflows across the agricultural input journey.",
          actions: [
            { label: "See How It Works →", to: "/how-it-works" },
            { label: "Check Eligibility →", to: "/check-eligibility" },
          ],
        };
  }

  // 24. LANGUAGE SWITCHING
  if (
    q.includes("language") || q.includes("hindi") || q.includes("english") ||
    q.includes("भाषा") || q.includes("हिन्दी") || q.includes("अंग्रेजी")
  ) {
    return isHindi
      ? {
          title: "भाषा चयन",
          text: "आप ऊपर नेविगेशन बार में दिए गए 🌐 बटन से कभी भी हिन्दी और English के बीच बदलाव कर सकते हैं। संपूर्ण प्लेटफॉर्म दोनों भाषाओं में उपलब्ध है।",
          actions: [{ label: "प्रक्रिया देखें →", to: "/how-it-works" }],
        }
      : {
          title: "Language Support",
          text: "You can toggle between English and Hindi anytime using the 🌐 Language button in the top navigation bar. The entire platform supports bilingual operation.",
          actions: [{ label: "See How It Works →", to: "/how-it-works" }],
        };
  }

  // 25. UNKNOWN / SAFE FALLBACK
  return isHindi
    ? {
        title: "सहायता केंद्र",
        text: "मैं अभी इस सवाल का सही जवाब नहीं दे पा रहा हूँ। मैं किसान, मर्चेंट, मिट्टी जांच, पात्रता, आवेदन और प्लेटफ़ॉर्म नेविगेशन में मदद कर सकता हूँ।",
        actions: [
          { label: "प्रक्रिया देखें →", to: "/how-it-works" },
          { label: "सांकेतिक पात्रता →", to: "/check-eligibility" },
        ],
      }
    : {
        title: "Help Center",
        text: "I'm not sure about that yet. I can help with Samriddh Pay's farmer, merchant, soil test, eligibility, application, and platform navigation.",
        actions: [
          { label: "See How It Works →", to: "/how-it-works" },
          { label: "Check Eligibility →", to: "/check-eligibility" },
        ],
      };
}
