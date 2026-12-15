// Pasvers — service worker minimal (hors ligne basique)
const CACHE = 'pasvers-proto-v2';
const SHELL = ['./','index.html','styles.css','app.js','manifest.webmanifest','data/exemple.json','favicon.svg',
  'img/pasvers-horizontal-color.svg','img/pasvers-symbol-color.svg','img/pasvers-stacked-white-on-emerald.svg','img/pasvers-horizontal-mono-white.svg',
  'icons/icon-192.png','icons/icon-512.png','fonts/Poppins-Medium.woff2','fonts/Poppins-SemiBold.woff2','fonts/Poppins-Bold.woff2',
  'fonts/Inter-Regular.woff2','fonts/Inter-Medium.woff2','fonts/Inter-SemiBold.woff2','fonts/Inter-Bold.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
    const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return res;
  }).catch(() => caches.match('index.html'))));
});
