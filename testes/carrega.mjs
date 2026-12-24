// Carrega os dados e as regras da Alar no Node, sem navegador. Usado pelos testes e pelas ferramentas.
import fs from "node:fs"; import vm from "node:vm";
export const raiz = new URL("..", import.meta.url).pathname, le = f => fs.readFileSync(raiz + f, "utf8");
export async function carrega(guardado = {}) {
  const w = { console, URL }, caixa = { "linha-zero-v1": JSON.stringify(guardado) }; w.window = w;
  w.localStorage = { getItem: k => caixa[k] ?? null, setItem: (k, v) => caixa[k] = v, removeItem: k => delete caixa[k] };
  w.setTimeout = () => 0; w.clearTimeout = () => {}; w.addEventListener = () => {}; w.fetch = async f => ({ ok: true, text: async () => le(f), json: async () => JSON.parse(le(f)) }); vm.createContext(w);
  for (const f of [...le("index.html").matchAll(/src="(dados\/[^"]+\.js)"/g)].map(m => m[1]).concat("js/conteudo.js", "js/estado.js", "js/dominio.js", "js/vaga.js", "js/experimente.js")) vm.runInContext(le(f), w, { filename: f });
  return w;
}
