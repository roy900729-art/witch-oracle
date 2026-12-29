// 讓網站沒網路也能打開。有網路時先拿最新版；只管自己的快取，不碰同網域的其他網站。
const C='witch-oracle-v1',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];
const FONT=['https://fonts.googleapis.com','https://fonts.gstatic.com'];
addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));skipWaiting()});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('witch-oracle-')&&x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
const keep=(q,r)=>caches.open(C).then(c=>c.put(q,r));
addEventListener('fetch',e=>{const q=e.request,o=new URL(q.url).origin;if(q.method!=='GET')return;
 if(FONT.includes(o))return e.respondWith(caches.open(C).then(c=>c.match(q)).then(h=>h||fetch(q).then(r=>{if(r.ok||r.type==='opaque')e.waitUntil(keep(q,r.clone()));return r})));
 if(o!==location.origin)return;
 e.respondWith(fetch(q,{cache:'no-cache'}).then(r=>{if(r.ok)e.waitUntil(keep(q,r.clone()));return r}).catch(()=>caches.open(C).then(c=>c.match(q,{ignoreSearch:true})).then(r=>r||Response.error())))});
