// Lê o texto de um anúncio de vaga: quais termos aparecem, em que trecho e se o anúncio os pede como requisito ou como desejável.
// É uma busca por palavras, feita no aparelho. Não mede compatibilidade nem conhecimento. Testada em testes/regras.mjs.
{
// Troca cada letra por uma sem acento e minúscula, mantendo a posição, para devolver o trecho como foi escrito
const plano = t => Array.from({ length: t.length }, (_, i) => { const c = t[i].normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase(); return c.length === 1 ? c : " "; }).join("");
// O termo precisa aparecer como palavra inteira: "java" não casa com "javascript"
const RX = new Map(), rx = t => RX.get(t) || RX.set(t, new RegExp(`(^|[^a-z0-9+#.])(${t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})(?![a-z0-9+#]|\\.[a-z])`)).get(t);
const acha = (txt, termos) => { for (const t of termos) { const m = rx(t).exec(txt); if (m) return { termo: t, i: m.index + m[1].length, n: m[2].length }; } return null; };

const NAO_EXIGE = /\bnao (e |sao |sera |ha )?(um |uma )?(obrigatori|necessari|exigi|requisito|precisa)/;
const DESEJA = /\b(desejave(l|is)|desejad[oa]s?|diferencia(l|is|s)|nice to have|preferred|preferencialmente|de preferencia|bonus points|(um|como|sera) plus|opciona(l|is)|sera valorizad[oa]|valorizamos)\b|^valorizado$/;
const EXIGE = /\b(obrigatori[oa]s?|imprescindive(l|is)|indispensave(l|is)|exigid[oa]s?|necessari[oa]s?|must have|required|mandatory)\b/;
const TITULO = [["fora", /\b(beneficios?|oferecemos|oferta|sobre (a|nos|o)\b|quem somos|remuneracao|salario|local de trabalho|horario|jornada|contratacao|benefits|about (us|the)|processo seletivo|informacoes adicionais|como se candidatar)/],
  ["obr", /\b(pre-?requisitos?|requisitos?|exigencias?|qualificacoes|qualificacao|requirements|qualifications|o que (buscamos|esperamos|procuramos|precisa|voce precisa)|quem (buscamos|procuramos)|perfil|conhecimentos|competencias|habilidades|formacao|experiencia)\b/],
  ["ativ", /\b(atividades|responsabilidades|atribuicoes|dia a dia|(o que )?voce (vai|ira)( fazer)?|desafios|missao|responsibilities|what you|descricao)\b/]];
// "Perfil desejado" é título de requisito, apesar da palavra
const semPerfil = t => t.replace(/\bperfil desejad[oa]\b/g, "perfil");
const parte = bruto => { const t = semPerfil(bruto.trim()); const d = DESEJA.test(t) || NAO_EXIGE.test(t), o = EXIGE.test(t); return d && o && !NAO_EXIGE.test(t) ? "" : d ? "des" : o ? "obr" : TITULO.find(x => x[1].test(t))?.[0]; };
// Anúncio colado em um parágrafo só: volta a separar nos títulos mais comuns
const QUEBRA = /(?<=[\s.;])(?=(?:Principais |Pré-?|Pre-?)?(?:Requisitos|Diferencia(?:l|is)|Desejáve(?:l|is)|Responsabilidades|Atividades|Atribuições|Benefícios|Qualificações)[^:.\n]{0,40}:)/g;

function trechos(texto, tecnico) {
  let secao = ""; const r = [];
  for (const bruto of texto.replace(QUEBRA, "\n").split(/\n+|[•●▪·]|;\s|(?<=[a-zà-ú0-9)][.!?])\s+(?=[A-ZÀ-Ú])/)) {
    const s = bruto.replace(/\s+/g, " ").replace(/^[\s*–—-]+/, "").trim(); if (!s) continue;
    const p = plano(s), c = p.indexOf(":"), cab = c > 2 && c < 70 ? p.slice(0, c) : "", tCab = cab && !tecnico(cab) ? parte(cab) : undefined;
    // "Horário: das 8h às 18h" cabe na própria linha: o que vem depois já é outro assunto
    if (tCab !== undefined) { secao = tCab === "fora" && s.slice(c + 1).trim() ? "" : tCab; if (s.slice(c + 1).trim()) r.push({ s, p, peso: linhaPeso(p.slice(c + 1)) || tCab }); continue; }
    if (/(oferecemos|beneficios)[^.]*:$/.test(p)) { secao = "fora"; continue; }
    if (p.split(" ").length <= 8 && !/[.,]$/.test(p) && !tecnico(p) && parte(p) !== undefined) { secao = parte(p); continue; }
    // "Excel, SQL e Python (desejável)": a marca entre parênteses vale só para o pedaço dela
    if (/\([^)]*(desejave|diferencial|nao obrigatori|opcional)[^)]*\)/.test(p)) { let i = 0; for (const x of s.split(/(?<=,| e )/)) { const q = p.slice(i, i += x.length); r.push({ s, p: " ".repeat(i - x.length) + q, peso: linhaPeso(q) || secao }); } continue; }
    r.push({ s, p, peso: linhaPeso(p) || secao });
  }
  return r;
}
const linhaPeso = bruto => { const p = semPerfil(bruto); return DESEJA.test(p) || NAO_EXIGE.test(p) ? "des" : EXIGE.test(p) ? "obr" : ""; };
const FORCA = { obr: 4, des: 3, ativ: 2, "": 1, fora: 0 };
// O trecho em volta do termo, com o termo separado para a tela destacar
function recorte({ s }, { i, n }) {
  const L = 70, a = i > L ? s.indexOf(" ", i - L) + 1 : 0, z = i + n + L < s.length ? s.lastIndexOf(" ", i + n + L) : s.length;
  return [(a ? "…" : "") + s.slice(a, i), s.slice(i, i + n), s.slice(i + n, Math.max(z, i + n)) + (z < s.length ? "…" : "")];
}

// "Cursando Estatística ou Banco de Dados" fala do curso, e não do que a pessoa precisa saber
const CURSO = /\b(superior|graduacao|graduand[oa]s?|cursando|bacharel(ado)?|formad[oa] em|formacao( academica)?( completa)?( em|:)|tecnologo)\b/, SO_CURSO = ["estatistica", "banco", "redes"];
const semCurso = p => { const i = p.search(CURSO); return i < 0 ? p : p.slice(0, i) + " ".repeat(p.length - i); };
// Rede de lojas, rede social e rede neural não são rede de computadores
const OUTRA_REDE = /nossas redes|redes (sociais|neurais|de (lojas|hoteis|farmacias|supermercados|franquias|varejo|atacado|ensino))/g, semRede = p => p.replace(OUTRA_REDE, m => " ".repeat(m.length));

function ler(texto) {
  texto = String(texto).normalize("NFC").replace(/\r/g, "\n"); const t = " " + plano(texto).replace(/\s+/g, " ") + " ", semR = semRede(t);
  const todos = Object.entries(TERMOS).map(([id, L]) => ({ id, L, a: acha(t, L) || id === "redes" && acha(semR, ["redes"]) })).filter(x => x.a && D.comp(x.id)), outros = OUTROS_TERMOS.map(([n, L, perto]) => ({ nome: n, perto, L, a: acha(t, L) })).filter(x => x.a);
  const vistos = [...todos, ...outros].map(x => x.a.termo), T = trechos(texto, p => !!acha(p, vistos));
  const limpa = (id, p) => { if (SO_CURSO.includes(id)) p = semCurso(p); return id === "redes" ? semRede(p) : p; };
  // De todos os lugares em que o assunto aparece, vale o mais exigente
  const situa = ({ L, a, ...x }) => { const termos = x.id === "redes" ? [...L, "redes"] : L, V = T.map(q => [q, acha(limpa(x.id, q.p), termos)]).filter(v => v[1]).sort((p, q) => FORCA[q[0].peso] - FORCA[p[0].peso])[0]; return { ...x, termo: a.termo, peso: V ? V[0].peso : "", trecho: V ? recorte(...V) : null }; }, vale = x => x.trecho || !SO_CURSO.includes(x.id);
  // Tempo pedido em português ou inglês. "Empresa com 20 anos de experiência" fala da empresa, e não da vaga.
  const anos = [/(\d{1,2})\s*(?:\+|ou mais)?\s*(?:anos?|years?)(?: ou mais)? (?:de |com |of )?(?:\w+ )?(?:experien\w+|atuacao|vivencia)/g, /experien\w+ (?:\w+ ){0,3}(?:de |minima de |of )?(\d{1,2})\s*\+?\s*(?:anos?|years?)/g].flatMap(r => [...t.matchAll(r)]).filter(m => !/(empresa|consultoria|somos|mercado|company|historia)[^.;:]{0,40}$/.test(t.slice(Math.max(0, m.index - 60), m.index)) && +m[1] <= 15).map(m => +m[1]);
  // O nível aparece no título. "Orienta estagiários" não faz da vaga um estágio.
  const cedo = t.slice(0, 160), qual = x => /\b(senior|sr|especialista|lead|staff)\b/.test(x) ? "sênior" : /\b(pleno|mid level|mid-level)\b/.test(x) ? "pleno" : /\b(junior|jr|trainee|entry level|entry-level)\b/.test(x) ? "júnior" : /\b(estagio|estagiari[oa]|internship|intern)\b/.test(x) ? "estágio" : "", nivel = qual(cedo) || qual(t);
  return { c: todos.map(situa).filter(vale), f: outros.map(situa), anos: Math.max(0, ...anos), nivel, formacao: /(ensino superior|superior (completo|incompleto|cursando|em andamento)|graduacao|cursando|bacharel|tecnologo)/.test(t) };
}
window.Vaga = { ler };
}
