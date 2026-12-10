// Offline shell for the remote when it is installed from HTTPS (GitHub Pages). It never caches robot API calls.
const CACHE = 'reachy-remote-v4';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png'];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin || url.pathname.includes('/api/')) return;
  if (event.request.mode === 'navigate') {
    // The page itself: fresh when online, so an update shows at once; the cached copy when offline.
    // 'no-cache' asks the server every time: GitHub Pages lets the browser keep a page for ten minutes,
    // and a fix published in between did not reach the phone (Dec 2026).
    event.respondWith(fetch(event.request.url, { cache: 'no-cache' })
      .then((response) => {
        if (response.ok) caches.open(CACHE).then((cache) => cache.put('./', response.clone()));
        return response;
      })
      .catch(() => caches.match('./')));
    return;
  }
  // Icons and manifest: cached copy first, refreshed in the background.
  event.respondWith(caches.open(CACHE).then(async (cache) => {
    const hit = await cache.match(event.request, { ignoreSearch: true });
    const fresh = fetch(event.request)
      .then((response) => { if (response.ok) cache.put(event.request, response.clone()); return response; })
      .catch(() => hit);
    if (hit) { event.waitUntil(fresh); return hit; }
    return fresh;
  }));
});
