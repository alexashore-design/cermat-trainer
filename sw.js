const CACHE_NAME = 'cermat5-v1';
const ASSETS = ['./', './index.html', './manifest.json', './tasks.json'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', e => {
  if (e.request.url.includes('generativelanguage.googleapis.com')) {
    return; // Always network for Gemini API
  }
  e.respondWith(
    caches.match(e.request).then(res => res || fetch(e.request))
  );
});
