// As perguntas que fecham cada etapa. Uma para cada id de ETAPAS.
// explica: respondida para concluir a etapa e de novo depois de 7 dias. aplica: situação de trabalho, respondida depois de 30 dias.
// Formato: [pergunta, [pontos que uma boa resposta traz]]. A marcação dos pontos de "explica" é salva pela posição: ponto novo entra no fim.
window.PERGUNTAS = {
  partida: {
    explica: ["Por que um LLM inventa informações com tanta confiança?", [
      "Ele prevê o próximo pedaço de texto, em vez de consultar fatos.",
      "O texto mais provável pode soar certo e estar errado.",
      "Entregar o documento junto com a pergunta reduz o problema, mas não acaba com ele."]],
    aplica: ["Uma escola quer um assistente que responda sobre o calendário de provas. O que um engenheiro de IA faria nesse projeto, e o que não faria?", [
      "Usaria um modelo pronto, sem treinar um do zero.",
      "Entregaria o calendário ao modelo e cuidaria da integração, dos testes e da operação.",
      "Mediria os erros antes de liberar para os alunos."]]
  },
  python: {
    explica: ["Quando você usa uma lista, um dicionário e uma classe? Dê um exemplo seu de cada.", [
      "Lista: vários itens em sequência.",
      "Dicionário: achar um valor por uma chave.",
      "Classe: juntar dados e as funções que trabalham com eles.",
      "Os exemplos saíram de um programa que você escreveu."]],
    aplica: ["Seu programa quebrou com ValueError ao ler \"12,50\". Como você descobre a causa e corrige?", [
      "Lê a última linha do erro e depois procura a linha do seu código.",
      "Percebe que float() espera ponto, e não vírgula.",
      "Trata a entrada e testa também letras, campo vazio e número negativo."]]
  },
  git: {
    explica: ["O que acontece entre você mudar um arquivo e essa mudança entrar no projeto, no GitHub?", [
      "O add escolhe o que entra, e o commit registra no seu computador.",
      "O push envia os commits para o GitHub.",
      "A branch separa o trabalho até o pull request ser aceito."]],
    aplica: ["Você enviou uma chave de API para um repositório público. O que faz, e em que ordem?", [
      "Primeiro, revoga a chave no site do provedor.",
      "Cria outra e guarda fora do código, em um .env ignorado pelo Git.",
      "Sabe que apagar o arquivo não basta, porque a chave continua no histórico."]]
  },
  dados: {
    explica: ["O que é um índice de banco de dados, e quando ele atrapalha?", [
      "É uma estrutura que acha linhas sem ler a tabela inteira.",
      "Ajuda em colunas usadas para filtrar, juntar e ordenar.",
      "Deixa a escrita mais lenta e ocupa espaço."]],
    aplica: ["O total de vendas dobrou depois que você juntou pedidos com itens. O que pode ter acontecido?", [
      "O JOIN repetiu cada pedido, uma vez para cada item.",
      "Compara a quantidade de linhas antes e depois da junção.",
      "Soma no nível certo: agrega antes de juntar, ou soma os itens."]]
  },
  pyprof: {
    explica: ["Quando async ajuda, e quando não ajuda?", [
      "Ajuda quando o programa passa o tempo esperando rede, disco ou banco.",
      "Enquanto um pedido espera, outro avança.",
      "Não acelera conta pesada no processador."]],
    aplica: ["Como você testa uma função que chama um LLM, sem gastar dinheiro nem depender da resposta?", [
      "Troca a chamada por uma resposta falsa durante o teste.",
      "Testa também resposta malformada, erro e demora.",
      "Deixa a qualidade das respostas para uma avaliação separada."]]
  },
  apis: {
    explica: ["O que acontece desde que alguém chama a sua API até receber a resposta?", [
      "O pedido chega com método, rota e dados.",
      "Os dados são validados, e um pedido inválido recebe um erro 4xx.",
      "A sua regra roda e consulta o banco.",
      "A resposta volta com um código de status e os dados, em geral em JSON."]],
    aplica: ["Um cliente diz que a sua API às vezes devolve 500 e às vezes 429. O que cada um significa, e o que você faz?", [
      "500 é falha do servidor: você procura o erro nos registros.",
      "429 é excesso de pedidos: o cliente espera e tenta de novo.",
      "Só repete o que é seguro repetir, com intervalo cada vez maior."]]
  },
  nuvem: {
    explica: ["Qual é a diferença entre imagem e contêiner, e por que isso resolve o \"na minha máquina funciona\"?", [
      "A imagem é o pacote pronto, com o código e as dependências.",
      "O contêiner é a imagem em execução.",
      "O mesmo pacote roda no seu computador, no teste e no servidor."]],
    aplica: ["Uma publicação derrubou a API. O que você faz agora, e o que deveria ter barrado isso?", [
      "Primeiro, volta para a versão anterior.",
      "Testes automáticos deveriam impedir a publicação quando falham.",
      "Depois investiga a causa e cria um teste para esse caso."]]
  },
  "dev-ia": {
    explica: ["O que não pode faltar em uma especificação para um agente de código?", [
      "O objetivo e o contexto.",
      "O que fica fora do escopo.",
      "Um critério de pronto que dá para verificar, como um teste."]],
    aplica: ["O agente entregou 800 linhas, e todos os testes passam. Por que isso não basta, e o que você confere?", [
      "Os testes podem ter sido enfraquecidos ou não cobrir o caso.",
      "Lê o diff atrás de erros escondidos, dependências novas e falhas de segurança.",
      "Pede mudanças menores e não aceita o que não sabe explicar."]]
  },
  matematica: {
    explica: ["O que o produto escalar diz sobre dois vetores, e para que isso serve em uma busca?", [
      "Ele cresce quando os vetores apontam para o mesmo lado, e também com o tamanho deles.",
      "Com vetores de tamanho 1, é o mesmo que a similaridade de cosseno.",
      "Textos parecidos viram vetores próximos, e a busca ordena por essa proximidade."]],
    aplica: ["O seu sistema acertou 17 de 20 perguntas, e o do colega, 15 de 20. O seu é melhor?", [
      "Não dá para afirmar: com 20 casos, a sorte explica a diferença.",
      "Testa mais casos, os mesmos nos dois sistemas.",
      "Mostra a incerteza junto com o número."]]
  },
  ml: {
    explica: ["O que é vazamento de dados, e por que ele engana?", [
      "É quando o treino usa uma informação que não existiria na hora de prever.",
      "A nota no teste sobe, e o modelo falha no uso real.",
      "Para evitar, separa treino e teste antes de preparar os dados."]],
    aplica: ["Um modelo que detecta fraude tem 99% de acerto. O que você pergunta antes de comemorar?", [
      "Quantos casos são fraude, e quanto acerta um modelo que sempre diz \"não\".",
      "Quais são a precisão e o recall.",
      "Quanto custa cada tipo de erro."]]
  },
  redes: {
    explica: ["Como você explica atenção para alguém que não é da área?", [
      "Cada palavra olha para as outras e dá um peso diferente a cada uma.",
      "Assim, o sentido de uma palavra passa a depender do contexto.",
      "Em um GPT, cada posição só olha para ela mesma e para o que veio antes."]],
    aplica: ["Por que mandar o documento inteiro ao modelo custa caro e nem sempre melhora a resposta?", [
      "Você paga por token, e mais texto demora mais.",
      "Na atenção comum, a conta cresce com o quadrado do tamanho do texto.",
      "Trecho irrelevante atrapalha: menos texto, e o certo, costuma ganhar."]]
  },
  llm: {
    explica: ["Como um LLM \"usa uma ferramenta\", se ele só gera texto?", [
      "Você descreve as ferramentas e os parâmetros junto com o pedido.",
      "O modelo devolve um pedido estruturado, e quem executa é o seu código.",
      "O resultado volta para o modelo, que continua a resposta."]],
    aplica: ["O seu aplicativo lê notas fiscais com um LLM, e a conta triplicou. O que você olha, e o que muda?", [
      "Mede os tokens de entrada e de saída de cada chamada.",
      "Corta histórico e contexto que não ajudam, e usa cache.",
      "Testa um modelo menor e confere se a qualidade se mantém."]]
  },
  rag: {
    explica: ["Qual é o caminho de uma pergunta até a resposta em um RAG?", [
      "Antes de tudo, os documentos são divididos e indexados.",
      "A pergunta busca os trechos mais relevantes.",
      "O modelo responde com base nos trechos e cita a fonte.",
      "Se nada serve, o sistema diz que não encontrou."]],
    aplica: ["O seu RAG erra 3 de cada 10 perguntas. Como você descobre se a culpa é da busca ou do modelo?", [
      "Olha se o trecho certo estava entre os recuperados.",
      "Se não estava, melhora a divisão dos documentos ou a busca.",
      "Se estava, melhora as instruções, o contexto ou o modelo."]]
  },
  evals: {
    explica: ["Por que começar lendo respostas, e não escolhendo uma métrica?", [
      "A leitura mostra quais falhas existem de verdade.",
      "Agrupar as falhas por causa diz o que corrigir primeiro.",
      "Uma métrica genérica pode não medir o que importa para quem usa."]],
    aplica: ["O seu juiz de IA concorda com você em 90% dos casos. Dá para confiar?", [
      "Depende: se quase tudo é bom, aprovar tudo já dá 90%.",
      "Mede separado o acerto nos casos bons e nos ruins.",
      "Confere em casos rotulados que não foram usados para ajustar o juiz."]]
  },
  agentes: {
    explica: ["Qual é a diferença entre um fluxo e um agente, e quando você escolhe cada um?", [
      "No fluxo, o seu código define os passos.",
      "No agente, o modelo decide o próximo passo, em um ciclo com ferramentas.",
      "Começa pelo fluxo, e usa agente quando não dá para prever os passos."]],
    aplica: ["Um agente vai responder e-mails de clientes e pode dar reembolso. Que limites você coloca?", [
      "Reembolso pede aprovação de uma pessoa ou tem um teto de valor.",
      "Há limite de passos e de custo, e um jeito de parar.",
      "Cada ação fica registrada, e a taxa de sucesso é medida em testes repetidos."]]
  },
  producao: {
    explica: ["O que precisa estar registrado para você investigar uma resposta ruim de ontem?", [
      "A pergunta, os trechos buscados e a resposta.",
      "A versão do prompt e do modelo.",
      "O tempo, os tokens e o custo.",
      "Nenhum dado pessoal além do necessário."]],
    aplica: ["O provedor do modelo ficou fora do ar por uma hora. O que a pessoa vê no seu sistema?", [
      "Não uma tela travada: a chamada tem um tempo limite.",
      "O sistema tenta de novo com intervalo crescente, um número limitado de vezes.",
      "Há um plano B: outro modelo ou uma mensagem clara."]]
  },
  seguranca: {
    explica: ["O que é injeção de prompt indireta, e por que uma frase no prompt não resolve?", [
      "A instrução maliciosa vem dentro de um conteúdo que o sistema lê.",
      "O modelo não separa com segurança o que é dado e o que é ordem.",
      "A defesa é limitar permissões e o estrago possível."]],
    aplica: ["Você quer guardar as conversas das pessoas para melhorar o sistema. O que a LGPD pede que você pense?", [
      "Para qual finalidade, e com qual base legal.",
      "Guardar só o necessário, por um prazo definido.",
      "Informar a pessoa e atender pedidos de acesso e de exclusão.",
      "Quem mais recebe os dados, como o provedor do modelo."]]
  },
  abertos: {
    explica: ["Quando ajuste fino é a resposta errada?", [
      "Quando falta informação que muda: isso pede busca.",
      "Quando ninguém mediu ainda um bom prompt com exemplos.",
      "Quando não há bons dados nem uma avaliação para comparar."]],
    aplica: ["Uma clínica quer usar IA sem mandar dados para fora. O que você propõe, e o que avisa?", [
      "Um modelo aberto, em um servidor controlado pela clínica.",
      "Quantização reduz a memória, com alguma perda de qualidade.",
      "Compara com um modelo grande usando dados inventados, e avisa o custo de manter."]]
  },
  final: {
    explica: ["Conte o seu projeto final em 60 segundos.", [
      "Quem tinha o problema, e qual era.",
      "O que você construiu, em uma frase.",
      "Um resultado com número verdadeiro.",
      "Uma decisão difícil, e o motivo."]],
    aplica: ["Um entrevistador pergunta: \"por que não resolver isso com uma planilha?\". O que você responde sobre o seu projeto?", [
      "O que a solução simples não fazia.",
      "Quanto custa a sua solução e o que ela economiza.",
      "Em que caso você mudaria de ideia."]]
  }
};
