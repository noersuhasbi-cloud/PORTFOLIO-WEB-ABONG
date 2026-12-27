import React, { useState } from 'react';
import {
  CaseVisualPattern,
  MEDIA_ASSETS,
  ProductPreviewTab,
} from '../data/portfolioData';

interface CaseVisualBannerProps {
  visualPattern: CaseVisualPattern;
  indexLabel: string;
  badge?: string;
}

/**
 * Renders either:
 * - High-craft browser/device framed live UI previews for Case 04 (Warkop PD 28) & Case 05 (GroceMart ERP)
 * - Bespoke light-canvas Swiss-Bauhaus modular SVG pattern banners color-coded to each domain for all other cases
 */
export const CaseVisualBanner: React.FC<CaseVisualBannerProps> = ({
  visualPattern,
  indexLabel,
  badge,
}) => {
  if (visualPattern === 'warkop-live') {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl border-b border-[#E2E8F0] bg-[#FEF3C7]/45 p-3.5">
        <div className="flex h-full flex-col overflow-hidden rounded-lg border border-[#E2E8F0] bg-[#FFFDF9] shadow-sm transition-transform duration-300 group-hover:scale-[1.015]">
          <BrowserChrome url="warkoppd28.vercel.app · POS + Storefront" tone="light" />
          <div className="relative flex-1 overflow-hidden">
            <ProductScreenPreview
              imageUrl={MEDIA_ASSETS.warkopWebImg}
              replicaType="warkop-web"
              compact
            />
          </div>
        </div>
        <CornerTags indexLabel={indexLabel} badge={badge} tone="coral" />
      </div>
    );
  }

  if (visualPattern === 'grocemart-live') {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl border-b border-[#E2E8F0] bg-[#062C22] p-3.5">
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
        <CornerTags indexLabel={indexLabel} badge={badge} tone="emerald-dark" />
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-t-xl border-b border-[#E2E8F0] bg-[#FFFFFF]">
      <div className="h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.02]">
        <BauhausDomainPattern pattern={visualPattern} />
      </div>
      <CornerTags
        indexLabel={indexLabel}
        badge={badge}
        tone={
          visualPattern === 'medical-rescue' ||
          visualPattern === 'barcode-wms' ||
          visualPattern === 'higher-ed-erp'
            ? 'teal'
            : visualPattern === 'omnichannel-retail' ||
                visualPattern === 'grocery-blueprint'
              ? 'coral'
              : visualPattern === 'executive-editorial'
                ? 'emerald'
                : 'cobalt'
        }
      />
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
        : 'border-[#E2E8F0] bg-[#F7F9FB]'
    }`}
  >
    <div className="flex items-center gap-1">
      <span className="h-2 w-2 rounded-full bg-[#E63946]/80" />
      <span className="h-2 w-2 rounded-full bg-[#F8C630]/85" />
      <span className="h-2 w-2 rounded-full bg-[#10B981]/80" />
    </div>
    <span
      className={`truncate font-mono text-[9px] ${
        tone === 'emerald' ? 'text-[#A7F3D0]/80' : 'text-[#475569]'
      }`}
    >
      {url}
    </span>
    <span className="w-6" />
  </div>
);

const CornerTags: React.FC<{
  indexLabel: string;
  badge?: string;
  tone: 'cobalt' | 'teal' | 'coral' | 'emerald' | 'emerald-dark';
}> = ({ indexLabel, badge, tone }) => {
  const badgeClasses = {
    cobalt: 'bg-[#EFF6FF] text-[#0B4F8A] border-[#1D6FA5]/25',
    teal: 'bg-[#CCFBF1] text-[#0F766E] border-[#0F766E]/25',
    coral: 'bg-[#FFF1F2] text-[#E63946] border-[#E63946]/25',
    emerald: 'bg-[#DCFCE7] text-[#15803D] border-[#15803D]/25',
    'emerald-dark': 'bg-[#062C22]/90 text-[#34D399] border-[#10B981]/40',
  }[tone];

  return (
    <>
      <div className="pointer-events-none absolute left-3.5 top-3.5 z-10 flex items-center gap-2">
        <span
          className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider ${
            tone === 'emerald-dark'
              ? 'border-[#10B981]/30 bg-[#041F18]/90 text-[#FFFFFF]'
              : 'border-[#E2E8F0] bg-[#FFFFFF]/95 text-[#0F2537]'
          }`}
        >
          {indexLabel}
        </span>
        {badge && (
          <span
            className={`rounded-md border px-2 py-0.5 font-mono text-[9px] font-semibold tracking-[0.08em] uppercase ${badgeClasses}`}
          >
            {badge}
          </span>
        )}
      </div>
      {/* Subtle Bauhaus Coral Corner Tick */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-3.5 top-3.5 z-10 block h-2.5 w-2.5 border-r-2 border-t-2 border-[#E63946]"
      />
    </>
  );
};

/**
 * Interactive Product Screen Renderer used both on Cards (compact) and inside Case Study Drawers / Lightbox.
 * Automatically renders the user's real screenshot if `imageUrl` is populated in portfolioData.ts,
 * and falls back seamlessly to a crisp, high-craft UI replica.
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

const WarkopWebReplica: React.FC<{ compact: boolean }> = ({ compact }) => (
  <div className="flex h-full w-full flex-col justify-between bg-[#FFFDF9] p-3 text-[#0F2537] sm:p-4">
    <div className="flex items-center justify-between border-b border-[#F27438]/20 pb-2">
      <div className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#E63946]" />
        <span className="font-display text-xs font-extrabold tracking-tight text-[#0F2537]">
          WARKOP PD 28
        </span>
      </div>
      <span className="rounded bg-[#FEF3C7] px-1.5 py-0.5 font-mono text-[9px] font-semibold text-[#B45309]">
        OPEN 24H · MAPS 4.9★
      </span>
    </div>

    <div className={`grid grid-cols-12 gap-2.5 ${compact ? 'my-auto py-1.5' : 'my-auto py-3'}`}>
      <div className="col-span-7 flex flex-col justify-between rounded-lg border border-[#F27438]/25 bg-[#FFF7ED] p-2.5">
        <div>
          <span className="font-mono text-[8px] font-bold uppercase tracking-wider text-[#E63946]">
            B2B JUMAT BERKAH CALCULATOR
          </span>
          <div className="mt-1 font-display text-xs font-bold leading-tight text-[#0F2537] sm:text-sm">
            100 Box Paket Indomie + Es Teh
          </div>
        </div>
        <div className="mt-2 flex items-center justify-between border-t border-[#F27438]/20 pt-1.5 font-mono text-[10px]">
          <span className="text-[#475569]">Est. Total</span>
          <span className="font-bold tabular-nums text-[#E63946]">Rp 1.450.000</span>
        </div>
      </div>

      <div className="col-span-5 flex flex-col justify-between rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-2.5">
        <div>
          <span className="font-mono text-[8px] font-semibold uppercase text-[#15803D]">
            SECRET MENU
          </span>
          <div className="mt-1 text-[11px] font-bold text-[#0F2537]">
            Pancong Lumer &amp; Kopi Susu
          </div>
        </div>
        <div className="mt-2 rounded bg-[#15803D] px-2 py-1 text-center font-mono text-[9px] font-semibold text-[#FFFFFF]">
          Order via WhatsApp ↗
        </div>
      </div>
    </div>

    <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-1.5 font-mono text-[9px] text-[#475569]">
      <span>HYPERLOCAL SEO + QR REVIEW LOOP</span>
      <span className="font-semibold text-[#15803D]">LIVE FIELD LAB</span>
    </div>
  </div>
);

const WarkopPosReplica: React.FC<{ compact: boolean }> = ({ compact }) => (
  <div className="flex h-full w-full flex-col justify-between bg-[#F7F9FB] p-3 text-[#0F2537] sm:p-4">
    <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
      <div className="flex items-center gap-2">
        <span className="font-display text-xs font-extrabold">PD 28 POS</span>
        <span className="rounded bg-[#DCFCE7] px-1.5 py-0.5 font-mono text-[8px] font-bold text-[#15803D]">
          OFFLINE-FIRST · 2M SYNC
        </span>
      </div>
      <span className="font-mono text-[9px] font-semibold text-[#0B4F8A]">
        SHIFT #04 · IMMUTABLE
      </span>
    </div>

    <div className={`grid grid-cols-12 gap-2.5 ${compact ? 'my-auto py-1.5' : 'my-auto py-3'}`}>
      <div className="col-span-7 grid grid-cols-2 gap-1.5">
        {[
          { item: 'Indomie Double', price: '14K' },
          { item: 'Kopi Susu 28', price: '12K' },
          { item: 'Roti Bakar', price: '15K' },
          { item: 'Es Teh Jumbo', price: '6K' },
        ].map((sku) => (
          <div
            key={sku.item}
            className="rounded-md border border-[#E2E8F0] bg-[#FFFFFF] p-2"
          >
            <div className="truncate text-[10px] font-semibold text-[#0F2537]">
              {sku.item}
            </div>
            <div className="mt-0.5 font-mono text-[9px] font-bold tabular-nums text-[#F27438]">
              Rp {sku.price}
            </div>
          </div>
        ))}
      </div>

      <div className="col-span-5 flex flex-col justify-between rounded-lg border border-[#0F2537]/15 bg-[#0F2537] p-2.5 text-[#FFFFFF]">
        <div className="font-mono text-[8px] text-[#38BDF8]">LEDGER SPLIT</div>
        <div className="my-1.5 space-y-1 font-mono text-[9px] tabular-nums">
          <div className="flex justify-between">
            <span className="text-white/70">CASH</span>
            <span className="text-[#34D399]">Rp 1.84M</span>
          </div>
          <div className="flex justify-between">
            <span className="text-white/70">KASBON</span>
            <span className="text-[#F8C630]">Rp 185K</span>
          </div>
        </div>
        <div className="rounded bg-[#E63946] py-1 text-center font-mono text-[9px] font-bold text-[#FFFFFF]">
          LOCK SHIFT
        </div>
      </div>
    </div>

    <div className="flex items-center justify-between border-t border-[#E2E8F0] pt-1.5 font-mono text-[9px] text-[#475569]">
      <span>APPEND-ONLY JOURNAL · ZERO LEAKAGE</span>
      <span className="text-[#0F2537]">SYNCED</span>
    </div>
  </div>
);

const GroceMartDashboardReplica: React.FC<{ compact: boolean }> = ({ compact }) => (
  <div className="flex h-full w-full flex-col justify-between bg-[#062C22] p-3 text-[#ECFDF5] sm:p-4">
    <div className="flex items-center justify-between border-b border-[#10B981]/20 pb-2">
      <div className="flex items-center gap-2">
        <span className="flex h-4 w-4 items-center justify-center rounded bg-[#10B981] font-mono text-[9px] font-extrabold text-[#041F18]">
          G
        </span>
        <span className="font-display text-xs font-bold tracking-tight text-[#FFFFFF]">
          GroceMart ERP
        </span>
      </div>
      <span className="rounded border border-[#10B981]/35 bg-[#10B981]/15 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#34D399]">
        6 BRANCHES · BPJPH / BPOM OK
      </span>
    </div>

    {/* 3 Dark Emerald Telemetry Cards */}
    <div className={`grid grid-cols-3 gap-2 ${compact ? 'my-auto py-1.5' : 'my-auto py-3'}`}>
      <div className="rounded-md border border-[#10B981]/25 bg-[#041F18]/85 p-2">
        <div className="font-mono text-[8px] text-[#A7F3D0]/70">DAILY GMV</div>
        <div className="mt-1 font-mono text-xs font-bold tabular-nums text-[#FFFFFF] sm:text-sm">
          Rp 84.2M
        </div>
        <div className="mt-0.5 font-mono text-[8px] text-[#34D399]">+14.8% QRIS</div>
      </div>
      <div className="rounded-md border border-[#10B981]/25 bg-[#041F18]/85 p-2">
        <div className="font-mono text-[8px] text-[#A7F3D0]/70">FEFO ALERTS</div>
        <div className="mt-1 font-mono text-xs font-bold tabular-nums text-[#F8C630] sm:text-sm">
          12 Lots
        </div>
        <div className="mt-0.5 font-mono text-[8px] text-[#FDE68A]">Auto-Markdown</div>
      </div>
      <div className="rounded-md border border-[#10B981]/25 bg-[#041F18]/85 p-2">
        <div className="font-mono text-[8px] text-[#A7F3D0]/70">COA MARGIN</div>
        <div className="mt-1 font-mono text-xs font-bold tabular-nums text-[#34D399] sm:text-sm">
          28.4%
        </div>
        <div className="mt-0.5 font-mono text-[8px] text-[#A7F3D0]/75">Multi-UOM Sync</div>
      </div>
    </div>

    {/* Compact 8-Module Bar */}
    <div className="grid grid-cols-4 gap-1 border-t border-[#10B981]/20 pt-2 font-mono text-[8px] text-[#A7F3D0]">
      <span className="truncate rounded bg-[#10B981]/20 px-1.5 py-0.5 text-center text-[#34D399]">
        POS · QRIS
      </span>
      <span className="truncate rounded bg-white/5 px-1.5 py-0.5 text-center">
        FEFO Stock
      </span>
      <span className="truncate rounded bg-white/5 px-1.5 py-0.5 text-center">
        BPOM / Halal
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
        <span className="rounded bg-[#10B981]/20 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#34D399]">
          v2.4
        </span>
      </div>
      <div className="mt-1 font-mono text-[9px] text-[#A7F3D0]/70">
        Select Branch &amp; Role Scope
      </div>

      <div className="mt-3 space-y-2 font-mono text-[10px]">
        <div className="flex items-center justify-between rounded border border-[#10B981]/30 bg-[#062C22] px-2.5 py-1.5 text-[#FFFFFF]">
          <span>Branch: BSD Organic Hub #01</span>
          <span className="text-[#34D399]">LIVE</span>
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
 * Bespoke Light-Canvas Swiss-Bauhaus Geometric Pattern Headers for Cases 01–03 & 06–12
 */
const BauhausDomainPattern: React.FC<{ pattern: CaseVisualPattern }> = ({
  pattern,
}) => {
  switch (pattern) {
    case 'medical-rescue':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="300" fill="#F7F9FB" />
          <g stroke="#E2E8F0" strokeWidth="1">
            <line x1="120" y1="0" x2="120" y2="300" />
            <line x1="240" y1="0" x2="240" y2="300" />
            <line x1="360" y1="0" x2="360" y2="300" />
            <line x1="0" y1="150" x2="480" y2="150" />
          </g>
          {/* Clinical Teal + Emerald Bauhaus Medical Cross & Timeline Arch */}
          <path d="M240 150 A120 120 0 0 1 480 150 H240 Z" fill="#CCFBF1" />
          <path d="M300 150 A60 60 0 0 1 420 150 H300 Z" fill="#0F766E" />
          <rect x="64" y="106" width="88" height="28" rx="4" fill="#0F766E" />
          <rect x="94" y="76" width="28" height="88" rx="4" fill="#15803D" />
          <circle cx="360" cy="222" r="38" fill="#15803D" />
          <circle cx="360" cy="222" r="18" fill="#FFFFFF" />
          <circle cx="360" cy="222" r="7" fill="#E63946" />
          <rect x="44" y="200" width="224" height="44" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="60" y="218" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#0F766E" fontWeight="700">
            3M AUDIT → 2M REMEDIATION
          </text>
          <text x="60" y="234" fontSize="11" fontFamily="Plus Jakarta Sans, sans-serif" fill="#0F2537" fontWeight="800">
            100% Satu Sehat &amp; Bea Cukai
          </text>
        </svg>
      );

    case 'super-app':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="300" fill="#EFF6FF" />
          <path d="M0 300 A180 180 0 0 1 180 120 V300 Z" fill="#0B4F8A" fillOpacity="0.12" />
          {/* 8+ Brand Orbiting Nodes converging into 1 Super App Core */}
          <circle cx="290" cy="150" r="96" stroke="#1D6FA5" strokeWidth="1.5" strokeDasharray="5 5" fill="#FFFFFF" />
          <circle cx="290" cy="150" r="56" fill="#0F2537" />
          <circle cx="290" cy="150" r="24" fill="#38BDF8" />
          <circle cx="290" cy="150" r="10" fill="#FFFFFF" />
          {/* Orbiting brand dots */}
          <circle cx="290" cy="54" r="10" fill="#E63946" />
          <circle cx="372" cy="100" r="10" fill="#F8C630" />
          <circle cx="372" cy="200" r="10" fill="#15803D" />
          <circle cx="290" cy="246" r="10" fill="#1D6FA5" />
          <circle cx="208" cy="200" r="10" fill="#F27438" />
          <circle cx="208" cy="100" r="10" fill="#0F766E" />
          {/* Metric Plate */}
          <rect x="28" y="196" width="154" height="68" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="42" y="218" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#1D6FA5" fontWeight="700">
            8+ BRANDS UNIFIED
          </text>
          <text x="42" y="240" fontSize="16" fontFamily="Plus Jakarta Sans, sans-serif" fill="#0F2537" fontWeight="800">
            60K–150K
          </text>
          <text x="42" y="254" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#15803D" fontWeight="600">
            +35% CROSS-SELLING
          </text>
        </svg>
      );

    case 'multi-sector-erp':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="300" fill="#FFFFFF" />
          <rect x="0" y="0" width="160" height="300" fill="#EFF6FF" />
          <rect x="320" y="0" width="160" height="300" fill="#F7F9FB" />
          {/* 7+1 Geometric Modular Matrix */}
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={48 + i * 96} y="88" width="76" height="54" rx="6" fill={i % 2 === 0 ? '#0B4F8A' : '#1D6FA5'} />
          ))}
          {[0, 1, 2].map((i) => (
            <rect key={i} x={48 + i * 96} y="156" width="76" height="54" rx="6" fill={i === 1 ? '#38BDF8' : '#0F2537'} />
          ))}
          {/* The "+1" Critical Rescue Block in Signal Coral */}
          <rect x="336" y="156" width="76" height="54" rx="6" fill="#E63946" />
          <text x="355" y="188" fontSize="14" fontFamily="JetBrains Mono, monospace" fill="#FFFFFF" fontWeight="800">
            +1
          </text>
          <text x="48" y="248" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#0B4F8A" fontWeight="700">
            7 IMPLEMENTATIONS + 1 RESCUE · 150+ CONCURRENT OPERATORS
          </text>
        </svg>
      );

    case 'holding-finance':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="300" fill="#F7F9FB" />
          <path d="M0 0 H200 V200 A200 200 0 0 1 0 0 Z" fill="#EFF6FF" />
          {/* Financial Consolidation Bars */}
          <rect x="64" y="182" width="44" height="72" rx="4" fill="#CBD5E1" />
          <rect x="122" y="146" width="44" height="108" rx="4" fill="#38BDF8" />
          <rect x="180" y="114" width="44" height="140" rx="4" fill="#1D6FA5" />
          <rect x="238" y="84" width="44" height="170" rx="4" fill="#0F2537" />
          {/* Callout Card */}
          <rect x="304" y="96" width="144" height="118" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="320" y="122" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#0B4F8A" fontWeight="700">
            HOLDING CLOSE
          </text>
          <text x="320" y="154" fontSize="26" fontFamily="Plus Jakarta Sans, sans-serif" fill="#0F2537" fontWeight="800">
            -48%
          </text>
          <text x="320" y="176" fontSize="10" fontFamily="Inter, sans-serif" fill="#475569">
            Faster Consolidation
          </text>
          <text x="320" y="196" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#15803D" fontWeight="700">
            ORACLE APEX · ODOO
          </text>
        </svg>
      );

    case 'barcode-wms':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="300" fill="#FFFFFF" />
          <rect x="260" y="0" width="220" height="300" fill="#CCFBF1" fillOpacity="0.45" />
          {/* Bauhaus Barcode Lines */}
          {[40, 52, 60, 74, 82, 92, 108, 118, 134, 144, 160, 174, 184, 198, 212].map(
            (x, idx) => (
              <rect
                key={x}
                x={x}
                y="88"
                width={idx % 3 === 0 ? 7 : 3}
                height="112"
                fill={idx % 5 === 0 ? '#0F766E' : '#0F2537'}
              />
            )
          )}
          <line x1="28" y1="144" x2="232" y2="144" stroke="#E63946" strokeWidth="2.5" />
          {/* Accuracy Ring */}
          <circle cx="370" cy="148" r="64" fill="#FFFFFF" stroke="#0F766E" strokeWidth="8" />
          <text x="330" y="148" fontSize="22" fontFamily="Plus Jakarta Sans, sans-serif" fill="#0F2537" fontWeight="800">
            99.2%
          </text>
          <text x="328" y="168" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#0F766E" fontWeight="700">
            WMS ACCURACY
          </text>
        </svg>
      );

    case 'omnichannel-retail':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="300" fill="#FFF1F2" fillOpacity="0.6" />
          <circle cx="390" cy="250" r="110" fill="#F8C630" fillOpacity="0.25" />
          {/* 3 Channels -> 1 Unified Ledger */}
          <rect x="44" y="80" width="116" height="36" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="60" y="102" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#0F2537" fontWeight="700">POS OUTLET</text>
          <rect x="44" y="132" width="116" height="36" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="60" y="154" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#0F2537" fontWeight="700">MARKETPLACE</text>
          <rect x="44" y="184" width="116" height="36" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="60" y="206" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#0F2537" fontWeight="700">WHATSAPP</text>

          <path d="M160 98 L244 150 M160 150 L244 150 M160 202 L244 150" stroke="#E63946" strokeWidth="2" />
          <rect x="244" y="96" width="188" height="108" rx="12" fill="#0F2537" />
          <text x="266" y="132" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#F8C630" fontWeight="700">
            REAL-TIME ALLOCATION
          </text>
          <text x="266" y="164" fontSize="24" fontFamily="Plus Jakarta Sans, sans-serif" fill="#FFFFFF" fontWeight="800">
            0% Oversell
          </text>
          <text x="266" y="184" fontSize="9" fontFamily="JetBrains Mono, monospace" fill="#34D399">
            SKINCARE &amp; LAUNDRY SYNC
          </text>
        </svg>
      );

    case 'fleet-ops':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="300" fill="#F7F9FB" />
          <path d="M56 196 C150 92, 270 230, 412 104" stroke="#1D6FA5" strokeWidth="4" fill="none" strokeDasharray="8 6" />
          <circle cx="56" cy="196" r="14" fill="#0B4F8A" />
          <circle cx="216" cy="158" r="18" fill="#0F2537" />
          <circle cx="216" cy="158" r="7" fill="#38BDF8" />
          <circle cx="412" cy="104" r="14" fill="#15803D" />
          <rect x="44" y="226" width="392" height="42" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="64" y="251" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#0F2537" fontWeight="700">
            DISPATCH → LIVE TELEMETRY → MAINTENANCE → COST / KM
          </text>
        </svg>
      );

    case 'higher-ed-erp':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="300" fill="#FFFFFF" />
          <path d="M0 300 V150 A150 150 0 0 1 150 300 Z" fill="#CCFBF1" />
          <rect x="70" y="96" width="340" height="128" rx="10" fill="#F7F9FB" stroke="#E2E8F0" />
          <rect x="92" y="122" width="88" height="76" rx="6" fill="#0F766E" />
          <rect x="196" y="122" width="88" height="76" rx="6" fill="#1D6FA5" />
          <rect x="300" y="122" width="88" height="76" rx="6" fill="#0F2537" />
          <text x="108" y="164" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#FFFFFF" fontWeight="700">TUITION</text>
          <text x="212" y="164" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#FFFFFF" fontWeight="700">BUDGET</text>
          <text x="322" y="164" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#38BDF8" fontWeight="700">ITIL</text>
        </svg>
      );

    case 'grocery-blueprint':
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="300" fill="#FEF3C7" fillOpacity="0.45" />
          <rect x="32" y="92" width="124" height="118" rx="8" fill="#0F2537" />
          <text x="48" y="126" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#F8C630" fontWeight="700">1 CARTON</text>
          <text x="48" y="152" fontSize="18" fontFamily="Plus Jakarta Sans, sans-serif" fill="#FFFFFF" fontWeight="800">12 Packs</text>
          <text x="48" y="176" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#34D399">= 144 Units</text>

          <rect x="176" y="92" width="272" height="118" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="196" y="124" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#E63946" fontWeight="700">
            COMPETITIVE MATRIX · 2027 SPEC
          </text>
          <text x="196" y="152" fontSize="14" fontFamily="Plus Jakarta Sans, sans-serif" fill="#0F2537" fontWeight="800">
            Odoo · Accurate · Local POS
          </text>
          <text x="196" y="178" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#15803D" fontWeight="600">
            FEFO EXPIRY · BLIND SHIFT CLOSE
          </text>
        </svg>
      );

    case 'executive-editorial':
    default:
      return (
        <svg viewBox="0 0 480 300" className="h-full w-full" aria-hidden="true">
          <rect width="480" height="300" fill="#DCFCE7" fillOpacity="0.45" />
          <path d="M480 0 V180 A180 180 0 0 1 300 0 Z" fill="#15803D" fillOpacity="0.16" />
          <rect x="44" y="86" width="392" height="146" rx="10" fill="#FFFFFF" stroke="#E2E8F0" />
          <rect x="64" y="108" width="124" height="10" rx="5" fill="#15803D" />
          <rect x="64" y="130" width="280" height="10" rx="5" fill="#0F2537" />
          <rect x="64" y="150" width="224" height="10" rx="5" fill="#CBD5E1" />
          <text x="64" y="196" fontSize="13" fontFamily="Plus Jakarta Sans, sans-serif" fill="#0F2537" fontWeight="800">
            IDN Times → Bulletproof BRS → 13K+ LinkedIn
          </text>
          <circle cx="386" cy="158" r="28" fill="#15803D" />
          <text x="366" y="163" fontSize="12" fontFamily="JetBrains Mono, monospace" fill="#FFFFFF" fontWeight="800">
            13K+
          </text>
        </svg>
      );
  }
};
