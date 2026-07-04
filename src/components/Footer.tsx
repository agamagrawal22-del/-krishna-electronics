import React from "react";
// @ts-ignore
import logoUrl from "../assets/images/krishna_electronics_logo_1783176232483.jpg";
import TrustBadge from "./TrustBadge";
import { businessDetails, brandsList } from "../data";
import { Phone, Mail, MapPin, MessageSquare, Facebook, Instagram, Twitter, ShieldCheck } from "lucide-react";

interface FooterProps {
  onTabChange: (tabId: string) => void;
}

export default function Footer({ onTabChange }: FooterProps) {
  const currentYear = new Date().getFullYear();

  // Pick leading brands to show in footer quick links
  const leadingBrands = brandsList.filter(b => b.isLeading).map(b => b.name);

  const handleLinkClick = (tabId: string) => {
    onTabChange(tabId);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8 border-t border-brand-gold/20 relative overflow-hidden" id="main-footer-container">
      {/* Dynamic Grid Background Accent */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#080e1a_1px,transparent_1px),linear-gradient(to_bottom,#080e1a_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-35" />

      {/* Main Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        
        {/* Column 1: Brand Info & Trust Badge */}
        <div className="space-y-6">
          <button 
            onClick={() => handleLinkClick("home")} 
            className="flex items-center gap-3 text-left focus:outline-none cursor-pointer group"
          >
            <div className="w-12 h-12 rounded-full overflow-hidden border border-brand-gold bg-white flex items-center justify-center p-0.5 shadow">
              <img 
                src={logoUrl} 
                alt="Krishna Electronics Logo" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                referrerPolicy="no-referrer"
              />
            </div>
            <div>
              <h4 className="text-white font-bold tracking-tight text-lg">Krishna Electronics</h4>
              <p className="text-xs uppercase text-brand-gold tracking-widest font-semibold">Wholesale Powerhouse</p>
            </div>
          </button>

          <p className="text-xs text-slate-400 leading-relaxed">
            Leading wholesaler and authorized dealer of electrical and electronic appliances in Mirzapur. Offering top national brands with direct warranties and unbeatable volume pricing.
          </p>

          <div className="flex items-center gap-3">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-brand-blue hover:text-white transition-all flex items-center justify-center cursor-pointer"
            >
              <Facebook size={14} />
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-pink-600 hover:text-white transition-all flex items-center justify-center cursor-pointer"
            >
              <Instagram size={14} />
            </a>
            <a 
              href="https://twitter.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-8 h-8 rounded-lg bg-white/5 hover:bg-sky-500 hover:text-white transition-all flex items-center justify-center cursor-pointer"
            >
              <Twitter size={14} />
            </a>
          </div>

          <div className="pt-2">
            <div className="flex items-center gap-2 text-xs text-brand-gold font-bold">
              <ShieldCheck size={16} />
              <span>100% Genuine Authorized Stocks</span>
            </div>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="space-y-4">
          <h4 className="text-white font-bold text-sm uppercase tracking-wider relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-brand-gold pb-2">
            Quick Links
          </h4>
          <ul className="space-y-2.5 text-xs font-medium">
            <li>
              <button onClick={() => handleLinkClick("home")} className="hover:text-brand-gold transition-colors text-left cursor-pointer">
                Home Dashboard
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick("about")} className="hover:text-brand-gold transition-colors text-left cursor-pointer">
                Our Story & Expertise
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick("products")} className="hover:text-brand-gold transition-colors text-left cursor-pointer">
                Products Inventory
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick("brands")} className="hover:text-brand-gold transition-colors text-left cursor-pointer">
                Partner Brands
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick("services")} className="hover:text-brand-gold transition-colors text-left cursor-pointer">
                Our Services
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick("gallery")} className="hover:text-brand-gold transition-colors text-left cursor-pointer">
                Showroom Gallery
              </button>
            </li>
            <li>
              <button onClick={() => handleLinkClick("contact")} className="hover:text-brand-gold transition-colors text-left cursor-pointer">
                Inquiry & Directions
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Partner Brands */}
        <div className="space-y-4">
          <h4 className="text-white font-bold text-sm uppercase tracking-wider relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-brand-gold pb-2">
            Leading Brands
          </h4>
          <p className="text-xs text-slate-400">Authorized primary wholesalers for:</p>
          <ul className="space-y-2.5 text-xs font-semibold text-white/90">
            {leadingBrands.map((bName) => (
              <li key={bName} className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-gold" />
                <span>{bName} Distributor</span>
              </li>
            ))}
          </ul>
          <div className="pt-2">
            <button 
              onClick={() => handleLinkClick("brands")} 
              className="text-xs text-brand-gold font-bold hover:underline"
            >
              View all 24+ authorized brands &rarr;
            </button>
          </div>
        </div>

        {/* Column 4: Contact & Floating Badge */}
        <div className="space-y-6">
          <h4 className="text-white font-bold text-sm uppercase tracking-wider relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-8 after:h-0.5 after:bg-brand-gold pb-2">
            Store Location
          </h4>
          
          <div className="space-y-3.5 text-xs">
            <div className="flex items-start gap-3">
              <MapPin className="text-brand-gold shrink-0 mt-0.5" size={14} />
              <span className="leading-relaxed">
                {businessDetails.address.line1}, {businessDetails.address.line2}, {businessDetails.address.city}, {businessDetails.address.state} - {businessDetails.address.pincode}
              </span>
            </div>
            
            <a href={`tel:${businessDetails.phone}`} className="flex items-center gap-3 hover:text-white transition-colors">
              <Phone className="text-brand-gold shrink-0" size={14} />
              <span>Call: {businessDetails.phone}</span>
            </a>

            <a 
              href={`https://wa.me/${businessDetails.whatsapp.replace("+", "")}`} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-3 hover:text-white transition-colors"
            >
              <MessageSquare className="text-emerald-500 shrink-0" size={14} fill="currentColor" />
              <span>WhatsApp: {businessDetails.whatsapp}</span>
            </a>

            <a href={`mailto:${businessDetails.email}`} className="flex items-center gap-3 hover:text-white transition-colors">
              <Mail className="text-brand-gold shrink-0" size={14} />
              <span>Email: {businessDetails.email}</span>
            </a>
          </div>

          {/* Golden Badge floating centered */}
          <div className="pt-2 flex justify-start">
            <TrustBadge size="md" animate={true} className="border-brand-gold/80" />
          </div>
        </div>
      </div>

      {/* Sub-Footer Panel */}
      <div className="max-w-7xl mx-auto px-4 mt-12 pt-6 border-t border-slate-900 text-xs text-center md:flex md:items-center md:justify-between space-y-4 md:space-y-0 relative z-10">
        <div>
          <p>&copy; {currentYear} Krishna Electronics. All rights reserved.</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Established in 1970. Proudly serving Mirzapur and eastern Uttar Pradesh.</p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-slate-500">
          <button onClick={() => handleLinkClick("about")} className="hover:text-slate-300">About Us</button>
          <span>&middot;</span>
          <button onClick={() => handleLinkClick("products")} className="hover:text-slate-300">Wholesale Products</button>
          <span>&middot;</span>
          <button onClick={() => handleLinkClick("contact")} className="hover:text-slate-300">Contact & Maps</button>
          <span>&middot;</span>
          <span className="text-brand-gold">Genuine Products & Guaranteed Wholesale Rates</span>
        </div>
      </div>
    </footer>
  );
}
