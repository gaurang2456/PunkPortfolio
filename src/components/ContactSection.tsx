import React, { useState } from 'react';
import { CONTACT_INFO, PORTFOLIO_IMAGES } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenResume }) => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [botcheck, setBotcheck] = useState('');
  const [bubbleText, setBubbleText] = useState(
    'HEY! DROP YOUR SIGNAL — I READ EVERY DISPATCH.'
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    email: string;
    message: string;
  } | null>(null);

  const buildMailtoHref = (senderName: string, senderEmail: string, senderMessage: string) => {
    const subject = `Portfolio Dispatch from ${senderName || 'Visitor'}`;
    const body = `From: ${senderName || 'Visitor'} (${senderEmail || 'no email provided'})\n\n${senderMessage}`;
    return `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(CONTACT_INFO.email);
      }
    } catch {
      // Clipboard may be unavailable
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const handleNameChange = (value: string) => {
    setName(value);
    setIsSent(false);
    const trimmed = value.trim();
    setBubbleText(
      trimmed
        ? `NICE TO MEET YOU, ${trimmed.toUpperCase()}! WHAT ARE WE BUILDING?`
        : 'WHO IS TRANSMITTING? DROP YOUR NAME!'
    );
  };

  const handleNameFocus = () => {
    setIsSent(false);
    if (!name.trim()) {
      setBubbleText('WHO IS TRANSMITTING? DROP YOUR NAME!');
    }
  };

  const handleEmailFocus = () => {
    setIsSent(false);
    const trimmed = email.trim();
    setBubbleText(
      trimmed
        ? `GOT IT — REPLYING TO ${trimmed.toUpperCase()}.`
        : 'DROP YOUR EMAIL SO I CAN SIGNAL BACK!'
    );
  };

  const handleMessageFocus = () => {
    setIsSent(false);
    setBubbleText('TRANSMISSION READY! TELL ME ABOUT THE ROLE OR IDEA.');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting || botcheck) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedEmail || !trimmedMessage) return;

    const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() || '';
    const web3FormsKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim() || '';

    if (!formspreeEndpoint && !web3FormsKey) {
      setIsSent(false);
      setSubmittedRecord({ name: trimmedName, email: trimmedEmail, message: trimmedMessage });
      setErrorMessage(
        'Direct relay is not configured yet — send via your mail client below or copy my email.'
      );
      setBubbleText('RELAY OFFLINE — SEND VIA YOUR MAIL CLIENT BELOW!');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage(null);
    setIsSent(false);
    setBubbleText('TRANSMITTING SIGNAL TO METROPOLIS...');

    try {
      const endpoint = formspreeEndpoint || 'https://api.web3forms.com/submit';
      const payload = formspreeEndpoint
        ? {
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
            _subject: `Portfolio Dispatch from ${trimmedName}`,
          }
        : {
            access_key: web3FormsKey,
            name: trimmedName,
            email: trimmedEmail,
            message: trimmedMessage,
            subject: `Portfolio Dispatch from ${trimmedName}`,
            from_name: trimmedName,
            replyto: trimmedEmail,
            botcheck: false,
          };

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => null)) as {
        success?: boolean;
        message?: string;
        errors?: { message?: string }[];
      } | null;

      if (!response.ok || (!formspreeEndpoint && data?.success === false)) {
        const apiError =
          data?.message || data?.errors?.[0]?.message || `Request failed (${response.status})`;
        throw new Error(apiError);
      }

      setSubmittedRecord({ name: trimmedName, email: trimmedEmail, message: trimmedMessage });
      setIsSent(true);
      setBubbleText('BOOM! DISPATCH TRANSMITTED — TALK SOON!');
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      const fallbackError =
        err instanceof Error ? err.message : 'Unable to send dispatch right now.';
      setIsSent(false);
      setSubmittedRecord({ name: trimmedName, email: trimmedEmail, message: trimmedMessage });
      setErrorMessage(`${fallbackError} — you can retry or use the mail client link below.`);
      setBubbleText('SIGNAL INTERFERENCE! RETRY OR USE DIRECT MAIL.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="flex-1 flex flex-col justify-center relative overflow-hidden bg-light-primary-container text-light-on-primary-container zine-grid-dark"
    >
      <ResilientImage
        src={PORTFOLIO_IMAGES.metropolisGlobe}
        alt=""
        aria-hidden="true"
        hideOnError
        className="hidden md:block pointer-events-none select-none absolute left-0 bottom-0 w-96 scale-150 origin-bottom-left invert opacity-20 mix-blend-screen z-0"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-page-margin py-6 lg:py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 flex flex-col gap-5">
          <div className="flex flex-col gap-gutter-sm">
            <span className="inline-flex self-start px-gutter-sm py-gutter-xs bg-accent text-on-accent border-2 border-light-outline font-label text-label-md uppercase tag-shadow">
              Section 03 // Daily Planet Dispatch
            </span>
            <h2 className="font-display text-display-md-mobile md:text-display-md uppercase text-light-on-primary-container">
              Let&apos;s Build Something Fast
            </h2>
          </div>

          <p className="font-body text-body-lg text-light-on-primary-container max-w-prose">
            Open to software engineering internships, backend &amp; AI tooling collaborations, and
            ambitious open-source work.
          </p>

          <div className="flex flex-col gap-gutter-sm">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="inline-flex items-center gap-gutter-sm px-gutter-md py-gutter-sm bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline rounded-sm btn-shadow font-label text-label-md"
              >
                <span
                  className="material-symbols-outlined text-title-md text-light-secondary"
                  aria-hidden="true"
                >
                  mail
                </span>
                <span>{CONTACT_INFO.email}</span>
              </a>
              <button
                id="footer-copy-email"
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm bg-accent text-on-accent border-2 border-light-outline rounded-sm btn-shadow font-label text-label-md uppercase cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {copied ? 'check' : 'content_copy'}
                </span>
                <span>{copied ? 'COPIED!' : 'Copy'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
              <a
                href={CONTACT_INFO.phoneHref}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline rounded-sm tag-shadow font-label text-label-md"
              >
                <span
                  className="material-symbols-outlined text-title-md text-light-primary"
                  aria-hidden="true"
                >
                  call
                </span>
                <span>{CONTACT_INFO.phone}</span>
              </a>
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline rounded-sm tag-shadow font-label text-label-md uppercase"
              >
                <span>GitHub</span>
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  north_east
                </span>
              </a>
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline rounded-sm tag-shadow font-label text-label-md uppercase"
              >
                <span>LinkedIn</span>
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  north_east
                </span>
              </a>
              <a
                href={CONTACT_INFO.leetcodeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline rounded-sm tag-shadow font-label text-label-md uppercase"
              >
                <span>LeetCode</span>
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  north_east
                </span>
              </a>
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs bg-accent text-on-accent border-2 border-light-outline rounded-sm tag-shadow font-label text-label-md uppercase cursor-pointer"
              >
                <span>Resume PDF</span>
                <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                  description
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Quick Dispatch Form with Comic Speech Bubble */}
        <div className="lg:col-span-6 bg-light-surface-container-lowest text-light-on-surface border-2 border-light-outline rounded-sm p-5 panel-shadow flex flex-col gap-3.5">
          <div className="flex items-start justify-between gap-gutter-md">
            <div
              id="comic-bubble"
              className={`speech-bubble border-2 border-light-outline rounded-sm px-gutter-md py-gutter-sm tag-shadow w-full transition-colors duration-state-change ${
                isSent
                  ? 'bg-light-secondary-container text-light-on-secondary-container speech-sent'
                  : 'bg-accent text-on-accent'
              }`}
            >
              <p id="comic-bubble-text" className="font-label text-label-md uppercase">
                {bubbleText}
              </p>
            </div>
            <span className="shrink-0 inline-flex items-center justify-center w-10 h-10 bg-light-secondary-container text-light-on-secondary-container border-2 border-light-outline rounded-sm tag-shadow font-headline text-headline-md uppercase">
              GK
            </span>
          </div>

          <h3 className="font-headline text-headline-md uppercase">Send a Direct Dispatch</h3>

          <form id="contact-form" onSubmit={handleSubmit} className="flex flex-col gap-3">
            <input
              type="text"
              name="botcheck"
              value={botcheck}
              onChange={(e) => setBotcheck(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="sender-name" className="font-label text-label-md uppercase">
                  Your Name
                </label>
                <input
                  id="sender-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => handleNameChange(e.target.value)}
                  onFocus={handleNameFocus}
                  placeholder="Lois Lane / Eng Lead"
                  className="w-full px-3 py-2 bg-light-surface border-2 border-light-outline rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary focus:border-light-primary"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label htmlFor="sender-email" className="font-label text-label-md uppercase">
                  Email Address
                </label>
                <input
                  id="sender-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={handleEmailFocus}
                  placeholder="you@company.com"
                  className="w-full px-3 py-2 bg-light-surface border-2 border-light-outline rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary focus:border-light-primary"
                />
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="sender-message" className="font-label text-label-md uppercase">
                Message
              </label>
              <textarea
                id="sender-message"
                rows={3}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onFocus={handleMessageFocus}
                placeholder="Tell me about the role, system, or idea..."
                className="w-full px-3 py-2 bg-light-surface border-2 border-light-outline rounded-sm font-body text-body-md text-light-on-surface focus:outline-none focus:ring-2 focus:ring-light-primary focus:border-light-primary"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 bg-light-secondary-container text-light-on-secondary-container border-2 border-light-outline rounded-sm btn-shadow cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              <span className="font-label text-label-lg uppercase">
                {isSubmitting ? 'Transmitting...' : 'Transmit Message'}
              </span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                {isSubmitting ? 'sync' : 'send'}
              </span>
            </button>

            {isSent && submittedRecord && (
              <div
                id="form-status"
                role="status"
                className="p-gutter-sm bg-light-surface border-2 border-light-outline rounded-sm font-label text-label-md uppercase text-light-primary flex flex-col gap-gutter-xs"
              >
                <span>
                  Dispatch delivered from {submittedRecord.name} ({submittedRecord.email}) to{' '}
                  {CONTACT_INFO.email}.
                </span>
              </div>
            )}

            {errorMessage && (
              <div
                id="form-error"
                role="alert"
                className="p-gutter-sm bg-light-surface border-2 border-light-secondary rounded-sm font-label text-label-md uppercase text-light-secondary flex flex-col gap-gutter-xs"
              >
                <span>{errorMessage}</span>
                <a
                  href={buildMailtoHref(
                    submittedRecord?.name || name.trim(),
                    submittedRecord?.email || email.trim(),
                    submittedRecord?.message || message.trim()
                  )}
                  className="underline text-light-primary hover:text-light-secondary self-start"
                >
                  Open pre-filled mail client →
                </a>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
