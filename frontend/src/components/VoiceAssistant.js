import React, { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Mic, MicOff, Volume2, VolumeX, Send, X, Bot, Sparkles,
  ChevronRight, Play, RotateCcw, AlertCircle
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import {
  resolveAssistantContext,
  getWelcomeMessage,
  getQuickPills,
  resolveIntentAndRespond,
  sanitizeForSpeech,
} from "./voice/assistantData";

export function VoiceAssistant() {
  const { lang } = useLanguage();
  const auth = useAuth() || {};
  const user = auth.user;
  const navigate = useNavigate();
  const location = useLocation();

  const isHindi = lang === "hi";

  // Assistant states
  const [isOpen, setIsOpen] = useState(false);
  const [assistantState, setAssistantState] = useState("IDLE"); // IDLE | LISTENING | PROCESSING | SPEAKING | ERROR | UNSUPPORTED
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState([]);

  const recognitionRef = useRef(null);
  const messagesEndRef = useRef(null);
  const modalRef = useRef(null);
  const inputRef = useRef(null);

  // Determine current role/route context
  const currentContext = resolveAssistantContext(location.pathname, user?.role);

  // Auto-close assistant and cancel speech on route change
  useEffect(() => {
    setIsOpen(false);
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }, [location.pathname]);

  // Handle outside click to close assistant
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(e.target) &&
        !e.target.closest("[data-assistant-toggle]")
      ) {
        setIsOpen(false);
        if (typeof window !== "undefined" && window.speechSynthesis) {
          window.speechSynthesis.cancel();
        }
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Reset or initialize context-aware welcome message
  const resetConversation = useCallback(() => {
    const welcome = getWelcomeMessage(currentContext, isHindi);
    setMessages([welcome]);
    setAssistantState("IDLE");
  }, [currentContext, isHindi]);

  useEffect(() => {
    resetConversation();
  }, [resetConversation]);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, assistantState]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 150);
    }
  }, [isOpen]);

  // Ensure speech synthesis voices are loaded
  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
      };
    }
  }, []);

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window === "undefined") return;

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = isHindi ? "hi-IN" : "en-IN";

      recognition.onstart = () => {
        setAssistantState("LISTENING");
      };

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript;
        if (transcript) {
          handleUserQuery(transcript);
        } else {
          setAssistantState("IDLE");
        }
      };

      recognition.onerror = (err) => {
        console.warn("Speech recognition notice:", err?.error || err);
        setAssistantState("ERROR");
        setTimeout(() => setAssistantState("IDLE"), 2500);
      };

      recognition.onend = () => {
        setAssistantState((prev) => (prev === "LISTENING" ? "IDLE" : prev));
      };

      recognitionRef.current = recognition;
    } else {
      recognitionRef.current = null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isHindi]);

  // Speech synthesis speaker
  const speak = useCallback((text) => {
    if (!voiceEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.resume();

      const cleanText = sanitizeForSpeech(text);
      if (!cleanText) return;

      const utterance = new SpeechSynthesisUtterance(cleanText);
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

      utterance.onstart = () => setAssistantState("SPEAKING");
      utterance.onend = () => setAssistantState("IDLE");
      utterance.onerror = () => setAssistantState("IDLE");

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.warn("Speech synthesis notice:", err);
      setAssistantState("IDLE");
    }
  }, [isHindi, voiceEnabled]);

  // Toggle microphone
  const toggleListening = () => {
    if (!recognitionRef.current) {
      setAssistantState("UNSUPPORTED");
      setTimeout(() => setAssistantState("IDLE"), 3000);
      return;
    }

    if (assistantState === "LISTENING") {
      try {
        recognitionRef.current.stop();
      } catch (e) {
        console.warn(e);
      }
      setAssistantState("IDLE");
    } else {
      try {
        if (window.speechSynthesis) window.speechSynthesis.cancel();
        recognitionRef.current.lang = isHindi ? "hi-IN" : "en-IN";
        recognitionRef.current.start();
      } catch (e) {
        console.warn("Speech recognition start failed:", e);
        setAssistantState("IDLE");
      }
    }
  };

  // Process user message
  const handleUserQuery = (query) => {
    if (!query || !query.trim()) return;

    const trimmed = query.trim();
    const userMsg = {
      id: Date.now().toString(),
      sender: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setAssistantState("PROCESSING");

    // Deterministic intent resolution
    setTimeout(() => {
      const response = resolveIntentAndRespond(trimmed, isHindi);
      const botMsg = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        title: response.title,
        text: response.text,
        actions: response.actions,
      };

      setMessages((prev) => [...prev, botMsg]);
      setAssistantState("IDLE");
      speak(response.text);
    }, 200);
  };

  const quickPills = getQuickPills(currentContext, isHindi);

  // Hidden on pitch deck
  if (location.pathname === "/pitch-deck") {
    return null;
  }

  // Visual status pill text & color
  const getStatusDisplay = () => {
    switch (assistantState) {
      case "LISTENING":
        return {
          text: isHindi ? "सुन रहा है... बोलिए" : "Listening... Speak now",
          color: "bg-amber-400 animate-pulse",
          subColor: "text-amber-200",
        };
      case "PROCESSING":
        return {
          text: isHindi ? "तैयार कर रहे हैं..." : "Working on that...",
          color: "bg-sky-400 animate-pulse",
          subColor: "text-sky-200",
        };
      case "SPEAKING":
        return {
          text: isHindi ? "बोल रहा है..." : "Speaking...",
          color: "bg-emerald-300 animate-pulse",
          subColor: "text-emerald-200",
        };
      case "ERROR":
        return {
          text: isHindi ? "त्रुटि। लिखकर पूछें" : "Error. You can type",
          color: "bg-rose-400",
          subColor: "text-rose-200",
        };
      case "UNSUPPORTED":
        return {
          text: isHindi ? "वॉइस असमर्थित है" : "Voice unsupported",
          color: "bg-amber-400",
          subColor: "text-amber-200",
        };
      default:
        return {
          text: isHindi ? "समृद्ध पे के बारे में पूछें" : "Ask about Samriddh Pay",
          color: "bg-emerald-400",
          subColor: "text-indigo-100",
        };
    }
  };

  const status = getStatusDisplay();

  return (
    <>
      {/* Floating Action Button */}
      <div className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-[60] flex items-center gap-2.5">
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.88, x: 12 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            data-assistant-toggle
            onClick={() => setIsOpen(true)}
            className="hidden sm:flex items-center gap-2 rounded-full bg-slate-900/95 text-white px-3.5 py-1.5 text-xs font-semibold shadow-xl cursor-pointer hover:bg-slate-800 transition-all border border-slate-700 select-none backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-amber-400 animate-pulse" />
            <span>{isHindi ? "समृद्ध पे से पूछें" : "Ask Samriddh Pay"}</span>
          </motion.div>
        )}

        <motion.button
          data-assistant-toggle
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isOpen ? "Close Assistant" : "Open Samriddh Pay Assistant"}
          aria-expanded={isOpen}
          className="relative flex h-13 w-13 sm:h-14 sm:w-14 items-center justify-center rounded-full bg-gradient-to-tr from-indigo-600 via-indigo-700 to-indigo-500 text-white shadow-[0_6px_22px_rgba(79,70,229,0.45)] hover:shadow-[0_10px_28px_rgba(79,70,229,0.6)] focus:outline-none focus:ring-4 focus:ring-indigo-300 transition-shadow"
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
            role="dialog"
            aria-modal="true"
            aria-label={isHindi ? "समृद्ध पे सहायक" : "Samriddh Pay Assistant"}
            initial={{ opacity: 0, y: 15, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-16 right-3 sm:bottom-20 sm:right-5 z-[60] w-[calc(100vw-1.5rem)] sm:w-[380px] rounded-3xl border border-slate-200/90 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.25)] overflow-hidden flex flex-col h-[440px] sm:h-[470px] max-h-[calc(100dvh-5.5rem)]"
          >
            {/* Header with Solid Indigo Background */}
            <div className="bg-indigo-700 px-4 py-3 text-white flex items-center justify-between shadow-xs select-none">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white/20">
                  <Bot className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-sm tracking-wide leading-tight">
                    {isHindi ? "समृद्ध पे सहायक" : "Samriddh Pay Assistant"}
                  </h3>
                  <div className={`flex items-center gap-1.5 text-[11px] ${status.subColor}`}>
                    <span className={`flex h-1.5 w-1.5 rounded-full ${status.color}`} />
                    <span className="font-medium truncate max-w-[180px]">{status.text}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {/* Reset / Clear Chat */}
                <button
                  type="button"
                  onClick={resetConversation}
                  className="p-1.5 rounded-lg text-white hover:bg-white/20 transition-colors"
                  title={isHindi ? "चैट रीसेट करें" : "Reset Conversation"}
                  aria-label="Reset Conversation"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>

                {/* Voice Speaker On/Off */}
                <button
                  type="button"
                  onClick={() => {
                    if (typeof window !== "undefined" && window.speechSynthesis) {
                      window.speechSynthesis.cancel();
                    }
                    setVoiceEnabled(!voiceEnabled);
                  }}
                  className={`p-1.5 rounded-lg text-white transition-colors ${
                    voiceEnabled ? "bg-white/20 hover:bg-white/30" : "bg-white/10 opacity-50"
                  }`}
                  title={
                    voiceEnabled
                      ? (isHindi ? "ध्वनि बंद करें" : "Mute Voice")
                      : (isHindi ? "ध्वनि चालू करें" : "Unmute Voice")
                  }
                  aria-label={voiceEnabled ? "Mute Voice" : "Unmute Voice"}
                >
                  {voiceEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                </button>

                {/* Close Button */}
                <button
                  type="button"
                  onClick={() => {
                    if (typeof window !== "undefined" && window.speechSynthesis) {
                      window.speechSynthesis.cancel();
                    }
                    setIsOpen(false);
                  }}
                  className="p-1.5 rounded-lg text-white hover:bg-white/20 transition-colors"
                  aria-label="Close Assistant"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Chat Body */}
            <div
              className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-50/70"
              aria-live="polite"
            >
              {messages.map((m) => {
                const isBot = m.sender === "bot";
                return (
                  <div
                    key={m.id}
                    className={`flex flex-col ${isBot ? "items-start" : "items-end"}`}
                  >
                    <div
                      className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                        isBot
                          ? "bg-white text-slate-800 shadow-xs border border-slate-200/80 rounded-tl-xs"
                          : "bg-indigo-600 text-white shadow-xs rounded-tr-xs font-medium"
                      }`}
                    >
                      {/* Optional Bot Message Lead Title */}
                      {isBot && m.title && (
                        <p className="font-bold text-slate-900 text-xs sm:text-xs mb-1 tracking-tight flex items-center gap-1.5">
                          <span className="h-1.5 w-1.5 rounded-full bg-indigo-600 inline-block" />
                          {m.title}
                        </p>
                      )}
                      <p>{m.text}</p>
                    </div>

                    {/* Bot Action Buttons + Listen Utility */}
                    {isBot && (
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5 max-w-[95%]">
                        {/* Audio Play Button */}
                        <button
                          type="button"
                          onClick={() => speak(m.text)}
                          className="inline-flex items-center gap-1 rounded-lg bg-white border border-slate-200 px-2 py-1 text-[11px] font-medium text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 transition-colors shadow-2xs"
                          title={isHindi ? "बोलकर सुनें" : "Listen aloud"}
                        >
                          <Play className="h-3 w-3 text-indigo-600 fill-indigo-600" />
                          <span>{isHindi ? "सुनें" : "Listen"}</span>
                        </button>

                        {/* Interactive Route Navigation Links */}
                        {m.actions &&
                          m.actions.map((act, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => {
                                setIsOpen(false);
                                if (act.to) navigate(act.to);
                              }}
                              className="inline-flex items-center gap-1 rounded-lg bg-indigo-50 border border-indigo-200/90 px-2.5 py-1 text-[11px] font-semibold text-indigo-700 hover:bg-indigo-100 transition-all active:scale-95 shadow-2xs"
                            >
                              <span>{act.label}</span>
                              <ChevronRight className="h-3 w-3 text-indigo-600" />
                            </button>
                          ))}
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Listening Visualizer */}
              {assistantState === "LISTENING" && (
                <div className="flex items-center gap-2.5 rounded-xl bg-indigo-50 border border-indigo-200 p-2.5 text-indigo-900 text-xs shadow-2xs">
                  <div className="flex items-center gap-1">
                    <span className="h-3 w-1 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="h-4.5 w-1 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="h-3 w-1 bg-indigo-600 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                  <span className="font-semibold text-indigo-800">
                    {isHindi ? "आपकी बात सुन रहे हैं... बोलिए" : "Listening... Speak now"}
                  </span>
                </div>
              )}

              {/* Processing Visualizer */}
              {assistantState === "PROCESSING" && (
                <div className="flex items-center gap-2 rounded-xl bg-slate-100 border border-slate-200 p-2.5 text-slate-600 text-xs">
                  <span className="h-2 w-2 rounded-full bg-indigo-600 animate-ping" />
                  <span className="font-medium">
                    {isHindi ? "जवाब तैयार कर रहे हैं..." : "Working on that..."}
                  </span>
                </div>
              )}

              {/* Error or Unsupported Notice */}
              {assistantState === "UNSUPPORTED" && (
                <div className="flex items-center gap-2 rounded-xl bg-amber-50 border border-amber-200 p-2.5 text-amber-800 text-xs">
                  <AlertCircle className="h-3.5 w-3.5 text-amber-600 shrink-0" />
                  <span>
                    {isHindi
                      ? "आपके ब्राउज़र में वॉइस इनपुट उपलब्ध नहीं है। कृपया लिखकर पूछें।"
                      : "Voice input is not supported in this browser. Please type your query."}
                  </span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Role-Aware Quick Suggestion Chips */}
            <div className="px-2.5 py-2 border-t border-slate-100 bg-white flex gap-1.5 overflow-x-auto select-none [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
              {quickPills.map((pill, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => handleUserQuery(pill.q)}
                  className="whitespace-nowrap shrink-0 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 transition-colors active:scale-95"
                >
                  {pill.label}
                </button>
              ))}
            </div>

            {/* Input Bar Form */}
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
                    ref={inputRef}
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder={
                      isHindi
                        ? assistantState === "LISTENING"
                          ? "आवाज सुनी जा रही है..."
                          : "यहाँ लिखें या बोलें..."
                        : assistantState === "LISTENING"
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
                    assistantState === "LISTENING"
                      ? "bg-rose-500 text-white animate-pulse shadow-md ring-3 ring-rose-100"
                      : "bg-indigo-50 text-indigo-700 hover:bg-indigo-100 active:scale-95"
                  }`}
                  title={
                    assistantState === "LISTENING"
                      ? (isHindi ? "सुनना रोकें" : "Stop listening")
                      : (isHindi ? "माइक दबाकर बोलें" : "Speak")
                  }
                  aria-label={assistantState === "LISTENING" ? "Stop listening" : "Speak"}
                >
                  {assistantState === "LISTENING" ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </button>

                {/* Send Button */}
                <button
                  type="submit"
                  disabled={!inputText.trim()}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40 transition-colors shadow-2xs"
                  aria-label={isHindi ? "भेजें" : "Send"}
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
