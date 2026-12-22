/* Costline offline support. The network copy wins, so a new version shows on the next open;
   the saved copy is used when offline or when the network takes over 3 seconds.
   Expense data is not stored here: it stays in localStorage. */
const CACHE = 'costline-v4';
const FILES = ['./', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  /* other apps on this github.io address share cache storage: only remove our own */
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('costline-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const {request: r} = e;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  const page = r.mode === 'navigate', key = page ? './' : r;
  const net = fetch(page ? new Request(r.url, {cache: 'no-cache'}) : r).then(async res => {
    if (res.ok) await (await caches.open(CACHE)).put(key, res.clone());
    return res;
  });
  e.waitUntil(net.catch(() => {}));
  e.respondWith((async () => {
    const saved = await (await caches.open(CACHE)).match(key);
    if (!saved) return net;
    return Promise.race([net.catch(() => saved), new Promise(ok => setTimeout(ok, 3000, saved))]);
  })());
});
