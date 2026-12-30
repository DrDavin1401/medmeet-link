// Keeps the small forwarding page openable when the internet is weak. The address file is never kept.
const SHELL = ['./', 'icon.svg', 'icon-192.png', 'manifest.webmanifest'];
self.addEventListener('install', (event) => {
  event.waitUntil(caches.open('medmeet-1').then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== location.origin || url.pathname.endsWith('link.json')) return;
  event.respondWith(fetch(event.request).catch(() => caches.match(event.request, { ignoreSearch: true })));
});
