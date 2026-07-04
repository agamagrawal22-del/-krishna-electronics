import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, Phone, MessageSquare, CheckCircle, Mail, HelpCircle } from "lucide-react";
import { businessDetails, Product } from "../data";

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProduct?: Product | null;
}

export default function InquiryModal({ isOpen, onClose, selectedProduct }: InquiryModalProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsSubmitted(false);
      setName("");
      setPhone("");
      setEmail("");
      
      if (selectedProduct) {
        setMessage(
          `Namaste Krishna Electronics, I am interested in purchasing the "${selectedProduct.name}" (${selectedProduct.brand}). Please provide me with the wholesale price list, discount details, and availability.`
        );
      } else {
        setMessage(
          "Namaste Krishna Electronics, I am interested in placing a bulk order / getting product details. Please contact me with your catalog."
        );
      }
    }
  }, [isOpen, selectedProduct]);

  if (!isOpen) return null;

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !phone) return;

    setLoading(true);
    // Simulate real database saving or backend logging
    setTimeout(() => {
      setLoading(false);
      setIsSubmitted(true);
      // Log lead to local storage for local persistence
      const currentLeads = JSON.parse(localStorage.getItem("krishna_leads") || "[]");
      currentLeads.push({
        id: Date.now().toString(),
        name,
        phone,
        email,
        message,
        product: selectedProduct ? selectedProduct.name : "General Inquiry",
        date: new Date().toLocaleDateString()
      });
      localStorage.setItem("krishna_leads", JSON.stringify(currentLeads));
    }, 1200);
  };

  const getWhatsAppLink = () => {
    const formattedPhone = businessDetails.phone.replace("+", "");
    const greetingText = `Name: ${name || "Customer"}\nPhone: ${phone || "Not specified"}\n\n${message}`;
    return `https://wa.me/${formattedPhone}?text=${encodeURIComponent(greetingText)}`;
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          className="fixed inset-0 bg-brand-blue-dark/60 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />

        {/* Modal Content */}
        <motion.div
          className="relative w-full max-w-lg bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-2xl z-10 border border-brand-blue/10 dark:border-white/10"
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: "spring", duration: 0.5 }}
          id="inquiry-modal-container"
        >
          {/* Header */}
          <div className="bg-brand-blue dark:bg-brand-blue-dark p-6 text-white relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-white/15 text-white hover:bg-white/25 transition-colors focus:outline-none"
              aria-label="Close modal"
              id="close-inquiry-modal-btn"
            >
              <X size={18} />
            </button>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-2xl bg-brand-gold text-brand-blue-dark glow-gold animate-pulse">
                <MessageSquare size={22} className="stroke-[2.5]" />
              </div>
              <div>
                <span className="text-xs uppercase tracking-widest text-brand-gold-light/80 font-semibold">
                  Inquiry Portal
                </span>
                <h3 className="text-xl font-bold font-sans">
                  {selectedProduct ? "Product Price Inquiry" : "Wholesale Bulk Quote"}
                </h3>
              </div>
            </div>
          </div>

          {/* Form Content */}
          <div className="p-6 md:p-8">
            {!isSubmitted ? (
              <form onSubmit={handleFormSubmit} className="space-y-4" id="inquiry-lead-form">
                {selectedProduct && (
                  <div className="p-3 bg-brand-blue-light/50 dark:bg-brand-blue-dark/20 rounded-2xl flex items-center gap-3 border border-brand-blue/5">
                    <img
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      className="w-14 h-14 object-cover rounded-xl border border-brand-gold/20"
                    />
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-brand-gold bg-brand-blue-dark/10 dark:bg-white/10 px-2 py-0.5 rounded">
                        {selectedProduct.brand}
                      </span>
                      <h4 className="font-semibold text-brand-blue dark:text-white text-sm line-clamp-1">
                        {selectedProduct.name}
                      </h4>
                      <p className="text-xs text-slate-500 line-clamp-1">{selectedProduct.description}</p>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                    Your Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:bg-white focus:border-brand-blue focus:outline-none transition-all dark:text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="e.g. +91 9935104720"
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:bg-white focus:border-brand-blue focus:outline-none transition-all dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                      Email Address <span className="text-slate-400">(Optional)</span>
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. nitin@gmail.com"
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:bg-white focus:border-brand-blue focus:outline-none transition-all dark:text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-600 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                    Inquiry Message / Special Requirements
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 focus:bg-white focus:border-brand-blue focus:outline-none transition-all dark:text-white text-sm resize-none"
                  />
                </div>

                {/* Instant Redirection Buttons */}
                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    disabled={loading || !name || !phone}
                    className="flex-1 bg-brand-blue hover:bg-brand-blue-dark disabled:bg-slate-300 text-white font-semibold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 shadow-lg transition-all transform hover:-translate-y-0.5 cursor-pointer"
                    id="submit-lead-form-btn"
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send size={16} />
                        <span>Submit Inquiry</span>
                      </>
                    )}
                  </button>

                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3.5 px-6 rounded-2xl flex items-center justify-center gap-2 shadow-lg transition-all transform hover:-translate-y-0.5"
                    id="whatsapp-direct-inquiry-btn"
                  >
                    <MessageSquare size={16} fill="currentColor" />
                    <span>WhatsApp Instant</span>
                  </a>
                </div>

                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-center">
                  <p className="text-xs text-slate-500">
                    Prefer direct voice calling? Call Nitin on{" "}
                    <a
                      href={`tel:${businessDetails.phone}`}
                      className="font-bold text-brand-blue dark:text-brand-gold hover:underline"
                    >
                      {businessDetails.phone}
                    </a>
                  </p>
                </div>
              </form>
            ) : (
              <motion.div
                className="text-center py-6 space-y-4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                id="inquiry-success-message"
              >
                <div className="inline-flex p-4 bg-emerald-100 dark:bg-emerald-950/40 rounded-full text-emerald-600 dark:text-emerald-400 mx-auto">
                  <CheckCircle size={48} className="animate-bounce" />
                </div>
                <div className="space-y-2">
                  <h4 className="text-2xl font-bold text-brand-blue dark:text-white font-sans">
                    Inquiry Received!
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400 text-sm max-w-sm mx-auto">
                    Thank you, <span className="font-semibold text-brand-blue dark:text-brand-gold">{name}</span>. 
                    Our representative, Nitin, has logged your inquiry regarding{" "}
                    <span className="font-semibold italic">
                      {selectedProduct ? selectedProduct.name : "your bulk supply request"}
                    </span>
                    . We will connect with you via WhatsApp or Call on <span className="font-semibold">{phone}</span> shortly!
                  </p>
                </div>

                <div className="pt-6 flex flex-col sm:flex-row gap-3 max-w-sm mx-auto">
                  <a
                    href={getWhatsAppLink()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl flex items-center justify-center gap-2 shadow transition-transform hover:-translate-y-0.5"
                  >
                    <MessageSquare size={16} fill="currentColor" />
                    <span>Open WhatsApp</span>
                  </a>
                  <button
                    onClick={onClose}
                    className="flex-1 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-semibold py-3 px-4 rounded-xl transition-all cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
