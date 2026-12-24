// Confere todos os links do catálogo e grava dados/links.json. Não muda conteúdo: só gera a fila de revisão.
// Uso: node ferramentas/links.mjs [--issue] [--limite N]
//   --issue     imprime o relatório em Markdown (o andamento vai para a saída de erro)
//   --limite N  confere só os N primeiros endereços e não grava o arquivo
// Atrás de um proxy, rode com NODE_USE_ENV_PROXY=1.
// Estados: ok, "mudou" (abre em outro endereço), "quebrado" (não existe mais) e "incerto" (o site não deixou conferir).
// Só vira "quebrado" o que respondeu 404 ou 410, um domínio que não existe e um vídeo que o YouTube não acha. O resto é dúvida.
import fs from "node:fs"; import vm from "node:vm";
const raiz = new URL("..", import.meta.url).pathname, le = f => fs.readFileSync(raiz + f, "utf8"), w = {}; w.window = w;
const arg = n => process.argv.includes(n), LIMITE = arg("--limite") ? Number(process.argv[process.argv.indexOf("--limite") + 1]) : 0;
if (arg("--limite") && !(Number.isInteger(LIMITE) && LIMITE > 0)) { console.error("Use --limite com um número inteiro maior que zero."); process.exit(2); }
const SITES = 10, POR_SITE = 2, PAUSA = 400, TEMPO = 20000, TENTATIVAS = 3;
const espera = ms => new Promise(r => setTimeout(r, ms)), curto = t => String(t).replace(/[`\s|<>]+/g, " ").trim().slice(0, 200);

// ---- lista de links ----
w.localStorage = { getItem: () => null, setItem() {} }; w.setTimeout = () => 0; w.clearTimeout = () => {}; w.addEventListener = () => {}; w.fetch = async f => ({ ok: true, text: async () => le(f) }); vm.createContext(w);
const arquivos = ["etapas", "perguntas", "etapas-areas", "perguntas-areas", "rota", "areas", "mais"].map(f => `dados/${f}.js`).concat("js/conteudo.js", "js/estado.js");
if (fs.existsSync(raiz + "dados/carreiras.js")) arquivos.unshift("dados/carreiras.js");
for (const f of arquivos) vm.runInContext(le(f), w);
const brutas = [...w.ETAPAS, ...w.EXTRA, ...w.TRILHAS]; await w.Z.carregar();
const usos = new Map(), junta = (chave, url, parte = "") => { if (!/^https?:/.test(url || "")) return; const u = url.split("#")[0]; if (!usos.has(u)) usos.set(u, []); usos.get(u).push({ chave, url, parte }); };
const noTexto = t => [...String(t).matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map(m => m[1]);
for (const p of Object.values(w.Z.item)) { junta(p.k, p.u); for (const [t, u] of p.m || []) junta(p.k, u, `parte "${t}"`); if (p.q) junta(p.k, p.q[1], "indicação"); }
for (const e of brutas) for (const l of e.leituras || []) junta(`${e.id}/${l.id}`, l.u, "leitura");
for (const [k, l] of Object.entries(w.LIVROS)) junta("livro:" + k, l.u);
for (const c of w.CERTIFICADOS) junta("certificado:" + c.n, c.u);
for (const p of Object.values(w.Z.projeto)) for (const u of noTexto(p.texto)) junta("projeto:" + p.id, u);
for (const [k, f] of Object.entries(w.FONTES || {})) if (Array.isArray(f)) junta("fonte:" + k, f[1]);
for (const [k, c] of Object.entries(w.CARREIRAS || {})) for (const f of c.fontes || []) junta("carreira:" + k, f[1], "fonte");

// ---- conferência ----
const videoOuLista = u => /(^|\.)youtube\.com$/.test(u.hostname) && /^\/(watch|playlist)$/.test(u.pathname) || u.hostname === "youtu.be";
const pede = async u => { const r = await fetch(u, { redirect: "manual", signal: AbortSignal.timeout(TEMPO), headers: { "user-agent": "Mozilla/5.0 (compatible; verificador-de-links/1.0)", accept: "text/html,application/xhtml+xml,*/*;q=0.8", "accept-language": "pt-BR,pt;q=0.9,en;q=0.7" } }); await r.body?.cancel().catch(() => {}); return r; };
// Compara endereços sem ligar para www, barra final, idioma e maiúsculas
const base = u => u.hostname.replace(/^www\./, "") + u.pathname.toLowerCase().replace(/\/(pt|en|es)([-_][a-z]{2,3})?(?=\/|$)/g, "").replace(/\/(index\.html?)?$/, "");
const inicial = u => /^\/?([a-z]{2}([-_][a-z]{2,3})?\/?)?$/i.test(u.pathname);
const DUVIDA = { 401: "pede entrada com conta", 403: "o site ou esta rede recusou o acesso automático", 429: "o site limitou os pedidos" };
const R = (estado, detalhe = "", repete = false, espere = 0) => ({ estado, detalhe, repete, espere });

function porStatus(r) {
  const s = r.status, ra = Number(r.headers.get("retry-after")) || 0;
  if (s === 404 || s === 410) return R("quebrado", `resposta ${s}, página não encontrada`, true);
  return R("incerto", `resposta ${s}, ${DUVIDA[s] || (s >= 500 ? "erro no servidor do site" : "o site não deixou conferir")}`, s === 429 || s >= 500, Math.min(ra, 30) * 1000);
}
async function umaVez(url) {
  const ini = new URL(url);
  if (videoOuLista(ini)) {
    const r = await pede("https://www.youtube.com/oembed?format=json&url=" + encodeURIComponent(url));
    if (r.ok) return R("ok");
    if (r.status === 400 || r.status === 404) return R("quebrado", `o YouTube não encontrou este vídeo ou lista (resposta ${r.status})`, true);
    if (r.status === 401) return R("incerto", "resposta 401 do YouTube: privado ou sem permissão para aparecer em outros sites");
    return porStatus(r);
  }
  let u = ini, fixo = false;
  for (let n = 0; n < 10; n++) {
    const r = await pede(u), vai = r.status >= 300 && r.status < 400 && r.headers.get("location");
    if (vai) { fixo ||= r.status === 301 || r.status === 308; u = new URL(vai, u); if (!/^https?:$/.test(u.protocol)) return R("incerto", "leva para um endereço que não é uma página"); continue; }
    if (!r.ok) return porStatus(r);
    if (base(u) === base(ini)) return R("ok");
    if (/log-?in|sign-?in|\bauth|sso|consent|captcha|challenge/i.test(u.hostname + u.pathname)) return R("incerto", "leva para uma tela de entrada ou verificação");
    const destino = curto(u.origin + u.pathname);
    if (inicial(u) && !inicial(ini)) return R("mudou", `leva para a página inicial, então o conteúdo pode ter saído: ${destino}`);
    return fixo || u.hostname.replace(/^www\./, "") !== ini.hostname.replace(/^www\./, "") ? R("mudou", `agora abre em ${destino}`) : R("ok");
  }
  return R("incerto", "o site redireciona sem parar");
}
async function confere(url) {
  let r;
  for (let n = 1; n <= TENTATIVAS; n++) {
    try { r = await umaVez(url); }
    catch (e) {
      const c = e.cause?.code || e.name;
      r = c === "ENOTFOUND" ? R("quebrado", "o domínio não existe mais", true) : e.name === "TimeoutError" ? R("incerto", `não respondeu em ${TEMPO / 1000} segundos`, true)
        : /CERT|SSL|TLS|SELF_SIGNED|ISSUER/.test(c) ? R("incerto", "problema no certificado de segurança do site") : R("incerto", "não foi possível conectar a partir desta rede", /ECONNRESET|EAI_AGAIN|UND_ERR/.test(c));
      r.semRede = true;
    }
    if (!r.repete || n === TENTATIVAS) return r;
    await espera(r.espere || 2000 * n);
  }
}

const filas = new Map();
for (const u of [...usos.keys()].slice(0, LIMITE || undefined)) { const h = new URL(u).hostname; if (!filas.has(h)) filas.set(h, []); filas.get(h).push(u); }
const total = [...filas.values()].flat().length, res = new Map(), sites = [...filas.values()].sort((a, b) => b.length - a.length);
if (process.env.HTTPS_PROXY && !process.env.NODE_USE_ENV_PROXY) console.error("Aviso: há um proxy configurado. Rode com NODE_USE_ENV_PROXY=1, ou quase tudo ficará como incerto.");
const doSite = async L => { while (L.length) { const u = L.shift(); res.set(u, await confere(u)); if (res.size % 25 === 0) console.error(`${res.size} de ${total}`); await espera(PAUSA); } };
await Promise.all(Array.from({ length: SITES }, async () => { while (sites.length) { const L = sites.shift(); await Promise.all(Array.from({ length: POR_SITE }, () => doSite(L))); } }));
// Sem nenhuma resposta, o problema é a rede daqui, e não os sites
if (![...res.values()].some(r => !r.semRede)) for (const r of res.values()) Object.assign(r, { estado: "incerto", detalhe: "não foi possível conectar a partir desta rede" });

// ---- resultado ----
const ORDEM = ["quebrado", "mudou", "incerto"], problemas = [];
for (const [u, r] of res) if (r.estado !== "ok") for (const x of usos.get(u)) problemas.push({ chave: x.chave, url: x.url, estado: r.estado, detalhe: (x.parte ? x.parte + ": " : "") + r.detalhe });
problemas.sort((a, b) => ORDEM.indexOf(a.estado) - ORDEM.indexOf(b.estado) || a.chave.localeCompare(b.chave) || a.url.localeCompare(b.url));
const saida = { data: new Date().toISOString().slice(0, 10), total, ok: [...res.values()].filter(r => r.estado === "ok").length, problemas };
if (!LIMITE) fs.writeFileSync(raiz + "dados/links.json", JSON.stringify(saida, null, 1) + "\n");
const quantos = s => [...res.values()].filter(r => r.estado === s).length, resumo = `${total} endereços: ${saida.ok} ok, ${quantos("mudou")} mudaram, ${quantos("quebrado")} quebrados, ${quantos("incerto")} sem conferir.`;
console.error(resumo);
if (arg("--issue")) {
  const lista = (s, titulo, texto) => { const L = problemas.filter(p => p.estado === s); return L.length ? `\n\n## ${titulo}\n\n${texto}\n\n${L.slice(0, 100).map(p => `- [ ] \`${curto(p.chave)}\` ${p.url}\n  ${curto(p.detalhe).replace(/(https?:\/\/\S+)/, "`$1`")}`).join("\n")}${L.length > 100 ? `\n\nE mais ${L.length - 100}. A lista completa está em dados/links.json, que a ferramenta gera.` : ""}` : ""; };
  console.log(`Conferência automática de ${saida.data.split("-").reverse().join("/")}. ${resumo}\n\nNada foi alterado no catálogo. Abra cada link antes de trocar. Material novo entra com id novo, porque o id antigo guarda o progresso de quem estuda.`
    + lista("quebrado", "Quebrados", "O site respondeu que a página não existe.") + lista("mudou", "Mudaram de endereço", "Abrem em outro lugar. Veja se o conteúdo ainda é o mesmo.")
    + lista("incerto", "Não deu para saber", "O site recusou o acesso automático ou não respondeu. Isso não quer dizer que o link quebrou: confira no navegador."));
}
