// Só guarda os arquivos do app para abrir sem internet. Nunca guarda valores.
const C='financas-app-v1',A=['./','manifest.webmanifest','icone-192.png','icone-512.png','icone-180.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('financas-app-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const rede=r=>fetch(r).then(async s=>{if(s.ok||s.type==='opaque')await(await caches.open(C)).put(r.mode==='navigate'?'./':r,s.clone());return s});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
 const doCache=()=>caches.open(C).then(c=>c.match(r.mode==='navigate'?'./':r));
 if(r.mode==='navigate'){const n=rede(r);e.waitUntil(n.catch(()=>{}));e.respondWith((async()=>{const g=await doCache();if(!g)return n;return Promise.race([n.catch(()=>g),new Promise(k=>setTimeout(()=>k(g),3000))])})())}
 else e.respondWith(doCache().then(g=>g||rede(r)))});
