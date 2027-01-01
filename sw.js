const CACHE_PREFIX = 'bk-gds-pwa-' + encodeURIComponent(new URL(self.registration.scope).pathname) + '-';
const CACHE = CACHE_PREFIX + '64';
const ASSETS = ['./index.html', './shell.css?v=52', './icons.css?v=58', './design.css?v=64', './zoom-lock.js?v=52', './feedback.js?v=50', './rules.js?v=46', './green-core.js?v=39', './manifest.webmanifest?v=48', './storage.js?v=53', './theme.js?v=58', './favicon.png?v=48', './icon-512.png?v=48', './touch-icon.png?v=48', './icon-512.png', './apple-touch-icon.png', './bk-favorite.png', './favicon.ico'];
// The multiplayer shell is static; only the session API and realtime state require the network.
const ONLINE_ASSETS = ['./online/index.html', './online/style.css?v=54', './online/config.js?v=39', './online/app.js?v=61', './online/qr.js?v=53'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(async cache => {
    await Promise.all([
      cache.addAll(ASSETS.map(url => new Request(url,{cache:'reload'}))),
      cache.addAll(ONLINE_ASSETS.map(url => new Request(url,{cache:'reload'}))).catch(()=>{})
    ]);
  }).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const url = new URL(request.url);
  const scope = new URL(self.registration.scope);
  if (url.pathname.startsWith(scope.pathname + 'online/')) {
    if (request.mode === 'navigate' && [scope.pathname + 'online/', scope.pathname + 'online/index.html'].includes(url.pathname)) {
      // The join code remains in location.search, never in the cached HTML.
      if (request.cache === 'reload') return;
      event.respondWith(caches.open(CACHE).then(cache => cache.match('./online/index.html')).then(cached => cached || fetch(request)).catch(()=>fetch(request)));
    } else if (ONLINE_ASSETS.some(asset => new URL(asset,scope).href === request.url)) {
      event.respondWith(caches.open(CACHE).then(cache => cache.match(request)).then(cached => cached || fetch(request)).catch(()=>fetch(request)));
    }
    return;
  }
  if (url.pathname !== scope.pathname && url.pathname !== scope.pathname + 'index.html' && request.mode === 'navigate') return;
  if (url.searchParams.has('bk-update-check') || url.searchParams.has('mao-update-check')) {
    event.respondWith(fetch(request,{cache:'no-cache'}));
    return;
  }
  if (request.mode === 'navigate') {
    event.respondWith((async()=>{
      try {
        const response=await fetch(request,{cache:'no-store'});
        if(!response.ok)throw new Error('Navigation unavailable');
        const cache=await caches.open(CACHE);
        await cache.put('./index.html',response.clone()).catch(()=>{});
        return response;
      } catch(_) {
        const cache = await caches.open(CACHE);
        return (await cache.match('./index.html')) || Response.error();
      }
    })());
    return;
  }
  event.respondWith(caches.open(CACHE).then(cache => cache.match(request)).then(cached => cached || fetch(request)));
});
