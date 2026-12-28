-- Banco de dados das contas da Alar, para o Supabase (PostgreSQL).
-- Cole tudo no SQL Editor do projeto e rode. Pode rodar de novo sem perder nada. O passo a passo está em docs/CONTAS.md.
-- E-mail e senha ficam em auth.users, que é do Supabase: a senha é guardada só como hash, e a Alar nunca a vê.

create table if not exists public.perfis (
  id uuid primary key references auth.users (id) on delete cascade,
  nome text not null default '' check (char_length(nome) <= 60),
  criado_em timestamptz not null default now()
);

-- O mesmo mapa { chave: { v, t } } que o site guarda no navegador, uma linha por chave.
create table if not exists public.progresso (
  usuario_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  chave text not null check (char_length(chave) <= 200 and chave ~ '^[a-z]+:[A-Za-z0-9_/-]+$'),
  valor jsonb check (octet_length(valor::text) <= 600000),
  quando bigint not null check (quando > 0), -- milissegundos, do relógio de quem marcou
  primary key (usuario_id, chave)
);

-- Cada pessoa lê e muda só o que é dela. Sem conta, ninguém lê nada.
alter table public.perfis enable row level security;
alter table public.progresso enable row level security;
drop policy if exists "a pessoa vê o próprio perfil" on public.perfis;
create policy "a pessoa vê o próprio perfil" on public.perfis for select to authenticated using (id = (select auth.uid()));
drop policy if exists "a pessoa muda o próprio perfil" on public.perfis;
create policy "a pessoa muda o próprio perfil" on public.perfis for update to authenticated using (id = (select auth.uid())) with check (id = (select auth.uid()));
drop policy if exists "o progresso é da pessoa" on public.progresso;
create policy "o progresso é da pessoa" on public.progresso for all to authenticated using (usuario_id = (select auth.uid())) with check (usuario_id = (select auth.uid()));

revoke all on public.perfis, public.progresso from anon, authenticated;
grant select, update (nome) on public.perfis to authenticated;
grant select, insert, update, delete on public.progresso to authenticated;

-- Toda conta nova ganha um perfil com o nome escrito no cadastro ou informado pelo GitHub.
create or replace function public.novo_perfil() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.perfis (id, nome) values (new.id, left(trim(coalesce(nullif(trim(new.raw_user_meta_data ->> 'nome'), ''), new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'user_name', '')), 60)) on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists alar_novo_perfil on auth.users;
create trigger alar_novo_perfil after insert on auth.users for each row execute function public.novo_perfil();
insert into public.perfis (id, nome) select id, left(trim(coalesce(raw_user_meta_data ->> 'nome', '')), 60) from auth.users on conflict (id) do nothing;

-- Entre dois aparelhos, vence a marcação mais nova. Relógio adiantado não trava a chave para sempre.
create or replace function public.progresso_mais_novo() returns trigger language plpgsql set search_path = '' as $$
begin
  new.quando := least(new.quando, (extract(epoch from now()) * 1000)::bigint + 86400000);
  if tg_op = 'UPDATE' and new.quando <= old.quando then return null; end if;
  return new;
end $$;
drop trigger if exists alar_mais_novo on public.progresso;
create trigger alar_mais_novo before insert or update on public.progresso for each row execute function public.progresso_mais_novo();

-- Limite por pessoa, para uma conta não encher o banco de todo mundo. O uso normal fica muito abaixo disso.
create or replace function public.progresso_limite() returns trigger language plpgsql set search_path = '' as $$
begin
  if (select count(*) > 6000 or coalesce(sum(pg_column_size(valor)), 0) > 4000000 from public.progresso where usuario_id = auth.uid()) then
    raise exception 'limite de espaço da conta';
  end if;
  return null;
end $$;
drop trigger if exists alar_limite on public.progresso;
create trigger alar_limite after insert or update on public.progresso for each statement execute function public.progresso_limite();

-- A pessoa apaga a própria conta. O perfil e o progresso saem junto (on delete cascade).
create or replace function public.excluir_conta() returns void language sql security definer set search_path = '' as $$
  delete from auth.users where id = auth.uid();
$$;
revoke all on function public.excluir_conta(), public.novo_perfil(), public.progresso_mais_novo(), public.progresso_limite() from public, anon, authenticated;
grant execute on function public.excluir_conta() to authenticated;
