// Fichas dos recursos de etapas.js e dos livros. Formato em docs/DATABASE.md, seção "Ficha de recurso".
// Só com v e ok: existência, título e autor conferidos; o conteúdo ainda não foi lido. Na tela, aparece como "Conferência pendente".
// Recurso sem ficha: não foi possível abrir. Confira no navegador antes de criar a ficha.
// O estado que a pessoa vê (verificado, pendente ou desatualizado) é calculado em D.material, em js/dominio.js.
{
const v = "2026-12-24", so = { v, ok: 1 };
const PRO = "Atividades avaliadas e certificado exigem o plano pago.";

window.FICHAS = {
  // Partida
  "partida/3b1b-breve": so,
  "partida/karpathy-deep": so,
  "partida/chip-pragmatic": { ...so, cobre: "O que é engenharia de IA, a diferença para engenharia de machine learning e os primeiros passos para construir uma aplicação." },
  "partida/karpathy-uso": so,
  "partida/janvi": so,
  "partida/cev-llm": so,
  "partida/asimov-llm": so,
  "partida/anwar-carreira": so,
  "partida/letis": so,

  // Python
  "python/cs50p": { ...so, barra: "Curso grátis. Exige conta no edX para enviar exercícios. O certificado do CS50 é grátis com 70% em cada exercício e no projeto; o verificado do edX é outro.", antes: "Nenhum.", cobre: "Funções, variáveis, condições, repetição, exceções, bibliotecas, testes, arquivos, expressões regulares e orientação a objetos, com projeto final.", falta: "Nenhuma semana é sobre Git, SQL ou APIs web. Isso vem nas próximas etapas.", lic: "CC BY-NC-SA 4.0" },
  "python/helsinki": { ...so, barra: "Grátis. A página diz que a edição de 2026 fica aberta até o fim do ano. A aprovação exige exercícios e uma prova em data marcada.", antes: "As partes 1 a 7, de introdução.", cobre: "As partes 8 a 14 formam o curso avançado de programação." },
  "python/guanabara": { ...so, antes: "Nenhum.", cobre: "Tipos, operadores, textos, condições, repetição, tuplas, listas, dicionários, funções, módulos e tratamento de erros, com exercícios resolvidos.", falta: "Nenhuma aula dos três Mundos é sobre orientação a objetos, arquivos ou testes." },
  "python/ng-python": { ...so, barra: "Inscrição grátis. " + PRO, antes: "Nenhum.", cobre: "Programação em Python do zero, com um assistente de IA para tirar dúvidas, em quatro partes." },
  "python/enap-python": { ...so, barra: "Grátis e com certificado de 20 horas. Exige conta na Escola Virtual de Governo.", antes: "Nenhum.", cobre: "Variáveis, condições, repetição, funções, estruturas de dados, orientação a objetos e uso de bibliotecas.", falta: "O programa não cita testes nem leitura de arquivos." },

  // Git
  "git/missing": { ...so, cobre: "Terminal, ambiente de desenvolvimento, depuração, Git, empacotamento, programação com agentes e qualidade de código, em nove aulas.", lic: "CC BY-NC-SA", leg: "Há tradução das notas para o português, feita pela comunidade e sem revisão dos autores" },
  "git/gitbranching": { ...so, antes: "Nenhum.", cobre: "Commits, branches, junção de trabalho e repositórios remotos, em níveis interativos no navegador.", leg: "Interface em português" },
  "git/gh-skills": { ...so, barra: "Exige conta grátis no GitHub.", antes: "Nenhum.", cobre: "Criar um branch, fazer um commit, abrir e juntar um pull request, em menos de uma hora.", lic: "MIT" },
  "git/cs50x": { ...so, barra: "Curso grátis. Exige conta no edX para enviar exercícios.", antes: "Nenhum.", cobre: "Algoritmos, memória e estruturas de dados em C, depois Python, SQL, HTML, CSS e JavaScript, em onze semanas.", lic: "CC BY-NC-SA 4.0", leg: "Aulas dubladas em português" },
  "git/kipper-git": so,

  // Dados
  "dados/cs50sql": { ...so, barra: "Curso grátis. Exige conta no edX para enviar exercícios. O certificado do CS50 é grátis com 70% em cada exercício e no projeto; o verificado do edX é outro.", cobre: "Consultas, relações entre tabelas, modelagem, escrita, visões e índices. Começa em SQLite e termina com uma introdução a PostgreSQL e MySQL.", falta: "PostgreSQL aparece só como introdução, no fim do curso.", lic: "CC BY-NC-SA 4.0" },
  "dados/sqlbolt": so,
  "dados/teo-sql": { ...so, cobre: "SELECT, filtros, ordenação, agrupamento, JOINs, subconsultas, CTEs, funções de janela, criação e alteração de tabelas e um projeto final.", falta: "Nenhuma aula é só sobre índices, transações ou modelagem de banco." },
  "dados/pgex": { ...so, cobre: "Consultas básicas, JOINs, subconsultas, alteração de dados, agregação, datas, textos e consultas recursivas.", lic: "CC BY-SA 3.0" },
  "dados/excel-hashtag": so,
  "dados/powerbi-hashtag": so,
  "dados/kaggle-pandas": so,
  "dados/pandas-hashtag": so,

  // Python profissional
  "pyprof/live-python": { ...so, cobre: "Seis episódios: ambientes virtuais, exceções, type hints, introdução ao pytest, fixtures e pyproject.toml." },
  "pyprof/pytest-fcc": { ...so, cobre: "Primeiros testes, testes em classes, fixtures, marcação, parametrização e mocking." },
  "pyprof/pydantic": { ...so, cobre: "Criação de modelos, modelos aninhados, validação, erros, valores padrão, restrições e apelidos de campos.", lic: "MIT" },
  "pyprof/neetcode-py": so,
  "pyprof/pytest-hashtag": so,
  "pyprof/pydantic-hashtag": so,

  // APIs
  "apis/fastapi-zero": { ...so, antes: "Funções, listas, dicionários e noções de classes em Python. SQL e Git básicos ajudam.", cobre: "Rotas, CRUD, banco com SQLAlchemy e Alembic, autenticação com JWT, código assíncrono, testes, Docker, integração contínua e publicação.", falta: "Git e Docker são usados, mas não aprofundados. A própria página avisa.", lic: "CC BY-NC-SA" },
  "apis/fastapi-doc": { ...so, leg: "Texto em português" },
  "apis/fullstack": { ...so, barra: "Grátis, com certificado grátis.", antes: "Boa prática de programação, noções de web e de banco de dados e o básico de Git. JavaScript não é exigido.", cobre: "React, Node.js, MongoDB, GraphQL, TypeScript, testes, integração contínua e contêineres.", lic: "CC BY-NC-SA 3.0", leg: "Material também em português do Brasil" },

  // Nuvem
  "nuvem/nana-docker": so,
  "nuvem/gh-actions": { ...so, cobre: "Conceitos do GitHub Actions, sintaxe do arquivo de workflow, onde o código roda e envio de uma imagem Docker a um repositório privado." },
  "nuvem/devops-docker": { ...so, barra: "A turma mostrada na página terminou em 16 de junho de 2026. É preciso conta para ver o progresso.", cobre: "O básico de Docker, Docker Compose, segurança e otimização de imagens." },
  "nuvem/aws-pt": { ...so, barra: "A prova de certificação é paga e opcional.", cobre: "Conceitos de nuvem, segurança, computação, armazenamento, bancos, redes, custos e simulados da prova CLF-C02." },
  "nuvem/kipper-docker": so,
  "nuvem/otavio-docker": so,
  "nuvem/kipper-actions": so,

  // Desenvolvimento com IA
  "dev-ia/ng-prompt": so,
  "dev-ia/cc-101": { ...so, barra: "As aulas são grátis. Para praticar, é preciso ter um plano pago do Claude ou uma chave de API. É preciso entrar na conta para salvar o progresso.", antes: "Noções de editor de código e de terminal.", cobre: "Como um agente de código funciona, instalação, permissões, fluxo de explorar, planejar, codar e registrar, contexto, CLAUDE.md, subagentes, MCP e hooks." },
  "dev-ia/sdd": { ...so, barra: "O vídeo é grátis. No site do curso, a atividade avaliada e o certificado exigem o plano pago.", cobre: "Escrever a especificação do projeto e de cada parte, planejar, implementar e validar com um agente, em código novo e em código antigo." },
  "dev-ia/cc-action": { ...so, barra: "Aulas grátis. É preciso entrar na conta para salvar o progresso." },
  "dev-ia/lydia": so,
  "dev-ia/alexey-sdd": so,
  "dev-ia/mendes-prompt": so,
  "dev-ia/karine-claude": so,

  // Matemática
  "matematica/3b1b-linalg": { ...so, cobre: "Os capítulos 1 a 5 tratam de vetores, combinações lineares, transformações, matrizes e multiplicação de matrizes.", falta: "Produto escalar fica no capítulo 9, fora do trecho indicado. É a base da busca por semelhança." },
  "matematica/3b1b-calc": { ...so, cobre: "Os capítulos 1 a 4 tratam da ideia do cálculo, da derivada, das fórmulas pela geometria e da regra da cadeia, que explica como uma rede neural aprende." },
  "matematica/statquest-stats": so,
  "matematica/poli-usp": so,
  "matematica/teo-stats": { ...so, antes: "Nenhum: o curso é para iniciantes na área de dados.", cobre: "Amostra, tipos de variáveis, média, mediana, dispersão, gráficos, probabilidade, intervalo de confiança e teste de hipótese, com planilhas, Python e SQL." },

  // Machine learning
  "ml/google-mlcc": { ...so, barra: "Grátis. A página avisa que a tradução usa IA e pode ter erros.", antes: "Programação, de preferência em Python, equações lineares, gráficos de funções e médias. NumPy e pandas têm um tutorial rápido indicado.", cobre: "Regressão linear e logística, classificação, dados numéricos e categóricos, generalização, redes neurais, embeddings e introdução a LLMs.", falta: "Não ensina as bibliotecas de ML em profundidade. A própria página avisa.", lic: "CC BY 4.0", leg: "Texto em português" },
  "ml/ng-mls": { ...so, barra: "Como ouvinte, sem certificado. " + PRO, antes: "Nenhum em matemática. Noções de programação ajudam.", cobre: "Regressão, classificação, redes neurais, árvores, agrupamento, detecção de anomalias, recomendação e aprendizado por reforço, em Python." },
  "ml/teo-ml": { ...so, cobre: "Regressão linear e logística, árvores, Naive Bayes, métricas e um projeto de churn, da amostra às novas previsões." },
  "ml/ml-zoomcamp": { ...so, barra: "Grátis. Certificado só para quem participa de uma turma com prazos.", antes: "Um ano de programação e conforto com o terminal. Machine learning não é exigido.", cobre: "Regressão, classificação, métricas, publicação de modelos, árvores, redes neurais, serverless e Kubernetes." },
  "ml/statquest-ml": so,

  // Redes neurais
  "redes/3b1b-nn": { ...so, cobre: "O que é uma rede neural, descida do gradiente, retropropagação, Transformers, atenção e como LLMs guardam fatos.", falta: "A série é visual e explica conceitos. Para programar uma rede, use uma das opções da etapa." },
  "redes/anwar-transformer": so,
  "redes/zero-hero": { ...so, antes: "Python sólido e matemática básica, como derivada e distribuição normal.", cobre: "Micrograd, makemore, um GPT e o tokenizador do GPT, tudo escrito do zero." },
  "redes/cme295": { ...so, cobre: "A evolução do processamento de texto, a arquitetura Transformer, os LLMs e técnicas para melhorar o desempenho." },
  "redes/hf-llm": { ...so, barra: "Grátis e sem anúncios. Ainda não dá certificado.", antes: "Bom conhecimento de Python.", lic: "Apache 2.0" },
  "redes/fastai": { ...so, antes: "Saber programar. Matemática de faculdade não é exigida.", cobre: "Nove aulas de cerca de 90 minutos, que começam por modelos prontos e descem até a teoria." },
  "redes/pytorch-bourke": { ...so, antes: "De 3 a 6 meses de Python e um curso inicial de machine learning.", cobre: "Fundamentos do PyTorch, classificação, visão computacional, dados próprios, transferência de aprendizado, experimentos e publicação de um modelo.", lic: "MIT" },
  "redes/cs336": { ...so, cobre: "Todo o processo de criar um modelo de linguagem, feito pelo aluno." },
  "redes/didatica-redes": so,

  // LLM
  "llm/claude-api": { ...so, barra: "Vídeos grátis. Praticar exige uma chave da API. A Claude Academy avisa que este curso vai ser aposentado e indica o Claude Platform 101 para quem começa agora.", antes: "Python e noções de JSON.", cobre: "Acesso à API, prompts, avaliação, saída estruturada, ferramentas, RAG, cache, MCP e agentes, em 75 vídeos curtos." },
  "llm/prompt-guia": { ...so, cobre: "Clareza, contexto, exemplos, estrutura com XML, papel, textos longos, formato da saída, uso de ferramentas e raciocínio.", falta: "Os exemplos são feitos para os modelos Claude. Teste antes de usar em outro." },
  "llm/cookbook": so,
  "llm/otavio-lang": so,

  // RAG
  "rag/galego-rag": so,
  "rag/kamradt": { ...so, cobre: "Divisão por caracteres, recursiva, por tipo de documento, semântica e com agente, segundo o caderno de código do autor." },
  "rag/llm-zoomcamp": { ...so, barra: "Grátis, com gasto de 1 a 5 dólares em chamadas de API. Certificado só para quem participa de uma turma com prazos.", antes: "Python com segurança, terminal e o básico de Docker. Machine learning e GPU não são exigidos.", cobre: "RAG com agentes, busca vetorial, orquestração, avaliação, monitoramento, busca híbrida, reranker e um projeto final." },
  "rag/bergum": so,
  "rag/clavie": so,
  "rag/dlai-rag": { v, ok: 1, barra: "A página diz que só o primeiro módulo é grátis e que o acesso completo é pago.", antes: "Python intermediário e matemática do ensino médio." },

  // Avaliação
  "evals/hamel-15": so,
  "evals/evals-faq": { ...so, cobre: "O que é avaliação, análise de erros, dados sintéticos, juízes de IA, anotação por pessoas, RAG, agentes e monitoramento, em perguntas e respostas." },
  "evals/evidently": { ...so, cobre: "Avaliação com e sem resposta de referência, juiz de IA alinhado a pessoas, classificação, geração de texto, RAG, agentes e testes de ataque, com código.", falta: "Os exemplos usam a biblioteca da Evidently. Os conceitos valem para outras." },
  "evals/hamel-lista": so,
  "evals/dlai-evals": { ...so, barra: "Acesso grátis por tempo limitado. " + PRO, antes: "Python básico.", cobre: "Rastreio de um agente e avaliação das escolhas, das habilidades e do caminho que ele percorre." },
  "evals/lenny": so,
  "evals/hawk-juiz": so,

  // Agentes
  "agentes/barry": { ...so, cobre: "Quando um agente vale o custo e como montar um em torno de um ciclo simples de uso de ferramentas." },
  "agentes/cftv-mcp": so,
  "agentes/hf-agents": { ...so, barra: "Exige conta grátis na Hugging Face. O certificado é grátis e não tem prazo.", antes: "Python básico e noções de LLM.", cobre: "Ferramentas, ações e observações, smolagents, LlamaIndex, LangGraph, RAG com agente e projeto final.", falta: "Avaliação e observabilidade ficam em uma unidade extra, fora do trecho indicado." },
  "agentes/context-course": { ...so, barra: "Exige conta grátis na Hugging Face e um agente de código instalado, como Claude Code, Codex ou OpenCode.", antes: "Python básico e terminal.", cobre: "Skills para agentes, conexão de ferramentas por MCP, sistemas com vários agentes e uso do contexto." },
  "agentes/ng-agentic": { ...so, barra: "Como ouvinte, só os vídeos. Atividades, ferramentas de projeto e certificado exigem o plano pago, de 30 dólares por mês ou 25 no plano anual.", antes: "Python intermediário." },
  "agentes/langgraph-ac": { ...so, barra: "Grátis, com inscrição.", cobre: "Grafos simples, estado e memória, participação humana, tarefas em paralelo, memória de longo prazo e publicação, em 55 aulas e 6 horas de vídeo." },
  "agentes/berkeley": so,
  "agentes/hashtag-agente": so,

  // Produção
  "producao/zoomcamp-mon": { ...so, antes: "O módulo 1 do mesmo curso, ou um RAG seu já funcionando.", cobre: "Aplicação de conversa, registro de métricas e custo, banco PostgreSQL, voto dos usuários, juiz de IA e painéis no Grafana.", falta: "OpenTelemetry e alertas aparecem só como próximos passos." },
  "producao/langfuse": { ...so, barra: "Exige conta no serviço ou instalação própria.", antes: "Uma aplicação com LLM para conectar.", cobre: "Rastreio de cada chamada, custo e tempo de resposta, versões de prompts, avaliação e painéis." },
  "producao/mlops-zoomcamp": { ...so, barra: "Grátis. Não há turma em 2026, e o certificado só sai em turma.", antes: "Python, Docker, terminal, machine learning e um ano de programação.", cobre: "Rastreamento de experimentos, orquestração, publicação, monitoramento e boas práticas." },
  "producao/fsdl": so,
  "producao/anwar-langfuse": so,

  // Segurança
  "seguranca/guardsi": so,
  "seguranca/portswigger": { ...so, barra: "Grátis. Com uma conta, o site guarda o seu progresso.", cobre: "Como achar falhas em aplicações com LLM, abuso de APIs, injeção indireta de prompt, saída insegura, envenenamento de dados e defesas.", falta: "Trata só de ataques a aplicações web com LLM. Privacidade e LGPD ficam de fora." },
  "seguranca/owasp": { ...so, cobre: "Dez riscos de aplicações com LLM, como injeção de prompt, vazamento de dados, permissões demais e consumo sem limite.", lic: "CC BY-SA 4.0" },
  "seguranca/enap-lgpd": { ...so, barra: "Grátis e com certificado de 15 horas. Exige conta na Escola Virtual de Governo.", antes: "Nenhum.", cobre: "Conceitos da lei, direitos do titular, dados sensíveis, compartilhamento, segurança, penalidades e implantação." },
  "seguranca/cs50-cyber": { ...so, barra: "Curso grátis. Exige conta no edX para enviar exercícios.", antes: "Nenhum: serve para público técnico e não técnico.", cobre: "Proteção de contas, dados, sistemas, programas e privacidade, em cinco semanas.", lic: "CC BY-NC-SA 4.0" },
  "seguranca/redteam": { ...so, barra: "Acesso grátis por tempo limitado. " + PRO, antes: "Python básico." },

  // Modelos abertos
  "abertos/ollama": { ...so, barra: "Rodar modelos no seu computador não exige assinatura. Usar os modelos na nuvem é pago.", falta: "A página inicial apresenta a ferramenta, sem aula. Siga a documentação, no menu do site." },
  "abertos/unsloth": { ...so, barra: "Dá para rodar de graça no Colab ou no Kaggle. No seu computador, pede placa de vídeo com pelo menos 3 GB.", antes: "Nenhum em ajuste fino: o guia é para iniciantes.", cobre: "O que é ajuste fino, escolha do modelo e do método, preparo dos dados, parâmetros, treino, avaliação e uso do modelo." },
  "abertos/smol": { ...so, barra: "Curso e certificados grátis. Exige conta na Hugging Face. É melhor ter acesso a GPU.", cobre: "Ajuste por instruções, alinhamento por preferência, modelos de visão e linguagem e avaliação." },
  "abertos/posttrain": { ...so, barra: "Acesso grátis por tempo limitado. " + PRO },
  "abertos/raschka-pl": so,
  "abertos/otavio-ollama": so,
  "abertos/fabio-unsloth": so,

  // Projeto final
  "final/field-guide": { ...so, cobre: "Etapas do processo, perguntas de teoria, código, projeto e comportamento, testes para casa e o que separa candidatos.", falta: "As vagas analisadas são dos Estados Unidos, da Europa e da Índia. O Brasil não está na amostra." },
  "final/handbook-int": { ...so, cobre: "LLM, prompts, RAG, agentes, avaliação, produção, ajuste fino, desenho de sistemas e comportamento, com 35 perguntas respondidas e 91 cartões.", falta: "Processos, salários e empresas são de fora do Brasil, e parte trata de vagas que atuam junto ao cliente.", lic: "CC BY 4.0" },
  "final/mock-junior": so,
  "final/neetcode": { ...so, barra: "A lista é aberta. O site também vende um plano Pro.", cobre: "150 problemas separados por assunto: 28 fáceis, 101 médios e 21 difíceis." },
  "final/neetcode-2026": so,
  "final/deepml": { ...so, barra: "Todos os problemas são grátis, sem conta para experimentar. Há um plano pago opcional.", cobre: "Exercícios de implementar partes de machine learning em Python, com correção no navegador." },
  "final/galego-leet": so,

  // Inglês
  "ingles/willow-ti": { ...so, antes: "Nenhum.", cobre: "Sons, alfabeto, símbolos, números, profissões, apresentação pessoal, tempos verbais, voz passiva e condicionais.", falta: "Nenhuma aula é só de leitura de documentação ou de conversa em reunião." },
  "ingles/fcc-a2": { ...so, barra: "Grátis. É preciso entrar na conta para salvar o progresso. O exame da certificação é feito em outra página.", cobre: "Apresentações, rotina, projetos, vocabulário de programação, documentação e reuniões rápidas, em 105 diálogos.", falta: "É de nível A2 e todo em inglês. Quem está no zero deve começar pelo curso em português." },
  "ingles/carina": so,
  "ingles/fcc-b1": { ...so, barra: "Grátis. É preciso entrar na conta para salvar o progresso." },
  "ingles/tech-writing": { ...so, antes: "Escrever um pouco em inglês.", cobre: "Escolha de palavras, voz ativa, frases claras e curtas, listas, parágrafos, público e documentos.", lic: "CC BY 4.0" },
  "ingles/exponent-comp": so,

  // Carreira
  "carreira/viccari": so,
  "carreira/kich": so,
  "carreira/ballerini": so,
  "carreira/jvns": so,
  "carreira/esperado-jr": so,
  "carreira/sql-entrevista": so,
  "carreira/case-estagio": so,

  // Livros
  "livro/eloquent": { ...so, barra: "Grátis no site, também em PDF.", lic: "CC BY-NC (texto) e MIT (código)" },
  "livro/sre": { ...so, barra: "A primeira edição é grátis no site. A segunda, reescrita, só aparece à venda." },
  "livro/gpp": { ...so, barra: "A versão web é grátis e completa. Papel, eBook e PDF são pagos." },
  "livro/webhack": so,
  "livro/pense": { ...so, lic: "CC BY-NC 3.0" },
  "livro/automate": { ...so, barra: "Grátis no site. A versão impressa é paga.", lic: "Creative Commons, versão não informada na página inicial" },
  "livro/progit": { ...so, lic: "CC BY-NC-SA 3.0" },
  "livro/mckinney": { ...so, barra: "Leitura grátis no site. O conteúdo não pode ser copiado.", lic: "MIT (só o código)" },
  "livro/fluente": { ...so, lic: "CC BY-NC-ND 4.0" },
  "livro/cosmic": { ...so, barra: "Leitura grátis no site. Papel e eBook são pagos.", lic: "CC BY-NC-ND" },
  "livro/mml": { ...so, barra: "PDF grátis. A versão impressa é paga." },
  "livro/homl": { ...so, barra: "O repositório é grátis e traz só o código. O livro é pago.", lic: "Apache 2.0 (só o código)" },
  "livro/isl": { ...so, barra: "PDF grátis, nas versões com R e com Python." },
  "livro/raschka": { ...so, barra: "O repositório é grátis e traz só o código. O livro é pago.", lic: "Apache 2.0 (só o código)" },
  "livro/udl": { ...so, barra: "PDF grátis, com exercícios em Python." },
  "livro/handbook": { ...so, barra: "O repositório é grátis e traz só o código. O livro é pago.", lic: "MIT (só o código)" },
  "livro/momtest": { ...so, barra: "Pago." },
  "livro/show": { ...so, barra: "Pago. A página é da edição em inglês." },
  "livro/inspired": { ...so, barra: "Pago. A página é da edição em inglês." },

  // Conferidos na página oficial em 24/12/2026. Antes, o site recusava a conferência automática.
  "llm/cs230-8": { ...so, cobre: "Aula 8 do curso CS230, de Stanford, gravada no fim de 2025: agentes, prompts e RAG, em 1 hora e 50 minutos." },
  "arquitetura/primer": { ...so, cobre: "Escala, latência, disponibilidade, cache, filas, bancos de dados e comunicação entre sistemas, com oito exercícios de projeto resolvidos.", falta: "Não há tradução pronta para o português.", lic: "CC BY 4.0" },
  "ingles/latent": { ...so, barra: "O site também vende um plano pago. A página não diz se todo episódio é aberto." }
};
}
