# Alar

Do zero a engenheiro(a) de IA, em português. O progresso é uma asa de planador em 3D, revestida conforme você estuda.

**No ar:** https://gabriel-ribeiro-borba.github.io/Alar/

- 25 módulos e 79 aulas, com inglês e carreira em paralelo
- 38 exercícios de Python que rodam e são corrigidos no navegador
- Provas, revisão espaçada, projetos para portfólio e diário de estudo

HTML, CSS e JavaScript puros, sem etapa de build. Construída com um agente de IA (Claude Code).

## Estrutura

- `js/estacoes.js`: os 25 módulos, com horas e ordem
- `content/<id>.md`: aulas, exercícios, cartões, recursos, projetos e posts de cada módulo
- `js/conteudo.js`: lê o formato abaixo
- `js/estado.js`: progresso, sincronização e revisão espaçada
- `js/python.js`: laboratório (Pyodide)
- `js/figuras.js`: figuras interativas
- `js/asa.js`: a asa em 3D (Three.js) e o desenho da nervura usado em SVG
- `js/tutor.js`: tutor de IA
- `js/app.js`: telas

## Formato do conteúdo

`:::plano`, `:::aula Título | minutos`, `:::recursos`, `:::projeto id | título | essencial ou extra | horas` e `:::post id | título` abrem seções.
Dentro de uma aula: `:::fig nome`; `:::quiz` (`?` pergunta, `+` certa, `-` errada, `!` explicação); `:::codigo Título` com `---teste---` e `---solucao---`; `:::cartas` com `frente :: verso`. Esses três últimos fecham com `:::`.

Não mude o `id` de módulos, projetos e posts, nem a ordem das aulas: o progresso salvo depende deles.

## Testar

`node testes/verifica.mjs` confere o conteúdo e roda todas as soluções em Python.

## Identidade

A asa é o mapa: 17 nervuras (módulos técnicos) e duas longarinas (inglês e carreira). Cada furo da nervura é uma aula. Uma hora planejada vale 1 cm.
Vermelho significa só "você está aqui". Zalando Sans Expanded na interface, Literata na leitura.

## Rodar e publicar

Não há build. Para abrir localmente: `python3 -m http.server` nesta pasta e acesse `http://localhost:8000`.
Publicada fora do claude.ai, a página guarda o progresso no navegador, e o tutor abre a pergunta pronta em uma conversa do Claude.
