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
        className="scroll-mt-20 border-t border-[#E5EAF0] bg-[#F8FBFE] py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Column: Direct Executive Channels */}
            <div className="reveal-item flex flex-col justify-between lg:col-span-5">
              <div>
                <span className="inline-flex items-center rounded-full border border-[#BAE6FD] bg-[#F0F9FF] px-3 py-1 text-xs font-semibold text-[#0369A1]">
                  Direct Executive Inquiry
                </span>

                <h2 className="mt-4 font-display text-3xl font-extrabold leading-[1.14] tracking-[-0.025em] text-[#212529] sm:text-[2.25rem]">
                  {contact.headline}
                </h2>

                <p className="mt-4 text-[15px] leading-[1.68] text-[#495057]">
                  {contact.subtext}
                </p>

                <div className="mt-8 space-y-4 border-t border-[#E5EAF0] pt-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3 text-sm font-medium text-[#212529]">
                      <Mail className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                      <a
                        href={`mailto:${profile.email}`}
                        className="underline-offset-4 hover:text-[#026AA7] hover:underline"
                      >
                        {profile.email}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#E5EAF0] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#212529] transition-colors hover:border-[#0284C7] hover:text-[#0369A1]"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#0284C7]" aria-hidden="true" />
                          <span className="text-[#0369A1]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-3 text-sm font-medium text-[#212529]">
                    <Linkedin className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                    <a
                      href={profile.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 underline-offset-4 hover:text-[#026AA7] hover:underline"
                    >
                      <span>LinkedIn ({profile.linkedinFollowers} Network)</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#6C757D]" aria-hidden="true" />
                    </a>
                  </div>

                  <div className="flex items-center gap-3 text-sm text-[#495057]">
                    <MapPin className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                    <span>{profile.location} · Available Globally / Remote Advisory</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t border-[#E5EAF0] pt-5">
                <button
                  type="button"
                  onClick={onOpenCv}
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#026AA7] transition-colors hover:text-[#033E6B]"
                >
                  <FileText className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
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
                className="rounded-2xl border border-[#E5EAF0] bg-[#FFFFFF] p-6 shadow-xs sm:p-8"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-semibold text-[#212529]"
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
                      className={`mt-2 h-11 w-full rounded-xl border bg-[#F8FBFE] px-3.5 text-sm text-[#212529] placeholder:text-[#6C757D]/70 transition-colors focus:border-[#0284C7] focus:bg-[#FFFFFF] focus:outline-none ${
                        errors.name ? 'border-[#DC2626]' : 'border-[#E5EAF0]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-[#DC2626]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-company"
                      className="block text-xs font-semibold text-[#212529]"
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
                      className="mt-2 h-11 w-full rounded-xl border border-[#E5EAF0] bg-[#F8FBFE] px-3.5 text-sm text-[#212529] placeholder:text-[#6C757D]/70 transition-colors focus:border-[#0284C7] focus:bg-[#FFFFFF] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="inquiry-topic"
                    className="block text-xs font-semibold text-[#212529]"
                  >
                    Topic
                  </label>
                  <select
                    id="inquiry-topic"
                    name="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value as InquiryTopic)}
                    className="mt-2 h-11 w-full rounded-xl border border-[#E5EAF0] bg-[#F8FBFE] px-3.5 text-sm text-[#212529] transition-colors focus:border-[#0284C7] focus:bg-[#FFFFFF] focus:outline-none"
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
                    className="block text-xs font-semibold text-[#212529]"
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
                    className={`mt-2 w-full rounded-xl border bg-[#F8FBFE] p-3.5 text-sm leading-relaxed text-[#212529] placeholder:text-[#6C757D]/70 transition-colors focus:border-[#0284C7] focus:bg-[#FFFFFF] focus:outline-none ${
                      errors.message ? 'border-[#DC2626]' : 'border-[#E5EAF0]'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-[#DC2626]">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="submit"
                    className="inline-flex min-h-[48px] items-center gap-2 whitespace-nowrap rounded-xl bg-[#033E6B] px-6 py-3 text-sm font-semibold text-[#FFFFFF] shadow-xs transition-all duration-200 hover:bg-[#0284C7] active:scale-[0.98]"
                  >
                    <span>Send Inquiry</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <a
                    href={buildMailtoHref(name, companyRole, topic, message)}
                    className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#495057] underline-offset-4 transition-colors hover:text-[#026AA7] hover:underline"
                  >
                    <span>Or open directly in email client</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                {lastSubmittedMailto && (
                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#BAE6FD] bg-[#F0F9FF] px-4 py-3 text-xs text-[#212529]">
                    <span className="font-medium">
                      Inquiry ready. Launch immediately from your default mail client:
                    </span>
                    <a
                      href={lastSubmittedMailto}
                      className="inline-flex items-center gap-1 font-semibold text-[#026AA7] underline-offset-4 hover:underline"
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

      {/* Minimalist Footer with 3-Ribbon Ocean Blue Logo */}
      <footer className="no-print border-t border-[#E5EAF0] bg-[#FFFFFF] py-12">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-start">
            <div className="md:col-span-5">
              <div className="flex items-center gap-2.5">
                <ThreeRibbonMark className="h-6 w-6 shrink-0" />
                <span className="font-display text-lg font-extrabold tracking-[-0.03em] text-[#212529]">
                  {profile.wordmark}
                  <sup className="ml-0.5 text-[10px] font-bold text-[#0284C7]">®</sup>
                </span>
              </div>
              <p className="mt-2.5 max-w-[42ch] text-xs leading-relaxed text-[#6C757D]">
                {profile.fullName} — {profile.roleTitle}.
              </p>
            </div>

            <div className="md:col-span-4">
              <div className="text-xs font-semibold text-[#0369A1]">
                Navigation
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs font-medium text-[#212529]">
                {navigation.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="w-fit transition-colors hover:text-[#0284C7]"
                  >
                    {item.label}
                  </a>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 md:text-right">
              <div className="text-xs font-semibold text-[#0369A1]">
                Direct Channels
              </div>
              <div className="mt-3 flex flex-col gap-2 text-xs font-medium text-[#212529] md:items-end">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-[#0284C7]"
                >
                  <span>LinkedIn ({profile.linkedinFollowers})</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href={`mailto:${profile.email}`}
                  className="transition-colors hover:text-[#0284C7]"
                >
                  {profile.email}
                </a>
                <button
                  type="button"
                  onClick={onOpenCv}
                  className="w-fit transition-colors hover:text-[#0284C7]"
                >
                  Executive Profile &amp; CV
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#E5EAF0] pt-6 text-xs text-[#6C757D] sm:flex-row sm:items-center">
            <span>
              © {new Date().getFullYear()} {profile.fullName}. All rights reserved.
            </span>
            <span>{profile.location}</span>
          </div>
        </div>
      </footer>
    </>
  );
};
