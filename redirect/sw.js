self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const n of await caches.keys()) await caches.delete(n);
  await self.registration.unregister();
  for(const c of await self.clients.matchAll()) c.navigate(c.url);
})()));
