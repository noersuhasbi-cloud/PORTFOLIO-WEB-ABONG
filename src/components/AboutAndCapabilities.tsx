import React, { useState } from 'react';
import { Award, CheckCircle2, Compass, Cpu, TrendingUp } from 'lucide-react';
import { AccentDomain, PORTFOLIO_DATA } from '../data/portfolioData';

const PILLAR_STYLES: Record<
  AccentDomain,
  {
    bg: string;
    border: string;
    badgeBg: string;
    badgeText: string;
    topBar: string;
  }
> = {
  cobalt: {
    bg: 'bg-[#EFF6FF]/65',
    border: 'border-[#1D6FA5]/20',
    badgeBg: 'bg-[#0B4F8A]',
    badgeText: 'text-[#FFFFFF]',
    topBar: 'bg-[#1D6FA5]',
  },
  coral: {
    bg: 'bg-[#FFF1F2]/70',
    border: 'border-[#E63946]/20',
    badgeBg: 'bg-[#E63946]',
    badgeText: 'text-[#FFFFFF]',
    topBar: 'bg-gradient-to-r from-[#E63946] to-[#F8C630]',
  },
  emerald: {
    bg: 'bg-[#DCFCE7]/55',
    border: 'border-[#15803D]/20',
    badgeBg: 'bg-[#15803D]',
    badgeText: 'text-[#FFFFFF]',
    topBar: 'bg-[#15803D]',
  },
  teal: {
    bg: 'bg-[#CCFBF1]/50',
    border: 'border-[#0F766E]/20',
    badgeBg: 'bg-[#0F766E]',
    badgeText: 'text-[#FFFFFF]',
    topBar: 'bg-[#0F766E]',
  },
  amber: {
    bg: 'bg-[#FEF3C7]/60',
    border: 'border-[#F27438]/20',
    badgeBg: 'bg-[#F27438]',
    badgeText: 'text-[#FFFFFF]',
    topBar: 'bg-[#F8C630]',
  },
};

const COMP_ACCENT: Record<
  AccentDomain,
  {
    topBar: string;
    iconBg: string;
    iconColor: string;
    checkColor: string;
    numColor: string;
  }
> = {
  cobalt: {
    topBar: 'bg-[#1D6FA5]',
    iconBg: 'bg-[#EFF6FF] border-[#1D6FA5]/20',
    iconColor: 'text-[#0B4F8A]',
    checkColor: 'text-[#1D6FA5]',
    numColor: 'text-[#0B4F8A]',
  },
  teal: {
    topBar: 'bg-[#0F766E]',
    iconBg: 'bg-[#CCFBF1]/70 border-[#0F766E]/20',
    iconColor: 'text-[#0F766E]',
    checkColor: 'text-[#0F766E]',
    numColor: 'text-[#0F766E]',
  },
  coral: {
    topBar: 'bg-gradient-to-r from-[#E63946] via-[#F27438] to-[#F8C630]',
    iconBg: 'bg-[#FFF1F2] border-[#E63946]/20',
    iconColor: 'text-[#E63946]',
    checkColor: 'text-[#F27438]',
    numColor: 'text-[#E63946]',
  },
  emerald: {
    topBar: 'bg-[#15803D]',
    iconBg: 'bg-[#DCFCE7] border-[#15803D]/20',
    iconColor: 'text-[#15803D]',
    checkColor: 'text-[#15803D]',
    numColor: 'text-[#15803D]',
  },
  amber: {
    topBar: 'bg-[#F8C630]',
    iconBg: 'bg-[#FEF3C7] border-[#F27438]/20',
    iconColor: 'text-[#F27438]',
    checkColor: 'text-[#F27438]',
    numColor: 'text-[#F27438]',
  },
};

export const AboutAndCapabilities: React.FC = () => {
  const { about, competencyMatrix, profile } = PORTFOLIO_DATA;
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(profile.portraitUrl) && !imgFailed;

  return (
    <>
      {/* D. "The Unfair Advantage" — Unified 3-Pillar Narrative (About Section) */}
      <section id="about" className="scroll-mt-20 bg-[#FFFFFF] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Minimalist Editorial Portrait Frame with Bauhaus Corner Accents */}
            <div className="reveal-item lg:col-span-5">
              <div className="relative">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#F7F9FB]">
                  {showPhoto ? (
                    <img
                      src={profile.portraitUrl}
                      alt={`Executive portrait of ${profile.fullName}`}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    /* Warm Neutral Swiss-Bauhaus Editorial Portrait Slot */
                    <div className="relative flex h-full w-full flex-col justify-between bg-[#F7F9FB] p-7 text-[#0F2537]">
                      {/* Subtle Bauhaus Corner Geometric Accents in Cobalt, Coral & Emerald */}
                      <svg
                        viewBox="0 0 120 120"
                        className="pointer-events-none absolute right-0 top-0 h-28 w-28"
                        aria-hidden="true"
                      >
                        <path d="M120 0 V60 A60 60 0 0 1 60 0 Z" fill="#1D6FA5" fillOpacity="0.16" />
                        <path d="M120 0 V32 A32 32 0 0 1 88 0 Z" fill="#0B4F8A" />
                        <circle cx="96" cy="48" r="7" fill="#F8C630" />
                      </svg>
                      <svg
                        viewBox="0 0 120 120"
                        className="pointer-events-none absolute bottom-0 left-0 h-28 w-28"
                        aria-hidden="true"
                      >
                        <path d="M0 120 V56 A64 64 0 0 1 64 120 Z" fill="#15803D" fillOpacity="0.16" />
                        <path d="M0 120 V86 A34 34 0 0 1 34 120 Z" fill="#E63946" />
                      </svg>

                      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#475569]">
                        <span>EXECUTIVE PROFILE</span>
                        <span>JAKARTA · ID</span>
                      </div>

                      <div className="relative z-10 my-auto flex flex-col items-center text-center">
                        <div className="flex h-28 w-28 items-center justify-center rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] shadow-sm">
                          <span className="font-display text-3xl font-extrabold tracking-[-0.05em] text-[#0F2537]">
                            MNS
                          </span>
                        </div>
                        <div className="mt-5 font-display text-lg font-bold tracking-[-0.02em] text-[#0F2537]">
                          {profile.fullName}
                        </div>
                        <div className="mt-1.5 max-w-[28ch] text-xs leading-relaxed text-[#475569]">
                          Senior ERP Project Manager, Solution Architect &amp; Commercial Systems Strategist
                        </div>

                        {/* 3-Pillar Geometric Triad */}
                        <div className="mt-5 flex items-center gap-2">
                          <span className="h-2 w-8 rounded-full bg-[#1D6FA5]" aria-hidden="true" />
                          <span className="h-2 w-8 rounded-full bg-[#E63946]" aria-hidden="true" />
                          <span className="h-2 w-8 rounded-full bg-[#15803D]" aria-hidden="true" />
                        </div>
                      </div>

                      <div className="relative z-10 flex items-center justify-between border-t border-[#E2E8F0] pt-3.5 font-mono text-[10px] text-[#475569]">
                        <span>S1 COMMUNICATION (UT)</span>
                        <span>5+ YRS ERP LEAD</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Floating Credential Badge */}
                <div className="mt-4 inline-flex items-center gap-3 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] px-4 py-3 shadow-[0_10px_28px_rgba(15,37,55,0.08)] sm:absolute sm:-bottom-5 sm:-right-4 sm:mt-0">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0F2537] text-[#38BDF8]">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <div className="font-mono text-[10px] font-semibold tracking-[0.1em] uppercase text-[#0F766E]">
                      Verified Official
                    </div>
                    <div className="mt-0.5 text-xs font-bold text-[#0F2537]">
                      {profile.portraitBadge}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Narrative + 3 Color-Coded Pillar Cards */}
            <div className="reveal-item lg:col-span-7">
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0B4F8A]">
                {about.eyebrow}
              </p>

              <h2 className="mt-3.5 font-display text-[1.95rem] font-extrabold leading-[1.14] tracking-[-0.03em] text-[#0F2537] sm:text-[2.45rem]">
                {about.headline}
              </h2>

              <p className="mt-5 max-w-[64ch] text-[15px] leading-[1.72] text-[#475569] sm:text-base">
                {about.intro}
              </p>

              {/* 3 Color-Coded Pillar Cards */}
              <div className="mt-8 space-y-4">
                {about.pillars.map((pillar) => {
                  const s = PILLAR_STYLES[pillar.accent];
                  return (
                    <div
                      key={pillar.number}
                      className={`overflow-hidden rounded-xl border ${s.border} ${s.bg} p-5 transition-all duration-200 hover:shadow-sm`}
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-bold tabular-nums ${s.badgeBg} ${s.badgeText}`}
                        >
                          {pillar.number}
                        </span>
                        <div>
                          <h3 className="font-display text-base font-bold tracking-[-0.015em] text-[#0F2537]">
                            {pillar.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-[1.68] text-[#475569]">
                            {pillar.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* E. Core Competencies & Tech Stack (3-Column Structured Matrix) */}
      <section
        id="capabilities"
        className="scroll-mt-20 border-y border-[#E2E8F0] bg-[#F7F9FB] py-20 lg:py-26"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="reveal-item flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0B4F8A]">
                Core Competencies &amp; Tech Stack
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.035em] text-[#0F2537] sm:text-[2.5rem]">
                Structured Capability Matrix.
              </h2>
            </div>
            <p className="max-w-[46ch] text-sm leading-relaxed text-[#475569]">
              End-to-end execution spanning PMP/Hybrid PMO governance, enterprise ERP &amp; API architecture, and commercial retail growth.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {competencyMatrix.map((col, idx) => {
              const style = COMP_ACCENT[col.accent];
              const Icon = idx === 0 ? Compass : idx === 1 ? Cpu : TrendingUp;

              return (
                <article
                  key={col.id}
                  className="reveal-item flex flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div className={`h-1.5 w-full ${style.topBar}`} aria-hidden="true" />
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${style.iconBg} ${style.iconColor}`}
                      >
                        <Icon className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                      </div>
                      <span
                        className={`font-mono text-xs font-bold tabular-nums ${style.numColor}`}
                      >
                        PILLAR {col.number}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold leading-snug tracking-[-0.02em] text-[#0F2537]">
                      {col.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] font-medium text-[#475569]">
                      {col.subtitle}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-[#E2E8F0] pt-5">
                      {col.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-[1.6] text-[#475569]"
                        >
                          <CheckCircle2
                            className={`mt-1 h-4 w-4 shrink-0 ${style.checkColor}`}
                            aria-hidden="true"
                          />
                          <span className="text-[#0F2537]/90">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
