// Estado = mapa plano { chave: {v, t} }. Em conflito entre aparelhos, vence o t mais novo.
// Chaves: aula: quiz: lab: prova: proj: post: dia: cfg: carta: chat: txt:<estacao>/...
{
const LOCAL = "linha-zero-v1", M = {}, sujos = new Set(), ouvintes = [];
let col = null, pronto = false, ocupado = false, relogio = 0, modo = "local";

const docDe = k => {
  const [p, r] = [k.slice(0, k.indexOf(":")), k.slice(k.indexOf(":") + 1)];
  if (p === "carta") return "cartas";
  if (p === "chat") return "chat";
  if (p === "ses") return "diario";
  if (p === "txt") return "txt-" + r.split("/")[0];
  return "progresso";
};
const guardaLocal = () => { try { localStorage.setItem(LOCAL, JSON.stringify(M)); } catch { /* sem armazenamento local: segue em memória */ } };
try { Object.assign(M, JSON.parse(localStorage.getItem(LOCAL) || "{}")); } catch { /* começa vazio */ }

const espera = ms => new Promise(r => setTimeout(r, ms));
async function envia() {
  if (!col || !pronto || ocupado) return;
  ocupado = true;
  while (sujos.size) {
    const d = [...sujos][0], k = {};
    sujos.delete(d);
    for (const c in M) if (docDe(c) === d) k[c] = M[c];
    try { await col.doc(d).set({ k }); }
    catch (e) {
      if (e?.code === "unavailable" || e?.code === "resource_exhausted") {
        await espera(1500 + Math.random() * 1500);
        try { await col.doc(d).set({ k }); continue; } catch { /* cai no aviso abaixo */ }
      }
      col = null; modo = "erro"; avisa();
      break;
    }
  }
  ocupado = false;
}
const agenda = () => { clearTimeout(relogio); relogio = setTimeout(envia, 700); };
const avisa = remoto => ouvintes.forEach(f => f(remoto));

window.E = {
  get modo() { return modo; },
  ler: (k, padrao = null) => M[k]?.v ?? padrao,
  quando: k => M[k]?.t ?? 0,
  gravar(k, v, quieto) {
    if (JSON.stringify(M[k]?.v) === JSON.stringify(v)) return;
    M[k] = { v, t: Date.now() };
    guardaLocal(); sujos.add(docDe(k)); agenda();
    if (!quieto) avisa(false);
  },
  chaves: p => Object.keys(M).filter(k => k.startsWith(p) && M[k].v),
  ouvir: f => ouvintes.push(f),
  // Cópia do progresso em texto, para levar de um endereço ou navegador a outro. Na volta, vence o registro mais novo.
  exportar: () => JSON.stringify({ alar: 1, k: Object.fromEntries(Object.entries(M).filter(([k]) => k !== "cfg:sessao")) }),
  importar(texto) {
    const d = JSON.parse(texto); if (d?.alar !== 1 || typeof d.k !== "object") throw new Error("formato");
    let n = 0;
    for (const [k, x] of Object.entries(d.k)) if (/^(aula|quiz|lab|prova|proj|post|dia|cfg|carta|chat|txt|ses):/.test(k) && x && typeof x.t === "number" && x.t <= Date.now() + 864e5 && (!M[k] || x.t > M[k].t)) { M[k] = { v: x.v, t: x.t }; sujos.add(docDe(k)); n++; }
    guardaLocal(); agenda(); avisa(false); return n;
  },
  hoje: (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
  marcaDia() { const k = "dia:" + E.hoje(); E.gravar(k, (E.ler(k) || 0) + 1, true); },
  async ligar() {
    const c = window.claude;
    if (!c?.use) return;
    const [db, user] = await Promise.all([c.use("db"), c.use("user")]);
    const id = await user?.id?.();
    if (!db || !id) return;
    col = db.collection("data/users/" + id);
    col.onSnapshot(s => {
      let mudou = false;
      const visto = {};
      for (const d of s.docs) for (const [k, x] of Object.entries(d.data()?.k || {})) {
        if (!x || typeof x.t !== "number") continue;
        visto[k] = x.t;
        if (!M[k] || x.t > M[k].t) { M[k] = { v: x.v, t: x.t }; mudou = true; }
      }
      if (mudou) guardaLocal();
      if (!s.metadata.fromCache && !pronto) {
        pronto = true; modo = "nuvem"; mudou = true;
        for (const k in M) if (!(visto[k] >= M[k].t)) sujos.add(docDe(k));
        agenda();
      }
      if (mudou) avisa(true);
    }, () => { col = null; modo = "erro"; avisa(true); });
  }
};

// ---- progresso: 1 "km" = 1 hora planejada = 1 cm de envergadura ----
const PESO = { aulas: .4, prova: .15, projeto: .35, post: .1 };
window.P = {
  situacao(s) {
    const aulas = s.aulas.filter(a => E.ler("aula:" + a.id)).length;
    const ess = s.projetos.filter(p => p.nivel === "essencial");
    const proj = ess.filter(p => E.ler("proj:" + p.id) === "pronto").length;
    const prova = E.ler("prova:" + s.id, 0), post = s.posts.some(p => E.ler("post:" + p.id) === "publicado");
    const f = PESO.aulas * aulas / s.aulas.length + PESO.prova * (prova >= 80) + PESO.projeto * proj / ess.length + PESO.post * post;
    const ok = { aulas: aulas === s.aulas.length, prova: prova >= 80, projeto: proj === ess.length, post };
    return { aulas, totalAulas: s.aulas.length, proj, totalProj: ess.length, prova, post, f, km: f * s.horas, ok, completa: Object.values(ok).every(Boolean), iniciada: f > 0 };
  },
  km: () => ESTACOES.reduce((a, s) => a + P.situacao(s).km, 0),
  total: () => ESTACOES.reduce((a, s) => a + s.horas, 0),
  atual: () => ESTACOES.find(s => s.linha === "t" && !P.situacao(s).completa),
  proximaAula() {
    for (const s of ESTACOES.filter(s => s.linha === "t")) { const a = s.aulas.find(a => !E.ler("aula:" + a.id)); if (a) return a; }
    return null;
  },
  sequencia() {
    let n = 0; const d = new Date();
    if (!E.ler("dia:" + E.hoje(d))) d.setDate(d.getDate() - 1);
    while (E.ler("dia:" + E.hoje(d))) { n++; d.setDate(d.getDate() - 1); }
    return n;
  },
  // Revisão espaçada: intervalos em dias por caixa
  CAIXAS: [0, 1, 3, 7, 16, 35, 90],
  cartas() {
    const agora = E.hoje();
    return Object.values(Z.carta).filter(c => E.ler("aula:" + c.aula) && (E.ler("carta:" + c.id)?.d || "0") <= agora);
  },
  responde(c, nota) { // 0 errei, 1 difícil, 2 lembrei
    const cx = E.ler("carta:" + c.id)?.c || 0, n = nota === 0 ? 1 : nota === 1 ? Math.max(1, cx) : Math.min(P.CAIXAS.length - 1, cx + 1);
    const d = new Date(); d.setDate(d.getDate() + P.CAIXAS[n]);
    E.gravar("carta:" + c.id, { c: n, d: E.hoje(d) }, true); E.marcaDia();
  }
};
}
