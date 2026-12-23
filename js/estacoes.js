// Os 25 módulos. Uma hora planejada = 1 cm de envergadura.
// linha: "t" técnica, "i" inglês, "c" carreira. junto: módulo técnico ao lado da qual ela aparece.
window.FASES = [
  { id: 1, nome: "Base", texto: "Entender o que é IA e programar sem depender dela." },
  { id: 2, nome: "Software", texto: "Construir programas que outras pessoas conseguem usar e manter." },
  { id: 3, nome: "Modelos", texto: "Saber o que acontece dentro de um modelo, sem mágica." },
  { id: 4, nome: "Engenharia de IA", texto: "O centro da profissão: LLMs, RAG, avaliação e agentes." },
  { id: 5, nome: "Produção", texto: "Colocar no ar, proteger, medir e mostrar para o mercado." }
];
window.ESTACOES = [
  { id: "partida", linha: "t", fase: 1, nome: "Partida", titulo: "O que é IA e como estudar nesta era", horas: 10, resumo: "Você entende o que um LLM faz, monta seu ambiente e aprende a estudar com IA sem terceirizar o raciocínio." },
  { id: "python", linha: "t", fase: 1, nome: "Python", titulo: "Python do zero", horas: 60, resumo: "Variáveis, decisões, repetições, funções e coleções. Tudo escrito por você, com testes que conferem na hora." },
  { id: "git", linha: "t", fase: 1, nome: "Git", titulo: "Terminal, Git e GitHub", horas: 12, resumo: "Seu código passa a ter histórico, e seu GitHub vira o lugar onde recrutadores veem você evoluir." },
  { id: "pyprof", linha: "t", fase: 2, nome: "Python pro", titulo: "Python de nível profissional", horas: 40, resumo: "Erros, arquivos, classes, tipos, testes e projetos organizados. A diferença entre script e software." },
  { id: "dados", linha: "t", fase: 2, nome: "Dados", titulo: "Dados, SQL e pandas", horas: 40, resumo: "Todo sistema de IA começa e termina em dados. Você aprende a consultar, limpar e modelar." },
  { id: "apis", linha: "t", fase: 2, nome: "APIs", titulo: "APIs com HTTP e FastAPI", horas: 40, resumo: "Como programas conversam entre si, e como publicar o seu para que outros o usem." },
  { id: "dev-ia", linha: "t", fase: 2, nome: "Dev com IA", titulo: "Programar com agentes de IA", horas: 25, resumo: "Especificar, delegar, revisar e testar. O jeito como times trabalham hoje, com você no comando." },
  { id: "ml", linha: "t", fase: 3, nome: "ML", titulo: "Machine learning essencial", horas: 45, resumo: "Treinar, avaliar e desconfiar de modelos. A base para medir qualquer sistema de IA." },
  { id: "redes", linha: "t", fase: 3, nome: "Transformers", titulo: "Redes neurais e Transformers", horas: 45, resumo: "Do neurônio à atenção. Você constrói as peças pequenas para entender as grandes." },
  { id: "llm", linha: "t", fase: 4, nome: "LLMs", titulo: "LLMs por API", horas: 35, resumo: "Prompts, contexto, saída estruturada, ferramentas e custo. Seu primeiro produto com LLM." },
  { id: "rag", linha: "t", fase: 4, nome: "RAG", titulo: "Embeddings, busca e RAG", horas: 50, resumo: "Fazer o modelo responder com base nos seus documentos, citando a fonte." },
  { id: "evals", linha: "t", fase: 4, nome: "Evals", titulo: "Avaliação de sistemas de IA", horas: 35, resumo: "Trocar o achismo por medição. A habilidade que mais separa amador de profissional." },
  { id: "agentes", linha: "t", fase: 4, nome: "Agentes", titulo: "Agentes e MCP", horas: 50, resumo: "Modelos que usam ferramentas em ciclo, com limites, memória e supervisão." },
  { id: "producao", linha: "t", fase: 5, nome: "Produção", titulo: "Deploy, observabilidade e custo", horas: 45, resumo: "Docker, CI, nuvem, rastreamento. Seu sistema no ar e você sabendo o que ele faz." },
  { id: "seguranca", linha: "t", fase: 5, nome: "Segurança", titulo: "Segurança, LGPD e responsabilidade", horas: 20, resumo: "Injeção de prompt, dados pessoais e permissões. O que evita que seu sistema vire notícia." },
  { id: "abertos", linha: "t", fase: 5, nome: "Abertos", titulo: "Modelos abertos e fine-tuning", horas: 35, resumo: "Rodar modelos na sua máquina, ajustar com LoRA e saber quando isso não vale a pena." },
  { id: "final", linha: "t", fase: 5, nome: "Final", titulo: "Projeto final", horas: 70, resumo: "Um sistema completo, com usuários reais, métricas e uma história para contar em entrevista." },

  { id: "en-ler", linha: "i", fase: 1, junto: "python", nome: "Ler", titulo: "Inglês: ler documentação", horas: 30, resumo: "Entender documentação, mensagens de erro e issues sem traduzir palavra por palavra." },
  { id: "en-escrever", linha: "i", fase: 2, junto: "apis", nome: "Escrever", titulo: "Inglês: escrever no trabalho", horas: 30, resumo: "README, commit, issue e pull request que qualquer time do mundo entende." },
  { id: "en-falar", linha: "i", fase: 4, junto: "llm", nome: "Conversar", titulo: "Inglês: reuniões e daily", horas: 30, resumo: "Acompanhar uma daily, pedir que repitam e explicar o que você fez." },
  { id: "en-entrevista", linha: "i", fase: 5, junto: "abertos", nome: "Entrevista", titulo: "Inglês: entrevista técnica", horas: 30, resumo: "Contar sua história, explicar um projeto e pensar em voz alta em inglês." },

  { id: "vitrine", linha: "c", fase: 1, junto: "git", nome: "Vitrine", titulo: "LinkedIn e GitHub", horas: 8, resumo: "Um perfil que diz a verdade, mostra evolução e é encontrado por recrutadores." },
  { id: "comunicacao", linha: "c", fase: 3, junto: "ml", nome: "Pessoas", titulo: "Comunicação e trabalho em equipe", horas: 10, resumo: "Pedir ajuda, explicar para leigos, receber crítica e dar notícia ruim cedo." },
  { id: "produto", linha: "c", fase: 4, junto: "evals", nome: "Produto", titulo: "Visão de produto e negócio", horas: 12, resumo: "Descobrir o problema certo, estimar e saber quando a resposta não é IA." },
  { id: "contratacao", linha: "c", fase: 5, junto: "final", nome: "Vaga", titulo: "Currículo, vagas e entrevistas", horas: 20, resumo: "Um processo semanal para conseguir entrevistas e passar nelas." }
];
