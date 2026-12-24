// Perguntas para treinar entrevista de estágio e júnior. Todas pedem escolha, comparação ou investigação, e nenhuma repete dados/perguntas*.js.
// comp: 2 perguntas por competência, [pergunta, [pontos que uma boa resposta traz]]. area: 3 situações de trabalho por área.
// pessoal: [pergunta, [o que a pessoa quer descobrir, como estruturar a partir de um fato real]]. empresa: [pergunta que o candidato faz, o que a resposta revela].
// Os pontos são um roteiro para conferir a própria resposta. Não são um gabarito, nem garantem aprovação.
window.ENTREVISTAS = {
comp: {
// ---- base ----
logica: [
  ["Você precisa achar o maior valor de uma lista sem usar uma função pronta. Como faz, e o que acontece se todos os números forem negativos?", [
    "Guarda o primeiro item como maior e compara com os seguintes.",
    "Explica por que começar com zero dá errado quando tudo é negativo.",
    "Diz o que fazer com a lista vazia."]],
  ["Um caixa dá desconto de 10% acima de R$ 100 e de 20% acima de R$ 200, mas toda compra grande recebe só 10%. Onde você procura o erro?", [
    "Suspeita da ordem das condições: a de 100 é testada antes e já captura a de 200.",
    "Testa valores nos limites, como 100, 101, 200 e 201.",
    "Corrige a ordem ou escreve os dois lados de cada faixa.",
    "Pergunta o que vale para exatamente 100 e 200."]]],
python: [
  ["Um programa precisa ler um arquivo de 5 GB em um computador com 4 GB de memória. O que muda no seu código em Python?", [
    "Lê linha por linha ou em blocos, sem carregar tudo.",
    "Guarda só o resultado parcial, como somas e contagens.",
    "Testa primeiro com uma amostra pequena.",
    "Lembra que ordenar ou agrupar tudo pode pedir um banco de dados."]],
  ["Uma função recebe uma lista vazia como valor padrão, e os itens de uma chamada aparecem na outra. O que está acontecendo?", [
    "O valor padrão é criado uma vez só, quando a função é definida.",
    "Todas as chamadas usam a mesma lista.",
    "Troca o padrão por None e cria a lista dentro da função.",
    "Escreve um teste com duas chamadas seguidas."]]],
codigo: [
  ["Você recebe uma função de 200 linhas que funciona, mas ninguém quer mexer nela. Reescreve do zero ou melhora aos poucos?", [
    "Primeiro entende o que ela faz e quem a usa.",
    "Cria testes do comportamento atual antes de mudar.",
    "Separa em partes pequenas, uma mudança por vez.",
    "Explica quando reescrever valeria a pena."]],
  ["Duas funções têm dez linhas quase iguais. Você junta as duas? O que pesa na decisão?", [
    "Pergunta se elas mudam pelo mesmo motivo ou se a semelhança é coincidência.",
    "Junta quando a regra é a mesma, para corrigir em um lugar só.",
    "Evita uma função única cheia de opções para atender a casos diferentes."]]],
testes: [
  ["Um teste passa no seu computador e falha de vez em quando no servidor. Como você investiga?", [
    "Lê a mensagem e vê se a falha se repete sempre no mesmo ponto.",
    "Suspeita de data, fuso, ordem dos testes, rede ou tempo de espera.",
    "Roda o teste sozinho e depois junto com os outros.",
    "Corrige a causa, em vez de só mandar rodar de novo."]],
  ["Você tem um dia para testar uma função que calcula frete. Quais casos escolhe primeiro?", [
    "O caso comum, que a maioria das pessoas usa.",
    "Os limites, como o peso exato em que o preço muda.",
    "Entradas inválidas, como CEP vazio e peso negativo.",
    "Explica por que cobertura de 100% não garante que o cálculo está certo."]]],
git: [
  ["Você e um colega mudaram a mesma linha, e o Git avisou que há conflito. Como resolve?", [
    "Lê as duas versões e entende a intenção de cada uma.",
    "Fala com o colega quando não está claro qual deve ficar.",
    "Monta a versão final, tira as marcas do conflito e roda os testes.",
    "Evita apagar o trabalho do outro só para o aviso sumir."]],
  ["Um commit que já está no ramo principal quebrou o sistema. Você usa revert ou reset? Por quê?", [
    "Usa revert, que cria um commit novo desfazendo a mudança.",
    "Explica que reset reescreve a história e atrapalha quem já baixou o ramo.",
    "Avisa o time e confere se o sistema voltou.",
    "Investiga a causa depois de o serviço estar de pé."]]],
terminal: [
  ["Você digita um comando que acabou de instalar, e o terminal responde que ele não existe. O que verifica?", [
    "Confere se o nome está certo e se a instalação terminou sem erro.",
    "Olha se a pasta do programa está no PATH.",
    "Abre um terminal novo, porque o antigo pode ter a configuração velha.",
    "Procura onde o programa foi instalado."]],
  ["Você precisa renomear 500 arquivos. Faz à mão, escreve um comando ou um script? Como evita um desastre?", [
    "Escolhe comando ou script, porque à mão demora e gera erro.",
    "Mostra antes a lista do que seria renomeado, sem mudar nada.",
    "Trabalha em uma cópia ou garante um jeito de voltar.",
    "Pensa em nomes repetidos e em nomes com espaço."]]],
algoritmos: [
  ["Você precisa saber, milhares de vezes, se um CPF está em uma lista de um milhão. Usa lista ou conjunto? Por quê?", [
    "Escolhe o conjunto, que acha o item quase direto.",
    "Explica que a lista pode ser percorrida inteira a cada busca.",
    "Lembra que o conjunto gasta mais memória e não serve para guardar repetidos.",
    "Reconhece que, para uma única busca, montar o conjunto não compensa."]],
  ["Você tem uma lista já ordenada e precisa achar um nome. Compare a busca do começo ao fim com a busca binária.", [
    "A binária corta a lista pela metade a cada passo.",
    "Dá uma noção de tamanho: um milhão de itens pede cerca de 20 passos.",
    "A binária só funciona se a lista estiver ordenada.",
    "Em lista pequena, a diferença quase não aparece."]]],
iacodigo: [
  ["O assistente de IA sugeriu uma biblioteca que você nunca viu. O que você faz antes de instalar?", [
    "Confere se ela existe mesmo e se o nome está certo.",
    "Olha quem mantém, a última atualização e a licença.",
    "Pergunta se o projeto já tem algo que resolve.",
    "Lê a documentação e testa em um exemplo pequeno."]],
  ["Que tarefa você entrega para um agente de código e qual prefere fazer você? Dê um exemplo de cada.", [
    "Entrega tarefa clara, pequena e fácil de conferir.",
    "Fica com a decisão que depende de contexto que o agente não tem.",
    "Assume que o resultado é seu, mesmo escrito pela IA.",
    "Cita um caso real em que corrigiu ou recusou uma sugestão."]]],
comunicar: [
  ["Você vai atrasar uma entrega em dois dias. Avisa quando e o que escreve?", [
    "Avisa assim que percebe, sem esperar o prazo vencer.",
    "Diz o que está pronto, o que falta e a nova data.",
    "Oferece uma opção, como entregar uma parte antes.",
    "Explica o motivo em uma frase, sem culpar ninguém."]],
  ["O mesmo problema técnico precisa ser contado para o time e para a diretoria. O que muda entre as duas mensagens?", [
    "Para a diretoria: efeito nos clientes, situação atual e próximo passo.",
    "Para o time: causa, registros e o que já foi tentado.",
    "As duas trazem os mesmos fatos.",
    "Troca siglas por palavras comuns quando a pessoa não é da área."]]],
time: [
  ["Um colega não entregou a parte dele, e a sua depende dela. O que você faz?", [
    "Conversa direto com ele antes de levar a outra pessoa.",
    "Pergunta o que está travando e se pode ajudar.",
    "Adianta o que não depende da parte dele.",
    "Avisa o time cedo se o prazo estiver em risco."]],
  ["Compare um quadro de fluxo contínuo com um trabalho em ciclos de duas semanas. Qual você usaria em uma equipe de suporte?", [
    "Suporte recebe pedidos que não dá para prever, então o fluxo contínuo costuma servir melhor.",
    "Ciclos ajudam quando dá para planejar e mostrar uma parte pronta.",
    "Limita quantas tarefas ficam abertas ao mesmo tempo.",
    "Aceita ajustar o formato depois de testar com o time."]]],
ingles: [
  ["Você recebeu um erro em inglês que não entende. Traduz a página inteira ou faz outra coisa?", [
    "Lê a mensagem e procura as palavras que se repetem em erros.",
    "Busca a mensagem exata, sem os nomes do seu projeto.",
    "Vai primeiro à documentação oficial da versão que usa.",
    "Usa tradução como apoio e confere os termos técnicos."]],
  ["Uma reunião será em inglês, e você entende melhor lendo do que ouvindo. Como se prepara?", [
    "Pede a pauta antes e separa o vocabulário do assunto.",
    "Escreve em frases curtas o que precisa dizer.",
    "Pede para repetir ou confirma por escrito o que ficou combinado.",
    "Diz o nível real, sem exagerar nem se diminuir."]]],
carreira: [
  ["Você tem três projetos e só dez minutos de entrevista. Qual mostra e por quê?", [
    "Escolhe o que mais parece com o trabalho da vaga.",
    "Prefere um projeto que consegue explicar inteiro.",
    "Mostra uma decisão, um erro e o que mudou depois.",
    "Diz o que foi feito por você e o que veio pronto."]],
  ["A vaga pede cinco requisitos, e você tem três. Como trata os outros dois na candidatura?", [
    "Diz com clareza quais ainda não tem.",
    "Mostra algo próximo que já fez e o que falta aprender.",
    "Não coloca no currículo algo que só viu em uma aula.",
    "Separa o que a vaga exige do que ela chama de diferencial."]]],
// ---- software ----
html: [
  ["Um botão foi feito com uma div clicável. O que você perde em relação a usar a tag button?", [
    "O teclado: button recebe foco e responde a Enter e espaço.",
    "O leitor de tela, que anuncia que aquilo é um botão.",
    "O comportamento pronto, como enviar o formulário e ficar desativado.",
    "O estilo continua livre, então a aparência não é motivo para usar div."]],
  ["Você vai montar uma galeria de produtos. Usa flexbox ou grid? O que pesa na escolha?", [
    "Grid quando precisa alinhar linhas e colunas ao mesmo tempo.",
    "Flexbox quando os itens seguem uma direção só, como um menu.",
    "Os dois podem conviver: grid na página e flexbox dentro do cartão.",
    "Testa com nome longo, imagem ausente e tela estreita."]]],
js: [
  ["Uma busca dispara um pedido a cada letra, e às vezes aparece o resultado da palavra antiga. O que está acontecendo?", [
    "As respostas chegam fora de ordem, e a mais lenta apaga a mais nova.",
    "Espera uma pausa curta na digitação antes de buscar.",
    "Cancela o pedido anterior ou ignora a resposta velha.",
    "Mostra carregamento e trata a falha de rede."]],
  ["O fetch recebeu um erro 404 e o código seguiu como se estivesse tudo certo. Por quê?", [
    "O fetch só rejeita quando a rede falha, e não por causa do status.",
    "Confere response.ok antes de ler os dados.",
    "Lança um erro claro e mostra uma mensagem para a pessoa.",
    "Testa com 404, 500 e sem internet."]]],
ts: [
  ["O compilador reclama de um tipo, e um colega sugere usar any. O que você faz?", [
    "Lê o erro, porque ele pode apontar um problema real.",
    "Explica que any desliga a conferência dali em diante.",
    "Usa unknown e confere o valor quando o tipo é mesmo desconhecido.",
    "Se precisar de any por um tempo, deixa registrado e pequeno."]],
  ["Um pedido pode estar carregando, com erro ou pronto. Compare três campos opcionais com uma união de tipos.", [
    "Campos opcionais permitem combinações impossíveis, como erro e dados juntos.",
    "A união descreve cada situação com os campos que ela tem.",
    "O compilador avisa quando uma situação não foi tratada."]]],
react: [
  ["Um componente faz pedidos à API sem parar assim que abre. Onde você procura?", [
    "Olha o useEffect e a lista de dependências.",
    "Procura um estado que muda dentro do efeito e o faz rodar de novo.",
    "Suspeita de objeto ou função criados a cada desenho da tela.",
    "Confirma a correção na aba de rede do navegador."]],
  ["Em uma lista que pode ser reordenada, você usa como key a posição ou o id do item? O que dá errado na outra opção?", [
    "Usa o id, que acompanha o item quando ele muda de lugar.",
    "Com a posição, o React pode misturar o estado de um item com o de outro.",
    "Dá um exemplo, como o texto digitado aparecer na linha errada.",
    "A posição só serve em lista que nunca muda."]]],
webqual: [
  ["Uma ferramenta automática deu nota 100 em acessibilidade. A página está acessível?", [
    "Não dá para afirmar: a ferramenta encontra só parte dos problemas.",
    "Testa usando só o teclado e vê se o foco aparece.",
    "Testa com um leitor de tela em uma tarefa real.",
    "Confere se os textos das imagens fazem sentido."]],
  ["A página pula enquanto carrega, e as pessoas clicam no lugar errado. O que você procura?", [
    "Imagens e anúncios sem espaço reservado.",
    "Fonte que troca depois e muda o tamanho do texto.",
    "Conteúdo inserido no topo depois que a página abriu.",
    "Mede antes e depois, de preferência em um celular simples."]]],
apis: [
  ["A lista de pedidos da sua API vai chegar a um milhão de registros. O que você muda na rota?", [
    "Devolve em páginas, com um limite máximo por pedido.",
    "Compara página por número com página por cursor.",
    "Permite filtrar e ordenar por campos com índice.",
    "Combina a mudança com quem já usa a rota."]],
  ["Para mudar só o telefone de um cliente, você usa PUT ou PATCH? E se o pedido chegar duas vezes?", [
    "PATCH muda uma parte, e PUT troca o registro inteiro.",
    "Explica o risco de PUT apagar campos que não foram enviados.",
    "Definir o mesmo telefone duas vezes deixa o mesmo resultado.",
    "Valida o formato e devolve um erro que ajude a corrigir."]]],
node: [
  ["Uma rota gera um relatório pesado e, enquanto isso, todas as outras ficam lentas. Por que, e o que você faz?", [
    "O cálculo ocupa a linha principal, que atende todo mundo.",
    "Tira o trabalho do pedido: fila, processo separado ou worker.",
    "Responde logo e avisa quando o relatório estiver pronto.",
    "Mede para confirmar que é cálculo, e não espera do banco."]],
  ["O servidor Node cai quando uma promessa falha sem tratamento. Você reinicia sozinho ou trata o erro? Explique.", [
    "Faz os dois: trata o erro na rota e tem reinício automático.",
    "Centraliza o tratamento para devolver uma resposta coerente.",
    "Registra o erro com contexto, sem senha nem dado pessoal.",
    "Não esconde a falha com um catch vazio."]]],
java: [
  ["Dois objetos Cliente têm o mesmo CPF, mas o HashSet guarda os dois. O que você verifica?", [
    "Se a classe define equals usando o CPF.",
    "Se hashCode foi definido junto e usa o mesmo campo.",
    "Sem isso, o Java compara se é o mesmo objeto na memória.",
    "Lembra que mudar o CPF depois de guardar causa outro erro."]],
  ["Funcionário CLT e PJ têm cálculos diferentes de pagamento. Você usa herança, interface ou um if? Compare.", [
    "O if serve enquanto são dois casos simples e estáveis.",
    "A interface separa cada cálculo e facilita criar um novo.",
    "A herança amarra as classes, então pede cuidado.",
    "Escolhe pela chance de mudar, e não para parecer sofisticado."]]],
spring: [
  ["Listar 100 pedidos gerou 101 consultas ao banco. O que aconteceu e como você resolve?", [
    "É o problema N+1: uma consulta para a lista e uma para cada item.",
    "Liga o registro de SQL para confirmar.",
    "Busca os dados juntos, com join fetch ou uma consulta própria.",
    "Cria um teste ou alerta para o problema não voltar."]],
  ["Sua API devolve direto a entidade do banco. Que problemas isso pode trazer, e o que você usaria no lugar?", [
    "Pode expor campo que não deveria sair, como senha ou documento.",
    "Uma mudança na tabela quebra quem usa a API.",
    "Usa um objeto próprio de resposta, com só o necessário.",
    "Reconhece o custo: mais classes e uma conversão."]]],
arquitetura: [
  ["O cadastro precisa mandar um e-mail de boas-vindas. Você envia na hora ou coloca em uma fila? O que ganha e o que perde?", [
    "Na hora é mais simples, mas a lentidão do e-mail atrasa o cadastro.",
    "A fila separa os dois e permite tentar de novo.",
    "A fila traz mais uma peça para manter e vigiar.",
    "Pensa no e-mail repetido e no e-mail que nunca sai."]],
  ["O time quer trocar de banco de dados porque o novo é mais moderno. Como você ajuda a decidir?", [
    "Pergunta qual problema o banco atual causa, com números.",
    "Compara o custo da migração com o ganho esperado.",
    "Testa com um caso real pequeno antes de decidir.",
    "Registra a decisão, as alternativas e quando rever."]]],
mobile: [
  ["A pessoa preenche um formulário no metrô e a internet cai na hora de enviar. O que o app deve fazer?", [
    "Guarda os dados no aparelho antes de tentar enviar.",
    "Mostra que está pendente, sem fingir que foi enviado.",
    "Tenta de novo quando a conexão volta.",
    "Evita o envio em dobro com um identificador por pedido."]],
  ["Para um app simples de agendamento, você escolheria React Native ou nativo? O que mudaria a sua resposta?", [
    "React Native atende Android e iOS com boa parte do mesmo código.",
    "Nativo pesa mais quando há uso intenso de recursos do aparelho.",
    "Considera o que o time já sabe e quem vai manter.",
    "Diz o que testaria antes de decidir."]]],
android: [
  ["A pessoa gira o celular e o texto digitado some. Por quê, e como corrige?", [
    "A tela é recriada na rotação, e o estado guardado nela se perde.",
    "Guarda o estado em um ViewModel ou no estado salvo.",
    "Explica que o estado salvo também ajuda quando o sistema encerra o app.",
    "Testa rotação, troca de tema e volta do segundo plano."]],
  ["O app pede acesso à localização logo na abertura, e quase todos negam. O que você muda?", [
    "Pede só quando a pessoa usa a função que precisa daquilo.",
    "Explica o motivo antes da janela do sistema.",
    "Oferece outro caminho, como digitar o endereço.",
    "Avalia se a localização aproximada já resolve."]]],
publicaapp: [
  ["Uma versão com erro grave chegou a 5% das pessoas. O que você faz, e por que foi bom liberar aos poucos?", [
    "Interrompe a liberação para o erro não alcançar mais gente.",
    "Corrige e envia uma versão com número maior, porque voltar a antiga não é simples.",
    "Avisa quem foi afetado, se houver perda de dados.",
    "A liberação gradual limita o estrago e dá tempo de medir."]],
  ["A loja recusou o seu app por causa da coleta de dados. Por onde começa?", [
    "Lê o motivo e a regra citada pela loja.",
    "Compara o que foi declarado com o que o app e as bibliotecas coletam.",
    "Corrige o app ou a declaração, conforme a verdade.",
    "Testa de novo e responde à loja com o que mudou."]]],
defeitos: [
  ["O desenvolvedor diz que não consegue repetir o erro que você relatou. O que você faz?", [
    "Refaz os passos e grava a tela ou os registros.",
    "Compara versão, navegador, conta e dados usados.",
    "Tenta juntos no ambiente em que o erro aconteceu.",
    "Se não repetir mais, anota a frequência e o que já testou."]],
  ["Um campo aceita idades de 18 a 65. Quais valores você testa, e por que não todos?", [
    "Testa os limites: 17, 18, 65 e 66.",
    "Escolhe um valor do meio para representar os outros.",
    "Inclui vazio, letra, negativo e número com vírgula.",
    "Explica que valores do mesmo grupo tendem a se comportar igual."]]],
testeauto: [
  ["O teste usa uma espera fixa de cinco segundos antes de clicar. Qual é o problema, e o que você usaria?", [
    "Se a tela demora mais, o teste falha; se demora menos, perde tempo.",
    "Espera por algo visível, como o botão habilitado.",
    "Investiga se a lentidão é um defeito do sistema.",
    "Repetir o teste até passar só esconde a causa."]],
  ["Você localiza o botão pela classe do CSS ou pelo papel e texto dele? Compare.", [
    "A classe muda com o visual e quebra o teste sem haver defeito.",
    "Papel e texto se aproximam do que a pessoa vê.",
    "Um atributo próprio para teste ajuda quando o texto varia.",
    "Combina o padrão com quem desenvolve a tela."]]],
// ---- dados ----
sql: [
  ["Você quer listar todos os clientes, inclusive os que nunca compraram, mas eles somem do resultado. Onde está o erro?", [
    "O inner join só mantém quem tem par nas duas tabelas.",
    "Usa left join a partir de clientes.",
    "Percebe que um filtro da tabela de pedidos no where pode sumir com eles de novo.",
    "Confere comparando a contagem com a tabela de clientes."]],
  ["Um aluno pode fazer vários cursos, e cada curso tem vários alunos. Como você guarda isso, e por que não em uma coluna só?", [
    "Cria uma tabela de matrículas ligando aluno e curso.",
    "A matrícula pode guardar data e nota.",
    "Uma coluna com lista separada por vírgula dificulta buscar e garantir que o curso existe.",
    "Impede matrícula repetida com uma chave única."]]],
analise: [
  ["Um arquivo tem 12% das idades vazias. Você apaga as linhas, preenche com a média ou faz outra coisa?", [
    "Descobre primeiro por que estão vazias.",
    "Vê se faltam mais em algum grupo, porque apagar pode distorcer.",
    "Explica que a média esconde a variação.",
    "Registra a escolha e testa se a conclusão muda."]],
  ["As vendas caíram 15% em fevereiro. Que comparações você faz antes de dizer que há um problema?", [
    "Lembra que fevereiro tem menos dias e olha a venda por dia.",
    "Compara com fevereiro do ano anterior.",
    "Separa por loja, produto e canal para achar onde caiu.",
    "Confere se os dados do mês estão completos."]]],
planilhas: [
  ["A mesma planilha é editada por seis pessoas e vive com erro. Você melhora a planilha ou propõe outra ferramenta?", [
    "Entende para que ela serve e onde os erros nascem.",
    "Começa com listas, validação e proteção das fórmulas.",
    "Propõe formulário ou banco quando há muita gente, volume ou histórico.",
    "Considera quem vai manter a solução."]],
  ["O PROCV não acha um código que você está vendo na outra tabela. O que confere?", [
    "Se um lado é texto e o outro é número.",
    "Espaços antes ou depois do código.",
    "Se a busca é exata e se o código está na primeira coluna do intervalo.",
    "Se o intervalo ficou preso ao copiar a fórmula."]]],
estatistica: [
  ["O salário médio de uma empresa é R$ 9 mil, e a maioria ganha R$ 3 mil. Como isso é possível, e que número você usaria?", [
    "Poucos salários altos puxam a média para cima.",
    "Usa a mediana para falar do salário de quem está no meio.",
    "Mostra também a distribuição ou as faixas.",
    "Evita dizer que a média está errada: ela responde outra pergunta."]],
  ["Uma pesquisa no Instagram da empresa teve 5 mil respostas. Outra, por sorteio, teve 400. Em qual você confia mais para falar de todos os clientes?", [
    "Na sorteada, porque o tamanho não corrige uma amostra enviesada.",
    "Quem segue e responde pode ser diferente dos outros clientes.",
    "Pergunta quantos sorteados não responderam.",
    "Diz para que a pesquisa do Instagram ainda serve, como levantar ideias."]]],
historias: [
  ["Você tem um minuto com a gerente e doze gráficos prontos. O que mostra?", [
    "Começa pela decisão que ela precisa tomar.",
    "Escolhe um ou dois gráficos que sustentam a mensagem.",
    "Diz o que recomenda e o quanto confia.",
    "Deixa os outros para quem quiser conferir."]],
  ["Um gráfico de barras começa em 95 e faz uma diferença de 2% parecer enorme. Você muda? E se fosse um gráfico de linhas?", [
    "Em barras, começa do zero, porque o tamanho é o que se compara.",
    "Em linhas, pode aproximar a escala e deixar isso claro.",
    "Escreve a diferença em número.",
    "Pergunta se 2% importa para quem decide."]]],
pipelines: [
  ["Todo dia você precisa levar vendas de um sistema para o banco de análise. Copia tudo ou só o que mudou? Compare.", [
    "Copiar tudo é simples e corrige diferenças, mas pesa quando cresce.",
    "Levar só o que mudou é mais rápido e pede uma data ou marca confiável.",
    "Pensa em registro apagado ou alterado com atraso.",
    "Começa pelo simples se o volume permite."]],
  ["A fonte mudou o nome de uma coluna sem avisar, e o painel mostrou zero em vendas. O que deveria ter acontecido?", [
    "Uma conferência das colunas antes de carregar.",
    "O processo para e avisa, em vez de publicar zero.",
    "O painel mantém o último dado bom, com a data à vista.",
    "Combina com o dono da fonte como avisar mudanças."]]],
bigdata: [
  ["A empresa tem 20 GB de dados e quer usar Spark. Você concorda? O que pergunta antes?", [
    "Vinte gigabytes costumam caber em uma máquina ou em um banco analítico.",
    "Pergunta quanto o volume cresce e quanto tempo o processo leva hoje.",
    "Compara o custo de manter um conjunto de máquinas.",
    "Aceita Spark se o crescimento ou o processamento justificar."]],
  ["Em um processo com 200 tarefas, 199 terminam em um minuto e uma leva quarenta. O que você suspeita?", [
    "Dados desiguais: uma chave concentra a maioria das linhas.",
    "Confere quantas linhas cada tarefa recebeu.",
    "Procura chave vazia ou um cliente muito maior que os outros.",
    "Separa essa chave ou divide a carga, e mede de novo."]]],
matematica: [
  ["No treino de um modelo, o erro sobe e desce sem parar em vez de cair. O que você ajusta primeiro e por quê?", [
    "Suspeita de taxa de aprendizado alta: o passo passa do ponto.",
    "Diminui a taxa e compara as curvas.",
    "Confere se os dados estão em escalas parecidas.",
    "Muda uma coisa por vez."]],
  ["Um teste de doença acerta 99% das vezes, mas a doença atinge 1 em cada 10 mil pessoas. Deu positivo. A pessoa deve estar doente?", [
    "Provavelmente não, porque os saudáveis são muito mais numerosos.",
    "Faz a conta: em 10 mil pessoas, cerca de 100 alarmes falsos para 1 caso real.",
    "Liga isso a modelos que procuram eventos raros, como fraude.",
    "Sugere um segundo teste ou mais informação."]]],
ml: [
  ["Seu modelo acerta 98% no treino e 71% em dados novos. O que está acontecendo, e o que você tenta?", [
    "O modelo decorou o treino, em vez de aprender o padrão.",
    "Tenta um modelo mais simples ou com mais limite.",
    "Avalia se há poucos dados ou variáveis demais.",
    "Escolhe com validação e deixa o teste para o fim."]],
  ["Você vai prever quais clientes cancelam o plano. Prefere errar avisando à toa ou deixando passar? Como isso muda a métrica?", [
    "Compara o custo de um contato desnecessário com o de perder o cliente.",
    "Precisão importa mais quando o aviso é caro.",
    "Cobertura, o recall, importa mais quando perder o caso é caro.",
    "Combina o ponto de corte com quem vai agir."]]],
redesneurais: [
  ["Você tem 500 fotos para separar em três tipos. Treina uma rede do zero ou parte de um modelo pronto?", [
    "Parte de um modelo treinado, porque 500 fotos são poucas para começar do zero.",
    "Troca e treina a parte final e, depois, avalia soltar mais camadas.",
    "Separa um teste que o modelo nunca viu.",
    "Compara com uma referência simples."]],
  ["O erro da sua rede não cai nada desde o começo do treino. Como você investiga?", [
    "Tenta fazer a rede decorar um lote bem pequeno.",
    "Se nem isso funciona, procura erro no código, nos rótulos ou na função de perda.",
    "Confere a taxa de aprendizado e a escala dos dados.",
    "Olha alguns exemplos com os próprios olhos."]]],
mlops: [
  ["Um colega não consegue repetir o resultado do modelo que você treinou há um mês. O que faltou guardar?", [
    "A versão dos dados usados.",
    "A versão do código e das bibliotecas.",
    "Os parâmetros, a semente e as métricas.",
    "Um registro que liga tudo isso ao arquivo do modelo."]],
  ["A previsão pode ser feita toda noite para todos ou na hora, para cada pedido. Como você escolhe?", [
    "Pergunta se a decisão pode esperar até o dia seguinte.",
    "De noite é mais simples e barato, mas usa dados antigos.",
    "Na hora pede serviço de pé, resposta rápida e plano para falha.",
    "Dá um exemplo de cada, como lista de clientes e fraude no cartão."]]],
llm: [
  ["Você precisa extrair nome e valor de um texto. Pede em linguagem livre ou exige um formato? E se vier um campo inventado?", [
    "Exige um formato definido, com os tipos de cada campo.",
    "Valida no código, porque formato certo não garante conteúdo certo.",
    "Permite dizer que o dado não existe.",
    "Confere se o valor aparece mesmo no texto."]],
  ["Um modelo pequeno acerta 91% e custa dez vezes menos que um grande, que acerta 95%. Qual você usa?", [
    "Pergunta quanto custa cada erro nesse uso.",
    "Olha quais casos o pequeno erra, e não só o número.",
    "Pensa em mandar só os casos difíceis para o grande.",
    "Compara também o tempo de resposta e o tamanho do teste."]]],
rag: [
  ["As pessoas procuram por um código exato de peça, e a busca por significado não acha. O que você faz?", [
    "Explica que embeddings captam sentido e podem falhar em códigos.",
    "Combina com busca por palavra exata.",
    "Junta e reordena os resultados das duas.",
    "Mede com perguntas reais, com código e sem código."]],
  ["Dois documentos dizem coisas diferentes, porque um é a versão antiga. Como o seu sistema deve lidar com isso?", [
    "Guarda data, versão e situação de cada documento.",
    "Tira o antigo da busca ou dá preferência ao que está valendo.",
    "Mostra a fonte e a data na resposta.",
    "Avisa quando há conflito que o sistema não sabe resolver."]]],
avaliaia: [
  ["Você mudou o prompt e cinco exemplos ficaram melhores. Já pode publicar?", [
    "Não: cinco exemplos escolhidos à mão provam pouco.",
    "Roda o conjunto inteiro, antes e depois, nas mesmas condições.",
    "Procura casos que pioraram, mesmo com a média melhor.",
    "Repete algumas vezes, porque a resposta pode variar."]],
  ["Para conferir as respostas, quando você usa uma regra de código, outra IA ou uma pessoa? Dê um exemplo de cada.", [
    "Código para o que é exato, como formato, data ou valor.",
    "IA para critério de texto, depois de comparada com notas humanas.",
    "Pessoa para casos de risco e para criar a referência.",
    "Começa pelo mais simples que resolve."]]],
agentes: [
  ["Seu agente repete a mesma consulta vinte vezes e não termina. Como investiga e o que muda?", [
    "Lê o registro passo a passo, com cada ferramenta e resposta.",
    "Vê se a ferramenta devolve um erro que o modelo não entende.",
    "Coloca limite de passos, de tempo e de custo.",
    "Define o que fazer ao parar, como pedir ajuda a uma pessoa."]],
  ["Você dá ao agente uma ferramenta que executa qualquer SQL ou três ferramentas específicas? Compare.", [
    "A genérica é flexível, mas pode apagar dados ou expor o que não deve.",
    "As específicas são mais fáceis de testar, limitar e registrar.",
    "Usa permissão só de leitura quando basta consultar.",
    "O limite fica no sistema, e não só na instrução do modelo."]]],
operaia: [
  ["As respostas do seu assistente passaram de 3 para 12 segundos. Como você descobre a causa?", [
    "Mede cada parte: busca, modelo, ferramentas e rede.",
    "Compara tamanho da entrada e da saída antes e depois.",
    "Vê se houve mudança de versão, de volume ou no provedor.",
    "Mostra a resposta aos poucos enquanto corrige a causa."]],
  ["Muita gente faz a mesma pergunta ao assistente. Você guarda a resposta pronta? Que cuidados toma?", [
    "Guardar reduz custo e espera em perguntas repetidas.",
    "Não guarda resposta com dado de uma pessoa para mostrar a outra.",
    "Define validade e apaga quando o documento muda.",
    "Mede quantas vezes a resposta guardada estava errada."]]],
abertos: [
  ["Você quer rodar um modelo de 7 bilhões de parâmetros em uma placa com 8 GB. Cabe? O que considera?", [
    "Estima: a 16 bits, só os pesos pedem cerca de 14 GB.",
    "Com 4 bits, os pesos caem para perto de 4 GB.",
    "Soma a memória do contexto e de pedidos ao mesmo tempo.",
    "Mede a perda de qualidade na sua tarefa."]],
  ["Compare o custo de usar um modelo por API com o de manter um modelo aberto em servidor próprio.", [
    "API cobra pelo uso, e servidor custa mesmo parado.",
    "Coloca na conta o tempo de quem mantém.",
    "Estima o volume em que o servidor passa a compensar.",
    "Considera privacidade, licença do modelo e qualidade em português."]]],
// ---- infra ----
linux: [
  ["Um serviço não sobe depois que o servidor reinicia, mas funciona quando você inicia à mão. O que verifica?", [
    "Se ele está habilitado para iniciar com o sistema.",
    "O estado e os registros do serviço, com systemctl e journalctl.",
    "Se depende de rede, disco ou banco que sobe depois.",
    "Se usa variável ou caminho que só existe na sua sessão."]],
  ["Para acessar um servidor, você prefere senha ou chave SSH? Como tira o acesso de quem saiu da empresa?", [
    "Prefere chave, que resiste a tentativas de adivinhar a senha.",
    "Cada pessoa tem o próprio usuário e a própria chave.",
    "Remove a chave e o usuário e confere sessões abertas.",
    "Uma conta dividida por todos impede saber quem fez o quê."]]],
redes: [
  ["O ping para o servidor funciona, mas o site dele não abre. O que isso diz, e qual é o próximo passo?", [
    "Existe caminho até a máquina, então o problema está mais acima.",
    "Testa a porta do site, como a 443.",
    "Verifica se o serviço está rodando e se o firewall libera a porta.",
    "Olha a resposta com curl e o certificado."]],
  ["Para uma chamada de vídeo, TCP ou UDP? E para baixar um arquivo?", [
    "Vídeo ao vivo costuma usar UDP, porque o atraso incomoda mais do que uma perda pequena.",
    "Arquivo usa entrega garantida e em ordem, como a do TCP.",
    "Explica que reenviar um trecho antigo de vídeo não ajuda.",
    "Lembra que alguns protocolos novos criam garantias sobre UDP."]]],
conteiner: [
  ["A imagem da sua aplicação tem 2 GB e demora a publicar. O que você olha para reduzir?", [
    "A imagem de base, que pode ser menor.",
    "Ferramentas de compilação que ficaram na versão final.",
    "Arquivos copiados sem necessidade, por falta de um .dockerignore.",
    "A ordem das instruções, para aproveitar o que já foi construído."]],
  ["O banco roda em um contêiner, e os dados sumiram quando ele foi recriado. O que faltou?", [
    "Um volume, porque o que está dentro do contêiner some com ele.",
    "Uma cópia de segurança fora daquela máquina.",
    "Um teste de recriar e conferir os dados.",
    "Avalia se um banco gerenciado seria melhor nesse caso."]]],
nuvem: [
  ["Um site pequeno tem acessos poucas vezes por dia. Você usa uma máquina ligada o tempo todo ou funções sob demanda?", [
    "Sob demanda cobra pelo uso e combina com pouco acesso.",
    "A primeira resposta pode demorar mais depois de um tempo parado.",
    "Máquina ligada serve para carga constante ou programa que não pode parar.",
    "Compara com hospedagem estática, se o site não tiver servidor."]],
  ["Um arquivo privado da empresa ficou acessível na internet. Como você investiga e evita que se repita?", [
    "Fecha o acesso primeiro.",
    "Vê desde quando estava aberto e quem acessou, pelos registros.",
    "Avisa a pessoa responsável por segurança e dados.",
    "Bloqueia acesso público por padrão e cria um alerta."]]],
k8s: [
  ["Durante uma atualização, algumas pessoas recebem erro por alguns segundos. O que você confere?", [
    "Se o contêiner recebe pedidos antes de estar pronto.",
    "A verificação de prontidão, que decide quando ele entra.",
    "Se o contêiner antigo termina os pedidos antes de sair.",
    "Quantas cópias ficam de pé durante a troca."]],
  ["Uma empresa com dois serviços pequenos quer usar Kubernetes. O que você diria?", [
    "Pergunta que problema de hoje ele resolveria.",
    "Lembra o custo de aprender, manter e atualizar.",
    "Compara com um serviço gerenciado de contêineres.",
    "Diz a partir de que situação valeria a pena."]]],
iac: [
  ["O plano do Terraform mostra que o banco de produção será destruído e recriado. O que você faz?", [
    "Não aplica e procura qual mudança força a recriação.",
    "Vê se dá para alterar sem recriar ou mover aos poucos.",
    "Pede revisão de outra pessoa e confere a cópia de segurança.",
    "Liga a proteção contra exclusão para recursos com dados."]],
  ["Duas pessoas aplicam mudanças de infraestrutura ao mesmo tempo. O que pode dar errado, e como o time evita?", [
    "Uma pode sobrescrever a outra ou corromper o arquivo de estado.",
    "Guarda o estado em um lugar compartilhado, com trava.",
    "Aplica por um fluxo único, depois de revisão.",
    "Não coloca o estado no repositório, porque ele pode ter segredos."]]],
observ: [
  ["O tempo médio de resposta está ótimo, mas clientes reclamam de lentidão. Como pode ser?", [
    "A média esconde os pedidos mais lentos.",
    "Olha percentis, como o tempo dos 5% piores.",
    "Separa por rota, região e tipo de cliente.",
    "Confere se a medição inclui a rede e o aparelho da pessoa."]],
  ["Você só pode criar três alertas para uma loja virtual. Quais escolhe?", [
    "Começa pelo que o cliente sente: erro, lentidão e compra que não conclui.",
    "Evita alertar só porque o processador está alto.",
    "Define o limite e o que a pessoa faz ao receber.",
    "Revê os alertas que tocam sem precisar de ação."]]],
hardware: [
  ["Um computador está lento. Como você descobre se o problema é disco, memória ou programa?", [
    "Pergunta quando começou e o que mudou.",
    "Olha o uso de disco, memória e processador durante a lentidão.",
    "Confere a saúde do disco e o espaço livre.",
    "Muda uma coisa por vez e mede de novo."]],
  ["O notebook desliga sozinho depois de meia hora de uso. O que você testa, e em que ordem?", [
    "Garante a cópia dos arquivos antes de mexer.",
    "Olha a temperatura, a entrada de ar e o ventilador.",
    "Testa com e sem a bateria ou o carregador, quando possível.",
    "Procura eventos de desligamento no sistema e testa a memória."]]],
contas: [
  ["Chega um pedido por mensagem: \"libera a pasta da diretoria para mim, é urgente\". O que você faz antes de liberar?", ["Confirma quem está pedindo por outro caminho.", "Pergunta a quem é dono da pasta, e não só a quem pede.", "Dá o acesso pelo grupo, com o mínimo necessário.", "Registra o chamado com quem autorizou."]],
  ["Dez pessoas de um setor perderam o acesso a uma pasta ao mesmo tempo, e o resto da empresa não. Como você investiga?", ["Procura o que as dez têm em comum, como o grupo.", "Pergunta o que mudou desde a última vez que funcionou.", "Confere a permissão do compartilhamento e a da pasta.", "Testa com uma conta do grupo antes de dizer que resolveu."]]
],
suporte: [
  ["O mesmo problema de impressora volta toda semana. Você continua atendendo ou faz outra coisa?", [
    "Atende para a pessoa trabalhar e junta os chamados parecidos.",
    "Procura o que há em comum: local, modelo, horário ou versão.",
    "Busca a causa e propõe uma correção definitiva.",
    "Registra a solução para o resto da equipe."]],
  ["Chegam juntos: a internet da recepção parou, alguém quer um mouse novo e o sistema de vendas caiu. Qual a ordem?", [
    "Pesa quantas pessoas foram afetadas e o quanto o trabalho parou.",
    "Começa pelo sistema de vendas ou o encaminha na hora a quem resolve.",
    "Dá retorno e previsão para os outros dois.",
    "Confere se a internet e o sistema têm a mesma causa."]]],
banco: [
  ["A empresa faz cópia de segurança todo dia e nunca testou uma. O que você propõe?", [
    "Restaurar uma cópia em um ambiente separado.",
    "Medir quanto tempo leva e quanto dado se perde.",
    "Comparar com o que a empresa aceita perder.",
    "Repetir o teste com frequência e avisar quando uma cópia falha."]],
  ["Uma consulta ficou parada porque outra está segurando a tabela. O que você faz antes de encerrar a que bloqueia?", [
    "Descobre quem está bloqueando e o que está fazendo.",
    "Avalia o efeito: encerrar desfaz a transação e pode demorar.",
    "Fala com quem é responsável, se houver tempo.",
    "Depois, procura transações longas demais no sistema."]]],
automacao: [
  ["Pediram para automatizar a aprovação de reembolsos. O que você faz antes de abrir a ferramenta?", [
    "Acompanha quem faz hoje e desenha o caminho, com as exceções.",
    "Tira passos que não precisam existir.",
    "Combina o que continua dependendo de uma pessoa.",
    "Mede o tempo atual para comparar depois."]],
  ["Um fluxo lê um formulário e grava em uma planilha. Às vezes falta uma linha, e ninguém percebe. O que você acrescenta?", [
    "Um registro de cada execução, com sucesso ou falha.",
    "Um aviso para alguém quando falhar.",
    "Uma nova tentativa que não grava duas vezes.",
    "Uma conferência diária entre respostas recebidas e linhas gravadas."]]],
robos: [
  ["Seu robô parou no item 340 de 1.000. Você roda tudo de novo? Como deveria estar preparado?", [
    "Guarda a situação de cada item, para continuar de onde parou.",
    "Confere se o item 340 foi concluído ou ficou pela metade.",
    "Separa o item com problema e segue com os outros.",
    "Informa no fim o que deu certo e o que ficou de fora."]],
  ["O robô precisa entrar em um sistema com usuário e senha. Onde você guarda, e que usuário usa?", [
    "Em um cofre de senhas, nunca no código ou na planilha.",
    "Usa uma conta própria do robô, e não a de um funcionário.",
    "Dá a essa conta só os acessos necessários.",
    "Confere se o sistema permite esse tipo de acesso."]]],
// ---- segurança ----
seguranca: [
  ["Para proteger contas, você prefere obrigar a troca de senha todo mês ou ligar a verificação em duas etapas? Por quê?", [
    "Escolhe a verificação em duas etapas, que protege mesmo com a senha vazada.",
    "Troca frequente leva a senhas previsíveis.",
    "Troca a senha quando há sinal de vazamento.",
    "Compara os tipos: aplicativo ou chave física são mais seguros que SMS."]],
  ["Uma pessoa mudou de setor e continua com todos os acessos antigos. Qual é o risco, e o que você propõe?", [
    "Uma conta invadida ou um engano alcança mais do que deveria.",
    "Aplica o menor acesso necessário para a função atual.",
    "Liga a mudança de setor a uma revisão de acessos.",
    "Confere os acessos do time de tempos em tempos."]]],
appsec: [
  ["Trocando o número no endereço, uma pessoa vê o pedido de outra. Qual é a falha, e onde corrige?", [
    "Falta conferir se o pedido pertence a quem está pedindo.",
    "A conferência fica no servidor, em toda rota que lê ou muda o pedido.",
    "Trocar o número por um código difícil ajuda, mas não substitui a conferência.",
    "Cria um teste com duas contas diferentes."]],
  ["O campo de busca do site monta o SQL juntando o texto digitado. Você filtra as aspas ou muda a consulta?", [
    "Muda para consulta com parâmetros, que separa dado de comando.",
    "Filtrar caracteres deixa passar casos e estraga nomes reais.",
    "Usa uma conta de banco com o mínimo de permissão.",
    "Procura o mesmo padrão no resto do código."]]],
defesa: [
  ["Um computador da empresa está falando com um endereço suspeito a cada 60 segundos. Como você investiga?", [
    "Suspeita de programa automático, por causa do intervalo regular.",
    "Descobre qual processo faz a conexão e desde quando.",
    "Procura o mesmo endereço em outros computadores.",
    "Isola a máquina conforme o procedimento e preserva os registros."]],
  ["Dois alertas chegam juntos: varredura de portas vinda da internet e uma conta nova de administrador. Qual você olha primeiro?", [
    "A conta de administrador, porque pode ser alguém já dentro.",
    "Varredura da internet é comum e pede contexto.",
    "Confere quem criou a conta e se havia pedido registrado.",
    "Anota o motivo da ordem e volta ao outro alerta."]]],
invasao: [
  ["No meio de um teste autorizado, você descobre um servidor que não está no escopo. O que faz?", [
    "Para e não testa esse servidor.",
    "Avisa o contato combinado e pergunta se deve entrar no escopo.",
    "Só continua com autorização por escrito.",
    "Registra como encontrou."]],
  ["A ferramenta apontou 80 falhas. Como você transforma isso em um relatório útil?", [
    "Confirma uma por uma, porque há alarme falso.",
    "Ordena pelo risco real para aquela empresa, e não só pela nota da ferramenta.",
    "Mostra como repetir, o efeito e a correção de cada uma.",
    "Abre com um resumo que a direção entende."]]],
// ---- criação ----
pesquisaux: [
  ["Você quer saber por que as pessoas abandonam o cadastro. Usa entrevista, questionário ou os números de uso? Em que ordem?", [
    "Os números mostram em que passo as pessoas param.",
    "Observar ou entrevistar mostra o motivo.",
    "O questionário ajuda a medir o tamanho de um motivo já conhecido.",
    "Escolhe conforme a decisão que precisa ser tomada."]],
  ["Em cinco testes, três pessoas não acharam o botão de pagar. O time diz que cinco é pouco. O que você responde?", [
    "Concorda que cinco não dá uma porcentagem confiável.",
    "Explica que é suficiente para mostrar que o problema existe.",
    "Mostra o trecho em que as pessoas se perderam.",
    "Propõe corrigir e testar de novo com outras pessoas."]]],
interface: [
  ["O texto cinza claro ficou elegante, mas algumas pessoas não conseguem ler. Como você decide?", [
    "Mede o contraste e compara com a recomendação de acessibilidade.",
    "Escurece o texto e cria destaque com tamanho, peso ou espaço.",
    "Testa em celular simples e sob o sol.",
    "Corrige na cor do sistema, para valer em todas as telas."]],
  ["Um formulário tem 14 campos. Você mostra tudo em uma tela ou divide em etapas?", [
    "Primeiro pergunta quais campos podem sair.",
    "Divide quando há grupos claros e mostra em que etapa a pessoa está.",
    "Mantém em uma tela se for curto ou usado todo dia por quem já conhece.",
    "Guarda o que foi digitado e testa as duas opções."]]],
casos: [
  ["O projeto que você quer mostrar foi feito em grupo. Como conta sem exagerar nem se apagar?", [
    "Diz quem fez parte e qual foi o papel de cada um.",
    "Detalha uma decisão que foi sua e o motivo.",
    "Usa eu para o que fez e nós para o que foi do grupo.",
    "Conta uma discordância e como o grupo resolveu."]],
  ["Seu projeto foi um exercício e nunca foi ao ar. Como fala de resultado?", [
    "Diz logo que foi um exercício.",
    "Mostra o que mediu, como um teste com cinco pessoas.",
    "Compara a versão antes e depois do teste.",
    "Diz o que mediria se o projeto fosse publicado."]]],
produto: [
  ["Há dez pedidos na lista e tempo para dois. Como você escolhe?", [
    "Volta ao objetivo do período e descarta o que não ajuda.",
    "Compara quantas pessoas ganham, quanto ganham e o esforço.",
    "Separa o que é evidência do que é opinião.",
    "Explica a escolha para quem ficou de fora."]],
  ["Uma função nova foi usada por 3% das pessoas. Você melhora, divulga ou remove?", [
    "Pergunta para quem ela foi feita: 3% pode ser quase todo o público dela.",
    "Vê se as pessoas não acham, não entendem ou não precisam.",
    "Compara com a meta definida antes do lançamento.",
    "Considera o custo de manter."]]],
jogo: [
  ["O pulo do personagem parece atrasado e pesado. O que você ajusta e como testa?", [
    "Mede o tempo entre apertar e a resposta na tela.",
    "Ajusta gravidade, altura e aceleração, uma por vez.",
    "Aceita o comando um pouco antes de tocar o chão ou logo depois da borda.",
    "Testa com outras pessoas, sem explicar o que mudou."]],
  ["Você tem um mês e quer fazer um jogo em mundo aberto. Mantém a ideia ou muda? Como decide?", [
    "Separa a ação principal, que precisa ser divertida sozinha.",
    "Faz um protótipo de poucos dias só com ela.",
    "Reduz para uma fase completa, com começo e fim.",
    "Guarda as outras ideias para depois."]]],
engine: [
  ["O personagem atravessa a parede quando anda muito rápido. O que você verifica na Unity?", [
    "Se ele tem colisor e Rigidbody configurados.",
    "Se o movimento é feito pela física, e não mudando a posição direto.",
    "Se a detecção contínua de colisão resolve.",
    "Se o movimento está no FixedUpdate."]],
  ["No seu computador o personagem anda bem, e em outro mais rápido ele voa. Por quê?", [
    "O movimento está sendo contado por quadro, e não por tempo.",
    "Multiplica a velocidade por Time.deltaTime.",
    "Testa com limites diferentes de quadros por segundo.",
    "Deixa a física no passo fixo."]]],
lancajogo: [
  ["O jogo sai em duas semanas e há um travamento raro e uma arte incompleta. O que resolve primeiro?", [
    "Descobre com que frequência trava e se a pessoa perde o progresso.",
    "Trata o travamento antes, porque ele impede jogar.",
    "Simplifica a arte ou usa uma versão consistente e menor.",
    "Avalia adiar se o problema fizer perder o jogo salvo."]],
  ["A página do jogo tem muitas visitas e poucos downloads. O que você muda e como sabe se funcionou?", [
    "Olha a primeira imagem e os primeiros segundos do vídeo.",
    "Mostra o jogo em ação, em vez de só o logotipo.",
    "Confere se preço, idioma e sistema estão claros.",
    "Muda uma parte por vez e compara a proporção de downloads."]]],
c: [
  ["Um programa em C escreve 12 letras em um espaço para 10. O que pode acontecer, e como você acha o erro?", [
    "Escreve fora do espaço e pode mudar outro dado ou travar.",
    "O erro pode aparecer longe da causa, ou nem aparecer.",
    "Lembra do caractere que marca o fim do texto.",
    "Usa avisos do compilador e ferramentas como AddressSanitizer ou Valgrind."]],
  ["Em um aparelho com pouca memória, você usa vetor de tamanho fixo ou malloc? Compare.", [
    "O tamanho fixo é previsível e não falha durante o uso.",
    "O malloc é flexível, mas pode falhar e deixar a memória em pedaços.",
    "Se usar malloc, confere o retorno e libera a memória.",
    "Define um limite e o que fazer quando ele é atingido."]]],
eletronica: [
  ["Um motor ligado direto no pino da placa faz ela reiniciar. O que está errado, e como liga do jeito certo?", [
    "O motor pede mais corrente do que o pino pode dar.",
    "A tensão cai quando ele parte, e a placa reinicia.",
    "Usa um transistor ou driver e uma alimentação adequada.",
    "Coloca um diodo de proteção e liga os terras em comum."]],
  ["Um botão apertado uma vez conta três toques. Você resolve no circuito ou no código?", [
    "O contato do botão vibra antes de firmar.",
    "No código, ignora mudanças por alguns milissegundos.",
    "No circuito, um resistor e um capacitor suavizam o sinal.",
    "O código costuma ser mais barato, e o circuito libera o processador."]]],
iot: [
  ["Um sensor a bateria deveria durar um ano e durou três semanas. O que você investiga?", [
    "Mede a corrente acordado e dormindo.",
    "Confere se ele entra mesmo em modo de sono.",
    "Vê quantas vezes liga o Wi-Fi e quanto demora para conectar.",
    "Envia menos vezes ou junta leituras em um envio."]],
  ["Para mandar a temperatura de 200 sensores, você usa HTTP ou MQTT? Por quê?", [
    "MQTT mantém a conexão e manda mensagens pequenas para vários interessados.",
    "HTTP é simples e pode bastar para envios raros.",
    "Pensa em conexão que cai e na garantia de entrega.",
    "Usa identidade própria e comunicação cifrada em cada aparelho."]]]
},
// ---- situações de trabalho, por área ----
area: {
front: [
  ["O design chegou só para computador, e a entrega é na sexta. Como você resolve a versão de celular?", [
    "Mostra logo as dúvidas para quem desenhou, com uma proposta simples.",
    "Combina o que é essencial na tela pequena.",
    "Testa em aparelho real ou no simulador do navegador.",
    "Registra o que foi decidido."]],
  ["A API de que a sua tela depende só fica pronta na semana que vem. Você espera?", [
    "Combina o formato da resposta com quem faz a API.",
    "Trabalha com dados de exemplo nesse formato.",
    "Já constrói carregamento, vazio e erro.",
    "Separa tempo para testar com a API real."]],
  ["Um cliente manda um print de uma tela quebrada que ninguém do time consegue ver. O que você faz?", [
    "Pergunta navegador, aparelho, tamanho da letra e idioma.",
    "Procura extensões, tradução automática e texto mais longo.",
    "Olha os erros registrados no horário do print.",
    "Dá retorno ao cliente mesmo sem ter a causa."]]],
back: [
  ["O sistema de pagamento avisou a mesma compra duas vezes, e o cliente recebeu dois pedidos. O que você muda?", [
    "Guarda o identificador do aviso e ignora o repetido.",
    "Garante isso no banco, com uma chave única.",
    "Corrige os pedidos já duplicados com quem cuida do atendimento.",
    "Cria um teste que envia o mesmo aviso duas vezes."]],
  ["Um campo novo e obrigatório precisa entrar em uma tabela com milhões de linhas, sem parar o sistema. Como faz?", [
    "Cria o campo aceitando vazio.",
    "Publica o código que já grava o campo novo.",
    "Preenche os registros antigos em partes.",
    "Só depois torna obrigatório, com plano de volta."]],
  ["Um serviço de CEP de outra empresa ficou lento, e o seu cadastro travou junto. O que você propõe?", [
    "Coloca um tempo máximo de espera.",
    "Deixa a pessoa digitar o endereço se o serviço falhar.",
    "Guarda consultas recentes para não repetir.",
    "Acompanha o erro e o tempo desse serviço."]]],
full: [
  ["Pediram um campo novo no cadastro. O que você precisa mudar, do banco à tela, e em que ordem?", [
    "Banco, regra e validação no servidor, API e depois a tela.",
    "Cada passo funciona com o anterior já no ar.",
    "Confere o que acontece com cadastros antigos.",
    "Procura outros lugares que usam o cadastro, como relatórios."]],
  ["Uma lista aparece vazia. Como você descobre se o erro está na tela, na API ou no banco?", [
    "Olha a resposta da API no navegador.",
    "Se os dados chegaram, o problema está na tela.",
    "Se não, repete o pedido e lê os registros do servidor.",
    "Roda a consulta com os mesmos filtros e o mesmo usuário."]],
  ["Você é a única pessoa técnica do projeto e pediram cinco funções para o mês. Como organiza?", [
    "Pergunta qual resolve o maior problema primeiro.",
    "Divide em entregas pequenas que já funcionam.",
    "Prefere ferramentas prontas onde não há diferencial.",
    "Reserva tempo para testes, cópia de segurança e correções."]]],
mobile: [
  ["Metade das pessoas ainda usa uma versão antiga do app, e a API vai mudar. O que você faz?", [
    "Mantém o formato antigo funcionando por um tempo.",
    "Mede quantas pessoas estão em cada versão.",
    "Avisa dentro do app e só obriga a atualizar se for necessário.",
    "Combina com o time da API uma data para encerrar."]],
  ["O app fecha sozinho para algumas pessoas, e você não consegue repetir. Por onde começa?", [
    "Olha os relatórios de falha por modelo e versão do sistema.",
    "Vê em que tela e depois de qual ação acontece.",
    "Tenta com pouca memória, sem internet e com permissão negada.",
    "Corrige o caso mais frequente primeiro."]],
  ["O time quer mandar uma notificação por dia para aumentar o uso. O que você pondera?", [
    "Pergunta que utilidade cada aviso tem para a pessoa.",
    "Lembra que excesso leva a desativar ou desinstalar.",
    "Deixa a pessoa escolher o tipo e o horário.",
    "Testa com um grupo e mede também as desinstalações."]]],
analise: [
  ["A área comercial pede um painel com 25 indicadores. Como você conduz a conversa?", [
    "Pergunta que decisões serão tomadas com ele.",
    "Propõe começar com poucos indicadores ligados a essas decisões.",
    "Combina a definição e a fonte de cada número.",
    "Mostra um rascunho antes de construir tudo."]],
  ["Marketing e financeiro têm números diferentes de clientes ativos. Como você resolve?", [
    "Pede a definição e o período que cada um usa.",
    "Compara as consultas e acha os clientes que diferem.",
    "Ajuda as áreas a combinar uma definição, sem escolher por elas.",
    "Escreve a definição onde todos consultam."]],
  ["Depois de enviar o relatório, você descobre que um filtro estava errado. O que faz?", [
    "Avisa logo quem recebeu.",
    "Diz qual número mudou e se a conclusão muda.",
    "Envia a versão corrigida, identificada como nova.",
    "Cria uma conferência para o erro não se repetir."]]],
ciencia: [
  ["Pedem um modelo para prever vendas, mas a empresa tem só oito meses de dados. O que você propõe?", [
    "Explica que oito meses não mostram um ano inteiro de sazonalidade.",
    "Começa com uma previsão simples, como repetir a semana anterior.",
    "Mostra a incerteza junto com a previsão.",
    "Combina como guardar dados melhores a partir de agora."]],
  ["Seu modelo de crédito recusa mais pessoas de um bairro. O que você faz?", [
    "Compara aprovações e erros entre os grupos.",
    "Procura variáveis que funcionam como atalho para renda ou raça.",
    "Leva o caso a quem responde pela decisão e pela parte legal.",
    "Não publica enquanto o efeito não for entendido."]],
  ["Depois de três semanas, um modelo complexo ganha por 0,5% de uma regra simples. Qual você entrega?", [
    "Vê se 0,5% é diferença real ou variação do teste.",
    "Traduz a diferença em efeito para a empresa.",
    "Compara o custo de manter, explicar e corrigir.",
    "Pode entregar a regra simples e dizer o que mudaria a escolha."]]],
ia: [
  ["O assistente da empresa deu a um cliente um prazo de troca que não existe. O que você faz primeiro?", [
    "Avisa quem atende o cliente e limita o estrago.",
    "Reconstrói o caso: pergunta, documentos usados e resposta.",
    "Descobre se faltou o documento ou se o modelo inventou.",
    "Coloca o caso no conjunto de testes antes de mudar."]],
  ["A diretoria viu uma demonstração e quer um agente autônomo em um mês. Como você responde?", [
    "Pergunta que tarefa e que custo de hoje querem resolver.",
    "Propõe um caso estreito, com uma pessoa aprovando.",
    "Define antes que taxa de acerto é aceitável.",
    "Diz com clareza o que não cabe em um mês."]],
  ["O provedor vai desligar a versão do modelo que o seu sistema usa. Como faz a troca?", [
    "Roda o conjunto de testes na versão nova.",
    "Compara acertos, custo, tempo e formato da saída.",
    "Ajusta as instruções onde piorou.",
    "Libera para uma parte das pessoas, com volta fácil."]]],
engdados: [
  ["A carga da madrugada falhou, e a diretoria abre o painel às 9h. São 7h30. O que você faz?", [
    "Avisa quem usa o painel que o dado está atrasado.",
    "Lê o erro e estima o tempo para rodar de novo.",
    "Deixa à vista a data do último dado bom.",
    "Depois, investiga a causa e melhora o aviso."]],
  ["Um analista pede acesso à tabela com CPF e telefone dos clientes. Como você trata o pedido?", [
    "Pergunta para que precisa e se dados sem identificação bastam.",
    "Oferece uma visão com os campos mascarados.",
    "Segue a aprovação da empresa e dá acesso por prazo definido.",
    "Mantém registro de quem acessa."]],
  ["O processo diário de dados custa cada mês mais, e ninguém sabe por quê. Como investiga?", [
    "Separa o custo por processo e por tabela.",
    "Procura leituras da tabela inteira quando bastava um dia.",
    "Acha resultados que ninguém usa mais.",
    "Mostra a economia estimada antes de mudar."]]],
ml: [
  ["O modelo tinha 90% de acerto no notebook e 70% depois de publicado. O que você compara?", [
    "Se as variáveis são calculadas do mesmo jeito nos dois lugares.",
    "Se os dados de hoje são parecidos com os do treino.",
    "Se o teste tinha alguma informação do futuro.",
    "Se a medição em produção usa a mesma métrica."]],
  ["O resultado real de cada previsão só chega três meses depois. Como você acompanha o modelo até lá?", [
    "Acompanha a distribuição das entradas e das previsões.",
    "Procura campo vazio e valor fora do normal.",
    "Revisa uma amostra com quem entende do assunto.",
    "Calcula o acerto quando o resultado chegar e compara com os avisos."]],
  ["Um colega quer treinar o modelo de novo todo dia, automaticamente. O que você pergunta?", [
    "Com que velocidade os dados mudam de verdade.",
    "Que teste impede um modelo pior de entrar.",
    "Como voltar para a versão anterior.",
    "Quanto custa e quem responde quando falhar."]]],
devops: [
  ["Sexta, 17h, um desenvolvedor pede uma publicação urgente. O que você pergunta antes?", [
    "Qual é o problema e o que acontece se esperar até segunda.",
    "O que mudou e se os testes passaram.",
    "Como voltar atrás e quanto tempo leva.",
    "Quem fica disponível para acompanhar."]],
  ["O site caiu, e cinco pessoas estão mexendo ao mesmo tempo. Como você ajuda a organizar?", [
    "Uma pessoa coordena, e as outras avisam antes de mudar algo.",
    "Primeiro volta o serviço, depois procura a causa.",
    "Alguém anota horários e ações.",
    "Alguém informa os clientes em intervalos combinados."]],
  ["O time espera 40 minutos para cada publicação. Como você encurta sem perder segurança?", [
    "Mede quanto tempo cada etapa leva.",
    "Roda etapas em paralelo e guarda dependências já baixadas.",
    "Coloca os testes rápidos no começo.",
    "Mantém as verificações que já evitaram problemas."]]],
cloud: [
  ["Pedem para você liberar acesso de administrador a um colega, só por hoje. O que faz?", [
    "Pergunta que tarefa ele precisa fazer.",
    "Dá só a permissão necessária.",
    "Usa acesso com hora para acabar.",
    "Deixa o pedido e a aprovação registrados."]],
  ["A empresa quer levar para a nuvem um sistema antigo que roda em um servidor do escritório. Por onde começa?", [
    "Lista do que ele depende: banco, arquivos, impressora e outros sistemas.",
    "Pergunta quanto tempo pode ficar parado.",
    "Compara levar como está com adaptar aos poucos.",
    "Ensaia a mudança e a volta antes do dia."]],
  ["Uma região do provedor ficou fora do ar, e o seu sistema junto. A empresa deve pagar por duas regiões?", [
    "Compara o prejuízo de ficar parado com o custo de duplicar.",
    "Lembra que duplicar dados e testar a troca também dá trabalho.",
    "Considera um meio-termo, como cópias em outra região.",
    "Leva as opções com custo e tempo de volta para quem decide."]]],
seg: [
  ["O time de vendas pede para desligar a verificação em duas etapas porque atrasa o trabalho. O que responde?", [
    "Escuta onde ela atrapalha de verdade.",
    "Explica o risco com um exemplo da própria área.",
    "Propõe algo mais rápido, como aparelho confiável ou chave física.",
    "Se houver exceção, registra o prazo e quem aprovou."]],
  ["Saiu a notícia de uma falha grave em uma biblioteca muito usada. O que você faz nas primeiras horas?", [
    "Descobre se e onde a empresa usa a versão afetada.",
    "Começa pelos sistemas abertos para a internet.",
    "Atualiza ou aplica a proteção temporária indicada pelo fabricante.",
    "Procura sinais de uso da falha nos registros."]],
  ["Um computador mostra um pedido de resgate, e os arquivos estão bloqueados. Qual é a sua primeira ação?", [
    "Isola a máquina da rede, sem apagar nada.",
    "Aciona o responsável e segue o plano de resposta.",
    "Verifica se outras máquinas e as cópias de segurança foram atingidas.",
    "Não decide sozinho sobre pagar ou falar com o atacante."]]],
infra: [
  ["Uma pessoa liga irritada porque é a terceira vez que o e-mail dela para. Como conduz?", [
    "Escuta e reconhece que o problema voltou.",
    "Lê os chamados anteriores antes de pedir tudo de novo.",
    "Resolve o acesso agora e procura a causa da repetição.",
    "Combina um retorno e cumpre."]],
  ["Vinte funcionários novos começam na segunda. O que você prepara?", [
    "Lista de equipamento, conta e acesso conforme cada função.",
    "Usa um padrão de instalação, em vez de configurar um por um.",
    "Testa um conjunto completo antes.",
    "Registra os equipamentos e deixa um guia curto de primeiro acesso."]],
  ["Alguém pede, por telefone, para você trocar a senha de um diretor. O que faz?", [
    "Confirma a identidade pelo canal oficial, mesmo com pressa.",
    "Desconfia de urgência e de pedido para pular etapas.",
    "Segue o procedimento de troca de senha.",
    "Registra e avisa a segurança se parecer golpe."]]],
qa: [
  ["Você acha um erro grave uma hora antes do lançamento. O que leva para o time?", [
    "Como repetir, quem é afetado e com que frequência.",
    "As opções: adiar, desligar a função ou lançar com aviso.",
    "A sua recomendação e o risco de cada opção.",
    "Deixa a decisão com quem responde pelo produto."]],
  ["O desenvolvedor fecha seu relato dizendo que funciona como planejado. Você discorda. E agora?", [
    "Volta ao que foi combinado na descrição da tarefa.",
    "Explica o efeito para quem usa, com um exemplo.",
    "Leva para quem cuida do produto se a regra não estiver clara.",
    "Mantém a conversa no problema, e não na pessoa."]],
  ["Você entra em um projeto sem nenhum teste. Por onde começa?", [
    "Descobre os caminhos que mais importam para a empresa.",
    "Olha os defeitos que já aconteceram.",
    "Monta uma lista curta de conferência manual antes de cada entrega.",
    "Automatiza poucos caminhos estáveis e aumenta aos poucos."]]],
ux: [
  ["Não há verba nem tempo para pesquisa, e a tela sai em uma semana. O que dá para fazer?", [
    "Lê reclamações e conversa com quem atende os clientes.",
    "Testa um protótipo com três a cinco pessoas parecidas com o público.",
    "Escreve quais ideias ainda são suposições.",
    "Combina o que será medido depois do lançamento."]],
  ["Duas pessoas do time defendem versões diferentes da mesma tela. Como você ajuda a decidir?", [
    "Volta ao problema e ao objetivo da tela.",
    "Compara as versões com critérios combinados.",
    "Testa as duas com a mesma tarefa, se valer o esforço.",
    "Registra a decisão e o motivo."]],
  ["Pediram uma janela que dificulta o cancelamento da assinatura. O que você faz?", [
    "Explica que isso engana ou prende a pessoa e pode trazer problema legal.",
    "Mostra o custo em reclamações e em confiança.",
    "Propõe entender o motivo da saída e oferecer pausa.",
    "Mantém o cancelamento fácil de achar e concluir."]]],
produto: [
  ["O desenvolvimento diz que a função leva seis semanas, e o combinado com o cliente era duas. O que faz?", [
    "Entende com o time o que toma mais tempo.",
    "Procura a menor versão que resolve o problema do cliente.",
    "Avisa o cliente cedo, com opções.",
    "Passa a consultar o time antes de prometer data."]],
  ["Os usuários pedem um relatório em PDF. Você coloca na lista? O que pergunta?", [
    "O que fazem com o PDF depois de pronto.",
    "Quantas pessoas têm o mesmo problema.",
    "Se outra solução resolve melhor, como um envio automático.",
    "Compara com o objetivo atual do produto."]],
  ["O lançamento aumentou os cadastros, mas menos gente voltou na semana seguinte. Foi um sucesso?", [
    "Cadastro sozinho não mostra que a pessoa viu valor.",
    "Compara grupos por data de entrada e por origem.",
    "Fala com quem saiu para entender o motivo.",
    "Volta à medida de sucesso combinada antes."]]],
dba: [
  ["Um desenvolvedor pede para rodar um DELETE direto em produção. O que você exige?", [
    "O motivo e quantas linhas serão afetadas, conferidas com um SELECT igual.",
    "Uma cópia do que será apagado.",
    "Execução dentro de transação, com conferência antes de confirmar.",
    "Revisão de outra pessoa e registro."]],
  ["Um cliente apagou por engano os próprios pedidos há duas horas. Dá para recuperar? Como pensa?", [
    "Vê se há cópia e registro de transações até aquele horário.",
    "Restaura em um ambiente separado, e não por cima da produção.",
    "Traz de volta só os dados daquele cliente.",
    "Confere o que foi criado depois, para não apagar nada novo."]],
  ["O banco precisa mudar de versão, e o sistema não pode ficar muito tempo parado. Como planeja?", [
    "Lê o que muda e testa o sistema na versão nova.",
    "Ensaia com uma cópia dos dados e mede o tempo.",
    "Avalia manter uma réplica atualizada para trocar rápido.",
    "Define em que momento desistir e como voltar."]]],
rpa: [
  ["O financeiro diz que o processo é sempre igual. No primeiro teste do robô, surgem oito exceções. E agora?", [
    "Lista as exceções e a frequência de cada uma.",
    "Automatiza o caminho comum e manda o resto para uma pessoa.",
    "Mostra o que mudou no prazo e no ganho esperado.",
    "Passa a observar o processo com dados reais antes de estimar."]],
  ["Uma pessoa do setor tem medo de perder o emprego para o robô e não ajuda. Como você age?", [
    "Escuta e não promete o que não depende de você.",
    "Explica o que o robô faz e o que continua com as pessoas.",
    "Pede ajuda dela nas exceções, que ela conhece melhor.",
    "Leva a preocupação para quem lidera a área."]],
  ["O robô pagou uma nota em dobro. Qual é a sua sequência?", [
    "Para o robô e confere se houve outros casos.",
    "Avisa o financeiro para tentar reverter.",
    "Usa os registros para achar em que passo repetiu.",
    "Acrescenta a conferência de nota já paga antes de religar."]]],
jogos: [
  ["O artista entregou modelos bonitos, mas o jogo ficou lento. Como resolve com ele?", [
    "Mede o que está pesando antes de apontar a causa.",
    "Combina limites de tamanho e de detalhe por objeto.",
    "Usa versões mais simples para o que está longe.",
    "Compara o resultado lado a lado, no aparelho do público."]],
  ["Dois dias antes da feira, uma mudança sua quebrou o salvamento do jogo. O que faz?", [
    "Volta para a última versão que funcionava.",
    "Testa salvar e carregar em uma instalação limpa.",
    "Congela mudanças que não são correção.",
    "Avisa o time e leva uma versão de reserva."]],
  ["Os testadores acham o jogo fácil, e o público da primeira demonstração não passou da fase um. Em quem você acredita?", [
    "Os testadores já conhecem o jogo, então enxergam menos dificuldade.",
    "Observa jogadores novos sem dar dicas.",
    "Mede onde as pessoas morrem ou desistem.",
    "Ajusta e testa com outro grupo que nunca jogou."]]],
embarcados: [
  ["O aparelho funciona na bancada e falha instalado na fábrica. O que você investiga?", [
    "Diferenças de energia, temperatura, distância e interferência.",
    "Registros guardados no próprio aparelho.",
    "Mede no local ou reproduz a condição na bancada.",
    "Muda uma coisa por vez e anota."]],
  ["Uma atualização remota pode falhar no meio. Como evita que o aparelho pare de vez?", [
    "Guarda a versão nova em outro espaço e só troca depois de conferir.",
    "Confere a integridade e a assinatura do arquivo.",
    "Volta sozinho para a versão anterior se a nova não iniciar.",
    "Atualiza poucos aparelhos primeiro."]],
  ["O componente que o projeto usa vai faltar no mercado por seis meses. O que você faz?", [
    "Procura um substituto compatível em pinos e tensão.",
    "Lista o que muda no código e na placa.",
    "Testa o substituto nas condições de uso.",
    "Apresenta prazo e custo de cada opção para quem decide."]]]
},
// ---- perguntas comportamentais ----
pessoal: [
  ["Fale sobre você.", [
    "O que querem descobrir: se você resume a sua história e a liga à vaga.",
    "Comece pelo presente: o que estuda ou faz hoje. Depois, um fato do passado e por que esta vaga é o próximo passo.",
    "Escolha um projeto com começo e fim e conte em uma ou duas frases.",
    "Se vem de outra área, diga o que ela ensinou e que você usa aqui. Por exemplo, atender clientes ou cumprir prazos.",
    "Treine para caber em até dois minutos."]],
  ["Por que você quer trabalhar aqui?", [
    "O que querem descobrir: se você pesquisou a empresa ou manda a mesma resposta para todas.",
    "Cite um fato que você conferiu: um produto que usou, um texto do time ou uma tarefa do anúncio.",
    "Ligue esse fato a algo que você já fez ou estudou.",
    "Se nunca trabalhou na área, diga o que quer aprender e o que já consegue entregar."]],
  ["Conte uma dificuldade que você enfrentou e como resolveu.", [
    "O que querem descobrir: como você age quando algo trava.",
    "Conte na ordem: a situação, o que cabia a você, o que fez e o que mudou.",
    "Passe a maior parte do tempo no que você fez, passo a passo.",
    "Sem trabalho na área, serve um projeto de estudo, a faculdade ou outro emprego. Um erro que levou dois dias para achar é um bom caso.",
    "Termine com o que faria mais cedo da próxima vez."]],
  ["Conte um erro que você cometeu.", [
    "O que querem descobrir: se você assume, corrige e avisa os outros.",
    "Escolha um erro real, com consequência, que já foi resolvido.",
    "Diga o que fez ao perceber, quem avisou e o que mudou para não repetir.",
    "Sem experiência na área, vale um erro de outro trabalho, como um pedido trocado ou um prazo perdido.",
    "Não use qualidade disfarçada de erro, nem coloque a culpa em alguém."]],
  ["Como você lida com um colega de quem discorda?", [
    "O que querem descobrir: se você conversa sem fugir nem atacar.",
    "Conte um caso: qual era a discordância e o que cada lado queria.",
    "Mostre que ouviu, comparou as opções e aceitou a decisão.",
    "Trabalho em grupo da faculdade, voluntariado ou outro emprego servem.",
    "Fale do colega como falaria se ele estivesse na sala."]],
  ["Qual é o seu ponto fraco?", [
    "O que querem descobrir: se você se conhece e faz algo a respeito.",
    "Escolha algo real que não impede o trabalho da vaga.",
    "Dê um exemplo de quando atrapalhou.",
    "Diga o que está fazendo e que sinal mostra melhora.",
    "Exemplo de estrutura: eu demorava a pedir ajuda; hoje tento por uma hora, anoto o que testei e pergunto."]],
  ["Você nunca trabalhou na área. Por que deveríamos chamar você?", [
    "O que querem descobrir: que evidência existe, já que falta experiência formal.",
    "Não peça desculpa nem invente. Diga que seria o primeiro emprego na área.",
    "Mostre um projeto parecido com a vaga e uma decisão que você tomou nele.",
    "Some um hábito comprovado em outro lugar, como organizar escala ou atender sob pressão.",
    "Diga com que tipo de ajuda vai precisar no começo."]],
  ["Como você organiza o tempo entre estudo, trabalho e vida pessoal?", [
    "O que querem descobrir: se você cumpre o que combina e se a rotina cabe na vaga.",
    "Descreva uma semana real, com horários.",
    "Conte uma semana que deu errado e o que você cortou ou renegociou.",
    "Informe os horários de aula com clareza. Em estágio, a jornada precisa caber neles.",
    "Não prometa disponibilidade que não tem."]],
  ["Qual é a sua pretensão salarial?", [
    "O que querem descobrir: se a expectativa cabe no orçamento da vaga.",
    "Pesquise antes a faixa para o nível e a cidade, e diga de onde tirou o número.",
    "Pode perguntar primeiro qual é a faixa prevista.",
    "Dê uma faixa que você aceitaria de verdade e pergunte sobre benefícios e regime de contratação.",
    "Para um primeiro emprego, use a pesquisa como base. Você não precisa contar quanto ganhava."]],
  ["Onde você quer estar daqui a alguns anos?", [
    "O que querem descobrir: se o seu interesse combina com o que a vaga oferece.",
    "Fale do tipo de problema que quer saber resolver, e não só de cargo.",
    "Ligue a primeira parte desse caminho às tarefas da vaga.",
    "Use um fato: algo que estudou ou construiu e quer aprofundar.",
    "Pode dizer que ainda está descobrindo, desde que mostre o que já testou."]]
],
// ---- perguntas que o candidato faz ----
empresa: [
  ["O que vocês esperam que eu consiga fazer nos três primeiros meses?", "Mostra se a vaga foi pensada para iniciante. Uma resposta com tarefas e prazos indica preparo. Se esperam que você resolva tudo sozinho desde o início, a vaga pode não ser de entrada."],
  ["Quem vai me acompanhar no dia a dia, e com que frequência conversamos?", "Mostra se existe uma pessoa responsável por ensinar. Se ninguém souber dizer o nome ou a frequência, pergunte como foi com a última pessoa que entrou."],
  ["Como é o caminho de uma tarefa, do pedido até ficar pronta?", "Mostra como o time combina, revisa e entrega. Observe se citam revisão, testes e o que fazem quando a prioridade muda."],
  ["Qual foi o último problema sério, e o que mudou depois dele?", "Mostra como tratam erros. Uma mudança concreta no processo é bom sinal. Se a história é sobre achar um culpado, imagine como será com você."],
  ["Esta vaga é nova ou é para substituir alguém?", "Mostra o momento do time: crescimento, saída ou promoção. Se for substituição, pergunte o que a pessoa anterior fazia, para conhecer o trabalho real."],
  ["Como funcionam o horário, as horas extras e o plantão?", "Mostra a jornada de verdade. Peça um exemplo do último mês. Em estágio, confira se o horário respeita as aulas e o que está no termo de compromisso."],
  ["Como vocês avaliam o trabalho e decidem uma efetivação ou promoção?", "Mostra se há critério ou se depende só de opinião. Pergunte quando foi a última efetivação ou promoção no time. Uma resposta vaga não é uma promessa."],
  ["Quais são os próximos passos, e quando devo ter um retorno?", "Mostra organização e respeito pelo candidato, e dá uma data para você escrever se não houver resposta. Pergunte também se dão retorno a quem não passa."]
]
};
