-- 업데이트 1: 광장 동기화
-- 내 마을이 등록된 광장과 내가 다녀간 광장을, 어느 기기에서든 주인으로 들어가면 홈에 보여줘요.
-- Supabase > SQL Editor 에 전체를 붙여넣고 Run 을 한 번 누르면 됩니다. 기존 데이터는 바뀌지 않아요.

create table if not exists public.village_plazas (
  village_id uuid not null references public.villages(id) on delete cascade,
  plaza_id uuid not null references public.plazas(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (village_id, plaza_id)
);
alter table public.village_plazas enable row level security;
revoke all on public.village_plazas from anon, authenticated;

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

grant execute on function public.remember_plaza(text, text, text) to anon, authenticated;
