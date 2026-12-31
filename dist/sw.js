const CACHE='digital-dentistry-academy-v43-review';
const CORE=["./clinical.js?v=43-review", "./assets/whitening.svg", "./assets/cbct.svg", "./assets/sutures.svg", "./assets/rotary.svg",'./assets/visagismile-workbook-ar.pdf','./bars.js?v=31','./assets/bar-bridge.svg','./assets/implant-bar-workbook-ar.pdf','./player.css','./player.js?v=41','./captions.js','./','./index.html','./manifest.webmanifest','./assets/digital-dentistry-icon.svg','./assets/icon-192.png','./assets/icon-512.png','./assets/implant-studio-learning.png','./assets/exoplan-guide-learning.png','./assets/dentalcad-smile-learning.png','./assets/digital-smile-design.png','./assets/exocad-logo.png'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('digital-dentistry-academy-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    if (request.mode === 'navigate') {
      try {
        const response = await fetch(request);
        if (response.ok) return response;
      } catch {}
      return cache.match('./index.html');
    }
    return (await cache.match(request)) || fetch(request);
  })());
});
