import React from "react";

interface BrandMarkProps {
  className?: string;
  decorative?: boolean;
}

export function BrandMark({ className = "h-9 w-9", decorative = true }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden={decorative ? "true" : undefined}
      role={decorative ? undefined : "img"}
      aria-label={decorative ? undefined : "Money Makers Egypt"}
    >
      <defs>
        <linearGradient id="mmGoldGrad" x1="6" y1="8" x2="58" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E6D3A3" />
          <stop offset="50%" stopColor="#D8B159" />
          <stop offset="100%" stopColor="#A98232" />
        </linearGradient>
      </defs>
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14"
        fill="#0D0C09"
        stroke="url(#mmGoldGrad)"
        strokeWidth="1.6"
      />
      {/* Interlocking diagonal ribbon MM diamond-wave crest */}
      <path
        d="M11 46V19.5L23.5 34L36 19.5V46"
        stroke="url(#mmGoldGrad)"
        strokeWidth="4.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28 46V19.5L40.5 34L53 19.5V46"
        stroke="#F5F1E6"
        strokeOpacity="0.92"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28 28.8L32 33.4L36 28.8"
        stroke="#D8B159"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
