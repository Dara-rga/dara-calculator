create table public.inventory_reports (
  id uuid primary key default gen_random_uuid(),
  barcode text not null,
  description text not null,
  category text not null,
  brand text not null,
  quantity numeric not null check (quantity > 0),
  reason text not null,
  solution text not null,
  created_at timestamptz not null default now()
);

alter table public.inventory_reports enable row level security;

grant usage on schema public to anon, authenticated;
grant select, insert on table public.inventory_reports to anon, authenticated;
revoke update, delete on table public.inventory_reports from anon, authenticated;
grant update, delete on table public.inventory_reports to authenticated;

create policy "Anyone can read inventory reports"
  on public.inventory_reports for select
  to anon, authenticated
  using (true);

create policy "Anyone can add inventory reports"
  on public.inventory_reports for insert
  to anon, authenticated
  with check (true);

create policy "Admins can update inventory reports"
  on public.inventory_reports for update
  to authenticated
  using (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin')
  with check (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

create policy "Admins can delete inventory reports"
  on public.inventory_reports for delete
  to authenticated
  using (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

create table if not exists public.company_conditions_document (
  id smallint primary key check (id = 1),
  data jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid not null references auth.users(id)
);

alter table public.company_conditions_document enable row level security;

grant select on table public.company_conditions_document to anon, authenticated;
grant insert, update on table public.company_conditions_document to authenticated;
revoke insert, update, delete on table public.company_conditions_document from anon;
revoke delete on table public.company_conditions_document from authenticated;

drop policy if exists "Anyone can read company conditions"
  on public.company_conditions_document;
create policy "Anyone can read company conditions"
  on public.company_conditions_document for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can create company conditions"
  on public.company_conditions_document;
create policy "Admins can create company conditions"
  on public.company_conditions_document for insert
  to authenticated
  with check (
    auth.jwt() -> 'app_metadata' ->> 'role' = 'admin'
    and updated_by = auth.uid()
  );

drop policy if exists "Admins can update company conditions"
  on public.company_conditions_document;
create policy "Admins can update company conditions"
  on public.company_conditions_document for update
  to authenticated
  using (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin')
  with check (
    auth.jwt() -> 'app_metadata' ->> 'role' = 'admin'
    and updated_by = auth.uid()
  );
