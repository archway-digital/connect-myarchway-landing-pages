import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Boyster Insurance" (0:46.4, 8 scenes).
const data: Wrapped = {
  slug: 'boyster-insurance',
  client: 'Boyster Insurance',
  intro:
    'Your website drew steady traffic, new and existing clients asked you for quotes, and search sent visitors your way. Here are the moments that stood out.',
  highlights: [
    { value: '2,796', label: 'Pages viewed' },
    { value: '47', label: 'People asked you for a quote' },
    { value: '431', label: 'Visits from search engines' },
  ],
  video: { src: '/videos/2026-wrapped/boyster-insurance.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '2,796', label: 'Pages viewed on your website in 2026' },
    subhead: 'Thousands of people came to look around.',
    stats: [
      { value: '1,554', label: 'Visits' },
      { value: '1,143', label: 'Different people' },
      { value: '140', label: 'Seconds per visit' },
    ],
  },

  leads: {
    headline: '47 people asked you for a quote.',
    hero: { value: '47', label: 'People asked you for a quote' },
    bars: [
      { value: '29', label: 'New clients' },
      { value: '18', label: 'Existing' },
    ],
    note: 'From your lead tracker, since November 2026',
  },

  search: {
    headline: 'People found your website on their own.',
    hero: { value: '431', label: 'Visits that came from search engines' },
  },

  traffic: {
    headline: 'Here’s where your visitors came from.',
    bars: [
      { value: '1,061', label: 'Typed your address or used a bookmark' },
      { value: '431', label: 'Came from Google and other search engines' },
      { value: '27', label: 'Came from AI assistants' },
      { value: '19', label: 'Came from social media' },
    ],
  },
};

export default data;
