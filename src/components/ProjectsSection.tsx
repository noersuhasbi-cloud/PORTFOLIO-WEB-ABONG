import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  AccentDomain,
  CaseStudy,
  CaseStudyCategory,
  PORTFOLIO_DATA,
} from '../data/portfolioData';
import { CaseVisualBanner } from './ProjectVisuals';

interface ProjectsSectionProps {
  activeCategory: CaseStudyCategory;
  onCategoryChange: (category: CaseStudyCategory) => void;
  onSelectProject: (project: CaseStudy) => void;
}

const ACCENT_METRIC_COLOR: Record<AccentDomain, string> = {
  cobalt: 'text-[#0B4F8A]',
  teal: 'text-[#0F766E]',
  emerald: 'text-[#15803D]',
  coral: 'text-[#E63946]',
  amber: 'text-[#B45309]',
};

const ACCENT_CATEGORY_STYLE: Record<AccentDomain, string> = {
  cobalt: 'bg-[#EFF6FF] text-[#0B4F8A]',
  teal: 'bg-[#CCFBF1]/70 text-[#0F766E]',
  emerald: 'bg-[#DCFCE7] text-[#15803D]',
  coral: 'bg-[#FFF1F2] text-[#E63946]',
  amber: 'bg-[#FEF3C7] text-[#B45309]',
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  activeCategory,
  onCategoryChange,
  onSelectProject,
}) => {
  const { caseStudies, caseCategories } = PORTFOLIO_DATA;

  const filteredCases =
    activeCategory === 'All'
      ? caseStudies
      : caseStudies.filter((item) => item.categories.includes(activeCategory));

  const getCount = (cat: CaseStudyCategory) =>
    cat === 'All'
      ? caseStudies.length
      : caseStudies.filter((c) => c.categories.includes(cat)).length;

  return (
    <section id="case-studies" className="scroll-mt-20 bg-[#FFFFFF] py-20 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* LYNIQ Oversized Header Row */}
        <div className="reveal-item grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0B4F8A]">
              Master Executive Portfolio · 12 Engagements
            </p>
            <h2 className="mt-2.5 font-display text-[2.6rem] font-extrabold leading-[1.02] tracking-[-0.045em] text-[#0F2537] sm:text-[3.4rem] lg:text-[3.9rem]">
              Case Studies.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:flex lg:justify-end">
            <p className="max-w-[48ch] text-sm leading-[1.7] text-[#475569] sm:text-[15px]">
              12 documented engagements spanning enterprise crisis turnarounds,
              multi-brand Super App ecosystems, live ERP &amp; POS product builds,
              and vertical retail research.
            </p>
          </div>
        </div>

        {/* Interactive Category Filter Tabs with Live Item Counts */}
        <div
          role="tablist"
          aria-label="Filter case studies by domain"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-[#E2E8F0] pb-4"
        >
          {caseCategories.map((category) => {
            const isActive = activeCategory === category;
            const count = getCount(category);

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onCategoryChange(category)}
                className={`inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 sm:text-[13px] ${
                  isActive
                    ? 'bg-[#0F2537] text-[#FFFFFF] shadow-xs'
                    : 'bg-[#F7F9FB] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#0B4F8A]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive ? 'text-[#38BDF8]' : 'text-[#475569]/75'
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* 2-Column Editorial Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
          {filteredCases.map((study) => (
            <article
              key={study.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#FFFFFF] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:shadow-[0_14px_34px_rgba(15,37,55,0.08)]"
            >
              <button
                type="button"
                onClick={() => onSelectProject(study)}
                className="flex h-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D6FA5]"
                aria-label={`Read full case study: ${study.title}`}
              >
                {/* Modular Geometric / Live Product Banner */}
                <CaseVisualBanner
                  visualPattern={study.visualPattern}
                  indexLabel={study.indexLabel}
                  badge={study.badge}
                />

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    {/* Category & Sector Metadata */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold tracking-tight ${ACCENT_CATEGORY_STYLE[study.accent]}`}
                      >
                        {study.categories[0]}
                      </span>
                      <span className="font-mono text-[11px] text-[#475569]">
                        {study.timeline}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold leading-snug tracking-[-0.02em] text-[#0F2537] transition-colors group-hover:text-[#0B4F8A] sm:text-xl">
                      {study.title}
                    </h3>

                    <p className="mt-2 text-sm leading-[1.66] text-[#475569]">
                      {study.shortSummary}
                    </p>
                  </div>

                  {/* Inline Bold KPI Strip + Action Footer */}
                  <div className="mt-5">
                    <div className="grid grid-cols-3 gap-2 rounded-lg border border-[#E2E8F0] bg-[#F7F9FB] p-3">
                      {study.impactMetrics.map((metric) => (
                        <div key={metric.label} className="min-w-0">
                          <div
                            className={`truncate font-mono text-xs font-bold tabular-nums sm:text-[13px] ${ACCENT_METRIC_COLOR[study.accent]}`}
                          >
                            {metric.value}
                          </div>
                          <div className="mt-0.5 truncate text-[10px] text-[#475569]">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex items-center justify-between pt-1">
                      <span className="truncate font-mono text-[11px] text-[#475569]">
                        {study.role}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1.5 font-display text-xs font-bold text-[#0F2537] transition-colors group-hover:text-[#1D6FA5]">
                        <span>Read Full Case Study</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
