import React from "react";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg" | "xl";
  showText?: boolean;
  variant?: "standalone" | "badge";
}

export const Logo: React.FC<LogoProps> = ({
  className = "",
  size = "md",
  showText = true,
  variant = "standalone",
}) => {
  const sizeMap = {
    sm: "w-9 h-9",
    md: "w-11 h-11",
    lg: "w-16 h-16",
    xl: "w-22 h-22",
  };

  const textSizeMap = {
    sm: "text-base",
    md: "text-xl",
    lg: "text-2xl",
    xl: "text-3xl",
  };

  return (
    <div className={`inline-flex items-center gap-3 group select-none ${className}`}>
      {/* Icon Emblem Container */}
      <div className="relative shrink-0">
        {/* Soft Ambient Background Glow on Hover */}
        <div className="absolute -inset-1.5 bg-gradient-to-tr from-emerald-500/25 via-lime-500/20 to-teal-500/25 rounded-2xl blur-md opacity-50 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

        <div
          className={`${sizeMap[size]} relative flex items-center justify-center transition-transform duration-300 group-hover:scale-105 ${
            variant === "badge"
              ? "rounded-2xl bg-gradient-to-br from-stone-900 via-emerald-950 to-stone-950 p-2 border border-emerald-800/60 shadow-lg shadow-emerald-950/30"
              : "p-0.5"
          }`}
        >
          <svg
            viewBox="0 0 120 120"
            className="w-full h-full drop-shadow-[0_3px_10px_rgba(16,185,129,0.22)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Premium Botanical Gradients */}
              <linearGradient id="vvPrimaryLeaf" x1="15" y1="15" x2="105" y2="105" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#34d399" />
                <stop offset="45%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#059669" />
              </linearGradient>

              <linearGradient id="vvLimeGradient" x1="20" y1="10" x2="100" y2="110" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#bef264" />
                <stop offset="50%" stopColor="#a3e635" />
                <stop offset="100%" stopColor="#65a30d" />
              </linearGradient>

              <linearGradient id="vvMedicalCross" x1="0" y1="0" x2="0" y2="100">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor="#f0fdf4" />
              </linearGradient>

              <filter id="vvGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Subtle Diagnostic Pulse Ring Arc */}
            <circle
              cx="60"
              cy="60"
              r="53"
              stroke="url(#vvLimeGradient)"
              strokeWidth="1.5"
              strokeDasharray="4 8 16 8"
              opacity="0.3"
            />

            {/* 
              UNIQUE MONOGRAM 'VV' BOTANICAL DNA HELIX:
              Combines Double 'V' monogram, Plant Leaves, Heart contour, and Stethoscope diagnostic loop
            */}

            {/* --- LEFT LEAF & 'V' STEM 1 --- */}
            <path
              d="M 60 100
                 C 38 88 18 68 18 44
                 C 18 22 36 12 52 24
                 C 64 33 60 52 48 58
                 C 38 63 30 52 32 40"
              stroke="url(#vvPrimaryLeaf)"
              strokeWidth="7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Inner Left Leaf Vein Accent */}
            <path
              d="M 38 32 C 44 38 48 46 48 54"
              stroke="#86efac"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.8"
            />

            {/* --- RIGHT STETHOSCOPE LEAF & 'V' STEM 2 --- */}
            <path
              d="M 60 100
                 C 82 88 102 68 102 44
                 C 102 22 84 12 68 24
                 C 56 33 60 52 72 58
                 C 82 63 90 52 88 40"
              stroke="url(#vvLimeGradient)"
              strokeWidth="7.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Inner Right Leaf Vein Accent */}
            <path
              d="M 82 32 C 76 38 72 46 72 54"
              stroke="#bef264"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.85"
            />

            {/* --- CENTRAL CLINICAL HEALTH BADGE --- */}
            <g transform="translate(60, 68)">
              {/* Outer Glow Halo Ring */}
              <circle cx="0" cy="0" r="15" fill="#047857" opacity="0.2" />
              {/* White Diagnostic Cross Shield Circle */}
              <circle cx="0" cy="0" r="12.5" fill="url(#vvMedicalCross)" stroke="#10b981" strokeWidth="1.5" />
              {/* Emerald Clinical Cross */}
              <path
                d="M -2.5 -6.5 H 2.5 V -2.5 H 6.5 V 2.5 H 2.5 V 6.5 H -2.5 V 2.5 H -6.5 V -2.5 H -2.5 Z"
                fill="#059669"
              />
              {/* Central AI Pulse Dot */}
              <circle cx="0" cy="0" r="1.8" fill="#a3e635" />
            </g>

            {/* --- TOP AI SPARKLE APEX --- */}
            <path
              d="M 60 6 L 62 11 L 67 13 L 62 15 L 60 20 L 58 15 L 53 13 L 58 11 Z"
              fill="#a3e635"
              filter="url(#vvGlow)"
            />

            {/* Sparkle Satellite */}
            <circle cx="74" cy="14" r="1.8" fill="#34d399" />
          </svg>
        </div>
      </div>

      {/* Brand Text */}
      {showText && (
        <div className="flex flex-col justify-center">
          <div className="flex items-center gap-1.5">
            <span
              className={`font-black tracking-tight text-stone-900 dark:text-stone-100 ${textSizeMap[size]} leading-none`}
            >
              Verdant<span className="text-[#8cc63f] dark:text-[#a3e635]">Vet</span>
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#8cc63f] animate-pulse shrink-0 self-end mb-1" />
          </div>
          <span className="text-[10px] font-extrabold tracking-widest uppercase text-emerald-700 dark:text-emerald-400 mt-1">
            Plant Doctor AI
          </span>
        </div>
      )}
    </div>
  );
};
