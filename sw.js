const CACHE='challenge5-shell-v5161-rounds15';
const PHOTO_CACHE='challenge5-verified-photos-v1';
const FILES=['./','./index.html','./style.css','./bank.js','./image-bank.js','./app.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./style.css?v=5161','./bank.js?v=5161','./image-bank.js?v=5161','./app.js?v=5161','./new-round-banks.js?v=5161','./last-knowledge.js?v=5161','./flag-bank.js?v=5161','./auction-bank.js?v=5161','./quality-bank.js?v=5161','./enrichment-bank.js?v=5161','./legacy-help.js?v=5161','./auction-curated.js?v=5161','./expansion-bank.js?v=5161','./flags-expansion.js?v=5161'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES.map(p=>new Request(new URL(p,self.location.href),{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('challenge5-shell-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('message',e=>{const d=e.data;if(d?.type==='evict-picture'&&typeof d.url==='string'&&/^https:\/\//.test(d.url)){e.waitUntil(caches.open(PHOTO_CACHE).then(c=>c.delete(d.url)).catch(()=>{}));}});
async function photo(req){
 let cache=null;try{cache=await caches.open(PHOTO_CACHE);const saved=await cache.match(req.url);if(saved)return saved;}catch(e){}
 let response;
 // CORS-readable images avoid inflated opaque-response storage on supporting hosts.
 try{const candidate=await fetch(req.url,{mode:'cors',credentials:'omit',referrerPolicy:'no-referrer'});if(candidate.ok&&(candidate.headers.get('content-type')||'').startsWith('image/'))response=candidate;}catch(e){}
 if(!response)response=await fetch(req);
 // A failed decode is evicted by the page. Storage/quota failure must not prevent display.
 if(cache&&(response.type==='opaque'||(response.ok&&(response.headers.get('content-type')||'').startsWith('image/')))){try{await cache.put(req.url,response.clone());}catch(e){}}
 return response;
}
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;const url=new URL(e.request.url);
 if(url.origin!==self.location.origin){if(url.protocol==='https:'&&e.request.destination==='image')e.respondWith(photo(e.request).catch(()=>Response.error()));return;}
 if(e.request.mode==='navigate'){e.respondWith(caches.open(CACHE).then(async c=>{try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok){await c.put(e.request,r.clone()).catch(()=>{});return r;}throw Error('navigation unavailable');}catch(err){return await c.match(e.request)||await c.match('./index.html')||Response.error();}}));return;}
 e.respondWith(caches.open(CACHE).then(async c=>{const saved=await c.match(e.request);if(saved)return saved;try{const r=await fetch(e.request);if(r.ok)await c.put(e.request,r.clone());return r;}catch(err){return e.request.mode==='navigate'?await c.match('./index.html')||Response.error():Response.error();}}));
});