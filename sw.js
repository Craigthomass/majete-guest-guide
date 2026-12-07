const VERSION = "majete-guide-2026-12-07-v10";
const FILES = [
  "./",
  "index.html",
  "leaflet.js",
  "manifest.webmanifest",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/icon-maskable-512.png",
  "icons/apple-touch-icon.png",
  "img/act-community.webp",
  "img/act-gamedrive.webp",
  "img/act-hide.webp",
  "img/act-hill.webp",
  "img/act-selfdrive.webp",
  "img/act-walk.webp",
  "img/hero-visit.webp",
  "img/logo-ap.png",
  "img/logo-dnpw.png",
  "img/logo-majete-white.png",
  "img/logo-majete.png",
  "img/sp-buffalo.webp",
  "img/sp-cheetah.webp",
  "img/sp-eland.webp",
  "img/sp-elephant.webp",
  "img/sp-giraffe.webp",
  "img/sp-hyena.webp",
  "img/sp-impala.webp",
  "img/sp-kudu.webp",
  "img/sp-leopard.webp",
  "img/sp-lion.webp",
  "img/sp-nyala.webp",
  "img/sp-rhino.webp",
  "img/sp-sable.webp",
  "img/sp-warthog.webp",
  "img/sp-wilddog.webp",
  "img/sp-zebra.webp"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const isNav = req.mode === "navigate" || req.url.endsWith("/") || req.url.endsWith("index.html");
  e.respondWith(caches.open(VERSION).then(async cache => {
    const key = isNav ? "index.html" : req;
    if (isNav) {
      try {
        const fresh = await fetch(req, {cache: "no-cache"});
        if (fresh && fresh.ok) { cache.put(key, fresh.clone()); return fresh; }
      } catch (err) {}
      const saved = await cache.match(key, {ignoreSearch: true});
      return saved || new Response("Offline", {status: 503});
    }
    const saved = await cache.match(key, {ignoreSearch: true});
    const fresh = fetch(req).then(res => { if (res.ok) cache.put(key, res.clone()); return res; }).catch(() => null);
    if (saved) { e.waitUntil(fresh); return saved; }
    return (await fresh) || new Response("Offline", {status: 503});
  }));
});
