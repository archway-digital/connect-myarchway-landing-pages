/**
 * 2026 Year in Review ("Wrapped") client pages.
 *
 * One data file per client lives next to this file (`<slug>.ts`, default export
 * of type `Wrapped`). The route `src/pages/2026-wrapped/[slug].astro` picks every
 * file up automatically and renders it with `WrappedPage.astro`, so every page
 * shares one layout and only the data changes.
 *
 * Rules for data files:
 * - Every number, label and quote comes from the client's video script
 *   ("EOY 2026 video scripts and data points"). Do not round, restate or invent.
 * - `value` is the display string exactly as the video shows it ("12,420",
 *   "91.9K", "$239.24", "20.2"). The page animates it from that string.
 * - Leave out any chapter the client's video does not cover. Never add empty ones.
 * - Chapters always render in the fixed order below, whatever order they are
 *   written in the file.
 */

export interface Stat {
  /** Display value exactly as on screen, e.g. "12,420", "91.9K", "$239.24". */
  value: string;
  /** Label exactly as on screen, e.g. "Pages viewed on your website in 2026". */
  label: string;
}

/** Shared shape for every chapter. */
export interface ChapterBase {
  /** The scene's on-screen line, e.g. "Your website was busy this year." */
  headline: string;
  /** The big number for the chapter. */
  hero?: Stat;
  /** Secondary headline for a second scene in the same channel, e.g. "Here's how people found you on Google and AI." */
  subhead?: string;
  /** Grid of supporting numbers. */
  stats?: Stat[];
  /** Ranked breakdown, drawn as horizontal bars (largest first, as in the video). */
  bars?: Stat[];
  /** Small print, e.g. "Tracked since Sept 10, 2026". */
  note?: string;
}

export interface BlogChapter extends ChapterBase {
  topPost?: { title: string; views: string };
}

export interface ReviewsChapter extends ChapterBase {
  quotes?: { quote: string; author: string }[];
}

export interface TopPostsChapter {
  headline: string;
  /** Up to five posts, in the video's order. `network` e.g. "Facebook" when the video shows it. */
  posts: { text: string; clicks: string; reactions: string; network?: string }[];
  /** "And your top post of the year." scene. */
  topPost?: { text: string; clicks: string; reactions: string; meta?: string };
}

export interface Wrapped {
  /** URL slug, lowercase-hyphenated: /2026-wrapped/<slug> */
  slug: string;
  /** Client name as the video cover shows it, e.g. "Arroyo Insurance Services, South Bay". */
  client: string;
  /** One or two sentences for the hero. Plain, warm, specific. No contractions, no em dashes. */
  intro: string;
  /** Exactly three headline numbers for the hero strip, the client's strongest. */
  highlights: [Stat, Stat, Stat];
  /** The client's vertical video. Leave `src`/`embed` empty until the file is ready. */
  video?: {
    /** Self-hosted mp4/webm, e.g. "/videos/2026-wrapped/arroyo-south-bay.mp4". */
    src?: string;
    /** Iframe URL (Vimeo, YouTube Shorts, Wistia) if hosted elsewhere. */
    embed?: string;
    poster?: string;
  };

  website?: ChapterBase;
  leads?: ChapterBase;
  ads?: ChapterBase;
  blog?: BlogChapter;
  search?: ChapterBase;
  traffic?: ChapterBase;
  gbp?: ChapterBase;
  reviews?: ReviewsChapter;
  social?: ChapterBase;
  topPosts?: TopPostsChapter;
}

/** Render order and chapter labels. */
export const CHAPTERS = [
  { key: 'website', label: 'Your website' },
  { key: 'leads', label: 'Leads' },
  { key: 'ads', label: 'Google Ads' },
  { key: 'blog', label: 'Your blog' },
  { key: 'search', label: 'Search' },
  { key: 'traffic', label: 'Where visitors came from' },
  { key: 'gbp', label: 'Google Business Profile' },
  { key: 'reviews', label: 'Reviews' },
  { key: 'social', label: 'Social media' },
  { key: 'topPosts', label: 'Top posts' },
] as const;
