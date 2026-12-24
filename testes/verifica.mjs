// Confere os dados do roteiro: ids únicos, campos preenchidos, imagens presentes e projetos ligados a etapas que existem.
import fs from "node:fs"; import vm from "node:vm";
const raiz = new URL("..", import.meta.url).pathname, w = {}; w.window = w; vm.createContext(w);
for (const f of ["dados/etapas.js", "dados/perguntas.js", "dados/rota.js", "js/conteudo.js"]) vm.runInContext(fs.readFileSync(raiz + f, "utf8"), w);
const erros = [], exige = (c, m) => c || erros.push(m), lista = w.Z.ler(fs.readFileSync(raiz + "dados/projetos.md", "utf8"));
const etapas = [...w.ETAPAS, ...w.TRILHAS], ids = new Set(), usadas = new Set(), usados = new Set(), unico = id => { exige(!ids.has(id), "id repetido: " + id); ids.add(id); };
let itens = 0;
for (const e of etapas) {
  unico(e.id);
  for (const k of ["nome", "titulo", "porque", "mercado"]) exige(e[k], `${e.id}: falta ${k}`);
  exige(e.passos.length && e.pronto.length, e.id + ": sem passos ou sem critérios");
  exige(e.trilha || w.FASES.some(f => f.id === e.fase), e.id + ": fase");
  for (const p of [...e.passos, ...(e.opcoes || [])]) {
    itens++; unico(`${e.id}/${p.id}`);
    exige(["curso", "video", "pratica", "leitura"].includes(p.t) && p.n && p.a && p.p && ["pt", "en"].includes(p.l) && p.c && p.h > 0 && /^https:/.test(p.u), `${e.id}/${p.id}: campo inválido`);
    if (e.passos.includes(p)) exige(p.f, `${e.id}/${p.id}: diga o que fazer`);
    if (p.y) { usadas.add(p.y + ".webp"); exige(fs.existsSync(`${raiz}img/v/${p.y}.webp`), "sem imagem " + p.y); }
    if (p.m) exige(p.m.every(x => x[0] && /^https:/.test(x[1])), p.id + ": link de parte inválido");
    if (p.q) exige(/^https:/.test(p.q[1]), p.id + ": indicação sem link");
    if (p.sub) exige(e.passos.some(x => x.id === p.sub) && p.f, p.id + ": substitui o quê?");
  }
  for (const l of e.leituras || []) exige(l.n && l.a && l.p && /^https:/.test(l.u), `${e.id}: leitura ${l.id}`);
  for (const l of e.livros) { const k = l.split(":")[0]; usados.add(k); exige(w.LIVROS[k], "livro " + k); }
  const p = lista.filter(x => x.est === e.id);
  exige(p.some(x => x.nivel === "essencial") && p.some(x => x.tipo === "post"), e.id + ": falta projeto essencial ou post");
}
for (const [k, l] of Object.entries(w.LIVROS)) { exige(usados.has(k), "livro sem uso: " + k); exige(l.sem || fs.existsSync(`${raiz}img/livros/${k}.webp`), "sem capa " + k); }
for (const p of lista) { unico(p.tipo + p.id); exige(etapas.some(e => e.id === p.est), p.id + ": etapa " + p.est); exige(p.texto.length > 80, p.id + " curto"); if (p.tipo === "projeto") exige(["essencial", "extra"].includes(p.nivel) && p.horas > 0 && /Pronto quando/.test(p.texto), p.id); }
for (const e of w.ETAPAS) for (const k of ["explica", "aplica"]) { const q = w.PERGUNTAS[e.id]?.[k]; exige(q && q[0].length > 20 && q[1].length >= 3 && q[1].every(p => p.length > 10), `${e.id}: pergunta "${k}"`); }
for (const id in w.PERGUNTAS) exige(w.ETAPAS.some(e => e.id === id), "pergunta sem etapa: " + id);
const partes = w.PORTFOLIO.flatMap(v => v.partes);
exige(w.PORTFOLIO.length === 3 && new Set(partes).size === partes.length, "portfólio: são três projetos, sem parte repetida");
for (const id of partes) exige(lista.some(p => p.tipo === "projeto" && p.id === id && p.nivel === "essencial"), "portfólio: parte precisa ser projeto essencial: " + id);
for (const id of [...w.MARCO.precisa, w.MARCO.tarefa]) exige(lista.some(p => p.tipo === "projeto" && p.id === id), "marco: projeto " + id);
exige(w.ETAPAS.some(e => e.id === w.MARCO.depois), "marco: etapa");
for (const p of lista) if (p.tipo === "post") exige(/\[[^\]]*\]/.test(p.texto), p.id + ": post sem espaço [ ] para o caso real");
const itensRota = w.ROTA.flatMap(b => b.itens.flatMap(x => x.split("|")));
for (const x of itensRota) { const id = x.slice(x.indexOf(":") + 1); exige(x.startsWith("proj:") ? lista.some(p => p.tipo === "projeto" && p.id === id) : x.startsWith("passo:") && etapas.some(e => [...e.passos, ...(e.opcoes || [])].some(p => `${e.id}/${p.id}` === id)), "plano da vaga: item " + x); }
exige(w.ESCADA.length === 5 && w.ESCADA.every((d, i) => d.dias.length === 5 && d.agora && (i === 4 || d.subir.length)), "escada de inglês");
for (const c of w.CERTIFICADOS) exige(c.n && c.i && c.h > 0 && /^https:/.test(c.u) && (!c.rota || w.ROTA.some(b => b.id === c.rota)), "certificado " + c.n);
for (const e of w.ETAPAS) for (const o of e.opcoes || []) if (o.sub) exige(e.opcoes.filter(x => x.sub === o.sub).length === 1, `${e.id}: duas alternativas para ${o.sub}`);
for (const f of fs.readdirSync(raiz + "img/v")) exige(usadas.has(f), "imagem sem uso: " + f);
console.log(`${w.ETAPAS.length} etapas, ${w.TRILHAS.length} trilhas, ${itens} cursos, vídeos e práticas, ${Object.keys(w.LIVROS).length} livros, ${w.PORTFOLIO.length} projetos de portfólio em ${partes.length} partes, ${lista.filter(p => p.tipo === "projeto").length - partes.length} exercícios, ${lista.filter(p => p.tipo === "post").length} posts`);
console.log(erros.length ? erros.join("\n") : "Tudo certo."); process.exit(erros.length ? 1 : 0);
