import React, { useState } from 'react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface BrandLogoProps {
  className?: string;
}

/**
 * Custom 3-Ribbon Overlapping Curved Vector Logo
 * Harmonious 3-tone Iconic Ocean Blue ("Biru Laut") spectrum:
 * - #033E6B Deep Ocean
 * - #0284C7 Marine Blue
 * - #38BDF8 Cerulean Wave
 */
export const ThreeRibbonMark: React.FC<BrandLogoProps> = ({ className = 'h-7 w-7' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Left Ribbon: Deep Ocean */}
    <path
      d="M5 24.5C5 14.5 9.5 6.5 14.5 5C13.2 12 13.5 21 15 29.5C10.5 31 5 29 5 24.5Z"
      fill="#033E6B"
    />
    <path
      d="M5 24.5C5 17 8.2 10.2 12 6.5C11.4 13.5 11.8 20.5 13 27.5C8.8 28.5 5 27.5 5 24.5Z"
      fill="#026AA7"
      fillOpacity="0.6"
    />

    {/* Center Ribbon: Iconic Marine Blue */}
    <path
      d="M13 28C13 17 16 7.5 21.5 4.5C22.2 12.5 22 22 19.8 31.2C16.2 32 13 30.8 13 28Z"
      fill="#0284C7"
      fillOpacity="0.94"
    />
    <path
      d="M15.8 28.5C16.2 18.8 18.2 10.5 21.5 4.5C22 11.2 21.8 19.5 20.2 28.5C18.5 29.5 16.8 29.3 15.8 28.5Z"
      fill="#0EA5E9"
      fillOpacity="0.72"
    />

    {/* Right Ribbon: Cerulean Wave */}
    <path
      d="M21 29.5C21.5 19.5 24.2 10.5 30.2 6.8C31.5 15 30.8 24.2 26.8 31.2C23.8 32 21 31.2 21 29.5Z"
      fill="#38BDF8"
      fillOpacity="0.94"
    />
    <path
      d="M24.2 29.2C25 20.5 27 12.8 30.2 6.8C31.2 14.2 30.5 22 27.2 29.5C25.8 30.2 24.8 29.9 24.2 29.2Z"
      fill="#0284C7"
      fillOpacity="0.45"
    />
  </svg>
);

/**
 * Hero Iconic Ocean Blue Modular Geometric Composition (IBM SmartCloud Inspired)
 * Pure white field populated with quarter-circles, semi-circles, concentric rings,
 * and layered geometric blocks strictly in the Ocean Blue spectrum:
 * #033E6B, #026AA7, #0284C7, #38BDF8, #7DD3FC, #BAE6FD, #E0F2FE.
 * Features an integrated circular executive portrait spotlight in the upper-right quadrant.
 */
export const HeroBauhausMosaic: React.FC = () => {
  const { profile } = PORTFOLIO_DATA;
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(profile.portraitUrl) && !imgFailed;

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E5EAF0] bg-[#FFFFFF]">
      <svg
        viewBox="0 0 480 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
        aria-hidden="true"
      >
        {/* Crisp Pure White Canvas & Subtle Hairline Modular Grid */}
        <rect width="480" height="300" fill="#FFFFFF" />
        <g stroke="#E5EAF0" strokeWidth="1">
          <line x1="80" y1="0" x2="80" y2="300" />
          <line x1="160" y1="0" x2="160" y2="300" />
          <line x1="240" y1="0" x2="240" y2="300" />
          <line x1="320" y1="0" x2="320" y2="300" />
          <line x1="400" y1="0" x2="400" y2="300" />
          <line x1="0" y1="75" x2="480" y2="75" />
          <line x1="0" y1="150" x2="480" y2="150" />
          <line x1="0" y1="225" x2="480" y2="225" />
        </g>

        {/* Row 1 */}
        {/* Cell (0,0): Deep Ocean Quarter Circle + Cerulean Inner Arc */}
        <rect x="0" y="0" width="80" height="75" fill="#F0F9FF" />
        <path d="M80 0 V75 H0 A80 75 0 0 1 80 0 Z" fill="#033E6B" />
        <path d="M80 32 V75 H34 A46 43 0 0 1 80 32 Z" fill="#38BDF8" />

        {/* Cell (1,0): Glacier Concentric Target */}
        <rect x="80" y="0" width="80" height="75" fill="#E0F2FE" />
        <circle cx="120" cy="37.5" r="28" fill="#0284C7" />
        <circle cx="120" cy="37.5" r="14" fill="#FFFFFF" />
        <circle cx="120" cy="37.5" r="6" fill="#033E6B" />

        {/* Cell (2,0)-(3,0): Wide Marine Arch */}
        <rect x="160" y="0" width="160" height="75" fill="#F0F9FF" />
        <path d="M160 75 A80 75 0 0 1 320 75 Z" fill="#026AA7" />
        <path d="M200 75 A40 38 0 0 1 280 75 Z" fill="#7DD3FC" />

        {/* Upper-Right Soft Ocean Mist Backdrop for Executive Portrait Spotlight */}
        <rect x="320" y="0" width="160" height="150" fill="#F0F9FF" />
        <circle cx="400" cy="78" r="72" fill="#E0F2FE" />
        <circle cx="400" cy="78" r="62" stroke="#7DD3FC" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M320 150 A80 75 0 0 1 400 75 V150 Z" fill="#BAE6FD" fillOpacity="0.45" />

        {/* Row 2 */}
        {/* Cell (0,1): Vertical Ocean Tone Bars */}
        <rect x="0" y="75" width="80" height="75" fill="#FFFFFF" />
        <rect x="14" y="88" width="13" height="49" rx="6.5" fill="#033E6B" />
        <rect x="33.5" y="88" width="13" height="49" rx="6.5" fill="#0284C7" />
        <rect x="53" y="88" width="13" height="49" rx="6.5" fill="#38BDF8" />

        {/* Cell (1,1): Interlocking Half-Discs */}
        <rect x="80" y="75" width="80" height="75" fill="#E0F2FE" />
        <path d="M80 75 A40 37.5 0 0 1 160 75 Z" fill="#026AA7" />
        <path d="M80 150 A40 37.5 0 0 1 160 150 Z" fill="#38BDF8" />

        {/* Cell (2,1): Deep Ocean Concentric Ring */}
        <rect x="160" y="75" width="80" height="75" fill="#033E6B" />
        <circle cx="200" cy="112.5" r="24" stroke="#38BDF8" strokeWidth="5.5" />
        <circle cx="200" cy="112.5" r="8" fill="#BAE6FD" />

        {/* Cell (3,1): Cerulean Quarter Sweep */}
        <rect x="240" y="75" width="80" height="75" fill="#FFFFFF" />
        <polygon points="240,75 320,75 240,150" fill="#0284C7" />
        <polygon points="320,75 320,150 240,150" fill="#E0F2FE" />
        <circle cx="294" cy="126" r="10" fill="#033E6B" />

        {/* Row 3 */}
        {/* Cell (0,2): Marine Quarter Sweep */}
        <rect x="0" y="150" width="80" height="75" fill="#E0F2FE" />
        <path d="M0 150 A80 75 0 0 1 80 225 H0 Z" fill="#0284C7" />
        <path d="M0 185 A42 40 0 0 1 42 225 H0 Z" fill="#BAE6FD" />

        {/* Cell (1,2)-(2,2): Crisp Connected System Nodes */}
        <rect x="80" y="150" width="160" height="75" fill="#F8FBFE" />
        <line x1="108" y1="187.5" x2="212" y2="187.5" stroke="#026AA7" strokeWidth="2" strokeDasharray="4 4" />
        <circle cx="108" cy="187.5" r="13" fill="#0284C7" />
        <circle cx="160" cy="187.5" r="17" fill="#033E6B" />
        <circle cx="160" cy="187.5" r="6.5" fill="#38BDF8" />
        <circle cx="212" cy="187.5" r="13" fill="#7DD3FC" />

        {/* Cell (3,2): IBM SmartCloud Inspired Quarter Wave */}
        <rect x="240" y="150" width="80" height="75" fill="#026AA7" />
        <path d="M240 225 A80 75 0 0 1 320 150 V225 Z" fill="#38BDF8" fillOpacity="0.45" />
        <circle cx="280" cy="187.5" r="18" stroke="#E0F2FE" strokeWidth="3" />
        <circle cx="280" cy="187.5" r="6" fill="#FFFFFF" />

        {/* Cell (4,2): Glacier Diagonal Quadrant */}
        <rect x="320" y="150" width="80" height="75" fill="#BAE6FD" />
        <path d="M320 150 H400 V225 A80 75 0 0 1 320 150 Z" fill="#0284C7" />

        {/* Cell (5,2): Layered Architectural Bars */}
        <rect x="400" y="150" width="80" height="75" fill="#F0F9FF" />
        <rect x="416" y="166" width="48" height="12" rx="2" fill="#033E6B" />
        <rect x="416" y="183" width="34" height="12" rx="2" fill="#0284C7" />
        <rect x="416" y="200" width="48" height="9" rx="2" fill="#38BDF8" />

        {/* Row 4 */}
        {/* Cell (0,3)-(1,3): Twin Ocean Arches */}
        <rect x="0" y="225" width="160" height="75" fill="#FFFFFF" />
        <path d="M0 300 A40 37.5 0 0 1 80 300 Z" fill="#033E6B" />
        <path d="M80 300 A40 37.5 0 0 1 160 300 Z" fill="#0284C7" />
        <circle cx="40" cy="249" r="7" fill="#38BDF8" />
        <circle cx="120" cy="249" r="7" fill="#7DD3FC" />

        {/* Cell (2,3): Deep Ocean Quarter Corner */}
        <rect x="160" y="225" width="80" height="75" fill="#E0F2FE" />
        <path d="M160 225 H240 V300 A80 75 0 0 1 160 225 Z" fill="#033E6B" />

        {/* Cell (3,3): Marine Concentric Ring */}
        <rect x="240" y="225" width="80" height="75" fill="#F0F9FF" />
        <circle cx="280" cy="262.5" r="22" fill="#026AA7" />
        <path d="M280 240.5 A22 22 0 0 1 302 262.5 H280 Z" fill="#7DD3FC" />

        {/* Cell (4,3)-(5,3): Layered Ocean Modules */}
        <rect x="320" y="225" width="160" height="75" fill="#F8FBFE" />
        <rect x="336" y="244" width="42" height="36" rx="4" fill="#033E6B" />
        <rect x="386" y="244" width="30" height="36" rx="4" fill="#38BDF8" />
        <rect x="424" y="244" width="40" height="36" rx="18" fill="#0284C7" />
      </svg>

      {/* Integrated Circular Executive Portrait Spotlight (upper-right geometric circle) */}
      <div className="pointer-events-none absolute right-[6.5%] top-[7%] flex h-[34%] aspect-square items-center justify-center rounded-full border-4 border-[#FFFFFF] bg-[#033E6B] shadow-[0_10px_28px_rgba(3,62,107,0.22)] overflow-hidden">
        {showPhoto ? (
          <img
            src={profile.portraitUrl}
            alt={`Executive portrait of ${profile.fullName}`}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#033E6B] via-[#026AA7] to-[#0284C7] text-[#FFFFFF]">
            <span className="font-display text-lg font-extrabold tracking-tight sm:text-2xl">
              MS
            </span>
          </div>
        )}
      </div>

      {/* Floating Pure-White Executive Spotlight Badge */}
      <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-[calc(100%-1.5rem)] rounded-lg border border-[#E5EAF0] bg-[#FFFFFF]/95 px-3 py-2 shadow-[0_6px_18px_rgba(3,62,107,0.12)] backdrop-blur-xs">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#212529]">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#0284C7]" aria-hidden="true" />
          <span className="truncate">Mochammad Noer Suhasbi · Odoo 17 Certified</span>
        </div>
      </div>
    </div>
  );
};
