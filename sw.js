// Le site et le lecteur PDF local fonctionnent aussi sans réseau :
// ce service garde la dernière page reçue et les moteurs PDF.js en mémoire locale.
const CACHE_NAME = 'rotation-bar-v2';
const NETWORK_TIMEOUT_MS = 4000;
const PDF_ASSETS = ['./pdf.min.mjs', './pdf.worker.min.mjs'];
const CORE_ASSETS = ['./', './manifest.webmanifest', ...PDF_ASSETS];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(
        CORE_ASSETS.map((url) => cache.add(url).catch(() => {}))
      ))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME && k.startsWith('rotation-bar-')).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  const u = new URL(event.request.url);
  if (u.origin !== location.origin) return;
  const basePath = new URL('./', self.registration.scope).pathname;

  // PDF.js assets: cache-first for fast offline PDF parsing
  if (u.pathname === basePath + 'pdf.min.mjs' || u.pathname === basePath + 'pdf.worker.min.mjs') {
    event.respondWith(
      caches.match(event.request).then((cached) => {
        if (cached) return cached;
        return fetch(event.request).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, copy));
          }
          return res;
        });
      })
    );
    return;
  }

  // Main page navigation: network-first with 4s fallback to cache
  if (event.request.mode === 'navigate' && (u.pathname === basePath || u.pathname === basePath + 'index.html')) {
    event.respondWith(
      caches.match('./').then((cached) => {
        const net = fetch(event.request).then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put('./', copy));
          }
          return res;
        });
        if (!cached) return net;
        net.catch(() => {});
        return Promise.race([
          net,
          new Promise((resolve) => setTimeout(() => resolve(cached), NETWORK_TIMEOUT_MS))
        ]).catch(() => cached);
      })
    );
  }
});
