// Figuras interativas das aulas: ":::fig nome" no conteúdo chama Fig.nome(elemento).
{
const barra = (rot, pct, val, cl = "") => `<div class="barra ${cl}"><span>${rot}</span><i><b style="width:${Math.max(0, Math.min(100, pct))}%"></b></i><em>${val}</em></div>`;
const faixa = (id, rot, min, max, passo, v) => `<label class="faixa" for="${id}"><span>${rot}</span><input id="${id}" type="range" min="${min}" max="${max}" step="${passo}" value="${v}"><output>${String(v).replace(".", ",")}</output></label>`;
const br = (n, c = 2) => n.toLocaleString("pt-BR", { maximumFractionDigits: c, minimumFractionDigits: c });

window.Fig = {
  previsao(el) {
    const G = {
      "": { estudar: 3, trabalhar: 2.5, programar: 2, dormir: 1.4, voar: -1 },
      estudar: { Python: 3, inglês: 2.3, muito: 1.6, pedras: -1.2 }, trabalhar: { em: 2.4, muito: 2.2, cedo: 1.8, nada: -.5 },
      programar: { em: 2.8, um: 2.2, muito: 1.2, bananas: -1.5 }, dormir: { cedo: 3, muito: 2, pouco: 1.5, voando: -1 }, voar: { para: 2.6, alto: 2.2, baixo: .6, Python: -1 },
      Python: { hoje: 2.6, e: 2, ".": 1.8, azul: -1.4 }, inglês: { hoje: 2.5, ".": 2.2, e: 1.8, quadrado: -1.5 }, muito: { hoje: 2.4, ".": 2.4, cedo: 1.2, Marte: -1.2 },
      em: { casa: 2.8, Python: 2.3, grupo: 1.6, Marte: -.6 }, um: { jogo: 2.6, robô: 2, site: 2, trovão: -1 }, cedo: { ".": 3, hoje: 2, e: 1, azul: -1.5 },
      para: { casa: 2.4, Recife: 2.2, Marte: .8, ontem: -1 }, e: { depois: 2.4, inglês: 2, dormir: 1.4, pedras: -1.3 }, hoje: { ".": 3.4, cedo: 1.6, e: 1, azul: -1.5 }
    };
    let frase = [], T = .7;
    el.innerHTML = `<p class="frase" aria-live="polite"></p><div class="barras"></div>${faixa("fig-temp", "Temperatura", .1, 2, .1, T)}<div class="acoes"><button class="pri" data-g>Gerar próxima palavra</button><button data-r>Recomeçar</button></div><p class="nota">Probabilidades inventadas para mostrar o mecanismo.</p>`;
    const dist = () => { const o = Object.entries(G[frase.at(-1) || ""] || { ".": 1 }), m = Math.max(...o.map(x => x[1])), e = o.map(([w, z]) => [w, Math.exp((z - m) / T)]), s = e.reduce((a, x) => a + x[1], 0); return e.map(([w, p]) => [w, p / s]); };
    const desenha = () => {
      const fim = frase.at(-1) === "." || frase.length > 7;
      el.querySelector(".frase").textContent = "Hoje eu vou " + frase.join(" ").replace(" .", ".") + (fim ? "" : " …");
      el.querySelector(".barras").innerHTML = fim ? "<p>Frase completa. Recomece e veja se sai outra.</p>" : dist().map(([w, p]) => barra(Z.esc(w), p * 100, (p * 100).toFixed(p < .01 ? 1 : 0).replace(".", ",") + "%")).join("");
      el.querySelector("[data-g]").disabled = fim;
    };
    el.querySelector("#fig-temp").oninput = e => { T = +e.target.value; e.target.nextElementSibling.value = br(T, 1); desenha(); };
    el.querySelector("[data-g]").onclick = () => { let r = Math.random(); for (const [w, p] of dist()) if ((r -= p) <= 0) { frase.push(w); break; } desenha(); };
    el.querySelector("[data-r]").onclick = () => { frase = []; desenha(); };
    desenha();
  },
  gradiente(el) {
    let x = -4, trilha = [-4], lr = .1;
    el.innerHTML = `<svg viewBox="-5.4 -1.6 10.8 7.4" role="img" aria-label="Curva de erro em forma de vale com a posição atual do modelo"></svg><p class="frase" aria-live="polite"></p>${faixa("fig-lr", "Taxa de aprendizado", .02, 1.1, .02, lr)}<div class="acoes"><button class="pri" data-p>Dar um passo</button><button data-r>Recomeçar</button></div>`;
    const y = v => 5.2 - v * v * .22, svg = el.querySelector("svg");
    const desenha = () => {
      const pts = Array.from({ length: 61 }, (_, i) => { const v = -5 + i / 6; return `${v},${y(v)}`; }).join(" ");
      const vis = trilha.map(v => Math.max(-5.2, Math.min(5.2, v)));
      svg.innerHTML = `<polyline points="${pts}" class="vale"/>${vis.slice(0, -1).map((v, i) => `<line x1="${v}" y1="${y(v)}" x2="${vis[i + 1]}" y2="${y(vis[i + 1])}" class="passo"/>`).join("")}${vis.map((v, i) => `<circle cx="${v}" cy="${y(v)}" r="${i === vis.length - 1 ? .26 : .1}" class="${i === vis.length - 1 ? "agora" : "rastro"}"/>`).join("")}`;
      const n = trilha.length - 1, erro = x * x;
      el.querySelector(".frase").textContent = `Passo ${n}. Erro: ${br(Math.min(erro, 9999))}. ` + (n === 0 ? "Dê o primeiro passo." : erro > 16.01 ? "O erro está subindo: o passo é grande demais." : erro < .01 ? "Chegou ao fundo do vale." : "Descendo.");
      el.querySelector("[data-p]").disabled = erro < .0001 || erro > 5000;
    };
    el.querySelector("#fig-lr").oninput = e => { lr = +e.target.value; e.target.nextElementSibling.value = br(lr); };
    el.querySelector("[data-p]").onclick = () => { x -= lr * 2 * x; trilha.push(x); desenha(); };
    el.querySelector("[data-r]").onclick = () => { x = -4; trilha = [-4]; desenha(); };
    desenha();
  },
  limiar(el) {
    const D = [[.05, 0], [.1, 0], [.14, 0], [.2, 0], [.24, 0], [.3, 1], [.34, 0], [.38, 0], [.42, 0], [.47, 1], [.5, 0], [.55, 1], [.6, 0], [.64, 1], [.7, 1], [.74, 0], [.8, 1], [.86, 1], [.91, 1], [.96, 1]];
    el.innerHTML = `<div class="regua" role="img" aria-label="Vinte mensagens ordenadas pela nota de spam"></div>${faixa("fig-lim", "Marcar como spam a partir de", 0, 1, .02, .5)}<div class="barras"></div><p class="frase" aria-live="polite"></p>`;
    const desenha = () => {
      const l = +el.querySelector("input").value;
      el.querySelector("output").value = br(l);
      el.querySelector(".regua").innerHTML = `<u style="left:${l * 100}%"></u>` + D.map(([n, s]) => `<i class="${s ? "spam" : "bom"} ${n >= l ? "marc" : ""}" style="left:${n * 100}%"></i>`).join("") + `<span class="leg"><i class="spam"></i> spam</span><span class="leg b"><i class="bom"></i> mensagem boa</span>`;
      const vp = D.filter(d => d[0] >= l && d[1]).length, fp = D.filter(d => d[0] >= l && !d[1]).length, fn = D.filter(d => d[0] < l && d[1]).length;
      const p = vp + fp ? vp / (vp + fp) : 0, r = vp / (vp + fn);
      el.querySelector(".barras").innerHTML = barra("Precisão", p * 100, Math.round(p * 100) + "%") + barra("Recall", r * 100, Math.round(r * 100) + "%", "b2");
      el.querySelector(".frase").textContent = `${fp} ${fp === 1 ? "mensagem boa foi" : "mensagens boas foram"} para o spam. ${fn} ${fn === 1 ? "spam passou" : "spams passaram"}.`;
    };
    el.querySelector("input").oninput = desenha; desenha();
  },
  vetor(el) {
    const W = { gato: [1.2, 7.4], cachorro: [2.2, 8.1], cavalo: [3, 7], banana: [7.6, 7.6], manga: [8.6, 7], uva: [7.9, 6.2], ônibus: [2, 2.6], trem: [3.1, 1.8], bicicleta: [.9, .9], Python: [7, 2.4], código: [8, 1.7], programa: [8.4, 2.9] };
    let sel = "gato";
    el.innerHTML = `<svg viewBox="0 0 100 62" role="group" aria-label="Mapa de palavras"></svg><p class="frase" aria-live="polite"></p><p class="nota">Desenho em 2 dimensões. Embeddings reais têm centenas ou milhares.</p>`;
    const svg = el.querySelector("svg"), X = p => p[0] * 9.4 + 3, Y = p => 60 - p[1] * 6.4;
    const desenha = foco => {
      const o = W[sel], viz = Object.keys(W).filter(w => w !== sel).sort((a, b) => Math.hypot(W[a][0] - o[0], W[a][1] - o[1]) - Math.hypot(W[b][0] - o[0], W[b][1] - o[1])).slice(0, 2);
      svg.innerHTML = viz.map(v => `<line x1="${X(o)}" y1="${Y(o)}" x2="${X(W[v])}" y2="${Y(W[v])}" class="passo"/>`).join("") + Object.entries(W).map(([w, p]) => `<g tabindex="0" role="button" aria-pressed="${w === sel}" data-w="${w}" class="${w === sel ? "sel" : viz.includes(w) ? "viz" : ""}"><circle cx="${X(p)}" cy="${Y(p)}" r="5" fill="transparent"/><circle cx="${X(p)}" cy="${Y(p)}" r="1.7"/><text x="${X(p)}" y="${Y(p) - 3}" text-anchor="middle">${w}</text></g>`).join("");
      el.querySelector(".frase").textContent = `Mais perto de "${sel}": ${viz.join(" e ")}. Toque em outra palavra.`;
      svg.querySelectorAll("g").forEach(g => { g.onclick = () => { sel = g.dataset.w; desenha(true); }; g.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); sel = g.dataset.w; desenha(true); } }; });
      if (foco) svg.querySelector(".sel").focus({ preventScroll: true });
    };
    desenha();
  },
  rag(el) {
    const T = ["O trancamento pode ser pedido até o 45º dia letivo.", "A biblioteca abre das 8h às 22h em dias úteis.", "Cada aluno pode trancar o curso por até 2 semestres.", "O estacionamento é gratuito para alunos.", "A segunda chamada custa R$ 40 por prova."];
    const Q = [["Até quando posso trancar?", [0, 2], "Até o 45º dia letivo [1]. O curso pode ficar trancado por até 2 semestres [3]."], ["Quanto custa a segunda chamada?", [4], "R$ 40 por prova [5]."], ["Tem Wi-Fi no campus?", [], "Não encontrei isso nos documentos. Vale perguntar na secretaria."]];
    const SEM = ["Geralmente até o fim do primeiro mês.", "Costuma custar por volta de R$ 25.", "Sim, há Wi-Fi em todo o campus."];
    let q = 0, busca = true;
    el.innerHTML = `<div class="acoes" data-qs>${Q.map((x, i) => `<button data-q="${i}">${x[0]}</button>`).join("")}</div><label class="liga"><input type="checkbox" id="fig-rag" checked> Buscar nos documentos antes de responder</label><ol class="trechos"></ol><p class="resp" aria-live="polite"></p>`;
    const desenha = () => {
      el.querySelectorAll("[data-q]").forEach((b, i) => b.setAttribute("aria-pressed", i === q));
      el.querySelector(".trechos").innerHTML = T.map((t, i) => `<li class="${busca && Q[q][1].includes(i) ? "achou" : ""}">${t}</li>`).join("");
      const r = el.querySelector(".resp"); r.classList.toggle("chute", !busca);
      r.innerHTML = busca ? `<b>Resposta com fonte:</b> ${Q[q][2]}` : `<b>Resposta de memória:</b> ${SEM[q]} <i>Soa bem e não tem de onde ter saído.</i>`;
    };
    el.querySelectorAll("[data-q]").forEach(b => b.onclick = () => { q = +b.dataset.q; desenha(); });
    el.querySelector("input").onchange = e => { busca = e.target.checked; desenha(); };
    desenha();
  },
  git(el) {
    let s = 0, n = 0;
    el.innerHTML = `<div class="paradas"><div><b>Pasta de trabalho</b><p></p></div><div><b>Área de preparação</b><p></p></div><div><b>Histórico</b><p></p></div></div><div class="acoes"><button class="pri" data-b></button></div>`;
    const b = el.querySelector("[data-b]"), ps = el.querySelectorAll("p");
    const desenha = () => {
      ps[0].textContent = s === 1 ? "gastos.py modificado" : "sem mudanças"; ps[1].textContent = s === 2 ? "gastos.py pronto para a foto" : "vazia";
      ps[2].textContent = n ? `${n} ${n === 1 ? "commit" : "commits"}` : "nenhum commit";
      el.querySelectorAll(".paradas>div").forEach((d, i) => d.classList.toggle("ativa", i === (s === 0 ? (n ? 2 : -1) : s - 1)));
      b.textContent = ["Editar gastos.py", "git add gastos.py", "git commit"][s];
    };
    b.onclick = () => { if (s === 2) n++; s = (s + 1) % 3; desenha(); };
    desenha();
  },
  agente(el) {
    const P = [["Pessoa", "Remarque minha consulta de amanhã para sexta à tarde."], ["Modelo pede", "buscar_consulta(dia = amanhã)"], ["Seu código", "Consulta 381, 10h, Dra. Lima"], ["Modelo pede", "horarios_livres(médica = Lima, dia = sexta)"], ["Seu código", "14h30 e 16h"], ["Modelo pergunta", "Tenho 14h30 e 16h na sexta. Qual prefere? Só confirmo depois da sua resposta."], ["Pessoa", "16h."], ["Modelo pede", "remarcar(id = 381, novo = sexta 16h)"], ["Seu código", "Confere se a consulta é desta pessoa. Remarcada."], ["Modelo responde", "Pronto: sexta, 16h, com a Dra. Lima."]];
    let n = 1;
    el.innerHTML = `<ol class="passos" aria-live="polite"></ol><div class="acoes"><button class="pri" data-n>Próximo passo</button><button data-r>Recomeçar</button></div>`;
    const desenha = () => { el.querySelector("ol").innerHTML = P.slice(0, n).map(([q, t]) => `<li class="${q.startsWith("Seu") ? "cod" : q === "Pessoa" ? "pes" : ""}"><b>${q}</b> ${t}</li>`).join(""); el.querySelector("[data-n]").disabled = n === P.length; };
    el.querySelector("[data-n]").onclick = () => { n++; desenha(); };
    el.querySelector("[data-r]").onclick = () => { n = 1; desenha(); };
    desenha();
  }
};
}
