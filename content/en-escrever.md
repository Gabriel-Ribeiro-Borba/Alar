:::plano
2 | Aulas daqui
18 | freeCodeCamp B1
10 | Reescrever seus READMEs em inglês

:::aula Frases curtas, verbo no começo | 20
Escrever em inglês técnico é mais fácil que em português: frases curtas, ordem direta, poucos adjetivos.

## Commits e PRs

Use o verbo no imperativo, como se completasse "*This commit will...*":

- *Add retry with backoff to the LLM client*
- *Fix total when the list is empty*
- *Remove unused dependency*

Evite *Added*, *Fixing*, *Some changes*.

## Modelo de descrição de PR

```
## What
Add hybrid search to the retrieval step.

## Why
Vector search missed exact codes such as "XR-2209".

## How to test
Run `uv run python evals/quick.py`. Recall@5 should be above 0.85.

## Notes
Reranking is out of scope for this PR.
```

## Quatro correções que resolvem a maioria dos erros

| Português pensado em inglês | Certo |
|---|---|
| *I have 20 years* | *I'm 20 years old* |
| *I'm studying since 2025* | *I've been studying since 2025* |
| *It depends of the size* | *It depends on the size* |
| *The function returns to you the list* | *The function returns the list* |

:::quiz
? Qual a melhor mensagem de commit?
- *Fixed some bugs*
+ *Fix crash when the file is empty*
- *Fixing the file problem*
! Imperativo e específico.
? Complete: "I ___ Python since January."
- *am studying*
- *study*
+ *have been studying*
! Ação que começou no passado e continua: *have been* + *-ing* com *since* ou *for*.
:::
:::cartas
Estudo Python desde janeiro. :: I've been studying Python since January.
Depende do tamanho. :: It depends on the size.
Fora do escopo deste PR :: Out of scope for this PR
Como testar :: How to test
:::

:::aula README e mensagens que funcionam | 20
Um README em inglês multiplica quem pode encontrar você. Estrutura que serve para quase tudo:

```
# Project name
One sentence: what it does and for whom.

![screenshot]

## Results
Recall@5: 0.62 -> 0.91 on 80 real questions.

## Quick start
...
## How it works
...
## Limitations
...
```

## Pedir ajuda em uma issue

> *Hi! I'm getting a timeout when uploading files larger than 10 MB.*
> *Steps to reproduce: 1. ... 2. ...*
> *Expected: the file is saved. Actual: 504 after 30 seconds.*
> *Environment: Python 3.13, Ubuntu 24.04. I've already tried increasing the timeout. Thanks!*

## Cortesia curta

- *Could you take a look when you have a chance?*
- *Good catch, fixed in a1b2c3.*
- *I'm not sure I follow. Do you mean...?*
- *Thanks for the review!*

## Usar IA para escrever em inglês

Escreva **você** primeiro, mesmo torto. Depois peça: *"Fix the grammar, keep my voice, and list the three most important corrections."* Quem só traduz com IA continua dependente dela na entrevista.

:::quiz
? Um revisor achou um erro no seu PR. Qual resposta soa natural?
+ *Good catch, fixed.*
- *You have reason, I corrected.*
- *Sorry for all the inconvenience caused by my mistake.*
! "Você tem razão" é *You're right*. E não exagere nas desculpas.
:::
:::cartas
Você tem razão. :: You're right.
Bem observado, corrigido. :: Good catch, fixed.
Passos para reproduzir :: Steps to reproduce
Não sei se entendi. Você quer dizer...? :: I'm not sure I follow. Do you mean...?
:::

:::recursos
curso | B1 English for Developers | freeCodeCamp | en | grátis | https://www.freecodecamp.org/news/freecodecamps-b1-english-for-developers-certification-is-now-live/ | Gramática, escuta e leitura no contexto de trabalho.
curso | Technical Writing One | Google | en | grátis | https://developers.google.com/tech-writing/one | Escrita técnica clara, com exercícios. Vale até para nativos.
leitura | How to Write a Git Commit Message | Chris Beams | en | grátis | https://cbea.ms/git-commit/ | O texto clássico sobre commits.

:::projeto readme-en | Seu portfólio em inglês | essencial | 6
**O que é.** Reescreva em inglês o README dos seus três melhores projetos e o do seu perfil.

**Pronto quando**
- Você escreveu a primeira versão sem tradutor.
- `CORRECTIONS.md` lista os erros que mais repetiu.
- A versão em português continua acessível em `README.pt-br.md`.

:::post readme | Mostrar: meus erros de inglês
Reescrevi o README dos meus projetos em inglês. Sem tradutor na primeira versão.

Meus 3 erros mais repetidos:

I'm studying since -> I've been studying since
depends of -> depends on
[o seu]

Doeu, e aprendi mais que em um mês de aplicativo.

Qual erro de inglês você ainda comete?
