// Confere o conteúdo e executa os laboratórios: a solução deve passar e o código inicial deve falhar.
import fs from "node:fs"; import vm from "node:vm"; import { spawn } from "node:child_process";
const raiz = new URL("..", import.meta.url).pathname, py = process.env.PYTHON || "python3";
const w = { }; w.window = w; vm.createContext(w);
for (const f of ["js/estacoes.js", "js/conteudo.js"]) vm.runInContext(fs.readFileSync(raiz + f, "utf8"), w);
const figs = [...fs.readFileSync(raiz + "js/figuras.js", "utf8").matchAll(/^  (\w+)\(el\)/gm)].map(m => m[1]);
const erros = [], ids = new Set(), labs = [], T = { aulas: 0, quiz: 0, cartas: 0, recursos: 0, projetos: 0, posts: 0 }; let pos = [0, 0, 0];
const exige = (c, m) => c || erros.push(m), unico = id => { exige(!ids.has(id), "id repetido: " + id); ids.add(id); };
for (const s of w.ESTACOES) {
  const e = w.Z.ler(s.id, fs.readFileSync(`${raiz}content/${s.id}.md`, "utf8"));
  exige(e.plano.reduce((a, p) => a + p.h, 0) === s.horas, `${s.id}: plano soma ${e.plano.reduce((a, p) => a + p.h, 0)}, estação tem ${s.horas}`);
  exige(e.aulas.length && e.recursos.length && e.posts.length && e.projetos.some(p => p.nivel === "essencial"), s.id + ": falta seção");
  for (const k of ["aulas", "recursos", "projetos", "posts"]) T[k] += e[k].length;
  for (const r of e.recursos) exige(/^https:\/\//.test(r.url) && r.nota && ["pt", "en"].includes(r.lang) && ["livro", "curso", "video", "leitura"].includes(r.tipo) && ["grátis", "pago"].includes(r.custo), `${s.id}: recurso ${r.titulo}`);
  for (const p of [...e.projetos, ...e.posts]) { unico(p.id); exige(p.texto.length > 80, p.id + " curto"); }
  for (const p of e.projetos) exige(["essencial", "extra"].includes(p.nivel) && p.horas > 0 && /Pronto quando/.test(p.texto), p.id);
  for (const a of e.aulas) {
    unico(a.id); exige(a.min > 0 && a.quiz.length && a.cartas.length, a.id + ": sem quiz ou cartas"); T.quiz += a.quiz.length; T.cartas += a.cartas.length;
    for (const q of a.quiz) { exige(q.o.filter(o => o.ok).length === 1 && q.o.length >= 3 && q.x, q.id + " malformada"); pos[q.o.findIndex(o => o.ok)]++; }
    for (const p of a.partes) { if (p.t === "fig") exige(figs.includes(p.v), "figura " + p.v); if (p.t === "lab") labs.push(p.v); if (p.t === "md") exige(!/undefined|:::/.test(w.Z.md(p.v)), a.id + ": markdown"); }
  }
}
const roda = (c, t) => new Promise(ok => { const p = spawn(py, ["-c", `import ast,sys,asyncio,inspect
c,t=sys.stdin.read().split("\\x00")
g={"__name__":"__main__"}
async def m():
    for s in (c,t):
        r=eval(compile(s,"x","exec",flags=ast.PyCF_ALLOW_TOP_LEVEL_AWAIT),g)
        if inspect.iscoroutine(r): await r
asyncio.run(m())`], { timeout: 60000, env: { ...process.env, OMP_NUM_THREADS: "1" } }); let e = ""; p.stderr.on("data", d => e += d); p.stdout.resume(); p.on("close", status => ok({ status, stderr: e })); p.stdin.end(c + "\0" + t); });
const fila = [...labs];
await Promise.all(Array.from({ length: 4 }, async () => { for (let l; l = fila.shift();) {
  const s = await roda(l.sol, l.teste); exige(s.status === 0, `${l.id}: solução falha\n${s.stderr.trim().split("\n").slice(-3).join("\n")}`);
  exige((await roda(l.ini, l.teste)).status !== 0, l.id + ": o código inicial já passa");
} }));
console.log(T, `labs: ${labs.length}`, "posição das certas:", pos, "horas:", w.ESTACOES.reduce((a, s) => a + s.horas, 0));
console.log(erros.length ? erros.join("\n") : "Tudo certo."); process.exit(erros.length ? 1 : 0);
