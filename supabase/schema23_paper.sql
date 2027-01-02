-- 23단계: 심쿵채점. 아이가 종이 숙제를 사진으로 내면 AI가 먼저 채점하고 원장님이 확정해요.
-- 새 표 2개·함수 2개·비공개 사진 보관함만 만들어요. 지금 있는 기록은 건드리지 않고, 여러 번 실행해도 안전해요.
-- 학생은 표를 직접 읽지 못해요. 점수는 원장님이 확정한 뒤에만 함수로 내려가요.
create table if not exists public.paper_hw (
  id uuid primary key default gen_random_uuid(),
  title text not null check (length(title) between 1 and 80),
  pass int not null default 80 check (pass between 0 and 100),
  answer_key text not null default '' check (length(answer_key) <= 6000),
  created_at timestamptz not null default now()
);
create table if not exists public.paper_subs (
  id uuid primary key default gen_random_uuid(),
  hw_id uuid not null references public.paper_hw(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  status text not null default 'open' check (status in ('open', 'sent', 'graded', 'done')),   -- 안 냄 · 냈음 · AI 채점함 · 확정
  photos jsonb not null default '[]',                   -- [{p: 보관함 경로, w, h}]
  items jsonb not null default '[]',                    -- 문항별 채점
  pct int,
  again text not null default '',                       -- 다시 내 달라는 말
  sent_at timestamptz,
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

create or replace function public.paper_list() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', s.id, 'title', h.title, 'pass', h.pass, 'again', s.again, 'sent_at', s.sent_at, 'done_at', s.done_at,
    'status', case when s.status = 'graded' then 'sent' else s.status end,
    'photos', case when s.status = 'done' then s.photos else '[]' end,
    'items', case when s.status = 'done' then s.items else '[]' end,
    'pct', case when s.status = 'done' then s.pct end) order by s.created_at desc), '[]')
  from paper_subs s join paper_hw h on h.id = s.hw_id where s.student_id = auth.uid()
$$;
create or replace function public.paper_send(p_sub uuid, p_photos jsonb) returns boolean language plpgsql security definer set search_path = public as $$
begin
  if jsonb_typeof(p_photos) is distinct from 'array' or jsonb_array_length(p_photos) not between 1 and 4 then raise exception 'bad_photos'; end if;
  if exists (select 1 from jsonb_array_elements(p_photos) x where coalesce(x->>'p', '') not like auth.uid()::text || '/%' or x->>'p' like '%..%'
    or coalesce(x->>'w', '') !~ '^[1-9][0-9]{1,3}$' or coalesce(x->>'h', '') !~ '^[1-9][0-9]{1,3}$') then raise exception 'bad_photos'; end if;
  update paper_subs set photos = (select jsonb_agg(jsonb_build_object('p', x->>'p', 'w', (x->>'w')::int, 'h', (x->>'h')::int) order by n) from jsonb_array_elements(p_photos) with ordinality t(x, n)),
    items = '[]', pct = null, again = '', status = 'sent', sent_at = now() where id = p_sub and student_id = auth.uid() and status = 'open';
  if not found then raise exception 'not_open'; end if;
  return true;
end $$;
revoke all on function public.paper_list(), public.paper_send(uuid, jsonb) from public, anon;
grant execute on function public.paper_list(), public.paper_send(uuid, jsonb) to authenticated;

-- AI 비용 기록에 사진 채점을 따로 남겨요
alter table public.ai_usage drop constraint if exists ai_usage_kind_check;
alter table public.ai_usage add constraint ai_usage_kind_check check (kind in ('student_help', 'teacher_suggest', 'provisional', 'generate', 'report_comment', 'paper'));

-- 비공개 사진 보관함: 아이는 자기 사진만, 원장님은 모두
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values ('paper', 'paper', false, 5242880, array['image/jpeg']) on conflict (id) do nothing;
drop policy if exists paper_obj_stu_ins on storage.objects;
create policy paper_obj_stu_ins on storage.objects for insert to authenticated with check (bucket_id = 'paper' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists paper_obj_stu_sel on storage.objects;
create policy paper_obj_stu_sel on storage.objects for select to authenticated using (bucket_id = 'paper' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists paper_obj_teacher on storage.objects;
create policy paper_obj_teacher on storage.objects for all to authenticated using (bucket_id = 'paper' and public.is_teacher()) with check (bucket_id = 'paper' and public.is_teacher());
