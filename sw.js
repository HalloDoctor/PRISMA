// generated
const CACHE = 'prisma-9164831e22';
const FILES = ["./","assets/icon-192.png","assets/icon-512.png","assets/rook_field.png","assets/title_bg.png","fonts/Inter-Bold.otf","fonts/Inter-Medium.otf","fonts/Inter-SemiBold.otf","index.html","main.js","manifest.webmanifest"];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => { if (e.request.method !== 'GET') return; e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); });
