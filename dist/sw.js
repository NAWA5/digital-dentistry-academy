const CACHE='digital-dentistry-academy-v49';
const CORE=['./assets/facial.webp','./assets/rehab.webp','./assets/medications.webp','./assets/whitening.webp','./assets/depigmentation.webp','./control.js?v=48','./assets/az-3.jpg','./assets/az-pex.jpg','./assets/az-fi.jpg','./azizi.js?v=49','./az-ar.js?v=46','./azizi.css?v=46','./assets/az-gt.jpg',"./clinical.js?v=49", "./lesson-ar.js?v=49", "./live-ar.js?v=49", "./assets/cbct.svg", "./assets/sutures.svg", "./assets/rotary.svg",'./assets/visagismile-workbook-ar.pdf','./bars.js?v=31','./assets/bar-bridge.svg','./assets/implant-bar-workbook-ar.pdf','./player.css','./player.js?v=46','./captions.js','./','./index.html','./manifest.webmanifest','./assets/digital-dentistry-icon.svg','./assets/icon-192.png','./assets/icon-512.png','./assets/implant-studio-learning.png','./assets/exoplan-guide-learning.png','./assets/dentalcad-smile-learning.png','./assets/digital-smile-design.png','./assets/exocad-logo.png'];
// Optional covers and worksheets must not block installation of the app shell.
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(CACHE);
  const optional=path=>path.startsWith('./assets/')&&!path.includes('icon');
  await cache.addAll(CORE.filter(path=>!optional(path)));
  await Promise.allSettled(CORE.filter(optional).map(path=>cache.add(path)));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('digital-dentistry-academy-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', event => {
  const request = event.request;
  if (new URL(request.url).pathname.startsWith('/api/')) return;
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
