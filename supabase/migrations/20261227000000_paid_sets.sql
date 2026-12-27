-- Plus questions: one row per set. Only signed-in accounts whose plan is 'plus' can read them.
create table if not exists public.paid_sets (
  level text not null,
  paper int not null,
  slot text not null,
  items jsonb not null,
  primary key (level, paper, slot)
);
alter table public.paid_sets enable row level security;
revoke all on public.paid_sets from anon, authenticated;
grant select on public.paid_sets to authenticated;
drop policy if exists "plus reads paid sets" on public.paid_sets;
create policy "plus reads paid sets" on public.paid_sets for select to authenticated
using (exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.plan = 'plus'));
