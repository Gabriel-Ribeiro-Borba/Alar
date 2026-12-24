// Estado = mapa plano { chave: {v, t} }. Em conflito entre aparelhos, vence o t mais novo.
// Chaves: passo: pronto: proj: check: rub: treino: rec: arq: post: dia: ses: cand: cert: cfg: chat: txt:<etapa>/... (aula:, carta: e outras são da versão antiga e ficam guardadas)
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
    for (const [k, x] of Object.entries(d.k)) if (/^(passo|pronto|aula|quiz|lab|prova|proj|post|dia|cfg|carta|chat|txt|ses|cand|cert|check|rub|treino|rec|arq):/.test(k) && x && typeof x.t === "number" && x.t <= Date.now() + 864e5 && (!M[k] || x.t > M[k].t)) { M[k] = { v: x.v, t: x.t }; sujos.add(docDe(k)); n++; }
    guardaLocal(); agenda(); avisa(false); return n;
  },
  // Apaga tudo o que a pessoa guardou, aqui e na conta, sem volta
  async apagarTudo() { for (const k in M) delete M[k]; sujos.clear(); clearTimeout(relogio); try { localStorage.removeItem(LOCAL); } catch { /* nada guardado */ } if (col) { const s = await col.get(); for (const d of s.docs) await col.doc(d.id).delete(); } avisa(false); },
  quantos: () => Object.keys(M).length,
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

// ---- progresso, medido em horas de esforço ----
// Uma etapa conclui quando o trabalho (passos e projetos essenciais) está feito e a pessoa mostrou que aprendeu (critérios e explicação).
// Chaves da prova: pronto:<etapa>/<n> critério, /x<n> ponto da explicação, /visto, /ok data da conclusão, /r7 e /r30 revisões. Os textos ficam em txt:<etapa>/.
// Quem terminou o trabalho da etapa antes desta data continua com ela concluída.
const REGRA = Date.UTC(2026, 11, 24), DIA = 864e5;
window.P = {
  feito: p => !!E.ler("passo:" + p.k),
  // Passos na ordem em que aparecem. Com "priorizar português", a alternativa brasileira assume o lugar do passo original.
  passos(e) {
    const pt = E.ler("cfg:pt", 1);
    return e.passos.map(p => { const A = (e.opcoes || []).filter(o => o.sub === p.id), alt = A.find(P.feito) || A[0]; if (!alt) return { p }; const usaAlt = P.feito(alt) || (pt && !P.feito(p)); return usaAlt ? { p: alt, no: p } : { p, no: alt }; });
  },
  situacao(e) {
    const rec = E.ler("rec:" + e.id), ps = P.passos(e).filter(x => !rec || P.feito(x.p)), ess = e.projetos.filter(p => p.nivel === "essencial"), fp = p => E.ler("proj:" + p.id) === "pronto";
    const total = ps.reduce((a, x) => a + x.p.h, 0) + ess.reduce((a, p) => a + p.horas, 0);
    const feitas = ps.reduce((a, x) => a + (P.feito(x.p) ? x.p.h : 0), 0) + ess.reduce((a, p) => a + (fp(p) ? p.horas : 0), 0);
    return { total: Math.round(total), feitas, f: total ? feitas / total : 0, itens: ps.length + ess.length, prontos: ps.filter(x => P.feito(x.p)).length + ess.filter(fp).length, ...P.conclusao(e, feitas >= total - .01, [...ps.map(x => "passo:" + x.p.k), ...ess.map(p => "proj:" + p.id)]) };
  },
  conclusao(e, trabalho, chaves) { const provou = !!(E.ler(`pronto:${e.id}/ok`) || E.ler("rec:" + e.id)), antiga = trabalho && !provou && chaves.length > 0 && chaves.every(k => E.quando(k) < REGRA); return { trabalho, antiga, completa: trabalho && (provou || antiga) }; },
  criterios: e => e.pronto.map((_, k) => `pronto:${e.id}/${k}`),
  pontos: e => (PERGUNTAS[e.id]?.explica[1] || []).map((_, k) => `pronto:${e.id}/x${k}`),
  // Chamada a cada marcação. Devolve true só no momento em que a etapa conclui.
  confere(e) {
    const ok = `pronto:${e.id}/ok`, tudo = [...P.criterios(e), ...P.pontos(e)].every(k => E.ler(k));
    if (E.ler(ok)) { if (!tudo) E.gravar(ok, 0, true); return false; }
    if (!tudo || !P.situacao(e).trabalho) return false;
    E.gravar(ok, 1, true); return true;
  },
  // A próxima revisão da etapa: 7 e 30 dias depois de concluir. Se a de 7 passou em branco por 30 dias, vale só a de 30.
  revisao(e) {
    if (!PERGUNTAS[e.id] || !E.ler(`pronto:${e.id}/ok`) || !P.situacao(e).trabalho) return null;
    const t = E.quando(`pronto:${e.id}/ok`), feita = d => E.ler(`pronto:${e.id}/r${d}`) && E.quando(`pronto:${e.id}/r${d}`) > t;
    const dias = !feita(7) && !feita(30) && Date.now() < t + 30 * DIA ? 7 : feita(30) ? 0 : 30;
    return dias ? { e, dias, em: new Date(t + dias * DIA), hoje: Date.now() >= t + dias * DIA } : null;
  },
  revisoes: () => ETAPAS.map(P.revisao).filter(r => r?.hoje),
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
        ...e.projetos.filter(p => p.nivel === "essencial" && E.ler("proj:" + p.id) !== "pronto").flatMap(p => P.antes(p) === p ? [p] : [P.antes(p), p]).map(p => ({ e: { id: p.est }, n: "Projeto: " + p.titulo, h: p.horas, k: "i-proj-" + p.id })), { e, n: "Mostre que aprendeu", h: .3, k: "prova" }];
      for (const x of L) { if (soma >= horas || r.length > 5) return r; r.push({ ...x, cabe: Math.min(x.h, horas - soma) }); soma += x.h; }
    }
    return r;
  },
  // Um post fica disponível quando a pessoa já tem o que contar: terminou os cursos ou terminou um projeto da etapa
  liberado: (p, e = Z.etapa[p.est]) => p.quando === "estudo" ? !!E.ler("rec:" + e.id) || P.passos(e).every(x => P.feito(x.p)) : e.projetos.some(q => E.ler("proj:" + q.id) === "pronto"),
  paraContar: () => [...ETAPAS, ...TRILHAS].flatMap(e => Z.postsDe(e).filter(p => !E.ler("post:" + p.id) && P.liberado(p, e))),
  // Próxima coisa a fazer dentro de uma etapa: estudar, treinar, construir, contar e, por fim, mostrar que aprendeu
  proximo(e) {
    if (!e) return null;
    const x = !E.ler("rec:" + e.id) && P.passos(e).find(x => !P.feito(x.p)); if (x) return { tipo: "passo", x: x.p };
    const t = !e.trilha && !e.projetos.some(p => E.ler("proj:" + p.id) === "pronto") && D.treinar(e); if (t) return { tipo: "treino", x: D.comp(t) };
    const p = e.projetos.find(p => p.nivel === "essencial" && E.ler("proj:" + p.id) !== "pronto"); if (p) return { tipo: "projeto", x: P.antes(p) }; const c = !e.trilha && Z.postsDe(e).find(c => c.quando === "projeto" && !E.ler("post:" + c.id) && P.liberado(c, e)); if (c) return { tipo: "post", x: c }; return P.situacao(e).completa ? null : { tipo: "prova", x: e };
  }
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
      return { tipo: proj ? "projeto" : "passo", x, e: Z.etapa[x.est], n: proj ? "Projeto: " + x.titulo : x.n, h: proj ? x.horas : x.h, k: proj ? "i-proj-" + x.id : x.id, feito: proj ? E.ler("proj:" + x.id) === "pronto" : !!(E.ler("passo:" + x.k) || E.ler("rec:" + x.est)) }; });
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
