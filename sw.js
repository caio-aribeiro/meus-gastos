/* a cada mudança no app, aumente o número abaixo e a "Versão" no index.html */
const C='meus-gastos-3',A=['./','index.html','app.webmanifest','icone-180.png','icone-192.png','icone-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
/* ao trocar de versão, apaga a antiga e recarrega o app aberto */
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const v=(await caches.keys()).filter(x=>x.startsWith('meus-gastos-')&&x!==C);
  await Promise.all(v.map(x=>caches.delete(x)));
  await self.clients.claim();
  if(v.length)for(const c of await self.clients.matchAll({type:'window'}))c.navigate(c.url).catch(()=>{});
})()));
/* abre pelo que está guardado, com ou sem internet */
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const k=e.request.mode==='navigate'?'./':e.request;
  e.respondWith(caches.open(C).then(c=>c.match(k)).then(r=>r||fetch(e.request)));
});
