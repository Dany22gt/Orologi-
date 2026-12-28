// Prende sempre la versione nuova dalla rete; la copia salvata serve solo se manca la connessione
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(fetch(r, { cache: 'no-cache' }).then(risposta => {
    if (risposta.ok) {
      const copia = risposta.clone();
      e.waitUntil(caches.open('orologi').then(c => c.put(r, copia)));
    }
    return risposta;
  }).catch(() => caches.match(r).then(c => c || Response.error())));
});
