import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { YouTubeShowcase } from '../components/YouTubeShowcase';
import {
  extractChannelIdFromHtml,
  parseYouTubeAtomFeed,
  parseYouTubeTarget,
  syncYouTubeVideos,
} from '../../shared/youtubeSync.mjs';

const SAMPLE_ATOM_XML = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns:yt="http://www.youtube.com/xml/schemas/2015" xmlns:media="http://search.yahoo.com/mrss/" xmlns="http://www.w3.org/2005/Atom">
  <yt:channelId>UC1234567890123456789012</yt:channelId>
  <title>Community of Creatives</title>
  <entry>
    <yt:videoId>vidAlpha001</yt:videoId>
    <title>Creative Summit &amp; Exhibition Highlight</title>
    <link rel="alternate" href="https://www.youtube.com/watch?v=vidAlpha001"/>
    <published>2026-11-28T10:00:00+00:00</published>
    <media:group>
      <media:thumbnail url="https://i.ytimg.com/vi/vidAlpha001/hqdefault.jpg"/>
      <media:description>Artists and filmmakers gathering together.</media:description>
    </media:group>
  </entry>
  <entry>
    <yt:videoId>vidBeta002</yt:videoId>
    <title>Fashion &amp; Design Workshop</title>
    <link rel="alternate" href="https://www.youtube.com/watch?v=vidBeta002"/>
    <published>2026-11-15T14:30:00+00:00</published>
    <media:group>
      <media:thumbnail url="https://i.ytimg.com/vi/vidBeta002/hqdefault.jpg"/>
      <media:description>Hands-on workshop session.</media:description>
    </media:group>
  </entry>
</feed>`;

describe('YouTube sync engine (shared/youtubeSync.mjs)', () => {
  it('parses channel IDs, handles, playlists, and rejects non-YouTube URLs', () => {
    expect(parseYouTubeTarget('https://www.youtube.com/channel/UC1234567890123456789012')).toEqual({
      kind: 'channelId',
      value: 'UC1234567890123456789012',
      canonicalUrl: 'https://www.youtube.com/channel/UC1234567890123456789012',
    });

    expect(parseYouTubeTarget('https://www.youtube.com/@CommunityOfCreatives/videos')).toEqual({
      kind: 'resolveUrl',
      value: 'https://www.youtube.com/@CommunityOfCreatives',
      canonicalUrl: 'https://www.youtube.com/@CommunityOfCreatives',
    });

    expect(
      parseYouTubeTarget('https://www.youtube.com/playlist?list=PLabcdef1234567890')
    ).toEqual({
      kind: 'playlistId',
      value: 'PLabcdef1234567890',
      canonicalUrl: 'https://www.youtube.com/playlist?list=PLabcdef1234567890',
    });

    expect(parseYouTubeTarget('https://evil.example.com/@handle')).toBeNull();
    expect(parseYouTubeTarget('http://169.254.169.254/latest/meta-data')).toBeNull();
  });

  it('extracts channel ID from YouTube channel HTML and parses Atom XML', () => {
    const html = '<meta itemprop="identifier" content="UC1234567890123456789012">';
    expect(extractChannelIdFromHtml(html)).toBe('UC1234567890123456789012');

    const parsed = parseYouTubeAtomFeed(SAMPLE_ATOM_XML);
    expect(parsed.channelTitle).toBe('Community of Creatives');
    expect(parsed.channelId).toBe('UC1234567890123456789012');
    expect(parsed.videos).toHaveLength(2);
    expect(parsed.videos[0].title).toBe('Creative Summit & Exhibition Highlight');
    expect(parsed.videos[1].id).toBe('vidBeta002');
  });

  it('resolves a handle URL and syncs RSS feed automatically', async () => {
    const fakeFetch = vi.fn(async (url: string | URL | Request) => {
      const u = url.toString();
      if (u.includes('/@CommunityOfCreatives')) {
        return new Response(
          '<html><head><meta itemprop="identifier" content="UC1234567890123456789012"></head></html>',
          { status: 200 }
        );
      }
      if (u.includes('feeds/videos.xml?channel_id=UC1234567890123456789012')) {
        return new Response(SAMPLE_ATOM_XML, { status: 200 });
      }
      return new Response('Not Found', { status: 404 });
    });

    const result = await syncYouTubeVideos({
      channelUrl: 'https://www.youtube.com/@CommunityOfCreatives',
      fetchImpl: fakeFetch as unknown as typeof fetch,
    });

    expect(result.configured).toBe(true);
    expect(result.source).toBe('rss');
    expect(result.channelId).toBe('UC1234567890123456789012');
    expect(result.videos).toHaveLength(2);
  });

  it('falls back to live RSS feed if YOUTUBE_API_KEY fails', async () => {
    const fakeFetch = vi.fn(async (url: string | URL | Request) => {
      const u = url.toString();
      if (u.includes('googleapis.com/youtube/v3')) {
        return new Response('API key not valid', { status: 400 });
      }
      if (u.includes('feeds/videos.xml?channel_id=UC1234567890123456789012')) {
        return new Response(SAMPLE_ATOM_XML, { status: 200 });
      }
      return new Response('Not Found', { status: 404 });
    });

    const result = await syncYouTubeVideos({
      channelUrl: 'https://www.youtube.com/channel/UC1234567890123456789012',
      apiKey: 'invalid-test-key',
      fetchImpl: fakeFetch as unknown as typeof fetch,
    });

    expect(result.configured).toBe(true);
    expect(result.source).toBe('rss');
    expect(result.videos).toHaveLength(2);
    expect(result.warning).toMatch(/400/i);
  });
});

describe('YouTubeShowcase UI component', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders setup notice when channel URL is unconfigured', async () => {
    render(<YouTubeShowcase />);
    expect(await screen.findByText(/Connect Your YouTube Channel URL/i)).toBeInTheDocument();
  });

  it('renders synced videos and loads privacy-enhanced embed player on play', async () => {
    const user = userEvent.setup();

    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({
          configured: true,
          source: 'rss',
          channelId: 'UC1234567890123456789012',
          channelTitle: 'Community of Creatives',
          channelUrl: 'https://www.youtube.com/@CommunityOfCreatives',
          syncedAt: '2026-12-02T12:00:00Z',
          videos: [
            {
              id: 'vidAlpha001',
              title: 'Creative Summit Highlight',
              publishedAt: '2026-11-28T10:00:00Z',
              url: 'https://www.youtube.com/watch?v=vidAlpha001',
              thumbnailUrl: 'https://i.ytimg.com/vi/vidAlpha001/hqdefault.jpg',
              description: 'Highlights from the creative summit.',
            },
            {
              id: 'vidBeta002',
              title: 'Fashion & Design Workshop',
              publishedAt: '2026-11-15T14:30:00Z',
              url: 'https://www.youtube.com/watch?v=vidBeta002',
              thumbnailUrl: 'https://i.ytimg.com/vi/vidBeta002/hqdefault.jpg',
              description: 'Workshop highlights.',
            },
          ],
        }),
        { status: 200, headers: { 'Content-Type': 'application/json' } }
      )
    );

    render(<YouTubeShowcase />);

    expect(
      await screen.findByRole('heading', { level: 3, name: /Creative Summit Highlight/i })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Play Here/i }));
    const iframe = screen.getByTitle(/Creative Summit Highlight/i);
    expect(iframe).toHaveAttribute(
      'src',
      'https://www.youtube-nocookie.com/embed/vidAlpha001?autoplay=1&rel=0'
    );

    await user.click(screen.getByRole('button', { name: /Fashion & Design Workshop/i }));
    const switchedIframe = screen.getByTitle(/Fashion & Design Workshop/i);
    expect(switchedIframe).toHaveAttribute(
      'src',
      'https://www.youtube-nocookie.com/embed/vidBeta002?autoplay=1&rel=0'
    );
  });
});
