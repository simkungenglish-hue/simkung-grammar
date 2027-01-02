-- 23단계: 심쿵채점. 사진으로 내는 숙제 → 채점 → 오답 다시 풀기 → 확정.
-- AI채점은 앱용 AI 요금을 쓰지 않아요. 원장님이 누르면 부탁(ai='wait')만 남고, 클로드에게 말하면 PC의 클로드가 가져가 채점해요.
-- 새 표 3개·함수·비공개 사진 보관함을 만들고, 리포트로 보내는 함수 2개에 사진 숙제를 더해요. 여러 번 실행해도 안전해요.
-- push-notify 를 먼저 새 것으로 바꾼 뒤에 실행해요 (옛 것은 student_id 를 몰라서 아이 알림이 원장님 기기로 가요).
create table if not exists public.paper_hw (
  id uuid primary key default gen_random_uuid(),
  title text not null check (length(title) between 1 and 80),
  pass int not null default 80 check (pass between 0 and 100),
  created_at timestamptz not null default now()
);
create table if not exists public.paper_subs (
  id uuid primary key default gen_random_uuid(),
  hw_id uuid not null references public.paper_hw(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'open' check (status in ('open', 'sent', 'redo', 'resent', 'done')),   -- 안 냄 · 냈음 · 오답 보냄 · 다시 풀어 냄 · 확정
  photos jsonb not null default '[]',                   -- [{p: 보관함 경로, w, h}]
  items jsonb not null default '[]',                    -- 문항별 채점 [{ph 사진, no 번호, v ok·no·check, w 이유, c 아이에게 보일 말, x, y}]
  pct int,
  again text not null default '',                       -- 다시 내 달라는 말
  sent_at timestamptz,
  photos2 jsonb not null default '[]',                  -- 오답만 다시 푼 사진과 채점
  items2 jsonb not null default '[]',
  sent2_at timestamptz,
  ai text not null default '' check (ai in ('', 'wait', 'busy', 'done', 'fail')),   -- AI채점: 부탁함 · 채점 중 · 끝 · 못 읽음
  ai_at timestamptz,
  ai_key uuid,                                          -- 사진을 잠깐 꺼내는 일회용 열쇠
  sim uuid,                                             -- 비슷한 문제로 낸 시험
  done_at timestamptz,
  created_at timestamptz not null default now(),
  unique (hw_id, student_id)
);
create index if not exists paper_subs_stu_idx on public.paper_subs (student_id);
alter table public.paper_hw enable row level security;
alter table public.paper_subs enable row level security;
drop policy if exists p_phw_t on public.paper_hw;
create policy p_phw_t on public.paper_hw for all using (public.is_teacher()) with check (public.is_teacher());
drop policy if exists p_psub_t on public.paper_subs;
create policy p_psub_t on public.paper_subs for all using (public.is_teacher()) with check (public.is_teacher());
revoke all on public.paper_hw, public.paper_subs from anon;
grant select, insert, update, delete on public.paper_hw, public.paper_subs to authenticated;

-- 틀린 번호 목록
create or replace function public.paper_nos(p jsonb) returns jsonb language sql immutable set search_path = public as $$
  select coalesce(jsonb_agg(coalesce(nullif(x->>'no', ''), n::text) order by n), '[]') from jsonb_array_elements(p) with ordinality t(x, n) where x->>'v' = 'no'
$$;
/* 아이에게: 다시 푸는 동안에는 번호만, 점수와 정답은 확정한 뒤에만 */
create or replace function public.paper_list() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', s.id, 'title', h.title, 'pass', h.pass, 'again', s.again, 'sent_at', s.sent_at, 'done_at', s.done_at, 'status', s.status,
    'nos', case when s.status in ('redo', 'resent') then public.paper_nos(s.items) else '[]' end)
    || case when s.status = 'done' then jsonb_build_object('pct', s.pct, 'photos', s.photos, 'photos2', s.photos2, 'items2', s.items2,
      'items', (select coalesce(jsonb_agg(x - 't' - 'a' order by n), '[]') from jsonb_array_elements(s.items) with ordinality t(x, n))) else '{}' end order by s.created_at desc), '[]')
  from paper_subs s join paper_hw h on h.id = s.hw_id where s.student_id = auth.uid()
$$;
/* 숙제가 들어오면 원장님 기기로 알려요. 알림이 안 돼도 숙제는 그대로 들어가요 */
create or replace function public.paper_tell(p_sub uuid) returns void language plpgsql security definer set search_path = public as $$
declare s record;
begin
  select p.name, h.title, x.status into s from paper_subs x join paper_hw h on h.id = x.hw_id join profiles p on p.id = x.student_id where x.id = p_sub;
  perform public._push_call(jsonb_build_object('action', 'send', 'tag', 'paper-' || p_sub, 'url', './?open=paper',
    'title', case s.status when 'resent' then '다시 푼 숙제가 들어왔어요' else '사진 숙제가 들어왔어요' end, 'body', s.name || ' · ' || s.title));
exception when others then null;
end $$;
revoke all on function public.paper_tell(uuid) from public, anon, authenticated;
create or replace function public.paper_send(p_sub uuid, p_photos jsonb) returns boolean language plpgsql security definer set search_path = public as $$
declare ph jsonb;
begin
  if jsonb_typeof(p_photos) is distinct from 'array' or jsonb_array_length(p_photos) not between 1 and 4 then raise exception 'bad_photos'; end if;
  if exists (select 1 from jsonb_array_elements(p_photos) x where coalesce(x->>'p', '') not like auth.uid()::text || '/%' or x->>'p' like '%..%'
    or coalesce(x->>'w', '') !~ '^[1-9][0-9]{1,3}$' or coalesce(x->>'h', '') !~ '^[1-9][0-9]{1,3}$') then raise exception 'bad_photos'; end if;
  select jsonb_agg(jsonb_build_object('p', x->>'p', 'w', (x->>'w')::int, 'h', (x->>'h')::int) order by n) into ph from jsonb_array_elements(p_photos) with ordinality t(x, n);
  update paper_subs set photos = ph, items = '[]', pct = null, again = '', ai = '', ai_key = null, status = 'sent', sent_at = now() where id = p_sub and student_id = auth.uid() and status = 'open';
  if found then perform public.paper_tell(p_sub); return true; end if;
  update paper_subs set photos2 = ph, items2 = '[]', again = '', status = 'resent', sent2_at = now() where id = p_sub and student_id = auth.uid() and status = 'redo';
  if not found then raise exception 'not_open'; end if;
  perform public.paper_tell(p_sub);
  return true;
end $$;
revoke all on function public.paper_list(), public.paper_send(uuid, jsonb) from public, anon;
grant execute on function public.paper_list(), public.paper_send(uuid, jsonb) to authenticated;

-- 비공개 사진 보관함: 아이는 자기 사진만, 원장님은 모두
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('paper', 'paper', false, 5242880, array['image/jpeg']) on conflict (id) do nothing;
drop policy if exists paper_obj_stu_ins on storage.objects;
create policy paper_obj_stu_ins on storage.objects for insert to authenticated with check (bucket_id = 'paper' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists paper_obj_stu_sel on storage.objects;
create policy paper_obj_stu_sel on storage.objects for select to authenticated using (bucket_id = 'paper' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists paper_obj_teacher on storage.objects;
create policy paper_obj_teacher on storage.objects for all to authenticated using (bucket_id = 'paper' and public.is_teacher()) with check (bucket_id = 'paper' and public.is_teacher());

-- AI채점 잇기: 원장님 PC의 클로드만 데이터베이스 관리 권한으로 불러요. 앱에서는 부를 수 없어요. 학생 이름은 넘기지 않아요.
create or replace function public.paper_ai_take() returns jsonb language plpgsql security definer set search_path = public as $$
declare r jsonb;
begin
  with c as (select id from paper_subs where status = 'sent' and (ai = 'wait' or (ai = 'busy' and ai_at < now() - interval '30 minutes')) order by ai_at limit 5 for update skip locked),
    u as (update paper_subs s set ai = 'busy', ai_at = now(), ai_key = gen_random_uuid() from c where s.id = c.id returning s.id, s.hw_id, s.ai_key, s.photos)
  select coalesce(jsonb_agg(jsonb_build_object('id', u.id, 'key', u.ai_key, 'title', h.title,
    'photos', (select jsonb_agg(jsonb_build_object('n', n - 1, 'w', x->'w', 'h', x->'h') order by n) from jsonb_array_elements(u.photos) with ordinality t(x, n)))), '[]') into r from u join paper_hw h on h.id = u.hw_id;
  return r;
end $$;
/* p_items: [{photo, no, verdict ok·no·check, why, answer, correct, tip, unit 비슷한 문제를 낼 단원 코드(units.code), x, y}] (x, y는 사진 픽셀). 빈 목록이면 못 읽은 것 */
create or replace function public.paper_ai_save(p_id uuid, p_key uuid, p_items jsonb) returns text language plpgsql security definer set search_path = public as $$
declare s paper_subs%rowtype; r jsonb;
begin
  select * into s from paper_subs where id = p_id and ai_key = p_key and ai = 'busy' and status = 'sent' for update;
  if not found then return 'gone'; end if;
  if jsonb_typeof(p_items) is distinct from 'array' or jsonb_array_length(p_items) > 100 then raise exception 'bad_items'; end if;
  if exists (select 1 from jsonb_array_elements(p_items) x where coalesce(x->>'verdict', '') not in ('ok', 'no', 'check') or coalesce(x->>'photo', '') !~ '^[0-3]$' or (x->>'photo')::int >= jsonb_array_length(s.photos)
    or coalesce(x->>'x', '') !~ '^[0-9]{1,5}([.][0-9]+)?$' or coalesce(x->>'y', '') !~ '^[0-9]{1,5}([.][0-9]+)?$') then raise exception 'bad_items'; end if;
  select coalesce(jsonb_agg(jsonb_build_object('ph', (x->>'photo')::int, 'no', left(coalesce(x->>'no', ''), 8), 'v', x->>'verdict',
      'w', case when x->>'verdict' = 'no' then left(coalesce(x->>'why', ''), 12) else '' end, 'a', left(coalesce(x->>'answer', ''), 200),
      'c', case when x->>'verdict' = 'ok' then '' else left(concat_ws(' · ', nullif(x->>'correct', ''), case when x->>'verdict' = 'no' then nullif(x->>'tip', '') end), 200) end,
      't', case when x->>'verdict' = 'check' then left(coalesce(x->>'tip', ''), 200) else '' end,
      'u', case when x->>'verdict' <> 'ok' then coalesce((select u.code from units u where u.code = x->>'unit' and u.status = 'published' limit 1), '') else '' end,
      'x', round(least(greatest((x->>'x')::numeric / (p->>'w')::int, 0.02), 0.98), 4), 'y', round(least(greatest((x->>'y')::numeric / (p->>'h')::int, 0.02), 0.98), 4)) order by n), '[]')
    into r from jsonb_array_elements(p_items) with ordinality t(x, n), lateral (select s.photos->((x->>'photo')::int) p) q;
  update paper_subs set items = r, ai = case when r = '[]' then 'fail' else 'done' end, ai_at = now(), ai_key = null where id = p_id;
  return 'ok';
end $$;
revoke all on function public.paper_ai_take(), public.paper_ai_save(uuid, uuid, jsonb), public.paper_nos(jsonb) from public, anon, authenticated;

-- 아이 기기의 앱 알림. 원장님 알림 명단(push_subs)과 섞이지 않게 따로 둬요.
create table if not exists public.stu_push_subs (
  endpoint text primary key, student_id uuid not null references public.profiles(id) on delete cascade, p256dh text not null, auth text not null, created_at timestamptz not null default now());
create index if not exists stu_push_subs_stu_idx on public.stu_push_subs (student_id);
alter table public.stu_push_subs enable row level security;
revoke all on public.stu_push_subs from anon, authenticated;
create or replace function public.stu_push_set(p_endpoint text, p_p256dh text, p_auth text, p_on boolean) returns boolean language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not_logged_in'; end if;
  if not p_on then delete from stu_push_subs where endpoint = p_endpoint and student_id = auth.uid(); return false; end if;
  /* 브라우저 회사의 알림 주소만 받아요 */
  if p_endpoint !~ '^https://([a-z0-9-]+[.])*(fcm[.]googleapis[.]com|push[.]services[.]mozilla[.]com|push[.]apple[.]com|notify[.]windows[.]com)/' or length(p_endpoint) > 1000 or length(p_p256dh) > 200 or length(p_auth) > 100 then raise exception 'bad_endpoint'; end if;
  insert into stu_push_subs (endpoint, student_id, p256dh, auth) values (p_endpoint, auth.uid(), p_p256dh, p_auth)
    on conflict (endpoint) do update set student_id = excluded.student_id, p256dh = excluded.p256dh, auth = excluded.auth;
  return true;
end $$;
/* 원장님이 단추를 누른 순간에만 보내요. 돌려주는 값은 알림을 켜 둔 기기 수 */
create or replace function public.paper_push(p_sub uuid, p_kind text) returns int language plpgsql security definer set search_path = public as $$
declare s record; n int;
begin
  if not public.is_teacher() then raise exception 'forbidden'; end if;
  select x.student_id, x.items, h.title into s from paper_subs x join paper_hw h on h.id = x.hw_id where x.id = p_sub; if not found then return 0; end if;
  select count(*) into n from stu_push_subs where student_id = s.student_id; if n = 0 then return 0; end if;
  perform public._push_call(jsonb_build_object('action', 'send', 'student_id', s.student_id, 'tag', 'paper', 'url', './',
    'title', case p_kind when 'redo' then '다시 풀어 볼 문제가 있어요' when 'sim' then '비슷한 문제가 왔어요' else '숙제를 다시 내 주세요' end,
    'body', s.title || case when p_kind = 'redo' then ' · ' || (select string_agg(v, ', ') from jsonb_array_elements_text(public.paper_nos(s.items)) v) || '번' else '' end));
  return n;
end $$;
revoke all on function public.stu_push_set(text, text, text, boolean), public.paper_push(uuid, text) from public, anon;
grant execute on function public.stu_push_set(text, text, text, boolean), public.paper_push(uuid, text) to authenticated;

-- 대시보드 리포트: 앱 시험 목록에 사진 숙제를 함께 넣어요. 다시 푼 것은 제목이 「재시험」으로 끝나서 평균에는 들어가지 않아요.
create or replace function public.paper_feed(p_student uuid) returns jsonb language sql stable security definer set search_path = public as $$
  with p as (select h.title, s.* from paper_subs s join paper_hw h on h.id = s.hw_id where s.student_id = p_student),
  k as (select jsonb_array_elements(public.bank_exam_feed(p_student)) j
    union all select jsonb_build_object('t', title || ' (사진 숙제' || case when status in ('redo', 'resent', 'done') and items @> '[{"v":"no"}]' then ' · 틀린 번호 ' || (select string_agg(v, ', ') from jsonb_array_elements_text(public.paper_nos(items)) v) else '' end || ')',
      'n', jsonb_array_length(items), 'ok', (select count(*) from jsonb_array_elements(items) i where i->>'v' = 'ok'), 'wait', 0, 'g', (created_at at time zone 'Asia/Seoul')::date, 'd', (sent_at at time zone 'Asia/Seoul')::date,
      'pct', case when status in ('redo', 'resent', 'done') then pct end, 'ar', null) from p
    union all select jsonb_build_object('t', title || ' 오답 재시험', 'n', jsonb_array_length(public.paper_nos(items)), 'ok', (select count(*) from jsonb_array_elements(items2) i where i->>'v' = 'ok'), 'wait', 0,
      'g', (sent2_at at time zone 'Asia/Seoul')::date, 'd', (sent2_at at time zone 'Asia/Seoul')::date,
      'pct', case when status = 'done' then round(100.0 * (select count(*) from jsonb_array_elements(items2) i where i->>'v' = 'ok') / nullif(jsonb_array_length(public.paper_nos(items)), 0))::int end, 'ar', null) from p where photos2 <> '[]')
  select coalesce(jsonb_agg(j order by coalesce(j->>'d', j->>'g')), '[]') from k
$$;
revoke all on function public.paper_feed(uuid) from public, anon, authenticated;
do $do$ declare d text; n text; begin
  if to_regprocedure('public.edu_extra_core()') is not null then
    d := pg_get_functiondef('public.edu_extra_core()'::regprocedure);
    if d not like '%paper_feed%' then n := replace(d, 'public.bank_exam_feed(p.id)', 'public.paper_feed(p.id)'); if n = d then raise exception 'edu_extra_core 모양이 달라요'; end if; execute n; end if;
  end if;
  if to_regprocedure('public.study_activity_core()') is not null then
    d := pg_get_functiondef('public.study_activity_core()'::regprocedure);
    if d not like '%paper_subs%' then
      n := replace(d, $a$'x', 0, 1 from public.bank_exam_students where done_at is not null$a$, $a$'x', 0, 1 from public.bank_exam_students where done_at is not null
    union all select student_id, (sent_at at time zone 'Asia/Seoul')::date, 'x', 0, 1 from public.paper_subs where sent_at is not null
    union all select student_id, (sent2_at at time zone 'Asia/Seoul')::date, 'x', 0, 1 from public.paper_subs where sent2_at is not null$a$);
      if n = d then raise exception 'study_activity_core 모양이 달라요'; end if; d := n;
      n := replace(d, $a$'앱 시험' from public.bank_exam_students$a$, $a$'앱 시험' from public.bank_exam_students
      union all select student_id, greatest(sent_at, sent2_at), '사진 숙제' from public.paper_subs$a$);
      if n = d then raise exception 'study_activity_core 모양이 달라요'; end if; execute n;
    end if;
  end if;
end $do$;
