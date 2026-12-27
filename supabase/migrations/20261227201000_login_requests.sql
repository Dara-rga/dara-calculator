create table public.login_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'denied')),
  requested_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id) on delete set null
);

create index login_requests_status_requested_idx
  on public.login_requests(status, requested_at desc);

create unique index login_requests_one_pending_per_user_idx
  on public.login_requests(user_id)
  where status = 'pending';

alter table public.login_requests enable row level security;

revoke all on table public.login_requests from public, anon, authenticated;
