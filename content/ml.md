:::plano
6 | Aulas e laboratório daqui
19 | Curso intensivo do Google
20 | Projeto com dados reais

:::aula Aprender com exemplos | 25
Todo modelo supervisionado segue a mesma receita:

1. Você tem **exemplos** com entradas (*features*) e a resposta certa (*rótulo*).
2. O modelo faz um **palpite**.
3. Uma função mede o **erro** (*loss*).
4. O modelo ajusta seus números internos para errar um pouco menos.
5. Repete.

Se a resposta é um número (preço), é **regressão**. Se é uma categoria (spam ou não), é **classificação**.

O passo 4 tem um nome: **descida do gradiente**. Imagine descer uma montanha na neblina: você sente a inclinação sob os pés e dá um passo para baixo. O tamanho do passo é a **taxa de aprendizado**. Experimente:

:::fig gradiente

Passo pequeno demais demora. Passo grande demais pula o vale e pode até subir. A mesma ideia treina desde uma reta até um LLM.

:::codigo Treinar uma reta na mão
# Modelo: palpite = w * x. Ache o melhor w com descida do gradiente.
xs = [1, 2, 3, 4]
ys = [3, 6, 9, 12]     # a verdade é w = 3

def treinar(xs, ys, taxa=0.01, passos=500):
    w = 0.0
    for _ in range(passos):
        # gradiente do erro quadrático médio em relação a w:
        # média de 2 * (w*x - y) * x
        grad = 0
        # ajuste w na direção CONTRÁRIA ao gradiente
    return w

print(treinar(xs, ys))
---teste---
assert abs(treinar(xs, ys) - 3) < 0.01, "w deveria chegar perto de 3"
assert abs(treinar([1, 2], [-2, -4]) + 2) < 0.01, "Também precisa aprender valores negativos"
---solucao---
xs = [1, 2, 3, 4]
ys = [3, 6, 9, 12]

def treinar(xs, ys, taxa=0.01, passos=500):
    w = 0.0
    for _ in range(passos):
        grad = sum(2 * (w * x - y) * x for x, y in zip(xs, ys)) / len(xs)
        w = w - taxa * grad
    return w

print(treinar(xs, ys))
:::

:::quiz
? O erro do seu modelo aumenta a cada passo do treino. Causa mais provável?
- Taxa de aprendizado pequena demais
+ Taxa de aprendizado grande demais
- Dados demais
! Os passos estão passando por cima do vale e subindo do outro lado.
:::
:::cartas
O que é loss? :: A medida do erro do modelo. Treinar é diminuir esse número.
O que é taxa de aprendizado? :: O tamanho do passo na descida do gradiente. Grande demais diverge, pequena demais demora.
:::

:::aula Treino, teste e a arte de não se enganar | 30
Um aluno que decorou as respostas da lista tira 10 na lista e 3 na prova. Modelos fazem o mesmo. Decorar em vez de aprender chama-se **overfitting**.

Por isso separamos os dados **antes** de tudo:

- **Treino:** o modelo aprende com eles.
- **Validação:** você compara versões e faz escolhas.
- **Teste:** usado uma vez, no fim, para estimar o desempenho real.

Se você ajusta o modelo olhando para o teste, o teste vira treino e o número final perde o valor.

```python
from sklearn.model_selection import train_test_split
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
```

## Vazamento: o erro mais comum e mais caro

**Vazamento de dados** é quando o modelo recebe, no treino, uma informação que não teria na vida real. Exemplo: prever se o cliente vai cancelar usando a coluna `data_do_cancelamento`. Resultado maravilhoso, modelo inútil.

> **Desconfie de 99%.** Quando um resultado parece bom demais, procure vazamento antes de comemorar.

## Sempre comece com uma referência boba

Antes de qualquer modelo, meça o palpite mais simples: sempre responder a classe mais comum. Se 95% dos e-mails não são spam, "nunca é spam" acerta 95%. Seu modelo de 95% não aprendeu nada.

:::codigo O modelo bobo
from collections import Counter
# baseline(treino, teste): preveja sempre a classe mais comum do TREINO
# e devolva a proporção de acertos no TESTE.

def baseline(treino, teste):
    return 0

print(baseline(["ok"]*95 + ["spam"]*5, ["ok"]*9 + ["spam"]))
---teste---
assert baseline(["ok"]*95 + ["spam"]*5, ["ok"]*9 + ["spam"]) == 0.9
assert baseline(["a","a","b"], ["b","b"]) == 0, "Use a classe do treino, não a do teste"
---solucao---
from collections import Counter

def baseline(treino, teste):
    comum = Counter(treino).most_common(1)[0][0]
    return sum(1 for y in teste if y == comum) / len(teste)

print(baseline(["ok"]*95 + ["spam"]*5, ["ok"]*9 + ["spam"]))
:::

:::quiz
? Seu modelo tem 99% no treino e 71% no teste. O que aconteceu?
+ Overfitting: ele decorou o treino
- Vazamento de dados
- Está ótimo
! Com vazamento, o teste também costuma ficar alto. Aqui a diferença entre os dois denuncia que ele decorou.
? Você testou 30 configurações e escolheu a melhor pelo conjunto de teste. Qual o problema?
- Nenhum
+ O resultado do teste ficou otimista, porque você escolheu olhando para ele
- Deveria ter testado 100
! Escolhas se fazem na validação. O teste serve para uma medida final honesta.
:::
:::cartas
O que é overfitting? :: O modelo decora o treino e vai mal em dados novos.
O que é vazamento de dados? :: Usar no treino uma informação que não existiria no momento real da previsão.
Por que ter uma referência boba (baseline)? :: Para saber se o modelo aprendeu algo além de repetir a classe mais comum.
:::

:::aula Precisão, recall e o custo de errar | 30
Um exame detecta uma doença que atinge 1 em cada 100 pessoas. "Ninguém está doente" acerta 99%, e é inútil. Precisamos olhar **os tipos de erro**:

| | Modelo disse sim | Modelo disse não |
|---|---|---|
| Era sim | Verdadeiro positivo | Falso negativo (deixou passar) |
| Era não | Falso positivo (alarme falso) | Verdadeiro negativo |

- **Precisão:** dos que o modelo marcou, quantos eram mesmo? `VP / (VP + FP)`
- **Recall:** dos que existiam, quantos ele achou? `VP / (VP + FN)`
- **F1:** um equilíbrio entre os dois.

Mova o limite de decisão e veja um subir enquanto o outro desce:

:::fig limiar

## Qual escolher?

Pergunte **qual erro custa mais**.

- Triagem de câncer: deixar passar é pior. Priorize recall.
- Bloquear conta por fraude: acusar inocente é pior. Priorize precisão.

Quem decide isso é o negócio. Seu papel é mostrar a troca com clareza.

Você vai reencontrar esses dois números em RAG: a busca trouxe os documentos certos (recall)? Trouxe lixo junto (precisão)?

:::codigo Calcule as métricas
# Devolva (precisao, recall). Quando o divisor for zero, use 0.

def metricas(real, previsto):
    vp = fp = fn = 0
    return 0, 0

real     = [1, 1, 1, 0, 0, 0, 0, 1]
previsto = [1, 1, 0, 1, 0, 0, 0, 0]
print(metricas(real, previsto))
---teste---
p, r = metricas([1,1,1,0,0,0,0,1], [1,1,0,1,0,0,0,0])
assert abs(p - 2/3) < 1e-9 and r == 0.5, f"Veio {p}, {r}"
assert metricas([0,0], [0,0]) == (0, 0), "Cuidado com a divisão por zero"
---solucao---
def metricas(real, previsto):
    vp = sum(1 for r, p in zip(real, previsto) if r == 1 and p == 1)
    fp = sum(1 for r, p in zip(real, previsto) if r == 0 and p == 1)
    fn = sum(1 for r, p in zip(real, previsto) if r == 1 and p == 0)
    precisao = vp / (vp + fp) if vp + fp else 0
    recall = vp / (vp + fn) if vp + fn else 0
    return precisao, recall

real     = [1, 1, 1, 0, 0, 0, 0, 1]
previsto = [1, 1, 0, 1, 0, 0, 0, 0]
print(metricas(real, previsto))
:::

:::quiz
? Um filtro manda e-mails importantes para o spam. Qual métrica está baixa?
+ Precisão: ele marca como spam o que não era
- Recall
- Acurácia do treino
! Falso positivo derruba a precisão.
:::
:::cartas
Precisão em uma frase :: Dos que o modelo marcou, quantos eram mesmo.
Recall em uma frase :: Dos que existiam, quantos o modelo encontrou.
Como escolher entre precisão e recall? :: Perguntando qual erro custa mais: alarme falso ou deixar passar.
:::

:::aula Seu primeiro modelo com scikit-learn | 25
Com a teoria no lugar, a prática cabe em poucas linhas. O scikit-learn usa sempre o mesmo padrão: `fit` treina, `predict` prevê.

```python
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline

modelo = make_pipeline(TfidfVectorizer(), LogisticRegression())
modelo.fit(textos_treino, rotulos_treino)
modelo.predict(["meu boleto não chegou"])
```

- `TfidfVectorizer` transforma texto em números, dando peso maior a palavras raras.
- `LogisticRegression` aprende um peso para cada palavra.
- `make_pipeline` junta as etapas e **evita vazamento**, porque o vocabulário é aprendido só com o treino.

Treina em milissegundos, custa zero por previsão e roda em qualquer lugar. Antes de usar um LLM para classificar texto, compare com isto. Muitas vezes a diferença não paga a conta.

:::codigo Classificador de chamados
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline

textos = ["meu boleto venceu", "segunda via do boleto", "cobrança errada na fatura",
          "o app não abre", "erro ao abrir o app", "tela travada no app"]
areas  = ["financeiro", "financeiro", "financeiro", "técnico", "técnico", "técnico"]

# Monte e treine o pipeline em "modelo"
modelo = None

---teste---
assert modelo is not None, "Crie o pipeline com make_pipeline e chame fit"
assert list(modelo.predict(["boleto errado", "o app travou"])) == ["financeiro", "técnico"]
---solucao---
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.pipeline import make_pipeline

textos = ["meu boleto venceu", "segunda via do boleto", "cobrança errada na fatura",
          "o app não abre", "erro ao abrir o app", "tela travada no app"]
areas  = ["financeiro", "financeiro", "financeiro", "técnico", "técnico", "técnico"]

modelo = make_pipeline(TfidfVectorizer(), LogisticRegression())
modelo.fit(textos, areas)
print(modelo.predict(["não consigo pagar o boleto"]))
:::

:::quiz
? Uma empresa classifica 2 milhões de mensagens por dia em 5 categorias. O que testar primeiro?
- O maior LLM disponível
+ Um modelo simples de texto, comparado depois com um LLM no mesmo conjunto de teste
- Regras escritas à mão para sempre
! Nesse volume, custo e velocidade pesam. Só pague por um LLM se a medição mostrar ganho.
:::
:::cartas
O que fit e predict fazem? :: fit treina com exemplos. predict usa o modelo treinado em dados novos.
Por que usar pipeline no scikit-learn? :: Junta as etapas e evita vazamento, porque tudo é aprendido só com o treino.
:::

:::recursos
curso | Curso intensivo de machine learning | Google | pt | grátis | https://developers.google.com/machine-learning/crash-course?hl=pt-br | Em português, com simulações interativas. É o curso principal deste módulo.
video | StatQuest | Josh Starmer | en | grátis | https://www.youtube.com/@statquest | Estatística e ML desenhados, com muita calma. Procure o tema em que travar.
curso | Kaggle Learn: Intro to Machine Learning | Kaggle | en | grátis | https://www.kaggle.com/learn/intro-to-machine-learning | Prática rápida com correção automática.
livro | Mãos à Obra: Aprendizado de Máquina, 3ª edição | Aurélien Géron, Alta Books | pt | pago | https://altabooks.com.br/wp-content/uploads/2025/09/AMOSTRA_MaosAObraAprendizadoDeMaquinaComScikit-LearnKerasTensorFlow.pdf | Leia os capítulos 1 a 4. O link abre a amostra oficial.
leitura | Regras de machine learning | Google | pt | grátis | https://developers.google.com/machine-learning/rules-of-ml?hl=pt-br | A regra número 1: não tenha medo de lançar sem machine learning.

:::projeto classificador | Classificador que se explica | essencial | 14
**O que é.** Treine um modelo para um problema brasileiro com texto ou tabela: reclamações de consumidores, notícias, evasão escolar, atraso de voos (ANAC).

**Passos**
1. Defina o custo de cada erro com uma frase de negócio.
2. Meça a referência boba.
3. Treine um modelo simples e compare.
4. Leia **50 erros** um por um e agrupe por causa.
5. Melhore só o que a leitura mostrou e meça de novo.

**Pronto quando**
- O README abre com uma tabela: referência, modelo, precisão, recall.
- Há uma seção "Onde ele erra", com exemplos reais.
- O conjunto de teste foi usado uma única vez.

**Por que se destaca.** A leitura de erros é o mesmo hábito que você vai usar em evals de LLM.

:::projeto kaggle | Uma competição para aprender | extra | 8
**O que é.** Entre na competição Titanic ou House Prices e documente a evolução da nota.

**Pronto quando**
- Um gráfico mostra a pontuação a cada ideia testada.
- Você registra ideias que **não** funcionaram.

Projetos de Titanic são comuns em portfólio. Use para aprender e fixe outro no perfil.

:::post acuracia | Ensinar: 99% de acerto, inútil
Criei um modelo com 99% de acerto. Ele é inútil.

A doença atinge 1 em cada 100 pessoas. Meu modelo diz "ninguém está doente". Acerta 99%.

E deixa passar todos os doentes.

Por isso existem duas perguntas melhores:
Precisão: dos que marquei, quantos eram?
Recall: dos que existiam, quantos achei?

Qual importa mais? Depende de qual erro custa mais caro.

:::post erros | Mostrar: li 50 erros do meu modelo
Li 50 erros do meu modelo, um por um. Foi a melhor hora do projeto.

[X] deles tinham a mesma causa: [ ].

Corrigi só isso. A precisão foi de [ ] para [ ].

Trocar de algoritmo tinha rendido quase nada. Olhar os dados resolveu.

Projeto completo nos comentários.
