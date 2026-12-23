:::plano
6 | Aulas e laboratório daqui
9 | Curso de API da Anthropic ou OpenAI
20 | Projeto com usuários

:::aula Sua primeira chamada | 25
Chamar um LLM é um `POST` com uma lista de mensagens. Quase todos os provedores aceitam o mesmo formato, criado pela OpenAI, então você escreve o código uma vez e troca de modelo mudando a configuração.

```python
import os
from openai import OpenAI

client = OpenAI(base_url=os.environ["LLM_URL"], api_key=os.environ["LLM_CHAVE"])

r = client.chat.completions.create(
    model=os.environ["LLM_MODELO"],
    messages=[
        {"role": "system", "content": "Você explica conceitos em português simples."},
        {"role": "user", "content": "O que é uma API?"},
    ],
)
print(r.choices[0].message.content)
print(r.usage)      # tokens de entrada e de saída: guarde sempre
```

O nome do modelo fica fora do código, em variável de ambiente. Modelos mudam a cada poucos meses, e trocar não pode exigir reescrever nada.

## Como estudar sem gastar

- **Ollama** roda modelos abertos no seu computador, sem custo e sem internet.
- **Google AI Studio, Groq e OpenRouter** oferecem uso gratuito com limite. Os limites mudam com frequência, então confira a página de cada um.
- Em planos gratuitos, o provedor pode usar seus dados para treinar. **Nunca envie dados pessoais ou de clientes.**

## Os papéis

- `system`: regras do seu aplicativo.
- `user`: o que a pessoa escreveu.
- `assistant`: respostas anteriores do modelo.

O modelo **não lembra** da chamada anterior. Para conversar, você reenvia o histórico inteiro a cada vez. É por isso que conversas longas ficam caras.

:::codigo Quanto custa a conversa inteira?
# Cada mensagem do usuário tem 100 tokens e cada resposta, 200.
# A cada turno você reenvia TODO o histórico.
# Devolva o total de tokens de ENTRADA somados em n turnos.
# turno 1: 100 | turno 2: 100+200+100 = 400 | turno 3: 700 ...

def entrada_total(turnos, usuario=100, resposta=200):
    return 0

print(entrada_total(3), entrada_total(30))
---teste---
assert entrada_total(1) == 100
assert entrada_total(3) == 1200
assert entrada_total(30) == 133500, "Em 30 turnos a entrada cresce muito mais que 30x"
---solucao---
def entrada_total(turnos, usuario=100, resposta=200):
    total = historico = 0
    for _ in range(turnos):
        historico += usuario
        total += historico
        historico += resposta
    return total

print(entrada_total(3), entrada_total(30))
:::

:::quiz
? Por que uma conversa de 30 mensagens custa muito mais que 30 vezes a primeira?
- Porque o modelo fica mais lento
+ Porque o histórico inteiro é reenviado a cada turno
- Porque há cobrança por minuto
! Resumir ou recortar o histórico, e usar cache de prompt, controla esse crescimento.
:::
:::cartas
O modelo lembra da chamada anterior? :: Não. Seu programa reenvia o histórico a cada chamada.
Por que deixar o nome do modelo fora do código? :: Porque modelos mudam sempre, e a troca deve ser só configuração.
:::

:::aula Prompts como especificação | 30
Escrever prompt é escrever especificação para alguém brilhante que acabou de chegar e não sabe nada do seu caso. Quatro práticas trazem a maior parte do resultado:

1. **Dê contexto e motivo.** "Escreva curto, porque será lido em voz alta pelo celular" funciona melhor que "seja conciso".
2. **Mostre exemplos.** Dois a cinco exemplos de entrada e saída ensinam formato melhor que parágrafos de regra. Inclua um caso difícil.
3. **Separe instrução de dado.** Marque onde começa e termina o texto do usuário.
4. **Diga o que fazer quando não souber.** Sem essa saída, o modelo inventa.

```
Classifique a mensagem de um cliente de uma loja on-line.

Categorias:
- troca: quer trocar ou devolver
- entrega: atraso, endereço, rastreio
- outro: qualquer outra coisa, ou se houver dúvida

<exemplos>
"cadê meu pedido??" -> entrega
"veio 38 e uso 40" -> troca
"vocês têm loja física?" -> outro
</exemplos>

<mensagem>
{mensagem}
</mensagem>

Responda só com o nome da categoria.
```

## O que evitar

- `NUNCA`, `IMPORTANTE!!!` em toda linha. Se tudo é urgente, nada é.
- Regras que se contradizem. O modelo escolhe uma, e nem sempre a mesma.
- Ajustar o prompt olhando **um** exemplo. Você conserta aquele e quebra três.

O último item é o motivo de existir um módulo inteiro sobre evals. Por enquanto, junte 20 exemplos em um arquivo e teste todos a cada mudança.

:::quiz
? O modelo inventa uma categoria quando a mensagem é estranha. Qual a melhor correção?
- Escrever "NÃO INVENTE" em maiúsculas
+ Oferecer uma saída clara, como a categoria "outro", e mostrar um exemplo
- Aumentar a temperatura
! Dar um caminho para a dúvida funciona melhor do que proibir.
:::
:::cartas
Quatro práticas que melhoram um prompt :: Contexto com motivo, exemplos, separar instrução de dado e dizer o que fazer na dúvida.
Por que não ajustar um prompt olhando um exemplo só? :: Porque você conserta um caso e pode quebrar outros. Teste um conjunto a cada mudança.
:::

:::aula Saída estruturada | 25
Para usar a resposta em um programa, você precisa de dados, não de prosa. Peça **JSON com um esquema** e valide com Pydantic.

```python
from typing import Literal
from pydantic import BaseModel, Field

class Chamado(BaseModel):
    categoria: Literal["troca", "entrega", "outro"]
    urgencia: int = Field(ge=1, le=5)
    resumo: str = Field(max_length=120)

r = client.chat.completions.parse(
    model=MODELO,
    messages=[{"role": "user", "content": prompt}],
    response_format=Chamado,
)
chamado = r.choices[0].message.parsed
```

Os provedores principais garantem que o JSON siga o esquema. **O formato** fica garantido; **o conteúdo**, não. A categoria será uma das três, mas pode ser a errada.

Nem todo modelo aberto oferece essa garantia. Por isso existe o plano B: validar e, se falhar, devolver o erro ao modelo e pedir correção, com limite de tentativas.

:::codigo Validar e tentar de novo
import json
# O modelo às vezes embrulha o JSON em ```json ... ``` ou erra a categoria.
# extrair(chamar, limite): chame o modelo, limpe, valide e devolva o dict.
# Se for inválido, chame de novo passando a mensagem de erro (uma string).
# Se esgotar o limite, gere ValueError.
VALIDAS = {"troca", "entrega", "outro"}

def extrair(chamar, limite=2):
    texto = chamar(None)
    return json.loads(texto)

---teste---
def falso(*respostas):
    fila, erros = list(respostas), []
    def chamar(erro):
        erros.append(erro); return fila.pop(0)
    chamar.erros = erros
    return chamar
assert extrair(falso('{"categoria": "troca"}')) == {"categoria": "troca"}
assert extrair(falso('```json\n{"categoria": "outro"}\n```')) == {"categoria": "outro"}, "Remova as cercas de código"
c = falso('{"categoria": "reembolso"}', '{"categoria": "troca"}')
assert extrair(c) == {"categoria": "troca"}
assert c.erros[0] is None and isinstance(c.erros[1], str), "Na segunda chamada, passe o erro como texto"
try:
    extrair(falso("oi", "oi")); raise AssertionError("Deveria gerar ValueError")
except ValueError as e:
    assert not isinstance(e, json.JSONDecodeError), "Gere o seu ValueError, com uma mensagem clara"
---solucao---
import json
VALIDAS = {"troca", "entrega", "outro"}

def extrair(chamar, limite=2):
    erro = None
    for _ in range(limite):
        texto = chamar(erro).strip()
        texto = texto.removeprefix("```json").removeprefix("```").removesuffix("```").strip()
        try:
            dados = json.loads(texto)
        except json.JSONDecodeError as e:
            erro = f"JSON inválido: {e}"
            continue
        if dados.get("categoria") in VALIDAS:
            return dados
        erro = f"categoria deve ser uma de {sorted(VALIDAS)}"
    raise ValueError(f"o modelo não devolveu um resultado válido: {erro}")
:::

:::quiz
? Com saída estruturada ativada, o que está garantido?
+ O formato: campos e tipos do esquema
- Que a resposta está correta
- Que o modelo não vai recusar
! Formato válido com conteúdo errado passa na validação. Conteúdo se mede com evals.
:::
:::cartas
O que a saída estruturada garante? :: O formato (campos e tipos). Não garante que o conteúdo esteja certo.
Plano B quando o JSON vem inválido :: Validar, devolver o erro ao modelo e repetir, com limite de tentativas.
:::

:::aula Ferramentas: o modelo pede, você executa | 30
Um LLM não consulta o banco nem envia e-mail. Com **tool use**, ele **pede** para você fazer isso. O fluxo:

1. Você descreve as ferramentas disponíveis.
2. O modelo responde: "chame `buscar_pedido` com `numero=4512`".
3. **Seu código** valida e executa.
4. Você devolve o resultado, e o modelo escreve a resposta final.

```python
ferramentas = [{
    "type": "function",
    "function": {
        "name": "buscar_pedido",
        "description": "Consulta status e previsão de um pedido. Use quando o cliente informar o número. Não use para cancelar.",
        "parameters": {
            "type": "object",
            "properties": {"numero": {"type": "integer", "description": "Número do pedido, só dígitos"}},
            "required": ["numero"],
        },
    },
}]
```

A **descrição** é o prompt da ferramenta. Diga quando usar, quando não usar e o formato de cada campo.

O passo 3 é onde mora a segurança. O modelo pode errar o argumento ou ter sido enganado por um texto malicioso. Confira **no seu código** se aquele usuário pode ver aquele pedido. Nunca confie na promessa do modelo.

## Streaming, cache e lotes

- **Streaming** mostra a resposta conforme é gerada. O tempo total é igual, mas a pessoa espera segundos a menos pela primeira palavra.
- **Cache de prompt** cobra menos pelo começo repetido do prompt. Coloque o que é fixo primeiro e o que muda por último.
- **Lotes** (*batch*) processam horas depois com desconto. Bom para tarefas que podem esperar.

:::codigo Executor seguro de ferramentas
import json
# executar(chamada, ferramentas): chamada = {"name": ..., "arguments": "json em texto"}
# Devolva SEMPRE um texto JSON:
#  sucesso:                {"ok": true, "resultado": ...}
#  ferramenta inexistente, argumento ruim ou erro na função: {"ok": false, "erro": "..."}

def executar(chamada, ferramentas):
    funcao = ferramentas[chamada["name"]]
    return json.dumps(funcao(**json.loads(chamada["arguments"])))

---teste---
def buscar(numero):
    if numero == 0: raise RuntimeError("fora do ar")
    return {"status": "a caminho"}
F = {"buscar": buscar}
r = lambda n, a: json.loads(executar({"name": n, "arguments": a}, F))
assert r("buscar", '{"numero": 7}') == {"ok": True, "resultado": {"status": "a caminho"}}
assert r("apagar_tudo", "{}")["ok"] is False, "Ferramenta inexistente não pode derrubar o programa"
assert r("buscar", "{quebrado")["ok"] is False
assert r("buscar", '{"outro": 1}')["ok"] is False
assert "fora do ar" in r("buscar", '{"numero": 0}')["erro"], "Conte ao modelo o que falhou"
---solucao---
import json

def executar(chamada, ferramentas):
    try:
        funcao = ferramentas.get(chamada["name"])
        if funcao is None:
            raise ValueError(f"ferramenta desconhecida: {chamada['name']}")
        resultado = funcao(**json.loads(chamada["arguments"]))
        return json.dumps({"ok": True, "resultado": resultado}, ensure_ascii=False)
    except Exception as e:
        return json.dumps({"ok": False, "erro": f"{type(e).__name__}: {e}"}, ensure_ascii=False)
:::
> Aqui capturar `Exception` faz sentido: o erro não some, vai para o modelo, que pode corrigir o argumento e tentar de novo.

:::quiz
? Quem executa a ferramenta quando o modelo decide usá-la?
- O próprio modelo
+ O seu código, depois de validar o pedido
- O provedor, sempre
! Alguns provedores têm ferramentas prontas do lado deles, mas as suas rodam no seu código, com as suas regras.
? Onde verificar se o usuário pode ver aquele pedido?
- No prompt do sistema
+ No código da ferramenta
- Na descrição da ferramenta
! Prompt orienta, código garante. Permissão nunca depende da obediência do modelo.
:::
:::cartas
Fluxo do uso de ferramentas :: Você descreve, o modelo pede, seu código valida e executa, o modelo usa o resultado.
Onde ficam as permissões de uma ferramenta? :: No código que executa, nunca só no prompt.
Como aproveitar o cache de prompt? :: Colocar o conteúdo fixo no começo e o que muda no final.
:::

:::recursos
curso | Building with the Claude API | Anthropic Academy | en | grátis | https://anthropic.skilljar.com/ | Da primeira chamada a ferramentas, com exercícios e certificado.
curso | OpenAI Academy | OpenAI | en | grátis | https://academy.openai.com/ | Trilhas curtas para desenvolvedores. Bom para comparar abordagens.
livro | Engenharia de IA | Chip Huyen | pt | pago | https://www.martinsfontespaulista.com.br/engenharia-de-ia-1200231/p | Leia os capítulos 2 e 5: modelos de fundação e engenharia de prompt.
leitura | Generative AI for Beginners | Microsoft | pt | grátis | https://github.com/microsoft/generative-ai-for-beginners/tree/main/translations/pt-BR | Curso escrito com tradução para o português do Brasil.
video | How I use LLMs | Andrej Karpathy | en | grátis | https://www.youtube.com/watch?v=EWvNQjAaOHw | Passeio prático por ferramentas e quando usar cada uma.

:::projeto triagem | Triagem de mensagens: regra, ML ou LLM? | essencial | 12
**O que é.** Resolva o mesmo problema de três formas e mostre qual vale a pena: as regras do módulo Python, o modelo do módulo ML e um LLM com saída estruturada.

**Passos**
1. Monte 150 mensagens rotuladas por você, com casos difíceis.
2. Rode as três soluções no mesmo conjunto.
3. Registre acerto, tempo e custo por mil mensagens.
4. Escreva uma recomendação para um gerente, em meia página.

**Pronto quando**
- A tabela comparativa está no topo do README.
- A recomendação responde "e se fossem 100 vezes mais mensagens?".
- O modelo é trocável por variável de ambiente.

**Por que se destaca.** Mostra critério de engenharia, e critério é o que falta na maioria dos portfólios de IA.

:::projeto zap | Assistente para um negócio real | essencial | 14
**O que é.** Escolha um pequeno negócio perto de você (barbearia, loja, a secretaria do curso) e construa um assistente que responde e usa pelo menos duas ferramentas: consultar horários, registrar pedido.

**Pronto quando**
- Uma pessoa real usou por uma semana, com consentimento.
- Todas as conversas geram log, sem dados pessoais desnecessários.
- O assistente sabe dizer "não sei, vou chamar alguém".
- Você mostra o custo por conversa.

:::post conta | Ensinar: por que conversa longa é cara
O ChatGPT não lembra do que você disse há 2 minutos.

A cada mensagem, o sistema reenvia a conversa INTEIRA para o modelo.

Fiz a conta: em 30 mensagens curtas, a entrada soma mais de 130 mil tokens. A primeira tinha 100.

Por isso quem constrói com LLM resume, recorta e usa cache.

Se o seu chat custa caro, comece olhando o histórico.

:::post tres | Mostrar: regra, ML ou LLM?
Resolvi o mesmo problema de 3 jeitos: regras, machine learning clássico e LLM.

              acerto | tempo | custo/mil
Regras:       [ ]
ML clássico:  [ ]
LLM:          [ ]

Minha recomendação: [ ]

A resposta mudou quando multipliquei o volume por 100.

Antes de colocar um LLM, vale medir se ele ganha do simples.
