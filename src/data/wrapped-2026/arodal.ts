import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Arodal" (0:57.7, 10 scenes).
const data: Wrapped = {
  slug: 'arodal',
  client: 'Arodal of Washington',
  intro:
    'Your website, your blog, Google search and your Google Business Profile all kept you in front of people this year. Here are the moments that stood out.',
  highlights: [
    { value: '3,500', label: 'Pages viewed' },
    { value: '5,750', label: 'Times you showed up in Google search' },
    { value: '1,115', label: 'Google Business Profile views' },
  ],
  video: {},

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '3,500', label: 'Pages viewed on your website since May 2026' },
    subhead: 'Thousands of people came to look around.',
    stats: [
      { value: '2,074', label: 'Visits' },
      { value: '1,599', label: 'Different people' },
      { value: '41', label: 'Seconds per visit' },
    ],
  },

  blog: {
    headline: 'Your blog was read 232 times.',
    hero: { value: '232', label: 'Blog reads' },
    topPost: {
      title: 'Commercial Floor Care in Washington: Strip, Wax and Buff',
      views: '31',
    },
  },

  search: {
    headline: 'Google kept putting you in front of searchers.',
    hero: { value: '5,750', label: 'Times you showed up in Google search' },
    subhead: 'Here’s how people found you on Google and AI.',
    stats: [
      { value: '128', label: 'Clicks from Google search' },
      { value: '332', label: 'Visits from search engines' },
      { value: '20.2', label: 'Average Google position' },
      { value: '0', label: 'Visits from AI assistants' },
    ],
  },

  gbp: {
    headline: 'People looked you up on Google.',
    hero: { value: '1,115', label: 'Views of your Google Business Profile' },
    subhead: 'Most people who found you asked for directions.',
    bars: [
      { value: '525', label: 'Asked for directions' },
      { value: '112', label: 'Called you straight from Google' },
      { value: '104', label: 'Clicked through to your website' },
    ],
  },
};

export default data;
