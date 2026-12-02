import { useId, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Edit3,
  Info,
  Mail,
  RotateCcw,
} from 'lucide-react';
import { INTEGRATION_CONFIG } from '../config/integrations';
import { REGISTRATION_FORM_CONTENT, SITE_META } from '../data/siteContent';

export interface RegistrationFormState {
  fullName: string;
  phone: string;
  email: string;
  location: string;
  creativeCategory: string;
  otherSkills: string;
  connectTopics: string[];
  whyJoin: string;
  portfolioLink: string;
  aboutExperience: string;
}

type FormErrors = Partial<Record<keyof RegistrationFormState, string>>;

interface RegistrationFormProps {
  initialCategory?: string;
}

const INITIAL_STATE: RegistrationFormState = {
  fullName: '',
  phone: '',
  email: '',
  location: '',
  creativeCategory: '',
  otherSkills: '',
  connectTopics: [],
  whyJoin: '',
  portfolioLink: '',
  aboutExperience: '',
};

const STEPS = [
  { id: 1, title: 'About You', subtitle: 'Basic contact details' },
  { id: 2, title: 'Creative Practice', subtitle: 'Disciplines & interests' },
  { id: 3, title: 'Your Story', subtitle: 'Motivation & portfolio' },
  { id: 4, title: 'Review & Submit', subtitle: 'Verify your responses' },
] as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function isValidHttpUrl(value: string): boolean {
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function validateStep(step: number, values: RegistrationFormState): FormErrors {
  const errors: FormErrors = {};

  if (step === 1 || step === 0) {
    if (!values.fullName.trim()) {
      errors.fullName = 'Please enter your full name.';
    }
    const digitsOnly = values.phone.replace(/\D/g, '');
    if (!values.phone.trim()) {
      errors.phone = 'Please enter your phone number or WhatsApp number.';
    } else if (digitsOnly.length < 7) {
      errors.phone = 'Please enter a valid phone or WhatsApp number (at least 7 digits).';
    }
    if (!values.email.trim()) {
      errors.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(values.email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!values.location.trim()) {
      errors.location = 'Please enter the city and state you are based in.';
    }
  }

  if (step === 2 || step === 0) {
    if (!values.creativeCategory.trim()) {
      errors.creativeCategory = 'Please select your creative category.';
    }
    if (values.connectTopics.length === 0) {
      errors.connectTopics = 'Please select at least one area you would like to connect about.';
    }
  }

  if (step === 3 || step === 0) {
    if (!values.whyJoin.trim()) {
      errors.whyJoin = 'Please select why you would like to join Community of Creatives.';
    }
    const trimmedPortfolio = values.portfolioLink.trim();
    if (trimmedPortfolio && !isValidHttpUrl(trimmedPortfolio)) {
      errors.portfolioLink = 'Please enter a valid URL starting with https:// or http://.';
    }
  }

  return errors;
}

export function validateRegistrationForm(values: RegistrationFormState): FormErrors {
  return validateStep(0, values);
}

function formatRegistrationSummary(values: RegistrationFormState): string {
  const q = REGISTRATION_FORM_CONTENT.questions;
  return [
    'COMMUNITY OF CREATIVES — MEMBERSHIP REGISTRATION',
    '',
    `${q.fullName}\n${values.fullName.trim()}`,
    `${q.phone}\n${values.phone.trim()}`,
    `${q.email}\n${values.email.trim()}`,
    `${q.location}\n${values.location.trim()}`,
    `${q.creativeCategory}\n${values.creativeCategory.trim()}`,
    `${q.otherSkills}\n${values.otherSkills.trim() || 'Not provided'}`,
    `${q.connectTopics}\n- ${values.connectTopics.join('\n- ')}`,
    `${q.whyJoin}\n${values.whyJoin.trim()}`,
    `${q.portfolioLink}\n${values.portfolioLink.trim() || 'Not provided'}`,
    `${q.aboutExperience}\n${values.aboutExperience.trim() || 'Not provided'}`,
  ].join('\n\n');
}

async function submitToConfiguredEndpoint(values: RegistrationFormState): Promise<'remote' | 'preview'> {
  const { mode, endpoint, googleFormEntries } = INTEGRATION_CONFIG.registration;

  if (mode === 'unconfigured' || !endpoint) {
    return 'preview';
  }

  if (mode === 'google-forms') {
    const formData = new URLSearchParams();
    const mapField = (entryKey: string, val: string) => {
      if (entryKey && val) formData.append(entryKey, val);
    };
    mapField(googleFormEntries.fullName, values.fullName.trim());
    mapField(googleFormEntries.phone, values.phone.trim());
    mapField(googleFormEntries.email, values.email.trim());
    mapField(googleFormEntries.location, values.location.trim());
    mapField(googleFormEntries.creativeCategories, values.creativeCategory.trim());
    mapField(googleFormEntries.otherSkills, values.otherSkills.trim());
    values.connectTopics.forEach((item) => mapField(googleFormEntries.connectTopics, item));
    mapField(googleFormEntries.whyJoin, values.whyJoin.trim());
    mapField(googleFormEntries.portfolioLink, values.portfolioLink.trim());
    mapField(googleFormEntries.aboutExperience, values.aboutExperience.trim());

    await fetch(endpoint, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
      body: formData.toString(),
    });
    return 'remote';
  }

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify(values),
  });

  if (!response.ok) {
    throw new Error(`Submission request returned status ${response.status}`);
  }

  return 'remote';
}

export function RegistrationForm({ initialCategory = '' }: RegistrationFormProps) {
  const baseId = useId();
  const [values, setValues] = useState<RegistrationFormState>(() => ({
    ...INITIAL_STATE,
    creativeCategory: initialCategory,
  }));
  const [step, setStep] = useState<number>(1);
  const [showAllMode, setShowAllMode] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedResult, setSubmittedResult] = useState<{
    data: RegistrationFormState;
    deliveryMode: 'remote' | 'preview';
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const toggleCheckbox = (field: 'connectTopics', option: string) => {
    setValues((prev) => {
      const exists = prev[field].includes(option);
      const nextList = exists
        ? prev[field].filter((item) => item !== option)
        : [...prev[field], option];
      return { ...prev, [field]: nextList };
    });
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleFieldChange = (
    field: Exclude<keyof RegistrationFormState, 'connectTopics'>,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleNextStep = () => {
    const stepErrors = validateStep(step, values);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }
    setErrors({});
    setStep((prev) => Math.min(4, prev + 1));
  };

  const handlePrevStep = () => {
    setErrors({});
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateRegistrationForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setSubmitError(null);
    setIsSubmitting(true);

    try {
      const deliveryMode = await submitToConfiguredEndpoint(values);
      setSubmittedResult({ data: values, deliveryMode });
      setCopied(false);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : 'Unable to submit right now. You can copy your answers or send them via email below.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_STATE);
    setStep(1);
    setErrors({});
    setSubmitError(null);
    setSubmittedResult(null);
    setCopied(false);
  };

  const handleCopySummary = async () => {
    if (!submittedResult || !navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(formatRegistrationSummary(submittedResult.data));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  if (submittedResult) {
    const { data, deliveryMode } = submittedResult;
    const summaryText = formatRegistrationSummary(data);
    const mailtoHref = `mailto:${SITE_META.email}?subject=${encodeURIComponent(
      `Membership Registration — ${data.fullName.trim()}`
    )}&body=${encodeURIComponent(summaryText)}`;

    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-[var(--color-paper-border)] bg-[var(--color-paper)] p-7 text-[var(--color-ink)] shadow-xl sm:p-12"
      >
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[var(--color-accent)] text-[var(--color-platinum)]">
            <CheckCircle2 className="h-7 w-7" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-bold tracking-[0.2em] uppercase text-[var(--color-accent)]">
              {deliveryMode === 'remote' ? 'Registration Submitted' : 'Registration Prepared (Frontend Preview)'}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
              {REGISTRATION_FORM_CONTENT.confirmationTitle}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-[var(--color-ink-muted)]">
              {REGISTRATION_FORM_CONTENT.confirmationBody}
            </p>
            <p className="mt-3 font-serif-editorial text-lg italic text-[var(--color-ink)]">
              {REGISTRATION_FORM_CONTENT.confirmationTagline}
            </p>
          </div>
        </div>

        {deliveryMode === 'preview' ? (
          <div className="mt-8 rounded-2xl border border-[var(--color-paper-border)] bg-[var(--color-paper-warm)] p-5 text-sm text-[var(--color-ink)]">
            <div className="flex items-start gap-3">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
              <div>
                <p className="font-semibold">Frontend-Only Notice — No Backend Configured Yet</p>
                <p className="mt-1 leading-relaxed text-[var(--color-ink-muted)]">
                  This site is running in frontend-only mode and has <strong>not</strong> uploaded or
                  emailed your responses automatically yet. To send your registration directly, use{' '}
                  <strong>Send via Email</strong> or <strong>Copy Registration Summary</strong> below.
                  Site maintainers can wire up Google Forms or an API endpoint in{' '}
                  <code className="rounded bg-white px-1.5 py-0.5 text-xs">
                    src/config/integrations.ts
                  </code>
                  .
                </p>
              </div>
            </div>
          </div>
        ) : null}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={mailtoHref}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-2.5 text-sm font-semibold text-[var(--color-platinum)] transition-colors duration-200 hover:bg-[var(--color-accent-hover)]"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            <span>Send via Email</span>
          </a>

          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full border border-[var(--color-ink)]/25 bg-white px-6 py-2.5 text-sm font-semibold text-[var(--color-ink)] transition-colors duration-200 hover:border-[var(--color-ink)]"
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
            <span>{copied ? 'Copied Details' : 'Copy Registration Summary'}</span>
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-[var(--color-ink-muted)] transition-colors duration-200 hover:text-[var(--color-ink)]"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Register Another Response</span>
          </button>
        </div>
      </div>
    );
  }

  const errorEntries = Object.entries(errors).filter(([, msg]) => Boolean(msg));
  const inputClass =
    'mt-2 w-full rounded-xl border border-[var(--color-paper-border)] bg-white px-4 py-3 text-sm text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)]/60 transition-colors duration-200 focus:border-[var(--color-ink)] sm:text-base';
  const progressPercent = showAllMode ? 100 : (step / STEPS.length) * 100;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Community of Creatives Membership Registration Form"
      className="rounded-3xl border border-[var(--color-paper-border)] bg-[var(--color-paper)] p-6 text-[var(--color-ink)] shadow-xl sm:p-10"
    >
      <div className="border-b border-[var(--color-paper-border)] pb-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] uppercase text-[var(--color-accent)]">
              {REGISTRATION_FORM_CONTENT.tagline}
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold text-[var(--color-ink)] sm:text-3xl">
              {REGISTRATION_FORM_CONTENT.heading}
            </h3>
          </div>
          <button
            type="button"
            onClick={() => {
              setErrors({});
              setShowAllMode((prev) => !prev);
            }}
            className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center rounded-full border border-[var(--color-paper-border)] bg-[var(--color-paper-warm)] px-4 py-1.5 text-xs font-semibold text-[var(--color-ink)] transition-colors duration-200 hover:border-[var(--color-ink)]"
          >
            {showAllMode ? 'Use Step-by-Step View' : 'View All 10 Questions'}
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--color-ink-muted)] sm:text-base">
          {REGISTRATION_FORM_CONTENT.description}
        </p>

        <div className="mt-6">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--color-ink-muted)]">
            <span>
              {showAllMode
                ? 'All 10 Questions'
                : `Step ${step} of ${STEPS.length} — ${STEPS[step - 1].title}`}
            </span>
            <span>{Math.round(progressPercent)}%</span>
          </div>
          <div
            className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--color-paper-border)]"
            role="progressbar"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progressPercent)}
          >
            <div
              className="h-full rounded-full bg-[var(--color-accent)] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {!showAllMode ? (
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {STEPS.map((item) => {
                const isCurrent = item.id === step;
                const isPast = item.id < step;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      if (item.id < step) {
                        setErrors({});
                        setStep(item.id);
                      }
                    }}
                    disabled={item.id > step}
                    className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                      isCurrent
                        ? 'border-[var(--color-ink)] bg-[var(--color-ink)] text-[var(--color-platinum)]'
                        : isPast
                          ? 'cursor-pointer border-[var(--color-paper-border)] bg-white text-[var(--color-ink)] hover:border-[var(--color-ink)]'
                          : 'cursor-not-allowed border-transparent bg-[var(--color-paper-warm)] text-[var(--color-ink-muted)] opacity-70'
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                        isCurrent
                          ? 'bg-[var(--color-accent)] text-[var(--color-platinum)]'
                          : isPast
                            ? 'bg-[var(--color-ink)] text-[var(--color-platinum)]'
                            : 'bg-[var(--color-paper-border)] text-[var(--color-ink-muted)]'
                      }`}
                    >
                      {isPast ? <Check className="h-3 w-3" aria-hidden="true" /> : item.id}
                    </span>
                    <span className="truncate font-semibold">{item.title}</span>
                  </button>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>

      {errorEntries.length > 0 ? (
        <div
          role="alert"
          className="mt-6 rounded-2xl border border-[var(--color-accent)] bg-[#FDF2F2] p-4 text-sm text-[var(--color-ink)]"
        >
          <div className="flex items-center gap-2 font-semibold text-[var(--color-accent-hover)]">
            <AlertCircle className="h-4 w-4 shrink-0 text-[var(--color-accent)]" aria-hidden="true" />
            <span>Please review {errorEntries.length} item(s) before continuing:</span>
          </div>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-[var(--color-ink-muted)] sm:text-sm">
            {errorEntries.map(([key, msg]) => (
              <li key={key}>{msg}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {submitError ? (
        <div
          role="alert"
          className="mt-6 rounded-2xl border border-[var(--color-accent)] bg-[#FDF2F2] p-4 text-sm text-[var(--color-accent-hover)]"
        >
          {submitError}
        </div>
      ) : null}

      <div className="mt-8 space-y-8">
        {(showAllMode || step === 1) && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div>
                <label
                  htmlFor={`${baseId}-fullName`}
                  className="block text-sm font-semibold text-[var(--color-ink)]"
                >
                  {REGISTRATION_FORM_CONTENT.questions.fullName}{' '}
                  <span className="text-[var(--color-accent)]">*</span>
                  <span className="ml-2 text-xs font-normal text-[var(--color-ink-muted)]">
                    (Required)
                  </span>
                </label>
                <input
                  id={`${baseId}-fullName`}
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  placeholder="Enter your full name"
                  value={values.fullName}
                  onChange={(e) => handleFieldChange('fullName', e.target.value)}
                  aria-invalid={Boolean(errors.fullName)}
                  className={inputClass}
                />
                {errors.fullName ? (
                  <p className="mt-1.5 text-xs font-medium text-[var(--color-accent)]">
                    {errors.fullName}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor={`${baseId}-phone`}
                  className="block text-sm font-semibold text-[var(--color-ink)]"
                >
                  {REGISTRATION_FORM_CONTENT.questions.phone}{' '}
                  <span className="text-[var(--color-accent)]">*</span>
                  <span className="ml-2 text-xs font-normal text-[var(--color-ink-muted)]">
                    (Required)
                  </span>
                </label>
                <input
                  id={`${baseId}-phone`}
                  name="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="e.g. 08137124748"
                  value={values.phone}
                  onChange={(e) => handleFieldChange('phone', e.target.value)}
                  aria-invalid={Boolean(errors.phone)}
                  className={inputClass}
                />
                {errors.phone ? (
                  <p className="mt-1.5 text-xs font-medium text-[var(--color-accent)]">
                    {errors.phone}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor={`${baseId}-email`}
                  className="block text-sm font-semibold text-[var(--color-ink)]"
                >
                  {REGISTRATION_FORM_CONTENT.questions.email}{' '}
                  <span className="text-[var(--color-accent)]">*</span>
                  <span className="ml-2 text-xs font-normal text-[var(--color-ink-muted)]">
                    (Required)
                  </span>
                </label>
                <input
                  id={`${baseId}-email`}
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={(e) => handleFieldChange('email', e.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  className={inputClass}
                />
                {errors.email ? (
                  <p className="mt-1.5 text-xs font-medium text-[var(--color-accent)]">
                    {errors.email}
                  </p>
                ) : null}
              </div>

              <div>
                <label
                  htmlFor={`${baseId}-location`}
                  className="block text-sm font-semibold text-[var(--color-ink)]"
                >
                  {REGISTRATION_FORM_CONTENT.questions.location}{' '}
                  <span className="text-[var(--color-accent)]">*</span>
                  <span className="ml-2 text-xs font-normal text-[var(--color-ink-muted)]">
                    (Required)
                  </span>
                </label>
                <input
                  id={`${baseId}-location`}
                  name="location"
                  type="text"
                  required
                  autoComplete="address-level2"
                  placeholder="e.g. Lagos, Lagos State"
                  value={values.location}
                  onChange={(e) => handleFieldChange('location', e.target.value)}
                  aria-invalid={Boolean(errors.location)}
                  className={inputClass}
                />
                {errors.location ? (
                  <p className="mt-1.5 text-xs font-medium text-[var(--color-accent)]">
                    {errors.location}
                  </p>
                ) : null}
              </div>
            </div>
          </div>
        )}

        {(showAllMode || step === 2) && (
          <div className="space-y-8">
            <div>
              <label
                htmlFor={`${baseId}-creativeCategory`}
                className="block text-sm font-semibold text-[var(--color-ink)] sm:text-base"
              >
                {REGISTRATION_FORM_CONTENT.questions.creativeCategory}{' '}
                <span className="text-[var(--color-accent)]">*</span>
                <span className="ml-2 text-xs font-normal text-[var(--color-ink-muted)]">
                  (Required)
                </span>
              </label>
              <div className="relative mt-2">
                <select
                  id={`${baseId}-creativeCategory`}
                  name="creativeCategory"
                  required
                  value={values.creativeCategory}
                  onChange={(e) => handleFieldChange('creativeCategory', e.target.value)}
                  aria-invalid={Boolean(errors.creativeCategory)}
                  className="w-full min-h-[48px] cursor-pointer appearance-none rounded-xl border border-[var(--color-paper-border)] bg-white py-3 pr-11 pl-4 text-sm text-[var(--color-ink)] transition-colors duration-200 focus:border-[var(--color-ink)] sm:text-base"
                >
                  <option value="">Select your creative category</option>
                  {REGISTRATION_FORM_CONTENT.creativeCategoryOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]"
                  aria-hidden="true"
                />
              </div>
              {errors.creativeCategory ? (
                <p className="mt-1.5 text-xs font-medium text-[var(--color-accent)]">
                  {errors.creativeCategory}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor={`${baseId}-otherSkills`}
                className="block text-sm font-semibold text-[var(--color-ink)]"
              >
                {REGISTRATION_FORM_CONTENT.questions.otherSkills}
                <span className="ml-2 text-xs font-normal text-[var(--color-ink-muted)]">
                  (Optional)
                </span>
              </label>
              <textarea
                id={`${baseId}-otherSkills`}
                name="otherSkills"
                rows={3}
                placeholder="Share any additional skills, instruments, crafts, or creative interests"
                value={values.otherSkills}
                onChange={(e) => handleFieldChange('otherSkills', e.target.value)}
                className={inputClass}
              />
            </div>

            <fieldset>
              <legend className="text-sm font-semibold text-[var(--color-ink)] sm:text-base">
                {REGISTRATION_FORM_CONTENT.questions.connectTopics}{' '}
                <span className="text-[var(--color-accent)]">*</span>
                <span className="ml-2 text-xs font-normal text-[var(--color-ink-muted)]">
                  (Required — select one or more)
                </span>
              </legend>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {REGISTRATION_FORM_CONTENT.connectTopicOptions.map((option) => {
                  const checked = values.connectTopics.includes(option);
                  return (
                    <label
                      key={option}
                      className={`flex min-h-[46px] cursor-pointer items-center gap-3 rounded-xl border p-3.5 text-sm transition-colors duration-200 ${
                        checked
                          ? 'border-[var(--color-accent)] bg-white text-[var(--color-ink)] shadow-sm'
                          : 'border-[var(--color-paper-border)] bg-[var(--color-paper-warm)] text-[var(--color-ink-muted)] hover:border-[var(--color-ink)]/40 hover:text-[var(--color-ink)]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleCheckbox('connectTopics', option)}
                        className="h-4 w-4 shrink-0 accent-[var(--color-accent)]"
                      />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
              {errors.connectTopics ? (
                <p className="mt-2 text-xs font-medium text-[var(--color-accent)]">
                  {errors.connectTopics}
                </p>
              ) : null}
            </fieldset>
          </div>
        )}

        {(showAllMode || step === 3) && (
          <div className="space-y-6">
            <fieldset>
              <legend className="text-sm font-semibold text-[var(--color-ink)] sm:text-base">
                {REGISTRATION_FORM_CONTENT.questions.whyJoin}{' '}
                <span className="text-[var(--color-accent)]">*</span>
                <span className="ml-2 text-xs font-normal text-[var(--color-ink-muted)]">
                  (Required)
                </span>
              </legend>
              <div
                className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2"
                role="radiogroup"
                aria-invalid={Boolean(errors.whyJoin)}
              >
                {REGISTRATION_FORM_CONTENT.whyJoinOptions.map((option) => {
                  const selected = values.whyJoin === option.title;
                  return (
                    <label
                      key={option.number}
                      className={`group flex min-h-[48px] cursor-pointer items-start gap-3.5 rounded-2xl border p-4 transition-colors duration-200 focus-within:ring-2 focus-within:ring-[var(--color-ink)] focus-within:ring-offset-2 ${
                        selected
                          ? 'border-[var(--color-accent)] bg-white text-[var(--color-ink)] shadow-sm'
                          : 'border-[var(--color-paper-border)] bg-[var(--color-paper-warm)] text-[var(--color-ink-muted)] hover:border-[var(--color-ink)]/40 hover:text-[var(--color-ink)]'
                      }`}
                    >
                      <input
                        type="radio"
                        name="whyJoin"
                        value={option.title}
                        checked={selected}
                        required
                        onChange={() => handleFieldChange('whyJoin', option.title)}
                        className="mt-1 h-4 w-4 shrink-0 accent-[var(--color-accent)]"
                      />
                      <span className="flex-1">
                        <span className="block font-mono text-xs font-bold tracking-[0.16em] text-[var(--color-accent)]">
                          {option.number}
                        </span>
                        <span className="mt-1 block text-sm font-semibold text-[var(--color-ink)]">
                          {option.title}
                        </span>
                        <span className="mt-1 block text-xs leading-relaxed text-[var(--color-ink-muted)]">
                          {option.description}
                        </span>
                      </span>
                    </label>
                  );
                })}
              </div>
              {errors.whyJoin ? (
                <p className="mt-2 text-xs font-medium text-[var(--color-accent)]">
                  {errors.whyJoin}
                </p>
              ) : null}
            </fieldset>

            <div>
              <label
                htmlFor={`${baseId}-portfolioLink`}
                className="block text-sm font-semibold text-[var(--color-ink)]"
              >
                {REGISTRATION_FORM_CONTENT.questions.portfolioLink}
                <span className="ml-2 text-xs font-normal text-[var(--color-ink-muted)]">
                  (Optional)
                </span>
              </label>
              <input
                id={`${baseId}-portfolioLink`}
                name="portfolioLink"
                type="url"
                placeholder="https://your-portfolio-or-social-page.com"
                value={values.portfolioLink}
                onChange={(e) => handleFieldChange('portfolioLink', e.target.value)}
                aria-invalid={Boolean(errors.portfolioLink)}
                className={inputClass}
              />
              {errors.portfolioLink ? (
                <p className="mt-1.5 text-xs font-medium text-[var(--color-accent)]">
                  {errors.portfolioLink}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor={`${baseId}-aboutExperience`}
                className="block text-sm font-semibold text-[var(--color-ink)]"
              >
                {REGISTRATION_FORM_CONTENT.questions.aboutExperience}
                <span className="ml-2 text-xs font-normal text-[var(--color-ink-muted)]">
                  (Optional)
                </span>
              </label>
              <textarea
                id={`${baseId}-aboutExperience`}
                name="aboutExperience"
                rows={4}
                placeholder="Share a brief overview of your creative background and experience"
                value={values.aboutExperience}
                onChange={(e) => handleFieldChange('aboutExperience', e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        )}

        {!showAllMode && step === 4 && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-[var(--color-paper-border)] bg-white p-6">
              <div className="flex items-center justify-between border-b border-[var(--color-paper-border)] pb-3">
                <h4 className="font-display text-lg font-bold text-[var(--color-ink)]">
                  Review Your Answers
                </h4>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[var(--color-accent)] hover:underline"
                >
                  <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Edit Details</span>
                </button>
              </div>
              <dl className="mt-4 space-y-4 text-sm">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <dt className="font-semibold text-[var(--color-ink-muted)]">Full Name</dt>
                    <dd className="mt-1 font-medium text-[var(--color-ink)]">{values.fullName}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[var(--color-ink-muted)]">Phone / WhatsApp</dt>
                    <dd className="mt-1 font-medium text-[var(--color-ink)]">{values.phone}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[var(--color-ink-muted)]">Email Address</dt>
                    <dd className="mt-1 break-all font-medium text-[var(--color-ink)]">
                      {values.email}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[var(--color-ink-muted)]">City &amp; State</dt>
                    <dd className="mt-1 font-medium text-[var(--color-ink)]">{values.location}</dd>
                  </div>
                </div>

                <div className="border-t border-[var(--color-paper-border)] pt-4">
                  <div className="flex items-center justify-between">
                    <dt className="font-semibold text-[var(--color-ink-muted)]">
                      Creative Category
                    </dt>
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="cursor-pointer text-xs font-semibold text-[var(--color-accent)] hover:underline"
                    >
                      Edit
                    </button>
                  </div>
                  <dd className="mt-1.5 text-[var(--color-ink)]">
                    {values.creativeCategory}
                  </dd>
                </div>

                {values.otherSkills.trim() ? (
                  <div>
                    <dt className="font-semibold text-[var(--color-ink-muted)]">
                      Other Creative Skills
                    </dt>
                    <dd className="mt-1 text-[var(--color-ink)]">{values.otherSkills}</dd>
                  </div>
                ) : null}

                <div>
                  <dt className="font-semibold text-[var(--color-ink-muted)]">
                    Connection Interests ({values.connectTopics.length})
                  </dt>
                  <dd className="mt-1 text-[var(--color-ink)]">
                    {values.connectTopics.join('; ')}
                  </dd>
                </div>

                <div className="border-t border-[var(--color-paper-border)] pt-4">
                  <div className="flex items-center justify-between">
                    <dt className="font-semibold text-[var(--color-ink-muted)]">
                      Why You Want to Join
                    </dt>
                    <button
                      type="button"
                      onClick={() => setStep(3)}
                      className="cursor-pointer text-xs font-semibold text-[var(--color-accent)] hover:underline"
                    >
                      Edit
                    </button>
                  </div>
                  <dd className="mt-1 text-[var(--color-ink)]">{values.whyJoin}</dd>
                </div>

                {values.portfolioLink.trim() ? (
                  <div>
                    <dt className="font-semibold text-[var(--color-ink-muted)]">
                      Portfolio / Social Link
                    </dt>
                    <dd className="mt-1 break-all text-[var(--color-ink)]">
                      {values.portfolioLink}
                    </dd>
                  </div>
                ) : null}

                {values.aboutExperience.trim() ? (
                  <div>
                    <dt className="font-semibold text-[var(--color-ink-muted)]">
                      About &amp; Creative Experience
                    </dt>
                    <dd className="mt-1 text-[var(--color-ink)]">{values.aboutExperience}</dd>
                  </div>
                ) : null}
              </dl>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-4 border-t border-[var(--color-paper-border)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          {!showAllMode && step > 1 ? (
            <button
              type="button"
              onClick={handlePrevStep}
              className="inline-flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--color-ink)]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[var(--color-ink)] hover:border-[var(--color-ink)]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Previous</span>
            </button>
          ) : (
            <span className="text-xs text-[var(--color-ink-muted)]">
              {INTEGRATION_CONFIG.registration.mode === 'unconfigured'
                ? 'Frontend-only preview: responses are validated in-browser.'
                : 'Ready to submit to configured registration endpoint.'}
            </span>
          )}

          {!showAllMode && step < 4 ? (
            <button
              type="button"
              onClick={handleNextStep}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-7 py-3 text-sm font-semibold text-[var(--color-platinum)] transition-colors duration-200 hover:bg-[var(--color-accent-hover)]"
            >
              <span>{step === 3 ? 'Review Answers' : 'Continue'}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-8 py-3 text-sm font-semibold text-[var(--color-platinum)] transition-colors duration-200 hover:bg-[var(--color-accent-hover)] disabled:opacity-60"
            >
              <span>{isSubmitting ? 'Submitting...' : 'Submit Registration'}</span>
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
