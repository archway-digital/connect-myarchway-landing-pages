import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Fidelity Mortgage Lenders" (1:16.4, 13 scenes).
const data: Wrapped = {
  slug: 'fidelity-mortgage-lenders',
  client: 'Fidelity Mortgage Lenders',
  intro:
    'Your website, Google search, your Google Business Profile and your social feeds all brought people your way this year. Here are the moments that stood out.',
  highlights: [
    { value: '26,906', label: 'Pages viewed' },
    { value: '1.05M', label: 'Times you showed up in Google search' },
    { value: '12,158', label: 'Google Business Profile views' },
  ],
  video: { src: '/videos/2026-wrapped/fidelity-mortgage-lenders.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '26,906', label: 'Pages viewed on your website in 2026' },
    subhead: 'Thousands of people came to look around.',
    stats: [
      { value: '19,452', label: 'Visits' },
      { value: '17,138', label: 'Different people' },
      { value: '30', label: 'Seconds per visit' },
    ],
  },

  leads: {
    headline: '11 people asked you about a loan.',
    hero: { value: '11', label: 'People asked you about a loan' },
    bars: [
      { value: '7', label: 'Loan inquiries' },
      { value: '4', label: 'Applications' },
    ],
    note: 'From your lead tracker, since late October 2026',
  },

  search: {
    headline: 'Google kept putting you in front of searchers.',
    hero: { value: '1.05M', label: 'Times you showed up in Google search' },
    subhead: 'Here’s how people found you on Google and AI.',
    stats: [
      { value: '4,447', label: 'Clicks from Google search' },
      { value: '4,190', label: 'Visits from search engines' },
      { value: '29.7', label: 'Average Google position' },
      { value: '19', label: 'Visits from AI assistants' },
    ],
  },

  gbp: {
    headline: 'People looked you up on Google.',
    hero: { value: '12,158', label: 'Views of your Google Business Profile in 2026' },
    subhead: 'Most people who found you asked for directions.',
    bars: [
      { value: '696', label: 'Asked for directions' },
      { value: '459', label: 'Clicked through to your website' },
      { value: '244', label: 'Called you straight from Google' },
    ],
  },

  reviews: {
    headline: 'Your clients kept leaving reviews.',
    hero: { value: '6', label: 'New Google reviews in 2026' },
  },

  social: {
    headline: 'Your posts kept showing up in people’s feeds.',
    hero: { value: '5,903', label: 'Times your social posts were seen' },
    subhead: 'Your social media performance.',
    stats: [
      { value: '584', label: 'Posts published' },
      { value: '207', label: 'Clicks on your posts' },
      { value: '113', label: 'Likes and reactions' },
      { value: '598', label: 'Visits to your site from social media' },
    ],
  },
};

export default data;
