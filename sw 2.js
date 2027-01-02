const C='chaizi-v3',F=['./','index.html','manifest.json'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==C).map(n=>caches.delete(n)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);
 if(u.searchParams.has('check')||e.request.method!=='GET'||(u.origin!==location.origin&&u.host!=='cdn.jsdelivr.net'))return;
 const hit=caches.match(e.request,{ignoreSearch:true});
 const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok){const c=await caches.open(C);await c.put(e.request,r.clone())}return r});
 e.respondWith(hit.then(h=>h||net));e.waitUntil(net.catch(()=>{}))});
