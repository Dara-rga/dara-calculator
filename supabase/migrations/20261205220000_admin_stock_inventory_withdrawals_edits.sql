alter table public.stock_inventory_withdrawals
  add column if not exists updated_at timestamptz not null default now();
alter table public.stock_inventory_withdrawals
  add column if not exists updated_by uuid references auth.users(id);

revoke update, delete on table public.stock_inventory_withdrawals from public, anon, authenticated;
grant update (withdrawal_type, barcode, description, quantity, note, updated_at, updated_by)
  on table public.stock_inventory_withdrawals to authenticated;
grant delete on table public.stock_inventory_withdrawals to authenticated;

drop policy if exists "Admins can update stock withdrawal records"
  on public.stock_inventory_withdrawals;
create policy "Admins can update stock withdrawal records"
  on public.stock_inventory_withdrawals for update
  to authenticated
  using (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin')
  with check (
    auth.jwt() -> 'app_metadata' ->> 'role' = 'admin'
    and updated_by = auth.uid()
  );

drop policy if exists "Admins can delete stock withdrawal records"
  on public.stock_inventory_withdrawals;
create policy "Admins can delete stock withdrawal records"
  on public.stock_inventory_withdrawals for delete
  to authenticated
  using (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

notify pgrst, 'reload schema';
