begin;
create table if not exists public.nunchi_rooms_v1 (
  code text primary key check (code ~ '^[A-Z][0-9]{3}$'),
  revision integer not null default 0,
  game jsonb not null,
  seats jsonb not null,
  touched_at timestamptz not null default now()
);
alter table public.nunchi_rooms_v1 enable row level security;
revoke all on public.nunchi_rooms_v1 from public, anon, authenticated;
grant select, insert, update, delete on public.nunchi_rooms_v1 to service_role;
create index if not exists nunchi_rooms_v1_touched on public.nunchi_rooms_v1(touched_at);
commit;
