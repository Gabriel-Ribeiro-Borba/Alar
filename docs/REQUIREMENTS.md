# Requisitos

Situação em 24/12/2026.

- **feito**: funciona e há como conferir.
- **parcial**: existe, mas falta parte do critério.
- **plano**: não existe.

Quem muda uma situação para feito diz no pull request como testou. `T` quer dizer `node testes/verifica.mjs`; `R`, `node testes/regras.mjs`; `N` quer dizer teste no navegador, em parte coberto por `node testes/navegador.mjs`.

## Descobrir e começar

| Id | Requisito | Critério de aceitação | Como testar | Situação |
|---|---|---|---|---|
| D1 | Escolher uma área | 20 áreas, com o dia a dia, com quem combina, entrada e fonte do salário, ou aviso de que não há dado | T, e N: abrir três áreas | feito |
| D2 | Ajuda para escolher e comparar | As perguntas sugerem áreas que existem; duas áreas aparecem lado a lado | T, e N: responder e comparar | feito |
| D3 | Perfil da carreira | Tarefas, níveis, evidências, limite do que a Alar valida e fontes com data | Abrir as fontes de três carreiras | parcial: fontes com data em todas, mas O*NET, SFIA e NICE não abriram |
| D4 | Experimentar antes de escolher | Uma prova de até 30 minutos, sem instalar nada | Fazer uma do começo ao fim | parcial: escritas para as 20 áreas, ainda não testadas com pessoas |
| D5 | Pular o que já sabe | A pessoa marca a etapa, os cursos ficam opcionais, o projeto continua, e dá para desfazer. Sem teste | R e N | feito |

## Caminho

| Id | Requisito | Critério de aceitação | Como testar | Situação |
|---|---|---|---|---|
| A1 | Trilha curta | Até 330 horas por trilha e até 75 por nível | T | feito |
| A2 | Próximo passo | A tela inicial mostra uma ação principal: estudar, construir ou contar | N: concluir cada tipo de ação | feito |
| A3 | Português primeiro | Com a opção ligada, a alternativa em português assume o lugar do passo | N: ligar e desligar | feito |
| A4 | Concluir a etapa | A etapa conclui com os cursos e os projetos essenciais marcados, sem prova | R | feito |
| A5 | O que é cada coisa | Os 71 assuntos têm explicação básica, os cursos na ordem e os projetos | T e N | feito |
| A6 | Sem ensino nem avaliação própria | Nenhuma questão, nota ou nível de conhecimento no site; o progresso de versões antigas continua guardado | T e R | feito |
| A8 | Trocar de área sem perder nada | As etapas em comum continuam feitas | N: concluir uma etapa e trocar | feito |

## Material

| Id | Requisito | Critério de aceitação | Como testar | Situação |
|---|---|---|---|---|
| M1 | Cada item diz o que fazer e por que está ali | Autor, idioma, custo, horas e motivo preenchidos | T | feito |
| M2 | Ficha do material | Obstáculos, o que cobre, o que falta, licença e data real de conferência | Abrir dez fichas e comparar com a fonte | parcial: 123 de 265 com o conteúdo conferido. Nos outros 142, quase sempre só o link, o título e o autor foram vistos. A tela mostra a situação de cada um |
| M3 | Conferência automática de links | Toda segunda; site que bloqueia robô nunca conta como quebrado; o conteúdo não muda sozinho | `node ferramentas/links.mjs`, e acionar o fluxo Links no GitHub | parcial: a ferramenta roda; o fluxo ainda não rodou no GitHub |
| M4 | Avisar de um material com problema | A pessoa abre um formulário já com a chave do item | N: usar o botão e conferir o campo `chave` | feito |
| M5 | Painel editorial | Mostra o que está vencido, sem ficha ou com link em dúvida, só para consulta | N: comparar três itens com os arquivos | feito |

## Construir e mostrar

| Id | Requisito | Critério de aceitação | Como testar | Situação |
|---|---|---|---|---|
| P1 | Página de projeto | O que é, passos e critérios de pronto | T | feito |
| P2 | Cenário e destaque | Alguém com um problema, requisitos que dão para conferir, o que fica de fora, decisões e o que faz o projeto chamar atenção | T e N | feito |
| P3 | Estados do projeto | Em construção, pronto, falta acabamento, pronto para mostrar e arquivado; progresso antigo continua valendo | R: importar um progresso anterior à mudança | feito |
| P4 | Portfólio | Reúne projetos, links, assuntos e estado; a pessoa escolhe o que copiar ou publicar | N: com zero, um e três projetos | feito |
| P5 | Ideias de post | Só aparecem quando há o que contar; publicar é opcional; `[ ]` impede marcar como publicado | T e N | feito |

## Trabalho

| Id | Requisito | Critério de aceitação | Como testar | Situação |
|---|---|---|---|---|
| V1 | Plano até a vaga | Recalcula a partir de hoje, com a data e as horas da pessoa | N: mudar a data e pular uma semana | feito |
| V2 | Comparar com uma vaga | Mostra cada termo no trecho em que aparece, separa requisito de desejável e diz onde há projeto; não dá nota nem prevê aprovação; o texto da vaga não sai do aparelho | N: colar três anúncios e olhar a aba de rede | feito: conferido com 25 anúncios reais de análise de dados, que não entram no repositório. Falta conferir com outras áreas |
| V3 | Ensaio de entrevista | Perguntas por assunto, área e comportamento, com o que uma boa resposta costuma trazer; sem nota; funciona sem IA | N: sem o tutor | feito |

## Confiança

| Id | Requisito | Critério de aceitação | Como testar | Situação |
|---|---|---|---|---|
| C1 | Progresso com a pessoa | Conta opcional; dá para copiar e levar a outro navegador | N: exportar, limpar e importar | feito |
| C2 | Nenhum pedido a terceiros sem ação da pessoa | Ao abrir o site, só há pedidos ao próprio endereço | N: aba de rede com o cache limpo | feito |
| C3 | Página de confiança | Diz o que é guardado, onde, como apagar, como os materiais são escolhidos e os limites | N: fazer o que ela diz e conferir | feito |
| C4 | Tutor opcional | Tudo funciona sem ele; no site público, a pergunta e o contexto só vão ao Claude quando a pessoa clica | N: percorrer a trilha sem abrir o tutor e olhar a aba de rede | feito |
| C5 | Acessibilidade WCAG 2.2, nível AA | Teclado, foco, contraste, leitor de tela, zoom de 200% e 360 px sem rolagem lateral | Roteiro manual em celular e computador | parcial: conferida por ferramenta e teclado em 24/12/2026, falta leitor de tela com pessoa que usa |
| C6 | Testes a cada mudança | O teste de dados roda em push e pull request | Ver a aba Actions | feito |
| C8 | Conta opcional | Criar, confirmar, entrar, sair, recuperar e excluir; o progresso de duas pessoas não se mistura; tudo funciona sem conta | `node testes/conta.mjs` e `testes/banco.sql` | parcial: o banco está no ar; faltam o endereço do site e o servidor de e-mail ([`CONTAS.md`](CONTAS.md)) |
