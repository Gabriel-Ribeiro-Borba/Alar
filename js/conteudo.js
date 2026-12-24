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
    for (const a of AREAS) { a.etapas = (a.original ? ORIGINAL[0] : a.fases.flatMap(f => f[2]).map(id => Z.etapa[id])); a.opcionais = a.original ? ORIGINAL[0].filter(e => e.opcional).map(e => e.id) : a.opc; }
  },
  // Troca as listas globais para as da área. As etapas são as mesmas para todos, então o progresso acompanha a pessoa.
  usar(id) {
    const a = AREAS.find(x => x.id === id) || AREAS[0]; Z.area = a;
    [window.ETAPAS, window.FASES, window.PORTFOLIO, window.MARCO, window.ROTA] = ORIGINAL;
    if (!a.original) {
      window.ETAPAS = a.etapas; window.FASES = a.fases.map(([nome, texto], i) => ({ id: i + 1, nome, texto }));
      window.PORTFOLIO = a.port.map(([n, d, p, partes], i) => ({ id: `${a.id}-${i}`, n, d, p, partes }));
      const porta = a.porta.map(x => Z.etapa[x]), ess = porta.flatMap(e => e.projetos.filter(p => p.nivel === "essencial")).map(p => p.id);
      window.MARCO = { depois: a.etapas.filter(e => a.porta.includes(e.id)).at(-1).id, antes: "Quando você já pode se candidatar", n: "Você já pode se candidatar",
        d: "Com estas etapas e projetos prontos, você tem o que mostrar em vagas de estágio e júnior. Comece aqui, sem esperar o fim da trilha. Não é garantia de vaga: é quando a busca passa a fazer sentido.",
        precisa: [...new Set([...ess, "git/perfil", "vitrine/perfil-li"])], tarefa: "contratacao/primeira-rodada" };
      if (a.rota !== "dados") window.ROTA = [
        { id: "largada", nome: "Largada", porque: "Perfil e currículo prontos desde a primeira semana.", itens: ["passo:carreira/viccari", "proj:carreira/curriculo", ...(a.porta.includes("git") ? [] : ["passo:git/kipper-git"])] },
        ...porta.map((e, i) => ({ id: e.id, nome: e.nome, porque: e.porque, candidata: i === porta.length - 2 || porta.length === 1, itens: [...e.passos.map(p => { const o = e.opcoes.find(o => o.sub === p.id); return (o ? `passo:${o.k}|` : "") + "passo:" + p.k; }), ...e.projetos.filter(p => p.nivel === "essencial").map(p => "proj:" + p.id)] })),
        { id: "entrevista", nome: "Entrevistas", porque: "Treinar o formato antes de ele valer.", itens: ["proj:git/perfil", "proj:chegada/simulados", "proj:contratacao/primeira-rodada"] }];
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
  return p.texto.startsWith("Gancho:") ? { ...p, gancho: c(/^Gancho: (.+)$/m), conte: c(/^Conte: (.+)$/m).split(" ; "), imagem: c(/^Imagem: (.+)$/m), texto: "" }
    : { ...p, gancho: p.texto.split("\n")[0], conte: null, imagem: IMAGENS[p.id], modelo: p.texto, texto: "" };
}
}
