import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Waldorf Risk Solutions and Cathedral International" (0:38.9, 7 scenes).
const data: Wrapped = {
  slug: 'waldorf-cathedral',
  client: 'Waldorf Risk Solutions & Cathedral International',
  intro:
    'Your two websites welcomed thousands of people this year, many of them straight from search. Here are the moments that stood out.',
  highlights: [
    { value: '12,699', label: 'Pages viewed' },
    { value: '6,926', label: 'Different people' },
    { value: '2,029', label: 'Visits from search engines' },
  ],
  video: { src: '/videos/2026-wrapped/waldorf-cathedral.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '12,699', label: 'Pages viewed across your two websites in 2026' },
    subhead: 'Thousands of people came to look around.',
    stats: [
      { value: '7,659', label: 'Visits' },
      { value: '6,926', label: 'Different people' },
      { value: '19', label: 'Seconds per visit' },
    ],
  },

  search: {
    headline: 'People found your websites on their own.',
    hero: { value: '2,029', label: 'Visits that came from search engines' },
  },

  traffic: {
    headline: 'Here’s where your visitors came from.',
    bars: [
      { value: '4,788', label: 'Typed your address or used a bookmark' },
      { value: '2,029', label: 'Came from Google and other search engines' },
      { value: '345', label: 'Clicked a link on another website' },
      { value: '9', label: 'Came from AI assistants' },
    ],
  },
};

export default data;
