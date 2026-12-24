// Telas de área: a lista, a comparação e a página de uma área. O "Experimente" está em experimente.js. E o criador de imagem para os posts.
// Recebe de app.js as funções de tela em window.UI.
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], esc = Z.esc;
const br = n => Math.round(n).toLocaleString("pt-BR"), semA = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const escolhida = () => { const a = E.ler("cfg:area"); return AREAS.some(x => x.id === a) ? a : null; };
// Mostra uma área com os ajustes dela, sem trocar a área da pessoa
const com = (a, f) => { const v = Z.area.id; Z.usar(a.id); const r = f(); Z.usar(v); return r; };
const soma = L => P.soma(L.filter(e => !e.opcional));
const conta = a => com(a, () => { const s = soma(ETAPAS), n = FASES.map(f => soma(ETAPAS.filter(e => e.fase === f.id)).total), ate = ETAPAS.findIndex(e => e.id === MARCO.depois) + 1; return { etapas: ETAPAS.filter(e => !e.opcional).length, horas: s.total, feitas: s.feitas, f: s.total ? s.feitas / s.total : 0, niveis: n, vaga: soma(ETAPAS.slice(0, ate)).total, projetos: ETAPAS.flatMap(e => e.projetos).filter(p => p.nivel === "essencial").length }; });
// Quanto do que a pessoa fez é próprio de cada área: Git conta pouco para todas, React conta muito para front-end
const raridade = {}; const quantas = k => raridade[k] ??= AREAS.filter(a => a.etapas.some(e => e.passos.some(p => "passo:" + p.k === k) || e.projetos.some(p => "proj:" + p.id === k))).length || 99;
const proximas = () => { const F = [...E.chaves("passo:"), ...E.chaves("proj:").filter(k => E.ler(k) === "pronto")]; return AREAS.map(a => [a, F.filter(k => a.etapas.some(e => [...e.passos, ...e.opcoes].some(p => "passo:" + p.k === k) || e.projetos.some(p => "proj:" + p.id === k))).reduce((t, k) => t + 1 / quantas(k), 0)]).filter(x => x[1] >= .4).sort((x, y) => y[1] - x[1]).slice(0, 3).map(x => x[0]); };
const reais = n => `R$ ${br(n)}`;
const inicial = a => a.cf ? reais(a.cf.j) : a.sod ? a.sod[0][1].replace(/R\$ (\d+) mil a R\$ (\d+) mil/, "R$ $1 a $2 mil") : "";
// As capas do que é mais próprio da área vêm primeiro
const raro = e => AREAS.filter(a => a.etapas.includes(e)).length;
const imagens = a => [...a.etapas].sort((x, y) => raro(x) - raro(y)).flatMap(e => P.passos(e).slice(0, 1).map(x => x.p.y)).filter(Boolean).filter((y, i, L) => L.indexOf(y) === i);
const vizinhas = a => AREAS.filter(b => b !== a).map(b => ({ b, n: b.etapas.filter(e => a.etapas.includes(e) && e.id !== "chegada" && e.id !== "git").length })).sort((x, y) => y.n - x.n).slice(0, 3);
const fora = (u, t) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)}</a>`;

// Área que a pessoa está conhecendo sem ter escolhido. Vale só para esta aba.
let vista = ""; try { vista = sessionStorage.getItem("alar-visita") || ""; } catch { /* sem armazenamento: vale até recarregar */ }
const visita = () => AREAS.some(a => a.id === vista) ? vista : null;
const visitar = id => { vista = id; try { sessionStorage.setItem("alar-visita", id); } catch { /* idem */ } };
let destino = ""; // tela pedida antes de existir uma área
const adota = id => { E.gravar("cfg:area", id, true); visitar(""); Z.usar(id); UI.aviso(`Sua área agora é ${Z.area.nome}.`); };
function seguir(id) { const d = destino; destino = ""; adota(id); UI.ir(d || (Guia.perfil().visto || E.chaves("passo:").length ? "inicio" : "comecar")); }
// Escolhe a área sem sair da página em que a pessoa está
function adotar(id) { adota(id); UI.ir(location.hash.slice(1)); }

// ---------- lista de áreas ----------
let q = "", fam = "";
const linha = a => { const c = conta(a), im = imagens(a).slice(0, 3); return `<li><a href="#a-${a.id}"><div class="leque" aria-hidden="true">${im.map(y => UI.foto(y)).join("")}</div><div><h3>${esc(a.nome)}</h3><p>${esc(a.resumo)}</p></div><span class="quanto">${c.f >= .05 ? `${Math.round(c.f * 100)}% feito` : `${br(c.niveis[0])} h`}<small>${c.f >= .05 ? "" : "primeiro nível"}</small></span></a></li>`; };
function lista() {
  const t = semA(q.trim()), pal = t.split(/\s+/).filter(Boolean), nota = a => { const n = semA(a.nome), tudo = semA([a.nome, a.busca, a.resumo, a.dia, a.ferramentas.join(" "), ...a.etapas.map(e => e.nome)].join(" ")); return pal.every(p => tudo.includes(p)) ? (n.includes(t) ? 3 : 0) + (pal.every(p => semA(a.busca + " " + a.nome).includes(p)) ? 2 : 0) + 1 : 0; };
  const da = fam && !pal.length ? FAMILIAS.find(f => f.id === fam).areas : null, r = pal.length ? AREAS.map(a => [a, nota(a)]).filter(x => x[1]).sort((x, y) => y[1] - x[1]).map(x => x[0]) : da ? AREAS.filter(a => da.includes(a.id)) : AREAS;
  $("#l-areas").innerHTML = r.map(linha).join("") || `<li class="nota">Nenhuma área com “${esc(q)}”. Tente uma ferramenta, como Figma, ou um assunto, como jogos. Se ainda não sabe o que procurar, <a href="#experimente">experimente os desafios</a>.</li>`;
  $("#exp-entrada").hidden = !!pal.length;
  // Carreiras sem trilha própria: aparecem na família e na busca, com o melhor ponto de partida que existe aqui
  const o = FAMILIAS.filter(f => pal.length || !fam || f.id === fam).flatMap(f => f.outras).filter(x => !pal.length || pal.every(p => semA(x[0] + " " + x[1]).includes(p))), el = $("#o-areas");
  el.hidden = !o.length || !pal.length && !fam; el.innerHTML = el.hidden ? "" : `<h2>Ainda sem trilha própria</h2><p>Existem no mercado, e a Alar ainda não tem um caminho completo para elas. O começo costuma ser o mesmo destas áreas.</p><ul class="lista-v">${o.map(([n, d, i]) => `<li><div><h3>${esc(n)}</h3><p>${esc(d)}</p></div><a href="#a-${i}">Começar por ${esc(AREAS.find(a => a.id === i).nome)}</a></li>`).join("")}</ul>`;
}
function vAreas(pedida = "") {
  destino = pedida;
  const at = escolhida(), feitas = proximas().map(a => [a, conta(a).f]);
  $("#tela").innerHTML = `<div class="pagina areas"><section class="abre"><h1>${pedida ? "Primeiro, escolha uma área" : "O que você quer aprender?"}</h1><p class="lide">A Alar é um guia gratuito para entrar em tecnologia. Escolha uma área e veja quais cursos fazer, em que ordem, os projetos para o seu GitHub e o que contar no LinkedIn. Dá para trocar depois sem perder nada.</p>
    <div class="procura"><label class="so-leitor" for="q-area">Pesquisar área</label><input id="q-area" type="search" autocomplete="off" placeholder="Pesquise uma área, ferramenta ou assunto" value="${esc(q)}"><a class="botao" href="#experimente">Não sei qual escolher</a><button data-comparar>Comparar duas</button></div>
    ${feitas.length ? `<div class="continua"><p class="meta">${at ? "Continue" : "Você já começou"}</p>${feitas.map(([a, f]) => `<button data-vai="${a.id}">${esc(a.nome)}${f >= .05 ? ` <span>${Math.round(f * 100)}%</span>` : ""}</button>`).join("")}</div>` : ""}</section>
    <section id="exp-entrada"></section>
    <section class="fase-areas"><h2>As 20 áreas</h2><div class="seg familias" role="group" aria-label="Família de carreiras">${[["", "Todas"], ...FAMILIAS.map(f => [f.id, f.nome])].map(([k, n]) => `<button data-fam="${k}" aria-pressed="${k === fam}">${esc(n)}</button>`).join("")}</div><ol id="l-areas" class="lista-areas"></ol><div id="o-areas" hidden></div></section>
    <section class="como"><h2>Como funciona</h2><div class="trio"><div><h3>Estude</h3><p>A Alar diz quais cursos fazer e em que ordem. São poucos por etapa, de quem ensina bem, gratuitos e em português sempre que possível.</p></div><div><h3>Construa</h3><p>Cada etapa traz um projeto para o seu GitHub, com o passo a passo e o que faz ele chamar atenção de quem contrata.</p></div><div><h3>Conte</h3><p>Quando você já tem o que dizer, aparece uma ideia de post para o LinkedIn, com sugestão de imagem.</p></div></div></section>
    <p class="fonte">As 20 áreas saíram do cruzamento entre a ${fora(FONTES.cf[1], FONTES.cf[0])}, o ${fora(FONTES.sod[1], FONTES.sod[0])}, guias salariais de 2027 e o relatório do Fórum Econômico Mundial. Grátis, sem cadastro e sem promessa de emprego. <a href="#sobre">Saiba o que a Alar é e o que não é</a>.</p></div>`;
  $$("[data-fam]").forEach(b => b.onclick = () => { fam = b.dataset.fam; q = $("#q-area").value = ""; $$("[data-fam]").forEach(x => x.setAttribute("aria-pressed", x === b)); lista(); });
  lista(); const i = $("#q-area"); i.oninput = () => { q = i.value; lista(); }; i.onkeydown = e => { if (e.key === "Enter") $("#l-areas a")?.click(); };
  Exp.entrada($("#exp-entrada")); $("[data-comparar]").onclick = () => comparar(); $$("[data-vai]").forEach(b => b.onclick = () => seguir(b.dataset.vai));
}

// ---------- uma área ----------
const salario = a => { const c = a.cf, s = a.sod;
  if (c) { const m = c.s, b = (n, v) => `<div class="barra"><span>${n}</span><i><b style="width:${100 * v / m}%"></b></i><em>${reais(v)}</em></div>`; return `<div class="barras largas">${b("Júnior", c.j)}${b("Pleno", c.p)}${b("Sênior", c.s)}</div><p class="fonte">Média mensal declarada por profissionais no Brasil. ${br(c.n)} pessoas da área responderam. ${c.nota || ""} ${fora(FONTES.cf[1], FONTES.cf[0])}.</p>`; }
  if (s) return `<table class="sal"><tbody>${s.map(([n, v, k]) => `<tr><th>${n}</th><td>${v}</td><td class="meta">${k} respostas</td></tr>`).join("")}</tbody></table><p class="fonte">Faixa do meio por nível, no fim de 2025. ${a.sodnota || "Cálculo próprio sobre os dados abertos."} ${fora(FONTES.sod[1], FONTES.sod[0])}.</p>`;
  return "<p>Não encontrei uma pesquisa brasileira aberta com amostra boa para esta área, então prefiro não dar um número. Olhe vagas reais da sua região.</p>"; };
function vArea(id) {
  const a = AREAS.find(x => x.id === id); if (!a) return UI.ir("areas", null, true);
  visitar(escolhida() === a.id ? "" : a.id); const c = conta(a), minha = escolhida() === a.id, k = CARREIRAS[a.id], li = L => `<ul class="simples-l">${L.map(x => `<li>${esc(x)}</li>`).join("")}</ul>`;
  const trilha = com(a, () => { let n = 0; return FASES.map((f, i) => `<details class="nivel" ${i ? "" : "open"}><summary><div><span class="meta">Nível ${i + 1} de ${FASES.length}</span><h3>${esc(f.nome)}</h3><p>${esc(f.texto)}</p></div><span class="quanto">${br(c.niveis[i])} h<small>${UI.semanas(Math.max(1, c.niveis[i]))}</small></span></summary><ol>${ETAPAS.filter(e => e.fase === f.id).map(e => UI.linhaEtapa(e, null, ++n)).join("")}</ol></details>`).join(""); });
  const port = com(a, () => PORTFOLIO.map(v => `<li><b>${esc(v.n)}.</b> ${esc(v.d)}</li>`).join(""));
  $("#tela").innerHTML = `<div class="pagina area"><p class="onde"><a href="#areas">Todas as áreas</a></p><h1>${esc(a.nome)}</h1><p class="lide">${esc(a.resumo)}</p>
  <div class="acoes">${minha ? '<a class="botao cheio" href="#inicio">Continuar a trilha</a>' : `<button class="cheio" data-seguir>${c.feitas ? "Continuar por aqui" : "Começar esta trilha"}</button>`}<a class="botao" href="#x-${Exp.principal(a)}">Experimentar por dois minutos</a><button data-comparar>Comparar com outra</button></div>
  <p class="resumo-area">O primeiro nível leva cerca de <b>${br(c.niveis[0])} horas</b>. Com cerca de ${br(c.vaga)}, você tem o que mostrar para começar a tentar estágio, sem esperar o fim da trilha. ${AJUSTES[a.id]?.ponte ? `É raro começar direto aqui: tente também vagas de ${esc(AJUSTES[a.id].ponte)}.` : "Vaga júnior costuma pedir mais."} ${c.f >= .05 ? `Você já fez <b>${Math.round(c.f * 100)}%</b> da trilha.` : ""}</p>
  <section class="trio"><div><h2>O dia a dia</h2><p>${esc(a.dia)}</p></div><div><h2>A parte chata</h2><p>${esc(LADO[a.id].chata)}</p></div><div><h2>Por onde se entra</h2><p>${esc(a.entrada)}</p></div></section>
  ${a.vagas ? `<section><h2>O que as vagas de entrada pedem</h2><p>Lemos ${a.vagas.n} anúncios para quem está começando. Em quantos cada coisa aparece:</p><div class="barras largas pede">${a.vagas.pede.map(([t, n]) => `<div class="barra"><span>${esc(t)}</span><i><b style="width:${100 * n / a.vagas.n}%"></b></i><em>${n} de ${a.vagas.n}</em></div>`).join("")}</div><p>${esc(a.vagas.leia)}</p><p class="fonte">Anúncios abertos no ${esc(a.vagas.onde)}, lidos em ${a.vagas.quando}. É uma amostra pequena, e não uma pesquisa do mercado. Vaga repetida contou uma vez.</p></section>` : ""}
  <section class="duas-c"><div><h2>O que se faz no trabalho</h2>${li(k.tarefas)}<p class="meta">Em vagas, aparece também como ${k.nomes.map(esc).join(", ").replace(/, ([^,]*)$/, " ou $1")}. ${esc(k.onde)}</p></div>
    <div class="prova-c"><h2>${esc(k.prova.nome)}</h2><p>Antes de decidir, sinta como é. Não precisa instalar nada.</p><ol class="numerada">${k.prova.passos.map(x => `<li>${Z.linha(x)}</li>`).join("")}</ol><p><b>Repare:</b> ${esc(k.prova.sinal)}</p></div></section>
  <section class="roteiro"><h2>A trilha</h2>${trilha}</section>
  <section><h2>O que você vai construir para mostrar</h2><ol class="numerada">${port}</ol><p>E pode terminar com algo assim: ${FINAIS[a.id].slice(0, 3).map(x => esc(x.charAt(0).toLowerCase() + x.slice(1))).join("; ")}.</p></section>
  <section><h2>O que se espera em cada momento</h2><ol class="niveis-l">${["Na entrada", "Com alguma experiência", "Com muita experiência"].map((t, i) => `<li><b>${t}</b><p>${esc(k.niveis[i])}</p></li>`).join("")}</ol><p>${esc(k.limite)}</p><p>${esc(k.cuidado)}</p></section>
  <section><h2>Para onde dá para crescer</h2><ul class="lista-v">${k.especial.map(([n, d]) => `<li><div><h3>${esc(n)}</h3><p>${esc(d)}</p></div></li>`).join("")}</ul></section>
  <section><h2>O que você vai usar</h2><p>${a.ferramentas.map(esc).join(", ").replace(/, ([^,]*)$/, " e $1")}.</p></section>
  <section><h2>Quanto se ganha</h2>${salario(a)}<p><a href="#mercado">Comparar com as outras áreas</a></p></section>
  ${a.cert ? `<section><h2>Certificações conhecidas</h2><p>São opcionais, e quase todas são pagas. Olhe se as vagas que você quer pedem antes de gastar.</p><ul class="simples-l">${a.cert.map(([t, u]) => `<li>${fora(u, t)}</li>`).join("")}</ul></section>` : ""}
  <section><h2>Áreas vizinhas</h2><p>Se mudar de ideia, estas aproveitam boa parte do que você já fez.</p><ul class="simples-l">${vizinhas(a).map(({ b, n }) => `<li><a href="#a-${b.id}">${esc(b.nome)}</a>, ${n} etapas em comum</li>`).join("")}</ul></section>
  <p class="fonte">Tarefas conferidas em ${new Date(k.v + "T12:00:00").toLocaleDateString("pt-BR")}, em ${k.fontes.map(([n, u]) => fora(u, n)).join(", ")}.</p></div>`;
  $("[data-seguir]")?.addEventListener("click", () => seguir(a.id)); $("[data-comparar]").onclick = () => comparar(a.id);
}

// ---------- comparar duas áreas ----------
// Endereço: #c-<área>-<área>. A mesma situação vista pelas duas, a parte chata de cada uma e quando escolher uma ou outra.
function comparar(x) { const A = x || escolhida() || "front"; UI.ir(`c-${A}-${vizinhas(AREAS.find(y => y.id === A))[0].b.id}`); }
function vComparar(ids) {
  let [A, B] = ids.split("-"); if (!LADO[A]) A = "front"; if (!LADO[B] || B === A) B = vizinhas(AREAS.find(y => y.id === A))[0].b.id;
  const a = AREAS.find(y => y.id === A), b = AREAS.find(y => y.id === B), x = LADO[A], y = LADO[B], ca = conta(a), cb = conta(b), comum = a.etapas.filter(e => b.etapas.includes(e) && e.id !== "chegada");
  const op = (v, fora) => AREAS.map(z => `<option value="${z.id}" ${z.id === v ? "selected" : ""} ${z.id === fora ? "disabled" : ""}>${esc(z.nome)}</option>`).join(""), par = (t, p, q, cl = "") => `<section class="par ${cl}"><h2>${t}</h2><div>${p}</div><div>${q}</div></section>`, P = t => `<p>${esc(t)}</p>`;
  const dA = Exp.principal(a), dB = [...DESAFIOS].sort((p, q) => (q.areas[B] || 0) - (p.areas[B] || 0)).find(d => d.id !== dA).id, nome = id => DESAFIOS.find(d => d.id === id).nome, h = c => `<p>${br(c.niveis[0])} horas no primeiro nível</p><p class="meta">${br(c.horas)} na trilha inteira</p>${c.f >= .05 ? `<p class="meta">Você já fez ${Math.round(c.f * 100)}%</p>` : ""}`;
  $("#tela").innerHTML = `<div class="pagina comparar"><p class="onde"><a href="#areas">Todas as áreas</a></p><h1>Qual das duas?</h1>
    <div class="par topo-par"><div><label class="so-leitor" for="c-a">Primeira área</label><select id="c-a">${op(A, B)}</select></div><div><label class="so-leitor" for="c-b">Segunda área</label><select id="c-b">${op(B, A)}</select></div></div>
    <p class="cena-c">${esc(CENA)} O que cada pessoa faz?</p>
    ${par("Na mesma noite", P(x.cena), P(y.cena), "forte")}${par("A parte chata", P(x.chata), P(y.chata))}${par("Programar", P(x.codigo), P(y.codigo))}${par("Por onde se entra", P(a.entrada), P(b.entrada))}${par("Salário de júnior", P(inicial(a) || "Sem pesquisa boa"), P(inicial(b) || "Sem pesquisa boa"))}${par("Para começar", h(ca), h(cb))}
    ${par("Escolha se", `<p><b>${esc(a.nome)}</b>, se ${esc(x.se)}.</p><a class="botao" href="#a-${A}">Ver a trilha</a>`, `<p><b>${esc(b.nome)}</b>, se ${esc(y.se)}.</p><a class="botao" href="#a-${B}">Ver a trilha</a>`, "forte")}
    <section class="duvida"><h2>Ainda em dúvida?</h2><p>Faça os dois desafios, dois minutos cada, e veja qual você quis repetir.</p><div class="acoes"><a class="botao cheio" href="#x-${dA}">${esc(nome(dA))}</a><a class="botao cheio" href="#x-${dB}">${esc(nome(dB))}</a></div>
    <p>${comum.length ? `As duas têm ${comum.length === 1 ? "uma etapa" : comum.length + " etapas"} em comum: ${esc(comum.map(e => e.nome).join(", ").replace(/, ([^,]*)$/, " e $1"))}. Se você mudar de ideia, isso não se perde.` : "As duas não têm etapas de estudo em comum."}</p></section>
    <p class="fonte">Salários: ${fora(FONTES.cf[1], FONTES.cf[0])} e ${fora(FONTES.sod[1], FONTES.sod[0])}. As cenas são exemplos do dia a dia, e cada empresa divide o trabalho do seu jeito.</p></div>`;
  $("#c-a").onchange = e => UI.ir(`c-${e.target.value}-${B}`, null, true); $("#c-b").onchange = e => UI.ir(`c-${A}-${e.target.value}`, null, true);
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
window.Areas = { escolhida, visita, adotar, seguir, vAreas, vArea, vComparar, imagem, inicial, conta, comparar };
}
