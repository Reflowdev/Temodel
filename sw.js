// Сначала сеть, чтобы обновления приходили сразу. Без интернета берётся сохранённая копия.
const C='temodel-14',F=['./','style.css','app.js','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('temodel-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!='GET'||new URL(e.request.url).hostname=='api.telegram.org')return;e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type=='opaque'){const q=r.clone();caches.open(C).then(c=>c.put(e.request,q)).catch(()=>{})}return r}).catch(()=>caches.match(e.request).then(r=>r||(e.request.mode=='navigate'?caches.match('./'):Response.error()))))});
