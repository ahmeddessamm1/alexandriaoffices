// Central site settings. Fill GA_ID once Google Analytics is set up (e.g. 'G-XXXXXXX').
export const SITE = {
  domain: 'alexandriaoffices.com',
  url: 'https://alexandriaoffices.com',
  GA_ID: '',
  // Microsoft Clarity project ID (Settings > Overview in clarity.microsoft.com). Empty = Clarity off.
  CLARITY_ID: 'zrc6qd14de',
  // Contact form access key (e.g. Web3Forms). Empty = page shows email fallback.
  FORM_ACCESS_KEY: '',
  CONTACT_EMAIL: 'hello@alexandriaoffices.com',
  // Paste the content value from Google Search Console / Bing Webmaster Tools "HTML tag" verification.
  GOOGLE_SITE_VERIFICATION: '',
  BING_SITE_VERIFICATION: '',
  // Official social profiles once created (used in Organization schema "sameAs").
  SOCIAL_PROFILES: [] as string[],
};

export type Lang = 'en' | 'ar';
export const LANGS: Lang[] = ['en', 'ar'];
