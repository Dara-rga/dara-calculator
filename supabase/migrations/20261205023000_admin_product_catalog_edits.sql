create table if not exists public.inventory_product_catalog (
  code text primary key check (char_length(btrim(code)) between 1 and 50),
  description text not null check (char_length(btrim(description)) between 1 and 250),
  category text not null default '' check (char_length(category) <= 120),
  brand text not null default '' check (char_length(brand) <= 120),
  cost numeric(12,4) not null default 0,
  price numeric(12,4) not null default 0,
  updated_at timestamptz not null default now(),
  updated_by uuid not null references auth.users(id)
);

alter table public.inventory_product_catalog
  add column if not exists cost numeric(12,4) not null default 0,
  add column if not exists price numeric(12,4) not null default 0;

alter table public.inventory_product_catalog enable row level security;

grant select on table public.inventory_product_catalog to anon, authenticated;
grant insert, update on table public.inventory_product_catalog to authenticated;
revoke insert, update, delete on table public.inventory_product_catalog from anon;
revoke delete on table public.inventory_product_catalog from authenticated;

drop policy if exists "Anyone can read product catalog changes"
  on public.inventory_product_catalog;
create policy "Anyone can read product catalog changes"
  on public.inventory_product_catalog for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can add product catalog entries"
  on public.inventory_product_catalog;
create policy "Admins can add product catalog entries"
  on public.inventory_product_catalog for insert
  to authenticated
  with check (
    auth.jwt() -> 'app_metadata' ->> 'role' = 'admin'
    and updated_by = auth.uid()
  );

drop policy if exists "Admins can edit product catalog entries"
  on public.inventory_product_catalog;
create policy "Admins can edit product catalog entries"
  on public.inventory_product_catalog for update
  to authenticated
  using (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin')
  with check (
    auth.jwt() -> 'app_metadata' ->> 'role' = 'admin'
    and updated_by = auth.uid()
  );
