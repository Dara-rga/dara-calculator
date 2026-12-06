alter table public.stock_inventory_withdrawals
  alter column created_by drop not null;

alter table public.stock_inventory_withdrawals
  add column if not exists review_status text not null default 'pending';

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conrelid = 'public.stock_inventory_withdrawals'::regclass
      and conname = 'stock_inventory_withdrawals_review_status_check'
  ) then
    alter table public.stock_inventory_withdrawals
      add constraint stock_inventory_withdrawals_review_status_check
      check (review_status in ('pending', 'verified'));
  end if;
end;
$$;

revoke insert on table public.stock_inventory_withdrawals from public, anon, authenticated;
grant insert (withdrawal_type, barcode, description, quantity, note)
  on table public.stock_inventory_withdrawals to anon;
grant insert (withdrawal_type, barcode, description, quantity, note, created_by)
  on table public.stock_inventory_withdrawals to authenticated;
grant update (review_status)
  on table public.stock_inventory_withdrawals to authenticated;

drop policy if exists "Admins can create stock withdrawal records"
  on public.stock_inventory_withdrawals;
create policy "Admins can create stock withdrawal records"
  on public.stock_inventory_withdrawals for insert
  to authenticated
  with check (
    auth.jwt() -> 'app_metadata' ->> 'role' = 'admin'
    and created_by = auth.uid()
    and review_status = 'pending'
  );

drop policy if exists "Anyone can create stock withdrawal records"
  on public.stock_inventory_withdrawals;
create policy "Anyone can create stock withdrawal records"
  on public.stock_inventory_withdrawals for insert
  to anon
  with check (
    created_by is null
    and review_status = 'pending'
  );

notify pgrst, 'reload schema';
