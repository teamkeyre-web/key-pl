const CACHE = "key-pl-v8";
const FILES = ["./", "index.html", "app.css?v=8", "app.js?v=8", "manifest.webmanifest", "icons/icon-192.png?v=8", "icons/icon-512.png?v=8", "icons/apple-touch-icon.png?v=8"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => { if (e.request.method !== "GET") return; e.respondWith(fetch(e.request).catch(() => caches.match(e.request))); });
