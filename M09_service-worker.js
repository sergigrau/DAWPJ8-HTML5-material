const CACHE_NAME = 'daw2-cache-v4';
const PAGE_URL = new URL('./M09_ServiceWorker.html', self.location.href);
const PRECACHE_URLS = [
  './M09_ServiceWorker.html',
  './M01_semantic.html',
  './M03_audio.html',
  './M16_notifications_push.html',
  './M17_file_system_access.html',
  './M18_webaudio.html',
  './css/estils.css',
  './js/M03_audio.js',
  './js/M03_media.js',
  './js/M16_notifications_push.js',
  './js/M17_file_system_access.js',
  './js/M18_webaudio.js',
  './media/johann_sebastian_bach_air.ogg',
  './media/johann_sebastian_bach_air.mp3'
].map(path => new URL(path, self.location.href).href);

function urlMateixOrigen(valor) {
  const predeterminada = new URL('./M16_notifications_push.html', self.location.href).href;
  try {
    const url = new URL(valor || predeterminada, self.location.href);
    return url.origin === self.location.origin ? url.href : predeterminada;
  } catch {
    return predeterminada;
  }
}

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith('daw2-cache-') && key !== CACHE_NAME)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) {
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cachedResponse = await cache.match(request);
    if (cachedResponse) return cachedResponse;

    try {
      const response = await fetch(request);
      if (response.ok) {
        await cache.put(request, response.clone());
      }
      return response;
    } catch (error) {
      if (request.mode === 'navigate') {
        const fallback = await cache.match(PAGE_URL.href);
        if (fallback) return fallback;
      }
      throw error;
    }
  })());
});

self.addEventListener('push', event => {
  let payload = {};
  if (event.data) {
    const text = event.data.text();
    try {
      const contingut = JSON.parse(text);
      payload = contingut && typeof contingut === 'object' && !Array.isArray(contingut)
        ? contingut
        : { body: text };
    } catch {
      payload = { body: text };
    }
  }

  const title = typeof payload.title === 'string' && payload.title.trim()
    ? payload.title
    : 'Notificació Push';
  const body = typeof payload.body === 'string' ? payload.body : 'Has rebut un missatge nou.';
  event.waitUntil(self.registration.showNotification(title, {
    body,
    data: { url: urlMateixOrigen(payload.url) }
  }));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const url = urlMateixOrigen(event.notification.data?.url);

  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    const client = windows.find(windowClient => new URL(windowClient.url).origin === self.location.origin);
    if (client) {
      await client.navigate(url);
      await client.focus();
      return;
    }
    await self.clients.openWindow(url);
  })());
});
