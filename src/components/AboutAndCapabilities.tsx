import React, { useState } from 'react';
import { Award, Briefcase, CheckCircle2, Compass, Cpu, TrendingUp } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

const PILLAR_TONES = [
  {
    bg: 'bg-[#F0F9FF]/75',
    border: 'border-[#BAE6FD]',
    badgeBg: 'bg-[#033E6B]',
  },
  {
    bg: 'bg-[#F8FBFE]',
    border: 'border-[#E5EAF0]',
    badgeBg: 'bg-[#026AA7]',
  },
  {
    bg: 'bg-[#F0F9FF]/55',
    border: 'border-[#BAE6FD]',
    badgeBg: 'bg-[#0284C7]',
  },
];

const COMP_TONES = [
  {
    topBar: 'bg-[#033E6B]',
    iconBg: 'bg-[#E0F2FE] border-[#BAE6FD]',
    iconColor: 'text-[#033E6B]',
    checkColor: 'text-[#026AA7]',
  },
  {
    topBar: 'bg-[#026AA7]',
    iconBg: 'bg-[#E0F2FE] border-[#BAE6FD]',
    iconColor: 'text-[#026AA7]',
    checkColor: 'text-[#0284C7]',
  },
  {
    topBar: 'bg-[#0284C7]',
    iconBg: 'bg-[#F0F9FF] border-[#BAE6FD]',
    iconColor: 'text-[#0284C7]',
    checkColor: 'text-[#0369A1]',
  },
];

export const AboutAndCapabilities: React.FC = () => {
  const { about, competencyMatrix, commercialEdge, profile } = PORTFOLIO_DATA;
  const [imgFailed, setImgFailed] = useState(false);
  const showPhoto = Boolean(profile.portraitUrl) && !imgFailed;

  return (
    <>
      {/* D. "The Unfair Advantage" — Unified 3-Pillar Narrative (About Section) */}
      <section id="about" className="scroll-mt-20 bg-[#FFFFFF] py-20 lg:py-28">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Architectural Pure-White Portrait Card with Ocean Blue Concentric Arcs */}
            <div className="reveal-item lg:col-span-5">
              <div className="relative pb-6">
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#E5EAF0] bg-[#FFFFFF] shadow-[0_12px_32px_rgba(3,62,107,0.06)]">
                  {showPhoto ? (
                    <img
                      src={profile.portraitUrl}
                      alt={`Executive portrait of ${profile.fullName}`}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed(true)}
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    /* Pure White Editorial Portrait Slot with Iconic Ocean Blue Concentric Geometric Arcs */
                    <div className="relative flex h-full w-full flex-col justify-between bg-[#FFFFFF] p-7 text-[#212529]">
                      {/* Upper-Right Concentric Ocean Blue Geometric Arcs */}
                      <svg
                        viewBox="0 0 180 180"
                        className="pointer-events-none absolute right-0 top-0 h-44 w-44"
                        aria-hidden="true"
                      >
                        <path d="M180 0 V150 A150 150 0 0 1 30 0 Z" fill="#E0F2FE" />
                        <path d="M180 0 V108 A108 108 0 0 1 72 0 Z" fill="#7DD3FC" fillOpacity="0.6" />
                        <path d="M180 0 V66 A66 66 0 0 1 114 0 Z" fill="#0284C7" />
                      </svg>

                      {/* Bottom-Left Subtle Ocean Mist Arc */}
                      <svg
                        viewBox="0 0 140 140"
                        className="pointer-events-none absolute bottom-0 left-0 h-32 w-32"
                        aria-hidden="true"
                      >
                        <path d="M0 140 V28 A112 112 0 0 1 112 140 Z" fill="#F0F9FF" />
                        <path d="M0 140 V74 A66 66 0 0 1 66 140 Z" fill="#BAE6FD" fillOpacity="0.65" />
                        <path d="M0 140 V108 A32 32 0 0 1 32 140 Z" fill="#033E6B" />
                      </svg>

                      <div className="relative z-10 flex items-center justify-between text-xs font-medium text-[#6C757D]">
                        <span>Executive Profile</span>
                        <span>Jakarta · ID</span>
                      </div>

                      <div className="relative z-10 my-auto flex flex-col items-center text-center">
                        <div className="flex h-28 w-28 items-center justify-center rounded-full border-4 border-[#FFFFFF] bg-gradient-to-br from-[#033E6B] via-[#026AA7] to-[#0284C7] shadow-[0_10px_28px_rgba(3,62,107,0.18)]">
                          <span className="font-display text-3xl font-extrabold tracking-tight text-[#FFFFFF]">
                            MS
                          </span>
                        </div>
                        <div className="mt-5 font-display text-lg font-bold tracking-[-0.02em] text-[#212529]">
                          {profile.fullName}
                        </div>
                        <div className="mt-1.5 max-w-[28ch] text-xs leading-relaxed text-[#495057]">
                          ERP Project Manager, Solution Architect &amp; Commercial Systems Strategist
                        </div>

                        {/* Unified 3-Tone Ocean Blue Triad */}
                        <div className="mt-5 flex items-center gap-2">
                          <span className="h-2 w-8 rounded-full bg-[#033E6B]" aria-hidden="true" />
                          <span className="h-2 w-8 rounded-full bg-[#0284C7]" aria-hidden="true" />
                          <span className="h-2 w-8 rounded-full bg-[#38BDF8]" aria-hidden="true" />
                        </div>
                      </div>

                      <div className="relative z-10 flex items-center justify-between border-t border-[#E5EAF0] pt-3.5 text-xs font-medium text-[#6C757D]">
                        <span>B.A. Candidate · Comm. (UT)</span>
                        <span className="tabular-nums">5+ Yrs ERP Lead</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Floating Credential Badge */}
                <div className="mt-4 inline-flex items-center gap-3 rounded-xl border border-[#BAE6FD] bg-[#FFFFFF] px-4 py-3 shadow-[0_10px_28px_rgba(3,62,107,0.1)] sm:absolute sm:bottom-0 sm:-right-3 sm:mt-0">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#033E6B] text-[#7DD3FC]">
                    <Award className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div className="leading-tight">
                    <div className="text-[11px] font-medium text-[#0369A1]">
                      Verified Official
                    </div>
                    <div className="mt-0.5 text-xs font-bold text-[#212529]">
                      {profile.portraitBadge}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Narrative + 3 Unified Ocean Blue Pillar Cards */}
            <div className="reveal-item lg:col-span-7">
              <span className="inline-flex items-center rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-3 py-1 text-xs font-semibold text-[#0369A1]">
                {about.eyebrow}
              </span>

              <h2 className="mt-4 font-display text-[1.95rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#212529] sm:text-[2.4rem]">
                {about.headline}
              </h2>

              <p className="mt-5 max-w-[64ch] text-[15px] leading-[1.68] text-[#495057] sm:text-base">
                {about.intro}
              </p>

              {/* 3 Unified Ocean Blue Pillar Cards */}
              <div className="mt-8 space-y-4">
                {about.pillars.map((pillar, idx) => {
                  const s = PILLAR_TONES[idx] ?? PILLAR_TONES[0];
                  return (
                    <div
                      key={pillar.number}
                      className={`rounded-xl border ${s.border} ${s.bg} p-5 transition-all duration-200 hover:border-[#7DD3FC] hover:shadow-sm`}
                    >
                      <div className="flex items-start gap-4">
                        <span
                          className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-xs font-bold tabular-nums text-[#FFFFFF] ${s.badgeBg}`}
                        >
                          {pillar.number}
                        </span>
                        <div>
                          <h3 className="font-display text-base font-bold tracking-[-0.015em] text-[#212529]">
                            {pillar.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-[1.65] text-[#495057]">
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
        className="scroll-mt-20 border-y border-[#E5EAF0] bg-[#F8FBFE] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="reveal-item flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-3 py-1 text-xs font-semibold text-[#0369A1]">
                Core Competencies &amp; Tech Stack
              </span>
              <h2 className="mt-3.5 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#212529] sm:text-[2.45rem]">
                Structured Capability Matrix.
              </h2>
            </div>
            <p className="max-w-[46ch] text-sm leading-[1.65] text-[#495057]">
              End-to-end execution spanning Hybrid Waterfall &amp; Agile governance, enterprise ERP &amp; API architecture, and commercial pre-sales.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {competencyMatrix.map((col, idx) => {
              const style = COMP_TONES[idx] ?? COMP_TONES[0];
              const Icon = idx === 0 ? Compass : idx === 1 ? Cpu : TrendingUp;

              return (
                <article
                  key={col.id}
                  className="reveal-item flex flex-col overflow-hidden rounded-2xl border border-[#E5EAF0] bg-[#FFFFFF] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#BAE6FD] hover:shadow-md"
                >
                  <div className={`h-1.5 w-full ${style.topBar}`} aria-hidden="true" />
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <div className="flex items-center justify-between">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border ${style.iconBg} ${style.iconColor}`}
                      >
                        <Icon className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                      </div>
                      <span className="rounded-md border border-[#BAE6FD] bg-[#F0F9FF] px-2.5 py-1 text-xs font-semibold tabular-nums text-[#0369A1]">
                        Pillar {col.number}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-xl font-bold leading-snug tracking-[-0.02em] text-[#212529]">
                      {col.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#6C757D]">
                      {col.subtitle}
                    </p>

                    <ul className="mt-6 space-y-3 border-t border-[#E5EAF0] pt-5">
                      {col.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm leading-[1.6] text-[#495057]"
                        >
                          <CheckCircle2
                            className={`mt-1 h-4 w-4 shrink-0 ${style.checkColor}`}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Commercial Pre-Sales & Stakeholder Strategy — Executive Differentiator */}
          <div className="reveal-item mt-8 overflow-hidden rounded-2xl border border-[#E5EAF0] bg-[#FFFFFF] shadow-xs">
            <div
              className="h-1.5 w-full bg-gradient-to-r from-[#033E6B] via-[#026AA7] to-[#0284C7]"
              aria-hidden="true"
            />
            <div className="flex flex-col justify-between gap-4 border-b border-[#E5EAF0] bg-[#F8FBFE]/70 px-6 py-5 sm:px-7 md:flex-row md:items-end">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#E0F2FE] text-[#033E6B]">
                  <Briefcase className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-[#0369A1]">
                    {commercialEdge.eyebrow}
                  </span>
                  <h3 className="mt-0.5 font-display text-xl font-bold tracking-[-0.02em] text-[#212529]">
                    {commercialEdge.title}
                  </h3>
                </div>
              </div>
              <p className="max-w-[48ch] text-xs leading-[1.65] text-[#495057] sm:text-[13px]">
                {commercialEdge.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 divide-y divide-[#E5EAF0] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
              {commercialEdge.pillars.map((pillar) => (
                <div key={pillar.title} className="flex flex-col p-6 sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center rounded-md border border-[#BAE6FD] bg-[#F0F9FF] px-2.5 py-1 text-xs font-semibold tabular-nums text-[#0369A1]">
                      {pillar.highlight}
                    </span>
                  </div>
                  <h4 className="mt-3.5 font-display text-[15px] font-bold leading-snug tracking-[-0.015em] text-[#212529]">
                    {pillar.title}
                  </h4>
                  <p className="mt-2 text-[13px] leading-[1.65] text-[#495057]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
