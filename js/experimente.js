// "Experimente a área": oito situações de trabalho para fazer antes de escolher, e o resultado.
// Os textos e os pesos estão em dados/escolha.js. Aqui ficam as cenas, uma por letra, e a conta.
// Estado: cfg:exp = { r: { <desafio>: { q: 2 quer | 1 talvez | -1 não, ok, s: segundos } }, d: { <desafio>: resposta de "depois" } }
{
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)], esc = t => Z.esc(t);
const ORDEM = ["A", "L", "G", "R", "B", "M", "S", "P"], D = id => DESAFIOS.find(d => d.id === id), nomeDe = id => AREAS.find(a => a.id === id).nome;
const guardado = () => { const x = E.ler("cfg:exp"); return { r: { ...x?.r }, d: { ...x?.d } }; };
const feitos = () => ORDEM.filter(id => guardado().r[id]);
const lista = L => L.length < 2 ? L.join("") : `${L.slice(0, -1).join(", ")} e ${L.at(-1)}`;
const minusc = t => t.replace(/^[A-ZÀ-Ú](?=[^A-Z\s]*(\s|$))/, c => c.toLowerCase());
// Nomes como "QA e testes" já têm "e": nesse caso a lista só usa vírgulas
const nomes = L => { const n = L.map(a => minusc(nomeDe(a))); return n.some(x => x.includes(" e ")) ? n.join(", ") : lista(n); };

// ---------- a conta ----------
// Média do que a pessoa quis repetir, pelo peso de cada desafio na área. Acertar ajuda pouco. A resposta concreta de "depois" desempata.
// Área com poucos desafios respondidos perde força, para não subir por uma resposta só.
function pontos({ r, d }) {
  const areas = [...new Set(DESAFIOS.flatMap(x => Object.keys(x.areas)))];
  return areas.map(a => {
    let s = 0, p = 0;
    for (const x of DESAFIOS) { const v = r[x.id], k = x.areas[a]; if (!v || !k) continue; p += k; s += k * (v.q + (v.ok && v.q > 0 ? .2 : 0)); const i = v.q > 0 && d[x.id] != null ? x.depois[1][d[x.id]][1].indexOf(a) : -1; if (i >= 0) s += (i ? 2.6 : 4) * v.q / 2; }
    return { a, n: p ? s / 4 * (.4 + .6 * p / 4) : -9 };
  }).sort((x, y) => y.n - x.n);
}
// As três primeiras. Se a quarta empatou com a terceira, ela aparece também, em vez de sumir pela ordem da lista.
const melhores = est => { const L = pontos(est).filter(x => x.n > 0); return L.slice(0, L[3] && L[2].n - L[3].n < .001 ? 4 : 3).map(x => x.a); };

// ---------- cenas ----------
// Cada cena recebe onde se desenhar e avisa quando terminou: fim(acertou, texto do que aconteceu)
const opcoes = (L, atr) => `<ul class="op">${L.map((t, i) => `<li><button type="button" ${atr}="${i}">${esc(t)}</button></li>`).join("")}</ul>`;
const CENAS = {
  A(el, fim) {
    const L = [["03h12", "Bruno entrou no sistema de madrugada", "Ele está de plantão nesta semana.", "Estranho no horário, mas ele está de plantão. Tem explicação."], ["04h00", "O servidor de cópias enviou 80 GB", "Faz isso toda noite, no mesmo horário.", "É muito dado, mas é a cópia de segurança de toda noite."],
      ["08h01", "Davi errou a senha quatro vezes", "Depois ligou para o suporte.", "Quem ataca não costuma ligar para o suporte. Davi só esqueceu a senha."], ["09h20", "Carla entrou de Lisboa e baixou 600 arquivos", "Às 9h05, ela tinha entrado de São Paulo."], ["09h40", "O antivírus bloqueou um anexo de Elisa", "O arquivo não chegou a ser aberto.", "O perigo era real, mas já foi barrado. Pode esperar alguns minutos."]];
    let erros = 0;
    el.innerHTML = `<div class="registro"><p class="barra-cena">Central de alertas<span>5 novos</span></p><ul>${L.map(([h, t, s], i) => `<li><button type="button" data-i="${i}"><time>${h}</time><span><b>${t}</b><small>${s}</small></span></button></li>`).join("")}</ul></div><div class="fala-cena" aria-live="polite"></div>`;
    const f = $(".fala-cena", el);
    $$("[data-i]", el).forEach(b => b.onclick = () => {
      if (+b.dataset.i !== 3) { erros++; b.classList.add("nao"); b.disabled = true; f.innerHTML = `<p>${L[b.dataset.i][3]} Tente outro.</p>`; return; }
      b.classList.add("sim"); $$("[data-i]", el).forEach(x => x.disabled = true);
      f.innerHTML = `<p><b>Achou.</b> Ninguém vai de São Paulo a Lisboa em 15 minutos. O que você faz primeiro?</p>${opcoes(["Mando um e-mail para a Carla perguntando", "Bloqueio a conta da Carla e encerro os acessos dela", "Desligo todos os servidores da empresa"], "data-o")}`;
      $$("[data-o]", f).forEach(o => o.onclick = () => { const i = +o.dataset.o; $$("[data-o]", f).forEach(x => x.disabled = true); o.classList.add(i === 1 ? "sim" : "nao");
        fim(i === 1 && erros < 2, ["Quem invadiu pode estar lendo o e-mail dela, e os arquivos continuam saindo. Primeiro se bloqueia a conta, depois se fala com ela por telefone.", "Primeiro você para o vazamento. Depois liga para a Carla: pode até ser um engano, como uma rede que esconde o lugar, e aí basta liberar.", "Isso para o ataque e a empresa junto. Bloquear uma conta resolve, sem derrubar o resto."][i]); });
    });
  },
  L(el, fim) {
    const P = { mapa: ["Mapa da cidade inteira", "mapa"], promo: ["Propaganda de seguro", "faixa"], linha: ["Trocar de linha", "linha"], prox: ["Próximo ônibus: 5 min", "destaque"], noti: ["Notícias da empresa", "faixa"], avisa: ["Avisar quando estiver chegando", "linha"] }, v = [];
    const desenha = () => {
      el.innerHTML = `<div class="tela-onibus"><div class="fone" aria-label="Tela do celular"><p class="hora">18h42</p>${[0, 1, 2].map(i => v[i] ? `<button type="button" class="peca ${P[v[i]][1]}" data-tira="${v[i]}" aria-label="Tirar ${P[v[i]][0]}">${P[v[i]][0]}</button>` : `<span class="lugar">${i + 1}</span>`).join("")}</div>
      <div><p class="meta">Toque para colocar. Toque no celular para tirar.</p><ul class="op">${Object.keys(P).map(k => `<li><button type="button" data-poe="${k}" ${v.includes(k) || v.length > 2 ? "disabled" : ""}>${P[k][0]}</button></li>`).join("")}</ul><button type="button" class="cheio" data-ok ${v.length < 3 ? "disabled" : ""}>Usar esta tela</button></div></div>`;
      const foca = s => $(s, el)?.focus({ preventScroll: true });
      $$("[data-poe]", el).forEach(b => b.onclick = () => { v.push(b.dataset.poe); desenha(); foca(v.length > 2 ? "[data-ok]" : "[data-poe]:not(:disabled)"); }); $$("[data-tira]", el).forEach(b => b.onclick = () => { v.splice(v.indexOf(b.dataset.tira), 1); desenha(); foca("[data-poe]:not(:disabled)"); });
      $("[data-ok]", el).onclick = () => { $$("button", el).forEach(b => b.disabled = true); const lixo = v.filter(k => ["promo", "noti"].includes(k)).length;
        fim(v[0] === "prox" && !lixo, !v.includes("prox") ? "Faltou o que a pessoa foi procurar: quando o ônibus chega. Na chuva, ela fecha o aplicativo e olha para a rua." : v[0] !== "prox" ? "O horário está lá, mas não em primeiro. Com pressa, a pessoa lê só o topo da tela." : lixo ? "O principal está no topo. Mas sobrou algo que interessa à empresa, e não a quem está na chuva." : v.includes("mapa") ? "Boa. O horário vem primeiro. O mapa da cidade inteira ocupa muito e ajuda pouco quem já está no ponto, então valeria testar com pessoas." : "Boa. A pessoa vê quando o ônibus chega, troca de linha se precisar e guarda o celular até ser avisada."); };
    }; desenha();
  },
  G(el, fim) {
    const L = [["Norte", 4.9, 3], ["Centro", 4.8, 5], ["Praia", 4.7, 12], ["Sul", 4.6, 820], ["Leste", 4.4, 640], ["Oeste", 4.1, 910]]; let min = 0, mexeu = false;
    el.innerHTML = `<div class="painel-g"><label for="g-min">Mostrar só lojas com pelo menos <output>0</output> avaliações</label><input id="g-min" type="range" min="0" max="300" step="10" value="0"><ul></ul><p class="meta">Nota de 0 a 5. Toque na loja que leva o prêmio.</p></div>`;
    const lista = () => { $("ul", el).innerHTML = L.filter(x => x[2] >= min).map(([n, v, q]) => `<li><button type="button" data-l="${n}"><b>${n}</b><i><u style="width:${v * 20}%"></u></i><span>${String(v).replace(".", ",")}</span><small>${q} avaliações</small></button></li>`).join("");
      $$("[data-l]", el).forEach(b => b.onclick = () => { const n = b.dataset.l; b.classList.add(n === "Sul" ? "sim" : "nao"); $$("button,input", el).forEach(x => x.disabled = true);
        fim(n === "Sul", n === "Sul" ? `A Sul tem a melhor nota entre as lojas com muitas avaliações. ${mexeu ? "O filtro mostrou o que a lista escondia." : "Você viu isso sem nem usar o filtro."}` : ["Norte", "Centro", "Praia"].includes(n) ? `A ${n} tem só ${L.find(x => x[0] === n)[2]} avaliações. Bastam dois clientes irritados para a nota despencar. A Sul mantém 4,6 com 820.` : `A ${n} tem muitas avaliações, mas a Sul também tem, e com nota maior.`); }); };
    $("input", el).oninput = e => { min = +e.target.value; mexeu = true; $("output", el).value = min; lista(); }; lista();
  },
  R(el, fim) {
    const C = 4, muro = ["2,0", "0,1", "1,1", "1,2", "3,3"], alvo = "3,0", ORD = { A: "Andar", E: "Virar à esquerda", D: "Virar à direita" }, SOL = "AAEAADAEA"; let prog = [], tent = 0, t = 0;
    const VET = [[1, 0], [0, 1], [-1, 0], [0, -1]]; let pos = { x: 0, y: 3, v: 0 };
    el.innerHTML = `<div class="robo"><div class="grade" role="img" aria-label="Grade de 4 por 4. O robô começa embaixo, à esquerda, virado para a direita. A caixa está em cima, à direita."></div><div><div class="ordens">${Object.entries(ORD).map(([k, n]) => `<button type="button" data-c="${k}">${n}</button>`).join("")}</div><ol class="programa" aria-label="Seu programa"></ol><div class="acoes"><button type="button" class="cheio" data-roda>Rodar</button><button type="button" data-limpa>Limpar</button></div><p class="fala-cena" aria-live="polite">O robô está virado para a direita. Os quadrados cheios são paredes.</p></div></div>`;
    const f = $(".fala-cena", el), mapa = () => { $(".grade", el).innerHTML = Array.from({ length: 16 }, (_, i) => { const x = i % C, y = i / C | 0, k = `${x},${y}`; return `<span class="${muro.includes(k) ? "muro" : ""}">${k === alvo ? '<svg viewBox="0 0 24 24"><path d="M3 8l9-4 9 4v9l-9 4-9-4zM3 8l9 4 9-4M12 12v9"/></svg>' : ""}${pos.x === x && pos.y === y ? `<b style="rotate:${pos.v * 90}deg"><svg viewBox="0 0 24 24"><path d="M5 5l15 7-15 7 4-7z"/></svg></b>` : ""}</span>`; }).join(""); };
    const mostra = () => { $(".programa", el).innerHTML = prog.map((k, i) => `<li><button type="button" data-p="${i}" aria-label="Tirar ordem ${i + 1}: ${ORD[k]}">${ORD[k]}</button></li>`).join("") || "<li class='meta'>Nenhuma ordem ainda.</li>"; $$("[data-p]", el).forEach(b => b.onclick = () => { prog.splice(+b.dataset.p, 1); mostra(); }); };
    const trava = v => $$("button", el).forEach(b => b.disabled = v);
    const roda = (lista, mostrando) => { f.textContent = "Rodando."; pos = { x: 0, y: 3, v: 0 }; mapa(); trava(true); let i = 0; clearInterval(t);
      const passo = () => { if (!el.isConnected) return clearInterval(t); const li = $$(".programa li", el); li.forEach((l, k) => l.classList.toggle("agora-o", k === i)); const k = lista[i];
        if (!k) { clearInterval(t); const ok = `${pos.x},${pos.y}` === alvo; if (ok) return fim(!mostrando && tent < 4, mostrando ? "Este é um caminho. Ver uma solução e entender cada passo também é como se aprende." : tent === 1 ? "De primeira. Você planejou o caminho inteiro antes de rodar." : `Chegou na tentativa ${tent}. Rodar, ver onde quebrou e ajustar é exatamente o trabalho.`); trava(false); f.textContent = `As ordens acabaram, e o robô não chegou à caixa. Falta pouco? Acrescente o resto.`; if (tent > 2) ajuda(); return; }
        if (k === "E") pos.v = (pos.v + 3) % 4; else if (k === "D") pos.v = (pos.v + 1) % 4; else { const [dx, dy] = VET[pos.v], x = pos.x + dx, y = pos.y + dy; if (x < 0 || y < 0 || x > 3 || y > 3 || muro.includes(`${x},${y}`)) { clearInterval(t); trava(false); f.textContent = `Bateu na ordem ${i + 1}: ${ORD[k].toLowerCase()}. Tudo antes dela funcionou.`; if (tent > 2) ajuda(); return; } pos.x = x; pos.y = y; }
        mapa(); i++; }; t = setInterval(passo, 330); passo(); };
    const ajuda = () => { if ($("[data-mostra]", el)) return; const b = document.createElement("button"); b.type = "button"; b.dataset.mostra = 1; b.textContent = "Me mostre um caminho"; $(".acoes", el).append(b); b.onclick = () => { prog = [...SOL]; mostra(); roda(prog, true); }; };
    $$("[data-c]", el).forEach(b => b.onclick = () => { if (prog.length > 15) { f.textContent = "Dezesseis ordens é o limite. Dá para chegar com nove."; return; } prog.push(b.dataset.c); mostra(); });
    $("[data-limpa]", el).onclick = () => { prog = []; pos = { x: 0, y: 3, v: 0 }; mapa(); mostra(); }; $("[data-roda]", el).onclick = () => { if (!prog.length) { f.textContent = "Dê pelo menos uma ordem."; return; } tent++; roda(prog); }; mapa(); mostra();
  },
  B(el, fim) {
    const L = [["cab", "Seu carrinho"], ["item", "Tênis Corre, preto, 41"], ["qtd", "Quantidade: 2. Só resta 1 no estoque", 1], ["un", "R$ 200,00 cada"], ["sub", "Subtotal: R$ 400,00"], ["desc", "Desconto de 10%: menos R$ 40,00"], ["fre", "Frete: R$ 15,00"], ["tot", "Total: R$ 385,00", 1], ["dat", "Entrega até 31 de novembro", 1], ["pag", "Pagar"]];
    el.innerHTML = `<div class="nota-loja">${L.map(([k, t], i) => `<button type="button" class="${k}" data-i="${i}" aria-pressed="false">${t}</button>`).join("")}</div><div class="acoes"><button type="button" class="cheio" data-ok>Conferir</button><span class="meta" aria-live="polite">Nada marcado</span></div>`;
    const m = () => $$("[data-i][aria-pressed=true]", el).map(b => +b.dataset.i);
    $$("[data-i]", el).forEach(b => b.onclick = () => { b.setAttribute("aria-pressed", b.getAttribute("aria-pressed") !== "true"); const n = m().length; $(".acoes .meta", el).textContent = n ? `${n} ${n === 1 ? "marcado" : "marcados"}` : "Nada marcado"; });
    $("[data-ok]", el).onclick = () => { const v = m(); if (!v.length) { $(".acoes .meta", el).textContent = "Marque pelo menos um."; return; } const a = v.filter(i => L[i][2]).length, x = v.length - a; $$("button", el).forEach(b => b.disabled = true); $$("[data-i]", el).forEach((b, i) => { if (L[i][2]) b.classList.add("sim"); else if (v.includes(i)) b.classList.add("nao"); });
      fim(a > 1 && !x, `${a === 3 ? "Você achou os três." : a ? `Você achou ${a} de 3.` : "Nenhum desta vez."}${x ? ` E marcou ${x} que ${x === 1 ? "estava certo" : "estavam certos"}.` : ""} O total deveria ser R$ 375,00, dá para comprar 2 com só 1 no estoque, e novembro tem 30 dias.`); };
  },
  M(el, fim) {
    const T = [["Está vazando água na cozinha", 1], ["Cheiro de gás no corredor", 1], ["A água está caindo no quadro de luz", 1], ["Quando chega a conta de água?", 0], ["A luz do jardim está fraca", 0], ["Posso trocar o gás na semana que vem?", 0]], N = [["Cheiro de queimado na tomada", 1], ["Estourou um cano no banheiro", 1], ["O quadro da sala está caindo", 0], ["Já consertaram, parou de ficar vazando", 0]], W = ["água", "vazando", "gás", "cheiro", "caindo", "luz", "conta", "semana"], v = [];
    const urg = t => v.some(w => t.toLowerCase().split(/[^a-zà-ú]+/).includes(w)), certos = L => L.filter(([t, u]) => urg(t) === !!u).length;
    const linhas = L => L.map(([t, u]) => { const d = urg(t), ok = d === !!u; return `<li class="${ok ? "certo" : "errado"}"><span>${t}</span><small>${d ? "avisou" : "deixou para depois"}${ok ? "" : u ? ", e era urgente" : ", à toa"}</small></li>`; }).join("");
    const desenha = () => {
      el.innerHTML = `<div class="ensina"><p class="meta">Avisar se a mensagem tiver:</p><div class="fichas">${W.map(w => `<button type="button" data-w="${w}" aria-pressed="${v.includes(w)}" ${!v.includes(w) && v.length > 2 ? "disabled" : ""}>${w}</button>`).join("")}</div><ul class="msgs">${linhas(T)}</ul><div class="acoes"><button type="button" class="cheio" data-ok ${v.length ? "" : "disabled"}>Testar com mensagens novas</button><span class="meta" aria-live="polite">${certos(T)} de ${T.length} certas</span></div></div>`;
      $$("[data-w]", el).forEach(b => b.onclick = () => { const w = b.dataset.w; v.includes(w) ? v.splice(v.indexOf(w), 1) : v.push(w); desenha(); $(`[data-w="${w}"]`, el).focus({ preventScroll: true }); });
      $("[data-ok]", el).onclick = () => { const a = certos(T), n = certos(N); $$("button", el).forEach(b => b.disabled = true); $(".msgs", el).insertAdjacentHTML("afterend", `<p class="meta novas">Mensagens que ela nunca viu:</p><ul class="msgs">${linhas(N)}</ul>`);
        fim(a > 4, `Nos exemplos, ${a} de ${T.length}. Nas mensagens novas, ${n} de ${N.length}. ${a - 2 > n ? "Parecia pronta, e não estava. Palavra solta não entende \"parou de ficar vazando\"." : "Uma lista de palavras chega até certo ponto e para."} Por isso se testa sempre com o que a máquina ainda não viu.`); };
    }; desenha();
  },
  S(el, fim) {
    const Q = [["Você já desligou e ligou o computador?", "Já! Duas vezes. Nada mudou."], ["A internet do seu celular funciona na mesma rede?", "Funciona. Estou até vendo mensagem."], ["Aparece algum símbolo diferente perto do relógio?", "Tem um aviãozinho. Isso é normal?"], ["O computador do lado está com internet?", "Está, a minha colega está navegando."], ["Que documento você precisa enviar?", "Um contrato! Isso importa agora?"]], R = ["O roteador quebrou", "O computador tem vírus", "O modo avião está ligado", "A empresa de internet caiu"]; let n = 0;
    el.innerHTML = `<div class="ligacao"><p class="barra-cena">Dona Lúcia<span>em ligação</span></p><p class="meta">Pergunte:</p>${opcoes(Q.map(q => q[0]), "data-q")}<p class="meta">Quando souber, diga o que é:</p>${opcoes(R, "data-r")}</div>`;
    $$("[data-q]", el).forEach(b => b.onclick = () => { n++; b.disabled = true; b.insertAdjacentHTML("afterend", `<p class="resp" role="status"><b>Dona Lúcia:</b> ${Q[b.dataset.q][1]}</p>`); });
    $$("[data-r]", el).forEach(b => b.onclick = () => { const i = +b.dataset.r; b.classList.add(i === 2 ? "sim" : "nao"); $$("button", el).forEach(x => x.disabled = true);
      fim(i === 2 && n > 0 && n < 4, i === 2 ? n === 0 ? "Acertou, mas no palpite. Com outra pessoa, o palpite sai caro: perguntar leva 20 segundos." : `Era o modo avião. ${n === 1 ? "Uma pergunta só, a certa." : `Você resolveu com ${n} perguntas.`} O contrato foi enviado a tempo.` : ["O celular e a colega usam a mesma rede e funcionam. O roteador está bem. O aviãozinho perto do relógio era a pista.", "Pode acontecer, mas é a hipótese mais demorada de testar. O aviãozinho perto do relógio era a pista.", "", "A colega ao lado navega normalmente, então a internet do lugar está de pé. O aviãozinho perto do relógio era a pista."][i]); });
  },
  P(el, fim) {
    const L = [["pedir", "Ver o cardápio e pedir pelo celular", 4], ["pagar", "Pagar pelo aplicativo", 5], ["pronto", "Avisar quando o lanche estiver pronto", 3], ["hora", "Marcar a hora de retirar", 3], ["pontos", "Ganhar pontos e trocar por brinde", 4], ["foto", "Escolher foto de perfil", 2]], v = new Set(), T = 10;
    const desenha = () => { const g = L.filter(x => v.has(x[0])).reduce((a, x) => a + x[2], 0);
      el.innerHTML = `<div class="corte"><p class="orc"><b>${T - g}</b> de ${T} dias livres</p><div class="corte-dias" aria-hidden="true">${Array.from({ length: T }, (_, i) => `<i class="${i < g ? "on" : ""}"></i>`).join("")}</div><ul class="op">${L.map(([k, t, d]) => `<li><button type="button" data-k="${k}" aria-pressed="${v.has(k)}" ${!v.has(k) && g + d > T ? "disabled" : ""}><span>${t}</span><small>${d} dias</small></button></li>`).join("")}</ul><button type="button" class="cheio" data-ok ${v.size ? "" : "disabled"}>Fechar a lista</button></div>`;
      $$("[data-k]", el).forEach(b => b.onclick = () => { const k = b.dataset.k; v.has(k) ? v.delete(k) : v.add(k); desenha(); $(`[data-k="${k}"]`, el).focus({ preventScroll: true }); });
      $("[data-ok]", el).onclick = () => { $$("button", el).forEach(b => b.disabled = true); const enf = ["pontos", "foto"].filter(k => v.has(k)), fila = ["pagar", "pronto", "hora"].some(k => v.has(k));
        fim(v.has("pedir") && fila && !enf.length, !v.has("pedir") ? "Sem ver o cardápio e pedir, o resto não tem o que fazer. É a primeira coisa a entrar." : enf.length ? `${enf.length > 1 ? "Pontos e foto agradam" : enf[0] === "pontos" ? "Pontos agradam" : "Foto de perfil agrada"}, mas a fila continua do mesmo tamanho. O objetivo era a fila.` : !fila ? "Pedir pelo celular é o começo. Mas todo mundo ainda desce na mesma hora para buscar e pagar." : v.has("pagar") ? "Defensável: pagar no caixa também faz fila. Você deixou de fora o aviso e a hora marcada, e alguém vai perguntar por quê." : v.has("hora") && v.has("pronto") ? "Pedir, marcar a hora e avisar quando ficar pronto: as três atacam a fila. O pagamento fica para depois, e a cantina vai reclamar. Faz parte." : "Boa direção, e ainda sobraram dias. Dava para atacar a fila por mais um lado."); };
    }; desenha();
  }
};

// ---------- um desafio ----------
const VONTADE = [["Sim, quero mais", 2], ["Talvez", 1], ["Não é para mim", -1]];
// seguir: o que fazer no fim. rotulo: texto do botão que segue.
function montar(el, id, { seguir, rotulo = "Próximo desafio", sobre = "" } = {}) {
  const d = D(id); let ini = 0;
  el.innerHTML = `<article class="exp"><div class="exp-t">${sobre}<h2>${esc(d.nome)}</h2><p class="papel">${esc(d.papel)}.</p><p>${esc(d.situacao)}</p><p class="tarefa">${esc(d.tarefa)}</p></div><div class="cena"></div><div class="exp-fim" tabindex="-1"></div></article>`;
  const cena = $(".cena", el), f = $(".exp-fim", el), io = new IntersectionObserver(v => { if (v.some(x => x.isIntersecting) && !ini) { ini = Date.now(); io.disconnect(); } }, { threshold: .4 }); io.observe(cena); cena.addEventListener("click", () => el.firstChild.dataset.on = 1, { once: true });
  const mostra = () => f.getBoundingClientRect().bottom > innerHeight && f.scrollIntoView({ block: "nearest", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
  CENAS[id](cena, (ok, texto) => {
    const s = ini ? Math.round((Date.now() - ini) / 1000) : 0; io.disconnect();
    f.innerHTML = `<p class="${ok ? "bom" : ""}">${esc(texto)}</p><p>${esc(d.trabalho)}</p><p class="pergunta">Você faria isso por uma hora?</p><div class="acoes">${VONTADE.map(([t, q]) => `<button type="button" data-q="${q}">${t}</button>`).join("")}</div>`;
    f.focus({ preventScroll: true }); mostra();
    $$("[data-q]", f).forEach(b => b.onclick = () => {
      const q = +b.dataset.q, x = guardado(); x.r[id] = { q, ok, s }; delete x.d[id]; E.gravar("cfg:exp", x, true);
      const quem = Object.entries(d.areas).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([a]) => a);
      $(".pergunta", f).remove(); $(".acoes", f).remove();
      f.insertAdjacentHTML("beforeend", `<p>${q > 0 ? "Quem faz isso todo dia" : "Anotado. Quem faz isso todo dia"}: ${esc(nomes(quem))}.</p>${q > 0 ? `<p class="pergunta">${esc(d.depois[0])}</p>${opcoes(d.depois[1].map(o => o[0]), "data-d")}` : ""}<div class="acoes"><button type="button" class="cheio" data-segue>${esc(typeof rotulo === "function" ? rotulo() : rotulo)}</button></div>`);
      $$("[data-d]", f).forEach(o => o.onclick = () => { const y = guardado(); y.d[id] = +o.dataset.d; E.gravar("cfg:exp", y, true); $$("[data-d]", f).forEach(z => z.setAttribute("aria-pressed", z === o)); });
      $("[data-segue]", f).onclick = seguir; f.focus({ preventScroll: true }); mostra();
    });
  });
}

// ---------- a página ----------
// Cada desafio tem endereço (#x-<letra>), e o resultado é #x-fim. É isso que faz "voltar" andar um desafio por vez.
let agora = null, verRes = false;
const abre = id => { if (location.hash === "#experimente") UI.fixa(verRes ? "x-fim" : "x-" + agora); UI.ir("x-" + id); };
// Apaga só as respostas do teste. A área e o progresso ficam como estão.
function refazer() { const est = E.ler("cfg:exp"), h = location.hash.slice(1); E.gravar("cfg:exp", 0, true); agora = null; UI.ir("x-" + ORDEM[0], null, h === "experimente" || h === "x-fim"); UI.aviso("Respostas do teste apagadas. Seu progresso continua igual.", () => { E.gravar("cfg:exp", est, true); const t = location.hash.slice(1); if (/^x-|^experimente$/.test(t)) UI.ir("experimente", null, true); else if (/^(areas|ajustes)$/.test(t)) UI.ir(t); }); }
const trilho = () => { const g = guardado().r; return `<ol class="trilho" aria-label="Desafios">${ORDEM.map((id, i) => `<li><button type="button" data-vai="${id}" class="${g[id] ? "feito" : ""}" ${id === agora ? 'aria-current="step"' : ""} aria-label="Desafio ${i + 1}: ${esc(D(id).nome)}${g[id] ? ", feito" : ""}">${i + 1}</button></li>`).join("")}</ol>`; };
const liga = () => $$("[data-vai]").forEach(b => b.onclick = () => abre(b.dataset.vai));
const segue = () => { const falta = ORDEM.filter(id => !guardado().r[id]); abre(falta.find(id => ORDEM.indexOf(id) > ORDEM.indexOf(agora)) || falta[0] || "fim"); };
function vExperimente(id) {
  const n = feitos().length; verRes = id === "fim" ? n > 0 : !id && n === ORDEM.length; if (id && D(id)) agora = id; else if (!agora || guardado().r[agora]) agora = ORDEM.find(x => !guardado().r[x]) || ORDEM[0]; tela();
}
function tela() {
  if (verRes) return resultado(); const n = feitos().length, i = ORDEM.indexOf(agora);
  $("#tela").innerHTML = `<div class="pagina experimente ${n ? "meio" : ""}"><header class="cab-exp"><div><h1>Experimente antes de escolher</h1>${n ? "" : '<p class="lide">Oito situações de trabalho, de uns dois minutos cada. Não precisa saber nada: o que conta é do que você gosta.</p>'}</div>${trilho()}</header><div id="exp"></div>${n > 2 ? `<p class="ja"><button type="button" data-res>Ver meu resultado com ${n} desafios</button></p>` : `<p class="meta ja">Com três desafios já dá para ver um resultado.</p>`}<p class="ja"><button type="button" class="texto-b" data-pula>Pular este</button></p></div>`;
  montar($("#exp"), agora, { seguir: segue, rotulo: () => ORDEM.every(x => x === agora || guardado().r[x]) ? "Ver meu resultado" : "Próximo desafio", sobre: `<p class="meta">Desafio ${i + 1} de ${ORDEM.length}</p>` });
  liga(); $("[data-res]")?.addEventListener("click", () => abre("fim")); $("[data-pula]").onclick = () => { const L = [...ORDEM.slice(i + 1), ...ORDEM.slice(0, i)].filter(x => !guardado().r[x]); abre(L[0] || "fim"); };
  scrollTo(0, 0);
}
const tempo = s => s < 90 ? `${s} segundos` : `${Math.round(s / 60)} minutos`;
// O que sustenta a sugestão, com o que a pessoa fez e disse
function provas(a, { r, d }) {
  const bom = [], ruim = [];
  for (const x of [...DESAFIOS].sort((p, q) => (q.areas[a] || 0) - (p.areas[a] || 0))) { const v = r[x.id]; if (!v || !x.areas[a]) continue;
    if (v.q > 0) bom.push(`${v.q > 1 ? "Você quis continuar em" : "Você ficou na dúvida em"} “${x.nome}”${v.ok ? " e foi bem" : ""}.`); else if (x.areas[a] > 1) ruim.push(x.nome);
    if (v.q > 0 && d[x.id] != null && x.depois[1][d[x.id]][1].includes(a)) bom.push(`Você escolheu: “${x.depois[1][d[x.id]][0]}”.`); }
  return { bom: bom.slice(0, 3), ruim };
}
function convida(est, top) {
  const A = est.r.A, n = Object.keys(est.r).length, frase = A?.ok && A.s > 0 && A.s < 600 ? `Achei o ataque em ${tempo(A.s)}.` : est.r.R?.ok ? "Programei um robô de entrega." : est.r.B?.ok ? "Achei os erros antes de o site ir ao ar." : `Experimentei ${n} trabalhos de tecnologia.`;
  return `${frase} ${top.length ? `Deu mais certo comigo: ${nomes(top)}.` : ""} E você?\nhttps://gabriel-ribeiro-borba.github.io/Alar/#experimente`;
}
function resultado() {
  const est = guardado(), n = Object.keys(est.r).length, top = melhores(est), nao = ORDEM.filter(id => est.r[id]?.q < 0), falta = ORDEM.length - n, el = $("#tela"); agora = null;
  el.innerHTML = `<div class="pagina experimente res"><header class="cab-exp"><div><h1>${top.length ? "O que prendeu você" : "Nada prendeu você ainda"}</h1><p class="lide">${top.length ? `Você fez ${n} ${n === 1 ? "desafio" : "desafios"}. Estas áreas têm mais do que você quis continuar fazendo.` : "Isso também é uma resposta. Tecnologia tem muita coisa que não coube aqui, e outras áreas podem combinar mais com você."}</p></div>${trilho()}</header>
  ${top.map((a, i) => { const p = provas(a, est), l = LADO[a]; return `<section class="achei"><h2><a href="#a-${a}">${esc(nomeDe(a))}</a></h2><div><ul>${p.bom.map(t => `<li>${esc(t)}</li>`).join("")}</ul>${p.ruim.length ? `<p class="aten"><b>Atenção:</b> você não gostou de ${esc(lista(p.ruim.map(t => `“${t}”`)))}, que também faz parte.</p>` : ""}</div><div><p><b>A parte chata.</b> ${esc(l.chata)}</p><p><b>Programar:</b> ${esc(minusc(l.codigo))}.</p><a class="botao ${i ? "" : "cheio"}" href="#a-${a}">Ver a trilha</a></div></section>`; }).join("")}
  <div class="acoes prox-r">${top.length > 1 ? `<a class="botao" href="#c-${top[0]}-${top[1]}">Comparar as duas primeiras</a>` : ""}${falta ? `<button type="button" data-mais>${falta === 1 ? "Fazer o que falta" : `Fazer os ${falta} que faltam`}</button>` : ""}<button type="button" data-refaz>Refazer o teste</button><a class="botao" href="#areas">Ver as 20 áreas</a></div>
  ${nao.length ? `<section><h2>O que não combinou</h2><p>${esc(lista(nao.map(id => `“${D(id).nome}”`)))}. Saber do que você não gosta também ajuda a escolher.</p></section>` : ""}
  <section class="chama"><div><h2>Desafie alguém</h2><p id="convite">${esc(convida(est, top)).replace("\n", "<br>")}</p></div><button type="button" data-copia-r>Copiar</button></section>
  <p class="fonte">São ${ORDEM.length} situações curtas, e não um teste vocacional. O gosto pesa muito mais que o acerto. Faça a primeira etapa da trilha antes de decidir.</p></div>`;
  liga(); $("[data-mais]")?.addEventListener("click", () => abre(ORDEM.find(x => !est.r[x])));
  $("[data-copia-r]").onclick = async () => { try { await navigator.clipboard.writeText(convida(est, top)); UI.aviso("Copiado. Mande para quem está em dúvida."); } catch { UI.aviso("Não consegui copiar. Selecione o texto e copie."); } };
  $("[data-refaz]").onclick = refazer;
  scrollTo(0, 0);
}

// ---------- o convite na entrada ----------
const principal = a => [...DESAFIOS].sort((x, y) => (y.areas[a] || 0) - (x.areas[a] || 0))[0].id;
function entrada(el) {
  const est = guardado(), n = feitos().length, top = n > 2 ? melhores(est) : [];
  if (n) { el.innerHTML = `<div class="volta-exp"><p>${top.length ? `Do que você experimentou, combinou mais: <b>${esc(nomes(top))}</b>.` : `Você já fez ${n} de ${ORDEM.length} desafios.`}</p><div class="acoes"><a class="botao" href="#experimente">${n < ORDEM.length ? "Continuar experimentando" : "Ver por quê"}</a><button type="button" data-refaz>Refazer o teste</button></div></div>`; $("[data-refaz]", el).onclick = refazer; return; }
  el.innerHTML = `<div class="em-duvida"></div>`; montar($(".em-duvida", el), "A", { seguir: () => { agora = null; location.hash = "experimente"; }, rotulo: "Experimentar mais sete", sobre: '<p class="meta">Não sabe qual área? Experimente uma agora</p>' });
}
window.Exp = { vExperimente, refazer, feitos, entrada, principal, pontos, melhores, ORDEM, CENAS };
}
