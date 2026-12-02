create table public.feedback_notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  message text not null,
  feedback_id uuid not null
    references public.feedback_submissions(id) on delete cascade,
  is_read boolean not null default false,
  created_at timestamptz not null default now(),
  constraint feedback_notifications_title_check
    check (length(btrim(title)) between 1 and 200),
  constraint feedback_notifications_message_check
    check (length(btrim(message)) between 1 and 4000)
);

create index feedback_notifications_user_created_idx
  on public.feedback_notifications (user_id, created_at desc);

create index feedback_notifications_unread_idx
  on public.feedback_notifications (user_id, created_at desc)
  where is_read = false;

alter table public.feedback_notifications enable row level security;

revoke all on table public.feedback_notifications from public, anon, authenticated;
grant select on table public.feedback_notifications to authenticated;
grant update (is_read) on table public.feedback_notifications to authenticated;

create policy "Users can view their own feedback notifications"
  on public.feedback_notifications for select
  to authenticated
  using (user_id = (select auth.uid()));

create policy "Users can mark their own notifications as read"
  on public.feedback_notifications for update
  to authenticated
  using (user_id = (select auth.uid()))
  with check (
    user_id = (select auth.uid())
    and is_read = true
  );

create table public.feedback_reply_history (
  id uuid primary key default gen_random_uuid(),
  feedback_id uuid not null
    references public.feedback_submissions(id) on delete cascade,
  replied_by uuid references auth.users(id) on delete set null,
  reply text not null,
  replied_at timestamptz not null,
  created_at timestamptz not null default now(),
  constraint feedback_reply_history_reply_check
    check (length(btrim(reply)) between 1 and 4000)
);

create index feedback_reply_history_feedback_replied_idx
  on public.feedback_reply_history (feedback_id, replied_at desc, id desc);

alter table public.feedback_reply_history enable row level security;

revoke all on table public.feedback_reply_history from public, anon, authenticated;
grant select on table public.feedback_reply_history to authenticated;

create policy "Users can view reply history for their own feedback"
  on public.feedback_reply_history for select
  to authenticated
  using (
    exists (
      select 1
      from public.feedback_submissions as f
      where f.id = feedback_reply_history.feedback_id
        and f.user_id = (select auth.uid())
    )
  );

create policy "Admins can view all feedback reply history"
  on public.feedback_reply_history for select
  to authenticated
  using ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'admin');

insert into public.feedback_reply_history (
  feedback_id,
  replied_by,
  reply,
  replied_at
)
select
  f.id,
  f.replied_by,
  f.admin_reply,
  f.replied_at
from public.feedback_submissions as f
where nullif(btrim(f.admin_reply), '') is not null
  and f.replied_at is not null;

create function public.record_feedback_admin_reply()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null
    or (auth.jwt() -> 'app_metadata' ->> 'role') is distinct from 'admin' then
    raise exception 'Administrator access is required'
      using errcode = '42501';
  end if;

  if nullif(btrim(new.admin_reply), '') is not null then
    insert into public.feedback_reply_history (
      feedback_id,
      replied_by,
      reply,
      replied_at
    )
    values (
      new.id,
      new.replied_by,
      new.admin_reply,
      new.replied_at
    );

    insert into public.feedback_notifications (
      user_id,
      title,
      message,
      feedback_id
    )
    values (
      new.user_id,
      'Admin replied to your feedback',
      new.admin_reply,
      new.id
    );
  end if;

  return new;
end;
$$;

revoke all on function public.record_feedback_admin_reply()
  from public, anon, authenticated;

create trigger feedback_submissions_record_admin_reply
after update of admin_reply on public.feedback_submissions
for each row
when (old.admin_reply is distinct from new.admin_reply)
execute function public.record_feedback_admin_reply();

create function public.unread_feedback_notification_count()
returns bigint
language sql
stable
security invoker
set search_path = ''
as $$
  select count(*)
  from public.feedback_notifications as n
  where n.user_id = (select auth.uid())
    and n.is_read = false;
$$;

revoke all on function public.unread_feedback_notification_count()
  from public, anon, authenticated;
grant execute on function public.unread_feedback_notification_count()
  to authenticated;
