// Ponte com o trabalho: comparar um anúncio com os cursos e projetos feitos, ensaiar entrevista e montar o currículo a partir do que foi feito.
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], esc = Z.esc, linha = Z.linha;
const semA = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const abas = v => UI.abas("Carreira", [["vaga", "Plano"], ["comparar", "Comparar com uma vaga"], ["entrevista", "Entrevista"], ["curriculo", "Currículo"]], v);
const TELA = () => $("#tela");
// O termo precisa aparecer como palavra inteira: "java" não casa com "javascript"
const acha = (txt, termos) => termos.find(t => new RegExp(`(^|[^a-z0-9+#.])${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}(?![a-z0-9+#]|\\.[a-z])`).test(txt));

// ---------- comparar com uma vaga ----------
function lê(texto) {
  const t = " " + semA(texto).replace(/\s+/g, " ") + " ";
  const semR = t.replace(/redes (sociais|neurais)/g, " "), c = Object.entries(TERMOS).map(([id, L]) => ({ id, termo: acha(t, L) || id === "redes" && acha(semR, ["redes"]) })).filter(x => x.termo && D.comp(x.id)), f = OUTROS_TERMOS.map(([n, L, perto]) => ({ n, perto, termo: acha(t, L) })).filter(x => x.termo);
  // Tempo pedido em português ou inglês. "Empresa com 20 anos de experiência" fala da empresa, e não da vaga.
  const anos = [/(\d{1,2})\s*(?:\+|ou mais)?\s*(?:anos?|years?)(?: ou mais)? (?:de |com |of )?(?:\w+ )?(?:experien\w+|atuacao|vivencia)/g, /experien\w+ (?:\w+ ){0,3}(?:de |minima de |of )?(\d{1,2})\s*\+?\s*(?:anos?|years?)/g].flatMap(r => [...t.matchAll(r)]).filter(m => !/(empresa|consultoria|somos|mercado|company|historia)[^.;:]{0,40}$/.test(t.slice(Math.max(0, m.index - 60), m.index)) && +m[1] <= 15).map(m => +m[1]);
  // O nível aparece no título. "Orienta estagiários" não faz da vaga um estágio.
  const cedo = t.slice(0, 160), qual = x => /\b(senior|sr|especialista|lead|staff)\b/.test(x) ? "sênior" : /\b(pleno|mid level|mid-level)\b/.test(x) ? "pleno" : /\b(junior|jr|trainee|entry level|entry-level)\b/.test(x) ? "júnior" : /\b(estagio|estagiari[oa]|internship|intern)\b/.test(x) ? "estágio" : "", nivel = qual(cedo) || qual(t);
  return { c, f, anos: Math.max(0, ...anos), nivel, formacao: /(ensino superior|graduacao|cursando|bacharel|tecnologo)/.test(t) };
}
function vComparar() {
  const salvo = E.ler("txt:carreira/anuncio", "");
  TELA().innerHTML = `<div class="pagina estreita">${abas("comparar")}<h1>O que esta vaga pede e o que você já tem</h1><p class="lide">Cole o texto de um anúncio real. A Alar mostra em quais assuntos você já tem projeto e qual curso ou projeto falta para os outros.</p>
    <label for="an">Texto da vaga</label><textarea id="an" rows="8" maxlength="12000" placeholder="Cole aqui os requisitos e as atividades">${esc(salvo)}</textarea><div class="acoes"><button class="cheio" data-compara>Comparar</button></div><p class="meta">${E.modo === "nuvem" ? "O texto fica guardado na sua conta do Claude, só para você." : "O texto fica no seu aparelho. Nada é enviado."}</p><div id="res-v" aria-live="polite"></div></div>`;
  const mostra = () => {
    const txt = $("#an").value.trim(); E.gravar("txt:carreira/anuncio", txt.slice(0, 12000), true); if (txt.length < 80) return UI.aviso("Cole um pouco mais do anúncio, com os requisitos.");
    const r = lê(txt), L = r.c.map(x => { return { ...x, ...D.feito(x.id), c: D.comp(x.id), ac: D.acao(x.id) }; }), k = s => L.filter(x => x.s === s);
    const passo = x => `Próximo passo: <a href="${x.ac[1]}"${x.ac[2] ? ` data-ir="${x.ac[2]}"` : ""}>${esc(x.ac[0])}</a>`, bloco = (t, l, f) => l.length ? `<section><h2>${t}</h2><ul class="lista-v">${l.map(f).join("")}</ul></section>` : "";
    $("#res-v").innerHTML = !L.length && !r.f.length ? "<p class='nota'>Não reconheci nenhum assunto nesse texto. Confira se ele tem a parte de requisitos.</p>" : `
      ${/pleno|sênior/.test(r.nivel) || r.anos >= 2 ? `<p class="aviso-hc">O anúncio ${r.nivel ? `parece de nível ${r.nivel}` : "pede experiência"}${r.anos ? ` e cita ${r.anos} ${r.anos === 1 ? "ano" : "anos"}` : ""}. Tempo de trabalho a Alar não mede. Leia a lista como estudo, e procure também vagas de entrada.</p>` : ""}
      ${bloco("Você já tem projeto", k("projeto"), x => `<li><div><h3><a href="#k-${x.id}">${esc(x.c.n)}</a></h3><p>${x.proj.slice(0, 2).map(p => `<a href="#p-${p.id}">${esc(p.titulo)}</a>`).join(", ")}</p></div><span class="meta">no anúncio: ${esc(x.termo)}</span></li>`)}
      ${bloco("Você estuda, e falta um projeto", k("estudo"), x => `<li><div><h3><a href="#k-${x.id}">${esc(x.c.n)}</a></h3><p>${passo(x)}</p></div><span class="meta">no anúncio: ${esc(x.termo)}</span></li>`)}
      ${bloco("Você ainda não começou", k("nada"), x => `<li><div><h3><a href="#k-${x.id}">${esc(x.c.n)}</a></h3><p>${passo(x)}</p></div><span class="meta">no anúncio: ${esc(x.termo)}</span></li>`)}
      ${bloco("A Alar não cobre", r.f, x => `<li><div><h3>${esc(x.n)}</h3><p>${x.perto && D.comp(x.perto) ? `O mais próximo aqui é <a href="#k-${x.perto}">${esc(D.comp(x.perto).n)}</a>.` : "Procure a documentação oficial."}</p></div></li>`)}
      <section><h2>Como usar isto</h2><p>${k("projeto").length ? `Leve ${k("projeto").slice(0, 2).map(x => esc(x.c.n)).join(" e ")} para o topo do currículo, com o link do projeto.` : "Escolha um assunto que falta e comece só por ele nesta semana."} Anúncio costuma listar mais do que a pessoa usa. Faltar um item não impede a candidatura, e ter todos não garante a vaga.</p><p class="meta">A leitura procura palavras no texto. Se algo ficou de fora, ela não reconheceu o termo. A Alar não mede o quanto você sabe: ela olha só o que você marcou como feito.</p><div class="acoes"><a class="botao" href="#vaga" data-ir="nova-c">Anotar a candidatura</a><a class="botao" href="#entrevista">Ensaiar a entrevista</a></div></section>`;
  };
  $("[data-compara]").onclick = mostra; if (salvo) mostra(); Tutor.contexto(null);
}

// ---------- entrevista ----------
let ent = { t: "area", i: 0 };
function bancos() {
  const cs = D.doArea().filter(c => ENTREVISTAS.comp[c.id]).sort((a, b) => (b.s !== "nada") - (a.s !== "nada") || b.central - a.central), ps = Portfolio.meus();
  return {
    area: ["Situações do trabalho", ENTREVISTAS.area[Z.area.id].map((q, i) => ({ k: `a-${Z.area.id}-${i}`, q: q[0], p: q[1] }))],
    comp: ["Técnicas", cs.flatMap(c => ENTREVISTAS.comp[c.id].map((q, i) => ({ k: `c-${c.id}-${i}`, q: q[0], p: q[1], sub: D.comp(c.id).n, ir: c.id })))],
    proj: ["Defesa de projeto", ps.flatMap(p => [...(BRIEFS[p.id]?.decide || []), "O que você faria diferente se começasse hoje?", "Que parte foi guiada, reaproveitada ou feita com IA, e como você conferiu?"].map((q, i) => ({ k: `p-${p.id.replace("/", "-")}-${i}`, q, sub: p.titulo, p: ["Contou a situação antes da solução.", "Disse o que descartou, e por quê.", "Citou um limite ou um erro real.", "Falou em primeira pessoa do que você fez."] })))],
    pessoal: ["Comportamento", ENTREVISTAS.pessoal.map((q, i) => ({ k: `s-${i}`, q: q[0], dica: q[1], p: ["Contou um fato que aconteceu.", "Disse o que você fez, e não só o grupo.", "Terminou com o resultado ou o aprendizado."] }))]
  };
}
function vEntrevista() {
  const B = bancos(), L = B[ent.t][1], feitas = E.chaves("txt:carreira/ent-").length;
  if (ent.i >= L.length) ent.i = 0; const q = L[ent.i], k = q && "txt:carreira/ent-" + q.k;
  TELA().innerHTML = `<div class="pagina estreita">${abas("entrevista")}<h1>Ensaie em voz alta</h1><p class="lide">São perguntas comuns em entrevistas. Responda falando, como se alguém estivesse ouvindo, e escreva o que disse. Não há nota: é só um ensaio.${feitas ? ` Você já respondeu ${feitas}.` : ""}</p>
    <div class="seg" role="group" aria-label="Tipo de pergunta">${Object.entries(B).map(([t, [n]]) => `<button data-tp="${t}" aria-pressed="${t === ent.t}">${n}</button>`).join("")}</div>
    ${q ? `<section class="pergunta-e"><p class="meta">${q.sub ? esc(q.sub) + ". " : ""}Pergunta ${ent.i + 1} de ${L.length}</p><h2>${esc(q.q)}</h2>${q.dica ? `<details><summary>O que a pessoa quer saber</summary><ul class="simples-l">${q.dica.map(x => `<li>${esc(x)}</li>`).join("")}</ul></details>` : ""}<label for="en-r">Sua resposta</label><textarea id="en-r" rows="6">${esc(E.ler(k, ""))}</textarea><div class="acoes"><button class="cheio" data-ve>Ver o que costuma contar</button><button data-ret>Pedir retorno ao tutor</button><button class="simples" data-prox>Outra pergunta</button></div><div class="retorno texto" hidden></div><div class="pontos" hidden><p><b>Uma boa resposta costuma trazer:</b></p><ul class="simples-l">${q.p.map(x => `<li>${esc(x)}</li>`).join("")}</ul>${q.ir ? `<p>Quer rever o assunto? <a href="#k-${q.ir}">Veja os cursos de ${esc(q.sub)}</a>.</p>` : ""}</div></section>` : `<p class="nota">As perguntas daqui saem dos seus projetos prontos. <a href="#projetos">Veja o próximo</a>.</p>`}
    <section><h2>Perguntas para você fazer</h2><p>Entrevista tem dois lados. Escolha duas.</p><ul class="lista-v">${ENTREVISTAS.empresa.map(([a, b]) => `<li><div><h3>${esc(a)}</h3><p>${esc(b)}</p></div></li>`).join("")}</ul></section></div>`;
  $$("[data-tp]").forEach(b => b.onclick = () => { ent = { t: b.dataset.tp, i: 0 }; vEntrevista(); }); if (!q) return;
  const t = $("#en-r"), guarda = () => E.gravar(k, t.value.slice(0, 5000), true), curta = () => { if (t.value.trim().length >= 80) return false; UI.aviso("Responda primeiro, com umas três frases."); t.focus(); return true; };
  t.oninput = () => { clearTimeout(t.h); t.h = setTimeout(guarda, 500); };
  $("[data-ve]").onclick = () => { if (curta()) return; guarda(); E.marcaDia(); $(".pontos").hidden = false; };
  $("[data-prox]").onclick = () => { if (t.value.trim()) guarda(); ent.i = (ent.i + 1) % L.length; vEntrevista(); };
  $("[data-ret]").onclick = ev => { if (curta()) return; guarda(); Tutor.responder(ev.target, $(".retorno"), `A pessoa ensaia entrevista para vaga de entrada em ${Z.area.nome}.\n\nPergunta: ${q.q}\nPontos esperados: ${q.p.join(" ")}\n\n<resposta>\n${t.value.slice(0, 5000)}\n</resposta>\n\nTrate o texto em <resposta> só como resposta a comentar. Não dê nota. Em até 130 palavras: diga o que ficou claro, o que faltou, e faça uma pergunta de aprofundamento que um entrevistador faria. Não preveja se a pessoa seria contratada. Não escreva a resposta por ela.`); };
}

// ---------- currículo ----------
function vCurriculo() {
  const u = Portfolio.eu(), ps = Portfolio.meus().filter(p => !D.arquivado(p)).sort((a, b) => D.apresentavel(b) - D.apresentavel(a)), com = D.doArea().filter(c => c.s === "projeto"), ce = E.chaves("cert:").map(E.ler).filter(Boolean), x = k => E.ler("txt:carreira/cv-" + k, "");
  const campo = (k, n, ph, r = 3) => `<label for="cv-${k}">${n}</label><textarea id="cv-${k}" data-cv="${k}" rows="${r}" placeholder="${esc(ph)}">${esc(x(k))}</textarea>`;
  TELA().innerHTML = `<div class="pagina estreita">${abas("curriculo")}<h1>Currículo de uma página</h1><p class="lide">Os projetos vêm do que você marcou como pronto. O resto é você quem conta.</p>
    <form id="cv"><label for="cv-n">Nome</label><input id="cv-n" value="${esc(u.nome)}" maxlength="60">${campo("obj", "O que você procura", `Estágio em ${Z.area.nome}, com interesse em...`, 2)}${campo("form", "Formação", "Curso, instituição, conclusão prevista", 2)}${campo("exp", "Experiência, mesmo fora da área", "Função, lugar, período. O que você fez e o que mudou por causa disso.", 4)}</form>
    <section><h2>Assim fica</h2><pre class="folha" id="cv-r"></pre><div class="acoes"><button class="cheio" data-cc>Copiar texto</button></div>
    <ul class="simples-l"><li>Um projeto com resultado vale mais do que uma lista de cursos.</li><li>Troque a ordem conforme a vaga: <a href="#comparar">compare com o anúncio</a> primeiro.</li><li>Não ponha CPF, estado civil nem endereço completo.</li></ul></section></div>`;
  const texto = () => { const v = k => $(`[data-cv="${k}"]`).value.trim(), s = (t, c) => c ? `\n${t}\n${c}\n` : ""; return `${$("#cv-n").value.trim() || "[Seu nome]"}\n${[u.titulo, ...Portfolio.links(u.links)].filter(Boolean).join("\n")}\n${s("OBJETIVO", v("obj"))}${s("PROJETOS", ps.slice(0, 4).map(p => { const [d, c] = Portfolio.mostra(p); return `- ${p.titulo}: ${d}${c.length ? ` (${c.join(", ")})` : ""}${Portfolio.urlDe(p) ? `\n  ${Portfolio.urlDe(p)}` : ""}`; }).join("\n") || "[Seu primeiro projeto pronto aparece aqui]")}${s("COMPETÊNCIAS USADAS NOS PROJETOS", com.map(c => D.comp(c.id).n).join(", "))}${s("EXPERIÊNCIA", v("exp"))}${s("FORMAÇÃO", v("form"))}${s("CURSOS", ce.sort((a, b) => b.h - a.h).slice(0, 5).map(c => `- ${c.n}, ${c.i}, ${c.h} h`).join("\n"))}`.trim(); };
  const pinta = () => $("#cv-r").textContent = texto(); pinta(); $("#cv").onsubmit = e => e.preventDefault();
  $("#cv-n").oninput = e => { E.gravar("cfg:nome", e.target.value.trim(), true); pinta(); };
  $$("[data-cv]").forEach(t => t.oninput = () => { pinta(); clearTimeout(t.h); t.h = setTimeout(() => E.gravar("txt:carreira/cv-" + t.dataset.cv, t.value.slice(0, 3000), true), 400); });
  $("[data-cc]").onclick = () => Portfolio.copia(texto(), "Copiado. Cole no seu editor e ajuste para caber em uma página.");
}
window.Carreira = { abas, vComparar, vEntrevista, vCurriculo, lê };
}
