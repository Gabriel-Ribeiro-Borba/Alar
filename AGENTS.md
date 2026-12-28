# Alar: guia para agentes de IA

Leia este arquivo inteiro antes de mudar qualquer coisa. O `README.md` explica o projeto para pessoas; aqui estão as decisões, as regras e o que falta.

## O que é

Trilhas em português do Brasil para 20 áreas de tecnologia. A Alar é um guia: diz quais cursos fazer e em que ordem, quais projetos pôr no GitHub e o que contar no LinkedIn. Ela não ensina nem avalia.

Público: brasileiros no começo da carreira. Texto claro, frases curtas, sem jargão sem explicação.

## Quem cuida de quê

Os papéis estão em `.claude/agents/`: `pedagogia`, `curadoria`, `projetos`, `carreira`, `confianca`, `engenharia`, `experiencia` e `qualidade`. Leia o do seu trabalho. Quem escreve não aprova sozinho. O fluxo está em `docs/GOVERNANCA.md`, e a comparação com o blueprint, em `docs/ANALISE_BLUEPRINT.md`.

## Como o progresso funciona

- As regras estão em `js/dominio.js` e são testadas em `testes/regras.mjs`. A IA nunca decide o estado de ninguém.
- O progresso é o que a pessoa marca. Não há prova, nota nem nível de conhecimento.
- A etapa conclui com os cursos e os projetos essenciais feitos. "Já sei isto" dispensa os cursos pela palavra da pessoa, e nunca o projeto.
- Um assunto (`#k-`) tem três situações: há projeto pronto, há curso marcado ou nada. Currículo, portfólio e comparação com vaga usam só isso.
- Projeto `pronto` quer dizer que funciona. "Pronto para mostrar" é calculado: pede a lista "Antes de publicar" completa.
- Endereços: `#a-` área, `#e-` etapa, `#p-` projeto, `#k-` assunto, `#c-` comparação de áreas, `#x-` desafio (`#x-fim` é o resultado). Os antigos `#t-` e `#d-` levam ao assunto e à etapa.
- Passo novo em etapa que já existe leva `desde: "AAAA-MM-DD"`, para não reabrir a etapa de quem já concluiu.
- Progresso colado passa por `aceita`, em `js/estado.js`. Chave ou formato novo precisa entrar lá.
- **Voltar** (`#voltar`, só seta e palavra, acima do título e fora da barra do logo, a pedido do dono; repete no fim das telas longas) leva à tela de onde a pessoa veio, no mesmo ponto da página, e nunca sai do site. Quem abriu um link direto sobe para a tela que contém aquela (`acima`, em `js/app.js`). Tela nova precisa abrir por endereço `#`. Troca que não é tela nova usa `ir(h, null, true)`.
- Refazer o teste de área apaga só `cfg:exp`. Nunca mexe no progresso nem na área.
- Uma ação principal por tela. O dono já rejeitou excesso de carga e de informação.

## Como a conta funciona

- É opcional, pedida pelo dono em 24/12/2026. Tudo precisa funcionar sem ela. O passo a passo e os cuidados estão em `docs/CONTAS.md`.
- `dados/conta.js` vazio desliga as contas: nada de login aparece. No artefato do claude.ai, o banco é o do Claude, e o login não aparece.
- "Entrar com GitHub" só aparece quando está ligado no Supabase (`Conta.temGitHub`).
- Progresso de uma pessoa nunca entra na conta de outra. Quem mexer em `abre`, `sair` ou `fecha`, em `js/conta.js`, roda `testes/conta.mjs`.
- Tabela nova precisa de RLS e de `grant` explícito em `banco/esquema.sql`, e de uma linha em `testes/banco.sql`.
- O perfil (`#perfil`) mostra só o que a pessoa marcou. Sem nota, nível ou comparação com os outros.

## Como as áreas funcionam

- Uma área (`dados/areas.js`) é só uma ordem de etapas. As etapas são compartilhadas, e o progresso é da pessoa, não da área.
- `Z.usar(id)` troca as listas globais `ETAPAS`, `FASES`, `PORTFOLIO`, `MARCO` e `ROTA`. `TODAS` tem todas as etapas.
- `{ ref: "etapa/id" }` reaproveita um item de outra etapa. Não duplique um curso que já existe.
- A área `ia` é a trilha original e usa os dados de `etapas.js`. Quem tinha progresso antes das áreas cai nela.
- A área é o contexto de tudo, e não uma aba. Quem ainda não escolheu abre qualquer etapa, projeto ou assunto, no contexto da área que estava olhando (`contexto`, em `js/app.js`). Nenhum clique pode devolver a pessoa ao começo sem ela pedir. Texto, projeto ou post de etapa compartilhada não pode supor uma área: o que for só de IA vai em `SO_IA`.
- Ciclo de cada etapa: estude, construa, conte. Antes dele, o que é cada assunto, em poucas linhas (`dados/explica.js`). `P.proximo` segue essa ordem. O post tem `Quando: estudo` ou projeto, e só aparece quando a pessoa já tem o que contar.
- **Carga curta.** Trilha de até 330 horas e nível de até 75, conferidos no teste. Curso longo vira opção "para ir mais fundo", e `f` diz qual parte ver. Não esconda horas: corte.
- **Etapa compartilhada muda por área em `AJUSTES`** (`dados/areas.js`): promover, tirar ou mover um passo, dizer que a área não entrega código, por onde se entra (`ponte`) e o ensaio de entrevista (`treino`). O teste barra pandas antes do Python e LeetCode para quem não programa.
- Projeto de etapa compartilhada não pode supor a etapa anterior ("a sua API"): diga o que fazer se a pessoa não tiver.
- Não indique aula solta de uma série como passo obrigatório. Prefira a série inteira ou o guia oficial.
- **Conferido é diferente de encontrado.** Só preencha `cobre` depois de ler o conteúdo: é o que faz a tela mostrar "Verificado". Sem ele, aparece "Conferência pendente". Não marque como conferido o que não abriu.
- **Comparar com vaga é um mapa, e não uma nota.** Mostra o trecho, separa requisito de desejável e nunca soma pontos. Não guarde anúncio real no repositório: escreva um parecido para o teste.
- Material sem `q` aparece como "Escolha da Alar, sem indicação de terceiros conferida". Só ponha `q` depois de abrir a página e ler o nome nela. Texto dos próprios autores não conta.
- Todo projeto essencial precisa de uma linha em `dados/mais.js`. O que faz um projeto chamar atenção, por tipo, fica em `DESTAQUES`, no mesmo arquivo.
- Post: ideia (gancho, o que contar e imagem), e não texto pronto.
- **Escolher é experimentar.** Não há questionário: quem nunca programou não sabe dizer se gosta. A pessoa faz oito situações de trabalho (`DESAFIOS`), diz se quer repetir, e o resultado mostra o que ela fez, a parte chata e o que não combinou. O gosto pesa mais que o acerto. O teste simula respostas ao acaso: toda área precisa poder sair em primeiro, e nenhuma passa de 12%.
- Comparar (`#c-<área>-<área>`) usa a mesma cena nas duas áreas (`LADO`). Área nova precisa de uma linha em `LADO` e de peso 4 a 6 nos desafios.
- **Vaga decide o peso.** Antes de aprofundar uma área, leia pelo menos 25 anúncios de entrada, tire repetidos, conte o que pedem e guarde em `vagas` (`dados/areas.js`). Leia os trechos: palavra solta engana ("rede de hotéis" não é rede). Diga que a amostra é pequena. Feito em `infra` e `analise`; o que mais aparece vem antes do marco, e o que quase não aparece fica opcional.
- Salário só com fonte e tamanho da amostra. Sem dado bom, diga que não há.

## Decisões já tomadas

Não reverta sem pedido explícito do dono do projeto.

- **A Alar guia, e não ensina.** Sem aulas, sem questões, sem treino, sem diagnóstico e sem nota. Já existiram e foram removidos a pedido do dono (24/12/2026): ensinar traz uma responsabilidade que ele não quer. O texto do site não pode prometer que a Alar ensina, mede ou comprova conhecimento.
- **O foco:** o caminho certo, os melhores cursos, os melhores projetos para o GitHub e posts para o LinkedIn que chamem atenção. Ficam a explicação básica de cada assunto e o tutor para dúvidas.
- **Ensaio de entrevista é apoio de carreira.** Mostra perguntas comuns e o que costuma contar em uma boa resposta. Não dá nota.
- **Poucos e bons.** Cada item entra por um motivo: indicação de profissional reconhecido, relato de quem foi contratado ou alcance real. Preferência por material gratuito.
- **O mercado define o peso.** Software, busca, avaliação e agentes recebem mais horas. Ajuste fino é etapa opcional.
- **Três projetos de portfólio.** Ficam em `PORTFOLIO` e crescem no mesmo repositório, parte por parte. O resto é exercício. Projeto novo entra como exercício, a não ser que substitua uma parte.
- **LLM cedo, candidatura no meio.** Há um projeto com LLM já na etapa Python, e o `MARCO` manda a pessoa se candidatar depois da fase de software, sem esperar o fim.
- **Horas contam.** Curso longo que não é indispensável fica em `opcoes`, para o caminho obrigatório não crescer.
- **Posts sem experiência inventada.** Todo post tem pelo menos um espaço `[ ]` para o caso real de quem publica.
- **Português primeiro.** Priorizar português vem ligado. Passo em inglês deve ter, quando existir, uma alternativa boa em português (`sub`). O inglês é uma trilha lenta, em degraus, e nunca trava o resto.
- **Rotina realista.** Quem usa estuda e trabalha. O padrão são 8 horas por semana, e o plano se recalcula a partir de hoje, sem acumular atraso.
- **Plano da vaga (`dados/rota.js`).** Alvo: estágio ou júnior em dados. Reaproveita passos e projetos do roteiro. Não prometa a vaga.
- **O nome é Alar.** Existiram versões com mapa de metrô e com asa em 3D. As duas foram descartadas por parecerem feitas por IA.
- **Honestidade.** Nada de prometer emprego. Todo número precisa de fonte. Preço e gratuidade são ditos como são.

## Visual

O pedido é: profissional, limpo, fluido, natural, sem cara de feito por IA.

- Fundo branco, texto quase preto, cinzas neutros. Tema escuro via `light-dark()`. O botão do topo troca claro e escuro; seguir o aparelho fica em Ajustes.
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
| `dados/areas.js` | `AREAS`, `AJUSTES`, `IMAGENS` e `FONTES` |
| `dados/escolha.js` | `DESAFIOS`, `CENA` e `LADO`: o "Experimente" e a comparação |
| `js/experimente.js` | As cenas dos desafios, a conta e o resultado |
| `dados/*-areas.*` | Etapas, projetos e posts das outras áreas |
| `js/areas.js` | Telas de área e criador de imagem |
| `dados/rota.js` | `ROTA`, `ESTAGIO`, `ESCADA` (inglês) e `CERTIFICADOS` |
| `dados/projetos.md` | Projetos e posts. O formato está no topo |
| `js/conteudo.js` | Junta os dados em `Z` e converte Markdown |
| `js/estado.js` | `E` guarda o estado; `P` calcula o progresso em horas |
| `dados/competencias.js`, `dados/explica.js` | Assuntos, o que ajuda saber antes e a explicação básica de cada um. Formatos em `docs/DATABASE.md` |
| `dados/briefs*.js`, `dados/fichas*.js` | Situação e rubrica dos projetos; ficha de cada material |
| `dados/carreiras.js`, `entrevistas.js`, `termos.js` | Fichas de carreira, perguntas de entrevista e palavras de anúncio de vaga |
| `dados/conta.js`, `banco/esquema.sql` | Endereço e tabelas do banco das contas (Supabase) |
| `js/conta.js` | `Conta`: entrar, sair e sincronizar com o banco |
| `js/perfil.js` | Perfil com o progresso e telas de login |
| `js/dominio.js` | `D`: regras de assunto, projeto, próximo passo, marcos e situação de cada material |
| `js/vaga.js` | `Vaga.ler`: acha os termos de um anúncio, o trecho e se parece requisito ou desejável |
| `js/guia.js`, `portfolio.js`, `carreira.js`, `confianca.js` | Telas de assuntos e primeiro acesso, portfólio, vaga e transparência |
| `ferramentas/links.mjs` | Confere os links e grava `dados/links.json` |
| `sw.js` | Uso sem internet, sempre com a rede primeiro |
| `js/tutor.js` | Tutor de IA. Só indica o que está no catálogo |
| `js/app.js` | Telas, rotas por `#`, sessões de estudo, busca |
| `css/app.css` | Todo o estilo |
| `img/v/<id do YouTube>.webp` | Capa de vídeo, 640x360 |
| `img/livros/<id>.webp` | Capa de livro |

A mesma base roda em dois lugares:

- **GitHub Pages ou local:** o progresso fica no `localStorage` (e no banco, para quem entra na conta), e o tutor abre a pergunta em uma conversa do Claude.
- **Artefato no claude.ai:** `window.claude` existe, o progresso vai para a conta e o tutor responde na página. Não remova esses caminhos nem a tag `<claude-share>`. O artefato não se atualiza a partir do GitHub: é por ele que a pessoa estuda, então publique lá também, só os arquivos que mudaram.

## Regras que protegem o progresso de quem já usa

- Não mude `id` de etapa, passo, projeto ou post. Para trocar um material, crie um item com `id` novo.
- Não apague nem reaproveite chaves antigas (`treino:`, `pronto:<etapa>/x0`, `txt:<etapa>/explica`). Elas continuam guardadas, e `aceita` precisa recebê-las, porque estão nas cópias das pessoas.
- Item novo em "Pronto quando" de um projeto e em `D.PUBLICAR` entra no fim da lista: a marcação é salva pela posição.
- Não mude a data `REGRA` em `js/estado.js`: ela evita que passo novo reabra a etapa de quem já tinha terminado.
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
node testes/regras.mjs
node testes/navegador.mjs 360 820 1280
node testes/caminhos.mjs
node testes/voltar.mjs
node testes/conta.mjs
```

Os quatro últimos precisam do Playwright. Além deles, no navegador (`python3 -m http.server`), confira também:

- larguras de 360, 700, 1081 e 1400 px, sem rolagem lateral, nos temas claro e escuro;
- marcar um passo, recarregar e ver que continua marcado;
- os oito desafios (`#experimente`) até o resultado, e a comparação (`#c-seg-qa`), também em 360 px;
- "Priorizar português", projeto pronto só com link, post com `[ ]` não pode ser marcado como publicado;
- console sem erros.

Diga o que testou e o que não testou.

## Trabalho com mais de um agente

- Comece com `git pull`. Trabalhe em um branch próprio e proponha a mudança por pull request.
- Um agente por vez em `js/app.js` e `css/app.css`.
- O repositório é público: nenhuma chave, senha ou dado pessoal em arquivos ou commits. A única exceção é a chave publishable do Supabase, em `dados/conta.js`, que é feita para ser pública.

## O que falta

- [ ] Terminar de ligar as contas no painel do Supabase: GitHub e, para o cadastro por e-mail, SMTP próprio (a lista está em `docs/CONTAS.md`). Antes de divulgar, decidir idade mínima e canal para pedidos sobre dados.
- [ ] Testar o tutor respondendo dentro do claude.ai na versão atual.
- [ ] Aprofundar, com contagem de vagas: back-end, front-end, QA e IA. Suporte e análise de dados estão feitos.
- [ ] Abrir e conferir o conteúdo dos 142 materiais com conferência pendente, a começar pelos obrigatórios. A lista está no painel editorial.
- [ ] Achar indicação de terceiros para os materiais que ainda não têm, a começar pelos obrigatórios.
- [ ] Repetir a conferência dos links de tempos em tempos. A última lista pendente foi conferida em 24/12/2026. A O'Reilly bloqueia acesso automático: confira os livros dela no navegador.
