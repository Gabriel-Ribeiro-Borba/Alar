# Arquitetura

## Como é hoje

Um site estático: HTML, CSS e JavaScript puros, sem build e sem dependências, publicado pelo GitHub Pages.

```text
dados/*.js, *.md, *.json   catálogo versionado no Git
        │
js/conteudo.js  (Z)        junta tudo e resolve as referências
js/estado.js    (E, P, R)  progresso, regras de conclusão e plano
        │
js/app.js, js/areas.js     telas, com rotas por #
js/tutor.js                tutor, opcional
```

As regras de assunto, projeto e próximo passo ficam em `js/dominio.js`. As telas estão em `js/guia.js`, `js/portfolio.js`, `js/carreira.js` e `js/confianca.js`. Os formatos dos dados estão em [`DATABASE.md`](DATABASE.md).

| Assunto | Decisão |
|---|---|
| Progresso | Fica no `localStorage`. Quem cria conta também o guarda em um PostgreSQL no Supabase ([`CONTAS.md`](CONTAS.md)). Na versão publicada como artefato no claude.ai, fica na conta da pessoa |
| Regras | Progresso e conclusão são código que dá para testar. A IA não decide |
| Tutor | No site público, abre uma conversa no Claude quando a pessoa clica. No claude.ai, responde na página |
| Conteúdo | Muda por pull request. O histórico é o do Git |
| Automação | Testes em cada envio e links toda segunda. Gera fila, não muda conteúdo |
| Pedidos externos | Nenhum ao abrir a página sem conta: a fonte vem do próprio repositório. Com a conta aberta, a página fala com o Supabase. A conferência de repositório consulta a API pública do GitHub só quando a pessoa clica. |

## Por que não há servidor próprio

Em 24/12/2026 o dono pediu login com banco de dados, antes dos sinais abaixo. A saída foi um serviço pronto, com a conta opcional. Os motivos seguem valendo para um servidor nosso, e o que está em "LGPD" passou a ser necessário.

- O que a Alar faz hoje cabe no navegador.
- Quem não cria conta não tem nada guardado fora do próprio navegador.
- A hospedagem não tem custo, e isso sustenta a promessa de ser grátis.
- Um servidor pede alguém para cuidar de atualização, cópia de segurança, incidente e pedido de titular. Hoje não há essa equipe.

O preço disso: limpar o navegador apaga o progresso de quem não tem conta nem cópia, e não sabemos como as pessoas usam.

## Sinais que justificariam um servidor

Os números são pontos de partida, a rever com o uso. Um sinal pede estudo. Dois, com responsável e orçamento definidos, justificam o projeto.

1. Pelo menos 10 relatos em 90 dias de pessoas que perderam progresso ou precisaram estudar em dois aparelhos.
2. Pelo menos 20 pessoas querem revisar projetos umas das outras, e fazer isso pelo GitHub não resolve.
3. Mais de 3 pessoas que não usam Git precisam editar o catálogo toda semana.
4. Uma parceria pede acompanhamento de turma, com base legal e contrato definidos.
5. O catálogo pesa a ponto de a primeira tela passar de 3 segundos no 4G, mesmo carregando os dados aos poucos.

Querer métricas não basta. Primeiro vale perguntar às pessoas.

## Se chegar esse dia

Um serviço só, com módulos separados, e PostgreSQL. Nada de microsserviços. A linguagem é a que a equipe souber manter. Antes de escolher fornecedor, compare custo, local dos dados, cópia de segurança e facilidade de sair.

A troca começa em `js/estado.js`: um adaptador com a mesma interface (`E.ler`, `E.gravar`, `E.chaves`). Quem quiser continuar sem conta continua.

### Esquema sugerido

Isto é plano, e foi escrito quando havia níveis de competência e avaliação. Desde 24/12/2026 a Alar não avalia: antes de usar, tire `competencia_nivel`, `avaliacao` e `evidencia`. Todas as tabelas têm `id`, `criado_em` e `atualizado_em`.

| Tabela | Colunas principais |
|---|---|
| `usuario` | email único, email_confirmado_em, situacao, excluir_em |
| `perfil` | usuario_id, nome_exibido, area_id, horas_semana, idioma |
| `sessao` | usuario_id, hash_do_token, expira_em, revogada_em |
| `consentimento` | usuario_id, finalidade, versao_do_texto, dado_em, retirado_em |
| `familia`, `area` | slug, nome, resumo, familia_id, situacao |
| `competencia`, `competencia_nivel` | slug, nome, grupo; competencia_id, nivel, comportamento |
| `competencia_depende` | competencia_id, depende_de_id |
| `area_competencia` | area_id, competencia_id, nivel_esperado |
| `etapa`, `area_etapa` | slug, nome, porque; area_id, etapa_id, ordem, opcional |
| `etapa_depende` | etapa_id, depende_de_id, grupo_alternativo |
| `recurso`, `recurso_versao` | slug, situacao; recurso_id, titulo, autor, url, idioma, custo, licenca, conferido_em, conferido_por |
| `etapa_recurso` | etapa_id, recurso_id, papel (principal, alternativa, fundo), ordem |
| `projeto`, `projeto_versao` | slug, etapa_id, nivel; projeto_id, cenario, requisitos, horas |
| `projeto_competencia`, `rubrica` | projeto_id, competencia_id, nivel; tipo, dimensao, descricao por nivel |
| `progresso` | usuario_id, chave, valor, quando. Único por usuario_id e chave. Recebe o mapa atual sem conversão |
| `entrega`, `avaliacao` | usuario_id, projeto_versao_id, url, estado; entrega_id, avaliador_id, notas, comentario |
| `evidencia` | usuario_id, competencia_id, nivel, origem, entrega_id, publica (falso por padrão) |
| `revisao_editorial` | objeto_tipo, objeto_id, versao, autor_id, revisor_id, decisao, motivo |
| `auditoria` | ator_id, acao, objeto, quando. Sem conteúdo pessoal |

Os slugs são os ids de hoje. As dependências formam um grafo sem ciclos, conferido ao salvar. Evidência aponta para a versão do projeto, para o histórico não mudar quando o texto mudar.

### Contas e segurança

Referências: OWASP Top 10 e OWASP ASVS.

- Entrada por provedor conhecido ou link no e-mail. Evite guardar senha. Se guardar, use Argon2id e segundo fator para quem administra.
- Sessão em cookie `HttpOnly`, `Secure` e `SameSite`, com proteção contra CSRF, prazo e revogação.
- Permissão conferida no servidor em cada pedido. O padrão é negar. Papéis: estudante, revisor, editor e administração.
- Limite de pedidos na entrada, no envio e no tutor. Validação de tudo o que chega.
- Segredos fora do repositório. Ambientes separados. Dependências atualizadas.
- Cópia de segurança diária, com restauração testada a cada três meses.
- Modelagem de ameaças antes da primeira conta real, e plano escrito para incidente.

### LGPD

Esta lista orienta o projeto, mas não é parecer jurídico. Consulte um profissional antes de abrir contas.

- Definir quem é o controlador, quem são os operadores e um canal para o titular.
- Registrar finalidade, base legal e prazo de cada dado. Sem finalidade, não coletar.
- Oferecer acesso, correção, cópia e exclusão na própria conta. Proposta: apagar em até 30 dias, com prazo definido para sair das cópias.
- Separar o que é público, o portfólio, do que é privado: notas, dificuldades, conversas e candidaturas. Tudo nasce privado.
- Decidir a idade mínima e o tratamento de dados de adolescentes com apoio jurídico.
- Rever contratos e transferência internacional, inclusive a do fornecedor de IA.
- Definir como avisar os titulares e a ANPD se houver incidente.
