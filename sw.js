const C='estudo-v1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','app.html','perfil.html','modos.js','boot.js','config.js','manifest.webmanifest','icon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
/* rede primeiro, para as atualizações chegarem; sem internet usa a última versão */
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
