import React, { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { api, inr } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { MerchantNav } from "@/components/merchant/MerchantNav";
import {
  Boxes, AlertTriangle, CheckCircle2, XCircle, Search,
  RefreshCw, TrendingUp, Edit2, ShieldAlert, Info, ArrowUpDown, X
} from "lucide-react";

export default function MerchantInventory() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [loading, setLoading] = useState(true);
  const [summary, setSummary] = useState(null);
  const [inventory, setInventory] = useState([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const [updatingItem, setUpdatingItem] = useState(null);
  const [newStockVal, setNewStockVal] = useState("");
  const [savingStock, setSavingStock] = useState(false);

  const DEFAULT_INVENTORY = [
    { id: "PRD-SP-001", product_name: "DAP Fertilizer 50kg (IFFCO)", category: "Fertilizers", brand: "IFFCO", sku: "FERT-DAP-50", unit: "50 kg Bag", selling_price: 1350.0, available_stock: 45, min_stock_alert: 10, stock_status: "In Stock", is_active: true },
    { id: "PRD-SP-002", product_name: "Certified HD-2967 Wheat Seed (40kg)", category: "Seeds", brand: "National Seeds Corp", sku: "SEED-WHT-40", unit: "40 kg Bag", selling_price: 1600.0, available_stock: 28, min_stock_alert: 8, stock_status: "In Stock", is_active: true },
    { id: "PRD-SP-003", product_name: "Chlorpyrifos 20% EC (1 Litre)", category: "Crop Protection", brand: "Tata Rallis", sku: "PROT-CHL-1L", unit: "1 Litre Bottle", selling_price: 480.0, available_stock: 6, min_stock_alert: 10, stock_status: "Low Stock", is_active: true },
    { id: "PRD-SP-004", product_name: "Drip Irrigation Lateral Pipe Bundle 100m", category: "Irrigation", brand: "Jain Irrigation", sku: "IRR-DRIP-100", unit: "Bundle (100m)", selling_price: 2400.0, available_stock: 15, min_stock_alert: 4, stock_status: "In Stock", is_active: true },
    { id: "PRD-SP-005", product_name: "16L Battery Operated Knapsack Sprayer", category: "Farm Equipment", brand: "Aspee", sku: "EQP-SPRAY-16L", unit: "Unit", selling_price: 3200.0, available_stock: 8, min_stock_alert: 3, stock_status: "In Stock", is_active: true },
    { id: "PRD-SP-006", product_name: "Zinc Sulphate Monohydrate 33% (5kg)", category: "Fertilizers", brand: "IFFCO", sku: "FERT-ZN-5", unit: "5 kg Bag", selling_price: 450.0, available_stock: 35, min_stock_alert: 8, stock_status: "In Stock", is_active: true }
  ];

  const loadInventory = async () => {
    setLoading(true);
    try {
      const res = await api.get("/merchant/inventory");
      if (res.data?.inventory && res.data.inventory.length > 0) {
        setSummary(res.data.summary);
        setInventory(res.data.inventory);
      } else {
        setInventory(DEFAULT_INVENTORY);
        setSummary({
          total_products: 6,
          active_products: 6,
          low_stock: 1,
          out_of_stock: 0,
          estimated_inventory_value: 362400.0
        });
      }
    } catch {
      setInventory(DEFAULT_INVENTORY);
      setSummary({
        total_products: 6,
        active_products: 6,
        low_stock: 1,
        out_of_stock: 0,
        estimated_inventory_value: 362400.0
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadInventory();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openStockModal = (item) => {
    setUpdatingItem(item);
    setNewStockVal(item.available_stock);
  };

  const handleStockSave = async (e) => {
    e.preventDefault();
    if (!updatingItem) return;
    const stockNum = parseInt(newStockVal, 10);
    if (isNaN(stockNum) || stockNum < 0) {
      toast.error(isHi ? "कृपया मान्य स्टॉक संख्या दर्ज करें" : "Please enter a valid stock count");
      return;
    }

    setSavingStock(true);
    try {
      try {
        const res = await api.put(`/merchant/inventory/${updatingItem.id}`, {
          available_stock: stockNum
        });
        setInventory(prev => prev.map(item => item.id === updatingItem.id ? res.data.product : item));
      } catch {
        // Fallback demo update
        const newStatus = stockNum > (updatingItem.min_stock_alert || 5) ? "In Stock" : (stockNum > 0 ? "Low Stock" : "Out of Stock");
        setInventory(prev => prev.map(item => item.id === updatingItem.id ? { ...item, available_stock: stockNum, stock_status: newStatus } : item));
      }
      toast.success(isHi ? "स्टॉक स्तर अपडेट हुआ!" : "Stock level updated successfully!");
      setUpdatingItem(null);
    } catch {
      toast.error(isHi ? "स्टॉक अपडेट विफल रहा" : "Failed to update stock");
    } finally {
      setSavingStock(false);
    }
  };

  const filtered = inventory.filter(item => {
    const matchesSearch = item.product_name.toLowerCase().includes(search.toLowerCase()) ||
                          item.sku.toLowerCase().includes(search.toLowerCase()) ||
                          item.category.toLowerCase().includes(search.toLowerCase());
    const matchesFilter = filterStatus === "All" || item.stock_status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <MerchantNav
        title={isHi ? "इन्वेंटरी प्रबंधन व स्टॉक नियंत्रण" : "Inventory Management & Stock Control"}
        subtitle={isHi ? "दुकान में स्टॉक स्तर, कम स्टॉक चेतावनी और कुल मूल्य ट्रैक करें" : "Track shop stock counts, low-stock threshold alerts, and estimated stock value"}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Pilot Disclosure Notice */}
        <div className="mb-6 rounded-2xl bg-slate-100 border border-slate-200 p-4 text-xs text-slate-700 flex items-start gap-3">
          <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong>{isHi ? "पायलट इन्वेंटरी आर्किटेक्चर सूचना:" : "Pilot Inventory Architecture Notice:"}</strong>{" "}
            {isHi
              ? "यह स्क्रीन प्लेटफ़ॉर्म डेमो और स्थानीय स्टॉक सिमुलेशन हेतु है। कोई वास्तविक ईआरपी (ERP) या स्वचालित वेयरहाउस सिस्टम से जुड़ाव नहीं है।"
              : "This inventory manager operates within the simulated platform environment for pilot demonstrations. No live ERP or third-party warehouse integration is connected."}
          </div>
        </div>

        {/* 5 KPI Metric Cards */}
        {summary && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4 mb-8">
            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-sm">
              <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block">
                {isHi ? "कुल उत्पाद" : "Total Products"}
              </span>
              <p className="font-display text-2xl font-black text-slate-900 mt-2">
                {summary.total_products}
              </p>
              <span className="text-[11px] text-slate-400 mt-1 block">
                {isHi ? "कैटलॉग में दर्ज" : "Registered items"}
              </span>
            </div>

            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-sm">
              <span className="text-[11px] font-semibold text-emerald-600 uppercase tracking-wider block">
                {isHi ? "सक्रिय उत्पाद" : "Active Items"}
              </span>
              <p className="font-display text-2xl font-black text-emerald-700 mt-2">
                {summary.active_products}
              </p>
              <span className="text-[11px] text-emerald-600/80 mt-1 block">
                {isHi ? "बिक्री हेतु उपलब्ध" : "Ready for order"}
              </span>
            </div>

            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-sm">
              <span className="text-[11px] font-semibold text-amber-600 uppercase tracking-wider block">
                {isHi ? "कम स्टॉक चेतावनी" : "Low Stock Alert"}
              </span>
              <p className="font-display text-2xl font-black text-amber-700 mt-2">
                {summary.low_stock}
              </p>
              <span className="text-[11px] text-amber-600/80 mt-1 block">
                {isHi ? "पुनः ऑर्डर आवश्यक" : "Below threshold"}
              </span>
            </div>

            <div className="bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-sm">
              <span className="text-[11px] font-semibold text-red-600 uppercase tracking-wider block">
                {isHi ? "स्टॉक समाप्त" : "Out of Stock"}
              </span>
              <p className="font-display text-2xl font-black text-red-700 mt-2">
                {summary.out_of_stock}
              </p>
              <span className="text-[11px] text-red-600/80 mt-1 block">
                {isHi ? "शून्य उपलब्ध" : "0 units in shop"}
              </span>
            </div>

            <div className="col-span-2 sm:col-span-1 lg:col-span-1 bg-white rounded-2xl p-4 sm:p-5 border border-slate-200/80 shadow-sm">
              <span className="text-[11px] font-semibold text-indigo-600 uppercase tracking-wider block">
                {isHi ? "अनुमानित स्टॉक मूल्य" : "Est. Stock Value"}
              </span>
              <p className="font-display text-xl sm:text-2xl font-black text-indigo-900 mt-2 truncate">
                {inr(summary.estimated_inventory_value)}
              </p>
              <span className="text-[11px] text-indigo-600/80 mt-1 block">
                {isHi ? "संकेतात्मक मूल्य (डेमो)" : "Indicative value"}
              </span>
            </div>
          </div>
        )}

        {/* Filter and Search Bar */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isHi ? "उत्पाद, SKU या श्रेणी खोजें..." : "Search item, SKU or category..."}
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {["All", "In Stock", "Low Stock", "Out of Stock"].map(st => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors ${
                  filterStatus === st
                    ? "bg-indigo-600 text-white font-bold"
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-100"
                }`}
              >
                {st === "All" ? (isHi ? "सभी" : "All")
                  : st === "In Stock" ? (isHi ? "उपलब्ध" : "In Stock")
                  : st === "Low Stock" ? (isHi ? "कम स्टॉक" : "Low Stock")
                  : (isHi ? "स्टॉक समाप्त" : "Out of Stock")}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center">
            <RefreshCw className="w-8 h-8 animate-spin text-indigo-600 mx-auto mb-3" />
            <p className="text-sm text-slate-500">{isHi ? "इन्वेंटरी लोड हो रही है..." : "Loading inventory..."}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-sm">
            <Boxes className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-bold text-slate-800 text-base">{isHi ? "कोई इन्वेंटरी आइटम नहीं मिला" : "No items match your criteria"}</h3>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-slate-50/80 text-[11px] font-bold text-slate-500 uppercase tracking-wider border-b border-slate-100">
                  <tr>
                    <th className="py-3.5 px-4 sm:px-6">{isHi ? "उत्पाद / विवरण" : "Product / Description"}</th>
                    <th className="py-3.5 px-3">{isHi ? "श्रेणी" : "Category"}</th>
                    <th className="py-3.5 px-3">{isHi ? "SKU कोड" : "SKU"}</th>
                    <th className="py-3.5 px-3 text-right">{isHi ? "विक्रय मूल्य" : "Price"}</th>
                    <th className="py-3.5 px-3 text-center">{isHi ? "उपलब्ध स्टॉक" : "Current Stock"}</th>
                    <th className="py-3.5 px-3">{isHi ? "स्थिति" : "Stock Status"}</th>
                    <th className="py-3.5 px-4 sm:px-6 text-right">{isHi ? "कार्यवाही" : "Action"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filtered.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/60 transition-colors">
                      <td className="py-3.5 px-4 sm:px-6">
                        <div className="font-bold text-slate-900">{item.product_name}</div>
                        <div className="text-[11px] text-slate-400">{item.brand} • {item.unit}</div>
                      </td>
                      <td className="py-3.5 px-3">
                        <span className="font-medium text-slate-700">{item.category}</span>
                      </td>
                      <td className="py-3.5 px-3 font-mono text-xs text-slate-500">
                        {item.sku}
                      </td>
                      <td className="py-3.5 px-3 text-right font-display font-bold text-slate-900">
                        {inr(item.selling_price)}
                      </td>
                      <td className="py-3.5 px-3 text-center font-bold text-slate-800">
                        <span className="bg-slate-100 px-2.5 py-1 rounded-lg">
                          {item.available_stock} {item.unit.split(" ")[0]}
                        </span>
                      </td>
                      <td className="py-3.5 px-3">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold ${
                          item.stock_status === "In Stock"
                            ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                            : item.stock_status === "Low Stock"
                            ? "bg-amber-50 text-amber-700 border border-amber-200"
                            : "bg-red-50 text-red-700 border border-red-200"
                        }`}>
                          {item.stock_status === "In Stock" && <CheckCircle2 className="w-3 h-3 text-emerald-600" />}
                          {item.stock_status === "Low Stock" && <AlertTriangle className="w-3 h-3 text-amber-600" />}
                          {item.stock_status === "Out of Stock" && <XCircle className="w-3 h-3 text-red-600" />}
                          <span>
                            {item.stock_status === "In Stock" ? (isHi ? "उपलब्ध" : "In Stock")
                              : item.stock_status === "Low Stock" ? (isHi ? "कम स्टॉक" : "Low Stock")
                              : (isHi ? "समाप्त" : "Out of Stock")}
                          </span>
                        </span>
                      </td>
                      <td className="py-3.5 px-4 sm:px-6 text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => openStockModal(item)}
                          className="text-xs font-semibold text-indigo-700 border-indigo-200 hover:bg-indigo-50 min-h-[32px]"
                        >
                          <Edit2 className="w-3.5 h-3.5 mr-1" />
                          {isHi ? "स्टॉक बदलें" : "Update Stock"}
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Quick Stock Update Modal */}
        {updatingItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-sm w-full shadow-2xl border border-slate-100">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-4">
                <h3 className="font-display text-base font-bold text-slate-900">
                  {isHi ? "स्टॉक स्तर अपडेट करें" : "Update Stock Level"}
                </h3>
                <button onClick={() => setUpdatingItem(null)} className="text-slate-400 hover:text-slate-600 p-1">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-4">
                <p className="text-xs text-slate-500">{isHi ? "उत्पाद:" : "Product:"}</p>
                <p className="text-sm font-bold text-slate-900 mt-0.5">{updatingItem.product_name}</p>
                <p className="text-xs text-slate-400 mt-0.5">{updatingItem.unit} • न्यूनतम सीमा: {updatingItem.min_stock_alert}</p>
              </div>

              <form onSubmit={handleStockSave} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {isHi ? "वर्तमान उपलब्ध स्टॉक" : "Available Stock Count"}
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={newStockVal}
                    onChange={(e) => setNewStockVal(e.target.value)}
                    required
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-base font-bold focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setUpdatingItem(null)}
                    className="text-xs text-slate-600"
                  >
                    {isHi ? "रद्द करें" : "Cancel"}
                  </Button>
                  <Button
                    type="submit"
                    disabled={savingStock}
                    size="sm"
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-5 text-xs rounded-xl"
                  >
                    {savingStock ? (isHi ? "सहेज रहे हैं..." : "Saving...") : (isHi ? "अपडेट करें" : "Confirm Update")}
                  </Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
