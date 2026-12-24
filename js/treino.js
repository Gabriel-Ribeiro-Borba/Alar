// Treino por competência, diagnóstico de etapa, mapa de competências e primeiro acesso.
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], esc = Z.esc, linha = Z.linha;
const tela = () => $("#tela"), plural = (n, a, b) => `${n} ${n === 1 ? a : b}`, data = t => new Date(t).toLocaleDateString("pt-BR", { day: "numeric", month: "long" });
const CERTO = '<svg viewBox="0 0 20 20" aria-hidden="true"><path pathLength="1" d="M5 10.4l3.4 3.5L15 6.7"/></svg>';
const nome = n => NIVEIS[n][0], SIT = { demonstrada: "Demonstrada", parcial: "Em parte", falta: "Ainda não" };
// Três traços, um por nível que a plataforma confere sozinha. O texto ao lado diz o mesmo.
const traços = (n, alvo = 3) => `<span class="tracos" aria-hidden="true">${[1, 2, 3].map(i => `<i class="${n >= i ? "on" : i <= alvo ? "" : "alem"}"></i>`).join("")}</span>`;
const falhou = e => { tela().innerHTML = `<div class="pagina estreita"><h1>As perguntas não carregaram</h1><p class="lide">Confira a internet e tente de novo. O resto da Alar continua funcionando.</p><div class="acoes"><button class="cheio" onclick="location.reload()">Tentar de novo</button></div><p class="meta">${esc(e.message)}</p></div>`; };

// ---------- treino ----------
// Uma pergunta por tela. A explicação aparece para a opção escolhida e para a certa.
async function roda({ ids, quantas, titulo, volta, etapa }) {
  tela().innerHTML = '<p class="carregando">Preparando as perguntas…</p>'; const aqui = location.hash;
  let Q; try { Q = await D.perguntas(ids, quantas); } catch (e) { return falhou(e); }
  if (location.hash !== aqui) return;
  let i = 0; const res = [];
  const passo = () => {
    const q = Q[i]; tela().innerHTML = `<div class="pagina estreita treino"><p class="onde"><a href="${volta[1]}">${esc(volta[0])}</a></p><p class="meta" id="tr-n">Pergunta ${i + 1} de ${Q.length}${ids.length > 1 ? `, ${esc(D.comp(q.comp).nome || D.comp(q.comp).n)}` : ""}</p><div class="faixa-prog fina" aria-hidden="true">${Q.map((_, k) => `<i class="${k < i ? "on" : ""}"></i>`).join("")}</div>
      <h1 class="enunciado linhas" tabindex="-1">${linha(q.q)}</h1><ol class="opcoes">${q.o.map((o, k) => `<li><button data-o="${k}"><b aria-hidden="true">${"ABCD"[k]}</b><span>${linha(o)}</span></button></li>`).join("")}</ol><div class="depois-r" tabindex="-1"></div></div>`;
    scrollTo(0, 0); $(".enunciado").focus({ preventScroll: true });
    $$("[data-o]").forEach(b => b.onclick = () => {
      const k = +b.dataset.o, ok = k === q.c; res.push([q, ok]); D.responde(q, ok, !!etapa); E.marcaDia();
      $$("[data-o]").forEach((x, j) => { x.disabled = true; x.classList.toggle("certa", j === q.c); x.classList.toggle("minha", j === k); if (j === q.c || j === k) x.insertAdjacentHTML("beforeend", `<em>${j === q.c ? "Resposta certa" : "Sua resposta"}</em>`); });
      $(".depois-r").innerHTML = `${ok ? "" : `<p><b>Por que não:</b> ${linha(q.e[k])}</p>`}<p><b>${ok ? "Certo." : "O caminho:"}</b> ${linha(q.e[q.c])}</p><div class="acoes"><button class="cheio" data-segue>${i + 1 < Q.length ? "Próxima pergunta" : "Ver o resultado"}</button></div>`;
      $("[data-segue]").onclick = () => { i++; i < Q.length ? passo() : fim(); }; $(".depois-r").focus({ preventScroll: true }); $(".depois-r").scrollIntoView({ block: "nearest" });
    });
  };
  const fim = () => etapa ? fimEtapa(etapa, res) : fimTreino(ids, res, volta);
  passo();
}
const reforco = async (id, L) => { const r = (await D.treinoDe(id)).reforco; return `<section class="reforco"><h2>Por outro caminho${L.length ? `: ${esc(L[0])}` : ""}</h2><p>${linha(r.ideia)}</p><h3>Um exemplo</h3>${/```/.test(r.exemplo) ? Z.md(r.exemplo) : `<p class="linhas">${linha(r.exemplo)}</p>`}<h3>Tente agora</h3><p>${linha(r.exercicio)}</p><p class="meta"><b>Como conferir:</b> ${linha(r.confere)}</p></section>`; };
async function fimTreino(ids, res, volta) {
  const id = ids[0], c = D.comp(id), ok = res.filter(r => r[1]).length, erradas = res.filter(r => !r[1]), n = D.nivel(id), a = D.acertos(id), ac = D.acao(id, n.n), lac = [...new Set(erradas.map(([q]) => q.t))];
  const r = erradas.length ? await reforco(id, lac) : "";
  tela().innerHTML = `<div class="pagina estreita treino"><p class="onde"><a href="${volta[1]}">${esc(volta[0])}</a></p><h1 tabindex="-1">${ok} de ${res.length} em ${esc(c.n)}</h1>
    <p class="lide">${!erradas.length ? "Você sabe explicar a base. O próximo passo é mostrar isso em um projeto." : a >= 5 ? "A base está firme. Vale reler só o que escapou." : `O que escapou: ${lac.map(esc).join(", ")}. Você não precisa rever o curso inteiro.`}</p>
    <p>${traços(n.n)} <b>${nome(n.n)}</b>. ${esc(NIVEIS[n.n][1])}</p>${r}
    <div class="acoes">${erradas.length ? `<button class="cheio" data-denovo>Responder de novo</button><a class="botao" href="${ac[1]}">${esc(ac[0])}</a>` : `<a class="botao cheio" href="${ac[1]}">${esc(ac[0])}</a>`}<a class="botao simples" href="#k-${id}">Ver a competência</a></div>
    ${erradas.length ? `<section class="novidades"><p>Ainda não fez sentido? Peça ao tutor uma explicação só sobre isso.</p><button data-outro>Explicar de outro jeito</button><div class="retorno texto" hidden></div></section>` : ""}</div>`;
  scrollTo(0, 0); $("h1", tela()).focus({ preventScroll: true });
  $("[data-denovo]")?.addEventListener("click", () => vTreino(id));
  $("[data-outro]")?.addEventListener("click", ev => Tutor.responder(ev.target, $(".retorno"), `A pessoa errou perguntas sobre ${c.n}. Assuntos: ${lac.join("; ")}.\n\nPergunta que ela errou: ${erradas[0][0].q}\nExplicação já vista: ${erradas[0][0].e[erradas[0][0].c]}\n\nExplique a mesma ideia de um jeito diferente, com uma comparação do cotidiano, em até 120 palavras. Termine com uma pergunta curta para ela responder.`));
}
function vTreino(id) { const c = D.comp(id); if (!c) return UI.ir("competencias"); Tutor.contexto({ titulo: c.n, texto: c.d }); return roda({ ids: [id], quantas: 6, volta: [c.n, "#k-" + id] }); }

// ---------- "já sei isto" ----------
function vDiagnostico(id) {
  const e = Z.etapa[id], ids = Object.keys(LIGA[id]?.c || {}).filter(c => !["carreira", "comunicar"].includes(c)); if (!e || !ids.length || e.trilha) return UI.ir("inicio");
  Tutor.contexto(null); const q = ids.length === 1 ? 6 : ids.length === 2 ? 8 : 9, volta = [e.nome, "#e-" + id];
  tela().innerHTML = `<div class="pagina estreita treino"><p class="onde"><a href="${volta[1]}">${esc(e.nome)}</a></p><h1>Já sabe ${esc(e.nome)}?</h1><p class="lide">São ${q} perguntas e uma tarefa curta. Quem mostra que sabe pula os cursos desta etapa.</p>
    <ul class="simples-l"><li>Responda sem consultar. Errar não tira nada de você: só mostra por onde começar.</li><li>O projeto da etapa continua valendo, porque é ele que você vai mostrar a alguém.</li><li>Dá para desfazer depois.</li></ul><div class="acoes"><button class="cheio" data-vai>Começar</button><a class="botao" href="${volta[1]}">Prefiro estudar</a></div></div>`;
  $("[data-vai]").onclick = () => roda({ ids, quantas: q, volta, etapa: e });
}
async function fimEtapa(e, res) {
  const ok = res.filter(r => r[1]).length, passou = ok >= Math.ceil(res.length * .8), porC = {}; for (const [q, c] of res) (porC[q.comp] ||= []).push([q, c]);
  const pior = Object.entries(porC).sort((a, b) => a[1].filter(x => x[1]).length / a[1].length - b[1].filter(x => x[1]).length / b[1].length)[0][0], t = (await D.treinoDe(pior)).reforco, lac = [...new Set(res.filter(r => !r[1]).map(r => r[0].t))];
  tela().innerHTML = `<div class="pagina estreita treino"><p class="onde"><a href="#e-${e.id}">${esc(e.nome)}</a></p><h1 tabindex="-1">${ok} de ${res.length} certas</h1>
    ${passou ? `<p class="lide">Falta só a tarefa. Faça sem copiar de lugar nenhum.</p><section class="reforco"><h2>Tarefa curta</h2><p>${linha(t.exercicio)}</p><p class="meta"><b>Como conferir:</b> ${linha(t.confere)}</p><label class="liga"><input type="checkbox" id="fiz"><span>Fiz sozinho e conferi</span></label></section><div class="acoes"><button class="cheio" data-rec disabled>Pular os cursos desta etapa</button><a class="botao" href="#e-${e.id}">Prefiro estudar mesmo assim</a></div>`
      : `<p class="lide">Você já tem parte do caminho. Para pular a etapa, são necessárias ${Math.ceil(res.length * .8)} certas. ${lac.length ? `Ao estudar, preste atenção em: ${lac.map(esc).join(", ")}.` : ""}</p><div class="acoes"><a class="botao cheio" href="#e-${e.id}">Ir para a etapa</a><a class="botao" href="#k-${pior}">Treinar ${esc(D.comp(pior).n)}</a></div>`}</div>`;
  scrollTo(0, 0); $("h1", tela()).focus({ preventScroll: true });
  $("#fiz")?.addEventListener("change", ev => $("[data-rec]").disabled = !ev.target.checked);
  $("[data-rec]")?.addEventListener("click", () => { D.reconhece(e, ok, res.length); UI.ir("nivelar"); UI.aviso(`Cursos de ${e.nome} dispensados. O projeto fica esperando na trilha.`); });
}

// ---------- mapa de competências ----------
const linhaC = c => { const s = D.situa(c, c.alvo), ac = D.acao(c.id, c.n); return `<li><a href="#k-${c.id}"><div><h3>${esc(c.n0)}</h3><p>${esc(c.d)}</p></div><span class="nivel-c">${traços(c.n, c.alvo)}<b class="${s}">${c.n ? nome(c.n) : c.visto ? "Só visto" : nome(0)}</b></span></a><p class="prox-c"><a href="${ac[1]}">${esc(ac[0])}</a></p></li>`; };
function vCompetencias() {
  const L = D.doArea().map(c => ({ ...c, n0: D.comp(c.id).n })), dem = L.filter(c => D.situa(c, c.alvo) === "demonstrada"), cen = L.filter(c => c.central), out = L.filter(c => !c.central), fora = COMPETENCIAS.filter(c => !L.some(x => x.id === c.id)).map(c => ({ ...c, n0: c.n, alvo: 2, ...D.nivel(c.id) })).filter(c => c.n);
  const bloco = (t, sub, l) => l.length ? `<section><h2>${t}</h2>${sub ? `<p>${sub}</p>` : ""}<ul class="lista-c">${l.map(linhaC).join("")}</ul></section>` : "";
  tela().innerHTML = `<div class="pagina estreita"><h1>${dem.length ? `Você já demonstrou ${plural(dem.length, "competência", "competências")}` : "O que você vai saber fazer"}</h1><p class="lide">${dem.length ? `De ${L.length} que ${esc(Z.area.nome)} pede.` : `São ${L.length} em ${esc(Z.area.nome)}.`} Assistir a um curso não conta aqui. Conta o que você responde, constrói e explica.</p>
    <details class="regra"><summary>Como o nível sobe</summary><ol class="niveis-l">${NIVEIS.slice(1).map(([n, d], i) => `<li><b>${i + 1}. ${n}</b><p>${esc(d)} <span class="meta">${["Acerte 5 das 6 perguntas do treino, ou feche a etapa explicando o assunto.", "Termine um projeto da etapa, com os critérios cumpridos e um link.", "Deixe um projeto da vitrine pronto para mostrar: rubrica sem ponto fraco e lista de publicação completa.", "Tenha esse projeto revisado por outra pessoa.", "A Alar não dá este nível."][i]}</span></p></li>`).join("")}</ol></details>
    ${bloco("As que mais pesam na área", "", cen)}${bloco(cen.length ? "As que completam" : "Da sua trilha", "", out)}${bloco("De outros caminhos", "Você demonstrou fora desta trilha, e continua seu.", fora)}</div>`;
}
async function vCompetencia(id) {
  const c = D.comp(id); if (!c) return UI.ir("competencias"); const n = D.nivel(id), alvo = D.alvos()[id], es = D.etapasDe(id), ac = D.acao(id, n.n), lac = D.lacunas(id), ar = AREAS.filter(a => a.etapas.some(e => es.includes(e))), treinou = Object.keys(D.hist(id).r).length;
  tela().innerHTML = `<div class="pagina estreita"><p class="onde"><a href="#competencias">Competências</a></p><h1>${esc(c.n)}</h1><p class="lide">${esc(c.d)}</p>
    <p class="nivel-g">${traços(n.n, alvo || 3)} <b>${n.n ? nome(n.n) : n.visto ? "Só visto" : nome(0)}</b> ${n.n ? "" : n.visto ? "Você viu o conteúdo. Falta mostrar que sabe." : ""}</p>
    <div class="acoes"><a class="botao cheio" href="${ac[1]}">${esc(ac[0])}</a>${ac[1] !== "#t-" + id ? `<a class="botao" href="#t-${id}">${treinou ? "Treinar de novo" : "Treinar por 5 minutos"}</a>` : ""}</div>
    ${lac.length ? `<p class="meta">Do último treino, falta firmar: ${[...new Set(lac)].map(esc).join(", ")}.</p>` : ""}
    <section><h2>Suas evidências</h2>${n.ev.length ? `<ul class="simples-l">${n.ev.map(e => `<li><a href="${e.href}">${esc(e.txt)}</a> <span class="meta">${nome(e.n)}, ${data(e.t)}</span></li>`).join("")}</ul>` : "<p class='nota'>Nenhuma ainda. A primeira pode ser um treino de cinco minutos.</p>"}</section>
    <section><h2>O que se espera em cada nível</h2><ol class="niveis-l" id="comp-n"><li class="nota">Carregando…</li></ol></section>
    <section><h2>Onde você desenvolve</h2><ul class="simples-l">${es.map(e => `<li><a href="#e-${e.id}">${esc(e.nome)}</a>${ETAPAS.includes(e) || e.trilha ? "" : ' <span class="meta">fora da sua trilha</span>'}</li>`).join("")}</ul>${c.pre.length ? `<p>Fica mais fácil com ${c.pre.map(p => `<a href="#k-${p}">${esc(D.comp(p).n)}</a>`).join(" ou ")}.</p>` : ""}</section>
    ${ar.length ? `<section><h2>Quem usa</h2><p>${ar.map(a => `<a href="#a-${a.id}">${esc(a.nome)}</a>`).join(", ")}.</p></section>` : ""}</div>`;
  Tutor.contexto({ titulo: c.n, texto: c.d });
  try { const t = await D.treinoDe(id), o = $("#comp-n"); if (o) o.innerHTML = [...t.niveis, "Assume sistemas, pessoas e consequências no trabalho. Só vem com experiência."].map((x, i) => `<li class="${n.n > i ? "ja" : ""}"><b>${i + 1}. ${NIVEIS[i + 1][0]}</b><p>${linha(x)}</p></li>`).join(""); } catch { const o = $("#comp-n"); if (o) o.innerHTML = "<li class='nota'>Não consegui carregar agora.</li>"; }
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
// Quem já sabe parte marca o que conhece e prova só essas etapas
function vNivelar() {
  const L = ETAPAS.filter(e => !e.opcional && !["chegada", "final"].includes(e.id));
  tela().innerHTML = `<div class="pagina estreita"><p class="onde">${esc(Z.area.nome)}</p><h1>O que você já sabe fazer?</h1><p class="lide">Teste só as etapas em que você se sente seguro. As outras ficam na trilha, esperando.</p><ul class="lista-n">${L.map(e => { const s = P.situacao(e), r = E.ler("rec:" + e.id); return `<li><div><h3>${esc(e.nome)}</h3><p>${Object.keys(LIGA[e.id].c).map(c => esc(D.comp(c).d)).slice(0, 1)}</p></div>${s.completa ? '<span class="meta">Concluída</span>' : r ? `<span class="meta">Reconhecida</span><button class="texto-b" data-desfaz="${e.id}">Desfazer</button>` : `<a class="botao" href="#d-${e.id}" aria-label="Testar ${esc(e.nome)}">Testar</a>`}</li>`; }).join("")}</ul><div class="acoes">${Areas.escolhida() ? '<a class="botao cheio" href="#inicio">Ir para a minha trilha</a>' : `<a class="botao cheio" href="#a-${Z.area.id}">Voltar para ${esc(Z.area.nome)}</a>`}</div></div>`;
  $$("[data-desfaz]").forEach(b => b.onclick = () => { E.gravar("rec:" + b.dataset.desfaz, 0, true); vNivelar(); UI.aviso("A etapa voltou inteira para a trilha."); });
}
window.Treino = { vTreino, vDiagnostico, vCompetencias, vCompetencia, vComecar, vNivelar, perfil, traços, nome, SIT };
}
