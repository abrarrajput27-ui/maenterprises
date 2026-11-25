'use client';

import React from 'react';

interface BrandLogoProps {
  className?: string;
  variant?: 'cyan-gold' | 'flyer-red' | 'pure-white';
}

export default function BrandLogo({ className = 'h-10 sm:h-12 lg:h-13 w-auto', variant = 'cyan-gold' }: BrandLogoProps) {
  return (
    <svg
      viewBox="0 0 540 70"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="M A ENTERPRISES Logo"
      style={{ overflow: 'visible' }}
    >
      <defs>
        {/* Electric Cyan to Ocean Blue Gradient */}
        <linearGradient id="navCyanGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#00A6FE" />
          <stop offset="100%" stopColor="#0284C7" />
        </linearGradient>

        {/* Contractor Amber Gold Gradient */}
        <linearGradient id="navGoldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FDE047" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>

        {/* Deep Shield Gradient */}
        <linearGradient id="navShieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0E2356" />
          <stop offset="100%" stopColor="#061233" />
        </linearGradient>

        {/* Vibrant Red for Flyer Variant */}
        <linearGradient id="navRedGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F87171" />
          <stop offset="100%" stopColor="#EF4444" />
        </linearGradient>

        {/* Soft Drop Glow Filter */}
        <filter id="navLogoGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="2" stdDeviation="4" floodColor="#00A6FE" floodOpacity="0.4" />
        </filter>

        <filter id="navGoldGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="1" stdDeviation="2.5" floodColor="#F59E0B" floodOpacity="0.6" />
        </filter>
      </defs>

      {/* 1. BRAND EMBLEM ICON (House Roof + Tap + Water Droplet + Spark) */}
      <g transform="translate(6, 6)" filter="url(#navLogoGlow)">
        {/* Shield Container */}
        <rect
          x="0"
          y="0"
          width="58"
          height="58"
          rx="15"
          fill="url(#navShieldGrad)"
          stroke="url(#navCyanGrad)"
          strokeWidth="2"
        />

        {/* House Roof (Civil Construction / Architecture) */}
        <path
          d="M10 29 L29 11 L48 29"
          fill="none"
          stroke="url(#navCyanGrad)"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Inner Golden Roof Beam */}
        <path
          d="M16 26 L29 14.5 L42 26"
          fill="none"
          stroke="url(#navGoldGrad)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Plumbing Tap Structure */}
        <path d="M29 22 V34" stroke="#FFFFFF" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M22 23 H36" stroke="url(#navCyanGrad)" strokeWidth="2.8" strokeLinecap="round" />
        <rect x="23" y="32" width="12" height="7.5" rx="2" fill="#FFFFFF" />

        {/* Water Droplet (Plumbing Service) */}
        <path
          d="M29 42.5 C26 46.5 24 49 24 51.5 C24 54.5 26.2 56.5 29 56.5 C31.8 56.5 34 54.5 34 51.5 C34 49 32 46.5 29 42.5 Z"
          fill="url(#navCyanGrad)"
        />

        {/* Electrical Zap / Spark (Electrical Service) */}
        <path
          d="M43 8 L46 14 H43 L45 19 L40 13 H43 Z"
          fill="url(#navGoldGrad)"
          filter="url(#navGoldGlow)"
        />
      </g>

      {/* 2. CUSTOM DESIGNED 'MA ENTERPRISES' TYPOGRAPHY */}
      <g transform="translate(76, 0)">
        {/* Distinctive 'M' in Electric Cyan */}
        <text
          x="0"
          y="42"
          fontFamily="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
          fontSize="40"
          fontWeight="900"
          fill="url(#navCyanGrad)"
          letterSpacing="0"
        >
          M
        </text>

        {/* Golden Diamond / Star Accent between M and A */}
        <g transform="translate(42, 28)" filter="url(#navGoldGlow)">
          <polygon points="0,-4.5 3.5,0 0,4.5 -3.5,0" fill="url(#navGoldGrad)" transform="translate(4, 0)" />
          <circle cx="4" cy="0" r="1.5" fill="#FFFFFF" />
        </g>

        {/* Distinctive 'A' in Pure Solid White with architectural cut */}
        <text
          x="57"
          y="42"
          fontFamily="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
          fontSize="40"
          fontWeight="900"
          fill="#FFFFFF"
          letterSpacing="0"
        >
          A
        </text>

        {/* 'ENTERPRISES' in Solid White */}
        <text
          x="102"
          y="42"
          fontFamily="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
          fontSize="30"
          fontWeight="800"
          fill={variant === 'flyer-red' ? 'url(#navRedGrad)' : '#FFFFFF'}
          letterSpacing="3.8"
        >
          ENTERPRISES
        </text>

        {/* 3. SUBTITLE BADGE CAPSULE */}
        <g transform="translate(0, 48.5)">
          <rect
            x="0"
            y="0"
            width="405"
            height="18.5"
            rx="9"
            fill="#07153D"
            stroke="#1E9BF0"
            strokeWidth="1.2"
          />

          <circle cx="10" cy="9.25" r="3" fill="url(#navCyanGrad)" />

          <text
            x="18"
            y="12.5"
            fontFamily="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
            fontSize="9.5"
            fontWeight="700"
            fill="#38BDF8"
            letterSpacing="1.2"
          >
            PLUMBING &amp; ELECTRICAL CONTRACTOR
          </text>

          <circle cx="292" cy="9.25" r="2" fill="url(#navGoldGrad)" />

          <text
            x="300"
            y="12.5"
            fontFamily="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
            fontSize="9"
            fontWeight="800"
            fill="url(#navGoldGrad)"
            letterSpacing="1"
          >
            CIVIL MEP
          </text>
        </g>
      </g>
    </svg>
  );
}
