import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Lewis Insurance" (0:46.4, 8 scenes).
const data: Wrapped = {
  slug: 'lewis-insurance',
  client: 'Lewis Insurance',
  intro:
    'Your website welcomed thousands of visitors this year, and people reached out for quotes. Here are the moments that stood out.',
  highlights: [
    { value: '4,405', label: 'Pages viewed' },
    { value: '4', label: 'People asked you for a quote' },
    { value: '873', label: 'Visits from search engines' },
  ],
  video: { src: '/videos/2026-wrapped/lewis-insurance.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '4,405', label: 'Pages viewed on your website in 2026' },
    subhead: 'Thousands of people came to look around.',
    stats: [
      { value: '2,547', label: 'Visits' },
      { value: '2,137', label: 'Different people' },
      { value: '29', label: 'Seconds per visit' },
    ],
  },

  leads: {
    headline: '4 people asked you for a quote.',
    hero: { value: '4', label: 'People asked you for a quote' },
    bars: [
      { value: '3', label: 'Quote forms' },
      { value: '1', label: 'Messages' },
    ],
    note: 'From your lead tracker, since late October 2026',
  },

  search: {
    headline: 'People found your website on their own.',
    hero: { value: '873', label: 'Visits that came from search engines' },
  },

  traffic: {
    headline: 'Here’s where your visitors came from.',
    bars: [
      { value: '1,541', label: 'Typed your address or used a bookmark' },
      { value: '873', label: 'Came from Google and other search engines' },
      { value: '54', label: 'Clicked a link on another website' },
      { value: '43', label: 'Came from social media' },
    ],
  },
};

export default data;
