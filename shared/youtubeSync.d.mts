export interface YouTubeVideoItem {
  id: string;
  title: string;
  publishedAt: string;
  url: string;
  thumbnailUrl: string;
  description: string;
}

export interface YouTubeTarget {
  kind: 'channelId' | 'playlistId' | 'resolveUrl';
  value: string;
  canonicalUrl: string;
}

export interface YouTubeAtomFeedResult {
  channelTitle: string | null;
  channelId: string | null;
  videos: YouTubeVideoItem[];
}

export interface YouTubeSyncResponse {
  configured: boolean;
  source: 'unconfigured' | 'rss' | 'youtube-api';
  channelId: string | null;
  channelTitle: string | null;
  channelUrl: string;
  syncedAt: string;
  videos: YouTubeVideoItem[];
  warning?: string;
  error?: string;
}

export function decodeXmlEntities(input: string): string;
export function parseYouTubeTarget(rawInput: string): YouTubeTarget | null;
export function extractChannelIdFromHtml(html: string): string | null;
export function parseYouTubeAtomFeed(xmlText: string): YouTubeAtomFeedResult;
export function syncYouTubeVideos(options: {
  channelUrl: string;
  apiKey?: string;
  fetchImpl?: typeof fetch;
}): Promise<YouTubeSyncResponse>;
