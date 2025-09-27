const CACHE_NAME = 'ruleta-trainer-v1';
const urlsToCache = [
  '/',
  '/frontend/src/pages/index.html',
  '/frontend/src/pages/login.html',
  '/frontend/src/pages/register.html',
  '/frontend/src/pages/main.html',
  '/frontend/src/pages/patentes.html',
  '/frontend/src/services/main.js',
  '/frontend/src/services/patentes.js',
  '/frontend/src/services/login.js',
  '/frontend/src/services/register.js',
  '/frontend/src/styles/auth.css',
  '/manifest.json',
  // agrega aquí otros archivos si los necesitas
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});
