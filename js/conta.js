// Conta opcional: entrar, sair e guardar o progresso em um banco de dados (Supabase), sem biblioteca. As telas estão em perfil.js.
// Sem dados/conta.js preenchido, ou dentro do claude.ai, nada daqui é usado.
{
const { url = "", chave = "" } = window.CONTA || {}, base = url.trim().replace(/\/+$/, ""), SES = "alar-sessao", DONO = "alar-dono", LOTE = 200, PAUSA = 60000;
const ativa = () => !window.claude?.use && /^https?:\/\/\S+$/.test(base) && !!chave;
const guardado = k => { try { return localStorage.getItem(k); } catch { return null; } }, poe = (k, v) => v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v);
const deTexto = t => { try { return JSON.parse(t); } catch { return null; } }, sessao = () => ativa() ? deTexto(guardado(SES)) : null;
const falha = (code, status = 0) => Object.assign(new Error(code), { code, status });

// ---- pedidos ----
async function pede(caminho, { metodo = "GET", corpo, token, cab } = {}) {
  let r, t; try { r = await fetch(base + caminho, { method: metodo, headers: { apikey: chave, ...(corpo === undefined ? {} : { "Content-Type": "application/json" }), ...(token ? { Authorization: "Bearer " + token } : {}), ...cab }, body: corpo === undefined ? undefined : JSON.stringify(corpo), signal: AbortSignal.timeout(20000) }); t = await r.text(); } catch { throw falha("unavailable"); }
  const d = deTexto(t); if (r.ok) return d; throw falha(r.status >= 500 ? "unavailable" : d?.error_code || String(d?.code || r.status), r.status);
}
const daResposta = d => ({ acesso: d.access_token, renova: d.refresh_token, vence: Date.now() + (+d.expires_in || 3600) * 1000 });
// O acesso dura uma hora e é renovado sozinho. A trava evita que duas abas renovem ao mesmo tempo e derrubem uma à outra.
async function token(antigo) {
  const s = sessao(); if (!s) throw falha("sem_sessao", 401); if (s.acesso !== antigo && s.vence - 60000 > Date.now()) return s.acesso;
  const renova = async () => { const a = sessao(); if (!a) throw falha("sem_sessao", 401); if (a.acesso !== s.acesso) return a.acesso;
    try { const n = daResposta(await pede("/auth/v1/token?grant_type=refresh_token", { metodo: "POST", corpo: { refresh_token: a.renova } })); poe(SES, JSON.stringify({ ...a, ...n })); return n.acesso; }
    catch (e) { if (e.status >= 400 && e.status < 500 && e.status !== 429) acabou(); throw e; } };
  return navigator.locks ? navigator.locks.request(SES, renova) : renova();
}
async function comToken(caminho, op) { const t = await token(); try { return await pede(caminho, { ...op, token: t }); } catch (e) { if (e.status !== 401) throw e; return pede(caminho, { ...op, token: await token(t) }); } }
// O acesso foi encerrado de outro lugar. O progresso continua no navegador, e DONO lembra de quem ele é.
function acabou() { poe(SES, null); E.desligar(); UI.aviso("Sua sessão terminou. Entre de novo para continuar salvando na conta."); UI.refaz(); }

// ---- progresso na conta ----
// Tem a mesma forma do banco do claude.ai que js/estado.js já usa: doc().set, onSnapshot e get.
function banco() {
  const s = sessao(); if (!s) return null; const la = {}, tam = new TextEncoder(); let vivo = true, ultima = 0, indo = null;
  const minhas = "usuario_id=eq." + s.id;
  async function puxa() {
    const k = {}; let fim = "";
    for (;;) { const L = await comToken(`/rest/v1/progresso?select=chave,valor,quando&${minhas}${fim}&order=chave&limit=1000`); if (!L.length) break; for (const x of L) { la[x.chave] = x.quando; if (E.aceita(x.chave, x.valor)) k[x.chave] = { v: x.valor, t: x.quando }; } fim = "&chave=gt." + encodeURIComponent(L.at(-1).chave); }
    const p = (await comToken("/rest/v1/perfis?select=nome,criado_em&id=eq." + s.id))[0], a = sessao(); if (p && a?.id === s.id) poe(SES, JSON.stringify({ ...a, nome: p.nome, desde: p.criado_em }));
    ultima = Date.now(); return { docs: [{ id: "tudo", data: () => ({ k }) }], metadata: { fromCache: false } };
  }
  return {
    doc: () => ({
      async set({ k }) {
        const L = Object.entries(k).filter(([c, x]) => x.t > (la[c] || 0) && tam.encode(JSON.stringify(x.v ?? null)).length < 4e5).map(([c, x]) => ({ usuario_id: s.id, chave: c, valor: x.v ?? null, quando: Math.round(x.t) }));
        for (let i = 0; i < L.length; i += LOTE) { const l = L.slice(i, i + LOTE); await comToken("/rest/v1/progresso?on_conflict=usuario_id,chave", { metodo: "POST", corpo: l, cab: { Prefer: "resolution=merge-duplicates,return=minimal" } }); l.forEach(x => la[x.chave] = x.quando); }
      },
      delete: () => comToken("/rest/v1/progresso?" + minhas, { metodo: "DELETE" })
    }),
    get: async () => ({ docs: [{ id: "tudo" }] }),
    // Busca ao abrir e quando a pessoa volta para a aba, no máximo uma vez por minuto
    onSnapshot(cb, erro) {
      const busca = primeira => indo ||= puxa().then(x => vivo && cb(x), e => { if (vivo && primeira) erro(e); }).finally(() => indo = null);
      const volta = () => { if (document.visibilityState === "visible" && Date.now() - ultima > PAUSA) busca(false); };
      document.addEventListener("visibilitychange", volta); busca(true); return () => { vivo = false; document.removeEventListener("visibilitychange", volta); };
    }
  };
}
// Caiu a internet ou o banco: tenta de novo quando ela volta
const religa = () => { if (sessao() && E.modo === "erro" && document.visibilityState === "visible") E.ligar().catch(() => {}); };
addEventListener("online", religa); document.addEventListener("visibilitychange", religa);
// Entrou, saiu ou trocou de conta em outra aba: recomeça daqui, para não misturar o progresso de duas pessoas
addEventListener("storage", e => { if (e.key === SES && deTexto(e.oldValue)?.id !== deTexto(e.newValue)?.id) location.reload(); });

// ---- entrar e sair ----
// O navegador pode ser dividido. Progresso sem conta só entra na conta se a pessoa disser que é dela, e o de outra conta nunca se mistura.
const pergunta = email => new Promise(ok => { const d = document.querySelector("#dialogo"); d.innerHTML = `<form method="dialog"><h2>Juntar o progresso deste navegador?</h2><p>Já existe progresso guardado aqui, sem conta. Se ele é seu, junte com a conta <b>${Z.esc(email)}</b>.</p><p>Se é de outra pessoa, deixe separado. Ele volta a aparecer quando você sair.</p><div class="acoes"><button class="cheio" value="junta">É meu, juntar</button><button value="separa">Deixar separado</button></div></form>`; d.returnValue = "separa"; d.onclose = () => ok(d.returnValue === "junta"); d.showModal(); });
async function abre(d, u = d.user) {
  const s = { id: u.id, email: u.email, nome: ["nome", "full_name", "user_name"].map(k => u.user_metadata?.[k]).find(Boolean) || "", desde: u.created_at, ...daResposta(d) }, dono = guardado(DONO), junta = dono || !E.tem() || await pergunta(s.email);
  // Daqui até ligar não há espera: ou tudo muda, ou nada muda
  if (dono !== s.id) { if (dono) E.guarda(dono); else if (junta) E.cede(); else E.guarda("anonimo"); poe(DONO, s.id); }
  E.devolve(s.id); poe(SES, JSON.stringify(s)); await E.ligar().catch(() => {});
}
function fecha(apaga) { const s = sessao(), tema = E.ler("cfg:tema"); E.desligar(); if (apaga) E.limpa(); else E.guarda(s.id); poe(DONO, null); poe(SES, null); E.devolve("anonimo"); if (tema) E.gravar("cfg:tema", tema, true); }
let ajustes = null; const volta = () => encodeURIComponent(location.origin + location.pathname);

window.Conta = {
  get ativa() { return ativa(); },
  get eu() { return sessao(); },
  banco,
  async entrar(email, password) { await abre(await pede("/auth/v1/token?grant_type=password", { metodo: "POST", corpo: { email, password } })); },
  // Devolve true quando já entrou, e false quando falta abrir o link que foi por e-mail
  async criar(nome, email, password) { const d = await pede("/auth/v1/signup?redirect_to=" + volta(), { metodo: "POST", corpo: { email, password, data: { nome } } }); if (!d?.access_token) return false; await abre(d); return true; },
  // O GitHub só aparece quando está ligado no Supabase. Uma falha aqui apenas esconde o botão
  temGitHub: () => ajustes ||= pede("/auth/v1/settings").then(d => !!d?.external?.github, () => { ajustes = null; return false; }),
  // A pessoa autoriza no site do GitHub e volta com o acesso no endereço, como no link do e-mail
  get github() { return `${base}/auth/v1/authorize?provider=github&redirect_to=${volta()}`; },
  recuperar: email => pede("/auth/v1/recover?redirect_to=" + volta(), { metodo: "POST", corpo: { email } }),
  novaSenha: password => comToken("/auth/v1/user", { metodo: "PUT", corpo: { password } }),
  async mudaNome(nome) { const s = sessao(); await comToken("/rest/v1/perfis?id=eq." + s.id, { metodo: "PATCH", corpo: { nome }, cab: { Prefer: "return=minimal" } }); poe(SES, JSON.stringify({ ...sessao(), nome })); },
  // Sai e tira o progresso deste navegador, porque ele está na conta. O que não deu para enviar espera aqui até a pessoa entrar de novo.
  async sair() { const tudo = await E.enviado(), s = sessao(); if (!s) return tudo; fecha(tudo); pede("/auth/v1/logout?scope=local", { metodo: "POST", token: s.acesso }).catch(() => {}); return tudo; },
  async excluir() { await comToken("/rest/v1/rpc/excluir_conta", { metodo: "POST", corpo: {} }); fecha(true); },
  // Quem abre o link do e-mail chega com o acesso no endereço. Ele sai do endereço antes de qualquer outra coisa.
  ehLink: h => /(^|&)(access_token|error|error_code)=/.test(h),
  async chegada(h) {
    const q = new URLSearchParams(h), t = q.get("access_token"); history.replaceState(history.state, "", location.pathname + "#entrar"); if (!ativa()) return "";
    if (!t) return q.get("error_code") || q.get("error") || "erro";
    try { await abre({ access_token: t, refresh_token: q.get("refresh_token"), expires_in: q.get("expires_in") }, await pede("/auth/v1/user", { token: t })); history.replaceState(history.state, "", q.get("type") === "recovery" ? "#nova-senha" : "#perfil"); return ""; } catch (e) { return e.code || "erro"; }
  }
};
}
