const C='meus-gastos-1',A=['./','index.html','app.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('meus-gastos-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* abre na hora pelo que está guardado e, com internet, atualiza para a próxima vez */
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const k=e.request.mode==='navigate'?'./':e.request,n=fetch(e.request.mode==='navigate'?'./':e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await(await caches.open(C)).put(k,r.clone());return r});
  e.waitUntil(n.catch(()=>{}));
  e.respondWith(caches.match(k).then(r=>r||n));
});
