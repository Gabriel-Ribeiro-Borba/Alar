// Primeiro a rede, para ninguém ficar com versão velha. Sem internet, usa a cópia guardada na última visita.
// Na instalação, guarda o conjunto inteiro que a página precisa: o que index.html carrega e os dados lidos depois.
const CAIXA = "alar-1", DEPOIS = ["dados/projetos.md", "dados/projetos-areas.md", "dados/links.json", ...["base", "software", "dados", "infra", "seguranca", "criacao"].map(g => `dados/treino/${g}.json`)];
self.addEventListener("install", e => e.waitUntil((async () => {
  const r = await fetch("./"), t = await r.clone().text(), c = await caches.open(CAIXA); await c.put("./", r);
  await Promise.all([...[...t.matchAll(/(?:src|href)="((?:css|js|dados|img)\/[^"]+|favicon\.svg|manifest\.webmanifest)"/g)].map(m => m[1]), ...DEPOIS].map(u => c.add(u).catch(() => {}))); await self.skipWaiting();
})()));
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(L => Promise.all(L.filter(n => n.startsWith("alar-") && n !== CAIXA).map(n => caches.delete(n)))).then(() => clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); e.waitUntil(caches.open(CAIXA).then(x => x.put(e.request, c))); } return r; }).catch(async () => await caches.match(e.request, { ignoreSearch: true }) || Response.error()));
});
