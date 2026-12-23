# Alar: guia para agentes de IA

Leia este arquivo inteiro antes de mudar qualquer coisa. O `README.md` explica o projeto para pessoas; aqui estão as decisões, as regras e o que falta.

## O que é

Um roteiro em português do Brasil para quem quer ir do zero a engenheiro(a) de IA. A pessoa vê o que estudar, em que ordem e com qual material, constrói projetos, publica no LinkedIn e registra o progresso.

Público: brasileiros no começo da carreira. Texto claro, frases curtas, sem jargão sem explicação.

## Decisões já tomadas

Não reverta sem pedido explícito do dono do projeto.

- **Sem aulas próprias.** Já existiram e foram removidas de propósito. A Alar indica cursos, livros, vídeos e práticas de terceiros e diz o que fazer com cada um.
- **Poucos e bons.** Cada item entra por um motivo: indicação de profissional reconhecido, relato de quem foi contratado ou alcance real. Preferência por material gratuito.
- **O mercado define o peso.** Software, busca, avaliação e agentes recebem mais horas. Ajuste fino é etapa opcional.
- **Três projetos de portfólio.** Ficam em `PORTFOLIO` e crescem no mesmo repositório, parte por parte. O resto é exercício. Projeto novo entra como exercício, a não ser que substitua uma parte.
- **LLM cedo, candidatura no meio.** Há um projeto com LLM já na etapa Python, e o `MARCO` manda a pessoa se candidatar depois da fase de software, sem esperar o fim.
- **Concluir é mostrar que aprendeu.** A etapa conclui com passos, projetos, critérios e uma explicação. A pergunta volta em 7 dias, e outra em 30. Funciona sem o tutor: ela marca os pontos que disse. Nada trava a navegação.
- **Horas contam.** Curso longo que não é indispensável fica em `opcoes`, para o caminho obrigatório não crescer.
- **Posts sem experiência inventada.** Todo post tem pelo menos um espaço `[ ]` para o caso real de quem publica.
- **O nome é Alar.** Existiram versões com mapa de metrô e com asa em 3D. As duas foram descartadas por parecerem feitas por IA.
- **Honestidade.** Nada de prometer emprego. Todo número precisa de fonte. Preço e gratuidade são ditos como são.

## Visual

O pedido é: profissional, limpo, fluido, natural, sem cara de feito por IA.

- Fundo branco, texto quase preto, cinzas neutros. Tema escuro via `light-dark()`.
- O verde (`--verde`) indica progresso, conclusão e foco. Não use como decoração.
- A cor da página vem das capas reais de vídeos e livros. O único 3D está nos livros.
- Uma família tipográfica: Hanken Grotesk.
- Evite: gradientes, brilhos, emojis como ícones, mascotes, fileiras de cartões idênticos, rótulos em maiúsculas espaçadas, ilustrações genéricas.
- Animações curtas, sempre desligadas com `prefers-reduced-motion`.

## Técnica

HTML, CSS e JavaScript puros. Sem framework, sem build, sem dependências. Todos os caminhos são relativos, porque o site roda em uma subpasta (`/Alar/`).

| Arquivo | Papel |
|---|---|
| `dados/etapas.js` | `FASES`, `ETAPAS`, `TRILHAS`, `LIVROS`, `PORTFOLIO` e `MARCO`. O formato está no comentário do topo |
| `dados/perguntas.js` | `PERGUNTAS`: o que a pessoa explica para concluir a etapa e nas revisões |
| `dados/projetos.md` | Projetos e posts. O formato está no topo |
| `js/conteudo.js` | Junta os dados em `Z` e converte Markdown |
| `js/estado.js` | `E` guarda o estado; `P` calcula o progresso em horas |
| `js/tutor.js` | Tutor de IA |
| `js/app.js` | Telas, rotas por `#`, sessões de estudo, busca |
| `css/app.css` | Todo o estilo |
| `img/v/<id do YouTube>.webp` | Capa de vídeo, 640x360 |
| `img/livros/<id>.webp` | Capa de livro |

A mesma base roda em dois lugares:

- **GitHub Pages ou local:** o progresso fica no `localStorage`, e o tutor abre a pergunta em uma conversa do Claude.
- **Artefato no claude.ai:** `window.claude` existe, o progresso vai para a conta e o tutor responde na página. Não remova esses caminhos nem a tag `<claude-share>`. O artefato não se atualiza a partir do GitHub.

## Regras que protegem o progresso de quem já usa

- Não mude `id` de etapa, passo, projeto ou post. Para trocar um material, crie um item com `id` novo.
- Critério novo em `pronto` e ponto novo em `explica` entram no fim da lista: a marcação é salva pela posição.
- Não mude a data `REGRA` em `js/estado.js`: ela mantém concluídas as etapas de quem terminou antes da explicação existir.
- Não mude a chave `linha-zero-v1` do `localStorage`, nem os prefixos em `js/estado.js`.

## Como acrescentar um material

1. Abra o link e confirme que existe, que o autor está certo e quanto custa.
2. Preencha todos os campos. `f` diz o que fazer, `p` diz por que este, `q` traz a indicação com link. Sem fonte, deixe `q` de fora.
3. Se tiver vídeo, salve a capa em `img/v` e use o id em `y`.
4. Uma alternativa em português que substitui um passo usa `sub: "<id do passo>"`.
5. Se algo sair, apague também a imagem que ficou sem uso.

## Antes de entregar

```bash
node testes/verifica.mjs
```

O teste confere só os dados. No navegador (`python3 -m http.server`), confira também:

- larguras de 360, 700, 1081 e 1400 px, sem rolagem lateral, nos temas claro e escuro;
- marcar um passo, recarregar e ver que continua marcado;
- "Priorizar português", projeto pronto só com link, post com `[ ]` não pode ser marcado como publicado;
- console sem erros.

Diga o que testou e o que não testou.

## Trabalho com mais de um agente

- Comece com `git pull`. Trabalhe em um branch próprio e proponha a mudança por pull request.
- Um agente por vez em `js/app.js` e `css/app.css`.
- O repositório é público: nenhuma chave, senha ou dado pessoal em arquivos ou commits.

## O que falta

- [ ] Ativar o GitHub Pages em Settings, Pages, branch `main`, pasta `/ (root)`. Só o dono consegue.
- [ ] Testar o tutor respondendo dentro do claude.ai na versão atual.
- [ ] Abrir os links abaixo, que ainda não foram conferidos, e corrigir os que falharem:
  - Tutorial oficial do Python: <https://docs.python.org/pt-br/3/tutorial/>
  - Learn Git Branching: <https://learngitbranching.js.org/?locale=pt_BR>
  - Pandas: <https://www.kaggle.com/learn/pandas>
  - PostgreSQL Exercises: <https://pgexercises.com/>
  - Pydantic: Models e Fields: <https://docs.pydantic.dev/latest/concepts/models/>
  - Tutorial oficial do FastAPI: <https://fastapi.tiangolo.com/pt/tutorial/>
  - Full Stack Open: <https://fullstackopen.com/en/>
  - BrasilAPI: <https://brasilapi.com.br/docs>
  - DevOps with Docker: <https://devopswithdocker.com/>
  - Pesquisa com desenvolvedores, seção de IA: <https://survey.stackoverflow.co/2026/ai>
  - Neural Networks: Zero to Hero: <https://karpathy.ai/zero-to-hero.html>
  - Prompt Engineering Guide: <https://www.promptingguide.ai/pt>
  - Langfuse: rastreio, prompts e avaliação: <https://langfuse.com/docs>
  - Building a Generative AI Platform: <https://huyenchip.com/2024/07/25/genai-platform.html>
  - What We Learned from a Year of Building with LLMs: <https://applied-llms.org/>
  - LLMOps Database: <https://www.zenml.io/llmops-database>
  - Textos sobre prompt injection: <https://simonwillison.net/tags/prompt-injection/>
  - LGPD, texto da lei: <https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm>
  - Deep-ML: <https://www.deep-ml.com/>
  - Latent Space: <https://www.latent.space/podcast>
  - Learn in Public: <https://www.swyx.io/learn-in-public>
  - How to ask good questions: <https://jvns.ca/blog/good-questions/>
  - Pro Git: <https://git-scm.com/book/pt-br/v2>
  - Python for Data Analysis, 3ª edição: <https://wesmckinney.com/book/>
  - Robust Python: <https://www.oreilly.com/library/view/robust-python/9781098100650/>
  - Architecture Patterns with Python: <https://www.cosmicpython.com/>
  - Mathematics for Machine Learning: <https://mml-book.github.io/>
  - An Introduction to Statistical Learning: <https://www.statlearning.com/>
  - Hands-On Large Language Models: <https://www.oreilly.com/library/view/hands-on-large-language/9781098150952/>
  - Evals for AI Engineers: <https://www.oreilly.com/library/view/evals-for-ai/9798341660717/>
  - The Mom Test: <https://www.momtestbook.com/>
  - Mostre seu trabalho!: <https://austinkleon.com/show-your-work/>
  - Inspirado: <https://www.svpg.com/books/inspired-how-to-create-tech-products-customers-love-2nd-edition/>
