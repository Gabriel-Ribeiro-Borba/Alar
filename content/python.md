:::plano
6 | Aulas e laboratório daqui
34 | Curso em Vídeo ou CS50P (escolha um)
8 | Exercícios repetidos de memória
12 | Projetos

:::aula Valores, variáveis e tipos | 25
Um programa guarda valores e faz coisas com eles. Uma **variável** é um nome que aponta para um valor.

```python
curso = "ADS"        # str: texto, sempre entre aspas
semestre = 2         # int: número inteiro
media = 8.5          # float: número com casas decimais (use ponto)
matriculado = True   # bool: True ou False
```

O sinal `=` não é igualdade, é **atribuição**: "faça este nome apontar para este valor". Para comparar, use `==`.

O **tipo** decide o que dá para fazer. `2 + 2` é `4`, mas `"2" + "2"` é `"22"`, porque juntar textos é o que `+` faz com `str`. Misturar os dois gera erro:

```python
idade = "20"
idade + 1        # TypeError: can only concatenate str...
int(idade) + 1   # 21
```

Mensagem de erro não é bronca. Leia sempre **a última linha primeiro**: ela diz o tipo do erro e o motivo. Depois procure o número da linha.

## Contas que você vai usar

| Operador | Faz | Exemplo |
|---|---|---|
| `/` | divisão, sempre com decimal | `7 / 2` dá `3.5` |
| `//` | divisão inteira | `7 // 2` dá `3` |
| `%` | resto | `7 % 2` dá `1` |
| `**` | potência | `2 ** 3` dá `8` |

:::codigo Quantas horas até o fim?
# Um curso tem 657 horas. Você estuda 15 horas por semana.
total = 657
por_semana = 15

# Calcule quantas semanas COMPLETAS cabem e quantas horas sobram
semanas = 0
sobra = 0

print(f"{semanas} semanas e {sobra} horas")
---teste---
assert semanas == 43, "Use a divisão inteira // para achar as semanas completas"
assert sobra == 12, "Use o resto % para achar as horas que sobram"
---solucao---
total = 657
por_semana = 15

semanas = total // por_semana
sobra = total % por_semana

print(f"{semanas} semanas e {sobra} horas")
:::

:::quiz
? Qual o resultado de `"3" + "4"`?
- `7`
+ `"34"`
- Um erro
! Com textos, `+` junta. Para somar, converta: `int("3") + int("4")`.
? Ao receber uma mensagem de erro longa, por onde começar?
- Pela primeira linha
+ Pela última linha, que traz o tipo do erro e o motivo
- Apagando o código e recomeçando
! As linhas de cima mostram o caminho até o erro. A última diz o que aconteceu.
:::
:::cartas
Diferença entre = e == :: = atribui um valor a um nome. == compara dois valores e devolve True ou False.
O que faz o operador %? :: Devolve o resto da divisão. 7 % 2 dá 1.
:::

:::aula Decidir com if | 25
Programas úteis reagem ao que recebem. O `if` executa um bloco só quando a condição é verdadeira.

```python
nota = 6.5

if nota >= 7:
    situacao = "aprovado"
elif nota >= 5:
    situacao = "recuperação"
else:
    situacao = "reprovado"
```

Duas regras de ouro:

- O **recuo** (4 espaços) define o que está dentro do bloco. Em Python isso não é estética, é sintaxe.
- As condições são testadas **de cima para baixo**, e só a primeira verdadeira roda. Se você inverter a ordem e testar `nota >= 5` primeiro, ninguém nunca será aprovado.

## Combinando condições

```python
if idade >= 16 and tem_titulo:
    print("pode votar")
if dia == "sábado" or dia == "domingo":
    print("descanso")
```

Um erro clássico: `if dia == "sábado" or "domingo"`. Parece certo, mas é sempre verdadeiro, porque um texto não vazio conta como `True`. Cada lado do `or` precisa ser uma comparação completa. Ou use `if dia in ("sábado", "domingo")`.

:::codigo Classificador de mensagens
# Seu primeiro "classificador", feito com regras.
# Regras, nesta ordem:
#  1. se contém "urgente" -> "alta"
#  2. se contém "dúvida"  -> "média"
#  3. senão               -> "baixa"
# Dica: "abc" in texto devolve True ou False. texto.lower() deixa tudo minúsculo.

def prioridade(texto):
    return "baixa"

print(prioridade("URGENTE: site fora do ar"))
---teste---
assert prioridade("URGENTE: site fora do ar") == "alta", "Converta para minúsculas antes de procurar"
assert prioridade("Tenho uma dúvida sobre o boleto") == "média"
assert prioridade("dúvida urgente") == "alta", "A regra 1 vem antes da 2"
assert prioridade("Obrigado!") == "baixa"
---solucao---
def prioridade(texto):
    texto = texto.lower()
    if "urgente" in texto:
        return "alta"
    elif "dúvida" in texto:
        return "média"
    else:
        return "baixa"

print(prioridade("URGENTE: site fora do ar"))
:::
> Guarde este exercício. No módulo LLMs você vai resolver o mesmo problema com um modelo e comparar: quando a regra simples ganha?

:::quiz
? O que há de errado em `if cor == "azul" or "verde":`?
- Nada
+ A condição é sempre verdadeira, porque "verde" sozinho conta como True
- Falta um elif
! O correto é `cor == "azul" or cor == "verde"`, ou `cor in ("azul", "verde")`.
:::
:::cartas
Num if/elif/else, quantos blocos rodam? :: Um só: o da primeira condição verdadeira, de cima para baixo.
:::

:::aula Repetir com for e while | 25
`for` percorre os itens de uma coleção. Você não precisa contar posições.

```python
notas = [7.0, 8.5, 6.0]
soma = 0
for nota in notas:
    soma = soma + nota
media = soma / len(notas)
```

Esse padrão se chama **acumulador**: começa vazio, cresce a cada volta. Você vai usá-lo a vida toda, inclusive para somar tokens gastos em chamadas de LLM.

`while` repete enquanto a condição for verdadeira. Use quando não sabe quantas voltas serão:

```python
tentativas = 0
while tentativas < 3:
    print("tentando de novo")
    tentativas += 1
```

Se nada dentro do `while` mudar a condição, ele nunca para. (No editor daqui, o botão **Parar** resolve.)

## Ferramentas do for

```python
for i in range(3):              # 0, 1, 2
    print(i)
for i, nome in enumerate(nomes):  # posição e item
    print(i, nome)
for nome, nota in zip(nomes, notas):  # duas listas juntas
    print(nome, nota)
```

:::codigo A palavra mais longa
# Devolva a palavra mais longa da lista.
# Em caso de empate, a que aparece primeiro. Sem usar max().

def mais_longa(palavras):
    maior = ""
    # percorra as palavras aqui
    return maior

print(mais_longa(["token", "contexto", "modelo"]))
---teste---
assert mais_longa(["token", "contexto", "modelo"]) == "contexto"
assert mais_longa(["aa", "bb"]) == "aa", "No empate, fique com a primeira: use > e não >="
assert mais_longa([]) == "", "Lista vazia devolve texto vazio"
---solucao---
def mais_longa(palavras):
    maior = ""
    for palavra in palavras:
        if len(palavra) > len(maior):
            maior = palavra
    return maior

print(mais_longa(["token", "contexto", "modelo"]))
:::

:::quiz
? Quando preferir `while` a `for`?
- Sempre que houver uma lista
+ Quando você não sabe de antemão quantas repetições serão
- Quando quer que rode mais rápido
! Um agente de IA, por exemplo, é um while: continua usando ferramentas até terminar ou bater no limite.
:::
:::cartas
O que é um acumulador? :: Variável que começa vazia (0, "", []) e cresce a cada volta do laço.
O que enumerate devolve? :: A posição e o item, juntos, a cada volta.
:::

:::aula Funções: dar nome a uma ideia | 30
Uma função recebe valores, faz um trabalho e devolve um resultado.

```python
def media(notas):
    """Média aritmética. Lista vazia devolve 0."""
    if not notas:
        return 0
    return sum(notas) / len(notas)
```

- `notas` é o **parâmetro**, o nome usado dentro da função.
- `return` devolve o valor e **encerra** a função.
- O texto entre aspas triplas é a *docstring*: diz o que a função promete.

`print` e `return` são coisas diferentes. `print` mostra na tela e some. `return` entrega o valor para quem chamou, que pode guardar, somar ou testar. Função que só imprime não dá para testar.

## O que é uma boa função

1. Faz **uma** coisa, e o nome diz qual: `calcular_frete`, não `processa`.
2. Recebe o que precisa por parâmetro, em vez de usar variáveis soltas de fora.
3. Cabe na tela.

Isso importa ainda mais na era da IA. Funções pequenas e bem nomeadas são fáceis de testar, de revisar e de pedir a um agente que altere sem quebrar o resto.

## Parâmetros com valor padrão

```python
def custo(tokens, preco_por_milhao=2.0):
    return tokens / 1_000_000 * preco_por_milhao

custo(500_000)                        # 1.0
custo(500_000, preco_por_milhao=10)   # 5.0
```

:::codigo Quanto custa uma conversa?
# Um LLM cobra por milhão de tokens, com preços diferentes
# para entrada (o que você envia) e saída (o que ele gera).
# Devolva o custo total arredondado em 4 casas: round(valor, 4)

def custo_chamada(entrada, saida, preco_entrada=2.0, preco_saida=10.0):
    return 0

print(custo_chamada(10_000, 1_000))
---teste---
assert custo_chamada(1_000_000, 0) == 2.0
assert custo_chamada(0, 1_000_000) == 10.0
assert custo_chamada(10_000, 1_000) == 0.03
assert custo_chamada(1_000_000, 0, preco_entrada=5) == 5.0, "Use o parâmetro preco_entrada"
---solucao---
def custo_chamada(entrada, saida, preco_entrada=2.0, preco_saida=10.0):
    total = entrada * preco_entrada + saida * preco_saida
    return round(total / 1_000_000, 4)

print(custo_chamada(10_000, 1_000))
:::

:::quiz
? Uma função calcula um valor e termina com `print(valor)`, sem return. O que acontece em `x = funcao()`?
- x recebe o valor impresso
+ x recebe None
- O programa dá erro
! Sem return, toda função devolve None. O print só mostrou na tela.
? Qual nome descreve melhor uma função?
- `processar_dados`
- `f2`
+ `remover_duplicados`
! O nome deve dizer o que ela promete. "Processar" pode ser qualquer coisa.
:::
:::cartas
Diferença entre print e return :: print mostra na tela. return entrega o valor a quem chamou e encerra a função.
Três sinais de uma boa função :: Faz uma coisa só, recebe tudo por parâmetro e cabe na tela.
:::

:::aula Listas, dicionários e conjuntos | 30
Escolher a coleção certa resolve metade do problema.

| Coleção | Para quê | Exemplo |
|---|---|---|
| Lista `[]` | Sequência em ordem | mensagens de uma conversa |
| Dicionário `{}` | Buscar por nome | dados de um usuário |
| Conjunto `set()` | Itens únicos | palavras distintas |
| Tupla `()` | Grupo fixo | uma coordenada |

Dicionário é a coleção mais importante para IA. Toda conversa com um LLM é **uma lista de dicionários**:

```python
conversa = [
    {"role": "system", "content": "Responda em português."},
    {"role": "user", "content": "O que é um token?"},
]
conversa.append({"role": "assistant", "content": "É um pedaço de texto."})
print(conversa[-1]["content"])   # -1 é o último item
```

Para ler uma chave que talvez não exista, use `.get()`. `usuario["cpf"]` quebra se não houver a chave. `usuario.get("cpf")` devolve `None`.

## Contar coisas

```python
contagem = {}
for palavra in texto.split():
    contagem[palavra] = contagem.get(palavra, 0) + 1
```

Essa é a base da estatística de texto: quantas vezes cada palavra aparece.

## Compreensão de lista

Um `for` de uma linha para criar listas:

```python
quadrados = [n * n for n in range(5)]
longas = [p for p in palavras if len(p) > 4]
```

:::codigo Um mini modelo de linguagem
# Conte qual palavra costuma vir depois de cada palavra.
# Resultado: {"o": {"gato": 2, "rato": 1}, ...}

def contar_pares(texto):
    palavras = texto.split()
    pares = {}
    for atual, proxima in zip(palavras, palavras[1:]):
        # 1. se atual ainda não está em pares, crie um dicionário vazio
        # 2. some 1 em pares[atual][proxima]
        pass
    return pares

modelo = contar_pares("o gato viu o rato e o gato correu")
print(modelo)
---teste---
m = contar_pares("o gato viu o rato e o gato correu")
assert m["o"] == {"gato": 2, "rato": 1}
assert m["gato"] == {"viu": 1, "correu": 1}
assert contar_pares("") == {}
---solucao---
def contar_pares(texto):
    palavras = texto.split()
    pares = {}
    for atual, proxima in zip(palavras, palavras[1:]):
        if atual not in pares:
            pares[atual] = {}
        pares[atual][proxima] = pares[atual].get(proxima, 0) + 1
    return pares

modelo = contar_pares("o gato viu o rato e o gato correu")
print(modelo)
:::
> Você acabou de construir um modelo de linguagem. Ele prevê a próxima palavra contando pares. Um LLM faz a mesma tarefa, com contexto enorme e uma rede neural no lugar da contagem.

:::quiz
? Você precisa guardar o e-mail de 5 mil alunos e buscar pelo número de matrícula. Qual coleção?
- Lista
+ Dicionário, com a matrícula como chave
- Conjunto
! Numa lista você teria de percorrer tudo. O dicionário vai direto na chave.
? O que `usuario.get("cidade", "não informada")` faz se a chave não existir?
- Gera KeyError
+ Devolve "não informada"
- Cria a chave no dicionário
! O segundo argumento é o valor padrão. O dicionário não é alterado.
:::
:::cartas
Como é representada uma conversa com LLM em Python? :: Uma lista de dicionários com "role" e "content".
dict[chave] ou dict.get(chave)? :: Com colchetes, chave ausente gera KeyError. Com get, devolve None ou o padrão que você der.
:::

:::recursos
curso | Curso de Python 3, Mundos 1 a 3 | Gustavo Guanabara, Curso em Vídeo | pt | grátis | https://www.youtube.com/playlist?list=PLHz_AreHm4dlKP6QQCekuIPky1CiwmdI6 | O caminho em português. Faça os desafios antes de ver a correção.
curso | CS50P: Introduction to Programming with Python | Harvard | en | grátis | https://cs50.harvard.edu/python/ | Mais difícil e excelente. Escolha este se você já lê inglês. Tem correção automática.
livro | Pense em Python, 2ª edição | Allen Downey | pt | grátis | https://penseallen.github.io/PensePython2e/ | Livro inteiro em português, aberto na internet. Curto e claro, ótimo companheiro do curso.
livro | Pense em Python, 3ª edição | Allen Downey, Novatec | pt | pago | https://www.martinsfontespaulista.com.br/pense-em-python-1117513/p | A edição mais nova, para quem prefere papel. O original em inglês é gratuito, no próximo item.
livro | Think Python, 3rd edition | Allen Downey | en | grátis | https://allendowney.github.io/ThinkPython | A versão gratuita, com exercícios que rodam no navegador.
leitura | Tutorial oficial do Python | python.org | pt | grátis | https://docs.python.org/pt-br/3/tutorial/ | Acostume-se cedo com a documentação oficial. Leia os capítulos 3 a 5.

:::projeto gastos | Controle de gastos no terminal | essencial | 7
**O que é.** Um programa em que você registra gastos, vê o total por categoria e descobre para onde foi seu dinheiro.

**Por que importa.** Usa tudo deste módulo e é um problema real, seu.

**Passos**
1. Comece com uma lista fixa de gastos no código. Cada gasto é um dicionário com descrição, valor e categoria.
2. Escreva `total_por_categoria(gastos)` e teste com `assert`.
3. Crie o menu com `while` e `input()`: adicionar, listar, resumo, sair.
4. Trate valores inválidos: letras no lugar de número, vírgula decimal ("12,50"), valor negativo.
5. Escreva o README com um exemplo de uso real.

**Pronto quando**
- Nenhuma entrada estranha derruba o programa.
- As contas estão em funções separadas do menu.
- Você digitou todo o código, sem gerar com IA, e diz isso no README.

:::projeto gerador | Gerador de texto por contagem | essencial | 5
**O que é.** Pegue o mini modelo desta aula e faça-o escrever. Alimente com letras de música em domínio público, contos de Machado de Assis ou suas próprias mensagens.

**Passos**
1. Leia um arquivo de texto e monte os pares.
2. Gere texto: comece por uma palavra e sorteie a próxima com peso (`random.choices`).
3. Teste olhar para as duas palavras anteriores em vez de uma. Compare os textos.

**Pronto quando**
- O README mostra saídas com contexto de 1 e de 2 palavras, lado a lado.
- Há um parágrafo explicando o que um LLM faz de diferente.

**Por que se destaca.** Pouca gente em início de curso explica um modelo de linguagem com 30 linhas próprias.

:::projeto forca | Jogo da forca ou termo | extra | 4
**O que é.** Um jogo de adivinhar palavras no terminal, com limite de tentativas e dica por cor ou posição.

**Pronto quando**
- Funciona com acentos: decida e documente se "a" revela "ã".
- A lógica do jogo não depende do `input()`, então pode ser testada.

:::post mini-modelo | Mostrar: um modelo de linguagem em 10 linhas
Fiz um "ChatGPT" de 10 linhas em Python.

Ele conta qual palavra costuma vir depois de cada palavra. Depois sorteia a próxima.

Alimentei com [texto que você usou] e ele escreveu:
"[a frase mais engraçada que saiu]"

A tarefa é a mesma de um LLM: prever o próximo pedaço. A diferença é que o meu só olha 1 palavra para trás.

Código nos comentários.

:::post erro | Ensinar: leia o erro de baixo para cima
A dica que mais me economizou tempo aprendendo Python:

Leia a mensagem de erro de baixo para cima.

A última linha diz O QUE aconteceu.
As de cima dizem ONDE.

Exemplo de hoje: [seu erro]. Eu fiquei [tempo] procurando, e a resposta estava na última linha.

Qual erro mais te fez perder tempo no começo?

:::post sem-ia | Bastidor: programei sem IA
Fiz meu primeiro projeto em Python sem gerar nenhuma linha com IA.

Demorou [X horas]. Com IA seriam minutos.

O que ganhei com a demora:
- sei explicar cada linha
- errei a ordem dos ifs e entendi por que importa
- descobri que "12,50" quebra o float()

Mais para frente vou usar agentes para programar. Quero saber conferir o que eles fazem.
