const CACHE_NAME = 'ruleta-trainer-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/login.html',
  '/register.html',
  '/main.html',
  '/patentes.html',
  '/main.js',
  '/patentes.js',
  '/login.js',
  '/register.js',
  '/auth.css',
  '/manifest.json',
  '/icon-192.png',
  '/icon-512.png'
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
