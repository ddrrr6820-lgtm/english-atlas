// Change VERSION for each published shell update. No personal data is cached here.
const VERSION='2026-12-14-dark-reading4';
const PREFIX='english-atlas-shell:'+self.registration.scope+':';
const CACHE=PREFIX+VERSION;
const urls=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'].map(p=>new URL(p,self.registration.scope).href);
self.addEventListener('install',event=>{event.waitUntil((async()=>{const c=await caches.open(CACHE);await c.addAll(urls.map(url=>new Request(url,{cache:'reload'})));})())});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})())});
self.addEventListener('message',event=>{if(event.data?.type==='ACTIVATE_UPDATE')self.skipWaiting()});
self.addEventListener('fetch',event=>{const req=event.request;if(req.method!=='GET')return;const url=new URL(req.url);if(url.origin!==self.location.origin)return;const root=new URL('./',self.registration.scope);const index=new URL('index.html',root);if(req.mode==='navigate'&&(url.pathname===root.pathname||url.pathname===index.pathname)){event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(index.href))||(await cache.match(root.href))||fetch(req)})());return}if(urls.includes(url.href)){event.respondWith((async()=>{const cache=await caches.open(CACHE);return (await cache.match(url.href))||fetch(req)})())}});
