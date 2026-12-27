/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import {
  CaseStudy,
  CaseStudyCategory,
  EditorialArticle,
  InquiryTopic,
  PORTFOLIO_DATA,
} from './data/portfolioData';
import { useActiveSection, useScrollReveal } from './hooks/useReveal';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { AboutAndCapabilities } from './components/AboutAndCapabilities';
import { ProjectsSection } from './components/ProjectsSection';
import { ProcessAndInsights } from './components/ProcessAndInsights';
import { ContactAndFooter } from './components/ContactAndFooter';
import { CaseStudyDrawer } from './components/CaseStudyDrawer';
import { CvModal } from './components/CvModal';
import { ArticleReaderModal } from './components/ArticleReaderModal';

interface ToastState {
  name: string;
  topic: InquiryTopic;
  mailtoHref: string;
}

export default function App() {
  useScrollReveal();

  const sectionIds = useMemo(
    () => PORTFOLIO_DATA.navigation.map((item) => item.href.replace('#', '')),
    []
  );
  const activeSection = useActiveSection(sectionIds);

  const [activeCategory, setActiveCategory] = useState<CaseStudyCategory>('All');
  const [selectedProject, setSelectedProject] = useState<CaseStudy | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<EditorialArticle | null>(null);
  const [isCvModalOpen, setIsCvModalOpen] = useState(false);
  const [preferredTopic, setPreferredTopic] = useState<InquiryTopic | undefined>(undefined);
  const [toast, setToast] = useState<ToastState | null>(null);

  const scrollToContact = (topic?: InquiryTopic) => {
    if (topic) setPreferredTopic(topic);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => {
        const nameInput = document.getElementById('inquiry-name');
        if (nameInput instanceof HTMLInputElement) {
          nameInput.focus({ preventScroll: true });
        }
      }, 450);
    }
  };

  const handleInquirySubmitted = (summary: ToastState) => {
    setToast(summary);
    window.setTimeout(() => {
      setToast((current) =>
        current && current.mailtoHref === summary.mailtoHref ? null : current
      );
    }, 8000);
  };

  const handleSelectCaseById = (caseId: string) => {
    const found = PORTFOLIO_DATA.caseStudies.find((item) => item.id === caseId);
    if (found) setSelectedProject(found);
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FFFFFF] text-[#212529]">
      {/* A. Sticky Minimalist Header */}
      <Header
        activeSection={activeSection}
        onTalkClick={() => scrollToContact()}
      />

      {/* Main Content Flow */}
      <main className="no-print">
        {/* B & C. Executive Split Hero, Ocean Blue Mosaic, Trust Bar & 5-Block KPI Strip */}
        <HeroSection
          onOpenCv={() => setIsCvModalOpen(true)}
          onSelectCaseById={handleSelectCaseById}
        />

        {/* D & E. "The Unfair Advantage" 3-Pillar Narrative & 3-Column Competency Matrix */}
        <AboutAndCapabilities />

        {/* F. Filterable 12-Case-Study Master Portfolio Gallery */}
        <ProjectsSection
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectProject={setSelectedProject}
        />

        {/* G, H & I. 5-Step Turnaround Methodology, Credentials Bento & LinkedIn Insights */}
        <ProcessAndInsights onSelectArticle={setSelectedArticle} />

        {/* J. Executive Split Contact & Ocean Blue Footer */}
        <ContactAndFooter
          preferredTopic={preferredTopic}
          onInquirySubmitted={handleInquirySubmitted}
          onOpenCv={() => setIsCvModalOpen(true)}
        />
      </main>

      {/* Interactive Case Study Slide-Over Drawer (with Multi-Tab Product Preview & Zoom Lightbox) */}
      <CaseStudyDrawer
        project={selectedProject}
        allProjects={PORTFOLIO_DATA.caseStudies}
        onClose={() => setSelectedProject(null)}
        onSelectProject={setSelectedProject}
        onInquire={(topic) => {
          setSelectedProject(null);
          scrollToContact(topic);
        }}
      />

      {/* Printable Executive Profile & CV Dossier Modal */}
      <CvModal
        isOpen={isCvModalOpen}
        onClose={() => setIsCvModalOpen(false)}
        onContactClick={() => scrollToContact('Full-Time ERP Leadership Role')}
      />

      {/* Inline Editorial Article Reader Modal */}
      <ArticleReaderModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
      />

      {/* Executive Confirmation Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-5 right-5 z-50 w-[calc(100vw-2.5rem)] max-w-md rounded-xl border border-[#38BDF8]/30 bg-[#033E6B] p-4 text-[#FFFFFF] shadow-2xl"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-[#7DD3FC]"
                aria-hidden="true"
              />
              <div>
                <div className="font-display text-sm font-bold text-[#FFFFFF]">
                  Inquiry prepared for {toast.name}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#E0F2FE]">
                  Topic: {toast.topic}. Dispatch directly via your email client or await response from {PORTFOLIO_DATA.profile.email}.
                </p>
                <a
                  href={toast.mailtoHref}
                  className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#7DD3FC] underline-offset-4 hover:text-[#FFFFFF] hover:underline"
                >
                  <span>Open Pre-Filled Email Draft</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setToast(null)}
              className="p-1 text-[#BAE6FD] transition-colors hover:text-[#FFFFFF]"
              aria-label="Dismiss notification"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
