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
  async carregar() {
    const r = await fetch("dados/projetos.md"); if (!r.ok) throw new Error("dados/projetos.md: " + r.status);
    const lista = ler(await r.text());
    [...ETAPAS, ...TRILHAS].forEach((e, i) => {
      Object.assign(e, { n: i + 1, projetos: lista.filter(p => p.tipo === "projeto" && p.est === e.id), posts: lista.filter(p => p.tipo === "post" && p.est === e.id) });
      Z.etapa[e.id] = e;
      for (const g of ["passos", "opcoes"]) for (const p of e[g] || []) { p.k = `${e.id}/${p.id}`; p.est = e.id; Z.item[p.k] = p; }
      for (const p of e.projetos) Z.projeto[p.id] = p;
      for (const p of e.posts) Z.post[p.id] = p;
    });
    // Cada parte do portfólio sabe a qual projeto pertence e em que posição
    PORTFOLIO.forEach((v, i) => { v.num = i + 1; v.itens = v.partes.map((id, k) => Object.assign(Z.projeto[id], { port: v, parte: k + 1 })); });
  }
};
}
