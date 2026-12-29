-- Progress of each learner: one row per set. Each account reads and writes only its own rows.
-- Safe to run more than once.
create table if not exists public.progress (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  level text not null check (level in ('A2', 'B1', 'B2', 'C1', 'C2')),
  paper smallint not null check (paper between 0 and 3),
  slot text not null check (slot ~ '^[0-9](\.[1-9][0-9]?)?$'),
  items jsonb not null check (jsonb_typeof(items) = 'array' and octet_length(items::text) <= 40000),
  updated_at timestamptz not null default clock_timestamp(),
  primary key (user_id, level, paper, slot)
);
create index if not exists progress_changes on public.progress (user_id, updated_at);

-- The time of each change always comes from the server
create or replace function public.progress_touch() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.updated_at := pg_catalog.clock_timestamp();
  return new;
end;
$$;
drop trigger if exists progress_touch on public.progress;
create trigger progress_touch before insert or update on public.progress
for each row execute function public.progress_touch();

alter table public.progress enable row level security;
revoke all on public.progress from anon, authenticated;
grant select, insert, update on public.progress to authenticated;

drop policy if exists "reads own progress" on public.progress;
create policy "reads own progress" on public.progress for select to authenticated
using (user_id = (select auth.uid()));
drop policy if exists "adds own progress" on public.progress;
create policy "adds own progress" on public.progress for insert to authenticated
with check (user_id = (select auth.uid()));
drop policy if exists "changes own progress" on public.progress;
create policy "changes own progress" on public.progress for update to authenticated
using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

notify pgrst, 'reload schema';
