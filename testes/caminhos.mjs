// Segue todo link interno, sem área escolhida e com outra área escolhida. Nenhum clique pode devolver a pessoa à lista de áreas sem ela pedir.
// Precisa do Playwright: node testes/caminhos.mjs
import { createRequire } from "node:module"; import http from "node:http"; import fs from "node:fs"; import path from "node:path"; import { raiz } from "./carrega.mjs";
const { chromium } = createRequire(import.meta.url)("playwright"), T = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".json": "application/json" };
const srv = http.createServer((q, r) => { const f = path.join(raiz, decodeURIComponent(q.url.split("?")[0]).replace(/\/$/, "/index.html")); try { const b = fs.readFileSync(f); r.writeHead(200, { "content-type": (T[path.extname(f)] || "text/plain") + ";charset=utf-8" }); r.end(b); } catch { r.writeHead(404); r.end(); } }).listen(0);
await new Promise(r => srv.on("listening", r)); const U = `http://localhost:${srv.address().port}/`, b = await chromium.launch(), erros = [];
async function percorre(nome, estado, inicio, comArea) {
  const p = await b.newPage({ viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" }); p.on("pageerror", e => erros.push(`${nome}: ${e.message} em ${p.url().split("#")[1]}`)); await p.route(/\.webp|\.woff2/, r => r.abort());
  await p.goto(U + "#sobre"); await p.evaluate(s => localStorage.setItem("linha-zero-v1", JSON.stringify(s)), estado); await p.goto(U + "?" + encodeURIComponent(nome) + "#" + inicio); await p.waitForFunction(() => document.querySelector("main h1"));
  const r = await p.evaluate(async ({ inicio, comArea }) => {
    const espera = ms => new Promise(r => setTimeout(r, ms)), vistos = new Set([inicio]), fila = [[inicio, ""]], mal = []; let n = 0;
    while (fila.length) { const [h, de] = fila.shift(); location.hash = h; await espera(4); n++;
      const h1 = document.querySelector("main h1")?.textContent || "", lista = /O que você quer aprender|Primeiro, escolha/.test(h1);
      if (!h1) mal.push(`${h} sem título, vindo de ${de}`); if (lista && h !== "areas" && !(h === "inicio" && !comArea)) mal.push(`${h} caiu na lista de áreas, vindo de ${de}`); if (location.hash.slice(1) !== h) mal.push(`${h} foi trocado por ${location.hash}, vindo de ${de}`);
      if (/^e-/.test(h) && Z.etapa[h.slice(2)] && h1 !== Z.etapa[h.slice(2)].titulo) mal.push(`${h} mostrou "${h1}"`); if (/^p-/.test(h) && Z.projeto[h.slice(2)] && h1 !== Z.projeto[h.slice(2)].titulo) mal.push(`${h} mostrou "${h1}"`);
      for (const a of document.querySelectorAll('a[href^="#"]')) { let x = a.getAttribute("href").slice(1); if (a.dataset.ir?.startsWith("i-proj-")) x = "p-" + a.dataset.ir.slice(7); if (x === "tela" || vistos.has(x) || /^c-/.test(x)) continue; vistos.add(x); fila.push([x, h]); } }
    return { n, mal };
  }, { inicio, comArea }); r.mal.forEach(m => erros.push(`${nome}: ${m}`)); console.log(`${nome}: ${r.n} telas`); await p.close();
}
const V = v => ({ v, t: 1 });
await Promise.all([percorre("sem área, pela Engenharia de IA", {}, "a-ia", false), percorre("sem área, pelo Suporte", {}, "a-infra", false), percorre("área Front-end, olhando IA", { "cfg:area": V("front"), "cfg:perfil": V({ visto: 1 }) }, "a-ia", true)]);
// O caso que originou este teste: clicar com o mouse em Python, na página de uma área
{ const p = await b.newPage({ viewport: { width: 1280, height: 800 } }); await p.goto(U + "#a-ia"); await p.click('.et-nome[href="#e-python"]'); await p.waitForFunction(() => document.querySelector("main h1").textContent.startsWith("Aprenda Python")).catch(() => erros.push("clique em Python não abriu Python")); if (!await p.$("#s-passos .passo")) erros.push("Python sem os cursos");
  await p.goBack(); await p.waitForTimeout(500); if (!/Engenharia de IA/.test(await p.textContent("main h1"))) erros.push("voltar não devolveu a área"); await p.goForward(); await p.waitForTimeout(500); await p.click("[data-adota]"); await p.waitForTimeout(600); if (!/Aprenda Python/.test(await p.textContent("main h1")) || await p.$("[data-adota]") || await p.evaluate(() => E.ler("cfg:area")) !== "ia") erros.push("escolher a área tirou a pessoa da página");
  await p.evaluate(() => { localStorage.clear(); sessionStorage.clear(); }); await p.goto(U + "?z#projetos"); await p.waitForSelector("#l-areas a"); await p.click('#l-areas a[href="#a-ux"]'); await p.waitForTimeout(500); await p.click("[data-seguir]"); await p.waitForTimeout(600); if (!/Projetos de UX/.test(await p.textContent("main h1"))) erros.push("depois de escolher a área, não foi para onde a pessoa queria"); }
// Endereços antigos do treino e do diagnóstico levam ao assunto e à etapa
{ const p = await b.newPage(); for (const [de, para] of [["t-python", "#k-python"], ["d-git", "#e-git"]]) { await p.goto(U + "?v=" + de + "#" + de); await p.waitForTimeout(500); if (await p.evaluate(() => location.hash) !== para) erros.push(`${de} não levou a ${para}`); } }
console.log(erros.length ? [...new Set(erros)].slice(0, 40).join("\n") : "Caminhos: nenhum clique devolve a pessoa ao começo."); await b.close(); srv.close(); process.exit(erros.length ? 1 : 0);
