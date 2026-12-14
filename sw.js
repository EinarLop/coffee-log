// Network first so updates show up; the cached copy keeps the app working offline.
const FILES = ['./', 'index.html', 'manifest.json', 'apple-touch-icon.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open('coffee').then(c => c.addAll(FILES))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request)
    .then(r => { const copy = r.clone(); caches.open('coffee').then(c => c.put(e.request, copy)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true })));
});
