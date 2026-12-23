:::plano
5 | Aulas e laboratório daqui
10 | Guia do Hamel Husain e curso
20 | Avaliar seu RAG de verdade

:::aula Por que "testei e pareceu bom" não serve | 25
Software comum dá sempre a mesma resposta. Sistemas com LLM, não. Você muda uma frase no prompt para corrigir um caso, e sem perceber estraga outros cinco.

**Evals** são testes para sistemas que não têm uma única resposta certa. Um eval tem três partes:

1. **Casos:** entradas reais, incluindo as difíceis.
2. **Execução:** seu sistema roda em todos.
3. **Nota:** algo decide se cada saída é aceitável.

Com isso, "acho que melhorou" vira "passou de 71% para 84%, sem piorar em nenhuma categoria".

Em uma análise de 390 vagas de engenharia de IA publicada em 2026, evals apareciam em **56%**, atrás apenas de experiência com LLMs e Python. É a habilidade que iniciantes mais ignoram e uma das que o mercado mais pede.

## Comece lendo, não medindo

O passo que quase todos pulam é a **análise de erros**:

1. Pegue 50 a 100 interações reais.
2. Leia uma por uma. Anote com suas palavras o primeiro problema de cada.
3. Agrupe as anotações em categorias.
4. Conte. As duas ou três maiores são sua lista de trabalho.

Só então crie medições, uma para cada falha **que acontece de verdade**. Notas genéricas como "utilidade: 4,2" não dizem o que consertar.

:::codigo Análise de erros
from collections import Counter
# anotacoes: lista de (id, categoria ou None se estava boa)
# Devolva (taxa_de_sucesso, [(categoria, quantidade), ...] da maior para a menor)

def analisar(anotacoes):
    return 0, []

notas = [(1, None), (2, "sem fonte"), (3, "prazo errado"), (4, "sem fonte"), (5, None)]
print(analisar(notas))
---teste---
assert analisar(notas) == (0.4, [("sem fonte", 2), ("prazo errado", 1)])
assert analisar([(1, None)]) == (1.0, [])
---solucao---
from collections import Counter

def analisar(anotacoes):
    boas = sum(1 for _, c in anotacoes if c is None)
    contagem = Counter(c for _, c in anotacoes if c is not None)
    return boas / len(anotacoes), contagem.most_common()

notas = [(1, None), (2, "sem fonte"), (3, "prazo errado"), (4, "sem fonte"), (5, None)]
print(analisar(notas))
:::

:::quiz
? Qual o primeiro passo para avaliar um sistema com LLM?
- Instalar uma plataforma de avaliação
+ Ler dezenas de saídas reais e anotar as falhas
- Pedir a um LLM uma nota de 1 a 10
! Sem ler, você mede o que imaginou que falharia, não o que falha.
:::
:::cartas
Três partes de um eval :: Casos, execução do sistema e uma forma de dar nota.
O que é análise de erros? :: Ler interações reais, anotar a falha de cada uma, agrupar e contar.
:::

:::aula Três formas de dar nota | 30
Use sempre a mais barata que resolver:

| Forma | Serve para | Custo |
|---|---|---|
| **Código** | Formato, citação existente, valor exato, limite de tamanho | Zero |
| **LLM como juiz** | Fidelidade ao texto, tom, resposta completa | Baixo |
| **Pessoa** | Definir o padrão, casos delicados, conferir o juiz | Alto |

Muita coisa que parece subjetiva cabe em código: a resposta cita uma fonte que existe? O valor em reais aparece no documento? A ferramenta certa foi chamada?

## Construindo um juiz confiável

Um juiz é um prompt, e prompts erram. Regras que funcionam:

1. **Uma falha por juiz.** "A resposta afirma algo que não está nos documentos?" Nada de "avalie a qualidade geral".
2. **Aprovado ou reprovado**, não nota de 1 a 5. Ninguém sabe a diferença entre 3 e 4, nem o modelo.
3. **Peça a justificativa antes do veredito.**
4. **Confira o juiz contra você.** Rotule 50 a 100 casos à mão e compare.

Nesta comparação, a acurácia engana de novo, porque a maioria dos casos é boa. Olhe separadamente: dos **bons**, quantos o juiz aprova? Dos **ruins**, quantos ele reprova?

:::codigo O juiz é confiável?
# humano e juiz: listas de True (aprovado) e False (reprovado)
# Devolva (acerto_nos_bons, acerto_nos_ruins)

def conferir_juiz(humano, juiz):
    return 0, 0

humano = [True]*8 + [False]*2
juiz   = [True]*10
print(conferir_juiz(humano, juiz))
---teste---
assert conferir_juiz([True]*8+[False]*2, [True]*10) == (1.0, 0.0), "80% de concordância e não pega nenhum erro!"
assert conferir_juiz([True,True,False,False], [True,False,False,True]) == (0.5, 0.5)
---solucao---
def conferir_juiz(humano, juiz):
    bons  = [j for h, j in zip(humano, juiz) if h]
    ruins = [j for h, j in zip(humano, juiz) if not h]
    return sum(bons) / len(bons), sum(not j for j in ruins) / len(ruins)

humano = [True]*8 + [False]*2
juiz   = [True]*10
print(conferir_juiz(humano, juiz))
:::
> Esse juiz concorda com a pessoa em 80% dos casos e é inútil: nunca encontra um erro.

:::quiz
? Você quer checar se toda resposta cita uma fonte existente. Qual forma de nota?
+ Código
- LLM como juiz
- Pessoa
! É verificável por regra. Código é grátis, instantâneo e não muda de opinião.
? Por que preferir "aprovado ou reprovado" a uma nota de 1 a 5?
- Porque gasta menos tokens
+ Porque obriga a definir o que é aceitável e reduz inconsistência
- Porque o modelo não sabe contar
! Se você não consegue dizer o que separa 3 de 4, o número só parece preciso.
:::
:::cartas
Ordem de preferência para dar nota :: Código, depois LLM como juiz, depois pessoa.
Quatro regras de um bom juiz :: Uma falha por juiz, aprovado ou reprovado, justificativa antes, conferido contra rótulos humanos.
:::

:::aula Um conjunto de casos que presta | 25
Seu conjunto de avaliação é um ativo. Vale mais que o prompt, porque sobrevive à troca de modelo.

## De onde tirar casos

1. **Uso real**, a melhor fonte. Anonimize antes.
2. **Falhas relatadas.** Todo bug vira caso.
3. **Casos sintéticos** para começar do zero. Gere por combinação: tipo de usuário × assunto × dificuldade. Depois revise um por um.
4. **Casos que devem ser recusados:** perguntas fora do assunto, tentativas de ataque, pergunta sem resposta nos documentos.

O quarto grupo é o mais esquecido. Um sistema que nunca é testado com "não sei" aprende a inventar.

## Quantos?

Comece com 30 a 50. Diferenças grandes já aparecem. Para detectar melhorias pequenas, você precisa de centenas. Com 50 casos, passar de 80% para 84% são **dois casos**, o que pode ser sorte.

Rode mais de uma vez. Se o mesmo sistema oscila entre 78% e 84% sem mudança, uma "melhora" de 4 pontos não significa nada.

## Evals no dia a dia

- A cada mudança de prompt, modelo ou busca, rode tudo.
- Coloque uma versão rápida no CI. Se cair abaixo do limite, o PR não entra.
- Separe **regressão** (o que já funciona e precisa continuar, meta perto de 100%) de **capacidade** (o que ainda é difícil, começa baixo).

:::codigo A melhora é real?
# Compare duas versões nos MESMOS casos.
# a e b: listas de bool na mesma ordem.
# Devolva {"a": %, "b": %, "melhorou": n, "piorou": n, "quais_pioraram": [índices]}
# % arredondado para inteiro.

def comparar(a, b):
    return {}

---teste---
r = comparar([True, True, False, False, True], [True, False, True, True, True])
assert r == {"a": 60, "b": 80, "melhorou": 2, "piorou": 1, "quais_pioraram": [1]}, r
---solucao---
def comparar(a, b):
    pct = lambda x: round(100 * sum(x) / len(x))
    pioraram = [i for i, (x, y) in enumerate(zip(a, b)) if x and not y]
    melhorou = sum(1 for x, y in zip(a, b) if y and not x)
    return {"a": pct(a), "b": pct(b), "melhorou": melhorou,
            "piorou": len(pioraram), "quais_pioraram": pioraram}
:::
> Olhe sempre **quais pioraram**. A média pode subir enquanto um caso crítico quebra.

:::quiz
? Com 50 casos, sua taxa foi de 80% para 84%. O que concluir?
- A mudança funcionou
+ Pouco: são dois casos. Rode de novo e veja quais mudaram
- O modelo piorou
! Diferença pequena em amostra pequena pode ser acaso.
:::
:::cartas
Que tipo de caso de avaliação é o mais esquecido? :: Os que devem ser recusados ou respondidos com "não sei".
Eval de regressão e de capacidade :: Regressão protege o que já funciona (perto de 100%). Capacidade mede o que ainda é difícil.
Por que o conjunto de casos vale mais que o prompt? :: Porque continua valendo quando o modelo e o prompt mudam.
:::

:::recursos
leitura | AI Evals: Everything You Need to Know | Hamel Husain e Shreya Shankar | en | grátis | https://hamel.dev/blog/posts/evals-faq/ | A referência prática mais citada. Leia inteiro.
leitura | Demystifying evals for AI agents | Anthropic | en | grátis | https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents | Como avaliar agentes: tarefas, tentativas, notas.
livro | Evals for AI Engineers | Shankar e Husain, O'Reilly | en | pago | https://www.oreilly.com/library/view/evals-for-ai/9798341660717/ | Lançado em 2026, é o primeiro livro dedicado ao tema.
curso | Cursos sobre evals | Anthropic Academy | en | grátis | https://anthropic.skilljar.com/ | Inclui uma introdução a evals com seus próprios dados.
livro | Engenharia de IA, capítulos 3 e 4 | Chip Huyen | pt | pago | https://www.martinsfontespaulista.com.br/engenharia-de-ia-1200231/p | Metodologia de avaliação em português.

:::projeto eval-rag | Avaliação completa do seu RAG | essencial | 16
**O que é.** Transforme o projeto do módulo RAG em um sistema medido.

**Passos**
1. Colete 80 interações reais e faça a análise de erros. Publique as categorias.
2. Escreva verificações em código para tudo o que for possível.
3. Crie **um** juiz para a falha mais importante. Rotule 60 casos e meça se ele concorda com você.
4. Rode três versões do sistema e compare caso a caso.
5. Coloque a versão rápida no GitHub Actions.

**Pronto quando**
- O README mostra as categorias de falha antes e depois.
- O acerto do juiz nos bons **e** nos ruins está publicado.
- Um PR com queda de qualidade é barrado sozinho.

**Por que se destaca.** Este é provavelmente o projeto que mais vai render conversa em entrevista.

:::projeto benchmark | Um teste em português | extra | 10
**O que é.** 100 questões sobre algo bem brasileiro (gírias regionais, regras do SUS, Código de Trânsito) para comparar modelos.

**Pronto quando**
- Cada questão tem fonte que confirma a resposta.
- O conjunto está publicado no Hugging Face com descrição e licença.
- Você compara pelo menos três modelos e discute as limitações.

:::post juiz | Ensinar: 80% de concordância, zero utilidade
Criei um "juiz" de IA para avaliar respostas. Ele concordava comigo em 80% dos casos.

Era inútil.

8 respostas eram boas, 2 eram ruins. Ele aprovou as 10.

Agora eu meço separado:
Das boas, quantas ele aprova?
Das ruins, quantas ele reprova?

A segunda pergunta é a que importa.

:::post leitura | Mostrar: li 80 conversas
Li 80 conversas do meu assistente, uma por uma, com um caderno do lado.

Eu achava que o problema era [ ].

O que apareceu:
[ ]%: [categoria]
[ ]%: [categoria]
[ ]%: [categoria]

Teria passado uma semana consertando a coisa errada.

Antes de qualquer ferramenta de avaliação: leia.
