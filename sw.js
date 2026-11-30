const CACHE = "roadcrash-offline-v3";
const CORE = ["./", "./index.html", "./manifest.webmanifest"];
const LIBS = [
  "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js",
  "https://cdn.jsdelivr.net/npm/cannon-es@0.20.0/dist/cannon-es.js"
];

self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(CORE);
    // Download the game's 3D renderer and physics engine during installation.
    // They are then available from Cache Storage when the device is offline.
    await Promise.all(LIBS.map(async url => {
      try {
        const response = await fetch(url, { mode: "cors", cache: "reload" });
        if (response.ok) await cache.put(url, response);
      } catch (error) {
        // If first installation has no internet, the app shell still installs;
        // the game will show a clear message until its libraries are cached.
      }
    }));
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(event.request, { ignoreSearch: false });
    if (cached) return cached;
    try {
      const response = await fetch(event.request);
      if (response && (response.ok || response.type === "opaque")) {
        cache.put(event.request, response.clone()).catch(() => {});
      }
      return response;
    } catch (error) {
      if (event.request.mode === "navigate") {
        return (await cache.match("./index.html")) || Response.error();
      }
      return Response.error();
    }
  })());
});
