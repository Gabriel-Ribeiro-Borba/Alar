:::plano
6 | Aulas e laboratório daqui
19 | Curso de agentes do Hugging Face
25 | Projeto com agente e servidor MCP

:::aula O que é um agente, de verdade | 30
Tire o marketing e sobra isto: **um LLM usando ferramentas em um ciclo, até terminar**.

```python
def agente(objetivo, ferramentas, limite=10):
    mensagens = [{"role": "user", "content": objetivo}]
    for _ in range(limite):
        resposta = chamar_llm(mensagens, ferramentas)
        mensagens.append(resposta)
        if not resposta.tool_calls:
            return resposta.content            # terminou
        for chamada in resposta.tool_calls:
            mensagens.append(executar(chamada))  # resultado volta ao contexto
    raise LimiteAtingido()
```

Acompanhe um ciclo passo a passo:

:::fig agente

## Fluxo ou agente?

- **Fluxo** (*workflow*): **você** define os passos em código, e o LLM preenche alguns deles. Previsível, barato, fácil de testar.
- **Agente:** **o modelo** decide os passos. Flexível, mais caro, mais difícil de prever.

Se você consegue desenhar o fluxograma, escreva o fluxo. Use agente quando o caminho depende do que se descobre no meio.

## A matemática que ninguém conta

Se cada passo acerta 95% das vezes, dez passos em sequência acertam `0,95¹⁰`, cerca de **60%**. Por isso agentes bons têm poucos passos, verificação no meio e ponto de parada.

:::codigo Escreva o ciclo
# chamar(mensagens) devolve {"texto": ...} ou {"ferramenta": nome, "args": {...}}
# Devolva (texto_final, passos). passos = quantas ferramentas foram usadas.
# Guarde cada resultado em mensagens como {"role": "tool", "content": str(resultado)}
# Se passar de limite ferramentas, gere RuntimeError.

def agente(objetivo, chamar, ferramentas, limite=5):
    mensagens = [{"role": "user", "content": objetivo}]
    r = chamar(mensagens)
    return r["texto"], 0

---teste---
def falso(ms):
    usos = [m["content"] for m in ms if m["role"] == "tool"]
    if len(usos) < 2: return {"ferramenta": "somar", "args": {"a": len(usos), "b": 10}}
    return {"texto": f"resultados: {', '.join(usos)}"}
F = {"somar": lambda a, b: a + b}
assert agente("some", falso, F) == ("resultados: 10, 11", 2)
try:
    agente("x", lambda ms: {"ferramenta": "somar", "args": {"a": 1, "b": 1}}, F, limite=3)
    raise AssertionError("Um agente sem limite roda para sempre")
except RuntimeError: pass
---solucao---
def agente(objetivo, chamar, ferramentas, limite=5):
    mensagens = [{"role": "user", "content": objetivo}]
    passos = 0
    while True:
        r = chamar(mensagens)
        if "texto" in r:
            return r["texto"], passos
        if passos == limite:
            raise RuntimeError(f"limite de {limite} passos atingido")
        resultado = ferramentas[r["ferramenta"]](**r["args"])
        mensagens.append({"role": "tool", "content": str(resultado)})
        passos += 1
:::

:::quiz
? Todo pedido passa por: extrair dados, validar no banco, gerar e-mail. O que construir?
+ Um fluxo com três passos fixos
- Um agente com três ferramentas
- Três agentes conversando
! O caminho é conhecido. Dar liberdade ao modelo só acrescenta custo e imprevisibilidade.
? Um agente acerta cada passo em 95% das vezes e usa 10 passos. Qual a chance de tudo dar certo?
- 95%
- Perto de 85%
+ Perto de 60%
! Os erros se acumulam. Menos passos e verificação intermediária mudam essa conta.
:::
:::cartas
Definição prática de agente :: Um LLM usando ferramentas em um ciclo, até terminar ou atingir um limite.
Fluxo ou agente? :: Se dá para desenhar o fluxograma, use um fluxo. Agente quando o caminho depende do que se descobre.
95% por passo, em 10 passos? :: Cerca de 60% de chance de tudo dar certo.
:::

:::aula Ferramentas e contexto para agentes | 30
A maioria das falhas de agente vem de ferramentas mal desenhadas e contexto entupido.

## Ferramentas boas

- **Poucas e distintas.** Se você hesita entre duas, o modelo também.
- **No nível da tarefa.** `agendar_reuniao` é melhor que obrigar o agente a encadear `listar_usuarios`, `listar_eventos` e `criar_evento`.
- **Respostas enxutas.** Devolver 5 mil linhas de JSON afoga o contexto. Devolva o essencial e ofereça paginação.
- **Erros que ensinam.** "Data inválida, use AAAA-MM-DD" permite corrigir. "Erro 400", não.

## Contexto é orçamento

Cada resultado de ferramenta entra no contexto e fica lá. Depois de 40 passos, o objetivo original está soterrado. Três técnicas:

1. **Compactar:** resumir o histórico e seguir com o resumo.
2. **Anotar fora:** o agente escreve plano e descobertas em um arquivo e relê quando precisa.
3. **Dividir:** um subagente pesquisa em contexto próprio e devolve só a conclusão.

## Vários agentes?

Só quando as partes são mesmo independentes, como pesquisar cinco temas em paralelo. Coordenação custa tokens e cria novos tipos de erro. Um agente com boas ferramentas ganha de um comitê confuso.

:::quiz
? Um agente se perde depois de muitas buscas longas. Qual mudança ataca a causa?
- Aumentar o limite de passos
+ Fazer a busca devolver menos texto e manter um arquivo de anotações
- Criar mais três agentes
! O problema é contexto entupido. Mais passos ou agentes colocam mais texto na mesma pilha.
:::
:::cartas
Quatro qualidades de uma ferramenta para agentes :: Distinta das outras, no nível da tarefa, resposta enxuta e erro que ensina.
Três formas de controlar o contexto de um agente :: Compactar o histórico, anotar fora do contexto e dividir com subagentes.
:::

:::aula MCP: um conector padrão | 30
Sem padrão, cada aplicativo precisa de uma integração para cada ferramenta. O **Model Context Protocol** (MCP) funciona como uma tomada comum: você escreve um servidor uma vez, e qualquer aplicativo compatível o usa.

Um servidor MCP oferece três coisas:

- **Tools:** ações que o modelo pode pedir.
- **Resources:** dados que o aplicativo pode ler.
- **Prompts:** modelos de pedido prontos para o usuário.

Com o SDK oficial em Python (versão 2):

```python
# servidor.py
from mcp.server import MCPServer

mcp = MCPServer("biblioteca")

@mcp.tool()
def buscar_livro(titulo: str, limite: int = 5) -> list[dict]:
    """Busca livros no acervo por parte do título. Não reserva nem empresta."""
    return consultar_acervo(titulo, limite)

if __name__ == "__main__":
    mcp.run()          # conversa por entrada e saída padrão
```

```bash
uv add "mcp[cli]"
uv run python servidor.py
```

Os tipos viram o esquema e a docstring vira a descrição. Tudo o que você aprendeu sobre descrever ferramentas vale aqui.

> **Tutoriais antigos** usam `from mcp.server.fastmcp import FastMCP`. É a versão 1 do SDK. A ideia é a mesma, só mudou o nome.

## Local ou remoto

- **stdio:** roda no computador da pessoa. Bom para arquivos e ferramentas locais.
- **HTTP:** roda em um servidor e atende muita gente. Exige autenticação.

## Cuidado com servidores de terceiros

Instalar um servidor MCP é rodar código de outra pessoa com acesso aos seus dados. Leia o código, prefira fontes oficiais e dê a menor permissão possível.

:::quiz
? Qual problema o MCP resolve?
- Deixa o modelo mais inteligente
+ Evita escrever uma integração diferente para cada par de aplicativo e ferramenta
- Substitui APIs REST
! É um padrão de conexão. Por trás, seu servidor pode muito bem chamar uma API REST.
:::
:::cartas
O que é MCP? :: Um protocolo aberto que padroniza como aplicativos de IA se conectam a ferramentas e dados.
O que um servidor MCP oferece? :: Tools (ações), resources (dados) e prompts (modelos de pedido).
:::

:::aula Limites, supervisão e avaliação | 25
Um agente que só lê erra e atrapalha. Um agente que **age** erra e causa dano. Classifique cada ferramenta:

| Risco | Exemplo | Controle |
|---|---|---|
| Leitura | Buscar documento | Livre, com log |
| Reversível | Criar rascunho | Livre, com desfazer |
| Difícil de desfazer | Enviar e-mail, pagar, apagar | **Aprovação de uma pessoa** |

E sempre: limite de passos, de tempo e de custo por tarefa.

## Aprovação que funciona

Pedir confirmação para tudo treina a pessoa a clicar em "sim" sem ler. Peça poucas vezes, no momento certo, mostrando exatamente o que vai acontecer: destinatário, valor, texto final.

## Avaliar agentes

- **Avalie o resultado**, não o caminho. A reserva existe no banco? O arquivo passa nos testes? Há mais de um caminho certo.
- **Rode cada tarefa várias vezes.** Um agente que acerta 7 de 10 não está pronto para agir sozinho.
- **Leia as transcrições** das falhas. Muitas vezes o defeito está na ferramenta ou no próprio teste.

## Frameworks

LangGraph, os SDKs de agentes dos provedores e outros oferecem estado, retomada e rastreio prontos. Vagas brasileiras citam bastante LangChain e LangGraph, então conheça pelo menos um. Como você já escreveu o ciclo à mão, vai entender o que eles fazem por baixo.

:::quiz
? Qual ferramenta deve exigir aprovação humana?
- Pesquisar no acervo
- Criar um rascunho de e-mail
+ Enviar o e-mail ao cliente
! O critério é a dificuldade de desfazer.
? Como avaliar um agente que marca reuniões?
+ Verificar se a reunião certa existe na agenda ao final
- Conferir se ele chamou as ferramentas em uma ordem exata
- Perguntar ao agente se deu certo
! Vários caminhos podem ser válidos, e o relato do agente não é prova.
:::
:::cartas
Quando exigir aprovação humana de um agente? :: Em ações difíceis de desfazer: enviar, pagar, apagar.
Como avaliar um agente? :: Pelo estado final do mundo, várias vezes por tarefa, lendo as transcrições das falhas.
:::

:::recursos
curso | AI Agents Course | Hugging Face | en | grátis | https://huggingface.co/learn/agents-course | Do zero a LangGraph, com certificado gratuito. Curso principal deste módulo.
leitura | Building effective agents | Anthropic | en | grátis | https://www.anthropic.com/engineering/building-effective-agents | O texto que definiu a diferença entre fluxo e agente.
curso | MCP Course | Hugging Face e Anthropic | en | grátis | https://huggingface.co/learn/mcp-course | Construa clientes e servidores. Confira as mudanças da versão 2 do SDK.
curso | AI Agents for Beginners | Microsoft | pt | grátis | https://microsoft.github.io/ai-agents-for-beginners/translations/pt-BR/ | Lições escritas, com tradução para o português do Brasil.
leitura | MCP Python SDK | modelcontextprotocol.io | en | grátis | https://py.sdk.modelcontextprotocol.io/ | A documentação oficial e atual do SDK.

:::projeto agente-util | Um agente que faz um trabalho chato | essencial | 16
**O que é.** Um agente que completa uma tarefa real de ponta a ponta. Ideias: ler editais e montar um resumo com prazos, revisar PRs do seu repositório, acompanhar o Diário Oficial por palavra-chave.

**Passos**
1. Escreva primeiro como **fluxo**. Meça.
2. Só passe para agente se o fluxo falhar por falta de flexibilidade. Registre a decisão.
3. Escreva o ciclo à mão, com limites de passos e custo.
4. Classifique as ferramentas por risco e peça aprovação onde for preciso.
5. Monte 20 tarefas com verificação do resultado e rode cinco vezes cada.

**Pronto quando**
- O README traz a taxa de sucesso, o custo médio e o tempo por tarefa.
- Há uma transcrição de falha comentada.
- Existe um botão de parar, e ele funciona.

:::projeto mcp-br | Servidor MCP de um serviço brasileiro | essencial | 9
**O que é.** Um servidor MCP para algo útil no Brasil: BrasilAPI, IBGE, Banco Central, Câmara dos Deputados.

**Pronto quando**
- Três a cinco ferramentas, com descrições testadas por outra pessoa.
- Erros ensinam o modelo a corrigir o pedido.
- Instala com um comando, e o README mostra uma conversa real de uso.
- Publicado no GitHub com licença.

**Por que se destaca.** É pequeno, útil para outras pessoas e mostra conhecimento atual.

:::post sessenta | Ensinar: a conta que derruba agentes
Um agente de IA que acerta 95% de cada passo parece ótimo.

Em 10 passos, a chance de tudo dar certo é de 60%.

0,95 elevado a 10.

Por isso meus agentes têm:
poucos passos
verificação no meio
limite para parar
aprovação humana antes de ações sem volta

Menos autonomia, mais resultado.

:::post mcp | Mostrar: meu servidor MCP
Publiquei um servidor MCP que conecta assistentes de IA à [API brasileira].

Agora dá para perguntar "[pergunta real]" e receber a resposta com dados oficiais.

MCP é uma tomada padrão: escrevi uma vez e funciona em vários aplicativos.

A parte mais difícil não foi o código. Foi escrever a descrição de cada ferramenta para o modelo saber quando usar.

Código aberto, link nos comentários.
