// O motor de competências. Só regras escritas: o que conta como evidência, em que nível, o que falta e o que vem depois.
// Assistir a um curso marca o recurso como visto e nunca sobe de nível. Sobe quem responde, constrói, mostra e é revisado.
{
const DIA = 864e5, NOVA = 21, vazio = () => ({ r: {} }), G = {};
const C = Object.fromEntries(COMPETENCIAS.map(c => [c.id, c]));
const pronto = p => E.ler("proj:" + p.id) === "pronto";
let vit = null;
// Projeto de vitrine em qualquer área conta como integração, mesmo depois de trocar de área
const vitrine = () => vit ||= new Set([...Z.original()[2].flatMap(v => v.partes), ...AREAS.flatMap(a => (a.port || []).flatMap(p => p[3]))]);
const todas = () => [...TODAS, ...TRILHAS];

window.D = {
  C, comp: id => C[id],
  carrega: g => G[g] ||= fetch(`dados/treino/${g}.json`).then(r => { if (!r.ok) throw new Error("treino " + g); return r.json(); }).catch(e => { delete G[g]; throw e; }),
  treinoDe: async id => (await D.carrega(C[id].g))[id],

  // ---- projetos: o que cada um demonstra e em que estado está ----
  rub: p => E.ler("rub:" + p.id) || {},
  livre: p => /^(chegada\/final|final\/capstone)$/.test(p.id), // o projeto final diz quais competências usou
  mapa(p) {
    const m = {}, v = vitrine().has(p.id);
    for (const [c, n] of Object.entries(LIGA[p.est]?.c || {})) m[c] = v ? Math.max(3, n) : n;
    for (const [c, n] of Object.entries(window.BRIEFS?.[p.id]?.comp || {})) if (C[c]) m[c] = Math.max(m[c] || 0, n);
    if (D.livre(p)) for (const c of D.rub(p).c || []) if (C[c]) m[c] = 3;
    return m;
  },
  tipo: p => BRIEFS[p.id]?.tipo || "codigo",
  rubrica: p => RUBRICAS[D.tipo(p)] || RUBRICAS.codigo,
  PUBLICAR: ["O problema e o objetivo estão explicados na primeira tela.", "Outra pessoa consegue abrir, rodar ou reproduzir com as instruções.", "Não há senha, chave nem dado pessoal, nem no histórico.", "Bibliotecas, imagens e dados de terceiros têm a licença indicada.", "As limitações conhecidas estão escritas.", "Digo o que foi guiado, reaproveitado ou feito com IA.", "Consigo explicar as decisões sem ler."],
  lista: p => D.PUBLICAR.map((_, i) => `check:${p.id}/a${i}`),
  avaliado(p) { const n = D.rub(p).n || [], R = D.rubrica(p); return R.every((_, i) => n[i] >= 0) ? { ok: R.every((_, i) => n[i] >= 1), fracas: R.filter((_, i) => n[i] === 0).map(r => r[0]) } : null; },
  apresentavel: p => pronto(p) && !!D.avaliado(p)?.ok && D.lista(p).every(k => E.ler(k)),
  arquivado: p => !!E.ler("arq:" + p.id),
  estado(p) {
    const s = E.ler("proj:" + p.id, "fazer");
    if (D.arquivado(p)) return ["arquivado", "Arquivado"]; if (s !== "pronto") return s === "fazendo" ? ["fazendo", "Em construção"] : ["fazer", "A fazer"];
    if (D.apresentavel(p)) return ["pronto", D.rub(p).q ? "Revisado" : "Apresentável"];
    return D.rub(p).n?.length || D.lista(p).some(k => E.ler(k)) ? ["fazendo", "Em revisão"] : vitrine().has(p.id) ? ["feito", "Falta acabamento"] : ["pronto", "Pronto"];
  },

  // ---- competência: nível a partir de evidência ----
  hist: id => ({ ...vazio(), ...(E.ler("treino:" + id) || {}) }),
  acertos: id => Object.values(D.hist(id).r).filter(x => x[0]).length,
  etapasDe: id => todas().filter(e => LIGA[e.id]?.c[id]),
  nivel(id) {
    const ev = [], a = D.acertos(id), mais = (n, txt, href, t) => ev.push({ n, txt, href, t });
    if (a >= 5) mais(1, `Acertou ${a} de 6 perguntas do treino`, "#t-" + id, Math.max(...Object.values(D.hist(id).r).map(x => x[1])));
    for (const e of D.etapasDe(id)) {
      if (E.ler(`pronto:${e.id}/ok`)) mais(1, `Explicou o assunto e fechou a etapa ${e.nome}`, "#e-" + e.id, E.quando(`pronto:${e.id}/ok`));
      else if (E.ler("rec:" + e.id)) mais(1, `Mostrou que já sabia ${e.nome}`, "#e-" + e.id, E.quando("rec:" + e.id));
    }
    for (const p of Object.values(Z.projeto)) {
      if (!pronto(p)) continue; const m = D.mapa(p)[id]; if (!m) continue; const ap = D.apresentavel(p);
      mais(m >= 3 && ap ? D.rub(p).q ? 4 : 3 : Math.min(m, 2), `Projeto: ${p.titulo}`, "#p-" + p.id, E.quando("proj:" + p.id));
    }
    return { n: ev.reduce((x, y) => Math.max(x, y.n), 0), ev: ev.sort((x, y) => y.n - x.n || y.t - x.t), visto: D.etapasDe(id).some(e => P.passos(e).some(x => P.feito(x.p))) };
  },
  // O que a trilha atual espera de cada competência, pelo projeto mais exigente que ela pede
  alvos() {
    const r = {};
    for (const e of ETAPAS) if (!e.opcional) for (const p of e.projetos) if (p.nivel === "essencial") for (const [c, n] of Object.entries(D.mapa(p))) r[c] = Math.max(r[c] || 0, p.port ? n : Math.min(n, 2));
    r.ingles = 2; r.carreira ||= 2; return r;
  },
  doArea() {
    const al = D.alvos(), cen = window.CARREIRAS?.[Z.area.id]?.centrais || [], L = Object.keys(al).map(id => ({ ...C[id], alvo: al[id], central: cen.includes(id), ...D.nivel(id) }));
    const ordem = c => c.central ? cen.indexOf(c.id) : 100 + COMPETENCIAS.indexOf(C[c.id]);
    return L.sort((a, b) => ordem(a) - ordem(b));
  },
  situa: (c, alvo) => c.n >= Math.min(alvo, 2) ? "demonstrada" : c.n > 0 ? "parcial" : "falta",
  // A próxima ação que sobe o nível de uma competência
  acao(id, n = D.nivel(id).n) {
    const es = D.etapasDe(id), na = es.find(e => ETAPAS.includes(e)) || es.find(e => e.trilha), nela = p => ETAPAS.includes(Z.etapa[p.est]) || Z.etapa[p.est].trilha, vale = m => Object.values(Z.projeto).filter(p => D.mapa(p)[id] >= m && !D.livre(p)).sort((a, b) => nela(b) - nela(a) || (b.nivel === "essencial") - (a.nivel === "essencial"));
    const f = Z.projeto[ETAPAS.some(e => e.id === "final") ? "final/capstone" : "chegada/final"], final = [`Usar em ${f.titulo.startsWith("O projeto") ? "o projeto final" : f.titulo}`.replace("em o ", "no "), "#p-" + f.id];
    if (n === 0) { const v = es.some(e => P.passos(e).some(x => P.feito(x.p))); const p = !na && Object.values(Z.projeto).find(p => D.mapa(p)[id] && ETAPAS.includes(Z.etapa[p.est]) && p.nivel === "essencial" && !pronto(p) && !D.livre(p)); return p ? [`Projeto: ${p.titulo}`, "#p-" + p.id] : v || !na ? ["Treinar por 5 minutos", "#t-" + id] : [`Estudar ${na.nome}`, "#e-" + na.id]; }
    if (n === 1) { const p = vale(2).find(p => nela(p) && !pronto(p)); return p ? [`Projeto: ${p.titulo}`, "#p-" + p.id] : final; }
    if (n === 2) { const v = vale(3).find(p => nela(p) && !D.apresentavel(p)); return v ? [`${pronto(v) ? "Dar acabamento" : "Projeto"}: ${v.titulo}`, "#p-" + v.id] : final; }
    const v = Object.values(Z.projeto).find(p => D.mapa(p)[id] >= 3 && D.apresentavel(p) && !D.rub(p).q); return n === 3 && v ? ["Pedir a revisão de outra pessoa", "#p-" + v.id] : ["Manter com projetos novos", "#projetos"];
  },

  // ---- grafo: o que ajuda saber antes de uma etapa ----
  sabe(e) { return P.situacao(e).completa || !!E.ler("rec:" + e.id) || Object.keys(LIGA[e.id].c).every(c => D.nivel(c).n >= 1); },
  antes(e) {
    return (LIGA[e.id]?.pre || []).map(x => { const L = x.split("|").map(i => Z.etapa[i]), dentro = L.filter(y => ETAPAS.includes(y) && !y.opcional), op = dentro.length ? dentro : L; const s = L.find(D.sabe); return { e: s || op[0], ok: !!s, naTrilha: !!dentro.length }; });
  },

  // ---- treino e diagnóstico ----
  // Primeiro o que errou, depois o que nunca viu, depois o mais antigo
  async perguntas(ids, quantas) {
    const L = []; for (const id of ids) { const t = await D.treinoDe(id), h = D.hist(id).r; const o = q => !h[q.id] ? 1 : h[q.id][0] ? 2 + h[q.id][1] / 1e13 : 0; const vez = q => t.perguntas.filter(x => x.n === q.n).indexOf(q) * 2 + q.n; L.push([...t.perguntas].sort((a, b) => o(a) - o(b) || vez(a) - vez(b)).map(q => ({ ...q, comp: id }))); }
    const por = Math.ceil(quantas / ids.length); return L.flatMap(x => x.slice(0, por).sort((a, b) => a.n - b.n)).slice(0, Math.max(quantas, ids.length));
  },
  // No diagnóstico, errar o que já tinha acertado não tira nada
  responde(q, ok, diag) { const h = D.hist(q.comp); if (diag && !ok && h.r[q.id]?.[0]) return; E.gravar("treino:" + q.comp, { ...h, pula: 0, r: { ...h.r, [q.id]: [ok ? 1 : 0, Date.now(), q.t] } }, true); },
  lacunas: id => Object.values(D.hist(id).r).filter(x => !x[0]).map(x => x[2]),
  // Uma competência cansada: acertou tudo, mas faz tempo
  esfriou: () => Object.keys(C).filter(id => { const r = Object.values(D.hist(id).r); return r.length >= 5 && Date.now() - Math.max(...r.map(x => x[1])) > NOVA * DIA; }),
  // Treino que falta em uma etapa cujos cursos já foram vistos
  treinar: e => Object.keys(LIGA[e.id]?.c || {}).find(c => { const h = D.hist(c); return !h.pula && !Object.keys(h.r).length && D.nivel(c).n === 0; }),
  reconhece(e, a, de) { E.gravar("rec:" + e.id, { a, de }, true); E.marcaDia(); P.confere(e); },

  // ---- ritmo e marcos ----
  ultimoDia: () => E.chaves("dia:").map(k => k.slice(4)).filter(d => d < E.hoje()).sort().at(-1),
  parado() { const u = D.ultimoDia(); return u && !E.ler("dia:" + E.hoje()) ? Math.round((new Date(E.hoje() + "T12:00:00") - new Date(u + "T12:00:00")) / DIA) : 0; },
  marcos() {
    const min = L => L.length ? Math.min(...L.map(E.quando).filter(Boolean)) : 0, proj = E.chaves("proj:").filter(k => E.ler(k) === "pronto" && Z.projeto[k.slice(5)]);
    return [["Primeiro curso ou vídeo terminado", min(E.chaves("passo:"))], ["Primeiro treino", min(E.chaves("treino:").filter(k => Object.keys(E.ler(k).r || {}).length))], ["Primeiro projeto funcionando", min(proj)],
      ["Primeira etapa explicada com as suas palavras", min(E.chaves("pronto:").filter(k => k.endsWith("/ok")))], ["Primeiro projeto pronto para mostrar", min(proj.filter(k => D.apresentavel(Z.projeto[k.slice(5)])).map(k => "rub:" + k.slice(5)))],
      ["Primeira contribuição em projeto de outra pessoa", min(["proj:git/pr-publico", "proj:front-prof/contribuicao"].filter(k => E.ler(k) === "pronto"))], ["Primeiro trabalho revisado por alguém", min(E.chaves("rub:").filter(k => E.ler(k).q))], ["Primeira candidatura", min(E.chaves("cand:"))]];
  }
};
}
