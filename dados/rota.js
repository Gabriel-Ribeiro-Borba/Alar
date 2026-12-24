// O plano da vaga: o caminho curto até um estágio ou vaga júnior em dados. Reaproveita passos e projetos do roteiro, então o que for feito aqui conta lá.
// Item: "passo:<etapa>/<id>" ou "proj:<id>". Com "|", qualquer um dos itens serve; o primeiro é o indicado.
window.ROTA = [
  { id: "largada", nome: "Largada", porque: "Perfil e currículo prontos desde a primeira semana. Há programas de estágio com inscrição já em janeiro: candidate-se aos que servirem, mesmo sem projeto pronto.", itens: ["passo:carreira/viccari", "proj:carreira/curriculo", "passo:git/kipper-git"] },
  { id: "excel", nome: "Excel", porque: "Usado por 82% dos estagiários de dados. Rápido de aprender e cobrado em teste.", itens: ["passo:dados/excel-hashtag"] },
  { id: "sql", nome: "SQL", porque: "Usado por 73% dos estagiários de dados e cobrado em muitos testes. É aqui que vale gastar tempo.", itens: ["passo:dados/teo-sql|passo:dados/cs50sql"], candidata: true },
  { id: "python", nome: "Python", porque: "95% dos estagiários da área usam. É também a base de toda a parte de IA.", itens: ["passo:python/enap-python|passo:python/guanabara|passo:python/cs50p", "passo:dados/pandas-hashtag|passo:dados/kaggle-pandas"] },
  { id: "projeto", nome: "Projeto de dados", porque: "Uma pergunta real respondida com dados públicos, e um painel que qualquer recrutador entende.", itens: ["proj:dados/dados-publicos", "passo:dados/powerbi-hashtag", "proj:dados/painel", "proj:git/perfil"] },
  { id: "ia", nome: "Projeto com IA", porque: "O que separa você de outros candidatos a estágio: usar um modelo e mostrar quanto ele acerta.", itens: ["proj:dados/comentarios"] },
  { id: "entrevista", nome: "Entrevistas", porque: "Treinar o formato antes de ele valer.", itens: ["passo:carreira/esperado-jr", "passo:carreira/sql-entrevista", "passo:carreira/case-estagio", "proj:contratacao/primeira-rodada"] }
];
// Respostas de quem marcou "Estagiário" no State of Data Brazil 2025-2026. 126 pessoas; 94 ou 95 detalharam ferramentas.
window.ESTAGIO = { n: 126, det: 95, usa: [["Python", 95], ["Planilhas", 82], ["SQL", 73], ["Power BI", 63], ["AWS", 43]], bolsa: "61% recebem até R$ 2 mil por mês, e 25% recebem de R$ 2 mil a R$ 3 mil" };

// Inglês em degraus. Cada degrau: como usar os materiais em inglês, o que fazer em cada dia útil (15 minutos) e o sinal de que pode subir.
window.ESCADA = [
  { nome: "Primeiras palavras", agora: "Estude tudo em português. O inglês entra só como vocabulário da sua área.",
    dias: ["Uma aula da playlist Inglês para profissionais de TI.", "Anote cinco palavras em inglês que apareceram no seu estudo e escreva uma frase com cada uma.", "Mais uma aula da playlist. Repita em voz alta.", "Leia em inglês um aviso, um menu ou uma mensagem de erro da ferramenta que você usa. Depois confira.", "Revise as palavras da semana, tapando a tradução."],
    subir: ["Reconheço 50 palavras comuns da minha área.", "Entendo a maioria dos avisos e erros curtos."] },
  { nome: "Ler com apoio", agora: "Continue em português. Leia em inglês textos curtos, com o tradutor ao lado.",
    dias: ["Uma lição do curso A2 da freeCodeCamp.", "Leia um parágrafo da ajuda de uma ferramenta que você usa. Diga em português o que entendeu e só então traduza.", "Mais uma lição do A2.", "Leia a apresentação de um projeto da sua área em inglês e anote três frases úteis.", "Escreva em inglês uma frase sobre o que você fez hoje. Peça correção ao tutor, no modo Conversa em inglês."],
    subir: ["Leio um texto curto da minha área e entendo a ideia geral.", "Terminei metade do curso A2."] },
  { nome: "Ver com legenda em português", agora: "Já dá para ver vídeos curtos em inglês, com legenda em português. Os cursos longos seguem em português.",
    dias: ["Cinco minutos de um vídeo do roteiro, com áudio em inglês e legenda em português.", "Os mesmos cinco minutos, agora com legenda em inglês.", "Uma lição do A2 ou do B1.", "Grave um minuto contando o que estudou hoje, em inglês. Não regrave.", "Leia um texto curto do roteiro sem tradutor. Marque só o que travou."],
    subir: ["Sigo um vídeo de dez minutos com legenda em português sem me perder.", "Terminei o curso A2."] },
  { nome: "Ver com legenda em inglês", agora: "Troque um curso por vez para o original. Se a matéria for difícil, volte para o português sem culpa.",
    dias: ["Dez minutos de um vídeo do roteiro com legenda em inglês.", "Uma lição do B1.", "Escreva o resumo de um projeto seu em inglês, em cinco frases.", "Converse dez minutos com o tutor, no modo Conversa em inglês.", "Reescreva em inglês a apresentação do seu melhor projeto."],
    subir: ["Entendo uma aula de 20 minutos com legenda em inglês.", "Apresento um projeto por escrito, em inglês, com pouca correção."] },
  { nome: "Estudar em inglês", agora: "Use os originais. Desligue Priorizar português quando se sentir à vontade.",
    dias: ["Uma aula do roteiro em inglês, sem legenda.", "Conte um projeto em inglês em um minuto e grave.", "Leia um artigo técnico do roteiro.", "Responda em inglês a uma pergunta de entrevista.", "Um episódio curto de podcast da área."],
    subir: [] }
];

// Cursos gratuitos em português, com certificado e carga horária declarada. Catálogos vistos em 24/12/2026.
const EVG = id => `https://www.escolavirtual.gov.br/curso/${id}`, EV = s => `https://www.ev.org.br/cursos/${s}`;
window.CERTIFICADOS = [
  { n: "Aprendendo com Python", i: "ENAP, Escola Virtual de Governo", h: 20, u: EVG(629), b: "Python", rota: "python" },
  { n: "Excel Intermediário", i: "ENAP, Escola Virtual de Governo", h: 30, u: EVG(1275), b: "Excel", rota: "excel" },
  { n: "Aplicação do Power BI para Aprimoramento da Gestão", i: "ENAP, Escola Virtual de Governo", h: 25, u: EVG(840), b: "Power BI", rota: "projeto" },
  { n: "Estatística para Análise de Dados na Administração Pública", i: "ENAP, Escola Virtual de Governo", h: 25, u: EVG(930), b: "Estatística" },
  { n: "Análise de dados como suporte à tomada de decisão", i: "ENAP, Escola Virtual de Governo", h: 30, u: EVG(406), b: "Análise de dados" },
  { n: "Visualização de Dados Aplicada à Transformação Digital", i: "ENAP, Escola Virtual de Governo", h: 25, u: EVG(802), b: "Visualização" },
  { n: "Introdução ao Processamento de Linguagem Natural", i: "ENAP, Escola Virtual de Governo", h: 25, u: EVG(1043), b: "IA" },
  { n: "Introdução à Ciência de Dados: Modelos de Classificação", i: "ENAP, Escola Virtual de Governo", h: 8, u: EVG(1165), b: "Machine learning" },
  { n: "Excel na Prática", i: "Fundação Bradesco, Escola Virtual", h: 16, u: EV("excel-na-pratica"), b: "Excel", rota: "excel" },
  { n: "Microsoft Excel 2016, Avançado", i: "Fundação Bradesco, Escola Virtual", h: 30, u: EV("microsoft-excel-2016-avancado"), b: "Excel" }
];
