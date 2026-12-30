// Five Worlds service worker — offline cache (cache-first, network fallback).
const CACHE = 'fiveworlds-v1';
const ASSETS = [
  'index.html', 'kenooz.html', 'reem.html', 'amima.html', 'fatima.html', 'mom.html',
  'css/base.css', 'js/engine.js', 'js/songs.js',
  'js/content/worlds-meta.js', 'js/content/kenooz.js', 'js/content/reem.js', 'js/content/amima.js', 'js/content/fatima.js', 'js/content/mom.js',
  'manifest.webmanifest'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(ASSETS.map((a) => new Request(a, { cache: 'reload' })))).then(() => self.skipWaiting()).catch(() => self.skipWaiting()));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.location.origin)) return;
  e.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.ok && (req.destination === 'script' || req.destination === 'style' || req.destination === 'document')) {
          const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      }).catch(() => caches.match('index.html'));
    })
  );
});
