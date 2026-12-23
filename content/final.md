:::plano
4 | Aulas daqui
58 | Construir e operar
8 | Apresentação e texto

:::aula Escolher um problema que vale 70 horas | 25
O projeto final é a sua história em entrevista por um ano inteiro. Escolha bem.

Um bom problema passa em cinco testes:

1. **Alguém tem.** Você consegue citar três pessoas pelo nome.
2. **Você tem acesso** aos dados e às pessoas.
3. **Dá para medir** se resolveu.
4. **Precisa de IA de verdade.** Se uma planilha resolve, faça a planilha e procure outro.
5. **Cabe em 70 horas** na primeira versão.

## Onde procurar

No seu entorno, não em listas da internet. O trabalho dos seus pais. A secretaria do curso. A clínica do bairro. Uma ONG. Procure tarefas em que alguém **lê muito texto para tomar uma decisão repetida**.

Converse com cinco pessoas antes de programar. Não pergunte "você usaria um app que...?", porque todo mundo diz sim. Pergunte "**como você fez isso da última vez?**".

## Ideias para começar a conversa

- Ajudar pequenos fornecedores a encontrar e entender licitações.
- Transformar laudos e exames em perguntas para levar ao médico (sem dar diagnóstico).
- Apoiar professores a corrigir redações com critérios do ENEM.
- Acompanhar projetos de lei municipais por bairro e tema.

:::quiz
? Qual pergunta revela melhor se o problema é real?
- "Você usaria um aplicativo para isso?"
+ "Como você resolveu isso da última vez?"
- "Quanto pagaria?"
! Comportamento passado diz mais que intenção. Se a pessoa nunca tentou resolver, talvez não incomode tanto.
:::
:::cartas
Cinco testes de um bom projeto final :: Alguém tem o problema, você tem acesso, dá para medir, precisa de IA e cabe no tempo.
Melhor pergunta para descobrir um problema real :: "Como você fez isso da última vez?"
:::

:::aula Desenhar o sistema | 30
Entrevistas de *system design* para IA pedem exatamente isto: sair de um pedido vago e chegar a um desenho com decisões justificadas. Use sempre a mesma sequência:

1. **Requisitos.** Quem usa, quantas pessoas, o que é sucesso, qual erro é inaceitável.
2. **Números.** Pedidos por dia, tokens, custo, tempo de resposta. Contas aproximadas bastam.
3. **O mais simples que funciona.** Um prompt? Um fluxo? Só depois um agente.
4. **Dados.** De onde vêm, como atualizam, quem pode ver o quê.
5. **Avaliação.** Como você saberá que está bom **antes** de publicar.
6. **Falhas.** Provedor fora do ar, resposta errada, ataque, custo disparando.
7. **Evolução.** O que mudaria com 100 vezes mais uso.

## Registre as decisões

Um arquivo curto por decisão importante, em `decisoes/`:

```
# 003: pgvector em vez de banco vetorial dedicado
Situação: 40 mil trechos, já usamos PostgreSQL.
Decisão: pgvector.
Alternativas: Qdrant (melhor em escala, mais um serviço para operar).
Consequência: rever se passar de 5 milhões de trechos.
```

É o documento que mais impressiona quem entrevista, porque mostra **como você pensa**.

:::quiz
? Em uma entrevista de design de sistema de IA, qual a melhor primeira atitude?
- Desenhar um agente com cinco ferramentas
+ Perguntar quem usa, em que volume e qual erro é inaceitável
- Escolher o modelo
! Sem requisito, qualquer desenho é chute. Perguntar bem já é parte da nota.
:::
:::cartas
Sete passos para desenhar um sistema de IA :: Requisitos, números, versão simples, dados, avaliação, falhas e evolução.
O que registrar em uma decisão de arquitetura? :: Situação, decisão, alternativas e consequência.
:::

:::aula Contar a história | 25
Um projeto que ninguém entende em dois minutos não existe para o mercado. Você vai produzir quatro versões da mesma história:

| Formato | Tamanho | Para quem |
|---|---|---|
| Frase | 20 palavras | Cabeçalho do README e currículo |
| README | 2 minutos de leitura | Recrutador e gente técnica |
| Vídeo | 90 segundos | LinkedIn |
| Artigo | 5 minutos | Quem vai te entrevistar |

## A estrutura

1. **Quem** tinha o problema e quanto custava.
2. **O que** você construiu, em uma frase.
3. **Uma decisão difícil** e por que escolheu assim.
4. **O número** antes e depois.
5. **O que deu errado** e o que faria diferente.

O item 5 é o que gera confiança. Projeto sem defeito parece projeto sem uso.

Exemplo de frase: *"Assistente que responde dúvidas do regimento acadêmico com citação da fonte; acerta a busca em 91% de 80 perguntas reais e atendeu 140 alunos."* Problema, solução, medida e uso.

:::quiz
? Qual parte da apresentação mais aumenta a confiança de quem é técnico?
- A lista de tecnologias
+ O que deu errado e o que você faria diferente
- O logotipo
! Mostra que você operou de verdade e que reflete sobre o próprio trabalho.
:::
:::cartas
Cinco partes da história de um projeto :: Quem tinha o problema, o que você fez, uma decisão difícil, o número e o que deu errado.
:::

:::recursos
livro | Engenharia de IA, capítulo 10 | Chip Huyen | pt | pago | https://www.martinsfontespaulista.com.br/engenharia-de-ia-1200231/p | Arquitetura completa de um sistema e retorno dos usuários.
livro | The Mom Test | Rob Fitzpatrick | en | pago | https://www.momtestbook.com/ | Curto e certeiro sobre conversar com usuários sem se enganar.
leitura | LLMOps Database | ZenML | en | grátis | https://www.zenml.io/llmops-database | Centenas de casos reais de empresas com LLM em produção.
leitura | Applied LLMs | Yan, Husain, Shankar e outros | en | grátis | https://applied-llms.org/ | O que um ano construindo com LLMs ensinou a seis profissionais.

:::projeto capstone | O projeto final | essencial | 66
**O que é.** Um sistema de IA completo, para pessoas reais, no ar por pelo menos quatro semanas.

**Marcos**
1. **Semana 1:** cinco conversas, problema escrito, eval inicial com 30 casos.
2. **Semanas 2 e 3:** versão mais simples possível no ar, para três pessoas.
3. **Semanas 4 a 6:** melhorias guiadas por análise de erros.
4. **Semanas 7 e 8:** segurança, custo, painel, decisões registradas.
5. **Final:** vídeo, artigo e apresentação ao vivo para alguém da área.

**Pronto quando**
- Pelo menos 30 pessoas usaram e há relato de três delas.
- Evals no CI, rastreio em produção, `SEGURANCA.md` e `decisoes/`.
- Custo mensal conhecido e sustentável.
- Alguém de fora consegue rodar o projeto seguindo o README.
- Você explica qualquer parte sem consultar nada.

:::post lancamento | Lançar o projeto final
Durante [8] semanas construí o [nome].

O problema: [pessoa ou grupo] gastava [tempo ou dinheiro] para [tarefa].

O que faz: [uma frase].

Resultado: [número antes] para [número depois], com [N] pessoas usando.

O que deu errado no caminho: [ ].

Está no ar e o código é aberto. Links nos comentários. Críticas são muito bem-vindas.

:::post decisao | Ensinar: uma decisão técnica
A decisão mais difícil do meu projeto: [A] ou [B]?

A favor de A: [ ]
A favor de B: [ ]

Escolhi [ ], porque [motivo ligado ao seu caso].

Eu mudaria de ideia se [condição].

Passei a escrever uma página dessas para cada decisão. Seis semanas depois, eu já tinha esquecido metade dos motivos.
