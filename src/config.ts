// Which copy of the site this build is (set by SITE_URL in astro.config).
const siteUrl = (import.meta.env.SITE || 'https://jibapp.com.au').replace(/\/$/, '');

export const SITE = {
  name: 'Jib',
  domain: new URL(siteUrl).host,
  url: siteUrl,
  // Other names people search for, so "jibapp" as one word finds the site.
  alternateNames: ['Jib app', 'jibapp', 'Jib: DIY & Home Maintenance', 'Jib: Home Improvement Planner'],
  // The brand line (28 Dec 2026, jib_jobs/docs/brand-philosophy.md). 'You know the one.' always travels with it.
  line: 'You know the one.',
  // The one place this line is set. Beside "You know the one." it is always one job, never jobs.
  tagline: 'For the job you’ve been meaning to do.',
  description:
    'Jib is the home maintenance app for the jobs you’ve been meaning to do. Take a photo and it tells you what the job is, whether you can legally do it yourself, what it will cost and where to start.',
  email: 'ommybase@gmail.com',
  abn: '32 407 565 881',
  author: {
    name: 'Thomas Horsey',
    role: 'Founder of Jib',
    url: '/about/',
  },
};

// The App Store rating shown as proof across the site (hero, ads, CTAs).
// Update it here when it changes; checked in App Store Connect.
export const RATING = {
  value: '5.0',
  store: 'App Store',
  checked: '2026-11-23',
};

// Flip these to true the day each store listing goes live. While false,
// every download button becomes a "coming soon" state instead of sending
// people to a store page that doesn't exist yet.
export const STORES = {
  ios: {
    live: true,
    appId: '6814005599',
    // App Store Connect → Analytics → Acquisition → Campaigns → "Generate a
    // campaign link" shows your provider token (pt). Without it, the ct
    // campaign parameter isn't attributed.
    // Read from App Store Connect's campaign link generator, 23 Nov 2026.
    // A public ID (it appears in every campaign link), not a secret.
    providerToken: '129483552',
  },
  android: {
    live: true,
    packageName: 'com.jibjobs.app',
  },
};

// Campaigns are grouped by content cluster rather than per page: Apple only
// reports a campaign once it reaches 5 installs, so per-page campaigns would
// mostly never show up.
export type Campaign = 'summer' | 'home' | 'diy-legal' | 'council-approval' | 'materials' | 'features' | 'home-maintenance' | 'how-to' | 'tools' | 'social' | 'general';

export function iosUrl(campaign: Campaign = 'general'): string {
  const base = `https://apps.apple.com/app/apple-store/id${STORES.ios.appId}`;
  const params = new URLSearchParams({ mt: '8', ct: `web-${campaign}` });
  if (STORES.ios.providerToken) params.set('pt', STORES.ios.providerToken);
  return `${base}?${params.toString()}`;
}

export function androidUrl(campaign: Campaign = 'general'): string {
  const referrer = `utm_source=${SITE.domain}&utm_medium=web&utm_campaign=${campaign}`;
  return `https://play.google.com/store/apps/details?id=${STORES.android.packageName}&referrer=${encodeURIComponent(referrer)}`;
}

export const anyStoreLive = STORES.ios.live || STORES.android.live;

export const HUBS = {
  'diy-legal': {
    title: 'Can I legally DIY it?',
    blurb: 'What electrical, plumbing, gas and waterproofing work you can legally do yourself, and what needs a licensed tradie.',
  },
  'council-approval': {
    title: 'Do I need council approval?',
    blurb: 'Decks, sheds, fences, retaining walls and pergolas: the size and height limits for building without approval.',
  },
  materials: {
    title: 'What do I need to buy?',
    blurb: 'Exact materials lists and quantities for common DIY jobs, in Australian sizes.',
  },
  'how-to': {
    title: 'DIY how-to guides',
    blurb: 'Step-by-step fixes for the jobs every home needs: what to buy, which tools, how long it takes, and when to call a pro.',
  },
  'home-maintenance': {
    title: 'Home maintenance, made simple',
    blurb: 'What to check, clean and service around your home, and how often, so small jobs never become big bills.',
  },
  features: {
    title: 'Jib features, explained',
    blurb: 'How Jib works on real jobs: your inventory, the DIY or Tradie answer, photo-to-plan and more.',
  },
} as const;

export type HubKey = keyof typeof HUBS;
