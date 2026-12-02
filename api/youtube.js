import { syncYouTubeVideos } from '../shared/youtubeSync.mjs';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const channelUrl =
    process.env.YOUTUBE_CHANNEL_URL ||
    process.env.VITE_YOUTUBE_CHANNEL_URL ||
    process.env.VITE_SOCIAL_YOUTUBE ||
    '';
  const apiKey = process.env.YOUTUBE_API_KEY || '';

  try {
    const result = await syncYouTubeVideos({ channelUrl, apiKey });
    res.setHeader(
      'Cache-Control',
      result.configured
        ? 'public, s-maxage=300, stale-while-revalidate=600'
        : 'no-store'
    );
    return res.status(200).json(result);
  } catch (error) {
    return res.status(502).json({
      configured: Boolean(channelUrl.trim()),
      source: 'rss',
      channelId: null,
      channelTitle: null,
      channelUrl: channelUrl.trim(),
      syncedAt: new Date().toISOString(),
      videos: [],
      error: error instanceof Error ? error.message : 'Failed to sync YouTube videos.',
    });
  }
}
