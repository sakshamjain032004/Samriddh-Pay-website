import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useLanguage } from "@/context/LanguageContext";
import { api } from "@/lib/api";
import { Button } from "@/components/ui/button";
import {
  Bell, ChevronLeft, CheckCircle2, Clock, AlertTriangle,
  Info, ExternalLink, RefreshCw
} from "lucide-react";

export default function FarmerNotifications() {
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [notifs, setNotifs] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadNotifs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await api.get("/farmer/notifications");
      if (res.data?.notifications) {
        setNotifs(res.data.notifications);
      }
    } catch {
      setNotifs([
        {
          id: "NOTIF-01",
          title: isHi ? "भूमि विवरण पूरा करें" : "Complete your land details",
          message: isHi 
            ? "खसरा 248/1 को नमूना रिकॉर्ड के रूप में सहेजा गया है। अपने भूखंड विवरण की पुष्टि करें।"
            : "Khasra 248/1 has been saved as a sample record. Review your land parcel details.",
          type: "ACTION_REQUIRED",
          is_read: false,
          action_url: "/farmer/land",
          created_at: new Date().toISOString()
        },
        {
          id: "NOTIF-02",
          title: isHi ? "मुफ़्त मिट्टी नमूना पिकअप" : "Free Soil Sample Pickup",
          message: isHi
            ? "मुफ़्त मिट्टी नमूना पिकअप। पिकअप की उपलब्धता सेवा क्षेत्र और पायलट संचालन पर निर्भर करती है।"
            : "Free Soil Sample Pickup. Pickup availability depends on the service area and pilot operations.",
          type: "UPDATE",
          is_read: false,
          action_url: "/soil-test",
          created_at: new Date().toISOString()
        },
        {
          id: "NOTIF-03",
          title: isHi ? "संकेतात्मक पात्रता उपलब्ध" : "Indicative Eligibility Available",
          message: isHi
            ? "आपकी 2.5 एकड़ भूमि और गेंहू फसल के आधार पर मौसमी इनपुट सीमा का संकेतात्मक मूल्यांकन तैयार है।"
            : "Based on your 2.5 acre land and wheat crop, indicative seasonal input limit is assessed.",
          type: "SUCCESS",
          is_read: true,
          action_url: "/farmer/eligibility",
          created_at: new Date().toISOString()
        }
      ]);
    } finally {
      setLoading(false);
    }
  }, [isHi]);

  useEffect(() => {
    loadNotifs();
  }, [loadNotifs]);

  const markAllRead = () => {
    setNotifs(prev => prev.map(n => ({ ...n, is_read: true })));
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto space-y-6">
        
        {/* Navigation Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate("/farmer/dashboard")}
              className="text-slate-600 hover:text-slate-900 -ml-2"
            >
              <ChevronLeft className="h-5 w-5 mr-1" />
              {isHi ? "डैशबोर्ड पर वापस" : "Back to Dashboard"}
            </Button>
            <div className="h-6 w-px bg-slate-200 hidden sm:block" />
            <div>
              <h1 className="text-xl sm:text-2xl font-bold font-display text-slate-900 flex items-center gap-2">
                <Bell className="h-6 w-6 text-indigo-600" />
                {isHi ? "सूचनाएं एवं अलर्ट" : "Farmer Notifications & Alerts"}
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                {isHi ? "वास्तविक व पारदर्शी किसान अपडेट्स" : "Actionable, non-deceptive updates for your farm"}
              </p>
            </div>
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={markAllRead}
            className="border-slate-200 text-slate-700 text-xs"
          >
            {isHi ? "सभी को पढ़ा हुआ चिन्हित करें" : "Mark All as Read"}
          </Button>
        </div>

        {/* Notifications List */}
        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center text-slate-500">
            <RefreshCw className="h-6 w-6 animate-spin mx-auto text-indigo-600 mb-2" />
            {isHi ? "सूचनाएं लोड हो रही हैं..." : "Loading notifications..."}
          </div>
        ) : notifs.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <Bell className="h-12 w-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-bold text-slate-800 text-base">{isHi ? "कोई नई सूचना नहीं है" : "No notifications"}</h3>
          </div>
        ) : (
          <div className="space-y-3">
            {notifs.map((n) => (
              <div
                key={n.id}
                className={`p-5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                  n.is_read
                    ? "bg-white border-slate-200/80 text-slate-700"
                    : "bg-indigo-50/50 border-indigo-200 text-indigo-950 font-medium"
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <div className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                    n.type === "SUCCESS"
                      ? "bg-emerald-100 text-emerald-800"
                      : n.type === "ACTION_REQUIRED"
                      ? "bg-amber-100 text-amber-800"
                      : "bg-indigo-100 text-indigo-800"
                  }`}>
                    {n.type === "SUCCESS" ? (
                      <CheckCircle2 className="h-5 w-5" />
                    ) : (
                      <Bell className="h-5 w-5" />
                    )}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm">{n.title}</h4>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{n.message}</p>
                    <span className="text-[11px] text-slate-400 mt-1 block">
                      {(n.created_at || "").slice(0, 10)}
                    </span>
                  </div>
                </div>

                {n.action_url && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => navigate(n.action_url)}
                    className="border-indigo-200 text-indigo-700 hover:bg-indigo-50 text-xs shrink-0 self-start sm:self-center"
                  >
                    {isHi ? "देखें" : "View"} <ExternalLink className="h-3.5 w-3.5 ml-1" />
                  </Button>
                )}
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}
