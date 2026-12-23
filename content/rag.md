:::plano
7 | Aulas e laboratório daqui
18 | LLM Zoomcamp, módulos de busca
25 | Projeto com documentos reais

:::aula Por que RAG existe | 25
RAG quer dizer *Retrieval-Augmented Generation*: buscar primeiro, gerar depois. É uma prova com consulta. Em vez de confiar na memória do modelo, você entrega as páginas certas e pede uma resposta baseada nelas.

:::fig rag

Duas fases:

**Preparação** (uma vez, e quando os documentos mudam)
1. Extrair o texto dos documentos.
2. Dividir em trechos (*chunks*).
3. Gerar o embedding de cada trecho.
4. Guardar em um banco com busca vetorial.

**Pergunta** (toda vez)
1. Buscar os trechos mais relevantes.
2. Montar o prompt com eles.
3. Gerar a resposta, citando a fonte.

## Quando usar, e quando não

| Situação | Melhor caminho |
|---|---|
| 5 páginas que cabem no contexto | Coloque tudo no prompt. Sem RAG. |
| Milhares de documentos que mudam | RAG |
| "Quantos clientes compraram em maio?" | SQL, como ferramenta |
| Mudar o tom ou o formato da resposta | Prompt. Talvez fine-tuning |

Muita gente monta um banco vetorial para 20 páginas. Comece pelo simples.

## A regra que explica quase tudo

**Se o trecho certo não foi encontrado, nenhum modelo salva a resposta.** Por isso a maior parte deste módulo é sobre busca.

:::quiz
? O usuário pergunta "qual o total de vendas de março?" e os dados estão em um banco relacional. O que usar?
- RAG com embeddings das linhas
+ Uma ferramenta que consulta o banco com SQL
- Um contexto gigante com todas as vendas
! Embeddings acham textos parecidos. Não somam.
? O RAG responde errado. O que verificar primeiro?
+ Se o trecho com a resposta estava entre os recuperados
- Se o modelo é o mais novo
- Se a temperatura está em zero
! Separe falha de busca de falha de geração. O conserto é diferente.
:::
:::cartas
O que é RAG em uma frase? :: Buscar os trechos relevantes e entregá-los ao modelo para ele responder com base neles.
Primeira verificação quando um RAG erra? :: Se o trecho certo foi recuperado. Sem ele, nenhum modelo acerta.
Quando NÃO usar RAG? :: Quando tudo cabe no contexto, ou quando a pergunta é de cálculo (use SQL).
:::

:::aula Dividir documentos sem perder o sentido | 30
O modelo recebe trechos, então a qualidade do corte define a qualidade da resposta.

- Trecho **grande demais** mistura assuntos, e o embedding vira uma média sem foco.
- Trecho **pequeno demais** perde o contexto. "O prazo é de 7 dias." Prazo de quê?

Um começo razoável: 200 a 500 palavras, respeitando parágrafos e títulos, com uma pequena sobreposição entre trechos vizinhos.

## Melhor que cortar por tamanho: cortar por estrutura

Leis têm artigos. Manuais têm seções. FAQs têm perguntas. Use essa divisão natural sempre que existir.

E **carregue o contexto junto**. Antes de gerar o embedding, acrescente de onde o trecho vem:

```
Documento: Regimento da Graduação 2026
Seção: Trancamento de matrícula > Prazos
Texto: O prazo é de 7 dias corridos...
```

A Anthropic mediu uma versão dessa técnica, em que um modelo escreve uma frase de contexto para cada trecho. Combinada com busca por palavras, ela cortou em 49% as falhas de recuperação nos testes deles. ([Contextual Retrieval](https://www.anthropic.com/engineering/contextual-retrieval))

## O trabalho invisível: extrair texto

PDFs são o pior inimigo. Colunas se misturam, tabelas viram sopa, cabeçalhos aparecem no meio de frases. **Abra e leia 20 trechos extraídos** antes de qualquer outra coisa. Metade dos RAGs ruins para aqui.

:::codigo Dividir por parágrafos
# Junte parágrafos até o limite de palavras por trecho.
# - nunca corte um parágrafo no meio
# - parágrafo maior que o limite vira um trecho sozinho
# - parágrafos são separados por linha em branco

def dividir(texto, limite=50):
    return [texto]

---teste---
p = lambda n: " ".join(["x"] * n)
t = "\n\n".join([p(20), p(20), p(20), p(80), p(5)])
tam = [len(c.split()) for c in dividir(t, 50)]
assert tam == [40, 20, 80, 5], f"Tamanhos: {tam}"
assert dividir("", 50) == []
assert "\n\n" in dividir(p(5) + "\n\n" + p(5), 50)[0], "Mantenha a quebra entre parágrafos"
---solucao---
def dividir(texto, limite=50):
    trechos, atual, tamanho = [], [], 0
    for paragrafo in texto.split("\n\n"):
        n = len(paragrafo.split())
        if n == 0:
            continue
        if atual and tamanho + n > limite:
            trechos.append("\n\n".join(atual))
            atual, tamanho = [], 0
        atual.append(paragrafo)
        tamanho += n
    if atual:
        trechos.append("\n\n".join(atual))
    return trechos
:::

:::quiz
? Um trecho diz apenas "O valor da multa é de 2%". Qual o problema e a solução?
- É curto demais, basta aumentar o limite
+ Falta contexto. Acrescente documento e seção antes de gerar o embedding
- Nenhum problema
! A busca por "multa por atraso de mensalidade" só encontra esse trecho se ele disser do que trata.
:::
:::cartas
Como escolher o tamanho do trecho? :: Seguir a estrutura do documento. Grande demais perde foco, pequeno demais perde contexto.
O que acrescentar ao trecho antes do embedding? :: De onde ele vem: documento, seção e assunto.
:::

:::aula Busca vetorial, por palavras e híbrida | 30
**Busca vetorial** compara significados. "Como desisto da matéria?" encontra "trancamento de disciplina", sem nenhuma palavra em comum. Mas tropeça em códigos, siglas e nomes: "erro E-4012" fica perto de qualquer outro erro.

**Busca por palavras** (BM25) faz o contrário. É exata com termos raros e cega para sinônimos.

**Busca híbrida** roda as duas e junta os resultados. É o padrão em produção. A forma mais simples de juntar é a **fusão por posição** (RRF): cada lista dá pontos conforme a posição, `1 / (60 + posição)`, e você soma.

Depois vem o **reranker**, um modelo que lê a pergunta e cada candidato juntos e reordena. É mais lento e mais preciso, então você busca 50 rápido e reordena para ficar com 5.

:::codigo Fusão de resultados
# rrf(listas, k): cada lista tem ids em ordem de relevância.
# Pontos de um id = soma de 1 / (k + posição), com posição começando em 1.
# Devolva os ids do maior para o menor.

def rrf(listas, k=60):
    return listas[0]

vetorial = ["a", "b", "c"]
palavras = ["c", "a", "d"]
print(rrf([vetorial, palavras]))
---teste---
assert rrf([["a","b","c"], ["c","a","d"]]) == ["a", "c", "b", "d"]
assert rrf([["x"]]) == ["x"]
---solucao---
def rrf(listas, k=60):
    pontos = {}
    for lista in listas:
        for posicao, id_ in enumerate(lista, start=1):
            pontos[id_] = pontos.get(id_, 0) + 1 / (k + posicao)
    return sorted(pontos, key=pontos.get, reverse=True)

vetorial = ["a", "b", "c"]
palavras = ["c", "a", "d"]
print(rrf([vetorial, palavras]))
:::

## Onde guardar

Se você já usa PostgreSQL, a extensão **pgvector** resolve até milhões de vetores, com os dados e os filtros no mesmo lugar. Qdrant, Chroma e outros são boas opções dedicadas. Não escolha banco pelo hype. Escolha pelo que você sabe operar.

```sql
CREATE EXTENSION vector;
ALTER TABLE trechos ADD COLUMN embedding vector(1024);
SELECT id, texto FROM trechos
WHERE curso = 'ADS'
ORDER BY embedding <=> $1    -- distância de cosseno
LIMIT 20;
```

Repare no `WHERE`. **Filtros por metadados** (curso, data, permissão) melhoram a busca e impedem que alguém veja documento que não devia.

:::quiz
? Usuários buscam por códigos de peça como "XR-2209" e a busca vetorial falha. O que fazer?
- Aumentar o tamanho dos vetores
+ Acrescentar busca por palavras e juntar os resultados
- Pedir ao modelo que adivinhe
! Embeddings representam significado, e um código quase não tem significado. BM25 acha o termo exato.
? Para que serve um reranker?
+ Reordenar poucos candidatos com mais precisão, lendo pergunta e trecho juntos
- Gerar embeddings mais rápido
- Traduzir a pergunta
! Busca rápida para trazer muitos, reranker para escolher bem.
:::
:::cartas
Ponto fraco da busca vetorial :: Códigos, siglas e nomes exatos.
O que é busca híbrida? :: Combinar busca vetorial e por palavras, juntando as listas (por exemplo, com RRF).
Por que filtrar por metadados na busca? :: Melhora a relevância e garante que cada pessoa só veja o que pode.
:::

:::aula Responder com fonte e saber dizer não sei | 30
Com os trechos na mão, o prompt precisa de três compromissos:

```
Responda à pergunta usando apenas os documentos abaixo.
Cite o número do documento após cada afirmação, assim: [2].
Se os documentos não trouxerem a resposta, diga
"Não encontrei isso nos documentos" e sugira onde procurar.

<documentos>
[1] Regimento 2026, seção 4.2: ...
[2] Calendário acadêmico: ...
</documentos>

Pergunta: {pergunta}
```

A citação faz duas coisas: a pessoa confere, e **você** confere automaticamente. Se a resposta cita `[7]` e só havia 5 documentos, bloqueie.

## Medir a busca separadamente

Monte uma lista de perguntas com os trechos que deveriam ser encontrados. Então calcule:

- **Recall@k:** dos trechos certos, quantos apareceram nos k primeiros?
- **MRR:** em que posição, em média, aparece o primeiro certo?

Cinquenta perguntas já mostram se uma mudança ajudou. Sem isso, você está trocando peças no escuro.

:::codigo Recall@k e citações
import re
# 1. recall_k(certos, achados, k): fração dos ids certos presentes nos k primeiros
# 2. citacoes_invalidas(resposta, n): lista de citações fora de 1..n, em ordem

def recall_k(certos, achados, k):
    return 0

def citacoes_invalidas(resposta, n):
    return []

---teste---
assert recall_k(["a", "b"], ["x", "a", "y", "b"], 2) == 0.5
assert recall_k(["a", "b"], ["x", "a", "y", "b"], 4) == 1
assert citacoes_invalidas("Prazo de 7 dias [2]. Multa de 2% [7].", 5) == [7]
assert citacoes_invalidas("Sem citações.", 3) == []
---solucao---
import re

def recall_k(certos, achados, k):
    topo = set(achados[:k])
    return sum(1 for c in certos if c in topo) / len(certos)

def citacoes_invalidas(resposta, n):
    numeros = [int(x) for x in re.findall(r"\[(\d+)\]", resposta)]
    return [x for x in numeros if not 1 <= x <= n]
:::

## Busca agêntica

Em vez de buscar uma vez, você entrega a busca como **ferramenta**. O modelo pesquisa, lê, reformula e pesquisa de novo. É melhor para perguntas compostas ("compare o prazo de 2025 com o de 2026") e custa mais tempo e tokens. Comece pela versão simples e meça antes de trocar.

:::quiz
? Por que medir a busca separada da resposta?
+ Para saber qual parte falhou e consertar a peça certa
- Porque é exigência legal
- Para gastar mais tokens
! Uma resposta ruim com busca boa pede ajuste de prompt. Com busca ruim, nenhum prompt resolve.
:::
:::cartas
O que é recall@k? :: A fração dos trechos certos que aparece entre os k primeiros resultados.
Três compromissos de um prompt de RAG :: Usar só os documentos, citar a fonte e admitir quando não encontrou.
O que é RAG agêntico? :: Dar a busca como ferramenta para o modelo pesquisar várias vezes até ter o que precisa.
:::

:::recursos
curso | LLM Zoomcamp | DataTalksClub | en | grátis | https://github.com/DataTalksClub/llm-zoomcamp | Busca vetorial, RAG agêntico, avaliação e monitoramento. Material aberto o ano todo.
leitura | Contextual Retrieval | Anthropic | en | grátis | https://www.anthropic.com/engineering/contextual-retrieval | Mostra ganho por técnica, com números.
leitura | Open-Source AI Cookbook | Hugging Face | en | grátis | https://huggingface.co/learn/cookbook | Notebooks prontos de RAG com modelos abertos.
livro | Engenharia de IA, capítulo 6 | Chip Huyen | pt | pago | https://www.martinsfontespaulista.com.br/engenharia-de-ia-1200231/p | RAG e agentes, com visão de sistema.
livro | LLM Engineer's Handbook | Iusztin e Labonne, Packt | en | pago | https://www.packtpub.com/product/llm-engineers-handbook/9781836200079 | Um projeto completo de ponta a ponta. Útil daqui até o final do programa.

:::projeto rag-publico | RAG sobre documentos públicos brasileiros | essencial | 20
**O que é.** Um assistente que responde sobre um conjunto difícil e útil: edital de concurso, regimento da sua faculdade, CDC, convenção coletiva, Diário Oficial do município.

**Passos**
1. Escolha documentos públicos e pessoas que têm perguntas de verdade sobre eles.
2. Extraia o texto e leia 20 trechos com seus olhos.
3. Colete 50 perguntas reais e marque os trechos certos.
4. Comece com busca por palavras. Meça recall@5.
5. Acrescente vetorial, híbrida, reranker, **uma de cada vez**, medindo.
6. Publique com interface simples e citação clicável.

**Pronto quando**
- O README tem uma tabela com recall@5 por versão.
- Toda resposta mostra a fonte, e "não encontrei" funciona.
- Cinco pessoas testaram e você corrigiu o que apareceu.

**Por que se destaca.** A tabela de evolução. Todo mundo tem um chat com PDF. Quase ninguém mostra quanto melhorou e por quê.

:::projeto pessoal | Busca nas suas anotações | extra | 8
**O que é.** Busca semântica local sobre suas notas do curso, sem enviar nada para a nuvem.

**Pronto quando**
- Roda offline com um modelo de embeddings aberto.
- Atualiza só os arquivos que mudaram.

:::post simples | Opinião: talvez você não precise de RAG
Antes de montar um banco vetorial, conte as páginas.

São 20? Coloque tudo no prompt.
A pergunta é de soma? Use SQL.
São milhares de documentos que mudam? Aí sim, RAG.

Aprendi isso do jeito difícil: [seu exemplo].

A solução mais simples que passa no teste costuma ser a certa.

:::post evolucao | Mostrar: a tabela que valeu o projeto
Fiz um assistente que responde sobre [documento]. O que importa é esta tabela:

Busca por palavras: [ ]%
+ vetorial: [ ]%
+ contexto em cada trecho: [ ]%
+ reranker: [ ]%

(Quantas vezes o trecho certo aparece nos 5 primeiros, em 50 perguntas reais.)

O maior salto veio de [ ]. Eu apostaria em outra coisa.

Medir é menos divertido que construir. E foi o que fez funcionar.
