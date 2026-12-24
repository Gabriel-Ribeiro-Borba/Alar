// O catálogo de competências e o grafo que liga tudo. É a espinha da plataforma: etapa, projeto, treino e vaga conversam por estes ids.
// COMPETENCIAS: [id, nome, grupo, o que a pessoa passa a conseguir fazer, competências que sustentam esta]
// LIGA: etapa -> { c: { competência: nível que a etapa pretende alcançar }, pre: [etapas que ajudam antes; "a|b" quer dizer qualquer uma] }
// Níveis: 1 fundamentos, 2 aplicação, 3 integração, 4 autonomia. O 4 depende da revisão de outra pessoa. O 5 só vem com experiência de trabalho, então a Alar não o concede.
// Perguntas, comportamento por nível e reforço ficam em dados/treino/<grupo>.json. Não mude um id: ele guarda o progresso.
{
const L = `
logica|Raciocínio em passos|base|Quebrar um problema em decisões e repetições antes de escrever código.|
python|Python|base|Escrever programas em Python que recebem dados, decidem e tratam erros.|logica
codigo|Código que outros mantêm|base|Organizar, nomear e dividir o código para outra pessoa conseguir mudar.|python/js/java/c
testes|Testes automatizados|base|Provar que o código funciona e perceber quando alguém o quebra.|python/js/java
git|Git e GitHub|base|Registrar mudanças, trabalhar em ramos e propor alterações por pull request.|
terminal|Terminal e sistema|base|Navegar, instalar e automatizar pelo terminal, entendendo arquivos e processos.|
algoritmos|Algoritmos e estruturas|base|Escolher a estrutura de dados certa e explicar o custo da solução.|logica
iacodigo|Programar com IA|base|Especificar, delegar a um agente, revisar e assumir o resultado.|git
comunicar|Comunicação profissional|base|Explicar um trabalho técnico para quem não é da área, por escrito e em voz.|
time|Trabalho em time|base|Combinar, dividir, acompanhar e entregar em partes com outras pessoas.|
ingles|Inglês técnico|base|Ler documentação, escrever e conversar sobre o próprio trabalho em inglês.|
carreira|Candidatura e entrevista|base|Apresentar evidências do que sabe em perfil, currículo e entrevista.|comunicar
html|Páginas web|software|Construir páginas que funcionam em qualquer tela e com leitor de tela.|
js|JavaScript|software|Fazer a página responder, buscar dados e tratar falhas.|logica
ts|TypeScript|software|Descrever os dados com tipos e deixar o erro aparecer antes de rodar.|js
react|Interfaces por componentes|software|Montar telas com estado, dados e componentes reaproveitáveis.|js/html
webqual|Qualidade na web|software|Medir e corrigir acessibilidade, desempenho e falhas de uma página.|html/js
apis|APIs|software|Projetar, documentar e publicar um serviço que outros sistemas usam.|python/js/java/sql
node|Servidor com Node.js|software|Criar serviços e regras de negócio em JavaScript no servidor.|js
java|Java|software|Modelar um domínio com classes e escrever programas em Java.|logica
spring|Serviços com Spring|software|Criar APIs em Java com banco, validação e testes.|java/sql
arquitetura|Decisões de arquitetura|software|Comparar alternativas, escolher e registrar o motivo e o custo.|apis
mobile|Aplicativos móveis|software|Criar um app que funciona em celulares diferentes e sem internet.|react
android|Android nativo|software|Usar recursos próprios do Android com Kotlin.|logica
publicaapp|Publicação de aplicativo|software|Levar um app da máquina à loja, com teste e atualização.|mobile/android
defeitos|Investigação de defeitos|software|Planejar testes, achar falhas e relatar de um jeito que se conserta.|
testeauto|Automação de testes de interface|software|Automatizar caminhos importantes sem criar testes que falham à toa.|js/defeitos
sql|SQL e modelagem|dados|Consultar, juntar e modelar dados em um banco relacional.|
analise|Análise de dados|dados|Ir de uma pergunta a uma resposta com dados limpos e fonte.|
planilhas|Planilhas e BI|dados|Responder perguntas da empresa com planilhas e painéis.|
estatistica|Estatística|dados|Dizer quanto dá para confiar em um número.|
historias|Comunicação com dados|dados|Escolher o gráfico e a mensagem que ajudam alguém a decidir.|analise
pipelines|Pipelines de dados|dados|Fazer dados chegarem limpos, na hora e com aviso de falha.|python/sql
bigdata|Processamento distribuído|dados|Processar volumes que não cabem em uma máquina e saber quando vale.|python/sql
matematica|Matemática aplicada|dados|Usar vetores, derivadas e probabilidade para entender modelos.|
ml|Machine learning|dados|Treinar, comparar com uma referência simples e analisar os erros.|python/estatistica
redesneurais|Redes neurais e Transformers|dados|Explicar e treinar redes pequenas, do neurônio à atenção.|ml/matematica
mlops|Modelos em produção|dados|Versionar, publicar, vigiar e voltar atrás com modelos.|ml/conteiner
llm|Aplicações com LLM|dados|Usar modelos por API com saída controlada, custo e limite conhecidos.|python
rag|Busca e RAG|dados|Fazer o modelo responder com documentos, mostrando a fonte.|llm/sql
avaliaia|Avaliação de sistemas de IA|dados|Medir acertos com um conjunto próprio antes e depois de mudar.|llm
agentes|Agentes e ferramentas|dados|Dar ferramentas a um modelo, com limites, registro e parada.|llm/apis
operaia|Operação de sistemas de IA|dados|Manter no ar com custo, latência e erro acompanhados.|llm/conteiner
abertos|Modelos abertos e ajuste|dados|Rodar e ajustar modelos pequenos e provar se compensou.|redesneurais/avaliaia
linux|Administração de Linux|infra|Configurar e manter um servidor com usuários, serviços e registros.|terminal
redes|Redes|infra|Seguir o caminho de um pacote e achar onde ele para.|
conteiner|Contêineres e entrega|infra|Empacotar uma aplicação e publicar de forma automática.|terminal/git
nuvem|Nuvem|infra|Montar serviços na nuvem com acesso mínimo e custo conhecido.|redes/conteiner
k8s|Orquestração|infra|Manter muitos contêineres de pé e atualizar sem parar.|conteiner
iac|Infraestrutura como código|infra|Criar, mudar e destruir ambientes por arquivos versionados.|nuvem/git
observ|Observabilidade|infra|Medir, alertar e investigar um sistema no ar.|conteiner/linux
hardware|Diagnóstico de computadores|infra|Encontrar a peça ou configuração que causa o problema.|
suporte|Atendimento técnico|infra|Entender, resolver, registrar e evitar que o chamado volte.|comunicar
contas|Contas e acessos em Windows|infra|Cuidar de quem entra, do que cada pessoa acessa e de como voltar atrás.|suporte
banco|Administração de bancos|infra|Fazer cópia, recuperar, acelerar e proteger um banco.|sql/linux
automacao|Automação de processos|infra|Mapear um processo e tirar dele a parte repetida.|logica
robos|Robôs de processo|infra|Automatizar telas e arquivos com registro, retomada e aviso.|python/automacao
seguranca|Fundamentos de segurança|seguranca|Reconhecer ameaças comuns e reduzir o risco com medidas simples.|
appsec|Segurança de aplicações e dados pessoais|seguranca|Achar e corrigir falhas do próprio sistema e cuidar de dados pessoais.|seguranca
defesa|Defesa e resposta|seguranca|Investigar alertas, reconstruir o ocorrido e recomendar ação.|seguranca/redes/linux
invasao|Teste de invasão autorizado|seguranca|Testar um alvo autorizado, com escopo, e relatar a correção.|seguranca/redes
pesquisaux|Pesquisa com usuários|criacao|Observar e entrevistar pessoas para entender o problema real.|comunicar
interface|Design de interface|criacao|Desenhar telas consistentes, acessíveis e possíveis de construir.|
casos|Estudo de caso de design|criacao|Mostrar problema, processo, decisão e resultado de um projeto.|pesquisaux/interface
produto|Decisão de produto|criacao|Escolher o que construir, por quê, e como saber se deu certo.|comunicar
jogo|Desenvolvimento de jogos|criacao|Criar uma mecânica divertida, terminar e ajustar jogando.|logica
engine|Jogos com Unity|criacao|Montar uma fase com C#, física, interface e som.|jogo
lancajogo|Lançamento de jogo|criacao|Publicar, ouvir jogadores e melhorar o que atrapalha.|jogo
c|Linguagem C e memória|criacao|Programar perto da máquina, com memória e limites sob controle.|logica
eletronica|Eletrônica básica|criacao|Ligar sensores e atuadores com segurança e medir o resultado.|
iot|Dispositivos conectados|criacao|Enviar dados de um dispositivo e lidar com queda de rede e energia.|eletronica/redes`;
window.COMPETENCIAS = L.trim().split("\n").map(l => { const [id, n, g, d, pre] = l.split("|"); return { id, n, g, d, pre: pre ? pre.split("/") : [] }; });
window.GRUPOS = { base: "Base de quem trabalha com tecnologia", software: "Software", dados: "Dados e IA", infra: "Infraestrutura e operação", seguranca: "Segurança", criacao: "Design, produto, jogos e dispositivos" };
window.NIVEIS = [
  ["Ainda não começou", "Nenhuma evidência por enquanto."],
  ["Fundamentos", "Explica os conceitos e faz tarefas pequenas com orientação."],
  ["Aplicação", "Resolve problemas conhecidos com pouca ajuda e confere o resultado."],
  ["Integração", "Junta competências em um projeto, decide e explica o que trocou pelo quê."],
  ["Autonomia", "Lida com problema aberto e teve o trabalho revisado por outra pessoa."],
  ["Prática profissional", "Responde por sistemas e pessoas no trabalho real. Só a experiência traz, então a Alar não concede."]
];
const X = `
partida|llm:1 comunicar:1|
logica|logica:2|
python|python:2 logica:2|
git|git:2 terminal:1|
dados|sql:2 analise:2|
pyprof|python:3 codigo:2 testes:2|python git
apis|apis:2 python:2|python dados
nuvem|conteiner:2|git
dev-ia|iacodigo:2|git
matematica|matematica:2|
ml|ml:2 estatistica:1|python dados
redes|redesneurais:2|ml matematica
llm|llm:2|python
rag|rag:2 llm:3|llm dados
evals|avaliaia:2|rag
agentes|agentes:2|llm apis
producao|operaia:2|nuvem llm
seguranca|appsec:2|apis|
abertos|abertos:2|redes evals
final|carreira:3 comunicar:3|
web|html:2|
js|js:2|web|
ts|ts:2|js
react|react:2|js
front-prof|webqual:2 testes:2|js
node|node:2 apis:2|js dados
java|java:2|logica
spring|spring:2 apis:2|java dados
algoritmos|algoritmos:2|python|js|java|c
arquitetura|arquitetura:2|apis|node|spring
rnative|mobile:2|react
android|android:2|logica
loja|publicaapp:2|rnative|android
planilhas|planilhas:2 analise:2|
estatistica|estatistica:2|
historias|historias:2 comunicar:2|planilhas|dados
pipelines|pipelines:2|python dados
spark|bigdata:2|python dados
mlops|mlops:2|ml git
linux|linux:2 terminal:2|
redes-comp|redes:2|
k8s|k8s:2|nuvem|linux
iac|iac:2|nuvem|cloud-prof
observ|observ:2|nuvem|linux
cloud-prof|nuvem:2|redes-comp|nuvem|git
seg-base|seguranca:2|
soc|defesa:2|seg-base redes-comp linux
pentest|invasao:2|seg-base redes-comp
qa-base|defeitos:2|
qa-auto|testeauto:2 testes:2|js qa-base
ux-base|pesquisaux:2|
figma|interface:2|
ux-port|casos:2 comunicar:2|ux-base figma
agil|time:2|
produto-base|produto:2|
godot|jogo:2|logica
unity|engine:2|godot
jogo-pub|lancajogo:2|godot
c|c:2|logica
arduino|eletronica:2|
esp32|iot:2|arduino
hardware|hardware:2|
suporte|suporte:2|
dominio|contas:2|suporte redes-comp
dba|banco:2|dados
automacao|automacao:2|
rpa|robos:2|python automacao
chegada|carreira:3 comunicar:3|
ingles|ingles:2|
carreira|carreira:2 comunicar:2|`;
// No grafo, espaço separa etapas que valem todas e barra separa alternativas
window.LIGA = Object.fromEntries(X.trim().split("\n").map(l => { const [e, c, ...p] = l.split("|"), pre = p.filter(Boolean); return [e, { c: Object.fromEntries(c.split(" ").map(x => { const [k, n] = x.split(":"); return [k, +n]; })), pre: pre.length > 1 ? [pre.join("|")] : (pre[0] || "").split(" ").filter(Boolean) }]; }));
}
