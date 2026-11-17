-- Fixed search_path for the two helper functions (Supabase security advisor), and me() is only
-- used inside the other functions.
alter function public.me() set search_path = '';
alter function public.min_days(int) set search_path = '';
revoke execute on function public.me() from authenticated;
