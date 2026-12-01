const CACHE_NAME = 'sals-run-v7';
const APP_SHELL = [
  '/',
  '/index.html',
  '/game.html',
  '/manifest.webmanifest',
  '/public/assets/game-sprites.png',
  '/public/assets/game-sprites.json',
  '/public/assets/app-icon-192.png',
  '/public/assets/app-icon-512.png',
  '/assets/sals-run-qr.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .catch(() => undefined)
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
    ))
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET') return;
  // Only handle our own files. Third-party requests (map tiles, etc.) go straight
  // to the network instead of piling up in the offline cache.
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  if (url.pathname === '/game.html' || url.pathname === '/play.html' || url.pathname === '/pour.html' || url.pathname === '/town.html' || url.pathname === '/' || url.pathname === '/index.html') {
    event.respondWith(
      fetch(event.request)
        .then(response => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy)).catch(() => undefined);
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(cached => cached || fetch(event.request).then(response => {
      if (!response.ok) return response;
      const copy = response.clone();
      caches.open(CACHE_NAME).then(cache => cache.put(event.request, copy)).catch(() => undefined);
      return response;
    }))
  );
});
