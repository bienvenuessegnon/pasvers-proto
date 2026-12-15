// Pasvers : service worker (portée /app/). Coquille en cache ; données en « réseau d'abord ».
const CACHE = 'pasvers-app-v3';
const SHELL = ['./','index.html','styles.css','app.js','manifest.webmanifest','../data/opportunites.json','../favicon.svg',
  '../img/pasvers-horizontal-color.svg','../icons/icon-192.png','../icons/icon-512.png',
  '../fonts/Poppins-Medium.woff2','../fonts/Poppins-SemiBold.woff2','../fonts/Poppins-Bold.woff2',
  '../fonts/Inter-Regular.woff2','../fonts/Inter-Medium.woff2','../fonts/Inter-SemiBold.woff2','../fonts/Inter-Bold.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  const isData = req.url.includes('/data/') || req.mode === 'navigate';
  if (isData) {
    e.respondWith(fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; })
      .catch(() => caches.match(req, { ignoreSearch: true }).then(hit => hit || caches.match('index.html'))));
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(res => { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); return res; })));
});
