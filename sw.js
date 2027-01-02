// Complété par vite.config.ts au moment de la publication.
const PREFIX = 'parfumerie-';
const CACHE = `${PREFIX}d2b032f5c5fe`;
const FILES = ["./","assets/index-BxaIdvgJ.js","assets/index-DjuYump0.css","icon-192.png","icon-512.png","manifest.webmanifest"];

self.addEventListener('install', (event) => {
  // « reload » évite de garder un ancien fichier du cache HTTP.
  const requests = FILES.map((file) => new Request(file, { cache: 'reload' }));
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(requests)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith(PREFIX) && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return;
  // ignoreVary : certains hébergeurs ajoutent « Vary: Origin », qui ferait manquer le fichier gardé.
  const key = request.mode === 'navigate' ? './' : request;
  event.respondWith(caches.open(CACHE).then((cache) => cache.match(key, { ignoreVary: true })).then((hit) => hit ?? fetch(request)));
});
