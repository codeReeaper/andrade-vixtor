/* ============================================================
   ANDRADE VIXTOR — sw.js (service worker do PWA)
   ------------------------------------------------------------
   É este arquivo que transforma o site em app instalável
   (PWA): o navegador guarda uma cópia dos arquivos principais
   e o site abre em tela cheia, mesmo sem internet.

   Estratégia: rede primeiro (sempre tenta buscar a versão
   nova); se estiver offline, usa a cópia guardada.
   Ao publicar mudanças grandes, troque a versão do CACHE
   (v1 -> v2) pra forçar a atualização nos celulares.
   ============================================================ */

const CACHE = "andrade-vixtor-v1";

// Arquivos essenciais guardados na instalação
const ESSENCIAIS = [
  "/",
  "/index.html",
  "/manifest.json",
  "/assets/css/style.css",
  "/assets/js/main.js",
  "/assets/img/logo-simbolo.svg",
  "/assets/img/icone-192.png",
  "/assets/img/icone-512.png",
  "/assets/img/victor-mini-victors-tecno.jpg"
];

// Instalação: guarda os essenciais
self.addEventListener("install", (evento) => {
  evento.waitUntil(
    caches.open(CACHE).then((cache) => cache.addAll(ESSENCIAIS))
  );
  self.skipWaiting();
});

// Ativação: apaga caches de versões antigas
self.addEventListener("activate", (evento) => {
  evento.waitUntil(
    caches.keys().then((nomes) =>
      Promise.all(nomes.filter((n) => n !== CACHE).map((n) => caches.delete(n)))
    )
  );
  self.clients.claim();
});

// Buscas: rede primeiro, cópia guardada como reserva (offline)
self.addEventListener("fetch", (evento) => {
  if (evento.request.method !== "GET") return;
  evento.respondWith(
    fetch(evento.request)
      .then((resposta) => {
        const copia = resposta.clone();
        caches.open(CACHE).then((cache) => cache.put(evento.request, copia));
        return resposta;
      })
      .catch(() => caches.match(evento.request))
  );
});
