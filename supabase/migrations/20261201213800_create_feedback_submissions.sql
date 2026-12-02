create table public.feedback_submissions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  subject text not null,
  category text not null,
  message text not null,
  priority text not null,
  status text not null default 'pending',
  admin_reply text,
  replied_by uuid references auth.users(id) on delete set null,
  replied_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint feedback_submissions_subject_check
    check (length(btrim(subject)) between 1 and 200),
  constraint feedback_submissions_category_check
    check (category in ('Bug Report', 'Suggestion', 'Improvement', 'Other')),
  constraint feedback_submissions_message_check
    check (length(btrim(message)) between 1 and 4000),
  constraint feedback_submissions_priority_check
    check (priority in ('Low', 'Medium', 'High', 'Urgent')),
  constraint feedback_submissions_status_check
    check (status in ('pending', 'reviewing', 'resolved', 'rejected'))
);

create index feedback_submissions_user_created_idx
  on public.feedback_submissions (user_id, created_at desc);

create index feedback_submissions_status_created_idx
  on public.feedback_submissions (status, created_at desc);

create function public.set_feedback_submissions_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

revoke all on function public.set_feedback_submissions_updated_at()
  from public, anon, authenticated;

create trigger feedback_submissions_set_updated_at
before update on public.feedback_submissions
for each row
execute function public.set_feedback_submissions_updated_at();

alter table public.feedback_submissions enable row level security;

revoke all on table public.feedback_submissions from anon, authenticated;
grant select, update, delete on table public.feedback_submissions to authenticated;
grant insert (user_id, subject, category, message, priority)
  on table public.feedback_submissions to authenticated;

create policy "Users can view their own feedback"
  on public.feedback_submissions for select
  to authenticated
  using (user_id = (select auth.uid()));

create policy "Admins can view all feedback"
  on public.feedback_submissions for select
  to authenticated
  using ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'admin');

create policy "Users can submit feedback for themselves"
  on public.feedback_submissions for insert
  to authenticated
  with check (
    user_id = (select auth.uid())
    and status = 'pending'
    and admin_reply is null
    and replied_by is null
    and replied_at is null
  );

create policy "Admins can update all feedback"
  on public.feedback_submissions for update
  to authenticated
  using ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'admin')
  with check ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'admin');

create policy "Admins can delete all feedback"
  on public.feedback_submissions for delete
  to authenticated
  using ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'admin');
