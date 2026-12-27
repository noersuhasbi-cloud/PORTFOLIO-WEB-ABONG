import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import { InquiryTopic, PORTFOLIO_DATA } from '../data/portfolioData';
import { ThreeRibbonMark } from './BrandMarks';

interface ContactAndFooterProps {
  preferredTopic?: InquiryTopic;
  onInquirySubmitted: (summary: {
    name: string;
    topic: InquiryTopic;
    mailtoHref: string;
  }) => void;
  onOpenCv: () => void;
}

export const ContactAndFooter: React.FC<ContactAndFooterProps> = ({
  preferredTopic,
  onInquirySubmitted,
  onOpenCv,
}) => {
  const { contact, profile, navigation } = PORTFOLIO_DATA;

  const [name, setName] = useState('');
  const [companyRole, setCompanyRole] = useState('');
  const [topic, setTopic] = useState<InquiryTopic>(
    preferredTopic ?? contact.topics[0]
  );
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; message?: string }>({});
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [lastSubmittedMailto, setLastSubmittedMailto] = useState<string | null>(null);

  useEffect(() => {
    if (preferredTopic) {
      setTopic(preferredTopic);
    }
  }, [preferredTopic]);

  const buildMailtoHref = (
    senderName: string,
    senderRole: string,
    selectedTopic: InquiryTopic,
    bodyText: string
  ) => {
    const subject = `[${selectedTopic}] Executive Inquiry — ${senderName || 'Portfolio Visitor'}`;
    const body = [
      `Name: ${senderName || '—'}`,
      `Company / Role: ${senderRole || '—'}`,
      `Topic: ${selectedTopic}`,
      '',
      bodyText || 'Hello Mochammad Noer Suhasbi, I would like to discuss a potential engagement.',
    ].join('\n');

    return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      const input = document.createElement('input');
      input.value = profile.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; message?: string } = {};
    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please include a brief note (at least 10 characters).';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const mailtoHref = buildMailtoHref(name.trim(), companyRole.trim(), topic, message.trim());
    setLastSubmittedMailto(mailtoHref);
    onInquirySubmitted({
      name: name.trim(),
      topic,
      mailtoHref,
    });

    setName('');
    setCompanyRole('');
    setMessage('');
  };

  return (
    <>
      {/* J. Executive Split Contact Section */}
      <section
        id="contact"
        className="scroll-mt-20 border-t border-[#E2E8F0] bg-[#F7F9FB] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Direct Executive Channels */}
            <div className="reveal-item flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="font-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[#0B4F8A]">
                  Direct Executive Inquiry
                </p>

                <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.12] tracking-[-0.035em] text-[#0F2537] sm:text-[2.35rem]">
                  {contact.headline}
                </h2>

                <p className="mt-4 text-[15px] leading-[1.7] text-[#475569]">
                  {contact.subtext}
                </p>

                <div className="mt-8 space-y-4 border-t border-[#E2E8F0] pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3 text-sm font-medium text-[#0F2537]">
                      <Mail className="h-4 w-4 text-[#1D6FA5]" aria-hidden="true" />
                      <a
                        href={`mailto:${profile.email}`}
                        className="underline-offset-4 hover:underline"
                      >
                        {profile.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] px-3 py-1.5 font-mono text-[11px] font-semibold text-[#0F2537] transition-colors hover:border-[#0F2537]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#15803D]" aria-hidden="true" />
                          <span className="text-[#15803D]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-3 text-sm font-medium text-[#0F2537]">
                    <Linkedin className="h-4 w-4 text-[#1D6FA5]" aria-hidden="true" />
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 underline-offset-4 hover:underline"
                    >
                      <span>LinkedIn ({profile.linkedinFollowers} Network)</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#475569]" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-[#475569]">
                    <MapPin className="h-4 w-4 text-[#E63946]" aria-hidden="true" />
                    <span>{profile.location} · Available Globally / Remote Advisory</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-[#E2E8F0] pt-5">
                <button
                  type="button"
                  onClick={onOpenCv}
                  className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[#0F2537] transition-colors hover:text-[#1D6FA5]"
                >
                  <FileText className="h-4 w-4 text-[#0F766E]" aria-hidden="true" />
                  <span>Open Printable Executive Profile / CV</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Right Column: Validated Inquiry Form */}
            <div className="reveal-item lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-[#E2E8F0] bg-[#FFFFFF] p-6 shadow-xs sm:p-8"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block font-mono text-[11px] font-semibold tracking-[0.08em] uppercase text-[#0F2537]"
                    >
                      Name *
                    </label>
                    <input
                      id="inquiry-name"
                      name="name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      placeholder="Your full name"
                      className={`mt-2 h-11 w-full rounded-xl border bg-[#F7F9FB] px-3.5 text-sm text-[#0F2537] placeholder:text-[#475569]/60 transition-colors focus:border-[#1D6FA5] focus:bg-[#FFFFFF] focus:outline-none ${
                        errors.name ? 'border-[#E63946]' : 'border-[#E2E8F0]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-[#E63946]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-company"
                      className="block font-mono text-[11px] font-semibold tracking-[0.08em] uppercase text-[#0F2537]"
                    >
                      Company / Role
                    </label>
                    <input
                      id="inquiry-company"
                      name="companyRole"
                      type="text"
                      value={companyRole}
                      onChange={(e) => setCompanyRole(e.target.value)}
                      placeholder="e.g. COO, Healthcare / Retail Group"
                      className="mt-2 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F7F9FB] px-3.5 text-sm text-[#0F2537] placeholder:text-[#475569]/60 transition-colors focus:border-[#1D6FA5] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="inquiry-topic"
                    className="block font-mono text-[11px] font-semibold tracking-[0.08em] uppercase text-[#0F2537]"
                  >
                    Topic
                  </label>
                  <select
                    id="inquiry-topic"
                    name="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value as InquiryTopic)}
                    className="mt-2 h-11 w-full rounded-xl border border-[#E2E8F0] bg-[#F7F9FB] px-3.5 text-sm text-[#0F2537] transition-colors focus:border-[#1D6FA5] focus:bg-[#FFFFFF] focus:outline-none"
                  >
                    {contact.topics.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="inquiry-message"
                    className="block font-mono text-[11px] font-semibold tracking-[0.08em] uppercase text-[#0F2537]"
                  >
                    Message *
                  </label>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="Share context on your ERP deployment, Super App roadmap, retail POS build, or executive role..."
                    className={`mt-2 w-full rounded-xl border bg-[#F7F9FB] p-3.5 text-sm leading-relaxed text-[#0F2537] placeholder:text-[#475569]/60 transition-colors focus:border-[#1D6FA5] focus:bg-[#FFFFFF] focus:outline-none ${
                      errors.message ? 'border-[#E63946]' : 'border-[#E2E8F0]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-[#E63946]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-xl bg-[#0F2537] px-6 py-3 text-sm font-semibold text-[#FFFFFF] shadow-xs transition-all duration-200 hover:bg-[#1D6FA5] active:scale-[0.98]"
                  >
                    <span>Send Inquiry</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href={buildMailtoHref(name, companyRole, topic, message)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap font-mono text-xs font-medium text-[#475569] underline-offset-4 transition-colors hover:text-[#0B4F8A] hover:underline"
                  >
                    <span>Or open directly in email client</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                {lastSubmittedMailto && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#15803D]/25 bg-[#DCFCE7]/55 px-4 py-3 text-xs text-[#0F2537]">
                    <span className="font-medium">
                      Inquiry ready. Launch immediately from your default mail client:
                    </span>
                    <a
                      href={lastSubmittedMailto}
                      className="inline-flex items-center gap-1 font-mono font-bold text-[#15803D] underline-offset-4 hover:underline"
                    >
                      <span>Launch Email Draft</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Minimalist Swiss-Bauhaus Footer with Custom 3-Ribbon Monogram */}
      <footer className="no-print border-t border-[#E2E8F0] bg-[#FFFFFF] py-12">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <ThreeRibbonMark className="h-6 w-6 shrink-0" />
                <span className="font-display text-lg font-extrabold tracking-[-0.04em] text-[#0F2537]">
                  {profile.wordmark}
                  <sup className="ml-0.5 text-[10px] font-bold text-[#1D6FA5]">®</sup>
                </span>
              </div>
              <p className="mt-2.5 max-w-[40ch] text-xs leading-relaxed text-[#475569]">
                {profile.fullName} — {profile.roleTitle}.
              </p>
            </div>

            <div className="md:col-span-4">
              <div className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#0B4F8A]">
                Navigation
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs font-medium text-[#0F2537]">
                {navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="w-fit transition-colors hover:text-[#1D6FA5]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 md:text-right">
              <div className="font-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[#0B4F8A]">
                Direct Channels
              </div>
              <div className="mt-3 flex flex-col gap-2 text-xs font-medium text-[#0F2537] md:items-end">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#1D6FA5]"
                >
                  <span>LinkedIn ({profile.linkedinFollowers})</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="transition-colors hover:text-[#1D6FA5]"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={onOpenCv}
                  className="w-fit transition-colors hover:text-[#1D6FA5]"
                >
                  Executive Profile &amp; CV
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#E2E8F0] pt-6 text-xs text-[#475569] sm:flex-row sm:items-center">
            <span>
              © {new Date().getFullYear()} {profile.fullName}. All rights reserved.
            </span>
            <span className="font-mono text-[11px]">{profile.location}</span>
          </div>
        </div>
      </footer>
    </>
  );
};
