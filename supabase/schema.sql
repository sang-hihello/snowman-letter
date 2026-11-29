-- 눈사람 마을: Supabase 설정 스크립트
-- Supabase 대시보드 > SQL Editor 에 전체를 붙여넣고 Run 을 한 번 누르면 됩니다.
-- 테이블은 외부에서 직접 읽고 쓸 수 없고, 아래 함수로만 접근합니다.
-- 편지 내용(msg)은 비밀번호가 맞을 때만 owner_get 함수가 내려줍니다.

create extension if not exists pgcrypto with schema extensions;

create table if not exists public.villages (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  nickname text not null check (char_length(nickname) between 1 and 8),
  pin_hash text not null,
  fail_count int not null default 0,
  locked_until timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.snowmen (
  id uuid primary key default gen_random_uuid(),
  village_id uuid not null references public.villages(id) on delete cascade,
  design jsonb not null,
  nick text not null check (char_length(nick) between 1 and 8),
  msg text not null check (char_length(msg) between 1 and 1000),
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists snowmen_village_idx on public.snowmen (village_id, created_at);

create table if not exists public.plazas (
  id uuid primary key default gen_random_uuid(),
  code text unique not null,
  name text not null check (char_length(name) between 1 and 12),
  created_at timestamptz not null default now()
);

create table if not exists public.plaza_villages (
  plaza_id uuid not null references public.plazas(id) on delete cascade,
  village_id uuid not null references public.villages(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (plaza_id, village_id)
);

create table if not exists public.village_plazas (
  village_id uuid not null references public.villages(id) on delete cascade,
  plaza_id uuid not null references public.plazas(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (village_id, plaza_id)
);

-- 테이블 직접 접근 차단 (정책이 없으므로 anon 은 아무것도 못 함)
alter table public.villages enable row level security;
alter table public.snowmen enable row level security;
alter table public.plazas enable row level security;
alter table public.plaza_villages enable row level security;
alter table public.village_plazas enable row level security;
revoke all on public.villages, public.snowmen, public.plazas, public.plaza_villages, public.village_plazas from anon, authenticated;

-- ---------- 내부 도우미 ----------
create or replace function public._new_code() returns text
language sql volatile as $$ select substr(replace(gen_random_uuid()::text, '-', ''), 1, 8) $$;

-- 비밀번호 확인. 5번 틀리면 5분 잠금. 결과: v_id(성공 시), v_err(실패 사유)
create or replace function public._check_owner(p_code text, p_pin text, out v_id uuid, out v_err text)
language plpgsql security definer set search_path = public, extensions as $$
declare r public.villages%rowtype;
begin
  select * into r from public.villages where code = p_code;
  if not found then v_err := 'NOT_FOUND'; return; end if;
  if r.locked_until is not null and r.locked_until > now() then v_err := 'LOCKED'; return; end if;
  if p_pin is null or r.pin_hash <> crypt(p_pin, r.pin_hash) then
    update public.villages
       set fail_count = case when fail_count + 1 >= 5 then 0 else fail_count + 1 end,
           locked_until = case when fail_count + 1 >= 5 then now() + interval '5 minutes' else null end
     where id = r.id;
    v_err := 'WRONG_PIN'; return;
  end if;
  if r.fail_count <> 0 or r.locked_until is not null then
    update public.villages set fail_count = 0, locked_until = null where id = r.id;
  end if;
  v_id := r.id;
end $$;

-- ---------- 마을 ----------
create or replace function public.create_village(p_nickname text, p_pin text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare v_code text; v_nick text := btrim(coalesce(p_nickname, ''));
begin
  if char_length(v_nick) not between 1 and 8 or coalesce(p_pin, '') !~ '^[0-9]{4}$' then
    return jsonb_build_object('ok', false, 'error', 'INVALID');
  end if;
  loop
    v_code := public._new_code();
    begin
      insert into public.villages (code, nickname, pin_hash) values (v_code, v_nick, crypt(p_pin, gen_salt('bf')));
      exit;
    exception when unique_violation then null;
    end;
  end loop;
  return jsonb_build_object('ok', true, 'code', v_code, 'nickname', v_nick);
end $$;

-- 방문자용: 편지 내용 없이 눈사람 겉모습과 닉네임만
create or replace function public.get_village(p_code text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare r public.villages%rowtype;
begin
  select * into r from public.villages where code = p_code;
  if not found then return jsonb_build_object('ok', false, 'error', 'NOT_FOUND'); end if;
  return jsonb_build_object('ok', true, 'code', r.code, 'nickname', r.nickname, 'snowmen',
    coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'design', s.design, 'nick', s.nick) order by s.created_at)
                from public.snowmen s where s.village_id = r.id), '[]'::jsonb));
end $$;

create or replace function public.add_snowman(p_code text, p_design jsonb, p_nick text, p_msg text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare v_id uuid; v_nick text := btrim(coalesce(p_nick, '')); v_msg text := btrim(coalesce(p_msg, ''));
begin
  select id into v_id from public.villages where code = p_code;
  if v_id is null then return jsonb_build_object('ok', false, 'error', 'NOT_FOUND'); end if;
  if char_length(v_nick) not between 1 and 8 or char_length(v_msg) not between 1 and 1000
     or p_design is null or jsonb_typeof(p_design) <> 'object' or octet_length(p_design::text) > 400 then
    return jsonb_build_object('ok', false, 'error', 'INVALID');
  end if;
  if (select count(*) from public.snowmen where village_id = v_id) >= 500 then
    return jsonb_build_object('ok', false, 'error', 'FULL');
  end if;
  insert into public.snowmen (village_id, design, nick, msg) values (v_id, p_design, v_nick, v_msg);
  return jsonb_build_object('ok', true);
end $$;

-- 주인용: 비밀번호가 맞으면 편지 내용까지
create or replace function public.owner_get(p_code text, p_pin text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare v_id uuid; v_err text; v_nick text;
begin
  select c.v_id, c.v_err into v_id, v_err from public._check_owner(p_code, p_pin) c;
  if v_id is null then return jsonb_build_object('ok', false, 'error', v_err); end if;
  select nickname into v_nick from public.villages where id = v_id;
  return jsonb_build_object('ok', true, 'code', p_code, 'nickname', v_nick,
    'snowmen', coalesce((select jsonb_agg(jsonb_build_object('id', s.id, 'design', s.design, 'nick', s.nick, 'msg', s.msg, 'read', s.is_read) order by s.created_at)
                from public.snowmen s where s.village_id = v_id), '[]'::jsonb),
    'plazas', coalesce((select jsonb_agg(jsonb_build_object('code', p.code, 'name', p.name,
                       'count', (select count(*) from public.plaza_villages x where x.plaza_id = p.id)) order by p.created_at)
                from public.plazas p
               where p.id in (select pv.plaza_id from public.plaza_villages pv where pv.village_id = v_id
                              union
                              select vp.plaza_id from public.village_plazas vp where vp.village_id = v_id)), '[]'::jsonb));
end $$;

-- 내가 다녀간 광장을 내 마을에 기억 (다른 기기에서도 홈에 보이도록)
create or replace function public.remember_plaza(p_village text, p_pin text, p_plaza text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare v_pid uuid; v_id uuid; v_err text;
begin
  select id into v_pid from public.plazas where code = p_plaza;
  if v_pid is null then return jsonb_build_object('ok', false, 'error', 'NOT_FOUND'); end if;
  select c.v_id, c.v_err into v_id, v_err from public._check_owner(p_village, p_pin) c;
  if v_id is null then return jsonb_build_object('ok', false, 'error', v_err); end if;
  if (select count(*) from public.village_plazas where village_id = v_id) >= 100 then
    return jsonb_build_object('ok', false, 'error', 'FULL');
  end if;
  insert into public.village_plazas (village_id, plaza_id) values (v_id, v_pid) on conflict do nothing;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.mark_read(p_code text, p_pin text, p_id uuid) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare v_id uuid; v_err text;
begin
  select c.v_id, c.v_err into v_id, v_err from public._check_owner(p_code, p_pin) c;
  if v_id is null then return jsonb_build_object('ok', false, 'error', v_err); end if;
  update public.snowmen set is_read = true where id = p_id and village_id = v_id;
  return jsonb_build_object('ok', true);
end $$;

-- ---------- 그룹 광장 ----------
create or replace function public.create_plaza(p_name text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare v_code text; v_name text := btrim(coalesce(p_name, ''));
begin
  if char_length(v_name) not between 1 and 12 then return jsonb_build_object('ok', false, 'error', 'INVALID'); end if;
  loop
    v_code := public._new_code();
    begin
      insert into public.plazas (code, name) values (v_code, v_name);
      exit;
    exception when unique_violation then null;
    end;
  end loop;
  return jsonb_build_object('ok', true, 'code', v_code, 'name', v_name);
end $$;

create or replace function public.get_plaza(p_code text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare r public.plazas%rowtype;
begin
  select * into r from public.plazas where code = p_code;
  if not found then return jsonb_build_object('ok', false, 'error', 'NOT_FOUND'); end if;
  return jsonb_build_object('ok', true, 'code', r.code, 'name', r.name, 'villages',
    coalesce((select jsonb_agg(jsonb_build_object('code', v.code, 'nickname', v.nickname,
                       'count', (select count(*) from public.snowmen s where s.village_id = v.id)) order by pv.created_at)
                from public.plaza_villages pv join public.villages v on v.id = pv.village_id
               where pv.plaza_id = r.id), '[]'::jsonb));
end $$;

create or replace function public.plaza_register(p_plaza text, p_village text, p_pin text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare v_pid uuid; v_id uuid; v_err text;
begin
  select id into v_pid from public.plazas where code = p_plaza;
  if v_pid is null then return jsonb_build_object('ok', false, 'error', 'NOT_FOUND'); end if;
  select c.v_id, c.v_err into v_id, v_err from public._check_owner(p_village, p_pin) c;
  if v_id is null then return jsonb_build_object('ok', false, 'error', v_err); end if;
  if (select count(*) from public.plaza_villages where plaza_id = v_pid) >= 300 then
    return jsonb_build_object('ok', false, 'error', 'FULL');
  end if;
  insert into public.plaza_villages (plaza_id, village_id) values (v_pid, v_id) on conflict do nothing;
  return jsonb_build_object('ok', true);
end $$;

create or replace function public.plaza_unregister(p_plaza text, p_village text, p_pin text) returns jsonb
language plpgsql security definer set search_path = public, extensions as $$
declare v_pid uuid; v_id uuid; v_err text;
begin
  select id into v_pid from public.plazas where code = p_plaza;
  if v_pid is null then return jsonb_build_object('ok', false, 'error', 'NOT_FOUND'); end if;
  select c.v_id, c.v_err into v_id, v_err from public._check_owner(p_village, p_pin) c;
  if v_id is null then return jsonb_build_object('ok', false, 'error', v_err); end if;
  delete from public.plaza_villages where plaza_id = v_pid and village_id = v_id;
  return jsonb_build_object('ok', true);
end $$;

-- ---------- 권한 ----------
grant usage on schema public to anon, authenticated;
revoke execute on function public._new_code() from public, anon, authenticated;
revoke execute on function public._check_owner(text, text) from public, anon, authenticated;
grant execute on function
  public.create_village(text, text), public.get_village(text), public.add_snowman(text, jsonb, text, text),
  public.owner_get(text, text), public.mark_read(text, text, uuid),
  public.create_plaza(text), public.get_plaza(text),
  public.plaza_register(text, text, text), public.plaza_unregister(text, text, text),
  public.remember_plaza(text, text, text)
to anon, authenticated;
