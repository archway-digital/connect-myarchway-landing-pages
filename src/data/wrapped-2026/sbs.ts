import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "S.B.S." (0:38.9, 7 scenes).
const data: Wrapped = {
  slug: 'sbs',
  client: 'S.B.S. and Platinum Real Estate Network',
  intro:
    'S.B.S. Lien Services, S.B.S. Trust Deed Network and Platinum Real Estate Network kept people coming back all year, on the web and in social feeds. Here are the moments that stood out.',
  highlights: [
    { value: '13,947', label: 'Pages viewed' },
    { value: '7,839', label: 'Times your social posts were seen' },
    { value: '679', label: 'Likes and reactions' },
  ],
  video: { src: '/videos/2026-wrapped/sbs.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '13,947', label: 'Pages viewed across your three websites in 2026' },
    subhead: 'Thousands of people came to look around.',
    stats: [
      { value: '9,183', label: 'Visits' },
      { value: '7,153', label: 'Different people' },
      { value: '25', label: 'Seconds per visit' },
    ],
  },

  social: {
    headline: 'Your posts kept showing up in people’s feeds.',
    hero: { value: '7,839', label: 'Times your social posts were seen' },
    subhead: 'Your social media performance.',
    stats: [
      { value: '279', label: 'Posts published' },
      { value: '351', label: 'Clicks on your posts' },
      { value: '679', label: 'Likes and reactions' },
      { value: '177', label: 'Shares of your posts' },
    ],
  },
};

export default data;
