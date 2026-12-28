const CACHE = "wingspan-score-v4";
self.addEventListener("install", event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  const urls = ["./", "./index.html", "./manifest.webmanifest"];
  await cache.addAll(urls.map(url => new Request(url, {cache:"reload"})));
  await self.skipWaiting();
})()));
self.addEventListener("activate", event => event.waitUntil((async () => {
  await caches.delete("wingspan-score-v1");
  await caches.delete("wingspan-score-v2");
  await caches.delete("wingspan-score-v3");
  await self.clients.claim();
})()));
self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    return (await cache.match(event.request)) || fetch(event.request);
  })());
});
