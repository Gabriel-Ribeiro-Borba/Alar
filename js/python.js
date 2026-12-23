// Laboratório: Python no navegador (Pyodide) dentro de um worker, para poder parar laços infinitos.
{
const PY = "https://cdn.jsdelivr.net/pyodide/v0.27.7/full/", CM = "https://cdnjs.cloudflare.com/ajax/libs/codemirror/5.65.16/";
const fonte = `
importScripts("${PY}pyodide.js");
const pronto = loadPyodide({ indexURL: "${PY}" }).then(p => { postMessage({ t: "pronto" }); return p; });
onmessage = async ({ data: { codigo, teste } }) => {
  const p = await pronto, saida = [];
  const fala = s => saida.push(s);
  p.setStdout({ batched: fala }); p.setStderr({ batched: fala });
  let etapa = "codigo";
  try {
    postMessage({ t: "fase", v: "Preparando bibliotecas…" });
    await p.loadPackagesFromImports(codigo + "\\n" + teste, { messageCallback() {}, errorCallback() {} });
    postMessage({ t: "fase", v: "Rodando…" });
    const g = p.globals.get("dict")();
    g.set("__name__", "__main__");
    await p.runPythonAsync(codigo, { globals: g, filename: "seu_codigo.py" });
    etapa = "teste";
    const antes = saida.length;
    await p.runPythonAsync(teste, { globals: g, filename: "teste.py" });
    saida.length = antes;
    postMessage({ t: "fim", ok: true, saida: saida.join("\\n") });
  } catch (e) { postMessage({ t: "fim", ok: false, etapa, saida: saida.join("\\n"), erro: String(e.message || e) }); }
};`;
let w = null, aguardando = null, carregado = false;

function liga() {
  w = new Worker(URL.createObjectURL(new Blob([fonte], { type: "text/javascript" })));
  w.onmessage = ({ data }) => {
    if (data.t === "pronto") carregado = true;
    else if (data.t === "fase") aguardando?.fase(data.v);
    else { const a = aguardando; aguardando = null; a?.fim(data); }
  };
  w.onerror = e => { const a = aguardando; aguardando = null; w = null; carregado = false; a?.fim({ ok: false, etapa: "carga", erro: e.message || "falha ao carregar" }); };
}
function para() { w?.terminate(); w = null; carregado = false; const a = aguardando; aguardando = null; a?.fim({ ok: false, etapa: "parado" }); }

function explica(r, teste) {
  if (r.etapa === "parado") return ["Você interrompeu a execução.", ""];
  if (r.etapa === "carga") return ["Não consegui carregar o Python. Verifique sua conexão e tente de novo.", r.erro];
  const linhas = r.erro.trim().split("\n"), ultima = linhas.at(-1);
  if (r.etapa === "teste") {
    const n = [...r.erro.matchAll(/File "teste\.py", line (\d+)/g)].at(-1)?.[1], alvo = n && teste.split("\n")[n - 1]?.trim();
    if (ultima.startsWith("AssertionError")) return [`Ainda não. ${ultima.replace(/^AssertionError:?\s*/, "")}`, alvo ? "Teste que falhou:\n" + alvo : ""];
    return ["O teste encontrou um erro no seu código.", (alvo ? "Ao executar: " + alvo + "\n" : "") + ultima];
  }
  const n = [...r.erro.matchAll(/File "seu_codigo\.py", line (\d+)/g)].at(-1)?.[1];
  return [`O Python parou${n ? " na linha " + n : ""}.`, ultima];
}

const script = src => new Promise((ok, no) => { const s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = no; document.head.append(s); });
let cm = null;
const editor = () => cm ||= (async () => {
  const l = document.createElement("link"); l.rel = "stylesheet"; l.href = CM + "codemirror.min.css"; document.head.prepend(l);
  await script(CM + "codemirror.min.js");
  await Promise.all([script(CM + "mode/python/python.min.js"), script(CM + "addon/edit/closebrackets.min.js"), script(CM + "addon/edit/matchbrackets.min.js")]);
})();

window.Lab = {
  html: l => `<section class="lab" data-lab="${l.id}">
    <header><h3>${Z.esc(l.titulo)}</h3><span class="estado">${E.ler("lab:" + l.id) ? "Resolvido" : "Laboratório"}</span></header>
    <textarea id="${l.id}" spellcheck="false" autocapitalize="off" autocomplete="off" aria-label="Código: ${Z.esc(l.titulo)}" rows="${Math.min(24, l.ini.split("\n").length + 2)}"></textarea>
    <div class="acoes"><button class="pri" data-roda>Rodar e conferir</button><button data-dica>Pedir dica</button><button data-sol>Ver solução</button><button data-volta>Recomeçar</button></div>
    <div class="saida" aria-live="polite" hidden><p></p><pre></pre></div></section>`,
  montar(raiz, l) {
    const el = raiz.querySelector(`[data-lab="${l.id}"]`), ta = el.querySelector("textarea"), k = `txt:${l.id.replace(/-\d+-lab$/, "")}/${l.id}`;
    const [bR, bD, bS, bV] = ["roda", "dica", "sol", "volta"].map(x => el.querySelector(`[data-${x}]`));
    const cx = el.querySelector(".saida"), cp = cx.querySelector("p"), pre = cx.querySelector("pre");
    ta.value = E.ler(k) || l.ini;
    let ed = null, tentou = !!E.ler("lab:" + l.id);
    const valor = () => ed ? ed.getValue() : ta.value, põe = v => ed ? ed.setValue(v) : (ta.value = v);
    let t; const salva = () => { clearTimeout(t); t = setTimeout(() => E.gravar(k, valor(), true), 500); };
    ta.addEventListener("input", salva);
    ta.addEventListener("keydown", e => { if (e.key === "Tab" && !e.shiftKey) { e.preventDefault(); ta.setRangeText("    ", ta.selectionStart, ta.selectionEnd, "end"); salva(); } });
    editor().then(() => {
      if (!el.isConnected) return;
      ed = CodeMirror.fromTextArea(ta, { mode: "python", lineNumbers: true, indentUnit: 4, autoCloseBrackets: true, matchBrackets: true, viewportMargin: Infinity, extraKeys: { Tab: c => c.somethingSelected() ? c.indentSelection("add") : c.replaceSelection("    "), "Ctrl-Enter": () => bR.click(), "Cmd-Enter": () => bR.click(), Esc: c => c.getInputField().blur() } });
      ed.getInputField().setAttribute("aria-label", "Código: " + l.titulo + ". Esc sai do editor.");
      ed.on("change", salva);
    }).catch(() => { /* sem o editor, a área de texto comum continua funcionando */ });
    const mostra = (tipo, msg, det) => { cx.hidden = false; cx.dataset.tipo = tipo; cp.textContent = msg; pre.textContent = det || ""; pre.hidden = !det; };
    bR.onclick = () => {
      if (aguardando) { para(); return; }
      if (!w) liga();
      bR.textContent = "Parar";
      mostra("roda", carregado ? "Rodando…" : "Carregando o Python (só na primeira vez)…");
      aguardando = {
        fase: v => mostra("roda", v),
        fim: r => {
          bR.textContent = "Rodar e conferir"; tentou = true;
          if (r.ok) {
            mostra("ok", "Certo! Todos os testes passaram.", r.saida && "Saída:\n" + r.saida);
            if (!E.ler("lab:" + l.id)) { E.gravar("lab:" + l.id, 1, true); E.marcaDia(); el.querySelector(".estado").textContent = "Resolvido"; }
          } else { const [m, d] = explica(r, l.teste); mostra("erro", m, [d, r.saida && "Saída:\n" + r.saida].filter(Boolean).join("\n\n")); }
        }
      };
      w.postMessage({ codigo: valor(), teste: l.teste });
    };
    bD.onclick = () => Tutor.perguntar(`Estou no exercício "${l.titulo}". Me dê uma dica curta, sem escrever a solução.\n\nMeu código:\n\`\`\`python\n${valor()}\n\`\`\`\n${cx.hidden ? "" : "Resultado: " + cp.textContent + " " + pre.textContent}`, `Dica para "${l.titulo}"`);
    let conf = false;
    bS.onclick = () => {
      if (!tentou && !conf) { conf = true; bS.textContent = "Ver mesmo assim"; mostra("roda", "Tente rodar pelo menos uma vez antes. Travar um pouco é o que fixa."); return; }
      mostra("sol", "Uma solução possível. Leia, apague e refaça de memória.", l.sol);
    };
    bV.onclick = () => { põe(l.ini); salva(); cx.hidden = true; };
  }
};
}
