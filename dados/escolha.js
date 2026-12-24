// "Experimente a área" e a comparação entre duas áreas.
// DESAFIOS: situações de trabalho curtas. A cena de cada uma está em js/experimente.js, com a mesma letra.
//   areas: quanto o desafio pesa em cada área. A soma por área é 4, conferida no teste.
//   depois: pergunta concreta para quem gostou. Cada resposta aproxima de uma ou duas áreas, a primeira com mais força.
// O que a pessoa quis repetir pesa muito mais que o acerto: quem nunca fez aquilo não tem de acertar.
window.DESAFIOS = [
  { id: "A", nome: "Qual destes é o ataque?", papel: "Você cuida da segurança de uma empresa", situacao: "São 10h30. O sistema separou cinco acontecimentos das últimas horas. Quatro têm explicação. Um não tem.", tarefa: "Toque no que você investigaria primeiro.",
    trabalho: "É assim que começa o dia de quem defende sistemas: muita coisa estranha, quase tudo inocente. O trabalho é achar a que não fecha e agir na ordem certa.",
    areas: { seg: 3, devops: 2, cloud: 2, infra: 1, dba: 1 },
    depois: ["Passou o susto. Qual parte você queria para você?", [["Descobrir quem foi e como entrou", ["seg"]], ["Fazer o sistema se recuperar sozinho da próxima vez", ["devops"]], ["Redesenhar os servidores para aguentar mais e custar menos", ["cloud"]], ["Garantir que nenhum dado se perdeu", ["dba"]]]] },
  { id: "B", nome: "Ache o que está errado", papel: "Você testa um site antes de ele ir ao ar", situacao: "Esta tela vai para milhares de pessoas hoje. Quem programou disse que está pronta. Não está: há três erros.", tarefa: "Toque nas partes que estão erradas e confira.",
    trabalho: "Quem testa lê a tela com desconfiança e pergunta \"e se?\". Depois conta o erro de um jeito que outra pessoa consiga repetir.",
    areas: { qa: 3, seg: 1, back: 1, full: 1, jogos: 1 },
    depois: ["O que você faria com os erros que achou?", [["Um teste que pega sozinho da próxima vez", ["qa"]], ["Consertar eu mesmo, no código", ["full", "back"]], ["Tentar enganar a loja por ali, com permissão, para mostrar o risco", ["seg"]]]] },
  { id: "G", nome: "Quem merece o prêmio?", papel: "Você analisa dados de uma rede de lojas", situacao: "A diretora vai premiar a loja com o melhor atendimento e quer o nome agora. Na lista por nota, a Norte está em primeiro.", tarefa: "Mexa no filtro, veja o que muda e escolha a loja.",
    trabalho: "Analisar dados é desconfiar do primeiro número. Uma nota alta com três avaliações pode ser sorte. O trabalho é perceber isso antes de a decisão ser tomada.",
    areas: { analise: 3, ciencia: 2, engdados: 2, dba: 2, produto: 1, ml: 1 },
    depois: ["O que você faria em seguida com esses números?", [["Mostrar a conclusão para quem decide", ["analise"]], ["Tentar prever a nota do mês que vem", ["ciencia", "ml"]], ["Fazer os dados chegarem certos, sozinhos, todo dia", ["engdados"]], ["Cuidar para ninguém perder nem mexer neles", ["dba"]]]] },
  { id: "L", nome: "Só cabem três", papel: "Você desenha a tela de um aplicativo de ônibus", situacao: "A pessoa está no ponto, na chuva, com uma mão só. Na tela do celular dela cabem três blocos.", tarefa: "Escolha os três, do mais importante para o menos.",
    trabalho: "Desenhar tela é escolher o que fica de fora. A pergunta não é \"o que é bonito?\", e sim \"o que esta pessoa precisa agora?\".",
    areas: { ux: 3, front: 2, mobile: 2, full: 1, jogos: 1 },
    depois: ["O que você queria fazer com essa tela?", [["Ver pessoas usando e descobrir onde travam", ["ux"]], ["Construir de verdade, no navegador", ["front", "full"]], ["Fazer virar aplicativo no celular", ["mobile"]]]] },
  { id: "R", nome: "Programe a entrega", papel: "Você dá as ordens a um robô de entrega", situacao: "O robô só faz o que você mandar, uma ordem por vez. Ele precisa chegar à caixa sem bater.", tarefa: "Monte a lista de ordens e rode. Pode errar e tentar de novo.",
    trabalho: "Programar é isto: dividir o caminho em ordens pequenas, rodar, ver onde quebrou e ajustar. Quem programa há anos também erra de primeira.",
    areas: { back: 3, front: 2, full: 2, mobile: 2, ia: 2, engdados: 2, jogos: 2, embarcados: 2, devops: 1, rpa: 1 },
    depois: ["Seu programa funcionou. Onde você queria ver o próximo?", [["Em um site que todo mundo abre", ["front", "full"]], ["No celular das pessoas", ["mobile"]], ["Em um jogo", ["jogos"]], ["Em um aparelho que se mexe ou mede algo", ["embarcados"]], ["Por trás de um sistema, fazendo tudo funcionar", ["back", "engdados"]]]] },
  { id: "S", nome: "Dez minutos para resolver", papel: "Você atende quem tem problema no computador", situacao: "Dona Lúcia liga nervosa: \"A internet do meu computador não funciona, e preciso enviar um documento em dez minutos!\"", tarefa: "Faça perguntas e diga qual é o problema. Quanto menos perguntas, melhor.",
    trabalho: "Dar suporte é eliminar hipóteses com calma, na ordem certa, enquanto alguém está nervoso do outro lado. Técnica e paciência contam igual.",
    areas: { infra: 3, embarcados: 2, qa: 1, devops: 1, cloud: 1, dba: 1, rpa: 1 },
    depois: ["O que deu mais satisfação?", [["Deixar a Dona Lúcia tranquila", ["infra"]], ["Achar a causa por eliminação", ["qa"]], ["Mexer em aparelho, fio e peça", ["embarcados"]], ["Pensar em como evitar isso em cem computadores", ["cloud", "devops"]]]] },
  { id: "M", nome: "Ensine a máquina", papel: "Você ensina um programa a separar mensagens", situacao: "O condomínio recebe mensagens o dia todo. O programa deve avisar na hora só o que é urgente. Ele decide pelas palavras que você escolher.", tarefa: "Escolha até três palavras. Quando estiver bom, teste com mensagens novas.",
    trabalho: "Ensinar máquinas é isto: funciona nos exemplos que você tem e escorrega nos novos. O trabalho é medir o erro com mensagens que ela nunca viu e melhorar.",
    areas: { ml: 3, ia: 2, ciencia: 2, rpa: 2 },
    depois: ["O que você faria com essa máquina?", [["Fazer ela conversar e responder dentro de um aplicativo", ["ia"]], ["Dar mais exemplos e medir o erro até ficar boa", ["ml", "ciencia"]], ["Ligar em outros sistemas para ninguém mais separar à mão", ["rpa"]]]] },
  { id: "P", nome: "O que fica de fora?", papel: "Você decide o que entra no aplicativo da cantina", situacao: "O objetivo é um só: acabar com a fila do recreio. O time tem 10 dias de trabalho, e a lista de ideias pede 21.", tarefa: "Escolha o que entra. O que não couber fica para depois.",
    trabalho: "Cuidar de um produto é dizer não para ideia boa. Cada escolha precisa responder ao objetivo, e alguém sempre vai reclamar.",
    areas: { produto: 3, analise: 1, ux: 1, cloud: 1 },
    depois: ["E na semana seguinte?", [["Conversar com alunos e escolher o próximo passo", ["produto"]], ["Medir se a fila diminuiu mesmo", ["analise"]], ["Redesenhar as telas que confundiram", ["ux"]]]] }
];

// Comparação: a mesma sexta à noite, vista por cada área.
window.CENA = "Sexta à noite, o aplicativo de entrega de comida para de aceitar pedidos.";
// cena: o que esta pessoa faz. chata: a parte de que ninguém fala. se: completa "Escolha X se". codigo: quanto se programa.
window.LADO = {
  front: { cena: "Vê que o botão de pagar não responde em alguns celulares e corrige a tela.", chata: "Fazer a mesma tela funcionar em aparelho velho e ouvir \"muda só um pouquinho\" muitas vezes.", se: "você quer ver na tela, na hora, o que acabou de fazer", codigo: "Muito" },
  back: { cena: "Acha no registro que o serviço de pagamento devolve erro e trata a falha.", chata: "Quase ninguém vê o que você fez, até o dia em que para.", se: "você prefere resolver o problema que ninguém vê", codigo: "Muito" },
  full: { cena: "Segue o pedido da tela até o banco e descobre em que ponto ele para.", chata: "O assunto é largo, e sempre há uma parte que você ainda não domina.", se: "você quer entender o sistema inteiro, e não só um lado", codigo: "Muito" },
  mobile: { cena: "Confere se só a versão nova do aplicativo quebrou e prepara a correção para a loja.", chata: "A loja pode demorar ou recusar, e o defeito fica no celular até a pessoa atualizar.", se: "você quer fazer algo que as pessoas carregam no bolso", codigo: "Muito" },
  analise: { cena: "Mostra quantos pedidos se perderam, em quais bairros e desde que horas.", chata: "Boa parte do tempo vai em arrumar dado bagunçado e refazer relatório.", se: "você gosta de transformar pergunta em resposta que alguém usa", codigo: "Pouco" },
  ciencia: { cena: "Estima quanto se perde até segunda e avisa o quanto essa conta pode errar.", chata: "Preparar dados toma mais tempo que criar o modelo, e nem todo modelo é usado.", se: "você gosta de matemática e não se incomoda com \"depende\"", codigo: "Médio" },
  ia: { cena: "Confere se o assistente de atendimento não está prometendo entrega que não vai acontecer.", chata: "O resultado varia, e a ferramenta que você aprendeu muda rápido.", se: "você gosta de programar e de experimentar o que ainda não tem manual", codigo: "Muito" },
  engdados: { cena: "Garante que os pedidos da hora da queda não sumam nem entrem duas vezes no relatório.", chata: "Quando funciona, ninguém nota. Quando falha, todos notam.", se: "você gosta de organizar e de deixar tudo rodando sozinho", codigo: "Muito" },
  ml: { cena: "Suspende a previsão do tempo de entrega, que ficou errada sem dados novos.", chata: "Há bem mais trabalho em volta do modelo do que no modelo.", se: "você quer matemática e engenharia no mesmo dia", codigo: "Muito" },
  devops: { cena: "Volta o sistema para a versão anterior e descobre por que o teste deixou o erro passar.", chata: "Existe plantão, e ele pode tocar de madrugada.", se: "você fica calmo quando tudo cai e odeia fazer a mesma coisa duas vezes", codigo: "Médio" },
  cloud: { cena: "Vê que o servidor chegou ao limite, aumenta a capacidade e calcula quanto isso custa.", chata: "Muitos painéis, muitas siglas e uma conta que sobe sem avisar.", se: "você gosta de montar peças e pesar custo e benefício", codigo: "Médio" },
  seg: { cena: "Verifica se foi defeito ou ataque, olhando de onde veio o excesso de acessos.", chata: "Muito alarme falso, muito relatório, e quem dá a notícia ruim é você.", se: "você desconfia de tudo e gosta de quebra-cabeça", codigo: "Médio" },
  infra: { cena: "Atende os restaurantes que ligam e confirma se o problema é do sistema ou da internet deles.", chata: "O mesmo problema muitas vezes, com gente nervosa do outro lado.", se: "você gosta de ajudar e de resolver na hora", codigo: "Pouco" },
  qa: { cena: "Repete o defeito passo a passo e escreve o teste que vai pegá-lo da próxima vez.", chata: "Repetir testes e avisar que ainda não está pronto, quando todos têm pressa.", se: "você percebe o detalhe que os outros deixam passar", codigo: "Médio" },
  ux: { cena: "Descobre que a mensagem de erro confundiu as pessoas e desenha uma que diz o que fazer.", chata: "Defender uma decisão para quem só queria mudar a cor.", se: "você observa como as pessoas fazem as coisas", codigo: "Quase nada" },
  produto: { cena: "Decide o que dizer aos clientes e o que sai da fila da semana para a correção entrar.", chata: "Muita reunião, e responsabilidade sem mandar em ninguém.", se: "você gosta de decidir, explicar e aguentar o \"não\"", codigo: "Quase nada" },
  dba: { cena: "Acha a consulta que travou o banco e libera os pedidos sem perder nenhum.", chata: "Manutenção fora do horário e pouca margem para erro.", se: "você é metódico e dorme melhor com uma cópia de segurança testada", codigo: "Médio" },
  rpa: { cena: "Cria o aviso automático para os restaurantes e devolve o dinheiro sem digitação.", chata: "O robô quebra quando alguém muda uma tela de lugar.", se: "você se irrita com tarefa repetida e quer resultado rápido", codigo: "Médio" },
  jogos: { cena: "Não é chamado. Na sexta dele, o problema é o pulo do personagem, que ainda não está bom.", chata: "Ajustar a mesma coisa cem vezes, em um mercado pequeno.", se: "você termina o que começa e joga prestando atenção em como foi feito", codigo: "Muito" },
  embarcados: { cena: "Investiga por que a impressora de pedidos do restaurante parou junto.", chata: "O defeito pode ser o código, o fio ou a peça, e achar leva tempo.", se: "você quer ver o seu código mexer em algo de verdade", codigo: "Muito" }
};
