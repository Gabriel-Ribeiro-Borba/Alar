# A Alar diante do blueprint

Comparação feita em 24/12/2026 entre o documento "Blueprint de Produto: Plataforma de Carreiras em Tecnologia", versão 1.0, e a Alar. Serve para decidir o que vem depois, e não para comemorar.

> **Registro histórico.** Horas depois desta análise, o dono decidiu que a Alar guia e não ensina. Saíram os níveis de competência, as 426 perguntas, o diagnóstico, o reforço e a nota por rubrica. O que vale hoje está em [`AGENTS.md`](../AGENTS.md) e em [`PRODUCT_VISION.md`](PRODUCT_VISION.md).

## O diagnóstico em uma frase

A Alar tinha bom conteúdo e bons projetos, mas media horas e passos. O blueprint mede **competência demonstrada**. Quase todo o resto depende dessa troca.

## O que faltava e o que mudou

| Blueprint | Antes | Agora |
|---|---|---|
| Competências e níveis (3.2, 3.3) | Não existiam | 71 competências, com comportamento por nível e regras escritas em `js/dominio.js` |
| Conteúdo visto não é domínio (3.5) | Marcar o curso contava como progresso | Ver não sobe nível. Sobe quem responde, constrói, publica e é revisado |
| Pré-requisitos como grafo (11.4) | Só a ordem da lista | Grafo com alternativas, sem ciclos, conferido no teste |
| Diagnóstico e entrada flexível (3.4, 8.1) | Todo mundo começava do zero | Quatro perguntas no início, e prova com tarefa para pular cursos |
| Recuperação e lacuna específica (8.4, 8.5) | Uma pergunta por etapa | 426 perguntas com explicação para cada alternativa e reforço só do que faltou |
| Ficha do recurso (4.5) | Autor, custo, idioma, motivo | Também obstáculos, o que cobre, o que não cobre, licença e data da conferência |
| Manutenção do catálogo (4.6, 12.3) | À mão | Conferência semanal de links, fila de revisão por assunto e painel editorial |
| Especificação e rubrica (5.3, 5.4) | Passos e critérios | Situação, histórias, cuidados, limites, decisões e 10 rubricas por tipo de trabalho |
| Estados do projeto (6.1, 6.2) | Fazendo ou pronto | Em construção, implementado, em revisão, apresentável e arquivado |
| Portfólio (6.7) | Uma lista na página de projetos | Página própria, que a pessoa baixa ou copia quando quiser |
| Matriz por vaga (7.2) | Não existia | Compara o texto de um anúncio com as evidências, sem prever aprovação |
| Entrevistas (7.3) | Só pelo tutor | 212 perguntas que funcionam sem IA, com defesa dos próprios projetos |
| Explorador de carreiras (10.1) | 20 descrições curtas | Tarefas, níveis, limites, especializações, fontes, oito desafios de dois minutos e uma prova de 30 minutos por área. Mais 37 carreiras com ponto de partida |
| IA com salvaguardas (9) | Tutor com contexto | O tutor só indica o catálogo conferido e mostra o link de lá. Nunca decide o progresso |
| Confiança (13) | Nada explicado | Página sobre dados e limites, botão de apagar tudo, fonte servida pelo próprio site |
| Governança (15) | Um guia para agentes | Oito papéis em `.claude/agents`, fluxo editorial, modelos de ficha e definição de pronto |

## Onde não segui o documento, e por quê

- **Login, FastAPI, PostgreSQL e Next.js (11.1).** O próprio blueprint manda provar a trilha com estudantes antes de aumentar a estrutura. Um servidor hoje traria custo mensal, dados pessoais de outras pessoas e obrigações da LGPD, sem melhorar o aprendizado de ninguém. Os sinais que justificariam essa mudança e o esquema do banco estão em [`ARCHITECTURE.md`](ARCHITECTURE.md).
- **Nota de 0 a 100 para cada recurso (4.3).** Dar nota sem ter feito o curso inteiro seria inventar. A ficha diz o que foi conferido e deixa em branco o que não foi.
- **Comunidade, squads e fóruns (8.8).** Exigem moderação todos os dias. Fórum vazio ou sem cuidado afasta quem está começando. No lugar, há um pedido de revisão pronto para mandar a alguém.
- **Dezenas de carreiras novas (2.2).** O documento avisa que não se lança trilha só porque existe página. As 37 que faltam aparecem com um ponto de partida honesto.
- **Painel administrativo com banco (11.6).** O catálogo é versionado no Git: rascunho é branch, revisão é pull request, publicado é `main`. O painel editorial mostra o estado, mas não edita.

## O que o blueprint deixa em aberto

- Ele soma tudo o que uma plataforma madura teria. Mostrado de uma vez, isso cansa quem estuda. Aqui, a regra é uma ação principal por tela, e o resto aparece quando faz sentido.
- Fala em revisão por especialistas, mas não diz de onde eles vêm nem quem paga. É o maior risco real.
- A métrica principal, de competência com evidência validada, exige alguém que valide. Autoavaliação com rubrica ajuda, mas não substitui. Por isso o nível 4 só existe com outra pessoa.

## O que ainda falta de verdade

Nada disto se resolve com mais código.

1. **Uso por estudantes.** Nenhum teste com estudantes foi feito. O roteiro que existia saiu em 24/12/2026, a pedido do dono.
2. **Uma pessoa experiente por família de carreira** para revisar perguntas, rubricas e fichas. Até lá, as 20 trilhas aparecem como não aprovadas no painel editorial.
3. **Fontes ocupacionais.** O*NET, SFIA e NICE não puderam ser abertos na conferência das carreiras.
4. **Licença do repositório:** o dono decidiu, em 24/12/2026, deixar sem licença por enquanto.
