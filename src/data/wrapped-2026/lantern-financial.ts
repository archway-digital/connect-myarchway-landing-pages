import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Lantern Financial" (1:11.4, 12 scenes).
// Visitors headline changed from "Thousands of people came to look around." (flagged:
// the scene shows 966 different people).
const data: Wrapped = {
  slug: 'lantern-financial',
  client: 'Lantern Financial',
  intro:
    'Your new website, your Google Business Profile and your social feeds all kept people finding you this year. Here are the moments that stood out.',
  highlights: [
    { value: '2,607', label: 'Pages viewed' },
    { value: '26.3K', label: 'Times you showed up in Google search' },
    { value: '14.1K', label: 'Times your social posts were seen' },
  ],
  video: { src: '/videos/2026-wrapped/lantern-financial.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '2,607', label: 'Pages viewed on your new website since October 2026' },
    subhead: 'People came to look around.',
    stats: [
      { value: '1,227', label: 'Visits' },
      { value: '966', label: 'Different people' },
      { value: '26', label: 'Seconds per visit' },
    ],
  },

  leads: {
    headline: '4 people called you from your new website.',
    hero: { value: '4', label: 'People called you from your new website' },
    bars: [{ value: '4', label: 'Phone calls' }],
    note: 'Tracked since December 2026',
  },

  search: {
    headline: 'Google kept putting you in front of searchers.',
    hero: { value: '26.3K', label: 'Times you showed up in Google search' },
    subhead: 'Here’s how people found you on Google and AI.',
    stats: [
      { value: '537', label: 'Clicks from Google search' },
      { value: '249', label: 'Visits from search engines' },
      { value: '9.9', label: 'Average Google position' },
      { value: '1', label: 'Visit from AI assistants' },
    ],
  },

  gbp: {
    headline: 'People looked you up on Google.',
    hero: { value: '1,818', label: 'Views of your Google Business Profile' },
    subhead: 'Most people who found you asked for directions.',
    bars: [
      { value: '482', label: 'Asked for directions' },
      { value: '103', label: 'Clicked through to your website' },
      { value: '81', label: 'Called you straight from Google' },
    ],
  },

  social: {
    headline: 'Your posts kept showing up in people’s feeds.',
    hero: { value: '14.1K', label: 'Times your social posts were seen' },
    subhead: 'Your social media performance.',
    stats: [
      { value: '311', label: 'Posts published' },
      { value: '147', label: 'Clicks on your posts' },
      { value: '325', label: 'Likes and reactions' },
      { value: '564', label: 'People follow you now' },
    ],
  },
};

export default data;
