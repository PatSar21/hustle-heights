-- Behaviour tests for the server functions. Run with supabase/tests/run.sh.
\set ON_ERROR_STOP 1
insert into auth.users values ('00000000-0000-0000-0000-00000000000a'), ('00000000-0000-0000-0000-00000000000b'), ('00000000-0000-0000-0000-00000000000c');

create function pg_temp.check(ok boolean, what text) returns void language plpgsql as $$
begin if not ok then raise exception 'FAILED: %', what; end if; raise notice 'ok: %', what; end $$;

set role authenticated;
-- tables are closed to players
do $$ begin perform 1 from public.saves; raise exception 'FAILED: table readable'; exception when insufficient_privilege then raise notice 'ok: tables closed'; end $$;
-- not signed in
do $$ begin perform public.hello(); raise exception 'FAILED: hello without user'; exception when sqlstate '28000' then raise notice 'ok: needs sign-in'; end $$;

set test.uid = '00000000-0000-0000-0000-00000000000a';
select pg_temp.check((public.hello() ->> 'last_seen') is null, 'first hello has no last_seen');
select pg_temp.check((public.hello() ->> 'last_seen') is not null, 'second hello has last_seen');
select pg_temp.check((public.push_save(1, '{"floor":3}', null, '{"maxFloor":3,"beaten":0}') ->> 'ok')::boolean, 'first save');
select pg_temp.check((public.pull_save() -> 'data' ->> 'floor') = '3', 'pull returns save');
-- stale base: conflict, nothing written
select pg_temp.check((public.push_save(1, '{"floor":1}', '2000-01-01', '{}') ->> 'conflict')::boolean, 'older base gives conflict');
select pg_temp.check((public.pull_save() -> 'data' ->> 'floor') = '3', 'conflict did not overwrite');
select pg_temp.check((public.push_save(1, '{"floor":1}', '2000-01-01', '{}', true) ->> 'ok')::boolean, 'force overwrites');
select pg_temp.check((public.push_save(1, '{"floor":4}', now() + interval '1 s', '{"maxFloor":4,"beaten":2,"prestige":30,"completion":5.5}') ->> 'ok')::boolean, 'save with current base');

-- leaderboard: join with a valid nickname only
select pg_temp.check((public.set_board(true, 'x') ->> 'error') = 'nick', 'short nick refused');
select pg_temp.check((public.set_board(true, 'Dock_Rat') ->> 'ok')::boolean, 'join board');
select pg_temp.check(jsonb_array_length(public.board_top('floor') -> 'rows') = 1, 'board has me');
select pg_temp.check((public.board_top('floor') -> 'me' ->> 'rank') = '1', 'my rank');
select pg_temp.check(jsonb_array_length(public.board_top('finish') -> 'rows') = 0, 'finish board empty before Boss 36');
select pg_temp.check((public.claim_ring() ->> 'ok')::boolean = false, 'no ring before Boss 36');

-- player b: same nick taken, implausible pace gets flagged and stays off the board
set test.uid = '00000000-0000-0000-0000-00000000000b';
select public.hello();
select pg_temp.check((public.set_board(true, 'dock_rat') ->> 'error') = 'taken', 'nick taken (any case)');
select pg_temp.check((public.set_board(true, 'Cheater') ->> 'ok')::boolean, 'b joins');
select public.push_save(1, '{}', now() + interval '1 s', '{"maxFloor":120,"beaten":36,"completion":100}');
reset role;
select pg_temp.check(flagged, 'Boss 36 on day 0 is flagged') from public.profiles where id = '00000000-0000-0000-0000-00000000000b';
set role authenticated;
select pg_temp.check(jsonb_array_length(public.board_top('floor') -> 'rows') = 1, 'flagged player not on board');
select pg_temp.check((public.claim_ring() ->> 'ok')::boolean = false, 'flagged player gets no ring');

-- player c: account 130 days old, finishes the game
reset role;
insert into public.profiles (id, created_at) values ('00000000-0000-0000-0000-00000000000c', now() - interval '130 days');
set role authenticated;
set test.uid = '00000000-0000-0000-0000-00000000000c';
select public.push_save(1, '{}', now() + interval '1 s', '{"maxFloor":120,"beaten":36,"completion":97.5,"prestige":900,"paid":true}');
select pg_temp.check((public.claim_ring() ->> 'code') ~ '^HBR-[A-Z2-9]{4}-[A-Z2-9]{4}$', 'ring code format');
select pg_temp.check((public.claim_ring() ->> 'code') = (public.claim_ring() ->> 'code'), 'ring code stays the same');
select pg_temp.check(jsonb_array_length(public.hall_of_kings()) = 0, 'hall is opt-in');
select public.set_hall(true); select public.set_board(true, 'KingC');
select pg_temp.check(jsonb_array_length(public.hall_of_kings()) = 1, 'hall after opt-in');
select pg_temp.check((public.board_top('finish') -> 'rows' -> 0 ->> 'finish_days') = '130', 'finish days');
select pg_temp.check((public.board_top('prestige') -> 'rows' -> 0 ->> 'nick') = 'KingC', 'prestige order');

-- delete my data
select public.delete_me();
reset role;
select pg_temp.check(not exists (select 1 from auth.users where id = '00000000-0000-0000-0000-00000000000c'), 'account deleted');
select pg_temp.check(not exists (select 1 from public.board where player = '00000000-0000-0000-0000-00000000000c'), 'board entry deleted');
select pg_temp.check(not exists (select 1 from public.saves where player = '00000000-0000-0000-0000-00000000000c'), 'save deleted');
select pg_temp.check(public.min_days(36) = 122 and public.min_days(8) = 0 and public.min_days(9) = 1, 'min days table');
\echo ALL SERVER TESTS PASSED
