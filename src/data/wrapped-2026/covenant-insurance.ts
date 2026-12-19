import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Covenant Insurance" (0:46.4, 8 scenes).
const data: Wrapped = {
  slug: 'covenant-insurance',
  client: 'Covenant Insurance',
  intro:
    'Since September, people looked you up on Google, your clients kept leaving reviews and your social posts kept showing up in feeds. Here are the moments that stood out.',
  highlights: [
    { value: '1,192', label: 'Google Business Profile views since September' },
    { value: '38', label: 'New Google reviews since September' },
    { value: '8.7K', label: 'Times your social posts were seen since September' },
  ],
  video: { src: '/videos/2026-wrapped/covenant-insurance.mp4' },

  gbp: {
    headline: 'People looked you up on Google.',
    hero: { value: '1,192', label: 'Views of your Google Business Profile since September' },
    subhead: 'Most people who found you asked for directions.',
    bars: [
      { value: '160', label: 'Asked for directions' },
      { value: '30', label: 'Clicked through to your website' },
      { value: '21', label: 'Called you straight from Google' },
    ],
  },

  reviews: {
    headline: 'Your clients kept leaving reviews.',
    hero: { value: '38', label: 'New Google reviews since September' },
  },

  social: {
    headline: 'Your posts kept showing up in people’s feeds.',
    hero: { value: '8.7K', label: 'Times your social posts were seen since September' },
    subhead: 'Your social media performance.',
    stats: [
      { value: '208', label: 'Posts published' },
      { value: '60', label: 'Clicks on your posts' },
      { value: '375', label: 'Likes and reactions' },
      { value: '466', label: 'People follow you now' },
    ],
  },
};

export default data;
