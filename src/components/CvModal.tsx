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
  const { profile, cv, kpis, credentials, speaking, education } = PORTFOLIO_DATA;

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
      className="cv-print-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#033E6B]/50 p-3 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="executive-cv-title"
      onClick={onClose}
    >
      <div
        className="cv-print-root relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#E5EAF0] bg-[#FFFFFF] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Non-Printable Action Bar — Aligned to exact max-w-4xl px-6 sm:px-10 content rhythm */}
        <div className="no-print print:hidden flex flex-wrap items-center justify-between gap-3 border-b border-[#E5EAF0] bg-[#F8FBFE] px-6 py-3.5 sm:px-10">
          <div className="text-xs font-semibold text-[#0369A1]">
            Executive Profile &amp; Career Dossier
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-lg bg-[#033E6B] px-4 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0284C7]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E5EAF0] bg-[#FFFFFF] px-3 text-xs font-medium text-[#212529] transition-colors hover:border-[#0284C7] hover:bg-[#F0F9FF]"
              aria-label="Close Executive CV modal"
            >
              <span className="hidden sm:inline">Close</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Printable A4 Executive Document */}
        <div className="cv-print-scroll flex-1 overflow-y-auto px-6 py-8 sm:px-10 sm:py-10">
          {/* Header */}
          <div className="cv-avoid-break flex flex-col justify-between gap-4 border-b-2 border-[#033E6B] pb-6 sm:flex-row sm:items-end">
            <div>
              <h2
                id="executive-cv-title"
                className="font-display text-2xl font-extrabold tracking-[-0.025em] text-[#212529] sm:text-3xl"
              >
                {profile.fullName}
              </h2>
              <p className="mt-1.5 text-sm font-semibold text-[#026AA7]">
                {profile.roleTitle}
              </p>
            </div>
            <div className="space-y-1 text-xs text-[#495057] sm:text-right">
              <div>{profile.location}</div>
              <div>
                <a
                  href={`mailto:${profile.email}`}
                  className="font-medium text-[#026AA7] hover:underline"
                >
                  {profile.email}
                </a>
              </div>
              <div>
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#026AA7] hover:underline"
                >
                  {profile.linkedinDisplay}
                </a>
              </div>
            </div>
          </div>

          {/* Executive Summary */}
          <section className="cv-avoid-break mt-6">
            <h3 className="text-xs font-bold text-[#0369A1]">
              Executive Profile
            </h3>
            <p className="mt-2 text-sm leading-[1.68] text-[#495057]">
              {cv.executiveSummary}
            </p>
          </section>

          {/* 5 KPI Summary Strip */}
          <section className="cv-avoid-break mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-[#E5EAF0] bg-[#E5EAF0] sm:grid-cols-5">
            {kpis.map((kpi) => (
              <div key={kpi.label} className="bg-[#F8FBFE] p-3">
                <div className="font-display text-base font-bold tabular-nums text-[#212529]">
                  {kpi.value}
                </div>
                <div className="mt-0.5 text-[11px] font-medium leading-tight text-[#6C757D]">
                  {kpi.label}
                </div>
              </div>
            ))}
          </section>

          {/* Experience & Selected Mandates */}
          <section className="mt-8">
            <h3 className="border-b border-[#E5EAF0] pb-2 text-xs font-bold text-[#0369A1]">
              Experience &amp; Selected Mandates
            </h3>

            <div className="mt-5 space-y-6">
              {cv.experience.map((exp) => (
                <div
                  key={`${exp.organization}-${exp.role}`}
                  className="cv-avoid-break"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0">
                      <h4 className="font-display text-sm font-bold text-[#212529]">
                        {exp.role}{' '}
                        <span className="font-medium text-[#495057]">
                          — {exp.organization}
                        </span>
                      </h4>
                    </div>
                    <span className="inline-flex shrink-0 items-center self-start whitespace-nowrap rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-3 py-1 text-xs font-medium text-[#0369A1]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#495057]">
                    {exp.summary}
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {exp.highlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-start gap-2 text-xs leading-relaxed text-[#212529]"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0284C7]"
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
          <section className="cv-avoid-break mt-8 grid grid-cols-1 gap-6 border-t border-[#E5EAF0] pt-6 sm:grid-cols-2">
            <div>
              <h3 className="text-xs font-bold text-[#0369A1]">
                Technical &amp; Product Credentials
              </h3>
              <div className="mt-3 space-y-3">
                {credentials.map((cred) => (
                  <div
                    key={cred.credentialId}
                    className="cv-avoid-break rounded-lg border border-[#E5EAF0] bg-[#F8FBFE] p-3.5"
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#212529]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
                      <span>{cred.title}</span>
                    </div>
                    <div className="mt-1 text-xs tabular-nums text-[#6C757D]">
                      {cred.issuer} · ID: {cred.credentialId}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-bold text-[#0369A1]">
                Executive Strategy &amp; Academic Rigor
              </h3>
              <div className="mt-3 space-y-3">
                {education.map((edu) => (
                  <div key={edu.institution} className="cv-avoid-break">
                    <div className="text-xs font-bold text-[#212529]">
                      {edu.institution}
                    </div>
                    <div className="text-xs font-medium text-[#026AA7]">
                      {edu.programs.join(' · ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Guest Speaking & Workshops */}
          {speaking.length > 0 && (
            <section className="cv-avoid-break mt-7 border-t border-[#E5EAF0] pt-5">
              <h3 className="text-xs font-bold text-[#0369A1]">
                Guest Speaking &amp; Workshops
              </h3>
              <div className="mt-3 space-y-2.5">
                {speaking.map((talk) => (
                  <div
                    key={`${talk.organization}-${talk.date}`}
                    className="rounded-lg border border-[#E5EAF0] bg-[#F8FBFE] p-3.5"
                  >
                    <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between">
                      <div className="text-xs font-bold text-[#212529]">
                        {talk.organization}
                      </div>
                      <span className="inline-flex shrink-0 self-start whitespace-nowrap rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-2.5 py-0.5 text-[11px] font-medium tabular-nums text-[#0369A1]">
                        {talk.date}
                      </span>
                    </div>
                    <div className="mt-1 text-xs font-medium text-[#026AA7]">
                      {talk.role} · {talk.topic}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#495057]">
                      {talk.summary}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Core Competencies */}
          <section className="cv-avoid-break mt-7 border-t border-[#E5EAF0] pt-5">
            <h3 className="text-xs font-bold text-[#0369A1]">
              Core Competencies
            </h3>
            <p className="mt-2.5 text-xs leading-[1.85] text-[#495057]">
              {cv.coreCompetencies.join(' · ')}
            </p>
          </section>

          {/* Non-Printable Bottom Action */}
          <div className="no-print print:hidden mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5EAF0] pt-5">
            <span className="inline-flex items-center rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-3 py-1 text-xs font-medium text-[#0369A1]">
              {profile.availability}
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onContactClick();
              }}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#033E6B] px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#0284C7]"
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
