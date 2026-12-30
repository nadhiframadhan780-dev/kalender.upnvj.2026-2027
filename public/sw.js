const CACHE_NAME = 'upnvj-kalender-retired-v3';

self.addEventListener('install', () => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(keys.map((key) => caches.delete(key)));
    }).then(() => self.clients.claim())
  );
});

// Do not serve stale cached calendar pages; always fetch current retired notice.
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  return;
});
