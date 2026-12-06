create table if not exists public.stock_inventory_withdrawals (
  id uuid primary key default gen_random_uuid(),
  withdrawal_type text not null check (
    withdrawal_type in ('damaged', 'expired', 'promotion', 'other')
  ),
  barcode text not null check (length(btrim(barcode)) between 1 and 50),
  description text not null check (length(btrim(description)) between 1 and 250),
  quantity numeric not null check (quantity > 0),
  note text check (note is null or length(note) <= 500),
  created_at timestamptz not null default now(),
  created_by uuid not null references auth.users(id)
);

create index if not exists stock_inventory_withdrawals_created_at_idx
  on public.stock_inventory_withdrawals (created_at desc);
create index if not exists stock_inventory_withdrawals_type_idx
  on public.stock_inventory_withdrawals (withdrawal_type, created_at desc);

alter table public.stock_inventory_withdrawals enable row level security;

revoke all on table public.stock_inventory_withdrawals from public, anon, authenticated;
grant select on table public.stock_inventory_withdrawals to anon, authenticated;
grant insert on table public.stock_inventory_withdrawals to authenticated;

drop policy if exists "Anyone can read stock withdrawal records"
  on public.stock_inventory_withdrawals;
create policy "Anyone can read stock withdrawal records"
  on public.stock_inventory_withdrawals for select
  to anon, authenticated
  using (true);

drop policy if exists "Admins can create stock withdrawal records"
  on public.stock_inventory_withdrawals;
create policy "Admins can create stock withdrawal records"
  on public.stock_inventory_withdrawals for insert
  to authenticated
  with check (
    auth.jwt() -> 'app_metadata' ->> 'role' = 'admin'
    and created_by = auth.uid()
  );

notify pgrst, 'reload schema';
