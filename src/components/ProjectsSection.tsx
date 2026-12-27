import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  CaseStudy,
  CaseStudyCategory,
  PORTFOLIO_DATA,
  PortfolioTier,
} from '../data/portfolioData';
import { CaseVisualBanner } from './ProjectVisuals';

interface ProjectsSectionProps {
  activeCategory: CaseStudyCategory;
  onCategoryChange: (category: CaseStudyCategory) => void;
  onSelectProject: (project: CaseStudy) => void;
}

const TIER_BADGE_STYLE: Record<PortfolioTier, string> = {
  tier1: 'bg-[#E0F2FE] text-[#0369A1] border border-[#BAE6FD]',
  tier2: 'bg-[#CCFBF1] text-[#0F766E] border border-[#99F6E4]',
  tier3: 'bg-[#F1F5F9] text-[#475569] border border-[#CBD5E1]',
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
        {/* Section Header Row */}
        <div className="reveal-item grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-3 py-1 text-xs font-semibold text-[#0369A1]">
              Master Executive Portfolio · 12 Engagements
            </span>
            <h2 className="mt-3 font-display text-[2.45rem] font-extrabold leading-[1.05] tracking-[-0.025em] text-[#212529] sm:text-[3.2rem] lg:text-[3.5rem]">
              Case Studies.
            </h2>
          </div>
          <div className="lg:col-span-6 lg:flex lg:justify-end">
            <p className="max-w-[50ch] text-sm leading-[1.68] text-[#495057] sm:text-[15px]">
              Structured across three transparent tiers—production Enterprise Delivery first, self-initiated Live Lab &amp; Prototypes second, and Architecture Blueprints &amp; Editorial authority third.
            </p>
          </div>
        </div>

        {/* Exactly 4 Clean Odoo-Style Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter case studies by portfolio tier"
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-[#E5EAF0] pb-4"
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
                className={`inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-lg border px-4 py-2 text-xs font-semibold transition-all duration-150 sm:text-[13px] ${
                  isActive
                    ? 'border-[#033E6B] bg-[#033E6B] text-[#FFFFFF] shadow-xs'
                    : 'border-[#E5EAF0] bg-[#F0F9FF] text-[#0369A1] hover:border-[#BAE6FD] hover:bg-[#E0F2FE]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`text-xs font-medium tabular-nums ${
                    isActive ? 'text-[#BAE6FD]' : 'text-[#0284C7]'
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
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E5EAF0] bg-[#FFFFFF] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#7DD3FC] hover:shadow-[0_14px_34px_rgba(3,62,107,0.08)]"
            >
              <button
                type="button"
                onClick={() => onSelectProject(study)}
                className="flex h-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0284C7]"
                aria-label={`Read full case study: ${study.title}`}
              >
                {/* Unified Ocean Blue SVG / Live Embedded Product Banner */}
                <CaseVisualBanner
                  visualPattern={study.visualPattern}
                  indexLabel={study.indexLabel}
                  tier={study.tier}
                />

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    {/* Honest 3-Tier Soft Odoo Pill + Timeline */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-medium leading-tight ${TIER_BADGE_STYLE[study.tier]}`}
                      >
                        {study.badge}
                      </span>
                      <span className="text-xs text-[#6C757D]">
                        {study.timeline}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold leading-snug tracking-[-0.02em] text-[#212529] transition-colors group-hover:text-[#026AA7] sm:text-xl">
                      {study.title}
                    </h3>

                    <p className="mt-2 text-sm leading-[1.65] text-[#495057]">
                      {study.shortSummary}
                    </p>
                  </div>

                  {/* Unified Ocean Blue / Soft Charcoal 3-Metric Strip + Action Footer */}
                  <div className="mt-5">
                    <div className="grid grid-cols-3 gap-3 rounded-lg border border-[#E5EAF0] bg-[#F8FBFE] p-3.5">
                      {study.impactMetrics.map((metric) => (
                        <div key={metric.label} className="min-w-0">
                          <div className="font-display text-sm font-bold leading-tight tabular-nums text-[#026AA7] sm:text-[15px]">
                            {metric.value}
                          </div>
                          <div className="mt-1 text-[11px] leading-snug text-[#6C757D]">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-1">
                      <span className="text-xs font-medium text-[#6C757D]">
                        {study.role}
                      </span>
                      <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#026AA7] transition-colors group-hover:text-[#033E6B]">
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
