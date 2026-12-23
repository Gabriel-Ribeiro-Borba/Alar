:::plano
5 | Aulas e laboratório daqui
15 | Leitura guiada: Python Fluente e docs
20 | Projetos com testes

:::aula Erros previstos: try, except e raise | 25
Em produção, arquivos somem, redes caem e usuários digitam letras no lugar de números. Código profissional **prevê** isso.

```python
def ler_valor(texto):
    try:
        return float(texto.replace(",", "."))
    except ValueError:
        return None
```

Três regras:

1. Capture o erro **específico**. `except:` sozinho esconde até erro de digitação seu.
2. Coloque pouca coisa dentro do `try`: só a linha que pode falhar.
3. Se você não sabe o que fazer com o erro, deixe subir. Erro escondido é pior que erro visível.

Você também pode recusar dados ruins logo na entrada:

```python
def aplicar_desconto(preco, pct):
    if not 0 <= pct <= 100:
        raise ValueError(f"desconto inválido: {pct}")
    return preco * (1 - pct / 100)
```

## Tentar de novo com espera crescente

APIs de LLM falham de vez em quando por excesso de pedidos. A resposta padrão é tentar de novo esperando cada vez mais: 1s, 2s, 4s. Isso se chama **backoff exponencial**.

:::codigo Tentar de novo
# Chame funcao(). Se der ConnectionError, tente de novo até o limite.
# Se todas falharem, deixe o último erro subir (use raise).
# Guarde em esperas quanto tempo esperaria: 1, 2, 4... (sem dormir de verdade)

def com_tentativas(funcao, limite=3):
    esperas = []
    return funcao(), esperas

---teste---
class Instavel:
    def __init__(self, falhas): self.falhas, self.n = falhas, 0
    def __call__(self):
        self.n += 1
        if self.n <= self.falhas: raise ConnectionError("caiu")
        return "ok"
assert com_tentativas(Instavel(0)) == ("ok", [])
assert com_tentativas(Instavel(2)) == ("ok", [1, 2]), "Duas falhas: esperas de 1 e 2 segundos"
f = Instavel(9)
try:
    com_tentativas(f, limite=3); raise AssertionError("Deveria ter deixado o erro subir")
except ConnectionError:
    assert f.n == 3, "Deveria tentar exatamente 3 vezes"
---solucao---
def com_tentativas(funcao, limite=3):
    esperas = []
    for tentativa in range(limite):
        try:
            return funcao(), esperas
        except ConnectionError:
            if tentativa == limite - 1:
                raise
            esperas.append(2 ** tentativa)
:::

:::quiz
? Por que evitar `except:` sem dizer o tipo de erro?
- Porque é mais lento
+ Porque esconde qualquer falha, até um nome de variável errado
- Porque não funciona em Python 3
! Você capturaria um NameError seu achando que era a rede.
:::
:::cartas
O que é backoff exponencial? :: Tentar de novo esperando cada vez mais: 1s, 2s, 4s.
Quando deixar um erro subir? :: Quando você não sabe tratá-lo naquele ponto. Erro escondido é pior que erro visível.
:::

:::aula Arquivos, JSON e pastas | 25
Quase tudo que um sistema de IA troca é texto em **JSON**, que parece um dicionário Python escrito em um arquivo.

```python
import json
from pathlib import Path

pasta = Path("dados")
pasta.mkdir(exist_ok=True)
arquivo = pasta / "gastos.json"

arquivo.write_text(json.dumps(gastos, ensure_ascii=False, indent=2), encoding="utf-8")
gastos = json.loads(arquivo.read_text(encoding="utf-8"))
```

- `Path` monta caminhos que funcionam em Windows, Linux e Mac.
- `encoding="utf-8"` evita os famosos "Ã§Ã£o".
- `ensure_ascii=False` mantém os acentos legíveis no arquivo.

## JSONL: um registro por linha

Para dados que crescem, como logs e exemplos de avaliação, usa-se **JSONL**: cada linha é um JSON completo. Dá para acrescentar no final sem reescrever tudo, e ler sem carregar o arquivo inteiro.

```python
with open("log.jsonl", "a", encoding="utf-8") as f:
    f.write(json.dumps(evento, ensure_ascii=False) + "\n")
```

O `with` fecha o arquivo sozinho, mesmo se der erro no meio.

:::codigo Ler JSONL com linhas quebradas
import json
# Devolva a lista de registros válidos e a quantidade de linhas com defeito.
# Ignore linhas vazias (não contam como defeito).

def ler_jsonl(texto):
    registros, defeitos = [], 0
    return registros, defeitos

exemplo = '{"id": 1}\n\nisto não é json\n{"id": 2}'
print(ler_jsonl(exemplo))
---teste---
assert ler_jsonl('{"id": 1}\n\nisto não é json\n{"id": 2}') == ([{"id": 1}, {"id": 2}], 1)
assert ler_jsonl("") == ([], 0)
---solucao---
import json

def ler_jsonl(texto):
    registros, defeitos = [], 0
    for linha in texto.splitlines():
        if not linha.strip():
            continue
        try:
            registros.append(json.loads(linha))
        except json.JSONDecodeError:
            defeitos += 1
    return registros, defeitos

exemplo = '{"id": 1}\n\nisto não é json\n{"id": 2}'
print(ler_jsonl(exemplo))
:::

:::quiz
? Por que logs costumam usar JSONL em vez de um JSON único?
- Porque ocupa menos espaço
+ Porque dá para acrescentar uma linha sem reescrever o arquivo todo
- Porque JSON não aceita listas
! E se uma linha corromper, as outras continuam legíveis.
:::
:::cartas
O que é JSONL? :: Arquivo em que cada linha é um JSON completo. Bom para logs e conjuntos de avaliação.
:::

:::aula Classes, dataclasses e tipos | 30
Uma **classe** junta dados e as funções que mexem neles. Use quando os mesmos dados viajam juntos por várias funções.

```python
from dataclasses import dataclass, field

@dataclass
class Conversa:
    modelo: str
    mensagens: list[dict] = field(default_factory=list)

    def adicionar(self, papel: str, texto: str) -> None:
        self.mensagens.append({"role": papel, "content": texto})

    @property
    def tamanho(self) -> int:
        return sum(len(m["content"]) for m in self.mensagens)
```

`self` é o objeto em questão. `@dataclass` escreve por você o código repetitivo de criação e comparação.

> **Armadilha clássica:** nunca use `mensagens: list = []` como padrão. A mesma lista seria compartilhada por todos os objetos. Por isso existe `default_factory`.

## Tipos são documentação que a máquina confere

`def custo(tokens: int) -> float` diz o que entra e o que sai. O Python não obriga, mas o editor avisa quando você erra, e agentes de IA acertam muito mais em código com tipos.

## Pydantic: tipos que validam

Na fronteira do sistema, com dados vindos de usuários, APIs ou LLMs, você precisa que o tipo seja **conferido de verdade**. Pydantic faz isso:

```python
from pydantic import BaseModel, Field

class Gasto(BaseModel):
    descricao: str
    valor: float = Field(gt=0)
    categoria: str = "outros"

Gasto.model_validate({"descricao": "café", "valor": "7.50"})  # converte para 7.5
Gasto.model_validate({"descricao": "café", "valor": -1})      # ValidationError
```

Guarde esse nome. É com Pydantic que você vai obrigar um LLM a responder no formato certo.

:::codigo Histórico com limite
from dataclasses import dataclass, field

# Um chat não pode crescer para sempre.
# Complete recortar(): mantenha as mensagens mais RECENTES cuja soma
# de caracteres não passe de limite. Devolva a lista em ordem original.

@dataclass
class Conversa:
    limite: int
    mensagens: list[str] = field(default_factory=list)

    def recortar(self) -> list[str]:
        return self.mensagens

c = Conversa(10, ["aaaaa", "bbbb", "cccc"])
print(c.recortar())
---teste---
assert Conversa(10, ["aaaaa", "bbbb", "cccc"]).recortar() == ["bbbb", "cccc"]
assert Conversa(100, ["a", "b"]).recortar() == ["a", "b"]
assert Conversa(2, ["aaaa"]).recortar() == []
assert Conversa(5).mensagens is not Conversa(5).mensagens
---solucao---
from dataclasses import dataclass, field

@dataclass
class Conversa:
    limite: int
    mensagens: list[str] = field(default_factory=list)

    def recortar(self) -> list[str]:
        cabem, total = [], 0
        for m in reversed(self.mensagens):
            if total + len(m) > self.limite:
                break
            cabem.append(m)
            total += len(m)
        return cabem[::-1]

c = Conversa(10, ["aaaaa", "bbbb", "cccc"])
print(c.recortar())
:::

:::quiz
? Qual a diferença entre anotação de tipo e Pydantic?
- Nenhuma
+ A anotação é um aviso para pessoas e editores. O Pydantic confere os dados durante a execução
- Pydantic só funciona com números
! Dentro do seu código, anotações bastam. Na fronteira, com dados de fora, valide.
:::
:::cartas
Por que usar default_factory em dataclass? :: Para cada objeto ter sua própria lista, em vez de todos dividirem a mesma.
Onde usar Pydantic? :: Na fronteira: dados vindos de usuário, API ou LLM.
:::

:::aula Testes: a habilidade que a IA valorizou | 30
Quando um agente escreve 300 linhas em um minuto, a pergunta deixa de ser "quem escreve?" e passa a ser "**como sabemos que está certo?**". A resposta são testes.

Com `pytest`, um teste é uma função que começa com `test_`:

```python
# tests/test_gastos.py
from gastos import total_por_categoria

def test_soma_por_categoria():
    gastos = [{"categoria": "comida", "valor": 10}, {"categoria": "comida", "valor": 5}]
    assert total_por_categoria(gastos) == {"comida": 15}

def test_lista_vazia():
    assert total_por_categoria([]) == {}
```

```bash
uv add --dev pytest
uv run pytest
```

## O que testar

1. **O caminho feliz:** o uso normal.
2. **As bordas:** vazio, zero, um item, limite exato.
3. **Entradas ruins:** texto onde devia haver número.
4. **Cada bug que você achar:** escreva o teste que falha, depois corrija. Ele nunca volta.

## Código testável

Separe **cálculo** de **mundo externo**. Uma função que lê arquivo, chama API, calcula e imprime é impossível de testar sem internet. Quatro funções pequenas são fáceis.

Para código que chama um LLM, você passa a função de chamada como parâmetro e, no teste, entrega uma versão falsa:

```python
def resumir(texto, chamar_llm):
    return chamar_llm(f"Resuma em uma frase: {texto}").strip()

def test_resumir_remove_espacos():
    assert resumir("...", lambda prompt: "  curto \n") == "curto"
```

:::codigo Escreva os testes
# A função abaixo tem um defeito. Encontre-o escrevendo testes,
# depois corrija a função.
# Promessa: devolve a média das notas, ignorando None. Sem notas, devolve 0.

def media(notas):
    validas = [n for n in notas if n]
    if not validas:
        return 0
    return sum(validas) / len(validas)

# seus asserts aqui
assert media([8, 6]) == 7
---teste---
assert media([10, None]) == 10
assert media([]) == 0
assert media([None]) == 0
assert media([0, 10]) == 5, "Uma nota zero é válida! 'if n' descarta o zero"
---solucao---
def media(notas):
    validas = [n for n in notas if n is not None]
    if not validas:
        return 0
    return sum(validas) / len(validas)

assert media([8, 6]) == 7
assert media([0, 10]) == 5
assert media([10, None]) == 10
:::

:::quiz
? Você achou um bug. Qual o primeiro passo?
- Corrigir rápido e seguir
+ Escrever um teste que falha por causa dele, e então corrigir
- Reescrever a função toda
! O teste prova que você entendeu o defeito e impede que ele volte.
? Como testar uma função que chama um LLM pago?
- Não dá para testar
- Chamando a API em cada teste
+ Passando uma função falsa no lugar da chamada real
! Isso testa o seu código. A qualidade da resposta do modelo se mede com evals, em outro módulo.
:::
:::cartas
Quatro coisas para testar sempre :: Caminho feliz, bordas (vazio, zero, limite), entradas ruins e cada bug já encontrado.
Como deixar código testável? :: Separar cálculo de mundo externo e receber dependências por parâmetro.
:::

:::recursos
livro | Python Fluente, 2ª edição | Luciano Ramalho | pt | grátis | https://pythonfluente.com/ | De um brasileiro, referência mundial. Leia agora os capítulos 1, 2, 3 e 5.
livro | Robust Python | Patrick Viafore, O'Reilly | en | pago | https://www.oreilly.com/library/view/robust-python/9781098100650/ | Tipos e código que aguenta mudança. Opcional.
curso | Live de Python | Eduardo Mendes (dunossauro) | pt | grátis | https://www.youtube.com/@Dunossauro | Aulas longas e profundas. Busque os episódios sobre pytest, tipos e exceções.
leitura | Documentação do pytest: Get Started | pytest | en | grátis | https://docs.pytest.org/en/stable/getting-started.html | Curta e suficiente para começar.
leitura | Documentação do Pydantic: Models | Pydantic | en | grátis | https://docs.pydantic.dev/latest/concepts/models/ | Você vai voltar aqui muitas vezes.

:::projeto extrato | Leitor de extrato bancário | essencial | 12
**O que é.** Um pacote Python que lê o CSV exportado pelo seu banco, classifica cada gasto por regras e gera um resumo mensal em JSON e Markdown.

**Passos**
1. Crie o projeto com `uv init --package extrato`.
2. Modele `Transacao` com Pydantic: data, descrição, valor.
3. Escreva um leitor por formato de banco. Comece com um.
4. Classifique por regras guardadas em um arquivo, não no código.
5. Escreva os testes junto com cada função.

**Pronto quando**
- `uv run pytest` passa, com pelo menos 15 testes.
- Linhas com defeito são contadas e relatadas, sem derrubar o programa.
- O repositório usa **dados inventados**. Nunca suba seu extrato real.

**Para depois.** No módulo LLMs, você troca as regras por um modelo e compara o resultado.

:::projeto cli | Uma ferramenta de linha de comando sua | extra | 8
**O que é.** Um comando que resolve uma chatice sua: renomear arquivos em lote, organizar a pasta de downloads, gerar a estrutura de um relatório da faculdade.

**Pronto quando**
- Instala com `uv tool install` a partir do GitHub.
- Tem `--help` claro e uma opção para simular sem alterar nada.
- Alguém além de você usou, e você corrigiu algo por causa disso.

:::post zero | Ensinar: o bug do zero
Este código Python tem um bug. Você acha?

validas = [n for n in notas if n]

Era para ignorar notas vazias (None). Só que ignora também a nota 0.

Em Python, 0, "" e [] contam como falso.

O certo: if n is not None

Descobri escrevendo um teste com nota zero. Sem o teste, a média de um aluno ia sair errada e ninguém ia perceber.

:::post testes | Opinião: testes valem mais agora
Quanto mais código a IA escreve, mais eu quero aprender testes.

Escrever ficou barato. Saber se está certo continua caro.

No meu último projeto fiz [N] testes. Eles pegaram [N] erros, incluindo [o mais curioso].

Você testa seus projetos pessoais ou só no trabalho?
