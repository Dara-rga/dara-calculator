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

create policy "Anyone can read inventory reports"
  on public.inventory_reports for select
  to anon, authenticated
  using (true);

create policy "Anyone can add inventory reports"
  on public.inventory_reports for insert
  to anon, authenticated
  with check (true);
