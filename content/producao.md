:::plano
5 | Aulas daqui
15 | Docker e Machine Learning/LLM Zoomcamp
25 | Colocar no ar e operar

:::aula Docker: funciona na minha máquina e na sua | 30
Seu programa depende de versão de Python, bibliotecas e configurações. **Docker** empacota tudo em uma **imagem**, que roda igual em qualquer lugar. Uma imagem em execução é um **contêiner**.

```dockerfile
FROM python:3.13-slim
COPY --from=ghcr.io/astral-sh/uv:latest /uv /bin/
WORKDIR /app

# dependências primeiro: mudam pouco, ficam em cache
COPY pyproject.toml uv.lock ./
RUN uv sync --frozen --no-dev

COPY . .
RUN useradd app && chown -R app /app
USER app
CMD ["uv", "run", "--no-sync", "fastapi", "run", "main.py", "--port", "8000"]
```

```bash
docker build -t minha-api .
docker run -p 8000:8000 --env-file .env minha-api
```

Três detalhes que separam amador de profissional:

1. **Ordem das camadas.** Copiar o código por último evita reinstalar tudo a cada mudança.
2. **Usuário comum**, não administrador, dentro do contêiner.
3. **Segredos fora da imagem.** Entram na execução, por variável de ambiente. Crie um `.dockerignore` com `.env`.

## Vários serviços juntos

`docker compose` sobe API, banco e o que mais precisar com um comando:

```yaml
services:
  api:
    build: .
    ports: ["8000:8000"]
    env_file: .env
    depends_on: [db]
  db:
    image: pgvector/pgvector:pg17
    environment: { POSTGRES_PASSWORD: local }
    volumes: ["dados:/var/lib/postgresql/data"]
volumes: { dados: {} }
```

:::quiz
? Por que copiar `pyproject.toml` e instalar dependências antes de copiar o código?
+ Para reaproveitar o cache e não reinstalar tudo a cada mudança no código
- Porque o Docker exige
- Para a imagem ficar mais segura
! Cada instrução é uma camada. Se nada mudou nela nem antes dela, o Docker a reutiliza.
:::
:::cartas
Imagem e contêiner :: Imagem é o pacote pronto. Contêiner é a imagem em execução.
Três cuidados em um Dockerfile :: Dependências antes do código, usuário comum e segredos fora da imagem.
:::

:::aula CI/CD: o robô que não esquece | 25
**CI** (integração contínua) roda seus testes a cada push. **CD** (entrega contínua) publica quando passam. Você para de depender da própria memória às onze da noite.

```yaml
# .github/workflows/ci.yml
name: ci
on: [push, pull_request]
jobs:
  testes:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: astral-sh/setup-uv@v5
      - run: uv sync
      - run: uv run ruff check .
      - run: uv run pytest
      - run: uv run python evals/rapido.py --minimo 0.85
        env:
          LLM_CHAVE: ${{ secrets.LLM_CHAVE }}
```

A última etapa é o que torna este CI um CI **de IA**: se a qualidade cair abaixo de 85%, o merge não acontece.

## Onde publicar

| Opção | Para quem | Observação |
|---|---|---|
| Hugging Face Spaces | Demonstrações | Gratuito para começar, visível para a comunidade |
| Render, Railway, Fly.io | Projetos pequenos | Simples, com planos que mudam. Confira o preço |
| AWS, Google Cloud, Azure | O que as vagas pedem | Mais complexo. Aprenda **uma** |

Para vagas no Brasil, conhecer o básico de uma das três grandes nuvens faz diferença. Os conceitos se repetem: computação, armazenamento, banco gerenciado, permissões.

> **Antes de criar conta em nuvem:** configure um **alerta de orçamento** baixo, como R$ 20. Todo ano estudantes recebem contas altas por esquecer uma máquina ligada.

:::quiz
? O que muda no CI de um sistema com LLM?
- Nada
+ Além dos testes, uma avaliação rápida barra queda de qualidade
- Os testes comuns deixam de ser necessários
! Teste verifica o código. Eval verifica o comportamento. Você precisa dos dois.
:::
:::cartas
CI e CD :: CI testa a cada mudança. CD publica o que passou.
Primeira coisa ao criar conta em nuvem :: Alerta de orçamento.
:::

:::aula Observabilidade: ver o que acontece lá dentro | 25
Um sistema com LLM pode devolver `200 OK` com uma resposta completamente errada. Monitorar só se o servidor está de pé não basta.

Registre um **rastro** (*trace*) de cada pedido, com cada etapa dentro:

```
pergunta "posso trancar em maio?"        2,9 s   R$ 0,011
├─ busca híbrida                          0,2 s   20 trechos
├─ reranker                               0,3 s   5 trechos
└─ geração                                2,4 s   3.120 entrada, 180 saída
```

Com isso você responde: por que demorou? Que trecho ele leu? Qual versão do prompt estava no ar?

## O que registrar

- Versão do prompt e do modelo.
- Trechos recuperados e ferramentas chamadas.
- Tokens, custo e tempo de cada etapa.
- Sinal do usuário: joinha, correção, pergunta repetida, abandono.

Ferramentas como Langfuse (aberta) e Phoenix fazem isso. O padrão da indústria chama-se **OpenTelemetry**.

Cuidado com **dados pessoais** nos rastros. Mascare CPF, e-mail e telefone antes de gravar e defina por quanto tempo guarda.

## Do rastro ao eval

O ciclo completo: usuários reclamam → você acha o rastro → vira caso de avaliação → você corrige → o eval impede que volte. Esse ciclo é o trabalho diário de um engenheiro de IA.

:::codigo Percentil 95
import math
# A média esconde os lentos. Calcule o percentil: ordene os valores e pegue
# o da posição ceil(p/100 * n), contando a partir de 1.

def percentil(valores, p):
    return 0

tempos = [0.8]*18 + [6.0, 9.0]
print("média", sum(tempos)/len(tempos), "p95", percentil(tempos, 95))
---teste---
assert percentil([0.8]*18 + [6.0, 9.0], 95) == 6.0
assert percentil([0.8]*18 + [6.0, 9.0], 50) == 0.8
assert percentil([3, 1, 2], 100) == 3, "Ordene antes"
---solucao---
import math

def percentil(valores, p):
    ordenados = sorted(valores)
    return ordenados[math.ceil(p / 100 * len(ordenados)) - 1]

tempos = [0.8]*18 + [6.0, 9.0]
print("média", sum(tempos)/len(tempos), "p95", percentil(tempos, 95))
:::

:::quiz
? Seu painel mostra 100% de disponibilidade, mas os usuários reclamam. O que falta?
+ Medir a qualidade das respostas e rastrear cada etapa
- Um servidor maior
- Mais logs de erro 500
! Em IA, a falha mais comum é silenciosa: tudo responde, e a resposta está errada.
:::
:::cartas
O que é um trace? :: O registro de um pedido com todas as suas etapas, tempos, custos e dados usados.
Como um erro em produção vira melhoria permanente? :: Rastro, caso de avaliação, correção, e o eval impede que volte.
:::

:::aula Custo e velocidade | 25
Antes de otimizar, calcule:

`custo mensal = pedidos por mês × (tokens de entrada × preço + tokens de saída × preço)`

Saída costuma custar várias vezes mais que entrada. Depois, corte nesta ordem:

1. **Menos texto.** Prompt enxuto, 5 trechos em vez de 20, resposta com limite.
2. **Cache de prompt** para o começo fixo.
3. **Modelo menor** onde o eval mostrar que basta.
4. **Roteamento:** pergunta fácil vai para o modelo barato, difícil vai para o caro.
5. **Lote** para o que não tem pressa.
6. **Nenhum modelo:** regra, SQL ou resposta pronta.

Cada corte passa pelo eval. Economia que derruba a qualidade é prejuízo.

## Velocidade percebida

As pessoas toleram esperar quando veem progresso. Streaming, mostrar "consultando o regimento..." e rodar buscas em paralelo mudam a sensação sem mudar o modelo.

## Falhar bem

O provedor vai cair. Planeje: tempo limite, nova tentativa com espera, modelo reserva de outro provedor e, no fim, uma mensagem honesta com um caminho alternativo.

:::codigo Roteador com economia
# 1.000 pedidos. Fáceis vão para o modelo barato, difíceis para o caro.
# Devolva o custo com roteamento e a economia em % (inteiro) sobre usar só o caro.

def economia(faceis, dificeis, custo_barato, custo_caro):
    return 0, 0

print(economia(800, 200, 0.002, 0.02))
---teste---
c, e = economia(800, 200, 0.002, 0.02)
assert abs(c - 5.6) < 1e-9 and e == 72, (c, e)
---solucao---
def economia(faceis, dificeis, custo_barato, custo_caro):
    com_rota = faceis * custo_barato + dificeis * custo_caro
    so_caro = (faceis + dificeis) * custo_caro
    return com_rota, round(100 * (1 - com_rota / so_caro))

print(economia(800, 200, 0.002, 0.02))
:::

:::quiz
? Você quer reduzir custo trocando para um modelo menor. O que decide?
+ O resultado dos evals com o modelo menor
- O preço da tabela
- A opinião da comunidade
! No seu caso específico, o menor pode empatar ou desabar. Só medindo.
:::
:::cartas
Primeira forma de cortar custo de LLM :: Mandar e gerar menos texto.
O que é roteamento de modelos? :: Mandar o fácil para um modelo barato e o difícil para um caro.
:::

:::recursos
leitura | Docker: guia de início | Docker | en | grátis | https://docs.docker.com/get-started/ | Oficial e direto. O FastAPI do Zero também tem uma aula de Docker em português.
curso | Machine Learning Zoomcamp | DataTalksClub | en | grátis | https://github.com/DataTalksClub/machine-learning-zoomcamp | Veja os módulos de deploy, com Docker e nuvem.
curso | LLM Zoomcamp, módulo de monitoramento | DataTalksClub | en | grátis | https://github.com/DataTalksClub/llm-zoomcamp | Métricas, retorno do usuário e painéis.
livro | Projetando Sistemas de Machine Learning | Chip Huyen, Alta Books | pt | pago | https://minhabiblioteca.com.br/catalogo/livro/86043/projetando-sistemas-de-machine-learning | Clássico sobre levar modelos à produção.
leitura | Documentação do Langfuse | Langfuse | en | grátis | https://langfuse.com/docs | Ferramenta aberta para rastros, versões de prompt e evals.

:::projeto no-ar | Seu melhor projeto em produção | essencial | 22
**O que é.** Leve o RAG ou o agente para um endereço público, com tudo o que um time esperaria.

**Passos**
1. Dockerize e suba com `docker compose` localmente.
2. CI com testes, checagem de estilo e eval rápido.
3. Publique. Configure alerta de orçamento e limite de uso por pessoa.
4. Rastreie cada pedido e monte um painel: volume, p95, custo, taxa de "não encontrei".
5. Opere por **duas semanas**. Registre cada incidente em `INCIDENTES.md`.

**Pronto quando**
- Está no ar, com pelo menos 20 pessoas tendo usado.
- O painel aparece no README.
- Há pelo menos dois incidentes descritos: o que houve, impacto, causa, o que mudou.

**Por que se destaca.** "Operei em produção" é a frase que quase nenhum candidato júnior consegue dizer.

:::projeto corte | Corte de custo pela metade | extra | 6
**O que é.** Reduza em 50% o custo do seu sistema sem cair nos evals.

**Pronto quando**
- Uma tabela mostra cada tentativa, economia e efeito na qualidade.
- Inclui pelo menos uma ideia que não funcionou.

:::post silencioso | Ensinar: a falha que não aparece no log
O erro mais perigoso de um sistema com IA não aparece no log.

Servidor no ar. Status 200. Zero exceções.

E a resposta, errada.

Por isso eu registro cada etapa: o que foi buscado, o que o modelo leu, qual versão do prompt respondeu.

Semana passada isso me mostrou que [seu caso].

:::post incidente | Mostrar: meu primeiro incidente
Meu projeto caiu em produção. Foi ótimo.

O que houve: [ ]
Quem sentiu: [ ]
Causa: [ ]
O que mudei: [ ]

Escrevi um relatório como os de empresas, sem culpar ninguém, nem a mim.

Tutorial nenhum ensina o que [duas semanas] de operação ensinam.
