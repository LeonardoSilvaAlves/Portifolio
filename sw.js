const nameKey = "leosys-v7-01";
const files = [
  "index.html",
  "en.html",
  "css/v6.css",
  "css/system.css",
  "css/studio.css",
  "js/v6.js",
  "js/v7.js",
  "css/v7.css",
  "js/system.js",
  "js/system-en.js",
  "js/studio.js",
  "js/query.js",
  "manifest.webmanifest",
  "img/ls.svg",
  "img/day.webp",
  "img/night.webp",
  "img/leonardo-silva-alves.jpg",
  "img/icon-192.png",
  "img/icon-512.png",
  "fonts/inter.woff2",
  "fonts/space-grotesk.woff2",
  "fonts/jetbrains-mono.woff2",
  "Leonardo-CV.pdf",
  "Leonardo-CV-EN.pdf",
  ...[0, 1, 2, 3].map((n) => "img/history" + n + ".jpg"),
];
const resources = files.map((f) => new URL(f, self.registration.scope).href);
self.addEventListener("install", (e) =>
  e.waitUntil(
    caches
      .open(nameKey)
      .then((c) => c.addAll(resources))
      .then(() => self.skipWaiting()),
  ),
);
self.addEventListener("activate", (e) =>
  e.waitUntil(
    (async () => {
      for (const key of await caches.keys())
        if (/^leosys-v[67]-/.test(key) && key !== nameKey)
          await caches.delete(key);
      await self.clients.claim();
    })(),
  ),
);
self.addEventListener("fetch", (e) => {
  const r = e.request;
  if (r.method !== "GET" || !r.url.startsWith(self.registration.scope)) return;
  const url = new URL(r.url);
  url.search = "";
  if (url.href === self.registration.scope) url.pathname += "index.html";
  if (!resources.includes(url.href)) return;
  e.respondWith(
    (async () => {
      const cache = await caches.open(nameKey);
      if (r.mode === "navigate") {
        try {
          const result = await fetch(r);
          if (result.ok) return result;
        } catch {}
      }
      return (await cache.match(url.href)) || fetch(r);
    })(),
  );
});
