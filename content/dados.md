:::plano
5 | Aulas e laboratório daqui
15 | SQLBolt e PostgreSQL Exercises
20 | Projetos com dados públicos

:::aula Tabelas e SELECT | 25
SQL tem 50 anos e continua em quase toda vaga de tecnologia. É a linguagem para perguntar coisas a um banco de dados.

Uma tabela tem linhas (registros) e colunas (campos). A consulta básica:

```sql
SELECT nome, cidade
FROM alunos
WHERE cidade = 'Recife'
ORDER BY nome
LIMIT 10;
```

Leia assim: *mostre nome e cidade, da tabela alunos, onde a cidade é Recife, em ordem de nome, só os 10 primeiros*.

O banco executa em outra ordem: `FROM`, `WHERE`, `SELECT`, `ORDER BY`, `LIMIT`. Isso explica vários erros, como tentar usar no `WHERE` um apelido criado no `SELECT`.

## NULL não é zero nem vazio

`NULL` significa "não sei". Comparar com ele dá "não sei". Por isso `WHERE email = NULL` nunca encontra nada. O certo é `WHERE email IS NULL`.

:::codigo Sua primeira consulta
import sqlite3
con = sqlite3.connect(":memory:")
con.executescript("""
CREATE TABLE vagas (id INTEGER, titulo TEXT, cidade TEXT, salario REAL);
INSERT INTO vagas VALUES
 (1,'Dev Python Jr','São Paulo',4500),
 (2,'Engenheiro de IA Jr','Remoto',7000),
 (3,'Analista de Dados','Remoto',NULL),
 (4,'Engenheiro de IA Pl','Remoto',12000);
""")

# Traga titulo e salario das vagas remotas COM salário informado,
# do maior para o menor.
consulta = """
SELECT titulo FROM vagas
"""
print(con.execute(consulta).fetchall())
---teste---
r = con.execute(consulta).fetchall()
assert r == [('Engenheiro de IA Pl', 12000.0), ('Engenheiro de IA Jr', 7000.0)], f"Veio {r}"
---solucao---
import sqlite3
con = sqlite3.connect(":memory:")
con.executescript("""
CREATE TABLE vagas (id INTEGER, titulo TEXT, cidade TEXT, salario REAL);
INSERT INTO vagas VALUES
 (1,'Dev Python Jr','São Paulo',4500),
 (2,'Engenheiro de IA Jr','Remoto',7000),
 (3,'Analista de Dados','Remoto',NULL),
 (4,'Engenheiro de IA Pl','Remoto',12000);
""")

consulta = """
SELECT titulo, salario FROM vagas
WHERE cidade = 'Remoto' AND salario IS NOT NULL
ORDER BY salario DESC
"""
print(con.execute(consulta).fetchall())
:::

:::quiz
? Por que `WHERE salario = NULL` não encontra nada?
- Porque NULL deve vir entre aspas
+ Porque comparar com NULL resulta em "desconhecido". Use IS NULL
- Porque falta um ORDER BY
! NULL é ausência de informação. Nem NULL = NULL é verdadeiro.
:::
:::cartas
Como procurar valores ausentes em SQL? :: Com IS NULL ou IS NOT NULL. = NULL nunca encontra nada.
Em que ordem o banco executa uma consulta? :: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.
:::

:::aula JOIN e GROUP BY | 30
Bancos guardam cada assunto em sua tabela, ligadas por **chaves**. A tabela `pedidos` não repete o nome do cliente; guarda `cliente_id`.

`JOIN` junta as tabelas na hora da consulta:

```sql
SELECT c.nome, p.valor
FROM clientes c
JOIN pedidos p ON p.cliente_id = c.id;
```

- `JOIN` traz só quem tem par nos dois lados.
- `LEFT JOIN` traz **todos** da esquerda, com `NULL` onde não há par. É o que responde "quais clientes nunca compraram?".

## Agrupar

`GROUP BY` junta linhas em grupos e calcula algo de cada um:

```sql
SELECT cidade, COUNT(*) AS total, AVG(valor) AS media
FROM pedidos
GROUP BY cidade
HAVING COUNT(*) >= 10;
```

`WHERE` filtra linhas **antes** de agrupar. `HAVING` filtra grupos **depois**.

> **Armadilha:** ao juntar com uma tabela que tem várias linhas por cliente, seus totais se multiplicam. Sempre confira a contagem de linhas antes e depois do JOIN.

:::codigo Clientes que nunca compraram
import sqlite3
con = sqlite3.connect(":memory:")
con.executescript("""
CREATE TABLE clientes (id INTEGER, nome TEXT);
CREATE TABLE pedidos (id INTEGER, cliente_id INTEGER, valor REAL);
INSERT INTO clientes VALUES (1,'Ana'),(2,'Bruno'),(3,'Caio');
INSERT INTO pedidos VALUES (10,1,50),(11,1,30),(12,3,20);
""")

# Para TODOS os clientes: nome, quantidade de pedidos e total gasto
# (0 para quem não comprou). Ordene por nome.
# Dica: COUNT(p.id) ignora NULL; COALESCE(x, 0) troca NULL por 0.
consulta = """
SELECT nome FROM clientes
"""
print(con.execute(consulta).fetchall())
---teste---
r = con.execute(consulta).fetchall()
assert r == [('Ana', 2, 80.0), ('Bruno', 0, 0), ('Caio', 1, 20.0)], f"Veio {r}"
---solucao---
import sqlite3
con = sqlite3.connect(":memory:")
con.executescript("""
CREATE TABLE clientes (id INTEGER, nome TEXT);
CREATE TABLE pedidos (id INTEGER, cliente_id INTEGER, valor REAL);
INSERT INTO clientes VALUES (1,'Ana'),(2,'Bruno'),(3,'Caio');
INSERT INTO pedidos VALUES (10,1,50),(11,1,30),(12,3,20);
""")

consulta = """
SELECT c.nome, COUNT(p.id), COALESCE(SUM(p.valor), 0)
FROM clientes c
LEFT JOIN pedidos p ON p.cliente_id = c.id
GROUP BY c.id, c.nome
ORDER BY c.nome
"""
print(con.execute(consulta).fetchall())
:::

:::quiz
? Você quer os produtos que nunca foram vendidos. Qual junção?
- JOIN
+ LEFT JOIN de produtos com vendas, filtrando onde a venda é NULL
- Nenhuma, basta um WHERE
! O JOIN comum eliminaria justamente os produtos que você procura.
? Diferença entre WHERE e HAVING?
+ WHERE filtra linhas antes de agrupar, HAVING filtra grupos depois
- São sinônimos
- HAVING só funciona com texto
! Por isso `HAVING COUNT(*) > 10` existe, e `WHERE COUNT(*) > 10` dá erro.
:::
:::cartas
JOIN ou LEFT JOIN? :: JOIN traz só pares. LEFT JOIN traz todos da esquerda, com NULL onde falta par.
WHERE ou HAVING? :: WHERE filtra linhas antes do agrupamento. HAVING filtra grupos depois.
:::

:::aula Modelar, indexar e se proteger | 25
Modelar é decidir quais tabelas existem. A regra prática: **cada fato em um lugar só**. Se o telefone do cliente aparece em 40 pedidos, um dia ele vai estar diferente em dois deles.

```sql
CREATE TABLE documentos (
  id SERIAL PRIMARY KEY,
  titulo TEXT NOT NULL,
  criado_em TIMESTAMPTZ DEFAULT now()
);
CREATE TABLE trechos (
  id SERIAL PRIMARY KEY,
  documento_id INTEGER NOT NULL REFERENCES documentos(id),
  texto TEXT NOT NULL
);
```

Esse é, quase igual, o banco de um sistema de RAG. Você vai reencontrá-lo.

## Índice

Sem índice, o banco lê a tabela inteira para achar uma linha. Com índice, vai direto, como no fim de um livro. Crie índices nas colunas que aparecem em `WHERE` e `JOIN`. Eles aceleram a leitura e deixam a escrita um pouco mais lenta.

## Injeção de SQL

Nunca monte consultas juntando texto do usuário:

```python
# PERIGO: se nome for  x' OR '1'='1  vaza a tabela inteira
con.execute(f"SELECT * FROM usuarios WHERE nome = '{nome}'")

# Certo: o banco trata o valor como dado, nunca como comando
con.execute("SELECT * FROM usuarios WHERE nome = ?", (nome,))
```

Repare na ideia: **misturar instrução com dado não confiável**. O mesmo problema volta com LLMs, com o nome de injeção de prompt, e lá não existe uma correção tão simples.

## SQLite ou PostgreSQL?

SQLite é um arquivo, ótimo para aprender e para programas pequenos. PostgreSQL é o servidor que você vai encontrar em empresas, e com a extensão `pgvector` ele também guarda embeddings.

:::quiz
? Qual forma evita injeção de SQL?
- Remover aspas do texto do usuário
+ Passar o valor como parâmetro, separado da consulta
- Usar f-string em vez de concatenação
! Filtrar caracteres sempre deixa um caso escapar. Parâmetros separam comando de dado.
:::
:::cartas
Regra prática de modelagem de dados :: Cada fato em um lugar só. O resto aponta para ele por uma chave.
Quando criar um índice? :: Em colunas usadas em WHERE e JOIN. Acelera leitura, custa um pouco na escrita.
Como evitar injeção de SQL? :: Passar valores como parâmetros (?), nunca montar a consulta com texto do usuário.
:::

:::aula Limpar dados com pandas | 30
`pandas` é a planilha do programador. O objeto central é o **DataFrame**, uma tabela em memória.

```python
import pandas as pd

df = pd.read_csv("vagas.csv")
df.head()          # primeiras linhas
df.info()          # tipos e valores ausentes
df.describe()      # estatísticas

remotas = df[df["cidade"] == "Remoto"]
df.groupby("cidade")["salario"].median()
```

Sempre rode `head`, `info` e `describe` antes de qualquer conta. Dados reais vêm com surpresas: salário como texto, "SP" e "São Paulo" misturados, linhas repetidas, idade 199.

## Média ou mediana?

Dez pessoas ganham R$ 3 mil e uma ganha R$ 300 mil. A **média** passa de R$ 30 mil e não descreve ninguém. A **mediana**, o valor do meio, é R$ 3 mil. Para salários, preços e tempo de resposta, prefira a mediana.

:::codigo Limpeza de vagas
import pandas as pd
df = pd.DataFrame({
    "titulo": ["Dev Jr", "Dev Jr", "IA Pleno", "IA Jr", "Dados"],
    "uf": ["SP", "SP", "sp ", "PE", None],
    "salario": ["4.500,00", "4.500,00", "12.000,00", "6.000,00", "a combinar"],
})

# Devolva um novo DataFrame:
#  1. sem linhas repetidas
#  2. uf em maiúsculas e sem espaços; ausente vira "NI"
#  3. salario numérico; "a combinar" vira NaN
# Dica: pd.to_numeric(serie, errors="coerce") troca o que não é número por NaN

def limpar(df):
    d = df.copy()
    return d

print(limpar(df))
---teste---
d = limpar(df)
assert len(d) == 4, "Use drop_duplicates()"
assert sorted(d["uf"]) == ["NI", "PE", "SP", "SP"]
assert d["salario"].median() == 6000
assert d["salario"].isna().sum() == 1
assert df["uf"].isna().sum() == 1, "Não altere o DataFrame original"
---solucao---
import pandas as pd
df = pd.DataFrame({
    "titulo": ["Dev Jr", "Dev Jr", "IA Pleno", "IA Jr", "Dados"],
    "uf": ["SP", "SP", "sp ", "PE", None],
    "salario": ["4.500,00", "4.500,00", "12.000,00", "6.000,00", "a combinar"],
})

def limpar(df):
    d = df.drop_duplicates().copy()
    d["uf"] = d["uf"].str.strip().str.upper().fillna("NI")
    texto = d["salario"].str.replace(".", "", regex=False).str.replace(",", ".", regex=False)
    d["salario"] = pd.to_numeric(texto, errors="coerce")
    return d

print(limpar(df))
:::

:::quiz
? O tempo de resposta de uma API tem média de 4 s e mediana de 0,8 s. O que isso sugere?
- A API é sempre lenta
+ Poucas chamadas muito lentas puxam a média para cima
- Há erro na medição
! Metade das chamadas leva até 0,8 s. Vale investigar as mais lentas, olhando o percentil 95.
:::
:::cartas
Média ou mediana para salários? :: Mediana. A média é distorcida por poucos valores extremos.
Três comandos antes de analisar um DataFrame :: head(), info() e describe().
:::

:::recursos
curso | SQLBolt | sqlbolt.com | en | grátis | https://sqlbolt.com/ | 18 lições curtas com exercícios no navegador. Comece por aqui.
curso | PostgreSQL Exercises | pgexercises.com | en | grátis | https://pgexercises.com/ | Depois do SQLBolt. Consultas de nível de entrevista, com explicação.
curso | Kaggle Learn: Pandas | Kaggle | en | grátis | https://www.kaggle.com/learn/pandas | Prática direta em poucas horas.
livro | Python para Análise de Dados, 3ª edição | Wes McKinney | en | grátis | https://wesmckinney.com/book/ | Escrito pelo criador do pandas, aberto na internet. Há edição impressa em português.
curso | Curso de MySQL | Curso em Vídeo | pt | grátis | https://www.youtube.com/playlist?list=PLHz_AreHm4dkBs-795Dsgvau_ekxg8g1r | Se quiser vídeo em português. Os conceitos valem para qualquer banco.

:::projeto dados-publicos | Uma pergunta respondida com dados públicos | essencial | 14
**O que é.** Escolha uma pergunta sobre a sua cidade e responda com dados abertos: preço de combustível (ANP), acidentes (PRF), orçamento, matrículas (INEP), indicadores (IBGE).

**Passos**
1. Escreva a pergunta antes de baixar qualquer coisa. "O etanol compensou mais que a gasolina em Maringá em 2026?"
2. Carregue o CSV em um banco SQLite com um script que pode rodar de novo.
3. Limpe com pandas, anotando cada decisão.
4. Responda com SQL. Guarde as consultas em arquivos `.sql`.
5. Escreva a resposta no topo do README, com um gráfico.

**Pronto quando**
- A resposta está na primeira linha do README, em português simples.
- Qualquer pessoa repete seu resultado com dois comandos.
- Você lista as limitações dos dados.

:::projeto vagas | Radar de vagas de IA | extra | 10
**O que é.** Uma base com 50 vagas de IA que você leu, registrando habilidades pedidas, nível, modelo de trabalho e salário.

**Como coletar.** Preencha à mão a partir das páginas das vagas. Raspagem automática do LinkedIn viola os termos de uso.

**Pronto quando**
- Uma consulta mostra as 10 habilidades mais pedidas para júnior.
- Você compara o resultado com este programa e decide o que priorizar.
- Atualiza a cada três meses.

**Por que é ótimo.** Você aprende SQL e conhece o mercado ao mesmo tempo, e o post se escreve sozinho.

:::post mediana | Ensinar: média ou mediana
"O salário médio da área é R$ X."

Antes de comemorar, pergunte: média ou mediana?

10 pessoas ganhando 3 mil + 1 ganhando 300 mil:
média: 30 mil
mediana: 3 mil

A média não descreve ninguém dessa sala.

Desde que aprendi isso, desconfio de todo número que vem sem dizer qual dos dois é.

:::post radar | Mostrar: li 50 vagas de IA
Li [50] vagas de engenharia de IA e anotei tudo em um banco de dados.

As habilidades mais pedidas para júnior:
1. [ ]
2. [ ]
3. [ ]

O que me surpreendeu: [ ]

O que mudei no meu plano de estudos: [ ]

Consultas SQL e dados no GitHub, link nos comentários.
