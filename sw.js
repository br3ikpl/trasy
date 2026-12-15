const C='trasy-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json']).catch(()=>{})))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(/googleapis\.com$|firebaseio\.com$/.test(u.hostname))return;
  if(/(^|\.)cdnjs\.cloudflare\.com$|(^|\.)gstatic\.com$/.test(u.hostname)){
    e.respondWith(caches.open(C).then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cl=res.clone();c.put(r,cl)}return res}))));return}
  if(u.origin===self.location.origin){
    e.respondWith(fetch(r).then(res=>{if(res.ok&&!u.searchParams.has('t')){const cl=res.clone();caches.open(C).then(c=>c.put(r,cl))}return res})
      .catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./')).then(m=>m||caches.match('index.html'))))}});
