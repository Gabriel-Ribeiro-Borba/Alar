{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const tela = $("#tela"), esc = Z.esc, EIXO = { t: "Módulo técnico", i: "Longarina de inglês", c: "Longarina de carreira" };
const NAV = [["inicio", "Início"], ["revisao", "Revisão"], ["projetos", "Projetos"], ["linkedin", "LinkedIn"], ["biblioteca", "Biblioteca"], ["mercado", "Mercado"], ["diario", "Diário"]];
const br = (n, c = 0) => n.toLocaleString("pt-BR", { maximumFractionDigits: c, minimumFractionDigits: c });
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`, CERTO = '<svg class="certo" viewBox="0 0 20 20" aria-hidden="true"><path d="M4.5 10.5l3.6 3.7L15.5 6"/></svg>';
const horas = min => min < 60 ? `${Math.round(min)} min` : `${Math.floor(min / 60)} h${Math.round(min % 60) ? " " + String(Math.round(min % 60)).padStart(2, "0") : ""}`;
const aviso = t => { const a = $("#aviso"); a.textContent = t; a.classList.add("on"); clearTimeout(aviso.t); aviso.t = setTimeout(() => a.classList.remove("on"), 3600); };
const minutosAula = s => s.aulas.reduce((a, x) => a + x.min, 0);
const TEC = () => ESTACOES.filter(s => s.linha === "t"), feitos = s => s.aulas.map(a => !!E.ler("aula:" + a.id)), nerv = (s, cl) => Perfil.svg(s.aulas.length, feitos(s), cl);

// ---------- sessões de estudo ----------
const sessoes = () => E.chaves("ses:").map(k => ({ k, ...E.ler(k) })).sort((a, b) => b.i - a.i);
const minutosDia = d => sessoes().filter(s => E.hoje(new Date(s.i)) === d).reduce((a, s) => a + s.m, 0);
const semana = () => { const seg = new Date(); seg.setHours(12, 0, 0, 0); seg.setDate(seg.getDate() - (seg.getDay() + 6) % 7); return Array.from({ length: 7 }, (_, i) => { const d = new Date(seg); d.setDate(seg.getDate() + i); const k = E.hoje(d); return { nome: ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"][i], k, min: minutosDia(k), hoje: k === E.hoje(), ativo: !!E.ler("dia:" + k) }; }); };
const feitoDesde = t => { const r = [], junta = (p, f) => E.chaves(p).filter(k => E.quando(k) >= t).forEach(k => { const x = f(k.slice(p.length), E.ler(k)); if (x) r.push(x); });
  junta("aula:", id => Z.aula[id] && "Aula: " + Z.aula[id].titulo); junta("lab:", id => { const a = Z.aula[id.replace(/-lab$/, "")]; return a && "Laboratório: " + a.partes.find(p => p.t === "lab").v.titulo; });
  junta("prova:", (id, n) => Z.porId[id] && `Prova de ${Z.porId[id].nome}: ${n}%`); junta("proj:", (id, v) => v === "pronto" && Z.projeto[id] && "Projeto: " + Z.projeto[id].titulo); junta("post:", (id, v) => v === "publicado" && Z.post[id] && "Post: " + Z.post[id].titulo); return r; };
const bSes = $("#sessao");
function relogio() { const i = E.ler("cfg:sessao"); if (!i) { bSes.textContent = "Iniciar sessão"; bSes.classList.remove("viva"); return; } const s = Math.max(0, Math.floor((Date.now() - i) / 1000)); bSes.classList.add("viva"); bSes.textContent = `${Math.floor(s / 3600) ? Math.floor(s / 3600) + ":" : ""}${String(Math.floor(s / 60) % 60).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; bSes.setAttribute("aria-label", "Encerrar sessão de estudo"); }
setInterval(relogio, 1000);
function iniciaSessao() { E.gravar("cfg:sessao", Date.now(), true); E.marcaDia(); relogio(); aviso("Sessão iniciada. O tempo corre no topo da página."); }
function encerraSessao() {
  const i = E.ler("cfg:sessao"), min = Math.round((Date.now() - i) / 60000), itens = feitoDesde(i), d = $("#dialogo");
  d.innerHTML = `<form method="dialog"><h2>Encerrar sessão</h2><p>${itens.length ? "O que você fez:" : "Nenhuma aula ou exercício concluído desta vez. Ler e tentar também contam."}</p>${itens.length ? `<ul>${itens.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}<label for="s-min">Minutos estudados</label><input id="s-min" type="number" inputmode="numeric" min="1" max="720" value="${Math.min(720, Math.max(1, min))}">${min > 240 ? '<p class="nota">O relógio ficou ligado por muito tempo. Ajuste para o tempo real.</p>' : ""}<label for="s-nota">O que ficou de hoje, em uma frase</label><textarea id="s-nota" rows="3" placeholder="Entendi por que…"></textarea><div class="acoes"><button class="pri" value="ok">Registrar no diário</button><button value="volta">Continuar estudando</button><button value="fora">Descartar</button></div></form>`;
  d.onclose = () => {
    if (d.returnValue === "ok") { const m = Math.min(720, Math.max(1, +$("#s-min", d).value || 1)); E.gravar("ses:" + i, { i, m, n: $("#s-nota", d).value.trim().slice(0, 600), f: itens }, true); E.gravar("cfg:sessao", 0, true); E.marcaDia(); aviso(`Registrado: ${horas(m)} de estudo.`); if (/^#?(inicio|linha|diario)?$/.test(location.hash)) rota(true); }
    else if (d.returnValue === "fora") { E.gravar("cfg:sessao", 0, true); aviso("Sessão descartada."); }
    relogio();
  };
  d.returnValue = "volta"; d.showModal();
}
bSes.onclick = () => E.ler("cfg:sessao") ? encerraSessao() : iniciaSessao();

// ---------- busca rápida ----------
const semA = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
function buscaRapida() {
  const d = $("#dialogo"); if (d.open) return;
  const T = [...NAV.map(([k, v]) => [v, "Página", "#" + k]), ...ESTACOES.map(s => [s.titulo, "Módulo", "#e-" + s.id]), ...Object.values(Z.aula).map(a => [a.titulo, "Aula de " + Z.porId[a.est].nome, "#a-" + a.id]), ...Object.values(Z.projeto).map(p => [p.titulo, "Projeto de " + Z.porId[p.est].nome, "#e-" + p.est, "projetos"])];
  d.onclose = null; d.innerHTML = `<div class="rapida"><label class="so-leitor" for="r-q">Buscar aula, módulo ou projeto</label><input id="r-q" type="search" autocomplete="off" placeholder="Ir para aula, módulo ou projeto"><ul></ul><p class="nota">Setas para escolher, Enter para abrir, Esc para fechar.</p></div>`;
  const q = $("#r-q", d), ul = $("ul", d); let i = 0, r = [];
  const lista = () => { const t = semA(q.value.trim()); r = T.filter(x => !t || semA(x[0] + " " + x[1]).includes(t)).slice(0, 8); i = Math.min(i, Math.max(0, r.length - 1)); ul.innerHTML = r.map((x, k) => `<li><button data-k="${k}" class="${k === i ? "sel" : ""}"><b>${esc(x[0])}</b><span>${esc(x[1])}</span></button></li>`).join("") || "<li class='nota'>Nada com esse nome. A Biblioteca busca dentro das aulas.</li>"; $$("button", ul).forEach(b => b.onclick = () => abre(+b.dataset.k)); };
  const abre = k => { const x = r[k]; if (!x) return; d.close(); ir(x[2].slice(1), x[3]); };
  q.oninput = () => { i = 0; lista(); };
  q.onkeydown = e => { if (e.key === "ArrowDown" || e.key === "ArrowUp") { e.preventDefault(); i = (i + (e.key === "ArrowDown" ? 1 : -1) + r.length) % Math.max(1, r.length); lista(); } else if (e.key === "Enter") { e.preventDefault(); abre(i); } };
  lista(); d.showModal(); q.focus();
}
$("#abre-busca").onclick = buscaRapida;
addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); buscaRapida(); } });
$("#dialogo").addEventListener("click", e => { if (e.target.id === "dialogo") e.target.close(); });

// ---------- início ----------
const MES = d => d.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
const chegada = (h, ate = 17) => { const T = TEC(), falta = T.slice(0, ate).reduce((a, s) => a + s.horas * (1 - P.situacao(s).f), 0), todas = ate >= 17 ? P.total() - P.km() : falta * P.total() / T.reduce((a, s) => a + s.horas, 0), sem = Math.ceil(todas / h), d = new Date(); d.setDate(d.getDate() + sem * 7); return { falta: todas, semanas: sem, texto: MES(d) }; };
let soltaAsa = null;
function asaPlana(el, val) { // sem WebGL: a mesma asa vista de cima
  const X = i => 20 + i * 56, y0 = i => 60 + i * 3.2, y1 = i => 250 - i * 6.6;
  el.insertAdjacentHTML("afterbegin", `<svg class="plana" viewBox="0 0 1000 310" aria-hidden="true">${val.map((f, i) => `<path class="pano" d="M${X(i)} ${y0(i)}L${X(i) + 56 * f} ${y0(i + f)}V${y1(i + f)}L${X(i)} ${y1(i)}Z"/>`).join("")}<path d="M${X(0)} ${y0(0)}L${X(17)} ${y0(17)}V${y1(17)}L${X(0)} ${y1(0)}M${X(0)} 112L${X(17)} 121M${X(0)} 178L${X(17)} 131"/>${Array.from({ length: 18 }, (_, i) => `<path d="M${X(i)} ${y0(i)}V${y1(i)}"/>`).join("")}</svg>`);
}
function vInicio() {
  const T = TEC(), at = P.atual(), prox = P.proximaAula(), cartas = P.cartas().length, m = P.km() / 100, tot = P.total() / 100, novo = m === 0, h = E.ler("cfg:horas", 12);
  const sit = at && P.situacao(at), proj = at?.projetos.find(p => p.nivel === "essencial" && E.ler("proj:" + p.id) !== "pronto"), sem = semana(), minSem = sem.reduce((a, d) => a + d.min, 0), teto = Math.max(60, h * 60 / 5, ...sem.map(d => d.min)), viva = E.ler("cfg:sessao");
  const chama = prox ? { u: "#a-" + prox.id, t: novo ? "Começar pela primeira aula" : "Continuar: " + prox.titulo } : { u: "#e-" + (at || T[16]).id, t: at ? "Concluir " + at.nome : "Rever o projeto final" };
  tela.innerHTML = `
  <section class="abertura"><div class="palco" id="palco"><div id="etiqueta" aria-hidden="true" hidden><b></b><span></span></div></div>
    <div class="dizeres"><h1>De zero a engenheiro de IA</h1><p class="medida"><b>${br(m, 2)} m</b> de ${br(tot, 2)} m de envergadura</p><a class="botao claro" href="${chama.u}">${esc(chama.t)}</a></div>
    ${novo ? `<div class="verbete"><p><b>alar</b> <i>v. e adj.</i></p><ol><li>Dar asas a.</li><li>Erguer, fazer subir.</li><li>Próprio da asa: <i>estrutura alar.</i></li></ol><p>Cada hora de estudo aqui estende a sua asa em um centímetro.</p></div>` : `<div class="verbete"><p><b>Esta semana</b></p><p>${minSem ? `${horas(minSem)} de ${h} h registradas.` : "Nenhuma sessão registrada ainda."} ${P.sequencia() > 1 ? `${P.sequencia()} dias seguidos de estudo.` : ""}</p></div>`}
    <div class="percurso"><p id="leitor" aria-live="polite"></p><label class="so-leitor" for="varre">Percorrer os módulos da asa</label><input id="varre" type="range" min="0" max="16" step="1" value="${at ? T.indexOf(at) : 16}"><div class="fases" aria-hidden="true">${FASES.map(f => `<span style="flex:${T.filter(s => s.fase === f.id).length}">${f.nome}</span>`).join("")}</div></div></section>
  <section class="banda hoje"><div class="agenda"><h2>Sessão de hoje</h2><ol>
      <li class="${cartas ? "" : "feito"}"><a href="#revisao"><b>${cartas ? `Revisar ${plural(cartas, "cartão", "cartões")}` : "Revisão em dia"}</b><span>${cartas ? `Uns ${Math.max(2, Math.round(cartas * .4))} minutos, antes de aprender coisa nova` : "Os cartões voltam nos próximos dias"}</span></a></li>
      ${prox ? `<li><a href="#a-${prox.id}"><b>${esc(prox.titulo)}</b><span>Aula ${prox.n} de ${Z.porId[prox.est].aulas.length} de ${esc(Z.porId[prox.est].nome)}, ${prox.min} minutos</span></a></li>` : ""}
      ${proj ? `<li><a href="#e-${at.id}" data-ir="projetos"><b>${esc(proj.titulo)}</b><span>Projeto essencial de ${esc(at.nome)}, ${proj.horas} horas no total</span></a></li>` : at && !sit.post ? `<li><a href="#e-${at.id}" data-ir="posts"><b>Publicar um post</b><span>Ensine algo de ${esc(at.nome)}</span></a></li>` : ""}
    </ol><button class="pri" data-ses>${viva ? "Encerrar sessão" : "Iniciar sessão"}</button></div>
    <div class="ritmo"><h2>${horas(minSem)} esta semana</h2><div class="dias">${sem.map(d => `<div class="${d.hoje ? "este" : ""}" title="${horas(d.min)}"><i><b style="height:${100 * d.min / teto}%"></b></i><span>${d.nome}</span><span class="so-leitor">${horas(d.min)}</span></div>`).join("")}</div>
      <label class="faixa" for="horas"><span>Meta semanal</span><input id="horas" type="range" min="4" max="40" value="${h}"><output>${h} h</output></label><p id="previsao"></p></div></section>
  <section class="banda programa"><h2>O programa</h2><p class="intro">Dezessete nervuras dão a forma da asa. Cada furo é uma aula, preenchido quando você conclui.</p>${FASES.map(f => `<div class="fase"><header><h3>${f.nome}</h3><p>${f.texto}</p></header><ul>${T.filter(s => s.fase === f.id).map(s => { const x = P.situacao(s); return `<li class="${x.completa ? "completa" : s === at ? "atual" : ""}"><a href="#e-${s.id}"><div class="corte" style="width:${100 - 50 * T.indexOf(s) / 16}%">${nerv(s)}</div><div><b>${esc(s.titulo)}</b><p>${esc(s.resumo)}</p></div><span>${s.horas} h<small>${x.completa ? "Concluído" : x.iniciada ? Math.round(x.f * 100) + "% feito" : s === at ? "Você está aqui" : ""}</small></span></a></li>`; }).join("")}</ul></div>`).join("")}</section>
  <section class="banda vigas"><h2>As duas longarinas</h2><p class="intro">São as vigas que atravessam a asa inteira e seguram todas as nervuras. Reserve um pouco para elas toda semana, do começo ao fim.</p>${[["i", "Inglês"], ["c", "Carreira"]].map(([l, n]) => `<div class="viga"><h3>${n}</h3><ol>${ESTACOES.filter(s => s.linha === l).map(s => { const x = P.situacao(s); return `<li style="--f:${x.f * 100}%"><a href="#e-${s.id}"><b>${esc(s.titulo.replace(/^Inglês: /, "").replace(/^./, c => c.toUpperCase()))}</b><span>${s.horas} h, junto de ${esc(Z.porId[s.junto].nome)}</span></a></li>`; }).join("")}</ol></div>`).join("")}</section>
  <section class="banda fecho"><h2>Um módulo só fecha com trabalho feito</h2><dl><div><dt>Aulas</dt><dd>Lidas, com os laboratórios resolvidos por você.</dd></div><div><dt>Prova</dt><dd>80% ou mais. Pode repetir.</dd></div><div><dt>Projeto</dt><dd>O essencial, no seu GitHub, com README.</dd></div><div><dt>Post</dt><dd>Um texto no LinkedIn que ensina o que você aprendeu.</dd></div></dl></section>`;
  // asa e percurso
  const palco = $("#palco"), varre = $("#varre"), leitor = $("#leitor"), val = T.map(s => P.situacao(s).f), iat = at ? T.indexOf(at) : -1;
  const etiq = $("#etiqueta"); let foco = -1;
  const poe = () => { // prende a etiqueta ao topo da nervura em destaque
    if (foco < 0 || etiq.hidden || !Asa.ativa()) return;
    const p = Asa.ponto(foco, .3), L = etiq.offsetWidth, W = palco.clientWidth, x = Math.max(12, Math.min(W - L - 12, p.x - 28));
    etiq.style.transform = `translate(${Math.round(x)}px,${Math.round(Math.max(4, p.y - etiq.offsetHeight - 26))}px)`; etiq.style.setProperty("--h", Math.round(p.x - x) + "px");
  };
  const conta = (i, quieto) => {
    const s = T[i], x = val[i], c = chegada(+$("#horas").value, i + 1), np = T.slice(0, i + 1).reduce((a, s) => a + s.projetos.filter(p => p.nivel === "essencial").length, 0);
    leitor.innerHTML = `<a href="#e-${s.id}">${esc(s.titulo)}</a><span>${x >= .999 ? "Concluído." : `${i === iat ? "Você está aqui. " : ""}No seu ritmo, você conclui em <b>${c.texto}</b>, com ${plural(np, "projeto", "projetos")} no portfólio.`}</span>`;
    foco = quieto ? -1 : i; etiq.hidden = quieto || !Asa.ativa(); $("b", etiq).textContent = s.titulo; $("span", etiq).textContent = `${s.horas} horas, ${plural(s.aulas.length, "aula", "aulas")}`; poe();
    varre.value = i; varre.setAttribute("aria-valuetext", s.titulo); if (!quieto) Asa.focar(i);
  };
  const liga = () => { if (!palco.isConnected) return true; return Asa.montar(palco, { furos: T.map(s => s.aulas.length), valores: val, atual: iat, aoPassar: i => conta(i), aoClicar: i => ir("e-" + T[i].id), aoMover: poe }); };
  if (!liga()) { const t = $("#three"); if (!window.THREE && t && !t.dataset.falhou) { soltaAsa = ok => { if (palco.isConnected && !(ok && liga())) asaPlana(palco, val); }; } else asaPlana(palco, val); }
  varre.oninput = () => conta(+varre.value);
  $("[data-ses]").onclick = () => bSes.onclick();
  const prev = v => { const c = chegada(v); $("#previsao").innerHTML = c.falta > 0 ? `Nesse ritmo a asa fica completa em <b>${c.texto}</b>, daqui a ${c.semanas} semanas.` : "Asa completa."; };
  $("#horas").oninput = e => { e.target.nextElementSibling.value = e.target.value + " h"; prev(+e.target.value); conta(+varre.value, true); };
  $("#horas").onchange = e => E.gravar("cfg:horas", +e.target.value, true);
  prev(h); conta(iat < 0 ? 16 : iat, true);
}
{ const t = $("#three"); if (t) { t.addEventListener("load", () => soltaAsa?.(true)); t.addEventListener("error", () => { t.dataset.falhou = 1; soltaAsa?.(false); }); } }

// ---------- peças ----------
const quizHTML = (q, nome = "q") => { const r = E.ler("quiz:" + q.id); return `<fieldset class="quiz" data-q="${q.id}"><legend>${Z.linha(q.p)}</legend>${q.o.map((o, i) => `<button type="button" data-o="${i}">${Z.linha(o.v)}</button>`).join("")}<p class="porque" aria-live="polite" hidden></p>${r ? '<span class="ja">Você já acertou esta</span>' : ""}</fieldset>`; };
function ligaQuiz(raiz, q, aoResponder) {
  const f = $(`[data-q="${q.id}"]`, raiz), pq = $(".porque", f);
  $$("[data-o]", f).forEach(b => b.onclick = () => {
    const ok = q.o[b.dataset.o].ok;
    b.classList.add(ok ? "certa" : "errada");
    if (aoResponder) { $$("[data-o]", f).forEach((x, i) => { x.disabled = true; if (q.o[i].ok) x.classList.add("certa"); }); }
    else if (ok) $$("[data-o]", f).forEach(x => x.disabled = true); else b.disabled = true;
    pq.hidden = false; pq.innerHTML = `<b>${ok ? "Certo." : aoResponder ? "Não era essa." : "Ainda não. Tente outra."}</b> ${ok || aoResponder ? Z.linha(q.x) : ""}`;
    if (ok) E.gravar("quiz:" + q.id, 1, true);
    E.marcaDia(); aoResponder?.(ok);
  });
}
const recursoHTML = (r, comEst) => `<li class="recurso"><span class="tipo ${esc(r.tipo)}">${({ livro: "Livro", curso: "Curso", video: "Vídeo", leitura: "Leitura" })[r.tipo] || esc(r.tipo)}</span><div><a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.titulo)}</a><p class="meta">${esc(r.autor)}. ${r.lang === "pt" ? "Em português" : "Em inglês"}, ${esc(r.custo)}.${comEst ? ` Módulo <a href="#e-${r.est}">${esc(Z.porId[r.est].nome)}</a>.` : ""}</p><p>${Z.linha(r.nota)}</p></div></li>`;

const projetoHTML = (p, comEst) => { const st = E.ler("proj:" + p.id, "fazer"), url = E.ler(`txt:${p.est}/url-${p.id}`, ""); return `<details class="projeto" data-p="${p.id}"><summary><b>${esc(p.titulo)}</b><span>${p.nivel === "essencial" ? "Essencial" : "Extra"}, ${p.horas} h${comEst ? ", " + esc(Z.porId[p.est].nome) : ""}</span><em class="${st}">${({ fazer: "A fazer", fazendo: "Fazendo", pronto: "Pronto" })[st]}</em></summary>
  <div class="corpo texto">${Z.md(p.texto)}
  <div class="controle"><div class="seg" role="group" aria-label="Situação do projeto">${[["fazer", "A fazer"], ["fazendo", "Fazendo"], ["pronto", "Pronto"]].map(([k, v]) => `<button data-st="${k}" aria-pressed="${st === k}">${v}</button>`).join("")}</div>
  <label for="u-${p.id}">Link do repositório</label><input id="u-${p.id}" type="url" inputmode="url" placeholder="https://github.com/voce/projeto" value="${esc(url)}">
  <label for="r-${p.id}">Revisão do tutor: cole seu README ou um trecho de código</label><textarea id="r-${p.id}" rows="4">${esc(E.ler(`txt:${p.est}/rev-${p.id}`, ""))}</textarea><button data-rev>Pedir revisão</button><div class="retorno texto" hidden></div></div></div></details>`; };
function ligaProjeto(raiz, p) {
  const d = $(`[data-p="${p.id}"]`, raiz), u = $("input", d), t = $("textarea", d);
  u.onchange = () => { const v = u.value.trim(); if (v && !/^https?:\/\//.test(v)) { aviso("O link precisa começar com https://"); return; } E.gravar(`txt:${p.est}/url-${p.id}`, v, true); };
  t.oninput = () => { clearTimeout(t.h); t.h = setTimeout(() => E.gravar(`txt:${p.est}/rev-${p.id}`, t.value.slice(0, 12000), true), 500); };
  $$("[data-st]", d).forEach(b => b.onclick = () => {
    if (b.dataset.st === "pronto" && !u.value.trim()) { aviso("Cole o link do repositório antes de marcar como pronto."); u.focus(); return; }
    u.onchange(); E.gravar("proj:" + p.id, b.dataset.st, true); E.marcaDia();
    $$("[data-st]", d).forEach(x => x.setAttribute("aria-pressed", x === b));
    const em = $("summary em", d); em.className = b.dataset.st; em.textContent = b.textContent;
    if (b.dataset.st === "pronto") { aviso("Projeto pronto. Agora mostre: escolha um post."); }
    atualizaCarimbos(p.est);
  });
  $("[data-rev]", d).onclick = e => {
    if (t.value.trim().length < 40) { aviso("Cole um pouco mais de texto para a revisão ser útil."); t.focus(); return; }
    Tutor.responder(e.target, $(".retorno", d), `Revise este projeto de portfólio como um engenheiro experiente que entrevista juniores.\n\nEnunciado e critérios:\n${p.texto}\n\nO que a pessoa enviou:\n<envio>\n${t.value.slice(0, 12000)}\n</envio>\n\nDiga, em até 220 palavras: quais critérios de "Pronto quando" parecem atendidos, quais faltam ou não dá para ver, os dois ajustes de maior efeito, e uma pergunta de entrevista que este projeto provocaria. Não invente o que não está no envio.`);
  };
}
const postHTML = (p, comEst) => { const st = E.ler("post:" + p.id), txt = E.ler(`txt:${p.est}/post-${p.id}`, p.texto); return `<article class="post" data-post="${p.id}"><header><h4>${esc(p.titulo)}</h4><span>${comEst ? esc(Z.porId[p.est].nome) : ""}${st === "publicado" ? " Publicado" : ""}</span></header><textarea id="p-${p.id}" aria-label="Texto do post: ${esc(p.titulo)}" rows="${Math.min(20, txt.split("\n").length + 1)}">${esc(txt)}</textarea><p class="conta"></p><div class="acoes"><button class="pri" data-copy>Copiar post</button><button data-revp>Revisar com o tutor</button><button data-pub>${st === "publicado" ? "Desmarcar" : "Já publiquei"}</button><button data-orig>Voltar ao modelo</button></div><div class="retorno texto" hidden></div></article>`; };
function ligaPost(raiz, p) {
  const a = $(`[data-post="${p.id}"]`, raiz), t = $("textarea", a), c = $(".conta", a), k = `txt:${p.est}/post-${p.id}`;
  const faltam = () => (t.value.match(/\[[^\]]*\]/g) || []).length;
  const conta = () => { const f = faltam(); c.textContent = `${t.value.length} caracteres. ` + (f ? `${f === 1 ? "Falta" : "Faltam"} ${plural(f, "espaço", "espaços")} [ ] com o seu caso.` : "Pronto para publicar."); c.classList.toggle("falta", f > 0); };
  conta();
  t.oninput = () => { conta(); clearTimeout(t.h); t.h = setTimeout(() => E.gravar(k, t.value, true), 500); };
  $("[data-copy]", a).onclick = async () => { try { await navigator.clipboard.writeText(t.value); aviso(faltam() ? "Copiado. Preencha os espaços [ ] antes de publicar." : "Copiado. Cole no LinkedIn."); } catch { t.select(); aviso("Não consegui copiar. O texto está selecionado: use Ctrl+C."); } };
  $("[data-orig]", a).onclick = () => { t.value = p.texto; t.oninput(); };
  $("[data-pub]", a).onclick = () => { const pub = E.ler("post:" + p.id) !== "publicado"; if (pub && faltam()) { aviso("Ainda há espaços [ ] no texto. Preencha com o seu caso."); t.focus(); return; } E.gravar("post:" + p.id, pub ? "publicado" : 0, true); E.marcaDia(); $("[data-pub]", a).textContent = pub ? "Desmarcar" : "Já publiquei"; $("header span", a).textContent = pub ? "Publicado" : ""; aviso(pub ? "Post marcado como publicado." : "Desmarcado."); atualizaCarimbos(p.est); };
  $("[data-revp]", a).onclick = e => Tutor.responder(e.target, $(".retorno", a), `Revise este post de LinkedIn de uma pessoa que está aprendendo engenharia de IA. Avalie: a primeira linha prende? A explicação está tecnicamente correta? O que cortar? Parece escrito por uma pessoa? Não reescreva tudo: dê até quatro sugestões objetivas e, se a primeira linha for fraca, duas alternativas. Se houver espaços entre colchetes, lembre que devem ser preenchidos com dados reais, nunca inventados.\n\n<post>\n${t.value}\n</post>`);
}

// ---------- módulo ----------
const ETAPAS = [["aulas", "Aulas"], ["prova", "Prova"], ["projeto", "Projeto"], ["post", "Post"]];
const etapas = s => { const x = P.situacao(s), d = { aulas: `${x.aulas} de ${x.totalAulas}`, prova: x.prova ? x.prova + "%" : "mínimo de 80%", projeto: `${x.proj} de ${x.totalProj}`, post: x.post ? "publicado" : "1 a publicar" }; return ETAPAS.map(([k, n]) => `<li class="${x.ok[k] ? "ok" : ""}"><a href="#e-${s.id}" data-ir="${k === "projeto" ? "projetos" : k === "post" ? "posts" : k}">${x.ok[k] ? CERTO : ""}<b>${n}</b><span>${d[k]}</span></a></li>`).join(""); };
function atualizaCarimbos(id) {
  const c = $(`[data-car="${id}"]`); if (!c) return;
  const s = Z.porId[id], antes = c.dataset.ok === "1", x = P.situacao(s);
  c.innerHTML = etapas(s); c.dataset.ok = x.completa ? "1" : "0"; $(".concluido")?.toggleAttribute("hidden", !x.completa);
  if (x.completa && !antes) { aviso(`${s.nome} concluído. A asa ganhou ${br(s.horas / 100, 2)} m.`); $(".concluido")?.scrollIntoView({ block: "center" }); }
}
function vEstacao(id) {
  const s = Z.porId[id]; if (!s) return ir("inicio");
  const L = ESTACOES.filter(e => e.linha === s.linha), i = L.indexOf(s), a = L[i - 1], d = L[i + 1], x = P.situacao(s), prox = s.aulas.find(a => !E.ler("aula:" + a.id)), F = Perfil.furos(s.aulas.length);
  tela.innerHTML = `
  <section class="capa"><div class="capa-t"><p class="onde">${EIXO[s.linha]} ${i + 1} de ${L.length}</p><h1>${esc(s.titulo)}</h1><p>${esc(s.resumo)}</p>${prox ? `<a class="botao claro" href="#a-${prox.id}">${x.aulas ? "Continuar aulas" : "Começar aulas"}</a>` : ""}</div>
    <figure class="planta"><div>${nerv(s)}${s.aulas.map((l, k) => `<a class="${E.ler("aula:" + l.id) ? "on" : ""}" href="#a-${l.id}" style="left:${(F[k].x * 100 + 1) / 1.02}%;top:${(12.5 - F[k].y * 100) / .175}%" title="${esc(l.titulo)}" aria-label="Aula ${l.n}: ${esc(l.titulo)}">${l.n}</a>`).join("")}</div><figcaption><span>${s.horas} horas</span></figcaption></figure></section>
  <ol class="etapas" data-car="${s.id}" data-ok="${x.completa ? 1 : 0}">${etapas(s)}</ol>
  <section class="banda concluido" ${x.completa ? "" : "hidden"}><h2>Módulo concluído. Mais ${br(s.horas / 100, 2)} m de envergadura.</h2><p>Aulas, prova, projeto e post. Isso ninguém tira de você.</p><div class="acoes"><a class="botao claro" href="#inicio">Ver a asa</a>${d ? `<a class="botao" href="#e-${d.id}">Seguir para ${esc(d.nome)}</a>` : ""}</div></section>
  <section class="banda" id="s-aulas"><div class="dupla"><div><h2>Aulas</h2><ol class="aulas">${s.aulas.map(a => { const f = E.ler("aula:" + a.id); return `<li class="${f ? "feita" : ""}"><a href="#a-${a.id}"><i>${f ? CERTO : a.n}</i><b>${esc(a.titulo)}</b><span>${a.min} min</span></a></li>`; }).join("")}</ol></div>
    <div><h2>Onde vão as ${s.horas} horas</h2><div class="plano">${s.plano.map(p => `<div><span>${esc(p.t)}</span><i><b style="width:${100 * p.h / Math.max(...s.plano.map(q => q.h))}%"></b></i><em>${p.h} h</em></div>`).join("")}</div><p class="nota">As aulas daqui dão a base: ${minutosAula(s)} minutos de leitura, mais os exercícios. O volume vem da prática e do material indicado.</p></div></div></section>
  <section class="banda suave" id="s-biblioteca"><h2>Livros, cursos, vídeos e leituras</h2><ul class="recursos">${s.recursos.map(r => recursoHTML(r)).join("")}</ul><div class="novidades"><p>Este tema muda rápido. O tutor pode procurar o que saiu recentemente.</p><button data-nov>Buscar novidades na web</button><div class="retorno texto" hidden></div></div></section>
  <section class="banda" id="s-prova"><h2>Prova</h2><div id="prova"><p>${plural(s.aulas.reduce((n, a) => n + a.quiz.length, 0), "pergunta", "perguntas")}, uma chance em cada. Passa com 80%.${x.prova ? ` Sua melhor nota: <b>${x.prova}%</b>.` : ""}</p><button class="pri" data-prova>${x.prova ? "Refazer prova" : "Fazer prova"}</button></div></section>
  <section class="banda suave" id="s-projetos"><h2>Projetos para o GitHub</h2><p class="intro">Faça os essenciais. Os extras servem para quem quer ir além ou prefere outro tema.</p>${s.projetos.map(p => projetoHTML(p)).join("")}</section>
  <section class="banda" id="s-posts"><h2>Posts para o LinkedIn</h2><p class="intro">Edite com as suas palavras e preencha os espaços [ ] com o que aconteceu de verdade. Um post publicado fecha esta etapa.</p><div class="posts">${s.posts.map(p => postHTML(p)).join("")}</div></section>
  <nav class="vizinhos" aria-label="Módulos vizinhos">${a ? `<a href="#e-${a.id}"><span>Anterior</span><b>${esc(a.titulo)}</b></a>` : "<span></span>"}${d ? `<a href="#e-${d.id}"><span>Próximo</span><b>${esc(d.titulo)}</b></a>` : "<span></span>"}</nav>`;
  s.projetos.forEach(p => ligaProjeto(tela, p)); s.posts.forEach(p => ligaPost(tela, p));
  const ab = $(".projeto"); if (ab) ab.open = true;
  $("[data-prova]").onclick = () => prova(s);
  $("[data-nov]").onclick = e => Tutor.responder(e.target, $(".novidades .retorno"), `Pesquise na web o que mudou nos últimos seis meses no tema "${s.titulo}" que importe para quem está aprendendo engenharia de IA. Liste até cinco novidades, cada uma com uma frase sobre por que importa, e diga se alguma muda o que se deve estudar. Se possível inclua um recurso gratuito recente em português. Responda em português do Brasil. Diga a data das fontes. Se não achar algo confiável, diga.`, { busca: true });
}
function prova(s) {
  const mist = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
  const qs = mist(s.aulas.flatMap(a => a.quiz)).map(q => ({ ...q, o: mist(q.o) })), cx = $("#prova"); let i = 0, certas = 0; const erradas = [];
  const pergunta = () => {
    const q = qs[i];
    cx.innerHTML = `<p class="nota">Pergunta ${i + 1} de ${qs.length}</p>${quizHTML(q)}<button class="pri" data-seg hidden>${i + 1 < qs.length ? "Próxima" : "Ver resultado"}</button>`;
    $(".ja", cx)?.remove();
    ligaQuiz(cx, q, ok => { if (ok) certas++; else erradas.push(q); const b = $("[data-seg]", cx); b.hidden = false; b.focus(); });
    $("[data-seg]", cx).onclick = () => { i++; i < qs.length ? pergunta() : fim(); };
  };
  const fim = () => {
    const n = Math.round(100 * certas / qs.length); if (n > E.ler("prova:" + s.id, 0)) E.gravar("prova:" + s.id, n, true);
    cx.innerHTML = `<p class="nota-prova"><b>${n}%</b> ${certas} de ${qs.length}. ${n >= 80 ? "Etapa concluída." : "Faltou pouco. Reveja as aulas abaixo e tente de novo."}</p>${erradas.length ? `<ul class="rever">${[...new Set(erradas.map(q => q.id.replace(/-q\d+$/, "")))].map(a => `<li><a href="#a-${a}">${esc(Z.aula[a].titulo)}</a></li>`).join("")}</ul>` : ""}<button class="pri" data-prova>Refazer prova</button>`;
    $("[data-prova]", cx).onclick = () => prova(s); atualizaCarimbos(s.id);
  };
  pergunta();
}

// ---------- aula ----------
function vAula(id) {
  const a = Z.aula[id]; if (!a) return ir("inicio");
  const s = Z.porId[a.est], prox = s.aulas[a.n], feita = E.ler("aula:" + a.id), kx = `txt:${s.id}/explica-${a.id}`;
  tela.innerHTML = `<div class="pagina-aula"><aside class="lado"><a class="volta" href="#e-${s.id}">${esc(s.titulo)}</a>${nerv(s)}<ol class="aulas mini">${s.aulas.map(b => { const f = E.ler("aula:" + b.id); return `<li class="${f ? "feita" : ""} ${b === a ? "esta" : ""}"><a href="#a-${b.id}" ${b === a ? 'aria-current="page"' : ""}><i>${f ? CERTO : b.n}</i><b>${esc(b.titulo)}</b></a></li>`; }).join("")}</ol></aside>
  <article class="texto"><p class="onde">Aula ${a.n} de ${s.aulas.length}, ${a.min} minutos</p><h1>${esc(a.titulo)}</h1>
  ${a.partes.map(p => p.t === "md" ? Z.md(p.v) : p.t === "fig" ? `<figure class="fig" data-fig="${esc(p.v)}"></figure>` : p.t === "quiz" ? quizHTML(p.v) : Lab.html(p.v)).join("")}
  <section class="explica"><h2>Explique com suas palavras</h2><p>Sem olhar a aula, como você explicaria isso para um colega? Três frases bastam.</p><textarea id="explica" rows="4">${esc(E.ler(kx, ""))}</textarea><div class="acoes"><button data-av>Receber retorno do tutor</button></div><div class="retorno texto" hidden></div></section>
  <div class="fim"><button class="pri" data-fim>${feita ? "Aula concluída" : "Concluir aula"}</button>${prox ? `<a href="#a-${prox.id}">Próxima: ${esc(prox.titulo)}</a>` : `<a href="#e-${s.id}" data-ir="prova">Ir para a prova</a>`}</div></article></div>`;
  $$("[data-fig]").forEach(f => Fig[f.dataset.fig]?.(f));
  a.quiz.forEach(q => ligaQuiz(tela, q));
  a.partes.filter(p => p.t === "lab").forEach(p => Lab.montar(tela, p.v));
  const t = $("#explica");
  t.oninput = () => { clearTimeout(t.h); t.h = setTimeout(() => E.gravar(kx, t.value, true), 500); };
  $("[data-av]").onclick = e => {
    if (t.value.trim().length < 30) { aviso("Escreva pelo menos uma ou duas frases."); t.focus(); return; }
    Tutor.responder(e.target, $(".explica .retorno"), `A pessoa leu a aula abaixo e escreveu, de memória, uma explicação. Em até 130 palavras: diga o que está correto, corrija o que estiver errado (sem suavizar erro técnico), aponte a ideia mais importante que faltou e termine com uma pergunta que a faça pensar.\n\n<aula titulo="${a.titulo}">\n${textoAula(a)}\n</aula>\n\n<explicacao>\n${t.value}\n</explicacao>`);
  };
  $("[data-fim]").onclick = () => {
    if (!E.ler("aula:" + a.id)) { const antes = P.km(); E.gravar("aula:" + a.id, 1, true); E.marcaDia(); aviso(`Aula concluída. Mais ${br(P.km() - antes, 1)} cm de envergadura e ${plural(a.cartas.length, "cartão", "cartões")} na revisão.`); }
    if (prox) ir("a-" + prox.id); else ir("e-" + s.id, s.aulas.every(b => E.ler("aula:" + b.id)) ? "prova" : "aulas");
  };
  Tutor.contexto({ titulo: a.titulo, texto: textoAula(a) });
}
const textoAula = a => a.partes.map(p => p.t === "md" ? p.v : p.t === "lab" ? `Exercício "${p.v.titulo}":\n${p.v.ini}` : "").join("\n").trim();

// ---------- revisão ----------
function vRevisao() {
  const fila = P.cartas(), total = fila.length, todas = Object.values(Z.carta).filter(c => E.ler("aula:" + c.aula)).length;
  const cx = document.createElement("section"); cx.className = "banda revisao"; tela.replaceChildren(cx);
  const vez = () => {
    const c = fila[0];
    if (!c) { cx.innerHTML = `<h1>Revisão</h1><p class="intro">${todas ? `${total ? "Terminou por hoje." : "Nada para revisar hoje."} Você tem ${plural(todas, "cartão", "cartões")} em circulação. Eles voltam em 1, 3, 7, 16 e 35 dias, conforme você lembra.` : "Conclua uma aula e os cartões dela aparecem aqui. Revisar em dias espaçados fixa muito mais do que reler."}</p><a class="botao pri" href="${P.proximaAula() ? "#a-" + P.proximaAula().id : "#inicio"}">Ir para a próxima aula</a>`; return; }
    cx.innerHTML = `<h1>Revisão</h1><p class="intro">${plural(fila.length, "cartão restante", "cartões restantes")}. Responda em voz alta antes de virar.</p><div class="carta"><span>${esc(Z.porId[c.est].nome)}</span><p class="frente">${Z.linha(c.f)}</p><p class="verso" hidden>${Z.linha(c.v)}</p></div><div class="acoes centro"><button class="pri" data-v>Mostrar resposta</button></div>`;
    $("[data-v]", cx).onclick = () => { $(".verso", cx).hidden = false; $(".acoes", cx).innerHTML = `<button data-n="0">Errei</button><button data-n="1">Foi difícil</button><button class="pri" data-n="2">Lembrei</button>`; $$("[data-n]", cx).forEach(b => b.onclick = () => { fila.shift(); P.responde(c, +b.dataset.n); if (b.dataset.n === "0") fila.push(c); vez(); }); $("[data-n='2']", cx).focus(); };
  };
  vez();
}

// ---------- projetos, linkedin, biblioteca ----------
function vProjetos() {
  const T = Object.values(Z.projeto), n = st => T.filter(p => E.ler("proj:" + p.id) === st).length, f = E.ler("cfg:fp", "todos");
  const passa = p => { const st = E.ler("proj:" + p.id, "fazer"); return f === "todos" || (f === "essenciais" ? p.nivel === "essencial" : st === f); };
  tela.innerHTML = `<section class="banda"><h1>Projetos</h1><p class="intro">São o que mais pesa para um recrutador técnico. ${plural(n("pronto"), "pronto", "prontos")}, ${n("fazendo")} em andamento, ${T.length} no total. No perfil do GitHub, fixe os quatro melhores e não todos.</p><div class="seg" role="group" aria-label="Filtrar">${[["todos", "Todos"], ["essenciais", "Essenciais"], ["fazendo", "Fazendo"], ["pronto", "Prontos"]].map(([k, v]) => `<button data-f="${k}" aria-pressed="${f === k}">${v}</button>`).join("")}</div>
  <div class="lista-p">${T.filter(passa).map(p => projetoHTML(p, true)).join("") || "<p class='intro'>Nenhum projeto aqui ainda. Abra um e marque como Fazendo.</p>"}</div></section>
  <section class="banda suave"><h2>O README que alguém lê até o fim</h2><ol class="regras-lista"><li><b>Uma frase:</b> o que faz e para quem.</li><li><b>Imagem ou vídeo curto</b> do projeto funcionando.</li><li><b>Resultado com número</b> e como você mediu.</li><li><b>Como rodar</b> em até três comandos.</li><li><b>Uma decisão difícil</b> e o motivo da escolha.</li><li><b>Limitações.</b> Dizer o que não funciona dá credibilidade.</li><li><b>Uso de IA:</b> o que você delegou e como conferiu.</li></ol></section>`;
  T.filter(passa).forEach(p => ligaProjeto(tela, p));
  $$("[data-f]").forEach(b => b.onclick = () => { E.gravar("cfg:fp", b.dataset.f, true); vProjetos(); });
}
function vLinkedin() {
  const T = Object.values(Z.post), pub = T.filter(p => E.ler("post:" + p.id) === "publicado"), at = P.atual() || ESTACOES[0], f = E.ler("cfg:fl", "agora");
  const sel = f === "publicados" ? pub : f === "todos" ? T : T.filter(p => E.ler("post:" + p.id) !== "publicado" && (p.est === at.id || E.ler("prova:" + p.est) >= 80 || P.situacao(Z.porId[p.est]).f > .3));
  tela.innerHTML = `<section class="banda"><h1>LinkedIn</h1><p class="intro">Ensine o que acabou de aprender. ${plural(pub.length, "post publicado", "posts publicados")} até aqui, ${T.length} modelos no programa.</p><div class="semana-li"><div><b>Segunda</b><span>Escreva um post de um módulo já feito.</span></div><div><b>Terça a quinta</b><span>Publique em um desses dias. Responda a todos os comentários.</span></div><div><b>Todo dia</b><span>Um comentário útil no post de alguém da área.</span></div><div><b>Sexta</b><span>Anote o que rendeu conversa. Repita o formato.</span></div></div>
  <div class="seg" role="group" aria-label="Filtrar">${[["agora", "Para agora"], ["todos", "Todos"], ["publicados", "Publicados"]].map(([k, v]) => `<button data-f="${k}" aria-pressed="${f === k}">${v}</button>`).join("")}</div>
  <div class="posts">${sel.map(p => postHTML(p, true)).join("") || "<p class='intro'>Nenhum post publicado ainda. O primeiro é o mais difícil.</p>"}</div></section>
  <section class="banda suave"><h2>Antes de publicar</h2><ol class="regras-lista"><li>A primeira linha funciona sozinha?</li><li>Há um detalhe que só você teria?</li><li>Todo número foi medido por você ou tem fonte?</li><li>Dá para cortar um terço?</li><li>Você consegue responder uma pergunta difícil sobre isso?</li></ol><p>O perfil completo, com título, resumo e destaques, está na módulo <a href="#e-vitrine">Vitrine</a>.</p></section>`;
  sel.forEach(p => ligaPost(tela, p));
  $$("[data-f]").forEach(b => b.onclick = () => { E.gravar("cfg:fl", b.dataset.f, true); vLinkedin(); });
}
let busca = { q: "", tipo: "", pt: false, gratis: false };
function vBiblioteca() {
  const R = ESTACOES.flatMap(s => s.recursos);
  tela.innerHTML = `<section class="banda"><h1>Biblioteca</h1><p class="intro">${R.length} indicações escolhidas por módulo. Busque também dentro das aulas.</p><div class="filtros"><input id="b-q" type="search" placeholder="Buscar: embeddings, Docker, inglês…" aria-label="Buscar" value="${esc(busca.q)}"><select id="b-t" aria-label="Tipo">${[["", "Todos os tipos"], ["livro", "Livros"], ["curso", "Cursos"], ["video", "Vídeos"], ["leitura", "Leituras"]].map(([k, v]) => `<option value="${k}" ${k === busca.tipo ? "selected" : ""}>${v}</option>`).join("")}</select><label class="liga"><input type="checkbox" id="b-pt" ${busca.pt ? "checked" : ""}> Em português</label><label class="liga"><input type="checkbox" id="b-g" ${busca.gratis ? "checked" : ""}> Grátis</label></div><div id="b-r"></div></section>`;
  const lista = () => {
    busca = { q: $("#b-q").value, tipo: $("#b-t").value, pt: $("#b-pt").checked, gratis: $("#b-g").checked };
    const q = semA(busca.q.trim()), r = R.filter(x => (!busca.tipo || x.tipo === busca.tipo) && (!busca.pt || x.lang === "pt") && (!busca.gratis || x.custo === "grátis") && (!q || semA(x.titulo + x.autor + x.nota + Z.porId[x.est].titulo).includes(q)));
    const au = q.length > 2 ? Object.values(Z.aula).filter(a => semA(a.titulo + " " + textoAula(a)).includes(q)).slice(0, 8) : [];
    $("#b-r").innerHTML = `${au.length ? `<h2>Nas aulas</h2><ul class="rever">${au.map(a => `<li><a href="#a-${a.id}">${esc(a.titulo)}</a> <span class="nota">${esc(Z.porId[a.est].nome)}</span></li>`).join("")}</ul><h2>Indicações</h2>` : ""}<ul class="recursos">${r.map(x => recursoHTML(x, true)).join("")}</ul>${r.length ? "" : `<p class="intro">Nada com esses filtros.${au.length ? "" : " Tente outra palavra ou pergunte ao tutor."}</p>`}`;
  };
  $$("#b-q,#b-t,#b-pt,#b-g").forEach(e => e.oninput = lista); lista();
}

// ---------- mercado ----------
function vMercado() {
  const b = (n, v, max = 100, un = "%") => `<div><span>${n}</span><i><b style="width:${100 * v / max}%"></b></i><em>${String(v).replace(".", ",")}${un}</em></div>`;
  const f = (t, u) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
  tela.innerHTML = `<section class="banda"><h1>O mercado contrata quem prova que funciona</h1><p class="intro">Retrato de dezembro de 2026. Engenharia de IA cresce no Brasil, a porta de entrada está mais estreita, e o que abre essa porta é projeto medido e publicado.</p>
  <div class="dupla"><div><h2>O que as vagas pedem</h2><div class="plano">${b("Experiência com LLMs", 63)}${b("Python", 59)}${b("Evals", 56)}${b("Agentes", 50)}${b("RAG", 26)}</div><p class="nota">Análise de 390 vagas de engenharia de IA. Fonte: ${f("DEV Community, 2026", "https://dev.to/ali_82f3409ed625e8ba8515b/ai-engineer-roadmap-2026-what-390-job-postings-actually-require-3jdo")}. Outros levantamentos dão mais peso a RAG, então trate como ordem de grandeza.</p></div>
  <div><h2>Como os devs usam IA</h2><div class="plano">${b("Usam de alguma forma", 83)}${b("Validam rodando o código", 76)}${b("Confiam só se der para verificar", 48)}${b("Confiam até em decisões importantes", 6.6)}</div><p class="nota">Fonte: ${f("Stack Overflow Developer Survey 2026", "https://survey.stackoverflow.co/2026/ai")}.</p></div></div></section>
  <section class="banda suave"><h2>O que mudou, e como o programa responde</h2><div class="scroll"><table class="stack"><thead><tr><th>O que está acontecendo</th><th>O que isso pede de você</th><th>Onde você treina</th></tr></thead><tbody>
  <tr><td>Engenheiro(a) de IA lidera o ranking Empregos em Alta 2026 do LinkedIn no Brasil (${f("Forbes", "https://forbes.com.br/carreira/2026/01/empregos-em-alta-para-2026-linkedin-lista-as-profissoes-que-mais-crescem-no-brasil/")})</td><td>Saber LLM, RAG e frameworks como LangChain, citados entre as competências mais comuns</td><td><a href="#e-llm">LLMs</a>, <a href="#e-rag">RAG</a>, <a href="#e-agentes">Agentes</a></td></tr>
  <tr><td>Emprego de jovens nas funções mais expostas à IA caiu 13% em termos relativos, segundo estudo de Stanford de 2025 (${f("IEEE Spectrum", "https://spectrum.ieee.org/ai-impact-on-job-market")})</td><td>Chegar com prova de trabalho, não só com certificado</td><td><a href="#projetos">Projetos</a> e <a href="#e-producao">Produção</a></td></tr>
  <tr><td>Agentes escrevem boa parte do código, e pessoas especificam e revisam</td><td>Ler código, testar e escrever boas especificações</td><td><a href="#e-pyprof">Python pro</a>, <a href="#e-dev-ia">Dev com IA</a></td></tr>
  <tr><td>Aprender só pedindo código reduz a compreensão: 50% contra 67% em um experimento (${f("Anthropic", "https://www.anthropic.com/research/AI-assistance-coding-skills")})</td><td>Programar à mão no começo e usar IA para perguntar</td><td><a href="#a-partida-3">Como estudar</a></td></tr>
  <tr><td>Algumas empresas, como Meta e Canva, têm entrevistas com IA permitida; muitas ainda proíbem (${f("Interview Cake", "https://www.interviewcake.com/ai-assisted-coding-interview")})</td><td>Treinar dos dois jeitos e perguntar a regra antes</td><td><a href="#e-contratacao">Vaga</a>, <a href="#e-en-entrevista">Entrevista</a></td></tr></tbody></table></div></section>
  <section class="banda"><div class="dupla"><div><h2>Uma vaga júnior real</h2><p>EY, São Paulo, aberta em novembro de 2026 (${f("anúncio", "https://careers.ey.com/job-invite/1761293/")}). Pedia:</p><ul class="lista"><li>Graduação concluída ou <b>em andamento</b>, como a sua</li><li>Python, valendo <b>projetos pessoais</b></li><li>Consumo de APIs REST</li><li>LLMs, RAG com embeddings e busca híbrida</li><li>Noções de Docker, de uma nuvem e de MCP</li><li>Inglês intermediário para leitura técnica</li></ul><p>Todos os itens têm módulo neste programa.</p></div>
  <div><h2>Salário: use com cautela</h2><div class="plano">${b("Glassdoor, média júnior", 5, 15, " mil")}${b("Guias de carreira, piso SP", 8, 15, " mil")}${b("Guias de carreira, teto SP", 15, 15, " mil")}</div><p class="nota">Valores mensais aproximados em reais para nível júnior. O ${f("Glassdoor", "https://www.glassdoor.com.br/Sal%C3%A1rios/engenheiro-junior-inteligencia-artificial-sal%C3%A1rio-SRCH_KO0,41.htm")} tinha só 16 relatos em junho de 2026, e os guias não detalham o método.</p><h2>Sem promessa</h2><p>Nenhuma plataforma garante vaga, nem esta. Ela garante que você terá o que mostrar. Muita gente entra por desenvolvimento, dados ou automação e migra para IA dentro da empresa.</p></div></div>
  <div class="novidades"><p>Quer um retrato mais novo?</p><button data-nov>Pesquisar vagas e mudanças recentes</button><div class="retorno texto" hidden></div></div></section>`;
  $("[data-nov]").onclick = e => Tutor.responder(e.target, $(".retorno"), "Pesquise na web o mercado de engenharia de IA no Brasil agora: habilidades mais pedidas em vagas de nível júnior, faixas salariais com fonte, e mudanças dos últimos três meses. Responda em português do Brasil, em até 250 palavras, com datas. Separe o que é dado do que é opinião de blog e diga quando os números divergem.", { busca: true });
}

// ---------- diário ----------
function vDiario() {
  const S = sessoes(), tot = S.reduce((a, s) => a + s.m, 0), ini = new Date(); ini.setHours(12, 0, 0, 0); ini.setDate(ini.getDate() - (ini.getDay() + 6) % 7 - 25 * 7);
  const porDia = {}; for (const s of S) { const k = E.hoje(new Date(s.i)); porDia[k] = (porDia[k] || 0) + s.m; }
  const cel = Array.from({ length: 182 }, (_, i) => { const d = new Date(ini); d.setDate(ini.getDate() + i); const k = E.hoje(d), m = porDia[k] || 0; return { d, m, futuro: k > E.hoje(), n: m >= 120 ? 4 : m >= 60 ? 3 : m >= 25 ? 2 : m > 0 ? 1 : 0 }; });
  const dias = Object.keys(porDia).length;
  tela.innerHTML = `<section class="banda diario"><h1>Diário de estudo</h1><p class="intro">Pilotos registram cada hora de voo, porque são as horas que provam a experiência. Aqui ficam as suas.</p>
    <dl class="totais"><div><dt>Horas registradas</dt><dd>${horas(tot)}</dd></div><div><dt>Sessões</dt><dd>${S.length}</dd></div><div><dt>Dias estudados</dt><dd>${dias}</dd></div><div><dt>Média por sessão</dt><dd>${S.length ? horas(tot / S.length) : "sem dados"}</dd></div></dl>
    <div class="scroll"><div class="calendario" role="img" aria-label="Últimas 26 semanas: ${plural(dias, "dia estudado", "dias estudados")}">${cel.map(c => `<i class="n${c.n} ${c.futuro ? "futuro" : ""}" title="${c.d.toLocaleDateString("pt-BR")}: ${c.m ? horas(c.m) : "sem registro"}"></i>`).join("")}</div></div><p class="nota escala">Últimas 26 semanas. Menos <i class="n0"></i><i class="n1"></i><i class="n2"></i><i class="n3"></i><i class="n4"></i> mais de 2 horas</p></section>
  <section class="banda suave registros"><h2>Registros</h2>${S.length ? S.slice(0, 120).map(s => `<article data-s="${s.k}"><header><b>${new Date(s.i).toLocaleDateString("pt-BR", { weekday: "short", day: "numeric", month: "long" })}</b><span>${horas(s.m)}</span></header><div>${s.n ? `<p>${esc(s.n)}</p>` : ""}${s.f?.length ? `<ul>${s.f.map(x => `<li>${esc(x)}</li>`).join("")}</ul>` : ""}</div><button data-apaga>Apagar</button></article>`).join("") : `<p>Nenhum registro ainda. Inicie uma sessão no topo da página, estude e encerre: a hora, o que você fez e uma frase sua ficam guardadas aqui.</p><button class="pri" data-ini>Iniciar sessão</button>`}</section>
  <section class="banda copia-p"><h2>Levar seu progresso</h2><p class="intro">${E.modo === "nuvem" ? "Aqui seu progresso fica salvo na sua conta do Claude." : "Aqui seu progresso fica salvo só neste navegador. Guarde uma cópia de vez em quando."} Para continuar em outro endereço ou aparelho, copie o texto aqui e cole lá. Nada do que já estiver feito se perde.</p><div class="acoes"><button class="pri" data-exp>Copiar meu progresso</button></div><label for="imp">Colar progresso copiado</label><textarea id="imp" rows="3" spellcheck="false"></textarea><div class="acoes"><button data-imp>Restaurar</button></div></section>`;
  $("[data-exp]").onclick = async () => { const t = E.exportar(); try { await navigator.clipboard.writeText(t); aviso("Progresso copiado. Cole no outro endereço, nesta mesma página."); } catch { const c = $("#imp"); c.value = t; c.select(); aviso("Não consegui copiar sozinho. O texto está selecionado: use Ctrl+C."); } };
  $("[data-imp]").onclick = () => { try { const n = E.importar($("#imp").value.trim()); vDiario(); aviso(n ? `Progresso restaurado: ${plural(n, "registro atualizado", "registros atualizados")}.` : "Tudo já estava em dia aqui."); } catch { aviso("Esse texto não é uma cópia de progresso da Alar. Copie de novo e cole inteiro."); } };
  $("[data-ini]")?.addEventListener("click", () => bSes.onclick());
  $$("[data-apaga]").forEach(b => b.onclick = () => { if (!b.dataset.c) { b.dataset.c = 1; b.textContent = "Confirmar"; return; } E.gravar(b.closest("article").dataset.s, 0, true); vDiario(); });
}

// ---------- rotas ----------
let irPara = null;
function ir(h, sec) { irPara = sec || null; if (location.hash === "#" + h) rota(); else location.hash = h; }
const V = { inicio: vInicio, linha: vInicio, revisao: vRevisao, projetos: vProjetos, linkedin: vLinkedin, biblioteca: vBiblioteca, mercado: vMercado, diario: vDiario };
function rota(manter) {
  const h = location.hash.slice(1) || "inicio", y = scrollY; soltaAsa = null;
  Tutor.contexto(null);
  const base = V[h] && h !== "linha" ? h : "inicio";
  document.body.dataset.tela = h.startsWith("a-") ? "aula" : h.startsWith("e-") ? "modulo" : base;
  $("#nav").innerHTML = NAV.map(([k, v]) => `<a href="#${k}" ${k === base ? 'aria-current="page"' : ""}>${v}</a>`).join("");
  if (h.startsWith("e-")) vEstacao(h.slice(2)); else if (h.startsWith("a-")) vAula(h.slice(2)); else (V[h] || vInicio)();
  if (E.modo === "erro") tela.insertAdjacentHTML("afterbegin", '<p class="alerta">Não consegui salvar na sua conta. Seu progresso está guardado neste navegador e será enviado quando você recarregar a página.</p>');
  relogio(); lido();
  if (manter === true) scrollTo(0, y);
  else if (irPara) { const s = $("#s-" + irPara); irPara = null; (s || tela).scrollIntoView(); }
  else scrollTo(0, 0);
}
const lido = () => { const a = $(".pagina-aula"), b = $("#lido"); b.hidden = !a; if (a) b.style.setProperty("--p", Math.max(0, Math.min(1, scrollY / Math.max(1, a.offsetHeight - innerHeight)))); };
addEventListener("scroll", lido, { passive: true });
addEventListener("hashchange", () => { rota(); tela.focus({ preventScroll: true }); });
document.addEventListener("click", async e => {
  const a = e.target.closest?.("[data-ir]"); if (a) { e.preventDefault(); ir(a.getAttribute("href").slice(1), a.dataset.ir); return; }
  const c = e.target.closest?.("[data-copia]"); if (c) { try { await navigator.clipboard.writeText(c.parentElement.querySelector("code").textContent); c.textContent = "Copiado"; } catch { c.textContent = "Selecione e copie"; } setTimeout(() => c.textContent = "Copiar", 1800); }
});
E.ouvir(remoto => {
  if (!remoto || !Z.porId.partida) return;
  const f = document.activeElement, ocupado = f && /TEXTAREA|INPUT|SELECT/.test(f.tagName) && tela.contains(f) || $("#dialogo").open;
  if (!ocupado && !$("#prova .quiz, .carta, .quiz .certa, .quiz .errada, .retorno:not([hidden]), .saida:not([hidden])")) rota(true);
});
Z.carregar().then(() => { rota(); E.ligar().catch(() => {}); }).catch(e => { tela.innerHTML = `<section class="banda"><h1>Os módulos não carregaram</h1><p>Recarregue a página. Se continuar, abra pelo claude.ai com sua conta.</p><p class="nota">${esc(e.message)}</p></section>`; });
}
