create table if not exists public.stock_inventory_document (
  id smallint primary key check (id = 1),
  data jsonb not null,
  updated_at timestamptz not null default now(),
  updated_by uuid not null references auth.users(id)
);

alter table public.stock_inventory_document enable row level security;

grant select on table public.stock_inventory_document to anon, authenticated;
grant insert, update on table public.stock_inventory_document to authenticated;
revoke insert, update, delete on table public.stock_inventory_document from anon;
revoke delete on table public.stock_inventory_document from authenticated;

drop policy if exists "Anyone can read stock inventory"
  on public.stock_inventory_document;
create policy "Anyone can read stock inventory"
  on public.stock_inventory_document for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can create stock inventory"
  on public.stock_inventory_document;
create policy "Admins can create stock inventory"
  on public.stock_inventory_document for insert
  to authenticated
  with check (
    auth.jwt() -> 'app_metadata' ->> 'role' = 'admin'
    and updated_by = auth.uid()
  );

drop policy if exists "Admins can update stock inventory"
  on public.stock_inventory_document;
create policy "Admins can update stock inventory"
  on public.stock_inventory_document for update
  to authenticated
  using (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin')
  with check (
    auth.jwt() -> 'app_metadata' ->> 'role' = 'admin'
    and updated_by = auth.uid()
  );
