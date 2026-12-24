// Famílias e carreiras. O formato está em docs/DATABASE.md, seção "Carreiras". Salário, dia a dia e porta de entrada ficam em areas.js.
// FAMILIAS: cada área aparece em uma família só. outras: carreiras sem trilha própria e a área da Alar por onde começar.
// CARREIRAS: uma ficha por área. fontes: só páginas ou arquivos abertos em 24/12/2026, base das tarefas. Os níveis seguem o quadro britânico onde ele está citado com níveis e são síntese da Alar nas outras fichas. Nomes de vaga, limites, cuidados e experimentos são redação da Alar.
// Prefixo UK: textos do quadro de carreiras digitais do governo britânico, lidos em uma cópia pública no GitHub que não é oficial. Prefixo MT: descrições de cargo da empresa Made Tech.
{
const V = "2026-12-24";
const UK = "https://github.com/uk-gdad/uk-gdad/tree/main/uk-gdad-pcf-role-summaries/locales/en-gb/roles/";
const MT = "https://github.com/madetech/handbook/blob/main/roles/";
const MS = "https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/";
const JG = "https://github.com/jiwoo7158/game-career-map/blob/master/content/roles/";
const uk = (nome, caminho) => ["Quadro de carreiras do governo britânico, cópia pública: " + nome, UK + caminho];
const NOME = "Experimente por 30 minutos";

window.FAMILIAS = [
{ id: "software", nome: "Engenharia de software", d: "Quem constrói, testa e mantém sites, aplicativos e sistemas.", areas: ["front", "back", "full", "mobile", "qa"], outras: [
  ["Desenvolvimento desktop", "Cria programas que rodam instalados no computador, com instalador e atualização.", "back"],
  ["APIs e integração", "Faz sistemas de empresas diferentes trocarem dados sem perder nem repetir nada.", "back"],
  ["Arquitetura de software", "Decide como as partes de um sistema grande se dividem e registra o motivo. Vem depois de anos programando.", "back"],
  ["Engenharia de performance", "Mede onde um sistema gasta tempo e memória e corrige o que mais pesa.", "back"]
] },
{ id: "dados", nome: "Dados e inteligência artificial", d: "Quem transforma dados em respostas, previsões e produtos.", areas: ["analise", "ciencia", "engdados", "ml", "ia"], outras: [
  ["Analytics Engineering", "Organiza, testa e documenta as tabelas que os analistas usam.", "engdados"],
  ["Governança de dados", "Define quem é dono de cada dado, quem pode ver e como a qualidade é conferida.", "analise"],
  ["Pesquisa em IA", "Estuda e testa métodos novos e publica resultados. Costuma pedir pós-graduação.", "ml"],
  ["Visualização de dados", "Desenha gráficos e painéis que deixam claro o que se sabe e o que é incerto.", "analise"]
] },
{ id: "infra", nome: "Infraestrutura, nuvem e operações", d: "Quem mantém redes, servidores, bancos e entregas funcionando.", areas: ["infra", "cloud", "devops", "dba"], outras: [
  ["Redes", "Projeta e conserta a ligação entre computadores, filiais e internet.", "infra"],
  ["Engenharia de plataforma", "Monta ferramentas internas para os times publicarem sozinhos e com segurança.", "devops"],
  ["Virtualização", "Divide máquinas físicas em ambientes separados, fáceis de copiar e recriar.", "infra"],
  ["FinOps", "Mostra quem gasta o quê na nuvem e ajuda os times a cortar desperdício.", "cloud"]
] },
{ id: "seguranca", nome: "Segurança e privacidade", d: "Quem protege sistemas, dados e pessoas.", areas: ["seg"], outras: [
  ["Resposta a incidentes e forense", "Guarda provas, reconstrói um ataque e ajuda a empresa a voltar ao normal.", "seg"],
  ["Segurança de aplicações", "Revisa código e projeto de sistemas para achar falhas antes de publicar.", "back"],
  ["Segurança em nuvem", "Confere acessos e configurações dos serviços de nuvem e vigia mudanças perigosas.", "cloud"],
  ["Gestão de identidades e acessos", "Garante que cada pessoa tenha só o acesso de que precisa e o perca ao sair.", "infra"],
  ["Riscos, conformidade e auditoria", "Compara o que a empresa faz com regras e contratos e cobra evidências.", "seg"],
  ["Privacidade e proteção de dados", "Mapeia dados pessoais, reduz a coleta e atende aos direitos das pessoas. Mistura tecnologia e lei.", "seg"],
  ["Segurança de redes", "Separa redes, fecha portas desnecessárias e acompanha o tráfego.", "infra"],
  ["Segurança da cadeia de software", "Controla de onde vêm as bibliotecas, as senhas e os pacotes que entram no produto.", "devops"]
] },
{ id: "dispositivos", nome: "Hardware, dispositivos e robótica", d: "Quem programa e monta aparelhos que sentem e agem no mundo físico.", areas: ["embarcados"], outras: [
  ["Projeto de hardware", "Desenha placas e escolhe componentes. Costuma pedir formação em engenharia.", "embarcados"],
  ["Robótica", "Junta sensores, motores e programas para uma máquina se mover e reagir.", "embarcados"],
  ["Automação industrial", "Programa e mantém os controladores de máquinas e linhas de produção.", "embarcados"],
  ["Eletrônica digital e FPGA", "Descreve circuitos em código e os grava em chips reconfiguráveis.", "embarcados"]
] },
{ id: "produto", nome: "Design e produto", d: "Quem descobre o problema certo e decide como resolver.", areas: ["ux", "produto"], outras: [
  ["Pesquisa com usuários", "Planeja entrevistas e testes e leva ao time o que as pessoas de fato fazem.", "ux"],
  ["Documentação técnica", "Escreve guias e referências para outra pessoa conseguir usar um sistema sozinha.", "front"],
  ["Relações com desenvolvedores", "Ensina e escuta quem programa com o produto da empresa, em textos, eventos e exemplos.", "full"],
  ["Engenharia de soluções e pré-venda", "Entende o que o cliente precisa e demonstra como o produto atende, sem prometer demais.", "cloud"],
  ["Gestão de projetos e entregas", "Organiza prazo, risco e conversa entre times para o trabalho sair.", "produto"]
] },
{ id: "especiais", nome: "Áreas especializadas", d: "Tecnologia misturada com outro campo, como jogos, processos, mapas e saúde.", areas: ["jogos", "rpa"], outras: [
  ["Computação gráfica", "Programa como luz, forma e textura aparecem na tela.", "jogos"],
  ["Realidade virtual e aumentada", "Cria experiências em que a pessoa interage com o espaço ao redor.", "jogos"],
  ["Geotecnologias", "Analisa mapas, imagens de satélite e dados com localização.", "analise"],
  ["Bioinformática e informática em saúde", "Trabalha com dados biológicos ou clínicos, com exigência alta de privacidade.", "ciencia"],
  ["Computação científica", "Simula fenômenos físicos com cálculo numérico e máquinas potentes.", "ciencia"],
  ["Tecnologia financeira", "Constrói pagamentos e contas em que cada centavo precisa fechar.", "back"],
  ["Blockchain", "Programa registros compartilhados e contratos que se executam sozinhos.", "back"],
  ["Tecnologia educacional", "Cria plataformas e ferramentas para ensinar, avaliar e acompanhar quem estuda.", "full"]
] }
];

window.CARREIRAS = {
front: {
  nomes: ["Desenvolvedor front-end", "Desenvolvedor de interfaces", "Engenheiro front-end", "Desenvolvedor React"],
  tarefas: ["Transformar um desenho em página que funciona no celular e no computador.", "Buscar dados de uma API e mostrar o carregamento, a falha e a lista vazia.", "Deixar a tela usável por teclado e leitor de tela.", "Escrever testes para os caminhos mais importantes.", "Montar protótipos com o design e testar com o time.", "Rever o código de colegas e corrigir defeitos relatados."],
  onde: "Empresas de produto digital, agências, consultorias, bancos, varejo e setor público. Costuma dividir o time com design, back-end e produto.",
  niveis: ["Entrega partes de tela com orientação, segue os padrões do time e corrige falhas de acessibilidade que alguém aponta.", "Constrói telas de média complexidade por conta própria, testa o que faz e sugere mudanças no desenho.", "Define padrões para vários times, escolhe a tecnologia e ajuda outras pessoas a crescer."],
  limite: "A Alar não mostra como você lida com um código grande e antigo, com prazos de um time e com milhares de acessos. Isso aparece em estágio, trabalho ou contribuição a projetos de outras pessoas.",
  evidencias: ["Site no ar com endereço para abrir.", "Repositório com histórico de mudanças e texto explicando as escolhas.", "Relatório de acessibilidade com o antes e o depois.", "Testes que rodam a cada mudança."],
  cuidado: "Tela mal feita exclui gente. Respeite quem usa leitor de tela, celular fraco e internet lenta, e não desenhe botões que enganam.",
  especial: [["Acessibilidade", "Garante que pessoas com deficiência consigam usar o produto."], ["Desempenho web", "Mede e reduz o tempo que a página leva para abrir e responder."], ["Sistemas de design", "Mantém os componentes que todos os times usam."]],
  prova: { nome: NOME, passos: ["No computador, abra o site de um comércio do seu bairro ou da sua cidade.", "Clique com o botão direito no título principal e escolha Inspecionar. No painel, clique duas vezes no texto e troque por um título mais claro.", "Na lista de estilos ao lado, mude a cor e o tamanho desse título. Só você vê a mudança, e recarregar a página desfaz tudo.", "Aperte Ctrl, Shift e M, ou o ícone de celular do painel, e escolha 360 pixels de largura. Anote três coisas que ficaram ruins de ler ou tocar.", "Escolha uma delas e tente corrigir mudando só tamanho, espaço ou cor.", "Volte à página normal e tente chegar ao contato usando só a tecla Tab. Anote onde você se perdeu."], sinal: "Veja se você quis continuar ajustando depois do tempo, ou se mexer em detalhes pequenos cansou logo. Não achar o estilo certo de primeira é normal e não diz nada." },
  centrais: ["html", "js", "react", "webqual", "ts", "testes", "git"],
  fontes: [uk("Frontend developer", "software-development/frontend-developer")], v: V
},
back: {
  nomes: ["Desenvolvedor back-end", "Engenheiro de software", "Desenvolvedor Java", "Desenvolvedor Python"],
  tarefas: ["Escrever as regras do negócio que rodam no servidor.", "Criar e documentar APIs usadas por sites, aplicativos e outros sistemas.", "Modelar o banco de dados e melhorar consultas lentas.", "Ligar o sistema a serviços de fora, como pagamento, e tratar as falhas deles.", "Escrever testes e corrigir defeitos.", "Acompanhar o serviço no ar e investigar erros."],
  onde: "Bancos, varejo, logística, saúde, empresas de software e setor público. Trabalha perto de front-end, produto e infraestrutura.",
  niveis: ["Escreve e testa programas simples com supervisão e ajuda a corrigir falhas seguindo o procedimento do time.", "Entrega partes do produto com código limpo, seguro e testado, e cuida delas depois de publicadas.", "Entende o sistema inteiro, decide quando vale construir algo novo e responde pela estabilidade."],
  limite: "A Alar não reproduz um sistema com muitos usuários, dados reais e dinheiro em jogo, nem a escala de plantão. Um projeto pessoal mostra base, e não essa vivência.",
  evidencias: ["API no ar, com documentação e tratamento de erro.", "Modelo do banco com a explicação das escolhas.", "Testes automáticos passando no repositório.", "Registro curto de uma decisão técnica e do que ela custou."],
  cuidado: "Você decide quais dados pessoais entram, quem acessa e por quanto tempo ficam. Guarde só o necessário e nunca deixe senha em código.",
  especial: [["Pagamentos", "Trata cobrança, estorno e conferência sem perder nem duplicar valor."], ["Sistemas distribuídos", "Divide o trabalho entre muitos serviços e lida com a falha de cada um."], ["Integrações", "Liga sistemas de empresas diferentes com contratos claros."]],
  prova: { nome: NOME, passos: ["Abra no navegador brasilapi.com.br/api/cep/v1/01001000. O que aparece é a resposta de um serviço, sem tela.", "Troque o número final pelo CEP de um lugar público. Depois tente um CEP que não existe, como 00000000, e compare as respostas.", "No papel, imagine um serviço para reservar a quadra do bairro. Escreva o que ele recebe em um pedido e o que devolve quando dá certo.", "Liste cinco situações em que ele deve recusar, como horário ocupado ou data que já passou, e a mensagem de cada uma.", "Duas pessoas pedem o mesmo horário no mesmo segundo. Escreva o que o serviço faz, em ordem."], sinal: "Repare se imaginar as exceções foi divertido ou só chato. Se sentiu falta de ver algo na tela, compare com o experimento de front-end." },
  centrais: ["apis", "sql", "python", "testes", "codigo", "conteiner", "arquitetura", "git"],
  fontes: [uk("Software developer", "software-development/software-developer"), ["roadmap.sh: descrição de vaga de back-end", "https://roadmap.sh/backend/job-description"]], v: V
},
full: {
  nomes: ["Desenvolvedor full stack", "Engenheiro de software full stack", "Desenvolvedor web"],
  tarefas: ["Construir a tela, a regra no servidor e a tabela de uma mesma funcionalidade.", "Ligar a interface aos serviços e conferir se os dados chegam certos.", "Achar em qual camada está um defeito e corrigir.", "Transformar o pedido de alguém em tarefas técnicas.", "Publicar a mudança e acompanhar se funcionou.", "Rever código de colegas das duas pontas."],
  onde: "Startups, agências, empresas pequenas e times internos em que poucas pessoas cuidam do produto todo. Em empresas grandes, muitas vezes a pessoa pende para um lado.",
  niveis: ["Faz mudanças pequenas nas duas pontas, com orientação, e é mais forte em uma delas.", "Entrega uma funcionalidade do banco à tela e sabe quando pedir ajuda de um especialista.", "Define a estrutura do produto, equilibra prazo e qualidade e orienta pessoas dos dois lados."],
  limite: "A Alar não valida profundidade igual em tudo. Também não mostra como você divide a atenção quando o cliente, o defeito e o prazo chegam juntos.",
  evidencias: ["Produto no ar com cadastro, dados e tela.", "Desenho simples de como as partes conversam.", "Pull request que atravessa tela, servidor e banco.", "Registro de um defeito e da camada em que ele estava."],
  cuidado: "Quem faz tudo sozinho também erra sozinho. Peça revisão, principalmente em acesso, senha e dados pessoais.",
  especial: [["Produtos iniciais", "Tira do papel a primeira versão usável de uma ideia."], ["Ferramentas internas", "Cria sistemas para a própria empresa trabalhar melhor."], ["Integração de ponta a ponta", "Cuida para a tela, o servidor e os serviços externos combinarem."]],
  prova: { nome: NOME, passos: ["Pegue uma folha e divida em três colunas: tela, servidor e dados. O produto é uma lista de convidados para uma festa.", "Na coluna da tela, desenhe o formulário com nome e número de acompanhantes e a lista de confirmados.", "Na coluna dos dados, faça a tabela e preencha três convidados inventados.", "Na coluna do servidor, escreva o que acontece entre o toque em Confirmar e a nova linha na tabela.", "Agora chega um pedido: cada convidado pode levar no máximo dois acompanhantes, e a festa cabe 50 pessoas. Marque tudo que muda em cada coluna.", "Circule a coluna em que você passou mais tempo por vontade própria."], sinal: "Se gostou de seguir o caminho inteiro, a área combina com essa curiosidade. Se uma coluna prendeu você bem mais que as outras, vale olhar a área só dela." },
  centrais: ["js", "react", "node", "apis", "sql", "ts", "testes", "conteiner"],
  fontes: [["roadmap.sh: descrição de vaga full stack", "https://roadmap.sh/full-stack/job-description"], ["roadmap.sh: o que faz um full stack", "https://roadmap.sh/full-stack"], uk("Software developer", "software-development/software-developer")], v: V
},
mobile: {
  nomes: ["Desenvolvedor mobile", "Desenvolvedor Android", "Desenvolvedor React Native", "Desenvolvedor iOS"],
  tarefas: ["Montar telas que se ajustam a celulares, tablets e dobráveis.", "Guardar o que a pessoa estava fazendo quando ela troca de app ou perde a internet.", "Pedir permissões, como câmera e localização, só quando são necessárias.", "Medir travamento, demora e uso em segundo plano.", "Testar a versão final em aparelhos reais.", "Preparar, assinar e publicar a versão na loja."],
  onde: "Bancos, entregas, transporte, saúde, varejo e estúdios que fazem aplicativos sob encomenda. O time costuma ter design, back-end e testes.",
  niveis: ["Faz telas e correções com orientação e testa no próprio aparelho e no simulador.", "Entrega funcionalidades inteiras, cuida de falha de rede e participa da publicação.", "Decide a estrutura do app, acompanha travamentos e desempenho e orienta o time sobre as lojas."],
  limite: "A Alar não oferece aparelhos variados nem um app com muitos usuários. Publicar na loja da Apple tem exigências próprias, que você precisa conferir à parte.",
  evidencias: ["App publicado ou em teste com pessoas reais.", "Vídeo curto do app funcionando sem internet.", "Lista de aparelhos em que foi testado e o que falhou.", "Notas de versão com o que mudou e por quê."],
  cuidado: "O celular guarda a vida da pessoa. Peça o mínimo de permissões, explique o motivo e não mande notificação para prender atenção.",
  especial: [["Android nativo", "Usa Kotlin e os recursos próprios do sistema."], ["Multiplataforma", "Mantém um código para Android e iPhone."], ["Desempenho e estabilidade", "Encontra o que faz o app travar ou gastar bateria."]],
  prova: { nome: NOME, passos: ["Escolha um app de transporte, notícias ou compras do seu celular. Não use o do banco e não conclua nenhuma compra.", "Comece uma busca nele, ligue o modo avião e tente continuar. Anote o que ele mostra.", "Volte a internet, digite algo em um campo, troque de app por um minuto e retorne. O texto ainda está lá?", "Gire o aparelho e aumente a letra nas configurações do celular. Anote o que cortou ou saiu do lugar.", "No papel, redesenhe a pior tela em três versões: carregando, sem internet e com a letra grande.", "Devolva a letra ao tamanho que você usava."], sinal: "Note se deu curiosidade de descobrir por que o app se comporta assim, ou só vontade de fechar. Essas situações ocupam boa parte do trabalho." },
  centrais: ["mobile", "publicaapp", "react", "js", "ts", "android", "sql", "git"],
  fontes: [["Android Developers: qualidade básica de um app", "https://developer.android.com/docs/quality-guidelines/core-app-quality"], ["Android Developers: publicar um app", "https://developer.android.com/studio/publish"], uk("Software developer", "software-development/software-developer")], v: V
},
qa: {
  nomes: ["Analista de QA", "Analista de testes", "Testador de software", "Engenheiro de testes", "SDET"],
  tarefas: ["Ler o que foi pedido e apontar o que pode dar errado antes de o código existir.", "Escolher o que testar primeiro, conforme o risco.", "Escrever e executar casos de teste.", "Explorar o sistema sem roteiro para achar falhas inesperadas.", "Relatar um defeito com passos, resultado esperado e impacto.", "Manter testes automáticos e os dados que eles usam."],
  onde: "Empresas de software, bancos, varejo, jogos e consultorias. Pode ficar dentro do time do produto ou em um time só de testes.",
  niveis: ["Executa testes, registra resultados e aprende as técnicas com alguém ao lado.", "Escolhe a abordagem conforme o risco, explora por conta própria e acompanha a correção.", "Define a estratégia de testes de vários times e negocia os riscos mais sérios."],
  limite: "A Alar não mostra como você defende um risco diante de um prazo apertado, nem como mantém uma suíte grande por anos.",
  evidencias: ["Relatos de defeito que outra pessoa conseguiu repetir.", "Plano de teste curto com a ordem de risco.", "Suíte automática com resultado estável em várias execuções.", "Texto sobre o que você decidiu não testar e por quê."],
  cuidado: "Teste só o que você tem permissão para testar. Use dados inventados, e não dados de clientes. Relate o defeito, e não a pessoa.",
  especial: [["Automação de testes", "Escreve e mantém programas que testam outros programas."], ["Teste de desempenho", "Descobre quantas pessoas o sistema aguenta."], ["Teste de acessibilidade", "Confere se pessoas com deficiência conseguem usar o produto."]],
  prova: { nome: NOME, passos: ["Abra o app de relógio do seu celular na parte de alarmes. Escreva em uma frase o que ele promete fazer.", "Liste oito testes. Inclua dois alarmes no mesmo minuto, alarme às 00:00, nome bem comprido e repetição só em um dia da semana.", "Marque os três que causariam mais estrago se falhassem e comece por eles.", "Programe um alarme para daqui a três minutos com o volume no mínimo, bloqueie a tela e veja o que acontece.", "Escreva um relato do que mais surpreendeu: passos, o que você esperava, o que aconteceu e quem seria prejudicado.", "Peça a alguém que repita só com o seu texto. Depois apague os alarmes de teste."], sinal: "Observe se imaginar o caso estranho deu prazer e se você teve paciência para escrever com exatidão. Não achar nenhum defeito também é um resultado." },
  centrais: ["defeitos", "testeauto", "testes", "js", "sql", "comunicar", "time"],
  fontes: [uk("Quality assurance test analyst", "quality-assurance-testing/quality-assurance-test-analyst"), uk("Test engineer", "quality-assurance-testing/test-engineer")], v: V
},
analise: {
  nomes: ["Analista de dados", "Analista de BI", "Analista de negócios com dados", "Analista de indicadores"],
  tarefas: ["Conversar com quem pediu e transformar o pedido em uma pergunta clara.", "Buscar e juntar dados de fontes diferentes.", "Achar e resolver valores vazios, repetidos ou estranhos.", "Montar o modelo de dados e os cálculos do painel.", "Escolher o gráfico que responde à pergunta.", "Apresentar a conclusão e o que os dados não permitem dizer."],
  onde: "Quase todo setor: varejo, bancos, saúde, indústria, educação e governo. Pode estar em um time de dados ou dentro de uma área, como vendas.",
  niveis: ["Ajuda a preparar dados e montar gráficos, com alguém conferindo.", "Conduz a análise do pedido à conclusão e adapta a conversa para públicos diferentes.", "Define padrões de preparo e uso dos dados e influencia decisões da empresa."],
  limite: "A Alar não dá acesso a dados internos bagunçados nem a uma chefia que discorda do seu número. Também não comprova conhecimento de um setor específico.",
  evidencias: ["Análise publicada com a fonte e a consulta usada.", "Painel que outra pessoa entende sem explicação.", "Lista dos problemas achados nos dados e do que você fez com eles.", "Resumo de uma página para alguém decidir."],
  cuidado: "Gráfico pode enganar sem mentir. Mostre a escala e o tamanho da amostra, e não exponha dados que identifiquem pessoas.",
  especial: [["Análise de produto", "Estuda como as pessoas usam um site ou aplicativo."], ["Análise financeira ou comercial", "Acompanha vendas, custos e metas."], ["Dados públicos", "Responde perguntas da sociedade com bases abertas."]],
  prova: { nome: NOME, passos: ["Copie em papel ou planilha as vendas de suco de uma cantina, de segunda a sexta. Semana 1: 20, 22, 45, 21, 30. Semana 2: 18, 24, 20, 23, 31.", "O dono disse: quarta é o melhor dia, vou dobrar o estoque de quarta. Calcule a média de cada dia da semana.", "Olhe de novo os números de quarta, um por um. Escreva duas explicações possíveis para o 45.", "Desenhe um gráfico que mostre ao dono o que você viu.", "Escreva uma resposta de três frases: o que os dados mostram, o que não dá para afirmar e que dado você pediria."], sinal: "Veja se a dúvida sobre o 45 puxou você para dentro do problema. Se o melhor momento foi explicar para o dono, isso também pesa: metade do trabalho é essa conversa." },
  centrais: ["analise", "sql", "planilhas", "historias", "estatistica", "comunicar", "python"],
  fontes: [["Microsoft Learn: guia da prova PL-300, analista de dados", MS + "pl-300"], uk("Data analyst", "data/data-analyst")], v: V
},
ciencia: {
  nomes: ["Cientista de dados", "Analista de dados avançado", "Analista de modelagem", "Cientista de dados de produto"],
  tarefas: ["Transformar um problema vago em uma pergunta que os dados possam responder.", "Explorar e limpar dados, procurando falhas e vieses.", "Começar por uma solução simples para ter com o que comparar.", "Testar modelos e estudar os casos em que eles erram.", "Planejar experimentos e medir a incerteza.", "Explicar o resultado e as limitações para quem vai decidir."],
  onde: "Bancos, varejo, saúde, seguros, tecnologia, pesquisa e governo. Trabalha com engenharia de dados, produto e especialistas do assunto.",
  niveis: ["Prepara dados, faz modelos básicos e interpreta resultados com apoio do time.", "Conduz o trabalho por conta própria, escolhe o método e leva em conta as questões éticas.", "Define onde a ciência de dados vale a pena, desafia prioridades e desenvolve outras pessoas."],
  limite: "A Alar não avalia pesquisa original nem o efeito de um modelo em decisões reais. Algumas vagas pedem graduação ou pós em área quantitativa, e a trilha não substitui isso.",
  evidencias: ["Estudo que outra pessoa consegue rodar de novo.", "Comparação do modelo com uma regra simples.", "Análise dos erros, com exemplos.", "Texto que diz o que não foi possível concluir."],
  cuidado: "Um modelo pode repetir injustiças que já estavam nos dados. Confira os erros por grupo e não use previsão para decidir sozinha sobre a vida de alguém.",
  especial: [["Experimentos", "Planeja testes para saber se uma mudança causou o efeito."], ["Previsão", "Estima demanda, risco ou tempo com margem de erro."], ["Inferência causal", "Separa causa de coincidência quando não dá para fazer um teste."]],
  prova: { nome: NOME, passos: ["Pegue uma tampinha de garrafa. Antes de jogar, escreva quantas vezes em 20 você acha que ela cai com a parte lisa para cima.", "Jogue 20 vezes sobre a mesa, sempre do mesmo jeito, e anote cada resultado.", "Jogue mais 20 e compare as duas rodadas. Elas vão diferir sem você ter mudado nada.", "Com as 40 jogadas, preveja um intervalo para as próximas 20, como de 8 a 14.", "Jogue as 20 e veja se caiu no intervalo.", "Escreva duas frases: o que você já pode afirmar sobre a tampinha e o que mudaria sua opinião."], sinal: "Repare se você quis jogar mais para ter certeza e se conviver com um talvez incomodou. A área é feita de respostas com margem de erro." },
  centrais: ["estatistica", "python", "ml", "analise", "sql", "historias", "matematica"],
  fontes: [uk("Data scientist", "data/data-scientist"), ["Made Tech: descrição de cientista de dados sênior", MT + "senior_data_scientist.md"]], v: V
},
engdados: {
  nomes: ["Engenheiro de dados", "Desenvolvedor de ETL", "Analista de engenharia de dados", "Analista de ETL"],
  tarefas: ["Levar dados de sistemas de origem até o lugar da análise.", "Escrever as transformações que limpam e juntam tabelas.", "Agendar as cargas e avisar quando uma falha.", "Trocar processos manuais por processos que se repetem sozinhos.", "Controlar quem pode ver cada dado.", "Documentar de onde veio cada coluna.", "Melhorar cargas lentas ou caras."],
  onde: "Empresas com muitos dados: bancos, varejo, telecomunicações, tecnologia e consultorias. Atende analistas, cientistas e times de produto.",
  niveis: ["Implementa cargas desenhadas por alguém mais experiente e documenta as transformações.", "Desenha fluxos, reaproveita o que existe e melhora desempenho e qualidade.", "Define padrões, coordena times e responde por muitos fluxos que dependem uns dos outros."],
  limite: "A Alar não oferece volume de empresa nem a conta de uma nuvem corporativa. Um pipeline pessoal prova método, e não experiência com centenas de cargas.",
  evidencias: ["Pipeline que rodou sozinho por vários dias, com registro.", "Teste que barra dado errado.", "Documento da origem e do sentido de cada coluna.", "Comparação medida entre duas formas de processar."],
  cuidado: "Dados pessoais se espalham a cada cópia. Copie menos, controle o acesso e apague o que perdeu a finalidade.",
  especial: [["Dados em tempo real", "Processa eventos enquanto eles acontecem."], ["Modelagem analítica", "Organiza tabelas para a empresa inteira usar a mesma definição."], ["Plataforma de dados", "Cuida das ferramentas em que os outros times trabalham."]],
  prova: { nome: NOME, passos: ["Copie duas listas de clientes. Loja A: Ana Souza, 11 98888-0001; João Lima, 11 98888-0002; ana souza, 11988880001. Loja B: Ana S., 11 98888 0001; Bia Reis, sem telefone; João Lima, 11 97777-0002.", "Escreva regras para juntar tudo em uma lista só. Diga como o nome e o telefone devem ficar.", "Aplique as regras à mão, na ordem em que escreveu, e veja quantos clientes sobraram.", "Separe em outra lista os casos que a regra não resolve. São os dois João Lima a mesma pessoa?", "Agora a Loja B manda a mesma lista de novo, por engano. Siga suas regras outra vez e confira se nada duplicou.", "Escreva o aviso que você gostaria de receber quando algo assim acontecer."], sinal: "Observe se ajustar a regra até ela aguentar o caso estranho deu satisfação. Quase ninguém vê esse trabalho quando ele dá certo. Pense se isso incomoda você." },
  centrais: ["pipelines", "sql", "python", "bigdata", "conteiner", "nuvem", "testes", "codigo"],
  fontes: [["Microsoft Learn: guia da prova DP-700, engenharia de dados", MS + "dp-700"], uk("Data engineer", "data/data-engineer")], v: V
},
ml: {
  nomes: ["Engenheiro de machine learning", "Engenheiro de MLOps", "Desenvolvedor de machine learning"],
  tarefas: ["Preparar o ambiente em que os modelos são treinados.", "Treinar, comparar e escolher o modelo que serve ao uso.", "Colocar o modelo no ar e ligá-lo aos sistemas da empresa.", "Testar se ele atende ao desempenho combinado antes de publicar.", "Vigiar o modelo em uso e treinar de novo quando ele piora.", "Registrar versões de dados, código e modelo."],
  onde: "Empresas que já têm dados e produto rodando: bancos, varejo, tecnologia, indústria e saúde. Fica entre ciência de dados e engenharia.",
  niveis: ["Raro como primeiro cargo. Quem chega costuma vir de dados ou back-end e cuida de partes do processo.", "Leva modelos ao uso real, confere desempenho e segurança e os mantém funcionando.", "Define como a empresa treina, publica e fiscaliza modelos e resolve os casos mais difíceis."],
  limite: "A Alar não oferece dados de produção, placas de vídeo potentes nem meses de uso real. Você mostra o ciclo em pequena escala.",
  evidencias: ["Modelo no ar com endereço para testar.", "Registro de versões que permite voltar atrás.", "Comparação com uma regra simples.", "Aviso que dispara quando os dados mudam."],
  cuidado: "Um modelo que piora em silêncio prejudica gente. Diga onde ele falha, acompanhe o uso e deixe um caminho para a pessoa contestar.",
  especial: [["MLOps", "Automatiza treino, publicação e acompanhamento."], ["Visão computacional", "Trabalha com imagens e vídeos."], ["Recomendação", "Escolhe o que mostrar para cada pessoa."]],
  prova: { nome: NOME, passos: ["Copie para o papel 20 assuntos do seu e-mail: 10 de propaganda e 10 de outro tipo. Não copie nada que identifique alguém.", "Separe 6 de cada tipo para criar a regra e guarde os 8 restantes sem consultar.", "Crie uma regra de pontos. Por exemplo: tem número com desconto, soma 2; tem o nome de uma pessoa, tira 1. Decida a partir de quantos pontos é propaganda.", "Aplique a regra nos 8 guardados, sem mudar nada, e conte os acertos.", "Compare com a regra mais simples possível: dizer sempre propaganda.", "Escreva um assunto de propaganda que enganaria a sua regra e o que você vigiaria se ela rodasse todo dia."], sinal: "Veja se errar nos 8 guardados deu vontade de entender o motivo. Boa parte do trabalho é melhorar aos poucos e desconfiar de resultado bom demais." },
  centrais: ["ml", "mlops", "python", "conteiner", "testes", "redesneurais", "observ", "matematica"],
  fontes: [["Microsoft Learn: guia da prova DP-100, já aposentada, com as funções do cargo", MS + "dp-100"], uk("Machine learning engineer", "data/machine-learning-engineer")], v: V
},
ia: {
  nomes: ["Engenheiro de IA", "Desenvolvedor de IA generativa", "Engenheiro de LLM", "Desenvolvedor de agentes"],
  tarefas: ["Decidir se o problema precisa mesmo de um modelo de IA.", "Ligar modelos prontos a um produto por meio de APIs.", "Fazer o sistema responder com base nos documentos da empresa.", "Montar casos de teste e medir acertos antes e depois de cada mudança.", "Definir o que o modelo pode fazer sozinho e quando uma pessoa confirma.", "Acompanhar custo, demora, falhas e segurança no uso real."],
  onde: "Empresas de software, bancos, atendimento, educação, jurídico e consultorias. Muitas vezes a função fica dentro do time de back-end ou de dados.",
  niveis: ["Integra um modelo em uma tarefa limitada e segue os testes que o time já tem.", "Entrega a aplicação inteira, com busca, avaliação, registro e limite de custo.", "Escolhe onde usar IA, define a medida de sucesso e responde pelos riscos."],
  limite: "A Alar não reproduz usuários reais em volume, documentos sigilosos nem ataques de verdade. A área muda rápido, então a trilha mostra base, e não domínio de cada ferramenta nova.",
  evidencias: ["Aplicação no ar que mostra a fonte da resposta.", "Conjunto de perguntas com o resultado antes e depois.", "Registro de custo e demora por uso.", "Lista de falhas conhecidas e do que você fez com elas."],
  cuidado: "O modelo erra com segurança na voz. Mostre a fonte, avise que é IA, não envie dados pessoais sem necessidade e exija confirmação em ação que não dá para desfazer.",
  especial: [["Busca em documentos", "Faz o sistema achar o trecho certo antes de responder."], ["Avaliação", "Mede a qualidade das respostas com casos próprios."], ["Agentes", "Dá ferramentas a um modelo, com limites e registro."]],
  prova: { nome: NOME, passos: ["Pegue um texto curto de regras, como o regulamento de um condomínio, de uma biblioteca ou de um concurso.", "Escreva oito perguntas que alguém faria. Duas devem ter resposta que não está no texto.", "Ao lado de cada uma, escreva a resposta certa e a frase que a sustenta. Nas duas sem resposta, escreva: o texto não diz.", "Peça a uma pessoa que responda usando só o texto. Se você já tem acesso a um assistente de IA, repita com ele. Não cole texto com dado pessoal.", "Dê certo ou errado para cada resposta, inclusive as inventadas.", "Mude a instrução uma vez e refaça só as que falharam. Melhorou alguma e piorou outra?"], sinal: "Observe se montar o gabarito e comparar respostas prendeu você. É mais parecido com o trabalho do que conversar com o assistente." },
  centrais: ["llm", "rag", "avaliaia", "python", "apis", "agentes", "operaia", "appsec"],
  fontes: [["Microsoft Learn: guia da prova AI-102, já aposentada, com as funções do cargo", MS + "ai-102"], ["roadmap.sh: o que faz um engenheiro de IA", "https://roadmap.sh/ai-engineer"], ["Made Tech: descrição de cientista de dados sênior, com LLM e avaliação", MT + "senior_data_scientist.md"]], v: V
},
infra: {
  nomes: ["Analista de suporte", "Técnico de informática", "Analista de service desk", "Analista de infraestrutura", "Help desk"],
  tarefas: ["Atender quem está com problema, registrar e dizer o próximo passo.", "Diagnosticar falhas de computador, impressora, rede e acesso.", "Resolver o que dá e encaminhar o resto com as informações certas.", "Preparar, atualizar e proteger computadores.", "Criar contas e retirar acessos de quem saiu.", "Vigiar servidores e serviços e agir quando há aviso.", "Manter o inventário e a documentação em dia."],
  onde: "Qualquer empresa com computadores: escolas, hospitais, indústria, governo e prestadoras de serviço. Pode ser presencial, remoto ou em turnos.",
  niveis: ["Atende, registra, segue o roteiro e sabe quando passar adiante.", "Resolve casos difíceis, acha a causa do que se repete e documenta para os outros.", "Planeja a infraestrutura, cuida de fornecedores e organiza o trabalho do time."],
  limite: "A Alar não valida mão no equipamento, atendimento sob pressão nem a rotina de uma empresa com centenas de máquinas. Curso técnico, estágio e prática contam aqui.",
  evidencias: ["Base de respostas escrita por você.", "Registro de um problema, das hipóteses e da causa.", "Laboratório com servidor, cópia e restauração testada.", "Desenho de uma rede pequena com os endereços."],
  cuidado: "Você vê telas, arquivos e senhas de outras pessoas. Peça permissão, olhe só o necessário e nunca peça a senha de alguém.",
  especial: [["Redes", "Cuida de cabos, Wi-Fi, endereços e ligação entre lugares."], ["Servidores", "Mantém serviços, contas e cópias funcionando."], ["Dispositivos da empresa", "Configura e protege muitos computadores e celulares de uma vez."]],
  prova: { nome: NOME, passos: ["Uma pessoa liga: a internet não funciona, e eu tenho reunião em 20 minutos. Escreva as cinco primeiras perguntas que você faria, em ordem.", "Peça a alguém que faça o papel dela. A pessoa escolhe em segredo uma causa: Wi-Fi desligado, senha trocada, cabo solto ou site fora do ar.", "Faça as perguntas por voz, sem olhar a tela, até descobrir. Anote quantas usou.", "Transforme o que funcionou em um roteiro de uma página, com perguntas de sim ou não.", "Escreva o registro do chamado em quatro linhas: o que houve, o que você testou, a causa e o que evita repetir."], sinal: "Veja se você manteve a calma e se gostou de ver a pessoa aliviada. Se o que mais interessou foi a causa técnica, redes e servidores são um bom próximo passo." },
  centrais: ["suporte", "hardware", "redes", "contas", "linux", "seguranca", "comunicar"],
  fontes: [uk("Service desk", "it-operations/service-desk-manager"), uk("End user computing engineer", "it-operations/end-user-computing-engineer"), uk("Infrastructure operations engineer", "it-operations/infrastructure-operations-engineer"), ["Microsoft Learn: guia da prova MD-102, administração de dispositivos", MS + "md-102"]], v: V
},
cloud: {
  nomes: ["Analista de nuvem", "Engenheiro de nuvem", "Administrador de nuvem", "Analista de infraestrutura cloud"],
  tarefas: ["Criar servidores, redes e armazenamento em um provedor de nuvem.", "Definir quem acessa o quê, com a menor permissão possível.", "Aplicar regras da empresa, como bloqueios e etiquetas nos recursos.", "Vigiar o uso e ajustar o tamanho do que foi criado.", "Acompanhar o gasto com orçamento e aviso.", "Configurar cópias e testar a recuperação."],
  onde: "Empresas de tecnologia, bancos, consultorias, provedores e órgãos públicos que usam nuvem. Trabalha com redes, segurança, banco e desenvolvimento.",
  niveis: ["Cria e ajusta recursos seguindo um padrão pronto e pede revisão em rede e acesso.", "Desenha ambientes, automatiza a criação e responde por custo e disponibilidade.", "Define o padrão da empresa inteira, planeja migrações e negocia com fornecedores."],
  limite: "A Alar não dá uma conta corporativa, tráfego real nem a responsabilidade por uma fatura alta. Certificação ajuda no filtro, mas também não prova isso.",
  evidencias: ["Ambiente criado e destruído por código.", "Desenho da rede com o que fica público e o que fica fechado.", "Registro de custo com limite e aviso.", "Teste de recuperação com o tempo medido."],
  cuidado: "Um acesso aberto demais expõe dados de muita gente. Comece fechado, libere aos poucos e ponha limite de gasto antes de criar qualquer coisa.",
  especial: [["Redes em nuvem", "Liga ambientes e controla o que entra e sai."], ["Identidade e acesso", "Cuida de contas, papéis e permissões."], ["Custos", "Mostra o desperdício e propõe cortes seguros."]],
  prova: { nome: NOME, passos: ["Imagine o site de matrícula de uma escola. Em dia comum entram 200 pessoas. No dia da matrícula, entram 20 mil.", "Desenhe três caixas: site, sistema e banco de dados. Risque com vermelho as setas que ninguém de fora deve poder usar.", "Use preços inventados: cada servidor custa R$ 2 por hora, um aguenta 1.000 pessoas por dia e o banco custa R$ 50 por dia. Calcule um dia comum e o dia da matrícula.", "Calcule quanto custaria deixar o tamanho do dia da matrícula ligado por 30 dias. Proponha outra saída.", "O lugar onde está o banco parou. Escreva o que continua funcionando, de onde vem a cópia e quantas horas de matrícula se perdem.", "Resuma sua escolha para a direção da escola em cinco linhas."], sinal: "Repare se pesar custo, risco e folga pareceu um quebra-cabeça bom. Os preços aqui são de mentira, mas o tipo de escolha é o do dia a dia." },
  centrais: ["nuvem", "redes", "linux", "iac", "seguranca", "conteiner", "observ"],
  fontes: [["Microsoft Learn: guia da prova AZ-104, administração de nuvem", MS + "az-104"], ["Microsoft Learn: o que faz um administrador", "https://learn.microsoft.com/en-us/training/career-paths/administrator"], uk("Infrastructure engineer", "it-operations/infrastructure-engineer")], v: V
},
devops: {
  nomes: ["Engenheiro DevOps", "Analista DevOps", "SRE", "Engenheiro de confiabilidade"],
  tarefas: ["Montar o caminho automático que testa e publica o código.", "Criar ambientes por arquivos versionados.", "Escolher o que medir e quando acordar alguém.", "Atender incidentes e coordenar a volta do serviço.", "Escrever o que aconteceu e corrigir a causa, sem procurar culpado.", "Programar para acabar com tarefas manuais repetidas.", "Prever se o sistema aguenta o crescimento."],
  onde: "Empresas com sistemas que não podem parar: bancos, varejo on-line, tecnologia, telecomunicações. Trabalha com desenvolvimento, nuvem e segurança. Pode ter plantão.",
  niveis: ["Ajuda a construir partes da automação, com supervisão, e participa da execução mais do que do plano.", "Transforma um pedido em automação, cuida dos ambientes e destrava entregas.", "Define a estratégia de entrega e confiabilidade e orienta vários times."],
  limite: "A Alar não simula uma queda real com clientes esperando, nem o cansaço de um plantão. Você mostra que sabe montar e recuperar um ambiente pequeno.",
  evidencias: ["Entrega automática que testa e volta atrás.", "Ambiente que cai e é recriado, com o tempo anotado.", "Painel com poucos avisos úteis.", "Relato de um incidente do seu laboratório, com causa e correção."],
  cuidado: "Quem tem acesso a tudo pode derrubar tudo. Use permissão mínima, peça revisão e registre mudanças. Relato de falha não serve para expor colega.",
  especial: [["Confiabilidade", "Define quanto o serviço pode falhar e trabalha para cumprir."], ["Plataforma interna", "Cria ferramentas para os times publicarem sozinhos."], ["Entrega segura", "Coloca verificações de segurança no caminho do código."]],
  prova: { nome: NOME, passos: ["São 14h05. A loja on-line publicou uma versão nova às 14h. Os erros subiram de 1 para 40 a cada 100 pedidos. O banco de dados está normal. Marque 10 minutos no relógio.", "Escreva suas três primeiras ações, em ordem. Escolha entre voltar a versão, ler os registros, avisar o time, reiniciar tudo ou esperar.", "Escreva a mensagem para o atendimento da loja, em três frases e sem termo técnico.", "Pare o relógio. Você descobriu que faltava uma configuração que só existia no computador de uma pessoa. Escreva a linha do tempo.", "Proponha duas mudanças para isso não se repetir. Pedir mais atenção não vale.", "Transforme sua resposta em uma lista de passos que outra pessoa conseguiria seguir às três da manhã."], sinal: "Observe como você ficou com o tempo correndo e com informação incompleta. Veja também se criar a prevenção interessou mais do que apagar o incêndio: a área precisa das duas coisas." },
  centrais: ["conteiner", "linux", "iac", "observ", "k8s", "redes", "git", "python"],
  fontes: [["Google SRE Book: introdução", "https://sre.google/sre-book/introduction/"], ["Google SRE Book: plantão", "https://sre.google/sre-book/being-on-call/"], ["Microsoft Learn: guia da prova AZ-400, DevOps", MS + "az-400"], uk("DevOps engineer", "software-development/development-operations-engineer")], v: V
},
dba: {
  nomes: ["Administrador de banco de dados", "DBA", "Analista de banco de dados", "Engenheiro de banco de dados"],
  tarefas: ["Fazer cópias do banco e testar se elas voltam.", "Preparar o banco para continuar no ar quando uma máquina falha.", "Achar consultas lentas e melhorar índices e configuração.", "Criar contas e limitar o que cada uma vê e altera.", "Automatizar tarefas de rotina e avisos.", "Planejar mudanças e migrações com pouca parada."],
  onde: "Bancos, hospitais, varejo, governo, telecomunicações e consultorias. Em empresas menores, a função costuma ficar com infraestrutura ou back-end.",
  niveis: ["Acompanha as rotinas de cópia, confere avisos e faz mudanças pequenas com revisão.", "Melhora o desempenho, cuida da recuperação e apoia os times que usam o banco.", "Planeja disponibilidade e migrações e responde pelos dados mais críticos."],
  limite: "A Alar não oferece um banco enorme, com clientes conectados, nem a pressão de recuperar dados reais. O laboratório prova o procedimento.",
  evidencias: ["Recuperação cronometrada, com o que se perdeu.", "Consulta lenta com o tempo antes e depois.", "Mapa de quem acessa cada tabela.", "Roteiro de mudança com o caminho de volta."],
  cuidado: "Quem cuida do banco consegue ver tudo. Acesse só o necessário, deixe registro e proteja as cópias tanto quanto o original.",
  especial: [["Desempenho", "Estuda por que uma consulta demora e corrige."], ["Alta disponibilidade", "Mantém o banco no ar mesmo com falhas."], ["Bancos em nuvem", "Administra serviços gerenciados e migrações."]],
  prova: { nome: NOME, passos: ["Uma biblioteca anota tudo em uma lista só. Copie: Ana, tel. 1111, Dom Casmurro, 3 de maio. Ana, tel. 2222, Vidas Secas, 9 de maio. Beto, tel. 3333, Dom Casmurro, 9 de maio.", "Ache os dois problemas: qual é o telefone da Ana, e como contar quantos livros diferentes há?", "Separe em três tabelas: leitores, livros e empréstimos. Dê um número a cada leitor e a cada livro.", "Responda só pelas tabelas novas: quem já pegou Dom Casmurro?", "A cópia é feita à meia-noite. Às 15h alguém apagou os empréstimos sem querer. Escreva o que se perdeu e em que ordem você recupera.", "Mude a rotina para perder no máximo uma hora de trabalho e diga o que isso custa."], sinal: "Veja se arrumar a lista e prever o desastre deu tranquilidade ou tédio. É um trabalho em que cuidado e rotina valem mais que novidade." },
  centrais: ["banco", "sql", "linux", "observ", "seguranca", "nuvem", "python"],
  fontes: [["Microsoft Learn: guia da prova DP-300, administração de bancos", MS + "dp-300"], ["PostgreSQL: administração do servidor", "https://www.postgresql.org/docs/current/admin.html"], ["PostgreSQL: cópia e recuperação", "https://www.postgresql.org/docs/current/backup.html"]], v: V
},
seg: {
  nomes: ["Analista de segurança da informação", "Analista de SOC", "Analista de cibersegurança", "Pentester"],
  tarefas: ["Triar alertas e separar o que é ataque do que é engano.", "Investigar o que aconteceu, em que ordem e com quais contas.", "Conter um ataque e ajudar na recuperação.", "Procurar sinais de invasão que nenhum alerta pegou.", "Ajustar regras de detecção para reduzir ruído.", "Avaliar sistemas com autorização e recomendar correções.", "Explicar o risco para quem não é da área."],
  onde: "Bancos, governo, telecomunicações, hospitais, consultorias e centros que vigiam várias empresas. Pode ter turno e plantão.",
  niveis: ["Faz a triagem com roteiro, registra bem e passa adiante o que é sério.", "Investiga incidentes inteiros, melhora detecções e orienta os times.", "Define a estratégia de proteção e decide com a empresa quais riscos aceitar."],
  limite: "A Alar não mostra como você age em um ataque real nem confere sua conduta. Algumas vagas pedem certificação ou checagem de antecedentes, e isso fica fora da trilha.",
  evidencias: ["Investigação de laboratório com linha do tempo.", "Relatório de teste em alvo de treino, com a correção.", "Regra de detecção explicada, com os enganos que ela gera.", "Guia curto de proteção que alguém aplicou."],
  cuidado: "Testar sistema alheio sem autorização por escrito pode ser crime. Treine só em ambientes feitos para isso e guarde sigilo sobre o que encontrar.",
  especial: [["Defesa e monitoramento", "Vigia, investiga e responde a ataques."], ["Teste de invasão", "Procura falhas em alvos autorizados e relata a correção."], ["Segurança de aplicações", "Ajuda times a construir sistemas seguros desde o início."], ["Riscos e conformidade", "Traduz regras e contratos em controles que dá para conferir."]],
  prova: { nome: NOME, passos: ["Copie os registros. 02h11: conta da Ana, senha errada 40 vezes em um minuto. 02h12: conta da Ana entrou, de outro país. 02h15: regra nova na conta da Ana envia todos os e-mails para fora.", "Copie o resto. 08h03: Ana entrou, do escritório. 08h10: Beto errou a senha duas vezes e entrou, do escritório.", "Marque cada linha como normal, estranha ou grave e escreva o motivo.", "Conte a história em ordem, em cinco linhas. Separe o que você sabe do que você supõe.", "Escolha a primeira ação e diga o que ela pode atrapalhar. Trocar a senha basta?", "Escreva para a Ana, sem culpar e sem assustar, o que houve e o que ela precisa fazer."], sinal: "Observe se você quis mais registros para fechar a história e se aceitou não saber tudo. A rotina tem muito alerta falso, e a paciência conta tanto quanto a curiosidade." },
  centrais: ["seguranca", "defesa", "redes", "linux", "invasao", "comunicar", "python"],
  fontes: [["Microsoft Learn: guia da prova SC-200, operações de segurança", MS + "sc-200"], ["Made Tech: descrição de engenheiro de segurança líder", MT + "lead_security_engineer.md"], uk("Security architect", "architecture/security-architect")], v: V
},
embarcados: {
  nomes: ["Desenvolvedor de sistemas embarcados", "Desenvolvedor de firmware", "Engenheiro de firmware", "Desenvolvedor IoT"],
  tarefas: ["Programar microcontroladores em C, com pouca memória.", "Ler sensores e acionar motores, relés e telas.", "Ler o manual do componente e conferir o circuito com instrumentos.", "Descobrir se a falha está no programa ou na eletrônica.", "Reduzir o consumo colocando o aparelho para dormir e acordar.", "Enviar dados e lidar com a queda da rede.", "Atualizar o aparelho à distância sem inutilizá-lo."],
  onde: "Indústria, automação, agro, automotivo, equipamentos médicos, energia e segurança eletrônica. Trabalha com quem projeta a placa e quem testa na bancada.",
  niveis: ["Programa partes do aparelho, monta testes de bancada e pede ajuda para ler o circuito.", "Cuida do programa inteiro, da comunicação à atualização, e investiga falhas com instrumentos.", "Define a estrutura do produto com o time de hardware e responde por segurança e fabricação."],
  limite: "A Alar não valida soldagem, medição de bancada nem produto certificado. O simulador não mostra ruído, calor e mau contato. Muitas vagas pedem curso técnico ou engenharia.",
  evidencias: ["Vídeo do aparelho funcionando por dias.", "Esquema de ligação e lista de componentes.", "Medida de consumo com a conta da duração da bateria.", "Registro de uma falha e de como você achou a causa."],
  cuidado: "Um erro aqui pode aquecer, prender ou machucar. Não mexa com a rede elétrica sem formação, pense no que acontece quando falha e proteja os dados que o aparelho coleta.",
  especial: [["Internet das coisas", "Liga aparelhos à rede e cuida deles à distância."], ["Tempo real", "Garante resposta dentro de um prazo rígido."], ["Automotivo e industrial", "Segue normas próprias de segurança e comunicação."]],
  prova: { nome: NOME, passos: ["Um sensor mede a umidade de um vaso a cada minuto. Copie as leituras: 31, 30, 29, 30, 29, 31, 5, 30, 28, 27.", "Regra 1: a bomba liga abaixo de 30 e desliga a partir de 30. Siga leitura por leitura e conte quantas vezes ela muda de estado.", "Ligar e desligar tanto estraga a bomba. Regra 2: liga abaixo de 28 e desliga acima de 32. Refaça e conte de novo.", "O 5 foi um mau contato. Escreva uma regra que ignore uma leitura maluca sem ignorar terra seca de verdade.", "O fio do sensor se soltou e a leitura travou em 0. Escreva o que a bomba deve fazer para não alagar a casa.", "Desenhe os estados do aparelho, como parado, regando e com defeito, e as setas entre eles."], sinal: "Repare se pensar no mundo físico atrapalhando o programa deu vontade de testar com um vaso de verdade. Se cansou, pode ser só o papel: a bancada é bem mais concreta." },
  centrais: ["c", "eletronica", "iot", "logica", "redes", "linux", "git"],
  fontes: [["Embedded Engineering Roadmap: papéis e assuntos da área", "https://github.com/m3y54m/Embedded-Engineering-Roadmap"], ["Espressif: modos de economia de energia do ESP32", "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/system/sleep_modes.html"], ["Espressif: atualização à distância do ESP32", "https://docs.espressif.com/projects/esp-idf/en/stable/esp32/api-reference/system/ota.html"]], v: V
},
ux: {
  nomes: ["Product designer", "UX designer", "UI designer", "Designer de interação", "UX/UI designer"],
  tarefas: ["Observar e entrevistar pessoas para entender o problema.", "Organizar o que foi visto e levar ao time de um jeito útil.", "Desenhar o caminho inteiro da pessoa, e não só telas soltas.", "Fazer protótipos, testar e mudar o que não funcionou.", "Usar e melhorar componentes que se repetem.", "Conferir se o desenho serve a pessoas com deficiência.", "Explicar decisões e ouvir críticas."],
  onde: "Empresas de produto digital, bancos, varejo, agências, consultorias e governo. Costuma ficar no time com produto e desenvolvimento.",
  niveis: ["Trabalha com direção de alguém mais experiente, explica o que desenhou e já percebe problemas de quem usa.", "Decide a partir de evidências, conduz sessões com o time e sabe quando pedir apoio.", "Define a direção do design em vários times e cuida da qualidade e das pessoas."],
  limite: "A Alar não reproduz a negociação com um time real nem mostra o efeito do seu desenho em muitas pessoas. Projeto fictício ajuda, mas vale menos que um problema de verdade.",
  evidencias: ["Estudo de caso com o problema, o que falhou e o que mudou.", "Registro de teste com pessoas, autorizado e sem expor ninguém.", "Protótipo navegável.", "Componentes documentados com contraste conferido."],
  cuidado: "Peça consentimento antes de gravar e deixe a pessoa parar quando quiser. Não use design para empurrar gasto ou esconder a saída.",
  especial: [["Pesquisa", "Planeja estudos e transforma observação em decisão."], ["Interface", "Cuida de forma, texto, cor e consistência das telas."], ["Sistemas de design", "Mantém componentes e regras usados por muitos times."]],
  prova: { nome: NOME, passos: ["Convide alguém que queira ajudar e explique que o teste é do site, e não da pessoa. Não grave.", "Peça que ela faça uma tarefa em um site que nunca usou, como achar o horário do último ônibus no site da empresa de transporte. Peça que pense em voz alta.", "Fique em silêncio por cinco minutos. Anote o que ela tocou, onde parou e o que disse, sem ajudar.", "Escolha o ponto em que ela mais travou. Escreva a causa sem usar a palavra confuso.", "Desenhe à mão duas soluções bem diferentes para essa tela.", "Mostre as duas à pessoa e pergunte o que ela espera que aconteça em cada botão. Anote o que surpreendeu você."], sinal: "Veja como foi ficar em silêncio enquanto alguém errava e se jogar fora uma ideia sua doeu muito. Desenhar bonito não era o objetivo, então não se julgue por isso." },
  centrais: ["pesquisaux", "interface", "casos", "comunicar", "produto", "time"],
  fontes: [uk("Interaction designer", "user-centred-design/interaction-designer"), uk("User researcher", "user-centred-design/user-researcher")], v: V
},
produto: {
  nomes: ["Gerente de produto", "Product manager", "Product owner", "Analista de produto", "Associate product manager"],
  tarefas: ["Conversar com quem usa e entender o que atrapalha.", "Juntar necessidades de usuários, limites da empresa e dados de uso.", "Escolher o que fazer agora e explicar o que fica de fora.", "Definir como saber se uma entrega deu certo.", "Trabalhar com design e engenharia para achar uma solução possível.", "Acompanhar o resultado e mudar de rumo quando preciso."],
  onde: "Empresas de tecnologia, bancos, varejo, saúde, educação e governo. Fica entre negócio, design e engenharia, quase sempre sem mandar em ninguém.",
  niveis: ["Cuida de uma parte do produto, com apoio, e aprende os métodos. Muita gente chega aqui vinda de outra função.", "Leva um produto da descoberta à melhoria contínua, prioriza e mede o resultado.", "Responde por vários produtos ou por um muito arriscado, forma pessoas e define a direção."],
  limite: "A Alar não valida influência sobre pessoas, negociação com chefia nem resultado de negócio. Isso só se mostra com produto e time reais.",
  evidencias: ["Documento curto com problema, aposta e medida.", "Notas de entrevistas sem dados pessoais.", "Lista do que você decidiu não fazer e por quê.", "Resultado de algo que pessoas usaram, bom ou ruim."],
  cuidado: "O que você mede vira o que o time persegue. Cuidado com metas que viciam, excluem ou enganam, e colete só os dados que vai usar.",
  especial: [["Crescimento", "Testa mudanças para mais gente encontrar valor no produto."], ["Produto técnico", "Cuida de APIs e plataformas usadas por outros times."], ["Produto de dados", "Decide como dados e modelos viram algo útil."]],
  prova: { nome: NOME, passos: ["Escolha um serviço que você usa e que tem fila ou espera, como o posto de saúde, a lanchonete ou a secretaria da escola.", "Pergunte a uma pessoa como foi a última vez que ela usou. Não pergunte o que ela gostaria de ter. Se não houver ninguém por perto, conte a sua última vez.", "Escreva o problema em uma frase, sem citar solução. Depois liste cinco soluções, e pelo menos uma sem tecnologia.", "Você só tem duas semanas e duas pessoas. Escolha uma solução e escreva por que as outras quatro ficam de fora.", "Diga que número deve mudar, de quanto para quanto, e o que faria você desistir da ideia.", "Leia tudo em voz alta em um minuto. Se passar do tempo, corte."], sinal: "Repare em como foi dizer não a quatro ideias suas. Veja também se você gostou mais da conversa, da escolha ou da medida, porque o trabalho mistura as três." },
  centrais: ["produto", "pesquisaux", "comunicar", "analise", "time", "historias", "sql"],
  fontes: [["SVPG: descrição do cargo de gerente de produto", "https://www.svpg.com/product-manager-job-description/"], uk("Product manager", "product-and-delivery/product-manager")], v: V
},
jogos: {
  nomes: ["Programador de jogos", "Desenvolvedor de jogos", "Programador de gameplay", "Desenvolvedor Unity"],
  tarefas: ["Programar movimento, controles e regras do jogo.", "Transformar a ideia de quem projeta em algo que dá para jogar.", "Ligar a lógica à física, à animação, ao som e aos menus.", "Achar e corrigir defeitos de jogabilidade.", "Medir memória e tempo de cada quadro para o jogo não engasgar.", "Ver pessoas jogando e ajustar a dificuldade."],
  onde: "Estúdios independentes, estúdios que prestam serviço para fora, agências, educação e treinamento. Muita gente começa em projetos próprios.",
  niveis: ["Programa peças pequenas, corrige defeitos e aprende o motor com o time.", "Entrega sistemas inteiros, como combate ou inventário, e resolve desempenho.", "Define a estrutura técnica do jogo e equilibra ambição, prazo e plataforma."],
  limite: "A Alar não reproduz um estúdio com artistas, som e prazo de lançamento. Também não ensina arte e música a fundo. Um jogo pequeno e terminado mostra que você conclui.",
  evidencias: ["Jogo que abre no navegador e tem começo e fim.", "Vídeo de um minuto com o jogo em ação.", "Lista de mudanças feitas depois de ver gente jogar.", "Código organizado de uma mecânica."],
  cuidado: "Não crie mecânica que explora impulso ou criança. Use só arte e som com licença e dê crédito a quem fez.",
  especial: [["Jogabilidade", "Programa o que o jogador sente nas mãos."], ["Motor e gráficos", "Trabalha com imagem, memória e velocidade."], ["Ferramentas", "Cria programas que ajudam artistas e projetistas do time."]],
  prova: { nome: NOME, passos: ["Desenhe um tabuleiro de 5 por 5. Ponha uma moeda para você em um canto, a saída no canto oposto, um guarda em cima da saída e três pedras no meio. Ninguém passa pelas pedras.", "Regras: você anda uma casa por vez, na horizontal ou na vertical. Depois de cada passo, o guarda anda uma casa na sua direção. Se ele chegar à sua casa, você perde. Com 20 passos, é empate.", "Jogue cinco vezes e anote quem ganhou e em quantos passos.", "Mude uma regra só, até ficar difícil, mas possível. Por exemplo, o guarda para a cada três passos. Jogue mais cinco vezes e compare.", "Peça a alguém que jogue lendo apenas as suas regras escritas. Não explique nada.", "Escreva a regra que mais mudou a graça do jogo e a dúvida que a pessoa teve."], sinal: "Veja se ajustar a regra e testar de novo foi tão bom quanto jogar. Fazer jogos é muito mais ajuste e repetição do que jogo." },
  centrais: ["jogo", "logica", "engine", "lancajogo", "algoritmos", "git"],
  fontes: [["Mapa de carreiras em jogos, projeto aberto em coreano: programador de gameplay", JG + "gameplay-programmer.md"], ["Mapa de carreiras em jogos: programador de otimização", JG + "optimization-platform-programmer.md"], ["Mapa de carreiras em jogos: projetista de equilíbrio", JG + "balance-designer.md"]], v: V
},
rpa: {
  nomes: ["Desenvolvedor RPA", "Analista de automação", "Analista de processos e automação", "Desenvolvedor low-code"],
  tarefas: ["Acompanhar quem faz o processo e anotar cada passo e exceção.", "Decidir se vale automatizar ou só simplificar.", "Escolher entre ligar sistemas por API, por banco ou pela tela.", "Construir o robô com registro, nova tentativa e aviso.", "Testar com casos reais e com os que dão errado.", "Publicar com quem administra o ambiente e corrigir quando uma tela muda."],
  onde: "Bancos, seguradoras, contabilidade, logística, hospitais, consultorias e áreas internas com muito trabalho repetido. Também existe trabalho por projeto.",
  niveis: ["Automatiza tarefas pequenas e bem descritas e corrige robôs que pararam.", "Mapeia o processo com a área, escolhe o caminho e mantém vários robôs.", "Decide o que a empresa automatiza, cria padrões e mede o ganho."],
  limite: "A Alar não dá acesso a sistemas internos de empresa nem às licenças pagas mais comuns nas vagas. Você mostra raciocínio de processo e um robô confiável em escala pequena.",
  evidencias: ["Mapa do processo antes e depois.", "Tempo medido com uma pessoa real.", "Registro de um robô que falhou e continuou de onde parou.", "Manual de uma página para quem vai usar."],
  cuidado: "O robô usa acessos e dados de pessoas. Dê a ele uma conta própria e limitada, e converse com quem fazia a tarefa antes de mudar o trabalho dela.",
  especial: [["Automação por API", "Liga sistemas direto, sem depender da tela."], ["Documentos", "Lê notas, formulários e contratos e confere o que extraiu."], ["Processos", "Estuda e melhora o fluxo antes de automatizar."]],
  prova: { nome: NOME, passos: ["Escolha uma tarefa repetida sua, como renomear fotos, copiar gastos para uma planilha ou responder à mesma pergunta.", "Faça a tarefa três vezes com cronômetro e escreva cada clique ou decisão em uma linha.", "Marque com R o que é sempre igual e com D o que exigiu decidir algo.", "Escreva instruções para um robô que não entende nada além do que está escrito. Inclua o que fazer se o arquivo não existir.", "Peça a alguém que siga as instruções ao pé da letra, ou siga por conta própria, sem completar o que falta. Corrija onde travou.", "Multiplique o tempo pelo número de vezes no mês. Decida se vale automatizar, simplificar ou deixar como está."], sinal: "Observe se achar a exceção escondida deu satisfação e se você gostou de entender o trabalho de outra pessoa. Concluir que não vale automatizar também é um bom resultado." },
  centrais: ["automacao", "robos", "apis", "python", "sql", "logica", "comunicar"],
  fontes: [["Microsoft Learn: guia da prova PL-500, já aposentada, com as funções do cargo", MS + "pl-500"]], v: V
}
};
}
