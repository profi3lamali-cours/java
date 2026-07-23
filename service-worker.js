// Service Worker — يتيح عمل التطبيق بدون اتصال بالإنترنت
const CACHE_NAME = "java20-cache-v1";
const ASSETS_TO_CACHE = [
  "./",
  "./index.html",
  "./lessons.html",
  "./lesson.html",
  "./editor.html",
  "./library.html",
  "./reference.html",
  "./offline.html",
  "./css/style.css",
  "./js/config.js",
  "./js/lessons-data.js",
  "./js/library-data.js",
  "./js/app.js",
  "./js/editor.js",
  "./manifest.json",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-512.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          return response;
        })
        .catch(() => caches.match("./offline.html"));
    })
  );
});
