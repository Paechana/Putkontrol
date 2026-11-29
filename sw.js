// PUT KONTROL - Service Worker v1.9

const CACHE_NAME = 'putkontrol-v1.9';

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      cache.addAll([
        './icon-192.png',
        './icon-512.png',
        './manifest.json'
      ])
    )
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key =>
          key.startsWith('putkontrol-') &&
          key !== CACHE_NAME
        ).map(key => caches.delete(key))
      )
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.mode !== 'navigate') return;

  event.respondWith(
    fetch(event.request).catch(() =>
      new Response(
        `<!DOCTYPE html>
        <html lang="bg">
        <meta charset="utf-8">
        <meta name="viewport"
        content="width=device-width,initial-scale=1">
        <body style="background:#101923;color:white;
        font-family:system-ui;text-align:center;padding:30px">
        <h1 style="color:#f4b52c">ПЪТ КОНТРОЛ</h1>
        <h2>Няма интернет връзка</h2>
        <p>Провери връзката си и опитай отново.</p>
        <button onclick="location.reload()"
        style="background:#f4b52c;padding:15px;
        border:0;border-radius:10px;font-size:18px">
        Опитай отново
        </button>
        </body></html>`,
        {
          headers: {
            'Content-Type': 'text/html; charset=utf-8'
          }
        }
      )
    )
  );
});
