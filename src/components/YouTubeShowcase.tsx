import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, Play, RefreshCw, Video } from 'lucide-react';
import { INTEGRATION_CONFIG } from '../config/integrations';
import { EditorialReveal } from './MotionPrimitives';
import { SocialIcon } from './SocialIcons';

export interface YouTubeVideo {
  id: string;
  title: string;
  publishedAt: string;
  url: string;
  thumbnailUrl: string;
  description: string;
}

export interface YouTubeSyncPayload {
  configured: boolean;
  source: 'unconfigured' | 'rss' | 'youtube-api';
  channelId: string | null;
  channelTitle: string | null;
  channelUrl: string;
  syncedAt: string;
  videos: YouTubeVideo[];
  error?: string;
}

function formatPublishDate(isoDate: string): string {
  if (!isoDate) return '';
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return '';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsed);
}

export function YouTubeShowcase() {
  const [payload, setPayload] = useState<YouTubeSyncPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
  const [isPlayingEmbed, setIsPlayingEmbed] = useState(false);
  const [showAllVideos, setShowAllVideos] = useState(false);

  const loadVideos = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    setFetchError(null);
    try {
      const response = await fetch(INTEGRATION_CONFIG.youtube.syncEndpoint, {
        signal,
        headers: { Accept: 'application/json' },
      });
      const data = (await response.json()) as YouTubeSyncPayload;

      if (!response.ok && data.error) {
        setPayload(data);
        setFetchError(data.error);
        return;
      }

      setPayload(data);
      if (data.videos.length > 0) {
        setSelectedVideoId((prev) =>
          prev && data.videos.some((v) => v.id === prev) ? prev : data.videos[0].id
        );
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') {
        return;
      }
      setFetchError('Unable to reach the YouTube sync endpoint right now.');
    } finally {
      if (!signal?.aborted) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadVideos(controller.signal);
    return () => controller.abort();
  }, [loadVideos]);

  const videos = payload?.videos ?? [];
  const activeVideo =
    videos.find((v) => v.id === selectedVideoId) ?? videos[0] ?? null;
  const visibleArchive = showAllVideos ? videos : videos.slice(0, 6);
  const channelLink =
    payload?.channelUrl || INTEGRATION_CONFIG.youtube.channelUrl;

  return (
    <section
      id="youtube-videos"
      className="bg-[var(--color-primary)] text-[var(--color-platinum)]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <EditorialReveal>
          <div className="flex flex-col gap-6 border-b border-[var(--color-border)] pb-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.2em] uppercase text-[var(--color-silver)]">
                <SocialIcon platform="youtube" className="h-4 w-4 text-[var(--color-accent)]" />
                <span>YouTube Channel</span>
                {payload?.configured && !fetchError ? (
                  <span className="ml-1 inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-2.5 py-0.5 text-[10px] tracking-wider text-[var(--color-silver)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                    Auto-Synced
                  </span>
                ) : null}
              </div>

              <h2 className="mt-3 font-display text-3xl font-bold leading-[1.08] sm:text-5xl">
                WATCH OUR CREATIVES{' '}
                <span className="font-serif-editorial font-medium italic text-[var(--color-silver)]">
                  IN MOTION.
                </span>
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[var(--color-text-secondary)]">
                Every new release, workshop highlight, showcase, and creative conversation posted to
                our YouTube channel automatically appears right here.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {channelLink ? (
                <a
                  href={channelLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-2.5 text-xs font-semibold tracking-wide text-[var(--color-platinum)] transition-colors duration-200 hover:bg-[var(--color-accent-hover)] sm:text-sm"
                >
                  <SocialIcon platform="youtube" className="h-4 w-4" />
                  <span>Visit YouTube Channel</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : null}

              <button
                type="button"
                onClick={() => void loadVideos()}
                disabled={loading}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--color-silver)] transition-colors duration-200 hover:border-[var(--color-silver)] hover:text-[var(--color-platinum)] disabled:opacity-60 sm:text-sm"
              >
                <RefreshCw
                  className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>{loading ? 'Syncing...' : 'Refresh Feed'}</span>
              </button>
            </div>
          </div>
        </EditorialReveal>

        {/* Loading State */}
        {loading && !payload ? (
          <div className="mt-10 space-y-6" aria-busy="true" aria-label="Loading YouTube videos">
            <div className="aspect-[16/9] w-full animate-pulse rounded-3xl bg-[var(--color-surface)]" />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="aspect-[16/10] animate-pulse rounded-2xl bg-[var(--color-surface)]"
                />
              ))}
            </div>
          </div>
        ) : null}

        {/* Unconfigured Environment State */}
        {!loading && payload && !payload.configured ? (
          <div className="mt-10 rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 sm:p-12">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-primary)] text-[var(--color-accent)]">
                  <Video className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-[var(--color-platinum)]">
                  Connect Your YouTube Channel URL
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                  Add your official YouTube channel URL to{' '}
                  <code className="rounded bg-[var(--color-primary)] px-1.5 py-0.5 text-xs text-[var(--color-silver)]">
                    VITE_SOCIAL_YOUTUBE
                  </code>{' '}
                  or{' '}
                  <code className="rounded bg-[var(--color-primary)] px-1.5 py-0.5 text-xs text-[var(--color-silver)]">
                    YOUTUBE_CHANNEL_URL
                  </code>{' '}
                  in <code className="text-xs text-[var(--color-silver)]">.env.local</code> or
                  Vercel Project Settings. Once added, newly published videos sync automatically
                  without hardcoding.
                </p>
              </div>
            </div>
          </div>
        ) : null}

        {/* Error State */}
        {!loading && fetchError ? (
          <div
            role="alert"
            className="mt-10 rounded-3xl border border-[var(--color-accent)]/60 bg-[var(--color-surface)] p-8"
          >
            <h3 className="font-display text-xl font-bold text-[var(--color-platinum)]">
              Could Not Sync YouTube Feed
            </h3>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">{fetchError}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => void loadVideos()}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-2 text-xs font-semibold text-[var(--color-platinum)] hover:bg-[var(--color-accent-hover)]"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Try Again</span>
              </button>
              {channelLink ? (
                <a
                  href={channelLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[var(--color-border)] px-5 py-2 text-xs font-semibold text-[var(--color-silver)] hover:border-[var(--color-silver)]"
                >
                  <span>Open YouTube Directly</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
        ) : null}

        {/* Empty Channel State */}
        {!loading && !fetchError && payload?.configured && videos.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center sm:p-12">
            <h3 className="font-display text-2xl font-bold text-[var(--color-platinum)]">
              No Videos Published Yet
            </h3>
            <p className="mx-auto mt-2 max-w-xl text-sm text-[var(--color-text-secondary)] sm:text-base">
              The YouTube channel connection is active. As soon as videos are posted on{' '}
              {payload.channelTitle || 'your channel'}, they will appear here automatically.
            </p>
          </div>
        ) : null}

        {/* Active Featured Screening Room + Archive Grid */}
        {activeVideo ? (
          <div className="mt-10 space-y-10">
            <div className="grid grid-cols-1 gap-8 rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 sm:p-6 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-8">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl bg-black">
                  {isPlayingEmbed ? (
                    <iframe
                      title={activeVideo.title}
                      src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(
                        activeVideo.id
                      )}?autoplay=1&rel=0`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="h-full w-full border-0"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setIsPlayingEmbed(true)}
                      aria-label={`Play video: ${activeVideo.title}`}
                      className="group relative block h-full w-full cursor-pointer text-left"
                    >
                      <img
                        src={activeVideo.thumbnailUrl}
                        alt={activeVideo.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-accent)] text-[var(--color-platinum)] shadow-2xl transition-transform duration-200 group-hover:scale-110">
                          <Play className="ml-1 h-7 w-7 fill-current" aria-hidden="true" />
                        </span>
                      </div>
                    </button>
                  )}
                </div>
              </div>

              <div className="flex flex-col justify-between px-2 lg:col-span-4">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] uppercase text-[var(--color-accent)]">
                    <span>Featured Release</span>
                    {formatPublishDate(activeVideo.publishedAt) ? (
                      <>
                        <span aria-hidden="true">&bull;</span>
                        <span className="text-[var(--color-silver)]">
                          {formatPublishDate(activeVideo.publishedAt)}
                        </span>
                      </>
                    ) : null}
                  </div>
                  <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-[var(--color-platinum)]">
                    {activeVideo.title}
                  </h3>
                  {activeVideo.description ? (
                    <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                      {activeVideo.description}
                    </p>
                  ) : null}
                </div>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-[var(--color-border)] pt-5">
                  {!isPlayingEmbed ? (
                    <button
                      type="button"
                      onClick={() => setIsPlayingEmbed(true)}
                      className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full bg-[var(--color-accent)] px-5 py-2 text-xs font-semibold text-[var(--color-platinum)] hover:bg-[var(--color-accent-hover)]"
                    >
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                      <span>Play Here</span>
                    </button>
                  ) : null}
                  <a
                    href={activeVideo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-primary)] px-5 py-2 text-xs font-semibold text-[var(--color-silver)] hover:border-[var(--color-silver)] hover:text-[var(--color-platinum)]"
                  >
                    <span>Watch on YouTube</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {videos.length > 1 ? (
              <div>
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="font-display text-lg font-bold text-[var(--color-platinum)]">
                    All Synced Videos ({videos.length})
                  </h3>
                  {videos.length > 6 ? (
                    <button
                      type="button"
                      onClick={() => setShowAllVideos((prev) => !prev)}
                      className="cursor-pointer text-xs font-semibold tracking-wider uppercase text-[var(--color-silver)] hover:text-[var(--color-accent)]"
                    >
                      {showAllVideos ? 'Show Fewer' : `Show All ${videos.length} Videos`}
                    </button>
                  ) : null}
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {visibleArchive.map((video) => {
                    const isSelected = video.id === activeVideo.id;
                    return (
                      <button
                        key={video.id}
                        type="button"
                        onClick={() => {
                          setSelectedVideoId(video.id);
                          setIsPlayingEmbed(true);
                        }}
                        className={`group flex cursor-pointer flex-col overflow-hidden rounded-2xl border text-left transition-colors duration-200 ${
                          isSelected
                            ? 'border-[var(--color-accent)] bg-[var(--color-surface-elevated)]/40'
                            : 'border-[var(--color-border)] bg-[var(--color-surface)] hover:border-[var(--color-bronze)]'
                        }`}
                      >
                        <div className="relative aspect-[16/9] w-full overflow-hidden bg-black">
                          <img
                            src={video.thumbnailUrl}
                            alt={video.title}
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                          <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/75 text-[var(--color-platinum)] transition-colors group-hover:bg-[var(--color-accent)]">
                            <Play className="ml-0.5 h-4 w-4 fill-current" aria-hidden="true" />
                          </span>
                        </div>
                        <div className="flex-1 p-4">
                          {formatPublishDate(video.publishedAt) ? (
                            <p className="text-[11px] font-semibold tracking-wider uppercase text-[var(--color-bronze)]">
                              {formatPublishDate(video.publishedAt)}
                            </p>
                          ) : null}
                          <h4 className="mt-1.5 line-clamp-2 font-display text-base font-bold text-[var(--color-platinum)]">
                            {video.title}
                          </h4>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
