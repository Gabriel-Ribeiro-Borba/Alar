:::plano
3 | Aulas e laboratório daqui
4 | Vídeo do Karpathy, em partes
3 | Projeto e primeiro post

:::aula O que é IA, sem mistério | 15
Inteligência artificial é o nome de um campo: fazer computadores realizarem tarefas que pareciam exigir inteligência. Dentro dele há camadas, uma dentro da outra.

| Camada | O que é | Exemplo |
|---|---|---|
| IA | O campo todo, incluindo regras escritas à mão | Um jogo de xadrez dos anos 90 |
| Machine learning | O programa aprende o padrão a partir de exemplos | Filtro de spam |
| Deep learning | Machine learning com redes neurais de muitas camadas | Reconhecer rostos |
| LLM | Rede neural treinada para continuar textos | ChatGPT, Claude, Gemini |

A virada está na segunda linha. Na programação comum, **você escreve a regra**. Em machine learning, você dá exemplos com a resposta e **o computador encontra a regra**.

Pense em separar e-mails de spam. Com regras, você escreveria "se contém *ganhe dinheiro*, é spam". O golpista muda uma letra e a regra quebra. Com machine learning, você mostra 10 mil e-mails já marcados e o programa descobre sozinho quais sinais importam.

## O que faz um engenheiro de IA

O nome confunde. Três profissões vizinhas:

- **Cientista de dados** responde perguntas com dados e estatística.
- **Engenheiro de machine learning** treina modelos e os mantém funcionando.
- **Engenheiro de IA** constrói produtos em cima de modelos que já existem, principalmente LLMs.

O engenheiro de IA é, antes de tudo, **um engenheiro de software** que sabe lidar com uma peça que erra de vez em quando. Por isso este programa passa por Python, dados e APIs antes de chegar em agentes.

> **Ideia para guardar:** modelo não é produto. O trabalho está em tudo o que fica ao redor dele: dados, busca, testes, limites, interface e custo.

:::quiz
? Um programa identifica fraude porque alguém escreveu "bloquear compras acima de R$ 5.000 de madrugada". Isso é machine learning?
- Sim, porque o computador toma a decisão
+ Não, porque a regra foi escrita por uma pessoa e não aprendida com exemplos
- Sim, porque envolve dados de clientes
! O critério é de onde vem a regra. Se uma pessoa escreveu, é programação comum, e muitas vezes isso basta.
? Qual atividade é mais típica de um engenheiro de IA?
- Criar um LLM novo do zero toda semana
- Fazer gráficos para a diretoria
+ Construir um assistente que responde sobre documentos da empresa usando um modelo existente
! Quase ninguém treina LLM do zero, porque custa milhões. O trabalho é transformar modelos prontos em sistemas confiáveis.
:::
:::cartas
Qual a diferença entre programação comum e machine learning? :: Na comum, a pessoa escreve a regra. Em machine learning, o programa aprende a regra com exemplos.
O que faz um engenheiro de IA? :: Constrói produtos em cima de modelos existentes: dados, busca, testes, limites, interface e custo.
:::

:::aula Como um LLM escreve | 20
Um LLM (*large language model*) faz uma coisa só: olha para o texto até aqui e calcula a probabilidade de cada próximo pedaço. Escolhe um, acrescenta ao texto e repete.

Esses pedaços se chamam **tokens**. Um token pode ser uma palavra, parte dela ou um sinal. "Engenharia" costuma virar dois ou três tokens.

Mexa na temperatura abaixo e gere algumas vezes. Temperatura baixa quase sempre escolhe o mais provável. Alta dá chance aos improváveis.

:::fig previsao

## Por que ele inventa coisas

O modelo foi treinado para produzir texto **plausível**. Texto plausível e texto verdadeiro coincidem muitas vezes, mas não sempre. Quando ele não tem a informação, a continuação mais provável ainda é uma frase que soa certa. Isso se chama **alucinação**.

Três consequências práticas que vão guiar toda a sua carreira:

1. Fluência não é prova. Uma resposta bem escrita pode estar errada.
2. O modelo não consulta um banco de fatos. Se precisa de fato, **você** fornece o fato no contexto.
3. O mesmo pedido pode dar respostas diferentes. Testar uma vez não prova nada.

## Contexto é a memória de trabalho

O modelo só enxerga o que está na **janela de contexto**: instruções, conversa e documentos enviados naquela chamada. O que ficou fora não existe para ele. Quando um chat "lembra" de você, é porque algum programa colocou aquela informação de volta no contexto.

:::quiz
? Um LLM cita um artigo científico que não existe. Qual a melhor explicação?
- O modelo está com defeito
+ Ele gerou uma continuação plausível, e uma citação com cara de real é plausível
- Ele consultou um banco de dados desatualizado
! O treino recompensa a continuação provável. Verificar a fonte é trabalho do sistema em volta, ou seja, seu.
? Você quer que o modelo responda sobre o contrato da sua empresa. O que é indispensável?
- Aumentar a temperatura
- Perguntar várias vezes até acertar
+ Colocar o trecho do contrato no contexto
! Sem o texto no contexto, ele só pode adivinhar. Essa ideia simples é a base do RAG, mais adiante no programa.
:::
:::cartas
O que um LLM calcula a cada passo? :: A probabilidade de cada próximo token, dado o texto até ali.
Por que LLMs alucinam? :: Porque foram treinados para gerar texto plausível, e plausível nem sempre é verdadeiro.
O que é janela de contexto? :: Tudo o que o modelo enxerga em uma chamada: instruções, conversa e documentos.
:::

:::aula Estudar programação quando a IA já programa | 15
Você pode pedir a uma IA todos os exercícios deste programa e receber respostas certas. E terminaria sem saber programar. Isso já foi medido.

Em 2026, a Anthropic publicou um experimento com 52 desenvolvedores, em sua maioria juniores, aprendendo uma biblioteca nova. O grupo que usou IA tirou cerca de **50%** na prova de compreensão. O grupo que programou à mão tirou **67%**. A maior diferença foi em achar defeitos no código. Entre os que usaram IA, foi bem melhor quem fez **perguntas para entender** do que quem só pediu código pronto. ([Leia o estudo](https://www.anthropic.com/research/AI-assistance-coding-skills))

Ao mesmo tempo, recusar IA também seria um erro: 83% dos desenvolvedores ouvidos pelo Stack Overflow em 2026 já usam IA de alguma forma. O mercado espera as duas coisas: que você saiba, e que saiba delegar.

## O acordo desta plataforma

| Fase | Como usar IA |
|---|---|
| Base | Só para explicar, dar dica e fazer perguntas. Você digita todo o código. |
| Software | Depois de tentar, para revisar o que você fez. |
| Dev com IA em diante | Para gerar código também, com você especificando, lendo e testando. |

## O ciclo de cada aula

1. **Leia** a aula de uma vez, sem anotar tudo.
2. **Faça** o exercício antes de olhar a solução. Travar por 15 minutos é parte do processo.
3. **Explique** com suas palavras no final. O tutor aponta o que faltou.
4. **Revise** os cartões nos dias seguintes. Lembrar com esforço fixa mais do que reler.

> **Regra dos 15 minutos:** travou? Tente 15 minutos. Depois peça uma *dica*, não a resposta. Se ainda travar, veja a solução, feche e refaça de memória.

:::quiz
? Você travou em um exercício de Python há 5 minutos. Qual o melhor próximo passo?
- Pedir o código pronto e seguir adiante
+ Continuar tentando e, depois de uns 15 minutos, pedir uma dica
- Pular o módulo
! O esforço de tentar lembrar e montar a solução é justamente o que cria a memória.
? No experimento citado, quem usou IA e foi melhor na prova fazia o quê?
+ Perguntas conceituais para entender o código
- Pedia para a IA corrigir todos os erros
- Pedia o código inteiro de uma vez
! O estudo mostra associação, não prova de causa, mas aponta na mesma direção de décadas de pesquisa sobre aprendizagem ativa.
:::
:::cartas
O que é a regra dos 15 minutos? :: Tentar por 15 minutos, pedir uma dica (não a resposta) e, se ver a solução, refazer de memória.
:::

:::aula Montando seu ambiente | 20
Você precisa de quatro coisas instaladas. Todas são gratuitas.

1. **Python**, a linguagem. Instale pelo `uv`, uma ferramenta que cuida das versões do Python e das bibliotecas de cada projeto. As instruções por sistema estão em [docs.astral.sh/uv](https://docs.astral.sh/uv/).
2. **VS Code**, o editor. Baixe em [code.visualstudio.com](https://code.visualstudio.com/) e instale a extensão *Python*.
3. **Git**, o histórico do código. Baixe em [git-scm.com](https://git-scm.com/).
4. **Conta no GitHub**, com um nome de usuário que você mostraria em entrevista.

Depois de instalar o `uv`, crie seu primeiro projeto no terminal:

```bash
uv init meu-primeiro-projeto
cd meu-primeiro-projeto
uv run main.py
```

A primeira linha cria uma pasta com um arquivo `main.py`. A segunda entra na pasta. A terceira executa.

## Desligue o preenchimento automático por IA

Nas fases Base e Software, desative sugestões de código por IA no VS Code (Copilot e similares). O autocompletar comum, que sugere nomes de funções, pode ficar.

## Enquanto isso, rode aqui mesmo

Esta página executa Python de verdade, dentro do navegador. Mude o nome e rode:

:::codigo Seu primeiro programa
nome = "Ana"
objetivo = "engenharia de IA"

# Troque os valores acima e complete a mensagem abaixo
mensagem = ""

print(mensagem)
---teste---
assert nome in mensagem, "A mensagem precisa conter o valor da variável nome"
assert objetivo in mensagem, "A mensagem precisa conter o valor da variável objetivo"
---solucao---
nome = "Ana"
objetivo = "engenharia de IA"

mensagem = f"{nome} está estudando {objetivo}"

print(mensagem)
:::
> O `f` antes das aspas permite colocar variáveis entre chaves dentro do texto: `f"Olá, {nome}"`.

:::quiz
? Para que serve o `uv` neste curso?
- Para escrever código no lugar do VS Code
+ Para gerenciar a versão do Python e as bibliotecas de cada projeto
- Para publicar o código no GitHub
! Cada projeto tem suas bibliotecas, isoladas. Isso evita que um projeto quebre o outro.
:::
:::cartas
O que é uma f-string? :: Um texto com f antes das aspas, que aceita variáveis entre chaves: f"Olá, {nome}".
Para que serve o uv? :: Gerenciar a versão do Python e as bibliotecas de cada projeto, sem misturar um com outro.
:::

:::recursos
video | Deep Dive into LLMs like ChatGPT | Andrej Karpathy, 3h31 | en | grátis | https://www.youtube.com/watch?v=7xTGNNLPyMI | A melhor explicação de como um LLM nasce. Veja em quatro partes, com legenda.
curso | Curso intensivo de machine learning: módulo de LLMs | Google | pt | grátis | https://developers.google.com/machine-learning/crash-course/llm/transformers?hl=pt-br | Texto curto em português sobre tokens e Transformers.
leitura | How AI assistance impacts the formation of coding skills | Anthropic | en | grátis | https://www.anthropic.com/research/AI-assistance-coding-skills | O estudo que justifica o jeito como você vai estudar aqui.
livro | Engenharia de IA | Chip Huyen, Novatec | pt | pago | https://www.martinsfontespaulista.com.br/engenharia-de-ia-1200231/p | O livro central da profissão. Leia agora só o capítulo 1 e volte no módulo LLMs.

:::projeto glossario | Glossário de IA em linguagem de gente | essencial | 3
**O que é.** Um repositório com um arquivo `README.md` que explica 12 termos de IA para alguém da sua família: token, modelo, treino, contexto, alucinação e outros que você escolher.

**Por que importa.** Mostra que você entende o suficiente para simplificar. E cria seu primeiro repositório sem depender de saber programar.

**Passos**
1. Liste os 12 termos.
2. Escreva cada um em até três frases, com um exemplo do dia a dia brasileiro.
3. Peça a uma pessoa que não é da área para ler e marcar o que não entendeu. Reescreva.
4. Crie um repositório público no site do GitHub e cole o texto no README.

**Pronto quando**
- Cada termo tem exemplo próprio, não copiado.
- Uma pessoa de fora da área leu e entendeu.
- O README diz quem você é e que este é o ponto de partida.

:::projeto diario | Diário de testes com LLM | extra | 3
**O que é.** Um documento em que você faz as mesmas 10 perguntas a três modelos gratuitos e registra acertos, erros e invenções.

**Pronto quando**
- Há uma tabela com pergunta, resposta resumida, veredito e fonte que confirma.
- Pelo menos três perguntas são sobre a sua cidade ou curso, onde é fácil conferir.
- Um parágrafo final diz em que tipo de pergunta eles mais erraram.

:::post comeco | Anunciar o começo, sem promessa
Comecei a estudar engenharia de IA do zero.

Curso ADS há 1 ano e percebi uma coisa: usar IA todo dia não significa saber construir com ela.

Meu plano:
1. Programar à mão antes de delegar
2. Um projeto público por módulo
3. Ensinar aqui o que eu aprender

A primeira lição já mudou como eu uso o ChatGPT: ele não consulta fatos, ele prevê a próxima palavra.

Se você está começando também, qual foi sua maior surpresa até agora?

:::post alucina | Ensinar: por que a IA inventa
Por que o ChatGPT inventa coisas com tanta confiança?

Porque ele não procura a resposta. Ele calcula qual pedaço de texto tem mais chance de vir depois.

Quando não sabe, a frase mais provável ainda soa certa.

Testei com [sua pergunta sobre a sua cidade]. Ele respondeu [o que ele inventou].

O que faço agora: se preciso de um fato, eu entrego o documento junto com a pergunta.

:::post estudo | Ensinar: IA atrapalha quem está aprendendo?
Um experimento de 2026 com 52 devs mediu o que acontece quando a gente aprende com IA do lado.

Com IA: 50% na prova.
Sem IA: 67%.

O detalhe que me interessou: quem usou a IA para perguntar "por quê?" foi bem melhor do que quem pediu código pronto.

Minha regra desde então: 15 minutos tentando antes de pedir uma dica.

(Estudo da Anthropic, link nos comentários.)
