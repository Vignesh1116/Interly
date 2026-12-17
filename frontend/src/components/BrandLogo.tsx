import React, { useId } from "react";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

const SIZE_MAP = {
  sm: "h-7 w-7",
  md: "h-9 w-9",
  lg: "h-11 w-11",
};

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = "md", className = "" }) => {
  const uid = useId().replace(/:/g, "");
  const bgId = `jrp-bg-${uid}`;
  const barsId = `jrp-bars-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`${SIZE_MAP[size]} shrink-0 drop-shadow-sm transition-transform duration-200 hover:scale-105 ${className}`}
    >
      <defs>
        <linearGradient id={bgId} x1="4" y1="4" x2="60" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#635BFF" />
          <stop offset="55%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#0EA5A4" />
        </linearGradient>
        <linearGradient id={barsId} x1="20" y1="20" x2="44" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#635BFF" />
          <stop offset="100%" stopColor="#0EA5A4" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${bgId})`} />
      <rect
        x="2.75"
        y="2.75"
        width="58.5"
        height="58.5"
        rx="15.25"
        stroke="#FFFFFF"
        strokeOpacity="0.28"
        strokeWidth="1.5"
      />
      <path
        d="M22 15H42C47.5228 15 52 19.4772 52 25V34C52 39.5228 47.5228 44 42 44H25.2L16.4 50.4C15.1 51.35 13.3 50.25 13.6 48.65L15.1 40.9C13.15 39.05 12 36.65 12 34V25C12 19.4772 16.4772 15 22 15Z"
        fill="#FFFFFF"
      />
      <rect x="21" y="26.5" width="4.5" height="9.5" rx="2.25" fill={`url(#${barsId})`} />
      <rect x="29.75" y="21.5" width="4.5" height="17" rx="2.25" fill={`url(#${barsId})`} />
      <rect x="38.5" y="24" width="4.5" height="12.5" rx="2.25" fill={`url(#${barsId})`} />
      <circle cx="49" cy="14.5" r="3.5" fill="#34D399" stroke="#FFFFFF" strokeWidth="1.5" />
    </svg>
  );
};
