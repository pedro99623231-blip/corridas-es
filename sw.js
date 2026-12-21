const CACHE = "corridas-es-v26";
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll([".", "index.html", "manifest.webmanifest", "icon-192.png?v=3", "icon-512.png?v=3", "icon-maskable-192.png", "icon-maskable-512.png", "logo.svg"])).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (url.pathname.endsWith("corridas.json")) {
    e.respondWith(fetch(e.request).then(r => {
      const copia = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copia));
      return r;
    }).catch(() => caches.match(e.request)));
    return;
  }
  // pagina e manifest: rede primeiro, para o atalho instalado receber
  // atualizacoes de interface; cache so como reserva offline
  if (e.request.mode === "navigate" || url.pathname.endsWith("index.html")
      || url.pathname.endsWith("manifest.webmanifest")) {
    e.respondWith(fetch(e.request).then(r => {
      const copia = r.clone();
      caches.open(CACHE).then(c => c.put(e.request, copia));
      return r;
    }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});
