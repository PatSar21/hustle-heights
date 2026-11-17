-- Hustle Heights server: accounts, cloud save, leaderboard, Hall of Kings, purchases.
-- Runs on Supabase (Postgres). Players sign in anonymously first (one account per install);
-- linking to Apple / Google sign-in comes later and keeps the same account id.
--
-- All tables have row level security on and no policies: clients cannot read or write tables
-- directly. Everything goes through the functions below (security definer), which check
-- auth.uid() and the rules of the game.

create table public.profiles (
  id          uuid primary key references auth.users (id) on delete cascade,
  created_at  timestamptz not null default now(),
  last_seen   timestamptz,
  nick        text,
  lb_on       boolean not null default false,
  hall_on     boolean not null default false,
  ring_code   text unique,
  kinged_at   timestamptz,
  flagged     boolean not null default false,
  flag_reason text
);
create unique index profiles_nick_ci on public.profiles (lower(nick)) where nick is not null;

create table public.saves (
  player    uuid primary key references public.profiles (id) on delete cascade,
  version   int not null,
  data      jsonb not null,
  saved_at  timestamptz not null default now()
);

create table public.board (
  player       uuid primary key references public.profiles (id) on delete cascade,
  max_floor    int not null default 1,
  boss_beaten  int not null default 0,
  prestige_pct int not null default 0,
  completion   numeric(5, 1) not null default 0,
  finish_days  int,
  paid         boolean not null default false,
  crew_id      text,
  outfit       text,
  updated_at   timestamptz not null default now()
);

create table public.purchases (
  transaction_id text primary key,
  player         uuid not null references public.profiles (id) on delete cascade,
  product        text not null,
  platform       text not null,
  created_at     timestamptz not null default now(),
  payload        jsonb
);

alter table public.profiles  enable row level security;
alter table public.saves     enable row level security;
alter table public.board     enable row level security;
alter table public.purchases enable row level security;

-- Minimum days from account start to have beaten N bosses (index N, 1-based), from the intel
-- each boss needs (src/game/formulas.ts intelNeed) and the daily intel cap of 216.
create or replace function public.min_days(beaten int) returns int
language sql immutable as $$
  select case when beaten < 1 then 0 else (array[0,0,0,0,0,0,0,0,1,3,5,8,12,16,20,24,28,32,36,40,44,48,52,56,61,66,72,77,83,88,94,100,105,111,116,122])[least(beaten, 36)] end
$$;

create or replace function public.me() returns uuid
language plpgsql stable as $$
begin
  if auth.uid() is null then raise exception 'not signed in' using errcode = '28000'; end if;
  return auth.uid();
end $$;

-- Start of a session: server time, when this player was last seen (for offline earnings,
-- boss pauses and the intel day), and the cloud save's time stamp.
create or replace function public.hello() returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := me(); p profiles; s_at timestamptz; s_v int;
begin
  insert into profiles (id) values (uid) on conflict (id) do nothing;
  select * into p from profiles where id = uid;
  select saved_at, version into s_at, s_v from saves where player = uid;
  update profiles set last_seen = now() where id = uid;
  return jsonb_build_object('now', now(), 'last_seen', p.last_seen, 'created_at', p.created_at,
    'save_at', s_at, 'save_version', s_v, 'nick', p.nick, 'lb_on', p.lb_on, 'hall_on', p.hall_on,
    'ring_code', p.ring_code);
end $$;

-- Stores the save game. p_base is the saved_at the client last saw; if the server has a newer
-- save (another device), nothing is written and the newer save comes back (conflict).
-- p_stats: { maxFloor, beaten, prestige, completion, paid, crew, outfit } for the leaderboard.
create or replace function public.push_save(p_version int, p_data jsonb, p_base timestamptz, p_stats jsonb, p_force boolean default false)
returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := me(); cur saves; p profiles; beaten int; days int; ok boolean; at timestamptz := now();
begin
  if octet_length(p_data::text) > 512 * 1024 then raise exception 'save too large' using errcode = '22023'; end if;
  insert into profiles (id) values (uid) on conflict (id) do nothing;
  select * into cur from saves where player = uid;
  if found and not p_force and (p_base is null or cur.saved_at > p_base) then
    return jsonb_build_object('ok', false, 'conflict', true, 'now', at, 'save_at', cur.saved_at, 'version', cur.version, 'data', cur.data);
  end if;
  insert into saves (player, version, data, saved_at) values (uid, p_version, p_data, at)
    on conflict (player) do update set version = excluded.version, data = excluded.data, saved_at = excluded.saved_at;
  update profiles set last_seen = at where id = uid returning * into p;

  -- Leaderboard values only if they fit the possible pace (README: Boss 36 not before ~day 128).
  beaten := greatest(0, least(36, coalesce((p_stats ->> 'beaten')::int, 0)));
  days := floor(extract(epoch from (at - p.created_at)) / 86400)::int;
  ok := min_days(beaten) <= days + 1;
  if not ok and not p.flagged then
    update profiles set flagged = true, flag_reason = format('%s bosses after %s days', beaten, days) where id = uid;
  end if;
  if ok and not p.flagged then
    insert into board as b (player, max_floor, boss_beaten, prestige_pct, completion, finish_days, paid, crew_id, outfit, updated_at)
    values (uid,
      greatest(1, least(120, coalesce((p_stats ->> 'maxFloor')::int, 1))),
      beaten,
      greatest(0, coalesce((p_stats ->> 'prestige')::int, 0)),
      greatest(0, least(100, coalesce((p_stats ->> 'completion')::numeric, 0))),
      case when beaten >= 36 then days end,
      coalesce((p_stats ->> 'paid')::boolean, false),
      left(p_stats ->> 'crew', 16), left(p_stats ->> 'outfit', 16), at)
    on conflict (player) do update set
      max_floor = greatest(b.max_floor, excluded.max_floor),
      boss_beaten = greatest(b.boss_beaten, excluded.boss_beaten),
      prestige_pct = greatest(b.prestige_pct, excluded.prestige_pct),
      completion = greatest(b.completion, excluded.completion),
      finish_days = coalesce(b.finish_days, excluded.finish_days),
      paid = b.paid or excluded.paid,
      crew_id = excluded.crew_id, outfit = excluded.outfit, updated_at = at;
  end if;
  return jsonb_build_object('ok', true, 'now', at, 'save_at', at);
end $$;

create or replace function public.pull_save() returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := me(); cur saves;
begin
  select * into cur from saves where player = uid;
  if not found then return jsonb_build_object('now', now(), 'data', null); end if;
  return jsonb_build_object('now', now(), 'save_at', cur.saved_at, 'version', cur.version, 'data', cur.data);
end $$;

-- Join or leave the leaderboard with a nickname (3-16 letters, digits, _ . -).
create or replace function public.set_board(p_on boolean, p_nick text default null) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := me(); n text := nullif(trim(p_nick), '');
begin
  insert into profiles (id) values (uid) on conflict (id) do nothing;
  if p_on then
    if n is null then select nick into n from profiles where id = uid; end if;
    if n is null or n !~ '^[A-Za-z0-9_.-]{3,16}$' then return jsonb_build_object('ok', false, 'error', 'nick'); end if;
    if exists (select 1 from profiles where lower(nick) = lower(n) and id <> uid) then return jsonb_build_object('ok', false, 'error', 'taken'); end if;
    update profiles set lb_on = true, nick = n where id = uid;
  else
    update profiles set lb_on = false where id = uid;
  end if;
  return jsonb_build_object('ok', true, 'nick', n, 'lb_on', p_on);
end $$;

-- Top 100 of one board plus the caller's own rank. Kinds: finish (fewest days to Boss 36),
-- prestige, completion, floor.
create or replace function public.board_top(p_kind text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := me(); rows jsonb; mine jsonb;
begin
  if p_kind not in ('finish', 'prestige', 'completion', 'floor') then raise exception 'unknown board' using errcode = '22023'; end if;
  with r as (
    select pr.id, pr.nick, b.*, rank() over (order by
      case p_kind when 'finish' then b.finish_days end asc nulls last,
      case p_kind when 'prestige' then b.prestige_pct when 'completion' then b.completion when 'floor' then b.max_floor end desc nulls last) as rk
    from board b join profiles pr on pr.id = b.player
    where pr.lb_on and not pr.flagged and pr.nick is not null and (p_kind <> 'finish' or b.finish_days is not null)
  )
  select coalesce(jsonb_agg(jsonb_build_object('rank', rk, 'nick', nick, 'finish_days', finish_days, 'prestige', prestige_pct,
           'completion', completion, 'max_floor', max_floor, 'paid', paid, 'crew', crew_id, 'outfit', outfit) order by rk) filter (where rk <= 100), '[]'),
         (select jsonb_build_object('rank', rk) from r where id = uid)
    into rows, mine from r;
  return jsonb_build_object('rows', rows, 'me', mine);
end $$;

-- "RING" at the Finish Line: personal code HBR-XXXX-XXXX, only after The Kingpin (Boss 36)
-- on a save the server accepted. Same code every time for the same account.
create or replace function public.claim_ring() returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := me(); p profiles; beaten int; code text; a text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; i int;
begin
  select * into p from profiles where id = uid;
  if not found then return jsonb_build_object('ok', false, 'error', 'no account'); end if;
  if p.ring_code is not null then return jsonb_build_object('ok', true, 'code', p.ring_code); end if;
  select boss_beaten into beaten from board where player = uid;
  if p.flagged or coalesce(beaten, 0) < 36 then return jsonb_build_object('ok', false, 'error', 'not yet'); end if;
  loop
    code := 'HBR-';
    for i in 1..8 loop
      code := code || substr(a, 1 + floor(random() * 32)::int, 1);
      if i = 4 then code := code || '-'; end if;
    end loop;
    begin
      update profiles set ring_code = code, kinged_at = coalesce(kinged_at, now()) where id = uid;
      exit;
    exception when unique_violation then -- try another code
    end;
  end loop;
  return jsonb_build_object('ok', true, 'code', code);
end $$;

-- Hall of Kings: opt-in (off by default), only players who got the ring, nickname only.
create or replace function public.set_hall(p_on boolean) returns jsonb
language plpgsql security definer set search_path = public as $$
declare uid uuid := me();
begin
  update profiles set hall_on = p_on where id = uid;
  return jsonb_build_object('ok', true, 'hall_on', p_on);
end $$;

create or replace function public.hall_of_kings() returns jsonb
language sql security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('nick', nick, 'at', kinged_at) order by kinged_at), '[]')
  from profiles where hall_on and kinged_at is not null and nick is not null and not flagged
$$;

-- Delete my data: account, save, leaderboard and Hall of Kings entry, purchase records.
-- Deleted right away (the handoff asks for "within 30 days").
create or replace function public.delete_me() returns jsonb
language plpgsql security definer set search_path = public, auth as $$
declare uid uuid := me();
begin
  delete from profiles where id = uid;
  delete from auth.users where id = uid;
  return jsonb_build_object('ok', true);
end $$;

-- Only signed-in players may call the functions; nobody may touch the tables directly.
revoke all on all tables in schema public from anon, authenticated;
revoke all on all functions in schema public from public, anon;
grant execute on function public.hello(), public.push_save(int, jsonb, timestamptz, jsonb, boolean), public.pull_save(),
  public.set_board(boolean, text), public.board_top(text), public.claim_ring(), public.set_hall(boolean),
  public.hall_of_kings(), public.delete_me(), public.min_days(int) to authenticated;
