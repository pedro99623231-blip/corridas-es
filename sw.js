const CACHE = "corridas-es-v27";
const BASE = [".", "index.html", "corridas.json", "manifest.webmanifest", "icon-192.png?v=3", "icon-512.png?v=3",
  "icon-maskable-192.png", "icon-maskable-512.png", "logo.svg"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(BASE)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

// rede primeiro; só guarda resposta boa (200) e sempre na mesma chave, para um
// erro do servidor não apagar a cópia offline nem acumular cópias por filtro
function redePrimeiro(req, chave){
  return fetch(req).then(r => {
    if(r.ok){
      const copia = r.clone();
      caches.open(CACHE).then(c => c.put(chave, copia));
      return r;
    }
    return caches.match(chave).then(salvo => salvo || r);
  }).catch(() => caches.match(chave).then(salvo => salvo || Response.error()));
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if(req.method !== "GET") return;
  const url = new URL(req.url);
  // clima, mapa, fontes e bibliotecas externas seguem direto para a rede
  if(url.origin !== self.location.origin) return;

  if(url.pathname.endsWith("/corridas.json")){
    e.respondWith(redePrimeiro(req, "corridas.json"));
    return;
  }
  // página e manifest: rede primeiro, para o atalho instalado receber
  // atualizações; a cópia offline é uma só, sem os filtros do endereço
  if(req.mode === "navigate" || url.pathname.endsWith("/index.html")){
    e.respondWith(redePrimeiro(req, "index.html"));
    return;
  }
  if(url.pathname.endsWith("/manifest.webmanifest")){
    e.respondWith(redePrimeiro(req, "manifest.webmanifest"));
    return;
  }
  e.respondWith(caches.match(req).then(r => r || fetch(req)));
});
