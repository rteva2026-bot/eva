// Internet bo'lsa yangi sahifa, bo'lmasa saqlangani ochiladi. Google serveriga tegmaydi.
const C='eva-1',F=['./','manifest.webmanifest','icon-180.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const key=e.request.mode==='navigate'?'./':e.request;
  e.respondWith((async()=>{
    const c=await caches.open(C),old=await c.match(key);
    const net=fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok)c.put(key,r.clone());return r});
    if(!old)return net;
    net.catch(()=>{});
    return Promise.race([net.then(r=>r.ok?r:old).catch(()=>old),new Promise(ok=>setTimeout(()=>ok(old),3000))]);
  })());
});
