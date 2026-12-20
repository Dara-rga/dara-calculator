create table public.exp_guide_document (
  id smallint primary key default 1 check (id = 1),
  data jsonb not null check (jsonb_typeof(data) = 'array'),
  updated_at timestamptz not null default now(),
  updated_by uuid not null references auth.users(id)
);

alter table public.exp_guide_document enable row level security;

revoke all on table public.exp_guide_document from public, anon, authenticated;
grant select on table public.exp_guide_document to anon, authenticated;
grant insert, update on table public.exp_guide_document to authenticated;

create policy "Anyone can read the EXP guide"
  on public.exp_guide_document for select
  to anon, authenticated
  using (true);

create policy "Admins can create the EXP guide"
  on public.exp_guide_document for insert
  to authenticated
  with check (
    (select auth.jwt()) -> 'app_metadata' ->> 'role' = 'admin'
    and updated_by = (select auth.uid())
  );

create policy "Admins can update the EXP guide"
  on public.exp_guide_document for update
  to authenticated
  using ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'admin')
  with check (
    (select auth.jwt()) -> 'app_metadata' ->> 'role' = 'admin'
    and updated_by = (select auth.uid())
  );
