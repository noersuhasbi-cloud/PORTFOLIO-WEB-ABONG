import React from 'react';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  Mic,
  ShieldCheck,
} from 'lucide-react';
import { EditorialArticle, PORTFOLIO_DATA } from '../data/portfolioData';

interface ProcessAndInsightsProps {
  onSelectArticle: (article: EditorialArticle) => void;
}

const STEP_TONES = [
  'border-[#033E6B] bg-[#E0F2FE] text-[#033E6B]',
  'border-[#0369A1] bg-[#E0F2FE] text-[#0369A1]',
  'border-[#0284C7] bg-[#F0F9FF] text-[#0284C7]',
  'border-[#0EA5E9] bg-[#F0F9FF] text-[#026AA7]',
  'border-[#38BDF8] bg-[#FFFFFF] text-[#0369A1]',
];

export const ProcessAndInsights: React.FC<ProcessAndInsightsProps> = ({
  onSelectArticle,
}) => {
  const { methodology, credentials, speaking, education, articles, profile } = PORTFOLIO_DATA;

  return (
    <>
      {/* G. 5-Step Turnaround Methodology (Unified Ocean Blue Horizontal Stepper) */}
      <section
        id="methodology"
        className="scroll-mt-20 border-y border-[#E5EAF0] bg-[#F8FBFE] py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="reveal-item max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-3 py-1 text-xs font-semibold text-[#0369A1]">
              Turnaround Methodology
            </span>
            <h2 className="mt-3.5 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#212529] sm:text-[2.45rem]">
              Turnaround Methodology — 5 Disciplined Phases: From Deadlock to Scale
            </h2>
            <p className="mt-3.5 text-sm leading-[1.68] text-[#495057] sm:text-[15px]">
              A battle-tested delivery sequence engineered to neutralize compliance risk early while protecting daily commercial throughput.
            </p>
          </div>

          <div className="relative mt-14">
            {/* Desktop Connecting Hairline Rail */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 top-[22px] hidden h-px bg-[#BAE6FD] lg:block"
            />

            <ol className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-5 lg:gap-5">
              {methodology.map((step, idx) => (
                <li key={step.number} className="reveal-item relative flex flex-col">
                  <div className="relative z-10 flex items-center gap-3">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 text-xs font-bold tabular-nums ${
                        STEP_TONES[idx] ?? STEP_TONES[0]
                      }`}
                    >
                      {step.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-[#E5EAF0] lg:hidden"
                    />
                  </div>

                  <div className="mt-5 flex-1 rounded-xl border border-[#E5EAF0] bg-[#FFFFFF] p-5 shadow-xs transition-all duration-200 hover:border-[#BAE6FD]">
                    <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[#212529]">
                      {step.title}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-[#026AA7]">
                      {step.subtitle}
                    </p>
                    <p className="mt-2.5 text-[13px] leading-[1.65] text-[#495057]">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* H. Verified Credentials & Academic Foundation */}
      <section id="credentials" className="scroll-mt-20 bg-[#FFFFFF] py-20 lg:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="reveal-item flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-3 py-1 text-xs font-semibold text-[#0369A1]">
                Verified Credentials &amp; Education
              </span>
              <h2 className="mt-3.5 font-display text-3xl font-extrabold tracking-[-0.025em] text-[#212529] sm:text-[2.5rem]">
                Certifications &amp; Strategic Rigor.
              </h2>
            </div>
            <p className="max-w-[46ch] text-sm leading-[1.65] text-[#495057]">
              Official technical ERP &amp; AI certifications anchored by global business strategy coursework and communication science.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Flagship Deep Ocean Navy Official Certifications Card (5 cols) */}
            <div className="reveal-item relative flex h-full flex-col overflow-hidden rounded-2xl bg-[#033E6B] p-6 text-[#FFFFFF] shadow-md sm:p-7 lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-36 w-36"
              >
                <svg viewBox="0 0 140 140" className="h-full w-full">
                  <path d="M140 0 V96 A96 96 0 0 1 44 0 Z" fill="#0284C7" fillOpacity="0.35" />
                  <path d="M140 0 V56 A56 56 0 0 1 84 0 Z" fill="#38BDF8" fillOpacity="0.35" />
                </svg>
              </div>

              <div className="relative z-10 flex h-full flex-1 flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#7DD3FC]">
                      Technical &amp; Product Credentials
                    </span>
                    <ShieldCheck className="h-4 w-4 text-[#7DD3FC]" aria-hidden="true" />
                  </div>

                  <div className="mt-6 divide-y divide-white/15">
                    {credentials.map((cred, idx) => (
                      <div
                        key={cred.credentialId}
                        className={idx === 0 ? 'pb-6' : 'pt-6'}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-display text-lg font-bold leading-snug text-[#FFFFFF]">
                            {cred.title}
                          </h3>
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#38BDF8]/20 px-2.5 py-0.5 text-[11px] font-medium text-[#BAE6FD]">
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            Verified
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-[#E0F2FE]/80">{cred.issuer}</p>
                        <div className="mt-3.5 flex items-center justify-between rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs tabular-nums">
                          <span className="text-[#E0F2FE]/70">Credential ID</span>
                          <span className="font-semibold tracking-wide text-[#7DD3FC]">
                            {cred.credentialId}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-white/15 pt-4 text-xs text-[#E0F2FE]/75">
                  Independently verifiable via Odoo Software Indonesia &amp; Microsoft Credential Registries
                </div>
              </div>
            </div>

            {/* Crisp White / Ocean Mist Academic & Executive Education Bento Card (7 cols) */}
            <div className="reveal-item flex h-full flex-col rounded-2xl border border-[#E5EAF0] bg-[#F8FBFE] p-6 sm:p-7 lg:col-span-7">
              <div className="flex items-center justify-between gap-3 border-b border-[#E5EAF0] pb-4">
                <div>
                  <span className="text-xs font-semibold text-[#0369A1]">
                    Executive Strategy &amp; Academic Rigor
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#212529]">
                    Strategy, Innovation &amp; Communication
                  </h3>
                </div>
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] text-[#033E6B]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-5 grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
                {education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="flex flex-col rounded-xl border border-[#E5EAF0] bg-[#FFFFFF] p-4 shadow-2xs"
                  >
                    <h4 className="font-display text-sm font-bold text-[#212529]">
                      {edu.institution}
                    </h4>
                    <p className="mt-1 text-xs font-semibold text-[#026AA7]">
                      {edu.programs.join(' · ')}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#495057]">
                      {edu.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Guest Speaking & Academic Workshops */}
          {speaking.length > 0 && (
            <div className="reveal-item mt-6 rounded-2xl border border-[#BAE6FD] bg-[#F8FBFE] p-6 shadow-2xs sm:p-7">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#BAE6FD] bg-[#E0F2FE] text-[#033E6B]">
                    <Mic className="h-5 w-5 stroke-[1.75]" aria-hidden="true" />
                  </div>
                  {speaking.map((talk) => (
                    <div key={`${talk.organization}-${talk.date}`}>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold text-[#0369A1]">
                          Guest Speaking &amp; Workshops
                        </span>
                        <span className="text-[#BAE6FD]" aria-hidden="true">·</span>
                        <span className="rounded-full border border-[#BAE6FD] bg-[#FFFFFF] px-2.5 py-0.5 text-[11px] font-semibold tabular-nums text-[#026AA7]">
                          {talk.date}
                        </span>
                      </div>
                      <h3 className="mt-1 font-display text-lg font-bold leading-snug tracking-[-0.02em] text-[#212529]">
                        {talk.organization}
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-[#026AA7]">
                        {talk.role} · {talk.topic}
                      </p>
                      <p className="mt-2 max-w-[70ch] text-sm leading-[1.6] text-[#495057]">
                        {talk.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* I. LinkedIn 13K+ Editorial Insights */}
      <section
        id="insights"
        className="scroll-mt-20 border-t border-[#E5EAF0] bg-[#FFFFFF] pb-20 pt-6 lg:pb-28"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="reveal-item overflow-hidden rounded-2xl border border-[#E5EAF0] bg-[#FFFFFF] shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5EAF0] bg-[#F8FBFE] px-6 py-5 sm:px-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold text-[#0369A1]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>LinkedIn Editorial Desk · {profile.linkedinFollowers} Professional Network</span>
                </div>
                <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-[-0.025em] text-[#212529] sm:text-3xl">
                  Thought Leadership &amp; Field Essays.
                </h2>
              </div>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#033E6B] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0284C7]"
              >
                <span>Follow on LinkedIn ({profile.linkedinFollowers})</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* 3 Clickable Executive Essay Cards */}
            <div className="grid grid-cols-1 divide-y divide-[#E5EAF0] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
              {articles.map((article, idx) => (
                <article
                  key={article.id}
                  className="group flex flex-col justify-between p-6 transition-colors hover:bg-[#F8FBFE] sm:p-7"
                >
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="flex h-full flex-col justify-between text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0284C7]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-2.5 py-0.5 text-xs font-medium text-[#0369A1]">
                          {article.category}
                        </span>
                        <span className="text-xs text-[#6C757D] tabular-nums">
                          0{idx + 1} · {article.readTime}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-bold leading-snug tracking-[-0.02em] text-[#212529] transition-colors group-hover:text-[#026AA7]">
                        {article.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-[1.65] text-[#495057]">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#E5EAF0] pt-4 text-xs font-semibold text-[#026AA7] group-hover:text-[#033E6B]">
                      <span>Read Full Essay</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
