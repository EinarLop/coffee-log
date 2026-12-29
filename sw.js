// Network first so updates show up; the cached copy keeps the app working offline,
// and takes over after 3 s when the network hangs (weak cellular).
const FILES = ['./', 'index.html', 'manifest.json', 'apple-touch-icon.png', 'icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open('coffee').then(c => c.addAll(FILES))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const cached = () => caches.match(e.request, { ignoreSearch: true });
  const net = fetch(e.request)
    .then(r => { const copy = r.clone(); caches.open('coffee').then(c => c.put(e.request, copy)); return r; });
  const slow = new Promise(done => setTimeout(done, 3000)).then(cached).then(r => r || net);
  e.waitUntil(net.catch(() => {})); // a late answer still updates the cache
  e.respondWith(Promise.race([net, slow]).catch(async () => (await cached()) || Response.error()));
});
