const CACHE_NAME = 'polzury-v3.1';

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url);

  // Dejar pasar siempre directo a la red todas las consultas a Supabase y métodos distintos de GET
  if (url.hostname.includes('supabase.co') || event.request.method !== 'GET') {
    return;
  }

  // Network-first para los archivos de la app en GitHub Pages
  event.respondWith(
    fetch(event.request).catch(() => caches.match(event.request))
  );
});
