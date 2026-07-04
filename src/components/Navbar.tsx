import React, { useState, useEffect } from "react";
import { Menu, X, Search, Moon, Sun, Phone, MessageSquare, MapPin } from "lucide-react";
// @ts-ignore
import logoUrl from "../assets/images/krishna_electronics_logo_1783176232483.jpg";
import TrustBadge from "./TrustBadge";
import { businessDetails } from "../data";

interface NavbarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

export default function Navbar({
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
}: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Scroll listener to toggle compact view
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Sync dark mode preference
  useEffect(() => {
    const savedMode = localStorage.getItem("krishna_dark_mode") === "true";
    setIsDarkMode(savedMode);
    if (savedMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleDarkMode = () => {
    const newMode = !isDarkMode;
    setIsDarkMode(newMode);
    localStorage.setItem("krishna_dark_mode", String(newMode));
    if (newMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About Us" },
    { id: "products", label: "Products" },
    { id: "brands", label: "Brands" },
    { id: "services", label: "Services" },
    { id: "gallery", label: "Gallery" },
    { id: "contact", label: "Contact" },
  ];

  const handleNavClick = (tabId: string) => {
    onTabChange(tabId);
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 w-full z-40 transition-all duration-300" id="main-navigation-header">
      {/* Top Utility Bar (Shows only on Desktop and when not scrolled) */}
      <div 
        className={`bg-brand-blue text-white transition-all duration-300 overflow-hidden ${
          isScrolled ? "max-h-0 py-0" : "max-h-12 py-2"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between text-xs font-medium tracking-wide">
          <div className="flex items-center gap-4">
            <a href={`tel:${businessDetails.phone}`} className="flex items-center gap-1 hover:text-brand-gold transition-colors">
              <Phone size={12} className="text-brand-gold" />
              <span>Call support: {businessDetails.phone}</span>
            </a>
            <span className="hidden sm:inline text-white/30">|</span>
            <div className="hidden sm:flex items-center gap-1 text-white/90">
              <MapPin size={12} className="text-brand-gold" />
              <span>Khajanchi Ka Chauraha, Near BOI, Mirzapur, UP</span>
            </div>
          </div>
          <div className="flex items-center gap-4 mt-1 sm:mt-0">
            <span className="text-[10px] uppercase font-bold tracking-widest text-brand-gold">
              Authorized Supplier: Orient &bull; Symphony &bull; Blue Star
            </span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav 
        className={`transition-all duration-300 ${
          isScrolled 
            ? "glass-header py-3 shadow-lg border-b border-blue-100/30 dark:border-slate-800/20" 
            : "glass-header py-5 border-b border-blue-100/50 dark:border-slate-800/40"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-4">
          
          {/* Brand Logo & Title */}
          <button 
            onClick={() => handleNavClick("home")} 
            className="flex items-center gap-3 text-left focus:outline-none cursor-pointer flex-shrink-0 group"
            id="navbar-brand-logo-trigger"
          >
            <div className="relative w-12 h-12 rounded-full overflow-hidden border-2 border-brand-gold bg-white flex items-center justify-center shadow-md shadow-brand-blue/10">
              {!imageError ? (
                <img 
                  src={logoUrl} 
                  alt="Krishna Electronics Logo" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  onError={() => setImageError(true)}
                  referrerPolicy="no-referrer"
                />
              ) : (
                // Beautiful artistic vector fallback
                <div className="w-full h-full bg-gradient-to-br from-brand-blue-dark to-brand-blue flex items-center justify-center text-brand-gold">
                  <svg viewBox="0 0 100 100" className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M 20 50 Q 50 10, 80 50 Q 50 90, 20 50 Z" stroke="currentColor" />
                    <circle cx="50" cy="50" r="12" fill="currentColor" className="text-brand-gold/20" />
                    <path d="M 35 50 L 65 50" stroke="currentColor" strokeWidth="4" />
                  </svg>
                </div>
              )}
            </div>
            
            <div className="flex flex-col">
              <span className="text-lg font-bold font-sans tracking-tight text-brand-blue dark:text-white leading-none">
                Krishna
              </span>
              <span className="text-sm font-semibold tracking-wider text-brand-gold uppercase leading-tight">
                Electronics
              </span>
            </div>
          </button>

          {/* Nav Links - Desktop */}
          <div className="hidden lg:flex items-center gap-1 font-medium text-sm">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-4 py-2 rounded-xl transition-all cursor-pointer relative ${
                  activeTab === item.id 
                    ? "text-brand-blue dark:text-brand-gold font-bold" 
                    : "text-slate-600 dark:text-slate-300 hover:text-brand-blue dark:hover:text-brand-gold hover:bg-slate-50 dark:hover:bg-slate-800"
                }`}
                id={`nav-link-${item.id}`}
              >
                <span>{item.label}</span>
                {activeTab === item.id && (
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-brand-gold rounded-full" />
                )}
              </button>
            ))}
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex items-center relative max-w-xs w-full">
            <Search size={16} className="absolute left-3.5 text-slate-400 dark:text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                onSearchChange(e.target.value);
                if (activeTab !== "products") {
                  onTabChange("products");
                }
              }}
              placeholder="Search products, brands..."
              className="w-full pl-10 pr-4 py-2 rounded-2xl text-xs glass-input focus:bg-white/80 dark:focus:bg-slate-900/60 focus:outline-none focus:border-brand-blue dark:focus:border-brand-gold dark:text-white transition-all shadow-sm"
            />
            {searchQuery && (
              <button 
                onClick={() => onSearchChange("")}
                className="absolute right-3 text-slate-400 hover:text-slate-600 text-xs font-bold"
              >
                Clear
              </button>
            )}
          </div>

          {/* Right Accessories (Badges, Theme, Mobile Toggle) */}
          <div className="flex items-center gap-3">
            
            {/* Dark Mode Switcher */}
            <button
              onClick={toggleDarkMode}
              className="p-2.5 rounded-xl border border-slate-200/60 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              id="theme-toggler"
              aria-label="Toggle visual theme"
            >
              {isDarkMode ? <Sun size={16} className="text-brand-gold" /> : <Moon size={16} className="text-brand-blue" />}
            </button>

            {/* Micro 50+ Years Badge in Navbar corner (Desktop only) */}
            <div className="hidden sm:block">
              <TrustBadge size="sm" animate={false} className="scale-[0.85] origin-right" />
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl border border-slate-200/60 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              id="mobile-menu-toggle"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {isMenuOpen && (
          <div className="lg:hidden glass-panel border-t border-blue-100/40 dark:border-slate-800/20 mt-3 absolute w-full left-0 p-4 shadow-xl space-y-4 max-h-[calc(100vh-80px)] overflow-y-auto">
            {/* Mobile Search */}
            <div className="relative">
              <Search size={16} className="absolute left-3.5 top-3 text-slate-400 dark:text-slate-500" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  if (activeTab !== "products") {
                    onTabChange("products");
                  }
                }}
                placeholder="Search products, brands..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl text-xs glass-input focus:outline-none focus:border-brand-blue dark:focus:border-brand-gold dark:text-white"
              />
            </div>

            {/* Nav Links List */}
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full text-left py-2.5 px-4 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    activeTab === item.id 
                      ? "bg-brand-blue/10 dark:bg-brand-gold/10 text-brand-blue dark:text-brand-gold" 
                      : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Quick Contacts Footer in Menu */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-3">
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <MapPin size={14} className="text-brand-gold" />
                <span>Khajanchi Ka Chauraha, Mirzapur, UP</span>
              </div>
              <div className="flex gap-2">
                <a 
                  href={`tel:${businessDetails.phone}`}
                  className="flex-1 bg-brand-blue hover:bg-brand-blue-dark text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 shadow"
                >
                  <Phone size={12} />
                  <span>Call Us</span>
                </a>
                <a 
                  href={`https://wa.me/${businessDetails.whatsapp.replace("+", "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 rounded-xl flex items-center justify-center gap-1.5 shadow"
                >
                  <MessageSquare size={12} fill="currentColor" />
                  <span>WhatsApp</span>
                </a>
              </div>
              
              <div className="flex justify-center pt-2">
                <TrustBadge size="md" animate={false} />
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
