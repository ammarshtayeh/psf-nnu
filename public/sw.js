const CACHE_PREFIX = "psf-nnu-";
const CACHE = `${CACHE_PREFIX}v4`;
const PRECACHE = ["/", "/logo-clear.png", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/icon-maskable.png", "/icons/apple-touch-icon.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(PRECACHE)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE).map((key) => caches.delete(key)),
    )).then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/admin")) return;

  const navigation = request.mode === "navigate";
  const appAsset = url.pathname.startsWith("/_next/static/");
  if (navigation || appAsset) {
    // Keep the HTML and its Next.js assets in sync, even when dev URLs are reused.
    const network = fetch(request);
    event.waitUntil(network.then(async (response) => {
      if (response.ok) {
        const copy = response.clone();
        await (await caches.open(CACHE)).put(request, copy);
      }
    }).catch(() => undefined));
    event.respondWith(network.catch(async () => {
      const cache = await caches.open(CACHE);
      return (await cache.match(request)) || (navigation ? await cache.match("/") : undefined) || Response.error();
    }));
    return;
  }

  event.respondWith(
    caches.match(request).then((hit) => {
      if (hit) return hit;
      return fetch(request).then((response) => {
        if (response.ok && /\.(png|jpg|jpeg|svg|css|js|woff2)$/.test(url.pathname)) {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy));
        }
        return response;
      });
    }),
  );
});
