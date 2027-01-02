// Keeps the whole app on the iPhone, so it opens without internet. build.ps1 fills in the list, and a new list is a new version.
const NAME = 'uma-49d83b869a8d', FILES = ['./', 'app.js?v=547f5f7e35a9', 'assets.pack?v=56288a5f231f', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', event => event.waitUntil((async () => {
  const mine = await caches.open(NAME);
  await Promise.all(FILES.map(async file => {
    const had = file.includes('?v=') && await caches.match(file);        // the same file as before isn't fetched again
    const got = had || await fetch(file, { cache: 'reload' });
    if (!got.ok) throw new Error(file);
    await mine.put(file, got);
  }));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  // the one before stays too, for a page that was just opening with it
  for (const each of (await caches.keys()).filter(name => name.startsWith('uma-') && name !== NAME).slice(0, -1)) await caches.delete(each);
  await self.clients.claim();
})()));
self.addEventListener('fetch', event => {
  const at = new URL(event.request.url); if (event.request.method !== 'GET' || at.origin !== location.origin) return;
  event.respondWith((async () => {
    const mine = await caches.open(NAME);
    return await mine.match(event.request.mode === 'navigate' ? './' : event.request) || await caches.match(event.request) || fetch(event.request);
  })());
});
