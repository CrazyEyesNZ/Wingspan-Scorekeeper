const CACHE="wingspan-score-v5";
self.addEventListener("install", event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  await cache.addAll(["./", "./index.html", "./manifest.webmanifest"].map(url => new Request(url,{cache:"reload"})));
  await self.skipWaiting();
})()));
self.addEventListener("activate", event => event.waitUntil((async () => {
  for (const name of await caches.keys()) if(name.startsWith("wingspan-score-") && name!==CACHE) await caches.delete(name);
  await self.clients.claim();
})()));
self.addEventListener("fetch", event => {
  if(event.request.method!=="GET") return;
  event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(event.request))||fetch(event.request)})());
});
