import React, { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ThreeRibbonMark } from './BrandMarks';

interface HeaderProps {
  activeSection: string;
  onTalkClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ activeSection, onTalkClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="no-print sticky top-0 z-40 border-b border-[#E2E8F0] bg-[#FFFFFF]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8 lg:h-[74px] lg:gap-6">
        {/* Left: Custom 3-Ribbon Monogram + SUHASBI® + Subtle Emerald Availability Indicator */}
        <a
          href="#top"
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:rounded"
          aria-label="Mochammad Noer Suhasbi Home"
        >
          <ThreeRibbonMark className="h-7 w-7 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <span className="font-display text-lg font-extrabold tracking-[-0.04em] text-[#0F2537] sm:text-xl">
            {PORTFOLIO_DATA.profile.wordmark}
            <sup className="ml-0.5 text-[10px] font-bold text-[#1D6FA5]">®</sup>
          </span>
          <span
            className="hidden h-4 w-px bg-[#E2E8F0] 2xl:inline-block"
            aria-hidden="true"
          />
          <span className="hidden items-center gap-2 rounded-full border border-[#15803D]/20 bg-[#DCFCE7]/70 px-2.5 py-1 text-[11px] font-medium text-[#15803D] 2xl:inline-flex">
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803D]"
              aria-hidden="true"
            />
            <span>{PORTFOLIO_DATA.profile.availability}</span>
          </span>
        </a>

        {/* Center: Clean Single-Line Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-6"
        >
          {PORTFOLIO_DATA.navigation.map((item) => {
            const id = item.href.replace('#', '');
            const isActive = activeSection === id;
            return (
              <a
                key={item.href}
                href={item.href}
                className={`relative shrink-0 whitespace-nowrap py-1 text-[13px] font-medium transition-colors duration-150 ${
                  isActive
                    ? 'font-semibold text-[#0F2537]'
                    : 'text-[#475569] hover:text-[#0B4F8A]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[2px] origin-left bg-[#1D6FA5] transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Right: Deep Midnight Navy CTA Hovering to Cobalt + Mobile Trigger */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onTalkClick();
            }}
            className="inline-flex h-10 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0F2537] px-4 text-xs font-semibold text-[#FFFFFF] shadow-xs transition-all duration-200 hover:bg-[#1D6FA5] active:scale-[0.98] sm:px-5 sm:text-[13px]"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] text-[#0F2537] transition-colors hover:bg-[#F7F9FB] lg:hidden"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E2E8F0] bg-[#FFFFFF] px-5 py-4 lg:hidden">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#15803D]/20 bg-[#DCFCE7]/70 px-3 py-1 text-[11px] font-medium text-[#15803D]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803D]" aria-hidden="true" />
            <span>{PORTFOLIO_DATA.profile.availability}</span>
          </div>
          <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#E2E8F0]/70">
            {PORTFOLIO_DATA.navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-between text-sm font-medium text-[#0F2537] transition-colors hover:text-[#1D6FA5]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#475569]" aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};
