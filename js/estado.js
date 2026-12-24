// Estado = mapa plano { chave: {v, t} }. Em conflito entre aparelhos, vence o t mais novo.
// Chaves: passo: pronto: proj: check: rub: rec: arq: post: dia: ses: cand: cert: cfg: chat: txt:<etapa>/...
// treino:, aula:, carta: e parte de pronto: são de versões antigas. Nada mais as usa, mas elas continuam guardadas e entram nas cópias.
{
const LOCAL = "linha-zero-v1", M = {}, sujos = new Set(), ouvintes = [];
let col = null, para = null, pronto = false, ocupado = false, relogio = 0, modo = "local";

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

// Progresso colado vem de fora: cada chave só entra com o formato que a Alar escreve. O resto é ignorado.
const num = v => typeof v === "number" && isFinite(v), txt = (v, n = 20000) => typeof v === "string" && v.length <= n, marca = v => v === null || typeof v === "boolean" || num(v), dia = v => txt(v, 10) && /^\d{4}-\d\d-\d\d$/.test(v), url = v => v === "" || txt(v, 600) && /^https?:\/\//.test(v), obj = v => !!v && typeof v === "object" && !Array.isArray(v), lista = (v, f, n = 400) => Array.isArray(v) && v.length <= n && v.every(f);
const ID = /^[\w-]+(\/[\w-]+)*$/, CFG = {
  horas: v => num(v) && v >= 1 && v <= 60, hc: num, sessao: num, pt: marca, leveza: marca, en: v => [0, 1, 2, 3, 4].includes(v), dias: v => lista(v, d => [0, 1, 2, 3, 4, 5, 6].includes(d), 7) && v.length > 0, meta: v => v === 0 || dia(v), pausa: v => v === 0 || dia(v), leve: v => v === 0 || dia(v), copia: dia, lembra: dia, cv: marca,
  tema: v => ["", "light", "dark"].includes(v), area: v => txt(v, 20) && /^\w+$/.test(v), exp: v => v === 0 || obj(v) && obj(v.r) && Object.entries(v.r).every(([k, x]) => /^[A-Z]$/.test(k) && obj(x) && num(x.q) && (x.s === undefined || num(x.s)) && Object.values(x).every(marca)) && (!v.d || obj(v.d) && Object.entries(v.d).every(([k, x]) => /^[A-Z]$/.test(k) && marca(x))), perfil: v => obj(v) && Object.values(v).every(x => marca(x) || txt(x, 20)), nome: txt, titulo: txt, links: txt, sobre: txt };
const FORMA = {
  passo: marca, pronto: v => marca(v) || obj(v) && num(v.n) && num(v.de), proj: v => ["fazer", "fazendo", "pronto", 0].includes(v), check: marca, arq: marca, dia: marca, post: v => ["publicado", "pulado", 0].includes(v), rec: v => v === 0 || obj(v) && num(v.a) && num(v.de),
  rub: v => obj(v) && (!v.n || lista(v.n, x => [-1, 0, 1, 2].includes(x), 10)) && (!v.c || lista(v.c, x => txt(x, 30), 80)) && (!v.q || obj(v.q) && txt(v.q.quem, 200) && txt(v.q.nota, 1000) && num(v.q.t)),
  treino: v => obj(v) && obj(v.r) && Object.values(v.r).every(x => lista(x, y => marca(y) || txt(y, 200), 3) && x.length === 3 && num(x[1]) && txt(x[2], 200)), txt, chat: v => lista(v, m => obj(m) && ["user", "assistant"].includes(m.role) && txt(m.content, 60000) && (m.ver === undefined || txt(m.ver, 60000))),
  ses: v => v === 0 || obj(v) && num(v.i) && num(v.m) && (!v.n || txt(v.n)) && (!v.f || lista(v.f, x => txt(x, 400))), cand: v => v === 0 || obj(v) && txt(v.e, 200) && txt(v.v, 200) && url(v.u || "") && dia(v.d) && txt(v.s, 20), cert: v => v === 0 || obj(v) && txt(v.n, 300) && txt(v.i, 200) && num(v.h) && dia(v.d) && url(v.u || "") };
const aceita = (k, v) => { const i = k.indexOf(":"), p = k.slice(0, i), r = k.slice(i + 1); if (p === "cfg") return Object.hasOwn(CFG, r) && CFG[r](v); if (!Object.hasOwn(FORMA, p)) return false; if (/^(ses|cand|cert)$/.test(p) ? !/^\d+$/.test(r) : p === "dia" ? !dia(r) : !ID.test(r)) return false; return FORMA[p](v); };
// Fica o registro mais novo. No treino, junta pergunta por pergunta, para dois aparelhos não apagarem o esforço um do outro.
function recebe(k, x) {
  const m = M[k], junto = k.startsWith("treino:") && m?.v?.r && x.v?.r;
  if (junto) { const r = { ...m.v.r }; for (const [q, y] of Object.entries(x.v.r)) if (!r[q] || y[1] > r[q][1]) r[q] = y; const igual = a => JSON.stringify(Object.entries(a).sort()) === JSON.stringify(Object.entries(r).sort()); if (igual(m.v.r) && x.t <= m.t) { if (!igual(x.v.r)) sujos.add(docDe(k)); return false; } M[k] = { v: { ...(x.t > m.t ? x.v : m.v), r }, t: Math.max(x.t, m.t) + (igual(x.v.r) ? 0 : 1) }; if (!igual(x.v.r)) sujos.add(docDe(k)); return true; }
  if (m && x.t <= m.t) return false; M[k] = { v: x.v, t: x.t }; return true;
}

const espera = ms => new Promise(r => setTimeout(r, ms));
async function envia() {
  if (!col || !pronto || ocupado) return;
  ocupado = true; const c = col; // se a conta mudar no meio do envio, este para
  while (sujos.size && col === c) {
    const d = [...sujos][0], k = {};
    sujos.delete(d);
    for (const c in M) if (docDe(c) === d) k[c] = M[c];
    try { await c.doc(d).set({ k }); }
    catch (e) {
      if (col !== c) break;
      if (e?.code === "unavailable" || e?.code === "resource_exhausted") {
        await espera(1500 + Math.random() * 1500);
        try { await c.doc(d).set({ k }); continue; } catch { if (col !== c) break; /* senão, cai no aviso abaixo */ }
      }
      col = null; modo = "erro"; avisa();
      break;
    }
  }
  ocupado = false; if (col && col !== c && sujos.size) agenda();
}
const agenda = () => { clearTimeout(relogio); relogio = setTimeout(envia, 700); };
const limpa = () => { for (const k in M) delete M[k]; sujos.clear(); clearTimeout(relogio); try { localStorage.removeItem(LOCAL); } catch { /* nada guardado */ } };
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
    for (const [k, x] of Object.entries(d.k)) if (x && num(x.t) && x.t <= Date.now() + 864e5 && aceita(k, x.v) && recebe(k, x)) { sujos.add(docDe(k)); n++; }
    guardaLocal(); agenda(); avisa(false); return n;
  },
  aceita, limpa,
  // ---- troca de conta neste navegador, usada por js/conta.js ----
  // Existe algo feito ou escrito aqui, além das preferências?
  tem: () => Object.keys(M).some(k => !k.startsWith("cfg:") && M[k].v),
  // Preferência de quem ainda não tinha conta só vale se a conta não tiver uma
  cede() { for (const k in M) if (k.startsWith("cfg:")) M[k].t = 1; guardaLocal(); },
  // Põe o progresso de lado, com um nome, e deixa o navegador vazio. Se não couber, dá erro antes de limpar.
  guarda(nome) { if (Object.keys(M).length) localStorage.setItem(`${LOCAL}:${nome}`, JSON.stringify(M)); limpa(); },
  devolve(nome) { const c = `${LOCAL}:${nome}`; try { for (const [k, x] of Object.entries(JSON.parse(localStorage.getItem(c) || "{}"))) recebe(k, x); guardaLocal(); localStorage.removeItem(c); } catch { /* cópia ilegível: fica onde está */ } },
  desligar() { para?.(); para = col = null; pronto = false; modo = "local"; clearTimeout(relogio); },
  // Envia o que falta agora. Só devolve true se tudo chegou à conta
  async enviado() { clearTimeout(relogio); while (ocupado) await espera(60); await envia(); return !!col && pronto && !sujos.size; },
  // Apaga tudo o que a pessoa guardou, aqui e na conta, sem volta
  async apagarTudo() {
    const c = col;
    para?.(); col = null; pronto = false; limpa(); // para de ouvir antes, senão a conta devolve o que ainda não foi apagado
    if (c) { const s = await c.get(); for (const d of s.docs) await c.doc(d.id).delete(); } limpa();
    if (!c) for (const k of Object.keys(localStorage)) if (k.startsWith(LOCAL + ":")) localStorage.removeItem(k);
  },
  quantos: () => Object.keys(M).length,
  hoje: (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
  marcaDia() { const k = "dia:" + E.hoje(); E.gravar(k, (E.ler(k) || 0) + 1, true); },
  async ligar() {
    const c = window.claude; let novo;
    if (c?.use) {
      const [db, user] = await Promise.all([c.use("db"), c.use("user")]);
      const id = await user?.id?.();
      if (!db || !id) return;
      novo = db.collection("data/users/" + id);
    } else if (!(novo = window.Conta?.banco())) return;
    E.desligar(); col = novo;
    para = col.onSnapshot(s => {
      let mudou = false;
      const visto = {};
      for (const d of s.docs) for (const [k, x] of Object.entries(d.data()?.k || {})) {
        if (!x || typeof x.t !== "number") continue;
        visto[k] = x.t;
        if (recebe(k, x)) mudou = true;
      }
      if (mudou) guardaLocal(); if (pronto && sujos.size) agenda();
      if (!s.metadata.fromCache && !pronto) {
        pronto = true; modo = "nuvem"; mudou = true;
        for (const k in M) if (M[k].t === 1) M[k].t = Date.now(); // preferência que a conta não tinha: a partir de agora é dela
        guardaLocal(); for (const k in M) if (!(visto[k] >= M[k].t)) sujos.add(docDe(k));
        agenda();
      }
      if (mudou) avisa(true);
    }, () => { col = null; modo = "erro"; avisa(true); });
  }
};

// ---- progresso, medido em horas de esforço ----
// Uma etapa conclui quando os cursos e os projetos essenciais estão feitos. Quem diz que fez é a pessoa: a Alar não aplica prova.
// pronto:<etapa>/ok guarda a data da conclusão. Os outros pronto: são de quando havia critérios e explicação, e ficam só guardados.
// Quem terminou a etapa antes desta data não a vê reabrir por causa de passo novo.
const REGRA = Date.UTC(2026, 11, 24), DIA = 864e5;
window.P = {
  feito: p => !!E.ler("passo:" + p.k),
  // Passos na ordem em que aparecem. Com "priorizar português", a alternativa brasileira assume o lugar do passo original.
  passos(e) {
    const pt = E.ler("cfg:pt", 1);
    return e.passos.filter(p => !P.dispensado(p, e)).map(p => { const A = (e.opcoes || []).filter(o => o.sub === p.id), alt = A.find(P.feito) || A[0]; if (!alt) return { p }; const usaAlt = P.feito(alt) || (pt && !P.feito(p)); return usaAlt ? { p: alt, no: p } : { p, no: alt }; });
  },
  // Passo que entrou depois (desde) não reabre a etapa de quem já tinha terminado
  dispensado(p, e) {
    if (!p.desde || P.feito(p)) return false; const t = Date.parse(p.desde), ok = `pronto:${e.id}/ok`; if (E.ler(ok) && E.quando(ok) < t) return true;
    const L = [...e.passos.filter(x => !x.desde).map(x => ["passo:" + x.k, ...e.opcoes.filter(o => o.sub === x.id).map(o => "passo:" + o.k)]), ...e.projetos.filter(x => x.nivel === "essencial").map(x => ["proj:" + x.id])];
    return L.every(K => K.some(k => E.ler(k) && E.ler(k) !== "fazendo" && E.quando(k) < REGRA));
  },
  situacao(e) {
    const rec = E.ler("rec:" + e.id), ps = P.passos(e).filter(x => !rec || P.feito(x.p)), ess = e.projetos.filter(p => p.nivel === "essencial"), fp = p => E.ler("proj:" + p.id) === "pronto";
    const total = ps.reduce((a, x) => a + x.p.h, 0) + ess.reduce((a, p) => a + p.horas, 0);
    const feitas = ps.reduce((a, x) => a + (P.feito(x.p) ? x.p.h : 0), 0) + ess.reduce((a, p) => a + (fp(p) ? p.horas : 0), 0);
    return { total: Math.round(total), feitas, f: total ? feitas / total : 0, itens: ps.length + ess.length, prontos: ps.filter(x => P.feito(x.p)).length + ess.filter(fp).length, completa: feitas >= total - .01 };
  },
  // Chamada a cada marcação. Devolve true só na primeira vez em que a etapa conclui, e guarda a data.
  confere(e) { const ok = `pronto:${e.id}/ok`; if (E.ler(ok) || !P.situacao(e).completa) return false; E.gravar(ok, 1, true); return true; },
  soma(lista = ETAPAS) { return lista.reduce((a, e) => { const s = P.situacao(e); return { total: a.total + s.total, feitas: a.feitas + s.feitas }; }, { total: 0, feitas: 0 }); },
  atual: () => ETAPAS.find(e => !e.opcional && !P.situacao(e).completa) || [...ETAPAS, ...TRILHAS].find(e => !P.situacao(e).completa),
  // Uma parte do portfólio só vem depois das partes anteriores, mesmo que elas estejam em outra etapa
  antes: p => p.port?.itens.slice(0, p.parte - 1).find(x => E.ler("proj:" + x.id) !== "pronto") || p,
  // O que cabe em tantas horas, a partir de onde a pessoa está
  fila(horas) {
    const r = []; let soma = 0;
    for (const e of ETAPAS) {
      if (e.opcional || P.situacao(e).completa) continue;
      const L = [...P.passos(e).filter(x => !P.feito(x.p) && !E.ler("rec:" + e.id)).map(x => ({ e, n: x.p.n, h: x.p.h, k: x.p.id })),
        ...e.projetos.filter(p => p.nivel === "essencial" && E.ler("proj:" + p.id) !== "pronto").flatMap(p => P.antes(p) === p ? [p] : [P.antes(p), p]).map(p => ({ e: { id: p.est }, n: "Projeto: " + p.titulo, h: p.horas, k: "i-proj-" + p.id }))];
      for (const x of L) { if (soma >= horas || r.length > 5) return r; r.push({ ...x, cabe: Math.min(x.h, horas - soma) }); soma += x.h; }
    }
    return r;
  },
  // Um post fica disponível quando a pessoa já tem o que contar: terminou os cursos ou terminou um projeto da etapa
  liberado: (p, e = Z.etapa[p.est]) => p.quando === "estudo" ? !!E.ler("rec:" + e.id) || P.passos(e).every(x => P.feito(x.p)) : e.projetos.some(q => E.ler("proj:" + q.id) === "pronto"),
  paraContar: () => [...ETAPAS, ...TRILHAS].flatMap(e => Z.postsDe(e).filter(p => !E.ler("post:" + p.id) && P.liberado(p, e))),
  // Próxima coisa a fazer dentro de uma etapa: estudar, construir e contar
  proximo(e) {
    if (!e) return null;
    const x = !E.ler("rec:" + e.id) && P.passos(e).find(x => !P.feito(x.p)); if (x) return { tipo: "passo", x: x.p };
    const p = e.projetos.find(p => p.nivel === "essencial" && E.ler("proj:" + p.id) !== "pronto"); if (p) return { tipo: "projeto", x: P.antes(p) };
    // Um post por etapa já basta: de preferência sobre o projeto
    const L = e.trilha ? [] : Z.postsDe(e), c = !L.some(c => E.ler("post:" + c.id)) && (L.find(c => c.quando === "projeto") || L[0]); return c ? { tipo: "post", x: c } : null;
  },
  // Quem acabou de terminar um projeto ainda tem uma coisa a fazer: contar no LinkedIn. Vale por uma semana, para não virar cobrança.
  recente() { const t = e => Math.max(0, ...e.projetos.filter(p => E.ler("proj:" + p.id) === "pronto").map(p => E.quando("proj:" + p.id))); return ETAPAS.filter(e => Date.now() - t(e) < 7 * DIA && P.situacao(e).completa && P.proximo(e)).sort((a, b) => t(b) - t(a))[0]; }
};

// ---- plano da vaga: tudo é recalculado a partir de hoje, então semana perdida não vira atraso acumulado ----
const INGLES = .25; // 15 minutos por dia útil de estudo
window.R = {
  meta: () => E.ler("cfg:meta") || null,
  horas: () => E.ler("cfg:horas", 8),
  dias: () => E.ler("cfg:dias", [1, 2, 3, 4, 6]),
  segunda(d = new Date()) { const x = new Date(d); x.setHours(12, 0, 0, 0); x.setDate(x.getDate() - (x.getDay() + 6) % 7); return x; },
  leve: () => E.ler("cfg:leve") === E.hoje(R.segunda()),
  ingles: () => R.dias().filter(d => d > 0 && d < 6).length * INGLES,
  item(txt) {
    const L = txt.split("|").map(t => { const i = t.indexOf(":"), proj = t.startsWith("proj"), x = proj ? Z.projeto[t.slice(5)] : Z.item[t.slice(i + 1)];
      return { tipo: proj ? "projeto" : "passo", x, e: Z.etapa[x.est], n: proj ? "Projeto: " + x.titulo : x.n, h: proj ? x.horas : x.h, k: proj ? "i-proj-" + x.id : x.id, feito: proj ? E.ler("proj:" + x.id) === "pronto" : !!(E.ler("passo:" + x.k) || E.ler("rec:" + x.est) || P.dispensado(x, Z.etapa[x.est])) }; });
    return L.find(x => x.feito) || L[0];
  },
  blocos: () => ROTA.map(b => ({ ...b, itens: b.itens.map(R.item) })),
  pendentes: () => R.blocos().flatMap(b => b.itens.filter(x => !x.feito)),
  resto: () => R.pendentes().reduce((a, x) => a + x.h, 0),
  prazo() { const m = R.meta(); if (!m) return null; const d = new Date(m + "T12:00:00"), semanas = (d - Date.now()) / 6048e5; return { d, semanas, passou: semanas <= 0, precisa: semanas > 0 ? R.resto() / semanas + R.ingles() : Infinity }; },
  ativa() { const p = R.prazo(); return !!p && !p.passou && R.resto() > 0; },
  proximo() { const x = R.pendentes()[0]; return x ? { tipo: x.tipo, x: x.x } : null; },
  fila(horas) { const r = []; let soma = 0; for (const x of R.pendentes()) { if (soma >= horas - .01 || r.length > 5) break; r.push({ ...x, cabe: Math.min(x.h, horas - soma) }); soma += x.h; } return r; },
  // Quando cada bloco começa e termina no ritmo atual
  datas() { const v = Math.max(.5, R.horas() - R.ingles()); let h = 0; return R.blocos().map(b => { const f = b.itens.reduce((a, x) => a + (x.feito ? 0 : x.h), 0), dia = x => new Date(Date.now() + x / v * 6048e5), r = { ...b, falta: f, de: dia(h), ate: dia(h + f) }; h += f; return r; }); }
};
}
