-- AI corrections of writing tasks. Only the correct-writing function (service role) reads and writes here.
-- Safe to run more than once.
create table if not exists public.writing_corrections (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  level text not null,
  paper smallint not null,
  slot text not null,
  text_hash text not null,
  status text not null default 'pending' check (status in ('pending', 'done', 'failed')),
  result jsonb,
  input_tokens int,
  output_tokens int,
  created_at timestamptz not null default now()
);
create index if not exists writing_corrections_user on public.writing_corrections (user_id, created_at desc);

alter table public.writing_corrections enable row level security;
revoke all on public.writing_corrections from anon, authenticated;
grant select, insert, update on public.writing_corrections to service_role;

-- First moment of the current month in Brazil
create or replace function public.writing_month_start() returns timestamptz
language sql stable set search_path = '' as $$
  select pg_catalog.date_trunc('month', pg_catalog.now() at time zone 'America/Sao_Paulo') at time zone 'America/Sao_Paulo';
$$;

-- Corrections used this month. One that is still running counts; one that failed does not
create or replace function public.writing_corrections_used(p_user uuid) returns int
language sql stable set search_path = '' as $$
  select count(*)::int from public.writing_corrections
  where user_id = p_user and created_at >= public.writing_month_start()
    and (status = 'done' or (status = 'pending' and created_at > pg_catalog.now() - interval '5 minutes'));
$$;

-- Reserves one correction. Two requests at the same moment cannot pass the limit together
create or replace function public.start_writing_correction(
  p_user uuid, p_level text, p_paper int, p_slot text, p_hash text, p_limit int
) returns jsonb
language plpgsql set search_path = '' as $$
declare
  new_id uuid;
begin
  perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(p_user::text, 0));
  if exists (select 1 from public.writing_corrections
             where user_id = p_user and status = 'pending' and created_at > pg_catalog.now() - interval '5 minutes') then
    return '{"state": "busy"}'::jsonb;
  end if;
  -- Failed attempts are not charged to the learner, but they cannot go on for ever
  if public.writing_corrections_used(p_user) >= p_limit
     or (select count(*) from public.writing_corrections
         where user_id = p_user and created_at >= public.writing_month_start()) >= p_limit * 2 then
    return '{"state": "limit"}'::jsonb;
  end if;
  insert into public.writing_corrections (user_id, level, paper, slot, text_hash)
  values (p_user, p_level, p_paper, p_slot, p_hash) returning id into new_id;
  return pg_catalog.jsonb_build_object('state', 'ok', 'id', new_id);
end;
$$;

revoke all on function public.writing_month_start() from public, anon, authenticated;
revoke all on function public.writing_corrections_used(uuid) from public, anon, authenticated;
revoke all on function public.start_writing_correction(uuid, text, int, text, text, int) from public, anon, authenticated;
grant execute on function public.writing_month_start() to service_role;
grant execute on function public.writing_corrections_used(uuid) to service_role;
grant execute on function public.start_writing_correction(uuid, text, int, text, text, int) to service_role;

notify pgrst, 'reload schema';
