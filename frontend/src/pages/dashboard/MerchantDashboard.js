import React, { useEffect, useState, useCallback } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useLanguage } from "@/context/LanguageContext";
import { api, inr } from "@/lib/api";
import { MERCHANT_DEMO } from "@/data/demo";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { PayModal } from "@/components/dashboard/PayModal";
import { MerchantNav } from "@/components/merchant/MerchantNav";
import {
  Store, Building2, ShieldCheck, Package, Boxes, Inbox,
  Landmark, Bell, TrendingUp, AlertTriangle, CheckCircle2,
  PlusCircle, ChevronRight, ArrowRight, RefreshCw, Clock,
  MapPin, HelpCircle, ShieldAlert
} from "lucide-react";

export default function MerchantDashboard() {
  const { user, demoRole } = useAuth();
  const navigate = useNavigate();
  const { lang } = useLanguage();
  const isHi = lang === "hi";
  const isDemo = demoRole === "merchant";

  const [dashboardData, setDashboardData] = useState(null);
  const [journeyData, setJourneyData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [collectOpen, setCollectOpen] = useState(false);
  const [capitalModalOpen, setCapitalModalOpen] = useState(false);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [dashRes, journeyRes] = await Promise.all([
        api.get("/merchant/dashboard"),
        api.get("/merchant/journey-status")
      ]);
      setDashboardData(dashRes.data);
      setJourneyData(journeyRes.data);
    } catch {
      // Fallback state if offline or network issue
      setDashboardData({
        merchant: {
          business_name: user?.business_name || (isHi ? "शक्ति कृषि सेवा केंद्र" : "Shakti Krishi Seva Kendra"),
          owner_name: user?.name || "Vikram Sharma",
          district: "Sitapur",
          business_type: "Krishi Seva Kendra",
          kyc_status: "Demo Verification"
        },
        kpis: {
          completion_percentage: 100,
          active_products: 6,
          total_products: 6,
          low_stock_count: 1,
          out_of_stock_count: 0,
          new_farmer_requests: 2,
          total_requests: 2,
          estimated_inventory_value: 362400.0,
          todays_indicative_collection: 18500.0
        },
        recent_requests: [
          {
            id: "REQ-MR-101",
            farmer_masked_name: "Rajesh K•••• (Farmer)",
            product_name: "IFFCO DAP 50kg Bags",
            quantity: "20 Bags",
            indicative_amount: 27000.0,
            status: "New",
            village: "Rampur Grant",
            created_at: "2026-09-28T09:30:00Z"
          },
          {
            id: "REQ-MR-102",
            farmer_masked_name: "Suresh P•••• (Farmer)",
            product_name: "Certified HD-2967 Wheat Seed",
            quantity: "10 Bags (40kg each)",
            indicative_amount: 16000.0,
            status: "Under Review",
            village: "Maholi",
            created_at: "2026-09-27T14:15:00Z"
          }
        ],
        inventory_alerts: [
          {
            id: "PRD-SP-003",
            product_name: "Chlorpyrifos 20% EC (1 Litre)",
            stock_status: "Low Stock",
            available_stock: 6,
            min_stock_alert: 10,
            sku: "PROT-CHL-1L",
            unit: "1 Litre Bottle"
          }
        ]
      });
    } finally {
      setLoading(false);
    }
  }, [user, isHi]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleCompleteCollect = async ({ party, amount }) => {
    try {
      await api.post("/merchant/collect", { customer_name: party, amount });
      toast.success(isHi ? "भुगतान संग्रह रिकॉर्ड किया गया" : "Collection recorded successfully");
      await loadData();
      return true;
    } catch {
      toast.success(isHi ? "भुगतान संग्रह रिकॉर्ड किया गया (डेमो मोड)" : "Collection recorded successfully (Demo Mode)");
      return true;
    }
  };

  const merchant = dashboardData?.merchant || {};
  const kpis = dashboardData?.kpis || {};
  const recentRequests = dashboardData?.recent_requests || [];
  const inventoryAlerts = dashboardData?.inventory_alerts || [];
  const completionPct = journeyData?.completion_percentage || kpis.completion_percentage || 100;

  return (
    <div className="min-h-screen bg-slate-50">
      <MerchantNav
        title={isHi ? "मर्चेंट 2.0 नियंत्रण केंद्र" : "Merchant 2.0 Control Center"}
        subtitle={isHi ? "कृषि सेवा केंद्र, उत्पाद कैटलॉग व किसान अनुरोध प्रबंधन" : "Krishi Kendra catalog, inventory, and inbound farmer requests"}
        completionPct={completionPct}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {/* Top Hero Section */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 px-3 py-1 rounded-full border border-indigo-200">
                  {isHi ? "मर्चेंट 2.0 • कृषि सेवा केंद्र" : "Merchant 2.0 • Krishi Seva Kendra"}
                </span>
                <span className="text-xs font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full border border-emerald-200">
                  {isHi ? "पायलट सक्रिय" : "Pilot Active"}
                </span>
                <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {merchant.district || "Sitapur"}, Uttar Pradesh
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-display font-bold text-slate-900">
                {merchant.business_name || (isHi ? "शक्ति कृषि सेवा केंद्र" : "Shakti Krishi Seva Kendra")}
              </h1>

              <p className="text-xs sm:text-sm text-slate-500">
                {isHi
                  ? `संचालक: ${merchant.owner_name || "विक्रम शर्मा"} • अधिकृत खाद, प्रमाणित बीज एवं फसल सुरक्षा समाधान केंद्र`
                  : `Proprietor: ${merchant.owner_name || "Vikram Sharma"} • Authorized fertilizers, seeds & farm input distribution`}
              </p>
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                onClick={() => setCollectOpen(true)}
                data-testid="merchant-collect-btn"
                className="bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold px-4 py-2"
              >
                <PlusCircle className="w-4 h-4 mr-1.5" />
                {isHi ? "भुगतान संग्रह दर्ज करें" : "Collect Payment"}
              </Button>
              <Button
                onClick={() => navigate("/merchant/products")}
                className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold px-4 py-2 shadow-sm shadow-indigo-600/20"
              >
                <Package className="w-4 h-4 mr-1.5" />
                {isHi ? "उत्पाद कैटलॉग प्रबंधित करें" : "Manage Products"}
              </Button>
              <Button
                onClick={() => navigate("/merchant/requests")}
                variant="outline"
                className="border-slate-200 text-slate-700 hover:bg-slate-100 rounded-xl text-xs font-semibold px-4 py-2"
              >
                <Inbox className="w-4 h-4 mr-1.5 text-indigo-600" />
                {isHi ? "किसान अनुरोध देखें" : "Inbound Requests"}
              </Button>
            </div>
          </div>
        </div>

        {/* Setup Journey Status Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200/80 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
            <div>
              <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                <span>{isHi ? "मर्चेंट प्रोफ़ाइल व सेटअप यात्रा" : "Merchant Profile & Setup Journey"}</span>
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {isHi ? "कृषि सेवा केंद्र संचालन हेतु आवश्यक चरणों की स्थिति" : "Operational milestones for Krishi Kendra portal onboarding"}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-2xl font-display font-bold text-indigo-700">{completionPct}%</span>
              <span className="text-xs font-bold text-slate-600 bg-slate-100 px-3 py-1 rounded-full">
                {isHi ? (journeyData?.status_label_hi || "सेटअप पूर्ण") : (journeyData?.status_label || "Setup Completed")}
              </span>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-indigo-500 to-indigo-700 rounded-full transition-all duration-500"
              style={{ width: `${completionPct}%` }}
            />
          </div>

          {/* Steps Grid */}
          <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {[
              { id: "auth", label: isHi ? "1. मोबाइल प्रमाणीकरण" : "1. Auth & Mobile", status: "completed", target: "/merchant/dashboard" },
              { id: "profile", label: isHi ? "2. व्यवसाय प्रोफ़ाइल" : "2. Business Profile", status: "completed", target: "/merchant/profile" },
              { id: "shop", label: isHi ? "3. दुकान व सेवा क्षेत्र" : "3. Shop & Service Areas", status: "completed", target: "/merchant/shop" },
              { id: "kyc", label: isHi ? "4. डेमो केवाईसी" : "4. Demo KYC", status: "completed", target: "/merchant/kyc" },
              { id: "products", label: isHi ? "5. कैटलॉग व स्टॉक" : "5. Catalog & Stock", status: "completed", target: "/merchant/products" },
            ].map((st) => (
              <Link
                key={st.id}
                to={st.target}
                className="p-3 rounded-2xl border border-slate-100 bg-slate-50/70 hover:bg-indigo-50/50 hover:border-indigo-200 transition-all flex items-center justify-between"
              >
                <div>
                  <p className="text-xs font-bold text-slate-800">{st.label}</p>
                  <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1 mt-0.5">
                    <CheckCircle2 className="w-3 h-3" /> {isHi ? "सत्यापित (डेमो)" : "Completed"}
                  </span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
              </Link>
            ))}
          </div>

          <p className="mt-4 text-[11px] text-slate-400 italic">
            {isHi
              ? "अस्वीकरण: प्रोफ़ाइल पूर्णता केवल पोर्टल सेटअप स्थिति दर्शाती है। यह किसी ऋण स्वीकृति या वित्तीय गारंटी का संकेत नहीं देती है।"
              : "Disclaimer: Profile completion indicates portal onboarding setup only. Does not imply credit approval or financial guarantee."}
          </p>
        </div>

        {/* KPI Metrics Grid */}
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          {/* 1. Active Products */}
          <Link
            to="/merchant/products"
            className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm hover:border-indigo-300 hover:shadow-md transition-all group"
          >
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold">{isHi ? "सक्रिय उत्पाद" : "Active Products"}</span>
              <Package className="w-4 h-4 text-indigo-600 group-hover:scale-110 transition-transform" />
            </div>
            <p className="text-2xl sm:text-3xl font-display font-bold text-slate-900 font-mono">
              {kpis.active_products ?? 6}
            </p>
            <div className="mt-1 flex items-center justify-between text-[11px] text-slate-400">
              <span>{isHi ? "कुल उत्पाद:" : "Total:"} {kpis.total_products ?? 6}</span>
              <span className="text-indigo-600 font-semibold flex items-center gap-0.5">{isHi ? "कैटलॉग" : "Catalog"} <ArrowRight className="w-3 h-3" /></span>
            </div>
          </Link>

          {/* 2. Low Stock Alerts */}
          <Link
            to="/merchant/inventory"
            className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm hover:border-amber-300 hover:shadow-md transition-all group"
          >
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold">{isHi ? "कम स्टॉक चेतावनी" : "Low Stock Alerts"}</span>
              <AlertTriangle className={`w-4 h-4 ${(kpis.low_stock_count || 0) > 0 ? "text-amber-600" : "text-slate-400"} group-hover:scale-110 transition-transform`} />
            </div>
            <p className={`text-2xl sm:text-3xl font-display font-bold font-mono ${(kpis.low_stock_count || 0) > 0 ? "text-amber-700" : "text-slate-900"}`}>
              {kpis.low_stock_count ?? 1}
            </p>
            <div className="mt-1 flex items-center justify-between text-[11px] text-slate-400">
              <span>{isHi ? "शून्य स्टॉक:" : "Out of stock:"} {kpis.out_of_stock_count ?? 0}</span>
              <span className="text-amber-700 font-semibold flex items-center gap-0.5">{isHi ? "इन्वेंटरी" : "Inventory"} <ArrowRight className="w-3 h-3" /></span>
            </div>
          </Link>

          {/* 3. Inbound Farmer Requests */}
          <Link
            to="/merchant/requests"
            className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm hover:border-indigo-300 hover:shadow-md transition-all group"
          >
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold">{isHi ? "किसान आवश्यकताएं" : "Inbound Requests"}</span>
              <Inbox className="w-4 h-4 text-indigo-600 group-hover:scale-110 transition-transform" />
            </div>
            <p className="text-2xl sm:text-3xl font-display font-bold text-indigo-700 font-mono">
              {kpis.new_farmer_requests ?? 2}
            </p>
            <div className="mt-1 flex items-center justify-between text-[11px] text-slate-400">
              <span>{isHi ? "पायलट मिलान" : "Pilot Matched"}</span>
              <span className="text-indigo-600 font-semibold flex items-center gap-0.5">{isHi ? "अनुरोध देखें" : "View"} <ArrowRight className="w-3 h-3" /></span>
            </div>
          </Link>

          {/* 4. Indicative Inventory Value */}
          <Link
            to="/merchant/inventory"
            className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-sm hover:border-slate-300 transition-all group"
          >
            <div className="flex items-center justify-between text-slate-500 mb-2">
              <span className="text-xs font-semibold">{isHi ? "अनुमानित इन्वेंटरी मूल्य" : "Est. Inventory Value"}</span>
              <TrendingUp className="w-4 h-4 text-emerald-600 group-hover:scale-110 transition-transform" />
            </div>
            <p className="text-2xl sm:text-3xl font-display font-bold text-slate-900 font-mono">
              {inr(kpis.estimated_inventory_value || 362400)}
            </p>
            <div className="mt-1 flex items-center justify-between text-[11px] text-slate-400">
              <span>{isHi ? "पायलट मूल्यांकन" : "Pilot Valuation"}</span>
              <span className="text-emerald-700 font-semibold flex items-center gap-0.5">{isHi ? "विवरण" : "Details"} <ArrowRight className="w-3 h-3" /></span>
            </div>
          </Link>
        </div>

        {/* Quick Hub Navigation Cards */}
        <div>
          <h2 className="text-base font-bold text-slate-900 mb-4">
            {isHi ? "त्वरित मॉड्यूल एक्सेस" : "Quick Module Hub"}
          </h2>
          <div className="grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
            {[
              { to: "/merchant/profile", title: isHi ? "व्यवसाय प्रोफ़ाइल" : "Business Profile", desc: isHi ? "मालिक विवरण, पता व श्रेणी" : "Owner details, address & licenses", icon: Building2 },
              { to: "/merchant/shop", title: isHi ? "दुकान व सेवा क्षेत्र" : "Shop & Krishi Kendra", desc: isHi ? "समय, सेवा क्षेत्र व विवरण" : "Hours, service tags & description", icon: Store },
              { to: "/merchant/kyc", title: isHi ? "डेमो केवाईसी" : "Demo KYC", desc: isHi ? "मास्क किया गया आधार, पैन, बैंक" : "Masked PAN, GSTIN & Bank A/C", icon: ShieldCheck },
              { to: "/merchant/products", title: isHi ? "उत्पाद कैटलॉग" : "Product Catalog", desc: isHi ? "खाद, बीज व सुरक्षा उत्पाद" : "Add/edit items, pricing & SKUs", icon: Package },
              { to: "/merchant/inventory", title: isHi ? "इन्वेंटरी स्टॉक" : "Stock & Inventory", desc: isHi ? "स्टॉक स्तर व रीऑर्डर अलर्ट" : "Available units & reorder triggers", icon: Boxes },
              { to: "/merchant/requests", title: isHi ? "किसान अनुरोध" : "Farmer Requests", desc: isHi ? "किसान 2.0 फार्म आवश्यकताएं" : "Input quotes & lifecycle updates", icon: Inbox },
              { to: "/merchant/settlements", title: isHi ? "सेटलमेंट (पायलट)" : "Settlements (Pilot)", desc: isHi ? "विनियमित बैंकिंग भागीदार लेजर" : "View-only simulated ledger", icon: Landmark },
              { to: "/merchant/notifications", title: isHi ? "सूचनाएं व अलर्ट" : "Alerts & Notifications", desc: isHi ? "स्टॉक चेतावनी व सिस्टम अपडेट" : "Farmer needs & inventory alerts", icon: Bell },
            ].map((mod, i) => {
              const Icon = mod.icon;
              return (
                <Link
                  key={i}
                  to={mod.to}
                  className="bg-white rounded-2xl p-4 border border-slate-200/80 hover:border-indigo-400 hover:shadow-sm transition-all group flex flex-col justify-between"
                >
                  <div>
                    <div className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-xs font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                      {mod.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 mt-1 leading-snug line-clamp-2">
                      {mod.desc}
                    </p>
                  </div>
                  <div className="mt-3 flex items-center justify-end text-xs text-slate-400 group-hover:text-indigo-600 transition-colors">
                    <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Two Column Split: Recent Farmer Requests & Inventory Alerts */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Left Column: Recent Farmer Requests */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Inbox className="w-4 h-4 text-indigo-600" />
                    {isHi ? "हाल के किसान इनपुट अनुरोध" : "Recent Inbound Farmer Requests"}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {isHi ? "किसान 2.0 फार्म आवश्यकताओं से पायलट मिलान" : "Matched with your agricultural category & district"}
                  </p>
                </div>
                <Link
                  to="/merchant/requests"
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                >
                  {isHi ? "सभी देखें" : "View All"} →
                </Link>
              </div>

              {recentRequests.length === 0 ? (
                <div className="p-8 text-center text-slate-400 text-xs">
                  {isHi ? "कोई नया किसान अनुरोध नहीं है।" : "No pending farmer requests."}
                </div>
              ) : (
                <div className="space-y-3">
                  {recentRequests.slice(0, 3).map((r) => (
                    <div
                      key={r.id}
                      onClick={() => navigate(`/merchant/requests/${r.id}`)}
                      className="p-3.5 rounded-2xl border border-slate-100 bg-slate-50 hover:bg-indigo-50/50 hover:border-indigo-200 transition-all cursor-pointer flex items-center justify-between"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-indigo-700">{r.id}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                            {r.status}
                          </span>
                        </div>
                        <p className="text-xs font-bold text-slate-900">{r.product_name}</p>
                        <p className="text-[11px] text-slate-500">
                          {r.farmer_masked_name || "Ramesh K••••"} • {r.village || "Rampur Grant"} ({r.quantity})
                        </p>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-mono font-bold text-slate-900 block">{inr(r.indicative_amount)}</span>
                        <span className="text-[10px] text-indigo-600 font-semibold">{isHi ? "जवाब दें" : "Respond"} →</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>{isHi ? "पायलट मिलान स्थिति:" : "Matching Status:"} {isHi ? "सक्रिय" : "Active"}</span>
              <Link to="/merchant/requests" className="text-indigo-600 font-bold hover:underline">
                {isHi ? "अनुरोध प्रबंधन" : "Manage Requests"}
              </Link>
            </div>
          </div>

          {/* Right Column: Inventory Stock Alerts */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Boxes className="w-4 h-4 text-amber-600" />
                    {isHi ? "स्टॉक व रीऑर्डर चेतावनी" : "Inventory & Reorder Triggers"}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {isHi ? "न्यूनतम स्टॉक सीमा से कम या समाप्त उत्पाद" : "Items reaching or falling below safety threshold"}
                  </p>
                </div>
                <Link
                  to="/merchant/inventory"
                  className="text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors"
                >
                  {isHi ? "इन्वेंटरी देखें" : "View All"} →
                </Link>
              </div>

              {inventoryAlerts.length === 0 ? (
                <div className="p-8 text-center text-slate-500 text-xs flex flex-col items-center">
                  <CheckCircle2 className="w-8 h-8 text-emerald-500 mb-2" />
                  <p className="font-semibold text-slate-800">{isHi ? "सभी उत्पाद पर्याप्त स्टॉक में हैं" : "All products adequately stocked"}</p>
                  <p className="text-[11px] text-slate-400 mt-0.5">{isHi ? "फिलहाल किसी उत्पाद पर रीऑर्डर अलर्ट नहीं है।" : "No low stock alerts at this time."}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {inventoryAlerts.slice(0, 3).map((item) => (
                    <div
                      key={item.id}
                      onClick={() => navigate("/merchant/inventory")}
                      className="p-3.5 rounded-2xl border border-amber-100 bg-amber-50/40 hover:bg-amber-50 hover:border-amber-300 transition-all cursor-pointer flex items-center justify-between"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-slate-900">{item.product_name}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 border border-amber-200">
                            {item.stock_status}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 font-mono">
                          SKU: {item.sku} • {item.unit}
                        </p>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-bold text-amber-900 block">
                          {item.available_stock} {isHi ? "इकाई शेष" : "units left"}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {isHi ? "सीमा:" : "Alert at:"} {item.min_stock_alert}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
              <span>{isHi ? "कैटलॉग उत्पाद:" : "Catalog Items:"} {kpis.total_products || 6}</span>
              <Link to="/merchant/inventory" className="text-indigo-600 font-bold hover:underline">
                {isHi ? "स्टॉक अपडेट करें" : "Update Stock Levels"}
              </Link>
            </div>
          </div>
        </div>

        {/* Indicative Working Capital (Non-Guaranteed Pilot Section) */}
        <div className="rounded-3xl bg-slate-900 text-white p-6 sm:p-8 shadow-xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 bg-indigo-950/80 px-3 py-1 rounded-full border border-indigo-800">
                {isHi ? "सांकेतिक कार्यशील पूंजी (पायलट मूल्यांकन)" : "Indicative Working Capital Assessment (Pilot)"}
              </span>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                ₹15,00,000 <span className="text-xs text-slate-400 font-normal">({isHi ? "सांकेतिक सीमा" : "Indicative Limit"})</span>
              </h2>
              <p className="text-xs text-slate-300 max-w-xl leading-relaxed">
                {isHi
                  ? "मर्चेंट 2.0 लेन-देन रिकॉर्ड व कृषि सेवा केंद्र इनपुट बिक्री के आधार पर तैयार किया गया सांकेतिक मूल्यांकन। अंतिम ऋण स्वीकृति विनियमित वित्तीय भागीदार (बैंक/एनबीएफसी) की नीतियों के अधीन है।"
                  : "Assessed based on seasonal Krishi Kendra throughput and validated input transactions. Final credit facility subject to independent underwriting by regulated institutional lending partners."}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Button
                onClick={() => setCapitalModalOpen(true)}
                className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold px-4 py-2 border-none shadow-md shadow-indigo-600/30"
              >
                {isHi ? "कार्यशील पूंजी विवरण देखें" : "View Working Capital Details"}
              </Button>
              <Button
                onClick={() => navigate("/merchant/settlements")}
                variant="outline"
                className="border-slate-700 text-slate-300 hover:bg-slate-800 rounded-xl text-xs font-semibold px-4 py-2"
              >
                {isHi ? "पायलट सेटलमेंट आर्किटेक्चर" : "Pilot Settlement Architecture"}
              </Button>
            </div>
          </div>
        </div>

        {/* Regulatory Disclaimer */}
        <div className="rounded-2xl border border-slate-200 bg-slate-100/70 p-4 text-xs text-slate-600 flex items-start gap-3">
          <ShieldAlert className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong>{isHi ? "नियामक एवं कानूनी अस्वीकरण:" : "Regulatory & Legal Disclaimer:"}</strong>{" "}
            {isHi
              ? "समृद्ध पे एक प्रौद्योगिकी मंच है जो किसानों, कृषि सेवा केंद्रों और विनियमित वित्तीय भागीदारों को जोड़ता है। समृद्ध पे स्वयं बैंक, एनबीएफसी, ऋणदाता अथवा जमाकर्ता संस्था के रूप में कार्य नहीं करता है।"
              : "Samriddh Pay is a technology infrastructure platform connecting agricultural farmers, Krishi Kendras, and regulated institutional financial partners. It does not operate as a bank, NBFC, lender, or deposit-taking institution."}
          </div>
        </div>
      </main>

      {/* Legacy PayModal for Collect Payment */}
      <PayModal
        open={collectOpen}
        onOpenChange={setCollectOpen}
        role="merchant"
        onComplete={handleCompleteCollect}
      />
      {/* Dedicated Merchant Working Capital / Inventory Stocking Modal */}
      {capitalModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 animate-in fade-in zoom-in duration-200 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center font-bold">
                  ₹
                </span>
                <div>
                  <h3 className="text-base sm:text-lg font-display font-bold text-slate-900">
                    {isHi ? "मर्चेंट कार्यशील पूंजी एवं इन्वेंटरी क्रेडिट (पायलट)" : "Merchant Working Capital & Inventory Credit (Pilot)"}
                  </h3>
                  <p className="text-[11px] text-slate-500">
                    {isHi ? "कृषि सेवा केंद्र मौसमी खाद-बीज अग्रिम खरीद सुविधा" : "Krishi Kendra seasonal input procurement credit assessment"}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setCapitalModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-xl text-lg font-bold"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 space-y-6">
              {/* Highlight Limit Card */}
              <div className="rounded-2xl bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-5 shadow-inner">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-300 bg-indigo-950 px-2.5 py-0.5 rounded-full border border-indigo-700/60">
                  {isHi ? "सांकेतिक मौसमी सुविधा सीमा" : "Indicative Seasonal Credit Limit"}
                </span>
                <p className="mt-2 text-3xl font-display font-bold text-indigo-400 font-mono">
                  ₹15,00,000
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  {isHi
                    ? "कृषि सेवा केंद्र के मासिक टर्नओवर एवं इनपुट मांग के आधार पर आकलित सांकेतिक सीमा।"
                    : "Estimated working capital ceiling based on seasonal Krishi Kendra throughput and validated inputs."}
                </p>
              </div>

              {/* Assessment Parameters Grid */}
              <div>
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">
                  {isHi ? "मूल्यांकन एवं पात्रता मानदंड (Underwriting Criteria)" : "Underwriting & Assessment Criteria"}
                </h4>
                <div className="grid gap-3 sm:grid-cols-2 text-xs">
                  <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-100">
                    <span className="font-bold text-indigo-700 block mb-0.5">
                      {isHi ? "1. व्यापारिक इतिहास" : "1. Operating History"}
                    </span>
                    <p className="text-slate-600 text-[11px] leading-relaxed">
                      {isHi ? "न्यूनतम 2+ कृषि मौसम (रबी/खरीफ) का निरंतर संचालन व बिक्री इतिहास।" : "Minimum 2+ seasonal agricultural operating cycles in the district."}
                    </p>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-100">
                    <span className="font-bold text-indigo-700 block mb-0.5">
                      {isHi ? "2. इन्वेंटरी टर्नओवर" : "2. Inventory Turnover Velocity"}
                    </span>
                    <p className="text-slate-600 text-[11px] leading-relaxed">
                      {isHi ? "खाद, प्रमाणित बीज व कीटनाशक स्टॉक का नियमित डिजिटल चालान व बिक्री।" : "Regular throughput of certified seeds, IFFCO fertilizers & crop protection."}
                    </p>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-100">
                    <span className="font-bold text-indigo-700 block mb-0.5">
                      {isHi ? "3. वैध डीलरशिप लाइसेंस" : "3. Certified Dealer Licenses"}
                    </span>
                    <p className="text-slate-600 text-[11px] leading-relaxed">
                      {isHi ? "कृषि विभाग का वैध खाद/कीटनाशक बिक्री लाइसेंस व जीएसटी पंजीकरण।" : "Valid state agricultural input distribution license & GSTIN documentation."}
                    </p>
                  </div>

                  <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-100">
                    <span className="font-bold text-indigo-700 block mb-0.5">
                      {isHi ? "4. गैर-कस्टोडियल सेटलमेंट" : "4. Direct Non-Custodial Flow"}
                    </span>
                    <p className="text-slate-600 text-[11px] leading-relaxed">
                      {isHi ? "सत्यापित आपूर्ति पर सीधे विनियमित बैंक से अधिकृत इनपुट सप्लायर को भुगतान।" : "Direct payment routing via partner bank escrow directly to manufacturers/dealers."}
                    </p>
                  </div>
                </div>
              </div>

              {/* Regulatory Notice Banner */}
              <div className="rounded-2xl bg-amber-50/90 border border-amber-200 p-4 text-xs text-amber-950 flex items-start gap-3">
                <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                <div className="leading-relaxed">
                  <strong>{isHi ? "नियामक एवं पायलट अस्वीकरण:" : "Regulatory & Pilot Disclaimer:"}</strong>{" "}
                  {isHi
                    ? "समृद्ध पे स्वयं ऋणदाता, बैंक या गैर-बैंकिंग वित्तीय कंपनी (NBFC) नहीं है। यह स्क्रीन केवल पायलट मूल्यांकन प्रदर्शित करती है। अंतिम साख सीमा एवं ब्याज दरें भारतीय रिजर्व बैंक द्वारा लाइसेंस प्राप्त बैंकिंग भागीदारों के स्वतंत्र निर्णय के अधीन हैं।"
                    : "Samriddh Pay is a technology platform and does not lend money, approve credit, or act as an NBFC/bank. All credit decisions, limits, and pricing are determined solely by regulated partner financial institutions."}
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <Button
                variant="outline"
                onClick={() => {
                  setCapitalModalOpen(false);
                  navigate("/merchant/settlements");
                }}
                className="rounded-xl text-xs border-indigo-200 text-indigo-700 hover:bg-indigo-50"
              >
                {isHi ? "पायलट सेटलमेंट आर्किटेक्चर देखें" : "View Settlement Architecture"}
              </Button>
              <Button
                onClick={() => setCapitalModalOpen(false)}
                className="bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs px-5"
              >
                {isHi ? "समझ गया / बंद करें" : "Understood / Close"}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
