// Junta dados/etapas.js com dados/projetos.md e converte Markdown simples em HTML.
{
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

const linha = s => {
  const cod = [];
  return esc(s)
    .replace(/`([^`]+)`/g, (_, c) => (cod.push(c), `\u0001${cod.length - 1}\u0001`))
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>')
    .replace(/\*\*\*([^*]+)\*\*\*/g, "<b><i>$1</i></b>")
    .replace(/\*\*([^*]+)\*\*/g, "<b>$1</b>")
    .replace(/(^|[^\w*])\*([^*\s][^*]*)\*(?!\w)/g, "$1<i>$2</i>")
    .replace(/\u0001(\d+)\u0001/g, (_, i) => `<code>${cod[i]}</code>`);
};

// Realce simples para blocos estáticos de Python, SQL e shell
const pinta = (codigo, lang) => {
  const re = lang === "python"
    ? /(#[^\n]*)|("""[\s\S]*?"""|[fr]?"(?:\\.|[^"\\\n])*"|[fr]?'(?:\\.|[^'\\\n])*')|\b(def|return|if|elif|else|for|while|in|not|and|or|import|from|as|with|try|except|raise|class|async|await|None|True|False|break|continue|lambda|is|assert)\b/g
    : lang === "sql"
    ? /(--[^\n]*)|('[^'\n]*')|\b(SELECT|FROM|WHERE|ORDER BY|GROUP BY|HAVING|LIMIT|JOIN|LEFT|ON|AS|AND|OR|CREATE|TABLE|ALTER|ADD|COLUMN|EXTENSION|PRIMARY|KEY|NOT|NULL|REFERENCES|DEFAULT|COUNT|AVG|SUM|DESC)\b/g
    : lang === "bash" || lang === "yaml" || lang === "dockerfile" ? /(#[^\n]*)|("[^"\n]*")|(^(?!))/g : null;
  if (!re) return esc(codigo);
  let fim = 0, out = "";
  for (const m of codigo.matchAll(re)) {
    out += esc(codigo.slice(fim, m.index)) + `<span class="${m[1] ? "co" : m[2] ? "st" : "kw"}">${esc(m[0])}</span>`;
    fim = m.index + m[0].length;
  }
  return out + esc(codigo.slice(fim));
};

const md = texto => {
  const L = texto.replace(/\r/g, "").split("\n"), out = [];
  let i = 0;
  const eh = (re, k = i) => k < L.length && re.test(L[k]);
  while (i < L.length) {
    if (!L[i].trim()) { i++; continue; }
    if (eh(/^\s*```/)) {
      const lang = L[i++].trim().slice(3).trim(), c = [];
      while (i < L.length && !eh(/^\s*```/)) c.push(L[i++]);
      i++;
      out.push(`<div class="bloco"><button class="copia" data-copia>Copiar</button><pre><code>${pinta(c.join("\n"), lang)}</code></pre></div>`);
    } else if (eh(/^#{1,4} /)) {
      const n = L[i].match(/^#+/)[0].length;
      out.push(`<h${Math.max(3, n + 1)}>${linha(L[i++].replace(/^#+ /, ""))}</h${Math.max(3, n + 1)}>`);
    } else if (eh(/^\|/)) {
      const t = [];
      while (eh(/^\|/)) t.push(L[i++].replace(/^\||\|\s*$/g, "").split("|").map(x => x.trim()));
      const [cab, , ...corpo] = t;
      out.push(`<div class="scroll"><table><thead><tr>${cab.map(c => `<th>${linha(c)}</th>`).join("")}</tr></thead><tbody>${corpo.map(r => `<tr>${r.map(c => `<td>${linha(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
    } else if (eh(/^>/)) {
      const q = [];
      while (eh(/^>/)) q.push(linha(L[i++].replace(/^>\s?/, "")));
      out.push(`<blockquote>${q.join("<br>")}</blockquote>`);
    } else if (eh(/^\s*([-*]|\d+[.)]) /)) {
      const ol = /^\s*\d/.test(L[i]), itens = [], ini = ol ? parseInt(L[i]) : 1;
      while (i < L.length) {
        if (eh(ol ? /^\s*\d+[.)] / : /^\s*[-*] /)) itens.push(linha(L[i++].replace(/^\s*([-*]|\d+[.)]) /, "")));
        else if (eh(/^\s{2,}\S/)) itens[itens.length - 1] += "<br>" + linha(L[i++].trim());
        else break;
      }
      out.push(ol ? `<ol start="${ini}">${itens.map(x => `<li>${x}</li>`).join("")}</ol>` : `<ul>${itens.map(x => `<li>${x}</li>`).join("")}</ul>`);
    } else {
      const p = [];
      while (i < L.length && L[i].trim() && !/^(\s*```|#{1,4} |\||>|\s*[-*] |\s*\d+[.)] )/.test(L[i])) p.push(linha(L[i++]));
      if (!p.length) p.push(linha(L[i++]));
      out.push(`<p>${p.join(" ")}</p>`);
    }
  }
  return out.join("");
};

function ler(texto) {
  const r = [];
  for (const b of texto.replace(/\r/g, "").split(/^:::/m).slice(1)) {
    const [cab, ...corpo] = b.split("\n"), [tipo, ...resto] = cab.split(" "), p = resto.join(" ").split("|").map(x => x.trim());
    r.push(tipo === "projeto" ? { tipo, est: p[0], id: p[1], titulo: p[2], nivel: p[3], horas: +p[4], texto: corpo.join("\n").trim() } : { tipo, est: p[0], id: p[1], titulo: p[2], texto: corpo.join("\n").trim() });
  }
  return r;
}

window.Z = {
  esc, md, linha, ler, etapa: {}, item: {}, projeto: {}, post: {},
  vitrine: () => AJUSTES[Z.area.id]?.codigo === false ? "portfólio" : "GitHub", // onde a pessoa mostra o trabalho
  original: () => ORIGINAL, faseIA: {}, area: null,
  onde: {}, // chave do item -> etapas em que ele aparece
  async carregar() {
    const pega = async f => { const r = await fetch(f); if (!r.ok) throw new Error(f + ": " + r.status); return ler(await r.text()); };
    const lista = (await Promise.all(["dados/projetos.md", "dados/projetos-areas.md"].map(pega))).flat();
    window.TODAS = [...ETAPAS, ...EXTRA]; ORIGINAL.push(ETAPAS, FASES, PORTFOLIO, MARCO, ROTA); ETAPAS.forEach(e => FASE0[e.id] = Z.faseIA[e.id] = e.fase);
    const etapas = [...TODAS, ...TRILHAS];
    for (const e of etapas) for (const g of ["passos", "opcoes"]) for (const p of e[g] || []) if (!p.ref) { p.k = `${e.id}/${p.id}`; p.est = e.id; Z.item[p.k] = p; }
    for (const e of etapas) {
      Z.etapa[e.id] = e;
      for (const g of ["passos", "opcoes"]) { e[g] = (e[g] || []).map(p => p.ref ? Z.item[p.ref] : p); for (const p of e[g]) (Z.onde[p.k] ||= []).push(e); }
      Object.assign(e, { projetos: lista.filter(p => p.tipo === "projeto" && p.est === e.id), posts: lista.filter(p => p.tipo === "post" && p.est === e.id).map(ideia) });
      for (const p of e.projetos) Z.projeto[p.id] = p;
      for (const p of e.posts) Z.post[p.id] = p;
    }
    for (const e of etapas) { e.base = { passos: e.passos, opcoes: e.opcoes, pronto: e.pronto, livros: e.livros }; for (const p of e.projetos) p.base = p.nivel; }
    for (const a of AREAS) { a.etapas = (a.original ? ORIGINAL[0] : a.fases.flatMap(f => f[2]).map(id => Z.etapa[id])); a.opcionais = a.original ? ORIGINAL[0].filter(e => e.opcional).map(e => e.id) : a.opc; }
  },
  // Posts da etapa para a área atual, primeiro os de estudo e depois os de projeto
  postsDe: e => e.posts.filter(p => SO_IA.areas.includes(Z.area.id) || !SO_IA.posts.includes(p.id) || E.ler("post:" + p.id) === "publicado").sort((a, b) => (a.quando !== "estudo") - (b.quando !== "estudo")),
  // Quem está por trás do material: indicação de terceiros, com link; quem faz a ferramenta ou ensina em instituição conhecida; ou só a escolha da Alar
  fonte: p => p.q ? "" : /Documentação oficial|^(dbt Labs|HashiCorp|Google|Google Play|Microsoft|Microsoft Learn|Anthropic|Expo|Wazuh|Figma|itch\.io|Kaggle Learn|Langfuse|TryHackMe|PortSwigger)\b|Claude Academy|web\.dev/.test(p.a) ? "Feito por quem mantém a ferramenta ou a plataforma" : /^MIT$|ENAP|Harvard|USP|Helsinque|Fundação Bradesco/.test(p.a) ? "De uma instituição de ensino" : "Escolha da Alar, sem indicação de terceiros conferida",
  comeco() { const a = Z.area, id = "area/" + a.id; return Z.post[id] ||= { tipo: "post", est: "carreira", id, titulo: "O começo", quando: "estudo", texto: "", gancho: `Escolhi aprender ${a.nome.replace(/^[A-Z](?![A-Z])/, c => c.toLowerCase())}. Hoje é o dia [N].`, conte: ["Por que essa área, com um motivo seu", `O primeiro projeto que você vai fazer: ${PORTFOLIO[0].itens[0].titulo.toLowerCase()}`, "Que você vai contar o caminho, inclusive o que der errado"], imagem: "Foto sua onde você estuda, com o plano da semana escrito à mão. Rosto e papel de verdade aproximam." }; },
  // Separa o texto de um projeto em: o que é, passos, critérios e o que sobrar
  partes(p) {
    if (p.lido) return p.lido; const r = { oque: "", passos: [], pronto: [], resto: "" }, item = t => t.split("\n").reduce((L, l) => { const m = l.match(/^\s*(?:\d+\.|-) (.*)/); if (m) L.push(m[1]); else if (l.trim() && L.length) L[L.length - 1] += " " + l.trim(); return L; }, []);
    for (const b of p.texto.split(/\n(?=\*\*[A-ZÀ-Ú][^*\n]*\*\*)/)) { const [, t, corpo] = b.match(/^\*\*([^*]+?)\.?\*\*\s*([\s\S]*)$/) || [, "", b];
      if (t === "O que é") { const [a, ...d] = corpo.split(/\n\n/); r.oque = a.trim(); if (d.join("").trim()) r.resto += d.join("\n\n") + "\n\n"; }
      else if (t === "Passos" || t === "Marcos") r.passos = item(corpo);
      else if (t === "Pronto quando") { const [a, ...d] = corpo.split(/\n\n/); r.pronto = item(a); if (d.join("").trim()) r.resto += d.join("\n\n") + "\n\n"; }
      else r.resto += b + "\n\n"; }
    r.resto = r.resto.trim(); return p.lido = r;
  },
  // Troca as listas globais para as da área. As etapas são as mesmas para todos, então o progresso acompanha a pessoa.
  usar(id) {
    const a = AREAS.find(x => x.id === id) || AREAS[0]; Z.area = a;
    // Primeiro os ajustes da área, porque o marco e o plano da vaga leem os passos. A alternativa em português acompanha o passo que ela substitui.
    const ia = SO_IA.areas.includes(a.id), aj = AJUSTES[a.id] || {}, dono = p => p.sub ? `${p.est}/${p.sub}` : p.k, fora = p => aj.sem?.includes(p.k) || aj.sem?.includes(dono(p)), movido = Object.values(aj.com || {}).flat();
    for (const e of [...TODAS, ...TRILHAS]) {
      const b = e.base, vem = aj.com?.[e.id] || [], mais = b.opcoes.filter(p => aj.mais?.includes(p.k)), sai = p => fora(p) || p.est === e.id && movido.includes(dono(p)) && b.passos.includes(Z.item[dono(p)]);
      e.passos = [...b.passos.filter(p => !sai(p)), ...mais, ...vem.map(k => Z.item[k])];
      e.opcoes = [...b.opcoes.filter(p => !sai(p) && !mais.includes(p) && !vem.includes(p.k)), ...Object.values(Z.item).filter(p => p.sub && vem.includes(dono(p)))];
      e.livros = b.livros?.filter(l => !aj.sem?.includes("livro:" + l.slice(0, l.indexOf(":")))); e.pronto = b.pronto.filter(t => ia || !SO_IA.pronto.includes(t));
      for (const p of e.projetos) p.nivel = SO_IA.projetos.includes(p.id) && !ia || SO_IA.outros.includes(p.id) && ia ? "extra" : p.base;
    }
    [window.ETAPAS, window.FASES, window.PORTFOLIO, window.MARCO, window.ROTA] = ORIGINAL;
    if (!a.original) {
      window.ETAPAS = a.etapas; window.FASES = a.fases.map(([nome, texto], i) => ({ id: i + 1, nome, texto }));
      window.PORTFOLIO = a.port.map(([n, d, p, partes], i) => ({ id: `${a.id}-${i}`, n, d, p, partes }));
      const porta = a.porta.map(x => Z.etapa[x]), pos = id => a.etapas.findIndex(e => e.id === id), git = pos("git") >= 0 && pos("git") <= Math.max(...a.porta.map(pos)), // só pede GitHub a quem já aprendeu Git
         ess = porta.flatMap(e => e.projetos.filter(p => p.nivel === "essencial")).map(p => p.id);
      window.MARCO = { depois: a.etapas.filter(e => a.porta.includes(e.id)).at(-1).id, antes: "Quando você já pode se candidatar", n: "Você já pode se candidatar",
        d: "Com estas etapas e projetos prontos, você tem o que mostrar para tentar estágio. " + (aj.ponte ? `Mas é raro começar direto nesta área: tente também vagas de ${aj.ponte}.` : "Vaga júnior costuma pedir mais, então siga a trilha enquanto procura.") + " Não é garantia de vaga: é quando a busca passa a fazer sentido.",
        precisa: [...new Set([...ess, ...(git ? ["git/perfil"] : []), "vitrine/perfil-li"])], tarefa: "contratacao/primeira-rodada" };
      if (a.rota !== "dados") window.ROTA = [
        { id: "largada", nome: "Largada", porque: "Perfil e currículo prontos desde a primeira semana.", itens: ["passo:carreira/viccari", "proj:carreira/curriculo", ...(a.porta.includes("git") || !git ? [] : ["passo:git/kipper-git"])] },
        ...porta.map((e, i) => ({ id: e.id, nome: e.nome, porque: e.porque, candidata: i === porta.length - 2 || porta.length === 1, itens: [...e.passos.map(p => { const o = e.opcoes.find(o => o.sub === p.id); return (o ? `passo:${o.k}|` : "") + "passo:" + p.k; }), ...e.projetos.filter(p => p.nivel === "essencial").map(p => "proj:" + p.id)] })),
        { id: "entrevista", nome: "Entrevistas", porque: "Treinar o formato antes de ele valer.", itens: [...(git ? ["proj:git/perfil"] : []), "proj:chegada/simulados", "proj:contratacao/primeira-rodada"] }];
      a.fases.forEach(([, , ids], i) => ids.forEach(x => Z.etapa[x].fase = i + 1));
    } else a.etapas.forEach(e => e.fase = FASE0[e.id]);
    ETAPAS.forEach((e, i) => { e.n = i + 1; e.opcional = a.opcionais.includes(e.id); });
    // Cada parte do portfólio sabe a qual projeto pertence e em que posição
    for (const k in Z.projeto) { delete Z.projeto[k].port; delete Z.projeto[k].parte; }
    PORTFOLIO.forEach((v, i) => { v.num = i + 1; v.itens = v.partes.map((id, k) => Object.assign(Z.projeto[id], { port: v, parte: k + 1 })); });
    return a;
  }
};
const ORIGINAL = [], FASE0 = {};
// Post novo: Gancho, Conte e Imagem. Post antigo: tem um modelo de texto, e a imagem vem de IMAGENS.
function ideia(p) {
  const c = r => p.texto.match(r)?.[1].trim();
  return p.texto.startsWith("Gancho:") ? { ...p, gancho: c(/^Gancho: (.+)$/m), conte: c(/^Conte: (.+)$/m).split(" ; "), imagem: c(/^Imagem: (.+)$/m), quando: c(/^Quando: (.+)$/m) || "projeto", texto: "" }
    : { ...p, gancho: p.texto.split("\n")[0], conte: null, imagem: IMAGENS[p.id], modelo: p.texto, quando: /^(Ensinar|Opinião|Bastidor|Anunciar)/.test(p.titulo) ? "estudo" : "projeto", texto: "" };
}
}
