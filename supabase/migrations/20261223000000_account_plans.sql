-- Two account classes: 'standard' (default) and 'plus'.
-- Plans are changed only by the project owner (Table Editor or SQL), never by the site:
-- the profiles table has no UPDATE policy for users.

alter table public.profiles drop constraint if exists profiles_plan_check;

update public.profiles set plan = 'plus' where plan = 'premium';

alter table public.profiles alter column plan set default 'standard';

alter table public.profiles
  add constraint profiles_plan_check check (plan in ('standard', 'plus'));
