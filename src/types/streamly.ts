/**
 * Core TypeScript types for Streamly.
 * Kept intentionally clean and flat so the app is easy to expand
 * with a real backend API or database later.
 */

export type NavSection = 'home' | 'explore' | 'subscriptions' | 'live';

export type VideoCategory =
  | 'All'
  | 'Gaming'
  | 'Tech'
  | 'Travel'
  | 'Music'
  | 'Food'
  | 'Live Now';

export interface VideoChapter {
  timeSeconds: number;
  label: string;
}

export type ThumbnailStyle =
  | 'photo'
  | 'retro-grid'
  | 'vinyl-wave'
  | 'minimal-code'
  | 'stadium-pulse';

export interface Creator {
  id: string;
  name: string;
  handle: string;
  initials: string;
  verified: boolean;
  subscribers: number;
  bio: string;
  location: string;
  joinedDate: string;
  schedule: string;
  accentColor: string;
  avatarBg: string;
  isLiveNow: boolean;
  links: { label: string; url: string }[];
}

export interface Video {
  id: string;
  title: string;
  description: string;
  creatorId: string;
  category: Exclude<VideoCategory, 'All' | 'Live Now'>;
  views: number;
  likes: number;
  uploadedAt: string;
  /** Total length in seconds (for demo player scrubbing) */
  durationSeconds: number;
  isLive: boolean;
  liveViewers?: number;
  /** Real generated asset URL when thumbnailStyle === 'photo' */
  thumbnailUrl?: string;
  thumbnailStyle: ThumbnailStyle;
  /** Subtitle line shown on custom illustrated thumbnail cards */
  artSubtitle?: string;
  artAccent?: string;
  chapters: VideoChapter[];
  tags: string[];
  captionsSample: string[];
}

export interface VideoComment {
  id: string;
  videoId: string;
  authorName: string;
  authorInitials: string;
  authorBg: string;
  text: string;
  timestamp: string;
  likes: number;
}

export interface ChatMessage {
  id: string;
  user: string;
  color: string;
  text: string;
  time: string;
  isCreator?: boolean;
}

export type AppRoute =
  | { page: 'feed'; section: NavSection }
  | { page: 'watch'; videoId: string }
  | { page: 'creator'; creatorId: string }
  | { page: 'search'; query: string };
