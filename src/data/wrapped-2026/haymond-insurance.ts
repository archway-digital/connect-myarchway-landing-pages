import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Haymond Insurance" (1:08.9, 12 scenes).
const data: Wrapped = {
  slug: 'haymond-insurance',
  client: 'Haymond Insurance',
  intro:
    'Your website, Google search, your two Google Business Profiles and your social feeds all kept people coming to you this year. Here are the moments that stood out.',
  highlights: [
    { value: '45,328', label: 'Pages viewed' },
    { value: '41.5K', label: 'Times you showed up in Google search' },
    { value: '9,519', label: 'Google Business Profile views' },
  ],
  video: { src: '/videos/2026-wrapped/haymond-insurance.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '45,328', label: 'Pages viewed on your website in 2026' },
    subhead: 'Thousands of people came to look around.',
    stats: [
      { value: '39,194', label: 'Visits' },
      { value: '7,021', label: 'Different people' },
      { value: '24', label: 'Seconds per visit' },
    ],
  },

  search: {
    headline: 'Google kept putting you in front of searchers.',
    hero: { value: '41.5K', label: 'Times you showed up in Google search' },
    subhead: 'Here’s how people found you on Google and AI.',
    stats: [
      { value: '948', label: 'Clicks from Google search' },
      { value: '7,732', label: 'Visits from search engines' },
      { value: '12.3', label: 'Average Google position' },
      { value: '45', label: 'Visits from AI assistants' },
    ],
  },

  gbp: {
    headline: 'People looked you up on Google.',
    hero: { value: '9,519', label: 'Views of your two Google Business Profiles' },
    subhead: 'Most people who found you called you.',
    bars: [
      { value: '2,909', label: 'Called you straight from Google' },
      { value: '1,087', label: 'Asked for directions' },
      { value: '666', label: 'Clicked through to your website' },
    ],
  },

  reviews: {
    headline: 'Your clients kept leaving reviews.',
    hero: { value: '5', label: 'New Google reviews in 2026' },
  },

  social: {
    headline: 'Your posts kept showing up in people’s feeds.',
    hero: { value: '36.2K', label: 'Times your social posts were seen' },
    subhead: 'Your social media performance.',
    stats: [
      { value: '478', label: 'Posts published' },
      { value: '889', label: 'Clicks on your posts' },
      { value: '679', label: 'Likes and reactions' },
      { value: '836', label: 'People follow you now' },
    ],
  },
};

export default data;
