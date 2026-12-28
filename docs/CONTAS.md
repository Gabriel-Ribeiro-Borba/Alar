# Contas e banco de dados

A conta é opcional. Sem ela, o progresso fica no navegador. Com ela, fica em um banco PostgreSQL no [Supabase](https://supabase.com), e a pessoa continua em outro aparelho.

Com `dados/conta.js` vazio, o site não mostra nada de login. O perfil e o progresso funcionam mesmo assim.

## Situação

- [x] Projeto `alar` criado em 24/12/2026, no plano grátis, em São Paulo.
- [x] Tabelas e regras instaladas. `testes/banco.sql` passou no projeto real.
- [x] `dados/conta.js` preenchido. Entrar, sincronizar, trocar senha, sair e excluir foram testados no projeto real.
- [x] Endereço do site (passo 3) e senha de 8 caracteres (passo 4) configurados no painel.
- [ ] [GitHub](https://supabase.com/dashboard/project/swijzpxcixprwxxacdlw/auth/providers) (veja "Entrar com GitHub"). O botão aparece sozinho quando ele for ligado.
- [ ] [Servidor de e-mail](https://supabase.com/dashboard/project/swijzpxcixprwxxacdlw/auth/smtp) (passo 5). Sem ele, só quem é da equipe do projeto consegue criar conta com e-mail e senha.

O aviso do Supabase sobre `excluir_conta` é esperado: a função roda com permissão maior, mas só apaga a conta de quem a chama.

## Ligar as contas do zero

1. Crie um projeto no Supabase. Escolha a região de São Paulo e guarde a senha do banco em um lugar seu.
2. Em **SQL Editor**, cole [`banco/esquema.sql`](../banco/esquema.sql) inteiro e rode.
3. Em **Authentication, URL Configuration**, ponha `https://gabriel-ribeiro-borba.github.io/Alar/` em Site URL e também em Redirect URLs. Sem isso, os links de e-mail não voltam para o site.
4. Em **Authentication**, nas opções de e-mail, deixe a confirmação ligada e a senha com no mínimo 8 caracteres.
5. Configure um servidor de e-mail próprio (SMTP), também em **Authentication**. O que vem no Supabase serve só para teste: envia pouquíssimas mensagens por hora, e [só para quem é da equipe do projeto](https://supabase.com/docs/guides/auth/auth-smtp). Sem esse passo, outras pessoas não conseguem confirmar a conta.
6. Copie o endereço do projeto e a chave **publishable** para `dados/conta.js`.
7. Crie uma conta de teste no site, marque um passo, entre em outro navegador e confira.

A chave publishable é feita para ficar pública. Quem protege os dados são as regras do banco. **Nunca** ponha no repositório a chave secret, a `service_role` nem a senha do banco.

## Entrar com GitHub

Não depende de envio de e-mail. O site pergunta ao Supabase se o GitHub está ligado, e só então mostra o botão.

1. No GitHub, crie um [OAuth app](https://github.com/settings/applications/new) com o nome Alar, a página `https://gabriel-ribeiro-borba.github.io/Alar/` e o callback `https://swijzpxcixprwxxacdlw.supabase.co/auth/v1/callback`.
2. Gere um **client secret**. Copie o Client ID e o secret para o provedor GitHub, no [painel do Supabase](https://supabase.com/dashboard/project/swijzpxcixprwxxacdlw/auth/providers). O secret nunca vai para o repositório.

Quem entra pelo GitHub com o e-mail de uma conta que já existe cai na mesma conta.

## O que fica guardado

| Onde | O quê |
|---|---|
| `auth.users`, do Supabase | e-mail e hash da senha (bcrypt). A Alar nunca vê a senha. De quem entra pelo GitHub, também nome, usuário e endereço da foto |
| `perfis` | nome e data de criação |
| `progresso` | uma linha por chave: `usuario_id`, `chave`, `valor`, `quando`. É o mesmo mapa de [`DATABASE.md`](DATABASE.md) |

Para ver quem usa, no SQL Editor:

```sql
select u.email, p.nome, p.criado_em, count(g.chave) as registros
from auth.users u join perfis p using (id) left join progresso g on g.usuario_id = u.id
group by 1, 2, 3 order by 3 desc;
```

## Como funciona

- `js/conta.js` fala com o Supabase por `fetch`, sem biblioteca. `js/perfil.js` tem as telas. `js/estado.js` continua dono do progresso.
- Cada pessoa só lê e escreve as próprias linhas (RLS). Sem conta, ninguém lê nada.
- Entre dois aparelhos, vence o registro mais novo, também no banco.
- Sair envia o que falta e limpa o navegador. O que não deu para enviar espera ali até a mesma pessoa entrar de novo.
- Progresso de quem não tinha conta só entra em uma conta depois de uma pergunta. O de uma conta nunca passa para outra.
- Excluir a conta apaga o cadastro, o perfil e o progresso.
- O acesso fica no `localStorage`. O site é estático e não tem como usar cookie `HttpOnly`. Por isso, texto de fora sempre passa por `esc`.

## Limites do plano grátis

São 500 MB de banco e 50 mil pessoas ativas por mês. O projeto **é pausado depois de uma semana com pouco uso** e precisa ser religado no painel. Com ele pausado, o site continua funcionando, e o progresso espera no navegador. O plano grátis não tem cópia de segurança automática. Confira os [preços](https://supabase.com/pricing) antes de divulgar.

## Antes de divulgar para o público

Isto não é parecer jurídico. Faltam decisões do dono do projeto:

- Idade mínima, e o que fazer com adolescentes.
- Um canal particular para pedidos sobre dados. As issues do GitHub são públicas.
- Rotina de cópia de segurança e o que fazer em um incidente.

## Testar

```bash
node testes/conta.mjs
```

Usa um banco de mentira. As regras do banco são testadas em um PostgreSQL com o esquema instalado, por `testes/banco.sql`.
