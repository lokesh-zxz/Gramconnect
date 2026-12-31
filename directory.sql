create table public.member_progress (
 user_id uuid references auth.users(id) on delete cascade not null,
 item text not null check (length(item) between 1 and 64),
 value jsonb not null,
 primary key(user_id,item)
);
alter table public.member_progress enable row level security;
revoke all on public.member_progress from public, anon, authenticated;
grant select,insert,update on public.member_progress to authenticated;
create policy own_progress on public.member_progress for all to authenticated using ((select auth.uid())=user_id) with check ((select auth.uid())=user_id);
create table public.schemes(code text primary key,title text not null,official_url text not null);
alter table public.schemes enable row level security;
revoke all on public.schemes from public,anon,authenticated;
grant select on public.schemes to anon,authenticated;
create policy directory_read on public.schemes for select to anon,authenticated using (true);
