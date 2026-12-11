-- Keep the role-check helpers out of the public API (fixes Supabase security advisor warnings)
create schema if not exists private;
grant usage on schema private to anon, authenticated;
alter function public.is_staff() set schema private;
alter function public.is_admin() set schema private;
alter function public.handle_new_user() set schema private;
revoke all on function private.handle_new_user() from public, anon, authenticated;
grant execute on function private.is_staff() to anon, authenticated;
grant execute on function private.is_admin() to anon, authenticated;
