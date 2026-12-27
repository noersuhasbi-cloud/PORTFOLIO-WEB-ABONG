import React, { useState } from 'react';
import {
  CaseVisualPattern,
  MEDIA_ASSETS,
  PortfolioTier,
  ProductPreviewTab,
} from '../data/portfolioData';

interface CaseVisualBannerProps {
  visualPattern: CaseVisualPattern;
  indexLabel: string;
  tier?: PortfolioTier;
  badge?: string;
}

/**
 * Renders either:
 * - Authentic browser-framed live UI previews for Warkop PD 28 & GroceMart ERP (preserving authentic product UI colors)
 * - Unified Iconic Ocean Blue modular SVG pattern banners for all other engagements
 */
export const CaseVisualBanner: React.FC<CaseVisualBannerProps> = ({
  visualPattern,
  indexLabel,
  tier = 'tier1',
}) => {
  if (visualPattern === 'warkop-live') {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl border-b border-[#E5EAF0] bg-[#FEF3C7]/45 p-3.5">
        <div className="flex h-full flex-col overflow-hidden rounded-lg border border-[#E5EAF0] bg-[#FFFDF9] shadow-sm transition-transform duration-300 group-hover:scale-[1.015]">
          <BrowserChrome url="warkoppd28.vercel.app · MODE DEMO AKTIF" tone="light" />
          <div className="relative flex-1 overflow-hidden">
            <ProductScreenPreview
              imageUrl={MEDIA_ASSETS.warkopWebImg}
              replicaType="warkop-web"
              compact
            />
          </div>
        </div>
        <IndexCornerTag indexLabel={indexLabel} tier={tier} />
      </div>
    );
  }

  if (visualPattern === 'grocemart-live') {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl border-b border-[#E5EAF0] bg-[#062C22] p-3.5">
        <div className="flex h-full flex-col overflow-hidden rounded-lg border border-[#10B981]/30 bg-[#041F18] shadow-md transition-transform duration-300 group-hover:scale-[1.015]">
          <BrowserChrome url="grocemart-erp.app · 6 Branches · 8 Modules" tone="emerald" />
          <div className="relative flex-1 overflow-hidden">
            <ProductScreenPreview
              imageUrl={MEDIA_ASSETS.grocemartDashboardImg}
              replicaType="grocemart-dashboard"
              compact
            />
          </div>
        </div>
        <IndexCornerTag indexLabel={indexLabel} tier={tier} dark />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl border-b border-[#E5EAF0] bg-[#FFFFFF]">
      <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.02]">
        <OceanDomainPattern pattern={visualPattern} />
      </div>
      <IndexCornerTag indexLabel={indexLabel} tier={tier} />
    </div>
  );
};

const BrowserChrome: React.FC<{ url: string; tone: 'light' | 'emerald' }> = ({
  url,
  tone,
}) => (
  <div
    className={`flex items-center justify-between border-b px-2.5 py-1.5 ${
      tone === 'emerald'
        ? 'border-[#10B981]/20 bg-[#062C22]'
        : 'border-[#E5EAF0] bg-[#F8FBFE]'
    }`}
  >
    <div className="flex items-center gap-1">
      <span className="h-2 w-2 rounded-full bg-[#E63946]/80" />
      <span className="h-2 w-2 rounded-full bg-[#F8C630]/85" />
      <span className="h-2 w-2 rounded-full bg-[#10B981]/80" />
    </div>
    <span
      className={`truncate text-[10px] font-medium ${
        tone === 'emerald' ? 'text-[#A7F3D0]/85' : 'text-[#6C757D]'
      }`}
    >
      {url}
    </span>
    <span className="w-6" />
  </div>
);

const IndexCornerTag: React.FC<{
  indexLabel: string;
  tier: PortfolioTier;
  dark?: boolean;
}> = ({ indexLabel, tier, dark = false }) => {
  const accentCorner =
    tier === 'tier2' ? 'border-[#0F766E]' : tier === 'tier3' ? 'border-[#64748B]' : 'border-[#0284C7]';

  return (
    <>
      <div className="pointer-events-none absolute left-3.5 top-3.5 z-10 flex items-center gap-2">
        <span
          className={`rounded-md border px-2 py-0.5 text-[11px] font-semibold tabular-nums ${
            dark
              ? 'border-[#10B981]/35 bg-[#041F18]/90 text-[#FFFFFF]'
              : 'border-[#BAE6FD] bg-[#FFFFFF]/95 text-[#033E6B]'
          }`}
        >
          {indexLabel}
        </span>
      </div>
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-3.5 top-3.5 z-10 block h-2.5 w-2.5 border-r-2 border-t-2 ${
          dark ? 'border-[#34D399]' : accentCorner
        }`}
      />
    </>
  );
};

/**
 * Interactive Product Screen Renderer used both on Cards (compact) and inside Case Study Drawers / Lightbox.
 */
export const ProductScreenPreview: React.FC<{
  imageUrl: string;
  replicaType: ProductPreviewTab['replicaType'];
  compact?: boolean;
}> = ({ imageUrl, replicaType, compact = false }) => {
  const [failed, setFailed] = useState(false);

  if (imageUrl && !failed) {
    return (
      <img
        src={imageUrl}
        alt={`Product screenshot — ${replicaType}`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover object-top"
      />
    );
  }

  switch (replicaType) {
    case 'warkop-web':
      return <WarkopWebReplica compact={compact} />;
    case 'warkop-pos':
      return <WarkopPosReplica compact={compact} />;
    case 'grocemart-dashboard':
      return <GroceMartDashboardReplica compact={compact} />;
    case 'grocemart-login':
      return <GroceMartLoginReplica compact={compact} />;
  }
};

/* Authentic Warkop PD 28 Product UI (Warm amber/terracotta/emerald strictly inside browser frame) */
const WarkopWebReplica: React.FC<{ compact: boolean }> = ({ compact }) => (
  <div className="flex h-full w-full flex-col justify-between gap-2 bg-[#FFFDF9] p-3 text-[#212529] sm:p-4">
    <div className="flex items-center justify-between border-b border-[#F27438]/20 pb-1.5">
      <div className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#E63946]" />
        <span className="font-display text-xs font-extrabold tracking-tight text-[#212529]">
          WARKOP PD 28
        </span>
      </div>
      <span className="rounded-full bg-[#FEF3C7] px-2 py-0.5 text-[9px] font-semibold text-[#B45309]">
        B2B &amp; Local Storefront
      </span>
    </div>

    {/* Compact Visually Rich Storefront Hero Block — Zero Empty Top Space */}
    <div className="rounded-lg border border-[#F27438]/25 bg-gradient-to-r from-[#FFF7ED] via-[#FFFDF9] to-[#FEF3C7]/70 px-3 py-2">
      <div className="flex flex-wrap items-center justify-between gap-1.5">
        <div className="min-w-0">
          <div className="font-display text-[11px] font-extrabold leading-tight text-[#212529] sm:text-xs">
            Lapar Tengah Malam? Bubur Hangat &amp; Indomie Tanpa Antre
          </div>
          <div className="mt-0.5 text-[9px] font-medium text-[#7C2D12]">
            Harga Asli Warung · 07.00–02.00 WIB
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <span className="rounded-full bg-[#FFFFFF] px-2 py-0.5 text-[8px] font-semibold text-[#C2410C] shadow-2xs">
            Takeaway
          </span>
          <span className="rounded-full bg-[#15803D]/10 px-2 py-0.5 text-[8px] font-semibold text-[#15803D]">
            B2B Box
          </span>
        </div>
      </div>
    </div>

    <div className={`grid grid-cols-12 gap-2.5 ${compact ? 'flex-1' : 'flex-1 py-0.5'}`}>
      <div className="col-span-7 flex flex-col justify-between rounded-lg border border-[#F27438]/25 bg-[#FFF7ED] p-2.5">
        <div>
          <span className="text-[9px] font-semibold text-[#C2410C]">
            B2B Jumat Berkah Calculator
          </span>
          <div className="mt-1 font-display text-xs font-bold leading-tight text-[#212529] sm:text-[13px]">
            Bulk Package Estimator &amp; Porsi Gantung
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between border-t border-[#F27438]/20 pt-1.5 text-[10px]">
          <span className="text-[#495057]">WhatsApp Order</span>
          <span className="font-semibold text-[#C2410C]">Instant Calc</span>
        </div>
      </div>

      <div className="col-span-5 flex flex-col justify-between rounded-lg border border-[#E5EAF0] bg-[#FFFFFF] p-2.5">
        <div>
          <span className="text-[9px] font-semibold text-[#15803D]">
            Google Maps Funnel
          </span>
          <div className="mt-1 text-[11px] font-bold leading-snug text-[#212529]">
            g.page/r/.../review
          </div>
        </div>
        <div className="mt-2 rounded bg-[#15803D] px-2 py-1 text-center text-[9px] font-semibold text-[#FFFFFF]">
          Order via WhatsApp ↗
        </div>
      </div>
    </div>

    <div className="flex items-center justify-between border-t border-[#E5EAF0] pt-1.5 text-[10px] text-[#495057]">
      <span>Hyperlocal SEO + QR Review Loop</span>
      <span className="font-semibold text-[#0F766E]">Live Field Lab</span>
    </div>
  </div>
);

const WarkopPosReplica: React.FC<{ compact: boolean }> = ({ compact }) => (
  <div className="flex h-full w-full flex-col justify-between bg-[#F8FBFE] p-3 text-[#212529] sm:p-4">
    <div className="flex items-center justify-between border-b border-[#E5EAF0] pb-2">
      <div className="flex items-center gap-2">
        <span className="font-display text-xs font-extrabold">PD 28 POS</span>
        <span className="rounded bg-[#DCFCE7] px-2 py-0.5 text-[9px] font-semibold text-[#15803D]">
          MODE DEMO AKTIF
        </span>
      </div>
      <span className="text-[10px] font-semibold text-[#0369A1]">
        Offline-First · Immutable
      </span>
    </div>

    <div className={`grid grid-cols-12 gap-2.5 ${compact ? 'my-auto py-1.5' : 'my-auto py-3'}`}>
      <div className="col-span-7 grid grid-cols-2 gap-1.5">
        {[
          { item: 'Indomie Double', price: 'HPP Sync' },
          { item: 'Kopi Susu 28', price: 'HPP Sync' },
          { item: 'Roti Bakar', price: 'HPP Sync' },
          { item: 'Es Teh Jumbo', price: 'HPP Sync' },
        ].map((sku) => (
          <div
            key={sku.item}
            className="rounded-md border border-[#E5EAF0] bg-[#FFFFFF] p-2"
          >
            <div className="truncate text-[10px] font-semibold text-[#212529]">
              {sku.item}
            </div>
            <div className="mt-0.5 text-[9px] font-semibold text-[#C2410C]">
              {sku.price}
            </div>
          </div>
        ))}
      </div>

      <div className="col-span-5 flex flex-col justify-between rounded-lg border border-[#033E6B]/15 bg-[#033E6B] p-2.5 text-[#FFFFFF]">
        <div className="text-[9px] font-semibold text-[#7DD3FC]">Ledger Split</div>
        <div className="my-1.5 space-y-1 text-[9px] font-medium">
          <div className="flex justify-between">
            <span className="text-[#E0F2FE]">Cash / Kasbon</span>
            <span className="text-[#34D399]">Locked</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#E0F2FE]">HPP &amp; Laba Kotor</span>
            <span className="text-[#7DD3FC]">Live Calc</span>
          </div>
        </div>
        <div className="rounded bg-[#0284C7] py-1 text-center text-[9px] font-semibold text-[#FFFFFF]">
          Lock Shift Ledger
        </div>
      </div>
    </div>

    <div className="flex items-center justify-between border-t border-[#E5EAF0] pt-1.5 text-[10px] text-[#495057]">
      <span>Append-Only Journal · 2-Min Sync</span>
      <span className="font-semibold text-[#0369A1]">Demo Ready</span>
    </div>
  </div>
);

/* Authentic GroceMart ERP Product UI (Dark Emerald strictly inside embedded browser frame) */
const GroceMartDashboardReplica: React.FC<{ compact: boolean }> = ({ compact }) => (
  <div className="flex h-full w-full flex-col justify-between bg-[#062C22] p-3 text-[#ECFDF5] sm:p-4">
    <div className="flex items-center justify-between border-b border-[#10B981]/20 pb-2">
      <div className="flex items-center gap-2">
        <span className="flex h-4 w-4 items-center justify-center rounded bg-[#10B981] text-[9px] font-extrabold text-[#041F18]">
          G
        </span>
        <span className="font-display text-xs font-bold tracking-tight text-[#FFFFFF]">
          GroceMart ERP
        </span>
      </div>
      <span className="rounded border border-[#10B981]/35 bg-[#10B981]/15 px-2 py-0.5 text-[9px] font-semibold text-[#34D399]">
        6 Branches · Simulated Data
      </span>
    </div>

    <div className={`grid grid-cols-3 gap-2 ${compact ? 'my-auto py-1.5' : 'my-auto py-3'}`}>
      <div className="rounded-md border border-[#10B981]/25 bg-[#041F18]/85 p-2">
        <div className="text-[9px] text-[#A7F3D0]/80">Simulated GMV</div>
        <div className="mt-1 font-display text-xs font-bold tabular-nums text-[#FFFFFF] sm:text-sm">
          Rp 84.2M
        </div>
        <div className="mt-0.5 text-[9px] text-[#34D399]">QRIS Telemetry</div>
      </div>
      <div className="rounded-md border border-[#10B981]/25 bg-[#041F18]/85 p-2">
        <div className="text-[9px] text-[#A7F3D0]/80">BPJPH / BPOM</div>
        <div className="mt-1 font-display text-xs font-bold tabular-nums text-[#FDE68A] sm:text-sm">
          ≤30d Radar
        </div>
        <div className="mt-0.5 text-[9px] text-[#FDE68A]">FEFO Alerts</div>
      </div>
      <div className="rounded-md border border-[#10B981]/25 bg-[#041F18]/85 p-2">
        <div className="text-[9px] text-[#A7F3D0]/80">COA Margin</div>
        <div className="mt-1 font-display text-xs font-bold tabular-nums text-[#34D399] sm:text-sm">
          28.4%
        </div>
        <div className="mt-0.5 text-[9px] text-[#A7F3D0]/80">Multi-UOM Sync</div>
      </div>
    </div>

    <div className="grid grid-cols-4 gap-1 border-t border-[#10B981]/20 pt-2 text-[9px] text-[#A7F3D0]">
      <span className="truncate rounded bg-[#10B981]/20 px-1.5 py-0.5 text-center font-medium text-[#34D399]">
        POS · QRIS
      </span>
      <span className="truncate rounded bg-white/5 px-1.5 py-0.5 text-center">
        FEFO Stock
      </span>
      <span className="truncate rounded bg-white/5 px-1.5 py-0.5 text-center">
        BPOM ≤30d
      </span>
      <span className="truncate rounded bg-white/5 px-1.5 py-0.5 text-center">
        COA Finance
      </span>
    </div>
  </div>
);

const GroceMartLoginReplica: React.FC<{ compact: boolean }> = ({ compact }) => (
  <div className="flex h-full w-full items-center justify-center bg-[#062C22] p-4 text-[#ECFDF5]">
    <div
      className={`w-full max-w-[300px] rounded-xl border border-[#10B981]/30 bg-[#041F18] p-4 shadow-lg ${
        compact ? 'scale-95' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <span className="font-display text-sm font-bold text-[#FFFFFF]">
          GroceMart RBAC Portal
        </span>
        <span className="rounded bg-[#10B981]/20 px-1.5 py-0.5 text-[9px] font-semibold text-[#34D399]">
          Prototype
        </span>
      </div>
      <div className="mt-1 text-[10px] text-[#A7F3D0]/75">
        Select Branch &amp; Role Scope
      </div>

      <div className="mt-3 space-y-2 text-[10px]">
        <div className="flex items-center justify-between rounded border border-[#10B981]/30 bg-[#062C22] px-2.5 py-1.5 text-[#FFFFFF]">
          <span>Branch: BSD Organic Hub #01</span>
          <span className="text-[#34D399]">Sim</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5 text-[9px]">
          <div className="rounded border border-[#10B981] bg-[#10B981]/20 px-2 py-1 text-center font-semibold text-[#34D399]">
            Holding CFO
          </div>
          <div className="rounded border border-white/10 bg-white/5 px-2 py-1 text-center text-white/70">
            Branch Manager
          </div>
        </div>
        <div className="rounded bg-[#10B981] py-1.5 text-center font-bold text-[#041F18]">
          Authenticate Session →
        </div>
      </div>
    </div>
  </div>
);

/**
 * Unified Iconic Ocean Blue Modular Geometric Pattern Headers (Cases 01–07, 10–12)
 * Clean Inter & Plus Jakarta Sans SVG typography.
 */
const OceanDomainPattern: React.FC<{ pattern: CaseVisualPattern }> = ({
  pattern,
}) => {
  switch (pattern) {
    case 'medical-rescue':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="300" fill="#F8FBFE" />
          <g stroke="#E5EAF0" strokeWidth="1">
            <line x1="120" y1="0" x2="120" y2="300" />
            <line x1="240" y1="0" x2="240" y2="300" />
            <line x1="360" y1="0" x2="360" y2="300" />
            <line x1="0" y1="150" x2="480" y2="150" />
          </g>
          <path d="M240 150 A120 120 0 0 1 480 150 H240 Z" fill="#E0F2FE" />
          <path d="M300 150 A60 60 0 0 1 420 150 H300 Z" fill="#0284C7" />
          <rect x="64" y="106" width="88" height="28" rx="6" fill="#033E6B" />
          <rect x="94" y="76" width="28" height="88" rx="6" fill="#026AA7" />
          <circle cx="360" cy="222" r="38" fill="#033E6B" />
          <circle cx="360" cy="222" r="19" fill="#FFFFFF" />
          <circle cx="360" cy="222" r="7" fill="#38BDF8" />
          <rect x="44" y="198" width="228" height="48" rx="10" fill="#FFFFFF" stroke="#BAE6FD" />
          <text x="60" y="217" fontSize="10" fontFamily="Inter, sans-serif" fill="#0369A1" fontWeight="600">
            3m Analysis → 2m Remediation
          </text>
          <text x="60" y="235" fontSize="12" fontFamily="Plus Jakarta Sans, sans-serif" fill="#212529" fontWeight="700">
            100% Satu Sehat &amp; Bea Cukai
          </text>
        </svg>
      );

    case 'multi-sector-erp':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="300" fill="#FFFFFF" />
          <rect x="0" y="0" width="160" height="300" fill="#F0F9FF" />
          <rect x="320" y="0" width="160" height="300" fill="#F8FBFE" />
          {[0, 1, 2, 3].map((i) => (
            <rect
              key={i}
              x={48 + i * 96}
              y="84"
              width="76"
              height="54"
              rx="8"
              fill={i % 2 === 0 ? '#033E6B' : '#026AA7'}
            />
          ))}
          {[0, 1, 2].map((i) => (
            <rect
              key={i}
              x={48 + i * 96}
              y="152"
              width="76"
              height="54"
              rx="8"
              fill={i === 1 ? '#38BDF8' : '#0284C7'}
            />
          ))}
          <rect x="336" y="152" width="76" height="54" rx="8" fill="#033E6B" stroke="#7DD3FC" strokeWidth="2" />
          <text x="357" y="185" fontSize="16" fontFamily="Plus Jakarta Sans, sans-serif" fill="#FFFFFF" fontWeight="800">
            +1
          </text>
          <text x="48" y="242" fontSize="11" fontFamily="Inter, sans-serif" fill="#0369A1" fontWeight="600">
            7 Implementations + 1 Rescue · 150+ Concurrent Operators
          </text>
        </svg>
      );

    case 'super-app':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="300" fill="#F0F9FF" />
          <path d="M0 300 A180 180 0 0 1 180 120 V300 Z" fill="#026AA7" fillOpacity="0.1" />
          <circle cx="294" cy="148" r="96" stroke="#7DD3FC" strokeWidth="1.5" strokeDasharray="5 5" fill="#FFFFFF" />
          <circle cx="294" cy="148" r="56" fill="#033E6B" />
          <circle cx="294" cy="148" r="26" fill="#0284C7" />
          <circle cx="294" cy="148" r="10" fill="#E0F2FE" />
          <circle cx="294" cy="52" r="9" fill="#0284C7" />
          <circle cx="376" cy="98" r="9" fill="#38BDF8" />
          <circle cx="376" cy="198" r="9" fill="#033E6B" />
          <circle cx="294" cy="244" r="9" fill="#026AA7" />
          <circle cx="212" cy="198" r="9" fill="#7DD3FC" />
          <circle cx="212" cy="98" r="9" fill="#0284C7" />
          <rect x="28" y="190" width="162" height="76" rx="10" fill="#FFFFFF" stroke="#BAE6FD" />
          <text x="42" y="213" fontSize="10" fontFamily="Inter, sans-serif" fill="#0369A1" fontWeight="600">
            8+ Brands Unified
          </text>
          <text x="42" y="236" fontSize="17" fontFamily="Plus Jakarta Sans, sans-serif" fill="#212529" fontWeight="800">
            60K–150K
          </text>
          <text x="42" y="254" fontSize="10" fontFamily="Inter, sans-serif" fill="#026AA7" fontWeight="600">
            +35% Cross-Selling Lift
          </text>
        </svg>
      );

    case 'holding-finance':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="300" fill="#F8FBFE" />
          <path d="M0 0 H200 V200 A200 200 0 0 1 0 0 Z" fill="#E0F2FE" fillOpacity="0.65" />
          <rect x="64" y="182" width="44" height="72" rx="6" fill="#BAE6FD" />
          <rect x="122" y="146" width="44" height="108" rx="6" fill="#38BDF8" />
          <rect x="180" y="114" width="44" height="140" rx="6" fill="#0284C7" />
          <rect x="238" y="84" width="44" height="170" rx="6" fill="#033E6B" />
          <rect x="304" y="96" width="144" height="120" rx="12" fill="#FFFFFF" stroke="#BAE6FD" />
          <text x="320" y="124" fontSize="10" fontFamily="Inter, sans-serif" fill="#0369A1" fontWeight="600">
            Holding Close
          </text>
          <text x="320" y="158" fontSize="26" fontFamily="Plus Jakarta Sans, sans-serif" fill="#212529" fontWeight="800">
            -48%
          </text>
          <text x="320" y="180" fontSize="11" fontFamily="Inter, sans-serif" fill="#495057">
            Faster Consolidation
          </text>
          <text x="320" y="199" fontSize="10" fontFamily="Inter, sans-serif" fill="#026AA7" fontWeight="600">
            Oracle Apex · Odoo
          </text>
        </svg>
      );

    case 'barcode-wms':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="300" fill="#FFFFFF" />
          <rect x="260" y="0" width="220" height="300" fill="#F0F9FF" />
          {[40, 52, 60, 74, 82, 92, 108, 118, 134, 144, 160, 174, 184, 198, 212].map(
            (x, idx) => (
              <rect
                key={x}
                x={x}
                y="88"
                width={idx % 3 === 0 ? 7 : 3}
                height="112"
                rx="1"
                fill={idx % 5 === 0 ? '#0284C7' : '#033E6B'}
              />
            )
          )}
          <line x1="28" y1="144" x2="232" y2="144" stroke="#38BDF8" strokeWidth="3" />
          <circle cx="370" cy="148" r="64" fill="#FFFFFF" stroke="#0284C7" strokeWidth="8" />
          <text x="327" y="146" fontSize="16" fontFamily="Plus Jakarta Sans, sans-serif" fill="#212529" fontWeight="800">
            Real-Time
          </text>
          <text x="331" y="168" fontSize="10" fontFamily="Inter, sans-serif" fill="#0369A1" fontWeight="600">
            Stock Control
          </text>
        </svg>
      );

    case 'fleet-ops':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="300" fill="#F8FBFE" />
          <path d="M56 192 C150 88, 270 226, 412 100" stroke="#0284C7" strokeWidth="3.5" fill="none" strokeDasharray="8 6" />
          <circle cx="56" cy="192" r="14" fill="#033E6B" />
          <circle cx="216" cy="156" r="18" fill="#026AA7" />
          <circle cx="216" cy="156" r="7" fill="#BAE6FD" />
          <circle cx="412" cy="100" r="14" fill="#38BDF8" />
          <rect x="44" y="224" width="392" height="44" rx="10" fill="#FFFFFF" stroke="#BAE6FD" />
          <text x="68" y="250" fontSize="11" fontFamily="Inter, sans-serif" fill="#0369A1" fontWeight="600">
            Dispatch → Live Telemetry → Maintenance → Cost / KM
          </text>
        </svg>
      );

    case 'higher-ed-erp':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="300" fill="#FFFFFF" />
          <path d="M0 300 V150 A150 150 0 0 1 150 300 Z" fill="#E0F2FE" />
          <rect x="70" y="94" width="340" height="132" rx="12" fill="#F8FBFE" stroke="#BAE6FD" />
          <rect x="92" y="122" width="88" height="76" rx="8" fill="#033E6B" />
          <rect x="196" y="122" width="88" height="76" rx="8" fill="#026AA7" />
          <rect x="300" y="122" width="88" height="76" rx="8" fill="#0284C7" />
          <text x="114" y="164" fontSize="12" fontFamily="Inter, sans-serif" fill="#FFFFFF" fontWeight="600">
            Tuition
          </text>
          <text x="218" y="164" fontSize="12" fontFamily="Inter, sans-serif" fill="#FFFFFF" fontWeight="600">
            Budget
          </text>
          <text x="331" y="164" fontSize="12" fontFamily="Inter, sans-serif" fill="#E0F2FE" fontWeight="600">
            ITIL
          </text>
        </svg>
      );

    case 'omnichannel-retail':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="300" fill="#F8FBFE" />
          <circle cx="390" cy="250" r="110" fill="#E0F2FE" />
          <rect x="44" y="80" width="122" height="36" rx="8" fill="#FFFFFF" stroke="#BAE6FD" />
          <text x="64" y="102" fontSize="11" fontFamily="Inter, sans-serif" fill="#212529" fontWeight="600">
            POS Outlet
          </text>
          <rect x="44" y="132" width="122" height="36" rx="8" fill="#FFFFFF" stroke="#BAE6FD" />
          <text x="64" y="154" fontSize="11" fontFamily="Inter, sans-serif" fill="#212529" fontWeight="600">
            Marketplace
          </text>
          <rect x="44" y="184" width="122" height="36" rx="8" fill="#FFFFFF" stroke="#BAE6FD" />
          <text x="64" y="206" fontSize="11" fontFamily="Inter, sans-serif" fill="#212529" fontWeight="600">
            WhatsApp
          </text>

          <path d="M166 98 L244 150 M166 150 L244 150 M166 202 L244 150" stroke="#0284C7" strokeWidth="2" />
          <rect x="244" y="96" width="192" height="108" rx="12" fill="#033E6B" />
          <text x="266" y="129" fontSize="10" fontFamily="Inter, sans-serif" fill="#7DD3FC" fontWeight="600">
            Architecture Blueprint
          </text>
          <text x="266" y="160" fontSize="20" fontFamily="Plus Jakarta Sans, sans-serif" fill="#FFFFFF" fontWeight="800">
            Sync &amp; QR Flow
          </text>
          <text x="266" y="182" fontSize="10" fontFamily="Inter, sans-serif" fill="#BAE6FD" fontWeight="500">
            Skincare · Multi-Branch Laundry
          </text>
        </svg>
      );

    case 'grocery-blueprint':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="300" fill="#F0F9FF" />
          <rect x="32" y="92" width="126" height="118" rx="10" fill="#033E6B" />
          <text x="48" y="124" fontSize="10" fontFamily="Inter, sans-serif" fill="#7DD3FC" fontWeight="600">
            1 Carton
          </text>
          <text x="48" y="152" fontSize="18" fontFamily="Plus Jakarta Sans, sans-serif" fill="#FFFFFF" fontWeight="800">
            12 Packs
          </text>
          <text x="48" y="176" fontSize="11" fontFamily="Inter, sans-serif" fill="#BAE6FD" fontWeight="500">
            = 144 Units
          </text>

          <rect x="176" y="92" width="272" height="118" rx="10" fill="#FFFFFF" stroke="#BAE6FD" />
          <text x="196" y="124" fontSize="10" fontFamily="Inter, sans-serif" fill="#0369A1" fontWeight="600">
            Competitive Matrix · 2027 Spec
          </text>
          <text x="196" y="152" fontSize="14" fontFamily="Plus Jakarta Sans, sans-serif" fill="#212529" fontWeight="700">
            Odoo · Accurate · Local POS
          </text>
          <text x="196" y="178" fontSize="11" fontFamily="Inter, sans-serif" fill="#495057" fontWeight="500">
            FEFO Expiry · Blind Shift Close
          </text>
        </svg>
      );

    case 'executive-editorial':
    default:
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="300" fill="#F8FBFE" />
          <path d="M480 0 V180 A180 180 0 0 1 300 0 Z" fill="#E0F2FE" />
          <rect x="44" y="84" width="392" height="148" rx="12" fill="#FFFFFF" stroke="#BAE6FD" />
          <rect x="64" y="108" width="124" height="10" rx="5" fill="#0284C7" />
          <rect x="64" y="130" width="268" height="10" rx="5" fill="#033E6B" />
          <rect x="64" y="150" width="212" height="10" rx="5" fill="#BAE6FD" />
          <text x="64" y="198" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif" fill="#212529" fontWeight="700">
            Editorial → Bulletproof BRS → 13K+ LinkedIn
          </text>
          <circle cx="386" cy="158" r="28" fill="#033E6B" />
          <text x="366" y="163" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif" fill="#FFFFFF" fontWeight="800">
            13K+
          </text>
        </svg>
      );
  }
};
