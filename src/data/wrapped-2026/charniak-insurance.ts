import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Charniak Insurance" (0:46.4, 8 scenes).
const data: Wrapped = {
  slug: 'charniak-insurance',
  client: 'Charniak Insurance',
  intro:
    'Thousands of people visited your website this year, and search engines kept sending more. Here are the moments that stood out.',
  highlights: [
    { value: '5,313', label: 'Pages viewed' },
    { value: '3', label: 'People asked you for a quote' },
    { value: '1,201', label: 'Visits from search engines' },
  ],
  video: { src: '/videos/2026-wrapped/charniak-insurance.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '5,313', label: 'Pages viewed on your website in 2026' },
    subhead: 'Thousands of people came to look around.',
    stats: [
      { value: '3,986', label: 'Visits' },
      { value: '3,349', label: 'Different people' },
      { value: '19', label: 'Seconds per visit' },
    ],
  },

  leads: {
    headline: '3 people asked you for a quote.',
    hero: { value: '3', label: 'People asked you for a quote' },
    bars: [{ value: '3', label: 'Quotes' }],
    note: 'From your lead tracker, since late October 2026',
  },

  search: {
    headline: 'People found your website on their own.',
    hero: { value: '1,201', label: 'Visits that came from search engines' },
  },

  traffic: {
    headline: 'Here’s where your visitors came from.',
    bars: [
      { value: '2,637', label: 'Typed your address or used a bookmark' },
      { value: '1,201', label: 'Came from Google and other search engines' },
      { value: '71', label: 'Clicked a link on another website' },
      { value: '42', label: 'Came from social media' },
    ],
  },
};

export default data;
