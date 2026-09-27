import React, { useState, useEffect, useRef, useMemo } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, ChevronDown } from "lucide-react";
import { LanguageSelector } from "@/components/LanguageSelector";
import { useLanguage } from "@/context/LanguageContext";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileExpanded, setMobileExpanded] = useState({
    platform: false,
    business: false,
    company: false,
  });

  const navRef = useRef(null);
  const closeTimeoutRef = useRef(null);
  const loc = useLocation();
  const navigate = useNavigate();
  const { lang, strings } = useLanguage();

  const isHi = lang === "hi";

  const navGroups = useMemo(() => [
    {
      key: "platform",
      label: isHi ? "प्लेटफ़ॉर्म" : "Platform",
      widthClass: "w-[260px]",
      items: [
        {
          label: isHi ? "उत्पाद" : "Products",
          to: "/products",
          desc: isHi ? "कृषि इनपुट क्रेडिट उत्पाद" : "Explore the product ecosystem",
          testId: "nav-products",
        },
        {
          label: isHi ? "प्रक्रिया" : "How It Works",
          to: "/how-it-works",
          desc: isHi ? "6-चरणीय क्रेडिट व खरीद प्रवाह" : "See the farmer-to-merchant credit journey",
          testId: "nav-how-it-works",
        },
        {
          label: isHi ? "समाधान" : "Solutions",
          to: "/solutions",
          desc: isHi ? "किसान, व्यापारी व लेंडर समाधान" : "Explore stakeholder-focused solutions",
          testId: "nav-solutions",
        },
        {
          label: isHi ? "मिट्टी परीक्षण" : "Soil Testing",
          to: "/soil-test",
          desc: isHi ? "घर बैठे मुफ़्त पिकअप व वैज्ञानिक रिपोर्ट" : "Doorstep sample pickup & soil health card",
          testId: "nav-soil-test",
        },
      ],
    },
    {
      key: "business",
      label: isHi ? "व्यवसाय" : "Business",
      widthClass: "w-[260px]",
      items: [
        {
          label: isHi ? "मार्केट" : "Market",
          to: "/market",
          desc: isHi ? "ग्रामीण विस्तार व पायलट लक्ष्य" : "Rural digital drivers & pilot assumptions",
          testId: "nav-market",
        },
        {
          label: isHi ? "बिजनेस मॉडल" : "Business Model",
          to: "/business-model",
          desc: isHi ? "बंद-लूप राजस्व मॉडल" : "Closed-loop revenue & sustainability",
          testId: "nav-business-model",
        },
        {
          label: isHi ? "प्रभाव" : "Impact",
          to: "/impact",
          desc: isHi ? "मापने योग्य पायलट केपीआई" : "Evidence-grounded pilot KPIs & metrics",
          testId: "nav-impact",
        },
      ],
    },
    {
      key: "company",
      label: isHi ? "कंपनी" : "Company",
      widthClass: "w-[275px]",
      items: [
        {
          label: isHi ? "रोडमैप" : "Roadmap",
          to: "/future-plan",
          desc: isHi ? "9-फेज आर्किटेक्चर योजना" : "9-phase master architecture roadmap",
          testId: "nav-future-plan",
        },
        {
          label: isHi ? "निवेशक" : "Investors",
          to: "/investors",
          desc: isHi ? "तकनीकी आधार व फंडिंग आवंटन" : "Phase 1 foundation & seed allocation",
          testId: "nav-investors",
        },
        {
          label: isHi ? "हमारे बारे में" : "About Us",
          to: "/about",
          desc: isHi ? "हमारा विज़न और मिशन" : "Our vision & grassroots rural mission",
          testId: "nav-about",
        },
        {
          label: isHi ? "संपर्क करें" : "Contact",
          to: "/contact",
          desc: isHi ? "संस्थागत साझेदारी संपर्क" : "Get in touch with our team",
          testId: "nav-contact",
        },
      ],
    },
  ], [isHi]);

  const loginText = strings?.login || (isHi ? "लॉग इन" : "Log In");
  const checkEligibilityText = isHi ? "पात्रता जांचें" : "Check Eligibility";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close dropdown on route change
  useEffect(() => {
    setActiveDropdown(null);
  }, [loc.pathname]);

  // Expand matching mobile accordion when path changes or menu opens
  useEffect(() => {
    const activeGroup = navGroups.find((g) =>
      g.items.some((item) => item.to === loc.pathname)
    );
    if (activeGroup) {
      setMobileExpanded((prev) => ({ ...prev, [activeGroup.key]: true }));
    }
  }, [loc.pathname, open, navGroups]);

  // Click outside and escape key handling
  useEffect(() => {
    function handleClickOutside(event) {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setActiveDropdown(null);
      }
    }
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setActiveDropdown(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleMouseEnter = (groupKey) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveDropdown(groupKey);
  };

  const handleMouseLeave = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 150);
  };

  const handleTriggerClick = (groupKey) => {
    setActiveDropdown((prev) => (prev === groupKey ? null : groupKey));
  };

  const handleTriggerKeyDown = (e, groupKey) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleTriggerClick(groupKey);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setActiveDropdown(null);
    }
  };

  const toggleMobileGroup = (groupKey) => {
    setMobileExpanded((prev) => ({
      ...prev,
      [groupKey]: !prev[groupKey],
    }));
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-indigo-100/70 bg-white/95 backdrop-blur-md shadow-sm"
          : "bg-white/80 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Logo />

        {/* Desktop Navigation */}
        <nav
          ref={navRef}
          aria-label="Main Navigation"
          className="hidden items-center gap-1 xl:gap-2 lg:flex"
        >
          {/* Home Direct Link */}
          <Link
            to="/"
            data-testid="nav-home"
            className={`rounded-lg px-2.5 py-1.5 xl:px-3 text-xs xl:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
              loc.pathname === "/"
                ? "text-indigo-600 bg-indigo-50/70 font-bold"
                : "text-slate-700 hover:text-indigo-600 hover:bg-slate-50"
            }`}
          >
            {isHi ? "होम" : "Home"}
          </Link>

          {/* Grouped Dropdowns: Platform, Business, Company */}
          {navGroups.map((group) => {
            const isOpen = activeDropdown === group.key;
            const isGroupActive = group.items.some((item) => item.to === loc.pathname);

            return (
              <div
                key={group.key}
                className="relative"
                onMouseEnter={() => handleMouseEnter(group.key)}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  onClick={() => handleTriggerClick(group.key)}
                  onKeyDown={(e) => handleTriggerKeyDown(e, group.key)}
                  aria-expanded={isOpen}
                  aria-haspopup="true"
                  className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 xl:px-3 text-xs xl:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                    isGroupActive || isOpen
                      ? "text-indigo-600 bg-indigo-50/70 font-bold"
                      : "text-slate-700 hover:text-indigo-600 hover:bg-slate-50"
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      isOpen ? "rotate-180 text-indigo-600" : "text-slate-400"
                    }`}
                  />
                </button>

                {/* Dropdown Menu Panel */}
                {isOpen && (
                  <div
                    role="menu"
                    aria-orientation="vertical"
                    className={`absolute left-0 top-full pt-2 z-50 transition-all duration-150 ease-out origin-top-left ${group.widthClass}`}
                  >
                    <div className="rounded-2xl border border-slate-200/80 bg-white p-2 shadow-xl shadow-slate-900/10 ring-1 ring-black/5">
                      <div className="flex flex-col gap-0.5">
                        {group.items.map((item) => {
                          const isItemActive = loc.pathname === item.to;
                          return (
                            <Link
                              key={item.to}
                              to={item.to}
                              role="menuitem"
                              data-testid={item.testId}
                              onClick={() => setActiveDropdown(null)}
                              className={`group flex flex-col rounded-xl px-3 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 ${
                                isItemActive
                                  ? "bg-indigo-50/90 text-indigo-700 font-semibold"
                                  : "hover:bg-slate-50 text-slate-800"
                              }`}
                            >
                              <span
                                className={`text-xs xl:text-sm font-semibold transition-colors ${
                                  isItemActive
                                    ? "text-indigo-700 font-bold"
                                    : "text-slate-900 group-hover:text-indigo-600"
                                }`}
                              >
                                {item.label}
                              </span>
                              <span className="text-[11px] xl:text-xs text-slate-500 leading-snug line-clamp-1 mt-0.5">
                                {item.desc}
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Primary Actions: Language, Login, Check Eligibility */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <LanguageSelector />
          <div className="hidden items-center gap-2 lg:flex">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/login")}
              data-testid="nav-login-btn"
              className="text-slate-700 font-medium hover:bg-indigo-50 hover:text-indigo-700 text-xs xl:text-sm"
            >
              {loginText}
            </Button>
            <Button
              size="sm"
              onClick={() => navigate("/check-eligibility")}
              data-testid="nav-eligibility-btn"
              className="bg-indigo-600 font-semibold text-white shadow-[0_4px_12px_rgba(79,70,229,0.3)] hover:bg-indigo-700 transition-all active:scale-[0.98] text-xs xl:text-sm"
            >
              {checkEligibilityText} →
            </Button>
          </div>

          {/* Mobile Drawer Trigger */}
          <div className="lg:hidden">
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  data-testid="nav-mobile-toggle"
                  aria-label="Open menu"
                >
                  <Menu className="h-6 w-6 text-slate-800" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 overflow-y-auto">
                <div className="mt-6 flex flex-col gap-2">
                  <div className="pb-3 border-b border-slate-100 flex items-center justify-between">
                    <span className="text-xs uppercase font-bold tracking-wider text-slate-400">
                      {isHi ? "नेविगेशन" : "Navigation"}
                    </span>
                  </div>

                  {/* Mobile Direct Home Link */}
                  <Link
                    to="/"
                    data-testid="nav-home-mobile"
                    onClick={() => setOpen(false)}
                    className={`flex items-center min-h-[44px] rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                      loc.pathname === "/"
                        ? "bg-indigo-50 text-indigo-700 font-bold"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {isHi ? "होम" : "Home"}
                  </Link>

                  {/* Mobile Accordion Groups */}
                  {navGroups.map((group) => {
                    const isExpanded = mobileExpanded[group.key];
                    const isGroupActive = group.items.some(
                      (item) => item.to === loc.pathname
                    );

                    return (
                      <div
                        key={group.key}
                        className="rounded-xl border border-slate-100 bg-slate-50/50 overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => toggleMobileGroup(group.key)}
                          aria-expanded={isExpanded}
                          className={`flex w-full min-h-[44px] items-center justify-between px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                            isGroupActive ? "text-indigo-600 font-bold" : "text-slate-800"
                          }`}
                        >
                          <span>{group.label}</span>
                          <ChevronDown
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isExpanded ? "rotate-180 text-indigo-600" : "text-slate-400"
                            }`}
                          />
                        </button>

                        {isExpanded && (
                          <div className="px-2 pb-2 pt-0.5 space-y-1">
                            {group.items.map((item) => {
                              const isItemActive = loc.pathname === item.to;
                              return (
                                <Link
                                  key={item.to}
                                  to={item.to}
                                  data-testid={item.testId}
                                  onClick={() => setOpen(false)}
                                  className={`flex flex-col min-h-[44px] justify-center rounded-lg px-3 py-2 text-xs transition-colors ${
                                    isItemActive
                                      ? "bg-indigo-50 text-indigo-700 font-bold"
                                      : "text-slate-600 hover:bg-white hover:text-slate-900"
                                  }`}
                                >
                                  <span className="text-sm font-semibold">{item.label}</span>
                                  <span className="text-[11px] text-slate-400 font-normal leading-tight mt-0.5">
                                    {item.desc}
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {/* Mobile Action Buttons */}
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2.5">
                    <Button
                      onClick={() => {
                        setOpen(false);
                        navigate("/check-eligibility");
                      }}
                      className="w-full min-h-[44px] bg-indigo-600 text-white font-semibold hover:bg-indigo-700 text-sm shadow-md"
                      data-testid="nav-mobile-eligibility-btn"
                    >
                      {checkEligibilityText} →
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => {
                        setOpen(false);
                        navigate("/login");
                      }}
                      className="w-full min-h-[44px] border-slate-200 text-slate-700 font-semibold hover:bg-slate-50 text-sm"
                      data-testid="nav-mobile-login-btn"
                    >
                      {loginText}
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
