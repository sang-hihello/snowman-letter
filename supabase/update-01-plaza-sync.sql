-- 업데이트 1: 주인 확인 시 내 마을이 등록된 광장 목록도 함께 내려줘요 (기기 간 광장 동기화)
-- Supabase > SQL Editor 에 붙여넣고 Run 을 한 번 누르면 됩니다. 기존 데이터는 바뀌지 않아요.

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
                       'count', (select count(*) from public.plaza_villages x where x.plaza_id = p.id)) order by pv.created_at)
                from public.plaza_villages pv join public.plazas p on p.id = pv.plaza_id
               where pv.village_id = v_id), '[]'::jsonb));
end $$;
