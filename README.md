# Alar

Trilhas de estudo em português para 20 áreas de tecnologia: o que aprender, em que ordem, o que construir e como mostrar.

**No ar:** https://gabriel-ribeiro-borba.github.io/Alar/

- A pessoa escolhe entre 20 áreas, e a plataforma inteira se organiza em volta dela
- Cada etapa tem três partes: **estude** (poucos cursos, livros e vídeos), **construa** (um projeto) e **conte** (uma ideia de post no momento certo)
- Níveis curtos, com um resultado em cada um. O primeiro leva de 17 a 48 horas
- 134 projetos e exercícios, cada um com página própria: passos, critérios, README inicial, ideias para variar e revisão do tutor
- 147 ideias de post, liberadas quando a pessoa já tem o que contar, com sugestão de imagem e criador de imagem
- Plano até a primeira vaga, inglês em degraus, horas complementares e diário
- Trocar de área não apaga nada: as etapas em comum continuam feitas

As trilhas não dão aulas. Elas apontam para quem ensina bem e dizem o que fazer com cada material.

## Como as escolhas foram feitas

- **As áreas:** [Pesquisa Salarial de Programadores 2026](https://pesquisa.codigofonte.com.br/2026), do Código Fonte TV, guias salariais de 2027 e o relatório Future of Jobs do Fórum Econômico Mundial.
- **O que estudar:** [AI Engineering Field Guide](https://github.com/alexeygrigorev/ai-engineering-field-guide), com 9.760 vagas de 2026, e os dados abertos do [State of Data Brazil 2025-2026](https://github.com/data-hackers-br/state-of-data-brazil) (CC BY-NC-SA 4.0).
- **Com o quê:** listas de [Chip Huyen](https://github.com/chiphuyen/aie-book/blob/main/resources.md) e [Maxime Labonne](https://github.com/mlabonne/llm-course), relatos de quem foi contratado, e busca própria pelo material em português.

Preços, links e números foram vistos em dezembro de 2026 e podem mudar.

## Estrutura

- `dados/etapas.js`: etapas, passos, opções, leituras, livros e a lista do portfólio
- `dados/perguntas.js`: as perguntas que fecham e revisam cada etapa
- `dados/areas.js`: as 20 áreas e as ideias de imagem
- `dados/escolha.js`: os oito desafios para experimentar antes de escolher e a comparação entre áreas
- `dados/etapas-areas.js`, `dados/perguntas-areas.js` e `dados/projetos-areas.md`: etapas das outras áreas
- `dados/mais.js`: o que cada projeto mostra, como variar e ideias de projeto final
- `dados/rota.js`: plano da vaga, degraus de inglês e cursos com certificado
- `dados/projetos.md`: projetos, exercícios e posts
- `js/conteudo.js`: junta os dados e converte o Markdown
- `js/estado.js`: progresso e sincronização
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
O progresso fica no navegador. O tutor abre a pergunta pronta em uma conversa do Claude.

As capas de vídeos e livros pertencem aos seus autores e editoras, e aparecem aqui só para identificar cada obra. Projeto construído com um agente de IA (Claude Code).
