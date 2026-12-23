:::plano
5 | Aulas e laboratório daqui
20 | Curso FastAPI do Zero
15 | Projeto publicado

:::aula Como a web conversa | 25
Uma **API** é um balcão de atendimento entre programas. Você faz um pedido em um formato combinado e recebe uma resposta. O combinado da web é o **HTTP**.

Um pedido tem quatro partes:

| Parte | Exemplo |
|---|---|
| Método | `GET` (ler), `POST` (criar), `PUT` (substituir), `DELETE` (apagar) |
| Endereço | `https://api.exemplo.com/gastos/42` |
| Cabeçalhos | `Authorization: Bearer minha-chave` |
| Corpo | `{"valor": 12.5}` (em POST e PUT) |

A resposta traz um **código de status**:

- **2xx** deu certo. `200` ok, `201` criado.
- **4xx** o erro é de quem pediu. `400` pedido malformado, `401` sem credencial, `404` não existe, `429` pedidos demais.
- **5xx** o erro é do servidor. `500` quebrou, `503` fora do ar.

Essa divisão decide o que fazer: em `429` e `5xx` vale **tentar de novo** com espera. Em `400` e `401`, repetir não adianta. Corrija o pedido.

## Chamando uma API

```python
import httpx

r = httpx.get("https://brasilapi.com.br/api/cep/v1/01310100", timeout=10)
r.raise_for_status()      # transforma 4xx e 5xx em erro
print(r.json()["street"])
```

Sempre defina `timeout`. Sem ele, um servidor travado trava você também.

:::codigo Vale tentar de novo?
# Devolva "ok", "tentar de novo" ou "corrigir o pedido" conforme o status.

def decidir(status):
    return "ok"

---teste---
assert decidir(200) == "ok" and decidir(201) == "ok"
assert decidir(429) == "tentar de novo", "429 é excesso de pedidos: espere e repita"
assert decidir(503) == "tentar de novo"
assert decidir(401) == "corrigir o pedido" and decidir(404) == "corrigir o pedido"
---solucao---
def decidir(status):
    if 200 <= status < 300:
        return "ok"
    if status == 429 or status >= 500:
        return "tentar de novo"
    return "corrigir o pedido"
:::

:::quiz
? Sua chamada a um LLM devolve 401. O que fazer?
- Tentar de novo em 2 segundos
+ Conferir a chave de API, porque 401 é problema de credencial
- Esperar o servidor voltar
! Códigos 4xx apontam para o seu pedido, com exceção do 429, em que esperar resolve.
:::
:::cartas
4xx ou 5xx: de quem é o erro? :: 4xx é de quem fez o pedido. 5xx é do servidor.
Em quais status vale tentar de novo? :: 429 e 5xx, com espera crescente.
:::

:::aula Sua API com FastAPI | 30
FastAPI é o padrão para expor sistemas de IA em Python. Ele usa os tipos que você já escreve para validar a entrada e gerar a documentação.

```python
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field

app = FastAPI()
banco: dict[int, dict] = {}

class NovoGasto(BaseModel):
    descricao: str = Field(min_length=1, max_length=200)
    valor: float = Field(gt=0)

@app.post("/gastos", status_code=201)
def criar(gasto: NovoGasto):
    novo_id = len(banco) + 1
    banco[novo_id] = gasto.model_dump()
    return {"id": novo_id, **banco[novo_id]}

@app.get("/gastos/{gasto_id}")
def ler(gasto_id: int):
    if gasto_id not in banco:
        raise HTTPException(404, "gasto não encontrado")
    return banco[gasto_id]
```

```bash
uv add "fastapi[standard]"
uv run fastapi dev main.py
```

Abra `http://localhost:8000/docs`. A documentação interativa já está pronta, e você testa tudo por ali.

Repare no que você **não** escreveu: conferir se o valor é número, se é positivo, se a descrição veio. O tipo cuida disso e devolve `422` com a explicação.

## Organização

- **Rota** recebe o pedido e devolve a resposta. Nada de regra de negócio nela.
- **Serviço** tem a lógica, em funções puras que você testa sem servidor.
- **Repositório** fala com o banco.

Três arquivos pequenos. É suficiente por muito tempo.

## Testar sem subir o servidor

```python
from fastapi.testclient import TestClient
cliente = TestClient(app)

def test_valor_negativo():
    r = cliente.post("/gastos", json={"descricao": "x", "valor": -1})
    assert r.status_code == 422
```

:::quiz
? Um usuário envia `valor: -5` para a API acima. O que acontece?
- O gasto é salvo negativo
+ FastAPI devolve 422 e explica o campo inválido
- O servidor quebra com 500
! O `Field(gt=0)` do Pydantic valida antes de a sua função rodar.
? Onde deve ficar o cálculo do total mensal?
- Dentro da função da rota
+ Em uma função de serviço, sem depender do FastAPI
- No banco de dados
! Assim você testa a regra diretamente e pode reutilizá-la em um script ou em um agente.
:::
:::cartas
O que o FastAPI faz com os tipos que você escreve? :: Valida a entrada, converte os dados e gera a documentação em /docs.
Três camadas de uma API simples :: Rota (pedido e resposta), serviço (lógica) e repositório (banco).
:::

:::aula Esperar sem travar: async | 25
Uma chamada a um LLM leva segundos, e quase todo esse tempo é **espera**. Se você precisa de 20 respostas, uma de cada vez são 20 esperas em fila. Com `async`, elas esperam juntas.

Pense em um garçom. Ele não fica parado na cozinha até o prato sair. Anota o pedido, atende outra mesa e volta quando chamam. `await` é o momento em que ele diz "vou atender outra mesa enquanto isso".

```python
import asyncio, httpx

async def buscar(cliente, cep):
    r = await cliente.get(f"https://brasilapi.com.br/api/cep/v1/{cep}")
    return r.json()

async def main():
    async with httpx.AsyncClient(timeout=10) as cliente:
        return await asyncio.gather(*(buscar(cliente, c) for c in ceps))
```

## Limite a quantidade

Mil chamadas ao mesmo tempo rendem um `429`. Um **semáforo** deixa passar só algumas por vez:

:::codigo Dez tarefas, três por vez
import asyncio

# Rode todas as tarefas respeitando o limite de simultâneas.
# Dica: async with semaforo: ... deixa entrar só "limite" por vez.

async def rodar_com_limite(tarefas, limite):
    semaforo = asyncio.Semaphore(limite)
    async def uma(tarefa):
        return await tarefa()
    return await asyncio.gather(*(uma(t) for t in tarefas))

---teste---
ativos = pico = 0
def criar(i):
    async def t():
        global ativos, pico
        ativos += 1; pico = max(pico, ativos)
        await asyncio.sleep(0.01)
        ativos -= 1
        return i
    return t
res = await rodar_com_limite([criar(i) for i in range(10)], 3)
assert res == list(range(10)), "A ordem dos resultados deve ser mantida"
assert pico <= 3, f"Chegou a {pico} ao mesmo tempo"
assert pico > 1, "Rode mais de uma por vez"
---solucao---
import asyncio

async def rodar_com_limite(tarefas, limite):
    semaforo = asyncio.Semaphore(limite)
    async def uma(tarefa):
        async with semaforo:
            return await tarefa()
    return await asyncio.gather(*(uma(t) for t in tarefas))
:::
> `async` ajuda quando o programa **espera** (rede, banco, arquivo). Para cálculo pesado não muda nada, porque não há espera para aproveitar.

:::quiz
? Em qual caso async ajuda?
- Somar dez milhões de números
+ Fazer 50 chamadas a uma API de LLM
- Ordenar uma lista grande
! async aproveita o tempo de espera. Cálculo puro ocupa o processador o tempo todo.
:::
:::cartas
Quando async ajuda? :: Quando o programa espera por rede, banco ou arquivo. Não acelera cálculo.
Para que serve um semáforo? :: Limitar quantas tarefas rodam ao mesmo tempo, evitando erro 429.
:::

:::recursos
curso | FastAPI do Zero | Eduardo Mendes (dunossauro) | pt | grátis | https://fastapidozero.dunossauro.com/ | O melhor recurso em português: testes, banco, autenticação, Docker e deploy.
leitura | Tutorial oficial do FastAPI | FastAPI | pt | grátis | https://fastapi.tiangolo.com/pt/tutorial/ | Documentação exemplar, com tradução. Tenha sempre aberta.
leitura | An overview of HTTP | MDN | pt | grátis | https://developer.mozilla.org/pt-BR/docs/Web/HTTP/Guides/Overview | Para entender o que passa pelo fio.
leitura | BrasilAPI | BrasilAPI | pt | grátis | https://brasilapi.com.br/docs | CEP, CNPJ, feriados e bancos, sem chave. Ótima para praticar.
livro | Architecture Patterns with Python | Percival e Gregory | en | grátis | https://www.cosmicpython.com/ | Quando seu projeto crescer. Leia os capítulos 1 a 4.

:::projeto api-publica | Uma API sua, no ar | essencial | 15
**O que é.** Transforme o leitor de extrato ou o projeto de dados públicos em uma API com banco PostgreSQL, testes e endereço público.

**Passos**
1. Desenhe as rotas no papel antes de programar.
2. Implemente com FastAPI, separando rota, serviço e repositório.
3. Teste com `TestClient`, incluindo entradas inválidas.
4. Proteja a escrita com uma chave simples no cabeçalho.
5. Publique em um serviço com plano gratuito e confira o limite do plano antes.

**Pronto quando**
- O README tem o link funcionando e um exemplo de chamada com `curl`.
- `/docs` está legível, com descrições suas.
- Os testes rodam sozinhos a cada push (GitHub Actions).

:::projeto bot | Bot de Telegram útil | extra | 8
**O que é.** Um bot que consulta CEP, feriados ou a sua API e responde em português.

**Pronto quando**
- Responde com uma mensagem clara quando a API externa cai.
- O token está em variável de ambiente.
- Três pessoas usaram por uma semana e você anotou o que pediram.

:::post status | Ensinar: 4xx e 5xx
Um jeito rápido de saber de quem é o erro em uma API:

4xx: o erro é de quem pediu.
5xx: o erro é do servidor.

Por que importa? Porque decide o que fazer.

401? Conferir a chave. Repetir não adianta.
503? Esperar e tentar de novo.

A exceção é o 429: é "culpa sua" (pedidos demais), mas esperar resolve.

:::post garcom | Ensinar: async com um garçom
Entendi async em Python pensando em um garçom.

Garçom ruim: anota o pedido, vai à cozinha e fica parado até o prato sair.

Garçom bom: anota, atende outra mesa e volta quando chamam.

await é o "vou atender outra mesa enquanto isso".

No meu projeto, [N] chamadas caíram de [X]s para [Y]s só com isso.
