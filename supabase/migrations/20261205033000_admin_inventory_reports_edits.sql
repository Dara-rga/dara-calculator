revoke update, delete on table public.inventory_reports from anon, authenticated;
grant update, delete on table public.inventory_reports to authenticated;

drop policy if exists "Admins can update inventory reports"
  on public.inventory_reports;
create policy "Admins can update inventory reports"
  on public.inventory_reports for update
  to authenticated
  using (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin')
  with check (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');

drop policy if exists "Admins can delete inventory reports"
  on public.inventory_reports;
create policy "Admins can delete inventory reports"
  on public.inventory_reports for delete
  to authenticated
  using (auth.jwt() -> 'app_metadata' ->> 'role' = 'admin');
