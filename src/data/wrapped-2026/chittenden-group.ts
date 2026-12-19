import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Chittenden Group" (0:46.4, 8 scenes).
const data: Wrapped = {
  slug: 'chittenden-group',
  client: 'Chittenden Group Insurance',
  intro:
    'Your website drew thousands of visitors, people called and emailed you through it, and Google kept showing you to searchers. Here are the moments that stood out.',
  highlights: [
    { value: '18,857', label: 'Pages viewed' },
    { value: '16', label: 'People reached out' },
    { value: '39.4K', label: 'Times you showed up in Google search' },
  ],
  video: { src: '/videos/2026-wrapped/chittenden-group.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '18,857', label: 'Pages viewed on your website in 2026' },
    subhead: 'Thousands of people came to look around.',
    stats: [
      { value: '11,403', label: 'Visits' },
      { value: '9,665', label: 'Different people' },
      { value: '25', label: 'Seconds per visit' },
    ],
  },

  leads: {
    headline: '16 people reached out to you through your website.',
    hero: { value: '16', label: 'People reached out' },
    bars: [
      { value: '8', label: 'Phone calls' },
      { value: '7', label: 'Emails' },
      { value: '1', label: 'Forms' },
    ],
    note: 'Tracked since November 2026',
  },

  search: {
    headline: 'Google kept putting you in front of searchers.',
    hero: { value: '39.4K', label: 'Times you showed up in Google search' },
    subhead: 'Here’s how people found you on Google and AI.',
    stats: [
      { value: '1,289', label: 'Clicks from Google search' },
      { value: '2,814', label: 'Visits from search engines' },
      { value: '15.8', label: 'Average Google position' },
      { value: '26', label: 'Visits from AI assistants' },
    ],
  },
};

export default data;
