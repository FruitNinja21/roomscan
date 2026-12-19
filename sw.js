// RoomScan offline helper: keeps the 3D and scanner files on the phone so repeat visits and scans start fast.
const C='roomscan-v1';
const KEEP=/^https:\/\/(cdnjs\.cloudflare\.com|cdn\.jsdelivr\.net|storage\.googleapis\.com\/tfjs-models|fonts\.(googleapis|gstatic)\.com)\//;
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=r.url;
  // libraries and the scanner model never change at these addresses: use the saved copy
  if(KEEP.test(u))return e.respondWith(caches.open(C).then(c=>c.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok||res.type==='opaque')c.put(r,res.clone());return res}))));
  // the page itself: newest when online, saved copy when offline
  if(new URL(u).origin===location.origin)e.respondWith(fetch(r).then(res=>{if(res.ok)caches.open(C).then(c=>c.put(r,res.clone()));return res}).catch(()=>caches.match(r)))});
