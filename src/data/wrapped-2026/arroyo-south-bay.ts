import type { Wrapped } from './types';

// Source: EOY 2026 video scripts and data points, "Arroyo South Bay" (1:50.2, 16 scenes).
const data: Wrapped = {
  slug: 'arroyo-south-bay',
  client: 'Arroyo Insurance Services, South Bay',
  intro:
    'Your website, your blog, Google and your social feeds all put in a full year of work. Here are the moments that stood out.',
  highlights: [
    { value: '16,543', label: 'Pages viewed' },
    { value: '39', label: 'People reached out' },
    { value: '266.5K', label: 'Times you showed up in Google search' },
  ],
  video: { src: '/videos/2026-wrapped/arroyo-south-bay.mp4' },

  website: {
    headline: 'Your website was busy this year.',
    hero: { value: '16,543', label: 'Pages viewed on your website in 2026' },
    subhead: 'Thousands of people came to look around.',
    stats: [
      { value: '8,875', label: 'Visits' },
      { value: '6,903', label: 'Different people' },
      { value: '43', label: 'Seconds per visit' },
    ],
  },

  leads: {
    headline: '39 people reached out to you through your website.',
    hero: { value: '39', label: 'People reached out' },
    bars: [
      { value: '15', label: 'Phone calls' },
      { value: '14', label: 'Forms' },
      { value: '10', label: 'Emails' },
    ],
    note: 'Tracked since Sept 10, 2026',
  },

  blog: {
    headline: 'Your blog was read 2,384 times.',
    hero: { value: '2,384', label: 'Blog reads' },
    topPost: {
      title: 'Detailed Guide to Legally Required Employee Benefits in California',
      views: '380',
    },
  },

  search: {
    headline: 'Google kept putting you in front of searchers.',
    hero: { value: '266.5K', label: 'Times you showed up in Google search' },
    subhead: 'Here’s how people found you on Google and AI.',
    stats: [
      { value: '1,224', label: 'Clicks from Google search' },
      { value: '69', label: 'Keywords we target' },
      { value: '17.5', label: 'Average Google position' },
      { value: '61', label: 'Visits from AI assistants' },
    ],
  },

  gbp: {
    headline: 'People looked you up on Google.',
    hero: { value: '1,559', label: 'Views of your Google Business Profile' },
    subhead: 'Most people who found you asked for directions.',
    bars: [
      { value: '487', label: 'Asked for directions' },
      { value: '71', label: 'Clicked through to your website' },
      { value: '21', label: 'Called you straight from Google' },
    ],
  },

  reviews: {
    headline: 'What your clients said on Google.',
    quotes: [
      { quote: 'I’ve had a great experience working with Arroyo Insurance Services – South Bay.', author: 'Brad Comyns' },
      { quote: 'Ryan is great! Helped me save thousands of dollars.', author: 'Christina Montoya' },
      { quote: 'Had a great experience with Arroyo.', author: 'Calvin Chan' },
      { quote: 'Arroyo Insurance Services South Bay has been great to work with and really took care of our company.', author: 'Backflow Test Pros' },
    ],
  },

  social: {
    headline: 'Your posts kept showing up in people’s feeds.',
    hero: { value: '11.3K', label: 'Times your social posts were seen' },
    subhead: 'Your social media performance.',
    stats: [
      { value: '543', label: 'Posts published' },
      { value: '876', label: 'Clicks on your posts' },
      { value: '385', label: 'Likes and reactions' },
      { value: '129', label: 'People follow you now' },
    ],
  },

  topPosts: {
    headline: 'Your five most-loved posts of 2026.',
    posts: [
      { text: 'A great evening of networking, connections, and Oktoberfest fun!', clicks: '280', reactions: '11' },
      { text: 'Nothing like a day at the ballpark with the Arroyo South Bay crew', clicks: '167', reactions: '17' },
      { text: 'With more than 25 years in the insurance industry, Kara Sammons…', clicks: '54', reactions: '68' },
      { text: 'What an incredible few days at Cosmoprof North America Las Vegas!', clicks: '65', reactions: '4' },
      { text: 'A great evening of good conversations, and holiday cheer!', clicks: '47', reactions: '8' },
    ],
    topPost: {
      text: 'A great evening of networking, connections, and Oktoberfest fun!',
      clicks: '280',
      reactions: '11',
    },
  },
};

export default data;
