:::plano
4 | Aulas daqui
6 | Curso sobre agentes de programação
15 | Projeto construído com um agente

:::aula O que mudou no trabalho de quem programa | 20
Agentes de programação, como Claude Code, Codex, Cursor e Copilot em modo agente, leem o projeto, editam arquivos, rodam testes e abrem pull requests. O trabalho deixou de ser digitar e passou a ser **decidir, especificar e conferir**.

Números para calibrar, da pesquisa do Stack Overflow de 2026:

- **83%** dos desenvolvedores usam IA de alguma forma.
- **48%** só confiam no resultado quando é fácil de verificar.
- **6,6%** confiam para muitas tarefas, incluindo decisões importantes.
- **76%** validam rodando o código localmente.

Ou seja: quase todos usam, e quem trabalha a sério confere.

## Onde agentes ajudam e onde atrapalham

| Delegue sem medo | Fique no comando |
|---|---|
| Código repetitivo com padrão claro | Arquitetura e modelagem de dados |
| Testes de casos que você listou | Decidir **o que** testar |
| Migrações mecânicas | Autenticação, pagamento, dados pessoais |
| Explicar código desconhecido | Requisito ambíguo |
| Protótipo descartável | Código que você não saberia revisar |

A última linha é a mais importante. **Se você não consegue revisar, não está pronto para delegar.** Peça para o agente ensinar primeiro.

## E as vagas de júnior?

Ficaram mais disputadas. Um estudo de Stanford de 2025 estimou queda relativa de 13% no emprego de pessoas de 22 a 25 anos nas ocupações mais expostas à IA. Seria desonesto esconder isso. A tarefa simples que ensinava o júnior agora vai para um agente.

A resposta deste programa é chegar com o que se esperava de alguém com mais experiência: projetos no ar, testes, avaliação e a capacidade de explicar decisões.

:::quiz
? Um agente gerou um módulo de criptografia que você não entende. O que fazer?
- Aceitar, se os testes passam
+ Não usar até entender ou ter revisão de quem entende. Preferir uma biblioteca consagrada
- Pedir para outro agente aprovar
! Se você não sabe revisar, não sabe quando está errado. Em segurança, isso é inaceitável.
:::
:::cartas
Qual a regra para decidir se pode delegar a um agente? :: Se você consegue revisar o resultado. Se não consegue, aprenda antes.
Para onde foi o trabalho de quem programa? :: Decidir o que fazer, especificar com clareza e conferir o resultado.
:::

:::aula Especificar antes de pedir | 25
Compare dois pedidos:

> Faz um sistema de login.

> Adicione login por e-mail e senha à API em `app/`. Use a tabela `usuarios` que já existe. Senhas com argon2. Token expira em 1 hora. Cinco tentativas erradas bloqueiam por 15 minutos. Não mexa nas rotas de gastos. Escreva testes para senha errada, usuário inexistente (mesma mensagem) e bloqueio. Rode `uv run pytest` no final.

O segundo dá trabalho para escrever. Esse trabalho **é** a engenharia.

## Modelo de especificação

```
# Objetivo
Uma frase: quem precisa do quê, e por quê.

# Contexto
Arquivos relevantes, decisões já tomadas, exemplos a seguir.

# Requisitos
- Comportamentos observáveis, um por linha

# Fora do escopo
- O que NÃO mudar

# Pronto quando
- Testes e comandos que provam que funciona
```

"Fora do escopo" e "Pronto quando" são as partes que iniciantes esquecem, e as que mais evitam retrabalho.

## Instruções permanentes do projeto

Agentes leem um arquivo na raiz do repositório, como `AGENTS.md` ou `CLAUDE.md`, a cada sessão. Coloque nele o que você cansou de repetir: como rodar os testes, padrões de nome, o que nunca fazer. Mantenha curto. Cada linha disputa a atenção do modelo.

:::quiz
? Qual parte da especificação mais evita que o agente altere código que não devia?
- Objetivo
+ Fora do escopo
- Contexto
! Agentes tendem a "melhorar" o que encontram pelo caminho. Limite explícito resolve boa parte.
:::
:::cartas
Cinco partes de uma boa especificação :: Objetivo, contexto, requisitos, fora do escopo e pronto quando.
O que colocar no AGENTS.md ou CLAUDE.md? :: O que você repetiria em toda sessão: como testar, padrões e proibições. Curto.
:::

:::aula O ciclo: planejar, executar, conferir | 25
Um fluxo que funciona em projetos reais:

1. **Commit limpo.** Se der errado, você volta em um comando.
2. **Peça um plano**, sem código. Leia e corrija. Consertar um plano custa um minuto.
3. **Execute em passos pequenos.** Um passo, um commit.
4. **Rode os testes** e use o sistema você mesmo.
5. **Leia o diff inteiro** antes de aceitar.
6. **Limpe a conversa** ao mudar de assunto. Contexto antigo confunde.

## Como revisar código que você não escreveu

Leia nesta ordem:

1. **Os testes.** Eles descrevem o que o código promete. Algum foi apagado ou enfraquecido para passar?
2. **As fronteiras.** O que acontece com entrada vazia, repetida, gigante ou maldosa?
3. **As dependências novas.** O pacote existe mesmo? É mantido? Modelos já sugeriram nomes de bibliotecas inexistentes, e golpistas registram esses nomes.
4. **O que sobrou.** Código duplicado, abstração sem uso, `except` que engole erro.

> **Pergunta final antes de aceitar:** eu saberia explicar esta mudança em uma entrevista? Se não, peça a explicação e só então decida.

:::codigo Revise o código do agente
# Pedido: "função que aplica cupom: 10 = 10% de desconto; preço nunca negativo;
# cupom inválido (fora de 0 a 100) deve gerar ValueError".
# O agente entregou isto, dizendo que está pronto. Ache os 2 defeitos e corrija.

def aplicar_cupom(preco, pct):
    try:
        if pct > 100:
            raise ValueError("cupom inválido")
        return round(preco - preco * pct / 100, 2)
    except Exception:
        return preco

print(aplicar_cupom(100, 10))
---teste---
assert aplicar_cupom(100, 10) == 90
assert aplicar_cupom(80, 100) == 0
for ruim in (101, -5):
    try:
        aplicar_cupom(100, ruim)
    except ValueError:
        continue
    raise AssertionError(f"cupom {ruim} deveria gerar ValueError")
---solucao---
def aplicar_cupom(preco, pct):
    if not 0 <= pct <= 100:
        raise ValueError(f"cupom inválido: {pct}")
    return round(preco - preco * pct / 100, 2)

print(aplicar_cupom(100, 10))
:::

:::quiz
? O agente diz "todos os testes passam". O que olhar primeiro?
- Se o código está bonito
+ Se algum teste foi removido, pulado ou enfraquecido
- Se ele usou a biblioteca mais nova
! Passar nos testes só vale se os testes ainda verificam o que você pediu.
? Por que pedir um plano antes do código?
+ Porque corrigir uma direção errada no plano é muito mais barato
- Porque o modelo gasta menos tokens
- Porque é obrigatório nas ferramentas
! Um erro de direção em um plano de 10 linhas custa um minuto. Em 800 linhas de código, uma tarde.
:::
:::cartas
Ordem para revisar código de um agente :: Testes, fronteiras, dependências novas e sobras.
O que fazer antes de delegar uma tarefa a um agente? :: Commit limpo, para desfazer com um comando se der errado.
:::

:::recursos
curso | Claude Code in Action e Claude Code 101 | Anthropic Academy | en | grátis | https://anthropic.skilljar.com/ | Cursos curtos e práticos sobre trabalhar com um agente no terminal.
leitura | AI 2026, Developer Survey | Stack Overflow | en | grátis | https://survey.stackoverflow.co/2026/ai | Os números citados na aula, direto da fonte.
leitura | Effective context engineering for AI agents | Anthropic | en | grátis | https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents | Por que contexto curto e certo vence contexto longo.
video | Software Is Changing (Again) | Andrej Karpathy | en | grátis | https://www.youtube.com/watch?v=LCEmiRjPEtQ | Palestra sobre a mudança na forma de programar.
livro | Beyond Vibe Coding | Addy Osmani, O'Reilly | en | pago | https://www.oreilly.com/library/view/beyond-vibe-coding/9798341634749/ | Um livro inteiro sobre usar IA para programar com critério.

:::projeto com-agente | Um aplicativo construído com agente, documentado | essencial | 12
**O que é.** Construa uma interface web para a sua API usando um agente de programação, e registre o processo.

**Passos**
1. Escreva a especificação no modelo da aula. Ela vai para o repositório, em `specs/`.
2. Peça o plano, corrija, e guarde a versão corrigida.
3. Execute em pelo menos cinco commits pequenos.
4. Revise cada diff e anote em `REVISAO.md` o que você recusou e por quê.

**Pronto quando**
- `REVISAO.md` tem pelo menos cinco problemas reais que você encontrou.
- Você explica qualquer arquivo do projeto sem consultar a IA.
- O README diz abertamente que usou agente e como conferiu.

**Por que se destaca.** Muita gente mostra o que a IA gerou. Quase ninguém mostra o que recusou.

:::projeto legado | Entender e melhorar um projeto alheio | extra | 6
**O que é.** Escolha um projeto aberto pequeno, use o agente para entendê-lo e produza um documento de arquitetura. Depois corrija uma issue marcada como *good first issue*.

**Pronto quando**
- O documento foi conferido por você contra o código, e não apenas gerado.
- O PR segue as regras do projeto, inclusive as que tratam de uso de IA.

:::post recusei | Mostrar: o que recusei da IA
Construí um app com um agente de IA. O mais interessante foi o que eu recusei.

1. [Ex.: um except que escondia todos os erros]
2. [Ex.: uma biblioteca que não precisava]
3. [Ex.: um teste enfraquecido para passar]

O agente escreveu rápido. A revisão é que fez o projeto funcionar.

Deixei o registro completo no GitHub, em REVISAO.md.

:::post spec | Ensinar: escreva o que NÃO fazer
A linha que mais melhorou meus pedidos para agentes de código:

"Fora do escopo: não altere X, Y e Z."

Sem ela, o agente "melhora" tudo que encontra no caminho, e você revisa 20 arquivos em vez de 2.

Meu modelo tem 5 partes: objetivo, contexto, requisitos, fora do escopo, pronto quando.

Qual parte você costuma esquecer?
