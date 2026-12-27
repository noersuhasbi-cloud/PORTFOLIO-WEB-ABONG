import React from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { HeroBauhausMosaic } from './BrandMarks';

interface HeroSectionProps {
  onOpenCv: () => void;
  onSelectCaseById: (caseId: string) => void;
}

const KPI_GRADIENT_BARS = [
  'bg-[#033E6B]',
  'bg-[#0369A1]',
  'bg-[#0284C7]',
  'bg-[#0EA5E9]',
  'bg-[#38BDF8]',
];

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenCv,
  onSelectCaseById,
}) => {
  const { hero, trustStrip, kpis } = PORTFOLIO_DATA;

  return (
    <section id="top" className="bg-[#FFFFFF]">
      <div className="mx-auto max-w-[1280px] px-5 pb-14 pt-10 sm:px-8 lg:pb-16 lg:pt-14">
        {/* Executive Split Hero */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Positioning & Actions */}
          <div className="flex flex-col justify-center lg:col-span-6 lg:py-4">
            <div>
              {/* Eyebrow: Clean Inter Semibold Soft Ocean Blue Pill */}
              <div className="inline-flex max-w-full items-start gap-2 rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-3.5 py-1.5 text-left text-xs font-semibold text-[#0369A1] sm:items-center">
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0284C7] sm:mt-0"
                  aria-hidden="true"
                />
                <span>{hero.eyebrow}</span>
              </div>

              {/* Display Headline: Plus Jakarta Sans, Odoo Soft Charcoal + Iconic Ocean Highlight */}
              <h1 className="mt-6 font-display text-[2.25rem] font-extrabold leading-[1.08] tracking-[-0.025em] text-[#212529] sm:text-[3rem] xl:text-[3.45rem]">
                {hero.headlineLeading}
                <span className="relative inline-block text-[#0284C7]">
                  <span className="relative z-10">{hero.headlineHighlight}</span>
                  <span
                    aria-hidden="true"
                    className="absolute bottom-1 left-0 right-0 -z-0 h-2.5 rounded-xs bg-[#BAE6FD]/65 sm:bottom-1.5 sm:h-3"
                  />
                </span>
              </h1>

              {/* Executive Subheadline */}
              <p className="mt-6 max-w-[58ch] text-[15px] leading-[1.68] text-[#495057] sm:text-base">
                {hero.subheadline}
              </p>
            </div>

            {/* CTA Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#case-studies"
                className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-xl bg-[#033E6B] px-6 py-3 text-sm font-semibold text-[#FFFFFF] shadow-sm transition-all duration-200 hover:bg-[#0284C7] active:scale-[0.98]"
              >
                <span>{hero.primaryCta}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={onOpenCv}
                className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-xl border border-[#CBD5E1] bg-[#FFFFFF] px-6 py-3 text-sm font-semibold text-[#212529] transition-all duration-200 hover:border-[#0284C7] hover:bg-[#F0F9FF] hover:text-[#033E6B] active:scale-[0.98]"
              >
                <span>{hero.secondaryCta}</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: Iconic Ocean Blue Modular Geometric Showcase + Unclipped 4 Proof Cards */}
          <div className="lg:col-span-6">
            <div className="flex flex-col gap-3.5 rounded-2xl border border-[#E5EAF0] bg-[#FFFFFF] p-4 shadow-[0_12px_36px_rgba(3,62,107,0.06)]">
              {/* Custom IBM SmartCloud Inspired Ocean Blue Mosaic + Portrait Spotlight */}
              <HeroBauhausMosaic />

              {/* 4 Interactive Executive Proof Cards — Generous Padding, Zero Clipping */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {hero.proofPills.map((pill) => {
                  const isTier2 = pill.accent === 'teal';
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => onSelectCaseById(pill.id)}
                      className="group flex flex-col justify-between gap-2 rounded-xl border border-[#E5EAF0] bg-[#F8FBFE] p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7DD3FC] hover:bg-[#FFFFFF] hover:shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span
                          className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium leading-tight ${
                            isTier2
                              ? 'border-[#99F6E4] bg-[#CCFBF1]/70 text-[#0F766E]'
                              : 'border-[#BAE6FD] bg-[#F0F9FF] text-[#0369A1]'
                          }`}
                        >
                          {pill.title}
                        </span>
                        <ArrowUpRight
                          className="mt-1 h-3.5 w-3.5 shrink-0 text-[#6C757D] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#0284C7]"
                          aria-hidden="true"
                        />
                      </div>
                      <div className="text-[13px] font-medium leading-snug text-[#212529]">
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
        <div className="mt-10 rounded-xl border border-[#E5EAF0] bg-[#F8FBFE] px-5 py-4">
          <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
            <span className="shrink-0 text-xs font-semibold text-[#0369A1]">
              Credentials &amp; Authority
            </span>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs font-medium text-[#495057] lg:justify-end">
              {trustStrip.map((item, idx) => (
                <React.Fragment key={item}>
                  <span className="text-[#212529]">{item}</span>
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

      {/* C. Giant KPI Impact Strip (Unified Ocean Blue Gradient Bar Progression) */}
      <div className="border-y border-[#E5EAF0] bg-[#F8FBFE]">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 divide-y divide-[#E5EAF0] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-5 lg:gap-5 xl:gap-6">
            {kpis.map((kpi, idx) => (
              <div
                key={kpi.label}
                className={`reveal-item relative flex flex-col py-7 sm:px-5 lg:px-0 lg:py-9 ${
                  idx > 0 ? 'lg:border-l lg:border-[#E5EAF0] lg:pl-5 xl:pl-6' : ''
                } ${idx === kpis.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''} ${
                  idx === 1 || idx === 3 ? 'sm:border-l sm:border-[#E5EAF0]' : ''
                } ${idx >= 2 ? 'sm:border-t sm:border-[#E5EAF0] lg:border-t-0' : ''}`}
              >
                <div
                  aria-hidden="true"
                  className={`h-1.5 w-12 rounded-full ${KPI_GRADIENT_BARS[idx] ?? 'bg-[#0284C7]'}`}
                />
                <div className="mt-4 whitespace-nowrap font-display text-[2rem] font-extrabold leading-none tracking-[-0.025em] tabular-nums text-[#212529] lg:text-[1.5rem] xl:text-[1.95rem] 2xl:text-[2.2rem]">
                  {kpi.value}
                </div>
                <div className="mt-2.5 text-sm font-semibold leading-snug text-[#212529]">
                  {kpi.label}
                </div>
                <div className="mt-1 text-xs leading-relaxed text-[#6C757D]">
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
