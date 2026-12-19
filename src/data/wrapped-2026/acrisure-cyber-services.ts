import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Acrisure Cyber Services" (0:51.4, 9 scenes).
const data: Wrapped = {
  slug: 'acrisure-cyber-services',
  client: 'Acrisure Cyber Services',
  intro:
    'Your new website has been busy since April, and your social posts showed up in feeds all year. Here are the moments that stood out.',
  highlights: [
    { value: '12,420', label: 'Pages viewed' },
    { value: '1,278', label: 'Visits from search engines' },
    { value: '91.9K', label: 'Times your social posts were seen' },
  ],
  video: { src: '/videos/2026-wrapped/acrisure-cyber-services.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '12,420', label: 'Pages viewed on your new website since April 2026' },
    subhead: 'Thousands of people came to look around.',
    stats: [
      { value: '7,803', label: 'Visits' },
      { value: '6,012', label: 'Different people' },
      { value: '23', label: 'Seconds per visit' },
    ],
  },

  search: {
    headline: 'People found your new website.',
    hero: { value: '1,278', label: 'Visits that came from search engines' },
  },

  traffic: {
    headline: 'Here’s where your visitors came from.',
    bars: [
      { value: '5,404', label: 'Typed your address or used a bookmark' },
      { value: '1,278', label: 'Came from Google and other search engines' },
      { value: '579', label: 'Clicked a link on another website' },
      { value: '108', label: 'Came from social media' },
    ],
  },

  social: {
    headline: 'Your posts kept showing up in people’s feeds.',
    hero: { value: '91.9K', label: 'Times your social posts were seen' },
    subhead: 'Your social media performance.',
    stats: [
      { value: '226', label: 'Posts published' },
      { value: '12,628', label: 'Clicks on your posts' },
      { value: '2,898', label: 'Likes and reactions' },
      { value: '596', label: 'Shares of your posts' },
    ],
  },
};

export default data;
