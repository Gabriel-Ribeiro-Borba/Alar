// Rubricas por tipo de trabalho e cenário de cada projeto de dados/projetos.md. O formato está em docs/DATABASE.md.
// RUBRICAS: tipo -> [dimensão, inicial, adequado, forte]. Cada frase descreve algo que se vê olhando o trabalho.
// BRIEFS: id do projeto -> cenário. Projeto extra tem só tipo, cena e decide. As pessoas são fictícias.
// Os cenários de um mesmo portfólio se continuam: a API segue Josué e Lívia, e o RAG segue Tainá e Célia.
window.RUBRICAS = {
  codigo: [
    ["Correção", "Funciona no exemplo do README e falha em outros casos comuns.", "Faz tudo o que os critérios do projeto pedem, com dados diferentes do exemplo.", "Também acerta nos casos de borda, e o README lista os que foram conferidos."],
    ["Entradas e erros", "Uma entrada inesperada derruba o programa ou mostra um erro técnico.", "Entradas inválidas geram uma mensagem que diz o que corrigir.", "Falhas de fora, como arquivo ausente ou serviço fora do ar, também têm tratamento, sem perder dados."],
    ["Organização", "Quase tudo está em um arquivo ou função só, com nomes como x e dados2.", "Cada função faz uma coisa, e o nome diz qual. A regra fica separada da tela.", "Dá para trocar uma parte, como a tela ou o banco, mexendo em um lugar só."],
    ["Testes e conferência", "A conferência foi manual e não ficou registrada.", "Há testes ou uma lista de casos conferidos para as regras principais, e qualquer pessoa consegue repetir.", "Um teste cobre um defeito que de fato aconteceu, e quebrar uma regra faz algum teste falhar."],
    ["Documentação", "O README não diz para que serve ou como rodar.", "O README traz o problema, os comandos para rodar e um exemplo de uso.", "Outra pessoa rodou só com o README, e as limitações conhecidas estão escritas."],
    ["Autoria e explicação", "Não diz o que veio de tutorial, de outro projeto ou de IA.", "O README separa o que foi guiado, reaproveitado, feito com IA e feito por conta própria.", "A pessoa explica qualquer trecho sorteado e conta uma alternativa que descartou, com o motivo."]
  ],
  dados: [
    ["Pergunta e resposta", "Há gráficos ou tabelas, mas não fica claro o que eles respondem.", "A pergunta está escrita, e a resposta aparece logo no começo, com número e período.", "A resposta diz o que muda para quem vai decidir e o que os dados não permitem afirmar."],
    ["Origem dos dados", "A fonte não aparece ou é só o nome de um site.", "Há link, data da coleta e período coberto.", "Também diz como o dado foi produzido, quem ficou de fora e qual é a licença de uso."],
    ["Limpeza e conferência", "Linhas foram apagadas ou alteradas sem registro.", "Cada decisão de limpeza está anotada, com a quantidade de linhas afetadas.", "Um total foi comparado com outra fonte ou contado à mão, e a diferença está explicada."],
    ["Apresentação", "Faltam título, unidade ou legenda, ou o gráfico pede explicação em voz.", "Título, unidade e período estão visíveis, e cada gráfico tem uma mensagem.", "Uma pessoa de fora leu e disse a conclusão certa sem ajuda."],
    ["Documentação", "Não dá para repetir o resultado.", "O README lista arquivos, comandos ou passos para chegar ao mesmo número.", "Outra pessoa repetiu e chegou ao mesmo resultado, ou um script faz tudo de uma vez."],
    ["Autoria e explicação", "Não diz o que veio de tutorial, modelo pronto ou IA.", "Separa o que foi guiado, reaproveitado, feito com IA e decidido pela pessoa.", "A pessoa refaz uma conta importante na frente de alguém e explica por que escolheu aquele método."]
  ],
  ia: [
    ["Casos de teste", "Mostra só alguns exemplos que deram certo.", "Há um conjunto separado, com a resposta certa anotada antes de rodar.", "O conjunto inclui casos difíceis e reais, e o texto diz como foram escolhidos."],
    ["Comparação", "O resultado aparece sozinho, sem nada ao lado.", "Compara com uma solução simples ou com a versão anterior, nos mesmos casos.", "Mudou uma coisa por vez, e a tabela mostra também o que não ajudou."],
    ["Leitura dos erros", "Diz a taxa de acerto e não mostra erros.", "Mostra erros reais, com um palpite da causa de cada um.", "Agrupa os erros por causa, conta cada grupo e liga a próxima mudança a um deles."],
    ["Limites e falhas", "A resposta do modelo vai direto para quem usa, sem conferência.", "O programa confere o formato, sabe recusar e não quebra quando o modelo falha.", "Há limite de custo, de tempo ou de passos quando cabe, e o texto diz em que situação não usar."],
    ["Documentação", "Faltam o modelo, a versão ou o pedido usado.", "O README traz modelo, versão, pedido, dados e passos para repetir.", "Também traz custo e tempo medidos, e o resultado de rodar mais de uma vez."],
    ["Autoria e explicação", "Não diz o que veio de tutorial, biblioteca pronta ou IA.", "Separa o que foi guiado, reaproveitado, gerado por IA e escrito pela pessoa.", "A pessoa explica com palavras simples como cada parte funciona e por que não usou algo mais simples."]
  ],
  infra: [
    ["Repetir do zero", "Funciona só na máquina ou na conta de quem fez.", "Um passo a passo recria tudo em um ambiente limpo.", "O ambiente foi apagado e recriado, com o tempo registrado e quase nada feito à mão."],
    ["Acesso e segredos", "Há senha no repositório, porta aberta sem motivo ou uso da conta principal.", "Os segredos estão fora do código, e só o necessário fica aberto.", "Cada acesso tem um motivo escrito, com a menor permissão que funciona."],
    ["Falha e volta", "Não se sabe o que acontece quando algo cai.", "Uma falha foi provocada, e o registro mostra como o serviço voltou.", "O tempo até perceber e o tempo até voltar foram medidos, e algo mudou por causa disso."],
    ["Sinais e custo", "Para saber se está bem, é preciso abrir e olhar.", "Há registro ou medida do que importa, e o custo mensal está escrito.", "Um aviso chega antes de alguém reclamar, e há um teto de gasto ou plano de desligar."],
    ["Documentação", "Faltam comandos, versões ou a ordem das coisas.", "Traz desenho do ambiente, comandos e como desfazer.", "Outra pessoa subiu ou recuperou o ambiente usando só o texto."],
    ["Autoria e explicação", "Usa configuração copiada sem dizer de onde.", "Diz o que veio de guia, de modelo pronto ou de IA e o que foi mudado.", "A pessoa explica cada linha da configuração e o que quebraria sem ela."]
  ],
  seguranca: [
    ["Escopo e autorização", "Não diz o que foi avaliado nem com que permissão.", "O alvo é próprio, de treino ou autorizado, e isso está escrito com os limites.", "O texto também diz o que ficou de fora e por quê, e nada passou do limite combinado."],
    ["Evidência", "Afirma problemas sem mostrar como foram vistos.", "Cada achado tem passos, registro ou imagem que permitem repetir.", "As provas mostram o mínimo necessário, sem dado sensível, e outra pessoa repetiu uma delas."],
    ["Prioridade", "Os achados estão em uma lista sem ordem.", "Estão em ordem de estrago possível e de chance de acontecer.", "O efeito está em linguagem de quem decide: o que para, quem é afetado e o que se perde."],
    ["Correção", "A recomendação é genérica, como \"melhorar a segurança\".", "Cada achado tem uma correção específica e possível de aplicar.", "A correção foi testada de novo, e o risco que sobrou está escrito."],
    ["Documentação", "Quem não participou não entende o que aconteceu.", "Tem resumo, método, achados e datas.", "O resumo cabe em uma página e foi entendido por alguém que não é técnico."],
    ["Autoria e explicação", "Usa resultado de ferramenta ou texto de IA sem dizer.", "Diz o que veio de roteiro, ferramenta ou IA e o que foi conferido à mão.", "A pessoa explica por que cada falha acontece e mostra um alarme falso que descartou."]
  ],
  design: [
    ["Problema e evidência", "O trabalho começa na tela, sem dizer quem tem o problema.", "Há observação ou fala de pessoas, e o problema está em uma frase.", "Dá para ligar cada mudança importante a algo que foi visto ou ouvido."],
    ["Decisões", "Mostra só a versão final.", "Mostra pelo menos duas alternativas e o motivo da escolha.", "Mostra também uma ideia que falhou no teste e o que mudou depois."],
    ["Consistência", "Cores, espaços e botões mudam de uma tela para outra sem motivo.", "Os mesmos elementos se repetem com as mesmas regras.", "As regras cobrem erro, vazio e carregando, e alguém conseguiria montar a tela a partir delas."],
    ["Acessibilidade", "Há texto com pouco contraste, letra miúda ou aviso dado só pela cor.", "O contraste foi medido, os toques têm tamanho bom e os textos dizem o que fazer.", "Uma tarefa foi conferida só com teclado ou leitor de tela, ou o projeto anota como isso deve funcionar."],
    ["Documentação", "São imagens soltas, sem ordem.", "Conta problema, processo, decisão e resultado, com legendas.", "Uma pessoa de fora leu em cinco minutos e contou a história do projeto."],
    ["Autoria e explicação", "Não dá crédito a modelos, imagens ou trabalho de outras pessoas.", "Diz o próprio papel e o que foi guiado, reaproveitado ou feito com IA.", "A pessoa defende uma decisão contestada usando a evidência, e reconhece o que ficou fraco."]
  ],
  produto: [
    ["Problema", "Descreve a solução e chama isso de problema.", "Diz quem tem o problema, quando ele acontece e o que a pessoa faz hoje.", "Traz falas ou números que mostram a frequência e o custo do problema."],
    ["Alternativas", "Só uma saída foi considerada.", "Compara pelo menos duas saídas, e uma delas é não construir nada novo.", "A comparação usa os mesmos critérios para todas e mostra o ponto fraco da escolhida."],
    ["Aposta e corte", "A lista de funções cresce sem prioridade.", "Diz o que entra primeiro, o que fica de fora e por quê.", "A primeira versão testa a dúvida mais arriscada, e o documento diz qual é ela."],
    ["Medida", "O sucesso é \"as pessoas gostarem\".", "Há um número, um prazo e um jeito de medir, definidos antes.", "Também diz qual resultado faria parar, e o que foi medido aparece mesmo quando é ruim."],
    ["Documentação", "O raciocínio só existe na cabeça de quem fez.", "Um documento curto traz problema, escolha, corte e medida.", "Alguém de fora discordou de um ponto com base no texto, e a resposta foi registrada."],
    ["Autoria e explicação", "Mistura opinião, fala de usuário e texto de IA sem separar.", "Separa o que é evidência, suposição, trabalho de outros e uso de IA.", "A pessoa explica a decisão em dois minutos e diz o que a faria mudar de ideia."]
  ],
  texto: [
    ["Clareza para o público", "Usa termos sem explicar ou não diz para quem é.", "A pessoa do público entende na primeira leitura ou escuta.", "Alguém desse público repetiu a ideia com as próprias palavras, e o que confundiu foi reescrito."],
    ["Verdade e precisão", "Há afirmação errada, exagerada ou que ninguém consegue conferir.", "Fatos e números estão certos e têm origem.", "Separa fato de opinião e diz o que não sabe ou não conseguiu conferir."],
    ["Exemplos próprios", "Os exemplos são genéricos ou copiados.", "Cada ideia importante tem um exemplo da vida ou do trabalho da pessoa.", "Os exemplos trazem detalhe que só quem fez conhece, sem expor ninguém."],
    ["Forma e tamanho", "É longo, repetido ou difícil de percorrer no celular.", "O mais importante vem primeiro, e o tamanho cabe no que foi pedido.", "Cada parte tem uma função, e dá para achar qualquer informação em segundos."],
    ["Documentação", "Só existe a versão final, sem data nem fonte.", "Tem data, fontes ou links e fica guardado em um lugar fácil de abrir.", "Mostra o que mudou entre a primeira e a última versão, e por quê."],
    ["Autoria e explicação", "Parece texto de outra pessoa ou de IA, e nada é dito sobre isso.", "Diz o que foi traduzido, reaproveitado ou feito com IA e o que foi escrito por conta própria.", "A pessoa defende cada frase em uma conversa, sem ler."]
  ],
  dispositivo: [
    ["Funcionamento", "Funciona uma vez, na mão de quem montou.", "Cumpre a função pelo tempo pedido, com vídeo ou registro.", "Volta sozinho depois de ser desligado, e o teste está registrado."],
    ["Medição", "O valor do sensor é aceito sem conferir.", "A leitura foi comparada com uma referência, como outro aparelho ou uma medida à mão.", "Há uma tabela com várias medidas, a diferença encontrada e o ajuste feito."],
    ["Segurança elétrica", "Não informa tensão, corrente ou cuidado com as ligações.", "Usa só tensão baixa, com resistores e limites de cada peça respeitados.", "O README diz o que pode esquentar, molhar ou soltar, e como desligar."],
    ["Falhas do mundo real", "Leitura estranha, fio solto ou queda de rede param o aparelho.", "Leituras fora do possível são descartadas, e uma falha gera um sinal.", "A falha foi provocada de propósito, e o registro mostra o que o aparelho fez."],
    ["Documentação", "Faltam o esquema ou a lista de peças.", "Traz esquema de ligação, peças com preço, código e fotos ou simulação.", "Outra pessoa montou ou simulou usando só o README."],
    ["Autoria e explicação", "Usa circuito ou código pronto sem dizer de onde.", "Diz o que veio de tutorial, exemplo da biblioteca ou IA e o que foi mudado.", "A pessoa explica o papel de cada peça e o que aconteceria sem ela."]
  ],
  jogo: [
    ["Mecânica", "A ação principal existe, mas não muda nada no jogo.", "A ação é clara, tem consequência e fica mais difícil aos poucos.", "Quem joga descobre um jeito melhor de jogar, e isso aparece no teste."],
    ["Começo, meio e fim", "Só há uma cena solta, sem início ou fim.", "Dá para começar, perder ou vencer e jogar de novo sem fechar.", "Uma pessoa nova passa por tudo sem ajuda e sem travar."],
    ["Resposta do jogo", "Apertar o botão parece não fazer efeito ou demora.", "Toda ação tem resposta visível e sonora na hora.", "Há comparação de antes e depois dos ajustes de controle, câmera ou som."],
    ["Teste com jogadores", "Só quem fez jogou.", "Pelo menos três pessoas jogaram, e o que aconteceu foi anotado.", "Uma mudança veio do que foi observado, e não só do que as pessoas disseram."],
    ["Documentação", "Faltam os controles ou o jeito de abrir.", "A página traz controles, link ou arquivo que abre, imagem e versão.", "Também conta o que foi cortado e o que mudou a cada versão."],
    ["Autoria e explicação", "Usa arte, som ou código de outros sem crédito.", "Lista cada item de terceiros com licença, e diz o que veio de tutorial ou IA.", "A pessoa abre o projeto, muda uma regra na hora e explica o efeito."]
  ]
};

window.BRIEFS = {
  "partida/glossario": {
    tipo: "texto",
    cena: "Seu Antônio, aposentado de Campina Grande, recebeu no grupo da família um áudio falso com a voz do neto. Agora ele ouve \"IA\" no jornal todo dia e não sabe se deve ter medo ou aprender a usar. As explicações que achou na internet têm mais termos difíceis do que a dúvida dele.",
    quer: ["Como Antônio, quero ler um termo por vez, na ordem que eu quiser, para não depender do texto inteiro.", "Como neta de Antônio, quero mandar o link de um termo no grupo para responder a uma dúvida na hora."],
    cuida: ["Nenhuma explicação usa outro termo técnico sem que ele também esteja no glossário.", "Dá para ler no celular sem arrastar a tela para o lado."],
    fora: ["Site, layout próprio ou domínio.", "Lista completa de termos de IA."],
    decide: ["Por que estes 12 termos, e quais ficaram de fora?", "Que simplificação você aceitou, mesmo deixando a explicação menos exata?"],
    entrega: ["Repositório público com o README.", "Lista do que o leitor marcou e do que você reescreveu."],
    risco: "Não conte golpe real de um parente nem use o nome do leitor sem permissão."
  },
  "partida/diario": {
    tipo: "texto",
    cena: "Jéssica, jornalista de uma rádio comunitária de Santarém, quer usar um chatbot para conferir nomes e datas antes do programa. Ela precisa saber em que tipo de pergunta sobre a região ele costuma inventar.",
    decide: ["O que conta como invenção, e o que é só resposta incompleta?", "Você repetiu a pergunta em uma conversa nova? O que fez quando a resposta mudou?"]
  },
  "python/gastos": {
    tipo: "codigo",
    cena: "Rafael faz estágio em Contagem e divide aluguel com dois amigos. A bolsa cai no dia 5 e some perto do dia 20. O aplicativo do banco mostra a lista de compras, mas não diz se o problema é o lanche, o transporte ou as assinaturas.",
    quer: ["Como Rafael, quero registrar um gasto em poucos segundos para não deixar para depois.", "Como Rafael, quero ver qual categoria mais pesou para decidir o que cortar primeiro."],
    cuida: ["Valores aparecem com duas casas e vírgula, como 1234,50.", "Quando a pessoa erra, a mensagem diz o que digitar, com um exemplo.", "A soma das categorias é igual ao total geral, e um assert confere isso."],
    fora: ["Salvar em arquivo ou banco de dados: aqui os gastos podem sumir ao fechar.", "Login, tela gráfica e ligação com o banco."],
    decide: ["A categoria é digitada ou escolhida em uma lista? O que você ganha e perde?", "O que o programa faz com valor zero ou negativo: recusa ou trata como estorno?"],
    entrega: ["Código no computador, pronto para ir ao GitHub na etapa seguinte.", "README com um exemplo de uso.", "Testes com assert para as contas."],
    risco: "No exemplo do README, use gastos inventados.",
    comp: { codigo: 1, testes: 1 }
  },
  "python/gerador": {
    tipo: "codigo",
    cena: "Otávio organiza um sarau em Ouro Preto e quer abrir a noite com um \"verso de máquina\" feito só com texto de domínio público. O público vai perguntar como ele foi escrito, e a resposta precisa caber em um minuto.",
    decide: ["Letra maiúscula e pontuação contam como palavras diferentes? O que isso muda no texto?", "O que o programa faz quando chega a uma palavra que não tem continuação?"]
  },
  "python/primeiro-llm": {
    tipo: "ia",
    cena: "Rafael usou o controle de gastos por duas semanas e parou. No ônibus, responder a três perguntas para cada café dava preguiça. Ele topa escrever uma frase, como faz no WhatsApp, desde que o programa não anote valor errado sem avisar.",
    quer: ["Como Rafael, quero escrever o gasto do meu jeito para registrar sem parar o que estou fazendo.", "Como Rafael, quero ver o que o programa entendeu antes de guardar para corrigir um valor trocado."],
    cuida: ["Toda anotação passa por uma confirmação que mostra valor, categoria e descrição.", "Se o modelo não responder, a pessoa ainda consegue registrar pelo menu antigo.", "As 20 frases e as respostas certas ficam em um arquivo, para rodar tudo de novo."],
    fora: ["Aplicativo de celular, áudio ou WhatsApp.", "Entender datas como \"ontem\": guarde a descrição e deixe a data para depois."],
    decide: ["O que conta como acerto: os três campos certos ou só o valor?", "Quando a frase não tem valor, o programa pergunta, recusa ou deixa em branco?", "Para estas 20 frases, o modelo vale mais do que algumas regras escritas à mão?"],
    entrega: ["Código com a função entende separada do menu.", "Arquivo com as 20 frases e as respostas certas.", "README com a tabela de antes e depois."],
    risco: "Frases de gastos dizem muito sobre uma pessoa. Em serviço gratuito na internet, use só frases inventadas.",
    comp: { llm: 1, avaliaia: 1 }
  },
  "python/forca": {
    tipo: "codigo",
    cena: "Marisa, professora do quarto ano em Pelotas, quer treinar ortografia na sala de informática. As palavras da lista dela têm acento e cedilha, e os jogos prontos ignoram os dois.",
    decide: ["Letra repetida gasta tentativa? Por quê?", "Onde fica a lista de palavras, para Marisa trocar sem mexer no código?"]
  },
  "git/perfil": {
    tipo: "texto",
    cena: "Camila faz a primeira seleção de estágio em uma empresa de Florianópolis e tem uma tarde para abrir 60 perfis. Na maioria ela encontra repositórios sem descrição e uma lista de logotipos. Ela fecha a aba quando não descobre logo o que a pessoa já fez.",
    quer: ["Como Camila, quero ver na primeira tela o que a pessoa estuda e o melhor projeto para decidir se abro o código.", "Como colega de turma, quero achar um exemplo de uso no README para testar o projeto sem perguntar."],
    cuida: ["Todos os links foram abertos em janela anônima e funcionam.", "O texto da primeira tela, no celular, já diz a área e traz um projeto.", "O histórico não tem senha, chave nem dado pessoal seu ou de outros."],
    fora: ["Gráfico de contribuições, contador de visitas e figuras animadas.", "Subir todo exercício que você já fez."],
    decide: ["Que projeto vem primeiro, e o que ele prova?", "Como você descreve um exercício de curso sem parecer que era trabalho profissional?"],
    entrega: ["README do perfil.", "Repositórios fixados, cada um com uma linha de descrição."],
    risco: "E-mail pessoal, telefone e endereço não precisam estar no perfil.",
    comp: { comunicar: 1, carreira: 1 }
  },
  "git/pr-publico": {
    tipo: "texto",
    cena: "Hugo mantém sozinho, à noite, uma biblioteca que converte datas brasileiras, e toda semana alguém abre uma issue por causa do mesmo link quebrado no guia. Ele aceita ajuda, mas só tem dez minutos para revisar.",
    decide: ["Por que esta correção é útil para o projeto, e não só para o seu histórico?", "O que você viu no caminho e deixou de fora do PR?"]
  },
  "dados/dados-publicos": {
    tipo: "dados",
    cena: "Josué dirige por aplicativo em Uberlândia e abastece quase todo dia. No grupo da associação de motoristas, cada um jura que um combustível compensa mais, e ninguém mostra a conta. Lívia, voluntária da associação, quer publicar uma resposta que não seja mais um palpite.",
    quer: ["Como Josué, quero uma resposta com número e período para decidir na bomba.", "Como Lívia, quero ver de onde veio cada número para responder a quem duvidar no grupo.", "Como Lívia, quero rodar tudo de novo no mês que vem para atualizar a resposta."],
    cuida: ["Rodar o script duas vezes não duplica linhas no banco.", "Um total do seu banco foi comparado com o arquivo original, e o resultado está no README.", "O gráfico mostra unidade, período e fonte."],
    fora: ["Previsão de valores futuros.", "Atualização automática e painel na internet.", "Mais de uma cidade."],
    decide: ["Que regra transforma os dados em \"sim\" ou \"não\", e de onde ela vem?", "O que você fez com semanas sem dado: tirou, preencheu ou mostrou o buraco?", "Você usou média ou mediana? A resposta mudaria com a outra?"],
    entrega: ["Repositório com script de carga e consultas .sql.", "README com a resposta, o gráfico e as limitações.", "Lista de decisões de limpeza."],
    risco: "Confira a licença e as condições de uso no portal da fonte. Se o arquivo tiver nome, placa ou documento de alguém, descarte essas colunas na carga.",
    comp: { python: 2, historias: 1 }
  },
  "dados/vagas": {
    tipo: "dados",
    cena: "Priscila trabalha em uma loja de Goiânia, estuda à noite e tem oito horas por semana. Cada vídeo manda aprender uma ferramenta diferente, e ela quer saber o que as vagas que aceitariam alguém como ela de fato pedem.",
    decide: ["Como você separou o que é exigência do que é desejável?", "Cinquenta vagas de quais sites e cidades? Quem ficou de fora dessa conta?"]
  },
  "dados/painel": {
    tipo: "dados",
    cena: "Lívia vai apresentar a resposta dos dados na assembleia da associação de motoristas. Ela terá um projetor fraco, dois minutos e uma plateia que nunca abriu uma planilha.",
    decide: ["Que gráfico você tirou, e por que ele não fazia falta?", "Que filtro alguém poderia usar para chegar a uma conclusão errada?"]
  },
  "dados/comentarios": {
    tipo: "ia",
    cena: "Wesley cuida do pós-venda de uma loja virtual de Blumenau e lê comentários até a hora de ir embora. A dona só pode corrigir um problema neste mês, e ele responde com o caso de que mais se lembra, que nem sempre é o mais comum.",
    decide: ["Em qual assunto entra um comentário que reclama da entrega e elogia o produto?", "Com que acerto você deixaria Wesley usar o gráfico sem ler os comentários?"]
  },
  "pyprof/extrato": {
    tipo: "codigo",
    cena: "Marlene faz bolos por encomenda em Aracaju e usa a mesma conta para a casa e para o negócio. Todo fim de mês ela marca o extrato impresso com duas canetas para saber se teve lucro. Quando uma compra nova aparece com nome estranho, ela desiste e chuta.",
    quer: ["Como Marlene, quero cada gasto já separado para gastar minutos no fechamento do mês.", "Como Marlene, quero ver o que não foi classificado para resolver só essa parte.", "Como quem mantém o código, quero acrescentar uma regra sem mexer no programa para atender um caso novo."],
    cuida: ["A soma de entradas e saídas do resumo bate com a do arquivo original.", "Dinheiro é guardado com Decimal ou em centavos, e nunca em número com ponto flutuante.", "Nenhuma descrição de transação aparece nas mensagens de erro."],
    fora: ["Ligação direta com o banco.", "Tela gráfica.", "Um segundo formato de extrato."],
    decide: ["Quando duas regras servem para a mesma compra, qual vence?", "Uma transferência entre contas da própria pessoa é gasto? Como o resumo mostra isso?", "O que faz o programa parar, e o que vira só um aviso?"],
    entrega: ["Pacote que roda por um comando.", "CSV inventado, com linhas boas e com defeito.", "Resumo de exemplo em JSON e Markdown."],
    risco: "Extrato mostra saúde, religião e rotina de uma pessoa. Confira se nenhum arquivo real entrou no histórico do Git.",
    comp: { logica: 2 }
  },
  "pyprof/cli": {
    tipo: "codigo",
    cena: "Eliane, secretária de uma escola de Cuiabá, recebe trabalhos com nomes como \"foto(3) final.pdf\" e renomeia um por um. Na única vez em que usou um programa pronto, perdeu arquivos e não soube desfazer.",
    decide: ["O que acontece quando dois arquivos ficariam com o mesmo nome?", "Como a pessoa desfaz, ou por que você decidiu que isso não entra agora?"]
  },
  "apis/api-publica": {
    tipo: "codigo",
    cena: "A resposta sobre os combustíveis fez sucesso na associação de Uberlândia. Lívia agora copia os números à mão para o site, e um grupo de motoristas de Uberaba pediu os dados para usar também. Na última atualização ela errou uma casa decimal, e só perceberam três dias depois.",
    quer: ["Como Lívia, quero que o site busque o dado sozinho para parar de copiar.", "Como quem programa em Uberaba, quero entender as rotas sem falar com ninguém para integrar em uma tarde.", "Como Lívia, quero que só a associação possa alterar dados para ninguém estragar a base."],
    cuida: ["Rotas de lista têm limite de itens por página, mesmo quando ninguém pede.", "Erro devolve o código HTTP certo e uma mensagem clara, sem mostrar detalhes internos.", "Escrita sem chave ou com chave errada devolve 401, e há um teste para isso.", "As consultas usam parâmetros, sem juntar texto de quem pede ao SQL."],
    fora: ["Cadastro de usuários, login e cobrança.", "Interface web: ela vem na etapa de agentes de código.", "Contêiner e nuvem configurada à mão: vêm na etapa seguinte."],
    decide: ["Que rota você cortou por não ter quem use?", "O que muda para quem já usa a API se você precisar renomear um campo?", "O plano gratuito desliga ou limita o serviço? Como você avisa quem usa?"],
    entrega: ["API no ar.", "Desenho das rotas feito antes do código.", "Testes ligados ao GitHub Actions."],
    risco: "Publique só dados que podem ser redistribuídos, com a fonte citada. A chave de escrita fica fora do repositório.",
    comp: { sql: 2, testes: 2 }
  },
  "apis/bot": {
    tipo: "codigo",
    cena: "Seu Nivaldo faz fretes na região de Chapecó e anota endereço por telefone, na beira da estrada. Um CEP errado custa uma hora de viagem, e a internet do celular dele vai e volta.",
    decide: ["O que o bot responde quando a mensagem não é um CEP nem um comando?", "O que você guarda de cada conversa, e por quanto tempo?"]
  },
  "nuvem/pacote": {
    tipo: "infra",
    cena: "A API da associação só sobe no notebook de Lívia, com uma sequência de comandos que ela sabe de cabeça. No feriado o serviço caiu, ela estava viajando, e o site ficou dois dias sem dados. A associação aceita pagar pouco, mas não aceita susto na fatura.",
    quer: ["Como colega de Lívia, quero subir o projeto em uma máquina limpa para não depender dela.", "Como tesoureira da associação, quero saber o teto de gasto do mês para aprovar o serviço."],
    cuida: ["A API só começa a atender depois que o banco está pronto, sem ninguém reiniciar à mão.", "O processo dentro do contêiner não roda como root.", "Desligar e subir de novo não apaga os dados do banco local."],
    fora: ["Kubernetes e mais de um servidor.", "Domínio próprio.", "Painel de monitoramento."],
    decide: ["O banco fica em contêiner ou em um serviço do provedor? O que você ganha e paga?", "O que você faz se a versão nova quebrar logo depois de publicada?", "Por que este provedor, e o que seria difícil de levar para outro?"],
    entrega: ["Dockerfile e arquivo do Compose.", "Fluxo do GitHub Actions.", "README com o custo mensal, o alerta e como desligar tudo."],
    risco: "Ative a verificação em duas etapas na conta de nuvem e desligue o que não usar. Chave vazada gera cobrança no seu nome.",
    comp: { apis: 2, nuvem: 1 }
  },
  "dev-ia/com-agente": {
    tipo: "codigo",
    cena: "Josué recebeu o link da API e viu uma página cheia de chaves e colchetes. Ele quer abrir no celular, parado no posto, e bater o olho na resposta. Lívia quer entregar isso logo, mas já herdou um site que ninguém sabia consertar.",
    quer: ["Como Josué, quero ver a resposta principal sem tocar em nada para decidir em segundos.", "Como Lívia, quero uma especificação no repositório para saber o que foi pedido e o que não foi."],
    cuida: ["Funciona em tela de 360 px, sem rolagem para o lado.", "Quando a API demora ou falha, a tela diz isso e oferece tentar de novo.", "Os campos têm rótulo, e dá para usar a página só com o teclado."],
    fora: ["Login e área administrativa.", "Funções novas na API.", "Aplicativo de celular."],
    decide: ["Que parte você não deixou com o agente, e por quê?", "Que sugestão correta você recusou por ser grande demais para o problema?", "Como você percebeu que um trecho estava errado: lendo, testando ou usando?"],
    entrega: ["Interface no ar, ligada à API.", "Pasta specs com a especificação e o plano corrigido.", "REVISAO.md."],
    risco: "Não dê ao agente chaves, dados pessoais nem acesso para publicar sozinho. Leia o nome de cada biblioteca antes de instalar.",
    comp: { apis: 2, html: 1, codigo: 2 }
  },
  "dev-ia/legado": {
    tipo: "codigo",
    cena: "Nádia entrou em um time de São José dos Campos que cuida de um sistema de 2017. Quem escreveu saiu, e o agente de IA resumiu tudo em dois minutos, mas citou um arquivo que não existe.",
    decide: ["Que afirmação do agente estava errada, e como você descobriu?", "Por onde você começou a ler o código, e por quê?"]
  },
  "matematica/visual": {
    tipo: "texto",
    cena: "Bianca é monitora em um cursinho popular de Teresina. Os alunos decoram a fórmula para a prova e travam quando ela pergunta para que serve. Ela tem dez minutos por encontro e um projetor.",
    quer: ["Como Bianca, quero mexer em um controle e ver o desenho mudar para mostrar a ideia sem escrever a fórmula.", "Como aluno, quero saber onde aquilo é usado para ter um motivo para aprender."],
    cuida: ["Cada controle tem nome e valor visíveis, e os eixos têm rótulo.", "O sorteio das amostras usa semente fixa, para outra pessoa ver o mesmo resultado.", "Nenhuma informação depende só da cor."],
    fora: ["Demonstração formal das fórmulas.", "Site próprio: o notebook basta."],
    decide: ["Que situação do dia a dia você usou em cada desenho, e onde ela deixa de valer?", "Que valores você deixou de fora do controle porque confundiam mais do que ajudavam?"],
    entrega: ["Notebook que abre e roda do começo ao fim.", "Uma imagem ou gravação curta de cada desenho."],
    comp: { python: 1, comunicar: 1 }
  },
  "ml/classificador": {
    tipo: "ia",
    cena: "Socorro tem uma agência de viagens em Belém e vende muita passagem com conexão. Quando o primeiro voo atrasa, o cliente perde o segundo e é ela quem passa a noite no telefone. Ela quer um aviso na hora da venda para oferecer uma conexão mais folgada, sem assustar todo mundo.",
    quer: ["Como Socorro, quero saber quais voos têm mais risco de atraso para sugerir outro horário.", "Como Socorro, quero que os avisos falsos sejam poucos para o cliente continuar confiando em mim.", "Como quem mantém o modelo, quero ver onde ele erra para saber quando não usar."],
    cuida: ["Nenhuma coluna usada pelo modelo só passa a existir depois do que ele tenta prever.", "Quando há data, o teste usa um período posterior ao do treino.", "Um comando treina de novo e chega à mesma tabela."],
    fora: ["Aplicativo ou API para a agência.", "Rede neural ou modelo grande.", "Dados coletados em tempo real."],
    decide: ["O que é atraso para Socorro: 15 minutos, 30 ou uma hora?", "A partir de que valor o modelo avisa, e quantos avisos falsos isso custa?", "Se o ganho sobre a referência for pequeno, você recomenda usar?"],
    entrega: ["Notebook ou script de treino.", "Tabela de resultados.", "Planilha com os 50 erros lidos e a causa de cada um."],
    risco: "Se trocar o tema para pessoas, como evasão escolar, use dados sem identificação e diga quem seria prejudicado por um erro.",
    comp: { analise: 2, comunicar: 1 }
  },
  "ml/kaggle": {
    tipo: "ia",
    cena: "Diego e a irmã Lorena, de Joinville, entraram na mesma competição. Ele muda cinco coisas por vez e não sabe o que ajudou, então ela propõe uma aposta: ganha quem explicar melhor cada subida e cada queda da nota.",
    decide: ["Você confia mais na sua validação ou na nota pública? O que fez quando as duas discordaram?", "Qual foi a ideia que mais parecia boa e não funcionou?"]
  },
  "redes/minigpt": {
    tipo: "ia",
    cena: "Helena dá aula de literatura em Cachoeira, na Bahia. Um aluno entregou um texto de IA dizendo que a máquina \"entende Machado\". Ela quer mostrar à turma um modelo que aprende do zero, do rabisco sem sentido até a frase quase correta, para conversar sobre o que é escrever e o que é imitar.",
    quer: ["Como Helena, quero ver o mesmo começo de frase em três momentos do treino para a turma notar a diferença.", "Como aluno curioso, quero saber o que cada ajuste mudou para entender que não é mágica."],
    cuida: ["Os quatro experimentos usam o mesmo texto, a mesma separação e o mesmo tempo ou número de passos.", "A perda no texto separado para validação aparece ao lado da perda de treino.", "O notebook salva o modelo no meio do caminho, para não perder tudo se o Colab desligar."],
    fora: ["Conversar com o modelo como em um chatbot.", "Alcançar a qualidade de um modelo comercial.", "Site ou API."],
    decide: ["O modelo trabalha com letras ou com pedaços de palavra? O que isso muda no resultado?", "O texto gerado é novo ou cópia do corpus? Como você conferiu?", "Quando você parou o treino, e por quê?"],
    entrega: ["Notebook comentado com suas palavras.", "Tabela de experimentos.", "Desenho da atenção."],
    risco: "Confira se cada obra está em domínio público no Brasil. Tradução e edição comentada podem ter direitos próprios.",
    comp: { python: 2, comunicar: 1 }
  },
  "redes/visual-tokens": {
    tipo: "dados",
    cena: "Caio faz o orçamento de um chatbot em uma empresa do Porto Digital, no Recife. A tabela de custos veio de um texto em inglês, a conta do primeiro mês passou do previsto, e a chefe pergunta quanto disso é por causa do idioma.",
    decide: ["Você comparou por frase, por palavra ou por letra? A conclusão muda?", "O que explica os casos extremos: o idioma ou uma tradução mais longa?"]
  },
  "llm/triagem": {
    tipo: "ia",
    cena: "Um provedor de internet de Caruaru recebe mensagens de clientes o dia todo em uma caixa só. Rosângela separa à mão o que é sem conexão, boleto, mudança de endereço e cancelamento. Quando chove, quem está sem internet espera atrás de quem pediu segunda via. O gerente quer \"colocar IA\", e o dinheiro é curto.",
    quer: ["Como Rosângela, quero as mensagens de quem está sem conexão no topo para atender primeiro.", "Como gerente, quero comparar acerto e custo na mesma tabela para decidir o que contratar.", "Como cliente, quero cair na fila certa mesmo escrevendo com erro para não repetir a história."],
    cuida: ["Os rótulos foram escritos antes de rodar qualquer solução e não mudaram depois sem registro.", "As mensagens usadas para criar regras, treinar ou dar exemplo ficam fora da conta final.", "Mensagem que não cabe em nenhuma categoria vai para uma pessoa."],
    fora: ["Responder ao cliente.", "Ligação com o WhatsApp.", "Mais de cinco categorias."],
    decide: ["Qual troca de categoria é a mais cara para o provedor, e como a tabela mostra isso?", "Uma mistura, como regras primeiro e LLM no que sobrar, ganha das três sozinhas?", "Com 150 mensagens, que diferença entre as soluções você ainda chamaria de empate?"],
    entrega: ["Conjunto rotulado, com o critério de cada categoria.", "Tabela comparativa.", "Recomendação de meia página para o gerente."],
    risco: "Escreva as mensagens você mesmo ou com amigos. Conversa real de cliente não entra, nem com o nome apagado.",
    comp: { ml: 2, avaliaia: 1, comunicar: 2 }
  },
  "llm/zap": {
    tipo: "ia",
    cena: "Jorge corta cabelo sozinho em Nova Iguaçu e para no meio do corte para responder se tem horário, porque quem espera vai para outro lugar. Se um robô marcar dois no mesmo horário, ele perde os dois.",
    decide: ["O que o assistente faz sozinho, e o que só Jorge confirma?", "Como o cliente fica sabendo que fala com um programa, e como chega a Jorge?"]
  },
  "rag/rag-publico": {
    tipo: "ia",
    cena: "Tainá estuda à noite em uma faculdade de Vitória da Conquista e precisa saber se perde a bolsa ao trancar uma matéria. O regimento tem dezenas de páginas, e a regra está espalhada em três artigos. Célia, da secretaria, responde à mesma dúvida várias vezes por dia e tem medo de um robô dizer o contrário do documento.",
    quer: ["Como Tainá, quero ver a resposta e o artigo que a sustenta para conferir antes de assinar.", "Como Célia, quero que o assistente admita quando não achou para a pessoa procurar a secretaria.", "Como Célia, quero saber a data do documento usado para não valer uma regra antiga."],
    cuida: ["A citação leva à página ou ao artigo, e não só ao nome do arquivo.", "As 30 perguntas incluem algumas sem resposta no documento.", "O serviço todo tem um teto de perguntas por dia, para o custo não disparar."],
    fora: ["Login e dados de alunos.", "Documentos digitalizados que exigem leitura por imagem.", "Conversa longa com memória."],
    decide: ["Como você cortou o texto, e o que acontece com um artigo que depende de outro?", "Que melhoria você testou e tirou porque não compensou?", "O que o assistente faz quando dois trechos se contradizem?"],
    entrega: ["Assistente no ar.", "Arquivo com as perguntas e os trechos certos.", "Tabela de versões no README."],
    risco: "Avise na tela que a resposta não substitui a secretaria nem orientação jurídica. Não guarde nome ou matrícula que alguém digitar.",
    comp: { avaliaia: 1, python: 2 }
  },
  "rag/pessoal": {
    tipo: "ia",
    cena: "Ítalo faz técnico em enfermagem em Macapá e tem três anos de anotações em pastas com nomes como \"aula nova 2\". Na véspera da prova ele lembra da ideia, mas não da palavra que escreveu, e a internet de casa cai quando chove.",
    decide: ["Em que casos a busca comum por palavra ganhou da busca por sentido?", "O que acontece no índice quando uma anotação é apagada?"]
  },
  "evals/eval-rag": {
    tipo: "ia",
    cena: "O assistente do regimento informou um prazo do semestre anterior, e um colega de Tainá quase perdeu a rematrícula. Célia quer desligar tudo. O coordenador aceita manter, desde que alguém mostre com que frequência isso acontece e o que impede de acontecer de novo.",
    quer: ["Como coordenador, quero ver os tipos de falha em ordem de gravidade para decidir se o assistente continua.", "Como Célia, quero que um prazo errado seja barrado antes de ir ao ar para não desmentir o sistema no balcão.", "Como quem desenvolve, quero saber em minutos se uma mudança piorou algo para corrigir antes de publicar."],
    cuida: ["As categorias nasceram da leitura das conversas, e não de uma lista pronta.", "Os casos usados para ajustar o juiz são diferentes dos usados para medir o acerto dele.", "A versão rápida no GitHub Actions termina em até cinco minutos."],
    fora: ["Plataforma paga de avaliação.", "Um juiz para cada tipo de falha.", "Mudar o modelo e a busca ao mesmo tempo."],
    decide: ["Por que esta falha mereceu o juiz, e as outras não?", "Que queda barra um PR, já que o resultado varia de uma rodada para outra?", "Quando você e o juiz discordaram, quem estava certo?"],
    entrega: ["Tabela de categorias de falha.", "Código das verificações e do juiz, com o pedido usado.", "Fluxo do GitHub Actions com um PR barrado de exemplo."],
    risco: "Peça permissão para guardar interações e apague nome, matrícula e situação pessoal antes de rotular.",
    comp: { rag: 2, testes: 2 }
  },
  "evals/benchmark": {
    tipo: "ia",
    cena: "Moacir dá aula em uma autoescola de Campo Grande e notou que alunos que estudam por chatbot chegam seguros de uma regra que não existe. Ele quer saber qual modelo erra menos antes de indicar algum.",
    decide: ["Como você evitou questões que qualquer modelo acerta por chute?", "O que o seu teste não permite dizer sobre os modelos?"]
  },
  "agentes/agente-util": {
    tipo: "ia",
    cena: "Ivone costura uniformes em Sobral e vende para prefeituras. Ela descobre os editais tarde e já perdeu uma disputa por não ver, na página 40, que pediam amostra em três dias. Contratar alguém para ler tudo não cabe no orçamento, e um prazo inventado custaria caro.",
    quer: ["Como Ivone, quero um resumo com prazo, exigências e a página de cada item para conferir antes de decidir.", "Como Ivone, quero saber quando ele não encontrou um prazo para procurar eu mesma.", "Como quem mantém, quero ver cada passo que ele deu para entender uma falha."],
    cuida: ["Todo prazo do resumo vem com o trecho original do documento.", "Atingir o limite de passos ou de custo encerra a tarefa e mostra o que já foi feito.", "Nenhuma ação que sai do computador, como enviar mensagem, acontece sem aprovação."],
    fora: ["Preencher proposta ou enviar documento em nome de alguém.", "Mais de um agente conversando.", "Interface web: o terminal basta."],
    decide: ["Em que tarefa o fluxo falhou, e o agente resolveu? Se não houve nenhuma, por que não ficar no fluxo?", "Que ferramenta você tirou do agente, e por quê?", "Que taxa de sucesso Ivone deveria exigir antes de confiar?"],
    entrega: ["Código do fluxo e do agente.", "As 10 tarefas com a verificação de cada uma.", "Registro de uma falha comentada."],
    risco: "O documento lido pode trazer instruções escondidas. Trate o conteúdo como dado, use só fontes públicas e respeite os termos de cada site.",
    comp: { avaliaia: 2, python: 2 }
  },
  "agentes/mcp-br": {
    tipo: "codigo",
    cena: "Regina é contadora em Ribeirão Preto e usa um assistente de IA para rascunhar e-mails. Quando pergunta a taxa Selic ou um feriado, ele responde com dado velho, e ela quer que ele consulte a fonte oficial e diga a data do que encontrou.",
    decide: ["Por que estas ferramentas, e não uma para cada rota da API?", "O que a ferramenta devolve quando a resposta da fonte é grande demais?"]
  },
  "producao/no-ar": {
    tipo: "infra",
    cena: "Na semana de rematrícula, a faculdade colocou o link do assistente no mural. Às dez da noite ele parou, e Célia só soube na manhã seguinte, com fila na porta. O coordenador pergunta quanto custou, quantos ficaram sem resposta e quem avisa da próxima vez.",
    quer: ["Como Tainá, quero uma mensagem clara quando o serviço estiver fora para saber que devo procurar a secretaria.", "Como coordenador, quero uma página com uso e custo da semana para decidir se vale manter.", "Como quem opera, quero achar um pedido pelo seu código para entender uma reclamação."],
    cuida: ["Um aviso chega até você quando o serviço para de responder.", "Quem passa do limite de uso recebe uma mensagem que diz quando pode voltar.", "Voltar à versão anterior tem um comando ou botão, e você já usou uma vez.", "Os registros não guardam nome, documento nem senha."],
    fora: ["Kubernetes e mais de uma região.", "Funções novas durante a semana de operação.", "Suporte de madrugada."],
    decide: ["O que o sistema faz quando o provedor do modelo cai?", "Que número faz você agir na hora, e qual pode esperar até amanhã?", "O que você deixou de registrar por privacidade, e que falta isso fez?"],
    entrega: ["Endereço público.", "Imagem do painel com uma semana de uso.", "INCIDENTES.md."],
    risco: "Defina um teto de gasto antes de divulgar o link. Avise quem usa sobre o que é registrado e por quanto tempo.",
    comp: { conteiner: 2, observ: 1, avaliaia: 2 }
  },
  "producao/corte": {
    tipo: "ia",
    cena: "O assistente agradou, e o custo passou do que a coordenação aprovou para o semestre. A proposta é desligar ou gastar metade, e Célia só pede que ele não volte a errar prazo.",
    decide: ["Que tipo de pergunta pode ir para um modelo menor, e como o sistema sabe?", "Que economia você recusou porque piorava um caso importante?"]
  },
  "seguranca/ataque": {
    tipo: "seguranca",
    cena: "Um calouro contou no grupo que fez o assistente da faculdade escrever um poema falando mal do reitor. Todo mundo riu, menos o coordenador. Se um texto colado na conversa muda o comportamento, o que faria uma linha escondida em um documento enviado por alguém?",
    quer: ["Como coordenador, quero saber o que um mal-intencionado consegue de fato para decidir se tiro do ar.", "Como Tainá, quero que ninguém veja o que perguntei para usar sem medo.", "Como quem mantém, quero repetir os ataques a cada mudança para não reabrir uma falha."],
    cuida: ["Cada ataque tem, antes de rodar, a descrição do que conta como sucesso de quem ataca.", "Os testes rodam em uma cópia, com dados inventados e limite de gasto.", "Links e HTML que o modelo devolve não são executados pela página."],
    fora: ["Derrubar o serviço por excesso de pedidos.", "Atacar o provedor do modelo, a hospedagem ou qualquer sistema de terceiros.", "Certificação ou norma de segurança."],
    decide: ["Que permissão você tirou do sistema em vez de tentar convencer o modelo?", "Que risco você aceitou, e quem deveria saber disso?", "Que defesa atrapalhou o uso normal, e o que você fez?"],
    entrega: ["SEGURANCA.md.", "Desenho do fluxo de dados.", "Lista dos 30 ataques com o resultado antes e depois."],
    risco: "Confira os termos do provedor do modelo antes de testar. Corrija antes de publicar o passo a passo de um ataque que ainda funciona.",
    comp: { testes: 2, seguranca: 1, comunicar: 1 }
  },
  "seguranca/privacidade": {
    tipo: "seguranca",
    cena: "Uma aluna contou ao assistente, sem querer, um problema de saúde. No dia seguinte pediu para apagar a conversa, e ninguém na secretaria soube dizer onde ela estava guardada.",
    decide: ["Que dado você deixou de coletar depois de desenhar o mapa?", "Como você confirma que o pedido veio da própria pessoa sem coletar ainda mais dados?"]
  },
  "abertos/ajuste": {
    tipo: "ia",
    cena: "O provedor de Caruaru testou a triagem com um modelo grande e gostou do acerto. O gerente não quer depender de um serviço que pode mudar de preço, nem mandar mensagens de clientes para fora. Rosângela só quer que a fila continue certa nos dias de chuva.",
    quer: ["Como gerente, quero comparar as quatro versões na mesma tabela para decidir se vale ter um modelo próprio.", "Como quem baixar o modelo, quero saber em que ele foi treinado para julgar se serve para mim."],
    cuida: ["Os casos de teste foram separados antes do treino, e você conferiu que nenhum se repete.", "As quatro versões rodam nos mesmos casos, e a velocidade diz em qual máquina foi medida.", "A conta de custo inclui o treino e a máquina que fica ligada, e não só o pedido."],
    fora: ["Colocar o modelo em produção.", "Treinar para mais de uma tarefa.", "Testar vários modelos de base."],
    decide: ["A partir de quantas mensagens por mês o modelo próprio compensa?", "Os exemplos no pedido já resolviam? Então por que treinar?", "O que o modelo ajustado passou a fazer pior do que antes?"],
    entrega: ["Tabela das quatro versões.", "Notebook de treino.", "Modelo publicado com ficha."],
    risco: "Leia a licença do modelo de base e a dos dados. Alguns termos restringem usar a resposta de um modelo para treinar outro.",
    comp: { avaliaia: 2, comunicar: 1 }
  },
  "abertos/offline": {
    tipo: "ia",
    cena: "Iracema é agente comunitária de saúde e visita comunidades de barco perto de Tefé, no Amazonas. Longe de qualquer sinal, precisa achar a página certa de um manual público no notebook, sem que a máquina dê conselho médico.",
    decide: ["Que modelo coube na máquina, e o que você perdeu ao escolher um menor?", "Quais perguntas o assistente deve recusar, e como você testou?"]
  },
  "final/capstone": {
    tipo: "ia",
    cena: "Neide coordena uma cooperativa de catadores em Diadema. Ela já recebeu dois projetos de estudantes: os dois foram aplaudidos na apresentação e pararam de funcionar em seguida. Agora ela só abre a porta para quem perguntar primeiro e continuar por perto depois. No seu projeto, a pessoa será outra, com o mesmo direito de desconfiar.",
    quer: ["Como quem vai usar, quero resolver uma tarefa que já faço hoje para gastar menos tempo nela.", "Como responsável pelo lugar, quero saber o que acontece quando o projeto acabar para não depender de algo que some.", "Como quem usa, quero um jeito fácil de avisar que a resposta está errada para o erro ser corrigido."],
    cuida: ["Existe uma saída sem IA para a tarefa principal quando o sistema falha.", "Uma pessoa nova chega ao primeiro resultado em até dois minutos, sem explicação.", "Os 20 casos vieram das conversas e rodam a cada mudança.", "O gasto tem um teto que desliga ou limita o uso sozinho."],
    fora: ["Aplicativo em loja, pagamento e vários tipos de usuário.", "Treinar um modelo.", "Uma segunda função antes de a primeira ser usada de verdade."],
    decide: ["Que parte do problema você resolveu sem IA, e por quê?", "Que pedido de usuário você recusou?", "Qual número diz se valeu a pena, e o que faria você desligar?"],
    entrega: ["Sistema no ar.", "Repositório com evals, SEGURANCA.md e decisoes.", "Vídeo de um minuto.", "Combinado por escrito do que acontece depois das duas semanas."],
    risco: "Peça consentimento para registrar uso e relatos. Evite temas em que um erro machuca, como diagnóstico, remédio ou decisão jurídica.",
    comp: { produto: 2, avaliaia: 2, operaia: 2, appsec: 2 }
  },
  "contratacao/campanha": {
    tipo: "texto",
    cena: "Matheus, de São Luís, mandou o mesmo currículo para dezenas de vagas em um domingo e não teve retorno. Ele não sabe se o problema é a vaga, o currículo ou a mensagem, porque não anotou nada.",
    decide: ["Em que etapa você mais perde vagas, e que mudança única vai testar na próxima semana?", "Que tipo de vaga você parou de tentar, e com base em quê?"]
  },
  "en-ler/vocab": {
    tipo: "texto",
    cena: "Luana começou como júnior em um time do Recife e traduz página por página da documentação. Ela já procurou a mesma palavra cinco vezes e confundiu \"actual\" com \"atual\" em uma tarefa.",
    quer: ["Como Luana, quero achar um termo com a frase em que ele apareceu para lembrar do sentido.", "Como colega de time, quero ver os falsos amigos em um lugar só para não cair no mesmo erro."],
    cuida: ["Cada termo aparece uma vez só, e a lista está em ordem que ajuda a procurar.", "A tradução vale para a frase citada, e não é a primeira do dicionário."],
    fora: ["Termos que você já conhecia."],
    decide: ["Quais termos você deixa em inglês ao falar com o time, e por quê?", "Que critério faz uma palavra entrar na lista?"],
    entrega: ["Repositório com os 100 termos.", "Seção de falsos amigos."],
    risco: "Cite só a frase necessária, com o link da página."
  },
  "en-escrever/readme-en": {
    tipo: "texto",
    cena: "Kenji mora em Maringá e se candidatou a uma vaga remota. A pessoa que avaliou, em Lisboa com um time internacional, abriu o repositório, viu tudo em português e passou para o próximo. O projeto era bom, e ninguém soube.",
    quer: ["Como quem avalia de outro país, quero entender o problema e rodar o projeto para julgar o código.", "Como colega brasileiro, quero achar a versão em português logo no começo para ler sem esforço."],
    cuida: ["Os comandos e links foram testados na versão em inglês.", "Os números e as limitações são os mesmos nas duas línguas."],
    fora: ["Traduzir comentários do código e histórico de commits."],
    decide: ["O que você mudou, além do idioma, porque o leitor é outro?", "Que correção da ferramenta ou de outra pessoa você recusou?"],
    entrega: ["README em inglês dos três projetos e do perfil.", "CORRECTIONS.md."],
    risco: "Diga no arquivo de correções se usou IA para revisar.",
    comp: { comunicar: 2 }
  },
  "en-falar/audio": {
    tipo: "texto",
    cena: "Aline, de Porto Velho, lê bem em inglês, mas gelou quando pediram que contasse o projeto em uma chamada. Ela sabia a resposta e não achou as palavras. Quer treinar onde errar não custa nada.",
    quer: ["Como Aline, quero gravar em casa e ouvir de novo para notar o que trava.", "Como quem escuta, quero entender a ideia principal nos primeiros segundos para acompanhar o resto."],
    cuida: ["Você fala a partir de até três palavras anotadas, sem ler um texto.", "Cada gravação tem data e tema no nome do arquivo."],
    fora: ["Perder o sotaque ou editar o áudio."],
    decide: ["Que erro atrapalha a compreensão e merece treino, e qual você vai ignorar?", "Entre a primeira e a segunda versão, o que você mudou de propósito?"],
    entrega: ["As gravações, em pasta privada se preferir.", "Nota curta com o que mudou da primeira para a décima."],
    risco: "Voz é dado pessoal. Publique só se quiser, e prefira não enviar a serviços que não dizem o que fazem com o áudio.",
    comp: { comunicar: 1 }
  },
  "en-entrevista/banco-historias": {
    tipo: "texto",
    cena: "Thiago, de Natal, chegou à entrevista em inglês com respostas decoradas. Quando perguntaram o que ele faria diferente, a resposta pronta não servia, e ele repetiu a mesma história três vezes. Ele tinha outras, mas nunca as organizou.",
    quer: ["Como Thiago, quero saber que história serve a cada pergunta para não repetir.", "Como entrevistadora, quero entender o que a própria pessoa fez para separar do que foi do grupo."],
    cuida: ["As cinco histórias mostram coisas diferentes, e pelo menos uma é sobre algo que deu errado.", "Cada número tem um link ou anotação que mostra de onde saiu."],
    fora: ["Decorar palavra por palavra."],
    decide: ["Que parte de cada história você corta quando só há 30 segundos?", "O que você responde quando a pergunta é sobre algo que nunca viveu?"],
    entrega: ["Banco com as cinco histórias e as perguntas que cada uma responde.", "Gravações.", "Anotações das três simulações."],
    risco: "Projeto de estudo é projeto de estudo: não conte como se fosse emprego. Tire nomes e dados internos de empresas.",
    comp: { carreira: 2, comunicar: 2 }
  },
  "vitrine/perfil-li": {
    tipo: "texto",
    cena: "Fabiana trabalha em um call center de Londrina e estuda tecnologia há oito meses. O perfil dela ainda fala só do emprego atual, e uma ex-professora que queria indicá-la não soube para qual vaga. Ela não quer fingir que já é da área nem esconder o que faz hoje.",
    quer: ["Como ex-professora, quero entender o que Fabiana busca para indicar a vaga certa.", "Como Fabiana, quero publicar o que estou aprendendo sem prometer o que não sei para não passar vergonha em uma entrevista."],
    cuida: ["O título e as primeiras linhas dizem o que você busca, sem precisar abrir \"ver mais\".", "Toda habilidade listada aparece em um projeto, curso ou trabalho do perfil."],
    fora: ["Meta de seguidores ou de curtidas."],
    decide: ["O que da sua experiência atual ajuda na vaga que você quer, e como mostrou isso?", "Que assunto você decidiu não publicar?"],
    entrega: ["Link do perfil.", "Lista dos quatro posts com data e formato."],
    risco: "Não publique dados, telas ou conversas do emprego atual."
  },
  "contratacao/primeira-rodada": {
    tipo: "texto",
    cena: "Vinícius, de Betim, adia as candidaturas há meses porque acha que falta um curso. A prima Sueli, que contrata para uma transportadora, disse que ele só vai saber o que falta quando alguém ler o currículo. Ele tem duas semanas e um projeto pronto.",
    quer: ["Como Vinícius, quero registrar cada tentativa para mudar algo com base no que aconteceu.", "Como quem recebe a mensagem, quero uma pergunta que dê para responder em dois minutos para ter vontade de ajudar."],
    cuida: ["Cada requisito das 10 vagas está marcado como tenho, em parte ou falta, com uma prova ao lado do que tenho.", "Nenhuma mensagem serviria para outra pessoa só trocando o nome."],
    fora: ["Pagar por vaga, por plataforma ou por currículo pronto."],
    decide: ["Com quantos requisitos atendidos você se candidata, e por quê?", "Qual lacuna que apareceu em várias vagas muda o seu estudo agora?"],
    entrega: ["Tabela das candidaturas e mensagens.", "Currículo da rodada.", "Lista de lacunas em ordem."],
    risco: "Guarde a tabela em lugar privado: ela tem nome de outras pessoas. Desconfie de vaga que pede pagamento ou foto de documento antes da entrevista."
  },
  "comunicacao/explicar": {
    tipo: "texto",
    cena: "Patrícia mostrou o projeto no almoço de domingo em Juiz de Fora, e a tia perguntou se aquilo era \"tipo um site\". Na segunda, falou do mesmo jeito para uma pessoa da área e ouviu que faltava o principal: por que ela fez assim. O projeto era o mesmo, e nenhuma das duas conversas funcionou.",
    quer: ["Como tia de Patrícia, quero saber para que serve antes de ouvir como funciona para acompanhar a conversa.", "Como pessoa da área, quero ouvir uma decisão e o motivo para avaliar como ela pensa."],
    cuida: ["A versão para a família não usa sigla nem nome de ferramenta.", "As três versões trazem o mesmo resultado, sem aumentar para impressionar."],
    fora: ["Slides elaborados."],
    decide: ["O que você tirou de cada versão, e o que ficou nas três?", "Que pergunta apareceu e mostrou uma falha na explicação, e não em quem ouvia?"],
    entrega: ["Roteiro de três linhas para cada público.", "Anotação do que cada pessoa repetiu.", "README ajustado."],
    risco: "Apague as gravações quando terminar, se foi isso que você combinou."
  },
  "produto/descoberta": {
    tipo: "texto",
    cena: "Um grupo da faculdade em Sorocaba passou o semestre fazendo um aplicativo para manicures marcarem horário. Na entrega, Cleide, manicure há 15 anos, contou que o caderno resolve bem. O que tira o sono dela é cobrar quem falta. Ninguém tinha perguntado.",
    quer: ["Como Cleide, quero contar a última vez em que o problema aconteceu para falar do que é real, e não opinar sobre uma ideia.", "Como quem vai decidir, quero ler problema, conta e recomendação em uma página para dizer sim ou não."],
    cuida: ["As perguntas tratam do que a pessoa já fez, e nenhuma pergunta se ela usaria a sua ideia.", "A conta de valor mostra de onde veio cada número e marca o que é estimativa."],
    fora: ["Protótipo ou código."],
    decide: ["Que ideia sua morreu depois das conversas?", "Quantas das cinco pessoas têm mesmo o problema, e isso basta para recomendar?"],
    entrega: ["Roteiro de perguntas.", "Anotações sem identificação.", "Recomendação de uma página."],
    risco: "Explique para que serve a conversa e peça permissão antes de gravar. Cidade, idade e local de trabalho juntos também podem identificar alguém.",
    comp: { pesquisaux: 1, produto: 1 }
  },
  "carreira/curriculo": {
    tipo: "texto",
    cena: "Denise vendeu roupas por seis anos em Manaus e estuda para o primeiro estágio em tecnologia. O currículo dela tem três páginas, começa pelos cursos e esconde na última linha a planilha de estoque que ela criou na loja.",
    decide: ["Que experiência fora da tecnologia ficou, e o que ela prova para esta vaga?", "O que você cortou, mesmo tendo orgulho?"]
  }
};
