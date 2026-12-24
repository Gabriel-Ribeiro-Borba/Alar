# Projetos e ideias de post das trilhas por área

Formato igual ao de projetos.md. Post de ideia tem três linhas: Gancho, Conte (itens separados por ";") e Imagem.

:::projeto logica | logica/caixa | O caixa eletrônico no papel | essencial | 3
**O que é.** O passo a passo de um caixa eletrônico que entrega qualquer valor com o menor número de notas, primeiro no papel e depois em código.

**Passos**
1. Escreva os passos em português, sem pensar em linguagem.
2. Teste à mão com três valores, um deles impossível.
3. Passe para código.
4. Peça a alguém para tentar quebrar.

**Pronto quando**
- Funciona para 20 valores diferentes.
- Avisa quando o valor é impossível.
- O papel e o código estão no mesmo lugar, com foto.

:::post logica | logica/post | O dia em que o problema não era o código
Gancho: Travei em um exercício por [tempo]. O erro não estava no código.
Conte: O que o exercício pedia ; Onde seu raciocínio falhou ; O que mudou quando você escreveu os passos no papel
Imagem: Foto da folha rabiscada ao lado do código pronto. Papel de verdade chama mais atenção que print.

:::projeto web | web/comercio | Site para um comércio do bairro | essencial | 8
**O que é.** Uma página real para um comércio que você conhece, com horário, mapa, fotos e botão de WhatsApp.

**Passos**
1. Converse com o dono e anote o que os clientes perguntam.
2. Desenhe no papel para celular primeiro.
3. Construa com HTML e CSS puros.
4. Publique no GitHub Pages e mostre no celular dele.

**Pronto quando**
- Abre bem em 360 pixels e no computador.
- A nota de acessibilidade no Lighthouse passa de 90.
- O dono viu e pediu pelo menos uma mudança.

:::post web | web/post | Um site para quem precisava
Gancho: O [comércio] do meu bairro não tinha site. Agora tem.
Conte: O que os clientes sempre perguntavam ; Uma decisão de tela que você tomou por causa disso ; O que o dono pediu para mudar
Imagem: Celular na mão, com o site aberto, na frente do comércio. Peça autorização antes.

:::projeto js | js/cep | Busca de endereço e clima da sua cidade | essencial | 8
**O que é.** Uma página em que a pessoa digita o CEP e vê endereço e previsão do tempo, usando APIs públicas.

**Passos**
1. Consulte o CEP na BrasilAPI.
2. Busque o clima em uma API aberta, como a Open-Meteo.
3. Trate CEP errado, internet lenta e API fora do ar.
4. Guarde as últimas buscas no navegador.

**Pronto quando**
- Nenhum erro deixa a tela travada.
- Funciona pelo teclado.
- O README explica uma decisão sua.

:::post js | js/post | O que acontece quando a API cai
Gancho: Meu projeto funcionava. Aí a API saiu do ar.
Conte: O que a pessoa via antes ; O que ela vê agora ; Por que tratar erro é parte do projeto
Imagem: Duas telas lado a lado: a versão que travava e a que avisa o que houve.

:::projeto ts | ts/converte | Converta um projeto seu | essencial | 5
**O que é.** Um projeto seu em JavaScript, passado para TypeScript em modo estrito.

**Passos**
1. Ligue o modo strict.
2. Converta um arquivo por vez, com commit em cada um.
3. Troque todo any por um tipo de verdade.
4. Anote os erros que os tipos revelaram.

**Pronto quando**
- O projeto compila sem any.
- O README lista pelo menos dois erros reais que os tipos mostraram.

:::post ts | ts/post | Os erros que estavam escondidos
Gancho: Passei um projeto para TypeScript e ele reclamou [N] vezes.
Conte: Um erro real que estava escondido ; O que aconteceria com o usuário ; Quanto tempo levou
Imagem: Print do erro sublinhado no editor, com uma seta simples apontando a causa.

:::projeto react | react/painel | Um painel que você usaria | essencial | 12
**O que é.** Um aplicativo para um problema seu: gastos, treinos, estudos ou leitura, com filtros, gráfico e dados que não somem.

**Passos**
1. Liste as telas e os estados de cada uma: vazia, carregando, erro e cheia.
2. Separe os componentes no papel.
3. Construa a versão sem estilo primeiro.
4. Publique e use por uma semana.

**Pronto quando**
- Você usou por sete dias.
- Todos os quatro estados existem.
- Há um vídeo de 30 segundos no README.

:::post react | react/post | Usei meu próprio app por sete dias
Gancho: Criei um app de [assunto]. Usei por 7 dias e mudei [N] coisas.
Conte: O problema que ele resolve ; O que só apareceu com o uso ; A mudança que mais ajudou
Imagem: Vídeo curto da tela, com o antes e o depois da mudança. Vídeo mostra o app vivo.

:::projeto front-prof | front-prof/resgate | Resgate de um site | essencial | 7
**O que é.** Pegue um projeto seu ou um site aberto e melhore acessibilidade e velocidade, medindo antes e depois.

**Passos**
1. Rode o Lighthouse e guarde o resultado.
2. Navegue só com o teclado e anote onde travou.
3. Corrija os cinco piores problemas.
4. Escreva três testes do caminho principal.

**Pronto quando**
- Os números de antes e depois estão no README.
- Dá para usar tudo sem mouse.
- Os testes rodam a cada push.

:::post front-prof | front-prof/post | Tirei o mouse da mesa
Gancho: Tentei usar meu site só com o teclado. Travei em [N] segundos.
Conte: Onde você travou ; A correção, que costuma ser pequena ; Quem isso ajuda
Imagem: O relatório do Lighthouse antes e depois, lado a lado, com os números grandes.

:::projeto node | node/encurtador | Encurtador de links com estatísticas | essencial | 10
**O que é.** Um serviço que encurta links, conta cliques por dia e mostra em uma página.

**Passos**
1. Desenhe as rotas e a tabela do banco.
2. Valide o endereço recebido.
3. Guarde em PostgreSQL.
4. Escreva testes para link inválido e link repetido.

**Pronto quando**
- Está no ar, com link.
- Os testes passam a cada push.
- Uma chave ou senha nunca aparece no código.

:::post node | node/post | Do clique ao banco de dados
Gancho: O que acontece quando alguém clica em um link curto? Construí um para entender.
Conte: O caminho do clique, em três passos ; O que você guarda e o que não guarda, por privacidade ; O caso estranho que apareceu
Imagem: Um desenho simples com três caixas: navegador, servidor e banco. Feito à mão funciona bem.

:::projeto java | java/biblioteca | Sistema de biblioteca no terminal | essencial | 8
**O que é.** Cadastro de livros, empréstimos e atrasos, com regras claras e testes.

**Passos**
1. Escreva as regras: prazo, limite e multa.
2. Modele as classes no papel.
3. Guarde em arquivo.
4. Teste as regras com JUnit.

**Pronto quando**
- Regras difíceis têm teste.
- Nenhuma classe faz tudo sozinha.
- O README mostra o desenho das classes.

:::post java | java/post | A regra que virou teste
Gancho: Quanto custa devolver um livro com 3 dias de atraso? Meu sistema errou.
Conte: A regra em português ; O teste que mostrou o erro ; O que você aprendeu sobre escrever regras
Imagem: Print do teste vermelho e, ao lado, do teste verde.

:::projeto spring | spring/agenda | API de agendamento | essencial | 12
**O que é.** Agendamento para um salão ou clínica, sem dois clientes no mesmo horário.

**Passos**
1. Escreva as regras de conflito.
2. Modele serviços, horários e clientes.
3. Trate dois pedidos simultâneos para o mesmo horário.
4. Documente com OpenAPI.

**Pronto quando**
- Dois pedidos ao mesmo tempo não criam conflito, e há teste disso.
- Está no ar com documentação.
- Erros voltam com mensagem útil.

:::post spring | spring/post | Dois clientes, um horário
Gancho: E se duas pessoas clicarem no mesmo horário ao mesmo tempo?
Conte: Como você provocou o problema ; A solução que escolheu ; O que ela custa
Imagem: Desenho de dois celulares apontando para a mesma vaga na agenda.

:::projeto algoritmos | algoritmos/trinta | Quinze problemas, quinze explicações | essencial | 10
**O que é.** Um repositório com 15 problemas resolvidos e, para cada um, a ideia em duas frases.

**Passos**
1. Comece pelos fáceis de lista e dicionário.
2. Tente por 25 minutos antes de ver a solução.
3. Escreva a ideia com suas palavras.
4. Refaça uma semana depois os que você não conseguiu.

**Pronto quando**
- São 15 problemas, com ideia e custo de cada um.
- Pelo menos cinco foram refeitos sem consulta.

:::post algoritmos | algoritmos/post | O problema que parecia difícil
Gancho: Passei 25 minutos em um problema. A saída era um dicionário.
Conte: O que você tentou primeiro ; A pista que você não viu ; Onde essa ideia aparece no trabalho
Imagem: Um desenho da ideia, com setas, no lugar do código. Desenho se entende sem parar de rolar.

:::projeto arquitetura | arquitetura/registro | Três decisões registradas | essencial | 5
**O que é.** Registro de três decisões de um projeto seu: contexto, opções, escolha e consequência.

**Passos**
1. Escolha decisões que você realmente tomou.
2. Liste pelo menos duas opções para cada.
3. Escreva o que você perdeu com a escolha.
4. Peça a alguém para discordar.

**Pronto quando**
- Cada registro cabe em uma página.
- Há um desenho do sistema com no máximo oito caixas.
- Uma decisão mudou ou foi defendida depois da crítica.

:::post arquitetura | arquitetura/post | A decisão que eu defenderia hoje
Gancho: Escolhi [opção] em vez de [opção]. Perdi [o quê].
Conte: O contexto, em uma frase ; Por que a escolha fez sentido ; Quando você escolheria o contrário
Imagem: O desenho do sistema, limpo e com poucas caixas. Destaque só a parte da decisão.

:::projeto rnative | rnative/offline | Um app que funciona sem internet | essencial | 12
**O que é.** Um app útil no dia a dia que guarda dados no aparelho e sincroniza quando a internet volta.

**Passos**
1. Escolha algo que você use na rua.
2. Guarde tudo localmente primeiro. Para sincronizar, use um serviço pronto com plano grátis ou exporte um arquivo.
3. Trate a falta de permissão e de sinal.
4. Entregue para três pessoas usarem.

**Pronto quando**
- Funciona em modo avião.
- Três pessoas usaram e você anotou o que travou.
- Há um vídeo do uso no README.

:::post rnative | rnative/post | Testei no modo avião
Gancho: Meu app era ótimo. Até eu entrar no metrô.
Conte: O que quebrou sem internet ; Como ele se comporta agora ; Quem precisa disso
Imagem: Foto do app aberto no celular com o ícone de modo avião aparecendo.

:::projeto android | android/habito | App de hábito com lembrete | essencial | 12
**O que é.** Um app nativo que registra um hábito e avisa na hora certa, mesmo com a tela apagada.

**Passos**
1. Desenhe três telas.
2. Guarde com Room.
3. Agende a notificação e peça permissão no momento certo.
4. Teste girando a tela e matando o app.

**Pronto quando**
- A notificação chega com o app fechado.
- Nada se perde ao girar a tela.
- Há testes da regra principal.

:::post android | android/post | A notificação que não chegava
Gancho: Meu app avisava na hora certa. Só quando estava aberto.
Conte: O que o sistema faz para poupar bateria ; Como você resolveu ; O que testar sempre
Imagem: Print da notificação na tela bloqueada, com horário visível.

:::projeto loja | loja/lancamento | Lançamento de verdade | essencial | 8
**O que é.** Seu app na loja ou em teste aberto, com página, política de privacidade e gente usando.

**Passos**
1. Escreva nome, descrição e política de privacidade.
2. Faça imagens que mostram uso real.
3. Convide testadores.
4. Corrija e lance a segunda versão.

**Pronto quando**
- Há um link que qualquer pessoa abre.
- Saiu pelo menos uma atualização depois de um retorno.
- Você sabe quantas pessoas instalaram. A conta de desenvolvedor é paga: se não puder agora, distribua o arquivo em teste. O Android passou a verificar quem distribui aplicativos: leia a regra atual em [verificação de desenvolvedor](https://developer.android.com/developer-verification).

:::post loja | loja/post | Meu app está no ar
Gancho: [Nome do app] está disponível. Demorou mais que programar.
Conte: O que ele faz, em uma frase ; O que a loja exigiu e você não esperava ; O primeiro comentário que recebeu
Imagem: Três telas do app lado a lado, como na loja, com uma frase curta em cima de cada uma.

:::projeto planilhas | planilhas/orcamento | O orçamento que se explica | essencial | 6
**O que é.** Uma planilha com gastos de um semestre, fictícios ou seus sem dados pessoais, e um painel de uma página.

**Passos**
1. Monte a tabela limpa, uma linha por gasto.
2. Resuma com tabela dinâmica.
3. Leve para o Power BI.
4. Escreva a conclusão no título do painel.

**Pronto quando**
- Alguém entende a conclusão em dez segundos.
- Trocar os dados atualiza tudo sozinho.

:::post planilhas | planilhas/post | De 300 linhas para uma frase
Gancho: Eu tinha 300 linhas de gastos. O chefe quer uma frase.
Conte: A pergunta que importava ; O que você tirou da tela ; A frase final
Imagem: A planilha crua à esquerda e o painel limpo à direita. O contraste conta a história.

:::projeto estatistica | estatistica/mito | Teste um mito com dados | essencial | 7
**O que é.** Escolha uma frase que todo mundo repete e veja se os dados abertos confirmam.

**Passos**
1. Escreva o que você espera antes de olhar.
2. Defina como vai medir.
3. Mostre a incerteza, e não só a média.
4. Diga o que os dados não permitem concluir.

**Pronto quando**
- A pergunta foi escrita antes da análise.
- Há intervalo ou variação em cada número.
- Uma seção diz o que não dá para afirmar.

:::post estatistica | estatistica/post | O mito que os dados não confirmaram
Gancho: Todo mundo diz que [mito]. Fui conferir.
Conte: O que você esperava ; O que os dados mostram, com a incerteza ; O que não dá para concluir
Imagem: Um gráfico só, com o título em forma de resposta. Tire a grade e as cores extras.

:::projeto historias | historias/reforma | Reforme três gráficos | essencial | 5
**O que é.** Três gráficos ruins de notícias ou relatórios, refeitos e explicados.

**Passos**
1. Diga o que o gráfico original esconde ou confunde.
2. Refaça com a mensagem no título.
3. Mostre para duas pessoas e pergunte o que entenderam.

**Pronto quando**
- Duas pessoas disseram a mensagem certa sem ajuda.
- A fonte de cada dado está citada.

:::post historias | historias/post | Antes e depois de um gráfico
Gancho: Este gráfico está certo. E ninguém entende.
Conte: O que confunde no original ; As três mudanças que você fez ; O que dá para ver agora
Imagem: O gráfico antes e depois, no mesmo tamanho. É o formato que mais explica sozinho.

:::projeto pipelines | pipelines/diario | Um pipeline que roda todo dia | essencial | 12
**O que é.** Um processo que busca dados públicos todo dia, limpa, guarda e avisa se algo falhar.

**Passos**
1. Escolha uma fonte que muda sempre.
2. Guarde o dado bruto antes de limpar.
3. Agende.
4. Rode duas vezes no mesmo dia e veja se duplica.

**Pronto quando**
- Rodou por 14 dias.
- Rodar de novo não duplica nada.
- Uma falha gera aviso.

:::post pipelines | pipelines/post | 14 dias sem encostar
Gancho: Meu pipeline rodou 14 dias. Falhou [N] vezes.
Conte: De onde vêm os dados ; O que causou a falha ; Como ele avisa agora
Imagem: O calendário de execuções, com os dias verdes e o vermelho em destaque.

:::projeto spark | spark/comparacao | O mesmo problema, dois tamanhos | essencial | 7
**O que é.** Uma análise feita em pandas e em Spark, com dados pequenos e grandes, medindo tempo e memória.

**Passos**
1. Escolha uma base pública com milhões de linhas.
2. Faça a mesma conta nos dois.
3. Meça com três tamanhos.
4. Conclua quando cada um vale a pena.

**Pronto quando**
- Há uma tabela com tempos medidos por você.
- A conclusão diz quando não usar Spark.

:::post spark | spark/post | Usei Spark para 10 mil linhas. Foi um erro.
Gancho: Com dados pequenos, o Spark levou [N] segundos. O pandas, [N].
Conte: O que você mediu ; Onde a ordem se inverte ; A regra que você vai usar
Imagem: Gráfico de linhas com os dois tempos se cruzando.

:::projeto mlops | mlops/ciclo | O ciclo completo de um modelo | essencial | 12
**O que é.** Um modelo que treina, é registrado, vai para uma API e avisa quando os dados mudam.

**Passos**
1. Registre cada treino com dados, parâmetros e resultado.
2. Publique só se superar o anterior.
3. Guarde as previsões.
4. Simule uma mudança nos dados.

**Pronto quando**
- Dá para repetir qualquer treino antigo.
- Um modelo pior não vai ao ar.
- A mudança simulada gerou aviso.

:::post mlops | mlops/post | O modelo piorou e ninguém mexeu nele
Gancho: Não mudei uma linha. Mesmo assim, o acerto caiu de [ ] para [ ].
Conte: O que mudou nos dados ; Como você percebeu ; O que faria em uma empresa
Imagem: Gráfico da qualidade ao longo do tempo, com uma seta no dia da mudança.

:::projeto linux | linux/servidor | Um servidor que você cuida | essencial | 8
**O que é.** Uma máquina virtual com um site no ar, usuário próprio, firewall e cópia de segurança automática.

**Passos**
1. Crie um usuário sem poder de administrador.
2. Permita acesso só por chave.
3. Suba um site simples.
4. Agende a cópia e teste a restauração.

**Pronto quando**
- Você apagou o site e restaurou da cópia.
- O passo a passo permite refazer do zero.

:::post linux | linux/post | Apaguei meu servidor de propósito
Gancho: Apaguei meu site para ver se a cópia funcionava.
Conte: O que você esqueceu de copiar ; Quanto tempo levou para voltar ; O que mudou depois
Imagem: Terminal com a restauração terminando, e a hora do começo e do fim em destaque.

:::projeto redes-comp | redes-comp/mapa | O mapa da sua rede | essencial | 5
**O que é.** Um mapa da rede da sua casa e a explicação do que acontece quando você abre um site.

**Passos**
1. Liste os aparelhos e os endereços.
2. Siga o caminho com ping, traceroute e nslookup.
3. Capture um acesso com o Wireshark.
4. Escreva a história em dez passos.

**Pronto quando**
- O mapa não mostra dado sensível.
- Outra pessoa entende os dez passos.

:::post redes-comp | redes-comp/post | O que acontece quando você digita um endereço
Gancho: Você digita um endereço e aperta Enter. Em menos de um segundo acontecem dez coisas.
Conte: Os três passos mais curiosos ; O que você viu na captura ; Por que isso ajuda a achar problema
Imagem: Um mapa simples: casa, provedor, DNS e servidor. Quatro ícones e setas bastam.

:::projeto k8s | k8s/sobe-e-cai | Derrube e veja levantar | essencial | 8
**O que é.** Sua aplicação em um cluster local, que se recupera sozinha e atualiza sem sair do ar.

**Passos**
1. Escreva os manifestos à mão.
2. Defina limites e verificações de saúde.
3. Apague um pod durante o uso.
4. Publique uma versão com defeito e volte.

**Pronto quando**
- O serviço continua respondendo quando um pod cai.
- Voltar a versão leva menos de um minuto.

:::post k8s | k8s/post | Matei meu sistema enquanto ele rodava
Gancho: Apaguei uma parte do meu sistema com gente usando. Ninguém percebeu.
Conte: O que estava rodando ; O que o Kubernetes fez ; Quando isso não vale a complexidade
Imagem: Vídeo de 20 segundos: o comando que derruba de um lado e o site respondendo do outro.

:::projeto iac | iac/ambiente | Um ambiente que nasce e some | essencial | 7
**O que é.** Rede, servidor e banco criados por código e destruídos com um comando.

**Passos**
1. Crie um alerta de gasto antes de tudo.
2. Separe variáveis e segredos.
3. Guarde o estado fora do seu computador.
4. Destrua e recrie.

**Pronto quando**
- Recriar leva um comando.
- Nenhum segredo está no repositório.
- O custo final está no README.

:::post iac | iac/post | Do zero ao ar com um comando
Gancho: Levava uma tarde. Agora leva [N] minutos.
Conte: O que é criado ; O erro que você cometeu clicando ; Quanto custou de verdade
Imagem: Terminal com o resumo do que foi criado, e o tempo total escrito grande.

:::projeto observ | observ/painel | O painel do plantão | essencial | 7
**O que é.** Sua aplicação com métricas, registros, um painel de cinco números e um aviso que só toca quando importa.

**Passos**
1. Meça tempo de resposta, erros e volume.
2. Escolha uma meta.
3. Provoque uma falha.
4. Escreva o que fazer quando o aviso tocar.

**Pronto quando**
- A falha gerou aviso em poucos minutos.
- Há um roteiro de uma página para o plantão.
- Nenhum aviso toca sem motivo.

:::post observ | observ/post | Quebrei meu sistema para testar o alarme
Gancho: Derrubei o banco de propósito. O aviso levou [N] minutos.
Conte: O que você mede ; O que o aviso não pegou ; O ajuste que fez
Imagem: O gráfico no momento da queda, com uma linha marcando quando o aviso tocou.

:::projeto cloud-prof | cloud-prof/tres-camadas | Um site em três camadas | essencial | 10
**O que é.** Site, aplicação e banco na nuvem, com rede separada, cópia de segurança e limite de gasto.

**Passos**
1. Crie o alerta de gasto.
2. Desenhe a rede: o que é público e o que não é.
3. Dê a cada peça só a permissão necessária.
4. Calcule o custo mensal e reduza.

**Pronto quando**
- O banco não abre pela internet.
- Você restaurou uma cópia.
- O custo estimado e o real estão no README.

:::post cloud-prof | cloud-prof/post | Quanto custa um site na nuvem?
Gancho: Meu site custaria R$ [N] por mês. Baixei para R$ [N].
Conte: O que mais pesava ; A mudança que você fez ; O que você perdeu com ela
Imagem: Dois números grandes, antes e depois, em fundo liso. Número grande para a rolagem.

:::projeto seg-base | seg-base/casa | A segurança da sua própria vida digital | essencial | 5
**O que é.** Um diagnóstico das suas contas e aparelhos, com riscos em ordem e o que você corrigiu.

**Passos**
1. Liste contas, aparelhos e quem tem acesso.
2. Ordene por estrago possível.
3. Ative segundo fator e troque senhas repetidas.
4. Publique só o método, nunca os seus dados.

**Pronto quando**
- As contas principais têm segundo fator.
- O método publicado serve para outra pessoa.
- Nada sensível foi exposto.

:::post seg-base | seg-base/post | Quantas senhas repetidas eu tinha
Gancho: Fiz uma auditoria em mim mesmo. O resultado foi ruim.
Conte: O risco que mais assustou ; O que levou cinco minutos para corrigir ; Um passo que qualquer pessoa pode fazer hoje
Imagem: Uma lista de verificação curta, com os itens marcados. Nunca mostre conta ou senha.

:::projeto soc | soc/investigacao | Uma investigação do começo ao fim | essencial | 10
**O que é.** Um laboratório seu com registro de eventos, um ataque simulado por você e o relatório.

**Passos**
1. Monte duas máquinas virtuais isoladas.
2. Colete os registros em um lugar.
3. Simule tentativa de senha e arquivo suspeito.
4. Escreva a linha do tempo.

**Pronto quando**
- O alerta tocou no seu laboratório.
- O relatório cabe em duas páginas e um gestor entende.
- Nada saiu da sua rede.

:::post soc | soc/post | Muitos alertas, um ataque
Gancho: Simulei um ataque no meu laboratório. Achar foi mais difícil que atacar.
Conte: O sinal que entregou ; O que parecia ataque e não era ; A regra que você escreveu
Imagem: Linha do tempo com cinco pontos, do primeiro sinal até a resposta.

:::projeto pentest | pentest/relatorio | Relatório de um alvo de treino | essencial | 12
**O que é.** Teste completo de uma aplicação vulnerável feita para estudo, com relatório profissional.

**Passos**
1. Use só alvos de treino, como o Juice Shop, no seu computador.
2. Registre cada passo.
3. Explique o estrago possível em linguagem de negócio.
4. Diga como corrigir.

**Pronto quando**
- São pelo menos cinco falhas, com prova e correção.
- Nenhum teste foi feito em sistema de terceiros.
- O resumo cabe em uma página.

:::post pentest | pentest/post | Entrei no sistema com uma aspa
Gancho: Uma aspa em um campo de login abriu tudo. Era um sistema de treino.
Conte: Como a falha funciona, sem receita de ataque ; Por que ela ainda existe ; Como corrigir em uma linha
Imagem: A tela do ambiente de treino, com o nome dele visível, para deixar claro que era permitido.

:::projeto qa-base | qa-base/caca | Caça aos erros em um site real | essencial | 7
**O que é.** Teste exploratório de um site público que você usa, com casos de teste e relatos de erro bem escritos.

**Passos**
1. Escolha um caminho importante.
2. Escreva os casos antes de testar.
3. Registre passos, esperado e obtido.
4. Use só o que qualquer visitante faz, sem forçar segurança nem carga.

**Pronto quando**
- São pelo menos 15 casos.
- Outra pessoa repetiu um erro seguindo só o seu texto.
- Os erros estão em ordem de gravidade.

:::post qa-base | qa-base/post | O erro que ninguém reclamou
Gancho: Testei [tipo de site] por duas horas. Achei [N] problemas.
Conte: O erro mais curioso, sem expor a empresa ; Como você chegou nele ; O que um bom relato precisa ter
Imagem: Um cartão com três campos: passos, esperado e obtido. Mostra o seu jeito de trabalhar.

:::projeto qa-auto | qa-auto/suite | Uma suíte em que o time confia | essencial | 12
**O que é.** Testes automáticos de interface e de API de uma aplicação de treino, rodando a cada mudança.

**Passos**
1. Cubra o caminho mais importante primeiro.
2. Teste a API antes da tela.
3. Rode no GitHub Actions.
4. Rode dez vezes e elimine o que falha sem motivo.

**Pronto quando**
- Dez execuções seguidas dão o mesmo resultado.
- Quem lê o relatório sabe o que quebrou.
- Há um defeito real que a suíte pega.

:::post qa-auto | qa-auto/post | O teste que falhava às vezes
Gancho: Meu teste passava 9 em 10 vezes. Isso é pior que falhar sempre.
Conte: O que causava a instabilidade ; Como você achou ; A regra que adotou
Imagem: Dez bolinhas em fila, nove verdes e uma vermelha. Depois, dez verdes.

:::projeto ux-base | ux-base/cinco | Cinco pessoas, um aplicativo | essencial | 9
**O que é.** Teste de usabilidade de um app conhecido com cinco pessoas, e a proposta de melhoria.

**Passos**
1. Escolha uma tarefa.
2. Peça para a pessoa pensar em voz alta e não ajude.
3. Anote onde ela para.
4. Junte os problemas que se repetem.

**Pronto quando**
- São cinco testes com consentimento.
- Os três maiores problemas têm evidência.
- Nenhum participante é identificado.

:::post ux-base | ux-base/post | Fiquei calado por dez minutos
Gancho: Pedi para 5 pessoas [tarefa]. [N] não conseguiram.
Conte: O que você achava que seria difícil ; Onde elas travaram de verdade ; O que você mudaria
Imagem: O esboço da tela com um círculo no ponto onde todos pararam. Sem foto dos participantes.

:::projeto figma | figma/sistema | Um mini sistema de design | essencial | 11
**O que é.** Cores, textos, espaços e oito componentes, usados em um app de cinco telas.

**Passos**
1. Comece pelas regras, não pelas telas.
2. Crie os estados: normal, foco, erro e carregando.
3. Monte o app só com componentes.
4. Verifique o contraste.

**Pronto quando**
- Mudar uma cor muda o app todo.
- Todos os textos passam no contraste.
- Alguém navega no protótipo sem ajuda.

:::post figma | figma/post | Uma cor, cinco telas
Gancho: Mudei uma cor e cinco telas mudaram juntas.
Conte: Por que começar pelas regras ; O componente que deu mais trabalho ; Como isso ajuda quem programa
Imagem: Vídeo curto da cor mudando em todas as telas ao mesmo tempo.

:::projeto ux-port | ux-port/casos | Dois estudos de caso | essencial | 12
**O que é.** Dois projetos contados do problema ao resultado, em uma página que se lê em três minutos cada.

**Passos**
1. Escolha um com teste de verdade.
2. Conte o que você decidiu e o que descartou.
3. Mostre o antes e o depois.
4. Peça revisão a duas pessoas da área.

**Pronto quando**
- Cada caso responde: qual problema, o que você fez, o que mudou.
- Funciona no celular.
- Projeto fictício está identificado como fictício.

:::post ux-port | ux-port/post | A tela que eu joguei fora
Gancho: A melhor decisão do meu projeto foi apagar uma tela.
Conte: O que ela fazia ; Por que saiu ; O que melhorou no teste
Imagem: A tela descartada em cinza ao lado da versão final em cor.

:::projeto agil | agil/quadro | Quatro semanas com um quadro | essencial | 5
**O que é.** Um projeto seu ou da faculdade tocado em quatro semanas curtas, com quadro, prioridade e conversa no fim.

**Passos**
1. Escreva o objetivo do mês.
2. Quebre em tarefas de até um dia.
3. Limite o que está em andamento.
4. No fim da semana, mude uma coisa só.

**Pronto quando**
- São quatro semanas registradas.
- Há uma mudança real no jeito de trabalhar.
- O quadro público não mostra dado de ninguém.

:::post agil | agil/post | O dia em que parei de começar coisas
Gancho: Eu tinha [N] tarefas abertas e nenhuma pronta.
Conte: O que mudou com o limite ; O que você deixou de fazer ; O resultado em quatro semanas
Imagem: O quadro no começo e no fim do mês. Mostre as colunas, não os detalhes.

:::projeto produto-base | produto-base/aposta | Uma aposta de produto, do problema à medida | essencial | 12
**O que é.** Um documento de duas páginas com problema, evidência, aposta, o que fica de fora e como medir, mais um protótipo testado.

**Passos**
1. Converse com cinco pessoas sobre o que elas já fazem hoje.
2. Escreva o problema em uma frase.
3. Compare três saídas.
4. Teste a mais simples com três pessoas.

**Pronto quando**
- Há fala real, sem identificar ninguém.
- Você diz o que faria parar o projeto.
- A medida existe antes da solução.

:::post produto-base | produto-base/post | A ideia que eu matei em cinco conversas
Gancho: Eu tinha certeza da ideia. Cinco conversas depois, desisti.
Conte: O que você achava ; A frase que mudou sua cabeça ; O que você construiria no lugar
Imagem: Uma frase de entrevista em letra grande, sem o nome da pessoa.

:::projeto godot | godot/um-botao | Um jogo de um botão só | essencial | 12
**O que é.** Um jogo completo que usa um único botão, com começo, fim, som e placar.

**Passos**
1. Escolha uma ação: pular, parar ou atirar.
2. Faça ficar divertido com quadrados.
3. Só então troque a arte.
4. Veja três pessoas jogarem em silêncio.

**Pronto quando**
- Alguém jogou de novo sem você pedir.
- Tem início, fim e som.
- Roda no navegador.

:::post godot | godot/post | Ficou divertido com quadrados
Gancho: Este jogo não tem arte. E minha [pessoa] jogou por 20 minutos.
Conte: A regra do jogo ; O que você ajustou vendo alguém jogar ; O que vem depois
Imagem: Vídeo de 10 segundos do jogo ainda com quadrados. Movimento chama mais que imagem parada.

:::projeto unity | unity/fase | Uma fase bem acabada | essencial | 12
**O que é.** Uma fase curta de um jogo 3D ou 2D, com menu, pausa, som e controle que responde bem.

**Passos**
1. Limite a dois minutos de jogo.
2. Ajuste pulo e câmera até ficar bom.
3. Meça o desempenho em um celular ou computador simples.

**Pronto quando**
- Roda sem engasgar no aparelho que você escolheu.
- Tem menu, pausa e fim.
- Três pessoas terminaram.

:::post unity | unity/post | Muitas versões do mesmo pulo
Gancho: Ajustei o pulo do meu jogo [N] vezes.
Conte: O que estava errado ; Os números que mudaram ; Como você soube que ficou bom
Imagem: Vídeo com o primeiro pulo e o último, lado a lado.

:::projeto jogo-pub | jogo-pub/lancamento | Um jogo publicado, com retorno | essencial | 8
**O que é.** Seu melhor jogo no ar, com página, vídeo e pelo menos uma atualização feita por causa de jogadores.

**Passos**
1. Escreva a página: o que é e como joga.
2. Grave 15 segundos de jogo.
3. Peça retorno a dez pessoas.
4. Lance a versão 1.1.

**Pronto quando**
- Qualquer pessoa joga pelo link.
- A lista de mudanças mostra o que veio dos jogadores.

:::post jogo-pub | jogo-pub/post | Meu jogo tem [N] jogadores
Gancho: Lancei meu jogo. A primeira reclamação veio em [tempo].
Conte: O que é o jogo, em uma frase ; A reclamação ; O que mudou na versão seguinte
Imagem: Vídeo de 15 segundos com o melhor momento logo no primeiro segundo.

:::projeto c | c/buffer | Um registrador de eventos em memória | essencial | 7
**O que é.** Um programa que guarda os últimos cem eventos em um vetor circular, sem crescer.

**Passos**
1. Desenhe o vetor no papel.
2. Trate o caso cheio e o vazio.
3. Escreva testes simples.
4. Rode com verificador de memória.

**Pronto quando**
- Não há vazamento nem acesso inválido.
- O 101º evento substitui o primeiro.

:::post c | c/post | O programa que esquece de propósito
Gancho: Fiz um programa que guarda só os últimos 100 eventos.
Conte: Por que não guardar tudo ; O erro que você cometeu na borda ; Onde isso é usado
Imagem: Desenho de um círculo com casas numeradas e uma seta girando.

:::projeto arduino | arduino/alerta | Um alerta para um problema da casa | essencial | 8
**O que é.** Um aparelho que avisa: porta aberta, planta seca, luz esquecida ou caixa d'água cheia.

**Passos**
1. Escolha um problema real.
2. Monte no simulador.
3. Trate leitura ruim do sensor.
4. Teste por três dias.

**Pronto quando**
- Funcionou por três dias, no simulador ou na bancada.
- O esquema e a lista de peças com preço estão no README.
- Só usa tensão baixa, de pilha ou USB.

:::post arduino | arduino/post | Minha planta agora reclama
Gancho: Minha planta morria de sede. Agora ela me avisa.
Conte: O problema ; O sensor e a conta que você fez ; Quanto custou
Imagem: Foto do aparelho no lugar de uso, e não na bancada. Mostre a planta.

:::projeto esp32 | esp32/estacao | Uma estação que manda dados | essencial | 12
**O que é.** Um aparelho que mede algo, envia para um servidor seu e guarda quando a internet cai.

**Passos**
1. Envie por MQTT.
2. Guarde localmente sem rede.
3. Mostre em um painel.
4. Proteja a conexão e a senha do wifi.

**Pronto quando**
- Ficou ligado por sete dias.
- Desligar a internet não perde dados.
- Nenhuma senha está no código público.

:::post esp32 | esp32/post | Sete dias medindo [o quê]
Gancho: Deixei um sensor ligado por 7 dias. O dado mais estranho veio às [hora].
Conte: O que você mediu ; O que aconteceu quando a internet caiu ; O que faria em um produto
Imagem: O gráfico dos sete dias com a foto do aparelho no canto.

:::projeto hardware | hardware/diagnostico | Um guia de diagnóstico seu | essencial | 5
**O que é.** Um passo a passo para os dez problemas mais comuns, testado em computadores de verdade.

**Passos**
1. Liste o que família e amigos mais reclamam. Inclua impressora e Wi-Fi.
2. Escreva perguntas antes de ações.
3. Faça cópia dos dados antes de mexer.
4. Resolva três casos com o guia.

**Pronto quando**
- Outra pessoa resolveu um problema com ele.
- Todo passo arriscado pede cópia antes.

:::post hardware | hardware/post | O computador "estragado" que só estava cheio
Gancho: Disseram que precisava trocar. Custou zero.
Conte: O que a pessoa contou ; As perguntas que você fez ; A causa
Imagem: Foto do computador com um papel mostrando as três perguntas que resolveram.

:::projeto suporte | suporte/central | Uma central de ajuda de verdade | essencial | 10
**O que é.** Um sistema de chamados aberto, com inventário, base de respostas e dez atendimentos simulados ou reais.

**Passos**
1. Abra o GLPI no [teste gratuito de 45 dias](https://www.glpi-project.org/br/), na nuvem. Se quiser aprender mais, instale em uma máquina virtual.
2. Crie categorias e prioridades.
3. Atenda dez casos de amigos ou simulados. Faça pelo menos três à distância.
4. Escreva um artigo para os três que mais se repetem.
5. Cadastre dez equipamentos, com quem está cada um e em que estado.

**Pronto quando**
- Dez chamados estão registrados do começo ao fim.
- Três artigos resolvem sem você.
- Nenhum dado pessoal aparece.
- Cada chamado aponta para o equipamento dele.

Guarde imagens das telas antes que o teste gratuito acabe. São elas que vão para o seu portfólio.

:::post suporte | suporte/post | O chamado que se repetia toda segunda
Gancho: Resolvi o mesmo problema [N] vezes. Na última, escrevi um guia.
Conte: O problema ; Por que se repetia ; O que mudou depois do guia
Imagem: O guia em uma página, com letras grandes, colado ao lado do computador.

:::projeto dba | dba/desastre | O dia do desastre | essencial | 11
**O que é.** Um banco com dados de exemplo, cópia automática e uma recuperação cronometrada depois de uma perda.

**Passos**
1. Carregue milhões de linhas de exemplo.
2. Agende a cópia.
3. Apague uma tabela e recupere até um minuto antes.
4. Acelere três consultas lentas.

**Pronto quando**
- A recuperação foi feita e cronometrada.
- As três consultas têm o plano antes e depois.
- Há um roteiro para outra pessoa seguir.

:::post dba | dba/post | Apaguei a tabela de clientes
Gancho: Apaguei a tabela inteira. Era teste, mas o frio na barriga foi real.
Conte: Quanto tempo levou para voltar ; O que quase deu errado ; Por que cópia sem teste não é cópia
Imagem: Um cronômetro com o tempo de recuperação em destaque.

:::projeto automacao | automacao/hora | Devolva uma hora por semana | essencial | 7
**O que é.** Uma automação para uma pessoa real, com tempo medido antes e depois.

**Passos**
1. Assista à pessoa fazendo a tarefa.
2. Escreva os passos e as exceções.
3. Automatize e avise em caso de erro.
4. Meça por duas semanas.

**Pronto quando**
- O tempo economizado foi medido.
- A falha avisa alguém.
- Senhas ficam fora do fluxo.

:::post automacao | automacao/post | Uma hora por semana de volta
Gancho: A [pessoa] copiava dados toda sexta. Agora ela sai mais cedo.
Conte: Como era ; O que ficou automático e o que não ficou ; O tempo, medido
Imagem: Um relógio antes e outro depois, com os minutos em destaque.

:::projeto rpa | rpa/robo | Um robô com registro e retomada | essencial | 11
**O que é.** Um robô em Python que lê uma planilha, preenche um formulário de treino e continua de onde parou.

**Passos**
1. Use um site de treino, nunca um sistema sem permissão.
2. Espere a tela, em vez de contar segundos.
3. Registre cada linha.
4. Derrube no meio e retome.

**Pronto quando**
- Interromper não duplica nem pula linha.
- O relatório final diz o que falhou e por quê.

:::post rpa | rpa/post | O robô que sabe onde parou
Gancho: Desliguei meu robô no meio do trabalho. Ele voltou na linha certa.
Conte: O que ele faz ; Como ele lembra ; Quando você não usaria um robô
Imagem: Vídeo acelerado do robô preenchendo a tela, com o contador de linhas aparecendo.

:::projeto chegada | chegada/final | O projeto que responde "me conta algo que você fez" | essencial | 20
**O que é.** Um projeto da sua área com pelo menos dez pessoas usando ou avaliando, do problema ao resultado.

**Passos**
1. Escolha um problema de gente que você conhece.
2. Defina como vai saber se deu certo.
3. Faça a menor versão que ajuda.
4. Mostre para dez pessoas e melhore duas vezes.
5. Escreva a história em uma página.

**Pronto quando**
- Dez pessoas usaram ou avaliaram.
- Há uma medida de antes e depois.
- Você conta em 60 segundos, com um número verdadeiro.

:::projeto chegada | chegada/simulados | Três entrevistas simuladas | essencial | 4
**O que é.** Três simulações: uma do teste que a sua área costuma pedir, uma sobre o seu projeto e uma sobre comportamento.

**Passos**
1. Use o tutor no modo Entrevistador.
2. Faça pelo menos uma com uma pessoa da área.
3. Grave e assista.

**Pronto quando**
- São três simulações, com anotações.
- Você melhorou a resposta mais fraca.

:::post chegada | chegada/post | O que dez pessoas fizeram com o meu projeto
Gancho: Dez pessoas usaram o que eu construí. [N] fizeram algo que eu não esperava.
Conte: O problema ; O resultado, com número ; A surpresa ; Que você busca oportunidade, se for verdade
Imagem: O projeto em uso, com uma pessoa de verdade, com autorização. É a imagem mais forte que você vai ter.

:::post python | python/ensina | A mensagem de erro é sua amiga
Gancho: Passei [tempo] evitando ler a mensagem de erro. Ela dizia tudo.
Conte: O erro ; A linha que mostrava a causa ; Como você lê hoje
Imagem: A última linha do erro circulada, com uma seta para a linha do código.
Quando: estudo

:::post logica | logica/ensina | Programar não é digitar
Gancho: Hoje resolvi um exercício sem abrir o computador.
Conte: O problema ; Os passos no papel ; O que ficou mais fácil depois
Imagem: Foto da folha com os passos numerados.
Quando: estudo

:::post web | web/ensina | Por que comecei pela tela pequena
Gancho: Desenhei a versão de celular antes da de computador.
Conte: O que a tela pequena obrigou a cortar ; O que ficou melhor ; Uma dica para quem está começando
Imagem: As duas telas lado a lado, a pequena maior que a grande.
Quando: estudo

:::post js | js/ensina | Promessa é um pedido de comida
Gancho: Entendi promessa em JavaScript pensando em delivery.
Conte: O pedido, a espera e a entrega ; O que acontece se der errado ; Onde isso aparece em um site
Imagem: Três quadrinhos: pediu, esperou, chegou. Feito à mão funciona.
Quando: estudo

:::post ts | ts/ensina | O tipo que não protege
Gancho: TypeScript não salva você de tudo.
Conte: O que ele pega ; O que passa direto, com exemplo ; Como você se protege
Imagem: Uma peneira: o que fica e o que passa.
Quando: estudo

:::post react | react/ensina | Quebrei uma tela em pedaços
Gancho: Antes de programar, risquei a tela inteira em caixas.
Conte: A tela que você escolheu ; Onde você cortou ; Por que isso economiza tempo
Imagem: Print de um site conhecido com retângulos coloridos por cima.
Quando: estudo

:::post front-prof | front-prof/ensina | O contraste que ninguém enxerga
Gancho: Este texto cinza é bonito. E muita gente não consegue ler.
Conte: O exemplo ; Como medir ; Uma correção simples
Imagem: O mesmo texto com contraste ruim e bom, lado a lado.
Quando: estudo

:::post node | node/ensina | O servidor que não fica esperando
Gancho: Um garçom só atende dez mesas. O Node faz igual.
Conte: A comparação ; O que trava tudo ; Quando isso importa
Imagem: Desenho de um garçom e várias mesas.
Quando: estudo

:::post java | java/ensina | Interface sem complicação
Gancho: Tomada é o melhor exemplo de interface que conheço.
Conte: Quem usa não sabe o que há atrás ; Um exemplo em código ; O que isso facilita
Imagem: Foto de uma tomada com três aparelhos diferentes.
Quando: estudo

:::post spring | spring/ensina | O que o Spring faz por você
Gancho: O Spring parece mágica até você saber o que ele monta.
Conte: O que você escreveria à mão ; O que ele faz ; O que ainda é problema seu
Imagem: Lista de duas colunas: você faz, ele faz.
Quando: estudo

:::post algoritmos | algoritmos/ensina | A lista telefônica explica
Gancho: Procurar um nome em mil páginas leva dez passos.
Conte: Como funciona a busca pela metade ; Quando ela não serve ; Onde você já usou sem saber
Imagem: Um livro aberto ao meio, com setas para um lado e outro.
Quando: estudo

:::post arquitetura | arquitetura/ensina | Simples também é arquitetura
Gancho: Meu sistema tem três caixas. É de propósito.
Conte: O que você deixou de fora ; Quando acrescentaria ; O que isso economiza
Imagem: Um desenho com só três caixas e muito espaço em volta.
Quando: estudo

:::post rnative | rnative/ensina | Celular não é tela pequena
Gancho: Programar para celular muda o que é erro.
Conte: Bateria, internet e toque ; Um cuidado que você passou a ter ; Um app que faz isso bem
Imagem: Mão segurando o celular, mostrando até onde o polegar alcança.
Quando: estudo

:::post android | android/ensina | Seu app pode morrer a qualquer momento
Gancho: O Android fecha apps sem pedir licença.
Conte: Por que ele faz isso ; O que a pessoa espera ; Como guardar o que importa
Imagem: A tela antes e depois de girar o celular.
Quando: estudo

:::post loja | loja/ensina | O que ninguém conta sobre publicar um app
Gancho: Programar foi a parte fácil.
Conte: O que a loja pede ; O que demorou ; O que você prepararia antes
Imagem: Lista de verificação com os itens marcados.
Quando: estudo

:::post planilhas | planilhas/ensina | Uma linha, um registro
Gancho: A planilha mais bonita da empresa não servia para nada.
Conte: O que atrapalha: célula mesclada e total no meio ; Como organizar ; O que passa a ser possível
Imagem: A tabela bagunçada e a arrumada, lado a lado.
Quando: estudo

:::post estatistica | estatistica/ensina | A média que não existe
Gancho: A média da minha turma deu [número quebrado] irmãos. Ninguém tem um pedaço de irmão.
Conte: Quando a média engana ; O que usar no lugar ; Um exemplo do seu dia
Imagem: Bonequinhos em fila com um cortado ao meio.
Quando: estudo

:::post historias | historias/ensina | Título de gráfico não é etiqueta
Gancho: Vendas por mês não é título.
Conte: O que o título deveria dizer ; Um exemplo seu ; Por que ajuda quem decide
Imagem: O mesmo gráfico com dois títulos.
Quando: estudo

:::post pipelines | pipelines/ensina | Rodar duas vezes não pode dar errado
Gancho: O que acontece se o seu processo rodar duas vezes hoje?
Conte: O problema ; A ideia, com um exemplo do dia a dia ; Como você garante
Imagem: Um botão de elevador: apertar duas vezes não chama dois.
Quando: estudo

:::post spark | spark/ensina | Você provavelmente não precisa de Spark
Gancho: Meus dados cabem em um pen drive.
Conte: Quando vale ; O que usar antes ; Como decidir
Imagem: Um caminhão para levar uma caixa pequena.
Quando: estudo

:::post mlops | mlops/ensina | Treinar é a parte pequena
Gancho: O modelo é uma peça. E o resto?
Conte: O que existe em volta ; O que falha mais ; O que você está aprendendo
Imagem: Um desenho com o modelo pequeno no centro e as outras peças em volta.
Quando: estudo

:::post linux | linux/ensina | Três comandos que uso todo dia
Gancho: Aprendi [N] comandos. Uso três.
Conte: Quais ; Para quê ; Um erro que eles evitaram
Imagem: Os três comandos em letra grande, com uma frase embaixo de cada.
Quando: estudo

:::post redes-comp | redes-comp/ensina | A internet tem uma agenda
Gancho: Seu computador não sabe onde fica nenhum site. Ele pergunta.
Conte: O que o DNS faz ; O que acontece quando falha ; Como testar
Imagem: Uma agenda telefônica antiga com nomes de sites.
Quando: estudo

:::post k8s | k8s/ensina | Quando não usar Kubernetes
Gancho: Aprendi Kubernetes para descobrir que não preciso dele.
Conte: O que ele resolve ; O que ele custa ; Quando faria sentido
Imagem: Um guindaste levantando uma cadeira.
Quando: estudo

:::post iac | iac/ensina | Clique não se repete
Gancho: Configurei tudo no painel. No dia seguinte, não lembrava como.
Conte: O problema ; Como o código ajuda ; Um cuidado com segredos
Imagem: Um caderno de receita ao lado do terminal.
Quando: estudo

:::post observ | observ/ensina | O sistema está no ar. E daí?
Gancho: Estar no ar não quer dizer que funciona.
Conte: O que medir primeiro ; Um exemplo de painel que engana ; A pergunta que você faz agora
Imagem: Painel verde e um cliente reclamando ao lado.
Quando: estudo

:::post cloud-prof | cloud-prof/ensina | A nuvem é o computador de outra pessoa
Gancho: E a segurança dos seus dados continua sendo sua.
Conte: O que o provedor cuida ; O que é com você ; O erro mais comum
Imagem: Um prédio alugado: o porteiro é deles, a chave é sua.
Quando: estudo

:::post seg-base | seg-base/ensina | O ataque começa com uma mensagem simpática
Gancho: A maioria dos golpes não quebra senha. Pede.
Conte: Um exemplo comum ; O sinal que entrega ; O que fazer na hora
Imagem: Print de uma mensagem falsa criada por você, com os sinais marcados.
Quando: estudo

:::post soc | soc/ensina | Nem todo alerta é ataque
Gancho: O trabalho não é achar alerta. É descartar o que não importa.
Conte: Um exemplo de alarme falso ; Como decidir ; Por que isso cansa equipes
Imagem: Dezenas de pontos cinza e um vermelho.
Quando: estudo

:::post pentest | pentest/ensina | Permissão vem antes da ferramenta
Gancho: A primeira ferramenta de um pentest é um documento assinado.
Conte: O que ele define ; O que acontece sem ele ; Onde treinar de forma legal
Imagem: Um contrato com uma caneta em cima do teclado.
Quando: estudo

:::post qa-base | qa-base/ensina | Um bom relato de erro
Gancho: "Não funciona" não é um relato de erro.
Conte: O que falta ; Um exemplo ruim e um bom ; O que muda para quem corrige
Imagem: Os dois relatos lado a lado.
Quando: estudo

:::post qa-auto | qa-auto/ensina | O que não vale automatizar
Gancho: Automatizei um teste que rodo uma vez por ano.
Conte: Por que foi um erro ; Como você decide agora ; O que ficou manual
Imagem: Balança com esforço de um lado e uso do outro.
Quando: estudo

:::post ux-base | ux-base/ensina | A pergunta que não serve
Gancho: "Você usaria isso?" é a pior pergunta de uma entrevista.
Conte: Por que as pessoas dizem sim ; O que perguntar ; O que você ouviu
Imagem: Dois balões: a pergunta ruim riscada e a boa.
Quando: estudo

:::post figma | figma/ensina | A tela que quase ninguém desenha
Gancho: Todo mundo desenha a tela cheia. E a vazia?
Conte: Os quatro estados ; O exemplo do seu projeto ; O que o dev agradece
Imagem: As quatro versões da mesma tela em sequência.
Quando: estudo

:::post ux-port | ux-port/ensina | Mostre a bagunça
Gancho: Tela pronta não mostra como você pensa.
Conte: O que mostrar além dela ; Um rascunho seu ; O que tirar
Imagem: O rascunho feio ao lado da tela final.
Quando: estudo

:::post agil | agil/ensina | Terminar vale mais que começar
Gancho: Meu quadro tinha dez coisas em andamento. Nenhuma ajudava ninguém.
Conte: O que é limitar ; O que você sentiu ; O que terminou
Imagem: Três pratos girando e um no chão.
Quando: estudo

:::post produto-base | produto-base/ensina | Peça de solução, problema de verdade
Gancho: Me pediram um botão. O problema era outro.
Conte: O pedido ; A pergunta que você fez ; O problema real
Imagem: Um iceberg simples: o pedido em cima, o problema embaixo.
Quando: estudo

:::post godot | godot/ensina | Meu primeiro jogo é um quadrado
Gancho: Meu jogo tem um quadrado, um botão e uma regra.
Conte: A regra ; Por que sem arte ; O que você quer testar
Imagem: Vídeo de cinco segundos do quadrado se mexendo.
Quando: estudo

:::post unity | unity/ensina | Movimento bom é número ajustado
Gancho: O pulo do personagem é uma conta.
Conte: O que muda quando você mexe ; O que deixou melhor ; Um jogo com pulo ótimo
Imagem: Curva do pulo desenhada por cima da tela.
Quando: estudo

:::post jogo-pub | jogo-pub/ensina | Cortei metade do jogo
Gancho: Tirei [N] ideias para conseguir lançar.
Conte: O que saiu ; O que você guardou ; Como decidiu
Imagem: Lista de ideias com a maioria riscada.
Quando: estudo

:::post c | c/ensina | Memória é uma fila de caixinhas
Gancho: Ponteiro é o número da caixinha, e não o que tem dentro.
Conte: A comparação ; O erro clássico ; O que você entendeu
Imagem: Foto de um armário de correio com números.
Quando: estudo

:::post arduino | arduino/ensina | O resistor que salva o LED
Gancho: Queimei um LED para entender uma conta.
Conte: O que o resistor faz ; A conta ; O que acontece sem ele
Imagem: O circuito simples com a conta escrita ao lado.
Quando: estudo

:::post esp32 | esp32/ensina | O aparelho precisa viver sem internet
Gancho: E se o Wi-Fi cair agora?
Conte: O que a maioria dos exemplos ignora ; Como guardar os dados ; Onde isso importa
Imagem: O roteador desligado e o aparelho funcionando.
Quando: estudo

:::post hardware | hardware/ensina | Três perguntas antes de abrir
Gancho: Quase sempre a resposta está na conversa.
Conte: As três perguntas ; Um caso ; O que elas evitaram
Imagem: Um cartão com as três perguntas.
Quando: estudo

:::post suporte | suporte/ensina | O usuário não é o problema
Gancho: "O usuário errou" quase nunca é a resposta.
Conte: Um caso ; O que confundiu a pessoa ; O que você mudou
Imagem: A tela confusa com o ponto da dúvida circulado.
Quando: estudo

:::post dba | dba/ensina | Cópia que nunca foi testada
Gancho: Você tem backup. Já tentou restaurar?
Conte: A diferença ; O que costuma faltar ; Um teste simples
Imagem: Um extintor com a data vencida.
Quando: estudo

:::post automacao | automacao/ensina | Automatizar bagunça gera bagunça mais rápida
Gancho: Antes de automatizar, assisti alguém fazendo.
Conte: O que você descobriu ; O passo que nem precisava existir ; O que automatizou
Imagem: O processo desenhado antes e depois, com menos caixas.
Quando: estudo

:::post rpa | rpa/ensina | O robô que dizia que terminou
Gancho: Meu robô dizia "concluído". Faltavam [N] linhas.
Conte: O que ele não registrava ; O que você passou a conferir ; A regra
Imagem: Um relatório com a contagem de entrada e saída.
Quando: estudo

:::post chegada | chegada/ensina | A pergunta que me travou
Gancho: Em uma simulação de entrevista, travei em uma pergunta simples.
Conte: A pergunta ; Por que travou ; Como responde hoje
Imagem: A pergunta em letra grande, sozinha na imagem.
Quando: estudo

:::projeto python | python/arquivos | O organizador de arquivos | essencial | 7
**O que é.** Um programa que arruma uma pasta bagunçada: separa por tipo e data, acha repetidos e mostra um relatório.

**Passos**
1. Trabalhe em uma cópia da pasta, nunca na original.
2. Liste os arquivos e decida as regras.
3. Primeiro só mostre o que faria.
4. Mova e gere o relatório.
5. Escreva um teste para cada regra.

**Pronto quando**
- Rodar duas vezes não estraga nada.
- Dá para desfazer.
- Outra pessoa usou na pasta dela.

:::projeto web | web/evento | Página de um evento da sua turma | extra | 6
**O que é.** Uma página com programação, local e contagem regressiva para um evento de verdade.

**Passos**
1. Junte as informações.
2. Monte para celular.
3. Publique e mande no grupo.

**Pronto quando**
- As pessoas usaram a página para saber algo.

:::projeto js | js/jogo | Jogo de memória com placar | extra | 7
**O que é.** Um jogo no navegador, com níveis e recorde guardado.

**Passos**
1. Escreva as regras.
2. Monte sem estilo.
3. Guarde o recorde.

**Pronto quando**
- Alguém quis bater o seu recorde.

:::projeto react | react/lista | Lista de compras da casa | extra | 8
**O que é.** Uma lista usada por duas pessoas ao mesmo tempo.

**Passos**
1. Decida o que acontece se as duas mudam o mesmo item.
2. Use um serviço com plano gratuito.

**Pronto quando**
- Foi ao mercado com você.

:::projeto front-prof | front-prof/contribuicao | Uma correção em projeto aberto | extra | 6
**O que é.** Uma melhoria pequena de acessibilidade ou texto em um projeto de outra pessoa.

**Passos**
1. Leia as regras do projeto.
2. Pergunte antes.
3. Envie uma mudança pequena.

**Pronto quando**
- Alguém respondeu ao seu pedido.

:::projeto node | node/enquete | Enquete em tempo real | extra | 8
**O que é.** Uma votação que atualiza na tela de todo mundo.

**Passos**
1. Evite voto duplo.
2. Mostre o resultado ao vivo.

**Pronto quando**
- Dez pessoas votaram ao mesmo tempo.

:::projeto spring | spring/pedidos | Pedidos de uma lanchonete | extra | 10
**O que é.** Uma API com pedido, preparo e entrega, em que cada mudança tem regra.

**Passos**
1. Desenhe os estados.
2. Impeça salto entre eles.
3. Teste os proibidos.

**Pronto quando**
- Nenhum pedido pula etapa.

:::projeto rnative | rnative/camera | Diário de fotos com lugar | extra | 8
**O que é.** Um app que guarda foto, lugar e uma frase.

**Passos**
1. Peça a permissão na hora certa.
2. Funcione se a pessoa negar.

**Pronto quando**
- O app é útil mesmo sem localização.

:::projeto planilhas | planilhas/estoque | Estoque de uma loja pequena | extra | 6
**O que é.** Uma planilha que avisa o que vai acabar.

**Passos**
1. Monte entrada e saída.
2. Calcule o consumo médio.
3. Destaque o que falta.

**Pronto quando**
- Um comerciante entendeu sem explicação.

:::projeto estatistica | estatistica/teste | Teste de duas versões | extra | 6
**O que é.** Compare duas versões de um texto, imagem ou página com gente de verdade.

**Passos**
1. Escolha a medida antes.
2. Sorteie quem vê cada uma.
3. Diga se a diferença pode ser sorte.

**Pronto quando**
- A conclusão fala da incerteza.

:::projeto historias | historias/minuto | Um dado em um minuto | extra | 4
**O que é.** Um vídeo de um minuto explicando um gráfico seu.

**Passos**
1. Escreva a frase final primeiro.
2. Grave sem ler.

**Pronto quando**
- Quem viu repetiu a mensagem certa.

:::projeto pipelines | pipelines/alerta | O vigia de preços | extra | 8
**O que é.** Um processo que acompanha um preço público e avisa quando cai.

**Passos**
1. Use fonte que permita consulta.
2. Guarde o histórico.
3. Avise uma vez só.

**Pronto quando**
- Avisou no dia certo.

:::projeto mlops | mlops/volta | Volte a versão anterior | extra | 6
**O que é.** Um exercício de troca e retorno de modelo sem parar o serviço.

**Passos**
1. Publique dois modelos.
2. Troque com um comando.
3. Volte.

**Pronto quando**
- A volta levou menos de um minuto.

:::projeto linux | linux/script | Três tarefas em um script | extra | 5
**O que é.** Um script que faz cópia, limpeza e aviso.

**Passos**
1. Trate erro em cada passo.
2. Agende.

**Pronto quando**
- Falhar no meio não apaga nada.

:::projeto redes-comp | redes-comp/wifi | O mapa do sinal da casa | extra | 4
**O que é.** Meça o sinal em cada cômodo e proponha uma melhoria.

**Passos**
1. Meça três vezes por ponto.
2. Mude uma coisa.
3. Meça de novo.

**Pronto quando**
- O antes e depois tem número.

:::projeto iac | iac/desfaz | Conserte o que alguém mudou na mão | extra | 5
**O que é.** Mude algo no painel de propósito e traga de volta com o código.

**Passos**
1. Veja o que a ferramenta mostra.
2. Decida se desfaz ou incorpora.

**Pronto quando**
- Código e realidade ficaram iguais.

:::projeto observ | observ/relato | O relato de uma queda | extra | 5
**O que é.** Um texto de uma página sobre uma falha provocada por você.

**Passos**
1. Conte a linha do tempo.
2. Diga a causa sem culpar pessoa.
3. Liste o que muda.

**Pronto quando**
- Quem não estava lá entende.

:::projeto cloud-prof | cloud-prof/estatico | Um site por centavos | extra | 5
**O que é.** Um site estático com endereço próprio e o menor custo possível.

**Passos**
1. Compare dois serviços.
2. Ligue o HTTPS.
3. Some o custo do ano.

**Pronto quando**
- O custo real está no README.

:::projeto seg-base | seg-base/oficina | Oficina contra golpes | extra | 5
**O que é.** Uma conversa de 20 minutos para a família ou a turma sobre golpes comuns.

**Passos**
1. Leve três exemplos.
2. Faça as pessoas acharem os sinais.
3. Entregue uma folha.

**Pronto quando**
- Alguém ativou o segundo fator na hora.

:::projeto soc | soc/regra | Uma regra que não grita à toa | extra | 6
**O que é.** Escreva uma regra de alerta e ajuste até errar pouco.

**Passos**
1. Rode sobre uma semana de registros.
2. Conte os alarmes falsos.
3. Ajuste.

**Pronto quando**
- Há número de antes e depois.

:::projeto pentest | pentest/correcao | Do ataque à correção | extra | 8
**O que é.** Pegue uma aplicação de treino, explore uma falha e corrija o código.

**Passos**
1. Escreva o teste que prova a falha.
2. Corrija.
3. Prove que fechou.

**Pronto quando**
- O teste falha antes e passa depois.

:::projeto qa-base | qa-base/app | O app da faculdade sob teste | extra | 5
**O que é.** Teste um app que você usa todo dia e envie os achados a quem cuida dele.

**Passos**
1. Escolha três tarefas.
2. Teste em dois aparelhos.
3. Envie com educação.

**Pronto quando**
- Você enviou pelo canal oficial.

:::projeto qa-auto | qa-auto/api | Contrato de uma API pública | extra | 7
**O que é.** Testes que avisam se uma API pública mudar de formato.

**Passos**
1. Cheque campos e tipos.
2. Rode todo dia.

**Pronto quando**
- Uma mudança simulada foi pega.

:::projeto ux-base | ux-base/fila | Observe uma fila | extra | 4
**O que é.** Passe uma hora observando um atendimento e proponha uma melhoria.

**Passos**
1. Peça licença.
2. Anote o que as pessoas fazem, e não quem são.
3. Desenhe a mudança.

**Pronto quando**
- A proposta nasce de algo que você viu.

:::projeto figma | figma/redesenho | Redesenhe uma tela difícil | extra | 6
**O que é.** Uma tela de um serviço público, mais clara, com o motivo de cada mudança.

**Passos**
1. Liste o que confunde.
2. Refaça.
3. Teste com duas pessoas.

**Pronto quando**
- As duas terminaram a tarefa mais rápido.

:::projeto agil | agil/turma | O trabalho em grupo que deu certo | extra | 5
**O que é.** Leve o quadro para um trabalho da faculdade.

**Passos**
1. Combine o que é pronto.
2. Converse dez minutos por semana.

**Pronto quando**
- O grupo terminou sem madrugada.

:::projeto produto-base | produto-base/analise | Por que esse app funciona | extra | 5
**O que é.** Uma análise de duas páginas sobre um produto que você usa.

**Passos**
1. Diga qual problema ele resolve.
2. Fale com dois usuários.
3. Proponha uma aposta.

**Pronto quando**
- Há evidência, e não só opinião.

:::projeto godot | godot/fim-de-semana | Um jogo em um fim de semana | extra | 10
**O que é.** Um jogo novo, com tema sorteado, feito em dois dias.

**Passos**
1. Sorteie o tema.
2. Corte tudo o que der.
3. Entregue no domingo.

**Pronto quando**
- Está jogável no prazo.

:::projeto jogo-pub | jogo-pub/trailer | O vídeo de 20 segundos | extra | 4
**O que é.** Um vídeo que faz alguém querer jogar.

**Passos**
1. Comece pela melhor cena.
2. Corte menu e logotipo.

**Pronto quando**
- Alguém clicou por causa dele.

:::projeto c | c/jogo | Jogo da velha no terminal | extra | 6
**O que é.** Um jogo em C, com jogada do computador.

**Passos**
1. Guarde o tabuleiro em um vetor.
2. Separe regra e tela.

**Pronto quando**
- O computador nunca faz jogada inválida.

:::projeto arduino | arduino/jogo | Jogo de reflexo | extra | 5
**O que é.** Um jogo com LED e botão que mede o tempo de reação.

**Passos**
1. Sorteie a espera.
2. Evite trapaça.
3. Mostre o recorde.

**Pronto quando**
- A família disputou.

:::projeto esp32 | esp32/painel | A casa em uma página | extra | 8
**O que é.** Dois aparelhos mostrando dados em uma página só.

**Passos**
1. Dê nome a cada um.
2. Mostre quando um parou.

**Pronto quando**
- Dá para saber qual falhou.

:::projeto suporte | suporte/video | Um tutorial que evita chamado | extra | 4
**O que é.** Um vídeo de dois minutos para o problema que mais se repete.

**Passos**
1. Escreva os passos.
2. Grave a tela.
3. Teste com quem nunca fez.

**Pronto quando**
- A pessoa resolveu sozinha.

:::projeto dba | dba/modelo | O banco de uma clínica | extra | 7
**O que é.** Modele pacientes, consultas e médicos, com dados inventados.

**Passos**
1. Desenhe.
2. Impeça dado impossível.
3. Escreva cinco consultas úteis.

**Pronto quando**
- O banco recusa consulta no mesmo horário.

:::projeto automacao | automacao/lembrete | O lembrete que não irrita | extra | 5
**O que é.** Um aviso automático para um grupo, na hora certa e uma vez só.

**Passos**
1. Combine com o grupo.
2. Permita sair.
3. Registre o envio.

**Pronto quando**
- Ninguém pediu para desligar.

:::projeto rpa | rpa/relatorio | O relatório de segunda-feira | extra | 6
**O que é.** Um robô que junta três planilhas e envia o resumo.

**Passos**
1. Confira o total.
2. Avise se faltar arquivo.

**Pronto quando**
- O total bate com a soma à mão.

:::projeto dominio | dominio/empresa | Uma empresa de dez pessoas, em laboratório | essencial | 10
**O que é.** Uma rede de empresa montada em máquinas virtuais, com contas, pastas, políticas e três problemas que você mesmo provoca e resolve.

**Antes de começar.** O [projeto guiado da Microsoft](https://learn.microsoft.com/pt-br/training/modules/guided-project-administer-active-directory-domain-services/) usa Windows Pro ou Enterprise e 16 GB de memória. Também aceita outro programa de máquina virtual. Se o seu computador não aguenta, use o laboratório da faculdade ou faça com uma máquina virtual só, e diga isso no relatório.

**Passos**
1. Siga a preparação do projeto guiado e crie as máquinas com a versão de avaliação do Windows Server.
2. Crie o domínio, três setores e dez pessoas inventadas.
3. Crie uma pasta por setor. Só quem é do setor pode abrir a pasta dele.
4. Aplique duas políticas: senha forte e tela que bloqueia sozinha.
5. Provoque e resolva três problemas: conta bloqueada, pasta sem acesso e computador sem endereço. Registre cada um como chamado.

**Pronto quando**
- Uma tabela mostra quem acessa o quê, e você testou com três contas.
- Cada problema tem sintoma, causa, conserto e prova.
- Outra pessoa refaz o começo seguindo o seu guia.
- Não há nome, senha nem dado de gente de verdade.

:::projeto dominio | dominio/dez-contas | Dez contas com um comando | extra | 4
**O que é.** Um comando que cria dez contas a partir de uma planilha, cada uma no setor certo.

**Passos**
1. Monte a planilha com nome, setor e usuário.
2. Crie uma conta com PowerShell. Depois, as dez.
3. Rode de novo e trate quem já existe.

**Pronto quando**
- Rodar duas vezes não cria conta repetida.
- O registro mostra o que foi criado e o que foi pulado.

:::post dominio | dominio/ensina | Por que você não abre a pasta do financeiro
Gancho: Não é defeito. É alguém fazendo o trabalho direito.
Conte: O que é uma permissão ; Por que se dá acesso ao grupo, e não à pessoa ; Um exemplo do dia a dia
Imagem: Três portas desenhadas à mão, uma por setor, e quem tem a chave de cada uma.
Quando: estudo

:::post dominio | dominio/post | Montei uma empresa inteira no meu computador
Gancho: Dez pessoas, três setores e um servidor. Nenhuma delas existe.
Conte: O que você montou ; O problema que deu mais trabalho ; O que você faria diferente em uma empresa de verdade
Imagem: O desenho da rede com os três setores e um dos problemas circulado.
