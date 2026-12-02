import '@testing-library/jest-dom';
import { vi } from 'vitest';

Object.defineProperty(window, 'scrollTo', {
  value: () => {},
  writable: true,
});

if (!window.matchMedia) {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    }),
  });
}

if (!globalThis.IntersectionObserver) {
  globalThis.IntersectionObserver = class IntersectionObserver {
    readonly root = null;
    readonly rootMargin = '0px';
    readonly thresholds = [0];
    disconnect() {}
    observe() {}
    takeRecords() {
      return [];
    }
    unobserve() {}
  };
}

// Default stub for /api/youtube during jsdom unit tests (overridden per test as needed)
vi.stubGlobal('fetch', async (input: RequestInfo | URL) => {
  const url = typeof input === 'string' ? input : input.toString();
  if (url.includes('/api/youtube')) {
    return new Response(
      JSON.stringify({
        configured: false,
        source: 'unconfigured',
        channelId: null,
        channelTitle: null,
        channelUrl: '',
        syncedAt: '2026-12-02T00:00:00.000Z',
        videos: [],
      }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  }
  return new Response('{}', { status: 200, headers: { 'Content-Type': 'application/json' } });
});
