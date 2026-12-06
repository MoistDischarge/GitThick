const C="gitthick-v0.10.1";
const CDN=["cdn.jsdelivr.net","cdn.tailwindcss.com","fonts.googleapis.com","fonts.gstatic.com","www.gstatic.com"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","manifest.webmanifest","icon.svg","cloud.js","gitbackup.js","firebase-config.js","img/front.webp","img/back.webp"])));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// Same-origin files: network first (updates arrive), cache fallback. Library CDNs: cache first. Anything else (GitHub API, Firebase data) is never cached.
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 const u=new URL(e.request.url),same=u.origin===location.origin;
 if(!same&&!CDN.includes(u.hostname))return;
 const store=r=>{if(r&&(r.ok||r.type==="opaque")){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r};
 e.respondWith(same
  ?fetch(e.request).then(store).catch(()=>caches.match(e.request).then(h=>h||caches.match("index.html")))
  :caches.match(e.request).then(h=>h||fetch(e.request).then(store)));
});
self.addEventListener("notificationclick",e=>{
 e.notification.close();
 e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow("./")));
});
