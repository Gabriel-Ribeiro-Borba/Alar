// Lê content/<estacao>.md. Blocos começam com ":::tipo" (formato descrito em README.md).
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

const partes = s => s.split("|").map(x => x.trim());

function ler(id, texto) {
  const e = { aulas: [], plano: [], recursos: [], projetos: [], posts: [] };
  const L = texto.replace(/\r/g, "").split("\n");
  let atual = null, i = 0;
  const bloco = fim => { const b = []; while (i < L.length && !fim(L[i])) b.push(L[i++]); return b; };
  const topo = l => /^:::(aula|recursos|projeto|post|plano)\b/.test(l);
  while (i < L.length) {
    const m = L[i].match(/^:::(\w+)\s*(.*)$/);
    if (!m) {
      const b = bloco(l => l.startsWith(":::")).join("\n");
      if (atual && b.trim()) atual.partes.push({ t: "md", v: b });
      continue;
    }
    i++;
    const [, tipo, resto] = m;
    if (tipo === "aula") {
      const [titulo, min] = partes(resto);
      atual = { id: `${id}-${e.aulas.length + 1}`, est: id, n: e.aulas.length + 1, titulo, min: +min, partes: [], cartas: [], quiz: [] };
      e.aulas.push(atual);
    } else if (tipo === "plano") {
      e.plano = bloco(topo).filter(l => l.trim()).map(l => { const [h, t] = partes(l); return { h: +h, t }; });
      atual = null;
    } else if (tipo === "recursos") {
      e.recursos = bloco(topo).filter(l => l.trim()).map(l => { const [tipo, titulo, autor, lang, custo, url, nota] = partes(l); return { tipo, titulo, autor, lang, custo, url, nota, est: id }; });
      atual = null;
    } else if (tipo === "projeto") {
      const [pid, titulo, nivel, horas] = partes(resto);
      e.projetos.push({ id: `${id}/${pid}`, est: id, titulo, nivel, horas: +horas, texto: bloco(topo).join("\n").trim() });
      atual = null;
    } else if (tipo === "post") {
      const [pid, titulo] = partes(resto);
      e.posts.push({ id: `${id}/${pid}`, est: id, titulo, texto: bloco(topo).join("\n").trim() });
      atual = null;
    } else if (tipo === "fig") {
      atual.partes.push({ t: "fig", v: resto.trim() });
    } else if (tipo === "quiz") {
      const b = bloco(l => l === ":::"); i++;
      for (const l of b) {
        const c = l[0], v = l.slice(2).trim();
        if (c === "?") { const q = { id: `${atual.id}-q${atual.quiz.length + 1}`, p: v, o: [], x: "" }; atual.quiz.push(q); atual.partes.push({ t: "quiz", v: q }); }
        else if (c === "+" || c === "-") atual.quiz.at(-1).o.push({ v, ok: c === "+" });
        else if (c === "!") atual.quiz.at(-1).x = v;
      }
    } else if (tipo === "codigo") {
      const b = bloco(l => l === ":::").join("\n"); i++;
      const [ini, r] = b.split("\n---teste---\n"), [teste, sol] = r.split("\n---solucao---\n");
      atual.partes.push({ t: "lab", v: { id: `${atual.id}-lab`, titulo: resto, ini: ini.replace(/\n+$/, ""), teste, sol } });
    } else if (tipo === "cartas") {
      const b = bloco(l => l === ":::"); i++;
      for (const l of b) if (l.includes(" :: ")) { const [f, v] = l.split(" :: "); atual.cartas.push({ id: `${atual.id}-c${atual.cartas.length + 1}`, f, v, est: id }); }
    }
  }
  // Gira as opções de forma estável por pergunta, para a certa não cair sempre no mesmo lugar
  for (const a of e.aulas) for (const q of a.quiz) { const k = [...q.id].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7) % q.o.length; q.o = [...q.o.slice(k), ...q.o.slice(0, k)]; }
  return e;
}

window.Z = {
  esc, md, linha, ler, porId: {}, aula: {}, projeto: {}, post: {}, carta: {},
  async carregar() {
    await Promise.all(ESTACOES.map(async (s, n) => {
      const r = await fetch(`content/${s.id}.md`);
      if (!r.ok) throw new Error(`content/${s.id}.md: ${r.status}`);
      Object.assign(s, ler(s.id, await r.text()), { n });
    }));
    for (const s of ESTACOES) {
      Z.porId[s.id] = s;
      for (const a of s.aulas) { Z.aula[a.id] = a; for (const c of a.cartas) Z.carta[c.id] = Object.assign(c, { aula: a.id }); }
      for (const p of s.projetos) Z.projeto[p.id] = p;
      for (const p of s.posts) Z.post[p.id] = p;
    }
  }
};
}
