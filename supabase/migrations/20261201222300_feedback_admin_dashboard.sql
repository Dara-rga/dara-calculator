revoke update on table public.feedback_submissions from public, anon, authenticated;
grant update (status, admin_reply)
  on table public.feedback_submissions to authenticated;

create index feedback_submissions_created_idx
  on public.feedback_submissions (created_at desc);

create function public.set_feedback_reply_metadata()
returns trigger
language plpgsql
as $$
begin
  if new.admin_reply is distinct from old.admin_reply then
    if nullif(btrim(new.admin_reply), '') is null then
      new.replied_by := null;
      new.replied_at := null;
    else
      new.replied_by := auth.uid();
      new.replied_at := now();
    end if;
  end if;
  return new;
end;
$$;

revoke all on function public.set_feedback_reply_metadata()
  from public, anon, authenticated;

create trigger feedback_submissions_set_reply_metadata
before update of admin_reply on public.feedback_submissions
for each row
execute function public.set_feedback_reply_metadata();

create table public.feedback_admin_audit_log (
  id uuid primary key default gen_random_uuid(),
  feedback_id uuid references public.feedback_submissions(id) on delete set null,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null
    check (action in ('status_changed', 'reply_changed', 'status_and_reply_changed')),
  status_before text,
  status_after text,
  reply_changed boolean not null default false,
  created_at timestamptz not null default now()
);

create index feedback_admin_audit_log_created_idx
  on public.feedback_admin_audit_log (created_at desc);

create index feedback_admin_audit_log_feedback_created_idx
  on public.feedback_admin_audit_log (feedback_id, created_at desc);

alter table public.feedback_admin_audit_log enable row level security;

revoke all on table public.feedback_admin_audit_log from public, anon, authenticated;
grant select on table public.feedback_admin_audit_log to authenticated;

create policy "Admins can view feedback audit history"
  on public.feedback_admin_audit_log for select
  to authenticated
  using ((select auth.jwt()) -> 'app_metadata' ->> 'role' = 'admin');

create function public.audit_feedback_admin_update()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  audit_action text;
  reply_was_changed boolean;
begin
  if auth.uid() is null
    or (auth.jwt() -> 'app_metadata' ->> 'role') is distinct from 'admin' then
    return new;
  end if;

  reply_was_changed := old.admin_reply is distinct from new.admin_reply;
  if old.status is distinct from new.status and reply_was_changed then
    audit_action := 'status_and_reply_changed';
  elsif old.status is distinct from new.status then
    audit_action := 'status_changed';
  else
    audit_action := 'reply_changed';
  end if;

  insert into public.feedback_admin_audit_log (
    feedback_id,
    actor_id,
    action,
    status_before,
    status_after,
    reply_changed
  )
  values (
    new.id,
    auth.uid(),
    audit_action,
    old.status,
    new.status,
    reply_was_changed
  );

  return new;
end;
$$;

revoke all on function public.audit_feedback_admin_update()
  from public, anon, authenticated;

create trigger feedback_submissions_admin_audit
after update of status, admin_reply on public.feedback_submissions
for each row
when (
  old.status is distinct from new.status
  or old.admin_reply is distinct from new.admin_reply
)
execute function public.audit_feedback_admin_update();

create function public.admin_feedback_overview()
returns table (
  total_feedback bigint,
  pending_count bigint,
  reviewing_count bigint,
  resolved_count bigint,
  rejected_count bigint,
  urgent_count bigint
)
language plpgsql
stable
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null
    or (auth.jwt() -> 'app_metadata' ->> 'role') is distinct from 'admin' then
    raise exception 'Administrator access is required'
      using errcode = '42501';
  end if;

  return query
  select
    count(*),
    count(*) filter (where f.status = 'pending'),
    count(*) filter (where f.status = 'reviewing'),
    count(*) filter (where f.status = 'resolved'),
    count(*) filter (where f.status = 'rejected'),
    count(*) filter (where f.priority = 'Urgent')
  from public.feedback_submissions as f;
end;
$$;

revoke all on function public.admin_feedback_overview()
  from public, anon, authenticated;
grant execute on function public.admin_feedback_overview() to authenticated;

create function public.admin_feedback_page(
  p_search text default '',
  p_category text default null,
  p_priority text default null,
  p_status text default null,
  p_sort text default 'newest',
  p_page integer default 1,
  p_page_size integer default 20
)
returns table (
  id uuid,
  submitter_email text,
  subject text,
  category text,
  message text,
  priority text,
  status text,
  admin_reply text,
  replied_at timestamptz,
  created_at timestamptz,
  updated_at timestamptz,
  attachment_path text,
  total_count bigint
)
language plpgsql
stable
security definer
set search_path = ''
as $$
declare
  selected_page integer := coalesce(p_page, 1);
  selected_page_size integer := coalesce(p_page_size, 20);
  selected_sort text := coalesce(p_sort, 'newest');
  search_text text := btrim(coalesce(p_search, ''));
begin
  if auth.uid() is null
    or (auth.jwt() -> 'app_metadata' ->> 'role') is distinct from 'admin' then
    raise exception 'Administrator access is required'
      using errcode = '42501';
  end if;

  if selected_page < 1 or selected_page > 100000
    or selected_page_size < 1 or selected_page_size > 100
    or selected_sort not in ('newest', 'oldest')
    or length(search_text) > 200
    or (p_category is not null and p_category not in ('Bug Report', 'Suggestion', 'Improvement', 'Other'))
    or (p_priority is not null and p_priority not in ('Low', 'Medium', 'High', 'Urgent'))
    or (p_status is not null and p_status not in ('pending', 'reviewing', 'resolved', 'rejected')) then
    raise exception 'Invalid feedback dashboard filters'
      using errcode = '22023';
  end if;

  return query
  select
    f.id,
    u.email::text,
    f.subject,
    f.category,
    f.message,
    f.priority,
    f.status,
    f.admin_reply,
    f.replied_at,
    f.created_at,
    f.updated_at,
    f.attachment_path,
    count(*) over ()
  from public.feedback_submissions as f
  left join auth.users as u on u.id = f.user_id
  where
    (search_text = ''
      or f.subject ilike '%' || search_text || '%'
      or f.message ilike '%' || search_text || '%')
    and (p_category is null or f.category = p_category)
    and (p_priority is null or f.priority = p_priority)
    and (p_status is null or f.status = p_status)
  order by
    case when selected_sort = 'oldest' then f.created_at end asc,
    case when selected_sort = 'newest' then f.created_at end desc,
    f.id desc
  limit selected_page_size
  offset (selected_page::bigint - 1) * selected_page_size;
end;
$$;

revoke all on function public.admin_feedback_page(text, text, text, text, text, integer, integer)
  from public, anon, authenticated;
grant execute on function public.admin_feedback_page(text, text, text, text, text, integer, integer)
  to authenticated;
