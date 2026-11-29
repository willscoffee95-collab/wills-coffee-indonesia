// Migration from the retired Cipaisan cashier PWA. No public-site caching.
const OLD_CACHE='wills-kasir-cipaisan-shell-v1';
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{await caches.delete(OLD_CACHE);await self.clients.claim();await self.registration.unregister();})()));
// Let all requests reach the network normally.
