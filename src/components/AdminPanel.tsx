import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Settings, X, Plus, Trash2, Edit2, RotateCcw, Check, Save, Info, Sparkles } from "lucide-react";
import { businessDetails, categoriesList, brandsList, Product } from "../data";

interface AdminPanelProps {
  products: Product[];
  onUpdateProducts: (updated: Product[]) => void;
  onUpdateDetails: (details: typeof businessDetails) => void;
  currentDetails: typeof businessDetails;
}

export default function AdminPanel({
  products,
  onUpdateProducts,
  onUpdateDetails,
  currentDetails,
}: AdminPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"general" | "products" | "instructions">("general");

  // General Edit state
  const [phone, setPhone] = useState(currentDetails.phone);
  const [whatsapp, setWhatsapp] = useState(currentDetails.whatsapp);
  const [email, setEmail] = useState(currentDetails.email);
  const [addressLine1, setAddressLine1] = useState(currentDetails.address.line1);
  const [addressLine2, setAddressLine2] = useState(currentDetails.address.line2);

  // Product addition state
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [pName, setPName] = useState("");
  const [pBrand, setPBrand] = useState(brandsList[0].name);
  const [pCategory, setPCategory] = useState(categoriesList[0].id);
  const [pDesc, setPDesc] = useState("");
  const [pImage, setPImage] = useState("");
  const [pIsFeatured, setPIsFeatured] = useState(false);

  // Success indicator
  const [successMsg, setSuccessMsg] = useState("");

  const triggerSuccess = (msg: string) => {
    setSuccessMsg(msg);
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  const handleSaveDetails = (e: React.FormEvent) => {
    e.preventDefault();
    const updated = {
      ...currentDetails,
      phone,
      whatsapp,
      email,
      address: {
        ...currentDetails.address,
        line1: addressLine1,
        line2: addressLine2,
        fullAddress: `${addressLine1}, ${addressLine2}, Mirzapur, Uttar Pradesh 231001, India`
      }
    };
    onUpdateDetails(updated);
    localStorage.setItem("krishna_custom_details", JSON.stringify(updated));
    triggerSuccess("Business contact details updated successfully!");
  };

  const handleAddOrEditProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pName || !pDesc) return;

    const imgUrl = pImage.trim() || "https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?auto=format&fit=crop&w=600&q=80";

    if (editingProduct) {
      // Edit mode
      const updated = products.map((p) =>
        p.id === editingProduct.id
          ? { ...p, name: pName, brand: pBrand, category: pCategory, description: pDesc, image: imgUrl, isFeatured: pIsFeatured }
          : p
      );
      onUpdateProducts(updated);
      localStorage.setItem("krishna_custom_products", JSON.stringify(updated));
      triggerSuccess("Product updated successfully!");
      setEditingProduct(null);
    } else {
      // Add mode
      const newProduct: Product = {
        id: "custom_" + Date.now(),
        name: pName,
        brand: pBrand,
        category: pCategory,
        description: pDesc,
        image: imgUrl,
        isFeatured: pIsFeatured
      };
      const updated = [newProduct, ...products];
      onUpdateProducts(updated);
      localStorage.setItem("krishna_custom_products", JSON.stringify(updated));
      triggerSuccess("New product added successfully!");
    }

    // Reset fields
    setPName("");
    setPDesc("");
    setPImage("");
    setPIsFeatured(false);
  };

  const handleDeleteProduct = (id: string) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      const updated = products.filter((p) => p.id !== id);
      onUpdateProducts(updated);
      localStorage.setItem("krishna_custom_products", JSON.stringify(updated));
      triggerSuccess("Product deleted successfully!");
    }
  };

  const handleStartEditProduct = (p: Product) => {
    setEditingProduct(p);
    setPName(p.name);
    setPBrand(p.brand);
    setPCategory(p.category);
    setPDesc(p.description);
    setPImage(p.image);
    setPIsFeatured(!!p.isFeatured);
  };

  const handleCancelEditProduct = () => {
    setEditingProduct(null);
    setPName("");
    setPDesc("");
    setPImage("");
    setPIsFeatured(false);
  };

  const handleResetToDefault = () => {
    if (window.confirm("This will reset all your live changes back to code-defined default values. Continue?")) {
      localStorage.removeItem("krishna_custom_details");
      localStorage.removeItem("krishna_custom_products");
      localStorage.removeItem("krishna_leads");
      onUpdateDetails(businessDetails);
      // We will refresh the products list back to default in App component
      window.location.reload();
    }
  };

  return (
    <>
      {/* Admin Panel Trigger Gear Button */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
        <AnimatePresence>
          {successMsg && (
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-emerald-600 text-white text-xs font-semibold px-4 py-2.5 rounded-2xl shadow-xl flex items-center gap-1.5 glow-gold"
            >
              <Check size={14} className="stroke-[3]" />
              <span>{successMsg}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 bg-brand-blue dark:bg-brand-blue-dark hover:bg-brand-blue-dark dark:hover:bg-brand-blue text-white rounded-full flex items-center justify-center shadow-2xl glow-gold cursor-pointer border border-brand-gold/40 relative group"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          id="admin-panel-trigger"
          title="Open Admin Control Panel"
        >
          <div className="absolute inset-0 rounded-full border border-brand-gold/20 animate-ping opacity-30 pointer-events-none" />
          <Settings size={22} className="group-hover:rotate-45 transition-transform duration-500 text-brand-gold" />
        </motion.button>
      </div>

      {/* Slide-out Sidebar Panel */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-brand-blue-dark/40 backdrop-blur-xs"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Panel Card */}
            <motion.div
              className="relative w-full max-w-lg bg-white dark:bg-slate-900 h-full shadow-2xl z-10 flex flex-col border-l border-slate-100 dark:border-slate-800"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.35 }}
              id="admin-panel-sidebar"
            >
              {/* Header */}
              <div className="bg-brand-blue dark:bg-brand-blue-dark p-6 text-white flex items-center justify-between border-b border-brand-gold/20">
                <div className="flex items-center gap-2">
                  <Sparkles size={20} className="text-brand-gold animate-bounce" />
                  <div>
                    <h3 className="font-bold text-lg font-sans text-brand-gold-light">
                      Live Admin Dashboard
                    </h3>
                    <p className="text-[10px] uppercase tracking-wider text-brand-gold/80 font-semibold">
                      Krishna Electronics, Mirzapur
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors cursor-pointer"
                  id="close-admin-panel"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Tabs */}
              <div className="flex bg-slate-100 dark:bg-slate-950 p-1 border-b border-slate-200 dark:border-slate-850">
                <button
                  onClick={() => setActiveTab("general")}
                  className={`flex-1 text-center py-2.5 text-xs font-bold rounded-xl transition-all ${
                    activeTab === "general"
                      ? "bg-white dark:bg-slate-900 text-brand-blue dark:text-brand-gold shadow-sm border border-brand-gold/10"
                      : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-300"
                  }`}
                >
                  Contact details
                </button>
                <button
                  onClick={() => setActiveTab("products")}
                  className={`flex-1 text-center py-2.5 text-xs font-bold rounded-xl transition-all ${
                    activeTab === "products"
                      ? "bg-white dark:bg-slate-900 text-brand-blue dark:text-brand-gold shadow-sm border border-brand-gold/10"
                      : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-300"
                  }`}
                >
                  Products Inventory
                </button>
                <button
                  onClick={() => setActiveTab("instructions")}
                  className={`flex-1 text-center py-2.5 text-xs font-bold rounded-xl transition-all ${
                    activeTab === "instructions"
                      ? "bg-white dark:bg-slate-900 text-brand-blue dark:text-brand-gold shadow-sm border border-brand-gold/10"
                      : "text-slate-500 hover:text-slate-800 dark:hover:text-slate-300"
                  }`}
                >
                  Lead Tracker & Info
                </button>
              </div>

              {/* Panel Scrollable Body */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 dark:text-white">
                {activeTab === "general" && (
                  <form onSubmit={handleSaveDetails} className="space-y-4">
                    <div className="p-4 bg-amber-50 dark:bg-amber-950/20 rounded-2xl border border-amber-200/50 flex items-start gap-3">
                      <Info className="text-amber-600 dark:text-brand-gold flex-shrink-0 mt-0.5" size={16} />
                      <p className="text-xs text-amber-800 dark:text-slate-300 leading-relaxed">
                        Edits made here update live across the entire website instantly! These changes are stored securely in your browser's local cache.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                        Phone Number
                      </label>
                      <input
                        type="text"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-brand-blue dark:focus:border-brand-gold focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                        WhatsApp Call Link
                      </label>
                      <input
                        type="text"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-brand-blue dark:focus:border-brand-gold focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-brand-blue dark:focus:border-brand-gold focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                        Address Location line 1
                      </label>
                      <input
                        type="text"
                        value={addressLine1}
                        onChange={(e) => setAddressLine1(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-brand-blue dark:focus:border-brand-gold focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
                        Address Location line 2
                      </label>
                      <input
                        type="text"
                        value={addressLine2}
                        onChange={(e) => setAddressLine2(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-brand-blue dark:focus:border-brand-gold focus:bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-brand-blue dark:bg-brand-blue-dark hover:bg-brand-blue-dark dark:hover:bg-brand-blue text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                    >
                      <Save size={16} />
                      <span>Save Business Details</span>
                    </button>
                  </form>
                )}

                {activeTab === "products" && (
                  <div className="space-y-6">
                    {/* Add / Edit Form */}
                    <form onSubmit={handleAddOrEditProduct} className="bg-slate-50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-200/50 dark:border-slate-800 space-y-3">
                      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                        <span className="text-xs font-bold uppercase tracking-wider text-brand-blue dark:text-brand-gold">
                          {editingProduct ? "📝 Edit Existing Product" : "➕ Add New Product"}
                        </span>
                        {editingProduct && (
                          <button
                            type="button"
                            onClick={handleCancelEditProduct}
                            className="text-[10px] font-bold text-red-600 hover:underline"
                          >
                            Cancel Edit
                          </button>
                        )}
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-0.5">
                          Product Title
                        </label>
                        <input
                          type="text"
                          required
                          value={pName}
                          onChange={(e) => setPName(e.target.value)}
                          placeholder="e.g. Symphony Cloud Tower Cooler"
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs focus:outline-none focus:border-brand-blue"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-0.5">
                            Manufacturer Brand
                          </label>
                          <select
                            value={pBrand}
                            onChange={(e) => setPBrand(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs focus:outline-none"
                          >
                            {brandsList.map((b) => (
                              <option key={b.name} value={b.name}>
                                {b.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-0.5">
                            Product Category
                          </label>
                          <select
                            value={pCategory}
                            onChange={(e) => setPCategory(e.target.value)}
                            className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs focus:outline-none"
                          >
                            {categoriesList.map((c) => (
                              <option key={c.id} value={c.id}>
                                {c.title}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-0.5">
                          Short Description
                        </label>
                        <textarea
                          required
                          rows={2}
                          value={pDesc}
                          onChange={(e) => setPDesc(e.target.value)}
                          placeholder="Brief specs or dimensions..."
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs focus:outline-none resize-none"
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-0.5">
                          Product Image URL
                        </label>
                        <input
                          type="text"
                          value={pImage}
                          onChange={(e) => setPImage(e.target.value)}
                          placeholder="Paste image address or leave blank for default"
                          className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-xs focus:outline-none"
                        />
                      </div>

                      <div className="flex items-center gap-2 py-1">
                        <input
                          type="checkbox"
                          id="pIsFeatured"
                          checked={pIsFeatured}
                          onChange={(e) => setPIsFeatured(e.target.checked)}
                          className="rounded border-slate-200 focus:ring-brand-blue"
                        />
                        <label htmlFor="pIsFeatured" className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                          Feature this product on the Homepage
                        </label>
                      </div>

                      <button
                        type="submit"
                        className="w-full bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-bold py-2 rounded-lg text-xs flex items-center justify-center gap-1 shadow cursor-pointer"
                      >
                        {editingProduct ? <Save size={14} /> : <Plus size={14} />}
                        <span>{editingProduct ? "Save Changes" : "Add Product to Inventory"}</span>
                      </button>
                    </form>

                    {/* Inventory List */}
                    <div className="space-y-2">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                        Current Products ({products.length})
                      </span>
                      <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                        {products.map((p) => (
                          <div
                            key={p.id}
                            className="p-2 bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/80 rounded-xl flex items-center justify-between gap-3 text-xs"
                          >
                            <div className="flex items-center gap-2">
                              <img src={p.image} alt={p.name} className="w-8 h-8 object-cover rounded" />
                              <div className="text-left">
                                <h4 className="font-bold text-slate-800 dark:text-slate-200 line-clamp-1">{p.name}</h4>
                                <span className="text-[10px] text-slate-500 font-medium">
                                  {p.brand} &middot; {categoriesList.find(c => c.id === p.category)?.title}
                                </span>
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => handleStartEditProduct(p)}
                                className="p-1.5 text-blue-600 hover:bg-white rounded-lg cursor-pointer"
                                title="Edit Product"
                              >
                                <Edit2 size={12} />
                              </button>
                              <button
                                onClick={() => handleDeleteProduct(p.id)}
                                className="p-1.5 text-red-600 hover:bg-white rounded-lg cursor-pointer"
                                title="Delete Product"
                              >
                                <Trash2 size={12} />
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "instructions" && (
                  <div className="space-y-5">
                    {/* Live Lead Tracker from Local Storage */}
                    <div className="space-y-3">
                      <h4 className="text-sm font-bold text-brand-blue dark:text-brand-gold uppercase tracking-wider border-b border-slate-100 dark:border-slate-800 pb-1.5 flex items-center gap-1.5">
                        <Sparkles size={16} />
                        <span>Lead Inquiry Tracker</span>
                      </h4>
                      <p className="text-xs text-slate-500">
                        All inquiry form requests submitted on this preview page are logged securely right here.
                      </p>

                      <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
                        {(() => {
                          const leads = JSON.parse(localStorage.getItem("krishna_leads") || "[]");
                          if (leads.length === 0) {
                            return (
                              <div className="p-6 bg-slate-50 dark:bg-slate-950/60 rounded-2xl text-center border border-dashed border-slate-200 dark:border-slate-800">
                                <p className="text-xs text-slate-500">No inquiry submissions recorded yet. Try sending one from any product card!</p>
                              </div>
                            );
                          }
                          return leads.reverse().map((lead: any) => (
                            <div key={lead.id} className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-2xl text-left space-y-2">
                              <div className="flex justify-between items-start">
                                <div>
                                  <h5 className="font-bold text-sm text-brand-blue dark:text-white">{lead.name}</h5>
                                  <p className="text-xs font-mono text-slate-500">{lead.phone} &middot; {lead.date}</p>
                                </div>
                                <span className="text-[10px] font-bold text-brand-gold uppercase bg-brand-blue-dark/10 dark:bg-white/10 px-2 py-0.5 rounded">
                                  {lead.product}
                                </span>
                              </div>
                              {lead.email && <p className="text-xs text-slate-500 font-mono">Email: {lead.email}</p>}
                              <p className="text-xs text-slate-700 dark:text-slate-300 italic bg-white dark:bg-slate-900 p-2.5 rounded-lg border border-slate-100 dark:border-slate-800">
                                "{lead.message}"
                              </p>
                            </div>
                          ));
                        })()}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-200 dark:border-slate-800 text-center">
                      <p className="text-xs text-slate-500 mb-2">
                        Need to wipe your edits and restore the code's default products and details?
                      </p>
                      <button
                        onClick={handleResetToDefault}
                        className="px-4 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 dark:bg-rose-950/30 dark:hover:bg-rose-900/40 rounded-xl text-xs font-bold border border-rose-200 dark:border-rose-900/50 flex items-center justify-center gap-1.5 mx-auto transition-colors cursor-pointer"
                        id="reset-inventory-btn"
                      >
                        <RotateCcw size={14} />
                        <span>Reset All Live Overrides</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
