const CACHE_NAME = "dragon-calculator-v128";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css?v=goal-lottie-entry-animation-v1",
  "./baby-artwork-studio.css?v=baby-artwork-studio-v8",
  "./baby-artwork-templates.js?v=baby-artwork-library-v1",
  "./baby-artwork-canvas.js?v=baby-artwork-canvas-v4",
  "./baby-artwork-studio.js?v=baby-artwork-editor-v7",
  "./baby-artwork-export.js?v=baby-artwork-export-v5",
  "./vendor/html2canvas.min.js?v=html2canvas-1.4.1",
  "./assets/baby-artwork-products/baby-bottle.svg",
  "./assets/baby-artwork-products/baby-wipes.svg",
  "./assets/baby-artwork-products/soft-toy.svg",
  "./assets/baby-artwork-products/gift-set.svg",
  "./fonts/NotoSansKhmer-Khmer.woff2",
  "./supabase-config.js?v=admin-password-setup-v1",
  "./vendor/lottie.min.js",
  "./featured-entry-animation.json",
  "./assets/regular-user-welcome/images/image_0.webp",
  "./assets/regular-user-welcome/images/image_1.webp",
  "./lock-unlock-key.mp4",
  "./script.js?v=goal-lottie-entry-animation-v5",
  "./dragon-welcome.jpg",
  "./manifest.webmanifest",
  "./icons/icon-192.png?v=dragon-logo-v1",
  "./icons/icon-512.png?v=dragon-logo-v1",
  "./icons/icon-maskable-512.png?v=dragon-logo-v1"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;

  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request, { cache: "no-cache" })
        .then(async (response) => {
          if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(event.request, response.clone());
          }
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  if (/\.(?:css|js|json)$/i.test(requestUrl.pathname)) {
    event.respondWith(
      fetch(event.request, { cache: "no-cache" })
        .then(async (response) => {
          if (response.ok) {
            const cache = await caches.open(CACHE_NAME);
            await cache.put(event.request, response.clone());
          }
          return response;
        })
        .catch(() => caches.match(event.request))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      const network = fetch(event.request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);

      return cached || network;
    })
  );
});
