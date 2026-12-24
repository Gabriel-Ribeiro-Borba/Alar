# Governança

## Papéis

Cada papel é um agente em `.claude/agents/`. Uma pessoa pode ocupar o lugar de um agente, ou trabalhar com ele.

| Papel | Responde por |
|---|---|
| Dono do produto | Prioridade, decisões de `AGENTS.md`, integração e publicação. É sempre uma pessoa |
| `pedagogia` | Explicação básica dos assuntos, ordem e o que ajuda saber antes |
| `curadoria` | Cursos, livros, vídeos, custo, licença, validade |
| `projetos` | Cenários, requisitos, destaques |
| `carreira` | Tarefas, vagas, entrevistas, posts |
| `experiencia` | Uso, acessibilidade, linguagem, visual |
| `engenharia` | Código, regras de progresso, desempenho |
| `confianca` | Privacidade, segurança, documentos, automação |
| `qualidade` | Revisão independente |

Quem escreve não aprova sozinho. A revisão por agente encontra erros, mas não vale como validação de um profissional da área. Hoje não há revisor humano registrado por família. Essa é a principal lacuna da governança.

## Fluxo editorial no Git

| Situação | No Git |
|---|---|
| Rascunho | Branch próprio |
| Em revisão | Pull request aberto, com o modelo preenchido |
| Aprovado | Teste passou e alguém que não escreveu revisou |
| Publicado | Integrado à `main` |
| Revisão necessária | Issue aberta: por uma pessoa ou por "Links para revisar" |
| Arquivado | Fora da trilha. O id nunca é usado de novo, e o progresso salvo com ele não se apaga |

Quem não usa Git participa pelos formulários de issue.

## Trilha pronta

- [ ] Público, tarefas da profissão e fontes com data
- [ ] Assuntos explicados em poucas linhas
- [ ] Ordem e dependências conferidas, dentro do limite de horas
- [ ] Material principal conferido: custo, obstáculo, idioma, licença e lacunas
- [ ] Alternativa em português ou aviso de que não há
- [ ] Três projetos de portfólio com cenário e destaque
- [ ] Posts ligados a algo que a pessoa fez
- [ ] Revisão técnica, de linguagem e de acessibilidade por quem não escreveu
- [ ] Um profissional da área leu a trilha
- [ ] Responsável e data da próxima revisão registrados

As 20 áreas atuais foram publicadas antes desta lista. Nenhuma cumpre ainda os dois últimos itens. Elas devem ser revisadas aos poucos, começando pela área com mais interesse.

## Revisão periódica

| O quê | A cada |
|---|---|
| Links | semana, automático |
| Nuvem, frameworks, IA e segurança | 3 meses |
| Linguagens e plataformas | 6 meses |
| Fundamentos | 12 meses |
| Tarefas, salários e requisitos de vaga | 6 meses, ou quando sair a pesquisa citada |
| Estes documentos | 3 meses, ou quando uma regra mudar |

Falha de segurança, fim de serviço, cobrança nova ou mudança de licença pedem revisão na hora. A data só muda quando alguém abriu o material.

## Controle de mudanças

O pull request registra quem, o quê, por quê, o impacto em quem já estuda e quem revisou. O Git guarda a data e a versão.

Pedem decisão do dono do produto: mudar uma decisão de `AGENTS.md`, coletar qualquer dado, acrescentar serviço externo ou custo, aceitar patrocínio, lançar ou arquivar uma carreira. Patrocínio nunca compra recomendação.

## Carreira nova

Só entra quando todas as respostas têm evidência:

1. **Demanda:** há 20 vagas públicas recentes, com data e região, e uma parte aceita quem está começando?
2. **Interesse:** pessoas pediram, ou seria só entusiasmo nosso?
3. **Material:** cada etapa tem um principal gratuito e bom?
4. **Projetos:** dá para mostrar o trabalho sem equipamento caro nem serviço pago?
5. **Revisão:** há um profissional que aceite ler e voltar a ler?
6. **Reaproveitamento:** pelo menos metade das etapas já existe?
7. **Espaço:** as trilhas atuais estão com a revisão em dia?

Se faltar um item, a carreira pode aparecer como "por onde começar" em uma família, apontando para uma área existente. As fichas estão em [`MODELOS.md`](MODELOS.md).

## Decisões pendentes do dono

- **Licença do repositório.** Sem um arquivo de licença, outras pessoas não têm permissão clara para reutilizar nada. Em 24/12/2026, o dono decidiu deixar sem licença por enquanto. Se ele quiser abrir depois, a recomendação separa três partes:
  - **Código** (`js/`, `css/`, `testes/`, `ferramentas/`, `sw.js`, `index.html`): MIT. É curta, conhecida e deixa usar com crédito.
  - **Textos e curadoria nossos** (`dados/`, `docs/`): CC BY 4.0, que deixa reutilizar com crédito. Quem não quiser uso comercial por terceiros escolhe CC BY-NC-SA 4.0.
  - **De terceiros, fora das duas:** capas de vídeos e livros em `img/`, a fonte Hanken Grotesk, os cursos indicados e os números tirados do State of Data Brazil, que usa CC BY-NC-SA 4.0. O arquivo de licença precisa dizer isso.
  - Licença aberta não se retira de quem já copiou. Na dúvida, consulte um profissional.
- **Proteção da `main`.** Exigir pull request e o teste antes de integrar, nas configurações do GitHub.
- **Revisor humano** para a primeira área.
- **Relato privado de falha de segurança.** Ativar nas configurações do GitHub, para ninguém precisar abrir issue pública.
