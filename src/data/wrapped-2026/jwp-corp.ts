import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "JWP Corp" (0:38.9, 7 scenes).
const data: Wrapped = {
  slug: 'jwp-corp',
  client: 'JWP Corp',
  intro:
    'Your website welcomed visitors all year, and about half of them found you through search. Here are the moments that stood out.',
  highlights: [
    { value: '3,130', label: 'Pages viewed' },
    { value: '1,120', label: 'Visits from search engines' },
    { value: '1,125', label: 'Typed your address or used a bookmark' },
  ],
  video: { src: '/videos/2026-wrapped/jwp-corp.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '3,130', label: 'Pages viewed on your website in 2026' },
    subhead: 'Thousands of people came to look around.',
    stats: [
      { value: '2,319', label: 'Visits' },
      { value: '2,191', label: 'Different people' },
      { value: '8', label: 'Seconds per visit' },
    ],
  },

  search: {
    headline: 'Half your visitors found you on Google.',
    hero: { value: '1,120', label: 'Visits that came from search engines' },
  },

  traffic: {
    headline: 'Here’s where your visitors came from.',
    bars: [
      { value: '1,125', label: 'Typed your address or used a bookmark' },
      { value: '1,120', label: 'Came from Google and other search engines' },
      { value: '22', label: 'Clicked a link on another website' },
      { value: '10', label: 'Came from social media' },
    ],
  },
};

export default data;
