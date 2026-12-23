:::plano
2 | Aulas daqui
4 | Leitura
4 | Praticar com pessoas

:::aula Pedir ajuda e dar notícia ruim | 20
Quanto mais a IA escreve código, mais o trabalho humano vira entender pessoas e combinar coisas.

## Pedir ajuda bem

> Estou tentando **[objetivo]**. Esperava **[X]**, aconteceu **[Y]**. Já tentei **[A e B]**. Minha hipótese é **[Z]**. Você tem 10 minutos?

Compare com "não está funcionando, pode me ajudar?". A primeira versão respeita o tempo do outro. Muitas vezes, escrevê-la já resolve.

**Quando pedir?** Travou por 30 a 60 minutos sem progresso, peça. Sofrer dois dias em silêncio não é dedicação, é risco para o time.

## Notícia ruim

Atraso contado cedo é ajuste. Contado no dia é crise. Molde:

> A entrega de sexta vai atrasar para terça. O motivo é [ ]. Dá para entregar na sexta a parte [ ], que já resolve [ ]. Prefere assim?

Fato, novo prazo, motivo curto, opção. Sem drama e sem desculpa longa.

:::quiz
? Você percebe na quarta que não vai entregar na sexta. Quando avisar?
+ Na quarta, com nova data e uma opção parcial
- Na sexta, para tentar recuperar
- Depois de terminar
! Cedo, o time ainda pode reorganizar. Tarde, só pode se frustrar.
:::
:::cartas
Molde para pedir ajuda :: Objetivo, o que esperava, o que aconteceu, o que já tentei e minha hipótese.
Molde para dar notícia ruim :: Fato, novo prazo, motivo curto e uma opção.
:::

:::aula Explicar para quem não é técnico | 20
Seu chefe não quer saber o que é embedding. Quer saber se resolve, quanto custa e o que pode dar errado.

## Comece pela conclusão

| Do jeito técnico | Do jeito útil |
|---|---|
| "O recall@5 subiu para 0,91 com reranker" | "Agora ele acha o documento certo em 9 de cada 10 perguntas. Antes eram 6." |
| "Há risco de alucinação" | "Cerca de 1 em 20 respostas pode estar errada. Por isso mostramos a fonte e deixamos preços de fora." |

## Falar de incerteza

IA erra, e quem não é da área espera que ela seja perfeita como uma calculadora. Alinhe **antes**: quantos erros são aceitáveis, quais são inaceitáveis e o que acontece quando ocorrem.

## Receber crítica em revisão

1. Leia, respire, suponha boa intenção.
2. Pergunte se não entendeu.
3. Se discorda, explique com um motivo técnico, uma vez.
4. Agradeça e siga.

O código é revisado, não você. Quem mais cresce é quem recebe mais revisão.

:::quiz
? O diretor pergunta: "o sistema é confiável?". Qual a melhor resposta?
- "Sim, usamos o melhor modelo"
- "O F1 é 0,93"
+ "Acerta 19 de cada 20. Os erros são quase todos em prazos, e nesses casos chamamos uma pessoa"
! Número compreensível, onde falha e o que acontece quando falha.
:::
:::cartas
Como apresentar um resultado para quem não é técnico? :: Conclusão primeiro, número em linguagem comum, onde falha e o que acontece quando falha.
:::

:::recursos
livro | Comunicação Não Violenta | Marshall Rosenberg, Ágora | pt | pago | https://www.cnvc.org/ | Observação, sentimento, necessidade, pedido. Muda conversas difíceis. O link é do centro criado pelo autor.
leitura | How to ask good questions | Julia Evans | en | grátis | https://jvns.ca/blog/good-questions/ | O melhor texto curto sobre perguntar em tecnologia.
leitura | Code Review Developer Guide | Google | en | grátis | https://google.github.io/eng-practices/review/ | Como dar e receber revisão em um time grande.

:::projeto explicar | Explique para três públicos | essencial | 4
**O que é.** Apresente o mesmo projeto em 3 minutos para uma pessoa da sua família, um colega de curso e alguém da área.

**Pronto quando**
- Você gravou, com permissão, e ouviu as três versões.
- Cada pessoa repetiu com suas palavras o que entendeu.
- Você ajustou o README com base no que confundiu.

:::post ajuda | Ensinar: como pedir ajuda
"Não está funcionando, alguém ajuda?"

Eu escrevia assim. Quase ninguém respondia.

Agora uso 5 linhas:
O que quero fazer
O que esperava
O que aconteceu
O que já tentei
Minha hipótese

Metade das vezes eu resolvo antes de enviar. Na outra metade, respondem rápido.
