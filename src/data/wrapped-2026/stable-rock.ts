import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Stable Rock" (1:10.2, 12 scenes).
// Stable Rock Solutions. Not the same company as Stable Rock Insurance (stable-rock-insurance.ts).
const data: Wrapped = {
  slug: 'stable-rock',
  client: 'Stable Rock Solutions',
  intro:
    'Your website, your blog, Google and LinkedIn all put in a busy year of work. Here are the moments that stood out.',
  highlights: [
    { value: '34,874', label: 'Pages viewed' },
    { value: '82.4K', label: 'Times you showed up in Google search' },
    { value: '206.9K', label: 'Times your social posts were seen' },
  ],
  video: { src: '/videos/2026-wrapped/stable-rock.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '34,874', label: 'Pages viewed on your website and blog since March 2026' },
    subhead: 'Thousands of people came to look around.',
    stats: [
      { value: '19,325', label: 'Visits' },
      { value: '12,222', label: 'Different people' },
      { value: '37', label: 'Seconds per visit' },
    ],
  },

  blog: {
    headline: 'Your blog was read 4,984 times.',
    hero: { value: '4,984', label: 'Blog reads' },
    topPost: {
      title: 'The Importance of Financial Management for Business Success',
      views: '420',
    },
  },

  search: {
    headline: 'Google kept putting you in front of searchers.',
    hero: { value: '82.4K', label: 'Times you showed up in Google search' },
    subhead: 'Here’s how people found you on Google and AI.',
    stats: [
      { value: '8,872', label: 'Clicks from Google search' },
      { value: '7,945', label: 'Visits from search engines' },
      { value: '9.3', label: 'Average Google position' },
      { value: '33', label: 'Visits from AI assistants' },
    ],
  },

  gbp: {
    headline: 'People looked you up on Google.',
    hero: { value: '2,926', label: 'Views of your New York Google Business Profile' },
    subhead: 'Most people who found you asked for directions.',
    bars: [
      { value: '565', label: 'Asked for directions' },
      { value: '132', label: 'Clicked through to your website' },
      { value: '43', label: 'Called you straight from Google' },
    ],
  },

  social: {
    headline: 'Your posts kept showing up in people’s feeds.',
    hero: { value: '206.9K', label: 'Times your social posts were seen' },
    subhead: 'Your social media performance.',
    stats: [
      { value: '197', label: 'LinkedIn posts published' },
      { value: '11,461', label: 'Clicks on your posts' },
      { value: '4,832', label: 'Likes and reactions' },
      { value: '943', label: 'Shares of your posts' },
    ],
  },
};

export default data;
