:::plano
5 | Aulas daqui
12 | Smol course do Hugging Face
18 | Projeto de ajuste

:::aula Rodar modelos na sua máquina | 25
Modelos de **pesos abertos** (Llama, Qwen, Gemma, Mistral e outros) podem ser baixados e executados por você. Confira a licença de cada um: "aberto" nem sempre quer dizer uso comercial livre.

Com o Ollama:

```bash
ollama pull qwen3:4b
ollama run qwen3:4b
```

Ele também oferece uma API compatível, em `http://localhost:11434/v1`. O seu código do módulo LLMs funciona trocando só a URL e o nome do modelo.

## Que tamanho cabe?

Um modelo de 4 bilhões de parâmetros em 16 bits (2 bytes cada) ocupa cerca de 8 GB. **Quantização** guarda cada número com menos precisão. Em 4 bits, cai para perto de 2 GB, com pequena perda de qualidade.

`memória ≈ parâmetros × bits ÷ 8`, mais uma folga para o contexto.

:::codigo Cabe na sua placa?
# Memória em GB = bilhões de parâmetros * bits / 8, com 20% de folga.
# cabe(parametros_bi, bits, memoria_gb) -> bool

def memoria(parametros_bi, bits):
    return 0

def cabe(parametros_bi, bits, memoria_gb):
    return True

for bits in (16, 8, 4):
    print(bits, "bits:", round(memoria(8, bits), 1), "GB")
---teste---
assert abs(memoria(8, 16) - 19.2) < 1e-9
assert abs(memoria(8, 4) - 4.8) < 1e-9
assert cabe(8, 4, 6) and not cabe(8, 16, 16)
---solucao---
def memoria(parametros_bi, bits):
    return parametros_bi * bits / 8 * 1.2

def cabe(parametros_bi, bits, memoria_gb):
    return memoria(parametros_bi, bits) <= memoria_gb

for bits in (16, 8, 4):
    print(bits, "bits:", round(memoria(8, bits), 1), "GB")
:::

## Quando vale a pena

- Dados que não podem sair da empresa.
- Volume alto e constante, com equipe para operar.
- Funcionar sem internet.
- Tarefa estreita em que um modelo pequeno basta.

Quando **não** vale: volume baixo. Uma GPU ligada o dia todo costuma custar muito mais que algumas chamadas por API. Faça a conta.

:::quiz
? O que a quantização faz?
+ Guarda os pesos com menos precisão, para ocupar menos memória
- Remove camadas do modelo
- Treina o modelo com mais dados
! Menos bits por número. A perda costuma ser pequena em 8 ou 4 bits, mas confirme com seus evals.
:::
:::cartas
Como estimar a memória de um modelo? :: Parâmetros × bits ÷ 8, mais uma folga para o contexto.
Quando rodar modelo próprio? :: Dados que não podem sair, volume alto constante, uso sem internet ou tarefa estreita.
:::

:::aula Fine-tuning: quando e por quê | 25
Fine-tuning é continuar o treino de um modelo com os **seus** exemplos. É também a resposta errada para a maioria dos problemas. Tente nesta ordem:

1. Prompt melhor, com exemplos.
2. RAG, se faltam **fatos**.
3. Modelo maior.
4. Só então, fine-tuning.

**Fine-tuning ensina comportamento, não fatos.** Serve para formato rígido, tom consistente, uma classificação muito específica, ou para fazer um modelo pequeno imitar um grande em uma tarefa. Não serve para "ensinar os documentos da empresa": eles mudam toda semana, e o modelo mistura e inventa.

## LoRA: ajustar sem mexer em tudo

Reajustar bilhões de pesos custa caro. **LoRA** congela o modelo e treina matrizes pequenas que somam uma correção, em geral menos de 1% dos parâmetros. **QLoRA** faz isso sobre o modelo quantizado, e aí cabe em uma GPU gratuita do Google Colab.

O resultado é um arquivo pequeno, o *adaptador*, que você encaixa no modelo original.

:::quiz
? A empresa quer que o assistente saiba os preços atuais dos produtos. Fine-tuning resolve?
- Sim, com muitos exemplos
+ Não. Preço é um fato que muda. Use busca ou consulta ao banco
- Só com um modelo grande
! Fine-tuning molda comportamento. Fato que muda vem pelo contexto.
? O que o LoRA treina?
- Todos os pesos do modelo
+ Matrizes pequenas que corrigem o modelo congelado
- O tokenizador
! Por isso é barato e gera um arquivo pequeno.
:::
:::cartas
O que fine-tuning ensina bem, e o que não ensina? :: Ensina comportamento e formato. Não serve para fatos que mudam.
O que tentar antes de fine-tuning? :: Prompt com exemplos, RAG e um modelo maior.
O que é LoRA? :: Congelar o modelo e treinar pequenas matrizes de correção.
:::

:::aula Um ajuste do começo ao fim | 30
O trabalho está nos dados. O treino em si é a parte curta.

1. **Defina o eval primeiro.** Sem ele, você não saberá se ajudou.
2. **Meça o modelo original** com um bom prompt. É a referência a bater.
3. **Monte os exemplos.** Quinhentos bons ganham de cinco mil medíocres. Leia todos.

```json
{"messages": [{"role": "user", "content": "cadê meu pedido??"}, {"role": "assistant", "content": "{\"categoria\": \"entrega\"}"}]}
```

4. **Separe treino e teste.** Confira se não há frases quase iguais nos dois.
5. **Treine** com um notebook do Unsloth ou TRL. Observe o erro no conjunto de validação. Quando ele para de cair e o de treino continua, é overfitting. Pare.
6. **Compare** no eval: original, original com exemplos no prompt, ajustado.
7. **Verifique o que piorou.** Ele ainda conversa? Ainda recusa o que deve?

## Dados gerados por outro modelo

Usar um modelo grande para criar exemplos para um pequeno chama-se **destilação**. Funciona bem. Leia antes os termos do provedor, porque vários proíbem usar as respostas para treinar modelos concorrentes.

:::codigo Vazamento entre treino e teste
import re
# Normalizar: minúsculas, sem pontuação, espaços simples.
# vazados(treino, teste): textos do teste cuja versão normalizada existe no treino.

def normalizar(t):
    return t

def vazados(treino, teste):
    return []

---teste---
tr = ["Cadê meu pedido??", "Quero trocar o tênis"]
te = ["cadê  meu pedido", "Tem loja física?"]
assert vazados(tr, te) == ["cadê  meu pedido"], "Devolva o texto original do teste"
assert vazados([], te) == []
---solucao---
import re

def normalizar(t):
    return " ".join(re.sub(r"[^\w\s]", "", t.lower()).split())

def vazados(treino, teste):
    vistos = {normalizar(t) for t in treino}
    return [t for t in teste if normalizar(t) in vistos]
:::

:::quiz
? O erro de treino cai e o de validação começa a subir. O que fazer?
- Treinar por mais tempo
+ Parar e usar a versão com menor erro de validação
- Aumentar a taxa de aprendizado
! O modelo começou a decorar. O ponto bom já passou.
:::
:::cartas
Primeiro passo de um fine-tuning :: Definir o eval e medir o modelo original com um bom prompt.
O que é destilação? :: Usar um modelo grande para gerar exemplos que treinam um menor. Confira os termos do provedor.
:::

:::recursos
curso | Smol course | Hugging Face | en | grátis | https://huggingface.co/learn/smol-course | Ajuste de modelos pequenos, prático e atual.
leitura | Fine-tuning LLMs Guide | Unsloth | en | grátis | https://unsloth.ai/docs/get-started/fine-tuning-llms-guide | Guia para iniciantes com notebooks gratuitos no Colab.
leitura | Documentação do Ollama | Ollama | en | grátis | https://docs.ollama.com/ | Rodar modelos locais e usar a API compatível.
livro | LLM Engineer's Handbook | Iusztin e Labonne, Packt | en | pago | https://www.packtpub.com/product/llm-engineers-handbook/9781836200079 | Capítulos sobre dados, ajuste e otimização de inferência.
livro | Engenharia de IA, capítulos 7 a 9 | Chip Huyen | pt | pago | https://www.martinsfontespaulista.com.br/engenharia-de-ia-1200231/p | Ajuste, dados e otimização de inferência.

:::projeto ajuste | Modelo pequeno que ganha do grande em uma tarefa | essencial | 16
**O que é.** Ajuste um modelo de até 4 bilhões de parâmetros para uma tarefa estreita em português e compare com um modelo grande por API.

**Passos**
1. Use a triagem do módulo LLMs ou outra tarefa que você já saiba avaliar.
2. Meça três referências: pequeno puro, pequeno com exemplos no prompt, grande.
3. Monte e **leia** 500 exemplos.
4. Treine com QLoRA no Colab.
5. Publique o modelo no Hugging Face com ficha completa: dados, uso, limites.

**Pronto quando**
- A tabela mostra acerto, custo e velocidade das quatro versões.
- Você diz com honestidade se valeu a pena.
- Os dados de treino têm origem e licença claras.

:::projeto offline | Assistente que funciona sem internet | extra | 7
**O que é.** Um assistente local para um uso em que a rede falha ou a privacidade pesa: estudo no ônibus, consulta de documentos pessoais.

**Pronto quando**
- Roda no seu notebook, com tempo de resposta medido.
- O README explica o que se perde em relação a um modelo grande.

:::post ordem | Ensinar: antes de fazer fine-tuning
"Vamos treinar o modelo com os dados da empresa."

Quase sempre é a ideia errada.

Fine-tuning ensina comportamento, não fatos. Preço, regra e documento mudam. O modelo ajustado, não.

A ordem que eu sigo:
1. Prompt com exemplos
2. RAG
3. Modelo maior
4. Fine-tuning

Cheguei no passo 4 uma vez: [seu caso]. E valeu porque [ ].

:::post pequeno | Mostrar: 4B contra gigante
Ajustei um modelo de [4B] parâmetros, de graça, no Colab.

Na minha tarefa ([ ]):

Modelo grande por API: [ ]%
Pequeno original: [ ]%
Pequeno ajustado: [ ]%

Ele roda no meu notebook e custa zero por chamada.

A parte difícil foi ler 500 exemplos à mão. Foi também o que fez funcionar.
