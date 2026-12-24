// Como cada competência aparece em anúncio de vaga, em português e em inglês. Uma competência por linha, termos separados por ponto e vírgula.
// Os termos estão em minúsculas e sem acento. Antes de comparar, faça o mesmo com o anúncio e junte os espaços repetidos, sem apagar pontuação.
// Só vale palavra inteira. Letra, número, "+" e "#" contam como parte da palavra: assim "linguagem c" não casa com "linguagem c#".
// Ficaram de fora, por causar engano: "redes" (sociais), "estatistica" e "matematica" (cursos aceitos), "lgpd" (rodapé), "lora" (rádio ou ajuste de modelo),
// "mcp" (certificação antiga), "solid" (inglês), "unity" (Unity Catalog), "qa", "ui", "js", "soc", "tuning", "kotlin" (também usado em servidor) e "perifericos" sozinhos.
// "excel" ficou, porque é o nome que os anúncios usam. Em texto em inglês, o verbo "to excel" pode casar por engano.
{
const T = `
logica|logica de programacao;raciocinio logico;logica computacional;pensamento computacional;programming logic;logical thinking;logical reasoning;programming fundamentals
python|python;python3
codigo|clean code;codigo limpo;codigo legivel;boas praticas de programacao;boas praticas de desenvolvimento;boas praticas de codigo;code review;code reviews;revisao de codigo;principios solid;conceitos de solid;solid principles;orientacao a objetos;programacao orientada a objetos;poo;oop;object-oriented;object oriented;design patterns;padroes de projeto;refatoracao;refactoring
testes|testes unitarios;teste unitario;testes automatizados;testes de unidade;testes de integracao;unit tests;unit testing;integration tests;automated tests;automated testing;tdd;pytest;jest;vitest;junit;mockito;testing library
git|git;github;gitlab;bitbucket;gitflow;git flow;controle de versao;versionamento de codigo;version control;pull request;pull requests
terminal|linha de comando;command line;shell script;shell scripts;shell scripting;scripts shell;scripts em shell;shellscript;bash;terminal linux
algoritmos|estrutura de dados;estruturas de dados;data structures;complexidade de algoritmos;logica e algoritmos;algoritmos e logica;leetcode;hackerrank
iacodigo|github copilot;claude code;copilot e cursor;cursor e copilot;copilot, cursor;cursor, copilot;copilot/cursor;cursor/copilot;copilot ou cursor;cursor ou copilot;cursor ai;codex;agentes de codigo;coding agents;ai coding tools;ai coding assistants;ai-assisted development;ai-assisted coding;assistentes de codigo;ferramentas de ia para programar;ferramentas de ia no desenvolvimento;desenvolvimento assistido por ia;programacao assistida por ia;vibe coding
comunicar|boa comunicacao;otima comunicacao;excelente comunicacao;comunicacao clara;comunicacao escrita;comunicacao oral;comunicacao verbal;comunicacao assertiva;habilidade de comunicacao;habilidades de comunicacao;capacidade de comunicacao;facilidade de comunicacao;comunicativo;comunicativa;elaborar documentacao;elaboracao de documentacao;communication skills;good communication;clear communication;written communication;written and verbal
time|trabalho em equipe;trabalhar em equipe;trabalho em time;trabalhar em time;trabalho colaborativo;espirito de equipe;metodologias ageis;metodologia agil;metodos ageis;time agil;times ageis;cerimonias ageis;scrum;kanban;sprint;sprints;jira;trello;teamwork;team player;agile
ingles|ingles;english
carreira|link do portfolio;seu portfolio;portfolio atualizado;portfolio online;portfolio de projetos;link do github;perfil no github;linkedin atualizado;teste tecnico;desafio tecnico;entrevista tecnica;your portfolio;link to your github;technical interview;take-home;coding challenge;technical challenge
html|html;html5;css;css3;html/css;flexbox;css grid;tailwind;tailwindcss;bootstrap;sass;scss;layout responsivo;layouts responsivos;design responsivo;paginas responsivas;interfaces responsivas;responsive design;responsive layouts
js|javascript;js/ts;javascript/typescript;ecmascript;es6
ts|typescript;js/ts
react|react;reactjs;react.js;react js;next.js;nextjs;next js;redux;react hooks
webqual|acessibilidade web;acessibilidade digital;boas praticas de acessibilidade;acessibilidade e performance;performance e acessibilidade;wcag;a11y;web accessibility;accessibility standards;core web vitals;lighthouse;performance web;web performance;frontend performance;front-end performance;seo tecnico
apis|api;apis;restful;graphql;openapi;swagger;fastapi;postman;webhook;webhooks;web services;webservices;servicos rest
node|node;node.js;nodejs;node js;nestjs;nest.js;express.js;expressjs
java|java
spring|spring;spring boot;springboot;hibernate;jpa
arquitetura|arquitetura de software;arquitetura de sistemas;arquitetura limpa;clean architecture;arquitetura hexagonal;hexagonal architecture;software architecture;system design;systems design;microsservicos;microservicos;micro servicos;microservices;sistemas distribuidos;distributed systems;domain-driven design;domain driven design;ddd;orientada a eventos;event-driven;mensageria;message queues
mobile|react native;desenvolvimento mobile;desenvolvedor mobile;desenvolvedora mobile;mobile development;mobile developer;aplicativos moveis;aplicativos mobile;apps moveis;apps mobile;mobile apps;mobile applications;aplicativos hibridos;ios e android;android e ios;ios and android;android and ios
android|android nativo;native android;desenvolvimento android;desenvolvedor android;desenvolvedora android;android development;android developer;android studio;android sdk;jetpack compose;apps android;aplicativos android;aplicativo android;android apps;android applications;kotlin para android;kotlin for android;android com kotlin;android with kotlin;android (kotlin;android/kotlin;kotlin/android;android e kotlin;kotlin e android;kotlin e jetpack;kotlin e swift;kotlin ou swift;swift e kotlin;swift ou kotlin;kotlin/swift;swift/kotlin;kotlin
publicaapp|publicacao de aplicativos;publicacao de apps;publicacao nas lojas;publicacao em lojas;publicar nas lojas;publicacao na google play;publicacao na play store;publicacao na app store;publicacao app store;google play console;play console;app store connect;testflight;fastlane;app store submission;app release;app releases;publishing apps
defeitos|casos de teste;caso de teste;cenarios de teste;cenarios de testes;plano de teste;plano de testes;planos de teste;planos de testes;testes manuais;testes funcionais;testes exploratorios;testes de regressao;teste de software;testes de software;qualidade de software;reporte de bugs;reportar bugs;registro de bugs;relato de defeitos;analista de qa;analista de testes;quality assurance;test cases;test plans;manual testing;software testing;bug reports;exploratory testing;regression testing;ctfl;istqb
testeauto|automacao de testes;automacao de teste;testes de interface;testes e2e;testes end-to-end;testes de ponta a ponta;playwright;cypress;test automation;automation testing;e2e tests;e2e testing;end-to-end tests;end-to-end testing;ui testing
sql|sql;postgresql;postgres;mysql;mariadb;sqlite;sql server;t-sql;banco de dados relacional;bancos de dados relacionais;bancos relacionais;conhecimento em banco de dados;conhecimentos em banco de dados;conhecimento em bancos de dados;nocoes de banco de dados;modelagem de dados;modelagem relacional;relational database;relational databases;data modeling;data modelling
analise|analise de dados;analise exploratoria;analisar dados;tratamento de dados;limpeza de dados;extracao de dados;pandas;numpy;jupyter;data analysis;data analytics;exploratory analysis;data cleaning
planilhas|excel;google sheets;google planilhas;planilha;planilhas;spreadsheets;tabela dinamica;tabelas dinamicas;pivot tables;procv;vlookup;pacote office;power bi;powerbi;dax;power query;looker studio;data studio;ferramentas de bi;ferramenta de bi;paineis de bi;dashboards de bi;bi tools;business intelligence
estatistica|estatistica descritiva;estatistica basica;estatistica aplicada;estatistica inferencial;conhecimento em estatistica;conhecimentos em estatistica;conhecimentos de estatistica;nocoes de estatistica;conceitos de estatistica;conceitos estatisticos;analise estatistica;analises estatisticas;metodos estatisticos;modelos estatisticos;inferencia estatistica;teste de hipotese;testes de hipotese;testes de hipoteses;teste a/b;testes a/b;a/b test;a/b tests;a/b testing;statistical analysis;statistical methods;statistical modeling;hypothesis testing;descriptive statistics;estatistica
historias|storytelling com dados;storytelling de dados;data storytelling;visualizacao de dados;visualizacoes de dados;data visualization;dataviz;apresentacao de insights;apresentar insights;comunicar insights;apresentacao de analises;presenting insights;communicate insights;matplotlib;seaborn
pipelines|pipeline de dados;pipelines de dados;data pipeline;data pipelines;etl;elt;etl/elt;airflow;dbt;ingestao de dados;data ingestion;data warehouse;data lake;data lakes;data lakehouse;lakehouse;orquestracao de dados;data orchestration
bigdata|spark;pyspark;big data;databricks;hadoop;processamento distribuido;distributed processing;distributed computing;grandes volumes de dados;large datasets
matematica|algebra linear;linear algebra;calculo diferencial;calculo numerico;probabilidade e estatistica;estatistica e probabilidade;probability and statistics;modelagem matematica;mathematical modeling;otimizacao matematica;base matematica;multivariable calculus
ml|machine learning;aprendizado de maquina;aprendizagem de maquina;scikit-learn;scikit learn;sklearn;xgboost;lightgbm;modelo preditivo;modelos preditivos;modelagem preditiva;predictive models;predictive modeling;modelos de ml;ml models
redesneurais|redes neurais;neural network;neural networks;deep learning;aprendizado profundo;pytorch;tensorflow;keras;transformers;visao computacional;computer vision
mlops|mlops;ml ops;mlflow;modelos em producao;deploy de modelos;implantacao de modelos;monitoramento de modelos;versionamento de modelos;models in production;model deployment;model monitoring;model serving;model registry;feature store;kubeflow;sagemaker
llm|llm;llms;modelos de linguagem;large language model;large language models;ia generativa;inteligencia artificial generativa;generative ai;genai;gen ai;engenharia de prompt;engenharia de prompts;prompt engineering;openai;anthropic;langchain
rag|rag;retrieval-augmented generation;retrieval augmented generation;busca semantica;semantic search;busca vetorial;vector search;embeddings;banco vetorial;bancos vetoriais;banco de dados vetorial;bancos de dados vetoriais;vector database;vector databases;pgvector;qdrant;pinecone;faiss
avaliaia|avaliacao de llm;avaliacao de llms;avaliacao de ia;avaliacao de respostas de ia;avaliacao de modelos de linguagem;avaliacao de agentes;evals;llm evaluation;llm evaluations;ai evaluation;evaluating llms;llm as a judge;llm-as-a-judge;ragas;deepeval;promptfoo
agentes|agente de ia;agentes de ia;agentes autonomos;agentes de inteligencia artificial;agentes com llm;sistemas multiagentes;ai agent;ai agents;llm agents;agentic;multi-agent;langgraph;crewai;function calling;tool calling;tool use;model context protocol;servidores mcp;servidor mcp;mcp server;mcp servers;protocolo mcp
operaia|llmops;llm ops;langfuse;langsmith;ia em producao;llm em producao;llms em producao;llms in production;ai in production;observabilidade de llm;observabilidade de llms;observabilidade de ia;llm observability;custo de tokens;custos de tokens;consumo de tokens;token costs;token usage
abertos|fine-tuning;fine tuning;finetuning;ajuste fino;hugging face;huggingface;qlora;peft;ollama;vllm;llama;modelos abertos;modelos open source;modelos de linguagem abertos;open-source models;open source models;open-source llms;open-weight
linux|linux;ubuntu;debian;red hat;rhel;centos;unix;administracao de servidores;servidores linux;systemd
redes|redes de computadores;rede de computadores;infraestrutura de redes;infraestrutura de rede;fundamentos de redes;protocolos de rede;administracao de redes;administracao de rede;analista de redes;configuracao de redes;configuracao de rede;conhecimento em redes;conhecimentos em redes;conhecimento de redes;conhecimentos de redes;nocoes de redes;suporte a redes;redes locais;redes corporativas;redes tcp/ip;cabeamento estruturado;tcp/ip;dns;dhcp;vlan;vlans;roteador;roteadores;computer networking;computer networks;network administration;network protocols;networking fundamentals;routing and switching;ccna
conteiner|docker;docker compose;docker-compose;dockerfile;podman;containers;containerizacao;conteinerizacao;containerization;ci/cd;ci / cd;cicd;ci cd;integracao continua;entrega continua;continuous integration;continuous delivery;continuous deployment;github actions;gitlab ci
nuvem|aws;amazon web services;azure;gcp;google cloud;cloud computing;computacao em nuvem;servicos em nuvem;servicos de nuvem;infraestrutura em nuvem;ambiente em nuvem;ambientes em nuvem;ambiente cloud;ambientes cloud;nuvem publica;plataformas de nuvem;public cloud;cloud infrastructure;cloud services;cloud platforms;cloud environments
k8s|kubernetes;k8s;helm;eks;aks;gke;openshift;argo cd;argocd;orquestracao de containers;container orchestration
iac|terraform;opentofu;pulumi;cloudformation;iac;infraestrutura como codigo;infrastructure as code;infrastructure-as-code
observ|observabilidade;observability;prometheus;grafana;opentelemetry;monitoramento de sistemas;monitoramento de aplicacoes;monitoramento de servicos;monitoramento e alertas;application monitoring;monitoring and alerting;slo;slos;cloudwatch
hardware|manutencao de computadores;manutencao de microcomputadores;manutencao de notebooks;manutencao de equipamentos de informatica;manutencao de hardware;montagem e manutencao;montagem de computadores;formatacao de computadores;formatacao de maquinas;formatacao de notebooks;suporte a hardware;problemas de hardware;suporte de hardware;desktops e notebooks;notebooks e desktops;perifericos de informatica;impressoras e perifericos;computadores e perifericos;notebooks e perifericos;instalacao de perifericos;manutencao de perifericos;impressoras;computer hardware;hardware troubleshooting;hardware support;pc repair;windows
contas|active directory;windows server;entra id;azure ad;microsoft entra;gpo;gpos;politicas de grupo;group policy;gestao de acessos;gestao de identidades;administracao de usuarios;criacao de usuarios;servidores windows;controlador de dominio;ldap
suporte|suporte tecnico;suporte ao usuario;suporte a usuarios;suporte aos usuarios;atendimento ao usuario;atendimento a usuarios;atendimento aos usuarios;atendimento de chamados;abertura de chamados;registro de chamados;chamados tecnicos;help desk;helpdesk;service desk;suporte n1;suporte n2;suporte nivel 1;itil;glpi;technical support;user support;it support;support tickets;atendimento ao cliente;analista de suporte
banco|dba;administracao de banco de dados;administracao de bancos de dados;administrador de banco de dados;administradora de banco de dados;backup de banco de dados;backup de bancos de dados;backup de bancos;tuning de banco;tuning de banco de dados;tuning de queries;tuning de consultas;tuning de sql;sql tuning;query tuning;otimizacao de queries;otimizacao de consultas;query optimization;replicacao de banco de dados;replicacao de bancos;database administration;database administrator;database backup;database backups
automacao|automacao de processos;automacao de tarefas;automacao de fluxos;automacao de rotinas;automatizar processos;automatizacao de processos;fluxos automatizados;mapeamento de processos;n8n;power automate;zapier;make.com;low-code;low code;no-code;no code;process automation;workflow automation;process mapping;bpmn
robos|rpa;automacao robotica de processos;robotic process automation;desenvolvimento de robos;robos de automacao;robos de software;power automate desktop;pyautogui;web scraping
seguranca|seguranca da informacao;seguranca cibernetica;ciberseguranca;cyberseguranca;cybersecurity;cyber security;information security;iso 27001;iso/iec 27001;nist;phishing;politicas de seguranca;autenticacao multifator;gestao de vulnerabilidades;vulnerability management;conscientizacao em seguranca;security awareness
appsec|owasp;appsec;seguranca de aplicacoes;seguranca de aplicacao;seguranca em aplicacoes;application security;devsecops;desenvolvimento seguro;codigo seguro;secure coding;sast;dast;conhecimento em lgpd;conhecimentos em lgpd;conhecimento da lgpd;conhecimento de lgpd;nocoes de lgpd;adequacao a lgpd;projetos de lgpd;privacy by design
defesa|siem;resposta a incidentes;resposta a incidentes de seguranca;incident response;incidentes de seguranca;security incidents;monitoramento de seguranca;security monitoring;security operations;security operations center;centro de operacoes de seguranca;analista de soc;analista soc;soc analyst;equipe de soc;time de soc;operacoes de soc;ambiente de soc;soc n1;soc nivel 1;soc 24x7;blue team;threat hunting;threat intelligence;deteccao de ameacas;threat detection;edr;csirt;wazuh;mitre att&ck
invasao|pentest;pentests;pentester;teste de invasao;testes de invasao;teste de intrusao;testes de intrusao;penetration test;penetration testing;red team;hacker etico;hacking etico;ethical hacking;ethical hacker;burp suite;kali linux;metasploit;nmap;bug bounty;analise de vulnerabilidades;vulnerability assessment
pesquisaux|pesquisa com usuarios;pesquisas com usuarios;pesquisa com usuario;pesquisa de usuario;pesquisa com clientes e usuarios;entrevistas com usuarios;entrevista com usuarios;teste de usabilidade;testes de usabilidade;jornada do usuario;jornadas do usuario;ux research;ux researcher;user research;user interviews;usability testing;usability tests;user journey;user journeys;design thinking
interface|figma;ui design;ui designer;ui/ux;ux/ui;ux e ui;ui e ux;design de interface;design de interfaces;interface design;design system;design systems;wireframe;wireframes;prototipos navegaveis;prototipos de telas;prototipos de alta fidelidade;prototipacao de telas;prototipacao de interfaces;prototipagem de telas;prototipagem de interfaces;high-fidelity prototypes;adobe xd
casos|portfolio de ux;portfolio de ui;portfolio de design;portfolio com cases;portfolio com estudos de caso;portfolio com projetos de ux;portfolio de ux/ui;estudos de caso;cases de ux;cases de design;behance;ux portfolio;design portfolio;case studies
produto|gestao de produto;gestao de produtos;gestao de produtos digitais;analista de produto;estagio em produto;product discovery;discovery de produto;roadmap de produto;roadmap do produto;product roadmap;backlog do produto;backlog de produto;product backlog;priorizacao de backlog;priorizacao do backlog;gestao de backlog;backlog prioritization;historias de usuario;historias do usuario;user stories;metricas de produto;product metrics;product management;associate product manager;product manager junior;product owner junior;okr;okrs
jogo|desenvolvimento de jogos;desenvolvedor de jogos;desenvolvedora de jogos;programador de jogos;programadora de jogos;programacao de jogos;mecanicas de jogo;mecanicas de jogos;game design;game designer;level design;gameplay;game development;game developer;game programmer;game mechanics;godot
engine|unity 3d;unity3d;unity 2d;unity engine;engine unity;unity developer;desenvolvedor unity;desenvolvedora unity;programador unity;programadora unity;unity e c#;unity com c#;unity (c#);unity/c#;unity, c#;unity and c#;unity with c#;c# e unity;c# na unity;c# and unity;c#, unity;c#/unity;jogos em unity;jogos com unity;jogos na unity;games in unity;games with unity;unity ou unreal;unreal ou unity;unity or unreal;unity e unreal;unity/unreal;unity, unreal;unity ou godot;godot ou unity;unity or godot;unity
lancajogo|lancamento de jogos;lancamento de jogo;publicacao de jogos;publicacao na steam;publicado na steam;publicados na steam;lancado na steam;lancados na steam;jogo publicado;jogos publicados;jogos lancados;steamworks;itch.io;game jam;game jams;playtest;playtests;playtesting;live ops;liveops;released on steam;shipped games;shipped titles;game launch;game publishing
c|linguagem c;c/c++;c e c++;c ou c++;c, c++;c and c++;c or c++;c embarcado;embedded c;ansi c;programacao em linguagem c;c programming language;gerenciamento de memoria;memory management
eletronica|arduino;eletronica basica;eletronica digital;eletronica analogica;eletronica embarcada;conhecimento em eletronica;conhecimentos em eletronica;conhecimentos de eletronica;nocoes de eletronica;circuitos eletronicos;circuito eletronico;placas eletronicas;esquemas eletronicos;esquemas eletricos;esquematicos;sensores e atuadores;osciloscopio;multimetro;soldagem de componentes;electronic circuits;digital electronics;basic electronics;analog electronics;circuit design;schematics;sensors and actuators;oscilloscope;multimeter
iot|iot;internet das coisas;internet of things;dispositivos conectados;connected devices;mqtt;esp32;esp8266;microcontrolador;microcontroladores;microcontroller;microcontrollers;sistemas embarcados;sistema embarcado;software embarcado;embedded systems;embedded software;desenvolvimento de firmware;firmware development;firmware developer;firmware engineer;lorawan;raspberry pi`;
window.TERMOS = Object.fromEntries(T.trim().split("\n").map(l => { const i = l.indexOf("|"); return [l.slice(0, i), l.slice(i + 1).split(";")]; }));
}
// Tecnologias comuns em vagas que a Alar não ensina: [nome para mostrar, termos, competência da Alar mais próxima ou vazio].
// "Mais próxima" quer dizer por onde a pessoa já tem uma base. Não quer dizer que uma substitui a outra.
window.OUTROS_TERMOS = [
  // linguagens e frameworks
  ["PHP", ["php"], "apis"],
  ["Laravel", ["laravel"], "apis"],
  ["Symfony", ["symfony"], "apis"],
  ["WordPress", ["wordpress"], "html"],
  [".NET", [".net", "asp.net", "dotnet", ".net core", "asp.net core", "entity framework", "vb.net"], "java"],
  ["C#", ["c#", "csharp", "c sharp"], "engine"],
  ["C++", ["c++", "cpp"], "c"],
  ["Go", ["golang", "linguagem go", "go lang", "go (golang)"], "apis"],
  ["Ruby e Rails", ["ruby", "ruby on rails", "ruby/rails"], "apis"],
  ["Rust", ["rust"], "c"],
  ["Scala", ["scala"], "bigdata"],
  ["Elixir", ["elixir"], "apis"],
  ["Linguagem R", ["linguagem r", "rstudio", "r studio", "python ou r", "r ou python", "python e r", "r e python", "python/r", "r/python", "python or r", "r or python"], "analise"],
  ["Delphi", ["delphi"], ""],
  ["COBOL", ["cobol"], ""],
  ["Django", ["django"], "apis"],
  ["Flask", ["flask"], "apis"],
  // telas e aplicativos
  ["Angular", ["angular", "angularjs", "angular.js"], "react"],
  ["Vue", ["vue", "vue.js", "vuejs", "vue js", "nuxt", "nuxt.js"], "react"],
  ["Svelte", ["svelte", "sveltekit"], "react"],
  ["jQuery", ["jquery"], "js"],
  ["Flutter", ["flutter", "flutter/dart"], "mobile"],
  ["iOS nativo com Swift", ["swiftui", "ios nativo", "native ios", "linguagem swift", "swift e objective-c", "objective-c", "swift ou kotlin", "kotlin ou swift", "swift e kotlin", "kotlin e swift", "swift/kotlin", "kotlin/swift", "desenvolvedor ios", "desenvolvedora ios", "desenvolvimento ios", "ios developer", "uikit", "xcode"], "mobile"],
  ["Ionic", ["ionic"], "mobile"],
  // dados
  ["Oracle", ["oracle", "pl/sql", "plsql"], "sql"],
  ["MongoDB", ["mongodb", "mongo"], "sql"],
  ["Bancos NoSQL", ["nosql", "no-sql", "apache cassandra", "dynamodb"], "sql"],
  ["Redis", ["redis"], "apis"],
  ["Elasticsearch", ["elasticsearch", "opensearch"], "rag"],
  ["Tableau", ["tableau"], "planilhas"],
  ["Qlik", ["qlik", "qlikview", "qlik sense", "qliksense"], "planilhas"],
  ["Metabase", ["metabase"], "planilhas"],
  ["VBA", ["vba", "macros em excel", "macros no excel"], "planilhas"],
  ["SAS", ["sas"], "estatistica"],
  ["Snowflake", ["snowflake"], "pipelines"],
  ["BigQuery", ["bigquery", "big query"], "sql"],
  ["Redshift", ["redshift"], "sql"],
  ["Kafka", ["kafka"], "pipelines"],
  ["Pentaho", ["pentaho"], "pipelines"],
  ["Azure Data Factory", ["azure data factory", "data factory"], "pipelines"],
  // infraestrutura
  ["RabbitMQ", ["rabbitmq"], "arquitetura"],
  ["Jenkins", ["jenkins"], "conteiner"],
  ["Azure DevOps", ["azure devops"], "conteiner"],
  ["Ansible", ["ansible"], "iac"],
  ["Zabbix", ["zabbix"], "observ"],
  ["Datadog", ["datadog"], "observ"],
  ["New Relic", ["new relic"], "observ"],
  ["Windows Server e Active Directory", ["windows server", "active directory"], "suporte"],
  ["PowerShell", ["powershell"], "terminal"],
  ["VMware", ["vmware", "vsphere"], "linux"],
  ["Splunk", ["splunk"], "defesa"],
  ["Microsoft Sentinel", ["microsoft sentinel", "azure sentinel"], "defesa"],
  ["ServiceNow", ["servicenow", "service now"], "suporte"],
  // testes e automação
  ["Selenium", ["selenium", "selenium webdriver"], "testeauto"],
  ["Robot Framework", ["robot framework"], "testeauto"],
  ["Appium", ["appium"], "testeauto"],
  ["UiPath", ["uipath"], "robos"],
  ["Automation Anywhere", ["automation anywhere"], "robos"],
  ["Blue Prism", ["blue prism"], "robos"],
  // sistemas de empresa
  ["SAP", ["sap", "abap", "s/4hana", "sap hana"], ""],
  ["TOTVS Protheus", ["totvs", "protheus", "advpl"], ""],
  ["Salesforce", ["salesforce"], ""],
  ["Power Apps", ["power apps", "powerapps"], "automacao"],
  // jogos e dispositivos
  ["Unreal Engine", ["unreal", "unreal engine"], "engine"],
  ["FreeRTOS", ["freertos", "rtos"], "iot"],
  ["STM32", ["stm32"], "iot"]
];
