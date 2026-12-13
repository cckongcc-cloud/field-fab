-- FIELD FAB v49. Run in your own Supabase SQL editor. Never add service_role keys to the app.
create table if not exists public.field_fab_backups (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.field_fab_backups enable row level security;
revoke all on public.field_fab_backups from anon;
grant select, insert, update on public.field_fab_backups to authenticated;
drop policy if exists "field_fab_read_own" on public.field_fab_backups;
drop policy if exists "field_fab_insert_own" on public.field_fab_backups;
drop policy if exists "field_fab_update_own" on public.field_fab_backups;
create policy "field_fab_read_own" on public.field_fab_backups for select to authenticated using ((select auth.uid()) = user_id);
create policy "field_fab_insert_own" on public.field_fab_backups for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "field_fab_update_own" on public.field_fab_backups for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
