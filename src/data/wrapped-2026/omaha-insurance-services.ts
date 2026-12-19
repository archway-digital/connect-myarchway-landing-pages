import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Omaha Insurance Services" (1:03.9, 11 scenes).
const data: Wrapped = {
  slug: 'omaha-insurance-services',
  client: 'Omaha Insurance Services',
  intro:
    'Your website, Google search and your Google Business Profile kept people finding you all year, and your clients kept leaving reviews. Here are the moments that stood out.',
  highlights: [
    { value: '17,060', label: 'Pages viewed' },
    { value: '92', label: 'People reached out' },
    { value: '1.5M', label: 'Times you showed up in Google search' },
  ],
  video: { src: '/videos/2026-wrapped/omaha-insurance-services.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '17,060', label: 'Pages viewed on your website in 2026' },
    subhead: 'Thousands of people came to look around.',
    stats: [
      { value: '9,948', label: 'Visits' },
      { value: '7,563', label: 'Different people' },
      { value: '39', label: 'Seconds per visit' },
    ],
  },

  leads: {
    headline: '92 people reached out to you through your website.',
    hero: { value: '92', label: 'People reached out' },
    bars: [
      { value: '50', label: 'Quote and contact forms' },
      { value: '22', label: 'Phone calls' },
      { value: '20', label: 'Emails' },
    ],
    note: 'Tracked since October 2026',
  },

  search: {
    headline: 'Google kept putting you in front of searchers.',
    hero: { value: '1.5M', label: 'Times you showed up in Google search' },
    subhead: 'Here’s how people found you on Google and AI.',
    stats: [
      { value: '3,145', label: 'Clicks from Google search' },
      { value: '3,405', label: 'Visits from search engines' },
      { value: '16.6', label: 'Average Google position' },
      { value: '43', label: 'Visits from AI assistants' },
    ],
  },

  gbp: {
    headline: 'People looked you up on Google.',
    hero: { value: '62.0K', label: 'Views of your Google Business Profile' },
    subhead: 'Most people who found you clicked through to your website.',
    bars: [
      { value: '965', label: 'Clicked through to your website' },
      { value: '578', label: 'Called you straight from Google' },
      { value: '531', label: 'Asked for directions' },
    ],
  },

  reviews: {
    headline: 'Your clients kept leaving reviews.',
    hero: { value: '14', label: 'New Google reviews in 2026' },
  },
};

export default data;
