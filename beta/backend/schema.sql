-- Beta only. Apply to a newly created Supabase project, never the existing game.
create table if not exists public.bk_rooms (
 code text primary key check(code ~ '^[0-9]{6}$'),
 revision bigint not null,
 expires_at timestamptz not null,
 state jsonb not null
);
alter table public.bk_rooms enable row level security;
revoke all on public.bk_rooms from anon, authenticated;
grant select,insert,update,delete on public.bk_rooms to service_role;
create index if not exists bk_rooms_expiry on public.bk_rooms(expires_at);
