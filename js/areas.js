// Telas de área: escolher, comparar e conhecer uma área. E o criador de imagem para os posts.
// Recebe de app.js as funções de tela em window.UI.
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], esc = Z.esc;
const br = n => Math.round(n).toLocaleString("pt-BR"), semA = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const escolhida = () => { const a = E.ler("cfg:area"); if (AREAS.some(x => x.id === a)) return a; return E.chaves("passo:").length || E.ler("cfg:meta") ? "ia" : null; };
const conta = a => { const L = a.etapas.filter(e => !a.opcionais.includes(e.id)), s = P.soma(L), pr = L.reduce((n, e) => n + e.projetos.filter(p => p.nivel === "essencial").length, 0); return { etapas: L.length, horas: s.total, feitas: s.feitas, f: s.total ? s.feitas / s.total : 0, projetos: pr }; };
const reais = n => `R$ ${br(n)}`;
const inicial = a => a.cf ? reais(a.cf.j) : a.sod ? a.sod[0][1].replace(/R\$ (\d+) mil a R\$ (\d+) mil/, "R$ $1 a $2 mil") : "";
// As capas do que é mais próprio da área vêm primeiro
const raro = e => AREAS.filter(a => a.etapas.includes(e)).length;
const imagens = a => [...a.etapas].sort((x, y) => raro(x) - raro(y)).flatMap(e => P.passos(e).slice(0, 1).map(x => x.p.y)).filter(Boolean).filter((y, i, L) => L.indexOf(y) === i);
const vizinhas = a => AREAS.filter(b => b !== a).map(b => ({ b, n: b.etapas.filter(e => a.etapas.includes(e) && e.id !== "chegada" && e.id !== "git").length })).sort((x, y) => y.n - x.n).slice(0, 3);
const fora = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`;

function seguir(id) { E.gravar("cfg:area", id, true); Z.usar(id); UI.aviso(`Sua área agora é ${Z.area.nome}. O que você já fez continua valendo.`); UI.ir("inicio"); }

// ---------- lista de áreas ----------
let q = "";
const linha = a => { const c = conta(a), im = imagens(a).slice(0, 3); return `<li><a href="#a-${a.id}"><div class="leque" aria-hidden="true">${im.map(y => UI.foto(y)).join("")}</div><div><h3>${esc(a.nome)}</h3><p>${esc(a.resumo)}</p></div><span class="quanto">${c.feitas ? `${Math.round(c.f * 100)}% feito` : `${br(c.horas)} h`}${inicial(a) ? `<small>júnior: ${inicial(a)}</small>` : ""}</span></a></li>`; };
function lista() {
  const t = semA(q.trim()), pal = t.split(/\s+/).filter(Boolean), nota = a => { const n = semA(a.nome), tudo = semA([a.nome, a.busca, a.resumo, a.dia, a.ferramentas.join(" "), ...a.etapas.map(e => e.nome)].join(" ")); return pal.every(p => tudo.includes(p)) ? (n.includes(t) ? 3 : 0) + (pal.every(p => semA(a.busca + " " + a.nome).includes(p)) ? 2 : 0) + 1 : 0; };
  const r = pal.length ? AREAS.map(a => [a, nota(a)]).filter(x => x[1]).sort((x, y) => y[1] - x[1]).map(x => x[0]) : AREAS;
  $("#l-areas").innerHTML = r.map(linha).join("") || `<li class="nota">Nenhuma área com “${esc(q)}”. Tente uma ferramenta, como Figma, ou um assunto, como jogos.</li>`;
}
function vAreas() {
  const at = escolhida(), n = AREAS.length;
  $("#tela").innerHTML = `<div class="pagina areas"><section class="abre"><h1>${at ? "Áreas de tecnologia" : "Qual área de tecnologia você quer aprender?"}</h1><p class="lide">${n} trilhas do zero ao avançado: o que estudar primeiro, o que vem depois, o que construir e como mostrar.</p>
    <div class="procura"><label class="so-leitor" for="q-area">Pesquisar área</label><input id="q-area" type="search" autocomplete="off" placeholder="Pesquise uma área, ferramenta ou assunto" value="${esc(q)}"><button data-ajuda>Me ajude a escolher</button><button data-comparar>Comparar duas</button></div></section>
    <section class="fase-areas"><ol id="l-areas" class="lista-areas"></ol><p class="fonte">Horas estimadas para as etapas obrigatórias, com cursos em português quando existem. Média de quem é júnior, em ${fora(FONTES.cf[1], FONTES.cf[0])}, ou faixa do meio no ${fora(FONTES.sod[1], FONTES.sod[0])}. As áreas foram escolhidas cruzando essas pesquisas, guias salariais de 2027 e o relatório do Fórum Econômico Mundial.</p></section></div>`;
  lista(); const i = $("#q-area"); i.oninput = () => { q = i.value; lista(); }; i.onkeydown = e => { if (e.key === "Enter") $("#l-areas a")?.click(); };
  $("[data-ajuda]").onclick = ajuda; $("[data-comparar]").onclick = () => comparar();
}

// ---------- uma área ----------
const salario = a => { const c = a.cf, s = a.sod;
  if (c) { const m = c.s, b = (n, v) => `<div class="barra"><span>${n}</span><i><b style="width:${100 * v / m}%"></b></i><em>${reais(v)}</em></div>`; return `<div class="barras largas">${b("Júnior", c.j)}${b("Pleno", c.p)}${b("Sênior", c.s)}</div><p class="fonte">Média mensal declarada por profissionais no Brasil. ${br(c.n)} pessoas da área responderam. ${c.nota || ""} ${fora(FONTES.cf[1], FONTES.cf[0])}.</p>`; }
  if (s) return `<table class="sal"><tbody>${s.map(([n, v, k]) => `<tr><th>${n}</th><td>${v}</td><td class="meta">${k} respostas</td></tr>`).join("")}</tbody></table><p class="fonte">Faixa do meio por nível, no fim de 2025. ${a.sodnota || "Cálculo próprio sobre os dados abertos."} ${fora(FONTES.sod[1], FONTES.sod[0])}.</p>`;
  return "<p>Não encontrei uma pesquisa brasileira aberta com amostra boa para esta área, então prefiro não dar um número. Olhe vagas reais da sua região.</p>"; };
function vArea(id) {
  const a = AREAS.find(x => x.id === id); if (!a) return UI.ir("areas");
  const c = conta(a), minha = escolhida() === a.id, F = a.original ? Z.original()[1].map(f => [f.nome, f.texto, a.etapas.filter(e => FASEIA(e) === f.id).map(e => e.id)]) : a.fases, port = a.original ? Z.original()[2].map(v => [v.n, v.d, v.p, v.partes]) : a.port, sem = Math.ceil((c.horas - c.feitas) / R.horas()); let n = 0;
  $("#tela").innerHTML = `<div class="pagina area"><p class="onde"><a href="#areas">Todas as áreas</a></p><h1>${esc(a.nome)}</h1><p class="lide">${esc(a.resumo)}</p>
  <div class="acoes">${minha ? '<a class="botao cheio" href="#inicio">Continuar a trilha</a>' : `<button class="cheio" data-seguir>Seguir esta área</button>`}<button data-comparar>Comparar com outra</button></div>
  <p class="resumo-area"><b>${c.etapas}</b> etapas, <b>${c.projetos}</b> projetos e cerca de <b>${br(c.horas)} horas</b>. ${c.feitas ? `Você já tem <b>${Math.round(c.f * 100)}%</b> feito. ` : ""}Com ${R.horas()} horas por semana, ${sem > 52 ? `uns ${(sem / 52).toLocaleString("pt-BR", { maximumFractionDigits: 1 })} anos` : `${sem} semanas`}. Dá para se candidatar bem antes do fim.</p>
  <section class="trio"><div><h2>O dia a dia</h2><p>${esc(a.dia)}</p></div><div><h2>Combina com você se</h2><p>${esc(a.combina)}</p></div><div><h2>Por onde se entra</h2><p>${esc(a.entrada)}</p></div></section>
  <section><h2>O que você vai usar</h2><p>${a.ferramentas.map(esc).join(", ").replace(/, ([^,]*)$/, " e $1")}.</p></section>
  <section><h2>Quanto se ganha</h2>${salario(a)}</section>
  <section class="roteiro"><h2>A trilha</h2>${F.map(([nome, texto, ids]) => `<div class="fase"><header><h3>${esc(nome)}</h3><p>${esc(texto)}</p></header><ol>${ids.map(x => UI.linhaEtapa(Z.etapa[x], null, ++n, a.opcionais.includes(x))).join("")}</ol></div>`).join("")}</section>
  <section><h2>O que vai para a sua vitrine</h2><ol class="numerada">${port.map(([t, d, p]) => `<li><b>${esc(t)}.</b> ${esc(d)} Prova ${esc(p.charAt(0).toLowerCase() + p.slice(1))}</li>`).join("")}</ol></section>
  ${a.cert ? `<section><h2>Certificações conhecidas</h2><p>São pagas e opcionais. Olhe se as vagas que você quer pedem antes de gastar.</p><ul class="simples-l">${a.cert.map(([t, u]) => `<li>${fora(u, t)}</li>`).join("")}</ul></section>` : ""}
  <section><h2>Áreas vizinhas</h2><p>Se mudar de ideia, estas aproveitam boa parte do que você já fez.</p><ul class="simples-l">${vizinhas(a).map(({ b, n }) => `<li><a href="#a-${b.id}">${esc(b.nome)}</a>, ${n} etapas em comum</li>`).join("")}</ul></section></div>`;
  $("[data-seguir]")?.addEventListener("click", () => seguir(a.id)); $("[data-comparar]").onclick = () => comparar(a.id);
}
const FASEIA = e => Z.faseIA[e.id];

// ---------- ajuda para escolher ----------
function ajuda() {
  const d = $("#dialogo"), r = []; d.onclose = null;
  const passo = i => {
    if (i === ESCOLHA.length) {
      const p = {}; r.forEach((k, j) => ESCOLHA[j][1][k][1].forEach(x => p[x] = (p[x] || 0) + (j < 2 ? 2 : 1)));
      const top = Object.entries(p).sort((x, y) => y[1] - x[1]).slice(0, 3).map(x => AREAS.find(a => a.id === x[0]));
      d.innerHTML = `<div class="escolha"><h2>Comece olhando estas três</h2><ul>${top.map(a => `<li><button data-a="${a.id}"><b>${esc(a.nome)}</b><span>${esc(a.combina)}</span></button></li>`).join("")}</ul><p class="nota">É uma sugestão a partir de cinco respostas, e não um teste vocacional. Abra a trilha e faça a primeira etapa antes de decidir.</p><button data-de-novo>Responder de novo</button></div>`;
      $$("[data-a]", d).forEach(b => b.onclick = () => { d.close(); UI.ir("a-" + b.dataset.a); }); $("[data-de-novo]", d).onclick = () => { r.length = 0; passo(0); }; return;
    }
    const [t, op] = ESCOLHA[i];
    d.innerHTML = `<div class="escolha"><p class="meta">Pergunta ${i + 1} de ${ESCOLHA.length}</p><h2>${esc(t)}</h2><ul>${op.map(([x], k) => `<li><button data-k="${k}">${esc(x)}</button></li>`).join("")}</ul>${i ? '<button class="texto-b" data-volta-p>Voltar</button>' : ""}</div>`;
    $$("[data-k]", d).forEach(b => b.onclick = () => { r[i] = +b.dataset.k; passo(i + 1); }); $("[data-volta-p]", d)?.addEventListener("click", () => { r.length = i - 1; passo(i - 1); }); $("button", d).focus();
  };
  passo(0); d.showModal();
}
function comparar(x) {
  const d = $("#dialogo"); d.onclose = () => d.classList.remove("largo"); d.classList.add("largo"); let A = x || escolhida() || "front", B = A === "back" ? "front" : "back";
  const op = v => AREAS.map(a => `<option value="${a.id}" ${a.id === v ? "selected" : ""}>${esc(a.nome)}</option>`).join("");
  const mostra = () => {
    const a = AREAS.find(y => y.id === A), b = AREAS.find(y => y.id === B), l = (n, f) => `<tr><th>${n}</th><td>${f(a)}</td><td>${f(b)}</td></tr>`, com = a.etapas.filter(e => b.etapas.includes(e));
    d.innerHTML = `<div class="compara"><h2>Comparar áreas</h2><div class="scroll"><table><thead><tr><td></td><th><label class="so-leitor" for="c-a">Primeira área</label><select id="c-a">${op(A)}</select></th><th><label class="so-leitor" for="c-b">Segunda área</label><select id="c-b">${op(B)}</select></th></tr></thead><tbody>
      ${l("Tempo", y => `cerca de ${br(conta(y).horas)} horas`)}${l("Já feito", y => `${Math.round(conta(y).f * 100)}%`)}${l("Júnior", y => inicial(y) || "sem dado bom")}${l("Dia a dia", y => esc(y.dia))}${l("Combina com quem", y => esc(y.combina.charAt(0).toLowerCase() + y.combina.slice(1)))}${l("Entrada", y => esc(y.entrada))}
      </tbody></table></div><p>${A === B ? "Escolha duas áreas diferentes." : com.length ? `Em comum: ${com.map(e => esc(e.nome)).join(", ")}. Começar por aí serve para as duas.` : "Não têm etapas em comum."}</p><div class="acoes"><button data-v="${A}">Ver ${esc(a.nome)}</button><button data-v="${B}">Ver ${esc(b.nome)}</button><button class="simples" data-x>Fechar</button></div></div>`;
    $("#c-a", d).onchange = e => { A = e.target.value; mostra(); }; $("#c-b", d).onchange = e => { B = e.target.value; mostra(); }; $$("[data-v]", d).forEach(b => b.onclick = () => { d.close(); UI.ir("a-" + b.dataset.v); }); $("[data-x]", d).onclick = () => d.close();
  };
  mostra(); if (!d.open) d.showModal();
}

// ---------- criador de imagem para o post ----------
const FORMAS = { frase: ["Frase", ["Frase principal", "Linha menor"]], numero: ["Número", ["Número", "O que ele significa"]], antes: ["Antes e depois", ["Antes", "Depois", "O que mudou"]], lista: ["Lista", ["Título", "Item 1", "Item 2", "Item 3"]] };
const CORES = [["Branco", "#ffffff", "#17191b", "#19794a"], ["Escuro", "#17191b", "#ffffff", "#5fcf95"], ["Verde", "#14573a", "#ffffff", "#bfe8d2"]];
function imagem(p) {
  const d = $("#dialogo"), v = {}; let f = "frase", c = 0; d.onclose = () => d.classList.remove("largo"); d.classList.add("largo");
  v.frase = [p.gancho.replace(/\[[^\]]*\]/g, "…"), Z.etapa[p.est].nome]; v.numero = ["", ""]; v.antes = ["", "", ""]; v.lista = [p.titulo, ...(p.conte || ["", "", ""]).slice(0, 3)];
  const desenha = () => {
    const cv = $("canvas", d), x = cv.getContext("2d"), W = 1080, H = 1350, [, bg, fg, ac] = CORES[c], M = 96, fam = '"Hanken Grotesk", system-ui, sans-serif';
    x.fillStyle = bg; x.fillRect(0, 0, W, H); x.textBaseline = "alphabetic";
    const quebra = (t, w) => { const r = []; let l = ""; for (const p of t.split(/\s+/)) { const n = l ? l + " " + p : p; if (x.measureText(n).width > w && l) { r.push(l); l = p; } else l = n; } return l ? [...r, l] : r; };
    // Escreve o texto no maior tamanho que cabe na caixa e devolve onde terminou
    const texto = (t, y, h, max, peso, cor, larg = W - 2 * M, x0 = M) => { let s = max, L; do { x.font = `${peso} ${s}px ${fam}`; L = quebra(t || "", larg); s -= 4; } while (s > 30 && (L.length * s * 1.14 > h || L.some(l => x.measureText(l).width > larg))); s += 4; x.fillStyle = cor; L.forEach((l, i) => x.fillText(l, x0, y + s * .82 + i * s * 1.14)); return y + L.length * s * 1.14; };
    const t = v[f];
    if (f === "frase") { const y = texto(t[0], 210, 800, 118, 700, fg); texto(t[1], Math.max(y + 40, 1080), 110, 44, 500, ac); }
    if (f === "numero") { const y = texto(t[0], 300, 380, 360, 700, ac); texto(t[1], y + 40, 420, 74, 600, fg); }
    if (f === "antes") { texto("Antes", 130, 60, 42, 500, fg); texto(t[0], 200, 330, 150, 700, fg); x.fillStyle = ac; x.fillRect(M, 610, W - 2 * M, 6); texto("Depois", 670, 60, 42, 500, ac); texto(t[1], 740, 330, 150, 700, ac); texto(t[2], 1110, 120, 46, 500, fg); }
    if (f === "lista") { let y = texto(t[0], 130, 330, 88, 700, fg) + 60; t.slice(1).filter(Boolean).forEach((i, k) => { x.font = `700 60px ${fam}`; x.fillStyle = ac; x.fillText(String(k + 1), M, y + 50); y = texto(i, y, 210, 54, 500, fg, W - 2 * M - 90, M + 90) + 44; }); }
    const nome = $("#im-nome", d)?.value.trim(); if (nome) { x.font = `500 36px ${fam}`; x.fillStyle = fg; x.globalAlpha = .75; x.fillText(nome, M, H - 84); x.globalAlpha = 1; }
  };
  const tela = () => {
    d.innerHTML = `<div class="criador"><canvas width="1080" height="1350" role="img" aria-label="Prévia da imagem"></canvas><div><h2>Imagem para o post</h2><p class="meta">Foto ou vídeo seu costuma chamar mais atenção. Use isto quando não tiver.</p><div class="seg" role="group" aria-label="Formato">${Object.entries(FORMAS).map(([k, [n]]) => `<button data-fm="${k}" aria-pressed="${k === f}">${n}</button>`).join("")}</div>
      ${FORMAS[f][1].map((n, i) => `<label for="im-${i}">${n}</label><input id="im-${i}" maxlength="${f === "numero" && !i ? 12 : 140}" value="${esc(v[f][i] || "")}">`).join("")}<label for="im-nome">Seu nome, se quiser</label><input id="im-nome" maxlength="50" value="${esc(E.ler("cfg:nome", ""))}">
      <div class="seg" role="group" aria-label="Cor">${CORES.map(([n], i) => `<button data-cr="${i}" aria-pressed="${i === c}">${n}</button>`).join("")}</div><div class="acoes"><button class="cheio" data-baixa>Baixar imagem</button><button class="simples" data-x>Fechar</button></div></div></div>`;
    $$("[data-fm]", d).forEach(b => b.onclick = () => { f = b.dataset.fm; tela(); }); $$("[data-cr]", d).forEach(b => b.onclick = () => { c = +b.dataset.cr; tela(); });
    FORMAS[f][1].forEach((_, i) => $("#im-" + i, d).oninput = e => { v[f][i] = e.target.value; desenha(); }); $("#im-nome", d).oninput = desenha; $("#im-nome", d).onchange = e => E.gravar("cfg:nome", e.target.value.trim(), true);
    $("[data-x]", d).onclick = () => d.close();
    $("[data-baixa]", d).onclick = () => $("canvas", d).toBlob(b => { const u = URL.createObjectURL(b), a = document.createElement("a"); a.href = u; a.download = "post-alar.png"; a.click(); setTimeout(() => URL.revokeObjectURL(u), 4000); UI.aviso("Imagem pronta. Se não baixar, clique nela com o botão direito e salve."); }, "image/png");
    (document.fonts?.load ? Promise.all([700, 500].map(w => document.fonts.load(`${w} 60px "Hanken Grotesk"`))).catch(() => {}) : Promise.resolve()).then(desenha); desenha();
  };
  tela(); if (!d.open) d.showModal();
}
window.Areas = { escolhida, seguir, vAreas, vArea, imagem, inicial, conta, comparar };
}
