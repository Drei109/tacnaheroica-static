// Retire the old offline cache if this site is served at its original domain.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const key of await caches.keys()) if (key.startsWith('tacna-heroica-')) await caches.delete(key);
  await self.registration.unregister();
})()));
