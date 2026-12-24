# Alar

Um guia em português para entrar em 20 áreas de tecnologia: quais cursos fazer e em que ordem, quais projetos pôr no GitHub e o que contar no LinkedIn.

**No ar:** https://gabriel-ribeiro-borba.github.io/Alar/

- 20 áreas, com tarefas do dia a dia, limites, fontes e uma prova de 30 minutos para experimentar antes de escolher
- Cada etapa diz o que é o assunto, em poucas linhas, e segue três partes: **estude** (poucos cursos, na ordem), **construa** (um projeto) e **conte** (uma ideia de post, com sugestão de imagem)
- 136 projetos com situação, passo a passo e o que faz cada um chamar atenção de quem contrata
- Quem já sabe uma parte marca e pula os cursos
- Portfólio e currículo montados a partir do que a pessoa fez
- Comparação do texto de uma vaga com os seus projetos, e ensaio de entrevista
- Tutor de IA para tirar dúvidas
- Plano até a primeira vaga, inglês em degraus, horas complementares e diário
- Perfil com o progresso, e tema claro ou escuro com um clique
- Funciona sem cadastro. A conta é opcional e serve para continuar em outro aparelho ([como ligar](docs/CONTAS.md))
- Sem rastreador e sem anúncio. Dá para copiar e apagar tudo

A Alar não dá aulas, não aplica prova e não mede conhecimento. Ela aponta para quem ensina bem e diz o que fazer com cada material.

## Como as escolhas foram feitas

- **As áreas:** [Pesquisa Salarial de Programadores 2026](https://pesquisa.codigofonte.com.br/2026), do Código Fonte TV, guias salariais de 2027 e o relatório Future of Jobs do Fórum Econômico Mundial.
- **O que estudar:** [AI Engineering Field Guide](https://github.com/alexeygrigorev/ai-engineering-field-guide), com 9.760 vagas de 2026, e os dados abertos do [State of Data Brazil 2025-2026](https://github.com/data-hackers-br/state-of-data-brazil) (CC BY-NC-SA 4.0).
- **Com o quê:** listas de [Chip Huyen](https://github.com/chiphuyen/aie-book/blob/main/resources.md) e [Maxime Labonne](https://github.com/mlabonne/llm-course), relatos de quem foi contratado, e busca própria pelo material em português.

Preços, links e números foram vistos em dezembro de 2026 e podem mudar.

## Estrutura

- `dados/etapas.js`: etapas, passos, opções, leituras, livros e a lista do portfólio
- `dados/competencias.js` e `dados/explica.js`: os assuntos e a explicação básica de cada um
- `dados/areas.js`: as 20 áreas e as ideias de imagem
- `dados/escolha.js`: os oito desafios para experimentar antes de escolher e a comparação entre áreas
- `dados/etapas-areas.js` e `dados/projetos-areas.md`: etapas das outras áreas
- `dados/mais.js`: o que cada projeto mostra, como variar e ideias de projeto final
- `dados/rota.js`: plano da vaga, degraus de inglês e cursos com certificado
- `dados/projetos.md`: projetos, exercícios e posts
- `js/conteudo.js`: junta os dados e converte o Markdown
- `js/estado.js`: progresso e sincronização
- `js/conta.js`, `js/perfil.js` e `banco/esquema.sql`: conta opcional, perfil e banco de dados
- `js/tutor.js`: tutor de IA
- `js/areas.js`: escolha, página e comparação de áreas, e criador de imagem
- `js/experimente.js`: os desafios e o resultado
- `js/app.js`: telas
- `img/v` e `img/livros`: capas, nomeadas pelo id do vídeo e do livro

Não mude os `id`: o progresso salvo depende deles. Depois de editar os dados, rode `node testes/verifica.mjs`.

## Contribuir com um agente de IA

O contexto, as regras e as pendências estão em [`AGENTS.md`](AGENTS.md).

## Rodar

HTML, CSS e JavaScript puros, sem etapa de build. Na pasta, rode `python3 -m http.server` e abra `http://localhost:8000`.
O progresso fica no navegador, e também na conta de quem criar uma. O tutor abre a pergunta pronta em uma conversa do Claude.

As capas de vídeos e livros pertencem aos seus autores e editoras, e aparecem aqui só para identificar cada obra. Projeto construído com um agente de IA (Claude Code).
