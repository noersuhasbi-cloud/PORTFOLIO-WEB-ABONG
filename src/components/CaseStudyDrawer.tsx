import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Info,
  Maximize2,
  Minimize2,
  X,
} from 'lucide-react';
import { CaseStudy, InquiryTopic, PortfolioTier } from '../data/portfolioData';
import { CaseVisualBanner, ProductScreenPreview } from './ProjectVisuals';

interface CaseStudyDrawerProps {
  project: CaseStudy | null;
  allProjects: readonly CaseStudy[];
  onClose: () => void;
  onSelectProject: (project: CaseStudy) => void;
  onInquire: (topic: InquiryTopic) => void;
}

const TIER_BADGE_STYLE: Record<PortfolioTier, string> = {
  tier1: 'bg-[#E0F2FE] text-[#0369A1] border border-[#BAE6FD]',
  tier2: 'bg-[#CCFBF1] text-[#0F766E] border border-[#99F6E4]',
  tier3: 'bg-[#F1F5F9] text-[#475569] border border-[#CBD5E1]',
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

  const section3Heading = project.isBlueprint
    ? 'Designed Capabilities & Target Outcomes'
    : 'Quantified Business Impact';

  return (
    <div
      className="no-print fixed inset-0 z-50 flex justify-end bg-[#033E6B]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-drawer-title"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-[820px] flex-col border-l border-[#E5EAF0] bg-[#FFFFFF] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Drawer Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E5EAF0] bg-[#FFFFFF] px-5 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6C757D]">
            <span className="rounded-md bg-[#E0F2FE] px-2.5 py-0.5 font-semibold tabular-nums text-[#0369A1]">
              {project.indexLabel}
            </span>
            <span className={`rounded-full px-2.5 py-0.5 font-medium ${TIER_BADGE_STYLE[project.tier]}`}>
              {project.badge}
            </span>
            <span className="hidden sm:inline">{project.timeline}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E5EAF0] bg-[#FFFFFF] px-3 text-xs font-medium text-[#212529] transition-colors hover:border-[#0284C7] hover:bg-[#F0F9FF]"
            aria-label="Close case study drawer"
          >
            <span className="hidden sm:inline">Close</span>
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Executive Dossier */}
        <div
          ref={scrollContainerRef}
          className="flex-1 overflow-y-auto px-5 py-7 sm:px-8 sm:py-9"
        >
          <div className="text-xs font-semibold text-[#0369A1]">
            {project.sector}
          </div>

          <h2
            id="case-study-drawer-title"
            className="mt-2 font-display text-2xl font-extrabold leading-[1.15] tracking-[-0.025em] text-[#212529] sm:text-3xl"
          >
            {project.title}
          </h2>

          {/* Role, Organization & Tech Stack */}
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#495057]">
            <span>
              <strong className="font-semibold text-[#212529]">Role:</strong>{' '}
              {project.role}
            </span>
            <span aria-hidden="true" className="text-[#CBD5E1]">
              ·
            </span>
            <span>
              <strong className="font-semibold text-[#212529]">Context:</strong>{' '}
              {project.organization}
            </span>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-[#E5EAF0] bg-[#F8FBFE] px-2.5 py-1 text-xs font-medium text-[#495057]"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Crisp Ocean-Mist Transparency Banner for Simulated Prototypes (GroceMart ERP) */}
          {project.simulatedDatasetNotice && (
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] p-4 text-xs leading-relaxed text-[#033E6B]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0284C7]" aria-hidden="true" />
              <p>{project.simulatedDatasetNotice}</p>
            </div>
          )}

          {/* Visual Showcase Module */}
          <div className="mt-6">
            {project.productPreviews && activePreview ? (
              <div className="overflow-hidden rounded-xl border border-[#E5EAF0] bg-[#F8FBFE]">
                {/* Multi-Tab Switcher Bar + Aligned Zoom Preview Button */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5EAF0] bg-[#FFFFFF] px-3.5 py-2.5">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {project.productPreviews.map((tab) => {
                      const isSelected = tab.id === activePreview.id;
                      return (
                        <button
                          key={tab.id}
                          type="button"
                          onClick={() => setActiveTabId(tab.id)}
                          className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                            isSelected
                              ? 'bg-[#033E6B] text-[#FFFFFF]'
                              : 'bg-[#F0F9FF] text-[#0369A1] hover:bg-[#E0F2FE]'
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
                    className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-lg border border-[#BAE6FD] bg-[#F0F9FF] px-3 py-1.5 text-xs font-semibold text-[#0369A1] transition-colors hover:border-[#0284C7] hover:bg-[#E0F2FE]"
                  >
                    <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Zoom Preview</span>
                  </button>
                </div>

                {/* Browser-Framed Live UI / Screenshot Preview */}
                <div className="p-3.5">
                  <div className="w-full overflow-hidden rounded-lg border border-[#E5EAF0] shadow-sm aspect-[16/9]">
                    <ProductScreenPreview
                      imageUrl={activePreview.imageUrl}
                      replicaType={activePreview.replicaType}
                    />
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#6C757D]">
                    {activePreview.caption}
                  </p>
                </div>
              </div>
            ) : (
              <div className="overflow-hidden rounded-xl border border-[#E5EAF0]">
                <CaseVisualBanner
                  visualPattern={project.visualPattern}
                  indexLabel={project.indexLabel}
                  tier={project.tier}
                />
              </div>
            )}
          </div>

          {/* Structured 4-Section Odoo-Clean Dossier */}
          <div className="mt-9 space-y-8">
            {/* 01 · Problem & Operating Context */}
            <section>
              <div className="flex items-center gap-2.5 border-b border-[#E5EAF0] pb-3">
                <span className="inline-flex h-6 items-center justify-center rounded-md bg-[#E0F2FE] px-2 text-xs font-semibold tabular-nums text-[#0369A1]">
                  01
                </span>
                <h3 className="font-display text-base font-bold text-[#212529]">
                  Problem &amp; Operating Context
                </h3>
              </div>
              <ul className="mt-4 space-y-2.5">
                {project.problemContext.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm leading-[1.68] text-[#495057]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0284C7]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* 02 · Strategic Action & System Architecture */}
            <section>
              <div className="flex items-center gap-2.5 border-b border-[#E5EAF0] pb-3">
                <span className="inline-flex h-6 items-center justify-center rounded-md bg-[#E0F2FE] px-2 text-xs font-semibold tabular-nums text-[#0369A1]">
                  02
                </span>
                <h3 className="font-display text-base font-bold text-[#212529]">
                  Strategic Action &amp; System Architecture
                </h3>
              </div>
              <div className="mt-4 space-y-3.5">
                {project.strategicActions.map((act, idx) => (
                  <div
                    key={act.title}
                    className="rounded-xl border border-[#E5EAF0] bg-[#F8FBFE] p-4"
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-md border border-[#BAE6FD] bg-[#F0F9FF] px-2.5 py-1 text-xs font-medium text-[#0369A1]">
                        {act.phase}
                      </span>
                      <h4 className="font-display text-sm font-bold text-[#212529]">
                        {idx + 1}. {act.title}
                      </h4>
                    </div>
                    <p className="mt-2 text-sm leading-[1.65] text-[#495057]">
                      {act.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 03 · Quantified Business Impact / Designed Capabilities & Target Outcomes */}
            <section>
              <div className="flex items-center gap-2.5 border-b border-[#E5EAF0] pb-3">
                <span className="inline-flex h-6 items-center justify-center rounded-md bg-[#E0F2FE] px-2 text-xs font-semibold tabular-nums text-[#0369A1]">
                  03
                </span>
                <h3 className="font-display text-base font-bold text-[#212529]">
                  {section3Heading}
                </h3>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {project.impactMetrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-[#BAE6FD] bg-[#F0F9FF]/70 p-4"
                  >
                    <div className="font-display text-xl font-extrabold tabular-nums text-[#033E6B]">
                      {metric.value}
                    </div>
                    <div className="mt-1 text-xs font-medium leading-snug text-[#495057]">
                      {metric.label}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Optional Competitive Matrix (GroceMart ERP Prototype & Grocery Blueprint) */}
            {project.competitiveMatrix && (
              <section>
                <div className="flex items-center gap-2.5 border-b border-[#E5EAF0] pb-3">
                  <span className="inline-flex h-6 items-center justify-center rounded-md bg-[#E0F2FE] px-2 text-xs font-semibold text-[#0369A1]">
                    Matrix
                  </span>
                  <h3 className="font-display text-base font-bold text-[#212529]">
                    Competitive Architecture Matrix
                  </h3>
                </div>
                <div className="mt-4 overflow-x-auto rounded-xl border border-[#E5EAF0]">
                  <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#E5EAF0] bg-[#F8FBFE] text-[11px] font-semibold text-[#495057]">
                        <th className="px-3.5 py-2.5">Platform</th>
                        <th className="px-3.5 py-2.5">Multi-UOM</th>
                        <th className="px-3.5 py-2.5">FEFO Expiry</th>
                        <th className="px-3.5 py-2.5">Cashier Control</th>
                        <th className="px-3.5 py-2.5">SME Fit</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5EAF0]">
                      {project.competitiveMatrix.map((row) => {
                        const isBlueprint = row.platform.includes('GroceMart');
                        return (
                          <tr
                            key={row.platform}
                            className={
                              isBlueprint
                                ? 'bg-[#E0F2FE]/60 font-semibold text-[#033E6B]'
                                : 'bg-[#FFFFFF] text-[#495057]'
                            }
                          >
                            <td className="px-3.5 py-2.5 font-bold text-[#212529]">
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
            <section>
              <div className="flex items-center gap-2.5 border-b border-[#E5EAF0] pb-3">
                <span className="inline-flex h-6 items-center justify-center rounded-md bg-[#E0F2FE] px-2 text-xs font-semibold tabular-nums text-[#0369A1]">
                  04
                </span>
                <h3 className="font-display text-base font-bold text-[#212529]">
                  Key Deliverables &amp; Artifacts
                </h3>
              </div>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {project.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-lg border border-[#E5EAF0] bg-[#FFFFFF] px-3.5 py-2.5 text-xs font-medium text-[#212529]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0284C7]"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Executive Mandate CTA Box */}
          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#033E6B] p-5 text-[#FFFFFF]">
            <div>
              <div className="font-display text-sm font-bold text-[#FFFFFF]">
                Solving a similar enterprise or commercial challenge?
              </div>
              <div className="mt-1 text-xs text-[#E0F2FE]">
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
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#FFFFFF] px-4 py-2 text-xs font-semibold text-[#033E6B] transition-colors hover:bg-[#E0F2FE]"
              >
                <span>Discuss Mandate</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Sticky Prev / Next Case Study Footer */}
        <div className="grid grid-cols-2 divide-x divide-[#E5EAF0] border-t border-[#E5EAF0] bg-[#F8FBFE]">
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="flex min-h-[56px] items-center gap-2.5 px-4 py-3 text-left transition-colors hover:bg-[#F0F9FF] sm:px-6"
          >
            <ArrowLeft className="h-4 w-4 shrink-0 text-[#6C757D]" aria-hidden="true" />
            <div className="min-w-0">
              <div className="text-[11px] font-medium text-[#6C757D]">
                Prev · {prevProject.indexLabel}
              </div>
              <div className="truncate text-xs font-semibold text-[#212529]">
                {prevProject.title}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="flex min-h-[56px] items-center justify-end gap-2.5 px-4 py-3 text-right transition-colors hover:bg-[#F0F9FF] sm:px-6"
          >
            <div className="min-w-0">
              <div className="text-[11px] font-medium text-[#6C757D]">
                Next · {nextProject.indexLabel}
              </div>
              <div className="truncate text-xs font-semibold text-[#212529]">
                {nextProject.title}
              </div>
            </div>
            <ArrowRight className="h-4 w-4 shrink-0 text-[#6C757D]" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* High Z-Index Full-Screen Interactive Zoom / Lightbox Overlay */}
      {isLightboxOpen && activePreview && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Zoom preview: ${activePreview.label}`}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#033E6B]/85 p-4 backdrop-blur-sm sm:p-8"
          onClick={(e) => {
            e.stopPropagation();
            setIsLightboxOpen(false);
          }}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-[1100px] flex-col overflow-hidden rounded-2xl border border-white/20 bg-[#FFFFFF] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5EAF0] bg-[#F8FBFE] px-5 py-3.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#212529]">
                <span className="rounded-md bg-[#E0F2FE] px-2 py-0.5 text-[#0369A1]">
                  {project.indexLabel}
                </span>
                <span>{activePreview.label}</span>
              </div>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-[#FFFFFF] px-3 text-xs font-semibold text-[#212529] transition-colors hover:border-[#0284C7] hover:bg-[#F0F9FF] hover:text-[#0369A1]"
              >
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Close (ESC)</span>
              </button>
            </div>
            <div className="flex-1 overflow-auto bg-[#F8FBFE] p-4 sm:p-6">
              {activePreview.imageUrl ? (
                <img
                  src={activePreview.imageUrl}
                  alt={`Expanded screenshot — ${activePreview.label}`}
                  referrerPolicy="no-referrer"
                  className="mx-auto h-auto max-h-[70vh] w-full rounded-xl border border-[#E5EAF0] object-contain shadow-sm"
                />
              ) : (
                <div className="mx-auto aspect-[16/9] w-full max-w-[960px] overflow-hidden rounded-xl border border-[#E5EAF0] shadow-md">
                  <ProductScreenPreview
                    imageUrl={activePreview.imageUrl}
                    replicaType={activePreview.replicaType}
                  />
                </div>
              )}
            </div>
            <div className="border-t border-[#E5EAF0] bg-[#FFFFFF] px-5 py-3 text-xs leading-relaxed text-[#495057]">
              {activePreview.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
