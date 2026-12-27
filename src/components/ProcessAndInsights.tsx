import React from 'react';
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import {
  AccentDomain,
  EditorialArticle,
  PORTFOLIO_DATA,
} from '../data/portfolioData';

interface ProcessAndInsightsProps {
  onSelectArticle: (article: EditorialArticle) => void;
}

const STEP_BADGE_COLORS: Record<AccentDomain, string> = {
  cobalt: 'border-[#1D6FA5] bg-[#EFF6FF] text-[#0B4F8A]',
  coral: 'border-[#E63946] bg-[#FFF1F2] text-[#E63946]',
  teal: 'border-[#0F766E] bg-[#CCFBF1]/70 text-[#0F766E]',
  amber: 'border-[#F27438] bg-[#FEF3C7] text-[#B45309]',
  emerald: 'border-[#15803D] bg-[#DCFCE7] text-[#15803D]',
};

const ARTICLE_ACCENT: Record<AccentDomain, string> = {
  cobalt: 'bg-[#EFF6FF] text-[#0B4F8A]',
  teal: 'bg-[#CCFBF1]/70 text-[#0F766E]',
  coral: 'bg-[#FFF1F2] text-[#E63946]',
  emerald: 'bg-[#DCFCE7] text-[#15803D]',
  amber: 'bg-[#FEF3C7] text-[#B45309]',
};

export const ProcessAndInsights: React.FC<ProcessAndInsightsProps> = ({
  onSelectArticle,
}) => {
  const { methodology, credentials, education, articles, profile } = PORTFOLIO_DATA;

  return (
    <>
      {/* G. 5-Step Turnaround Methodology (Color-Coded Bauhaus Horizontal Stepper) */}
      <section
        id="methodology"
        className="scroll-mt-20 border-y border-[#E2E8F0] bg-[#F7F9FB] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="reveal-item max-w-2xl">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0B4F8A]">
              Turnaround Methodology
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.035em] text-[#0F2537] sm:text-[2.5rem]">
              Five Disciplined Phases From Deadlock to Scale.
            </h2>
            <p className="mt-3.5 text-sm leading-[1.7] text-[#475569] sm:text-[15px]">
              A battle-tested delivery sequence engineered to neutralize compliance risk early while protecting daily commercial throughput.
            </p>
          </div>

          <div className="relative mt-14">
            {/* Desktop Connecting Hairline Rail */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 top-[22px] hidden h-px bg-[#CBD5E1] lg:block"
            />

            <ol className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-5 lg:gap-5">
              {methodology.map((step) => (
                <li key={step.number} className="reveal-item relative flex flex-col">
                  <div className="relative z-10 flex items-center gap-3">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border-2 font-mono text-xs font-extrabold tabular-nums ${STEP_BADGE_COLORS[step.accent]}`}
                    >
                      {step.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-[#E2E8F0] lg:hidden"
                    />
                  </div>

                  <div className="mt-5 flex-1 rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-5 shadow-xs">
                    <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[#0F2537]">
                      {step.title}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] font-semibold text-[#0B4F8A]">
                      {step.subtitle}
                    </p>
                    <p className="mt-2.5 text-[13px] leading-[1.68] text-[#475569]">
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
      <section id="credentials" className="scroll-mt-20 bg-[#FFFFFF] py-20 lg:py-26">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="reveal-item flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0B4F8A]">
                Verified Credentials &amp; Education
              </p>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-[-0.035em] text-[#0F2537] sm:text-[2.6rem]">
                Certifications &amp; Executive Rigor.
              </h2>
            </div>
            <p className="max-w-[46ch] text-sm leading-relaxed text-[#475569]">
              Official technical ERP &amp; AI certifications anchored by global executive strategy programs and communication science.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Dark Midnight Navy Official Certifications Card (5 cols) */}
            <div className="reveal-item relative overflow-hidden rounded-2xl bg-[#0F2537] p-7 text-[#FFFFFF] shadow-md lg:col-span-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-32 w-32"
              >
                <svg viewBox="0 0 120 120" className="h-full w-full">
                  <path d="M120 0 V80 A80 80 0 0 1 40 0 Z" fill="#1D6FA5" fillOpacity="0.28" />
                  <circle cx="96" cy="24" r="10" fill="#38BDF8" fillOpacity="0.6" />
                </svg>
              </div>

              <div className="relative z-10 flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#38BDF8]">
                      Official Certifications
                    </span>
                    <ShieldCheck className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
                  </div>

                  <div className="mt-6 divide-y divide-white/12">
                    {credentials.map((cred, idx) => (
                      <div
                        key={cred.credentialId}
                        className={idx === 0 ? 'pb-6' : 'pt-6'}
                      >
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-display text-lg font-bold leading-snug text-[#FFFFFF]">
                            {cred.title}
                          </h3>
                          <span className="inline-flex shrink-0 items-center gap-1 rounded-md bg-[#10B981]/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#34D399]">
                            <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                            Verified
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-white/70">{cred.issuer}</p>
                        <div className="mt-3.5 flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 font-mono text-[11px] tabular-nums">
                          <span className="text-white/55">CREDENTIAL ID</span>
                          <span className="font-bold tracking-wider text-[#38BDF8]">
                            {cred.credentialId}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4 font-mono text-[11px] text-white/65">
                  Independently verifiable via Odoo S.A. &amp; Microsoft Credential Registries
                </div>
              </div>
            </div>

            {/* Crisp White Academic & Executive Education Bento Card (7 cols) */}
            <div className="reveal-item rounded-2xl border border-[#E2E8F0] bg-[#F7F9FB] p-7 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
                <div>
                  <span className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#0B4F8A]">
                    Academic &amp; Executive Education
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#0F2537]">
                    Strategy, Innovation &amp; Communication
                  </h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] text-[#0F2537]">
                  <GraduationCap className="h-5 w-5" aria-hidden="true" />
                </div>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {education.map((edu) => (
                  <div
                    key={edu.institution}
                    className="rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] p-4 shadow-2xs"
                  >
                    <h4 className="font-display text-sm font-bold text-[#0F2537]">
                      {edu.institution}
                    </h4>
                    <p className="mt-1 font-mono text-[11px] font-semibold text-[#0F766E]">
                      {edu.programs.join(' · ')}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                      {edu.focus}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* I. LinkedIn 13K+ Editorial Insights */}
      <section
        id="insights"
        className="scroll-mt-20 border-t border-[#E2E8F0] bg-[#FFFFFF] pb-20 pt-4 lg:pb-28"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="reveal-item overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] bg-[#F7F9FB] px-6 py-5 sm:px-8">
              <div>
                <div className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#15803D]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>LinkedIn Editorial Desk · {profile.linkedinFollowers} Executive Network</span>
                </div>
                <h2 className="mt-1.5 font-display text-2xl font-extrabold tracking-[-0.03em] text-[#0F2537] sm:text-3xl">
                  Thought Leadership &amp; Field Essays.
                </h2>
              </div>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#0F2537] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1D6FA5]"
              >
                <span>Follow on LinkedIn ({profile.linkedinFollowers})</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* 3 Clickable Executive Essay Cards */}
            <div className="grid grid-cols-1 divide-y divide-[#E2E8F0] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
              {articles.map((article, idx) => (
                <article
                  key={article.id}
                  className="group flex flex-col justify-between p-6 transition-colors hover:bg-[#F7F9FB]/70 sm:p-7"
                >
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="flex h-full flex-col justify-between text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D6FA5]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ${ARTICLE_ACCENT[article.accent]}`}
                        >
                          {article.category}
                        </span>
                        <span className="font-mono text-[11px] text-[#475569]">
                          0{idx + 1} · {article.readTime}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-lg font-bold leading-snug tracking-[-0.02em] text-[#0F2537] transition-colors group-hover:text-[#0B4F8A]">
                        {article.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-[1.68] text-[#475569]">
                        {article.excerpt}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-[#E2E8F0] pt-4 font-mono text-xs font-semibold text-[#0F2537] group-hover:text-[#1D6FA5]">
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
