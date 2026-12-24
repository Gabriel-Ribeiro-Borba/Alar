// Do projeto que funciona ao projeto que se mostra: rubrica, lista de publicação, conferência no GitHub, revisão de outra pessoa e portfólio.
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], esc = Z.esc, linha = Z.linha;
const NOTA = ["Inicial", "Adequado", "Forte"], pronto = p => E.ler("proj:" + p.id) === "pronto", ler = (p, k) => E.ler(`txt:${p.est}/${k}-${p.id}`, "");
const copia = async (t, ok) => { try { await navigator.clipboard.writeText(t); UI.aviso(ok); return true; } catch { UI.aviso("Não consegui copiar. Tente em outro navegador."); return false; } };
const baixa = (nome, txt, tipo) => { const u = URL.createObjectURL(new Blob([txt], { type: tipo })), a = document.createElement("a"); a.href = u; a.download = nome; a.click(); setTimeout(() => URL.revokeObjectURL(u), 4000); };

// ---------- avaliar um projeto ----------
function avaliarHTML(p) {
  if (!pronto(p)) return ""; const r = D.rub(p), R = D.rubrica(p), a = D.avaliado(p), ap = D.apresentavel(p), feitos = D.lista(p).filter(k => E.ler(k)).length, gh = repo(p), op = COMPETENCIAS.filter(c => ETAPAS.some(e => LIGA[e.id]?.c[c.id]) && !["carreira", "comunicar"].includes(c.id));
  const fase = passo(p), dentro = `<p>${ap ? r.q ? `Revisado por ${esc(r.q.quem)}. É a evidência mais forte que dá para ter aqui.` : "Pronto para mostrar. Falta só alguém de fora olhar." : "Funcionar é uma coisa, estar pronto para alguém ver é outra. Avalie com honestidade: um ponto inicial é só a próxima melhoria."}</p>
    <h3>Avalie o seu trabalho</h3><div class="rubrica">${R.map(([d, ...t], i) => `<fieldset><legend>${esc(d)}</legend>${t.map((x, k) => `<label><input type="radio" name="rb${i}" data-rb="${i}" value="${k}" ${r.n?.[i] === k ? "checked" : ""}><span><b>${NOTA[k]}</b>${esc(x)}</span></label>`).join("")}</fieldset>`).join("")}</div>
    <p class="meta" id="rb-t" aria-live="polite">${a ? a.ok ? "Nenhum ponto fraco." : `Para melhorar primeiro: ${a.fracas.map(esc).join(", ")}.` : "Marque uma opção em cada linha."}</p>
    ${fase < 1 ? '<p class="meta">Depois vem a lista do que conferir antes de mostrar.</p>' : `${D.livre(p) ? `<h3>O que este projeto usou de verdade?</h3><p class="meta">Marque só o que você sabe defender em uma conversa. Elas sobem de nível com o projeto.</p><div class="escolhas miudas">${op.map(c => `<label><input type="checkbox" data-rc="${c.id}" ${r.c?.includes(c.id) ? "checked" : ""}><span>${esc(c.n)}</span></label>`).join("")}</div>` : ""}
    <h3 id="h-lista">Antes de mostrar</h3><ul class="pronto">${D.PUBLICAR.map((t, i) => `<li><label><input type="checkbox" data-ap="${i}" ${E.ler(`check:${p.id}/a${i}`) ? "checked" : ""}><span>${esc(t)}</span></label></li>`).join("")}</ul>
    ${gh ? `<div class="acoes"><button data-gh>Conferir o repositório</button></div><p class="meta">Seu navegador pergunta ao GitHub o que é público em ${esc(gh.join("/"))}. Nada é alterado.</p><div class="retorno texto" id="gh-r" hidden></div>` : ""}
    ${fase < 2 ? "" : `<h3>O que ele mudou</h3><label for="res-p">Uma frase com o resultado, para o portfólio e o currículo</label><input id="res-p" maxlength="200" placeholder="Reduziu de 2 horas para 5 minutos o fechamento do caixa" value="${esc(ler(p, "res"))}">
    <h3>Revisão de outra pessoa</h3>${r.q ? `<p>${esc(r.q.quem)}, em ${new Date(r.q.t).toLocaleDateString("pt-BR")}: ${esc(r.q.nota)}</p><button class="texto-b" data-semrev>Apagar esta revisão</button>` : `<p class="meta">Pode ser um colega, um professor ou alguém de uma comunidade. Mande a rubrica junto: fica mais fácil ajudar.</p><div class="acoes"><button data-pede>Copiar pedido de revisão</button></div><form class="linha-form" id="f-rev"><div><label for="rv-q">Quem revisou</label><input id="rv-q" required maxlength="80"></div><div><label for="rv-n">O que você mudou depois</label><input id="rv-n" required minlength="10" maxlength="300"></div><button>Registrar revisão</button></form>`}`}`}`;
  return `<section class="avaliar" id="s-avaliar"><h2>${ap ? "Pronto para mostrar" : "Deixe pronto para mostrar"}</h2>${p.port || r.n || feitos ? dentro : `<p>Este é um exercício, e já cumpriu o papel dele.</p><details><summary>Quero levar este para o portfólio</summary>${dentro}</details>`}</section>`;
}
// Uma parte por vez: primeiro a rubrica, depois a lista, por fim a revisão
const passo = p => !D.avaliado(p)?.ok ? 0 : D.lista(p).every(k => E.ler(k)) ? 2 : 1;
function ligaAvaliar(p, refaz) {
  if (!$("#s-avaliar")) return; const grava = f => { const r = { ...D.rub(p) }; f(r); E.gravar("rub:" + p.id, r, true); E.marcaDia(); }, antes = D.apresentavel(p), fase = passo(p);
  const checa = () => { const a = D.avaliado(p); $("#rb-t").textContent = a ? a.ok ? "Nenhum ponto fraco." : `Para melhorar primeiro: ${a.fracas.join(", ")}.` : "Marque uma opção em cada linha."; if (D.apresentavel(p) !== antes) { refaz("#s-avaliar h2"); UI.aviso(antes ? "O projeto voltou para revisão." : "Projeto pronto para mostrar. Ele já está no seu portfólio."); } else if (passo(p) !== fase) refaz("#h-lista"); };
  $$("[data-rb]").forEach(c => c.onchange = () => { grava(r => { r.n = D.rubrica(p).map((_, i) => r.n?.[i] ?? -1); r.n[c.dataset.rb] = +c.value; }); checa(); });
  $$("[data-ap]").forEach(c => c.onchange = () => { E.gravar(`check:${p.id}/a${c.dataset.ap}`, c.checked ? 1 : 0, true); checa(); });
  $$("[data-rc]").forEach(c => c.onchange = () => grava(r => r.c = $$("[data-rc]:checked").map(x => x.dataset.rc)));
  if ($("#res-p")) $("#res-p").onchange = e => E.gravar(`txt:${p.est}/res-${p.id}`, e.target.value.trim(), true);
  $("[data-gh]")?.addEventListener("click", ev => confere(p, ev.target));
  $("[data-pede]")?.addEventListener("click", () => copia(`Oi! Terminei um projeto e queria um olhar de fora: ${p.titulo}.\n${ler(p, "url")}\n\nSe puder, me diga em cada ponto se está inicial, adequado ou forte:\n${D.rubrica(p).map(([d, , a]) => `- ${d}. Adequado é: ${a}`).join("\n")}\n\nE uma coisa que você mudaria primeiro. Obrigado!`, "Pedido copiado. Mande para quem pode ajudar."));
  $("#f-rev")?.addEventListener("submit", e => { e.preventDefault(); grava(r => r.q = { quem: $("#rv-q").value.trim(), nota: $("#rv-n").value.trim(), t: Date.now() }); refaz(); UI.aviso("Revisão registrada."); });
  $("[data-semrev]")?.addEventListener("click", () => { grava(r => delete r.q); refaz(); });
}
// Só metadados públicos, só quando a pessoa pede
const repo = p => ler(p, "url").match(/^https:\/\/github\.com\/([\w.-]+)\/([\w.-]+?)(?:\.git)?(?:[/?#]|$)/)?.slice(1, 3);
async function confere(p, b) {
  const [o, n] = repo(p), s = $("#gh-r"), G = async c => { const r = await fetch(`https://api.github.com/repos/${o}/${n}${c}`); if (!r.ok) throw r.status; return r.json(); }; b.disabled = true; s.hidden = false; s.innerHTML = "<p>Um momento…</p>";
  try {
    const [r, f, me] = await Promise.all([G(""), G("/contents").catch(() => []), G("/readme").catch(() => null)]), N = f.map(x => x.name.toLowerCase()), tem = re => N.some(x => re.test(x));
    const L = [[!!me && me.size > 600, "README com explicação", me ? "O README é curto. Conte o problema, o resultado e como rodar." : "Não achei um README."], [!!r.description, "Descrição do repositório", "Preencha a descrição, no canto direito da página."], [!!r.license, "Licença", "Sem licença, ninguém sabe se pode usar. Adicione uma."], [!tem(/^\.env$/), "Nenhum .env publicado", "Há um arquivo .env público. Se tiver chave, revogue agora e depois tire do repositório."],
      ...(D.tipo(p) === "codigo" || D.tipo(p) === "ia" ? [[tem(/^(tests?|__tests__|spec|e2e)$|test/), "Pasta ou arquivo de testes", "Não vi testes na raiz. Se estiverem em outro lugar, tudo bem."], [tem(/^\.gitignore$/), "Arquivo .gitignore", "Adicione um .gitignore para não subir arquivos temporários."]] : [])];
    s.innerHTML = `<ul class="confere">${L.map(([ok, t, d]) => `<li class="${ok ? "ok" : ""}"><b>${ok ? "Tem" : "Falta"}:</b> ${esc(t)}${ok ? "" : `. ${esc(d)}`}</li>`).join("")}</ul><p class="meta">Última mudança em ${new Date(r.pushed_at).toLocaleDateString("pt-BR")}. A conferência só vê o que é público e não julga o código.</p>`;
  } catch (e) { s.innerHTML = `<p>${e === 404 ? "O GitHub não achou esse repositório. Ele está público?" : e === 403 || e === 429 ? "O GitHub limitou as consultas por agora. Tente de novo daqui a uma hora." : "Não consegui falar com o GitHub deste endereço. Confira a lista acima à mão."}</p>`; }
  b.disabled = false;
}

// ---------- portfólio ----------
const abas = v => UI.abas("Projetos", [["projetos", "Projetos da trilha"], ["portfolio", "Meu portfólio"]], v);
const meus = () => Object.values(Z.projeto).filter(p => pronto(p) && !/^(contratacao|vitrine|carreira|git\/perfil)/.test(p.id));
const mostra = p => [E.ler(`txt:${p.est}/res-${p.id}`) || Z.partes(p).oque.replace(/\*\*|`/g, ""), Object.entries(D.mapa(p)).filter(([, n]) => n >= 2).map(([c]) => D.comp(c).n)];
const eu = () => ({ nome: E.ler("cfg:nome", ""), titulo: E.ler("cfg:titulo", ""), links: E.ler("cfg:links", "") });
const links = t => t.split(/\s+/).filter(u => /^https?:\/\/[^\s"<>]+$/.test(u));
function vPortfolio() {
  const T = meus(), ap = T.filter(D.apresentavel).filter(p => !D.arquivado(p)), quase = T.filter(p => !D.apresentavel(p) && !D.arquivado(p)), arq = T.filter(D.arquivado), dem = D.doArea().filter(c => c.n >= 2), u = eu();
  const item = (p, extra) => { const [t, cs] = mostra(p), url = E.ler(`txt:${p.est}/url-${p.id}`, ""); return `<li><div><h3><a href="#p-${p.id}">${esc(p.titulo)}</a></h3><p>${esc(t)}</p><p class="meta">${cs.map(esc).join(", ")}</p></div><div class="lado">${extra}${/^https?:/.test(url) ? `<a href="${esc(url)}" target="_blank" rel="noopener">Abrir</a>` : ""}<button class="texto-b" data-arq="${p.id}">${D.arquivado(p) ? "Trazer de volta" : "Arquivar"}</button></div></li>`; };
  $("#tela").innerHTML = `<div class="pagina estreita portfolio">${abas("portfolio")}<h1>Meu portfólio</h1><p class="lide">${ap.length ? `${ap.length === 1 ? "Um projeto pronto" : `${ap.length} projetos prontos`} para mostrar.` : "Aqui ficam os projetos que você pode mostrar a alguém. Três bons valem mais do que dez pela metade."}</p>
    ${ap.length ? `<section><h2>Prontos para mostrar</h2><ul class="lista-f">${ap.map(p => item(p, `<span class="meta">${D.estado(p)[1]}</span>`)).join("")}</ul></section>` : ""}
    ${quase.length ? `<section><h2>Funcionam, mas falta acabamento</h2><p>Avalie com a rubrica e complete a lista de publicação na página de cada um.</p><ul class="lista-f">${quase.map(p => item(p, `<a href="#p-${p.id}" data-ir="avaliar">Avaliar</a>`)).join("")}</ul></section>` : ""}
    ${!T.length ? `<section><p>O primeiro da sua trilha é <a href="#p-${PORTFOLIO[0].itens[0].id}">${esc(PORTFOLIO[0].itens[0].titulo)}</a>.</p></section>` : ""}
    <section><h2>Como você se apresenta</h2><form id="f-eu"><label for="eu-n">Nome</label><input id="eu-n" maxlength="60" value="${esc(u.nome)}"><label for="eu-t">Uma linha sobre você</label><input id="eu-t" maxlength="140" placeholder="Estudante de ADS que automatiza tarefas com Python" value="${esc(u.titulo)}"><label for="eu-l">Links, um por linha</label><textarea id="eu-l" rows="3" placeholder="https://github.com/voce">${esc(u.links)}</textarea></form></section>
    <section><h2>Levar para fora</h2><p>O portfólio só sai daqui quando você copia ou baixa. Vão os projetos prontos para mostrar, seu nome, sua linha e seus links. Notas, dificuldades e horas ficam com você.</p><div class="acoes"><button class="cheio" data-html ${ap.length ? "" : "disabled"}>Baixar página pronta</button><button data-md ${ap.length ? "" : "disabled"}>Copiar para o README do GitHub</button></div>${ap.length ? "" : '<p class="meta">Disponível quando houver um projeto pronto para mostrar.</p>'}</section>
    ${dem.length ? `<section><h2>O que os projetos demonstram</h2><p>${dem.map(c => `<a href="#k-${c.id}">${esc(D.comp(c.id).n)}</a>`).join(", ")}.</p></section>` : ""}
    ${arq.length ? `<section><h2>Arquivados</h2><p>Não aparecem no portfólio, mas continuam valendo como evidência.</p><ul class="lista-f">${arq.map(p => item(p, "")).join("")}</ul></section>` : ""}</div>`;
  const g = (s, k) => $(s).onchange = e => E.gravar(k, e.target.value.trim(), true); g("#eu-n", "cfg:nome"); g("#eu-t", "cfg:titulo"); g("#eu-l", "cfg:links"); $("#f-eu").onsubmit = e => e.preventDefault();
  $$("[data-arq]").forEach(b => b.onclick = () => { const k = "arq:" + b.dataset.arq; E.gravar(k, E.ler(k) ? 0 : 1, true); vPortfolio(); });
  $("[data-md]").onclick = () => copia(emMd(ap), "Copiado. Cole no README do seu perfil no GitHub.");
  $("[data-html]").onclick = () => { baixa("portfolio.html", emHtml(ap), "text/html"); UI.aviso("Baixado. Publique em qualquer hospedagem de páginas, como o GitHub Pages."); };
}
const urlDe = p => { const u = E.ler(`txt:${p.est}/url-${p.id}`, ""); return /^https?:\/\//.test(u) ? u : ""; };
const emMd = L => { const u = eu(); return `# ${u.nome || "[Seu nome]"}\n\n${u.titulo || "[Uma linha sobre você]"}\n\n## Projetos\n\n${L.map(p => { const [t, c] = mostra(p); return `### ${urlDe(p) ? `[${p.titulo}](${urlDe(p)})` : p.titulo}\n\n${t}\n\n${c.join(", ")}`; }).join("\n\n")}\n${links(u.links).length ? `\n## Contato\n\n${links(u.links).map(l => "- " + l).join("\n")}\n` : ""}`; };
const emHtml = L => { const u = eu(), t = esc(u.nome || "Portfólio"); return `<!DOCTYPE html>\n<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t}</title><meta name="description" content="${esc(u.titulo)}"><style>:root{color-scheme:light dark}body{font:17px/1.6 system-ui,sans-serif;max-width:44rem;margin:0 auto;padding:4rem 1.4rem}h1{font-size:2.4rem;line-height:1.1;margin:0}h2{margin:3rem 0 0;font-size:1.35rem}h3{margin:2rem 0 .3rem;font-size:1.15rem}p{margin:.4rem 0}small{opacity:.75;font-size:.92rem}a{color:inherit;text-underline-offset:.2em}</style></head><body><main><h1>${t}</h1><p>${esc(u.titulo)}</p><h2>Projetos</h2>${L.map(p => { const [d, c] = mostra(p); return `<article><h3>${urlDe(p) ? `<a href="${esc(urlDe(p))}">${esc(p.titulo)}</a>` : esc(p.titulo)}</h3><p>${esc(d)}</p><small>${c.map(esc).join(", ")}</small></article>`; }).join("")}${links(u.links).length ? `<h2>Contato</h2>${links(u.links).map(l => `<p><a href="${esc(l)}">${esc(l)}</a></p>`).join("")}` : ""}</main></body></html>`; };
window.Portfolio = { avaliarHTML, ligaAvaliar, vPortfolio, abas, meus, mostra, urlDe, copia, eu, links };
}
