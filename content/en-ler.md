:::plano
2 | Aulas daqui
18 | freeCodeCamp A2 ou B1
10 | 20 minutos por dia de documentação

:::aula Ler sem traduzir palavra por palavra | 20
Vagas no Brasil costumam pedir inglês intermediário **para leitura técnica**. É a primeira meta, e a mais rápida de atingir, porque inglês técnico repete sempre as mesmas palavras.

## O método das três passadas

1. **Passada de 30 segundos.** Títulos, código, imagens. Sobre o que é?
2. **Leitura corrida.** Não pare em palavra desconhecida. Marque.
3. **Volta nas marcadas** que apareceram mais de duas vezes. Só essas valem dicionário.

## Os falsos amigos da área

| Palavra | Parece | Significa |
|---|---|---|
| *actually* | atualmente | na verdade |
| *eventually* | eventualmente | com o tempo, no fim |
| *library* | livraria | biblioteca |
| *assume* | assumir | supor |
| *support* | suportar | dar suporte, apoiar |
| *deprecated* | depreciado | desaconselhado, vai ser removido |
| *issue* | (sem tradução fixa) | problema relatado |

## Palavras de força em documentação

**must** é obrigatório. **should** é recomendado. **may** é permitido. Confundir *should* com *must* já causou muito bug.

> *"You **should** set a timeout. The client **must** send the header. The server **may** return 429."*
> Você deveria definir um tempo limite. O cliente é obrigado a enviar o cabeçalho. O servidor pode devolver 429.

:::quiz
? "This function is deprecated and will eventually be removed." O que isso quer dizer?
- A função está com defeito e talvez seja removida
+ A função é desaconselhada e, com o tempo, será removida
- A função foi removida hoje
! *Eventually* não é "eventualmente". É certeza, só não diz quando.
? "The client must retry only on 5xx." O que é obrigatório?
+ Tentar de novo só em erros 5xx
- Tentar de novo em qualquer erro
- É só uma sugestão
! *Must* não deixa escolha.
:::
:::cartas
eventually :: com o tempo, no fim (não é "eventualmente")
actually :: na verdade (não é "atualmente")
to assume :: supor, presumir
deprecated :: desaconselhado, será removido no futuro
must, should, may :: obrigatório, recomendado, permitido
:::

:::aula Mensagens de erro e perguntas em inglês | 20
Erros seguem moldes. Aprenda o molde e você lê todos:

| Mensagem | Quer dizer |
|---|---|
| *X is not defined* | O nome X não existe. Erro de digitação ou import |
| *expected X, got Y* | Esperava X e recebeu Y |
| *missing 1 required argument* | Faltou um argumento obrigatório |
| *cannot import name X from Y* | X não existe em Y. Versão diferente? |
| *index out of range* | A posição não existe na lista |
| *connection refused* | Ninguém está ouvindo naquele endereço |
| *rate limit exceeded* | Pedidos demais. Espere |

## Pesquisar em inglês rende mais

A fórmula: **ferramenta + o que você quer + o erro sem dados pessoais**.

- `fastapi upload file size limit`
- `pandas read_csv decimal comma`

## Prática diária de 20 minutos

1. Troque o idioma do GitHub, do VS Code e do celular para inglês.
2. Leia **uma página** de documentação do que está estudando.
3. Escreva **uma frase** em inglês resumindo.
4. Peça ao tutor: *"Correct my sentence and explain the mistake in Portuguese."*

:::quiz
? "TypeError: expected str, got int". Qual o problema?
+ A função queria texto e recebeu número inteiro
- A função queria número e recebeu texto
- O arquivo não existe
! *Expected* é o esperado. *Got* é o que chegou.
:::
:::cartas
expected X, got Y :: esperava X e recebeu Y
to retry / to fail / to raise :: tentar de novo / falhar / lançar (um erro)
rate limit exceeded :: limite de pedidos ultrapassado
out of range :: fora do intervalo
:::

:::recursos
curso | A2 English for Developers | freeCodeCamp | en | grátis | https://www.freecodecamp.org/learn/a2-english-for-developers/ | Inglês no contexto de trabalho de tecnologia, com certificado gratuito.
curso | B1 English for Developers | freeCodeCamp | en | grátis | https://www.freecodecamp.org/news/freecodecamps-b1-english-for-developers-certification-is-now-live/ | O nível seguinte, com 73 diálogos gravados.
leitura | Simple English Wikipedia: Artificial intelligence | Wikipedia | en | grátis | https://simple.wikipedia.org/wiki/Artificial_intelligence | Artigos com vocabulário reduzido. Ótimo começo.
video | BBC Learning English | BBC | en | grátis | https://www.bbc.co.uk/learningenglish | Aulas curtas por nível, com áudio e texto.

:::projeto vocab | Glossário vivo de inglês técnico | essencial | 4
**O que é.** Um repositório com 100 termos que **você** encontrou lendo, cada um com a frase original e a tradução no contexto.

**Pronto quando**
- Todas as frases vêm de documentação ou issues reais, com link.
- Há uma seção de falsos amigos.

:::post amigos | Ensinar: falsos amigos do inglês técnico
"This will eventually be removed."

Eu lia "talvez seja removido". Errado.

Eventually = com o tempo. Vai ser removido, sim.

Outros que me enganavam:
actually = na verdade
assume = supor
library = biblioteca

Qual falso amigo já te enganou em documentação?
