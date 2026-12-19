import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Regan Agency" (1:00.2, 10 scenes).
const data: Wrapped = {
  slug: 'regan-agency',
  client: 'Regan Agency',
  intro:
    'Your website, your blog and your social feeds brought people your way this year. Here are the moments that stood out.',
  highlights: [
    { value: '2,052', label: 'Visits to your website since June 2026' },
    { value: '9', label: 'People reached out' },
    { value: '1,341', label: 'Times your social posts were seen' },
  ],
  video: { src: '/videos/2026-wrapped/regan-agency.mp4' },

  website: {
    headline: 'People found their way to your website.',
    hero: { value: '2,052', label: 'Visits to your website since June 2026' },
  },

  leads: {
    headline: '9 people reached out to you through your website.',
    hero: { value: '9', label: 'People reached out' },
    bars: [
      { value: '6', label: 'Forms' },
      { value: '3', label: 'Phone calls' },
    ],
    note: 'Tracked since November 2026',
  },

  blog: {
    headline: 'Your blog was read 109 times.',
    hero: { value: '109', label: 'Blog reads' },
    topPost: {
      title: 'What Is Cemetery Property Insurance? Coverage Explained',
      views: '18',
    },
  },

  search: {
    headline: 'People found your website on their own.',
    hero: { value: '533', label: 'Visits that came from search engines' },
  },

  traffic: {
    headline: 'Here’s where your visitors came from.',
    bars: [
      { value: '1,359', label: 'Typed your address or used a bookmark' },
      { value: '533', label: 'Came from Google and other search engines' },
      { value: '91', label: 'Came from social media' },
      { value: '62', label: 'Clicked a link on another website' },
    ],
  },

  social: {
    headline: 'Your posts kept showing up in people’s feeds.',
    hero: { value: '1,341', label: 'Times your social posts were seen' },
    subhead: 'Your social media performance.',
    stats: [
      { value: '208', label: 'Posts published' },
      { value: '25', label: 'Clicks on your posts' },
      { value: '32', label: 'Likes and reactions' },
      { value: '5', label: 'Shares of your posts' },
    ],
  },
};

export default data;
