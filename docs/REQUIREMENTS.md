# Requisitos

Situação em 24/12/2026.

- **feito**: funciona e há como conferir.
- **parcial**: existe, mas falta parte do critério.
- **em construção**: sendo feito agora. Só vira feito depois que `qualidade` conferir.
- **plano**: não existe.

Quem muda uma situação para feito diz no pull request como testou. `T` quer dizer `node testes/verifica.mjs`; `N` quer dizer teste no navegador.

## Descobrir e começar

| Id | Requisito | Critério de aceitação | Como testar | Situação |
|---|---|---|---|---|
| D1 | Escolher uma área | 20 áreas, com o dia a dia, com quem combina, entrada e fonte do salário, ou aviso de que não há dado | T, e N: abrir três áreas | feito |
| D2 | Ajuda para escolher e comparar | As perguntas sugerem áreas que existem; duas áreas aparecem lado a lado | T, e N: responder e comparar | feito |
| D3 | Perfil da carreira | Tarefas, níveis, evidências, limite do que a Alar valida e fontes com data | Abrir as fontes de três carreiras | em construção |
| D4 | Experimentar antes de escolher | Uma prova de até 30 minutos, sem instalar nada | Fazer uma do começo ao fim | em construção |
| D5 | Diagnóstico | Quem demonstra domínio pode pular a etapa, vê por quê e pode desfazer | N: um perfil iniciante e um experiente | em construção |

## Aprender

| Id | Requisito | Critério de aceitação | Como testar | Situação |
|---|---|---|---|---|
| A1 | Trilha curta | Até 330 horas por trilha e até 75 por nível | T | feito |
| A2 | Próximo passo | A tela inicial mostra uma ação principal: estudar, construir, contar ou explicar | N: concluir cada tipo de ação | feito |
| A3 | Português primeiro | Com a opção ligada, a alternativa em português assume o lugar do passo | N: ligar e desligar | feito |
| A4 | Concluir é mostrar que aprendeu | Etapa só conclui com passos, projetos, critérios e explicação | N: tentar concluir sem explicar | feito |
| A5 | Revisão em 7 e 30 dias | A pergunta volta na data, e a semana perdida não acumula | N: progresso importado com data antiga | feito |
| A6 | Motor de competências | Material visto não muda o nível; cada nível mostra a evidência que o sustenta; o nível 4 pede revisão de outra pessoa | N: marcar todos os cursos e conferir que nada subiu | em construção |
| A7 | Treino com retorno | Cada alternativa tem explicação; o erro aponta o assunto exato e um reforço de minutos | N: errar duas perguntas do mesmo assunto | em construção |
| A8 | Trocar de área sem perder nada | As etapas em comum continuam feitas | N: concluir uma etapa e trocar | feito |

## Material

| Id | Requisito | Critério de aceitação | Como testar | Situação |
|---|---|---|---|---|
| M1 | Cada item diz o que fazer e por que está ali | Autor, idioma, custo, horas e motivo preenchidos | T | feito |
| M2 | Ficha do material | Obstáculos, o que cobre, o que falta, licença e data real de conferência | Abrir dez fichas e comparar com a fonte | em construção |
| M3 | Conferência automática de links | Toda segunda; site que bloqueia robô nunca conta como quebrado; o conteúdo não muda sozinho | `node ferramentas/links.mjs`, e acionar o fluxo Links no GitHub | parcial: a ferramenta roda; o fluxo ainda não rodou no GitHub |
| M4 | Avisar de um material com problema | A pessoa abre um formulário já com a chave do item | N: usar o botão e conferir o campo `chave` | em construção: o formulário está pronto |
| M5 | Painel editorial | Mostra o que está vencido, sem ficha ou com link em dúvida, só para consulta | N: comparar três itens com os arquivos | em construção |

## Construir e mostrar

| Id | Requisito | Critério de aceitação | Como testar | Situação |
|---|---|---|---|---|
| P1 | Página de projeto | O que é, passos e critérios de pronto | T | feito |
| P2 | Cenário e rubrica | Alguém com um problema, requisitos que dão para conferir, o que fica de fora, decisões e rubrica com três níveis | Ler cinco projetos de áreas diferentes | em construção |
| P3 | Estados do projeto | Fazendo, implementado, em revisão, apresentável e arquivado; progresso antigo continua valendo | N: importar um progresso anterior à mudança | em construção |
| P4 | Portfólio | Reúne projetos, links, competências e estado; a pessoa escolhe o que copiar ou publicar | N: com zero, um e três projetos | em construção |
| P5 | Ideias de post | Só aparecem quando há o que contar; publicar é opcional; `[ ]` impede marcar como publicado | T e N | feito |

## Trabalho

| Id | Requisito | Critério de aceitação | Como testar | Situação |
|---|---|---|---|---|
| V1 | Plano até a vaga | Recalcula a partir de hoje, com a data e as horas da pessoa | N: mudar a data e pular uma semana | feito |
| V2 | Comparar com uma vaga | Mostra demonstrado, parcial e sem evidência, com o próximo passo; não prevê aprovação; o texto da vaga não sai do aparelho | N: colar três anúncios e olhar a aba de rede | em construção |
| V3 | Treino de entrevista | Perguntas por competência, área e comportamento, com o que uma boa resposta traz; funciona sem IA | N: sem o tutor | em construção |

## Confiança

| Id | Requisito | Critério de aceitação | Como testar | Situação |
|---|---|---|---|---|
| C1 | Progresso com a pessoa | Sem conta no site público; dá para copiar e levar a outro navegador | N: exportar, limpar e importar | feito |
| C2 | Nenhum pedido a terceiros sem ação da pessoa | Ao abrir o site, só há pedidos ao próprio endereço | N: aba de rede com o cache limpo | parcial: a fonte vem do Google Fonts, que recebe o IP de quem abre |
| C3 | Página de confiança | Diz o que é guardado, onde, como apagar, como os materiais são escolhidos e os limites | N: fazer o que ela diz e conferir | em construção |
| C4 | Tutor opcional | Tudo funciona sem ele; no site público, a pergunta e o contexto só vão ao Claude quando a pessoa clica | N: percorrer a trilha sem abrir o tutor e olhar a aba de rede | feito |
| C5 | Acessibilidade WCAG 2.2, nível AA | Teclado, foco, contraste, leitor de tela, zoom de 200% e 360 px sem rolagem lateral | Roteiro manual em celular e computador | parcial: há cuidado no código, mas nenhuma auditoria registrada |
| C6 | Testes a cada mudança | O teste de dados roda em push e pull request | Ver a aba Actions | parcial: o fluxo foi criado e ainda não rodou no GitHub |
| C7 | Testes com estudantes | De 5 a 8 pessoas seguem o [roteiro](PILOTO.md) | Resumo sem dado pessoal | plano |
| C8 | Conta e servidor | Só com os sinais de [`ARCHITECTURE.md`](ARCHITECTURE.md) | | plano |
