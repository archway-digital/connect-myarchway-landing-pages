import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Lenz-Balder Insurance" (0:46.4, 8 scenes).
// Note: 1,837 carries two labels in the video (search scene vs traffic scene); kept as shown.
const data: Wrapped = {
  slug: 'lenz-balder-insurance',
  client: 'Lenz-Balder Insurance',
  intro:
    'Your website drew thousands of visitors this year, and 15 people asked you for a quote. Here are the moments that stood out.',
  highlights: [
    { value: '20,508', label: 'Pages viewed' },
    { value: '15', label: 'People asked you for a quote' },
    { value: '1,837', label: 'Visits that came from Google search results' },
  ],
  video: { src: '/videos/2026-wrapped/lenz-balder-insurance.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '20,508', label: 'Pages viewed on your website in 2026' },
    subhead: 'Thousands of people came to look around.',
    stats: [
      { value: '15,441', label: 'Visits' },
      { value: '12,786', label: 'Different people' },
      { value: '13', label: 'Seconds per visit' },
    ],
  },

  leads: {
    headline: '15 people asked you for a quote.',
    hero: { value: '15', label: 'People asked you for a quote' },
    bars: [
      { value: '11', label: 'Personal' },
      { value: '4', label: 'Business' },
    ],
    note: 'From your lead tracker, since late October 2026',
  },

  search: {
    headline: 'People found your website on their own.',
    hero: { value: '1,837', label: 'Visits that came from Google search results' },
  },

  traffic: {
    headline: 'Here’s where your visitors came from.',
    bars: [
      { value: '6,538', label: 'Typed your address or used a bookmark' },
      { value: '6,141', label: 'Clicked a search ad' },
      { value: '1,837', label: 'Came from Google and other search engines' },
      { value: '85', label: 'Clicked a link on another website' },
    ],
  },
};

export default data;
