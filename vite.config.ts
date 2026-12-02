import { loadEnv, type Plugin } from 'vite';
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { syncYouTubeVideos } from './shared/youtubeSync.mjs';

function youtubeDevSyncPlugin(env: Record<string, string>): Plugin {
  return {
    name: 'youtube-dev-sync',
    configureServer(server) {
      server.middlewares.use('/api/youtube', async (req, res, next) => {
        if ((req as { method?: string }).method !== 'GET') {
          next();
          return;
        }
        const channelUrl =
          env.YOUTUBE_CHANNEL_URL ||
          env.VITE_YOUTUBE_CHANNEL_URL ||
          env.VITE_SOCIAL_YOUTUBE ||
          '';
        const apiKey = env.YOUTUBE_API_KEY || '';

        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        try {
          const payload = await syncYouTubeVideos({ channelUrl, apiKey });
          res.statusCode = 200;
          res.end(JSON.stringify(payload));
        } catch (error) {
          res.statusCode = 502;
          res.end(
            JSON.stringify({
              configured: Boolean(channelUrl.trim()),
              source: 'rss',
              channelId: null,
              channelTitle: null,
              channelUrl: channelUrl.trim(),
              syncedAt: new Date().toISOString(),
              videos: [],
              error:
                error instanceof Error ? error.message : 'Failed to sync YouTube videos.',
            })
          );
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');

  return {
    plugins: [react(), tailwindcss(), youtubeDevSyncPlugin(env)],
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'react-vendor': ['react', 'react-dom', 'react-router-dom'],
            'motion-vendor': ['motion'],
            'icons-vendor': ['lucide-react'],
          },
        },
      },
    },
    test: {
      environment: 'jsdom',
      globals: true,
      setupFiles: './src/test/setup.ts',
      css: false,
      testTimeout: 10000,
    },
  };
});
