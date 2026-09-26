import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Mic, MicOff, Volume2, VolumeX, Send, X, Bot, Sparkles, 
  ArrowRight, CheckCircle2, ChevronRight, MessageSquare, Play, RefreshCw, KeyRound
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";

export function VoiceAssistant() {
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();

  const [isOpen, setIsOpen] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState([]);
  const recognitionRef = useRef(null);
  const messagesEndRef = useRef(null);
  const modalRef = useRef(null);

  const isHindi = lang === "hi";

  // Auto-close assistant on route change so it never obstructs forms
  useEffect(() => {
    setIsOpen(false);
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }, [location.pathname]);

  // Handle outside click to dismiss modal
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        modalRef.current && 
        !modalRef.current.contains(e.target) && 
        !e.target.closest("[data-assistant-toggle]")
      ) {
        setIsOpen(false);
        if (window.speechSynthesis) window.speechSynthesis.cancel();
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Initial welcome message based on language
  useEffect(() => {
    const welcomeMsg = isHindi
      ? {
          id: "welcome",
          sender: "bot",
          text: "नमस्ते! मैं समृद्ध पे का किसान वॉइस सहायक हूँ। आप बोलकर या लिखकर खाद-बीज लोन, लॉगिन सहायता, पात्रता या ब्याज दर के बारे में पूछ सकते हैं।",
          action: { label: "पात्रता जांचें", to: "/check-eligibility" },
        }
      : {
          id: "welcome",
          sender: "bot",
          text: "Hello! I am the Samriddh Pay Voice Assistant. You can speak or type to ask about input loans, login assistance, eligibility, or interest rates.",
          action: { label: "Check Eligibility", to: "/check-eligibility" },
        };
    setMessages([welcomeMsg]);
  }, [isHindi]);

  // Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isListening]);

  // Ensure available voices are loaded (Chrome/Edge voice loading)
  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
      };
    }
  }, []);

  // Initialize Web Speech Recognition
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = isHindi ? "hi-IN" : "en-IN";

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          handleUserQuery(transcript);
        }
        setIsListening(false);
      };

      recognition.onerror = () => {
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHindi]);

  // Robust Text-to-Speech function
  const speak = (text) => {
    if (!voiceEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume(); // Fixes Chrome engine pause state

      const utterance = new SpeechSynthesisUtterance(text);
      const voices = window.speechSynthesis.getVoices();

      if (voices && voices.length > 0) {
        if (isHindi) {
          const hiVoice = voices.find(
            (v) => v.lang.startsWith("hi") || v.name.toLowerCase().includes("hindi")
          );
          if (hiVoice) utterance.voice = hiVoice;
        } else {
          const enVoice = voices.find(
            (v) => v.lang.includes("en-IN") || v.lang.startsWith("en")
          );
          if (enVoice) utterance.voice = enVoice;
        }
      }

      utterance.lang = isHindi ? "hi-IN" : "en-IN";
      utterance.rate = 0.95;
      utterance.pitch = 1.0;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.warn("Speech synthesis notice:", err);
      setIsSpeaking(false);
    }
  };

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert(
        isHindi
          ? "आपके ब्राउज़र में वॉइस इनपुट की अनुमति नहीं है। कृपया लिखकर पूछें।"
          : "Voice input is not supported in this browser. Please type your query."
      );
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
      setIsListening(false);
    } else {
      try {
        if (window.speechSynthesis) window.speechSynthesis.cancel();
        recognitionRef.current.lang = isHindi ? "hi-IN" : "en-IN";
        recognitionRef.current.start();
        setIsListening(true);
      } catch (e) {
        console.error(e);
        setIsListening(false);
      }
    }
  };

  const handleUserQuery = (query) => {
    if (!query.trim()) return;

    const userMsg = {
      id: Date.now().toString(),
      sender: "user",
      text: query,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");

    // Generate intelligent response based on query
    setTimeout(() => {
      const botResponse = generateKnowledgeResponse(query.toLowerCase(), isHindi);
      setMessages((prev) => [...prev, botResponse]);
      speak(botResponse.text);
    }, 300);
  };

  // Comprehensive agricultural & platform knowledge base
  const generateKnowledgeResponse = (q, hi) => {
    // 1. LOGIN & ACCOUNT HELP
    if (
      q.includes("login") || 
      q.includes("लॉगिन") || 
      q.includes("लॉग इन") || 
      q.includes("पासवर्ड") || 
      q.includes("password") || 
      q.includes("खाता") || 
      q.includes("साइन इन") || 
      q.includes("demo") ||
      q.includes("डेमो")
    ) {
      return hi
        ? {
            id: Date.now().toString(),
            sender: "bot",
            text: "हाँ, मैं लॉगिन में पूरी मदद कर सकता हूँ!\n• किसान लॉगिन के लिए अपना 10 अंकों का मोबाइल नंबर और पासवर्ड दर्ज करें।\n• डेमो आजमाने के लिए 9000000001 (पासवर्ड: Farmer@123) का उपयोग करें।\n• यदि आप नए हैं, तो 'नया खाता बनाएं' पर क्लिक करें।",
            action: { label: "किसान लॉगिन पर जाएं", to: "/farmer/login" },
          }
        : {
            id: Date.now().toString(),
            sender: "bot",
            text: "Yes, I can assist you with login!\n• Enter your 10-digit mobile number and password to log in.\n• For quick demo access, use 9000000001 with password Farmer@123.\n• If you are an agri-merchant, choose Merchant Login.",
            action: { label: "Go to Farmer Login", to: "/farmer/login" },
          };
    }

    // 2. FERTILIZER & SEED CREDIT
    if (
      q.includes("खाद") || 
      q.includes("dap") || 
      q.includes("urea") || 
      q.includes("fertilizer") || 
      q.includes("seed") || 
      q.includes("बीज") || 
      q.includes("यूरिया") || 
      q.includes("डीएपी")
    ) {
      return hi
        ? {
            id: Date.now().toString(),
            sender: "bot",
            text: "समृद्ध पे आपको बुवाई के समय बिना अग्रिम नकद के यूरिया, डीएपी और उन्नत बीज खरीदने के लिए तत्काल डिजिटल क्रेडिट देता है। अधिकृत दुकान पर क्यूआर स्कैन करके सामग्री लें और फसल कटने पर भुगतान करें।",
            action: { label: "लोन विकल्प देखें", to: "/loan-options" },
          }
        : {
            id: Date.now().toString(),
            sender: "bot",
            text: "Samriddh Pay provides instant digital credit for fertilizers (Urea, DAP) and certified seeds. Scan the dealer's verified QR code at the counter and repay conveniently after your crop harvest.",
            action: { label: "View Loan Options", to: "/loan-options" },
          };
    }

    // 3. ELIGIBILITY & DOCUMENTS
    if (
      q.includes("पात्रता") || 
      q.includes("दस्तावेज") || 
      q.includes("eligib") || 
      q.includes("document") || 
      q.includes("आधार") || 
      q.includes("aadhar") || 
      q.includes("कागजात")
    ) {
      return hi
        ? {
            id: Date.now().toString(),
            sender: "bot",
            text: "पात्रता जांचने के लिए केवल आधार नंबर, मोबाइल नंबर और खेत/फसल का सामान्य विवरण आवश्यक है। कोई बैंक गारंटी या जटिल कागजात नहीं चाहिए। मात्र 2 मिनट में पात्रता चेक हो जाती है।",
            action: { label: "पात्रता जांचें", to: "/check-eligibility" },
          }
        : {
            id: Date.now().toString(),
            sender: "bot",
            text: "Eligibility takes under 2 minutes! All you need is your Aadhaar number, registered mobile and land/crop acreage. No complex bank collateral required.",
            action: { label: "Check Eligibility Now", to: "/check-eligibility" },
          };
    }

    // 4. INTEREST RATE & EMI
    if (
      q.includes("ब्याज") || 
      q.includes("दर") || 
      q.includes("interest") || 
      q.includes("emi") || 
      q.includes("चुक") || 
      q.includes("repay") || 
      q.includes("किस्त")
    ) {
      return hi
        ? {
            id: Date.now().toString(),
            sender: "bot",
            text: "हमारी ब्याज दरें आरबीआई पंजीकृत एनबीएफसी और बैंकों के अनुसार 6% से 9% प्रति वर्ष की पारदर्शी दर पर हैं। फसल कटने पर 3 से 6 महीने में भुगतान की सुविधा है, बिना किसी छिपे शुल्क के।",
            action: { label: "ईएमआई कैलकुलेटर", to: "/loan/seasonal-crop" },
          }
        : {
            id: Date.now().toString(),
            sender: "bot",
            text: "Interest rates are fully transparent (6% to 9% p.a.) in partnership with RBI-regulated lenders. Repayment tenures align with 3 to 6-month crop harvest cycles with no hidden charges.",
            action: { label: "EMI Details", to: "/loan/seasonal-crop" },
          };
    }

    // 5. MERCHANTS & DEALERS
    if (
      q.includes("दुकान") || 
      q.includes("व्यापारी") || 
      q.includes("merchant") || 
      q.includes("dealer") || 
      q.includes("विक्रेता") || 
      q.includes("उधारी")
    ) {
      return hi
        ? {
            id: Date.now().toString(),
            sender: "bot",
            text: "खाद-बीज व्यापारी समृद्ध पे से जुड़कर अपना उधारी जोखिम 0% कर सकते हैं। किसान डिजिटल क्रेडिट से सामान लेगा, और व्यापारी को सीधे बैंक खाते में गारंटीड T+1 भुगतान मिलेगा।",
            action: { label: "मर्चेंट लॉगिन", to: "/merchant/login" },
          }
        : {
            id: Date.now().toString(),
            sender: "bot",
            text: "Agri-input merchants eliminate unpaid dealer debts. Farmers buy on credit, while merchants receive guaranteed T+1 settlement straight to their bank accounts.",
            action: { label: "Merchant Login", to: "/merchant/login" },
          };
    }

    // 6. APPLICATION PROCESS
    if (
      q.includes("आवेदन") || 
      q.includes("apply") || 
      q.includes("फॉर्म") || 
      q.includes("लोन चाहिए") || 
      q.includes("प्रोसेस")
    ) {
      return hi
        ? {
            id: Date.now().toString(),
            sender: "bot",
            text: "डिजिटल लोन आवेदन के लिए हमारी वेबसाइट पर 5-स्टेप आसान फॉर्म उपलब्ध है। आप घर बैठे आधार ई-केवाईसी से तुरंत आवेदन कर सकते हैं।",
            action: { label: "डिजिटल आवेदन शुरू करें", to: "/apply" },
          }
        : {
            id: Date.now().toString(),
            sender: "bot",
            text: "Digital loan applications take just 5 minutes with paperless Aadhaar e-KYC and digital verification. Start your application right here.",
            action: { label: "Start Application", to: "/apply" },
          };
    }

    // 7. WHAT CAN YOU DO / CAPABILITIES
    if (
      q.includes("क्या काम") || 
      q.includes("मदद") || 
      q.includes("help") || 
      q.includes("capabilities") || 
      q.includes("features") || 
      q.includes("क्या कर सकते")
    ) {
      return hi
        ? {
            id: Date.now().toString(),
            sender: "bot",
            text: "मैं समृद्ध पे का संपूर्ण सहायक हूँ! मैं आपकी इन कामों में मदद कर सकता हूँ:\n1. 🌾 खाद-बीज लोन और क्रेडिट लिमिट समझाना\n2. 🔑 लॉगिन करने व डेमो एक्सेस में मार्गदर्शन\n3. 📋 2 मिनट में पात्रता चेक कराना\n4. 💰 ब्याज दर व फसल कटाई भुगतान की गणना\n5. 🏪 खाद विक्रेताओं को प्लेटफॉर्म से जोड़ना।",
            action: { label: "पात्रता जांचें", to: "/check-eligibility" },
          }
        : {
            id: Date.now().toString(),
            sender: "bot",
            text: "I am your complete assistant! I can help you with:\n1. 🌾 Understanding input credit for fertilizers & seeds\n2. 🔑 Login guidance & 1-click demo access\n3. 📋 Checking loan eligibility in 2 minutes\n4. 💰 Explaining harvest-linked interest & repayment\n5. 🏪 Guiding merchants on zero-risk digital sales.",
            action: { label: "Check Eligibility", to: "/check-eligibility" },
          };
    }

    // DEFAULT SMART RESPONSE
    return hi
      ? {
          id: Date.now().toString(),
          sender: "bot",
          text: "समृद्ध पे भारत के किसानों को समय पर बीज, खाद और कृषि सामग्री के लिए डिजिटल क्रेडिट प्रदान करता है। आप मुझसे लॉगिन, पात्रता, ब्याज दर या आवेदन प्रक्रिया के बारे में कुछ भी पूछ सकते हैं।",
          action: { label: "पात्रता जांचें", to: "/check-eligibility" },
        }
      : {
          id: Date.now().toString(),
          sender: "bot",
          text: "Samriddh Pay empowers farmers with timely credit for seeds, fertilizers and equipment. You can ask me about login, eligibility, interest rates, or applications.",
          action: { label: "Check Eligibility", to: "/check-eligibility" },
        };
  };

  const quickPills = isHindi
    ? [
        { label: "🔑 लॉगिन में मदद", q: "लॉगिन करने में मदद करें और डेमो बताएं" },
        { label: "🌾 खाद-बीज लोन कैसे मिलेगा?", q: "खाद और बीज के लिए लोन कैसे मिलता है?" },
        { label: "📋 पात्रता के नियम क्या हैं?", q: "पात्रता चेक करने के लिए क्या दस्तावेज चाहिए?" },
        { label: "💰 ब्याज दर व चुकाने का समय?", q: "ब्याज दर कितनी है और कब चुकाना है?" },
        { label: "🏪 दुकानदार कैसे जुड़ें?", q: "खाद व्यापारी कैसे जुड़ सकते हैं?" },
      ]
    : [
        { label: "🔑 Login Help", q: "Help me log in and show demo credentials" },
        { label: "🌾 How to get input credit?", q: "How to get fertilizer and seed credit?" },
        { label: "📋 Eligibility & Documents?", q: "What documents are needed for eligibility?" },
        { label: "💰 Interest & Repayment?", q: "What is the interest rate and repayment tenure?" },
        { label: "🏪 Merchant Partnership?", q: "How do dealers join Samriddh Pay?" },
      ];

  if (location.pathname === "/pitch-deck") {
    return null;
  }

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2.5">
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, x: 15 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            data-assistant-toggle
            onClick={() => setIsOpen(true)}
            className="hidden sm:flex items-center gap-2 rounded-full bg-slate-900 text-white px-3.5 py-1.5 text-xs font-semibold shadow-xl cursor-pointer hover:bg-slate-800 transition-all border border-slate-700 select-none"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
            <span>{isHindi ? "बोलकर पूछें / सहायक" : "Voice Assistant"}</span>
          </motion.div>
        )}

        <motion.button
          data-assistant-toggle
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Voice Assistant"
          className="relative flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-600 via-indigo-700 to-indigo-500 text-white shadow-[0_6px_20px_rgba(79,70,229,0.45)] hover:shadow-[0_10px_25px_rgba(79,70,229,0.6)] focus:outline-none focus:ring-4 focus:ring-indigo-300"
        >
          {isOpen ? (
            <X className="h-6 w-6 relative z-10" />
          ) : (
            <div className="relative z-10 flex items-center justify-center">
              <Bot className="h-6 w-6" />
              <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500 ring-2 ring-white">
                <Mic className="h-2 w-2 text-white" />
              </span>
            </div>
          )}
        </motion.button>
      </div>

      {/* Floating Dialog / Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={modalRef}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 right-3 sm:bottom-22 sm:right-6 z-40 w-[calc(100vw-1.5rem)] sm:w-[380px] rounded-3xl border border-slate-200 bg-white shadow-[0_20px_50px_rgba(0,0,0,0.18)] overflow-hidden flex flex-col h-[480px] sm:h-[500px]"
          >
            {/* Header with Solid Background so navbar never bleeds through */}
            <div className="bg-indigo-700 px-4 py-3 text-white flex items-center justify-between shadow-sm select-none">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-wide leading-tight">
                    {isHindi ? "समृद्ध पे किसान सहायक" : "Samriddh Pay Assistant"}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[11px] text-indigo-100">
                    <span className="flex h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span>{isSpeaking ? (isHindi ? "बोल रहा है..." : "Speaking...") : (isHindi ? "ऑनलाइन" : "Online")}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {/* Voice Speaker On/Off */}
                <button
                  type="button"
                  onClick={() => {
                    if (window.speechSynthesis) window.speechSynthesis.cancel();
                    setVoiceEnabled(!voiceEnabled);
                  }}
                  className={`p-1.5 rounded-lg text-white transition-colors ${
                    voiceEnabled ? "bg-white/20 hover:bg-white/30" : "bg-white/10 opacity-50"
                  }`}
                  title={voiceEnabled ? (isHindi ? "ध्वनि बंद करें" : "Mute Voice") : (isHindi ? "ध्वनि चालू करें" : "Unmute Voice")}
                >
                  {voiceEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (window.speechSynthesis) window.speechSynthesis.cancel();
                    setIsOpen(false);
                  }}
                  className="p-1.5 rounded-lg text-white hover:bg-white/20 transition-colors"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-50/70">
              {messages.map((m) => {
                const isBot = m.sender === "bot";
                return (
                  <div
                    key={m.id}
                    className={`flex flex-col ${isBot ? "items-start" : "items-end"}`}
                  >
                    <div
                      className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                        isBot
                          ? "bg-white text-slate-800 shadow-xs border border-slate-200/80 rounded-tl-xs"
                          : "bg-indigo-600 text-white shadow-sm rounded-tr-xs font-medium"
                      }`}
                    >
                      {m.text}
                    </div>

                    {/* Bottom utilities for bot message: Play sound + Action CTA */}
                    {isBot && (
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        {/* Audio Play Button so user can trigger voice manually if blocked by browser policy */}
                        <button
                          type="button"
                          onClick={() => speak(m.text)}
                          className="inline-flex items-center gap-1 rounded-lg bg-white border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors shadow-2xs"
                        >
                          <Play className="h-3 w-3 text-indigo-600 fill-indigo-600" />
                          <span>{isHindi ? "सुनें" : "Listen"}</span>
                        </button>

                        {/* Interactive Page Navigation Link */}
                        {m.action && (
                          <button
                            type="button"
                            onClick={() => {
                              setIsOpen(false);
                              navigate(m.action.to);
                            }}
                            className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 border border-indigo-200 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-100 transition-all active:scale-95 shadow-2xs"
                          >
                            <span>{m.action.label}</span>
                            <ChevronRight className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Listening Visualizer */}
              {isListening && (
                <div className="flex items-center gap-2 rounded-xl bg-indigo-50 border border-indigo-200 p-2.5 text-indigo-900 text-xs">
                  <div className="flex items-center gap-1">
                    <span className="h-3 w-1 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="h-4.5 w-1 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="h-3 w-1 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                  <span className="font-semibold">
                    {isHindi ? "आपकी बात सुन रहे हैं... बोलिए" : "Listening... Speak now"}
                  </span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestion Chips */}
            <div className="px-2.5 py-2 border-t border-slate-100 bg-white flex gap-1.5 overflow-x-auto no-scrollbar">
              {quickPills.map((pill, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleUserQuery(pill.q)}
                  className="whitespace-nowrap shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 transition-colors"
                >
                  {pill.label}
                </button>
              ))}
            </div>

            {/* Input Bar */}
            <div className="p-2.5 bg-white border-t border-slate-100">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleUserQuery(inputText);
                }}
                className="flex items-center gap-1.5"
              >
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder={
                      isHindi
                        ? isListening
                          ? "आवाज सुनी जा रही है..."
                          : "यहाँ लिखें या बोलें..."
                        : isListening
                        ? "Listening..."
                        : "Type or speak..."
                    }
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-100"
                  />
                </div>

                {/* Mic Button */}
                <button
                  type="button"
                  onClick={toggleListening}
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-all ${
                    isListening
                      ? "bg-rose-500 text-white animate-pulse shadow-md ring-3 ring-rose-100"
                      : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100 active:scale-95"
                  }`}
                  title={isListening ? "Stop listening" : (isHindi ? "माइक दबाकर बोलें" : "Speak")}
                >
                  {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </button>

                {/* Send Button */}
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40 transition-colors"
                  aria-label="Send"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default VoiceAssistant;
