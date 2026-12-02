/**
 * Frontend-only integration configuration.
 *
 * Configure real endpoints and social links via Vite environment variables
 * (e.g. in `.env.local` locally or Vercel Project Settings -> Environment Variables).
 *
 * Google Forms integration guide:
 * 1. Open your Google Form -> Send -> inspect form HTML or pre-filled link to get:
 *    - Form action URL: https://docs.google.com/forms/d/e/<FORM_ID>/formResponse
 *    - Field entry IDs (entry.123456789) for questions 1-10.
 * 2. Set `VITE_REGISTRATION_MODE=google-forms` and `VITE_REGISTRATION_ENDPOINT=<formResponse URL>`,
 *    plus the corresponding `VITE_GF_ENTRY_*` variables, OR set `VITE_REGISTRATION_MODE=json`
 *    with a custom backend / Formspree / serverless webhook URL in `VITE_REGISTRATION_ENDPOINT`.
 */

export type RegistrationSubmissionMode = 'unconfigured' | 'json' | 'google-forms';

export interface SocialLinkConfig {
  id: 'instagram' | 'x' | 'youtube' | 'linkedin';
  label: string;
  url: string;
}

export const INTEGRATION_CONFIG = {
  registration: {
    mode: ((import.meta.env.VITE_REGISTRATION_MODE as RegistrationSubmissionMode | undefined) ||
      (import.meta.env.VITE_REGISTRATION_ENDPOINT ? 'json' : 'unconfigured')) as RegistrationSubmissionMode,
    endpoint: (import.meta.env.VITE_REGISTRATION_ENDPOINT as string | undefined)?.trim() || '',
    googleFormEntries: {
      fullName: (import.meta.env.VITE_GF_ENTRY_FULL_NAME as string | undefined) || '',
      phone: (import.meta.env.VITE_GF_ENTRY_PHONE as string | undefined) || '',
      email: (import.meta.env.VITE_GF_ENTRY_EMAIL as string | undefined) || '',
      location: (import.meta.env.VITE_GF_ENTRY_LOCATION as string | undefined) || '',
      creativeCategories: (import.meta.env.VITE_GF_ENTRY_CATEGORIES as string | undefined) || '',
      otherSkills: (import.meta.env.VITE_GF_ENTRY_OTHER_SKILLS as string | undefined) || '',
      connectTopics: (import.meta.env.VITE_GF_ENTRY_CONNECT_TOPICS as string | undefined) || '',
      whyJoin: (import.meta.env.VITE_GF_ENTRY_WHY_JOIN as string | undefined) || '',
      portfolioLink: (import.meta.env.VITE_GF_ENTRY_PORTFOLIO as string | undefined) || '',
      aboutExperience: (import.meta.env.VITE_GF_ENTRY_EXPERIENCE as string | undefined) || '',
    },
  },
  contact: {
    endpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() || '',
  },
  socialLinks: [
    {
      id: 'instagram' as const,
      label: 'Instagram',
      url: (import.meta.env.VITE_SOCIAL_INSTAGRAM as string | undefined)?.trim() || '',
    },
    {
      id: 'x' as const,
      label: 'X / Twitter',
      url: (import.meta.env.VITE_SOCIAL_X as string | undefined)?.trim() || '',
    },
    {
      id: 'youtube' as const,
      label: 'YouTube',
      url: (import.meta.env.VITE_SOCIAL_YOUTUBE as string | undefined)?.trim() || '',
    },
    {
      id: 'linkedin' as const,
      label: 'LinkedIn',
      url: (import.meta.env.VITE_SOCIAL_LINKEDIN as string | undefined)?.trim() || '',
    },
  ] satisfies SocialLinkConfig[],
};
