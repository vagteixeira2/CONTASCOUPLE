-- Cole tudo isto em Supabase > SQL Editor > Run

create table public.expenses(
  id text primary key,
  t text not null check (t in ('g','r')),
  v numeric(12,2) not null check (v > 0),
  c text not null,
  p text not null default '',
  n text not null default '',
  d date not null,
  u uuid default auth.uid() references auth.users(id),
  ts bigint not null default (extract(epoch from now())*1000)::bigint
);
create table public.limits(id int primary key check (id = 1), data jsonb not null default '{}');
create table public.members(id uuid primary key references auth.users(id) on delete cascade, name text not null);

alter table public.expenses enable row level security;
alter table public.limits enable row level security;
alter table public.members enable row level security;

-- Só quem está logado lê e escreve. Por isso: desligue o cadastro público (veja o README).
create policy casal_expenses on public.expenses for all to authenticated using (true) with check (true);
create policy casal_limits on public.limits for all to authenticated using (true) with check (true);
create policy casal_members on public.members for all to authenticated using (true) with check (true);

alter publication supabase_realtime add table public.expenses, public.limits, public.members;
