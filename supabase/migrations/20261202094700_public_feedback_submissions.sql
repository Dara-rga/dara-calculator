alter table public.feedback_submissions
  alter column user_id drop not null,
  add column submitter_name text;

update public.feedback_submissions as f
set submitter_name = coalesce(nullif(btrim(u.email), ''), 'User')
from auth.users as u
where u.id = f.user_id;

update public.feedback_submissions
set submitter_name = 'User'
where submitter_name is null;

alter table public.feedback_submissions
  alter column submitter_name set default 'Visitor',
  alter column submitter_name set not null,
  add constraint feedback_submissions_submitter_name_check
    check (length(btrim(submitter_name)) between 1 and 100);

alter table public.feedback_submissions
  drop constraint feedback_submissions_attachment_path_check,
  add constraint feedback_submissions_attachment_path_check
    check (
      attachment_path is null
      or (
        user_id is not null
        and attachment_path like user_id::text || '/' || id::text || '/%'
      )
      or (
        user_id is null
        and attachment_path like 'guest/' || id::text || '/%'
      )
    );

revoke insert (id, subject, category, message, priority, attachment_path)
  on table public.feedback_submissions from authenticated;
grant insert (id, submitter_name, subject, category, message, priority, attachment_path)
  on table public.feedback_submissions to authenticated;
grant insert on table public.feedback_submissions to service_role;

drop function public.admin_feedback_page(text, text, text, text, text, integer, integer);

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
  submitter_name text,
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
    f.submitter_name,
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
      or f.submitter_name ilike '%' || search_text || '%'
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

create or replace function public.record_feedback_admin_reply()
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

    if new.user_id is not null then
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
  end if;

  return new;
end;
$$;
