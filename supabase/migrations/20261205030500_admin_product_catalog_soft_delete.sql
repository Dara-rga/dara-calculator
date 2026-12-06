alter table public.inventory_product_catalog
  add column if not exists is_deleted boolean not null default false;
