import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Bickerstaff Insurance" (1:17.7, 13 scenes).
const data: Wrapped = {
  slug: 'bickerstaff-insurance',
  client: 'Bickerstaff Insurance',
  intro:
    'Your website, your blog, Google, your Google Business Profile and your social feeds all put in a full year of work. Here are the moments that stood out.',
  highlights: [
    { value: '5,995', label: 'Pages viewed' },
    { value: '71.7K', label: 'Times you showed up in Google search' },
    { value: '7,380', label: 'Times your social posts were seen' },
  ],
  video: { src: '/videos/2026-wrapped/bickerstaff-insurance.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '5,995', label: 'Pages viewed on your website in 2026' },
    subhead: 'Thousands of people came to look around.',
    stats: [
      { value: '3,211', label: 'Visits' },
      { value: '2,341', label: 'Different people' },
      { value: '51', label: 'Seconds per visit' },
    ],
  },

  leads: {
    headline: '6 people reached out to you through your website.',
    hero: { value: '6', label: 'People reached out' },
    bars: [
      { value: '2', label: 'Forms' },
      { value: '2', label: 'Phone calls' },
      { value: '2', label: 'Emails' },
    ],
    note: 'Tracked since November 2026',
  },

  blog: {
    headline: 'Your blog was read 857 times.',
    hero: { value: '857', label: 'Blog reads' },
    topPost: {
      title: 'What Does Business Insurance Cover?',
      views: '86',
    },
  },

  search: {
    headline: 'Google kept putting you in front of searchers.',
    hero: { value: '71.7K', label: 'Times you showed up in Google search' },
    subhead: 'Here’s how people found you on Google and AI.',
    stats: [
      { value: '295', label: 'Clicks from Google search' },
      { value: '507', label: 'Visits from search engines' },
      { value: '30.4', label: 'Average Google position' },
      { value: '26', label: 'Visits from AI assistants' },
    ],
  },

  gbp: {
    headline: 'People looked you up on Google.',
    hero: { value: '2,372', label: 'Views of your Google Business Profile' },
    subhead: 'Most people who found you asked for directions.',
    bars: [
      { value: '580', label: 'Asked for directions' },
      { value: '103', label: 'Clicked through to your website' },
      { value: '57', label: 'Called you straight from Google' },
    ],
  },

  social: {
    headline: 'Your posts kept showing up in people’s feeds.',
    hero: { value: '7,380', label: 'Times your social posts were seen' },
    subhead: 'Your social media performance.',
    stats: [
      { value: '462', label: 'Posts published' },
      { value: '41', label: 'Clicks on your posts' },
      { value: '84', label: 'Likes and reactions' },
      { value: '304', label: 'People follow you now' },
    ],
  },
};

export default data;
