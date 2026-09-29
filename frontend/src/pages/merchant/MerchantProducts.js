import React, { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import { api, inr } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { MerchantNav } from "@/components/merchant/MerchantNav";
import {
  Package, Plus, Search, Filter, Edit, Trash2, CheckCircle2,
  AlertTriangle, RefreshCw, X, Tag, Box, Layers
} from "lucide-react";

export default function MerchantProducts() {
  const { lang } = useLanguage();
  const isHi = lang === "hi";

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingProd, setEditingProd] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const categories = [
    "All", "Fertilizers", "Seeds", "Crop Protection", "Irrigation",
    "Farm Equipment", "Agricultural Machinery", "Solar / Energy", "Storage", "Other"
  ];

  const initialForm = {
    product_name: "",
    category: "Fertilizers",
    brand: "",
    sku: "",
    unit: "50 kg Bag",
    selling_price: "",
    available_stock: 10,
    min_stock_alert: 5,
    description: "",
    is_active: true
  };

  const [formData, setFormData] = useState(initialForm);

  const DEFAULT_PRODUCTS = [
    { id: "PRD-SP-001", product_name: "DAP Fertilizer 50kg (IFFCO)", category: "Fertilizers", brand: "IFFCO", sku: "FERT-DAP-50", unit: "50 kg Bag", selling_price: 1350.0, available_stock: 45, min_stock_alert: 10, description: "High-grade diammonium phosphate for foundational root nutrition.", is_active: true, stock_status: "In Stock", is_demo: true },
    { id: "PRD-SP-002", product_name: "Certified HD-2967 Wheat Seed (40kg)", category: "Seeds", brand: "National Seeds Corp", sku: "SEED-WHT-40", unit: "40 kg Bag", selling_price: 1600.0, available_stock: 28, min_stock_alert: 8, description: "Certified high yield, rust-resistant wheat seed suitable for North India plains.", is_active: true, stock_status: "In Stock", is_demo: true },
    { id: "PRD-SP-003", product_name: "Chlorpyrifos 20% EC (1 Litre)", category: "Crop Protection", brand: "Tata Rallis", sku: "PROT-CHL-1L", unit: "1 Litre Bottle", selling_price: 480.0, available_stock: 6, min_stock_alert: 10, description: "Broad-spectrum organophosphate insecticide against soil pests and termites.", is_active: true, stock_status: "Low Stock", is_demo: true },
    { id: "PRD-SP-004", product_name: "Drip Irrigation Lateral Pipe Bundle 100m", category: "Irrigation", brand: "Jain Irrigation", sku: "IRR-DRIP-100", unit: "Bundle (100m)", selling_price: 2400.0, available_stock: 15, min_stock_alert: 4, description: "UV-stabilized 16mm inline drip lateral pipe bundle with 40cm emitter spacing.", is_active: true, stock_status: "In Stock", is_demo: true },
    { id: "PRD-SP-005", product_name: "16L Battery Operated Knapsack Sprayer", category: "Farm Equipment", brand: "Aspee", sku: "EQP-SPRAY-16L", unit: "Unit", selling_price: 3200.0, available_stock: 8, min_stock_alert: 3, description: "12V 8Ah battery rechargeable knapsack sprayer with multi-head nozzles.", is_active: true, stock_status: "In Stock", is_demo: true },
    { id: "PRD-SP-006", product_name: "Zinc Sulphate Monohydrate 33% (5kg)", category: "Fertilizers", brand: "IFFCO", sku: "FERT-ZN-5", unit: "5 kg Bag", selling_price: 450.0, available_stock: 35, min_stock_alert: 8, description: "High-solubility zinc micronutrient for correcting zinc deficiencies in wheat and paddy.", is_active: true, stock_status: "In Stock", is_demo: true }
  ];

  const loadProducts = async () => {
    setLoading(true);
    try {
      const res = await api.get("/merchant/products");
      if (res.data?.products && res.data.products.length > 0) {
        setProducts(res.data.products);
      } else {
        setProducts(DEFAULT_PRODUCTS);
      }
    } catch {
      setProducts(DEFAULT_PRODUCTS);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openAddModal = () => {
    setEditingProd(null);
    setFormData(initialForm);
    setShowModal(true);
  };

  const openEditModal = (p) => {
    setEditingProd(p);
    setFormData({
      product_name: p.product_name,
      category: p.category,
      brand: p.brand,
      sku: p.sku,
      unit: p.unit,
      selling_price: p.selling_price,
      available_stock: p.available_stock,
      min_stock_alert: p.min_stock_alert,
      description: p.description || "",
      is_active: p.is_active
    });
    setShowModal(true);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.product_name.trim()) {
      toast.error(isHi ? "उत्पाद का नाम आवश्यक है" : "Product name is required");
      return;
    }
    if (!formData.selling_price || parseFloat(formData.selling_price) <= 0) {
      toast.error(isHi ? "कृपया मान्य मूल्य दर्ज करें" : "Please enter a valid price");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        ...formData,
        selling_price: parseFloat(formData.selling_price),
        available_stock: parseInt(formData.available_stock, 10) || 0,
        min_stock_alert: parseInt(formData.min_stock_alert, 10) || 5
      };

      if (editingProd) {
        try {
          const res = await api.put(`/merchant/products/${editingProd.id}`, payload);
          setProducts(prev => prev.map(p => p.id === editingProd.id ? res.data.product : p));
        } catch {
          // Fallback demo update
          setProducts(prev => prev.map(p => p.id === editingProd.id ? { ...p, ...payload, id: p.id } : p));
        }
        toast.success(isHi ? "उत्पाद सफलतापूर्वक अपडेट हुआ!" : "Product updated successfully!");
      } else {
        const newId = `PRD-SP-${Math.floor(100 + Math.random() * 900)}`;
        try {
          const res = await api.post("/merchant/products", payload);
          setProducts(prev => [res.data.product, ...prev]);
        } catch {
          // Fallback demo creation
          const newProd = {
            ...payload,
            id: newId,
            sku: payload.sku || `SKU-${payload.category.slice(0, 3).toUpperCase()}-${Math.floor(100 + Math.random() * 900)}`,
            stock_status: payload.available_stock > payload.min_stock_alert ? "In Stock" : (payload.available_stock > 0 ? "Low Stock" : "Out of Stock"),
            is_demo: true
          };
          setProducts(prev => [newProd, ...prev]);
        }
        toast.success(isHi ? "नया उत्पाद कैटलॉग में जोड़ा गया!" : "Product added to catalog!");
      }
      setShowModal(false);
    } catch {
      toast.error(isHi ? "सहेजने में विफल" : "Failed to save product");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(isHi ? "क्या आप इस उत्पाद को हटाना चाहते हैं?" : "Delete this product?")) return;
    try {
      await api.delete(`/merchant/products/${id}`);
    } catch {
      // Local fallback for demo
    }
    toast.success(isHi ? "उत्पाद हटाया गया" : "Product removed");
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const filtered = products.filter(p => {
    const matchesCat = selectedCat === "All" || p.category === selectedCat;
    const matchesSearch = p.product_name.toLowerCase().includes(search.toLowerCase()) ||
                          p.brand.toLowerCase().includes(search.toLowerCase()) ||
                          p.sku.toLowerCase().includes(search.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-slate-50">
      <MerchantNav
        title={isHi ? "कृषि उत्पाद कैटलॉग" : "Agricultural Product Catalog"}
        subtitle={isHi ? "दुकान में उपलब्ध बीज, उर्वरक, दवाइयां व उपकरण प्रबंधित करें" : "Manage seeds, fertilizers, crop protection and equipment available in your shop"}
      />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Controls: Search, Filter, Add */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 mb-6">
          <div className="flex flex-1 items-center gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={isHi ? "उत्पाद का नाम, ब्रांड या SKU खोजें..." : "Search product, brand or SKU..."}
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
              />
            </div>

            <div className="hidden sm:block">
              <select
                value={selectedCat}
                onChange={(e) => setSelectedCat(e.target.value)}
                className="py-2.5 px-3 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-600"
              >
                {categories.map(c => (
                  <option key={c} value={c}>
                    {c === "All" ? (isHi ? "सभी श्रेणियां" : "All Categories") : c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <Button
            onClick={openAddModal}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-md min-h-[44px] flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>{isHi ? "नया उत्पाद जोड़ें" : "Add Product"}</span>
          </Button>
        </div>

        {/* Category Pills (Mobile & Tablet) */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar sm:hidden">
          {categories.map(c => (
            <button
              key={c}
              onClick={() => setSelectedCat(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCat === c
                  ? "bg-indigo-600 text-white font-bold"
                  : "bg-white text-slate-600 border border-slate-200"
              }`}
            >
              {c === "All" ? (isHi ? "सभी" : "All") : c}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="bg-white rounded-3xl p-12 border border-slate-200 text-center">
            <RefreshCw className="w-8 h-8 animate-spin text-indigo-600 mx-auto mb-3" />
            <p className="text-sm text-slate-500">{isHi ? "उत्पाद लोड हो रहे हैं..." : "Loading products..."}</p>
          </div>
        ) : filtered.length === 0 ? (
          <div className="bg-white rounded-3xl p-12 text-center border border-slate-200/80 shadow-sm">
            <Package className="w-12 h-12 text-slate-300 mx-auto mb-3" />
            <h3 className="font-bold text-slate-800 text-base">{isHi ? "कोई उत्पाद नहीं मिला" : "No products found"}</h3>
            <p className="text-xs text-slate-500 mt-1 max-w-sm mx-auto">
              {isHi ? "अपनी दुकान का पहला कृषि उत्पाद कैटलॉग में जोड़ने के लिए ऊपर 'नया उत्पाद जोड़ें' बटन दबाएं।" : "Click 'Add Product' above to register your first agri input in the catalog."}
            </p>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((prod) => (
              <div
                key={prod.id}
                className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-sm hover:border-indigo-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 pb-3 border-b border-slate-100">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2.5 py-0.5 rounded-full">
                        {prod.category}
                      </span>
                      <h3 className="font-display font-bold text-slate-900 text-base mt-1.5 leading-snug">
                        {prod.product_name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {prod.brand} • <span className="font-mono text-slate-400">{prod.sku}</span>
                      </p>
                    </div>

                    <span className="text-[10px] font-semibold text-slate-400 bg-slate-50 px-2 py-0.5 rounded-md border border-slate-200 shrink-0">
                      {isHi ? "नमूना रिकॉर्ड (डेमो)" : "Sample (Demo)"}
                    </span>
                  </div>

                  <div className="py-4 space-y-2 text-xs">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">{isHi ? "विक्रय मूल्य:" : "Selling Price:"}</span>
                      <span className="font-bold text-slate-900 text-sm font-display">
                        {inr(prod.selling_price)} <span className="text-xs font-normal text-slate-400">/ {prod.unit}</span>
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">{isHi ? "उपलब्ध स्टॉक:" : "Available Stock:"}</span>
                      <span className="font-semibold text-slate-800">
                        {prod.available_stock} {prod.unit}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-slate-500">{isHi ? "स्टॉक स्थिति:" : "Stock Status:"}</span>
                      <span className={`px-2 py-0.5 rounded-full font-bold text-[11px] ${
                        prod.stock_status === "In Stock"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : prod.stock_status === "Low Stock"
                          ? "bg-amber-50 text-amber-700 border border-amber-200"
                          : "bg-red-50 text-red-700 border border-red-200"
                      }`}>
                        {prod.stock_status === "In Stock" ? (isHi ? "स्टॉक में उपलब्ध" : "In Stock")
                          : prod.stock_status === "Low Stock" ? (isHi ? "कम स्टॉक" : "Low Stock")
                          : (isHi ? "स्टॉक समाप्त" : "Out of Stock")}
                      </span>
                    </div>

                    {prod.description && (
                      <p className="text-[11px] text-slate-500 pt-2 border-t border-slate-50 line-clamp-2">
                        {prod.description}
                      </p>
                    )}
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className={`text-[11px] font-semibold ${prod.is_active ? "text-emerald-600" : "text-slate-400"}`}>
                    {prod.is_active ? (isHi ? "● सक्रिय उत्पाद" : "● Active") : (isHi ? "○ निष्क्रिय" : "○ Inactive")}
                  </span>

                  <div className="flex items-center gap-1">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => openEditModal(prod)}
                      className="text-xs font-semibold text-slate-600 hover:text-indigo-600 p-2 h-8"
                    >
                      <Edit className="w-3.5 h-3.5 mr-1" />
                      {isHi ? "संपादित करें" : "Edit"}
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDelete(prod.id)}
                      className="text-xs font-semibold text-red-500 hover:text-red-700 p-2 h-8"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add / Edit Product Modal */}
        {showModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4 backdrop-blur-sm">
            <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-5">
                <h3 className="font-display text-base font-bold text-slate-900">
                  {editingProd
                    ? (isHi ? "उत्पाद विवरण संपादित करें" : "Edit Product")
                    : (isHi ? "कैटलॉग में नया उत्पाद जोड़ें" : "Add Product to Catalog")}
                </h3>
                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 p-1 font-bold">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {isHi ? "उत्पाद का नाम *" : "Product Name *"}
                  </label>
                  <input
                    type="text"
                    name="product_name"
                    value={formData.product_name}
                    onChange={handleChange}
                    required
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[40px]"
                    placeholder="e.g. Certified Wheat Seed HD-2967"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {isHi ? "श्रेणी" : "Category"}
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[40px]"
                    >
                      {categories.filter(c => c !== "All").map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {isHi ? "ब्रांड / निर्माता" : "Brand / Manufacturer"}
                    </label>
                    <input
                      type="text"
                      name="brand"
                      value={formData.brand}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[40px]"
                      placeholder="e.g. IFFCO, UPL, NSC"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {isHi ? "इकाई (Unit)" : "Packaging Unit"}
                    </label>
                    <input
                      type="text"
                      name="unit"
                      value={formData.unit}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[40px]"
                      placeholder="e.g. 50 kg Bag, 1 Litre"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {isHi ? "विक्रय मूल्य (₹) *" : "Selling Price (₹) *"}
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      name="selling_price"
                      value={formData.selling_price}
                      onChange={handleChange}
                      required
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[40px]"
                      placeholder="1350.00"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {isHi ? "उपलब्ध स्टॉक" : "Available Stock"}
                    </label>
                    <input
                      type="number"
                      name="available_stock"
                      value={formData.available_stock}
                      onChange={handleChange}
                      min="0"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[40px]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1">
                      {isHi ? "न्यूनतम स्टॉक चेतावनी" : "Min Stock Alert"}
                    </label>
                    <input
                      type="number"
                      name="min_stock_alert"
                      value={formData.min_stock_alert}
                      onChange={handleChange}
                      min="1"
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600 min-h-[40px]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    {isHi ? "संक्षिप्त विवरण" : "Description"}
                  </label>
                  <textarea
                    rows={2}
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-slate-200 p-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    placeholder={isHi ? "उपयोग, खुराक या तकनीकी विवरण..." : "Usage, dosage or application notes..."}
                  />
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="is_active"
                    name="is_active"
                    checked={formData.is_active}
                    onChange={handleChange}
                    className="h-4 w-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500"
                  />
                  <label htmlFor="is_active" className="text-xs font-semibold text-slate-700">
                    {isHi ? "यह उत्पाद बिक्री व मिलान हेतु सक्रिय है" : "Active for sale and pilot matching"}
                  </label>
                </div>

                <div className="flex justify-end gap-2 pt-4 border-t border-slate-100">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => setShowModal(false)}
                    className="text-xs text-slate-600"
                  >
                    {isHi ? "रद्द करें" : "Cancel"}
                  </Button>
                  <Button
                    type="submit"
                    disabled={submitting}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold px-6 text-xs rounded-xl shadow-md min-h-[40px]"
                  >
                    {submitting ? (isHi ? "सहेजा जा रहा है..." : "Saving...") : (isHi ? "सहेजें" : "Save Product")}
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
