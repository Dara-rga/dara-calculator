alter table public.feedback_submissions
  alter column user_id set default auth.uid(),
  add column attachment_path text,
  add constraint feedback_submissions_attachment_path_check
    check (
      attachment_path is null
      or attachment_path like user_id::text || '/' || id::text || '/%'
    );

revoke insert (user_id, subject, category, message, priority)
  on table public.feedback_submissions from authenticated;
grant insert (id, subject, category, message, priority, attachment_path)
  on table public.feedback_submissions to authenticated;

insert into storage.buckets (
  id,
  name,
  public,
  file_size_limit,
  allowed_mime_types
)
values (
  'feedback-attachments',
  'feedback-attachments',
  false,
  5242880,
  array['image/png', 'image/jpeg', 'image/webp']
);

create policy "Users can upload their own feedback attachments"
  on storage.objects for insert
  to authenticated
  with check (
    bucket_id = 'feedback-attachments'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "Users can view their own feedback attachments"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'feedback-attachments'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "Admins can view all feedback attachments"
  on storage.objects for select
  to authenticated
  using (
    bucket_id = 'feedback-attachments'
    and (select auth.jwt()) -> 'app_metadata' ->> 'role' = 'admin'
  );

create policy "Users can remove their own feedback attachments"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'feedback-attachments'
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );

create policy "Admins can remove feedback attachments"
  on storage.objects for delete
  to authenticated
  using (
    bucket_id = 'feedback-attachments'
    and (select auth.jwt()) -> 'app_metadata' ->> 'role' = 'admin'
  );
