// As regras que ligam assunto, curso, projeto e trilha. Nada aqui dá nota nem mede conhecimento: só organiza o que a pessoa marcou como feito.
// Um assunto tem três situações: "projeto" (há um projeto pronto que usa), "estudo" (algum curso marcado) ou "nada".
{
const DIA = 864e5;
const C = Object.fromEntries(COMPETENCIAS.map(c => [c.id, c]));
const pronto = p => E.ler("proj:" + p.id) === "pronto";
let vit = null;
// Projeto de vitrine de qualquer área, mesmo depois de trocar de área
const vitrine = () => vit ||= new Set([...Z.original()[2].flatMap(v => v.partes), ...AREAS.flatMap(a => (a.port || []).flatMap(p => p[3]))]);
const todas = () => [...TODAS, ...TRILHAS];

window.D = {
  C, comp: id => C[id],

  // ---- projetos: em que assuntos tocam e em que estado estão ----
  rub: p => E.ler("rub:" + p.id) || {},
  livre: p => /^(chegada\/final|final\/capstone)$/.test(p.id), // no projeto final, a pessoa diz o que usou
  // Assuntos do projeto, com o peso: 1 só toca no assunto, 2 ou mais é o centro dele
  mapa(p) {
    const m = { ...(LIGA[p.est]?.c || {}) };
    for (const [c, n] of Object.entries(window.BRIEFS?.[p.id]?.comp || {})) if (C[c]) m[c] = Math.max(m[c] || 0, n);
    if (D.livre(p)) for (const c of D.rub(p).c || []) if (C[c]) m[c] = 3;
    return m;
  },
  rubrica: p => RUBRICAS[BRIEFS[p.id]?.tipo || "codigo"] || RUBRICAS.codigo,
  tipo: p => BRIEFS[p.id]?.tipo || "codigo",
  // A marcação é salva pela posição: item novo entra no fim
  PUBLICAR: ["O problema e o objetivo estão explicados na primeira tela.", "Outra pessoa consegue abrir, rodar ou reproduzir com as instruções.", "Não há senha, chave nem dado pessoal, nem no histórico.", "Bibliotecas, imagens e dados de terceiros têm a licença indicada.", "As limitações conhecidas estão escritas.", "Digo o que foi guiado, reaproveitado ou feito com IA.", "Consigo explicar as decisões sem ler."],
  lista: p => D.PUBLICAR.map((_, i) => `check:${p.id}/a${i}`),
  apresentavel: p => pronto(p) && D.lista(p).every(k => E.ler(k)),
  arquivado: p => !!E.ler("arq:" + p.id),
  estado(p) {
    const s = E.ler("proj:" + p.id, "fazer");
    if (D.arquivado(p)) return ["arquivado", "Arquivado"]; if (s !== "pronto") return s === "fazendo" ? ["fazendo", "Em construção"] : ["fazer", "A fazer"];
    if (D.apresentavel(p)) return ["pronto", "Pronto para mostrar"];
    return vitrine().has(p.id) || D.lista(p).some(k => E.ler(k)) ? ["feito", "Falta acabamento"] : ["pronto", "Pronto"];
  },

  // ---- assuntos ----
  etapasDe: id => todas().filter(e => LIGA[e.id]?.c[id]),
  // Primeiro as etapas da trilha atual, depois as paralelas, e por fim as de outras áreas
  etapasPara: id => { const o = e => ETAPAS.includes(e) ? 0 : e.trilha ? 1 : 2; return D.etapasDe(id).sort((a, b) => o(a) - o(b) || LIGA[b.id].c[id] - LIGA[a.id].c[id]); },
  // O que a pessoa já fez em um assunto
  feito(id) {
    const proj = Object.values(Z.projeto).filter(p => pronto(p) && D.mapa(p)[id] >= 2), estudo = D.etapasDe(id).filter(e => E.ler("rec:" + e.id) || P.passos(e).some(x => P.feito(x.p)));
    return { s: proj.length ? "projeto" : estudo.length ? "estudo" : "nada", proj, estudo };
  },
  doArea() {
    const cen = window.CARREIRAS?.[Z.area.id]?.centrais || [], ids = new Set([...ETAPAS.filter(e => !e.opcional).flatMap(e => Object.keys(LIGA[e.id].c)), "ingles", "carreira"]);
    const ordem = c => c.central ? cen.indexOf(c.id) : 100 + COMPETENCIAS.indexOf(C[c.id]);
    return [...ids].map(id => ({ ...C[id], central: cen.includes(id), ...D.feito(id) })).sort((a, b) => ordem(a) - ordem(b));
  },
  // A próxima coisa a fazer em um assunto: o curso que falta, depois o projeto. Devolve [texto, endereço, parte da página]
  acao(id) {
    const es = D.etapasPara(id), minha = es.filter(e => ETAPAS.includes(e) || e.trilha), L = minha.length ? minha : es;
    if (D.feito(id).s === "projeto") return ["Ver a ideia de post", "#e-" + L[0].id, "posts"];
    for (const e of L) { const x = !E.ler("rec:" + e.id) && P.passos(e).find(x => !P.feito(x.p)); if (x) return [`Fazer: ${x.p.n}`, "#e-" + e.id, x.p.id]; const p = e.projetos.find(p => p.nivel === "essencial" && !pronto(p) && D.mapa(p)[id]); if (p) return [`Construir: ${p.titulo}`, "#p-" + p.id, ""]; }
    return ["Ver os projetos", "#projetos", ""];
  },

  // ---- grafo: o que ajuda saber antes de uma etapa ----
  sabe: e => P.situacao(e).completa || !!E.ler("rec:" + e.id) || P.passos(e).every(x => P.feito(x.p)) || Object.keys(LIGA[e.id].c).every(c => D.feito(c).proj.length),
  antes(e) {
    return (LIGA[e.id]?.pre || []).map(x => { const L = x.split("|").map(i => Z.etapa[i]), dentro = L.filter(y => ETAPAS.includes(y) && !y.opcional), op = dentro.length ? dentro : L; const s = L.find(D.sabe); return { e: s || op[0], ok: !!s, naTrilha: !!dentro.length }; });
  },
  // "Já sei isto" é a palavra da pessoa, sem prova. O formato { a, de } vem de quando havia perguntas, e as cópias antigas o usam.
  jaSei(e, v = true) { E.gravar("rec:" + e.id, v ? { a: 0, de: 0 } : 0, true); if (v) { E.marcaDia(); P.confere(e); } },

  // ---- ritmo e marcos ----
  ultimoDia: () => E.chaves("dia:").map(k => k.slice(4)).filter(d => d < E.hoje()).sort().at(-1),
  parado() { const u = D.ultimoDia(); return u && !E.ler("dia:" + E.hoje()) ? Math.round((new Date(E.hoje() + "T12:00:00") - new Date(u + "T12:00:00")) / DIA) : 0; },
  marcos() {
    const min = L => L.length ? Math.min(...L.map(E.quando).filter(Boolean)) : 0, proj = E.chaves("proj:").filter(k => E.ler(k) === "pronto" && Z.projeto[k.slice(5)]);
    const mostrar = proj.map(k => Z.projeto[k.slice(5)]).filter(D.apresentavel).map(p => Math.max(...D.lista(p).map(E.quando)));
    return [["Primeiro curso ou vídeo terminado", min(E.chaves("passo:"))], ["Primeiro projeto funcionando", min(proj)], ["Primeira etapa concluída", min(E.chaves("pronto:").filter(k => k.endsWith("/ok")))],
      ["Primeiro projeto pronto para mostrar", mostrar.length ? Math.min(...mostrar) : 0], ["Primeiro post no LinkedIn", min(E.chaves("post:").filter(k => E.ler(k) === "publicado"))],
      ["Primeira contribuição em projeto de outra pessoa", min(["proj:git/pr-publico", "proj:front-prof/contribuicao"].filter(k => E.ler(k) === "pronto"))], ["Primeiro trabalho revisado por alguém", min(E.chaves("rub:").filter(k => E.ler(k).q))], ["Primeira candidatura", min(E.chaves("cand:"))]];
  }
};
}
