import { motion } from "motion/react";

interface TrustBadgeProps {
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  animate?: boolean;
}

export default function TrustBadge({ size = "md", className = "", animate = true }: TrustBadgeProps) {
  // Sizing styles
  const sizeClasses = {
    sm: "w-20 h-20 text-[8px]",
    md: "w-32 h-32 text-[10px]",
    lg: "w-44 h-44 text-xs",
    xl: "w-56 h-56 text-sm"
  };

  const badgeWrapper = `${sizeClasses[size]} relative rounded-full flex flex-col items-center justify-center border-4 border-brand-gold bg-gradient-to-b from-brand-blue-dark to-brand-blue text-white shadow-xl glow-gold overflow-hidden ${className}`;

  const InnerContent = () => (
    <>
      {/* Golden Shine Overlay Effect */}
      <div className="absolute inset-0 shimmer-gold opacity-30 pointer-events-none" />

      {/* Decorative Wreath / Inner Gold Rings */}
      <div className="absolute inset-2 border border-brand-gold/40 rounded-full" />
      <div className="absolute inset-3 border-2 border-dashed border-brand-gold/30 rounded-full animate-[spin_60s_linear_infinite]" />

      {/* Trust Badge Branding Content */}
      <div className="z-10 text-center flex flex-col items-center justify-center p-2">
        {/* Gold Laurel Wreath Accent */}
        <svg 
          className="absolute inset-0 w-full h-full opacity-15 text-brand-gold pointer-events-none scale-90"
          viewBox="0 0 100 100" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1.5"
        >
          {/* Simple Vector Laurel Wreath */}
          <path d="M 25 70 C 15 50 15 30 25 15 C 30 30 20 50 25 70" />
          <path d="M 75 70 C 85 50 85 30 75 15 C 70 30 80 50 75 70" />
          <path d="M 15 45 Q 12 40 10 43 Q 12 47 15 45" />
          <path d="M 18 35 Q 15 30 13 33 Q 15 37 18 35" />
          <path d="M 23 25 Q 20 20 18 23 Q 20 27 23 25" />
          <path d="M 85 45 Q 88 40 90 43 Q 88 47 85 45" />
          <path d="M 82 35 Q 85 30 87 33 Q 85 37 82 35" />
          <path d="M 77 25 Q 80 20 82 23 Q 80 27 77 25" />
        </svg>

        <span className="text-[10%] tracking-[0.2em] font-semibold text-brand-gold uppercase">Est. 1970</span>
        
        {/* Dynamic Typography sizing */}
        <h3 className={`font-extrabold text-brand-gold leading-none tracking-tight my-0.5
          ${size === "sm" ? "text-xl" : size === "md" ? "text-3xl" : size === "lg" ? "text-4xl" : "text-5xl"}`}
        >
          50+
        </h3>
        
        <p className={`font-bold tracking-wider uppercase text-white leading-tight
          ${size === "sm" ? "text-[6px]" : "text-[8px] sm:text-[10px]"}`}
        >
          Years of Trust
        </p>

        <div className="w-10/12 h-[1px] bg-gradient-to-r from-transparent via-brand-gold/60 to-transparent my-1" />

        <p className={`text-brand-gold-light/90 font-medium tracking-tight px-1 leading-snug max-w-[90%]
          ${size === "sm" ? "text-[5px]" : "text-[7px] sm:text-[9px]"}`}
        >
          Serving Mirzapur Since 1970
        </p>
      </div>
    </>
  );

  if (animate) {
    return (
      <motion.div
        className={badgeWrapper}
        animate={{
          y: [0, -6, 0],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        whileHover={{ scale: 1.05 }}
        id={`trust-badge-${size}`}
      >
        <InnerContent />
      </motion.div>
    );
  }

  return (
    <div className={badgeWrapper} id={`trust-badge-${size}`}>
      <InnerContent />
    </div>
  );
}
