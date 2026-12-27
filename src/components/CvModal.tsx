import React, { useEffect } from 'react';
import { ArrowUpRight, Printer, ShieldCheck, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
  onContactClick: () => void;
}

export const CvModal: React.FC<CvModalProps> = ({
  isOpen,
  onClose,
  onContactClick,
}) => {
  const { profile, cv, kpis, credentials, education } = PORTFOLIO_DATA;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const handleAfterPrint = () => {
      document.body.classList.remove('printing-cv');
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('afterprint', handleAfterPrint);

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.classList.remove('printing-cv');
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('afterprint', handleAfterPrint);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrintPdf = () => {
    document.body.classList.add('printing-cv');
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2537]/60 p-3 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="executive-cv-title"
      onClick={onClose}
    >
      <div
        className="cv-print-root relative flex max-h-[92vh] w-full max-w-[880px] flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Non-Printable Action Bar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] bg-[#F7F9FB] px-5 py-3.5 sm:px-8">
          <div className="font-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[#0B4F8A]">
            Executive Profile &amp; Career Dossier
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-[#0F2537] px-4 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1D6FA5]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 font-mono text-xs font-medium text-[#0F2537] transition-colors hover:border-[#0F2537]"
              aria-label="Close Executive CV modal"
            >
              <span className="hidden sm:inline">ESC</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable A4 Executive Document */}
        <div className="flex-1 overflow-y-auto px-6 py-8 sm:px-10 sm:py-10">
          {/* Header */}
          <div className="flex flex-col justify-between gap-4 border-b-2 border-[#0F2537] pb-6 sm:flex-row sm:items-end">
            <div>
              <h2
                id="executive-cv-title"
                className="font-display text-2xl font-extrabold tracking-[-0.035em] text-[#0F2537] sm:text-3xl"
              >
                {profile.fullName}
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-[#0B4F8A]">
                {profile.roleTitle}
              </p>
            </div>
            <div className="space-y-1 font-mono text-[11px] text-[#475569] sm:text-right">
              <div>{profile.location}</div>
              <div>{profile.email}</div>
              <div>LinkedIn: {profile.linkedinFollowers} Network</div>
            </div>
          </div>

          {/* Executive Summary */}
          <section className="mt-6">
            <h3 className="font-mono text-[11px] font-bold tracking-[0.14em] uppercase text-[#0B4F8A]">
              Executive Profile
            </h3>
            <p className="mt-2 text-sm leading-[1.72] text-[#0F2537]">
              {cv.executiveSummary}
            </p>
          </section>

          {/* 5 KPI Summary Strip */}
          <section className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#E2E8F0] sm:grid-cols-5">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="bg-[#F7F9FB] p-3">
                <div className="font-mono text-base font-bold tabular-nums text-[#0F2537]">
                  {kpi.value}
                </div>
                <div className="mt-0.5 text-[10px] font-medium leading-tight text-[#475569]">
                  {kpi.label}
                </div>
              </div>
            ))}
          </section>

          {/* Leadership & Experience */}
          <section className="mt-8">
            <h3 className="border-b border-[#E2E8F0] pb-2 font-mono text-[11px] font-bold tracking-[0.14em] uppercase text-[#0B4F8A]">
              Experience &amp; Selected Mandates
            </h3>

            <div className="mt-4 space-y-6">
              {cv.experience.map((exp) => (
                <div key={`${exp.organization}-${exp.role}`}>
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <h4 className="font-display text-sm font-bold text-[#0F2537]">
                      {exp.role}{' '}
                      <span className="font-medium text-[#475569]">
                        — {exp.organization}
                      </span>
                    </h4>
                    <span className="font-mono text-[11px] font-semibold tabular-nums text-[#0F766E]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                    {exp.summary}
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {exp.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#0F2537]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D6FA5]"
                        />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Certifications & Education */}
          <section className="mt-8 grid grid-cols-1 gap-6 border-t border-[#E2E8F0] pt-6 sm:grid-cols-2">
            <div>
              <h3 className="font-mono text-[11px] font-bold tracking-[0.14em] uppercase text-[#0B4F8A]">
                Official Certifications
              </h3>
              <div className="mt-3 space-y-3">
                {credentials.map((cred) => (
                  <div
                    key={cred.credentialId}
                    className="rounded-lg border border-[#E2E8F0] bg-[#F7F9FB] p-3.5"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F2537]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                      <span>{cred.title}</span>
                    </div>
                    <div className="mt-1 font-mono text-[11px] tabular-nums text-[#475569]">
                      {cred.issuer} · ID: {cred.credentialId}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-bold tracking-[0.14em] uppercase text-[#0B4F8A]">
                Academic &amp; Executive Education
              </h3>
              <div className="mt-3 space-y-3">
                {education.map((edu) => (
                  <div key={edu.institution}>
                    <div className="text-xs font-bold text-[#0F2537]">
                      {edu.institution}
                    </div>
                    <div className="text-[11px] font-medium text-[#0F766E]">
                      {edu.programs.join(' · ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Core Competencies */}
          <section className="mt-7 border-t border-[#E2E8F0] pt-5">
            <h3 className="font-mono text-[11px] font-bold tracking-[0.14em] uppercase text-[#0B4F8A]">
              Core Competencies
            </h3>
            <p className="mt-2.5 text-xs leading-[1.85] text-[#0F2537]">
              {cv.coreCompetencies.join(' · ')}
            </p>
          </section>

          {/* Non-Printable Bottom Action */}
          <div className="no-print mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-5">
            <span className="text-xs font-medium text-[#15803D]">
              {profile.availability}
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onContactClick();
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#0F2537] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1D6FA5]"
            >
              <span>Schedule a Conversation</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
