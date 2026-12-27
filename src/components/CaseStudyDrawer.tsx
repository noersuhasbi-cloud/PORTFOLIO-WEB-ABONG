import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { AccentDomain, CaseStudy, InquiryTopic } from '../data/portfolioData';
import { CaseVisualBanner, ProductScreenPreview } from './ProjectVisuals';

interface CaseStudyDrawerProps {
  project: CaseStudy | null;
  allProjects: readonly CaseStudy[];
  onClose: () => void;
  onSelectProject: (project: CaseStudy) => void;
  onInquire: (topic: InquiryTopic) => void;
}

const ACCENT_TAG: Record<AccentDomain, string> = {
  cobalt: 'bg-[#EFF6FF] text-[#0B4F8A] border-[#1D6FA5]/25',
  teal: 'bg-[#CCFBF1]/80 text-[#0F766E] border-[#0F766E]/25',
  emerald: 'bg-[#DCFCE7] text-[#15803D] border-[#15803D]/25',
  coral: 'bg-[#FFF1F2] text-[#E63946] border-[#E63946]/25',
  amber: 'bg-[#FEF3C7] text-[#B45309] border-[#F27438]/25',
};

const ACCENT_METRIC_BG: Record<AccentDomain, string> = {
  cobalt: 'border-[#1D6FA5]/25 bg-[#EFF6FF]/65 text-[#0B4F8A]',
  teal: 'border-[#0F766E]/25 bg-[#CCFBF1]/45 text-[#0F766E]',
  emerald: 'border-[#15803D]/25 bg-[#DCFCE7]/55 text-[#15803D]',
  coral: 'border-[#E63946]/25 bg-[#FFF1F2]/65 text-[#E63946]',
  amber: 'border-[#F27438]/25 bg-[#FEF3C7]/60 text-[#B45309]',
};

export const CaseStudyDrawer: React.FC<CaseStudyDrawerProps> = ({
  project,
  allProjects,
  onClose,
  onSelectProject,
  onInquire,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeTabId, setActiveTabId] = useState<string>('');
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    if (!project) return;

    setActiveTabId(project.productPreviews?.[0]?.id ?? '');
    setIsLightboxOpen(false);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (isLightboxOpen) {
          setIsLightboxOpen(false);
        } else {
          onClose();
        }
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, isLightboxOpen]);

  if (!project) return null;

  const currentIndex = allProjects.findIndex((p) => p.id === project.id);
  const prevProject =
    allProjects[(currentIndex - 1 + allProjects.length) % allProjects.length];
  const nextProject = allProjects[(currentIndex + 1) % allProjects.length];

  const activePreview =
    project.productPreviews?.find((tab) => tab.id === activeTabId) ??
    project.productPreviews?.[0];

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-[#0F2537]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-drawer-title"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-[820px] flex-col border-l border-[#E2E8F0] bg-[#FFFFFF] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Drawer Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] bg-[#FFFFFF] px-5 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[#475569]">
            <span className="rounded bg-[#0F2537] px-2 py-0.5 font-bold text-[#FFFFFF]">
              {project.indexLabel}
            </span>
            <span>{project.timeline}</span>
            {project.badge && (
              <span
                className={`rounded border px-2 py-0.5 text-[10px] font-semibold ${ACCENT_TAG[project.accent]}`}
              >
                {project.badge}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 font-mono text-xs font-medium text-[#0F2537] transition-colors hover:border-[#0F2537] hover:bg-[#F7F9FB]"
            aria-label="Close case study drawer"
          >
            <span className="hidden sm:inline">ESC</span>
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Executive Dossier */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto px-5 py-7 sm:px-8 sm:py-9"
        >
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B4F8A]">
            {project.sector}
          </div>

          <h2
            id="case-study-drawer-title"
            className="mt-2.5 font-display text-2xl font-extrabold leading-[1.15] tracking-[-0.03em] text-[#0F2537] sm:text-3xl"
          >
            {project.title}
          </h2>

          {/* Role, Organization & Tech Stack */}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#475569]">
            <span>
              <strong className="font-semibold text-[#0F2537]">Role:</strong>{' '}
              {project.role}
            </span>
            <span aria-hidden="true" className="text-[#CBD5E1]">
              |
            </span>
            <span>
              <strong className="font-semibold text-[#0F2537]">Context:</strong>{' '}
              {project.organization}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#E2E8F0] bg-[#F7F9FB] px-2.5 py-1 font-mono text-[10px] font-medium text-[#0F2537]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Visual Showcase Module: Interactive Product Switcher for Case 04 & 05 OR Bauhaus Pattern */}
          <div className="mt-6">
            {project.productPreviews && activePreview ? (
              <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F7F9FB]">
                {/* Multi-Tab Switcher Bar + Lightbox Zoom Button */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.productPreviews.map((tab) => {
                      const isSelected = tab.id === activePreview.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTabId(tab.id)}
                          className={`rounded-lg px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                            isSelected
                              ? 'bg-[#0F2537] text-[#FFFFFF]'
                              : 'bg-[#F7F9FB] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#0B4F8A]'
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(true)}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-2.5 py-1.5 font-mono text-[10px] font-semibold text-[#0F2537] transition-colors hover:border-[#0F2537]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Zoom Preview</span>
                  </button>
                </div>

                {/* Browser-Framed Live UI / Screenshot Preview */}
                <div className="p-3.5">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-lg border border-[#E2E8F0] shadow-sm">
                    <ProductScreenPreview
                      imageUrl={activePreview.imageUrl}
                      replicaType={activePreview.replicaType}
                    />
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#475569]">
                    {activePreview.caption}
                  </p>
                </div>
              </div>
            ) : (
              <div className="overflow-hidden rounded-xl border border-[#E2E8F0]">
                <CaseVisualBanner
                  visualPattern={project.visualPattern}
                  indexLabel={project.indexLabel}
                  badge={project.badge}
                />
              </div>
            )}
          </div>

          {/* 03 Preview: Highlighted Quantified Business Impact Strip */}
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {project.impactMetrics.map((metric) => (
              <div
                key={metric.label}
                className={`rounded-xl border p-4 ${ACCENT_METRIC_BG[project.accent]}`}
              >
                <div className="font-display text-xl font-extrabold tabular-nums">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs font-medium leading-snug text-[#0F2537]/85">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>

          {/* Structured 4-Section Dossier */}
          <div className="mt-9 space-y-8">
            {/* 01 · Problem & Operating Context */}
            <section>
              <div className="font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[#0B4F8A]">
                01 · Problem &amp; Operating Context
              </div>
              <ul className="mt-3.5 space-y-2.5">
                {project.problemContext.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-[1.7] text-[#475569]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E63946]"
                    />
                    <span className="text-[#0F2537]/90">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 02 · Strategic Action & System Architecture */}
            <section className="border-t border-[#E2E8F0] pt-7">
              <div className="font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[#0B4F8A]">
                02 · Strategic Action &amp; System Architecture
              </div>
              <div className="mt-4 space-y-3.5">
                {project.strategicActions.map((act, idx) => (
                  <div
                    key={act.title}
                    className="rounded-xl border border-[#E2E8F0] bg-[#F7F9FB] p-4"
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-[#0F2537] px-2 py-0.5 font-mono text-[10px] font-semibold tabular-nums text-[#38BDF8]">
                        {act.phase}
                      </span>
                      <h3 className="font-display text-sm font-bold text-[#0F2537]">
                        {idx + 1}. {act.title}
                      </h3>
                    </div>
                    <p className="mt-2 text-sm leading-[1.68] text-[#475569]">
                      {act.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Optional Competitive Matrix (Case 11 Indonesian Grocery ERP Blueprint) */}
            {project.competitiveMatrix && (
              <section className="border-t border-[#E2E8F0] pt-7">
                <div className="font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[#0B4F8A]">
                  Competitive Architecture Matrix
                </div>
                <div className="mt-4 overflow-x-auto rounded-xl border border-[#E2E8F0]">
                  <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E2E8F0] bg-[#F7F9FB] font-mono text-[10px] uppercase text-[#475569]">
                        <th className="px-3.5 py-2.5 font-semibold">Platform</th>
                        <th className="px-3.5 py-2.5 font-semibold">Multi-UOM</th>
                        <th className="px-3.5 py-2.5 font-semibold">FEFO Expiry</th>
                        <th className="px-3.5 py-2.5 font-semibold">Cashier Control</th>
                        <th className="px-3.5 py-2.5 font-semibold">SME Fit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E2E8F0]">
                      {project.competitiveMatrix.map((row) => {
                        const isBlueprint = row.platform.includes('GroceMart');
                        return (
                          <tr
                            key={row.platform}
                            className={
                              isBlueprint
                                ? 'bg-[#DCFCE7]/50 font-semibold text-[#0F2537]'
                                : 'bg-[#FFFFFF] text-[#475569]'
                            }
                          >
                            <td className="px-3.5 py-2.5 font-bold text-[#0F2537]">
                              {row.platform}
                            </td>
                            <td className="px-3.5 py-2.5">{row.multiUom}</td>
                            <td className="px-3.5 py-2.5">{row.fefoExpiry}</td>
                            <td className="px-3.5 py-2.5">{row.cashierControl}</td>
                            <td className="px-3.5 py-2.5">{row.smeFit}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* 04 · Key Deliverables & Artifacts */}
            <section className="border-t border-[#E2E8F0] pt-7">
              <div className="font-mono text-[11px] font-bold tracking-[0.12em] uppercase text-[#0B4F8A]">
                03 · Key Deliverables &amp; Artifacts
              </div>
              <ul className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {project.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-medium text-[#0F2537]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Executive Mandate CTA Box */}
          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#0F2537] p-5 text-[#FFFFFF]">
            <div>
              <div className="font-display text-sm font-bold">
                Solving a similar enterprise or commercial challenge?
              </div>
              <div className="mt-1 text-xs text-white/75">
                Discuss turnaround governance, architecture, or advisory availability.
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/25 px-4 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-white/10"
                >
                  <span>{project.liveLabel || 'View Live Demo'}</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
              <button
                type="button"
                onClick={() => onInquire(project.inquiryTopic)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#FFFFFF] px-4 py-2 text-xs font-bold text-[#0F2537] transition-colors hover:bg-[#EFF6FF]"
              >
                <span>Discuss Mandate</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Sticky Prev / Next Case Study Footer */}
        <div className="grid grid-cols-2 divide-x divide-[#E2E8F0] border-t border-[#E2E8F0] bg-[#F7F9FB]">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="flex min-h-[56px] items-center gap-2.5 px-4 py-3 text-left transition-colors hover:bg-[#FFFFFF] sm:px-6"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[#475569]" aria-hidden="true" />
            <div className="min-w-0">
              <div className="font-mono text-[10px] uppercase text-[#475569]">
                Prev · {prevProject.indexLabel}
              </div>
              <div className="truncate text-xs font-semibold text-[#0F2537]">
                {prevProject.title}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="flex min-h-[56px] items-center justify-end gap-2.5 px-4 py-3 text-right transition-colors hover:bg-[#FFFFFF] sm:px-6"
          >
            <div className="min-w-0">
              <div className="font-mono text-[10px] uppercase text-[#475569]">
                Next · {nextProject.indexLabel}
              </div>
              <div className="truncate text-xs font-semibold text-[#0F2537]">
                {nextProject.title}
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#475569]" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Interactive Zoom / Lightbox Overlay for Live Product Previews */}
      {isLightboxOpen && activePreview && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0F2537]/85 p-4 backdrop-blur-sm sm:p-8"
          onClick={(e) => {
            e.stopPropagation();
            setIsLightboxOpen(false);
          }}
        >
          <div
            className="flex w-full max-w-[1040px] flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#FFFFFF] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E2E8F0] px-5 py-3">
              <div className="font-mono text-xs font-bold text-[#0F2537]">
                {project.indexLabel} · {activePreview.label}
              </div>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#E2E8F0] px-3 font-mono text-xs font-semibold text-[#0F2537] hover:bg-[#F7F9FB]"
              >
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Close Zoom</span>
              </button>
            </div>
            <div className="aspect-[16/10] w-full bg-[#F7F9FB]">
              <ProductScreenPreview
                imageUrl={activePreview.imageUrl}
                replicaType={activePreview.replicaType}
              />
            </div>
            <div className="border-t border-[#E2E8F0] bg-[#FFFFFF] px-5 py-3 text-xs text-[#475569]">
              {activePreview.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
