import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Phone, 
  MessageSquare, 
  ArrowRight, 
  MapPin, 
  Award, 
  ShieldCheck, 
  Clock, 
  Check, 
  ChevronRight, 
  Users, 
  Flame, 
  Wind, 
  Snowflake, 
  Fan, 
  Compass, 
  Lightbulb, 
  Cable, 
  ToggleRight, 
  Tv, 
  Cpu, 
  ChevronDown, 
  ChevronUp, 
  Send, 
  ArrowUp, 
  Truck, 
  ShoppingBag, 
  Layers, 
  FileCheck, 
  MessageCircle, 
  Search,
  CheckCircle,
  HelpCircle,
  Sparkles,
  Heart
} from "lucide-react";

// Data & Components
import { 
  businessDetails as originalDetails, 
  initialProducts, 
  categoriesList, 
  brandsList, 
  testimonialsList, 
  faqList, 
  servicesList, 
  galleryList, 
  statCards, 
  smallTrustBadges,
  Product 
} from "./data";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import TrustBadge from "./components/TrustBadge";
import InquiryModal from "./components/InquiryModal";
import Lightbox from "./components/Lightbox";
import AdminPanel from "./components/AdminPanel";

// Render helper for Lucide icons specified as strings
const IconRenderer = ({ name, size = 20, className = "" }: { name: string; size?: number; className?: string }) => {
  switch (name) {
    case "Wind": return <Wind size={size} className={className} />;
    case "Snowflake": return <Snowflake size={size} className={className} />;
    case "Fan": return <Fan size={size} className={className} />;
    case "Compass": return <Compass size={size} className={className} />;
    case "Flame": return <Flame size={size} className={className} />;
    case "Lightbulb": return <Lightbulb size={size} className={className} />;
    case "Cable": return <Cable size={size} className={className} />;
    case "ToggleRight": return <ToggleRight size={size} className={className} />;
    case "Tv": return <Tv size={size} className={className} />;
    case "Cpu": return <Cpu size={size} className={className} />;
    case "Truck": return <Truck size={size} className={className} />;
    case "ShoppingBag": return <ShoppingBag size={size} className={className} />;
    case "Layers": return <Layers size={size} className={className} />;
    case "Users": return <Users size={size} className={className} />;
    case "FileCheck": return <FileCheck size={size} className={className} />;
    case "MessageCircle": return <MessageCircle size={size} className={className} />;
    case "ShieldCheck": return <ShieldCheck size={size} className={className} />;
    default: return <Sparkles size={size} className={className} />;
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isInquiryOpen, setIsInquiryOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [activeGalleryFilter, setActiveGalleryFilter] = useState("all");
  const [activeBrandFilter, setActiveBrandFilter] = useState("all");
  const [showBackToTop, setShowBackToTop] = useState(false);

  // States loaded from LocalStorage for in-app customization
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [business, setBusiness] = useState(originalDetails);

  // FAQs open states
  const [faqOpenIndices, setFaqOpenIndices] = useState<number[]>([]);

  // Direct contact form state
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSuccess, setContactSuccess] = useState(false);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Sync details & products from LocalStorage
  useEffect(() => {
    const cachedDetails = localStorage.getItem("krishna_custom_details");
    if (cachedDetails) {
      setBusiness(JSON.parse(cachedDetails));
    }
    const cachedProducts = localStorage.getItem("krishna_custom_products");
    if (cachedProducts) {
      setProducts(JSON.parse(cachedProducts));
    }

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleOpenInquiry = (product?: Product) => {
    if (product) {
      setSelectedProduct(product);
    } else {
      setSelectedProduct(null);
    }
    setIsInquiryOpen(true);
  };

  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  const toggleFaq = (idx: number) => {
    if (faqOpenIndices.includes(idx)) {
      setFaqOpenIndices(faqOpenIndices.filter(i => i !== idx));
    } else {
      setFaqOpenIndices([...faqOpenIndices, idx]);
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName || !contactPhone) return;

    // Save lead
    const currentLeads = JSON.parse(localStorage.getItem("krishna_leads") || "[]");
    currentLeads.push({
      id: "form_" + Date.now(),
      name: contactName,
      phone: contactPhone,
      email: contactEmail,
      message: contactMessage || "Direct Contact Form Query",
      product: "General Contact",
      date: new Date().toLocaleDateString()
    });
    localStorage.setItem("krishna_leads", JSON.stringify(currentLeads));

    setContactSuccess(true);
    setContactName("");
    setContactPhone("");
    setContactEmail("");
    setContactMessage("");
    setTimeout(() => setContactSuccess(false), 5000);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    // Log newsletter lead
    const currentLeads = JSON.parse(localStorage.getItem("krishna_leads") || "[]");
    currentLeads.push({
      id: "newsletter_" + Date.now(),
      name: "Newsletter Subscriber",
      phone: "N/A",
      email: newsletterEmail,
      message: "Subscribed to Newsletter",
      product: "Newsletter Sign-Up",
      date: new Date().toLocaleDateString()
    });
    localStorage.setItem("krishna_leads", JSON.stringify(currentLeads));

    setNewsletterSuccess(true);
    setNewsletterEmail("");
    setTimeout(() => setNewsletterSuccess(false), 5000);
  };

  // Filtered lists
  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const featuredProducts = products.filter(p => p.isFeatured);

  const filteredGalleryItems = activeGalleryFilter === "all" 
    ? galleryList 
    : galleryList.filter(item => item.category === activeGalleryFilter);

  const filteredBrandsList = activeBrandFilter === "all"
    ? brandsList
    : brandsList.filter(b => b.category === activeBrandFilter);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-100 font-sans transition-colors duration-300 flex flex-col pt-24 sm:pt-28 relative overflow-x-hidden">
      {/* Dynamic Frosted Glass Background Ambient Glows */}
      <div className="fixed top-0 right-0 w-[45rem] h-[45rem] bg-blue-100/20 dark:bg-blue-900/10 rounded-full blur-[140px] -mr-[15rem] -mt-[15rem] pointer-events-none z-0" />
      <div className="fixed -bottom-40 -left-40 w-[45rem] h-[45rem] bg-amber-50/20 dark:bg-amber-500/5 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="fixed top-1/2 left-1/4 w-[35rem] h-[35rem] bg-blue-50/10 dark:bg-blue-950/5 rounded-full blur-[120px] pointer-events-none z-0" />
      
      {/* Premium Sticky Navigation */}
      <Navbar 
        activeTab={activeTab} 
        onTabChange={setActiveTab} 
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Main Pages Router */}
      <main className="flex-1">
        <AnimatePresence mode="wait">
          
          {/* 1. HOME PAGE */}
          {activeTab === "home" && (
            <motion.div
              key="home-tab"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className="space-y-16"
            >
              {/* Hero Banner Section */}
              <section className="relative py-16 sm:py-24 bg-gradient-to-br from-brand-blue-dark via-brand-blue to-[#1d5c97] text-white overflow-hidden">
                {/* Visual grid overlay */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:3rem_3rem]" />
                <div className="absolute top-1/4 -right-16 w-80 h-80 rounded-full bg-brand-gold/15 blur-3xl animate-pulse" />
                <div className="absolute bottom-1/4 -left-16 w-60 h-60 rounded-full bg-brand-blue-light/10 blur-2xl" />

                <div className="max-w-7xl mx-auto px-4 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
                  {/* Left Hero Text content */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/10 text-brand-gold text-xs font-bold tracking-widest uppercase">
                      <Award size={14} className="animate-spin-slow" />
                      <span>Mirzapur's No. 1 Wholesaler Since 1970</span>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight font-sans">
                      {business.tagline}
                    </h1>

                    <p className="text-base sm:text-lg text-slate-100 max-w-xl font-medium leading-relaxed">
                      Wholesale distributors of electrical appliances, premium copper cables, silent ceiling fans, energy-saving LED panels, and air conditioners. Get unmatched price cuts directly from brands with certified manufacturer warranties.
                    </p>

                    {/* Small Trust List */}
                    <div className="grid grid-cols-2 gap-y-3 gap-x-4 pt-2">
                      <div className="flex items-center gap-2 text-sm text-slate-100 font-semibold">
                        <Check className="text-brand-gold stroke-[3]" size={16} />
                        <span>Genuine Manufacturer Stock</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-100 font-semibold">
                        <Check className="text-brand-gold stroke-[3]" size={16} />
                        <span>Unbeatable Wholesaler Rates</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-100 font-semibold">
                        <Check className="text-brand-gold stroke-[3]" size={16} />
                        <span>Dedicated Delivery Fleet</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-100 font-semibold">
                        <Check className="text-brand-gold stroke-[3]" size={16} />
                        <span>50+ Years Legacy of Trust</span>
                      </div>
                    </div>

                    {/* Hero Buttons */}
                    <div className="pt-4 flex flex-wrap gap-4">
                      <a 
                        href={`tel:${business.phone}`} 
                        className="bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-bold py-3.5 px-7 rounded-2xl flex items-center gap-2 shadow-lg hover:shadow-brand-gold/25 transition-all transform hover:-translate-y-0.5 cursor-pointer text-sm"
                        id="hero-call-now"
                      >
                        <Phone size={16} />
                        <span>Call Nitin Now</span>
                      </a>
                      <a 
                        href={`https://wa.me/${business.whatsapp.replace("+", "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-7 rounded-2xl flex items-center gap-2 shadow-lg hover:shadow-emerald-600/20 transition-all transform hover:-translate-y-0.5 text-sm"
                        id="hero-whatsapp"
                      >
                        <MessageSquare size={16} fill="currentColor" />
                        <span>WhatsApp Bulk Inquiry</span>
                      </a>
                      <a 
                        href={business.maps.directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-3.5 px-7 rounded-2xl flex items-center gap-2 shadow transition-colors text-sm"
                      >
                        <MapPin size={16} className="text-brand-gold" />
                        <span>Get Directions</span>
                      </a>
                    </div>
                  </div>

                  {/* Right Hero Badge container */}
                  <div className="lg:col-span-5 flex justify-center items-center lg:justify-end">
                    <div className="relative p-4 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl flex flex-col items-center">
                      <TrustBadge size="xl" animate={true} className="shadow-2xl border-brand-gold" />
                      
                      <div className="mt-6 space-y-3 w-full max-w-sm">
                        <div className="bg-white/10 border border-white/5 rounded-2xl p-3 flex items-center gap-3">
                          <div className="p-2 rounded-xl bg-brand-gold text-brand-blue-dark">
                            <ShieldCheck size={18} />
                          </div>
                          <div className="text-left text-xs">
                            <p className="font-bold text-white">Authorized Primary Wholesaler</p>
                            <p className="text-slate-200">Orient Electric &bull; Symphony &bull; Blue Star</p>
                          </div>
                        </div>
                        <div className="bg-white/10 border border-white/5 rounded-2xl p-3 flex items-center gap-3">
                          <div className="p-2 rounded-xl bg-brand-gold text-brand-blue-dark">
                            <Clock size={18} />
                          </div>
                          <div className="text-left text-xs">
                            <p className="font-bold text-white">Generations of Service</p>
                            <p className="text-slate-200">Established 1970 &bull; 50+ Years of Success</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Leading Wholesaler Brands Ribbon */}
              <section className="max-w-7xl mx-auto px-4 py-4 border-y border-slate-200 dark:border-slate-800">
                <div className="text-center space-y-4">
                  <p className="text-xs uppercase font-extrabold tracking-widest text-slate-500">
                    Leading Wholesaler of Nation's Top Cooling & Fan Brands
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-6 sm:gap-12">
                    {brandsList.filter(b => b.isLeading).map(brand => (
                      <div 
                        key={brand.name} 
                        className="px-6 py-4 rounded-2xl glass-card border border-brand-gold/20 dark:border-white/5 shadow-sm flex flex-col items-center justify-center text-center max-w-[180px] w-full group hover:border-brand-gold hover:shadow-md transition-all cursor-pointer"
                        onClick={() => {
                          setActiveTab("brands");
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                      >
                        <span className="text-sm font-extrabold text-brand-blue dark:text-white group-hover:text-brand-gold leading-none">{brand.name}</span>
                        <span className="text-[9px] uppercase tracking-wider text-brand-gold font-bold mt-1.5">Authorized Partner</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Statistics & Highlights Grid */}
              <section className="max-w-7xl mx-auto px-4">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                  {statCards.map((c, idx) => (
                    <div 
                      key={idx} 
                      className="p-6 rounded-3xl glass-card border border-brand-blue/5 dark:border-white/5 shadow-md text-center space-y-2 relative group overflow-hidden"
                    >
                      {/* Hover ambient top light */}
                      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-brand-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <h4 className="text-3xl sm:text-4xl font-extrabold text-gradient-blue dark:text-gradient-gold">
                        {c.value}
                      </h4>
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{c.label}</p>
                      <p className="text-xs text-slate-500">{c.desc}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Featured Categories (Wholesale Core) */}
              <section className="max-w-7xl mx-auto px-4 space-y-8">
                <div className="text-center space-y-3">
                  <span className="text-xs uppercase tracking-widest text-brand-gold font-bold">Comprehensive Inventory</span>
                  <h2 className="text-3xl font-extrabold tracking-tight text-brand-blue dark:text-white font-sans">
                    Explore Product Categories
                  </h2>
                  <div className="w-12 h-1 bg-brand-gold rounded-full mx-auto" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
                  {categoriesList.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => {
                        setSearchQuery("");
                        setActiveTab("products");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="group relative h-72 rounded-3xl overflow-hidden border border-brand-blue/5 dark:border-white/5 shadow-lg flex flex-col text-left focus:outline-none cursor-pointer glass-card transition-all transform hover:-translate-y-1"
                      id={`category-card-${cat.id}`}
                    >
                      {/* Image background overlay */}
                      <div className="h-44 overflow-hidden relative">
                        <img 
                          src={cat.image} 
                          alt={cat.title} 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
                        
                        {/* Dynamic Category Icon floating */}
                        <div className="absolute top-4 left-4 p-2.5 rounded-xl bg-brand-blue text-brand-gold shadow-md">
                          <IconRenderer name={cat.iconName} size={16} />
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-4 flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="font-bold text-sm text-brand-blue dark:text-white tracking-tight line-clamp-1 group-hover:text-brand-gold transition-colors">
                            {cat.title}
                          </h4>
                          <p className="text-[11px] text-slate-500 line-clamp-2 mt-1">
                            {cat.description}
                          </p>
                        </div>
                        <span className="text-[10px] text-brand-gold font-extrabold uppercase tracking-wider flex items-center gap-1">
                          <span>Browse Wholesale</span>
                          <ArrowRight size={10} className="group-hover:translate-x-1 transition-transform" />
                        </span>
                      </div>
                    </button>
                  ))}
                </div>
              </section>

              {/* Hero Banner why choose us */}
              <section className="bg-slate-100 dark:bg-slate-900/60 py-16">
                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center text-left">
                  
                  {/* Left why choose us text */}
                  <div className="space-y-6">
                    <span className="text-xs uppercase tracking-widest text-brand-gold font-bold">Unrivaled Excellence</span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-brand-blue dark:text-white font-sans">
                      Why Mirzapur Trusts Krishna Electronics Since 1970
                    </h2>
                    <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                      Over five decades ago, we began our journey with a single core promise: <strong>never compromise on genuineness</strong>. Today, that commitment has made us the primary wholesale node for dealers, builders, and electrical contractors across eastern Uttar Pradesh.
                    </p>

                    <div className="space-y-4 pt-2">
                      <div className="flex gap-4">
                        <div className="p-3 bg-brand-blue text-brand-gold rounded-2xl h-fit shadow">
                          <ShieldCheck size={18} />
                        </div>
                        <div>
                          <h4 className="font-bold text-brand-blue dark:text-white text-sm">Authorized Direct Supplies</h4>
                          <p className="text-xs text-slate-500 leading-relaxed mt-0.5">We order direct truckloads from Orient, Symphony, and Blue Star. Every item you buy is guaranteed original with complete brand-supported warranty structures.</p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="p-3 bg-brand-blue text-brand-gold rounded-2xl h-fit shadow">
                          <Users size={18} />
                        </div>
                        <div>
                          <h4 className="font-bold text-brand-blue dark:text-white text-sm">Dealers & Builders Network</h4>
                          <p className="text-xs text-slate-500 leading-relaxed mt-0.5">We supply the largest electrical contractors, modular board shops, and government civil projects in UP. Our bulk prices ensure high margins for sub-dealers.</p>
                        </div>
                      </div>

                      <div className="flex gap-4">
                        <div className="p-3 bg-brand-blue text-brand-gold rounded-2xl h-fit shadow">
                          <MapPin size={18} />
                        </div>
                        <div>
                          <h4 className="font-bold text-brand-blue dark:text-white text-sm">Central Mirzapur Location</h4>
                          <p className="text-xs text-slate-500 leading-relaxed mt-0.5">Conveniently located at Khajanchi Ka Chauraha, near Bank of India, in the heart of Mirzapur. Easily accessible, with ample load-up spaces for transport vehicles.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right why choose us badges cards collage */}
                  <div className="flex flex-col items-center justify-center relative">
                    {/* Trust Banner Background */}
                    <div className="absolute inset-0 bg-brand-blue-dark/5 rounded-full filter blur-3xl scale-90 pointer-events-none" />
                    
                    <div className="grid grid-cols-2 gap-4 w-full max-w-md relative z-10">
                      {smallTrustBadges.map((badge, index) => (
                        <div 
                          key={index} 
                          className="p-4 rounded-2xl glass-card border border-brand-blue/5 shadow flex items-center gap-2 text-left"
                        >
                          <div className="w-2.5 h-2.5 rounded-full bg-brand-gold animate-ping flex-shrink-0" />
                          <span className="text-xs font-bold text-slate-800 dark:text-slate-100">{badge}</span>
                        </div>
                      ))}
                      
                      {/* Big circle floating badge */}
                      <div className="col-span-2 p-6 rounded-3xl bg-gradient-to-br from-brand-blue-dark to-brand-blue text-white shadow-xl flex items-center justify-between border border-brand-gold/40 mt-4 overflow-hidden relative">
                        <div className="absolute inset-0 shimmer-gold opacity-10" />
                        <div className="text-left space-y-1">
                          <h4 className="text-brand-gold font-extrabold text-lg">Trusted Since 1970</h4>
                          <p className="text-xs text-slate-200">Serving generations of electrical consumers in Mirzapur with absolute purity.</p>
                        </div>
                        <div className="shrink-0 -mr-2 scale-90">
                          <TrustBadge size="sm" animate={true} />
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </section>

              {/* Featured Showcase Inventory Slider (Grid) */}
              <section className="max-w-7xl mx-auto px-4 space-y-8">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 text-left">
                  <div className="space-y-2">
                    <span className="text-xs uppercase tracking-widest text-brand-gold font-bold">Featured Stocks</span>
                    <h2 className="text-3xl font-extrabold tracking-tight text-brand-blue dark:text-white font-sans">
                      Top Hot Selling Products
                    </h2>
                    <p className="text-xs text-slate-500">Popular consumer goods and wiring cables ready for direct wholesale billing.</p>
                  </div>
                  <button 
                    onClick={() => {
                      setSearchQuery("");
                      setActiveTab("products");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="px-5 py-2.5 rounded-xl border border-brand-blue/20 text-brand-blue dark:text-brand-gold dark:border-brand-gold/30 hover:bg-brand-blue hover:text-white dark:hover:bg-brand-gold dark:hover:text-brand-blue-dark text-xs font-bold transition-all cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <span>View Full Inventory</span>
                    <ArrowRight size={14} />
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {featuredProducts.slice(0, 4).map(product => (
                    <div 
                      key={product.id} 
                      className="glass-card rounded-3xl overflow-hidden border border-brand-blue/5 dark:border-white/5 shadow-lg group hover:shadow-xl transition-all flex flex-col justify-between"
                    >
                      {/* Image Area */}
                      <div className="h-56 overflow-hidden relative bg-slate-100">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-4 left-4 text-[10px] font-extrabold uppercase tracking-widest bg-brand-blue text-white px-2.5 py-1 rounded-lg border border-brand-gold/30 shadow">
                          {product.brand}
                        </span>
                        
                        <div className="absolute bottom-4 right-4 py-1 px-2 rounded bg-slate-900/70 text-brand-gold font-extrabold text-[9px] uppercase tracking-wider">
                          {categoriesList.find(c => c.id === product.category)?.title}
                        </div>
                      </div>

                      {/* Info Area */}
                      <div className="p-5 text-left flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-1">
                          <h4 className="font-bold text-sm text-brand-blue dark:text-white line-clamp-1">{product.name}</h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">{product.description}</p>
                        </div>

                        <button 
                          onClick={() => handleOpenInquiry(product)}
                          className="w-full py-3 rounded-xl bg-brand-blue-light dark:bg-slate-800 text-brand-blue dark:text-brand-gold hover:bg-brand-blue hover:text-white dark:hover:bg-brand-gold dark:hover:text-brand-blue-dark font-bold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <MessageSquare size={13} fill="currentColor" />
                          <span>Enquire Price</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Client Testimonials Slider / Grid */}
              <section className="bg-slate-100 dark:bg-slate-900/40 py-16 space-y-10">
                <div className="max-w-7xl mx-auto px-4 text-center space-y-3">
                  <span className="text-xs uppercase tracking-widest text-brand-gold font-bold">Client Testimonials</span>
                  <h2 className="text-3xl font-extrabold tracking-tight text-brand-blue dark:text-white font-sans">
                    Trusted by Dealers & Contractors alike
                  </h2>
                  <div className="w-12 h-1 bg-brand-gold rounded-full mx-auto" />
                </div>

                <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
                  {testimonialsList.map(item => (
                    <div 
                      key={item.id} 
                      className="p-6 rounded-3xl glass-card shadow-md border border-brand-blue/5 dark:border-white/5 relative flex flex-col justify-between text-left"
                    >
                      <span className="absolute top-6 right-6 text-brand-gold/20 text-6xl font-serif select-none pointer-events-none">“</span>
                      <div className="space-y-4">
                        {/* Rating Stars */}
                        <div className="flex text-amber-500">
                          {Array.from({ length: item.rating }).map((_, i) => (
                            <span key={i} className="text-sm font-semibold">★</span>
                          ))}
                        </div>
                        <p className="text-xs text-slate-600 dark:text-slate-300 italic leading-relaxed">
                          "{item.text}"
                        </p>
                      </div>

                      <div className="flex items-center gap-3 pt-6 mt-6 border-t border-slate-100 dark:border-slate-800">
                        <img 
                          src={item.avatar} 
                          alt={item.name} 
                          className="w-10 h-10 rounded-full object-cover border border-brand-gold/30"
                        />
                        <div>
                          <h5 className="font-bold text-xs text-brand-blue dark:text-white leading-tight">{item.name}</h5>
                          <p className="text-[10px] text-slate-500">{item.role}</p>
                          {item.company && <p className="text-[9px] text-brand-gold font-bold uppercase tracking-wider">{item.company}</p>}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Large CTA Banner Banner */}
              <section className="max-w-7xl mx-auto px-4 py-8">
                <div className="p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-br from-brand-blue-dark to-brand-blue text-white text-center relative overflow-hidden shadow-xl border border-brand-gold/20">
                  <div className="absolute inset-0 shimmer-gold opacity-10 pointer-events-none" />
                  <div className="absolute -bottom-10 -right-10 w-44 h-44 rounded-full bg-brand-gold/20 blur-2xl" />
                  
                  <div className="max-w-2xl mx-auto space-y-6 relative z-10">
                    <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight font-sans">
                      Setting Up a New Showroom or Placing a Government Bulk Contract?
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-lg mx-auto">
                      Get custom high-volume wholesale discounts and coordinated freight delivery support. Speak directly with Nitin or download our authorized brand stock catalog instantly.
                    </p>
                    <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
                      <a 
                        href={`tel:${business.phone}`} 
                        className="w-full sm:w-auto bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-extrabold py-3.5 px-8 rounded-2xl flex items-center justify-center gap-2 shadow shadow-brand-gold/20 transition-all transform hover:-translate-y-0.5 cursor-pointer text-sm"
                      >
                        <Phone size={15} />
                        <span>Call +91 9935104720</span>
                      </a>
                      <button 
                        onClick={() => handleOpenInquiry()}
                        className="w-full sm:w-auto bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-3.5 px-8 rounded-2xl flex items-center justify-center gap-2 transition-colors text-sm"
                      >
                        <MessageSquare size={15} />
                        <span>Get Wholesale Price Catalog</span>
                      </button>
                    </div>
                  </div>
                </div>
              </section>

            </motion.div>
          )}

          {/* 2. ABOUT US PAGE */}
          {activeTab === "about" && (
            <motion.div
              key="about-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto px-4 py-12 space-y-16"
            >
              {/* Breadcrumbs */}
              <div className="flex items-center gap-1 text-xs text-slate-500 font-semibold text-left">
                <button onClick={() => setActiveTab("home")} className="hover:text-brand-blue">Home</button>
                <ChevronRight size={12} />
                <span className="text-slate-800 dark:text-brand-gold">About Us</span>
              </div>

              {/* Title Header */}
              <div className="text-left space-y-4 max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-gold bg-brand-blue-dark/5 dark:bg-white/5 px-3 py-1 rounded-full">
                  Our Legacy & Story
                </span>
                <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-brand-blue dark:text-white font-sans">
                  Five Decades of Quality Electricals in Mirzapur
                </h1>
                <div className="w-16 h-1 bg-brand-gold rounded-full" />
              </div>

              {/* Story Intro */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center text-left">
                <div className="lg:col-span-7 space-y-6">
                  <h3 className="text-xl font-bold text-brand-blue dark:text-brand-gold">
                    Established in 1970, Sustained by Pure Customer Loyalty
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                    In 1970, <strong>Krishna Electronics</strong> laid its foundation at Khajanchi Ka Chauraha with a clear objective: to fill the region's massive deficit of genuine, certified electrical components. Over the years, we expanded from small retail boxes into the area's largest primary wholesaler of industrial cables and home ventilation products.
                  </p>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed text-sm">
                    Today, directed by a commitment to absolute purity of supplies, we stock full inventories of premium cables, designer BLDC ceiling fans, and top-tier air cooling models. Under Nitin's wholesale guidance, we fulfill bulk tenders for contractors, builders, government offices, and local retailers with speed and direct brand support.
                  </p>
                </div>

                <div className="lg:col-span-5 flex justify-center">
                  <div className="p-4 rounded-3xl glass-card border border-brand-blue/5 shadow-xl flex flex-col items-center">
                    <TrustBadge size="xl" animate={true} />
                    <span className="text-xs uppercase tracking-widest text-brand-gold font-bold mt-4">50+ Years Wreath of Honor</span>
                  </div>
                </div>
              </div>

              {/* Mission & Vision Bento */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
                <div className="p-6 rounded-3xl glass-card shadow border border-brand-blue/5 space-y-3">
                  <div className="p-3 bg-brand-blue text-brand-gold rounded-2xl w-fit">
                    <ShieldCheck size={20} />
                  </div>
                  <h4 className="font-extrabold text-base text-brand-blue dark:text-white">Our Solid Mission</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    To eliminate fake electrical products from the supply chains of eastern Uttar Pradesh, securing homes and businesses with genuine, ISI-certified wiring and appliances.
                  </p>
                </div>

                <div className="p-6 rounded-3xl glass-card shadow border border-brand-blue/5 space-y-3">
                  <div className="p-3 bg-brand-blue text-brand-gold rounded-2xl w-fit">
                    <Award size={20} />
                  </div>
                  <h4 className="font-extrabold text-base text-brand-blue dark:text-white">Our Clear Vision</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    To remain the top-rated wholesale electronics ecosystem in Mirzapur by offering rapid digital invoice processes, extensive multi-brand portfolios, and reliable transportation networks.
                  </p>
                </div>

                <div className="p-6 rounded-3xl glass-card shadow border border-brand-blue/5 space-y-3">
                  <div className="p-3 bg-brand-blue text-brand-gold rounded-2xl w-fit">
                    <Users size={20} />
                  </div>
                  <h4 className="font-extrabold text-base text-brand-blue dark:text-white">Our Commitments</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    To assist dealers with high-volume profit-maximizing margins, guide builders to select correctly specified wiring gauges, and ensure immediate direct-brand replacements under warranty.
                  </p>
                </div>
              </div>

              {/* Wholesale Expertise Showcase */}
              <section className="bg-slate-100 dark:bg-slate-900/40 p-8 sm:p-12 rounded-[2.5rem] space-y-6 text-left border border-slate-200/50 dark:border-slate-800">
                <h3 className="text-2xl font-extrabold text-brand-blue dark:text-white font-sans">
                  The Core Wholesaler Difference
                </h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                  Unlike retail stores that buy through multiple tiers of intermediate brokers, Krishna Electronics purchases massive bulk shipments direct from manufacturer warehouses. This completely removes broker margins, which we pass on directly to our electrical dealers and contracting clients.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-4">
                  <div className="space-y-1">
                    <span className="text-brand-gold text-lg font-extrabold">01 &bull; Direct Billing</span>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Official Brand invoices</p>
                    <p className="text-[11px] text-slate-500">Full transparency, allowing immediate tax inputs for registered companies.</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-brand-gold text-lg font-extrabold">02 &bull; Heavy-Duty Stocks</span>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">No Wait Times</p>
                    <p className="text-[11px] text-slate-500">We maintain large, active warehouse stacks of cables and coolers for bulk dispatches.</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-brand-gold text-lg font-extrabold">03 &bull; Technical Advice</span>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Guiding gauge selections</p>
                    <p className="text-[11px] text-slate-500">Nitin and team offer expert advice on correct load calculations and heat-resistant wires.</p>
                  </div>
                  <div className="space-y-1">
                    <span className="text-brand-gold text-lg font-extrabold">04 &bull; Direct Replacements</span>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">Fast Brand Claims</p>
                    <p className="text-[11px] text-slate-500">We facilitate fast replacement and servicing coordinates through brands directly.</p>
                  </div>
                </div>
              </section>

            </motion.div>
          )}

          {/* 3. PRODUCTS PAGE */}
          {activeTab === "products" && (
            <motion.div
              key="products-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto px-4 py-12 space-y-10"
            >
              {/* Breadcrumbs */}
              <div className="flex items-center gap-1 text-xs text-slate-500 font-semibold text-left">
                <button onClick={() => setActiveTab("home")} className="hover:text-brand-blue">Home</button>
                <ChevronRight size={12} />
                <span className="text-slate-800 dark:text-brand-gold">Wholesale Products</span>
              </div>

              {/* Title Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 text-left">
                <div className="space-y-3">
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-gold bg-brand-blue-dark/5 dark:bg-white/5 px-3 py-1 rounded-full">
                    Wholesale Catalog
                  </span>
                  <h1 className="text-4xl font-extrabold tracking-tight text-brand-blue dark:text-white font-sans">
                    Electrical Stock Inventory
                  </h1>
                  <p className="text-xs text-slate-500 max-w-md">Filter stocks by search or request a custom volume price list for your dealership.</p>
                </div>

                {/* Inline Search Bar */}
                <div className="relative max-w-sm w-full shrink-0">
                  <Search size={18} className="absolute left-4 top-3.5 text-slate-400 dark:text-slate-500" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search stock, category, brand..."
                    className="w-full pl-12 pr-4 py-3 rounded-2xl text-sm glass-input focus:outline-none focus:border-brand-blue dark:focus:border-brand-gold dark:text-white shadow-sm"
                  />
                  {searchQuery && (
                    <button 
                      onClick={() => setSearchQuery("")}
                      className="absolute right-4 top-3 text-slate-400 hover:text-slate-600 text-xs font-bold"
                    >
                      Reset
                    </button>
                  )}
                </div>
              </div>

              {/* Category Filters Grid */}
              <div className="flex flex-wrap gap-2 justify-start border-b border-slate-200 dark:border-slate-800 pb-4">
                <button
                  onClick={() => setSearchQuery("")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    !searchQuery 
                      ? "bg-brand-blue text-white shadow" 
                      : "glass-card text-slate-600 dark:text-slate-300 hover:bg-slate-100/50"
                  }`}
                >
                  All Products ({products.length})
                </button>
                {categoriesList.map(c => (
                  <button
                    key={c.id}
                    onClick={() => setSearchQuery(c.title)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      searchQuery.toLowerCase() === c.title.toLowerCase() || searchQuery.toLowerCase() === c.id.toLowerCase()
                        ? "bg-brand-blue text-white shadow" 
                        : "glass-card text-slate-600 dark:text-slate-300 hover:bg-slate-100/50"
                    }`}
                  >
                    {c.title}
                  </button>
                ))}
              </div>

              {/* Products Grid */}
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {filteredProducts.map(product => (
                    <div 
                      key={product.id} 
                      className="glass-card rounded-3xl overflow-hidden border border-brand-blue/5 dark:border-white/5 shadow-lg flex flex-col justify-between group hover:shadow-xl transition-all"
                    >
                      {/* Product Card Image */}
                      <div className="h-52 overflow-hidden relative bg-slate-100">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-4 left-4 text-[9px] font-extrabold uppercase tracking-widest bg-brand-blue text-white px-2.5 py-1 rounded-lg border border-brand-gold/30 shadow">
                          {product.brand}
                        </span>
                        
                        <div className="absolute bottom-4 right-4 py-1 px-2 rounded bg-slate-900/70 text-brand-gold font-extrabold text-[8px] uppercase tracking-wider">
                          {categoriesList.find(c => c.id === product.category)?.title}
                        </div>
                      </div>

                      {/* Product Card Info */}
                      <div className="p-5 text-left flex-1 flex flex-col justify-between space-y-4">
                        <div className="space-y-1.5">
                          <h4 className="font-bold text-sm text-brand-blue dark:text-white line-clamp-1">{product.name}</h4>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                            {product.description}
                          </p>
                        </div>

                        <div className="space-y-2">
                          <button 
                            onClick={() => handleOpenInquiry(product)}
                            className="w-full py-3 rounded-xl bg-brand-blue text-white hover:bg-brand-blue-dark font-semibold text-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                          >
                            <MessageSquare size={13} fill="currentColor" />
                            <span>Enquire Wholesale Rate</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-16 glass-card rounded-3xl border border-dashed border-slate-200 dark:border-slate-800 text-center space-y-4">
                  <p className="text-slate-500">No products matching your search query "{searchQuery}" were found in stock.</p>
                  <button 
                    onClick={() => setSearchQuery("")}
                    className="px-5 py-2.5 bg-brand-blue text-white rounded-xl text-xs font-bold cursor-pointer"
                  >
                    Reset Filter
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* 4. BRANDS PAGE */}
          {activeTab === "brands" && (
            <motion.div
              key="brands-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto px-4 py-12 space-y-12"
            >
              {/* Breadcrumbs */}
              <div className="flex items-center gap-1 text-xs text-slate-500 font-semibold text-left">
                <button onClick={() => setActiveTab("home")} className="hover:text-brand-blue">Home</button>
                <ChevronRight size={12} />
                <span className="text-slate-800 dark:text-brand-gold">Authorized Brands</span>
              </div>

              {/* Title Header */}
              <div className="text-left space-y-3 max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-gold bg-brand-blue-dark/5 dark:bg-white/5 px-3 py-1 rounded-full">
                  Manufacturer Partnerships
                </span>
                <h1 className="text-4xl font-extrabold tracking-tight text-brand-blue dark:text-white font-sans">
                  Our Authorized Brands List
                </h1>
                <p className="text-xs text-slate-500">We are authorized dealers, primary wholesale suppliers, and distributors for the world's leading brands.</p>
                <div className="w-16 h-1 bg-brand-gold rounded-full" />
              </div>

              {/* Brand Category Filters */}
              <div className="flex flex-wrap gap-2 justify-start border-b border-slate-200 dark:border-slate-800 pb-4">
                <button
                  onClick={() => setActiveBrandFilter("all")}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    activeBrandFilter === "all" 
                      ? "bg-brand-blue text-white shadow" 
                      : "glass-card text-slate-600 dark:text-slate-300 hover:bg-slate-100/50"
                  }`}
                >
                  All Partner Brands ({brandsList.length})
                </button>
                {[
                  { id: "cooling", label: "Air Coolers & ACs" },
                  { id: "fans", label: "Ceiling & Exhaust Fans" },
                  { id: "cables", label: "Wires & Cables" },
                  { id: "lighting", label: "LED & Smart Lighting" },
                  { id: "appliances", label: "Home Appliances" }
                ].map(tab => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveBrandFilter(tab.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeBrandFilter === tab.id 
                        ? "bg-brand-blue text-white shadow" 
                        : "glass-card text-slate-600 dark:text-slate-300 hover:bg-slate-100/50"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Brands Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredBrandsList.map(brand => (
                  <div 
                    key={brand.name} 
                    className="p-6 rounded-3xl glass-card border border-brand-blue/5 dark:border-white/5 shadow-md flex flex-col justify-between text-left relative group hover:border-brand-gold hover:shadow-lg transition-all"
                  >
                    {brand.isLeading && (
                      <span className="absolute top-4 right-4 text-[8px] font-extrabold uppercase bg-brand-gold text-brand-blue-dark px-2 py-0.5 rounded-full">
                        Leading Partner
                      </span>
                    )}

                    <div className="space-y-4">
                      <div className="w-12 h-12 rounded-2xl bg-brand-blue-light dark:bg-slate-800 flex items-center justify-center text-brand-blue dark:text-brand-gold group-hover:bg-brand-blue group-hover:text-white transition-all">
                        {brand.category === "cooling" ? <Snowflake size={20} /> :
                         brand.category === "fans" ? <Fan size={20} /> :
                         brand.category === "cables" ? <Cable size={20} /> :
                         brand.category === "lighting" ? <Lightbulb size={20} /> :
                         <Tv size={20} />}
                      </div>

                      <div className="space-y-1">
                        <h4 className="font-extrabold text-slate-800 dark:text-white group-hover:text-brand-gold text-sm">{brand.name}</h4>
                        <p className="text-[11px] text-slate-500 leading-relaxed">{brand.description}</p>
                      </div>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                      <span className="text-[9px] uppercase tracking-widest text-slate-400 font-bold">
                        {brand.category === "cooling" ? "Cooling stocks" :
                         brand.category === "fans" ? "Fans Stock" :
                         brand.category === "cables" ? "Cables & Wiring" :
                         brand.category === "lighting" ? "Lamps & Panels" :
                         "Appliances"}
                      </span>
                      <button 
                        onClick={() => {
                          setSearchQuery(brand.name);
                          setActiveTab("products");
                        }}
                        className="text-[10px] text-brand-blue dark:text-brand-gold font-bold hover:underline"
                      >
                        Browse stocks &rarr;
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* 5. SERVICES PAGE */}
          {activeTab === "services" && (
            <motion.div
              key="services-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto px-4 py-12 space-y-16"
            >
              {/* Breadcrumbs */}
              <div className="flex items-center gap-1 text-xs text-slate-500 font-semibold text-left">
                <button onClick={() => setActiveTab("home")} className="hover:text-brand-blue">Home</button>
                <ChevronRight size={12} />
                <span className="text-slate-800 dark:text-brand-gold">Our Services</span>
              </div>

              {/* Title Header */}
              <div className="text-left space-y-3 max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-gold bg-brand-blue-dark/5 dark:bg-white/5 px-3 py-1 rounded-full">
                  What We Offer
                </span>
                <h1 className="text-4xl font-extrabold tracking-tight text-brand-blue dark:text-white font-sans">
                  Wholesale & Retail Services
                </h1>
                <p className="text-xs text-slate-500">We assist our dealers, electrical contractors, and local homeowners with expert coordinates.</p>
                <div className="w-16 h-1 bg-brand-gold rounded-full" />
              </div>

              {/* Services Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {servicesList.map(srv => (
                  <div 
                    key={srv.id} 
                    className="p-6 rounded-3xl glass-card shadow-md border border-brand-blue/5 dark:border-white/5 flex flex-col justify-between text-left space-y-6 group hover:border-brand-gold hover:shadow-lg transition-all"
                  >
                    <div className="space-y-4">
                      <div className="p-3 bg-brand-blue text-brand-gold rounded-2xl w-fit group-hover:bg-brand-gold group-hover:text-brand-blue-dark transition-all shadow">
                        <IconRenderer name={srv.iconName} size={22} className="stroke-[2.5]" />
                      </div>
                      <div className="space-y-2">
                        <h4 className="font-extrabold text-base text-brand-blue dark:text-white">{srv.title}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">{srv.description}</p>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 text-left">
                      <button 
                        onClick={() => handleOpenInquiry()}
                        className="text-xs text-brand-blue dark:text-brand-gold font-bold hover:underline inline-flex items-center gap-1"
                      >
                        <span>Enquire About Service</span>
                        <ChevronRight size={12} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* 6. GALLERY PAGE */}
          {activeTab === "gallery" && (
            <motion.div
              key="gallery-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto px-4 py-12 space-y-12"
            >
              {/* Breadcrumbs */}
              <div className="flex items-center gap-1 text-xs text-slate-500 font-semibold text-left">
                <button onClick={() => setActiveTab("home")} className="hover:text-brand-blue">Home</button>
                <ChevronRight size={12} />
                <span className="text-slate-800 dark:text-brand-gold">Showroom Gallery</span>
              </div>

              {/* Title Header */}
              <div className="text-left space-y-3 max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-gold bg-brand-blue-dark/5 dark:bg-white/5 px-3 py-1 rounded-full">
                  Visual Tour
                </span>
                <h1 className="text-4xl font-extrabold tracking-tight text-brand-blue dark:text-white font-sans">
                  Our Showroom & Stocks Gallery
                </h1>
                <p className="text-xs text-slate-500">Take a virtual visual tour of our retail showroom displays, wire reels warehouse, and cargo dispatches.</p>
                <div className="w-16 h-1 bg-brand-gold rounded-full" />
              </div>

              {/* Gallery Filter Tags */}
              <div className="flex flex-wrap gap-2 justify-start border-b border-slate-200 dark:border-slate-800 pb-4">
                {[
                  { id: "all", label: "All Photos" },
                  { id: "showroom", label: "Showroom Front" },
                  { id: "products", label: "Product Display" },
                  { id: "warehouse", label: "Wiring Warehouse" },
                  { id: "deliveries", label: "Bulk Shipments" },
                ].map(tag => (
                  <button
                    key={tag.id}
                    onClick={() => setActiveGalleryFilter(tag.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                      activeGalleryFilter === tag.id 
                        ? "bg-brand-blue text-white shadow" 
                        : "glass-card text-slate-600 dark:text-slate-300 hover:bg-slate-100/50"
                    }`}
                  >
                    {tag.label}
                  </button>
                ))}
              </div>

              {/* Masonry / Grid Gallery */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredGalleryItems.map((item, index) => {
                  const originalIndex = galleryList.findIndex(g => g.id === item.id);
                  return (
                    <button
                      key={item.id}
                      onClick={() => handleOpenLightbox(originalIndex)}
                      className="group relative h-80 rounded-3xl overflow-hidden shadow-md border border-slate-200/50 dark:border-slate-800/80 focus:outline-none cursor-zoom-in bg-slate-100 text-left"
                      id={`gallery-item-${item.id}`}
                    >
                      <img 
                        src={item.image} 
                        alt={item.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      {/* Dark overlay showing title on hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity" />
                      
                      <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                        <span className="text-[9px] uppercase font-extrabold text-brand-gold tracking-widest bg-brand-blue-dark/50 border border-brand-gold/20 px-2 py-0.5 rounded-md">
                          {item.category.toUpperCase()}
                        </span>
                        <h4 className="font-bold text-sm tracking-tight truncate">
                          {item.title}
                        </h4>
                        <p className="text-[10px] text-slate-300 flex items-center gap-1 pt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <span>Click to expand full photo</span>
                          <ChevronRight size={10} />
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* 7. CONTACT & MAPS PAGE */}
          {activeTab === "contact" && (
            <motion.div
              key="contact-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.3 }}
              className="max-w-7xl mx-auto px-4 py-12 space-y-16"
            >
              {/* Breadcrumbs */}
              <div className="flex items-center gap-1 text-xs text-slate-500 font-semibold text-left">
                <button onClick={() => setActiveTab("home")} className="hover:text-brand-blue">Home</button>
                <ChevronRight size={12} />
                <span className="text-slate-800 dark:text-brand-gold">Contact & Directions</span>
              </div>

              {/* Title Header */}
              <div className="text-left space-y-3 max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-widest text-brand-gold bg-brand-blue-dark/5 dark:bg-white/5 px-3 py-1 rounded-full">
                  Get in Touch
                </span>
                <h1 className="text-4xl font-extrabold tracking-tight text-brand-blue dark:text-white font-sans">
                  Store Coordinates & Inquiries
                </h1>
                <p className="text-xs text-slate-500">Drop us a line via our secure digital inquiry portal, click for voice support, or get directions direct to our warehouse.</p>
                <div className="w-16 h-1 bg-brand-gold rounded-full" />
              </div>

              {/* Contact Layout Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 text-left items-stretch">
                
                {/* Column 1: Contact details / Form */}
                <div className="lg:col-span-6 space-y-8 flex flex-col justify-between">
                  
                  {/* Digital Inquiry Form Card */}
                  <div className="p-8 rounded-[2rem] glass-card border border-brand-blue/5 dark:border-white/5 shadow-xl space-y-6">
                    <h3 className="text-xl font-bold text-brand-blue dark:text-brand-gold">
                      Send Secure Message
                    </h3>

                    {contactSuccess ? (
                      <motion.div 
                        className="p-6 bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/50 rounded-2xl text-center space-y-3"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                      >
                        <CheckCircle size={40} className="text-emerald-600 mx-auto" />
                        <h4 className="font-extrabold text-sm text-slate-800 dark:text-white">Message Logged Successfully!</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          Nitin has received your details. Our representative will contact you on your registered mobile number via WhatsApp or call shortly.
                        </p>
                      </motion.div>
                    ) : (
                      <form onSubmit={handleContactSubmit} className="space-y-4" id="contact-page-form">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Your Name *</label>
                          <input
                            type="text"
                            required
                            value={contactName}
                            onChange={(e) => setContactName(e.target.value)}
                            placeholder="e.g. Alok Mishra"
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-brand-blue"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Phone Number *</label>
                            <input
                              type="tel"
                              required
                              value={contactPhone}
                              onChange={(e) => setContactPhone(e.target.value)}
                              placeholder="e.g. +91 9935104720"
                              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-brand-blue"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Email Address</label>
                            <input
                              type="email"
                              value={contactEmail}
                              onChange={(e) => setContactEmail(e.target.value)}
                              placeholder="e.g. alok@gmail.com"
                              className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-brand-blue"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Message details</label>
                          <textarea
                            rows={3}
                            value={contactMessage}
                            onChange={(e) => setContactMessage(e.target.value)}
                            placeholder="How can we help you with electrical stocks?"
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-sm focus:outline-none focus:border-brand-blue resize-none"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full py-3 rounded-xl bg-brand-blue hover:bg-brand-blue-dark text-white font-bold text-xs flex items-center justify-center gap-2 shadow cursor-pointer"
                        >
                          <Send size={14} />
                          <span>Submit Inquiry Message</span>
                        </button>
                      </form>
                    )}
                  </div>

                  {/* Trust details */}
                  <div className="p-6 rounded-[2rem] bg-slate-100 dark:bg-slate-900/60 border border-slate-200/50 dark:border-slate-800 space-y-4">
                    <h4 className="font-extrabold text-sm text-brand-blue dark:text-white uppercase tracking-wider">Direct Hotline Channels</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <a 
                        href={`tel:${business.phone}`} 
                        className="p-4 rounded-2xl glass-card border border-brand-blue/5 hover:border-brand-gold transition-all text-left space-y-1 block shadow-sm"
                      >
                        <Phone size={16} className="text-brand-gold" />
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-100">Click to Call</p>
                        <p className="text-[10px] font-mono text-slate-500">{business.phone}</p>
                      </a>
                      <a 
                        href={`https://wa.me/${business.whatsapp.replace("+", "")}`} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="p-4 rounded-2xl glass-card border border-brand-blue/5 hover:border-emerald-500 transition-all text-left space-y-1 block shadow-sm"
                      >
                        <MessageSquare size={16} className="text-emerald-500" fill="currentColor" />
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-100">Open WhatsApp</p>
                        <p className="text-[10px] font-mono text-slate-500">WhatsApp Chat</p>
                      </a>
                    </div>
                  </div>

                </div>

                {/* Column 2: Maps and Directions */}
                <div className="lg:col-span-6 space-y-6 flex flex-col">
                  
                  {/* Google Map Iframe Container */}
                  <div className="flex-1 min-h-[300px] sm:min-h-[400px] rounded-[2.5rem] overflow-hidden border border-brand-blue/10 dark:border-white/10 shadow-xl relative bg-slate-100">
                    <iframe 
                      title="Krishna Electronics Store Map Location, Mirzapur"
                      src={business.maps.embedUrl}
                      className="absolute inset-0 w-full h-full border-0"
                      allowFullScreen={true}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>

                  {/* Directions metadata */}
                  <div className="p-6 rounded-[2rem] glass-card border border-brand-blue/5 dark:border-white/5 shadow-md text-left flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h4 className="font-extrabold text-sm text-brand-blue dark:text-white">Store Coordinates</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        {business.address.fullAddress}
                      </p>
                    </div>
                    <a 
                      href={business.maps.directionsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 rounded-xl bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-extrabold text-xs flex items-center gap-1.5 shrink-0 shadow shadow-brand-gold/10"
                    >
                      <MapPin size={14} />
                      <span>Get GPS Route</span>
                    </a>
                  </div>

                </div>

              </div>
            </motion.div>
          )}

        </AnimatePresence>

        {/* Dynamic Accordions FAQ Section */}
        <section className="bg-slate-100 dark:bg-slate-900/40 py-16 space-y-8">
          <div className="max-w-4xl mx-auto px-4 text-center space-y-3">
            <span className="text-xs uppercase tracking-widest text-brand-gold font-bold">Frequently Asked Questions</span>
            <h2 className="text-3xl font-extrabold tracking-tight text-brand-blue dark:text-white font-sans">
              Help Center & Inquiries FAQ
            </h2>
            <div className="w-12 h-1 bg-brand-gold rounded-full mx-auto" />
          </div>

          <div className="max-w-3xl mx-auto px-4 space-y-3 text-left">
            {faqList.map((faq, idx) => {
              const isOpen = faqOpenIndices.includes(idx);
              return (
                <div 
                  key={idx} 
                  className="glass-card rounded-2xl border border-brand-blue/5 dark:border-white/5 shadow-sm overflow-hidden"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full p-5 flex items-center justify-between font-bold text-sm sm:text-base text-brand-blue dark:text-white text-left focus:outline-none cursor-pointer"
                    id={`faq-accordion-trigger-${idx}`}
                  >
                    <span>{faq.question}</span>
                    <span className="text-brand-gold shrink-0 pl-4">
                      {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                    </span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-50 dark:border-slate-850">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* Premium Newsletter Sign Up */}
        <section className="bg-brand-blue dark:bg-brand-blue-dark text-white py-16 overflow-hidden relative">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:2rem] opacity-40" />
          <div className="max-w-4xl mx-auto px-4 text-center relative z-10 space-y-6">
            <span className="text-[10px] uppercase font-bold tracking-widest text-brand-gold">Stay Stock-Updated</span>
            <h3 className="text-2xl sm:text-3xl font-bold font-sans">Join Our Wholesale Broadcast List</h3>
            <p className="text-xs sm:text-sm text-slate-200 max-w-md mx-auto">
              Subscribe to get notified whenever new bulk shipments of stabilizers, wire gauges, or Symphony air cooler models arrive in stock.
            </p>

            {newsletterSuccess ? (
              <motion.div 
                className="p-4 bg-emerald-600/30 border border-emerald-500/30 rounded-2xl max-w-md mx-auto flex items-center justify-center gap-2"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                <CheckCircle size={18} className="text-emerald-400" />
                <span className="text-xs font-semibold">Thank you! You have been added to our WhatsApp broadcast stocks alert.</span>
              </motion.div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3" id="newsletter-form">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="flex-1 px-4 py-3 bg-white/10 border border-white/20 focus:border-brand-gold focus:outline-none focus:bg-white focus:text-slate-900 rounded-xl text-xs sm:text-sm placeholder-slate-300 transition-all text-white font-medium"
                />
                <button
                  type="submit"
                  className="bg-brand-gold hover:bg-brand-gold-dark text-brand-blue-dark font-bold px-6 py-3 rounded-xl text-xs cursor-pointer shadow-md transition-colors whitespace-nowrap"
                  id="newsletter-subscribe-btn"
                >
                  Subscribe Alerts
                </button>
              </form>
            )}
          </div>
        </section>

      </main>

      {/* Extensive Footer Component */}
      <Footer onTabChange={setActiveTab} />

      {/* Persistent Floating Quick Support Buttons (Lower right corner / Bottom bar) */}
      <div className="fixed bottom-24 right-6 z-40 flex flex-col gap-2.5">
        
        {/* Voice Direct Call Button */}
        <motion.a
          href={`tel:${business.phone}`}
          className="w-12 h-12 rounded-full bg-brand-blue dark:bg-brand-blue text-white shadow-2xl flex items-center justify-center border border-brand-gold/40 cursor-pointer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          title="Direct Phone Call Support"
          id="floating-call-button"
        >
          <Phone size={18} className="text-brand-gold" />
        </motion.a>

        {/* WhatsApp Chat Button */}
        <motion.a
          href={`https://wa.me/${business.whatsapp.replace("+", "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="w-12 h-12 rounded-full bg-emerald-600 text-white shadow-2xl flex items-center justify-center cursor-pointer"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          title="Direct WhatsApp Inquiry"
          id="floating-whatsapp-button"
        >
          <MessageSquare size={18} fill="currentColor" />
        </motion.a>

        {/* Back To Top Button */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="w-12 h-12 rounded-full bg-slate-900/90 text-brand-gold hover:bg-slate-900 shadow-2xl flex items-center justify-center border border-white/10 cursor-pointer"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              title="Back to top"
              id="back-to-top-button"
            >
              <ArrowUp size={18} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Modular Product Inquiry Modal Portal */}
      <InquiryModal
        isOpen={isInquiryOpen}
        onClose={() => setIsInquiryOpen(false)}
        selectedProduct={selectedProduct}
      />

      {/* Modular Showroom Gallery Lightbox Portal */}
      <Lightbox
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        items={galleryList}
        currentIndex={lightboxIndex}
        onNavigate={setLightboxIndex}
      />

      {/* Live Admin Control Dashboard Panel */}
      <AdminPanel
        products={products}
        onUpdateProducts={setProducts}
        onUpdateDetails={setBusiness}
        currentDetails={business}
      />

    </div>
  );
}
