import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight, Download, ZoomIn } from "lucide-react";

interface LightboxItem {
  image: string;
  title: string;
  category?: string;
}

interface LightboxProps {
  isOpen: boolean;
  onClose: () => void;
  items: LightboxItem[];
  currentIndex: number;
  onNavigate: (index: number) => void;
}

export default function Lightbox({
  isOpen,
  onClose,
  items,
  currentIndex,
  onNavigate,
}: LightboxProps) {
  if (!isOpen || items.length === 0) return null;

  const currentItem = items[currentIndex];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newIndex = currentIndex === 0 ? items.length - 1 : currentIndex - 1;
    onNavigate(newIndex);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    const newIndex = currentIndex === items.length - 1 ? 0 : currentIndex + 1;
    onNavigate(newIndex);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex flex-col justify-between bg-black/95 p-4 md:p-8 select-none" id="gallery-lightbox">
        
        {/* Backdrop Triggering Close */}
        <motion.div
          className="absolute inset-0 cursor-zoom-out"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        />

        {/* Top bar with buttons */}
        <div className="relative z-10 flex items-center justify-between text-white w-full max-w-7xl mx-auto">
          <div className="text-left space-y-0.5 max-w-[70%]">
            <span className="text-[10px] uppercase font-bold text-brand-gold tracking-widest">
              {currentItem.category || "Showroom Stock"} Gallery
            </span>
            <h4 className="text-sm font-semibold truncate leading-tight">
              {currentItem.title}
            </h4>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-slate-400">
              {currentIndex + 1} / {items.length}
            </span>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all cursor-pointer"
              aria-label="Close lightbox"
              id="close-lightbox-btn"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Mid Container - Image and Arrows */}
        <div className="relative z-10 flex-1 flex items-center justify-center max-w-7xl mx-auto w-full">
          
          {/* Left Navigation Arrow */}
          <button
            onClick={handlePrev}
            className="absolute left-2 md:left-4 z-20 p-3 rounded-full bg-white/10 hover:bg-white/20 hover:scale-105 text-white transition-all cursor-pointer focus:outline-none"
            aria-label="Previous photo"
            id="lightbox-prev-btn"
          >
            <ChevronLeft size={22} />
          </button>

          {/* Active Image with Spring Entrance */}
          <motion.div
            className="relative max-h-[75vh] max-w-full rounded-2xl overflow-hidden shadow-2xl border border-white/10"
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
          >
            <img
              src={currentItem.image}
              alt={currentItem.title}
              className="object-contain max-h-[75vh] w-auto max-w-full"
              referrerPolicy="no-referrer"
            />
            {/* Soft inner glow */}
            <div className="absolute inset-0 pointer-events-none rounded-2xl border border-white/5 shadow-inner" />
          </motion.div>

          {/* Right Navigation Arrow */}
          <button
            onClick={handleNext}
            className="absolute right-2 md:right-4 z-20 p-3 rounded-full bg-white/10 hover:bg-white/20 hover:scale-105 text-white transition-all cursor-pointer focus:outline-none"
            aria-label="Next photo"
            id="lightbox-next-btn"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        {/* Bottom bar - Thumbnails strip */}
        <div className="relative z-10 w-full max-w-4xl mx-auto overflow-x-auto py-2 flex justify-center gap-2 border-t border-white/10">
          {items.map((item, idx) => (
            <button
              key={idx}
              onClick={() => onNavigate(idx)}
              className={`relative w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all cursor-pointer ${
                idx === currentIndex
                  ? "border-brand-gold scale-105 shadow-md shadow-brand-gold/20"
                  : "border-transparent opacity-40 hover:opacity-75"
              }`}
            >
              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>
    </AnimatePresence>
  );
}
