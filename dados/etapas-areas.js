// Etapas compartilhadas pelas trilhas das outras áreas. Mesmo formato de etapas.js.
// { ref: "<etapa>/<id>" } reaproveita um item que já existe em outra etapa: marcar em um lugar vale nos dois.
window.EXTRA = [
{ id: "logica", nome: "Lógica de programação", titulo: "Aprenda a pensar em passos",
  porque: "Todo programa é uma lista de decisões e repetições. Quem aprende isso primeiro aprende qualquer linguagem mais rápido.",
  passos: [
    { id: "logica-cev", t: "curso", n: "Curso de lógica de programação", a: "Gustavo Guanabara, Curso em Vídeo", l: "pt", c: "grátis", h: 12, u: "https://www.youtube.com/playlist?list=PLHz_AreHm4dmSj0MHol_aoNYCSGFqvfXV", f: "Todas as aulas, resolvendo os exercícios antes da correção.", p: "O começo mais usado por quem parte do zero no Brasil.", y: "8mei6uVttho", q: ["Relato de quem aprendeu com o canal, no TabNews", "https://www.tabnews.com.br/GRFreire/canais-de-tecnologia-sensacionais"] }
  ],
  opcoes: [
    { id: "scratch", t: "pratica", n: "Scratch", a: "MIT", l: "pt", c: "grátis", h: 4, u: "https://scratch.mit.edu/", f: "Monte um jogo simples com blocos.", p: "Se a primeira aula parecer difícil, comece por aqui." }
  ],
  livros: ["algoritmos:Leia os três primeiros capítulos. Tem desenho em quase toda página."],
  pronto: ["Resolvo um problema no papel antes de abrir o editor.", "Uso condição, repetição e função sem consultar.", "Acho um erro lendo o código linha por linha."] },
{ id: "web", nome: "HTML e CSS", titulo: "Construa páginas que funcionam em qualquer tela",
  porque: "É a base de tudo o que aparece no navegador. Sem ela, os frameworks viram decoreba.",
  passos: [
    { id: "html-cev1", t: "curso", n: "HTML5 e CSS3, módulo 1", a: "Gustavo Guanabara, Curso em Vídeo", l: "pt", c: "grátis", h: 12, u: "https://www.youtube.com/playlist?list=PLHz_AreHm4dkZ9-atkcmcBaMZdmLHft8n", f: "Refaça cada exemplo sem copiar.", p: "Completo, em português e com exercícios.", y: "Ejkb_YpuHWs", q: ["Relato de quem aprendeu com o canal, no TabNews", "https://www.tabnews.com.br/GRFreire/canais-de-tecnologia-sensacionais"] },
    { id: "html-cev2", t: "curso", n: "HTML5 e CSS3, módulo 2", a: "Gustavo Guanabara, Curso em Vídeo", l: "pt", c: "grátis", h: 8, u: "https://www.youtube.com/playlist?list=PLHz_AreHm4dlUpEXkY1AyVLQGcpSgVF8s", f: "Só até publicar o seu primeiro site. O resto fica como consulta.", p: "Aqui você chega ao primeiro site de verdade.", y: "vPNIAJ9B4hg", q: ["Relato de quem aprendeu com o canal, no TabNews", "https://www.tabnews.com.br/GRFreire/canais-de-tecnologia-sensacionais"] },
    { id: "flex-kich", t: "video", n: "Flexbox para iniciantes", a: "Larissa Kich", l: "pt", c: "grátis", h: 1, u: "https://www.youtube.com/watch?v=Z4CbaGCEsTY", f: "Recrie três menus de sites que você usa.", p: "Alinhamento é onde mais gente trava.", y: "Z4CbaGCEsTY" }
  ],
  opcoes: [
    { id: "mdn-web", t: "leitura", n: "Aprenda desenvolvimento web", a: "MDN Web Docs", l: "pt", c: "grátis", h: 15, u: "https://developer.mozilla.org/pt-BR/docs/Learn_web_development", f: "Use como consulta em toda dúvida.", p: "A documentação que os profissionais usam." },
    { id: "odin", t: "curso", n: "The Odin Project: Foundations", a: "The Odin Project", l: "en", c: "grátis", h: 40, u: "https://www.theodinproject.com/paths/foundations/courses/foundations", f: "Faça se já lê bem em inglês.", p: "Aprende-se construindo, do começo ao fim.", g: "fundo" }
  ],
  livros: [],
  pronto: ["Monto um layout a partir de uma imagem, sem framework.", "Sei quando usar flex e quando usar grid.", "Meu site está no ar, com link."] },
{ id: "js", nome: "JavaScript", titulo: "Dê vida à página",
  porque: "É a única linguagem que roda em todos os navegadores e serve também para servidor e aplicativo.",
  passos: [
    { id: "js-cev", t: "curso", n: "Curso de JavaScript", a: "Gustavo Guanabara, Curso em Vídeo", l: "pt", c: "grátis", h: 12, u: "https://www.youtube.com/playlist?list=PLHz_AreHm4dlsK3Nr9GVvXCbpQyHQl1o1", f: "Todas as aulas e exercícios.", p: "A base da linguagem, sem pressa.", y: "BXqUH86F-kA", q: ["Relato de quem aprendeu com o canal, no TabNews", "https://www.tabnews.com.br/GRFreire/canais-de-tecnologia-sensacionais"] },
    { id: "mdn-fetch", desde: "2026-12-25", t: "leitura", n: "Usando Fetch", a: "MDN Web Docs", l: "pt", c: "grátis", h: 1, u: "https://developer.mozilla.org/pt-BR/docs/Web/API/Fetch_API/Using_Fetch", f: "Leia os primeiros exemplos e busque um dado de uma API pública na sua página.", p: "O curso não ensina a buscar dados, e o projeto precisa disso." }
  ],
  opcoes: [
    { id: "js-fcc", t: "curso", n: "Fundamentos de programação com JavaScript", a: "freeCodeCamp em Português", l: "pt", c: "grátis", h: 16, u: "https://www.youtube.com/watch?v=aA31cVca_hI", f: "Use para fixar: pause e resolva antes.", g: "fundo", p: "Mais de oito horas, com muitos exercícios.", y: "aA31cVca_hI" },
    { id: "mdn-js", t: "leitura", n: "Guia de JavaScript", a: "MDN Web Docs", l: "pt", c: "grátis", h: 10, u: "https://developer.mozilla.org/pt-BR/docs/Web/JavaScript/Guide", f: "Leia promessas, módulos e eventos.", p: "O que os cursos de iniciante costumam pular." }
  ],
  livros: ["eloquent:Para depois do curso. Gratuito online, em inglês."],
  pronto: ["Uso eventos, funções e listas sem consultar.", "Busco dados de uma API e trato os erros.", "Leio o erro no console e sei a linha."] },
{ id: "ts", nome: "TypeScript", titulo: "Escreva JavaScript que avisa quando está errado",
  porque: "Projetos grandes de front-end e Node usam TypeScript. Os tipos pegam erros antes de o usuário pegar.",
  passos: [
    { id: "kipper-ts", t: "video", n: "TypeScript para iniciantes", a: "Fernanda Kipper", l: "pt", c: "grátis", h: 2, u: "https://www.youtube.com/watch?v=QoqDr4H2G8U", f: "Digite junto e depois converta um projeto seu.", p: "Direto ao que se usa no trabalho.", y: "QoqDr4H2G8U" }
  ],
  opcoes: [
    { id: "rocha-ts", t: "video", n: "TypeScript para completos iniciantes", a: "Felipe Rocha", l: "pt", c: "grátis", h: 4, u: "https://www.youtube.com/watch?v=ppDsxbUNtNQ", f: "Faça os exemplos com interfaces e generics.", g: "fundo", p: "Complementa com mais prática.", y: "ppDsxbUNtNQ" },
    { id: "ts-doc", t: "leitura", n: "TypeScript Handbook", a: "Microsoft", l: "en", c: "grátis", h: 6, u: "https://www.typescriptlang.org/docs/handbook/intro.html", f: "Leia Narrowing e Generics.", p: "A referência oficial." }
  ],
  livros: [],
  pronto: ["Escrevo tipos para objetos e funções sem usar any.", "Entendo os erros do compilador.", "Sei validar dados que vêm de fora."] },
{ id: "react", nome: "React", titulo: "Monte interfaces a partir de componentes",
  porque: "É a biblioteca de interface mais pedida por aqui. A ideia de componente vale também para as outras.",
  passos: [
    { id: "rocha-react", t: "video", n: "React para completos iniciantes, 2026", a: "Felipe Rocha", l: "pt", c: "grátis", h: 5, u: "https://www.youtube.com/watch?v=2RWsLmu8yVc", f: "Faça o projeto junto e depois refaça sozinho.", p: "Atual, em português e com projeto.", y: "2RWsLmu8yVc" },
    { id: "react-doc", t: "leitura", n: "Aprenda React", a: "Documentação oficial", l: "pt", c: "grátis", h: 5, u: "https://pt-br.react.dev/learn", f: "Leia só as partes de componentes, interatividade e estado. Faça os desafios.", p: "Uma das melhores documentações que existem, em português." }
  ],
  opcoes: [
    { id: "odair-react", t: "video", n: "React na prática, 4 horas de projeto", a: "Odair Michael", l: "pt", c: "grátis", h: 6, u: "https://www.youtube.com/watch?v=WnQ6WrffEok", f: "Mais um projeto guiado, se precisar.", p: "Prática extra antes de criar o seu.", y: "WnQ6WrffEok" },
    { ref: "apis/fullstack" }
  ],
  livros: [],
  pronto: ["Quebro uma tela em componentes antes de programar.", "Entendo quando um efeito é necessário.", "Tenho um app no ar que alguém usa."] },
{ id: "front-prof", nome: "Qualidade no front-end", titulo: "Acessível, rápido e testado",
  porque: "É o que separa a página de estudo do produto. Também é o que aparece em entrevista de pleno.",
  passos: [
    { id: "ballerini-a11y", t: "video", n: "Acessibilidade web na prática", a: "Rafaella Ballerini", l: "pt", c: "grátis", h: 1, u: "https://www.youtube.com/watch?v=zWARLxSSDHI", f: "Aplique cada dica em um projeto seu.", p: "Curto e direto, com código.", y: "zWARLxSSDHI" },
    { id: "webdev", t: "leitura", n: "Learn Accessibility e Learn Performance", a: "web.dev, Google", l: "pt", c: "grátis", h: 3, u: "https://web.dev/learn?hl=pt-br", f: "Só imagens, formulários e teclado.", p: "Guia oficial de quem faz o navegador." },
    { id: "cypress-agilizei", t: "curso", n: "Testes com Cypress para iniciantes", a: "Agilizei", l: "pt", c: "grátis", h: 4, u: "https://www.youtube.com/playlist?list=PLnUo-Rbc3jjztMO4K8b-px4NE-630VNKY", f: "Até conseguir testar o caminho principal do seu app.", p: "Testes de interface em português, passo a passo.", y: "wIjtX0CPaw0" }
  ],
  opcoes: [],
  livros: [],
  pronto: ["Meu app passa pelo teclado do começo ao fim.", "Meço antes de otimizar.", "Os testes pegam uma quebra antes do usuário."] },
{ id: "node", nome: "Node.js", titulo: "Leve o JavaScript para o servidor",
  porque: "Com uma linguagem só, você faz a tela e o que está por trás dela.",
  passos: [
    { id: "rocket-node", t: "video", n: "Node.js do zero em uma aula", a: "Rocketseat", l: "pt", c: "grátis", h: 3, u: "https://www.youtube.com/watch?v=hHM-hr9q4mo", f: "Digite junto e termine com a API funcionando.", p: "Uma API inteira em 90 minutos.", y: "hHM-hr9q4mo" }
  ],
  opcoes: [
    { id: "node-doc", t: "leitura", n: "Introduction to Node.js", a: "nodejs.org", l: "en", c: "grátis", h: 5, u: "https://nodejs.org/en/learn/getting-started/introduction-to-nodejs", f: "Leia as partes de arquivos, HTTP e variáveis de ambiente.", g: "fundo", p: "A base oficial, antes de qualquer framework." }
  ],
  livros: [],
  pronto: ["Crio uma API com validação e banco.", "Sei ler um log de erro no servidor.", "Tenho testes para entradas ruins."] },
{ id: "java", nome: "Java", titulo: "A linguagem dos bancos e das grandes empresas",
  porque: "Bancos, varejo e governo rodam em Java. É um caminho sólido para back-end no Brasil.",
  passos: [
    { id: "java-cev", t: "curso", n: "Curso de Java para iniciantes", a: "Gustavo Guanabara, Curso em Vídeo", l: "pt", c: "grátis", h: 16, u: "https://www.youtube.com/playlist?list=PLHz_AreHm4dkI2ZdjTwZA4mPMxWTfNSpR", f: "Todas as aulas. Depois faça os exercícios com a versão atual do Java.", p: "A base da linguagem, em português.", y: "sTX0UEplF54" },
    { id: "java-stack", desde: "2026-12-25", t: "video", n: "Java do zero ao avançado", a: "Stack Mobile", l: "pt", c: "grátis", h: 6, u: "https://www.youtube.com/watch?v=mxDMTtCEPAY", f: "Veja só classes, listas e exceções. O curso anterior não chega lá.", p: "Mais recente, cobre o que mudou.", y: "mxDMTtCEPAY" }
  ],
  opcoes: [
    { id: "devjava", t: "leitura", n: "Learn Java", a: "dev.java, Oracle", l: "en", c: "grátis", h: 10, u: "https://dev.java/learn/", f: "Leia Records, Streams e Exceptions.", p: "O material oficial e atual." }
  ],
  livros: ["javaef:Só depois de alguns meses de prática."],
  pronto: ["Uso classes, interfaces e coleções sem decorar.", "Escrevo testes com JUnit.", "Trato exceções no lugar certo."] },
{ id: "spring", nome: "Spring Boot", titulo: "APIs em Java como as empresas fazem",
  porque: "É o framework que aparece na maioria das vagas de back-end em Java.",
  passos: [
    { id: "kipper-spring", t: "video", n: "Spring para iniciantes", a: "Fernanda Kipper", l: "pt", c: "grátis", h: 2, u: "https://www.youtube.com/watch?v=YY_hf0FOIcU", f: "Faça junto, até a API responder.", p: "Claro e com projeto completo.", y: "YY_hf0FOIcU" },
    { id: "matheus-spring", t: "video", n: "Spring Boot para iniciantes", a: "Matheus Leandro Ferreira", l: "pt", c: "grátis", h: 4, u: "https://www.youtube.com/watch?v=SqU9v_V32RA", f: "Acrescente uma rota sua ao projeto.", p: "Mais tempo de prática.", y: "SqU9v_V32RA" }
  ],
  opcoes: [
    { id: "spring-guias", t: "leitura", n: "Spring Guides", a: "spring.io", l: "en", c: "grátis", h: 6, u: "https://spring.io/guides", f: "Escolha os de REST, JPA e segurança.", p: "Passos curtos, mantidos pelos autores." }
  ],
  livros: [],
  pronto: ["Crio uma API com banco e validação.", "Escrevo testes de serviço e de rota.", "Explico o caminho de um pedido até o banco."] },
{ id: "algoritmos", nome: "Algoritmos e entrevistas de código", titulo: "Resolva problemas sob pressão",
  porque: "Muitas empresas ainda testam isso. E entender custo evita sistema lento.",
  passos: [
    { id: "galego-dsa", t: "video", n: "Estruturas de dados em 60 minutos", a: "Augusto Galego", l: "pt", c: "grátis", h: 3, u: "https://www.youtube.com/watch?v=TcNt1aW1OMM", f: "Implemente cada estrutura depois de assistir.", p: "O mapa inteiro, em português.", y: "TcNt1aW1OMM" },
    { ref: "final/galego-leet" }
  ],
  opcoes: [
    { ref: "final/neetcode" },
    { id: "cs50-ed", t: "video", n: "CS50 em português: estruturas de dados", a: "CS50, Harvard", l: "pt", c: "grátis", h: 3, u: "https://www.youtube.com/watch?v=pttqNxchp9k", f: "Veja se quiser a base com mais calma.", p: "A aula de Harvard, em português.", y: "pttqNxchp9k" }
  ],
  livros: ["algoritmos:O melhor começo no assunto."],
  pronto: ["Resolvo problemas fáceis em até 20 minutos.", "Digo o custo da minha solução.", "Explico enquanto programo."] },
{ id: "arquitetura", nome: "Arquitetura de sistemas", titulo: "Decida, em vez de decorar",
  porque: "Crescer na carreira é tomar decisões com prós e contras. Aqui você aprende a explicar as suas.",
  passos: [
    { id: "galego-blocos", t: "video", n: "Os blocos de um system design", a: "Augusto Galego", l: "pt", c: "grátis", h: 1, u: "https://www.youtube.com/watch?v=ycaLfuBsfd4", f: "Desenhe cada bloco com suas palavras.", p: "As peças que aparecem em qualquer sistema.", y: "ycaLfuBsfd4" },
    { id: "galego-entrevista", t: "video", n: "Entrevista de system design ao vivo", a: "Augusto Galego", l: "pt", c: "grátis", h: 1, u: "https://www.youtube.com/watch?v=upt7qVSSHHg", f: "Pause e faça o seu desenho antes.", p: "Mostra o ritmo da conversa real.", y: "upt7qVSSHHg" },
    { id: "kipper-clean", t: "video", n: "Descomplicando Clean Architecture", a: "Fernanda Kipper", l: "pt", c: "grátis", h: 2, u: "https://www.youtube.com/watch?v=zcDKQqFmjEA", f: "Aponte em um projeto seu o que está misturado.", p: "Organização de código sem exagero.", y: "zcDKQqFmjEA" }
  ],
  opcoes: [
    { id: "primer", t: "leitura", n: "System Design Primer", a: "Projeto aberto", l: "en", c: "grátis", h: 20, u: "https://github.com/donnemartin/system-design-primer", f: "Leia os temas e faça dois exercícios.", p: "A referência gratuita mais conhecida do assunto.", g: "fundo" }
  ],
  livros: ["ddia:Para quem já trabalha com sistemas.", "sdi:Exemplos de entrevista, um por capítulo."],
  pronto: ["Desenho um sistema em oito caixas e explico cada uma.", "Digo o que perco em cada escolha.", "Estimo volume antes de escolher tecnologia."] },
{ id: "rnative", nome: "React Native", titulo: "Um código, dois celulares",
  porque: "Com o que você já sabe de React, faz aplicativo para Android e iPhone.",
  passos: [
    { id: "rocket-rn", t: "video", n: "React Native em 2026: guia do zero", a: "Rodrigo Gonçalves", l: "pt", c: "grátis", h: 4, u: "https://www.youtube.com/watch?v=7uGjAMhI8G4", f: "Faça junto, testando no seu celular.", p: "Atual e em português.", y: "7uGjAMhI8G4" },
    { id: "expo-doc", t: "leitura", n: "Expo tutorial", a: "Expo", l: "en", c: "grátis", h: 3, u: "https://docs.expo.dev/tutorial/introduction/", f: "Siga o tutorial até o fim.", p: "O caminho oficial para começar." }
  ],
  opcoes: [
    { id: "coff-rn", t: "video", n: "Seu primeiro app com Expo", a: "Coffstack", l: "pt", c: "grátis", h: 2, u: "https://www.youtube.com/watch?v=FULK2o5TRiM", f: "Mais um exemplo guiado, se precisar.", p: "Quarenta minutos, do zero ao app.", y: "FULK2o5TRiM" }
  ],
  livros: [],
  pronto: ["Meu app roda em um celular de verdade.", "Trato falta de internet e de permissão.", "Outras pessoas usaram."] },
{ id: "android", nome: "Android nativo com Kotlin", titulo: "Vá fundo em uma plataforma",
  porque: "Bancos e empresas grandes têm times só de Android. O caminho nativo dá acesso a tudo do aparelho.",
  passos: [
    { id: "aguiar-android", t: "video", n: "Android do zero com Kotlin e Compose", a: "Tiago Aguiar", l: "pt", c: "grátis", h: 2, u: "https://www.youtube.com/watch?v=J-d96V9n8Po", f: "Monte o primeiro app junto.", p: "Entrada rápida e em português.", y: "J-d96V9n8Po" },
    { id: "motta-android", t: "video", n: "App moderno com Compose, MVVM e Hilt", a: "Douglas Motta", l: "pt", c: "grátis", h: 4, u: "https://www.youtube.com/watch?v=x1MDC_W84V8", f: "Siga até a parte do banco de dados.", p: "A arquitetura usada em empresas.", y: "x1MDC_W84V8" }
  ],
  opcoes: [
    { id: "android-basics", t: "curso", n: "Android Basics with Compose", a: "Google", l: "en", c: "grátis", h: 100, u: "https://developer.android.com/courses/android-basics-compose/course", f: "As unidades somam cerca de 100 horas. Comece pelas duas primeiras. Parte do material tem tradução.", g: "fundo", p: "O curso oficial e gratuito, com projetos." }
  ],
  livros: [],
  pronto: ["Faço um app com navegação e banco local.", "Entendo o ciclo de vida da tela.", "Testo em mais de um aparelho."] },
{ id: "loja", nome: "Publicar o aplicativo", titulo: "Da sua máquina para a loja",
  porque: "App publicado, com nota e usuários, vale mais que dez no computador.",
  passos: [
    { id: "ldicas", t: "video", n: "Publicar um aplicativo na Play Store", a: "Ldicas Pro", l: "pt", c: "grátis", h: 1, u: "https://www.youtube.com/watch?v=Y6QNfgvh8cA", f: "Siga com o seu app. Confira as regras atuais no painel da loja.", p: "O passo a passo da tela do Google.", y: "Y6QNfgvh8cA" },
    { id: "play-doc", t: "leitura", n: "Central de políticas para desenvolvedores", a: "Google Play", l: "pt", c: "grátis", h: 1, u: "https://support.google.com/googleplay/android-developer/", f: "Leia testes fechados, privacidade e taxa de registro.", p: "As regras mudam, e a fonte é esta." }
  ],
  opcoes: [],
  livros: [],
  pronto: ["Meu app tem link público.", "Leio relatórios de erro.", "Lancei uma atualização por causa de um usuário."] },
{ id: "planilhas", nome: "Excel e Power BI", titulo: "Responda perguntas com as ferramentas das empresas",
  porque: "É por onde muita vaga de dados começa. Dá resultado em semanas.",
  passos: [
    { ref: "dados/excel-hashtag" },
    { ref: "dados/powerbi-hashtag" }
  ],
  opcoes: [
    { id: "enap-excel", t: "curso", n: "Excel Intermediário", a: "ENAP, Escola Virtual de Governo", l: "pt", c: "grátis", h: 30, u: "https://www.escolavirtual.gov.br/curso/1275", f: "Faça se quiser certificado e mais prática.", p: "Gratuito, com certificado de 30 horas." },
    { id: "enap-pbi", t: "curso", n: "Power BI para Aprimoramento da Gestão", a: "ENAP, Escola Virtual de Governo", l: "pt", c: "grátis", h: 25, u: "https://www.escolavirtual.gov.br/curso/840", f: "Para ir além do painel básico.", p: "Gratuito, com certificado de 25 horas." }
  ],
  livros: [],
  pronto: ["Uso tabela dinâmica e PROCX sem consultar.", "Faço um painel de uma página com conclusão.", "Encontro a causa de um número errado."] },
{ id: "estatistica", nome: "Estatística para dados", titulo: "Saiba quando o número engana",
  porque: "Sem isso, todo gráfico parece uma descoberta.",
  passos: [
    { ref: "matematica/teo-stats" }
  ],
  opcoes: [
    { id: "enap-estat", t: "curso", n: "Estatística para Análise de Dados", a: "ENAP, Escola Virtual de Governo", l: "pt", c: "grátis", h: 25, u: "https://www.escolavirtual.gov.br/curso/930", f: "Faça os exercícios com uma base sua. O curso usa a linguagem R.", g: "fundo", p: "Gratuito e com certificado de 25 horas." },
    { ref: "matematica/statquest-stats" }
  ],
  livros: ["isl:Para aprofundar depois."],
  pronto: ["Escolho entre média e mediana com motivo.", "Mostro a incerteza nos meus gráficos.", "Digo o que os dados não provam."] },
{ id: "historias", nome: "Contar histórias com dados", titulo: "Faça alguém decidir",
  porque: "Análise que ninguém entende não muda nada. Aqui você aprende a mostrar.",
  passos: [
    { id: "hashtag-story", t: "video", n: "Curso básico de storytelling com dados", a: "Hashtag Treinamentos", l: "pt", c: "grátis", h: 4, u: "https://www.hashtagtreinamentos.com/curso-basico-de-storytelling-com-dados-power-bi", y: "IA3L1r2It78", m: [["Escolher os gráficos", "https://www.youtube.com/watch?v=IA3L1r2It78"], ["Simplicidade e organização", "https://www.youtube.com/watch?v=xiWvKo6Chv8"], ["Consistência, contexto e escala", "https://www.youtube.com/watch?v=P-B_pe4QVCA"], ["Saturação, inspiração e ícones", "https://www.youtube.com/watch?v=q_kks-il7sM"], ["Plano de fundo, capa e cores", "https://www.youtube.com/watch?v=BVTjQmmoL8k"]], f: "As cinco aulas, na ordem. Depois de cada uma, melhore o mesmo gráfico seu. A página traz as aulas também em texto.", p: "Vai da escolha do gráfico ao acabamento, com exemplos no Power BI." },
    { id: "fromdata", t: "leitura", n: "From Data to Viz", a: "Yan Holtz e Conor Healy", l: "en", c: "grátis", h: 1, u: "https://www.data-to-viz.com/", f: "Abra antes de escolher um gráfico. É visual, então o inglês não atrapalha.", p: "Mostra qual gráfico serve para cada dado, com os erros comuns." }
  ],
  opcoes: [
    { id: "enap-viz", t: "curso", n: "Visualização de Dados Aplicada à Transformação Digital", a: "ENAP, Escola Virtual de Governo", l: "pt", c: "grátis", h: 25, u: "https://www.escolavirtual.gov.br/curso/802", f: "Refaça um gráfico ruim a cada módulo.", g: "fundo", p: "Gratuito, com certificado de 25 horas." }
  ],
  livros: ["story:O livro mais usado sobre o tema."],
  pronto: ["Escolho o gráfico pela pergunta.", "Tiro o que não ajuda.", "Apresento em três minutos."] },
{ id: "pipelines", nome: "Pipelines de dados", titulo: "Faça os dados chegarem sozinhos",
  porque: "É o centro da engenharia de dados: buscar, limpar, guardar e avisar quando falha.",
  passos: [
    { id: "vblu-projeto", t: "video", n: "Projeto completo de engenharia de dados", a: "vbluuiza", l: "pt", c: "grátis", h: 4, u: "https://www.youtube.com/watch?v=I8qPqbXQBDU", f: "Construa junto e troque a fonte de dados.", p: "Um projeto inteiro, do zero.", y: "I8qPqbXQBDU" },
    { id: "dataway-airflow", t: "video", n: "Apache Airflow na prática", a: "DataWay", l: "pt", c: "grátis", h: 3, u: "https://www.youtube.com/watch?v=cET2DwVhnc4", f: "Agende o seu pipeline. A tela mudou um pouco nas versões novas.", p: "A ferramenta de agendamento mais citada na área.", y: "cET2DwVhnc4" },
    { id: "dbt-fund", t: "curso", n: "dbt Fundamentals", a: "dbt Labs", l: "en", c: "grátis", h: 6, u: "https://learn.getdbt.com/courses/dbt-fundamentals", m: [["Na plataforma do dbt", "https://learn.getdbt.com/courses/dbt-fundamentals"], ["No seu computador, com VS Code", "https://learn.getdbt.com/courses/dbt-fundamentals-vs-code"]], f: "Escolha uma das duas versões. Refaça com as tabelas do seu pipeline e escreva dois testes. Pede cadastro.", p: "O curso oficial: modelos, fontes, testes e documentação, do começo ao fim." }
  ],
  opcoes: [
    { id: "jornada-dbt", t: "video", n: "dbt com PostgreSQL em dez minutos", a: "Jornada de Dados", l: "pt", c: "grátis", h: 1, u: "https://www.youtube.com/watch?v=UF1PaO87FvM", f: "Veja antes do curso oficial, para entender a ideia em português.", g: "pt", p: "Uma demonstração rápida. Não substitui o curso.", y: "UF1PaO87FvM" },
    { id: "de-zoomcamp", t: "curso", n: "Data Engineering Zoomcamp", a: "DataTalks.Club", l: "en", c: "grátis", h: 80, u: "https://github.com/DataTalksClub/data-engineering-zoomcamp", f: "Faça quando seu inglês permitir.", p: "O curso gratuito mais completo da área, com projeto.", g: "fundo" }
  ],
  livros: ["fde:O mapa da profissão."],
  pronto: ["Meu pipeline roda sem mim.", "Sei reprocessar um dia.", "Tenho testes nos dados."] },
{ id: "spark", nome: "Big data com Spark", titulo: "Quando os dados não cabem em um computador",
  porque: "Empresas com muito volume usam Spark e nuvem de dados. Aprenda depois de dominar SQL.",
  passos: [
    { id: "dataway-spark", t: "video", n: "Python com Apache Spark", a: "DataWay", l: "pt", c: "grátis", h: 2, u: "https://www.youtube.com/watch?v=WwrX1YVmOyA", f: "Rode os exemplos no seu computador.", p: "A entrada mais simples, em português.", y: "WwrX1YVmOyA" },
    { id: "databricks-zero", t: "video", n: "Databricks do zero", a: "Data Engineer Help", l: "pt", c: "grátis", h: 2, u: "https://www.youtube.com/watch?v=LHchkE1-gX4", f: "Use a versão gratuita.", p: "O ambiente em que muita empresa roda Spark.", y: "LHchkE1-gX4" }
  ],
  opcoes: [
    { id: "spark-doc", t: "leitura", n: "Spark SQL Guide", a: "Apache Spark", l: "en", c: "grátis", h: 6, u: "https://spark.apache.org/docs/latest/sql-programming-guide.html", f: "Leia sobre partições e joins.", p: "A fonte oficial." }
  ],
  livros: ["ddia:Capítulos sobre particionamento e processamento."],
  pronto: ["Sei quando não usar Spark.", "Leio um plano de execução.", "Filtro cedo e particiono com motivo."] },
{ id: "mlops", nome: "MLOps", titulo: "Coloque modelos para trabalhar",
  porque: "Treinar é uma parte pequena. O resto é versionar, publicar, medir e trocar o modelo com segurança.",
  passos: [
    { id: "mlflow-palanca", t: "video", n: "O que é MLflow", a: "PalancaCode", l: "pt", c: "grátis", h: 1, u: "https://www.youtube.com/watch?v=QvBaLBAdXYM", f: "Só esta aula, para entender a ideia. A prática vem no guia oficial.", p: "Por que registrar experimentos, em português.", y: "QvBaLBAdXYM" },
    { id: "mlflow-oficial", t: "pratica", n: "MLflow: registrar, guardar e servir um modelo", a: "Documentação oficial", l: "en", c: "grátis", h: 6, u: "https://mlflow.org/docs/latest/ml/getting-started/quickstart/", m: [["Registrar treinos", "https://mlflow.org/docs/latest/ml/getting-started/quickstart/"], ["Guardar versões do modelo", "https://mlflow.org/docs/latest/ml/model-registry/tutorial/"], ["Servir o modelo", "https://mlflow.org/docs/latest/ml/deployment/deploy-model-locally/"]], f: "As três partes, na ordem, com o seu classificador no lugar do exemplo. No fim, volte para a versão anterior do modelo. Use o tradutor.", p: "O mesmo projeto do treino ao modelo respondendo, sem pular etapa." }
  ],
  opcoes: [
    { id: "mlflow-deploy", t: "video", n: "MLflow: projeto e deploy", a: "Data Review", l: "pt", c: "grátis", h: 1, u: "https://www.youtube.com/watch?v=pyyszPiL3zg", f: "É a aula 7 de uma série. Veja depois do guia oficial, como mais um exemplo.", g: "pt", p: "Mostra um projeto em português.", y: "pyyszPiL3zg" },
    { id: "zoomcamp-mlops", t: "curso", n: "MLOps Zoomcamp", a: "DataTalks.Club", l: "en", c: "grátis", h: 60, u: "https://github.com/DataTalksClub/mlops-zoomcamp", f: "Quando seu inglês permitir.", p: "O curso gratuito mais completo do tema.", g: "fundo" }
  ],
  livros: ["dmls:A referência da área."],
  pronto: ["Repito um treino de um mês atrás.", "Tenho volta rápida para o modelo anterior.", "Meço depois de publicar."] },
{ id: "linux", nome: "Linux e terminal", titulo: "Sinta-se em casa no servidor",
  porque: "Quase tudo na internet roda em Linux. Quem opera, protege ou publica sistemas vive aqui.",
  passos: [
    { id: "rubao-linux", t: "curso", n: "Curso de Linux, fundamentos", a: "Canal do Rubão", l: "pt", c: "grátis", h: 12, u: "https://www.youtube.com/playlist?list=PLngBIlhVG6IW71_CnxBpskooi_mZj4Nzd", f: "As aulas de comandos, arquivos, permissões e processos. Digite tudo em uma máquina virtual.", p: "Completo e em português.", y: "MylH5Daru8U" }
  ],
  opcoes: [
    { ref: "git/missing" }
  ],
  livros: ["tlcl:Gratuito online, em inglês. Use como consulta."],
  pronto: ["Navego e edito arquivos sem interface gráfica.", "Leio registros para achar um erro.", "Restauro uma cópia."] },
{ id: "redes-comp", nome: "Redes de computadores", titulo: "Entenda o caminho de cada clique",
  porque: "Nuvem, segurança e suporte falam essa língua: IP, DNS, porta e rota.",
  passos: [
    { id: "nattane", t: "video", n: "Redes explicadas de um jeito simples", a: "Professora Nattane", l: "pt", c: "grátis", h: 0.5, u: "https://www.youtube.com/watch?v=q0S75nKpmcw", f: "Assista antes do curso.", p: "Dá a visão geral em 17 minutos.", y: "q0S75nKpmcw" },
    { id: "elmano-redes", t: "curso", n: "Redes de Computadores e a Internet", a: "Elmano Ramalho Cavalcanti", l: "pt", c: "grátis", h: 10, u: "https://www.youtube.com/playlist?list=PLoucIh_I7rD2Z2EJ1XydBflcknM3w0kh8", f: "Só as aulas de DNS, HTTP, TCP e endereços IP.", p: "Um curso universitário, em português.", y: "Ky7oxxF67MI" }
  ],
  opcoes: [
    { id: "netacad", t: "curso", n: "Networking Basics", a: "Cisco Networking Academy", l: "pt", c: "grátis", h: 22, u: "https://www.netacad.com/courses/networking-basics", f: "Faça se quiser laboratórios e o selo da Cisco.", p: "Gratuito, com simulador." }
  ],
  livros: [],
  pronto: ["Explico IP, máscara, porta e DNS.", "Uso ping, traceroute e nslookup para achar um problema.", "Desenho uma rede pequena."] },
{ id: "k8s", nome: "Kubernetes", titulo: "Muitos contêineres, uma direção",
  porque: "Aparece em boa parte das vagas de DevOps e nuvem. Só faz sentido depois de dominar Docker.",
  passos: [
    { id: "lazara-k8s", t: "video", n: "O mínimo que você precisa saber sobre Kubernetes", a: "Maria Lazara", l: "pt", c: "grátis", h: 1.5, u: "https://www.youtube.com/watch?v=z3hOWY46OMQ", f: "Desenhe cada peça enquanto assiste.", p: "O vocabulário, sem assustar.", y: "z3hOWY46OMQ" },
    { id: "linuxtips-k8s", t: "video", n: "Tutorial de Kubernetes para iniciantes", a: "LINUXtips", l: "pt", c: "grátis", h: 3, u: "https://www.youtube.com/watch?v=zEOeukcJl6E", f: "Rode no seu computador com kind ou minikube.", p: "Prática guiada, de quem ensina isso há anos.", y: "zEOeukcJl6E" },
    { id: "k8s-doc", t: "leitura", n: "Aprenda as noções básicas do Kubernetes", a: "Documentação oficial", l: "pt", c: "grátis", h: 3, u: "https://kubernetes.io/pt-br/docs/tutorials/kubernetes-basics/", f: "Faça os seis módulos.", p: "Tutorial oficial, em português." }
  ],
  opcoes: [],
  livros: [],
  pronto: ["Escrevo um Deployment e um Service.", "Descubro por que um pod não sobe.", "Digo quando Kubernetes é exagero."] },
{ id: "iac", nome: "Infraestrutura como código", titulo: "Crie servidores com um arquivo",
  porque: "Clicar no painel não se repete. Código se repete, se revisa e se desfaz.",
  passos: [
    { id: "kipper-tf", t: "video", n: "Infraestrutura na AWS com Terraform", a: "Fernanda Kipper", l: "pt", c: "grátis", h: 1.5, u: "https://www.youtube.com/watch?v=BslJdgv_I2c", f: "Faça junto e destrua tudo no fim.", p: "O fluxo completo em 36 minutos.", y: "BslJdgv_I2c" },
    { id: "gasparoto", t: "curso", n: "Curso de Terraform com AWS", a: "Cleber Gasparoto", l: "pt", c: "grátis", h: 4, u: "https://www.youtube.com/playlist?list=PLWQmZVQayUUIgSmOj3GPH2BJcn0hOzIaP", f: "As primeiras aulas, até estado e variáveis. Confira as versões atuais.", p: "Vinte e quatro aulas em português.", y: "bIPF_hzmQGE" }
  ],
  opcoes: [
    { id: "hashi-tf", t: "pratica", n: "Terraform tutorials", a: "HashiCorp", l: "en", c: "grátis", h: 6, u: "https://developer.hashicorp.com/terraform/tutorials", f: "Faça a trilha Get Started.", p: "A prática oficial.", q: ["roadmap.sh, na trilha de Terraform", "https://roadmap.sh/terraform"] }
  ],
  livros: [],
  pronto: ["Crio e destruo um ambiente por código.", "Leio o plano antes de aplicar.", "Não deixo gasto esquecido."] },
{ id: "observ", nome: "Observabilidade", titulo: "Saiba antes do cliente",
  porque: "Sistema no ar sem medição é voo cego. Métrica, registro e aviso mostram o que está acontecendo.",
  passos: [
    { id: "fullcycle-prom", t: "video", n: "Monitore sua aplicação com Prometheus e Grafana", a: "Full Cycle", l: "pt", c: "grátis", h: 0.5, u: "https://www.youtube.com/watch?v=qvwI3OHDovE", f: "Veja a ideia antes de instalar.", p: "O essencial em 15 minutos.", y: "qvwI3OHDovE" },
    { id: "veronez-prom", t: "video", n: "Monitorar aplicações e Docker", a: "Fabricio Veronez", l: "pt", c: "grátis", h: 2, u: "https://www.youtube.com/watch?v=mwIQJ1m9ulY", f: "Monte junto, com a sua aplicação.", p: "Prática completa em português.", y: "mwIQJ1m9ulY" }
  ],
  opcoes: [],
  livros: ["sre:Gratuito online, em inglês. Leia sobre metas e plantão."],
  pronto: ["Meço tempo, erro e volume.", "Um aviso meu já pegou um problema.", "Escrevi um relato de falha sem culpar ninguém."] },
{ id: "cloud-prof", nome: "Nuvem na prática", titulo: "Escolha, monte e pague pouco",
  porque: "Saber o nome dos serviços é o começo. O trabalho é escolher o certo e controlar o custo.",
  passos: [
    { ref: "nuvem/aws-pt" }
  ],
  opcoes: [
    { id: "ms-az900", t: "curso", n: "Fundamentos do Azure", a: "Microsoft Learn", l: "pt", c: "grátis", h: 1, u: "https://learn.microsoft.com/pt-br/training/paths/microsoft-azure-fundamentals-describe-cloud-concepts/", f: "É a primeira de quatro partes. Faça para comparar os dois provedores.", g: "fundo", p: "Trilha oficial, gratuita e em português." },
    { id: "andrade-az", t: "video", n: "AZ-900 em português", a: "Raphael Andrade", l: "pt", c: "grátis", h: 9, u: "https://www.youtube.com/watch?v=TT-gJh8j-vc", f: "Se for fazer a prova, veja inteiro. Confira o conteúdo atual do exame.", p: "Oito horas de aula.", y: "TT-gJh8j-vc" },
    { id: "aws-builder", t: "curso", n: "AWS Skill Builder", a: "Amazon Web Services", l: "pt", c: "grátis", h: 10, u: "https://skillbuilder.aws/", f: "Filtre por português e gratuito.", p: "Os cursos oficiais da AWS." }
  ],
  livros: [],
  pronto: ["Desenho uma rede com parte pública e privada.", "Dou permissão mínima.", "Estimo o custo antes de criar."] },
{ id: "seg-base", nome: "Fundamentos de segurança", titulo: "Pense como quem protege",
  porque: "Antes de ferramenta, vem o raciocínio: o que proteger, de quem e a que custo.",
  passos: [
    { id: "lockshield", t: "video", n: "Como eu aprenderia cibersegurança", a: "Douglas Lockshield", l: "pt", c: "grátis", h: 1, u: "https://www.youtube.com/watch?v=3MAUxZyEu3M", f: "Compare com este roteiro e ajuste o seu.", p: "Um plano realista, de quem trabalha na área.", y: "3MAUxZyEu3M" },
    { id: "thm-pre", t: "pratica", n: "Salas gratuitas de rede, web e defesa", a: "TryHackMe", l: "en", c: "grátis", h: 12, u: "https://tryhackme.com/resources/blog/free-tryhackme-training-to-learn-cyber-security-in-2026", f: "A página lista só as salas gratuitas. Nesta ordem: What Is Networking, DNS in Detail, HTTP in Detail, Web Application Basics, Web Security Essentials e Defensive Security Intro. O texto é curto e aceita tradutor.", p: "Laboratório no navegador, em ambiente permitido." }
  ],
  opcoes: [
    { ref: "seguranca/enap-lgpd" },
    { ref: "seguranca/cs50-cyber" }
  ],
  livros: [],
  pronto: ["Explico um ataque comum sem jargão.", "Avalio risco por chance e estrago.", "Só testo onde tenho permissão."] },
{ id: "soc", nome: "Defesa e monitoramento", titulo: "Ache o ataque no meio do barulho",
  porque: "É a porta de entrada mais comum em segurança: ler alertas e decidir o que é real.",
  passos: [
    { id: "natalia-soc", t: "video", n: "Como iniciar em SOC", a: "CYBERDIMENSION", l: "pt", c: "grátis", h: 2, u: "https://www.youtube.com/watch?v=i-zQZ1uVD8Q", f: "Anote o que uma pessoa faz no primeiro nível.", p: "Conversa com quem trabalha na área.", y: "i-zQZ1uVD8Q" },
    { id: "thm-soc", t: "pratica", n: "Salas gratuitas de monitoramento", a: "TryHackMe", l: "en", c: "grátis", h: 12, u: "https://tryhackme.com/resources/blog/free-tryhackme-training-to-learn-cyber-security-in-2026", f: "Nesta ordem: Intro to Logs, Intro to SIEM, Introduction to EDRs, Windows Logging for SOC, Pyramid of Pain e Phishing Emails 1. A trilha SOC Level 1, com tudo em sequência, é paga e não é necessária aqui.", p: "A prática mais próxima do dia a dia." },
    { id: "wazuh", t: "pratica", n: "Wazuh, guia de início", a: "Wazuh", l: "en", c: "grátis", h: 4, u: "https://documentation.wazuh.com/current/quickstart.html", f: "Instale em casa e gere alertas de propósito.", p: "Ferramenta aberta, usada por empresas." }
  ],
  opcoes: [],
  livros: [],
  pronto: ["Leio registros e monto uma linha do tempo.", "Separo alerta real de ruído com motivo.", "Escrevo relatório que um gestor entende."] },
{ id: "pentest", nome: "Teste de invasão", titulo: "Ataque com permissão",
  porque: "Quem sabe atacar defende melhor. Só em ambiente seu ou com autorização por escrito.",
  passos: [
    { id: "solyd", t: "curso", n: "Introdução ao Hacking e Pentest 3.0", a: "Solyd Offensive Security", l: "pt", c: "grátis", h: 5, u: "https://www.youtube.com/watch?v=MdRN7CRkEF4", f: "Faça nos laboratórios indicados.", p: "Curso gratuito e recente, em português.", y: "MdRN7CRkEF4" },
    { id: "portswigger-ac", t: "pratica", n: "Web Security Academy", a: "PortSwigger", l: "en", c: "grátis", h: 14, u: "https://portswigger.net/web-security", f: "Injeção de SQL, XSS e controle de acesso, nos níveis fáceis.", p: "O melhor laboratório gratuito de segurança web.", q: ["roadmap.sh, na trilha de segurança", "https://roadmap.sh/cyber-security"] }
  ],
  opcoes: [],
  livros: ["webhack:Clássico. Use como consulta."],
  pronto: ["Encontro falhas web em laboratório.", "Escrevo relatório com correção.", "Conheço os limites da lei."] },
{ id: "qa-base", nome: "Fundamentos de teste", titulo: "Encontre o erro antes do usuário",
  porque: "Testar é fazer boas perguntas. É uma porta de entrada para quem está começando em tecnologia.",
  passos: [
    { id: "qalizando", t: "curso", n: "Curso do zero ao QA", a: "QAlizando", l: "pt", c: "grátis", h: 11, u: "https://www.youtube.com/playlist?list=PL0nYAInGtru1q0laP62tgjTWohsij782i", f: "Faça os exercícios com um site que você usa.", p: "Cinquenta e oito aulas curtas, em português.", y: "tX3SKUaGL14" },
    { id: "many-postman", t: "video", n: "Testes de API com Postman", a: "Many, QA", l: "pt", c: "grátis", h: 1, u: "https://www.youtube.com/watch?v=p5qoiuFA4hs", f: "Monte a sua coleção.", p: "A ferramenta mais comum nas vagas de entrada.", y: "p5qoiuFA4hs" }
  ],
  opcoes: [
    { id: "julio-api", t: "curso", n: "Testes de API REST", a: "Julio de Lima", l: "pt", c: "grátis", h: 12, u: "https://www.youtube.com/playlist?list=PLf8x7B3nFTl17WeEVj405tHlstiq1kNBX", f: "Repita com uma API pública.", g: "fundo", p: "De uma referência brasileira na área.", y: "VqVQ7vHY32o", q: ["Trilha de QA publicada na DIO", "https://www.dio.me/articles/trilha-quality-assurance-qa"] }
  ],
  livros: ["agiletest:Para entender o papel do QA no time."],
  pronto: ["Escrevo casos de teste a partir de uma regra.", "Testo uma API sem tela.", "Priorizo por risco."] },
{ id: "qa-auto", nome: "Automação de testes", titulo: "Deixe o computador repetir",
  porque: "Automatizar libera a pessoa para pensar. É também o que mais aumenta o salário na área.",
  passos: [
    { id: "many-playwright", t: "video", n: "Playwright do zero, passo a passo", a: "Many, QA", l: "pt", c: "grátis", h: 3, u: "https://www.youtube.com/watch?v=z_S_5-ltKss", f: "Digite junto e troque o site de exemplo.", p: "A ferramenta que mais cresce, em português.", y: "z_S_5-ltKss" },
    { id: "playwright-doc", t: "leitura", n: "Playwright: Getting started", a: "Microsoft", l: "en", c: "grátis", h: 2, u: "https://playwright.dev/docs/intro", f: "Leia sobre localizadores e boas práticas.", p: "Evita teste que falha sem motivo." }
  ],
  opcoes: [
    { ref: "front-prof/cypress-agilizei" }
  ],
  livros: [],
  pronto: ["Automatizo um caminho completo.", "Meus testes não falham sem motivo.", "Eles rodam sozinhos a cada mudança."] },
{ id: "ux-base", nome: "Fundamentos de UX", titulo: "Entenda a pessoa antes da tela",
  porque: "Design começa com pergunta, não com cor. É pesquisa, conversa e teste.",
  passos: [
    { id: "chief-ux", t: "curso", n: "UX Design na prática", a: "Chief of Design", l: "pt", c: "grátis", h: 7, u: "https://www.youtube.com/playlist?list=PLwgL9IEA0PxVxs3z5_q0Sl4zV7YkM8AAH", f: "Aplique cada ferramenta em um problema seu.", p: "Métodos de UX em português, um por aula.", y: "uXmPTG8tfBo" },
    { id: "laws", t: "leitura", n: "Laws of UX", a: "Jon Yablonski", l: "en", c: "grátis", h: 1, u: "https://lawsofux.com/", f: "Ache um exemplo de cada lei em um app que você usa.", p: "Curto, visual e fácil de traduzir.", q: ["Blog da Adobe", "https://blog.adobe.com/en/publish/2018/04/17/ux-designers-need-check-laws-ux"] }
  ],
  opcoes: [],
  livros: ["naofaca:O melhor primeiro livro sobre usabilidade."],
  pronto: ["Faço uma entrevista sem induzir a resposta.", "Junto o que ouvi em poucos problemas claros.", "Defendo uma decisão com evidência."] },
{ id: "figma", nome: "Interface com Figma", titulo: "Desenhe telas que dá para construir",
  porque: "Figma é a ferramenta que aparece em quase toda vaga de design de produto.",
  passos: [
    { id: "knabbenn-26", t: "video", n: "Figma: aulão e protótipo interativo", a: "Andrey Knabbenn", l: "pt", c: "grátis", h: 2, u: "https://www.youtube.com/watch?v=1a8P6Qyie30", f: "Faça junto e entregue o protótipo.", p: "Atual, do zero ao protótipo.", y: "1a8P6Qyie30" },
    { id: "figma-help", t: "pratica", n: "Figma for beginners", a: "Figma", l: "en", c: "grátis", h: 4, u: "https://help.figma.com/hc/en-us/sections/30880632542743-Figma-Design-for-beginners", f: "Faça os exercícios de auto layout e componentes.", p: "O curso oficial." }
  ],
  opcoes: [],
  livros: [],
  pronto: ["Uso auto layout e componentes sem pensar.", "Desenho os estados de erro e vazio.", "Entrego arquivo que o dev entende."] },
{ id: "ux-port", nome: "Portfólio de design", titulo: "Mostre como você pensa",
  porque: "Em design, o portfólio é o currículo. Ele precisa mostrar o caminho, não só a tela bonita.",
  passos: [
    { id: "circuit", t: "video", n: "Portfólio de UX em 2026", a: "Design Circuit", l: "pt", c: "grátis", h: 1, u: "https://www.youtube.com/watch?v=A9OXOqvRxeE", f: "Compare com o seu.", p: "Uma estrutura simples e atual.", y: "A9OXOqvRxeE" },
    { id: "gonzalez", t: "video", n: "Dicas para portfólio de UX júnior", a: "Caio Gonzalez", l: "pt", c: "grátis", h: 0.5, u: "https://www.youtube.com/watch?v=sug-BTQ9RA4", f: "Anote três erros que você também comete.", p: "Mostra revisões reais.", y: "sug-BTQ9RA4" }
  ],
  opcoes: [],
  livros: [],
  pronto: ["Conto um caso em três minutos.", "Tenho dois casos completos.", "Digo o que deu errado sem drama."] },
{ id: "agil", nome: "Trabalho em time e métodos ágeis", titulo: "Entregue em partes pequenas",
  porque: "Quase todo time de tecnologia usa algo daqui. Saber o motivo vale mais que saber o nome das reuniões.",
  passos: [
    { id: "scrum9", t: "video", n: "Scrum em 9 minutos", a: "MindMaster", l: "pt", c: "grátis", h: 0.3, u: "https://www.youtube.com/watch?v=XfvQWnRgxG0", f: "Assista antes do guia.", p: "O resumo mais visto em português.", y: "XfvQWnRgxG0" },
    { id: "guia-scrum", t: "leitura", n: "Guia do Scrum", a: "Ken Schwaber e Jeff Sutherland", l: "pt", c: "grátis", h: 1, u: "https://scrumguides.org/", f: "Baixe em português. São poucas páginas.", p: "A fonte oficial e gratuita." }
  ],
  opcoes: [],
  livros: [],
  pronto: ["Quebro um objetivo em tarefas pequenas.", "Priorizo com critério claro.", "Conduzo uma conversa de melhoria."] },
{ id: "produto-base", nome: "Gestão de produto", titulo: "Decida o que vale a pena construir",
  porque: "O trabalho é escolher o problema certo e provar que valeu, junto com design e tecnologia.",
  passos: [
    { id: "tera-pm", t: "video", n: "O que faz um Product Manager", a: "Tera", l: "pt", c: "grátis", h: 1, u: "https://www.youtube.com/watch?v=MsSywiiCBMk", f: "Anote o que você já faz em outro papel.", p: "O papel, as entregas e os limites.", y: "MsSywiiCBMk" },
    { id: "saibala", t: "video", n: "Product Manager e Product Owner", a: "Saibalá", l: "pt", c: "grátis", h: 0.5, u: "https://www.youtube.com/watch?v=YrjdmjpOJKI", f: "Compare com três vagas reais.", p: "Tira a confusão entre os cargos.", y: "YrjdmjpOJKI" },
    { id: "svpg", t: "leitura", n: "Artigos do SVPG", a: "Marty Cagan", l: "en", c: "grátis", h: 2, u: "https://www.svpg.com/articles/", f: "Três artigos: descoberta, risco e resultado. Use o tradutor.", p: "De quem mais influenciou a área.", q: ["Guia de leituras de produto da Tempo", "https://www.tempo.io/guides/product-management-blogs-publications-product-managers"] }
  ],
  opcoes: [],
  livros: ["inspired:O livro mais citado da profissão.", "momtest:Curto. Ensina a conversar com usuários."],
  pronto: ["Escrevo um problema sem embutir a solução.", "Digo não com argumento.", "Escolho uma medida antes de construir."] },
{ id: "godot", nome: "Seu primeiro jogo com Godot", titulo: "Faça um jogo pequeno e termine",
  porque: "Godot é gratuita, leve e boa para começar. Terminar um jogo pequeno ensina mais que começar um grande.",
  passos: [
    { id: "devjogos-godot", t: "video", n: "Godot 4 e programação em GDScript", a: "Desenvolvendo Jogos", l: "pt", c: "grátis", h: 8, u: "https://www.youtube.com/watch?v=VHDbUqXcSpU", f: "Faça junto e mude as regras do jogo de exemplo.", p: "Curso gratuito de cinco horas e meia.", y: "VHDbUqXcSpU" }
  ],
  opcoes: [
    { id: "nextindie", t: "curso", n: "Godot 4 para iniciantes", a: "NextIndie Academy", l: "pt", c: "grátis", h: 7, u: "https://www.youtube.com/playlist?list=PLXiMbAkZF_BlKDfPoIOwFmmzC4dHX1eQt", f: "Use como segunda prática.", g: "fundo", p: "Outro jeito de ver os mesmos conceitos.", y: "dS4REmrkERg" },
    { id: "godot-doc", t: "leitura", n: "Documentação da Godot", a: "Godot Engine", l: "pt", c: "grátis", h: 6, u: "https://docs.godotengine.org/pt-br/4.x/getting_started/introduction/index.html", f: "Leia o passo a passo do primeiro jogo 2D.", p: "Oficial, com tradução." }
  ],
  livros: ["gpp:Gratuito online, em inglês. Para depois do segundo jogo."],
  pronto: ["Terminei um jogo pequeno.", "Vi gente jogando e mudei algo.", "Entendo cena, sinal e colisão."] },
{ id: "unity", nome: "Unity e C#", titulo: "A ferramenta que mais aparece em vaga",
  porque: "Muitos estúdios brasileiros usam Unity, principalmente para celular.",
  passos: [
    { id: "devjogos-unity", t: "video", n: "Unity e programação em C#", a: "Desenvolvendo Jogos", l: "pt", c: "grátis", h: 10, u: "https://www.youtube.com/watch?v=aTylwR57tLs", f: "Faça os projetos e troque uma mecânica.", p: "Sete horas gratuitas, em português.", y: "aTylwR57tLs" }
  ],
  opcoes: [
    { id: "csharp-fredi", t: "video", n: "C# para iniciantes", a: "Fredi", l: "pt", c: "grátis", h: 8, u: "https://www.youtube.com/watch?v=oTivhgjbhIg", f: "Priorize classes e listas.", g: "fundo", p: "A linguagem usada na Unity.", y: "oTivhgjbhIg" }
  ],
  livros: [],
  pronto: ["Faço um jogo pequeno em Unity.", "Uso C# sem copiar tudo.", "Meço o desempenho."] },
{ id: "jogo-pub", nome: "Publicar um jogo", titulo: "Lance, ouça e melhore",
  porque: "Estúdio contrata quem termina jogo. Uma página com jogo jogável vale mais que diploma.",
  passos: [
    { id: "itch", t: "leitura", n: "Creator docs", a: "itch.io", l: "en", c: "grátis", h: 1, u: "https://itch.io/docs/creators/getting-started", f: "Crie sua página e suba a versão de navegador.", p: "O lugar mais fácil para publicar de graça." },
    { id: "jams", t: "pratica", n: "Game jams", a: "itch.io", l: "en", c: "grátis", h: 10, u: "https://itch.io/jams", f: "Entre em uma jam curta, sozinho ou em dupla.", p: "Prazo curto ensina a cortar escopo." }
  ],
  opcoes: [],
  livros: [],
  pronto: ["Tenho um jogo publicado.", "Lancei uma versão a partir de retorno.", "Participei de uma jam."] },
{ id: "c", nome: "Linguagem C", titulo: "Converse com a máquina",
  porque: "Quase todo microcontrolador é programado em C. Aqui você entende memória de verdade.",
  passos: [
    { id: "caio-c", t: "video", n: "Linguagem C: o curso definitivo", a: "fromcaio", l: "pt", c: "grátis", h: 15, u: "https://www.youtube.com/watch?v=EIGAc5mdPpE", f: "Divida em blocos de meia hora e faça os exercícios.", p: "Dez horas, do zero, em português.", y: "EIGAc5mdPpE" }
  ],
  opcoes: [],
  livros: [],
  pronto: ["Uso ponteiros sem medo.", "Encontro erro de memória com ferramenta.", "Escrevo código que cabe em pouco espaço."] },
{ id: "arduino", nome: "Arduino e eletrônica", titulo: "Faça a luz piscar e entenda por quê",
  porque: "O jeito mais acessível de juntar código e mundo físico. Dá para começar no simulador, sem gastar.",
  passos: [
    { id: "souza-tinkercad", t: "video", n: "Arduino com Tinkercad", a: "Fabio Souza", l: "pt", c: "grátis", h: 5, u: "https://www.youtube.com/watch?v=3c8mXZUHCQY", f: "Monte tudo no simulador gratuito.", p: "Três horas, sem comprar nada.", y: "3c8mXZUHCQY" }
  ],
  opcoes: [
    { id: "lobo", t: "video", n: "Arduino para iniciantes", a: "Lobo da Robótica", l: "pt", c: "grátis", h: 2, u: "https://www.youtube.com/watch?v=ie0RlrApkdk", f: "É a primeira aula de um curso. Refaça com componentes de verdade, se puder.", g: "fundo", p: "Para passar do simulador à bancada.", y: "ie0RlrApkdk" }
  ],
  livros: ["make:Consulta para eletrônica básica."],
  pronto: ["Leio um esquema simples.", "Uso sensor e atuador juntos.", "Sei o limite de corrente da placa."] },
{ id: "esp32", nome: "IoT com ESP32", titulo: "Conecte as coisas à internet",
  porque: "Com wifi e baixo custo, o ESP32 está em muito produto conectado.",
  passos: [
    { id: "wokwi", t: "curso", n: "ESP32 no simulador Wokwi", a: "Clube da Eletrônica", l: "pt", c: "grátis", h: 8, u: "https://www.youtube.com/playlist?list=PLuzyBdM_bvSxeQMJGUJu5X4NKVoYZgpoD", f: "Faça no navegador, sem comprar a placa.", p: "Vinte e duas aulas com simulação.", y: "XRCG7p_LOiI" },
    { id: "julia-esp", t: "video", n: "O que é o ESP32 e como começar", a: "JuliaLabs", l: "pt", c: "grátis", h: 0.5, u: "https://www.youtube.com/watch?v=-xHRwD0hux4", f: "Veja antes de comprar.", p: "Compara com o Arduino, sem exagero.", y: "-xHRwD0hux4" }
  ],
  opcoes: [
    { id: "espressif", t: "leitura", n: "ESP-IDF Programming Guide", a: "Espressif", l: "en", c: "grátis", h: 8, u: "https://docs.espressif.com/projects/esp-idf/en/latest/esp32/get-started/", f: "Passe do ambiente do Arduino para o profissional.", g: "fundo", p: "É como se programa em empresa." }
  ],
  livros: [],
  pronto: ["Envio dados com segurança.", "Trato queda de rede.", "Meço o consumo de energia."] },
{ id: "hardware", nome: "Computadores por dentro", titulo: "Descubra o que está errado",
  porque: "Consertar computador, impressora e conexão é o que mais aparece nas vagas de entrada em suporte.",
  passos: [
    { id: "cisp", t: "curso", n: "Manutenção de computadores", a: "AndreCisp", l: "pt", c: "grátis", h: 10, u: "https://www.youtube.com/playlist?list=PLrhGs9QBzk74jE4AZDprI7ZV9c2qQ7QIZ", f: "Pratique em um computador velho.", p: "Vinte e cinco aulas práticas.", y: "In5auxp51Xs" },
    { id: "ms-win", t: "leitura", n: "Impressora, Wi-Fi e ajuda à distância no Windows", a: "Microsoft", l: "pt", c: "grátis", h: 3, u: "https://support.microsoft.com/pt-br/windows", m: [["Impressora que não imprime", "https://support.microsoft.com/pt-br/windows/hardware/printer/fix-printer-connection-and-printing-problems-in-windows"], ["Wi-Fi que não conecta", "https://support.microsoft.com/pt-br/windows/experience/connectivity-networking/fix-wi-fi-connection-issues-in-windows"], ["Assistência Rápida, para ajudar de longe", "https://support.microsoft.com/pt-br/windows/apps/solve-pc-problems-remotely-using-quick-assist"]], f: "Faça os três caminhos em um computador de verdade. Limpe a fila de impressão, rode os comandos de rede e ajude alguém de longe com o código de seis dígitos.", p: "A fonte que você vai consultar no trabalho, com os pedidos que mais se repetem." }
  ],
  opcoes: [],
  livros: [],
  pronto: ["Troco peças sem medo.", "Reinstalo um sistema com cópia dos dados.", "Explico o problema sem jargão."] },
{ id: "suporte", nome: "Suporte e atendimento", titulo: "Resolva e deixe a pessoa tranquila",
  porque: "Suporte é onde muita carreira de infraestrutura começa. Educação e registro contam tanto quanto técnica.",
  passos: [
    { id: "glpi-guia", t: "leitura", n: "GLPI: chamados, equipamentos e base de respostas", a: "Documentação oficial", l: "en", c: "grátis", h: 2, u: "https://help.glpi-project.org/documentation/modules/assistance/tickets", m: [["Chamados", "https://help.glpi-project.org/documentation/modules/assistance/tickets"], ["Equipamentos", "https://help.glpi-project.org/documentation/modules/assets/computers"], ["Base de respostas", "https://help.glpi-project.org/documentation/modules/tools/knowledgebase"]], f: "Leia cada parte na hora de usar no projeto, com o tradutor. O programa tem tela em português.", p: "Registrar chamado aparece em 20 dos 33 anúncios que lemos. O GLPI é aberto e usado no Brasil." },
    { id: "m365-admin", t: "curso", n: "Explore a administração do Microsoft 365", a: "Microsoft Learn", l: "pt", c: "grátis", h: 5, u: "https://learn.microsoft.com/pt-br/training/paths/explore-microsoft-365-administration/", f: "Comece pelo módulo de serviços e controles, onde se cuida de pessoas e grupos. Depois faça os outros dois.", p: "E-mail, Teams e contas são pedidos de todo dia em empresa que usa Microsoft." },
    { id: "rota-suporte", t: "video", n: "Guia de suporte técnico para iniciantes", a: "ROTA CLOUD", l: "pt", c: "grátis", h: 1, u: "https://www.youtube.com/watch?v=XfpRhLY2L1M", f: "Anote os termos que não conhece.", p: "Hardware, manutenção e atendimento em um lugar.", y: "XfpRhLY2L1M" }
  ],
  opcoes: [
    { ref: "dados/excel-hashtag" },
    { id: "google-ti", t: "curso", n: "Certificado Profissional de Suporte em TI", a: "Google, no Coursera", l: "pt", c: "pago, com teste grátis", h: 120, u: "https://www.coursera.org/professional-certificates/google-it-support", f: "Só se você quiser um certificado conhecido e puder pagar. A trilha não depende dele.", g: "fundo", p: "Seis cursos, do computador à segurança, também em português.", q: ["2,2 milhões de inscritos", "https://www.coursera.org/professional-certificates/google-it-support"] },
    { id: "cisco-suporte", t: "curso", n: "IT Customer Support Basics", a: "Cisco Networking Academy", l: "en", c: "grátis", h: 6, u: "https://www.netacad.com/courses/it-customer-support-basics", f: "Quando seu inglês permitir. Pede cadastro.", g: "fundo", p: "Atendimento e central de ajuda, com o selo da Cisco." }
  ],
  livros: [],
  pronto: ["Atendo com calma e registro tudo.", "Crio usuários e permissões.", "Transformo problema repetido em guia.", "Sei quais equipamentos existem, com quem estão e em que estado."] },
{ id: "dominio", nome: "Contas e servidores Windows", titulo: "Cuide de quem entra e do que cada um pode",
  porque: "Em empresa, ninguém cria conta de máquina em máquina. O servidor decide quem entra e o que cada um abre. Saber isso separa quem atende de quem administra.",
  passos: [
    { id: "ad-ms", t: "curso", n: "Administrar o Active Directory", a: "Microsoft Learn", l: "pt", c: "grátis", h: 5, u: "https://learn.microsoft.com/pt-br/training/paths/administer-active-directory-domain-services/", f: "Os quatro primeiros módulos, na ordem. O quinto é o projeto guiado, que você faz na parte Construa.", p: "A trilha oficial, em português: contas, grupos, políticas e segurança." },
    { id: "dhcp-dns", t: "curso", n: "DHCP e DNS no Windows Server", a: "Microsoft Learn", l: "pt", c: "grátis", h: 3, u: "https://learn.microsoft.com/pt-br/training/modules/deploy-manage-dynamic-host-configuration-protocol/", m: [["DHCP: quem recebe qual endereço", "https://learn.microsoft.com/pt-br/training/modules/deploy-manage-dynamic-host-configuration-protocol/"], ["DNS: quem é quem na rede", "https://learn.microsoft.com/pt-br/training/modules/implement-windows-server-dns/"]], f: "Os dois módulos, na ordem. Explique cada um com as suas palavras antes de seguir.", p: "Quando \"a rede caiu\", muitas vezes o problema está em um destes dois." }
  ],
  opcoes: [
    { id: "pwsh", t: "curso", n: "Introdução ao Windows PowerShell", a: "Microsoft Learn", l: "pt", c: "grátis", h: 4, u: "https://learn.microsoft.com/pt-br/training/paths/get-started-windows-powershell/", f: "Os três módulos. Depois crie dez contas de teste com um comando só.", g: "fundo", p: "Faz em um comando o que levaria uma tarde de cliques." },
    { id: "intune", t: "curso", n: "Conceitos básicos do Microsoft Intune", a: "Microsoft Learn", l: "pt", c: "grátis", h: 5, u: "https://learn.microsoft.com/pt-br/training/paths/endpoint-manager-fundamentals/", f: "Faça se as vagas que você quer citam Intune.", g: "fundo", p: "Cuidar de notebook e celular da empresa pela internet." }
  ],
  livros: [],
  pronto: ["Crio pessoa, grupo e pasta com a permissão certa.", "Aplico uma política e provo que funcionou.", "Descubro por que um computador não recebe endereço ou não entra na rede da empresa."] },
{ id: "dba", nome: "Administração de banco de dados", titulo: "Guarde, acelere e recupere",
  porque: "Quando o banco para, a empresa para. Quem cuida dele precisa ser metódico.",
  passos: [
    { id: "codigoroxo", t: "video", n: "PostgreSQL para iniciantes", a: "Código Roxo", l: "pt", c: "grátis", h: 1.5, u: "https://www.youtube.com/watch?v=1eGk62AyVmU", f: "Instale e crie seu banco.", p: "Do zero, em português.", y: "1eGk62AyVmU" },
    { id: "pg-doc", t: "leitura", n: "PostgreSQL: administração do servidor", a: "Documentação oficial", l: "en", c: "grátis", h: 5, u: "https://www.postgresql.org/docs/current/admin.html", f: "Só os capítulos de cópias de segurança, usuários e manutenção.", p: "O manual é a principal ferramenta de quem administra banco." },
    { id: "indexes", t: "leitura", n: "Use The Index, Luke", a: "Markus Winand", l: "en", c: "grátis", h: 4, u: "https://use-the-index-luke.com/", f: "Leia com um banco aberto e teste cada exemplo.", p: "O melhor material gratuito sobre índices.", q: ["Blog de Bart Wullems, desenvolvedor", "https://bartwullems.blogspot.com/2023/11/use-index-luke.html"] }
  ],
  opcoes: [],
  livros: [],
  pronto: ["Recupero um banco de uma cópia.", "Leio um plano de execução.", "Dou a cada usuário só o acesso necessário."] },
{ id: "automacao", nome: "Automação sem código", titulo: "Tire o trabalho repetido do caminho",
  porque: "Conectar ferramentas resolve muita coisa em dias. É um ótimo primeiro serviço para vender.",
  passos: [
    { id: "hashtag-n8n", t: "curso", n: "Automações com n8n", a: "Hashtag No Code & IA", l: "pt", c: "grátis", h: 3, u: "https://www.youtube.com/playlist?list=PLp8AftP4p8Fvj6gwYoQURaGEzPHGV2sOY", f: "Faça os exemplos e troque os serviços.", p: "Curto, em português.", y: "WjvrjXH0odA" },
    { id: "hashtag-pa", t: "curso", n: "Power Automate", a: "Hashtag Treinamentos", l: "pt", c: "grátis", h: 4, u: "https://www.youtube.com/playlist?list=PLxjKFMYkZ9OeamjrCr3J8Gon5Q4EsL9e5", f: "Se a empresa usa Microsoft, comece por este.", p: "O que mais aparece em escritório.", y: "clSFX0oeDDQ" }
  ],
  opcoes: [],
  livros: [],
  pronto: ["Mapeio um processo antes de automatizar.", "Trato erro e exceção.", "Meço o tempo economizado."] },
{ id: "rpa", nome: "Robôs com Python", titulo: "Automatize o que não tem integração",
  porque: "Quando o sistema é antigo e só tem tela, um robô faz o papel dos dedos.",
  passos: [
    { id: "automate-web", t: "leitura", n: "Automate the Boring Stuff: planilhas, web e PDF", a: "Al Sweigart", l: "en", c: "grátis", h: 6, u: "https://automatetheboringstuff.com/", f: "Os capítulos de Excel, web e agendamento. Use o tradutor.", p: "Gratuito e feito para isso." }
  ],
  opcoes: [
    { ref: "qa-auto/playwright-doc" },
    { ref: "python/enap-python" }
  ],
  livros: ["automate:O guia prático desta etapa."],
  pronto: ["Meu robô se recupera de erro.", "Registro tudo o que ele faz.", "Sei quando não usar robô."] },
{ id: "chegada", nome: "Projeto final e contratação", titulo: "Junte tudo e se apresente",
  porque: "Um projeto seu, com gente usando, e o preparo para contar essa história.",
  passos: [
    { ref: "carreira/kich" }
  ],
  opcoes: [
    { ref: "final/galego-leet" },
    { ref: "final/neetcode-2026" }
  ],
  livros: [],
  pronto: ["Conto meu projeto em 60 segundos.", "Fiz três entrevistas simuladas.", "Meu perfil e meus projetos contam a mesma história."] },
];
