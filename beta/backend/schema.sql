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

-- A bounded attempt counter, accessible only to the backend.
create table public.bk_rate_limits (
 bucket text not null,
 minute timestamptz not null,
 attempts integer not null default 1,
 primary key(bucket, minute)
);
alter table public.bk_rate_limits enable row level security;
revoke all on public.bk_rate_limits from public, anon, authenticated;
grant select,insert,update,delete on public.bk_rate_limits to service_role;
create or replace function public.bk_allow_attempt(p_bucket text,p_limit integer)
returns boolean language sql security invoker set search_path = '' as $$
 insert into public.bk_rate_limits as r(bucket,minute)
 values(p_bucket,date_trunc('minute',statement_timestamp()))
 on conflict(bucket,minute) do update set attempts=r.attempts+1
 returning attempts<=p_limit;
$$;
revoke all on function public.bk_allow_attempt(text,integer) from public, anon, authenticated;
grant execute on function public.bk_allow_attempt(text,integer) to service_role;

-- A public, unguessable notification topic per room. Only revision is emitted;
-- all state, points, names, and tokens are fetched via authenticated edge function.
create or replace function public.bk_notify_revision()
returns trigger language plpgsql security invoker set search_path = '' as $$
begin
 if new.revision is distinct from old.revision and new.state ? 'channel' then
   perform realtime.send(jsonb_build_object('revision',new.revision),'changed',new.state->>'channel',false);
 end if;
 return new;
exception when others then
 -- A notification outage must not cancel gameplay. Clients also poll.
 return new;
end;
$$;
revoke all on function public.bk_notify_revision() from public, anon, authenticated;
create trigger bk_room_revision after update on public.bk_rooms
for each row execute function public.bk_notify_revision();

-- Expired games and counters are physically deleted.
create extension if not exists pg_cron;
select cron.schedule('bk-delete-expired-sessions','*/15 * * * *',
  $$delete from public.bk_rooms where expires_at < now();
    delete from public.bk_rate_limits where minute < now() - interval '1 day';$$);
