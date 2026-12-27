import React from 'react';

interface BrandLogoProps {
  className?: string;
}

/**
 * Custom 3-Ribbon Overlapping Monogram Mark inspired by Swiss-Bauhaus vector geometry:
 * 3 curved vertical petals representing the 3 pillars:
 * - Cobalt Blue: Enterprise ERP & Architecture
 * - Signal Coral / Terracotta: Commercial & Retail Growth
 * - Forest Emerald: Compliance, Editorial & Change Adoption
 */
export const ThreeRibbonMark: React.FC<BrandLogoProps> = ({ className = 'h-7 w-7' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Left Ribbon: Cobalt & Sky Blue (ERP Architecture) */}
    <path
      d="M5 24.5C5 14.5 9.5 6.5 14.5 5C13.2 12 13.5 21 15 29.5C10.5 31 5 29 5 24.5Z"
      fill="#1D6FA5"
    />
    <path
      d="M5 24.5C5 17 8.2 10.2 12 6.5C11.4 13.5 11.8 20.5 13 27.5C8.8 28.5 5 27.5 5 24.5Z"
      fill="#0B4F8A"
      fillOpacity="0.65"
    />

    {/* Center Ribbon: Signal Coral & Warm Amber (Commercial Growth) */}
    <path
      d="M13 28C13 17 16 7.5 21.5 4.5C22.2 12.5 22 22 19.8 31.2C16.2 32 13 30.8 13 28Z"
      fill="#E63946"
      fillOpacity="0.92"
    />
    <path
      d="M15.8 28.5C16.2 18.8 18.2 10.5 21.5 4.5C22 11.2 21.8 19.5 20.2 28.5C18.5 29.5 16.8 29.3 15.8 28.5Z"
      fill="#F27438"
      fillOpacity="0.85"
    />

    {/* Right Ribbon: Executive Emerald & Clinical Teal (Adoption & Compliance) */}
    <path
      d="M21 29.5C21.5 19.5 24.2 10.5 30.2 6.8C31.5 15 30.8 24.2 26.8 31.2C23.8 32 21 31.2 21 29.5Z"
      fill="#15803D"
      fillOpacity="0.92"
    />
    <path
      d="M24.2 29.2C25 20.5 27 12.8 30.2 6.8C31.2 14.2 30.5 22 27.2 29.5C25.8 30.2 24.8 29.9 24.2 29.2Z"
      fill="#0F766E"
      fillOpacity="0.7"
    />
  </svg>
);

/**
 * Hero Modular Geometric Mosaic (IBM SmartCloud + Swiss-Bauhaus Style)
 * Pure white field populated with quarter-circles, semi-circles, concentric rings,
 * and layered geometric blocks in Cobalt, Sky Blue, Coral Red, Warm Amber, and Emerald.
 */
export const HeroBauhausMosaic: React.FC = () => (
  <svg
    viewBox="0 0 480 320"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="h-full w-full"
    aria-hidden="true"
  >
    {/* Crisp Pure White Canvas & 80x80 Swiss Grid Lines */}
    <rect width="480" height="320" fill="#FFFFFF" />
    <g stroke="#E2E8F0" strokeWidth="1">
      <line x1="80" y1="0" x2="80" y2="320" />
      <line x1="160" y1="0" x2="160" y2="320" />
      <line x1="240" y1="0" x2="240" y2="320" />
      <line x1="320" y1="0" x2="320" y2="320" />
      <line x1="400" y1="0" x2="400" y2="320" />
      <line x1="0" y1="80" x2="480" y2="80" />
      <line x1="0" y1="160" x2="480" y2="160" />
      <line x1="0" y1="240" x2="480" y2="240" />
    </g>

    {/* Row 1 */}
    {/* Cell (0,0): Deep Ocean Quarter Circle + Sky Inner Arc */}
    <path d="M0 0 H80 V80 A80 80 0 0 1 0 0 Z" fill="#EFF6FF" />
    <path d="M80 0 V80 H0 A80 80 0 0 1 80 0 Z" fill="#0B4F8A" />
    <path d="M80 34 V80 H34 A46 46 0 0 1 80 34 Z" fill="#38BDF8" />

    {/* Cell (1,0): Warm Amber Concentric Target */}
    <rect x="80" y="0" width="80" height="80" fill="#FEF3C7" />
    <circle cx="120" cy="40" r="30" fill="#F8C630" />
    <circle cx="120" cy="40" r="15" fill="#FFFFFF" />
    <circle cx="120" cy="40" r="6" fill="#E63946" />

    {/* Cell (2,0)-(3,0): Wide Cobalt & Midnight Semi-Circle Arch */}
    <rect x="160" y="0" width="160" height="80" fill="#EFF6FF" />
    <path d="M160 80 A80 80 0 0 1 320 80 Z" fill="#1D6FA5" />
    <path d="M200 80 A40 40 0 0 1 280 80 Z" fill="#0F2537" />

    {/* Cell (4,0): Signal Coral Quarter Sweep */}
    <rect x="320" y="0" width="80" height="80" fill="#FFF1F2" />
    <path d="M320 0 H400 A80 80 0 0 1 320 80 Z" fill="#E63946" />
    <circle cx="378" cy="58" r="10" fill="#F8C630" />

    {/* Cell (5,0): Forest Emerald Geometric Corner */}
    <rect x="400" y="0" width="80" height="80" fill="#DCFCE7" />
    <path d="M400 80 V0 A80 80 0 0 1 480 80 Z" fill="#15803D" />
    <rect x="400" y="54" width="26" height="26" fill="#0F766E" />

    {/* Row 2 */}
    {/* Cell (0,1): Vertical Bauhaus Stripe Pillar */}
    <rect x="0" y="80" width="80" height="80" fill="#FFFFFF" />
    <rect x="12" y="92" width="14" height="56" rx="7" fill="#1D6FA5" />
    <rect x="33" y="92" width="14" height="56" rx="7" fill="#E63946" />
    <rect x="54" y="92" width="14" height="56" rx="7" fill="#15803D" />

    {/* Cell (1,1): Clinical Teal Interlocking Half-Discs */}
    <rect x="80" y="80" width="80" height="80" fill="#CCFBF1" />
    <path d="M80 80 A40 40 0 0 1 160 80 Z" fill="#0F766E" />
    <path d="M80 160 A40 40 0 0 1 160 160 Z" fill="#15803D" />

    {/* Cell (2,1): Midnight Navy Modular Ring */}
    <rect x="160" y="80" width="80" height="80" fill="#0F2537" />
    <circle cx="200" cy="120" r="28" stroke="#38BDF8" strokeWidth="6" />
    <circle cx="200" cy="120" r="10" fill="#F8C630" />

    {/* Cell (3,1): Terracotta Diagonal Split */}
    <polygon points="240,80 320,80 240,160" fill="#F27438" />
    <polygon points="320,80 320,160 240,160" fill="#FEF3C7" />
    <circle cx="294" cy="134" r="12" fill="#0B4F8A" />

    {/* Cell (4,1)-(5,1): IBM-Style Concentric Signal Wave */}
    <rect x="320" y="80" width="160" height="80" fill="#FFFFFF" />
    <path d="M320 160 A80 80 0 0 1 400 80 V160 Z" fill="#38BDF8" />
    <path d="M400 80 A80 80 0 0 1 480 160 H400 Z" fill="#0B4F8A" />
    <circle cx="400" cy="120" r="20" fill="#FFFFFF" />
    <circle cx="400" cy="120" r="9" fill="#E63946" />

    {/* Row 3 */}
    {/* Cell (0,2): Signal Coral Concentric Arc */}
    <rect x="0" y="160" width="80" height="80" fill="#FFF1F2" />
    <path d="M0 160 A80 80 0 0 1 80 240 H0 Z" fill="#E63946" />
    <path d="M0 198 A42 42 0 0 1 42 240 H0 Z" fill="#F8C630" />

    {/* Cell (1,2)-(2,2): Crisp Geometric System Nodes */}
    <rect x="80" y="160" width="160" height="80" fill="#F7F9FB" />
    <line x1="108" y1="200" x2="212" y2="200" stroke="#0F2537" strokeWidth="2" strokeDasharray="4 4" />
    <circle cx="108" cy="200" r="14" fill="#1D6FA5" />
    <circle cx="160" cy="200" r="18" fill="#0F2537" />
    <circle cx="160" cy="200" r="7" fill="#10B981" />
    <circle cx="212" cy="200" r="14" fill="#F27438" />

    {/* Cell (3,2): Deep GroceMart Emerald Tile */}
    <rect x="240" y="160" width="80" height="80" fill="#062C22" />
    <path d="M240 240 A80 80 0 0 1 320 160 V240 Z" fill="#10B981" fillOpacity="0.28" />
    <rect x="262" y="182" width="36" height="36" rx="18" stroke="#10B981" strokeWidth="3" />
    <circle cx="280" cy="200" r="6" fill="#10B981" />

    {/* Cell (4,2): Amber Bauhaus Quadrant */}
    <rect x="320" y="160" width="80" height="80" fill="#F8C630" />
    <path d="M320 160 H400 V240 A80 80 0 0 1 320 160 Z" fill="#F27438" />

    {/* Cell (5,2): Sky Blue Geometric Stack */}
    <rect x="400" y="160" width="80" height="80" fill="#EFF6FF" />
    <rect x="416" y="176" width="48" height="14" fill="#0B4F8A" />
    <rect x="416" y="196" width="34" height="14" fill="#1D6FA5" />
    <rect x="416" y="216" width="48" height="10" fill="#38BDF8" />

    {/* Row 4 */}
    {/* Cell (0,3)-(1,3): Cobalt & Emerald Twin Arches */}
    <rect x="0" y="240" width="160" height="80" fill="#FFFFFF" />
    <path d="M0 320 A40 40 0 0 1 80 320 Z" fill="#0B4F8A" />
    <path d="M80 320 A40 40 0 0 1 160 320 Z" fill="#15803D" />
    <circle cx="40" cy="264" r="8" fill="#38BDF8" />
    <circle cx="120" cy="264" r="8" fill="#F8C630" />

    {/* Cell (2,3): Deep Midnight Quarter Sweep */}
    <rect x="160" y="240" width="80" height="80" fill="#EFF6FF" />
    <path d="M160 240 H240 V320 A80 80 0 0 1 160 240 Z" fill="#0F2537" />

    {/* Cell (3,3): Clinical Teal & Coral Balance */}
    <rect x="240" y="240" width="80" height="80" fill="#CCFBF1" />
    <circle cx="280" cy="280" r="24" fill="#0F766E" />
    <path d="M280 256 A24 24 0 0 1 304 280 H280 Z" fill="#E63946" />

    {/* Cell (4,3)-(5,3): Layered Bauhaus Signal Bar */}
    <rect x="320" y="240" width="160" height="80" fill="#F7F9FB" />
    <rect x="336" y="260" width="42" height="40" fill="#1D6FA5" />
    <rect x="386" y="260" width="30" height="40" fill="#F8C630" />
    <rect x="424" y="260" width="40" height="40" rx="20" fill="#15803D" />
  </svg>
);
