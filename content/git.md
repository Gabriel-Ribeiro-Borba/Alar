:::plano
3 | Aulas daqui
4 | Praticar nos seus projetos
5 | Projeto e perfil no GitHub

:::aula Terminal sem medo | 20
O terminal é uma conversa por texto com o computador. Agentes de IA, servidores e ferramentas de deploy vivem nele.

| Comando | O que faz |
|---|---|
| `pwd` | mostra em que pasta você está |
| `ls` | lista os arquivos |
| `cd pasta` | entra na pasta |
| `cd ..` | volta uma pasta |
| `mkdir nome` | cria uma pasta |
| `cat arquivo` | mostra o conteúdo |
| `rm arquivo` | apaga, sem lixeira |

No Windows, use o **Git Bash**, que vem com o Git, ou o WSL. Assim os comandos são os mesmos de um servidor.

Três atalhos que mudam sua vida: **Tab** completa nomes, **seta para cima** repete o último comando e **Ctrl+C** interrompe o que está rodando.

> **Cuidado:** `rm -rf` apaga uma pasta inteira sem perguntar. Antes de rodar um comando que você copiou da internet ou de uma IA, entenda cada parte dele.

## Caminhos

- **Absoluto:** começa da raiz. `/home/ana/projetos/gastos`
- **Relativo:** começa de onde você está. `projetos/gastos`

A maioria dos erros "arquivo não encontrado" é só isto: você está em outra pasta. Rode `pwd` e confira.

:::quiz
? Seu programa diz que `dados.csv` não existe, mas você vê o arquivo na pasta. O que verificar primeiro?
- Se o Python está atualizado
+ Em que pasta o terminal está, com pwd
- Se o arquivo está corrompido
! Caminhos relativos dependem de onde o programa foi executado.
:::
:::cartas
Diferença entre caminho absoluto e relativo :: O absoluto parte da raiz do sistema. O relativo parte da pasta atual.
O que Ctrl+C faz no terminal? :: Interrompe o programa que está rodando.
:::

:::aula Git: um histórico que salva sua pele | 25
Git guarda fotografias do seu projeto. Cada fotografia é um **commit**, com data, autor e mensagem. Você pode voltar a qualquer uma.

O caminho de uma mudança tem três paradas:

:::fig git

```bash
git init                      # começa a guardar o histórico desta pasta
git status                    # o que mudou? Use o tempo todo
git add gastos.py             # escolhe o que entra na foto
git commit -m "Adiciona total por categoria"
git log --oneline             # vê o histórico
```

## Mensagens que ajudam

Complete a frase "Este commit...": *Corrige valor com vírgula*, *Adiciona menu de resumo*. "Ajustes" e "agora vai" não contam nada.

Faça commits pequenos, um por ideia. Quando você trabalhar com agentes, essa é a sua rede de segurança: commit antes de delegar, e qualquer estrago se desfaz com um comando.

## O que nunca vai para o Git

Crie um arquivo `.gitignore` listando o que deve ficar de fora:

```bash
.venv/
.env
__pycache__/
```

O `.env` guarda senhas e chaves de API. **Uma chave publicada no GitHub é encontrada por robôs em minutos**, e a conta chega no seu cartão. Se acontecer, apagar o arquivo não adianta, porque ele continua no histórico. Revogue a chave no site do provedor imediatamente.

:::quiz
? Você publicou sua chave de API sem querer e apagou o arquivo em um novo commit. Está resolvido?
- Sim, o arquivo não existe mais
+ Não. A chave continua no histórico, então precisa ser revogada
- Sim, se o repositório tiver poucas visitas
! Trate toda chave exposta como roubada. Revogue e gere outra.
? Qual a melhor mensagem de commit?
- "atualizações"
+ "Corrige soma quando a lista está vazia"
- "commit 14"
! Quem lê precisa saber o que mudou sem abrir o código.
:::
:::cartas
As três paradas de uma mudança no Git :: Pasta de trabalho, área de preparação (git add) e histórico (git commit).
Publicou uma chave de API. E agora? :: Revogar no provedor e gerar outra. Apagar o arquivo não remove do histórico.
:::

:::aula GitHub, branches e pull requests | 25
Git roda no seu computador. **GitHub** é o site que hospeda os repositórios e onde equipes trabalham juntas.

```bash
git remote add origin https://github.com/voce/gastos.git
git push -u origin main       # envia seus commits
git pull                      # traz os dos outros
```

## Branch: um rascunho paralelo

Uma **branch** é uma linha paralela do histórico. Você mexe à vontade sem tocar na versão que funciona.

```bash
git switch -c resumo-mensal   # cria e entra na branch
# ...edita, add, commit...
git push -u origin resumo-mensal
```

No GitHub, você abre um **pull request** (PR): um pedido para juntar a branch à principal, com espaço para revisão. Em empresas, quase todo código entra por PR, seja escrito por pessoas ou por agentes.

Pratique sozinho: abra PRs no seu próprio repositório. Escreva na descrição **o que mudou, por quê e como testar**. É o hábito que mais impressiona em um primeiro emprego.

## Conflito

Acontece quando duas mudanças tocam a mesma linha. O Git marca os dois trechos no arquivo:

```
<<<<<<< HEAD
total = soma(gastos)
=======
total = sum(g["valor"] for g in gastos)
>>>>>>> resumo-mensal
```

Você escolhe o que fica, apaga as marcas e faz o commit. Só isso.

:::quiz
? Para que serve um pull request?
- Para baixar código do GitHub
+ Para propor uma mudança e permitir revisão antes de juntar ao código principal
- Para apagar uma branch
! O nome confunde. Baixar é `git pull`. O pull request é um pedido de revisão.
:::
:::cartas
O que escrever em um PR? :: O que mudou, por que mudou e como testar.
O que é um conflito no Git? :: Duas mudanças na mesma linha. Você escolhe a versão, apaga as marcas e faz commit.
:::

:::recursos
livro | Pro Git | Scott Chacon e Ben Straub | pt | grátis | https://git-scm.com/book/pt-br/v2 | A referência oficial, em português. Leia os capítulos 1 a 3.
curso | Introduction to GitHub | GitHub Skills | en | grátis | https://github.com/skills/introduction-to-github | Você aprende abrindo um PR de verdade, com um robô guiando.
curso | Curso de Git e GitHub | Curso em Vídeo | pt | grátis | https://www.youtube.com/playlist?list=PLHz_AreHm4dm7ZULPAmadvNhH6vk9oNZA | Vídeo em português que usa interface gráfica. Bom para os conceitos; os comandos você treina aqui.
leitura | Learn Git Branching | Peter Cottle | pt | grátis | https://learngitbranching.js.org/?locale=pt_BR | Um jogo que desenha as branches enquanto você digita comandos.

:::projeto perfil | Seu perfil do GitHub | essencial | 3
**O que é.** Um repositório com o mesmo nome do seu usuário. O README dele aparece no topo do seu perfil.

**Passos**
1. Escreva quem você é em duas frases, o que está estudando e o que já construiu.
2. Liste seus projetos com uma linha cada: problema e resultado.
3. Suba o controle de gastos e o gerador de texto, cada um com README.
4. Fixe os melhores no perfil.

**Pronto quando**
- Uma pessoa entende em 20 segundos o que você estuda e o que já fez.
- Não há parede de ícones de tecnologias que você não domina.
- Cada projeto fixado tem README com imagem ou exemplo de uso.

:::projeto pr-publico | Seu primeiro PR em projeto de outra pessoa | extra | 3
**O que é.** Uma correção pequena e útil em um projeto aberto: erro de digitação na documentação, link quebrado, tradução.

**Pronto quando**
- Você leu o CONTRIBUTING do projeto e seguiu as regras.
- O PR explica o que mudou em poucas linhas.
- Você respondeu à revisão com educação, mesmo que não aceitem.

Não abra PR só para acumular números. Mantenedores percebem, e seu histórico é público.

:::post chave | Ensinar: o erro que custa dinheiro
Nunca suba o arquivo .env para o GitHub.

Existem robôs varrendo repositórios públicos atrás de chaves de API. Eles acham em minutos.

E apagar o arquivo depois não resolve: ele continua no histórico do Git.

O que fazer:
1. .env no .gitignore antes do primeiro commit
2. Vazou? Revogue a chave no site do provedor
3. Só depois limpe o histórico

Salve para o seu próximo projeto.

:::post commit | Ensinar: a frase que melhora seus commits
Um truque simples para escrever mensagens de commit:

Complete a frase "Este commit..."

"Este commit ajustes" não faz sentido.
"Este commit corrige valor com vírgula" faz.

Voltei nos meus commits antigos e encontrei: "[sua pior mensagem]".

Qual foi a sua pior?
