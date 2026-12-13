const ROOT=self.registration.scope, CACHE='field-fab-v50-'+ROOT, INDEX=new URL('index.html',ROOT).href;
const ASSETS=['index.html','manifest.json?v=50','icon-192.png?v=50','icon-512.png?v=50'].map(x=>new URL(x,ROOT).href);
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('field-fab-v')&&k.endsWith(ROOT)&&k!==CACHE)await caches.delete(k);await self.clients.claim();})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==self.location.origin)return;
if(e.request.mode==='navigate'&&(u.href.split(/[?#]/)[0]===ROOT||u.href.split(/[?#]/)[0]===INDEX)){e.respondWith((async()=>{try{const r=await fetch(e.request,{cache:'no-store',signal:typeof AbortSignal.timeout==='function'?AbortSignal.timeout(4000):undefined});if(r.ok){const c=await caches.open(CACHE);await c.put(INDEX,r.clone());return r;}throw Error('network');}catch{return (await (await caches.open(CACHE)).match(INDEX))||Response.error();}})());}
else if(ASSETS.includes(u.href)){e.respondWith((async()=>{const c=await caches.open(CACHE);try{const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r;}catch{return (await c.match(e.request))||Response.error();}})());}});
