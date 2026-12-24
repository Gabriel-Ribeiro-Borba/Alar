# Modelo de dados da Alar

O catálogo são arquivos versionados no Git, e o progresso é um mapa de chaves no aparelho da pessoa. Quem cria conta também o guarda no banco descrito em [`CONTAS.md`](CONTAS.md). Na versão do claude.ai, ele fica na conta do Claude. A tabela mostra onde está cada entidade.

| Entidade | Onde fica |
|---|---|
| Famílias, carreiras, tarefas, especializações | `dados/carreiras.js` e `dados/areas.js` |
| Assuntos e o que ajuda antes | `dados/competencias.js` |
| Explicação básica de cada assunto | `dados/explica.js` |
| Trilhas, etapas, dependências | `dados/etapas*.js`, `dados/areas.js`, `LIGA` em `competencias.js` |
| Recursos e fichas | itens das etapas e `dados/fichas.js` |
| Projetos, cenário, requisitos, destaques | `dados/projetos*.md`, `dados/briefs.js`, `dados/mais.js` |
| Entrevistas e termos de vaga | `dados/entrevistas.js`, `dados/termos.js` |
| Progresso e entregas | mapa local, ver "Progresso" |
| Histórico, autoria e aprovação do catálogo | Git, pull requests e `docs/GOVERNANCA.md` |

Regra geral: texto em português do Brasil, frases curtas, nada de promessa, nada inventado. **O que não foi conferido fica de fora do campo**, e a tela diz que não há informação.

## Assuntos: `dados/competencias.js` e `dados/explica.js`

Cada linha de `explica.js` é `id|texto`. O texto diz o que é, para que serve e, se couber, um exemplo, em até 330 letras e sem marcação. É só o básico: quem ensina é o curso.

Em `LIGA`, o número ao lado do assunto é o peso dele na etapa: 1 só toca, 2 ou mais é o centro. Não é nível de quem estuda.

## Cenário de projeto: `dados/briefs.js`

```js
window.BRIEFS = { "python/gastos": {
  tipo: "codigo",                       // chave de RUBRICAS
  cena: "Quem tem o problema, em que situação e por que incomoda. Duas a quatro frases, com personagem fictício e realista.",
  quer: ["Como <quem>, quero <o quê> para <por quê>."],   // 2 a 4 histórias
  cuida: ["Requisito de qualidade que dá para conferir."], // 2 a 4: desempenho, segurança, acessibilidade, erro
  fora: ["O que não precisa entrar agora."],               // 1 a 3
  decide: ["Pergunta sobre uma decisão que a pessoa vai defender."], // 2 a 3
  entrega: ["Artefato."],                                  // 2 a 4
  risco: "Dados, licença, segurança ou ética, quando houver.", // opcional
  comp: { comunicar: 2 }                // opcional: assuntos além dos da etapa
} };
// Referência para o tutor comentar um projeto. A tela mostra DESTAQUES, de dados/mais.js. Ninguém recebe nota.
window.RUBRICAS = { codigo: [["Correção", "inicial", "adequado", "forte"], ...] }; // 5 ou 6 dimensões por tipo
```

O projeto já tem "o que é", "passos" e "pronto quando" em `dados/projetos*.md`. O cenário completa, sem repetir.

## Ficha de recurso: `dados/fichas.js`

```js
window.FICHAS = { "python/cs50p": {
  v: "2026-12-24",          // quando o link e os dados foram conferidos de verdade
  ok: 1,                     // 1 abre e confere; 0 com problema; ausente: não foi possível conferir
  barra: "Exige conta grátis. Certificado verificado é pago.", // custo ou obstáculo; ausente se nenhum conhecido
  antes: "Nenhum.",          // conhecimento necessário
  cobre: "O que cobre em relação à etapa.",
  falta: "O que não cobre.", // lacuna, só se for possível afirmar pelo programa do curso
  lic: "CC BY-NC-SA 4.0",    // licença declarada na página; ausente se não declarada
  leg: "Legendas em português" // acessibilidade confirmada
} };
```

A tela calcula a situação de cada material em `D.material`: "Verificado" quando a ficha diz o que ele cobre (`cobre`) e está no prazo; "Conferência pendente" quando só o link e o título foram vistos ou a conferência venceu; "Desatualizado" com `ok: 0`.

Não há nota de 0 a 100: uma nota exigiria assistir ao material inteiro, e isso não foi feito.

## Carreiras: `dados/carreiras.js`

```js
window.FAMILIAS = [{ id: "software", nome: "Engenharia de software", d: "uma frase", areas: ["front", ...],
  outras: [["Nome da carreira", "o que faz, em uma frase", "id da área da Alar por onde começar"]] }];
window.CARREIRAS = { front: {
  nomes: ["outros nomes em vagas"], tarefas: ["5 a 7 tarefas observáveis"], onde: "tipos de empresa e time",
  niveis: ["o que se espera na entrada", "no meio", "de quem é experiente"], limite: "o que a Alar não consegue validar nesta carreira",
  evidencias: ["artefatos que mostram capacidade"], cuidado: "responsabilidade ética própria da área",
  especial: [["Especialização", "uma frase"]],
  prova: { nome: "Experimente por 30 minutos", passos: ["3 a 6 passos sem instalar nada"], sinal: "o que observar em si para saber se gostou" },
  centrais: ["ids de competência que mais pesam, em ordem"],
  fontes: [["O*NET 15-1254.00", "https://..."]], v: "2026-12-24"
} };
```

## Entrevista e vaga

```js
window.ENTREVISTAS = {
  comp: { git: [["pergunta técnica", ["ponto que uma boa resposta traz"]]] },   // 2 por competência
  area: { front: [["situação de trabalho da área", ["pontos"]]] },              // 3 por área
  pessoal: [["pergunta comportamental", ["o que a pessoa quer descobrir", "como estruturar"]]],
  empresa: [["pergunta que o candidato faz", "o que a resposta revela"]]
};
window.TERMOS = { react: ["react", "reactjs", "next.js", "hooks"] }; // como a competência aparece em anúncio, minúsculas, sem acento
```

## Progresso

Mapa plano `{ chave: { v, t } }` em `localStorage["linha-zero-v1"]`. Em conflito entre aparelhos vence o `t` mais novo. No banco, cada chave é uma linha de `progresso`. `alar-sessao` guarda o acesso da conta, `alar-dono` diz de quem é o progresso deste navegador, e `linha-zero-v1:<dono>` é progresso posto de lado em uma troca de conta.

| Prefixo | Conteúdo |
|---|---|
| `passo:` | curso, vídeo ou prática que a pessoa marcou como feito |
| `proj:` | `fazendo` ou `pronto` (critérios cumpridos e link). Os estados mostrados na tela saem daqui e da lista de publicação, em `D.estado` |
| `check:` | passos, critérios e lista de publicação de um projeto |
| `rub:` | `c` (assuntos do projeto final) e `q` (opinião de outra pessoa). `n` é da antiga autoavaliação e não é mais lido |
| `arq:` | projeto arquivado |
| `rec:` | "já sei isto": `{ a, de }`. Hoje os dois são 0; antes eram os acertos do diagnóstico |
| `pronto:` | `/ok` guarda a data em que a etapa foi concluída. Os outros são de versões antigas |
| `treino:` | respostas do treino que existiu até 24/12/2026. Nada lê, mas fica guardado e entra nas cópias |
| `cfg:` `ses:` `dia:` `cand:` `cert:` `post:` `txt:` `chat:` | preferências, sessões, dias, candidaturas, certificados, posts, textos e conversas. `cfg:copia` é o dia da última cópia, `cfg:lembra` é até quando o lembrete fica quieto e `cfg:cv` marca que o currículo foi montado |

## Se o catálogo for para o banco

Hoje só o progresso está lá. As tabelas sugeridas estão em `docs/ARCHITECTURE.md`.
