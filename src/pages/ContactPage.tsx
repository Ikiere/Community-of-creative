import { useId, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { EditorialPageHero, usePageMeta } from '../components/EditorialUI';
import { EditorialReveal } from '../components/MotionPrimitives';
import { INTEGRATION_CONFIG } from '../config/integrations';
import { CONTACT_CONTENT, CREATIVE_PHOTOS, SITE_META } from '../data/siteContent';

interface EnquiryState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

const INITIAL_ENQUIRY: EnquiryState = {
  name: '',
  email: '',
  topic: 'General Enquiry',
  message: '',
};

const ENQUIRY_TOPICS = [
  'General Enquiry',
  'Partnership Proposal',
  'Sponsorship & Support',
  'Opportunities & Collaborations',
  'Events & Programmes',
  'Media & Press',
];

export function ContactPage() {
  usePageMeta(
    'Contact Us',
    "Let's connect! Reach Community of Creatives by email, phone, WhatsApp, or our contact form for partnerships, collaborations, and enquiries."
  );

  const formId = useId();
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [enquiry, setEnquiry] = useState<EnquiryState>(INITIAL_ENQUIRY);
  const [enquiryError, setEnquiryError] = useState<string | null>(null);
  const [isSending, setIsSending] = useState(false);
  const [preparedEnquiry, setPreparedEnquiry] = useState<{
    data: EnquiryState;
    deliveredRemotely: boolean;
  } | null>(null);

  const configuredSocials = INTEGRATION_CONFIG.socialLinks.filter((item) => Boolean(item.url));

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    if (!navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
    } catch {
      setCopiedField(null);
    }
  };

  const handleEnquirySubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!enquiry.name.trim() || !enquiry.email.trim() || !enquiry.message.trim()) {
      setEnquiryError('Please fill in your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email.trim())) {
      setEnquiryError('Please enter a valid email address.');
      return;
    }

    setEnquiryError(null);
    const endpoint = INTEGRATION_CONFIG.contact.endpoint;

    if (!endpoint) {
      setPreparedEnquiry({ data: enquiry, deliveredRemotely: false });
      return;
    }

    setIsSending(true);
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(enquiry),
      });
      if (!response.ok) {
        throw new Error('Could not deliver via remote endpoint');
      }
      setPreparedEnquiry({ data: enquiry, deliveredRemotely: true });
    } catch {
      setPreparedEnquiry({ data: enquiry, deliveredRemotely: false });
    } finally {
      setIsSending(false);
    }
  };

  const emailSubject = preparedEnquiry
    ? `[${preparedEnquiry.data.topic}] Message from ${preparedEnquiry.data.name.trim()}`
    : '';
  const emailBody = preparedEnquiry
    ? `Name: ${preparedEnquiry.data.name.trim()}\nEmail: ${preparedEnquiry.data.email.trim()}\nTopic: ${preparedEnquiry.data.topic}\n\n${preparedEnquiry.data.message.trim()}`
    : '';

  return (
    <>
      <EditorialPageHero
        eyebrow={CONTACT_CONTENT.title}
        headline={CONTACT_CONTENT.heading}
        paragraphs={CONTACT_CONTENT.intro}
        photo={CREATIVE_PHOTOS.writerDesk}
        theme="dark"
      />

      {/* Contact Channels + Enquiry Form — Warm Off-White */}
      <section className="bg-[var(--color-paper)] text-[var(--color-ink)]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="space-y-8 lg:col-span-5">
              <EditorialReveal>
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] uppercase text-[var(--color-accent)]">
                    Direct Channels
                  </p>
                  <div className="mt-5 divide-y divide-[var(--color-paper-border)] border-y border-[var(--color-paper-border)]">
                    {/* Email */}
                    <div className="py-6">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[var(--color-ink-muted)]">
                          <Mail className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                          <span>Email</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(SITE_META.email, 'email')}
                          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--color-paper-border)] bg-white px-3 py-1 text-xs font-semibold text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                        >
                          {copiedField === 'email' ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <a
                        href={`mailto:${SITE_META.email}`}
                        className="mt-2 block break-all font-display text-xl font-bold text-[var(--color-ink)] underline decoration-[var(--color-paper-border)] underline-offset-4 hover:decoration-[var(--color-accent)]"
                      >
                        {SITE_META.email}
                      </a>
                    </div>

                    {/* Phone / WhatsApp */}
                    <div className="py-6">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase text-[var(--color-ink-muted)]">
                          <Phone className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                          <span>Phone / WhatsApp</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(SITE_META.phoneDisplay, 'phone')}
                          className="inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--color-paper-border)] bg-white px-3 py-1 text-xs font-semibold text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                        >
                          {copiedField === 'phone' ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>
                      </div>
                      <p className="mt-2 font-display text-2xl font-bold text-[var(--color-ink)]">
                        {SITE_META.phoneDisplay}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-3">
                        <a
                          href={SITE_META.phoneHref}
                          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[var(--color-ink)] px-5 py-2 text-xs font-semibold text-[var(--color-platinum)] transition-colors hover:bg-[var(--color-accent)]"
                        >
                          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Call Now</span>
                        </a>
                        <a
                          href={SITE_META.whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[var(--color-ink)]/25 bg-white px-5 py-2 text-xs font-semibold text-[var(--color-ink)] transition-colors hover:border-[var(--color-ink)]"
                        >
                          <MessageCircle className="h-3.5 w-3.5 text-[var(--color-accent)]" aria-hidden="true" />
                          <span>WhatsApp Chat</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>

                    {/* Partnerships & Sponsorships */}
                    <div className="py-6">
                      <h2 className="font-display text-lg font-bold text-[var(--color-ink)]">
                        {CONTACT_CONTENT.connectTitle}
                      </h2>
                      <p className="mt-2 text-sm leading-relaxed text-[var(--color-ink-muted)]">
                        {CONTACT_CONTENT.connectBody}
                      </p>
                      <p className="mt-3 font-serif-editorial text-base italic text-[var(--color-accent)]">
                        {CONTACT_CONTENT.tagline}
                      </p>
                    </div>

                    {/* Configurable Social Links */}
                    <div className="py-6">
                      <p className="text-xs font-bold tracking-[0.14em] uppercase text-[var(--color-ink-muted)]">
                        Social Media
                      </p>
                      {configuredSocials.length > 0 ? (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {configuredSocials.map((s) => (
                            <a
                              key={s.id}
                              href={s.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-[var(--color-paper-border)] bg-white px-4 py-1.5 text-xs font-semibold text-[var(--color-ink)] hover:border-[var(--color-accent)]"
                            >
                              <span>{s.label}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ))}
                        </div>
                      ) : (
                        <p className="mt-2 text-xs leading-relaxed text-[var(--color-ink-muted)]">
                          Social media handles can be configured via{' '}
                          <code className="rounded bg-white px-1.5 py-0.5">VITE_SOCIAL_*</code>{' '}
                          environment variables when your official channels are ready.
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-7">
              <EditorialReveal delay={0.1}>
                <form
                  onSubmit={handleEnquirySubmit}
                  noValidate
                  className="rounded-3xl border border-[var(--color-paper-border)] bg-white p-7 shadow-sm sm:p-10"
                >
                  <p className="text-xs font-bold tracking-[0.2em] uppercase text-[var(--color-accent)]">
                    Send an Enquiry
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
                    Write to Community of Creatives
                  </h2>
                  <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
                    {INTEGRATION_CONFIG.contact.endpoint
                      ? 'Messages are sent directly to our configured contact endpoint.'
                      : 'Frontend-only mode: compose your message below to open it directly in your Email app or WhatsApp.'}
                  </p>

                  {enquiryError ? (
                    <div
                      role="alert"
                      className="mt-4 rounded-xl border border-[var(--color-accent)] bg-[#FDF2F2] px-4 py-3 text-sm text-[var(--color-accent-hover)]"
                    >
                      {enquiryError}
                    </div>
                  ) : null}

                  {preparedEnquiry ? (
                    <div
                      role="status"
                      className="mt-6 rounded-2xl border border-[var(--color-paper-border)] bg-[var(--color-paper-warm)] p-6"
                    >
                      <h3 className="font-display text-xl font-bold text-[var(--color-ink)]">
                        {preparedEnquiry.deliveredRemotely
                          ? 'Your message has been sent!'
                          : 'Your message is ready to send!'}
                      </h3>
                      <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
                        {preparedEnquiry.deliveredRemotely
                          ? 'Thank you for reaching out. Our team will respond as soon as possible.'
                          : 'Choose Email or WhatsApp below to deliver your message directly to our team:'}
                      </p>
                      <div className="mt-5 flex flex-wrap gap-3">
                        <a
                          href={`mailto:${SITE_META.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`}
                          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-sm font-semibold text-[var(--color-platinum)] hover:bg-[var(--color-accent-hover)]"
                        >
                          <Mail className="h-4 w-4" aria-hidden="true" />
                          <span>Open in Email App</span>
                        </a>
                        <a
                          href={`${SITE_META.whatsappHref}?text=${encodeURIComponent(emailBody)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[var(--color-ink)]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[var(--color-ink)] hover:border-[var(--color-ink)]"
                        >
                          <MessageCircle className="h-4 w-4 text-[var(--color-accent)]" aria-hidden="true" />
                          <span>Send via WhatsApp</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setPreparedEnquiry(null);
                            setEnquiry(INITIAL_ENQUIRY);
                          }}
                          className="inline-flex min-h-[44px] cursor-pointer items-center px-3 py-2 text-sm font-semibold text-[var(--color-ink-muted)] hover:text-[var(--color-ink)]"
                        >
                          Compose Another
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-7 space-y-5">
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor={`${formId}-name`}
                            className="block text-sm font-semibold text-[var(--color-ink)]"
                          >
                            Your Name <span className="text-[var(--color-accent)]">*</span>
                          </label>
                          <input
                            id={`${formId}-name`}
                            type="text"
                            required
                            value={enquiry.name}
                            onChange={(e) => setEnquiry((p) => ({ ...p, name: e.target.value }))}
                            placeholder="Full name"
                            className="mt-2 w-full rounded-xl border border-[var(--color-paper-border)] bg-[var(--color-paper)] px-4 py-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-ink)]"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor={`${formId}-email`}
                            className="block text-sm font-semibold text-[var(--color-ink)]"
                          >
                            Email Address <span className="text-[var(--color-accent)]">*</span>
                          </label>
                          <input
                            id={`${formId}-email`}
                            type="email"
                            required
                            value={enquiry.email}
                            onChange={(e) => setEnquiry((p) => ({ ...p, email: e.target.value }))}
                            placeholder="you@example.com"
                            className="mt-2 w-full rounded-xl border border-[var(--color-paper-border)] bg-[var(--color-paper)] px-4 py-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-ink)]"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor={`${formId}-topic`}
                          className="block text-sm font-semibold text-[var(--color-ink)]"
                        >
                          Topic
                        </label>
                        <select
                          id={`${formId}-topic`}
                          value={enquiry.topic}
                          onChange={(e) => setEnquiry((p) => ({ ...p, topic: e.target.value }))}
                          className="mt-2 w-full rounded-xl border border-[var(--color-paper-border)] bg-[var(--color-paper)] px-4 py-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-ink)]"
                        >
                          {ENQUIRY_TOPICS.map((topic) => (
                            <option key={topic} value={topic}>
                              {topic}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor={`${formId}-message`}
                          className="block text-sm font-semibold text-[var(--color-ink)]"
                        >
                          Message <span className="text-[var(--color-accent)]">*</span>
                        </label>
                        <textarea
                          id={`${formId}-message`}
                          rows={5}
                          required
                          value={enquiry.message}
                          onChange={(e) => setEnquiry((p) => ({ ...p, message: e.target.value }))}
                          placeholder="Share your question, partnership proposal, sponsorship idea, or enquiry"
                          className="mt-2 w-full rounded-xl border border-[var(--color-paper-border)] bg-[var(--color-paper)] px-4 py-3 text-sm text-[var(--color-ink)] focus:border-[var(--color-ink)]"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSending}
                        className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-7 py-3 text-sm font-semibold text-[var(--color-platinum)] transition-colors duration-200 hover:bg-[var(--color-accent-hover)] disabled:opacity-60 sm:w-auto"
                      >
                        <Send className="h-4 w-4" aria-hidden="true" />
                        <span>
                          {isSending
                            ? 'Sending...'
                            : INTEGRATION_CONFIG.contact.endpoint
                              ? 'Send Message'
                              : 'Prepare Message'}
                        </span>
                      </button>
                    </div>
                  )}
                </form>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
