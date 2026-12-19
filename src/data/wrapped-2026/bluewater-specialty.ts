import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Bluewater Specialty" (0:38.9, 7 scenes).
const data: Wrapped = {
  slug: 'bluewater-specialty',
  client: 'Bluewater Specialty',
  intro:
    'Your website welcomed visitors all year, by bookmark, by search and by links from other sites. Here are the moments that stood out.',
  highlights: [
    { value: '1,607', label: 'Pages viewed' },
    { value: '313', label: 'Visits from search engines' },
    { value: '649', label: 'Typed your address or used a bookmark' },
  ],
  video: { src: '/videos/2026-wrapped/bluewater-specialty.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '1,607', label: 'Pages viewed on your website in 2026' },
    subhead: 'People came to look around.',
    stats: [
      { value: '1,015', label: 'Visits' },
      { value: '856', label: 'Different people' },
      { value: '26', label: 'Seconds per visit' },
    ],
  },

  search: {
    headline: 'People found your website on their own.',
    hero: { value: '313', label: 'Visits that came from search engines' },
  },

  traffic: {
    headline: 'Here’s where your visitors came from.',
    bars: [
      { value: '649', label: 'Typed your address or used a bookmark' },
      { value: '313', label: 'Came from Google and other search engines' },
      { value: '33', label: 'Clicked a link on another website' },
      { value: '9', label: 'Came from social media' },
    ],
  },
};

export default data;
