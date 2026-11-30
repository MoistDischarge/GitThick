const C="gitthick-rev2";
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(["./","index.html","manifest.webmanifest","icon.svg","cloud.js","firebase-config.js"])));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
// Same-origin files: network first (so updates arrive), cache fallback. CDN libs: cache first.
self.addEventListener("fetch",e=>{
 if(e.request.method!=="GET")return;
 const same=new URL(e.request.url).origin===location.origin;
 const store=r=>{if(r&&(r.ok||r.type==="opaque")){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r};
 e.respondWith(same
  ?fetch(e.request).then(store).catch(()=>caches.match(e.request).then(h=>h||caches.match("index.html")))
  :caches.match(e.request).then(h=>h||fetch(e.request).then(store)));
});
self.addEventListener("notificationclick",e=>{
 e.notification.close();
 e.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow("./")));
});
