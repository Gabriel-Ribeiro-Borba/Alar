// O roteiro. Cada etapa: passos (faça nesta ordem), opcoes (outros caminhos ou aprofundamento), livros, leituras e pronto (sinais de que pode seguir).
// Item: id, t(ipo) curso|video|pratica|leitura, n(ome), a(utor), l(íngua), c(usto), h(oras de esforço), u(rl), y(outube, para a imagem),
//       f(aça o quê), p(or que este), q(uem indica): [texto, url], m(ais links, quando o passo tem várias partes): [[texto, url], ...]
// No fim: LIVROS, PORTFOLIO (os três projetos de vitrine e as partes de cada um) e MARCO (quando já dá para se candidatar).
{
const CHIP = ["Lista de estudos de Chip Huyen", "https://github.com/chiphuyen/aie-book/blob/main/resources.md"];
const LAB = ["Roteiro de Maxime Labonne, Liquid AI", "https://github.com/mlabonne/llm-course"];
const GUIA = ["AI Engineering Field Guide", "https://github.com/alexeygrigorev/ai-engineering-field-guide/blob/main/awesome.md"];
const CONTRATADOS = ["Citado por quem passou em processos de IA", "https://github.com/alexeygrigorev/ai-engineering-field-guide/blob/main/interview/03-get-hired.md"];
const yt = (id, lista) => lista ? `https://www.youtube.com/playlist?list=${lista}` : `https://www.youtube.com/watch?v=${id}`;

window.FASES = [
  { id: 1, nome: "Seu primeiro programa com IA", texto: "Entender o terreno e programar em Python." },
  { id: 2, nome: "Dados que não se perdem", texto: "Git e SQL." },
  { id: 3, nome: "Sua API no ar", texto: "Um serviço que outros usam, em contêiner." },
  { id: 4, nome: "Trabalhar com IA e com modelos", texto: "Agentes de código e machine learning." },
  { id: 5, nome: "Produtos com LLM", texto: "Como eles funcionam e como usar." },
  { id: 6, nome: "IA que você consegue medir", texto: "Busca em documentos e avaliação." },
  { id: 7, nome: "Agentes em produção", texto: "Ferramentas, limites e operação." },
  { id: 8, nome: "Contratação", texto: "Segurança, o projeto final e entrevistas." }
];

window.ETAPAS = [
{ id: "partida", fase: 1, nome: "Entender o terreno", titulo: "Entenda o que é um LLM e o que faz um engenheiro de IA",
  porque: "Antes de estudar por mais de um ano, vale saber para quê. Aqui você entende como modelos de linguagem funcionam e o que a profissão pede de verdade.",
  mercado: "Vagas de quem integra IA em produtos subiram de 80% para 90% do total em 2026. As de quem treina modelos caíram de 37% para 25%.",
  passos: [
    { id: "3b1b-breve", t: "video", n: "Large Language Models explained briefly", a: "3Blue1Brown", l: "en", c: "grátis", h: .3, u: yt("LPZh9BOjkQs"), y: "LPZh9BOjkQs", f: "Assista uma vez, sem anotar nada, com legenda em português.", p: "Oito minutos que dão a ideia central, antes do vídeo longo." },
    { id: "karpathy-deep", t: "video", n: "Deep Dive into LLMs like ChatGPT", a: "Andrej Karpathy, cofundador da OpenAI", l: "en", c: "grátis", h: 6, u: yt("7xTGNNLPyMI"), y: "7xTGNNLPyMI", f: "Assista em quatro partes, com legenda em português. Anote o que não entendeu e siga.", p: "A melhor explicação pública de como um modelo nasce, do texto da internet ao assistente. Sem pré-requisito.", q: ["12 milhões de visualizações", yt("7xTGNNLPyMI")] },
    { id: "chip-pragmatic", t: "video", n: "AI Engineering, com Chip Huyen", a: "The Pragmatic Engineer", l: "en", c: "grátis", h: 1.5, u: yt("98o_L3jlixw"), y: "98o_L3jlixw", f: "Preste atenção na diferença entre engenheiro de ML e engenheiro de IA.", p: "A autora do livro de referência da área explica a profissão por dentro." }
  ],
  opcoes: [
    { id: "karpathy-uso", t: "video", n: "How I use LLMs", a: "Andrej Karpathy", l: "en", c: "grátis", h: 3, u: yt("EWvNQjAaOHw"), y: "EWvNQjAaOHw", f: "Repita os exemplos dele com os assistentes que você já usa.", g: "fundo", p: "Mostra quando confiar, quando verificar e qual ferramenta usar em cada caso." },
    { id: "janvi", t: "video", n: "De engenheira de software a engenheira de IA", a: "Janvi Kalra, hoje na OpenAI", l: "en", c: "grátis", h: 1.5, u: yt("3E_jDJST69s"), y: "3E_jDJST69s", f: "Anote o que ela construiu e como ela lidou com processos em 46 empresas.", g: "fundo", p: "Um relato real, com erros e estratégia. Ela aprendeu sozinha, construindo.", q: GUIA },
    { id: "ng-carreira", t: "video", n: "Career Advice in AI, aula de Stanford", a: "CS230, Andrew Ng e convidado", l: "en", c: "grátis", h: 2, u: yt("AuZoDsNmG_s"), y: "AuZoDsNmG_s", p: "Conselhos de carreira dados aos alunos de Stanford no fim de 2025." },
    { id: "cev-llm", sub: "3b1b-breve", t: "video", n: "LLM: a tecnologia por trás da IA textual", a: "Gustavo Guanabara, Curso em Vídeo", l: "pt", c: "grátis", h: 0.4, u: yt("dqTZCknuctk"), y: "dqTZCknuctk", g: "pt", f: "Assista antes de tudo.", p: "Dezoito minutos que dão a ideia central, em português." },
    { id: "asimov-llm", sub: "karpathy-deep", t: "video", n: "Por dentro das LLMs como ChatGPT", a: "Asimov Academy", l: "pt", c: "grátis", h: 2.5, u: yt("CVXsLyRC1bY"), y: "CVXsLyRC1bY", g: "pt", f: "Assista em duas partes. Anote o que não entendeu e siga.", p: "Como um modelo nasce e responde, em uma aula de 74 minutos." },
    { id: "anwar-carreira", sub: "chip-pragmatic", t: "video", n: "Como se tornar um engenheiro de IA em 2027", a: "Anwar Hermuche", l: "pt", c: "grátis", h: 1, u: yt("xBTz8wH6bIg"), y: "xBTz8wH6bIg", g: "pt", f: "Compare o plano dele com este roteiro.", p: "A profissão vista por quem trabalha com isso no Brasil." },
    { id: "letis", t: "video", n: "Como consegui minha primeira vaga como cientista de dados", a: "Letis Pires", l: "pt", c: "grátis", h: 0.4, u: yt("paCu8mDxC1A"), y: "paCu8mDxC1A", g: "pt", f: "Anote o que ela fez antes de conseguir a vaga.", p: "Um relato brasileiro e recente de entrada na área." }
  ],
  leituras: [
    { id: "skill", n: "Como a IA afeta quem está aprendendo a programar", a: "Anthropic, 2026", l: "en", u: "https://www.anthropic.com/research/AI-assistance-coding-skills", p: "Experimento com 52 devs: quem só pediu código pronto aprendeu menos." },
    { id: "realidade", n: "AI Engineer: realidade e anúncio de vaga", a: "AI Engineering Field Guide", l: "en", u: "https://github.com/alexeygrigorev/ai-engineering-field-guide/blob/main/role/05-reality-vs-postings.md", p: "O que as pessoas fazem de fato depois de contratadas." }
  ],
  livros: ["aie:Capítulo 1, para enxergar o mapa inteiro."],
  pronto: ["Explico em um minuto por que um LLM inventa informações.", "Sei a diferença entre cientista de dados, engenheiro de ML e engenheiro de IA.", "Decidi quantas horas por semana vou estudar e anotei."] },

{ id: "python", fase: 1, nome: "Python", titulo: "Aprenda Python escrevendo cada linha",
  porque: "Simples de ler e usada em dados, automação, back-end, segurança e IA. Nesta etapa, programe sem gerar código: é isso que vai permitir revisar o que a IA escrever depois.",
  mercado: "Python aparece em 72% de 9.760 vagas analisadas. Entre os engenheiros de IA brasileiros que responderam ao State of Data, 100% usam.",
  passos: [
    { id: "cs50p", t: "curso", n: "CS50P: Introduction to Programming with Python", a: "David Malan, Harvard", l: "en", c: "grátis", h: 50, u: "https://cs50.harvard.edu/python/", y: "nLRL_NcnK-4", f: "Faça as dez semanas, com todos os exercícios. A correção é automática e há certificado gratuito de Harvard.", p: "Aulas excelentes e, principalmente, exercícios difíceis que obrigam você a pensar.", q: ["9,8 milhões de visualizações na versão em vídeo", yt("nLRL_NcnK-4")] }
  ],
  opcoes: [
    { id: "helsinki", t: "pratica", n: "Python Programming MOOC 2026, partes 8 a 14", a: "Universidade de Helsinque", l: "en", c: "grátis", h: 35, u: "https://programming-26.mooc.fi/", f: "A edição de 2026 fica aberta até o fim do ano. Depois, procure a do ano seguinte. Pule o que já domina e concentre-se em objetos, arquivos e no projeto final.", g: "fundo", p: "Centenas de exercícios curtos com correção. É onde o conhecimento vira reflexo." },
    { id: "guanabara", f: "Os três Mundos, na ordem. Faça todos os desafios antes da correção.", m: [["Mundo 1", yt("", "PLHz_AreHm4dlKP6QQCekuIPky1CiwmdI6")], ["Mundo 2", yt("", "PLHz_AreHm4dk_nZHmxxf_J0WRAqy5Czye")], ["Mundo 3", yt("", "PLHz_AreHm4dksnH2jVTIVNviIMBVYyFnH")]], t: "curso", n: "Curso de Python 3, Mundos 1 a 3", a: "Gustavo Guanabara, Curso em Vídeo", l: "pt", c: "grátis", h: 45, u: yt("", "PLHz_AreHm4dlKP6QQCekuIPky1CiwmdI6"), y: "nJkVHusJp6E", g: "pt", p: "O caminho em português no lugar do CS50P. Faça todos os desafios antes de ver a correção." },
    { id: "ng-python", t: "curso", n: "AI Python for Beginners", a: "Andrew Ng, DeepLearning.AI", l: "en", c: "vídeos grátis", h: 10, u: "https://www.deeplearning.ai/courses/ai-python-for-beginners", y: "SA7S050n58s", p: "Mais leve, se o CS50P assustar no começo." },
    { id: "enap-python", sub: "cs50p", t: "curso", n: "Aprendendo com Python", a: "ENAP, Escola Virtual de Governo", l: "pt", c: "grátis", h: 20, u: "https://www.escolavirtual.gov.br/curso/629", g: "pt", f: "Digite todos os exemplos. Guarde o certificado para as horas complementares.", p: "Mais curto que os outros, em português e com certificado gratuito de 20 horas. É o indicado no plano da vaga." }
  ],
  leituras: [ { id: "tutorial-py", n: "Tutorial oficial do Python", a: "python.org", l: "pt", u: "https://docs.python.org/pt-br/3/tutorial/", p: "Acostume-se cedo a ler documentação." } ],
  livros: ["pense:Acompanhe o curso com ele. É gratuito e em português.", "automate:Para praticar automatizando tarefas suas."],
  pronto: ["Escrevo um programa de 100 linhas com funções, sem consultar tutorial.", "Leio uma mensagem de erro e sei por onde começar.", "Uso listas, dicionários e classes sem pensar na sintaxe.", "Chamei um LLM em um programa meu e contei quantas vezes ele acertou."] },

{ id: "git", fase: 2, nome: "Computação e Git", titulo: "Terminal, Git e o que a faculdade costuma pular",
  porque: "Agentes, servidores e deploy vivem no terminal. E tudo o que você construir vai para o GitHub, onde recrutadores olham.",
  mercado: "Controle de versão é usado por 74% dos profissionais brasileiros de IA que detalharam suas ferramentas.",
  passos: [
    { id: "missing", t: "curso", n: "The Missing Semester, edição 2026", a: "MIT", l: "en", c: "grátis", h: 18, u: "https://missing.csail.mit.edu/", y: "MSgoeuMqUmU", f: "As nove aulas, com os exercícios. A edição de 2026 já inclui programar com agentes.", p: "Ensina shell, Git, depuração e ambiente: o que se espera que você já saiba no primeiro dia." },
    { id: "gitbranching", t: "pratica", n: "Learn Git Branching", a: "Peter Cottle", l: "pt", c: "grátis", h: 2, u: "https://learngitbranching.js.org/?locale=pt_BR", f: "Só a trilha principal, até a quarta lição.", p: "Um jogo que desenha as branches enquanto você digita os comandos.", q: ["Documentação do GitHub", "https://docs.github.com/en/get-started/start-your-journey/git-and-github-learning-resources"] }
  ],
  opcoes: [
    { id: "gh-skills", t: "pratica", n: "Introduction to GitHub", a: "GitHub Skills", l: "en", c: "grátis", h: 1, u: "https://github.com/skills/introduction-to-github", f: "Abra seu primeiro pull request guiado.", g: "fundo", p: "Você aprende fazendo, em um repositório seu." },
    { id: "cs50x", t: "curso", n: "CS50x 2026: Introduction to Computer Science", a: "David Malan, Harvard", l: "en", c: "grátis", h: 90, u: "https://cs50.harvard.edu/x/", y: "gmuTjeQUbTM", g: "fundo", p: "Se quiser base sólida em computação: memória, algoritmos, C e SQL. Vale muito para quem tem um ano de faculdade.", q: ["1,8 milhão de visualizações em dez meses", yt("gmuTjeQUbTM")] },
    { id: "kipper-git", sub: "missing", f: "Digite cada comando. O Missing Semester fica para quando seu inglês permitir.", t: "video", n: "Aprenda Git e GitHub do zero", a: "Fernanda Kipper", l: "pt", c: "grátis", h: 1.5, u: yt("pyM5QLS2h6M"), y: "pyM5QLS2h6M", g: "pt", p: "Direto ao ponto, em português." }
  ],
  livros: ["progit:Capítulos 1 a 3 e 6. Tradução oficial gratuita."],
  pronto: ["Crio uma branch, abro um PR e resolvo um conflito sem ajuda.", "Meus projetos têm histórico com mensagens claras.", "Nenhuma senha ou chave minha está no GitHub."] },

{ id: "dados", fase: 2, nome: "SQL e dados", titulo: "Consulte, limpe e modele dados",
  porque: "Quase todo sistema guarda e consulta dados. SQL é uma das habilidades que mais serve de uma área para outra.",
  mercado: "94% dos profissionais brasileiros de IA que responderam trabalham com dados relacionais. PostgreSQL é o banco mais usado, com 52%.",
  passos: [
    { id: "cs50sql", t: "curso", n: "CS50’s Introduction to Databases with SQL", a: "Carter Zenke, Harvard", l: "en", c: "grátis", h: 35, u: "https://cs50.harvard.edu/sql/", y: "WXk7yDqsKxs", f: "As sete semanas. Termine com PostgreSQL, que é o que você vai encontrar no trabalho.", p: "Vai além do SELECT: modelagem, índices, transações e segurança." },
    { id: "kaggle-pandas", t: "pratica", n: "Pandas", a: "Kaggle Learn", l: "en", c: "grátis", h: 4, u: "https://www.kaggle.com/learn/pandas", f: "As seis lições com exercícios.", p: "O suficiente de pandas para limpar e analisar dados de verdade." }
  ],
  opcoes: [
    { id: "sqlbolt", t: "pratica", n: "SQLBolt", a: "sqlbolt.com", l: "en", c: "grátis", h: 5, u: "https://sqlbolt.com/", f: "Todas as lições, no navegador.", g: "fundo", p: "Curto e prático. Em um fim de semana você já consulta um banco." },
    { id: "teo-sql", sub: "cs50sql", f: "Na ordem, digitando junto. Pule as aulas do que você já domina.", t: "curso", n: "Aprenda SQL", a: "Téo Me Why", l: "pt", c: "grátis", h: 18, u: yt("", "PLvlkVRRKOYFRo651oD0JptVqfQGDvMi3j"), y: "VmkJG8awKqM", g: "pt", p: "Trinta aulas em português, de quem trabalha com dados. Substitui o CS50 SQL.", q: ["Data Hackers, sobre o canal", "https://www.datahackers.news/p/10-formas-de-aprender-sql-gratuitamente"] },
    { id: "pgex", t: "pratica", n: "PostgreSQL Exercises", a: "pgexercises.com", l: "en", c: "grátis", h: 8, u: "https://pgexercises.com/", g: "fundo", p: "Consultas de nível de entrevista, com explicação." },
    { id: "excel-hashtag", t: "video", n: "Curso de Excel: saia do zero em 2 horas", a: "Hashtag Treinamentos", l: "pt", c: "grátis", h: 4, u: yt("xrXYpn-wqIk"), y: "xrXYpn-wqIk", g: "pt", f: "Faça junto. Depois refaça sozinho uma tabela dinâmica e um PROCV ou PROCX.", p: "Planilha aparece em quase todo estágio de dados." },
    { id: "powerbi-hashtag", t: "video", n: "Curso básico de Power BI 2026", a: "Hashtag Treinamentos", l: "pt", c: "grátis", h: 5, u: yt("7cUrsltJbEI"), y: "7cUrsltJbEI", g: "pt", f: "Monte o painel junto com a aula. Precisa de Windows; sem ele, use o Looker Studio.", p: "A ferramenta de painéis mais usada por quem começa na área no Brasil." },
    { id: "pandas-hashtag", sub: "kaggle-pandas", t: "video", n: "Tudo de pandas para Python", a: "Hashtag Programação", l: "pt", c: "grátis", h: 4, u: yt("TMfMkgLkeBQ"), y: "TMfMkgLkeBQ", g: "pt", f: "Digite junto e repita com uma planilha sua.", p: "Duas horas e meia que cobrem o que se usa todo dia." }
  ],
  livros: ["mckinney:Capítulos 5 a 10, quando precisar de profundidade em pandas."],
  pronto: ["Escrevo JOIN, GROUP BY e subconsulta sem consultar.", "Sei quando criar um índice.", "Respondi a uma pergunta real com dados públicos."] },

{ id: "pyprof", fase: 2, nome: "Python profissional", titulo: "Código que outras pessoas conseguem manter",
  porque: "Quando a IA escreve boa parte do código, quem sabe testar, tipar e organizar vale mais. É o que separa um script de um projeto em que outra pessoa consegue mexer.",
  mercado: "Entrevistadores citam concorrência, async e depuração em Python entre o que separa candidatos.",
  opcional: true,
  passos: [
    { id: "live-python", t: "curso", n: "Live de Python: tipos, testes, exceções e ambientes", a: "Eduardo Mendes (dunossauro)", l: "pt", c: "grátis", h: 5, u: "https://www.youtube.com/@Dunossauro", y: "QShMRcicxnE", f: "Veja só três episódios: ambientes virtuais, exceções e type hints. Os outros ficam para quando precisar.", m: [["Ambientes virtuais", yt("naGF7EIUFp0")], ["Exceções", yt("sJpNfZqLpoI")], ["Type hints", yt("yEighFc_bZM")], ["Introdução ao pytest", yt("MjQCvJmc31A")], ["Fixtures do pytest", yt("sidi9Z_IkLU")], ["pyproject.toml", yt("6p1HKaHrk0Y")]], p: "O conteúdo mais profundo de Python em português." },
    { id: "pytest-fcc", t: "video", n: "Pytest Tutorial: How to Test Python Code", a: "freeCodeCamp", l: "en", c: "grátis", h: 4, u: yt("cHYq1MRoyI0"), y: "cHYq1MRoyI0", f: "Escreva os testes junto com o vídeo e depois aplique em um projeto seu.", p: "Do primeiro teste até simular serviços externos." },
    { id: "pydantic", t: "leitura", n: "Pydantic: Models e Fields", a: "Documentação oficial", l: "en", c: "grátis", h: 3, u: "https://pydantic.dev/docs/validation/latest/concepts/models/", f: "Leia e reescreva um projeto antigo usando modelos validados.", p: "Garante que o dado que entra no seu sistema tem o formato certo." }
  ],
  opcoes: [
    { id: "neetcode-py", t: "video", n: "Python for Coding Interviews", a: "NeetCode", l: "en", c: "grátis", h: 1, u: yt("0K_eZGS5NsU"), y: "0K_eZGS5NsU", p: "Tudo de Python que entrevistas de código exigem, em 26 minutos." },
    { id: "pytest-hashtag", sub: "pytest-fcc", t: "video", n: "Pytest: testes profissionais para Python", a: "Hashtag Programação", l: "pt", c: "grátis", h: 2, u: yt("FW-mYXr2M8w"), y: "FW-mYXr2M8w", g: "pt", f: "Escreva os testes junto e depois teste um projeto seu.", p: "Uma hora, direto ao que você vai usar." },
    { id: "pydantic-hashtag", sub: "pydantic", t: "video", n: "Pydantic: validação de dados", a: "Hashtag Programação", l: "pt", c: "grátis", h: 1, u: yt("xcUugzK3nT8"), y: "xcUugzK3nT8", g: "pt", f: "Assista e troque um dicionário do seu projeto por um modelo.", p: "Onze minutos para entender a ideia antes da documentação." }
  ],
  livros: ["fluente:Capítulos 1, 2, 3, 5 e 7. De um brasileiro, referência mundial e gratuito online.", "robust:Para aprofundar em tipos e design. Opcional."],
  pronto: ["Meu projeto tem testes que rodam com um comando.", "Uso tipos e entendo os avisos do editor.", "Sei explicar async com um exemplo meu."] },

{ id: "apis", fase: 3, nome: "APIs", titulo: "Construa e publique uma API",
  porque: "É por APIs que aplicativos, sites e robôs conversam. Quem sabe construir uma consegue ligar qualquer coisa a qualquer coisa.",
  mercado: "26% das vagas citam APIs diretamente. FastAPI é o framework web de Python mais pedido.",
  passos: [
    { id: "fastapi-zero", t: "curso", n: "FastAPI do Zero, edição 2025", a: "Eduardo Mendes (dunossauro)", l: "pt", c: "grátis", h: 18, u: "https://fastapidozero.dunossauro.com/", y: "f6bkf67lXLo", f: "Vá até a aula de CRUD com banco e testes. O restante fica para quando o seu projeto pedir.", p: "Um projeto completo do começo ao fim, com testes desde a primeira aula." }
  ],
  opcoes: [
    { id: "fastapi-doc", t: "leitura", n: "Tutorial oficial do FastAPI", a: "FastAPI", l: "pt", c: "grátis", h: 8, u: "https://fastapi.tiangolo.com/pt/tutorial/", p: "Uma das melhores documentações que existem. Use como consulta." },
    { id: "fullstack", t: "curso", n: "Full Stack Open", a: "Universidade de Helsinque", l: "en", c: "grátis", h: 90, u: "https://fullstackopen.com/en/", g: "fundo", p: "React e TypeScript, a segunda linguagem mais pedida (19%). Faça depois, se quiser construir interfaces." }
  ],
  leituras: [ { id: "brasilapi", n: "BrasilAPI", a: "Projeto aberto", l: "pt", u: "https://brasilapi.com.br/docs", p: "CEP, CNPJ, bancos e feriados, sem chave. Ótima para praticar." } ],
  livros: ["cosmic:Quando seu projeto crescer. Gratuito online."],
  pronto: ["Tenho uma API no ar, com link e documentação.", "Os testes cobrem entradas inválidas.", "Sei quando devolver 400, 401, 404 e 500."] },

{ id: "nuvem", fase: 3, nome: "Docker e nuvem", titulo: "Empacote, automatize e coloque no ar",
  porque: "A diferença entre um projeto de estudo e um sistema é rodar fora do seu computador.",
  mercado: "CI/CD aparece em 37% das vagas, AWS em 39%, Docker em 24%. No Brasil, 63% dos profissionais de IA que responderam usam AWS.",
  passos: [
    { id: "nana-docker", t: "video", n: "Docker Crash Course for Absolute Beginners", a: "TechWorld with Nana", l: "en", c: "grátis", h: 3, u: yt("pg19Z8LL06w"), y: "pg19Z8LL06w", f: "Assista e empacote o serviço do projeto desta etapa.", p: "A explicação mais clara do que é um contêiner e por que ele existe.", q: ["3,2 milhões de visualizações", yt("pg19Z8LL06w")] },
    { id: "gh-actions", t: "video", n: "GitHub Actions: CI/CD com Docker", a: "TechWorld with Nana", l: "en", c: "grátis", h: 2, u: yt("R8_veQiYBjI"), y: "R8_veQiYBjI", f: "Faça os testes do seu projeto rodarem a cada push.", p: "Trinta minutos que automatizam o resto da sua carreira.", q: ["roadmap.sh, na trilha de Git e GitHub", "https://roadmap.sh/git-github"] }
  ],
  opcoes: [
    { id: "devops-docker", t: "curso", n: "DevOps with Docker", a: "Universidade de Helsinque", l: "en", c: "grátis", h: 25, u: "https://devopswithdocker.com/", f: "Faça as três partes: contêineres, Compose e segurança. Se a turma já tiver encerrado, use o material e confira os exercícios por conta própria.", g: "fundo", p: "Curso universitário baseado em exercícios, atualizado todo ano." },
    { id: "aws-pt", t: "curso", n: "AWS Cloud Practitioner completo", a: "Adriano Torres", l: "pt", c: "grátis", h: 10, u: yt("", "PLVBRdF4xJ2gs"), y: "bMOlwW_MQCs", f: "Só conceitos, computação, armazenamento, rede e custos. A prova é paga e opcional.", g: "fundo", p: "O vocabulário de nuvem que aparece em entrevistas, em português." },
    { id: "kipper-docker", sub: "nana-docker", f: "Assista e empacote o serviço do projeto desta etapa.", t: "video", n: "Aprenda Docker do zero, com deploy", a: "Fernanda Kipper", l: "pt", c: "grátis", h: 1.5, u: yt("DdoncfOdru8"), y: "DdoncfOdru8", g: "pt", p: "Em português, com um projeto indo ao ar." },
    { id: "otavio-docker", f: "Faça junto, com um projeto seu.", t: "video", n: "Docker: do iniciante ao avançado", a: "Otávio Miranda", l: "pt", c: "grátis", h: 4, u: yt("IeyO3TnHcaw"), y: "IeyO3TnHcaw", g: "pt", p: "Mais completo, com foco em Python." },
    { id: "kipper-actions", sub: "gh-actions", t: "video", n: "CI com GitHub Actions", a: "Fernanda Kipper", l: "pt", c: "grátis", h: 1.5, u: yt("F51HlrEeedw"), y: "F51HlrEeedw", g: "pt", f: "Faça os testes do seu projeto rodarem a cada push.", p: "Quinze minutos, com o fluxo inteiro." }
  ],
  livros: ["ddia:Só depois de trabalhar com sistemas. Base para entrevistas de arquitetura."],
  pronto: ["Qualquer pessoa roda meu projeto com um comando.", "Um push quebrado é barrado sozinho.", "Tenho um alerta de orçamento na conta de nuvem."] },

{ id: "dev-ia", fase: 4, nome: "Programar com agentes", titulo: "Especifique, delegue e revise",
  porque: "Agentes já escrevem código e configuração em muitos times. Aprenda a trabalhar assim: eles escrevem, e você decide, confere e assume.",
  mercado: "48% dos desenvolvedores confiam na IA quando conseguem conferir a resposta, e só 7% confiam nela para decisões importantes. Empresas já testam em entrevista como você dirige e confere.",
  passos: [
    { id: "ng-prompt", t: "curso", n: "Full AI Prompting Course", a: "Andrew Ng, DeepLearning.AI", l: "en", c: "grátis", h: 5, u: yt("8ib4Qnh2HFE"), y: "8ib4Qnh2HFE", f: "Curso inteiro no YouTube. Aplique cada técnica em um problema seu.", p: "A base para pedir bem, por quem mais ensinou IA no mundo.", q: ["Quase 1 milhão de visualizações em sete meses", yt("8ib4Qnh2HFE")] },
    { id: "cc-101", t: "curso", n: "Claude Code 101", a: "Claude Academy, Anthropic", l: "en", c: "aulas grátis", h: 3, u: "https://academy.claude.com/courses/claude-code-101", f: "Faça as 12 aulas com um repositório seu aberto. Praticar com o Claude Code exige plano pago. Sem ele, use um agente com uso gratuito, como o GitHub Copilot: os conceitos são os mesmos.", p: "Curso oficial para quem está começando a programar com um agente. São 1,5 hora de aula, e o resto é prática." }
  ],
  opcoes: [
    { id: "sdd", t: "curso", n: "Spec-Driven Development with Coding Agents", a: "DeepLearning.AI e JetBrains", l: "en", c: "grátis", h: 4, u: yt("hy8UstR2NEg"), y: "hy8UstR2NEg", f: "Refaça um projeto pequeno começando pela especificação.", g: "fundo", p: "O método que substituiu o pedido solto: escrever o que se quer antes de gerar código." },
    { id: "cc-action", t: "curso", n: "Claude Code in Action", a: "Claude Academy, Anthropic", l: "en", c: "grátis", h: 1.5, u: "https://academy.claude.com/courses/claude-code-in-action", y: "gv0WHhKelSE", p: "A continuação: regras do projeto, permissões, automação e como conferir o que o agente fez sozinho." },
    { id: "lydia", t: "video", n: "Rethinking Claude Code Best Practices", a: "Lydia Hallie, Anthropic", l: "en", c: "grátis", h: .5, u: yt("vlfCjWuv4es"), y: "vlfCjWuv4es", p: "O que mudou nas práticas no fim de 2026, em 17 minutos." },
    { id: "alexey-sdd", t: "video", n: "Working with AI coding agents", a: "DataTalks.Club", l: "en", c: "grátis", h: 2, u: yt("VUJxJGpaDEs"), y: "VUJxJGpaDEs", g: "fundo", p: "Um projeto inteiro feito ao vivo com especificação e agentes." },
    { id: "mendes-prompt", sub: "ng-prompt", t: "video", n: "Engenharia de prompt na prática", a: "Prof. Dr. Eduardo Mendes", l: "pt", c: "grátis", h: 3, u: yt("XcY8fJDNyBY"), y: "XcY8fJDNyBY", g: "pt", f: "Aplique cada técnica em um problema seu.", p: "Uma aula de duas horas, com exemplos." },
    { id: "karine-claude", sub: "cc-101", t: "video", n: "Aprenda Claude Code em 30 minutos", a: "Karine Lago", l: "pt", c: "grátis", h: 1.5, u: yt("5AD87VJ1ABM"), y: "5AD87VJ1ABM", g: "pt", f: "Faça com um repositório seu.", p: "O começo com um agente de código, em português." }
  ],
  leituras: [ { id: "so2026", n: "Pesquisa com desenvolvedores, seção de IA", a: "Stack Overflow, 2026", l: "en", u: "https://survey.stackoverflow.co/2026/ai", p: "Como quem trabalha usa e desconfia da IA." } ],
  livros: ["vibe:Um livro inteiro sobre usar IA para programar com critério."],
  pronto: ["Escrevo uma especificação com objetivo, limites e critério de pronto.", "Leio o diff inteiro antes de aceitar.", "Explico qualquer linha que a IA escreveu no meu projeto."] },

{ id: "matematica", fase: 4, nome: "Matemática essencial", titulo: "A matemática que você vai usar, e só ela",
  porque: "Três ideias bastam por enquanto: vetores, derivadas e probabilidade. Aprofunde quando um problema pedir.",
  mercado: "53% das vagas focadas em IA pedem algum conhecimento de machine learning. Poucas pedem demonstração matemática.",
  opcional: true,
  passos: [
    { id: "3b1b-linalg", t: "video", n: "Essence of Linear Algebra", a: "3Blue1Brown", l: "en", c: "grátis", h: 4, u: yt("", "PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab"), y: "fNk_zzaMoSs", f: "Os capítulos 1 a 5. Pause e desenhe.", p: "Faz você enxergar vetores e matrizes, em vez de decorar contas.", q: LAB },
    { id: "3b1b-calc", t: "video", n: "Essence of Calculus", a: "3Blue1Brown", l: "en", c: "grátis", h: 2, u: yt("", "PLZHQObOWTQDMsr9K-rj53DwVRMYO3t5Yr"), y: "WUvTyaaNkzM", f: "Os capítulos 1 a 4. O objetivo é entender o que é uma derivada e a regra da cadeia.", p: "É tudo o que você precisa para entender como uma rede aprende." }
  ],
  opcoes: [
    { id: "statquest-stats", t: "video", n: "Statistics Fundamentals", a: "StatQuest, Josh Starmer", l: "en", c: "grátis", h: 10, u: yt("", "PLblh5JKOoLUK0FLuzwntyYI10UQFUhsY9"), y: "qBigTkBLU6g", f: "Distribuições, média, variância, p-valor e intervalos de confiança.", g: "fundo", p: "Estatística explicada com calma. Você vai usar em toda avaliação de modelo.", q: LAB },
    { id: "poli-usp", t: "curso", n: "Álgebra Linear 1, MAT3457", a: "Escola Politécnica da USP", l: "pt", c: "grátis", h: 40, u: yt("-JcQJFNVjaA"), y: "-JcQJFNVjaA", g: "pt", p: "As aulas gravadas da graduação da Poli. Use para ir a fundo em um tema, não para ver tudo." },
    { id: "teo-stats", f: "Na ordem, com o código. Pule o que já viu na faculdade.", t: "curso", n: "Estatística 2025", a: "Téo Me Why", l: "pt", c: "grátis", h: 14, u: yt("", "PLvlkVRRKOYFQGIZdz7BycJet9OncyXlbq"), g: "pt", p: "Estatística aplicada a dados, em português, com código.", q: ["Data Hackers, sobre o canal", "https://www.datahackers.news/p/10-formas-de-aprender-sql-gratuitamente"] }
  ],
  livros: ["mml:Gratuito em PDF. Consulta, não leitura de ponta a ponta."],
  pronto: ["Explico o que é produto escalar com um desenho.", "Sei o que uma derivada diz sobre subir ou descer.", "Entendo por que uma amostra de 20 casos engana."] },

{ id: "ml", fase: 4, nome: "Machine learning", titulo: "Treine, avalie e desconfie de modelos",
  porque: "Mesmo usando modelos prontos, você precisa saber o que é overfitting, vazamento, precisão e recall. É a mesma lógica das avaliações de LLM.",
  mercado: "56% dos profissionais brasileiros que detalharam técnicas usam árvores ou redes para classificação. Machine learning clássico não sumiu.",
  passos: [
    { id: "google-mlcc", t: "pratica", n: "Curso intensivo de machine learning", a: "Google", l: "pt", c: "grátis", h: 10, u: "https://developers.google.com/machine-learning/crash-course?hl=pt-br", f: "Os módulos de regressão, classificação, dados e generalização, com os exercícios interativos.", p: "Em português, com simulações que mostram o efeito de cada escolha." }
  ],
  opcoes: [
    { id: "ng-mls", t: "curso", n: "Machine Learning Specialization", a: "Andrew Ng, Stanford e DeepLearning.AI", l: "en", c: "vídeos grátis", h: 45, u: "https://www.deeplearning.ai/specializations/machine-learning", y: "SZz1qC-X1uA", f: "Assista como ouvinte. Faça os cursos 1 e 2 inteiros e o 3 por cima.", g: "fundo", p: "O curso de IA mais feito do mundo, e ainda o melhor começo.", q: ["4,8 milhões de alunos desde 2012, nota 4,9", "https://www.deeplearning.ai/specializations/machine-learning"] },
    { id: "teo-ml", f: "As 25 aulas, com o projeto.", t: "curso", n: "Machine Learning 2025", a: "Téo Me Why", l: "pt", c: "grátis", h: 16, u: yt("", "PLvlkVRRKOYFR6_LmNcJliicNan2TYeFO2"), y: "oz_rZ92Tmls", g: "pt", p: "Vinte e cinco aulas em português, com projeto real.", q: ["Data Hackers, sobre o canal", "https://www.datahackers.news/p/10-formas-de-aprender-sql-gratuitamente"] },
    { id: "ml-zoomcamp", t: "curso", n: "Machine Learning Zoomcamp", a: "Alexey Grigorev, DataTalks.Club", l: "en", c: "grátis", h: 90, u: "https://github.com/DataTalksClub/machine-learning-zoomcamp", g: "fundo", p: "Mais voltado a engenharia, com deploy e projetos avaliados pela comunidade." },
    { id: "statquest-ml", t: "video", n: "Machine Learning, a coleção", a: "StatQuest, Josh Starmer", l: "en", c: "grátis", h: 20, u: yt("", "PLblh5JKOoLUICTaGLRoHQDuF_7q2GfuJF"), y: "Gv9_4yMHFhI", p: "Para consultar quando travar em um algoritmo." }
  ],
  livros: ["homl:Capítulos 1 a 7, na edição de 2025 com PyTorch.", "isl:Base estatística. PDF gratuito dos autores."],
  pronto: ["Separo treino, validação e teste sem vazar informação.", "Escolho entre precisão e recall com argumento de negócio.", "Comparo todo modelo com uma referência simples."] },

{ id: "redes", fase: 5, nome: "Redes e Transformers", titulo: "Abra a caixa: de um neurônio a um GPT",
  porque: "Você vai construir um GPT pequeno. Depois disso, limite de contexto, token e atenção deixam de ser palavras mágicas.",
  mercado: "Falhar em fundamentos, como tokens e atenção, está entre os erros que entrevistadores mais lembram, mesmo em vagas que só usam APIs.",
  passos: [
    { id: "3b1b-nn", t: "video", n: "Neural Networks, com Transformers e atenção", a: "3Blue1Brown", l: "en", c: "grátis", h: 6, u: yt("", "PLZHQObOWTQDNU6R1_67000Dx_ZCJB-3pi"), y: "aircAruvnKk", f: "A série inteira, antes de programar qualquer coisa.", p: "A melhor intuição visual que existe sobre como redes aprendem.", q: LAB },
    { id: "anwar-transformer", t: "video", n: "Arquitetura Transformer explicada do zero", a: "Anwar Hermuche", l: "pt", c: "grátis", h: 3, u: yt("5mXAGu0Mu20"), y: "5mXAGu0Mu20", g: "pt", f: "Veja antes de construir o seu GPT.", p: "Atenção e Transformers em uma aula de 100 minutos." }
  ],
  opcoes: [
    { id: "zero-hero", t: "curso", n: "Neural Networks: Zero to Hero", a: "Andrej Karpathy", l: "en", c: "grátis", h: 45, u: "https://karpathy.ai/zero-to-hero.html", y: "kCc8FmEb1nY", f: "Digite junto: micrograd, makemore e “Let’s build GPT”. Não copie.", g: "fundo", p: "Você programa, do zero, o mecanismo por trás do ChatGPT. Aparece em quase toda lista de estudo de quem trabalha na área.", q: CHIP },
    { id: "cme295", t: "curso", n: "CME295: Transformers and LLMs, outono de 2026", a: "Afshine e Shervine Amidi, Stanford", l: "en", c: "grátis", h: 30, u: yt("", "PLakGfbKCei80"), y: "114i2Kz-LZA", f: "As nove aulas, na ordem. Inclui ajuste, raciocínio, agentes e avaliação.", g: "fundo", p: "O curso atual de Stanford sobre LLMs, gravado há poucos meses.", q: ["1,4 milhão de visualizações em dois meses", yt("114i2Kz-LZA")] },
    { id: "hf-llm", t: "curso", n: "LLM Course", a: "Hugging Face", l: "en", c: "grátis", h: 40, u: "https://huggingface.co/learn/llm-course/chapter1/1", p: "Para aprender as bibliotecas da Hugging Face na prática. Parte tem tradução.", q: LAB },
    { id: "fastai", t: "curso", n: "Practical Deep Learning for Coders", a: "Jeremy Howard, fast.ai", l: "en", c: "grátis", h: 70, u: "https://course.fast.ai/", y: "8SF_h3xF3cE", g: "fundo", p: "Começa pela prática e desce até a teoria. Ótimo se você aprende fazendo.", q: LAB },
    { id: "pytorch-bourke", t: "curso", n: "Learn PyTorch for Deep Learning", a: "Daniel Bourke", l: "en", c: "grátis", h: 45, u: "https://github.com/mrdbourke/pytorch-deep-learning", y: "Z_ikDlimN6A", g: "fundo", p: "PyTorch com calma, em 25 horas de aula. É de 2023, e a base continua valendo." },
    { id: "cs336", t: "curso", n: "CS336: Language Modeling from Scratch, 2026", a: "Percy Liang e Tatsunori Hashimoto, Stanford", l: "en", c: "grátis", h: 150, u: yt("", "PLoROMvodv4rMqXOcazWaTUHhq-yembLCV"), y: "JuoVZkPBiKk", g: "fundo", p: "O mais difícil da lista. Só se quiser trabalhar com treino de modelos." },
    { id: "didatica-redes", sub: "3b1b-nn", t: "video", n: "Introdução a redes neurais e deep learning", a: "Didática Tech", l: "pt", c: "grátis", h: 2, u: yt("Z2SGE3_2Grg"), y: "Z2SGE3_2Grg", g: "pt", f: "Assista e desenhe uma rede de três camadas à mão.", p: "A base, explicada com calma, em português." }
  ],
  livros: ["holl:Capítulos 1 a 3. Extremamente visual.", "raschka:Construa um LLM inteiro, com código aberto.", "udl:PDF gratuito. Recomendado por quem passou em entrevistas sênior."],
  pronto: ["Treinei um GPT pequeno e sei o que cada parte faz.", "Explico atenção para alguém que não é da área.", "Sei por que contexto longo custa caro."] },

{ id: "llm", fase: 5, nome: "LLMs por API", titulo: "Construa seu primeiro produto com LLM",
  porque: "Prompts, contexto, saída estruturada, ferramentas e custo. É aqui que a profissão começa.",
  mercado: "LLMs aparecem em 60% das vagas, engenharia de prompt em 35%. Chamada de ferramentas saltou de 10% para 23% ao longo de 2026.",
  passos: [
    { id: "claude-api", t: "curso", n: "Building with the Claude API", a: "Anthropic", l: "en", c: "grátis", h: 8, u: yt("", "PLB69BOmBztIs5H-r_yx3Khu9fUdpHgk65"), y: "IWJIXXFiJao", f: "Só os módulos de acesso à API, prompts, saída estruturada e ferramentas. São aulas curtas.", p: "O curso oficial mais completo: prompts, avaliação, ferramentas, RAG e agentes. Os conceitos valem para qualquer provedor." },
    { id: "prompt-guia", t: "leitura", n: "Prompting best practices", a: "Documentação oficial, Anthropic", l: "en", c: "grátis", h: 2, u: "https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices", f: "Leia a primeira metade. Reescreva o pedido do seu primeiro programa com LLM usando três técnicas, rode as 20 frases de novo e compare.", p: "O guia que a Anthropic mantém atualizado. A maior parte vale para qualquer modelo." }
  ],
  opcoes: [
    { id: "cookbook", t: "pratica", n: "OpenAI Cookbook", a: "OpenAI", l: "en", c: "grátis", h: 6, u: "https://developers.openai.com/cookbook", f: "Escolha três receitas: saída estruturada, chamada de funções e uma da sua área.", g: "fundo", p: "Exemplos prontos para adaptar. Bom para comparar provedores." },
    { id: "otavio-lang", t: "video", n: "LangChain e LangGraph com Python", a: "Otávio Miranda", l: "pt", c: "grátis", h: 6, u: yt("8LBL28JqXfw"), y: "8LBL28JqXfw", g: "pt", p: "Em português, com código bem escrito." },
    { id: "cs230-8", t: "video", n: "Agents, Prompts, and RAG", a: "CS230, Stanford", l: "en", c: "grátis", h: 2, u: yt("k1njvbBmfsw"), y: "k1njvbBmfsw", p: "Uma aula que amarra as próximas quatro etapas." }
  ],
  leituras: [
    { id: "context-eng", n: "Effective context engineering for AI agents", a: "Anthropic", l: "en", u: "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents", p: "Por que contexto curto e certo vence contexto longo." },
    { id: "promptingguide", n: "Prompt Engineering Guide", a: "DAIR.AI", l: "pt", u: "https://www.promptingguide.ai/pt", p: "Catálogo de técnicas com exemplos, em português." }
  ],
  livros: ["aie:Capítulos 2 a 5. É o livro da profissão. Leia com calma."],
  pronto: ["Meu aplicativo recebe dados validados do modelo, e não texto solto.", "Sei quanto custa cada chamada.", "Troco de modelo mudando só a configuração."] },

{ id: "rag", fase: 6, nome: "Busca e RAG", titulo: "Faça o modelo responder com os seus documentos",
  porque: "É o pedido mais comum das empresas e o tema mais comum de teste técnico. A parte difícil é a busca, não o modelo.",
  mercado: "RAG está em 40% de todas as vagas e em 56% das focadas em IA. Mais de 40% dos testes para casa pedem um sistema de RAG.",
  passos: [
    { id: "galego-rag", t: "video", n: "Construindo um RAG próprio do zero", a: "Augusto Galego", l: "pt", c: "grátis", h: 1, u: yt("8juRvzZg_AI"), y: "8juRvzZg_AI", g: "pt", f: "Construa junto, sem framework, para entender cada peça.", p: "Em português, sem framework, para entender cada peça." },
    { ref: "agentes/hashtag-agente" },
    { id: "kamradt", t: "video", n: "The 5 Levels of Text Splitting for Retrieval", a: "Greg Kamradt", l: "en", c: "grátis", h: 2, u: yt("8OJC21T2SL4"), y: "8OJC21T2SL4", f: "Teste os cinco níveis nos seus documentos.", p: "Dividir documentos bem é metade do resultado.", q: CHIP }
  ],
  opcoes: [
    { id: "llm-zoomcamp", t: "curso", n: "LLM Zoomcamp 2026", a: "Alexey Grigorev, DataTalks.Club", l: "en", c: "grátis", h: 50, u: "https://github.com/DataTalksClub/llm-zoomcamp", y: "7TuZTVwnmhk", f: "Módulos 1, 2 e 4 agora: RAG com agentes, busca vetorial e avaliação. Do 6, veja busca híbrida e reranker. O 3, de orquestração, é opcional, e o 5 fica para a etapa Produção.", g: "fundo", p: "O curso gratuito mais próximo do trabalho real, com projeto final. O autor analisou milhares de vagas para montá-lo.", q: GUIA },
    { id: "bergum", t: "video", n: "Back to Basics for RAG", a: "Jo Kristian Bergum", l: "en", c: "grátis", h: 1.5, u: yt("nc0BupOkrhI"), y: "nc0BupOkrhI", f: "Compare a busca por palavras com a vetorial no seu projeto.", g: "fundo", p: "Um especialista em busca mostra por que o simples costuma ganhar." },
    { id: "clavie", t: "video", n: "Beyond the Basics of RAG", a: "Ben Clavié", l: "en", c: "grátis", h: 1.5, u: yt("0nA5QG3087g"), y: "0nA5QG3087g", f: "Acrescente reranker e busca híbrida, medindo cada mudança.", g: "fundo", p: "O caminho do protótipo ao sistema bom, sem hype." },
    { id: "dlai-rag", t: "curso", n: "Retrieval Augmented Generation", a: "Zain Hasan, DeepLearning.AI", l: "en", c: "primeiro módulo grátis, resto pago", h: 20, u: "https://www.deeplearning.ai/courses/retrieval-augmented-generation", y: "dFHEgsJTmDI", p: "Alternativa mais didática e estruturada ao Zoomcamp." }
  ],
  leituras: [
    { id: "contextual", n: "Contextual Retrieval", a: "Anthropic", l: "en", u: "https://www.anthropic.com/research/contextual-retrieval", p: "Técnica que cortou falhas de busca em 49%, com números." },
    { id: "jxnl", n: "Systematically Improving Your RAG", a: "Jason Liu", l: "en", u: "https://jxnl.co/writing/2024/05/22/systematically-improving-your-rag/", p: "Um método para melhorar em vez de tentar a esmo." }
  ],
  livros: ["aie:Capítulo 6, sobre RAG e agentes.", "handbook:Um projeto completo de ponta a ponta, útil daqui até Produção."],
  pronto: ["Meço quantas vezes o trecho certo aparece entre os cinco primeiros.", "Toda resposta cita a fonte, e o sistema sabe dizer que não encontrou.", "Sei explicar quando não usaria RAG."] },

{ id: "evals", fase: 6, nome: "Avaliação", titulo: "Meça se funciona, em vez de achar",
  porque: "É uma das habilidades que mais separam candidatos. Qualquer um monta uma demonstração. Poucos provam que ela melhorou.",
  mercado: "62% das vagas focadas em IA pedem avaliação ou monitoramento. Entrevistadores relatam valorizar isso acima de construir modelos.",
  passos: [
    { id: "hamel-15", t: "video", n: "AI Eval Concepts Explained in 15 Minutes", a: "Hamel Husain", l: "en", c: "grátis", h: .5, u: yt("3rlYBCDK0K4"), y: "3rlYBCDK0K4", f: "Comece por aqui para pegar o vocabulário.", p: "Os conceitos centrais, de quem ensinou milhares de engenheiros." },
    { id: "evals-faq", t: "leitura", n: "AI Evals: Everything You Need to Know", a: "Hamel Husain e Shreya Shankar", l: "en", c: "grátis", h: 3, u: "https://hamel.dev/blog/posts/evals-faq/", f: "Leia as perguntas sobre análise de erros e juízes. Volte às outras quando precisar.", p: "As perguntas que todo mundo faz, respondidas com opinião e experiência.", q: GUIA },
    { id: "evidently", t: "pratica", n: "LLM Evaluation for Builders", a: "Evidently AI", l: "en", c: "grátis", h: 4, u: yt("", "PL9omX6impEuNTr0KGLChHwhvN-q3ZF12d"), y: "K8LLVi5Xrh8", f: "Só os tutoriais de juiz e de RAG.", p: "A parte prática que falta nos textos." }
  ],
  opcoes: [
    { id: "hamel-lista", t: "curso", n: "LLM Evals, a coleção", a: "Hamel Husain e convidados", l: "en", c: "grátis", h: 20, u: yt("", "PLgIaq8VgndJvt-HKMHPXehyJNNXQsAVHD"), y: "e2i6JbU2R-s", f: "Priorize análise de erros, erros comuns e juízes. Aplique no seu RAG a cada vídeo.", g: "fundo", p: "Vinte e oito horas de quem criou o curso pago mais conhecido do tema, abertas.", q: CHIP },
    { id: "dlai-evals", t: "curso", n: "Evaluating AI Agents", a: "DeepLearning.AI e Arize", l: "en", c: "grátis por tempo limitado", h: 5, u: "https://www.deeplearning.ai/courses/evaluating-ai-agents", y: "3Ce7ZSTlrTU", p: "Curto e prático, sobre avaliar cada etapa de um agente." },
    { id: "lenny", t: "video", n: "Why AI evals are the hottest new skill", a: "Hamel e Shreya no Lenny’s Podcast", l: "en", c: "grátis", h: 2, u: yt("BsWxPI9UM4c"), y: "BsWxPI9UM4c", p: "Uma análise de erros feita ao vivo, passo a passo.", q: GUIA },
    { id: "hawk-juiz", sub: "hamel-15", t: "video", n: "LLM as a Judge: seu agente é bom mesmo?", a: "Ronnald Hawk", l: "pt", c: "grátis", h: 1, u: yt("Xr-IWF4GIiU"), y: "Xr-IWF4GIiU", g: "pt", f: "Comece por aqui para pegar o vocabulário.", p: "Avaliação com juiz automático, em português." }
  ],
  leituras: [
    { id: "demystify", n: "Demystifying evals for AI agents", a: "Anthropic", l: "en", u: "https://www.anthropic.com/research/demystifying-evals-for-ai-agents", p: "Como avaliar agentes por resultado, não por caminho." },
    { id: "hf-guidebook", n: "Evaluation Guidebook", a: "Hugging Face", l: "en", u: "https://huggingface.co/spaces/OpenEvals/evaluation-guidebook", p: "Guia prático de quem mantém os rankings de modelos." }
  ],
  livros: ["evals:O primeiro livro dedicado ao tema, de 2026.", "aie:Capítulos 3 e 4."],
  pronto: ["Li pelo menos 50 respostas do meu sistema e classifiquei os erros.", "Meu juiz automático concorda comigo nos casos bons e nos ruins.", "Uma queda de qualidade barra a mudança."] },

{ id: "agentes", fase: 7, nome: "Agentes e MCP", titulo: "Dê ferramentas ao modelo, com limites",
  porque: "É a área que mais cresce. Aprenda primeiro o ciclo à mão e só depois o framework.",
  mercado: "56% das vagas citam agentes. MCP saiu de 10% para 26% em nove meses. LangChain (21%) e LangGraph (14%) são os frameworks mais pedidos.",
  passos: [
    { id: "barry", t: "video", n: "How We Build Effective Agents", a: "Barry Zhang, Anthropic", l: "en", c: "grátis", h: .5, u: yt("D7_ipDqhtwk"), y: "D7_ipDqhtwk", f: "Assista e leia o artigo de mesmo tema nas leituras.", p: "Quando usar agente e, mais importante, quando não usar.", q: GUIA },
    { id: "cftv-mcp", t: "video", n: "Crie seu próprio servidor MCP", a: "Código Fonte TV", l: "pt", c: "grátis", h: 1, u: yt("NUOzYPSNaNk"), y: "NUOzYPSNaNk", g: "pt", f: "Publique um servidor pequeno ao terminar.", p: "A ideia e a prática do MCP em 17 minutos." },
    { id: "hf-agents", t: "curso", n: "AI Agents Course", a: "Hugging Face", l: "en", c: "grátis", h: 10, u: "https://huggingface.co/learn/agents-course/unit0/introduction", y: "iLVyYDbdSmM", f: "A unidade 1 e a do framework que você escolher.", p: "Passa por smolagents, LlamaIndex e LangGraph, então você escolhe sabendo.", q: LAB }
  ],
  opcoes: [
    { id: "context-course", t: "curso", n: "The Context Course: skills e MCP", a: "Hugging Face", l: "en", c: "grátis", h: 10, u: "https://huggingface.co/learn/context-course/unit0/introduction", y: "kQmXtrmQ5Zg", f: "Publique um servidor MCP seu ao terminar.", g: "fundo", p: "O curso mais novo da casa sobre como dar conhecimento e ferramentas a agentes." },
    { id: "ng-agentic", t: "curso", n: "Agentic AI", a: "Andrew Ng, DeepLearning.AI", l: "en", c: "vídeos grátis", h: 18, u: "https://www.deeplearning.ai/courses/agentic-ai", y: "w7vqXL4PWEE", f: "Assista como ouvinte e reproduza os exemplos em Python puro.", p: "Reflexão, ferramentas, planejamento e múltiplos agentes, sem depender de framework. Atualizado em dezembro de 2026." },
    { id: "langgraph-ac", t: "curso", n: "Introduction to LangGraph", a: "LangChain Academy", l: "en", c: "grátis", h: 15, u: "https://academy.langchain.com/courses/intro-to-langgraph", y: "jGg_1h0qzaM", p: "Um dos dois frameworks de agentes mais pedidos nas vagas analisadas." },
    { id: "berkeley", t: "curso", n: "Agentic AI MOOC", a: "UC Berkeley", l: "en", c: "grátis", h: 25, u: yt("", "PLS01nW3RtgoqGkm4UeqNeZLccW-OGc1fJ"), y: "r1qZpYAmqmg", g: "fundo", p: "Aulas com pesquisadores da OpenAI, Google e NVIDIA. Mais acadêmico." },
    { id: "hashtag-agente", t: "video", n: "Agente de IA completo com Python", a: "Hashtag Programação", l: "pt", c: "grátis", h: 2, u: yt("0M8iO5ykY-E"), y: "0M8iO5ykY-E", g: "pt", f: "Siga o projeto e troque os documentos pelos seus.", p: "Um projeto guiado em português." }
  ],
  leituras: [
    { id: "effective-agents", n: "Building effective agents", a: "Anthropic", l: "en", u: "https://www.anthropic.com/research/building-effective-agents", p: "O texto que definiu a diferença entre fluxo e agente." },
    { id: "tools-agents", n: "Writing effective tools for AI agents", a: "Anthropic", l: "en", u: "https://www.anthropic.com/research/writing-tools-for-agents", p: "A maioria das falhas vem de ferramentas mal descritas." }
  ],
  livros: ["aie:Releia o capítulo 6."],
  pronto: ["Escrevi o ciclo de um agente sem framework.", "Ações sem volta pedem aprovação humana.", "Rodei cada tarefa várias vezes e sei a taxa de sucesso."] },

{ id: "producao", fase: 7, nome: "Produção", titulo: "Opere um sistema de IA com usuários reais",
  porque: "Custo, tempo de resposta, falhas e monitoramento. É o que diferencia quem fez um curso de quem fez um sistema.",
  mercado: "Observabilidade está em 21% das vagas. Um candidato mostrou como cortou 70% do gasto com IA e recebeu proposta no dia seguinte.",
  passos: [
    { id: "zoomcamp-mon", t: "curso", n: "LLM Zoomcamp 2026, monitoramento e projeto", a: "DataTalks.Club", l: "en", c: "grátis", h: 5, u: yt("", "PL3MmuxUbc_hJAmLLf2x1LSKRKbZwKXoHd"), y: "ImY5-Q97sRw", f: "Só o módulo 5, de monitoramento, aplicado ao seu projeto.", p: "Painel, retorno de usuários e custo, com código." },
    { id: "langfuse", t: "pratica", n: "Langfuse: rastreio, prompts e avaliação", a: "Langfuse", l: "en", c: "grátis", h: 6, u: "https://langfuse.com/docs", y: "2E8iTvGo9Hs", f: "Instale no seu projeto e investigue dez respostas ruins pelo rastro.", p: "Ferramenta aberta e usada por empresas. O conceito vale para qualquer outra." }
  ],
  opcoes: [
    { id: "mlops-zoomcamp", t: "curso", n: "MLOps Zoomcamp", a: "DataTalks.Club", l: "en", c: "grátis", h: 40, u: "https://github.com/DataTalksClub/mlops-zoomcamp", y: "s0uaFZSzwfI", f: "Módulos de rastreamento de experimentos, deploy, monitoramento e boas práticas.", g: "fundo", p: "A disciplina de operar modelos, com projeto final." },
    { id: "fsdl", t: "curso", n: "LLM Bootcamp", a: "The Full Stack", l: "en", c: "grátis", h: 10, u: yt("", "PL1T8fO7ArWleyIqOy37OVXsP4hFXymdOZ"), y: "MyFrMFab6bo", g: "fundo", p: "De 2023, mas a parte de operação e experiência do usuário continua ótima." },
    { id: "anwar-langfuse", sub: "langfuse", t: "video", n: "Observabilidade em sistemas com LLMs usando Langfuse", a: "Anwar Hermuche", l: "pt", c: "grátis", h: 3, u: yt("UErl-MrETKg"), y: "UErl-MrETKg", g: "pt", f: "Instale no seu projeto e investigue dez respostas ruins.", p: "Aula completa e recente, com rastreio e avaliação." }
  ],
  leituras: [
    { id: "genai-platform", n: "Building a Generative AI Platform", a: "Chip Huyen", l: "en", u: "https://huyenchip.com/2024/07/25/genai-platform.html", p: "A arquitetura completa, montada peça por peça." },
    { id: "applied-llms", n: "What We Learned from a Year of Building with LLMs", a: "Seis profissionais da área", l: "en", u: "https://applied-llms.org/", p: "Lições de quem colocou no ar." },
    { id: "llmops-db", n: "LLMOps Database", a: "ZenML", l: "en", u: "https://www.zenml.io/llmops-database", p: "Centenas de casos reais de empresas." }
  ],
  livros: ["dmls:O clássico sobre levar modelos à produção.", "aie:Capítulos 9 e 10."],
  pronto: ["Meu sistema ficou uma semana no ar com gente usando.", "Encontro qualquer resposta ruim pelo rastro.", "Sei meu custo por usuário e como reduzi-lo."] },

{ id: "seguranca", fase: 8, nome: "Segurança e LGPD", titulo: "Proteja o sistema e as pessoas",
  porque: "Um agente com dados e ferramentas pode ser enganado por um e-mail. Saber disso já coloca você à frente.",
  mercado: "O pedido por mecanismos de proteção (guardrails) quase dobrou em 2026, de 10% para 19% das vagas.",
  passos: [
    { id: "guardsi", t: "video", n: "Prompt injection: o ataque e a remediação", a: "Guardsi Cybersecurity", l: "pt", c: "grátis", h: 0.4, u: yt("JENUuD1RjoE"), y: "JENUuD1RjoE", g: "pt", f: "Assista antes dos laboratórios.", p: "Dez minutos para entender o ataque." },
    { id: "portswigger", t: "pratica", n: "Web LLM Attacks", a: "PortSwigger Web Security Academy", l: "en", c: "grátis", h: 4, u: "https://portswigger.net/web-security/llm-attacks", y: "WGZFlvObRvk", f: "Leia e resolva os laboratórios. Você ataca aplicações de verdade, feitas para isso.", p: "Nada ensina defesa tão rápido quanto atacar em um ambiente permitido." },
    { id: "owasp", t: "leitura", n: "OWASP Top 10 para aplicações com LLM", a: "OWASP", l: "en", c: "grátis", h: 2, u: "https://genai.owasp.org/top-10-for-llm-applications-2026/", f: "Para cada item, escreva se o seu projeto está exposto.", p: "A lista que o mercado usa como referência.", q: LAB }
  ],
  opcoes: [
    { id: "enap-lgpd", t: "curso", n: "Fundamentos da Lei Geral de Proteção de Dados (LGPD)", a: "Escola Virtual de Governo, ENAP", l: "pt", c: "grátis", h: 15, u: "https://www.escolavirtual.gov.br/cursos/fundamentos-da-lei-geral-de-protecao-de-dados-lgpd", f: "Faça o curso inteiro e anote o que se aplica ao seu projeto. Tem certificado.", g: "fundo", p: "Oficial, gratuito e em português." },
    { id: "cs50-cyber", t: "curso", n: "CS50’s Introduction to Cybersecurity", a: "David Malan, Harvard", l: "en", c: "grátis", h: 25, u: "https://cs50.harvard.edu/cybersecurity/", y: "9HOpanT0GRs", g: "fundo", p: "Base geral de segurança, muito bem explicada." },
    { id: "redteam", t: "curso", n: "Red Teaming LLM Applications", a: "DeepLearning.AI e Giskard", l: "en", c: "vídeos grátis", h: 3, u: "https://www.deeplearning.ai/courses/red-teaming-llm-applications", p: "Como procurar falhas de forma sistemática." }
  ],
  leituras: [
    { id: "simonw", n: "Textos sobre prompt injection", a: "Simon Willison", l: "en", u: "https://simonwillison.net/tags/prompt-injection/", p: "De quem deu nome ao problema." },
    { id: "lgpd-lei", n: "LGPD, texto da lei", a: "Planalto", l: "pt", u: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm", p: "Artigos 5, 6, 7, 11, 18 e 20." }
  ],
  livros: [],
  pronto: ["Ataquei meu próprio projeto e registrei o resultado.", "Nenhuma proteção depende só do prompt.", "Sei quais dados pessoais guardo, por quê e até quando."] },

{ id: "abertos", fase: 8, nome: "Modelos abertos", titulo: "Rode e ajuste modelos, quando valer a pena",
  porque: "Etapa de especialização. Faça se quiser trabalhar com dados sensíveis, custo em escala ou modelos próprios.",
  mercado: "Ajuste fino é citado em 26% das vagas focadas em IA, mas 86% não o têm entre as responsabilidades. É diferencial, não requisito.",
  opcional: true,
  passos: [
    { id: "ollama", t: "pratica", n: "Rodar modelos locais com Ollama", a: "Ollama", l: "en", c: "grátis", h: 3, u: "https://ollama.com/", f: "Rode um modelo pequeno e aponte seu projeto para ele.", p: "Entender memória e quantização na prática, sem gastar." },
    { id: "unsloth", t: "pratica", n: "Fine-tuning LLMs Guide", a: "Unsloth", l: "en", c: "grátis", h: 5, u: "https://unsloth.ai/docs/get-started/fine-tuning-llms-guide", y: "mmbkP8NARH4", f: "Ajuste um modelo com os seus dados e compare com o original.", p: "Notebooks prontos que rodam de graça.", q: LAB }
  ],
  opcoes: [
    { id: "smol", t: "curso", n: "a smol course", a: "Hugging Face", l: "en", c: "grátis", h: 25, u: "https://huggingface.co/learn/smol-course", f: "Faça no Google Colab, com GPU gratuita.", g: "fundo", p: "Ajuste de modelos pequenos, atual e direto." },
    { id: "posttrain", t: "curso", n: "Post-training of LLMs", a: "Banghua Zhu, DeepLearning.AI", l: "en", c: "vídeos grátis", h: 4, u: "https://www.deeplearning.ai/courses/post-training-of-llms", y: "uOh4r1ZtrCM", p: "A teoria por trás de SFT, DPO e aprendizado por reforço." },
    { id: "raschka-pl", t: "curso", n: "LLMs, a série em vídeo", a: "Sebastian Raschka", l: "en", c: "grátis", h: 50, u: yt("", "PLTKMiZHVd_2Licpov-ZK24j6oUnbhiPkm"), y: "msp69FR5NZs", g: "fundo", p: "Trinta e três horas acompanhando o livro dele." },
    { id: "otavio-ollama", sub: "ollama", t: "video", n: "Ollama: LLMs no seu computador", a: "Otávio Miranda", l: "pt", c: "grátis", h: 2, u: yt("9Yz42WSISr4"), y: "9Yz42WSISr4", g: "pt", f: "Rode um modelo pequeno e aponte seu projeto para ele.", p: "Do zero ao uso com Python." },
    { id: "fabio-unsloth", t: "video", n: "Fine-tuning com Unsloth e dados próprios", a: "Prof. Fabio Santos", l: "pt", c: "grátis", h: 2, u: yt("hzASj-mVlOs"), y: "hzASj-mVlOs", g: "pt", f: "Use para entender o fluxo. As versões mudaram desde então.", p: "O processo inteiro em português." }
  ],
  livros: ["raschka:Acompanha a série em vídeo.", "aie:Capítulos 7 e 8."],
  pronto: ["Sei dizer quando ajuste fino é a resposta errada.", "Comparei meu modelo com um bom prompt antes de comemorar."] },

{ id: "final", fase: 8, nome: "Projeto e contratação", titulo: "Mostre o que sabe e passe na entrevista",
  porque: "Um projeto grande, contado bem, e preparo específico. O guia que reúne relatos de quem foi contratado recomenda dois ou três projetos bem acabados antes de se candidatar.",
  mercado: "O processo mediano tem quatro etapas. Um terço inclui teste para casa. Vagas de entrada são cerca de 1% do total, por isso o roteiro manda se candidatar a estágio, back-end e dados bem antes daqui.",
  passos: [
    { id: "field-guide", t: "leitura", n: "AI Engineering Field Guide", a: "Alexey Grigorev", l: "en", c: "grátis", h: 3, u: "https://github.com/alexeygrigorev/ai-engineering-field-guide", f: "Leia Interview e Take-homes.", p: "Baseado em 9.760 vagas e em relatos de candidatos. É a fonte de boa parte dos números desta plataforma." },
    { id: "handbook-int", t: "pratica", n: "AI Engineer Interview Handbook", a: "Projeto aberto", l: "en", c: "grátis", h: 5, u: "https://github.com/bicced/ai-engineer-interview-handbook", f: "Responda em voz alta às perguntas de RAG, avaliação e projeto. Compare com o gabarito.", p: "RAG, agentes, avaliação e desenho de sistemas, atualizado em novembro de 2026." },
    { id: "mock-junior", t: "video", n: "Simulado de entrevista de IA para iniciantes", a: "Think in Models", l: "en", c: "grátis", h: 2, u: yt("s8XZ3z1VhNk"), y: "s8XZ3z1VhNk", f: "Pause antes de cada resposta e responda você primeiro.", p: "Mostra o ritmo e o nível de uma entrevista de entrada." }
  ],
  opcoes: [
    { id: "neetcode", t: "pratica", n: "NeetCode 150, os fáceis e médios", a: "NeetCode", l: "en", c: "grátis", h: 40, u: "https://neetcode.io/roadmap", y: "UrcwDOEBzZE", f: "Uma hora por dia. Priorize listas, dicionários, duas pontas, janela deslizante e árvores.", g: "fundo", p: "Muitas empresas ainda cobram algoritmos, inclusive para IA.", q: CONTRATADOS },
    { id: "neetcode-2026", t: "video", n: "Coding Interviews in 2026", a: "NeetCode", l: "en", c: "grátis", h: .5, u: yt("eTY2Lwnd2fI"), y: "eTY2Lwnd2fI", p: "O que mudou nas entrevistas com a chegada da IA." },
    { id: "deepml", t: "pratica", n: "Deep-ML", a: "deep-ml.com", l: "en", c: "grátis", h: 15, u: "https://www.deep-ml.com/", g: "fundo", p: "Exercícios de implementar atenção, métricas e camadas. Para vagas mais técnicas.", q: CONTRATADOS },
    { id: "galego-leet", t: "video", n: "Os 3 LeetCodes que mais caem em entrevista", a: "Augusto Galego", l: "pt", c: "grátis", h: 1.5, u: yt("sjqB70KIfog"), y: "sjqB70KIfog", g: "pt", f: "Resolva antes de ver a solução.", p: "Um bom primeiro contato com algoritmos de entrevista." }
  ],
  livros: ["ddia:Leia por cima, para desenho de sistemas. A edição de 2026 está bem atualizada.", "momtest:Para conversar com usuários do seu projeto final."],
  pronto: ["Conto meu projeto em 60 segundos, com um número verdadeiro.", "Explico quando não usaria RAG, agentes ou ajuste fino.", "Fiz três entrevistas simuladas, uma com pessoa da área."] }
];

window.TRILHAS = [
{ id: "ingles", nome: "Inglês", titulo: "Inglês para trabalhar com o mundo", trilha: true,
  porque: "Parte do melhor material é em inglês, mas você não precisa dele para começar. São 15 minutos por dia útil, em cinco degraus, enquanto o resto do estudo segue em português.",
  mercado: "Entre 106 engenheiros de ML e IA brasileiros, 23% moram no Brasil e trabalham para empresas de fora.",
  passos: [
    { id: "willow-ti", t: "curso", n: "Inglês para profissionais de TI, curso básico", a: "Johnatan Willow", l: "pt", c: "grátis", h: 7, u: yt("", "PLZFZMpu6X_JcXV5U1N-xXyD0QHbTINa45"), f: "Duas aulas curtas por semana. São 36, de poucos minutos cada.", p: "Vocabulário da área explicado em português. É o melhor começo para quem ainda não acompanha aulas em inglês." },
    { id: "fcc-a2", t: "curso", n: "A2 English for Developers", a: "freeCodeCamp", l: "en", c: "grátis", h: 40, u: "https://www.freecodecamp.org/learn/a2-english-for-developers/", f: "Comece no segundo degrau. Uma ou duas lições por semana bastam. Certificado gratuito.", p: "Inglês ensinado em situações de trabalho com tecnologia." },
    { id: "carina", t: "video", n: "Entrevista de emprego em inglês", a: "Carina Fragozo, English in Brazil", l: "pt", c: "grátis", h: 1, u: yt("BFViq1Z9d8M"), y: "BFViq1Z9d8M", f: "Escreva suas respostas e treine com o tutor.", p: "Perguntas, respostas e expressões, explicadas em português." }
  ],
  opcoes: [
    { id: "fcc-b1", t: "curso", n: "B1 English for Developers", a: "freeCodeCamp", l: "en", c: "grátis", h: 50, u: "https://www.freecodecamp.org/learn/b1-english-for-developers/", f: "Só depois do A2. Sem pressa.", g: "fundo", p: "Reuniões, dúvidas e explicações, com diálogos gravados." },
    { id: "tech-writing", t: "curso", n: "Technical Writing One", a: "Google", l: "en", c: "grátis", h: 4, u: "https://developers.google.com/tech-writing/one", f: "Faça e reescreva em inglês o README do seu melhor projeto.", g: "fundo", p: "O curso que o Google dá aos próprios engenheiros." },
    { id: "latent", t: "video", n: "Latent Space", a: "Podcast de engenharia de IA", l: "en", c: "grátis", h: 20, u: "https://www.latent.space/podcast", y: "_IlTcWciEC4", p: "Um episódio por semana: treina o ouvido e atualiza você ao mesmo tempo." },
    { id: "exponent-comp", t: "video", n: "Top 10 behavioral interview questions", a: "Exponent", l: "en", c: "grátis", h: .5, u: yt("T25I2FQ9Mok"), y: "T25I2FQ9Mok", p: "As perguntas comportamentais que mais aparecem." }
  ],
  livros: [],
  pronto: ["Leio documentação sem traduzir palavra por palavra.", "Escrevo em inglês sobre o meu trabalho: uma mensagem, um relato, a apresentação de um projeto.", "Conto um projeto em inglês por dois minutos."] },
{ id: "carreira", nome: "Carreira e LinkedIn", titulo: "Ser encontrado, entendido e lembrado", trilha: true,
  porque: "Projeto que ninguém vê não gera entrevista. Publique o que aprende desde a primeira etapa.",
  mercado: "Nos relatos reunidos no guia, indicação pesa mais que candidatura fria, e contato direto com quem contrata funciona.",
  passos: [
    { id: "viccari", t: "video", n: "Como montar um perfil poderoso no LinkedIn", a: "Jonny Viccari", l: "pt", c: "grátis", h: 1.5, u: yt("rH_k0HX1SHs"), y: "rH_k0HX1SHs", f: "Refaça título, resumo e destaques. Só escreva o que já é verdade.", p: "Passo a passo em português.", q: ["892 mil visualizações", yt("rH_k0HX1SHs")] },
    { id: "kich", t: "video", n: "GitHub como portfólio", a: "Larissa Kich", l: "pt", c: "grátis", h: 1.5, u: yt("9ygf4hkLVnA"), y: "9ygf4hkLVnA", f: "Monte seu perfil. Quando ficarem prontos, fixe os três projetos de portfólio.", p: "Transforma o GitHub em vitrine." }
  ],
  opcoes: [
    { id: "swyx", t: "leitura", n: "Learn in Public", a: "Shawn Wang (swyx)", l: "en", c: "grátis", h: .5, u: "https://www.swyx.io/learn-in-public", f: "Leia e publique o primeiro post no mesmo dia.", g: "fundo", p: "O texto que convenceu uma geração de desenvolvedores a compartilhar o que aprende." },
    { id: "ballerini", t: "video", n: "Soft skills mais procuradas em tecnologia", a: "Rafaella Ballerini", l: "pt", c: "grátis", h: .5, u: yt("TBTAQyPKK8Y"), y: "TBTAQyPKK8Y", f: "Escolha uma para praticar por mês.", g: "fundo", p: "Exemplos práticos de comunicação e trabalho em equipe." },
    { id: "jvns", t: "leitura", n: "How to ask good questions", a: "Julia Evans", l: "en", c: "grátis", h: .3, u: "https://jvns.ca/blog/good-questions/", p: "O melhor texto curto sobre pedir ajuda em tecnologia." },
    { id: "esperado-jr", t: "video", n: "O que se espera de um analista de dados júnior", a: "Ricardo Andrade", l: "pt", c: "grátis", h: 0.5, u: yt("Lg3pF5vyfuE"), y: "Lg3pF5vyfuE", g: "pt", f: "Marque o que você já faz e o que falta.", p: "Ajuda a não estudar além da conta antes de se candidatar." },
    { id: "sql-entrevista", t: "video", n: "Questões técnicas de SQL para entrevista", a: "Xperiun", l: "pt", c: "grátis", h: 1.5, u: yt("_MWc89hy4UI"), y: "_MWc89hy4UI", g: "pt", f: "Pause e resolva antes da resposta.", p: "O tipo de pergunta que aparece em teste de dados." },
    { id: "case-estagio", t: "video", n: "Case de entrevista para analista de dados", a: "Universidade dos Dados", l: "pt", c: "grátis", h: 1, u: yt("FZ2jcpMofK0"), y: "FZ2jcpMofK0", g: "pt", f: "Resolva o case sozinho e só depois veja a solução.", p: "Um teste no nível de estágio." }
  ],
  livros: ["show:Curto. Sobre compartilhar processo sem virar propaganda.", "inspired:Como times descobrem o que vale construir."],
  pronto: ["Alguém de fora lê meu perfil e diz com precisão o que eu faço.", "Publico com regularidade e respondo comentários.", "Converso com uma pessoa nova da área por mês."] }
];

// Livros: id -> dados. img em img/livros/
window.LIVROS = {
  algoritmos: { n: "Entendendo Algoritmos", a: "Aditya Bhargava", l: "pt", c: "pago", u: "https://www.novatec.com.br/livros/entendendo-algoritmos/", d: "Algoritmos explicados com desenhos." },
  naofaca: { n: "Não me faça pensar", a: "Steve Krug", l: "pt", c: "pago", u: "https://sensible.com/dont-make-me-think/", d: "Usabilidade em uma tarde de leitura." },
  story: { n: "Storytelling com dados", a: "Cole Nussbaumer Knaflic", l: "pt", c: "pago", u: "https://www.storytellingwithdata.com/books", d: "Gráficos que fazem alguém decidir." },
  eloquent: { n: "Eloquent JavaScript, 4ª edição", a: "Marijn Haverbeke", l: "en", c: "grátis online", u: "https://eloquentjavascript.net/", d: "JavaScript a fundo." },
  javaef: { sem: 1, n: "Java Efetivo, 3ª edição", a: "Joshua Bloch", l: "pt", c: "pago", u: "https://www.oreilly.com/library/view/effective-java/9780134686097/", d: "As boas práticas de quem ajudou a criar a linguagem." },
  fde: { sem: 1, n: "Fundamentals of Data Engineering", a: "Joe Reis e Matt Housley", l: "en", c: "pago", u: "https://www.oreilly.com/library/view/fundamentals-of-data/9781098108298/", d: "O mapa da engenharia de dados." },
  sre: { n: "Site Reliability Engineering", a: "Google", l: "en", c: "grátis online", u: "https://sre.google/books/", d: "Como o Google mantém sistemas no ar." },
  tlcl: { n: "The Linux Command Line", a: "William Shotts", l: "en", c: "PDF grátis", u: "https://linuxcommand.org/tlcl.php", d: "Terminal do zero." },
  gpp: { n: "Game Programming Patterns", a: "Robert Nystrom", l: "en", c: "grátis online", u: "https://gameprogrammingpatterns.com/", d: "Como organizar o código de um jogo." },
  webhack: { n: "The Web Application Hacker’s Handbook", a: "Dafydd Stuttard e Marcus Pinto", l: "en", c: "pago", u: "https://portswigger.net/web-security/web-application-hackers-handbook", d: "O clássico de segurança web." },
  agiletest: { n: "Agile Testing", a: "Lisa Crispin e Janet Gregory", l: "en", c: "pago", u: "https://agiletester.ca/", d: "Teste dentro do time." },
  make: { n: "Make: Electronics, 3ª edição", a: "Charles Platt", l: "en", c: "pago", u: "https://www.makershed.com/products/make-electronics-3ed", d: "Eletrônica aprendida na prática." },
  sdi: { n: "System Design Interview", a: "Alex Xu", l: "en", c: "pago", u: "https://bytebytego.com/", d: "Entrevistas de arquitetura, uma por capítulo." },
  aie: { n: "Engenharia de IA", a: "Chip Huyen", l: "pt", c: "pago", u: "https://www.martinsfontespaulista.com.br/engenharia-de-ia-1200231/p", q: CONTRATADOS, d: "O livro da profissão." },
  pense: { n: "Pense em Python, 2ª edição", a: "Allen Downey", l: "pt", c: "grátis online", u: "https://penseallen.github.io/PensePython2e/", d: "Programar pensando, em português." },
  automate: { n: "Automate the Boring Stuff, 3ª edição", a: "Al Sweigart", l: "en", c: "grátis online", u: "https://automatetheboringstuff.com/", d: "Python resolvendo tarefas do dia a dia." },
  progit: { n: "Pro Git", a: "Scott Chacon e Ben Straub", l: "pt", c: "grátis online", u: "https://git-scm.com/book/pt-br/v2", d: "A referência oficial de Git." },
  mckinney: { n: "Python for Data Analysis, 3ª edição", a: "Wes McKinney", l: "en", c: "grátis online", u: "https://wesmckinney.com/book/", d: "Do criador do pandas." },
  fluente: { n: "Python Fluente, 2ª edição", a: "Luciano Ramalho", l: "pt", c: "grátis online", u: "https://pythonfluente.com/2/", d: "Para escrever Python de verdade." },
  robust: { n: "Robust Python", a: "Patrick Viafore", l: "en", c: "pago", u: "https://www.oreilly.com/library/view/robust-python/9781098100650/", d: "Tipos e código que aguenta mudança." },
  cosmic: { n: "Architecture Patterns with Python", a: "Harry Percival e Bob Gregory", l: "en", c: "grátis online", u: "https://www.cosmicpython.com/", d: "Organizar sistemas que crescem." },
  ddia: { n: "Designing Data-Intensive Applications, 2ª edição", a: "Martin Kleppmann e Chris Riccomini", l: "en", c: "pago", u: "https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/", q: CONTRATADOS, d: "Como sistemas grandes funcionam." },
  vibe: { sem: 1, n: "Beyond Vibe Coding", a: "Addy Osmani", l: "en", c: "pago", u: "https://www.oreilly.com/library/view/beyond-vibe-coding/9798341634749/", d: "IA para programar, com critério." },
  mml: { n: "Mathematics for Machine Learning", a: "Deisenroth, Faisal e Ong", l: "en", c: "PDF grátis", u: "https://mml-book.github.io/", d: "A matemática, reunida." },
  homl: { n: "Hands-On Machine Learning with Scikit-Learn and PyTorch", a: "Aurélien Géron", l: "en", c: "pago, código aberto", u: "https://github.com/ageron/handson-mlp", d: "O manual prático de ML." },
  isl: { n: "An Introduction to Statistical Learning", a: "James, Witten, Hastie, Tibshirani", l: "en", c: "PDF grátis", u: "https://www.statlearning.com/", d: "A base estatística." },
  holl: { n: "Hands-On Large Language Models", a: "Jay Alammar e Maarten Grootendorst", l: "en", c: "pago", u: "https://www.oreilly.com/library/view/hands-on-large-language/9781098150952/", d: "LLMs explicados com desenhos." },
  raschka: { n: "Build a Large Language Model (From Scratch)", a: "Sebastian Raschka", l: "en", c: "pago, código aberto", u: "https://github.com/rasbt/LLMs-from-scratch", d: "Um GPT inteiro, linha por linha." },
  udl: { n: "Understanding Deep Learning", a: "Simon Prince", l: "en", c: "PDF grátis", u: "https://udlbook.github.io/udlbook/", q: CONTRATADOS, d: "Teoria clara e atual." },
  handbook: { n: "LLM Engineer’s Handbook", a: "Paul Iusztin e Maxime Labonne", l: "en", c: "pago, código aberto", u: "https://github.com/PacktPublishing/LLM-Engineers-Handbook", q: GUIA, d: "Um sistema completo de ponta a ponta." },
  evals: { n: "Evals for AI Engineers", a: "Shreya Shankar e Hamel Husain", l: "en", c: "pago", u: "https://www.oreilly.com/library/view/evals-for-ai/9798341660717/", d: "Medir sistemas de IA." },
  dmls: { n: "Projetando Sistemas de Machine Learning", a: "Chip Huyen", l: "pt", c: "pago", u: "https://minhabiblioteca.com.br/catalogo/livro/86043/projetando-sistemas-de-machine-learning", d: "Modelos em produção." },
  momtest: { n: "The Mom Test", a: "Rob Fitzpatrick", l: "en", c: "pago", u: "https://www.momtestbook.com/", d: "Conversar com usuários sem se enganar." },
  show: { n: "Mostre seu trabalho!", a: "Austin Kleon", l: "pt", c: "pago", u: "https://austinkleon.com/show-your-work/", d: "Compartilhar o que você faz." },
  inspired: { n: "Inspirado", a: "Marty Cagan", l: "pt", c: "pago", u: "https://www.svpg.com/books/inspired-how-to-create-tech-products-customers-love-2nd-edition/", d: "Produto digital que as pessoas querem." }
};

// Os três projetos que vão para a vitrine. Cada um cresce no mesmo repositório, parte por parte, ao longo das etapas.
// Todo o resto de dados/projetos.md é exercício: ensina, mas não precisa aparecer no perfil.
window.PORTFOLIO = [
  { id: "api", n: "Uma API com dados públicos, no ar", d: "Você responde a uma pergunta da sua cidade, transforma a resposta em API, coloca na nuvem e dá uma interface a ela.",
    p: "Que você é uma pessoa desenvolvedora: dados, testes, deploy e revisão de código feito com IA. Serve para vagas de estágio, back-end e dados, por onde muita gente entra.",
    partes: ["dados/dados-publicos", "apis/api-publica", "nuvem/pacote", "dev-ia/com-agente"] },
  { id: "rag", n: "Um RAG medido, atacado e em produção", d: "Um assistente sobre documentos públicos brasileiros que você mede, coloca no ar, opera por uma semana e tenta quebrar.",
    p: "Que você faz engenharia de IA, e não demonstração. RAG é o tema mais comum dos testes para casa, e 62% das vagas focadas em IA pedem avaliação ou monitoramento.",
    partes: ["rag/rag-publico", "evals/eval-rag", "producao/no-ar", "seguranca/ataque"] },
  { id: "final", n: "Um produto com usuários reais", d: "Você descobre um problema em conversas, constrói a solução e a mantém no ar para pelo menos 10 pessoas.",
    p: "Que você sabe escolher o problema, decidir e entregar. É a história principal da sua entrevista.",
    partes: ["produto/descoberta", "final/capstone"] }
];
// Marco: a partir daqui a pessoa já se candidata, sem esperar o fim do roteiro. precisa: ids de projetos. tarefa: o que fazer agora.
window.MARCO = { depois: "dev-ia", antes: "Quando você já pode se candidatar", n: "Você já pode se candidatar",
  d: "Com o primeiro projeto de portfólio no ar, você tem o que mostrar em vagas de estágio, back-end júnior em Python, dados e automação. Comece aqui, sem esperar o fim do roteiro. Não é garantia de vaga: é quando a busca passa a fazer sentido.",
  precisa: ["git/perfil", "dados/dados-publicos", "apis/api-publica", "nuvem/pacote", "dev-ia/com-agente", "vitrine/perfil-li"],
  tarefa: "contratacao/primeira-rodada" };
}
