import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Leland Smith Insurance" (1:22.7, 14 scenes).
const data: Wrapped = {
  slug: 'leland-smith-insurance',
  client: 'Leland Smith Insurance Services',
  intro:
    'Your website, your blog, your five Google Business Profiles and your social feeds all put in a full year of work. Here are the moments that stood out.',
  highlights: [
    { value: '17,893', label: 'Pages viewed' },
    { value: '33', label: 'People reached out' },
    { value: '405.3K', label: 'Times you showed up in Google search' },
  ],
  video: { src: '/videos/2026-wrapped/leland-smith-insurance.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '17,893', label: 'Pages viewed on your website in 2026' },
    subhead: 'Thousands of people came to look around.',
    stats: [
      { value: '11,121', label: 'Visits' },
      { value: '7,991', label: 'Different people' },
      { value: '36', label: 'Seconds per visit' },
    ],
  },

  leads: {
    headline: '33 people reached out to you through your website.',
    hero: { value: '33', label: 'People reached out' },
    bars: [
      { value: '25', label: 'Phone calls' },
      { value: '8', label: 'Forms' },
    ],
    note: 'Tracked since October 2026',
  },

  blog: {
    headline: 'Your blog was read 793 times.',
    hero: { value: '793', label: 'Blog reads' },
    topPost: {
      title: 'Does My Homeowners Insurance Cover the Costs of a Locksmith?',
      views: '94',
    },
  },

  search: {
    headline: 'Google kept putting you in front of searchers.',
    hero: { value: '405.3K', label: 'Times you showed up in Google search' },
    subhead: 'Here’s how people found you on Google and AI.',
    stats: [
      { value: '3,012', label: 'Clicks from Google search' },
      { value: '3,584', label: 'Visits from search engines' },
      { value: '15.7', label: 'Average Google position' },
      { value: '4', label: 'Visits from AI assistants' },
    ],
  },

  gbp: {
    headline: 'People looked you up on Google.',
    hero: { value: '16,097', label: 'Views of your five Google Business Profiles' },
    subhead: 'Most people who found you called you.',
    bars: [
      { value: '3,007', label: 'Called you straight from Google' },
      { value: '2,145', label: 'Asked for directions' },
      { value: '967', label: 'Clicked through to your website' },
    ],
  },

  reviews: {
    headline: 'Your clients kept leaving reviews.',
    hero: { value: '8', label: 'New Google reviews in 2026' },
  },

  social: {
    headline: 'Your posts kept showing up in people’s feeds.',
    hero: { value: '92.3K', label: 'Times your social posts were seen' },
    subhead: 'Your social media performance.',
    stats: [
      { value: '503', label: 'Posts published' },
      { value: '5,021', label: 'Clicks on your posts' },
      { value: '1,060', label: 'Likes and reactions' },
      { value: '1,597', label: 'People follow you now' },
    ],
  },
};

export default data;
