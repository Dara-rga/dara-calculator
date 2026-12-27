const CACHE_NAME = "dragon-calculator-v159";
const APP_SHELL = [
  "./",
  "./index.html",
  "./styles.css?v=user-permission-dropdown-v1",
  "./baby-artwork-studio.css?v=baby-artwork-groups-v1",
  "./baby-artwork-templates.js?v=baby-artwork-library-v1",
  "./baby-artwork-canvas.js?v=baby-artwork-canvas-v4",
  "./baby-artwork-studio.js?v=baby-artwork-groups-v1",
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
  "./assets/product-category-icons/baby-care.jpeg?v=category-icons-v1",
  "./assets/product-category-icons/milk-powder.jpeg?v=category-icons-v1",
  "./assets/product-category-icons/fresh-milk.jpeg?v=category-icons-v1",
  "./assets/product-category-icons/baby-diapers.jpeg?v=category-icons-v1",
  "./assets/product-category-icons/baby-wipe.jpeg?v=category-icons-v1",
  "./assets/product-category-icons/tissue.jpeg?v=category-icons-v1",
  "./assets/product-category-icons/food.jpeg?v=category-icons-v1",
  "./assets/product-category-icons/water.jpeg?v=category-icons-v1",
  "./assets/product-category-icons/dental-health.jpeg?v=category-icons-v1",
  "./assets/product-category-icons/baby-fever-relief.jpeg?v=category-icons-v1",
  "./assets/product-category-icons/snack.jpeg?v=category-icons-v1",
  "./assets/product-category-icons/insect-pest-control.jpeg?v=category-icons-v1",
  "./assets/product-category-icons/shampoo-lotion.jpeg?v=category-icons-v1",
  "./assets/product-category-icons/sanitary-pad.jpeg?v=category-icons-v1",
  "./assets/product-category-icons/drink.jpeg?v=category-icons-v1",
  "./assets/product-category-icons/feeding-bottle.jpeg?v=category-icons-v1",
  "./lock-unlock-key.mp4",
  "./games/typing-master/khmer_english_typing_game.html?v=typing-master-v2",
  "./games/lucky-spin-wheel/lucky_spin_wheel.html?v=lucky-spin-fullscreen-v1",
  "./script.js?v=lucky-spin-fullscreen-v1",
  "./dragon-welcome.jpg",
  "./Photo/Dreamy Misty Mountain Lake Landscape.png",
  "./Photo/Gemini_Generated_Image_v8m5glv8m5glv8m5.jpeg",
  "./Photo/Angkor Temple at Lotus Sunrise.png",
  "./Photo/Gemini_Generated_Image_5olxnf5olxnf5olx.jpeg",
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
