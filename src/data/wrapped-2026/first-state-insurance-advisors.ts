import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "First State Insurance Advisors" (0:46.4, 8 scenes).
const data: Wrapped = {
  slug: 'first-state-insurance-advisors',
  client: 'First State Insurance Advisors',
  intro:
    'Your new website went live in late June, and people found it through search engines and by typing in your address. Here are the moments that stood out.',
  highlights: [
    { value: '1,304', label: 'Pages viewed' },
    { value: '4', label: 'Businesses asked for a quote' },
    { value: '228', label: 'Visits from search engines' },
  ],
  video: { src: '/videos/2026-wrapped/first-state-insurance-advisors.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '1,304', label: 'Pages viewed on your new website since it launched in late June' },
    subhead: 'People came to look around.',
    stats: [
      { value: '854', label: 'Visits' },
      { value: '703', label: 'Different people' },
      { value: '30', label: 'Seconds per visit' },
    ],
  },

  leads: {
    headline: '4 businesses asked for a quote.',
    hero: { value: '4', label: 'Businesses asked for a quote' },
    bars: [{ value: '4', label: 'Business' }],
    note: 'From your lead tracker, since late October 2026',
  },

  search: {
    headline: 'People found your new website.',
    hero: { value: '228', label: 'Visits that came from search engines' },
  },

  traffic: {
    headline: 'Here’s where your visitors came from.',
    bars: [
      { value: '601', label: 'Typed your address or used a bookmark' },
      { value: '228', label: 'Came from Google and other search engines' },
      { value: '22', label: 'Clicked a link on another website' },
      { value: '1', label: 'Came from an AI assistant' },
    ],
  },
};

export default data;
