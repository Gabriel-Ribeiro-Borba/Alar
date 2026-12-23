:::plano
2 | Aulas daqui
4 | Leitura
6 | Entrevistas com usuários

:::aula Descobrir o problema certo | 20
Construir ficou barato. Construir **a coisa errada** ficou mais rápido também. Quem sabe escolher o problema ganhou valor.

## O pedido quase nunca é o problema

> "Queremos um chatbot com IA."

Pergunte até chegar ao fato:

1. O que acontece hoje, passo a passo?
2. Quem faz, quantas vezes por semana, quanto tempo leva?
3. Onde dá errado? Quanto custa quando dá?
4. O que já tentaram?
5. Como saberíamos, em três meses, que funcionou?

No fim da conversa, o "chatbot" pode virar uma busca melhor, um formulário ou um e-mail automático.

## Precisa de IA?

| Sinal | Caminho |
|---|---|
| Regras claras e estáveis | Código comum |
| Número a partir de tabela histórica | Machine learning clássico |
| Texto livre, muita variação, erro tolerável | LLM |
| Erro inaceitável e sem conferência | Não automatize a decisão. Apoie a pessoa |

Dizer "isso não precisa de IA" com argumento constrói mais confiança que qualquer demonstração.

:::quiz
? Um cliente pede um agente para calcular comissões com regras fixas. O que propor?
+ Código comum com testes, porque as regras são claras e o erro custa caro
- Um agente com várias ferramentas
- Fine-tuning com comissões antigas
! LLM em cálculo determinístico acrescenta custo e risco, sem ganho.
:::
:::cartas
Cinco perguntas para chegar ao problema real :: O que acontece hoje? Quem e com que frequência? Onde falha e quanto custa? O que já tentaram? Como saber que funcionou?
Quando usar LLM e não código comum? :: Texto livre, muita variação e erro tolerável ou conferível.
:::

:::aula Estimar, recortar e mostrar valor | 20
## Estimar sob incerteza

Sistemas de IA têm uma parte previsível (API, tela, banco) e outra imprevisível (chegar à qualidade desejada). Separe as duas:

> "A integração leva duas semanas. Para a qualidade, proponho uma semana de teste com 50 casos. Ao final digo se 90% é alcançável e quanto custa chegar lá."

Isso é uma **investigação com prazo**. Protege você e o cliente.

## A armadilha dos 80%

Uma demonstração que funciona em 80% dos casos sai em um dia. Ir de 80% para 95% pode levar meses. Avise no **dia da demonstração**, quando todos estão animados.

## A conta de valor

`horas economizadas por mês × custo da hora − custo do sistema`

Uma equipe gasta 40 horas por mês lendo editais. A hora custa R$ 50. O sistema corta 70% e custa R$ 300: `40 × 0,7 × 50 − 300 = R$ 1.100` por mês. Coloque isso no README e na entrevista.

:::quiz
? Sua demonstração acertou 8 de 10 e o cliente quer lançar na semana que vem. O que dizer?
- "Vamos lançar"
+ "Está em 80%. Proponho uma semana de avaliação para saber quanto falta e que erros aceitamos"
- "É impossível"
! Transparência com um próximo passo concreto.
:::
:::cartas
O que é a armadilha dos 80%? :: A demonstração sai em um dia, e o caminho de 80% a 95% leva a maior parte do tempo.
Como calcular o valor de uma automação? :: Horas economizadas × custo da hora − custo do sistema.
:::

:::recursos
livro | Inspirado | Marty Cagan, Alta Books | pt | pago | https://www.svpg.com/books/inspired-how-to-create-tech-products-customers-love-2nd-edition/ | Como times de produto descobrem o que construir. O link é da edição original.
livro | The Mom Test | Rob Fitzpatrick | en | pago | https://www.momtestbook.com/ | Como conversar com usuários sem ouvir elogio vazio.
leitura | People + AI Guidebook | Google PAIR | en | grátis | https://pair.withgoogle.com/guidebook/ | Desenho de produtos com IA: expectativa, erro e controle.

:::projeto descoberta | Cinco conversas e uma recomendação | essencial | 6
**O que é.** Entreviste cinco pessoas com a mesma profissão sobre uma tarefa repetitiva e escreva uma recomendação de uma página.

**Pronto quando**
- As anotações trazem falas literais, com nomes trocados.
- A recomendação diz o que construir, o que **não** construir e a conta de valor.
- Pelo menos uma alternativa sem IA foi considerada a sério.

:::post nao-ia | Opinião: a resposta não era IA
Conversei com [5] pessoas que [profissão] para achar um problema de IA.

A maior dor delas se resolvia com [planilha, formulário, lembrete].

Sem modelo, sem agente.

Aprendi a perguntar "como você fez isso da última vez?" antes de pensar em tecnologia.
