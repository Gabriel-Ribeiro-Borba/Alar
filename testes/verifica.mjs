// Confere os dados: ids únicos, campos, imagens, referências entre etapas, projetos, perguntas e as 20 áreas.
import fs from "node:fs"; import { carrega, raiz, le } from "./carrega.mjs";
const w = await carrega();
const horas = [], erros = [], exige = (c, m) => c || erros.push(m), ids = new Set(), unico = id => { exige(!ids.has(id), "id repetido: " + id); ids.add(id); };
const brutas = [...w.ETAPAS, ...w.EXTRA, ...w.TRILHAS], existe = new Set(brutas.flatMap(e => [...e.passos, ...(e.opcoes || [])].filter(p => !p.ref).map(p => `${e.id}/${p.id}`)));
for (const e of brutas) for (const p of [...e.passos, ...(e.opcoes || [])]) if (p.ref) exige(existe.has(p.ref), `${e.id}: ref inexistente ${p.ref}`);
if (erros.length) { console.log(erros.join("\n")); process.exit(1); }
await w.Z.carregar();
const { Z } = w, itens = Object.values(Z.item), usadas = new Set(), livros = new Set(), lista = [...Object.values(Z.projeto), ...Object.values(Z.post)];
for (const e of brutas) {
  unico("e:" + e.id);
  for (const k of ["nome", "titulo", "porque"]) exige(e[k], `${e.id}: falta ${k}`);
  exige(e.passos.length && e.pronto.length, e.id + ": sem passos ou sem critérios");
  exige(e.projetos.some(p => p.nivel === "essencial") && e.posts.length, e.id + ": falta projeto essencial ou post");
  for (const p of e.passos) exige(p.f, `${p.k}: diga o que fazer`);
  for (const o of e.opcoes) if (o.sub && o.est === e.id) exige(e.passos.some(x => x.id === o.sub) && o.f, `${o.k}: substitui o quê?`);
  for (const l of e.leituras || []) exige(l.n && l.a && l.p && /^https:/.test(l.u), `${e.id}: leitura ${l.id}`);
  for (const l of e.livros) { const [k, n] = [l.split(":")[0], l.slice(l.indexOf(":") + 1)]; livros.add(k); exige(w.LIVROS[k] && n, `${e.id}: livro ${k}`); }
  if (!e.trilha) for (const k of ["explica", "aplica"]) { const q = w.PERGUNTAS[e.id]?.[k]; exige(q && q[0].length > 20 && q[1].length >= 3 && q[1].every(p => p.length > 6), `${e.id}: pergunta "${k}"`); }
}
for (const p of itens) {
  exige(["curso", "video", "pratica", "leitura"].includes(p.t) && p.n && p.a && p.p && ["pt", "en"].includes(p.l) && p.c && p.h > 0 && /^https:/.test(p.u), p.k + ": campo inválido");
  if (p.y) { usadas.add(p.y + ".webp"); exige(fs.existsSync(`${raiz}img/v/${p.y}.webp`), "sem imagem " + p.y); }
  if (p.m) exige(p.m.every(x => x[0] && /^https:/.test(x[1])), p.k + ": link de parte inválido");
  if (p.q) exige(/^https:/.test(p.q[1]), p.k + ": indicação sem link");
}
for (const [k, l] of Object.entries(w.LIVROS)) { exige(livros.has(k), "livro sem uso: " + k); exige(l.sem || fs.existsSync(`${raiz}img/livros/${k}.webp`), "sem capa " + k); }
const brutos = ["dados/projetos.md", "dados/projetos-areas.md"].flatMap(f => Z.ler(le(f)));
for (const p of brutos) { unico(p.tipo + p.id); exige(brutas.some(e => e.id === p.est), p.id + ": etapa " + p.est); if (p.tipo === "projeto") exige(["essencial", "extra"].includes(p.nivel) && p.horas > 0 && /Pronto quando/.test(p.texto) && p.texto.length > 80, p.id); }
for (const p of Object.values(Z.post)) { exige(p.gancho && p.imagem && ["estudo", "projeto"].includes(p.quando), p.id + ": post sem gancho ou sem ideia de imagem"); exige(p.modelo ? /\[[^\]]*\]/.test(p.modelo) : p.conte.length >= 3, p.id + ": post incompleto"); }
exige(w.AREAS.length === 20 && new Set(w.AREAS.map(a => a.id)).size === 20, "são 20 áreas");
for (const a of w.AREAS) {
  for (const k of ["nome", "busca", "resumo", "dia", "combina", "entrada"]) exige(a[k], `${a.id}: falta ${k}`);
  exige(a.cf || a.sod || a.semdado, a.id + ": diga de onde vem o salário, ou semdado");
  exige(a.etapas.every(Boolean) && new Set(a.etapas).size === a.etapas.length, a.id + ": etapa inexistente ou repetida");
  if (!a.original) {
    const E = a.etapas.map(e => e.id); exige([...a.opc, ...a.porta].every(x => E.includes(x)), a.id + ": opc ou porta fora da trilha"); exige(!a.porta.some(x => a.opc.includes(x)), a.id + ": porta opcional");
    exige(a.port.length === 3 && a.port.every(p => p[3].every(id => Z.projeto[id]?.nivel === "essencial" && E.includes(Z.projeto[id].est))), a.id + ": vitrine com projeto de fora da trilha: " + a.port.flatMap(p => p[3]).filter(id => !E.includes(Z.projeto[id]?.est)));
  }
  Z.usar(a.id);
  exige(w.ETAPAS.every(e => e.n && w.FASES.some(f => f.id === e.fase)), a.id + ": numeração ou fase");
  const partes = w.PORTFOLIO.flatMap(v => v.partes); exige(w.PORTFOLIO.length === 3 && new Set(partes).size === partes.length && partes.every(id => Z.projeto[id]?.nivel === "essencial"), a.id + ": portfólio");
  for (const id of [...w.MARCO.precisa, w.MARCO.tarefa]) exige(Z.projeto[id], `${a.id}: marco ${id}`); exige(w.ETAPAS.some(e => e.id === w.MARCO.depois), a.id + ": marco sem etapa");
  for (const x of w.ROTA.flatMap(b => b.itens.flatMap(x => x.split("|")))) { const id = x.slice(x.indexOf(":") + 1); exige(x.startsWith("proj:") ? Z.projeto[id] : Z.item[id], `${a.id}: plano da vaga, item ${x}`); }
}
for (const p of Object.values(Z.projeto)) { const q = Z.partes(p); exige(q.oque && (q.passos.length || p.base === "extra" || w.TRILHAS.some(e => e.id === p.est)) && q.pronto.length, p.id + ": não consegui ler as partes"); if (p.base === "essencial" && !w.TRILHAS.some(e => e.id === p.est) && !/^contratacao/.test(p.id)) exige(w.MAIS[p.id]?.length === 3, p.id + ": falta em mais.js"); }
for (const k in w.MAIS) exige(Z.projeto[k], "mais.js: projeto " + k);
for (const a of w.AREAS) {
  exige(w.FINAIS[a.id]?.length === 4, a.id + ": ideias de projeto final"); Z.usar(a.id);
  const h = L => w.P.soma(L.filter(e => !e.opcional)).total, N = w.FASES.map(f => h(w.ETAPAS.filter(e => e.fase === f.id))); horas.push(`${a.id} ${h(w.ETAPAS)} (${N.join(" ")})`);
  exige(h(w.ETAPAS) <= 330, `${a.id}: trilha com ${h(w.ETAPAS)} horas, o limite é 330`); exige(N.every(n => n >= 10 && n <= 75), `${a.id}: nível longo demais: ${N}`);
}
// Ajustes por área: nada pode depender do que a pessoa ainda não viu, nem cobrar programação de quem não programa.
for (const a of w.AREAS) {
  Z.usar(a.id); const aj = w.AJUSTES[a.id], E = w.ETAPAS, onde = id => E.findIndex(e => e.id === id), tem = k => E.findIndex(e => e.passos.some(p => p.k === k)); exige(aj, a.id + ": falta em AJUSTES"); if (!aj) continue;
  const ch = [...(aj.mais || []), ...(aj.sem || []).filter(k => !k.startsWith("livro:")), ...Object.values(aj.com || {}).flat()]; exige(ch.every(k => Z.item[k]) && Object.keys(aj.com || {}).every(id => onde(id) >= 0), `${a.id}: ajuste com item ou etapa inexistente`);
  exige(E.every(e => e.passos.length && new Set([...e.passos, ...e.opcoes]).size === e.passos.length + e.opcoes.length), a.id + ": etapa vazia ou item repetido depois do ajuste");
  exige((aj.mais || []).every(k => tem(k) >= 0), a.id + ": item promovido que não apareceu");
  const pd = tem("dados/kaggle-pandas"); exige(pd < 0 || onde("python") >= 0 && onde("python") <= pd, a.id + ": pandas antes do Python");
  if (aj.codigo === false) exige(!E.filter(e => !e.opcional).some(e => e.passos.some(p => /leet|neetcode|carreira\/kich/.test(p.k))), a.id + ": cobra código de quem não programa");
  if (onde("chegada") >= 0) exige(aj.treino?.length === 3, a.id + ": treino de entrevista com três itens"); if (onde("git") < 0 || onde("git") > onde(w.MARCO.depois)) exige(!w.MARCO.precisa.includes("git/perfil"), a.id + ": marco pede GitHub sem ensinar");
  exige(w.MARCO.precisa.every(id => !Z.projeto[id] || E.some(e => e.id === Z.projeto[id].est) || w.TRILHAS.some(e => e.id === Z.projeto[id].est)), a.id + ": marco com projeto de fora da trilha");
}
for (const a of w.AREAS) if (a.vagas) exige(a.vagas.n >= 25 && a.vagas.pede.length >= 6 && a.vagas.pede.every(([t, n], i, L) => t && n >= 0 && n <= a.vagas.n && (!i || n <= L[i - 1][1])) && a.vagas.onde && a.vagas.quando && a.vagas.leia, a.id + ": contagem de vagas fora de ordem ou incompleta");
for (const e of w.EXTRA) exige(w.AREAS.some(a => a.etapas.includes(e)), "etapa sem área: " + e.id);
// Experimente: pesos, textos e uma simulação de respostas ao acaso. Toda área precisa poder sair em primeiro, e nenhuma pode dominar.
const ID = w.AREAS.map(a => a.id), { ORDEM, pontos, CENAS } = w.Exp; exige([...ORDEM].sort().join() === w.DESAFIOS.map(d => d.id).sort().join() && ORDEM.every(d => CENAS[d]), "desafio sem cena ou fora da ordem");
for (const d of w.DESAFIOS) { for (const k of ["nome", "papel", "situacao", "tarefa", "trabalho"]) exige(d[k], `desafio ${d.id}: falta ${k}`); exige(Object.keys(d.areas).every(a => ID.includes(a)) && d.depois[1].every(o => o[1].every(a => d.areas[a])), `desafio ${d.id}: área inexistente ou resposta sem peso`); }
for (const a of ID) { const s = w.DESAFIOS.reduce((t, d) => t + (d.areas[a] || 0), 0); exige(s >= 4 && s <= 6, `${a}: pesos somam ${s}`); for (const k of ["cena", "chata", "se", "codigo"]) exige(w.LADO[a]?.[k], `${a}: falta ${k} na comparação`); }
{ let z = 7; const acaso = () => (z = z * 16807 % 2147483647) / 2147483647, um = {}, N = 12000; for (let i = 0; i < N; i++) { const r = {}, d = {}; for (const x of w.DESAFIOS) { const p = acaso(), q = p < .3 ? 2 : p < .6 ? 1 : -1; r[x.id] = { q, ok: acaso() < .6 }; if (q > 0) d[x.id] = Math.floor(acaso() * x.depois[1].length); } const a = pontos({ r, d })[0].a; um[a] = (um[a] || 0) + 1; }
  for (const a of ID) exige((um[a] || 0) / N > .01 && (um[a] || 0) / N < .12, `experimente: ${a} sai em primeiro em ${(100 * (um[a] || 0) / N).toFixed(1)}% das respostas ao acaso`); if (process.argv[2]) console.log(ID.map(a => `${a} ${(100 * um[a] / N).toFixed(1)}`).join(" | ")); }
exige(w.ESCADA.length === 5 && w.ESCADA.every((d, i) => d.dias.length === 5 && d.agora && (i === 4 || d.subir.length)), "escada de inglês");
for (const c of w.CERTIFICADOS) exige(c.n && c.i && c.h > 0 && /^https:/.test(c.u), "certificado " + c.n);
for (const f of fs.readdirSync(raiz + "img/v")) exige(usadas.has(f), "imagem sem uso: " + f);
// ---- competências, treino, cenários, fichas, carreiras, entrevistas e termos ----
const CID = w.COMPETENCIAS.map(c => c.id), tem = c => CID.includes(c), txt = (x, n = 8) => typeof x === "string" && x.trim().length >= n;
exige(new Set(CID).size === CID.length, "competência repetida");
for (const c of w.COMPETENCIAS) { exige(txt(c.d, 20) && w.GRUPOS[c.g] && c.pre.every(tem), "competência " + c.id); exige(w.D.etapasDe(c.id).length, c.id + ": nenhuma etapa desenvolve"); }
{ const cor = {}, volta = (id, no) => { if (cor[id] === 1) return exige(false, "ciclo de pré-requisitos em " + id); if (cor[id]) return; cor[id] = 1; no(id).forEach(x => volta(x, no)); cor[id] = 2; };
  for (const e of brutas) { exige(w.LIGA[e.id], e.id + ": sem competência ligada"); for (const c in w.LIGA[e.id]?.c) exige(tem(c), `${e.id}: competência ${c}`); }
  for (const id in w.LIGA) volta(id, x => (w.LIGA[x]?.pre || []).flatMap(y => y.split("|"))); for (const k in cor) delete cor[k]; for (const c of CID) volta(c, x => w.D.comp(x).pre); }
// Em cada trilha, o que ajuda saber antes precisa vir antes
for (const a of w.AREAS) { Z.usar(a.id); const ord = w.ETAPAS.map(e => e.id); for (const e of w.ETAPAS) for (const g of w.LIGA[e.id].pre) { const d = g.split("|").filter(x => ord.includes(x)); exige(!d.length || d.some(x => ord.indexOf(x) < ord.indexOf(e.id)), `${a.id}: ${e.id} vem antes de ${d}`); } }
let nq = 0; const longas = [];
for (const g in w.GRUPOS) { let T; try { T = JSON.parse(le(`dados/treino/${g}.json`)); } catch (e) { exige(false, `treino ${g}: ${e.message}`); continue; }
  for (const c of w.COMPETENCIAS.filter(c => c.g === g)) { const t = T[c.id]; if (!t) { exige(false, "treino sem " + c.id); continue; } exige(t.niveis?.length === 4 && t.niveis.every(x => txt(x, 15)), c.id + ": níveis"); exige(["ideia", "exemplo", "exercicio", "confere"].every(k => txt(t.reforco?.[k])), c.id + ": reforço");
    exige(t.perguntas?.length === 6 && [1, 2].every(n => t.perguntas.filter(q => q.n === n).length === 3), c.id + ": são 3 perguntas de cada nível");
    for (const q of t.perguntas || []) { nq++; unico("q:" + q.id); exige(txt(q.q, 15) && q.o?.length === 4 && q.e?.length === 4 && q.e.every(x => txt(x, 10)) && q.c >= 0 && q.c < 4 && txt(q.t, 3) && new Set(q.o).size === 4, q.id + ": pergunta inválida"); if (q.o?.every((o, i) => i === q.c || o.length < q.o[q.c].length)) longas.push(q.id); } }
  for (const k in T) exige(w.D.comp(k)?.g === g, `treino ${g}: ${k}`); }
exige(longas.length < nq * .45, `em ${longas.length} de ${nq} perguntas a certa é a mais longa: dá para adivinhar`);
for (const [t, R] of Object.entries(w.RUBRICAS)) exige(R.length >= 5 && R.length <= 6 && R.every(r => r.length === 4 && r.every(x => txt(x, 4))), "rubrica " + t);
for (const p of Object.values(Z.projeto)) { const b = w.BRIEFS[p.id]; exige(b && w.RUBRICAS[b.tipo] && txt(b.cena, 40) && b.decide?.length, p.id + ": cenário incompleto"); exige(p.base !== "essencial" || ["quer", "cuida", "fora", "entrega"].every(k => b?.[k]?.length), p.id + ": falta parte do cenário"); exige(Object.keys(b?.comp || {}).every(tem), p.id + ": competência do cenário"); }
for (const k in w.BRIEFS) exige(Z.projeto[k], "cenário sem projeto: " + k);
for (const [k, f] of Object.entries(w.FICHAS)) { exige(k.startsWith("livro/") ? w.LIVROS[k.slice(6)] : Z.item[k], "ficha sem material: " + k); exige(!f.v || /^\d{4}-\d\d-\d\d$/.test(f.v), k + ": data da ficha"); exige(f.ok !== 0, k + ": material com problema conhecido"); }
const cobertas = itens.filter(p => w.FICHAS[p.k]?.v).length; exige(cobertas > itens.length * .8, `só ${cobertas} de ${itens.length} materiais conferidos`);
{ const L = w.FAMILIAS.flatMap(f => f.areas); exige(L.length === 20 && new Set(L).size === 20 && w.AREAS.every(a => L.includes(a.id)), "famílias: cada área em uma"); for (const o of w.FAMILIAS.flatMap(f => f.outras)) exige(o.length === 3 && w.AREAS.some(a => a.id === o[2]), "carreira sem ponto de partida: " + o[0]); }
for (const a of w.AREAS) { const c = w.CARREIRAS[a.id], cs = new Set(a.etapas.flatMap(e => Object.keys(w.LIGA[e.id].c))); exige(c && c.tarefas.length >= 5 && c.niveis.length === 3 && c.prova.passos.length >= 3 && c.especial.length && c.fontes.length && c.fontes.every(f => /^https:/.test(f[1])) && ["onde", "limite", "cuidado", "v"].every(k => txt(c[k])), a.id + ": ficha de carreira"); exige(c?.centrais.length >= 4 && c.centrais.every(x => cs.has(x)), `${a.id}: competência central fora da trilha: ${c?.centrais.filter(x => !cs.has(x))}`); exige(w.ENTREVISTAS.area[a.id]?.length === 3, a.id + ": situações de entrevista"); }
for (const c of CID) { exige(w.ENTREVISTAS.comp[c]?.length === 2 && w.ENTREVISTAS.comp[c].every(q => txt(q[0], 15) && q[1].length >= 3), c + ": perguntas de entrevista"); exige(w.TERMOS[c]?.length && w.TERMOS[c].every(t => t === t.toLowerCase() && !/[\u00c0-\u017f]/.test(t)), c + ": termos de vaga"); }
exige(w.OUTROS_TERMOS.every(o => o[0] && o[1].length && (!o[2] || tem(o[2]))), "outros termos de vaga");
console.log(`${CID.length} competências, ${nq} perguntas de treino (a certa é a mais longa em ${longas.length}), ${Object.keys(w.BRIEFS).length} cenários, ${cobertas} materiais conferidos, ${w.FAMILIAS.flatMap(f => f.outras).length} carreiras com ponto de partida`);
console.log(`${w.AREAS.length} áreas, ${brutas.length - w.TRILHAS.length} etapas, ${w.TRILHAS.length} trilhas paralelas, ${itens.length} cursos, vídeos e práticas (${itens.filter(p => p.l === "pt").length} em português), ${Object.keys(w.LIVROS).length} livros, ${Object.keys(Z.projeto).length} projetos e exercícios, ${Object.keys(Z.post).length} ideias de post`);
console.log("Horas por área e nível: " + horas.join(" | "));
console.log(erros.length ? erros.join("\n") : "Tudo certo."); process.exit(erros.length ? 1 : 0);
