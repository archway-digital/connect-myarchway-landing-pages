import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Berger Briggs Insurance" (0:46.4, 8 scenes).
const data: Wrapped = {
  slug: 'berger-briggs-insurance',
  client: 'Berger Briggs Insurance',
  intro:
    'Your website stayed busy all year, and since late October, 12 people reached out to you. Here are the moments that stood out.',
  highlights: [
    { value: '15,845', label: 'Pages viewed' },
    { value: '12', label: 'People reached out' },
    { value: '3,598', label: 'Visits from search engines' },
  ],
  video: { src: '/videos/2026-wrapped/berger-briggs-insurance.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '15,845', label: 'Pages viewed on your website in 2026' },
    subhead: 'Thousands of people came to look around.',
    stats: [
      { value: '10,917', label: 'Visits' },
      { value: '9,868', label: 'Different people' },
      { value: '23', label: 'Seconds per visit' },
    ],
  },

  leads: {
    headline: '12 people reached out to you.',
    hero: { value: '12', label: 'People reached out' },
    bars: [
      { value: '11', label: 'Quotes' },
      { value: '1', label: 'Messages' },
    ],
    note: 'From your lead tracker, since late October 2026',
  },

  search: {
    headline: 'People found your website on their own.',
    hero: { value: '3,598', label: 'Visits that came from search engines' },
  },

  traffic: {
    headline: 'Here’s where your visitors came from.',
    bars: [
      { value: '6,958', label: 'Typed your address or used a bookmark' },
      { value: '3,598', label: 'Came from Google and other search engines' },
      { value: '303', label: 'Clicked a link on another website' },
      { value: '36', label: 'Came from AI assistants' },
    ],
  },
};

export default data;
