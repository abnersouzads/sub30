-- Tabela usada pelo PWA e pelo app nativo: uma linha por código de sincronização.
-- O código vai no header x-sync-key e funciona como senha dos dados (RLS).
create table if not exists public.sub30_state (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.sub30_state enable row level security;
drop policy if exists sub30_by_key on public.sub30_state;
create policy sub30_by_key on public.sub30_state
  for all to anon
  using (id = (current_setting('request.headers', true)::json ->> 'x-sync-key'))
  with check (id = (current_setting('request.headers', true)::json ->> 'x-sync-key'));
