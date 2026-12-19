import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Duradek of Colorado" (1:30.2, 15 scenes).
const data: Wrapped = {
  slug: 'duradek-of-colorado',
  client: 'Duradek of Colorado',
  intro:
    'Your website, your Google Ads, your blog, Google search and your social feeds all kept working for you this year. Here are the moments that stood out.',
  highlights: [
    { value: '6,718', label: 'Pages viewed' },
    { value: '27', label: 'People reached out' },
    { value: '142.6K', label: 'Times you showed up in Google search' },
  ],
  video: { src: '/videos/2026-wrapped/duradek-of-colorado.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '6,718', label: 'Pages viewed on your website in 2026' },
    subhead: 'Thousands of people came to look around.',
    stats: [
      { value: '5,126', label: 'Visits' },
      { value: '4,182', label: 'Different people' },
      { value: '54', label: 'Seconds per visit' },
    ],
  },

  leads: {
    headline: '27 people reached out to you through your website.',
    hero: { value: '27', label: 'People reached out' },
    bars: [
      { value: '22', label: 'Forms' },
      { value: '4', label: 'Phone calls' },
      { value: '1', label: 'Emails' },
    ],
    note: 'Tracked since Oct 24, 2026',
  },

  ads: {
    headline: 'Your Google Ads brought in 118 conversions.',
    hero: { value: '118', label: 'Conversions from your ads' },
    stats: [
      { value: '55', label: 'Calls from your ads' },
      { value: '4,181', label: 'Clicks on your ads' },
      { value: '$239.24', label: 'Cost per conversion' },
    ],
  },

  blog: {
    headline: 'Your blog was read 630 times.',
    hero: { value: '630', label: 'Blog reads' },
    topPost: {
      title: 'The Best Color for a Deck in 2026',
      views: '155',
    },
  },

  search: {
    headline: 'Google kept putting you in front of searchers.',
    hero: { value: '142.6K', label: 'Times you showed up in Google search' },
    subhead: 'Here’s how people found you on Google and AI.',
    stats: [
      { value: '396', label: 'Clicks from Google search' },
      { value: '656', label: 'Visits from search engines' },
      { value: '15.5', label: 'Average Google position' },
      { value: '23', label: 'Visits from AI assistants' },
    ],
  },

  gbp: {
    headline: 'People looked you up on Google.',
    hero: { value: '1,487', label: 'Views of your Google Business Profile' },
    subhead: 'Most people who found you asked for directions.',
    bars: [
      { value: '482', label: 'Asked for directions' },
      { value: '32', label: 'Clicked through to your website' },
      { value: '17', label: 'Called you straight from Google' },
    ],
  },

  reviews: {
    headline: 'Your clients keep giving you five stars.',
    hero: { value: '5.0', label: 'Average Google rating' },
    stats: [{ value: '2', label: 'New reviews in 2026' }],
  },

  social: {
    headline: 'Your posts kept showing up in people’s feeds.',
    hero: { value: '4,725', label: 'Times your social posts were seen' },
    subhead: 'Your social media performance.',
    stats: [
      { value: '331', label: 'Posts published' },
      { value: '55', label: 'Clicks on your posts' },
      { value: '419', label: 'Likes and reactions' },
      { value: '86', label: 'People follow you now' },
    ],
  },
};

export default data;
