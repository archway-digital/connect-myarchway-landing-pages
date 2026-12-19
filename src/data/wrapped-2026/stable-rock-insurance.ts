import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Stable Rock Insurance" (0:41.4, 7 scenes).
// Stable Rock Insurance Agency Services. Not the same company as Stable Rock Solutions (stable-rock.ts).
const data: Wrapped = {
  slug: 'stable-rock-insurance',
  client: 'Stable Rock Insurance Agency Services',
  intro:
    'Your Inlet Google Business Profile and your LinkedIn posts kept you in front of people all year. Here are the moments that stood out.',
  highlights: [
    { value: '1,272', label: 'Google Business Profile views' },
    { value: '461', label: 'People asked for directions' },
    { value: '5,913', label: 'Times your social posts were seen' },
  ],
  video: { src: '/videos/2026-wrapped/stable-rock-insurance.mp4' },

  gbp: {
    headline: 'People looked you up on Google.',
    hero: { value: '1,272', label: 'Views of your Inlet Google Business Profile' },
    subhead: 'Most people who found you asked for directions.',
    bars: [
      { value: '461', label: 'Asked for directions' },
      { value: '134', label: 'Called you straight from Google' },
      { value: '83', label: 'Clicked through to your website' },
    ],
  },

  social: {
    headline: 'Your posts kept showing up in people’s feeds.',
    hero: { value: '5,913', label: 'Times your social posts were seen' },
    subhead: 'Your social media performance.',
    stats: [
      { value: '66', label: 'LinkedIn posts published' },
      { value: '324', label: 'Clicks on your posts' },
      { value: '153', label: 'Likes and reactions' },
      { value: '9', label: 'Shares of your posts' },
    ],
  },
};

export default data;
