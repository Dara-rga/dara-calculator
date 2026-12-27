delete from public.login_requests
where not exists (
  select 1
  from auth.users
  where auth.users.id = login_requests.user_id
);
