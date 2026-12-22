// Jotter service worker: the whole app is kept on the device, so it opens instantly and works with no signal.
// It quietly checks for a newer version each time it's opened; the new version is used from the next launch.
const VERSION = 'jotter-3f016b3bcd', FILES = ["./","index.html","manifest.webmanifest","css/fonts.css","js/app.js","js/art.js","js/maths.js","js/reading-gcse.js","js/reading-lower.js","js/reading-upper.js","js/science-gcse.js","js/science-ks12.js","js/science-ks3.js","js/pwa.js","icons/icon-180.png","icons/icon-192.png","icons/icon-512.png","icons/maskable-512.png"];
self.addEventListener('install', e => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION && k.startsWith('jotter-')).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url), fonts = /fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (u.origin !== location.origin && !fonts) return;
  if (r.mode === 'navigate') { e.respondWith(caches.match('index.html').then(hit => hit || fetch(r))); return; }
  // cached copy first; refresh the cache in the background
  e.respondWith(caches.open(fonts ? 'jotter-fonts' : VERSION).then(c => c.match(r, { ignoreSearch: !fonts }).then(hit => {
    const net = fetch(r).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone()); return res; }).catch(() => hit);
    return hit || net;
  })));
});
