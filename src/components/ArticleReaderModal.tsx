import React, { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, X } from 'lucide-react';
import { EditorialArticle, PORTFOLIO_DATA } from '../data/portfolioData';

interface ArticleReaderModalProps {
  article: EditorialArticle | null;
  onClose: () => void;
}

export const ArticleReaderModal: React.FC<ArticleReaderModalProps> = ({
  article,
  onClose,
}) => {
  useEffect(() => {
    if (!article) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  const { profile } = PORTFOLIO_DATA;

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#0F2537]/60 p-3 backdrop-blur-[2px] sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-reader-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-[740px] flex-col overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] bg-[#F7F9FB] px-5 py-3.5 sm:px-8">
          <div className="flex items-center gap-2 font-mono text-[11px] text-[#475569]">
            <span className="font-bold text-[#0B4F8A]">{article.category}</span>
            <span aria-hidden="true">·</span>
            <span>{article.readTime}</span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="hidden sm:inline">{article.publishedLabel}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 font-mono text-xs font-medium text-[#0F2537] transition-colors hover:border-[#0F2537]"
            aria-label="Close article reader"
          >
            <span className="hidden sm:inline">ESC</span>
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Essay Content */}
        <article className="flex-1 overflow-y-auto px-6 py-8 sm:px-10 sm:py-10">
          <h2
            id="article-reader-title"
            className="font-display text-2xl font-extrabold leading-[1.18] tracking-[-0.03em] text-[#0F2537] sm:text-3xl"
          >
            {article.title}
          </h2>

          <div className="mt-4 flex items-center gap-2 text-xs text-[#475569]">
            <span className="font-semibold text-[#0F2537]">{profile.fullName}</span>
            <span aria-hidden="true">·</span>
            <span>Senior ERP Project Manager &amp; Solution Architect</span>
          </div>

          {/* Executive Key Takeaways */}
          <div className="mt-7 rounded-xl border border-[#1D6FA5]/20 bg-[#EFF6FF]/65 p-5">
            <div className="font-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[#0B4F8A]">
              Executive Takeaways
            </div>
            <ul className="mt-3 space-y-2.5">
              {article.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-xs leading-[1.68] text-[#0F2537]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#15803D]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Essay Body Prose */}
          <div className="mt-7 space-y-5 text-[15px] leading-[1.78] text-[#0F2537]/90">
            {article.bodyParagraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Bottom LinkedIn CTA */}
          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-6">
            <div>
              <div className="font-display text-sm font-bold text-[#0F2537]">
                Continue the conversation on LinkedIn
              </div>
              <div className="mt-0.5 text-xs text-[#475569]">
                Join {profile.linkedinFollowers} executives, architects, and operators following field notes.
              </div>
            </div>

            <a
              href={article.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[42px] items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#0F2537] px-5 py-2.5 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#1D6FA5]"
            >
              <span>Follow on LinkedIn ({profile.linkedinFollowers})</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </div>
  );
};
