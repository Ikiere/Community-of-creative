const ALLOWED_YOUTUBE_HOSTS = new Set([
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
]);

const CHANNEL_ID_RE = /^UC[a-zA-Z0-9_-]{22}$/;
const PLAYLIST_ID_RE = /^(?:PL|UU|OL|RD|LL)[a-zA-Z0-9_-]{10,}$/;

export function decodeXmlEntities(input) {
  if (!input) return '';
  return input
    .replace(/&#x([0-9a-fA-F]+);/g, (_, hex) => {
      const code = Number.parseInt(hex, 16);
      return Number.isNaN(code) ? '' : String.fromCodePoint(code);
    })
    .replace(/&#(\d+);/g, (_, dec) => {
      const code = Number.parseInt(dec, 10);
      return Number.isNaN(code) ? '' : String.fromCodePoint(code);
    })
    .replace(/&quot;/g, '"')
    .replace(/&apos;|&#39;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');
}

export function parseYouTubeTarget(rawInput) {
  const trimmed = (rawInput || '').trim();
  if (!trimmed) return null;

  if (CHANNEL_ID_RE.test(trimmed)) {
    return {
      kind: 'channelId',
      value: trimmed,
      canonicalUrl: `https://www.youtube.com/channel/${trimmed}`,
    };
  }

  if (PLAYLIST_ID_RE.test(trimmed)) {
    return {
      kind: 'playlistId',
      value: trimmed,
      canonicalUrl: `https://www.youtube.com/playlist?list=${trimmed}`,
    };
  }

  let candidateUrl = trimmed;
  if (trimmed.startsWith('@')) {
    candidateUrl = `https://www.youtube.com/${trimmed}`;
  } else if (!/^https?:\/\//i.test(trimmed)) {
    candidateUrl = `https://www.youtube.com/${trimmed.replace(/^\/+/, '')}`;
  }

  let parsed;
  try {
    parsed = new URL(candidateUrl);
  } catch {
    return null;
  }

  if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
    return null;
  }

  if (!ALLOWED_YOUTUBE_HOSTS.has(parsed.hostname.toLowerCase())) {
    return null;
  }

  const listParam = parsed.searchParams.get('list');
  if (listParam && PLAYLIST_ID_RE.test(listParam)) {
    return {
      kind: 'playlistId',
      value: listParam,
      canonicalUrl: `https://www.youtube.com/playlist?list=${listParam}`,
    };
  }

  const channelMatch = parsed.pathname.match(/\/channel\/(UC[a-zA-Z0-9_-]{22})/);
  if (channelMatch) {
    return {
      kind: 'channelId',
      value: channelMatch[1],
      canonicalUrl: `https://www.youtube.com/channel/${channelMatch[1]}`,
    };
  }

  const cleanPath = parsed.pathname.replace(/\/(videos|streams|shorts|playlists|featured)\/?$/i, '');
  return {
    kind: 'resolveUrl',
    value: `https://www.youtube.com${cleanPath || '/'}`,
    canonicalUrl: `https://www.youtube.com${cleanPath || '/'}`,
  };
}

export function extractChannelIdFromHtml(html) {
  if (!html) return null;
  const patterns = [
    /<meta[^>]+itemprop=["']identifier["'][^>]+content=["'](UC[a-zA-Z0-9_-]{22})["']/i,
    /<link[^>]+rel=["']canonical["'][^>]+href=["']https:\/\/www\.youtube\.com\/channel\/(UC[a-zA-Z0-9_-]{22})["']/i,
    /"externalId"\s*:\s*"(UC[a-zA-Z0-9_-]{22})"/,
    /"channelId"\s*:\s*"(UC[a-zA-Z0-9_-]{22})"/,
  ];
  for (const pattern of patterns) {
    const match = html.match(pattern);
    if (match?.[1]) {
      return match[1];
    }
  }
  return null;
}

function extractTag(block, tagName) {
  const escaped = tagName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const match = block.match(new RegExp(`<${escaped}[^>]*>([\\s\\S]*?)<\\/${escaped}>`, 'i'));
  return match ? decodeXmlEntities(match[1].trim()) : '';
}

export function parseYouTubeAtomFeed(xmlText) {
  const firstEntryIdx = xmlText.indexOf('<entry>');
  const headerXml = firstEntryIdx >= 0 ? xmlText.slice(0, firstEntryIdx) : xmlText;
  const channelTitle = extractTag(headerXml, 'title') || null;
  const channelId = extractTag(headerXml, 'yt:channelId') || null;

  const entries = [];
  const entryRegex = /<entry>([\s\S]*?)<\/entry>/gi;
  let match;
  while ((match = entryRegex.exec(xmlText)) !== null) {
    const entryXml = match[1];
    const id = extractTag(entryXml, 'yt:videoId');
    if (!id) continue;

    const title = extractTag(entryXml, 'title') || 'Untitled Video';
    const publishedAt = extractTag(entryXml, 'published') || extractTag(entryXml, 'updated');
    const linkMatch = entryXml.match(/<link[^>]+rel=["']alternate["'][^>]+href=["']([^"']+)["']/i);
    const thumbMatch = entryXml.match(/<media:thumbnail[^>]+url=["']([^"']+)["']/i);
    const description = extractTag(entryXml, 'media:description');

    entries.push({
      id,
      title,
      publishedAt,
      url: linkMatch?.[1] || `https://www.youtube.com/watch?v=${id}`,
      thumbnailUrl: thumbMatch?.[1] || `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      description,
    });
  }

  return { channelTitle, channelId, videos: entries };
}

async function fetchWithTimeout(fetchImpl, url, options = {}, timeoutMs = 10000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetchImpl(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchViaYouTubeDataApi({ channelId, playlistId, apiKey, fetchImpl }) {
  let uploadsPlaylistId = playlistId || null;
  let channelTitle = null;

  if (!uploadsPlaylistId && channelId) {
    const chUrl = new URL('https://www.googleapis.com/youtube/v3/channels');
    chUrl.searchParams.set('part', 'snippet,contentDetails');
    chUrl.searchParams.set('id', channelId);
    chUrl.searchParams.set('key', apiKey);

    const chRes = await fetchWithTimeout(fetchImpl, chUrl.toString());
    if (!chRes.ok) {
      throw new Error(`YouTube API channel lookup failed (${chRes.status})`);
    }
    const chData = await chRes.json();
    const item = chData?.items?.[0];
    uploadsPlaylistId = item?.contentDetails?.relatedPlaylists?.uploads || `UU${channelId.slice(2)}`;
    channelTitle = item?.snippet?.title || null;
  }

  if (!uploadsPlaylistId) {
    throw new Error('Could not determine uploads playlist ID.');
  }

  const videos = [];
  let pageToken = '';
  for (let page = 0; page < 4; page += 1) {
    const plUrl = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
    plUrl.searchParams.set('part', 'snippet');
    plUrl.searchParams.set('playlistId', uploadsPlaylistId);
    plUrl.searchParams.set('maxResults', '50');
    plUrl.searchParams.set('key', apiKey);
    if (pageToken) {
      plUrl.searchParams.set('pageToken', pageToken);
    }

    const res = await fetchWithTimeout(fetchImpl, plUrl.toString());
    if (!res.ok) {
      throw new Error(`YouTube API playlistItems failed (${res.status})`);
    }
    const data = await res.json();
    for (const item of data?.items || []) {
      const snippet = item?.snippet;
      const videoId = snippet?.resourceId?.videoId;
      if (!videoId) continue;
      if (!channelTitle && snippet?.channelTitle) {
        channelTitle = snippet.channelTitle;
      }
      const thumbs = snippet?.thumbnails || {};
      const thumbUrl =
        thumbs.maxres?.url ||
        thumbs.standard?.url ||
        thumbs.high?.url ||
        thumbs.medium?.url ||
        `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

      videos.push({
        id: videoId,
        title: snippet?.title || 'Untitled Video',
        publishedAt: snippet?.publishedAt || '',
        url: `https://www.youtube.com/watch?v=${videoId}`,
        thumbnailUrl: thumbUrl,
        description: snippet?.description || '',
      });
    }

    pageToken = data?.nextPageToken || '';
    if (!pageToken) break;
  }

  return { channelTitle, videos };
}

export async function syncYouTubeVideos({ channelUrl, apiKey = '', fetchImpl = fetch }) {
  const trimmedUrl = (channelUrl || '').trim();
  if (!trimmedUrl) {
    return {
      configured: false,
      source: 'unconfigured',
      channelId: null,
      channelTitle: null,
      channelUrl: '',
      syncedAt: new Date().toISOString(),
      videos: [],
    };
  }

  const target = parseYouTubeTarget(trimmedUrl);
  if (!target) {
    throw new Error('Configured YouTube URL must be a valid youtube.com channel or playlist link.');
  }

  let channelId = target.kind === 'channelId' ? target.value : null;
  const playlistId = target.kind === 'playlistId' ? target.value : null;

  if (target.kind === 'resolveUrl') {
    const pageRes = await fetchWithTimeout(fetchImpl, target.value, {
      headers: {
        'User-Agent':
          'Mozilla/5.0 (compatible; CommunityOfCreativesSync/1.0; +https://github.com/Ikiere/Community-of-creative)',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    });
    if (!pageRes.ok) {
      throw new Error(`Could not resolve YouTube channel URL (${pageRes.status}).`);
    }
    const html = await pageRes.text();
    channelId = extractChannelIdFromHtml(html);
    if (!channelId) {
      throw new Error(
        'Unable to extract a YouTube channel ID from the provided URL. Try using the /channel/UC... URL format.'
      );
    }
  }

  let apiWarning;
  const trimmedApiKey = (apiKey || '').trim();

  if (trimmedApiKey && (channelId || playlistId)) {
    try {
      const apiResult = await fetchViaYouTubeDataApi({
        channelId,
        playlistId,
        apiKey: trimmedApiKey,
        fetchImpl,
      });
      return {
        configured: true,
        source: 'youtube-api',
        channelId,
        channelTitle: apiResult.channelTitle,
        channelUrl: target.canonicalUrl,
        syncedAt: new Date().toISOString(),
        videos: apiResult.videos,
      };
    } catch (apiError) {
      apiWarning =
        apiError instanceof Error
          ? `${apiError.message}. Using live YouTube RSS feed instead.`
          : 'YouTube Data API request failed. Using live YouTube RSS feed instead.';
    }
  }

  const feedUrl = playlistId
    ? `https://www.youtube.com/feeds/videos.xml?playlist_id=${encodeURIComponent(playlistId)}`
    : `https://www.youtube.com/feeds/videos.xml?channel_id=${encodeURIComponent(channelId)}`;

  const feedRes = await fetchWithTimeout(fetchImpl, feedUrl, {
    headers: { Accept: 'application/atom+xml, application/xml, text/xml' },
  });
  if (!feedRes.ok) {
    throw new Error(`YouTube RSS feed returned status ${feedRes.status}.`);
  }

  const xmlText = await feedRes.text();
  const parsedFeed = parseYouTubeAtomFeed(xmlText);
  const normalizedFeedChannelId = parsedFeed.channelId
    ? parsedFeed.channelId.startsWith('UC')
      ? parsedFeed.channelId
      : `UC${parsedFeed.channelId}`
    : null;

  return {
    configured: true,
    source: 'rss',
    channelId: channelId || normalizedFeedChannelId,
    channelTitle: parsedFeed.channelTitle,
    channelUrl: target.canonicalUrl,
    syncedAt: new Date().toISOString(),
    videos: parsedFeed.videos,
    ...(apiWarning ? { warning: apiWarning } : {}),
  };
}
