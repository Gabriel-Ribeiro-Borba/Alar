// O botão Voltar leva à tela de onde a pessoa veio, no mesmo ponto, e nunca sai do site. E refazer o teste apaga só as respostas dele.
// Precisa do Playwright: node testes/voltar.mjs
import { createRequire } from "node:module"; import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { raiz } from "./carrega.mjs";
const { chromium } = createRequire(import.meta.url)("playwright"), T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json", ".webp": "image/webp", ".woff2": "font/woff2" };
const srv = http.createServer((q, r) => { const f = path.join(raiz, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html")); try { const b = fs.readFileSync(f); r.writeHead(200, { "content-type": (T[path.extname(f)] || "text/plain") + ";charset=utf-8" }); r.end(b); } catch { r.writeHead(404); r.end(); } }).listen(0);
await new Promise(r => srv.on("listening", r)); const U = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), erros = [];
const V = v => ({ v, t: 1 }), espera = 250;
for (const [w, reduz] of [[360, "reduce"], [1280, "no-preference"]]) {
  const nova = async (h, estado = {}) => { const c = await b.newContext({ viewport: { width: w, height: 800 }, reducedMotion: reduz }), p = await c.newPage(); p.setDefaultTimeout(5000); p.on("pageerror", e => erros.push(`${w}: ${e.message}`)); await c.addInitScript(s => { if (!localStorage.getItem("linha-zero-v1")) localStorage.setItem("linha-zero-v1", s); }, JSON.stringify(estado)); await p.goto(U + "#" + h); await p.waitForSelector("main h1"); await p.waitForTimeout(espera); return p; };
  const onde = p => p.evaluate(() => location.hash.slice(1)), igual = async (p, quer, caso) => { const h = await onde(p); if (h !== quer) erros.push(`${w} ${caso}: esperava ${quer}, está em ${h}`); };
  const vai = async (p, h) => { await p.evaluate(x => UI.ir(x), h); await p.waitForTimeout(espera); }, volta = async p => { await p.click("#voltar"); await p.waitForTimeout(400); }, visivel = p => p.isVisible("#voltar");
  const F = { "cfg:area": V("front"), "cfg:perfil": V({ visto: 1 }) };

  // Volta por onde veio, tela por tela, e o botão some quando não há mais para onde ir
  let p = await nova("inicio", F); if (await visivel(p)) erros.push(`${w}: a tela inicial, recém-aberta, tem Voltar`);
  const L = ["inicio", "projetos", "e-git", "k-python", "a-ux", "diario", "ajustes"]; for (const h of L.slice(1)) { await vai(p, h); if (!await visivel(p)) erros.push(`${w}: ${h} sem Voltar`); }
  for (const h of L.slice(0, -1).reverse()) { await volta(p); await igual(p, h, "de volta"); } if (await visivel(p)) erros.push(`${w}: sobrou Voltar no começo`);
  // Recarregar não perde o caminho. E o avançar do navegador continua valendo
  await vai(p, "projetos"); await vai(p, "linkedin"); await p.reload(); await p.waitForSelector("main h1"); await p.waitForTimeout(espera); await volta(p); await igual(p, "projetos", "depois de recarregar"); await p.goForward(); await p.waitForTimeout(espera); await igual(p, "linkedin", "avançar"); await volta(p); await igual(p, "projetos", "avançar e voltar");
  // Dois cliques rápidos voltam uma tela só
  await vai(p, "diario"); await p.evaluate(() => { const v = document.querySelector("#voltar"); v.click(); setTimeout(() => v.click(), 10); setTimeout(() => v.click(), 200); }); await p.waitForTimeout(900); await igual(p, "projetos", "dois cliques");
  // Volta ao mesmo ponto da página, com o nível que estava aberto
  await vai(p, "a-ia"); await p.evaluate(() => { document.querySelectorAll("details.nivel")[1].open = true; document.querySelectorAll("details.nivel")[1].scrollIntoView(); }); const y = await p.evaluate(() => scrollY); await vai(p, "e-git"); await volta(p);
  const r = await p.evaluate(() => [scrollY, document.querySelectorAll("details.nivel")[1].open]); if (!r[1] || Math.abs(r[0] - y) > 4) erros.push(`${w}: não voltou ao mesmo ponto (${y} e ${r})`);
  // Trocar a área na comparação e abrir endereço que não existe não viram telas no caminho
  await vai(p, "c-front-back"); await p.selectOption("#c-b", "ux"); await p.waitForTimeout(espera); await igual(p, "c-front-ux", "comparação"); await volta(p); await igual(p, "a-ia", "sair da comparação"); await vai(p, "e-nao-existe"); await igual(p, "inicio", "endereço errado"); await volta(p); await igual(p, "a-ia", "sair do endereço errado");
  // Se o histórico do navegador não responder, a tela anterior abre assim mesmo
  await vai(p, "projetos"); await p.evaluate(() => { history.back = () => {}; }); await p.click("#voltar"); await p.waitForTimeout(1100); await igual(p, "a-ia", "sem histórico"); await p.context().close();

  // Link direto: sobe para a tela que contém esta, sem sair do site e sem ficar em círculo
  for (const [h, est, passos] of [["k-python", F, ["competencias", "inicio"]], ["horas", F, ["diario", "inicio"]], ["x-A", F, ["areas", "inicio"]], ["sobre", {}, ["areas"]], ["a-ux", {}, ["areas"]]]) {
    p = await nova(h, est); for (const q of passos) { await volta(p); await igual(p, q, `link direto ${h}`); } if (await visivel(p)) erros.push(`${w}: link direto ${h} não termina`); await p.context().close(); }
  p = await nova("areas", F); const pj = await p.evaluate(() => { const x = Object.values(Z.projeto)[0]; return [x.id, x.est]; }); await p.context().close(); p = await nova("p-" + pj[0], F); await volta(p); await igual(p, "e-" + pj[1], "link direto de projeto"); await p.context().close();

  // Dentro do teste, volta um desafio por vez. Refazer apaga só o teste, e dá para desfazer
  p = await nova("areas", { ...F, "passo:git/x": V(1), "cfg:exp": V({ r: { A: { q: 2, ok: true, s: 40 }, L: { q: 1, ok: true, s: 40 }, G: { q: 2, ok: true, s: 40 } }, d: {} }) });
  await p.click('.volta-exp a[href="#experimente"]'); await p.waitForTimeout(espera); await p.click("[data-pula]"); await p.waitForTimeout(espera); await igual(p, "x-B", "pular"); await volta(p); await igual(p, "x-R", "desafio anterior"); await volta(p); await igual(p, "areas", "sair do teste");
  await vai(p, "experimente"); await p.click("[data-res]"); await p.waitForTimeout(espera); await igual(p, "x-fim", "resultado"); const antes = await p.evaluate(() => { const x = JSON.parse(localStorage.getItem("linha-zero-v1")); delete x["cfg:exp"]; return JSON.stringify(x); });
  await p.click("[data-refaz]"); await p.waitForTimeout(espera); await igual(p, "x-A", "refazer"); const dep = await p.evaluate(() => { const x = JSON.parse(localStorage.getItem("linha-zero-v1")); delete x["cfg:exp"]; return [JSON.stringify(x), Exp.feitos().length, E.ler("cfg:area")]; });
  if (dep[0] !== antes || dep[1] || dep[2] !== "front") erros.push(`${w}: refazer mexeu em mais do que o teste, ou não apagou as respostas`);
  await p.click("#aviso button"); await p.waitForTimeout(espera); if (await p.evaluate(() => Exp.feitos().length) !== 3) erros.push(`${w}: desfazer não devolveu as respostas`);
  await vai(p, "x-fim"); await p.click("[data-refaz]"); await p.waitForTimeout(espera); await vai(p, "projetos"); await p.click("#aviso button"); await p.waitForTimeout(espera); await igual(p, "projetos", "desfazer de outra tela");
  for (const h of ["areas", "ajustes"]) { await vai(p, h); if (!await p.isVisible("[data-refaz]")) erros.push(`${w}: ${h} sem Refazer o teste`); } await p.click("[data-refaz]"); await p.waitForTimeout(espera); await igual(p, "x-A", "refazer pelos ajustes"); await volta(p); await igual(p, "ajustes", "voltar depois de refazer"); await p.context().close();
}
console.log(erros.length ? [...new Set(erros)].join("\n") : "Voltar: leva à tela anterior, e refazer apaga só o teste."); await b.close(); srv.close(); process.exit(erros.length ? 1 : 0);
