# Modelo de dados da Alar

A Alar não tem servidor. O catálogo são arquivos versionados no Git, e o progresso é um mapa de chaves no aparelho da pessoa (ou na conta dela, na versão do claude.ai). A tabela mostra onde está cada entidade.

| Entidade | Onde fica |
|---|---|
| Famílias, carreiras, tarefas, especializações | `dados/carreiras.js` e `dados/areas.js` |
| Competências, níveis, pré-requisitos | `dados/competencias.js` |
| Trilhas, etapas, dependências | `dados/etapas*.js`, `dados/areas.js`, `LIGA` em `competencias.js` |
| Recursos e fichas | itens das etapas e `dados/fichas.js` |
| Projetos, cenário, requisitos, rubricas | `dados/projetos*.md`, `dados/briefs.js`, `dados/mais.js` |
| Perguntas, comportamento por nível, reforço | `dados/treino/<grupo>.json`, `dados/perguntas*.js` |
| Entrevistas e termos de vaga | `dados/entrevistas.js`, `dados/termos.js` |
| Progresso, evidências, entregas, avaliações | mapa local, ver "Progresso" |
| Histórico, autoria e aprovação do catálogo | Git, pull requests e `docs/GOVERNANCA.md` |

Regra geral: texto em português do Brasil, frases curtas, nada de promessa, nada inventado. **O que não foi conferido fica de fora do campo**, e a tela diz que não há informação.

## Treino: `dados/treino/<grupo>.json`

Um arquivo por grupo (`base`, `software`, `dados`, `infra`, `seguranca`, `criacao`). Carregado só quando preciso.

```json
{ "git": {
  "niveis": ["comportamento observável no nível 1", "no 2", "no 3", "no 4"],
  "perguntas": [
    { "id": "git-1", "n": 1, "q": "Situação curta e pergunta", "o": ["opção", "opção", "opção", "opção"], "c": 2, "e": ["por que esta não", "por que esta não", "por que esta é a certa", "por que esta não"], "t": "rótulo do assunto" }
  ],
  "reforco": { "ideia": "a competência explicada de outro jeito, com uma comparação do cotidiano, até 60 palavras", "exemplo": "um exemplo concreto, até 60 palavras ou trecho curto de código", "exercicio": "uma tarefa de 5 a 15 minutos", "confere": "como a pessoa sabe sozinha que acertou" }
} }
```

- 6 perguntas por competência: 3 de nível 1 e 3 de nível 2. Situação concreta, e não definição de dicionário. As alternativas erradas são erros que gente real comete, com tamanho parecido ao da certa. A posição da certa varia.
- `e` explica **cada** alternativa, sem dizer só "errado". `t` nomeia o assunto exato, para o reforço apontar a lacuna e não mandar rever tudo.
- `id` é único e não muda.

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
  comp: { comunicar: 2 }                // opcional: competências além das da etapa
} };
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

Mapa plano `{ chave: { v, t } }` em `localStorage["linha-zero-v1"]`. Em conflito entre aparelhos vence o `t` mais novo.

| Prefixo | Conteúdo |
|---|---|
| `passo:` | recurso visto (consumo, não prova domínio) |
| `proj:` | `fazendo` ou `pronto` (critérios cumpridos e link). Os estados mostrados na tela saem daqui e da rubrica, em `D.estado` |
| `check:` | passos, critérios e lista de publicação de um projeto |
| `rub:` | avaliação do projeto: `n` (0, 1 ou 2 por dimensão), `c` (competências do projeto final) e `q` (revisão de outra pessoa) |
| `arq:` | projeto arquivado |
| `treino:` | por competência, a última resposta a cada pergunta: `r[id] = [acertou, quando, assunto]`, e `pula` |
| `rec:` | etapa reconhecida por diagnóstico: `{ a: acertos, de: perguntas }` |
| `pronto:` | critérios, explicação, conclusão e revisões |
| `cfg:` `ses:` `dia:` `cand:` `cert:` `post:` `txt:` `chat:` | preferências, sessões, dias, candidaturas, certificados, posts, textos e conversas |

## Se um dia houver servidor

O caminho é trocar `js/estado.js` por um adaptador, mantendo a mesma interface (`E.ler`, `E.gravar`, `E.chaves`). As tabelas sugeridas estão em `docs/ARCHITECTURE.md`.
