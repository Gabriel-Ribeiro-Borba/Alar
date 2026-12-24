// Perguntas das etapas de etapas-areas.js. Mesmo formato de perguntas.js.
Object.assign(window.PERGUNTAS, {
  "logica": {
    explica: ["Como você explicaria a diferença entre uma condição e uma repetição para alguém que nunca programou?", ["Condição escolhe um caminho.", "Repetição faz a mesma coisa várias vezes.", "Repetição precisa de um jeito de parar."]],
    aplica: ["Um colega diz que o programa dele \"não funciona\". Que perguntas você faz antes de olhar o código?", ["O que deveria acontecer.", "O que aconteceu de fato, com a mensagem de erro.", "Com qual entrada, para repetir o problema."]]
  },
  "web": {
    explica: ["Por que se começa a desenhar pela tela do celular?", ["A tela pequena obriga a escolher o que importa.", "É mais fácil ampliar do que espremer.", "Boa parte dos acessos vem do celular."]],
    aplica: ["O site ficou perfeito no seu computador e quebrado no celular do cliente. O que você verifica?", ["Larguras fixas em pixels.", "A tag viewport.", "O teste em aparelho de verdade ou no modo de dispositivo do navegador."]]
  },
  "js": {
    explica: ["O que é uma promessa em JavaScript, em um exemplo do dia a dia?", ["É algo que ainda vai chegar, como um pedido de comida.", "Pode dar certo ou errado.", "O programa segue enquanto espera."]],
    aplica: ["Um botão envia o formulário duas vezes quando a pessoa clica rápido. Como resolver?", ["Desabilitar o botão durante o envio.", "Mostrar que está carregando.", "Proteger também no servidor."]]
  },
  "ts": {
    explica: ["O que o TypeScript resolve e o que ele não resolve?", ["Avisa de tipos errados antes de rodar.", "Ajuda o editor e quem lê.", "Não valida dados que chegam de fora em tempo de execução."]],
    aplica: ["Uma API mudou um campo de número para texto e a tela quebrou, mesmo com TypeScript. Por quê?", ["Os tipos somem quando o programa roda.", "O dado externo precisa ser validado na entrada.", "Vale um teste ou um validador."]]
  },
  "react": {
    explica: ["Quando um dado deve ficar em um componente e quando deve subir para o componente pai?", ["Fica onde só ele usa.", "Sobe quando dois componentes precisam.", "Dado que se calcula não precisa ser guardado."]],
    aplica: ["A tela fica lenta ao digitar em um campo de busca com mil itens. O que você investiga?", ["Quantos componentes redesenham a cada tecla, medindo antes.", "Lista grande pode mostrar só o que está visível.", "Dá para esperar a pessoa parar de digitar."]]
  },
  "front-prof": {
    explica: ["Por que acessibilidade ajuda também quem não tem deficiência?", ["Contraste ajuda no sol.", "Teclado ajuda quem tem pressa.", "Página bem marcada é mais fácil de testar e de achar."]],
    aplica: ["O site demora oito segundos no 4G. Por onde começa?", ["Medir antes de mexer.", "Imagens grandes demais.", "Código carregado sem necessidade no início."]]
  },
  "node": {
    explica: ["Por que o Node atende muita gente ao mesmo tempo com um processo só?", ["Ele não fica parado esperando disco ou rede.", "Volta para a tarefa quando a resposta chega.", "Conta pesada trava todo mundo."]],
    aplica: ["Sua API recebe mil pedidos por minuto de um mesmo endereço. O que você faz?", ["Limita os pedidos por origem.", "Registra e observa antes de bloquear.", "Protege primeiro as rotas mais caras."]]
  },
  "java": {
    explica: ["Para que serve uma interface em Java?", ["Diz o que a classe faz, sem dizer como.", "Permite trocar a implementação.", "Facilita testar."]],
    aplica: ["O sistema calcula juros com double e o total sai com centavos errados. O que houve?", ["Double não guarda decimais com exatidão.", "Dinheiro pede BigDecimal ou inteiro em centavos.", "Um teste com o valor exato pega isso."]]
  },
  "spring": {
    explica: ["O que é injeção de dependência, com um exemplo?", ["O objeto recebe pronto o que precisa.", "Fica fácil trocar por um falso no teste.", "O Spring monta isso para você."]],
    aplica: ["Uma consulta que era rápida ficou lenta depois que a tabela cresceu. O que você olha?", ["Quantas consultas a rota faz, por causa do problema N+1.", "Se há índice para o filtro.", "O plano de execução."]]
  },
  "algoritmos": {
    explica: ["O que muda entre uma solução O(n) e uma O(n²) na prática?", ["Com poucos itens, quase nada.", "Com cem mil, uma leva instantes e a outra pode travar.", "Medir vale mais que adivinhar."]],
    aplica: ["Na entrevista, você não sabe a solução. O que faz?", ["Repete o problema e pergunta os limites.", "Faz uma versão simples que funciona.", "Pensa em voz alta e melhora."]]
  },
  "arquitetura": {
    explica: ["Quando um monolito é melhor que microsserviços?", ["Time pequeno e produto novo.", "Menos peças para operar.", "Dá para separar depois, com motivo."]],
    aplica: ["O sistema precisa aguentar dez vezes mais acessos na Black Friday. O que você faz primeiro?", ["Mede onde está o gargalo hoje.", "Põe em cache o que se repete.", "Testa a carga antes do dia."]]
  },
  "rnative": {
    explica: ["O que muda ao programar para celular em vez de navegador?", ["Tela pequena e toque.", "Internet que cai e bateria.", "Permissões e loja no caminho."]],
    aplica: ["Usuários dizem que o app gasta muita bateria. O que você verifica?", ["Localização e buscas em segundo plano.", "Frequência das atualizações.", "Medição no aparelho antes e depois."]]
  },
  "android": {
    explica: ["Por que o Android pode encerrar seu app a qualquer momento?", ["Para liberar memória e poupar bateria.", "O app precisa guardar o estado.", "Ao voltar, a pessoa espera continuar de onde parou."]],
    aplica: ["O app funciona no seu celular e trava em um aparelho antigo. Como investiga?", ["Lê o erro no relatório ou no Logcat.", "Testa em emulador com a mesma versão.", "Verifica memória e recursos novos demais."]]
  },
  "loja": {
    explica: ["O que precisa existir antes de publicar um aplicativo?", ["Política de privacidade verdadeira.", "Teste com pessoas.", "Página que explica o que o app faz."]],
    aplica: ["A primeira avaliação é uma estrela: \"não abre\". O que você faz?", ["Responde com educação e pede o modelo.", "Procura o erro nos relatórios.", "Corrige, publica e avisa."]]
  },
  "planilhas": {
    explica: ["Qual a diferença entre uma tabela boa para digitar e uma boa para analisar?", ["Uma linha por registro.", "Uma informação por coluna.", "Sem célula mesclada nem total no meio."]],
    aplica: ["O gerente diz que o número do painel não bate com o do sistema. O que você faz?", ["Confere período e filtros.", "Refaz a conta com poucos registros.", "Documenta a regra combinada."]]
  },
  "estatistica": {
    explica: ["Por que correlação não prova causa?", ["Pode haver um terceiro fator.", "Pode ser coincidência.", "Para causa, é preciso comparar grupos parecidos."]],
    aplica: ["A página nova vendeu 5% mais em dois dias. A empresa quer trocar tudo. O que você diz?", ["Dois dias é pouco e varia muito.", "É preciso saber quantas pessoas viram cada versão.", "Vale combinar antes quanto tempo medir."]]
  },
  "historias": {
    explica: ["O que deve estar no título de um gráfico?", ["A conclusão, e não só o nome dos eixos.", "Uma frase curta.", "Algo que o próprio gráfico comprove."]],
    aplica: ["O diretor pede um gráfico de pizza com 12 fatias. O que você propõe?", ["Barras em ordem, que se comparam melhor.", "Juntar as pequenas em Outros.", "Mostrar as duas versões e deixar comparar."]]
  },
  "pipelines": {
    explica: ["O que significa um pipeline ser idempotente?", ["Rodar duas vezes dá o mesmo resultado.", "Não duplica registros.", "Dá para repetir sem medo depois de uma falha."]],
    aplica: ["O relatório das 8h saiu com metade das vendas. Como você descobre a causa?", ["Verifica se todas as etapas rodaram.", "Compara a contagem na origem e no destino.", "Reprocessa o dia e cria um teste de volume."]]
  },
  "spark": {
    explica: ["Por que mover dados entre máquinas é a parte cara?", ["A rede é mais lenta que a memória.", "Agrupar e juntar exigem essa troca.", "Filtrar antes reduz o que viaja."]],
    aplica: ["Um processo que levava dez minutos passou a levar três horas. O que você olha?", ["O volume que entrou.", "Uma chave concentrando quase tudo.", "O plano e a etapa que demora."]]
  },
  "mlops": {
    explica: ["Por que um modelo piora sem ninguém mexer nele?", ["O mundo muda e os dados mudam junto.", "Ele aprendeu com um retrato antigo.", "Por isso se mede depois de publicar."]],
    aplica: ["O modelo novo é melhor no teste. Como colocar no ar sem susto?", ["Primeiro para uma parte pequena dos casos.", "Compara com o antigo em uso real.", "Mantém a volta pronta."]]
  },
  "linux": {
    explica: ["O que são permissões no Linux e por que não usar 777?", ["Dizem quem lê, escreve e executa.", "777 libera tudo para todos.", "Dê só o necessário."]],
    aplica: ["O disco do servidor encheu e o site caiu. O que você faz?", ["Descobre o que ocupa espaço.", "Libera com cuidado, geralmente em registros antigos.", "Cria rotação e aviso."]]
  },
  "redes-comp": {
    explica: ["Para que serve o DNS?", ["Traduz nome em endereço IP.", "Guarda a resposta por um tempo.", "Se falha, o site parece fora do ar."]],
    aplica: ["A internet funciona, mas só um site não abre no escritório. Como você investiga?", ["Testa em outra rede.", "Compara o que o DNS responde.", "Verifica bloqueio e rota até o servidor."]]
  },
  "k8s": {
    explica: ["O que o Kubernetes faz que o Docker sozinho não faz?", ["Mantém a quantidade de cópias pedida.", "Distribui entre máquinas.", "Troca versões aos poucos."]],
    aplica: ["Um pod fica reiniciando sem parar. O que você olha?", ["Os registros da execução anterior.", "Os eventos do pod.", "Limite de memória e verificação de saúde."]]
  },
  "iac": {
    explica: ["Por que guardar a infraestrutura em código?", ["Repete igual em qualquer ambiente.", "Dá para revisar antes.", "Mostra quem mudou o quê."]],
    aplica: ["Alguém mudou uma regra direto no painel. O que acontece no próximo deploy?", ["O código e a realidade ficam diferentes.", "A ferramenta mostra e pode desfazer.", "Decida e traga a mudança para o código."]]
  },
  "observ": {
    explica: ["Qual a diferença entre métrica, registro e rastro?", ["Métrica mostra que algo mudou.", "Registro conta o que houve.", "Rastro mostra o caminho de um pedido."]],
    aplica: ["O time recebe 200 avisos por dia e ignora todos. O que você muda?", ["Avisa só o que exige ação.", "Junta os repetidos.", "Liga cada aviso a um passo a passo."]]
  },
  "cloud-prof": {
    explica: ["O que quer dizer responsabilidade compartilhada na nuvem?", ["O provedor cuida da infraestrutura.", "Você cuida de dados, acessos e configuração.", "Muda conforme o serviço."]],
    aplica: ["A conta da nuvem triplicou no mês. O que você faz?", ["Vê o custo por serviço e por dia.", "Procura recurso esquecido e tráfego.", "Põe limite e aviso."]]
  },
  "seg-base": {
    explica: ["O que são confidencialidade, integridade e disponibilidade?", ["Só quem pode, vê.", "Ninguém altera sem permissão.", "Está no ar quando se precisa."]],
    aplica: ["Um colega clicou em um link falso e digitou a senha. Qual a ordem das ações?", ["Trocar a senha e encerrar as sessões.", "Avisar a segurança sem punir.", "Ver o que foi acessado e quem mais recebeu."]]
  },
  "soc": {
    explica: ["O que é um falso positivo e por que ele custa caro?", ["Alerta sem ataque.", "Gasta tempo e cansa a equipe.", "Faz o alerta verdadeiro passar."]],
    aplica: ["Chegam 50 logins com erro e um com sucesso, de outro país. O que você faz?", ["Trata como possível invasão.", "Encerra a sessão e fala com o usuário.", "Procura o que foi feito depois do acesso."]]
  },
  "pentest": {
    explica: ["O que separa um teste de invasão de um crime?", ["Autorização por escrito.", "Alvo e limite combinados.", "Relato responsável do que foi achado."]],
    aplica: ["Você acha uma falha no site de uma empresa sem querer. O que faz?", ["Para na hora e não explora.", "Procura o canal de segurança da empresa.", "Conta em particular e guarda o registro."]]
  },
  "qa-base": {
    explica: ["O que torna um relato de erro bom?", ["Passos que repetem o problema.", "O que era esperado e o que veio.", "Ambiente e gravidade."]],
    aplica: ["O prazo acaba hoje e só dá para testar metade. O que você faz?", ["Escolhe pelo risco para o usuário e o negócio.", "Avisa o que ficou de fora.", "Registra para testar depois."]]
  },
  "qa-auto": {
    explica: ["O que vale a pena automatizar e o que não vale?", ["O que se repete muito e é estável.", "O que tem alto risco.", "Tela que muda toda semana, não."]],
    aplica: ["A suíte leva 50 minutos e ninguém espera. O que você propõe?", ["Mover testes da tela para a API.", "Rodar em paralelo.", "Separar os essenciais dos demais."]]
  },
  "ux-base": {
    explica: ["Por que perguntar \"você usaria isso?\" não funciona?", ["As pessoas querem agradar.", "O futuro é difícil de prever.", "Vale perguntar o que elas já fizeram."]],
    aplica: ["O chefe quer botão maior porque \"ninguém clica\". O que você faz antes?", ["Procura saber onde as pessoas param.", "Testa com algumas.", "Vê se elas entendem o que o botão faz."]]
  },
  "figma": {
    explica: ["O que é um componente e por que ele economiza tempo?", ["É uma peça que se repete.", "Muda em um lugar e atualiza em todos.", "Evita diferença entre telas."]],
    aplica: ["O dev diz que a sua tela é impossível de fazer no prazo. O que você faz?", ["Pergunta o que custa mais.", "Procura uma versão que resolva o mesmo problema.", "Decidem juntos o que fica para depois."]]
  },
  "ux-port": {
    explica: ["O que um recrutador procura em um estudo de caso?", ["O problema, logo no começo.", "As suas decisões, com motivo.", "O resultado ou o que você aprendeu."]],
    aplica: ["Na entrevista, perguntam: \"o que você faria diferente?\". Como responder bem?", ["Traz um erro real.", "Diz como percebeu.", "Mostra o que mudou no projeto seguinte."]]
  },
  "agil": {
    explica: ["Por que entregar em partes pequenas reduz o risco?", ["O retorno chega cedo.", "O erro custa menos.", "Dá para mudar o plano."]],
    aplica: ["O time sempre entrega metade do combinado. O que você investiga?", ["Tarefas grandes demais.", "Interrupções e espera por outros.", "O que é combinar menos e terminar."]]
  },
  "produto-base": {
    explica: ["Qual a diferença entre resultado e entrega?", ["Entrega é o que foi feito.", "Resultado é o que mudou para o usuário ou o negócio.", "Dá para entregar muito e não mudar nada."]],
    aplica: ["O maior cliente pede uma função que só serve a ele. O que você faz?", ["Entende o problema por trás.", "Vê quantos outros têm o mesmo problema.", "Decide com custo e explica o motivo."]]
  },
  "godot": {
    explica: ["Por que testar a diversão antes da arte?", ["Arte custa tempo e esconde problema.", "Regra ruim não melhora com imagem bonita.", "Mudar quadrado é barato."]],
    aplica: ["Os jogadores desistem na primeira fase. O que você observa?", ["Onde exatamente param.", "Se entenderam o objetivo.", "Se o erro parece justo."]]
  },
  "unity": {
    explica: ["O que é o ciclo de atualização de um jogo?", ["O jogo recalcula tudo várias vezes por segundo.", "Movimento precisa considerar o tempo entre quadros.", "Código pesado ali derruba o desempenho."]],
    aplica: ["O jogo trava quando aparecem muitos inimigos. O que você faz?", ["Mede antes de mexer.", "Reaproveita objetos em vez de criar e destruir.", "Reduz cálculo por quadro."]]
  },
  "jogo-pub": {
    explica: ["Como cortar escopo sem estragar o jogo?", ["Guarda o que dá graça.", "Corta o que ninguém notaria.", "Termina antes de aumentar."]],
    aplica: ["Dez jogadores pedem coisas diferentes. Como você decide?", ["Procura o problema comum por trás.", "Observa o que eles fazem, além do que dizem.", "Escolhe o que combina com a ideia do jogo."]]
  },
  "c": {
    explica: ["O que é um ponteiro, sem jargão?", ["É uma variável que guarda um endereço.", "Permite mexer no dado original.", "Endereço errado causa falha grave."]],
    aplica: ["O aparelho reinicia sozinho a cada poucas horas. O que você suspeita?", ["Memória que vaza ou estoura.", "Um laço que trava.", "Alimentação elétrica."]]
  },
  "arduino": {
    explica: ["Por que um LED precisa de resistor?", ["Limita a corrente.", "Sem ele, o LED ou a placa podem queimar.", "O valor sai de uma conta simples."]],
    aplica: ["O sensor lê valores malucos de vez em quando. O que você faz?", ["Faz média de várias leituras.", "Verifica fio e alimentação.", "Descarta valor impossível."]]
  },
  "esp32": {
    explica: ["Por que um aparelho conectado precisa funcionar sem internet?", ["A rede cai.", "O dado se perde.", "A função principal não pode depender dela."]],
    aplica: ["Mil aparelhos vendidos têm uma falha de segurança. O que precisava existir antes?", ["Atualização remota segura.", "Senha única por aparelho.", "Um jeito de saber a versão de cada um."]]
  },
  "hardware": {
    explica: ["Por que fazer perguntas antes de abrir o computador?", ["A história mostra quando começou.", "Muitas falhas são de programa.", "Evita piorar."]],
    aplica: ["O computador não liga. Qual a sua ordem?", ["Tomada, cabo e fonte.", "Sinais, luzes e sons.", "Testar com o mínimo de peças."]]
  },
  "suporte": {
    explica: ["O que um bom registro de chamado precisa ter?", ["O que a pessoa tentava fazer.", "O que foi testado.", "Como foi resolvido."]],
    aplica: ["O diretor não consegue entrar e tem reunião em cinco minutos. O que você faz?", ["Confirma a identidade, mesmo com pressa.", "Dá uma saída provisória.", "Volta depois para a causa."]]
  },
  "dominio": {
    explica: ["Por que dar permissão a um grupo, e não a cada pessoa?", ["A pessoa muda de setor, e basta trocar o grupo.", "Fica fácil ver quem acessa o quê.", "Evita acesso esquecido de quem já saiu."]],
    aplica: ["Um computador novo não entra na rede da empresa. Qual a sua ordem?", ["Vê se ele recebeu um endereço.", "Vê se ele encontra o servidor pelo nome.", "Confere data, hora e a conta usada para entrar."]]
  },
  "dba": {
    explica: ["Por que não criar índice em todas as colunas?", ["Cada índice deixa a gravação mais lenta.", "Ocupa espaço.", "Só ajuda se a consulta usar."]],
    aplica: ["O sistema ficou lento de repente às 10h. O que você olha?", ["Consultas em execução e bloqueios.", "O que mudou desde ontem.", "O plano da consulta mais pesada."]]
  },
  "automacao": {
    explica: ["Que tarefa não vale a pena automatizar?", ["A que muda toda hora.", "A que se faz uma vez por ano.", "A que precisa de julgamento em cada caso."]],
    aplica: ["A automação enviou o mesmo e-mail 300 vezes. O que faltou?", ["Um registro do que já foi enviado.", "Um limite.", "Teste com poucos casos."]]
  },
  "rpa": {
    explica: ["Quando preferir uma API a um robô de tela?", ["Sempre que ela existir.", "Tela muda e quebra o robô.", "API é mais rápida e estável."]],
    aplica: ["O robô parou porque o site mudou um botão de lugar. Como evitar da próxima vez?", ["Localizar pelo texto ou papel, e não pela posição.", "Avisar na primeira falha.", "Testar todo dia com um caso."]]
  },
  "chegada": {
    explica: ["Conte seu projeto em até um minuto. Qual problema, o que você fez e o que mudou?", ["O problema vem primeiro.", "Aparece uma decisão sua.", "Termina com um resultado verdadeiro."]],
    aplica: ["Perguntam sobre uma tecnologia que você não conhece. Como responde?", ["Diz que não usou.", "Liga a algo parecido que já fez.", "Mostra como aprenderia."]]
  },
});
