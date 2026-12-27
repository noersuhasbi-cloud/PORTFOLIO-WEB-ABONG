import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { AccentDomain, PORTFOLIO_DATA } from '../data/portfolioData';
import { HeroBauhausMosaic } from './BrandMarks';

interface HeroSectionProps {
  onOpenCv: () => void;
  onSelectCaseById: (caseId: string) => void;
}

const PROOF_ACCENT_STYLES: Record<
  AccentDomain,
  { border: string; dot: string; badgeBg: string; badgeText: string }
> = {
  teal: {
    border: 'hover:border-[#0F766E]/50',
    dot: 'bg-[#0F766E]',
    badgeBg: 'bg-[#CCFBF1]/70',
    badgeText: 'text-[#0F766E]',
  },
  cobalt: {
    border: 'hover:border-[#1D6FA5]/50',
    dot: 'bg-[#1D6FA5]',
    badgeBg: 'bg-[#EFF6FF]',
    badgeText: 'text-[#0B4F8A]',
  },
  emerald: {
    border: 'hover:border-[#15803D]/50',
    dot: 'bg-[#15803D]',
    badgeBg: 'bg-[#DCFCE7]',
    badgeText: 'text-[#15803D]',
  },
  coral: {
    border: 'hover:border-[#E63946]/50',
    dot: 'bg-[#E63946]',
    badgeBg: 'bg-[#FFF1F2]',
    badgeText: 'text-[#E63946]',
  },
  amber: {
    border: 'hover:border-[#F27438]/50',
    dot: 'bg-[#F8C630]',
    badgeBg: 'bg-[#FEF3C7]',
    badgeText: 'text-[#B45309]',
  },
};

const KPI_TOP_BAR: Record<AccentDomain, string> = {
  cobalt: 'bg-[#1D6FA5]',
  emerald: 'bg-[#15803D]',
  coral: 'bg-[#E63946]',
  teal: 'bg-[#0F766E]',
  amber: 'bg-[#F8C630]',
};

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenCv,
  onSelectCaseById,
}) => {
  const { hero, trustStrip, kpis } = PORTFOLIO_DATA;

  return (
    <section id="top" className="bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1280px] px-5 pb-14 pt-10 sm:px-8 lg:pb-18 lg:pt-16">
        {/* Executive Split Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Positioning & Actions */}
          <div className="flex flex-col justify-between lg:col-span-6 xl:col-span-6">
            <div>
              {/* Eyebrow with Cobalt Accent Dot */}
              <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[#0B4F8A]">
                <span
                  className="h-2 w-2 shrink-0 rounded-full bg-[#1D6FA5]"
                  aria-hidden="true"
                />
                <span>{hero.eyebrow}</span>
              </div>

              {/* Oversized Display Headline with Cobalt-to-Teal Accent Underline */}
              <h1 className="mt-5 font-display text-[2.35rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0F2537] sm:text-[3.15rem] xl:text-[3.6rem]">
                {hero.headlineLeading}
                <span className="relative inline-block">
                  <span className="relative z-10">{hero.headlineHighlight}</span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-0 right-0 -z-0 h-2.5 rounded-xs bg-gradient-to-r from-[#38BDF8]/40 via-[#1D6FA5]/25 to-[#0F766E]/35 sm:bottom-1.5 sm:h-3"
                  />
                </span>
              </h1>

              {/* Executive Subheadline */}
              <p className="mt-6 max-w-[58ch] text-[15px] leading-[1.7] text-[#475569] sm:text-base">
                {hero.subheadline}
              </p>
            </div>

            {/* CTA Row */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#case-studies"
                className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-xl bg-[#0F2537] px-6 py-3 text-sm font-semibold text-[#FFFFFF] shadow-sm transition-all duration-200 hover:bg-[#1D6FA5] active:scale-[0.98]"
              >
                <span>{hero.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#0F2537] transition-all duration-200 hover:border-[#0F2537] hover:bg-[#F7F9FB] active:scale-[0.98]"
              >
                <span>{hero.secondaryCta}</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: Swiss-Bauhaus White Card + IBM/Bauhaus Geometric Mosaic + 4 Executive Proof Cards */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-3.5 shadow-[0_12px_36px_rgba(15,37,55,0.06)]">
              {/* Custom IBM SmartCloud + Bauhaus Modular Geometric Mosaic */}
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#FFFFFF]">
                <HeroBauhausMosaic />
              </div>

              {/* 4 Interactive Color-Coded Executive Proof Pills/Cards */}
              <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {hero.proofPills.map((pill) => {
                  const style = PROOF_ACCENT_STYLES[pill.accent];
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => onSelectCaseById(pill.id)}
                      className={`group flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F7F9FB] p-3.5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFFFFF] hover:shadow-sm ${style.border}`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold tracking-tight ${style.badgeBg} ${style.badgeText}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${style.dot}`}
                            aria-hidden="true"
                          />
                          {pill.title}
                        </span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 shrink-0 text-[#475569] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0F2537]"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="mt-2 text-xs font-medium leading-snug text-[#0F2537]">
                        {pill.detail}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Clean White Trust & Credentials Bar Beneath Hero */}
        <div className="mt-10 rounded-xl border border-[#E2E8F0] bg-[#F7F9FB]/75 px-5 py-4">
          <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
            <span className="shrink-0 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#0B4F8A]">
              Credentials &amp; Authority
            </span>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-medium text-[#475569] lg:justify-end">
              {trustStrip.map((item, idx) => (
                <React.Fragment key={item}>
                  <span className="text-[#0F2537]">{item}</span>
                  {idx < trustStrip.length - 1 && (
                    <span aria-hidden="true" className="text-[#CBD5E1]">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* C. Giant KPI Impact Strip (5 Color-Coded Oversized KPI Blocks) */}
      <div className="border-y border-[#E2E8F0] bg-[#F7F9FB]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:divide-x">
            {kpis.map((kpi, idx) => (
              <div
                key={kpi.label}
                className={`reveal-item relative py-7 sm:px-5 lg:py-10 ${
                  idx === 0 ? 'lg:pl-0' : ''
                } ${idx === kpis.length - 1 ? 'lg:pr-0 sm:col-span-2 lg:col-span-1' : ''} ${
                  idx === 1 || idx === 3 ? 'sm:border-l sm:border-[#E2E8F0]' : ''
                } ${idx >= 2 ? 'sm:border-t sm:border-[#E2E8F0] lg:border-t-0' : ''}`}
              >
                <div
                  aria-hidden="true"
                  className={`h-1 w-10 rounded-full ${KPI_TOP_BAR[kpi.accent]}`}
                />
                <div className="mt-4 font-display text-[2.15rem] font-extrabold leading-none tracking-[-0.04em] tabular-nums text-[#0F2537] xl:text-[2.5rem]">
                  {kpi.value}
                </div>
                <div className="mt-2.5 text-sm font-bold text-[#0F2537]">
                  {kpi.label}
                </div>
                <div className="mt-1 text-xs leading-relaxed text-[#475569]">
                  {kpi.sublabel}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
