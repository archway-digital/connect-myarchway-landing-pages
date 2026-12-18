import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "First State Insurance" (1:48.9, 16 scenes).
const data: Wrapped = {
  slug: 'first-state-insurance',
  client: 'First State Insurance Agency Southwest',
  intro:
    'Your website, your blog, your three Google Business Profiles, your reviews and your social feeds all had a big year. Here are the moments that stood out.',
  highlights: [
    { value: '13,943', label: 'Pages viewed' },
    { value: '69', label: 'People reached out' },
    { value: '534.7K', label: 'Times you showed up in Google search' },
  ],
  video: {},

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '13,943', label: 'Pages viewed on your website in 2026' },
    subhead: 'Thousands of people came to look around.',
    stats: [
      { value: '8,192', label: 'Visits' },
      { value: '5,905', label: 'Different people' },
      { value: '33', label: 'Seconds per visit' },
    ],
  },

  leads: {
    headline: '69 people reached out to you through your website.',
    hero: { value: '69', label: 'People reached out' },
    bars: [
      { value: '35', label: 'Phone calls' },
      { value: '19', label: 'Emails' },
      { value: '15', label: 'Forms' },
    ],
    note: 'Tracked since July 21, 2026',
  },

  blog: {
    headline: 'Your blog was read 1,669 times.',
    hero: { value: '1,669', label: 'Blog reads' },
    topPost: {
      title: 'Insurance for an Interstate Moving Truck',
      views: '85',
    },
  },

  search: {
    headline: 'Google kept putting you in front of searchers.',
    hero: { value: '534.7K', label: 'Times you showed up in Google search' },
    subhead: 'Here’s how people found you on Google and AI.',
    stats: [
      { value: '1,191', label: 'Clicks from Google search' },
      { value: '10,384', label: 'Different searches you showed up for' },
      { value: '24.3', label: 'Average Google position' },
      { value: '52', label: 'Visits from AI assistants' },
    ],
  },

  gbp: {
    headline: 'People looked you up on Google.',
    hero: { value: '15,778', label: 'Views of your three Google Business Profiles' },
    subhead: 'Most people who found you asked for directions.',
    bars: [
      { value: '1,440', label: 'Asked for directions' },
      { value: '559', label: 'Called you straight from Google' },
      { value: '358', label: 'Clicked through to your website' },
    ],
  },

  reviews: {
    headline: '102 new Google reviews this year.',
    hero: { value: '102', label: 'New Google reviews in 2026' },
    quotes: [
      { quote: 'Trevor & Jason with First State Insurance Agency Southwest were so helpful and informative.', author: 'Gina Harvey' },
      { quote: 'Thanks to Jen and her fast actions crisis was averted and all is good.', author: 'Randy Lupkes' },
      { quote: 'They were quick to help and took the time to find the best quote that worked for my family.', author: 'Pamela' },
      { quote: 'ALWAYS there when I need them. They have your back and review your policy to try and get you the best rates.', author: 'Melody Morphew' },
    ],
  },

  social: {
    headline: 'Your posts kept showing up in people’s feeds.',
    hero: { value: '100.7K', label: 'Times your social posts were seen' },
    subhead: 'Your social media performance.',
    stats: [
      { value: '563', label: 'Posts published' },
      { value: '4,820', label: 'Clicks on your posts' },
      { value: '679', label: 'Likes and reactions' },
      { value: '1,642', label: 'People follow you now' },
    ],
  },

  topPosts: {
    headline: 'Your five most-loved posts of 2026.',
    posts: [
      { text: 'Proud to be part of the Minnesota Truck & Car Showdown!', clicks: '1,875', reactions: '24', network: 'Facebook' },
      { text: 'We are hiring! First State Insurance is looking for a full-time Customer Service…', clicks: '414', reactions: '17', network: 'Facebook' },
      { text: 'We’re excited to introduce the newest member of our team…', clicks: '311', reactions: '46' },
      { text: 'Meet Justin Martinez, Risk Advisor at First State Insurance!', clicks: '203', reactions: '26' },
      { text: 'We’re pretty excited to see First State Insurance out on the road!', clicks: '184', reactions: '25', network: 'Facebook' },
    ],
    topPost: {
      text: 'Proud to be part of the Minnesota Truck & Car Showdown!',
      clicks: '1,875',
      reactions: '24',
      meta: 'Facebook · July 2026',
    },
  },
};

export default data;
