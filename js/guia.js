// Assuntos: o que é cada coisa, quais cursos fazer, em que ordem, e o que construir. E o primeiro acesso.
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], esc = Z.esc;
const tela = () => $("#tela");

// ---------- assuntos ----------
const FEZ = { projeto: "Você tem projeto", estudo: "Você já estuda", nada: "" };
const linhaC = c => `<li><a href="#k-${c.id}"><div><h3>${esc(c.n)}</h3><p>${esc(EXPLICA[c.id])}</p></div><span class="nivel-c"><b class="fez-${c.s}">${FEZ[c.s]}</b></span></a></li>`;
function vAssuntos() {
  const L = D.doArea(), cen = L.filter(c => c.central), out = L.filter(c => !c.central);
  const bloco = (t, l) => l.length ? `<section><h2>${t}</h2><ul class="lista-c">${l.map(linhaC).join("")}</ul></section>` : "";
  tela().innerHTML = `<div class="pagina estreita"><h1>O que é cada coisa</h1><p class="lide">Os ${L.length} assuntos de ${esc(Z.area.nome)}, em palavras simples. Abra um para ver quais cursos fazer e o que construir com ele.</p>
    ${bloco("Os que mais pesam na área", cen)}${bloco(cen.length ? "Os que completam" : "Da sua trilha", out)}</div>`;
}
function vAssunto(id) {
  const c = D.comp(id); if (!c) return UI.ir("competencias", null, true); const f = D.feito(id), es = D.etapasPara(id), minhas = es.filter(e => ETAPAS.includes(e) || e.trilha), usa = minhas.length ? minhas : es, ar = AREAS.filter(a => a.etapas.some(e => es.includes(e)));
  // Cursos na ordem da trilha, sem repetir o que aparece em duas etapas
  const vistos = new Set(), cursos = usa.map(e => [e, P.passos(e).filter(x => !vistos.has(x.p.k) && vistos.add(x.p.k))]).filter(x => x[1].length), ps = usa.flatMap(e => e.projetos).filter(p => D.mapa(p)[id]).sort((a, b) => (D.mapa(b)[id] > 1) - (D.mapa(a)[id] > 1) || !!b.port - !!a.port || (b.nivel === "essencial") - (a.nivel === "essencial")).slice(0, 4), [ac, h, sec] = D.acao(id);
  tela().innerHTML = `<div class="pagina estreita"><p class="onde"><a href="#competencias">Assuntos</a></p><h1>${esc(c.n)}</h1><p class="lide">${esc(EXPLICA[id])}</p>
    <div class="acoes"><a class="botao cheio" href="${h}"${sec ? ` data-ir="${sec}"` : ""}>${esc(ac)}</a><button data-duvida>Tirar uma dúvida</button></div>
    <section><h2>Quais cursos fazer</h2><p>Nesta ordem.${minhas.length ? "" : " São de outra trilha, e o que você fizer fica guardado."}</p>${cursos.map(([e, L]) => `${cursos.length > 1 ? `<h3 class="sub"><a href="#e-${e.id}">${esc(e.nome)}</a></h3>` : ""}<ol class="lista-v">${L.map(({ p }) => `<li><div><h3>${UI.fora(p.u, esc(p.n))}</h3><p>${esc(p.a)}. ${UI.meta(p)}.</p><p>${esc(p.p)}</p></div><span class="meta">${P.feito(p) ? "Feito" : ""}</span></li>`).join("")}</ol>`).join("")}
      <p><a href="#e-${usa[0].id}">Abrir a etapa ${esc(usa[0].nome)}</a>, com outras opções, livros e o que fazer em cada curso.</p></section>
    ${ps.length ? `<section><h2>O que construir para o ${Z.vitrine()}</h2><ul class="lista-pp">${ps.map(p => UI.linhaP(p, true)).join("")}</ul></section>` : ""}
    ${c.pre.length ? `<section><h2>Ajuda saber antes</h2><p>${c.pre.map(p => `<a href="#k-${p}">${esc(D.comp(p).n)}</a>`).join(" ou ")}.</p></section>` : ""}
    ${ar.length ? `<section><h2>Quem usa</h2><p>${ar.map(a => `<a href="#a-${a.id}">${esc(a.nome)}</a>`).join(", ")}.</p></section>` : ""}</div>`;
  $("[data-duvida]").onclick = () => Tutor.abrir("tutor"); Tutor.contexto({ titulo: c.n, texto: EXPLICA[id] });
}

// ---------- primeiro acesso ----------
const XP = [["zero", "Nunca programei nem trabalhei com isto"], ["pouco", "Já vi alguma coisa, sem segurança"], ["parte", "Já sei uma parte e não quero repetir"]], DISP = [["pc", "Computador meu"], ["divide", "Computador dividido ou fraco"], ["cel", "Quase só celular"]];
const perfil = () => E.ler("cfg:perfil") || {};
function vComecar() {
  const p = perfil(), op = (g, L, v) => `<div class="escolhas">${L.map(([k, t]) => `<label><input type="radio" name="${g}" value="${k}" ${v === k ? "checked" : ""}><span>${t}</span></label>`).join("")}</div>`;
  tela().innerHTML = `<div class="pagina estreita comecar"><p class="onde">${esc(Z.area.nome)}</p><h1>Quatro perguntas para ajustar o caminho</h1><p class="lide">Leva um minuto. Dá para mudar tudo depois, em Ajustes.</p><form>
    <fieldset><legend>De onde você parte?</legend>${op("xp", XP, p.xp)}</fieldset>
    <fieldset><legend>Quantas horas por semana cabem na sua vida, de verdade?</legend>${op("h", [["4", "Até 4 horas"], ["8", "Umas 8 horas"], ["12", "Umas 12 horas"], ["20", "20 ou mais"]], String(R.horas()))}</fieldset>
    <fieldset><legend>Com o que você vai estudar?</legend>${op("disp", DISP, p.disp)}<p class="meta dica-cel">Dá para começar no celular, e as capas ficam desligadas para gastar menos dados. Para a maioria dos projetos, você vai precisar de um computador, mesmo emprestado.</p></fieldset>
    <fieldset><legend>Para que você quer aprender?</legend>${op("obj", [["vaga", "Conseguir a primeira vaga"], ["mudar", "Mudar de área"], ["crescer", "Crescer onde já estou"], ["curio", "Descobrir se gosto"]], p.obj)}</fieldset>
    <div class="acoes"><button class="cheio">Montar meu caminho</button><button type="button" class="simples" data-pula>Pular</button></div></form></div>`;
  $("[data-pula]").onclick = () => { E.gravar("cfg:perfil", { ...p, visto: 1 }, true); UI.ir("inicio"); };
  $("form", tela()).onsubmit = ev => { ev.preventDefault(); const f = new FormData(ev.target), v = { xp: f.get("xp") || "", disp: f.get("disp") || "", obj: f.get("obj") || "", visto: 1 };
    E.gravar("cfg:perfil", v, true); if (f.get("h")) E.gravar("cfg:horas", +f.get("h"), true); if (v.disp === "cel") E.gravar("cfg:leveza", 1, true); UI.leveza(); v.xp === "parte" ? UI.ir("nivelar") : UI.ir("inicio"); };
}
// Quem já sabe parte marca as etapas que não quer repetir. É a palavra da pessoa: não há teste.
function vNivelar() {
  const L = ETAPAS.filter(e => !e.opcional && !["chegada", "final"].includes(e.id));
  tela().innerHTML = `<div class="pagina estreita"><p class="onde">${esc(Z.area.nome)}</p><h1>O que você já sabe fazer?</h1><p class="lide">Marque as etapas que você não precisa repetir. Os cursos delas ficam opcionais, e os projetos continuam na trilha, porque são eles que você vai mostrar.</p><ul class="lista-n">${L.map(e => { const s = P.situacao(e), r = E.ler("rec:" + e.id); return `<li><div><h3>${esc(e.nome)}</h3><p>${esc(e.titulo)}</p></div>${s.completa && !r ? '<span class="meta">Concluída</span>' : `<button data-sei="${e.id}" aria-pressed="${!!r}" aria-label="Já sei ${esc(e.nome)}">${r ? "Marcada" : "Já sei"}</button>`}</li>`; }).join("")}</ul><div class="acoes">${Areas.escolhida() ? '<a class="botao cheio" href="#inicio">Ir para a minha trilha</a>' : `<a class="botao cheio" href="#a-${Z.area.id}">Voltar para ${esc(Z.area.nome)}</a>`}</div></div>`;
  $$("[data-sei]").forEach(b => b.onclick = () => { const v = !E.ler("rec:" + b.dataset.sei); D.jaSei(Z.etapa[b.dataset.sei], v); b.setAttribute("aria-pressed", v); b.textContent = v ? "Marcada" : "Já sei"; });
}
window.Guia = { vAssuntos, vAssunto, vComecar, vNivelar, perfil };
}
