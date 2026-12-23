:::plano
6 | Aulas e laboratório daqui
24 | Karpathy: micrograd e GPT do zero
15 | Projeto com PyTorch

:::aula Um neurônio, muitas camadas | 30
Um neurônio artificial faz três coisas: multiplica cada entrada por um **peso**, soma tudo com um **viés** e passa o resultado por uma função que **dobra a linha**.

`saída = ativação(w1·x1 + w2·x2 + b)`

A dobra é essencial. Sem ela, mil camadas empilhadas valem por uma só, porque soma de retas é reta. Com ela, a rede desenha qualquer curva. A mais usada é a **ReLU**: negativo vira zero, positivo passa.

Uma **camada** são vários neurônios olhando para as mesmas entradas. Uma **rede** são camadas em sequência. Cada uma transforma os números em algo mais útil para a próxima.

## Como ela aprende

1. **Ida** (*forward*): calcula o palpite.
2. **Erro:** compara com a resposta.
3. **Volta** (*backpropagation*): descobre quanto cada peso contribuiu para o erro, do fim para o começo.
4. **Passo:** ajusta todos os pesos um pouquinho.

É a descida da montanha do módulo anterior, com milhões ou bilhões de dimensões.

:::codigo Uma camada com NumPy
import numpy as np
# Implemente relu e a camada densa: ativação(X @ W + b)
# X: (exemplos, entradas)   W: (entradas, neurônios)   b: (neurônios,)

def relu(z):
    return z

def camada(X, W, b):
    return X

X = np.array([[1., 2.], [-1., 0.]])
W = np.array([[1., -1., 0.], [0., 1., 2.]])
b = np.array([0., 0., -1.])
print(camada(X, W, b))
---teste---
assert np.array_equal(relu(np.array([-2., 0., 3.])), [0, 0, 3])
s = camada(X, W, b)
assert s.shape == (2, 3), "2 exemplos entram, 3 neurônios: saída (2, 3)"
assert np.array_equal(s, [[1, 1, 3], [0, 1, 0]])
---solucao---
import numpy as np

def relu(z):
    return np.maximum(0, z)

def camada(X, W, b):
    return relu(X @ W + b)

X = np.array([[1., 2.], [-1., 0.]])
W = np.array([[1., -1., 0.], [0., 1., 2.]])
b = np.array([0., 0., -1.])
print(camada(X, W, b))
:::
> **Truque que salva horas:** ao trabalhar com redes, confira sempre o **formato** das matrizes. A maior parte dos erros é de dimensão. `print(x.shape)` é seu amigo.

:::quiz
? O que acontece se você remover as funções de ativação de uma rede com 50 camadas?
+ Ela passa a valer tanto quanto uma única camada linear
- Ela treina melhor
- Ela para de receber dados
! Composição de funções lineares continua linear. A dobra é o que dá poder à profundidade.
:::
:::cartas
O que um neurônio artificial calcula? :: Soma ponderada das entradas mais um viés, passada por uma função de ativação.
O que é backpropagation? :: O cálculo de quanto cada peso contribuiu para o erro, do fim da rede para o começo.
:::

:::aula Embeddings: significado vira posição | 25
Redes só entendem números. Como transformar "gato" em número sem perder o sentido?

A solução é dar a cada token um **vetor**: uma lista de centenas ou milhares de números, aprendida no treino. Tokens usados em contextos parecidos acabam em posições próximas. É um mapa em que distância quer dizer diferença de significado.

:::fig vetor

Medimos proximidade pela **similaridade de cosseno**: o quanto dois vetores apontam para o mesmo lado. Vale 1 quando apontam igual, 0 quando não têm relação.

:::codigo Similaridade de cosseno
import math
# cosseno = produto escalar / (tamanho de a * tamanho de b)

def cosseno(a, b):
    return 0

rei, rainha, banana = [0.9, 0.8, 0.1], [0.85, 0.9, 0.1], [0.1, 0.0, 0.95]
print(cosseno(rei, rainha), cosseno(rei, banana))
---teste---
assert abs(cosseno([1, 0], [1, 0]) - 1) < 1e-9
assert abs(cosseno([1, 0], [0, 1])) < 1e-9
assert abs(cosseno([1, 2], [2, 4]) - 1) < 1e-9, "O tamanho não importa, só a direção"
assert cosseno(rei, rainha) > cosseno(rei, banana)
---solucao---
import math

def cosseno(a, b):
    escalar = sum(x * y for x, y in zip(a, b))
    tamanho = lambda v: math.sqrt(sum(x * x for x in v))
    return escalar / (tamanho(a) * tamanho(b))

rei, rainha, banana = [0.9, 0.8, 0.1], [0.85, 0.9, 0.1], [0.1, 0.0, 0.95]
print(cosseno(rei, rainha), cosseno(rei, banana))
:::
Guarde essa função. Ela é o coração da busca semântica, dois módulos adiante.

:::quiz
? Por que "cachorro" e "cão" ficam próximos no espaço de embeddings?
- Porque têm letras parecidas
+ Porque aparecem em contextos parecidos nos textos de treino
- Porque alguém cadastrou os sinônimos
! O modelo nunca viu um dicionário. A proximidade vem do uso.
:::
:::cartas
O que é um embedding? :: Um vetor que representa o significado de um texto. Significados parecidos ficam próximos.
O que a similaridade de cosseno mede? :: O quanto dois vetores apontam para a mesma direção, sem importar o tamanho.
:::

:::aula Atenção: a ideia por trás dos LLMs | 35
"O **banco** estava cheio, então sentei no chão." Que banco é esse? Você sabe por causa de *sentei*. A **atenção** é o mecanismo que deixa cada token olhar para os outros e decidir quais importam.

Cada token produz três vetores:

- **Query:** o que estou procurando?
- **Key:** o que eu ofereço?
- **Value:** que informação entrego se me escolherem?

O cálculo:

1. Compare minha *query* com a *key* de cada token (produto escalar).
2. Transforme as notas em porcentagens com **softmax**.
3. Some os *values* na proporção dessas porcentagens.

O resultado é uma versão do token enriquecida pelo contexto. Um Transformer repete isso em várias "cabeças" ao mesmo tempo e em dezenas de camadas, com uma rede comum entre elas.

## Uma restrição importante

Ao gerar texto, o modelo só pode olhar **para trás**. Uma máscara zera a atenção para o futuro. Por isso ele escreve da esquerda para a direita, sem voltar para corrigir. E por isso pedir para ele raciocinar **antes** de responder ajuda: o raciocínio vira contexto para a resposta.

## Por que isso importa no seu trabalho

- Cada token olha para todos os anteriores, então o custo cresce muito com contexto longo.
- Informação perdida no meio de um contexto enorme recebe menos atenção. Contexto enxuto costuma vencer.

:::codigo Softmax e atenção
import numpy as np
# softmax(z) = exp(z) / soma(exp(z)), na última dimensão
# atencao(Q, K, V) = softmax(Q @ K.T / raiz(d)) @ V, onde d = K.shape[-1]

def softmax(z):
    return z

def atencao(Q, K, V):
    return V

Q = np.array([[1., 0.]])
K = np.array([[5., 0.], [0., 5.]])
V = np.array([[10., 0.], [0., 10.]])
print(atencao(Q, K, V).round(2))
---teste---
s = softmax(np.array([[1., 1.], [0., 100.]]))
assert np.allclose(s, [[.5, .5], [0, 1]]), "Cada linha deve somar 1: use axis=-1 e keepdims=True"
r = atencao(Q, K, V)
assert r.shape == (1, 2) and r[0, 0] > 9, "A query combina com a primeira key"
---solucao---
import numpy as np

def softmax(z):
    e = np.exp(z - z.max(axis=-1, keepdims=True))   # subtrair o máximo evita números gigantes
    return e / e.sum(axis=-1, keepdims=True)

def atencao(Q, K, V):
    d = K.shape[-1]
    return softmax(Q @ K.T / np.sqrt(d)) @ V

Q = np.array([[1., 0.]])
K = np.array([[5., 0.], [0., 5.]])
V = np.array([[10., 0.], [0., 10.]])
print(atencao(Q, K, V).round(2))
:::

:::quiz
? Na atenção, o que o softmax faz?
- Remove tokens repetidos
+ Transforma notas em pesos que somam 1
- Aumenta o vocabulário
! Cada token distribui 100% da sua atenção entre os anteriores.
? Por que pedir para o modelo raciocinar antes da resposta final costuma ajudar?
+ Porque os passos escritos viram contexto para os tokens seguintes
- Porque ele fica mais motivado
- Porque ele pode voltar e corrigir o que já escreveu
! Ele só olha para trás. Se a resposta vem primeiro, o raciocínio não pode influenciá-la.
:::
:::cartas
Query, key e value :: O que procuro, o que ofereço e a informação que entrego.
Por que contexto longo custa caro? :: Cada token olha para todos os anteriores, e o custo cresce rápido.
:::

:::aula Do pré-treino ao assistente | 25
Um LLM nasce em etapas:

1. **Pré-treino.** Ler trilhões de tokens e prever o próximo. Custa milhões e meses de máquina. O resultado completa textos, mas não conversa.
2. **Ajuste supervisionado.** Milhares de exemplos de perguntas com boas respostas ensinam o formato de assistente.
3. **Aprendizado por reforço.** O modelo recebe recompensa por respostas preferidas por pessoas ou por acertar problemas verificáveis, como matemática e código. Daí vêm os modelos de **raciocínio**, que pensam em etapas antes de responder.

Isso explica comportamentos que você vai encontrar:

- **Data de corte:** ele não sabe o que aconteceu depois do treino, a menos que receba no contexto.
- **Bajulação:** pessoas preferem respostas que concordam com elas, e isso vaza para o modelo. Não pergunte "minha ideia é boa, né?". Pergunte "quais os três maiores problemas desta ideia?".
- **Idioma:** há muito mais inglês no treino. Português funciona bem nos modelos grandes e pior nos pequenos. Meça no seu caso.

## Tokens em português custam mais

Tokenizadores são otimizados para o texto mais frequente, em geral inglês. O mesmo conteúdo em português costuma gastar mais tokens. Isso afeta preço e limite de contexto.

:::quiz
? Um modelo não sabe de uma lei aprovada no mês passado. Qual a solução mais direta?
- Treinar o modelo de novo
+ Incluir o texto da lei no contexto
- Pedir com mais educação
! Para fatos novos, contexto é mais rápido, barato e verificável que treino.
:::
:::cartas
Três etapas da criação de um LLM :: Pré-treino, ajuste supervisionado e aprendizado por reforço.
Como reduzir bajulação em uma pergunta? :: Pedir problemas ou contra-argumentos, sem indicar a resposta que você quer.
:::

:::recursos
video | Neural Networks: Zero to Hero | Andrej Karpathy | en | grátis | https://karpathy.ai/zero-to-hero.html | O curso principal. Faça micrograd e "Let's build GPT", digitando junto.
video | Neural networks | 3Blue1Brown | en | grátis | https://www.youtube.com/playlist?list=PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi | As melhores animações sobre redes, Transformers e atenção.
curso | LLM Course | Hugging Face | pt | grátis | https://huggingface.co/learn/llm-course/pt/chapter1/1 | Parte dele tem tradução. Ensina a biblioteca transformers.
livro | Build a Large Language Model (From Scratch) | Sebastian Raschka, Manning | en | pago | https://www.manning.com/books/build-a-large-language-model-from-scratch | Para quem quer construir o GPT inteiro com calma. O código é aberto.
livro | Hands-On Large Language Models | Alammar e Grootendorst, O'Reilly | en | pago | https://www.oreilly.com/library/view/hands-on-large-language/9781098150952/ | Muito visual. Capítulos 1 a 3 combinam com este módulo.

:::projeto minigpt | Um mini GPT que escreve em português | essencial | 15
**O que é.** Siga "Let's build GPT" e treine com textos em português de domínio público, como Machado de Assis.

**Passos**
1. Digite o código junto com o vídeo. Não copie.
2. Troque Shakespeare pelo seu corpus.
3. Treine no Google Colab com GPU gratuita.
4. Mude **uma** coisa por vez (contexto, camadas, taxa de aprendizado) e registre o efeito.

**Pronto quando**
- O README mostra o texto gerado no início, no meio e no fim do treino.
- Há uma tabela com pelo menos quatro experimentos.
- Você explica a atenção com suas palavras e um desenho próprio.

:::projeto visual-tokens | Quanto custa falar português? | extra | 6
**O que é.** Compare quantos tokens o mesmo texto gasta em português e inglês, em três tokenizadores abertos.

**Pronto quando**
- Usa pelo menos 100 pares de frases com tradução (o corpus Tatoeba serve).
- Mostra a diferença média e os casos extremos.

:::post tokens-pt | Mostrar: português custa mais
O mesmo texto custa mais tokens em português do que em inglês.

Medi com [100] pares de frases em [3] tokenizadores:

[Modelo A]: +[ ]%
[Modelo B]: +[ ]%
[Modelo C]: +[ ]%

LLM cobra por token. Então o idioma do seu usuário muda sua conta.

Isso quer dizer traduzir tudo? Nem sempre. Mas agora eu coloco na planilha.

:::post atencao | Ensinar: atenção em uma frase
"O banco estava cheio, então sentei no chão."

Que banco é esse? Você soube por causa de "sentei".

LLMs fazem algo parecido. Cada palavra olha para as outras e decide quais importam. O nome disso é atenção, e é a ideia central do Transformer.

Cada palavra faz três perguntas:
O que eu procuro?
O que eu ofereço?
O que eu entrego?

Implementei em 5 linhas de NumPy. Link nos comentários.
