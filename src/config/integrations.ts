/**
 * Frontend-only & Vercel-ready integration configuration.
 *
 * Configure real endpoints, YouTube sync, and social links via environment variables
 * (in `.env.local` locally or Vercel Project Settings -> Environment Variables).
 */

export type RegistrationSubmissionMode = 'unconfigured' | 'json' | 'google-forms';

export type SocialPlatformId =
  | 'facebook'
  | 'tiktok'
  | 'youtube'
  | 'instagram'
  | 'x'
  | 'linkedin';

export interface SocialLinkConfig {
  id: SocialPlatformId;
  label: string;
  envKey: string;
  url: string;
  featured: boolean;
}

const youtubeUrl =
  (import.meta.env.VITE_SOCIAL_YOUTUBE as string | undefined)?.trim() ||
  (import.meta.env.VITE_YOUTUBE_CHANNEL_URL as string | undefined)?.trim() ||
  '';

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
  youtube: {
    channelUrl: youtubeUrl,
    syncEndpoint: '/api/youtube',
  },
  socialLinks: [
    {
      id: 'facebook',
      label: 'Facebook',
      envKey: 'VITE_SOCIAL_FACEBOOK',
      url: (import.meta.env.VITE_SOCIAL_FACEBOOK as string | undefined)?.trim() || '',
      featured: true,
    },
    {
      id: 'tiktok',
      label: 'TikTok',
      envKey: 'VITE_SOCIAL_TIKTOK',
      url: (import.meta.env.VITE_SOCIAL_TIKTOK as string | undefined)?.trim() || '',
      featured: true,
    },
    {
      id: 'youtube',
      label: 'YouTube',
      envKey: 'VITE_SOCIAL_YOUTUBE',
      url: youtubeUrl,
      featured: true,
    },
    {
      id: 'instagram',
      label: 'Instagram',
      envKey: 'VITE_SOCIAL_INSTAGRAM',
      url: (import.meta.env.VITE_SOCIAL_INSTAGRAM as string | undefined)?.trim() || '',
      featured: false,
    },
    {
      id: 'x',
      label: 'X / Twitter',
      envKey: 'VITE_SOCIAL_X',
      url: (import.meta.env.VITE_SOCIAL_X as string | undefined)?.trim() || '',
      featured: false,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      envKey: 'VITE_SOCIAL_LINKEDIN',
      url: (import.meta.env.VITE_SOCIAL_LINKEDIN as string | undefined)?.trim() || '',
      featured: false,
    },
  ] satisfies SocialLinkConfig[],
};
