-- Confere as regras de banco/esquema.sql: ninguém lê nem muda o que é de outra pessoa, e o registro mais novo vence.
-- Rode em um banco de teste que já tenha o esquema, como dono do banco. Tudo é desfeito no fim (rollback).
--   psql "$BANCO_DE_TESTE" -v ON_ERROR_STOP=1 -f testes/banco.sql
begin;
create function pg_temp.exige(ok boolean, m text) returns void language plpgsql as $$ begin if ok is not true then raise exception 'FALHOU: %', m; end if; end $$;
create function pg_temp.recusa(q text, m text) returns void language plpgsql as $$ begin begin execute q; exception when others then return; end; raise exception 'FALHOU: %', m; end $$;
create function pg_temp.sou(u text) returns void language sql as $$ select set_config('request.jwt.claims', json_build_object('sub', u)::text, true) $$;
insert into auth.users (id, email, raw_user_meta_data) values ('00000000-0000-4000-8000-00000000000a', 'a@teste.invalid', '{"nome":"  Ana  "}'), ('00000000-0000-4000-8000-00000000000b', 'b@teste.invalid', null);
select pg_temp.exige((select nome from public.perfis where id = '00000000-0000-4000-8000-00000000000a') = 'Ana', 'a conta nova ganha perfil com nome');
insert into auth.users (id, email, raw_user_meta_data) values ('00000000-0000-4000-8000-00000000000c', 'c@teste.invalid', '{"full_name":"Caio","user_name":"caio1"}'), ('00000000-0000-4000-8000-00000000000d', 'd@teste.invalid', '{"user_name":"dani1"}');
select pg_temp.exige((select string_agg(nome, ',' order by nome) from public.perfis where id in ('00000000-0000-4000-8000-00000000000c', '00000000-0000-4000-8000-00000000000d')) = 'Caio,dani1', 'quem vem do GitHub ganha o nome de lá, ou o usuário');
delete from auth.users where id in ('00000000-0000-4000-8000-00000000000c', '00000000-0000-4000-8000-00000000000d');

set local role authenticated;
select pg_temp.sou('00000000-0000-4000-8000-00000000000a');
insert into public.progresso (chave, valor, quando) values ('passo:git/x', '1', 100);
insert into public.progresso (chave, valor, quando) values ('passo:git/x', '0', 50) on conflict (usuario_id, chave) do update set valor = excluded.valor, quando = excluded.quando;
select pg_temp.exige((select valor = '1' and quando = 100 from public.progresso), 'registro velho não passa por cima do novo');
insert into public.progresso (chave, valor, quando) values ('passo:git/x', '2', 200) on conflict (usuario_id, chave) do update set valor = excluded.valor, quando = excluded.quando;
select pg_temp.exige((select valor = '2' from public.progresso), 'registro novo entra');
insert into public.progresso (chave, valor, quando) values ('passo:git/futuro', '1', 99999999999999);
select pg_temp.exige((select quando < 99999999999999 from public.progresso where chave = 'passo:git/futuro'), 'relógio adiantado é corrigido');
select pg_temp.recusa($$insert into public.progresso (chave, valor, quando) values ('<script>', '1', 1)$$, 'chave fora do formato');
select pg_temp.recusa($$insert into public.progresso (chave, valor, quando) select 'txt:a/' || i, to_jsonb((select string_agg(md5(random()::text), '') from generate_series(1, 9000) where i = i)), 1 from generate_series(1, 20) i$$, 'uma conta não passa do limite de espaço');
select pg_temp.recusa($$update public.perfis set criado_em = now()$$, 'só o nome do perfil muda');

select pg_temp.sou('00000000-0000-4000-8000-00000000000b');
select pg_temp.exige((select count(*) = 0 from public.progresso), 'B não lê o progresso de A');
select pg_temp.exige((select count(*) = 1 from public.perfis), 'B só vê o próprio perfil');
select pg_temp.recusa($$insert into public.progresso (usuario_id, chave, valor, quando) values ('00000000-0000-4000-8000-00000000000a', 'passo:git/y', '1', 1)$$, 'B não escreve na conta de A');
update public.progresso set valor = '9', quando = 900; delete from public.progresso; update public.perfis set nome = 'B' where id = '00000000-0000-4000-8000-00000000000a';
select public.excluir_conta();

set local role anon;
select set_config('request.jwt.claims', '', true);
select pg_temp.recusa('select 1 from public.progresso', 'sem conta não lê progresso');
select pg_temp.recusa('select 1 from public.perfis', 'sem conta não lê perfis');
select pg_temp.recusa('select public.excluir_conta()', 'sem conta não chama excluir_conta');

reset role;
select pg_temp.exige((select count(*) = 2 from public.progresso where usuario_id = '00000000-0000-4000-8000-00000000000a' and valor <> '9'), 'B não mudou nem apagou o que é de A');
select pg_temp.exige((select nome = 'Ana' from public.perfis where id = '00000000-0000-4000-8000-00000000000a'), 'B não mudou o nome de A');
select pg_temp.exige(not exists (select 1 from auth.users where id = '00000000-0000-4000-8000-00000000000b') and exists (select 1 from auth.users where id = '00000000-0000-4000-8000-00000000000a'), 'excluir apaga só a própria conta');
delete from auth.users where id = '00000000-0000-4000-8000-00000000000a';
select pg_temp.exige(not exists (select 1 from public.progresso where usuario_id = '00000000-0000-4000-8000-00000000000a') and not exists (select 1 from public.perfis where id = '00000000-0000-4000-8000-00000000000a'), 'perfil e progresso saem junto com a conta');
rollback;
\echo Banco: cada pessoa só alcança o que é dela.
