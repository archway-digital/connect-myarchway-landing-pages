import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Alder Law and ZA Lawyers" (0:38.9, 7 scenes).
const data: Wrapped = {
  slug: 'alder-law-za-lawyers',
  client: 'Alder Law & ZA Lawyers',
  intro:
    'Your two websites stayed busy all year, and most of your visitors found you through Google and other search engines. Here are the moments that stood out.',
  highlights: [
    { value: '91,843', label: 'Pages viewed' },
    { value: '27,652', label: 'Visits from search engines' },
    { value: '12,938', label: 'Typed your address or used a bookmark' },
  ],
  video: { src: '/videos/2026-wrapped/alder-law-za-lawyers.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '91,843', label: 'Pages viewed across your two websites in 2026' },
    subhead: 'People came to look around.',
    stats: [
      { value: '45,636', label: 'Visits' },
      { value: '34,423', label: 'Different people' },
      { value: '38', label: 'Seconds per visit' },
    ],
  },

  search: {
    headline: 'Most people found you on Google.',
    hero: { value: '27,652', label: 'Visits that came from search engines' },
  },

  traffic: {
    headline: 'Here’s where your visitors came from.',
    bars: [
      { value: '27,652', label: 'Came from Google and other search engines' },
      { value: '12,938', label: 'Typed your address or used a bookmark' },
      { value: '2,281', label: 'Came from social media' },
      { value: '1,170', label: 'Clicked a link on another website' },
    ],
  },
};

export default data;
