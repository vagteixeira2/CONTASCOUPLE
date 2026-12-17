-- Cole no Supabase > SQL Editor > Run (uma vez só)
create table public.commitments(
  id text primary key,
  n text not null,
  v numeric(12,2) not null check (v > 0),
  c text not null default 'Contas fixas',
  day int not null default 1 check (day between 1 and 31),
  rec text not null default 'm' check (rec in ('m','u')),
  due date,
  paid jsonb not null default '{}',
  active boolean not null default true,
  u uuid default auth.uid() references auth.users(id),
  ts bigint not null default (extract(epoch from now())*1000)::bigint
);
alter table public.commitments enable row level security;
create policy casal_commitments on public.commitments for all to authenticated using (true) with check (true);
alter publication supabase_realtime add table public.commitments;
