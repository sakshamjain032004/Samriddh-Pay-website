import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { MerchantNav } from "@/components/merchant/MerchantNav";
import {
  Bell, CheckCircle2, AlertTriangle, Inbox, Sparkles,
  Info, RefreshCw, Filter, Check, ArrowRight
} from "lucide-react";

export default function MerchantNotifications() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState("All");

  const categories = [
    "All", "Action Required", "Farmer Request", "Inventory Alert", "System Update", "Pilot Update"
  ];

  const DEFAULT_NOTIFICATIONS = [
    {
      id: "NOTIF-M-001",
      category: "Action Required",
      title: "New Farmer Input Request Waiting for Review",
      title_hi: "नई किसान इनपुट आवश्यकता समीक्षा हेतु प्रतीक्षित",
      message: "Farmer from Rampur Grant requested 20 bags of IFFCO DAP. Review catalog stock and send response quote.",
      message_hi: "रामपुर ग्रांट के किसान ने 20 बोरी डीएपी का अनुरोध किया है। स्टॉक की समीक्षा करें और कोटेशन भेजें।",
      link: "/merchant/requests",
      read: false,
      created_at: "2026-09-29T08:00:00Z"
    },
    {
      id: "NOTIF-M-002",
      category: "Inventory Alert",
      title: "Low Stock Alert: Chlorpyrifos 20% EC",
      title_hi: "कम स्टॉक चेतावनी: क्लोरपायरीफॉस 20% ईसी",
      message: "Available stock (6 units) has dropped below safety threshold (10 units). Please consider restocking.",
      message_hi: "उपलब्ध स्टॉक (6 यूनिट) न्यूनतम सीमा (10 यूनिट) से नीचे है। कृपया पुनः स्टॉक करें।",
      link: "/merchant/inventory",
      read: false,
      created_at: "2026-09-28T17:30:00Z"
    },
    {
      id: "NOTIF-M-003",
      category: "Pilot Update",
      title: "Merchant 2.0 Pilot Mode Activated",
      title_hi: "मर्चेंट 2.0 पायलट मोड सक्रिय",
      message: "Welcome to Samriddh Pay Merchant 2.0 Krishi Kendra portal. Your digital catalog and shop profile are ready.",
      message_hi: "समृद्ध पे मर्चेंट 2.0 कृषि सेवा केंद्र पोर्टल में आपका स्वागत है। आपका डिजिटल कैटलॉग व दुकान प्रोफ़ाइल तैयार है।",
      link: "/merchant/profile",
      read: true,
      created_at: "2026-09-27T10:00:00Z"
    }
  ];

  const loadNotifications = async () => {
    setLoading(true);
    try {
      const res = await api.get("/merchant/notifications");
      if (res.data?.notifications && res.data.notifications.length > 0) {
        setNotifications(res.data.notifications);
      } else {
        setNotifications(DEFAULT_NOTIFICATIONS);
      }
    } catch {
      setNotifications(DEFAULT_NOTIFICATIONS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotifications();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const markAsRead = async (id) => {
    try {
      await api.put(`/merchant/notifications/${id}/read`);
      setNotifications(prev =>
        prev.map(n => n.id === id ? { ...n, read: true } : n)
      );
      toast.success(isHi ? "सूचना पढ़ी गई चिह्नित हुई" : "Notification marked as read");
    } catch {
      toast.error(isHi ? "चिह्नित करने में विफल" : "Failed to update notification");
    }
  };

  const markAllAsRead = async () => {
    try {
      const unread = notifications.filter(n => !n.read);
      await Promise.all(unread.map(n => api.put(`/merchant/notifications/${n.id}/read`)));
      setNotifications(prev => prev.map(n => ({ ...n, read: true })));
      toast.success(isHi ? "सभी सूचनाएं पढ़ी गईं" : "All notifications marked as read");
    } catch {
      toast.error(isHi ? "सभी को चिह्नित करने में विफल" : "Failed to mark all as read");
    }
  };

  const getCategoryIcon = (cat) => {
    switch (cat) {
      case "Action Required":
        return <AlertTriangle className="w-4 h-4 text-amber-600" />;
      case "Farmer Request":
        return <Inbox className="w-4 h-4 text-indigo-600" />;
      case "Inventory Alert":
        return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case "Pilot Update":
        return <Sparkles className="w-4 h-4 text-emerald-600" />;
      default:
        return <Info className="w-4 h-4 text-blue-600" />;
    }
  };

  const getCategoryBadge = (cat) => {
    switch (cat) {
      case "Action Required":
        return { label: isHi ? "कार्य आवश्यक" : "Action Required", color: "bg-amber-50 text-amber-700 border-amber-200" };
      case "Farmer Request":
        return { label: isHi ? "किसान अनुरोध" : "Farmer Request", color: "bg-indigo-50 text-indigo-700 border-indigo-200" };
      case "Inventory Alert":
        return { label: isHi ? "स्टॉक अलर्ट" : "Inventory Alert", color: "bg-red-50 text-red-700 border-red-200" };
      case "Pilot Update":
        return { label: isHi ? "पायलट अपडेट" : "Pilot Update", color: "bg-emerald-50 text-emerald-700 border-emerald-200" };
      default:
        return { label: isHi ? "सिस्टम" : "System Update", color: "bg-blue-50 text-blue-700 border-blue-200" };
    }
  };

  const filtered = notifications.filter(n =>
    filterCategory === "All" || n.category === filterCategory
  );

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-slate-50">
      <MerchantNav
        title={isHi ? "मर्चेंट सूचनाएं एवं अलर्ट" : "Merchant Notifications & Alerts"}
        subtitle={isHi ? "किसान अनुरोध, स्टॉक अलर्ट एवं पायलट अपडेट की जानकारी रखें" : "Stay updated on inbound farmer requests, low stock alerts, and pilot milestones"}
      />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-xl sm:text-2xl font-display font-bold text-slate-900 flex items-center gap-2">
              <Bell className="w-6 h-6 text-indigo-600" />
              <span>{isHi ? "महत्वपूर्ण सूचनाएं" : "Important Alerts & Updates"}</span>
              {unreadCount > 0 && (
                <span className="text-xs bg-red-100 text-red-700 font-bold px-2.5 py-0.5 rounded-full border border-red-200">
                  {unreadCount} {isHi ? "नई" : "new"}
                </span>
              )}
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              {isHi ? "आपके कृषि सेवा केंद्र से जुड़ी सभी महत्वपूर्ण सूचनाएं" : "Real-time updates regarding your Krishi Kendra catalog, requests and inventory"}
            </p>
          </div>

          {unreadCount > 0 && (
            <Button
              variant="outline"
              size="sm"
              onClick={markAllAsRead}
              className="text-xs rounded-xl border-slate-200 hover:bg-slate-100"
            >
              <Check className="w-3.5 h-3.5 mr-1" />
              {isHi ? "सभी पढ़ी गई चिह्नित करें" : "Mark all as read"}
            </Button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
          <span className="text-xs font-bold text-slate-500 mr-1 flex items-center gap-1 shrink-0">
            <Filter className="w-3.5 h-3.5" /> {isHi ? "श्रेणी:" : "Filter:"}
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilterCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                filterCategory === cat
                  ? "bg-indigo-600 text-white font-bold"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
              }`}
            >
              {cat === "All" ? (isHi ? "सभी सूचनाएं" : "All Alerts")
                : cat === "Action Required" ? (isHi ? "कार्य आवश्यक" : "Action Required")
                : cat === "Farmer Request" ? (isHi ? "किसान अनुरोध" : "Farmer Requests")
                : cat === "Inventory Alert" ? (isHi ? "स्टॉक अलर्ट" : "Inventory Alerts")
                : cat === "Pilot Update" ? (isHi ? "पायलट अपडेट" : "Pilot Updates")
                : cat === "System Update" ? (isHi ? "सिस्टम" : "System")
                : cat}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        {loading ? (
          <div className="bg-white rounded-3xl p-16 border border-slate-200 text-center">
            <RefreshCw className="w-8 h-8 animate-spin text-indigo-600 mx-auto mb-3" />
            <p className="text-sm text-slate-500">{isHi ? "सूचनाएं लोड हो रही हैं..." : "Loading notifications..."}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-sm">
            <Bell className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-bold text-slate-800 text-base">{isHi ? "कोई नई सूचना नहीं है" : "No notifications found"}</h3>
            <p className="text-xs text-slate-500 mt-1">
              {isHi ? "इस श्रेणी में फिलहाल कोई सक्रिय सूचना उपलब्ध नहीं है।" : "There are currently no alerts matching this filter category."}
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((n) => {
              const badge = getCategoryBadge(n.category);
              return (
                <div
                  key={n.id}
                  className={`rounded-3xl p-5 border transition-all ${
                    n.read
                      ? "bg-white border-slate-200/80 shadow-sm"
                      : "bg-indigo-50/30 border-indigo-200 shadow-sm shadow-indigo-100/40"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <div className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 mt-0.5 ${
                        n.category === "Inventory Alert" ? "bg-red-50" :
                        n.category === "Action Required" ? "bg-amber-50" :
                        n.category === "Farmer Request" ? "bg-indigo-50" : "bg-emerald-50"
                      }`}>
                        {getCategoryIcon(n.category)}
                      </div>

                      <div className="space-y-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${badge.color}`}>
                            {badge.label}
                          </span>
                          {!n.read && (
                            <span className="w-2 h-2 rounded-full bg-indigo-600 animate-pulse" />
                          )}
                          <span className="text-[11px] text-slate-400 font-mono">
                            {n.created_at ? n.created_at.slice(0, 10) : "2026-09-28"}
                          </span>
                        </div>

                        <h3 className="text-sm font-bold text-slate-900">
                          {isHi ? (n.title_hi || n.title) : n.title}
                        </h3>

                        <p className="text-xs text-slate-600 leading-relaxed">
                          {isHi ? (n.message_hi || n.message) : n.message}
                        </p>

                        {n.link && (
                          <div className="pt-2">
                            <Link
                              to={n.link}
                              className="inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                            >
                              <span>{isHi ? "विवरण देखें" : "View Details"}</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        )}
                      </div>
                    </div>

                    {!n.read && (
                      <button
                        onClick={() => markAsRead(n.id)}
                        title={isHi ? "पढ़ी गई चिह्नित करें" : "Mark as read"}
                        className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-indigo-600 transition-colors shrink-0"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
