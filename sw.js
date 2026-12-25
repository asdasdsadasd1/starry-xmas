/* 离线壳：第一次联网加载之后，页面、三维库、手势模型、手写字形都留在本机，
   以后再打开不需要网络。页面本身走网络优先，这样更新能立刻生效。 */
const VERSION = 'noel-2026-12-25-1';
const CORE = ['./', './scene.html', './index.html', './manifest.webmanifest', './icon-180.png', './icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await Promise.allSettled(CORE.map(url => cache.add(new Request(url, { cache: 'reload' }))));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key !== VERSION).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

function cacheable(request) {
  if (request.method !== 'GET') return false;
  const url = new URL(request.url);
  if (url.origin === location.origin) return true;
  return /(^|\.)jsdelivr\.net$/.test(url.hostname);
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (!cacheable(request)) return;
  event.respondWith((async () => {
    const cache = await caches.open(VERSION);

    if (request.mode === 'navigate') {
      try {
        const fresh = await fetch(request);
        if (fresh && fresh.ok) cache.put(request, fresh.clone()).catch(() => {});
        return fresh;
      } catch (error) {
        const hit = (await cache.match(request, { ignoreSearch: true })) ||
          (await cache.match('./scene.html')) || (await cache.match('./'));
        if (hit) return hit;
        throw error;
      }
    }

    const hit = await cache.match(request);
    if (hit) return hit;
    const response = await fetch(request);
    if (response && (response.ok || response.type === 'opaque')) {
      cache.put(request, response.clone()).catch(() => {});
    }
    return response;
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type !== 'noel:warm' || !Array.isArray(event.data.urls)) return;
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    for (const url of event.data.urls.slice(0, 40)) {
      try {
        if (await cache.match(url)) continue;
        const response = await fetch(url, { cache: 'no-cache' });
        if (response && response.ok) await cache.put(url, response);
      } catch (error) { }
    }
  })());
});
