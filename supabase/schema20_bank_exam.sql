-- 20단계: 문제은행 시험을 앱으로 내기. 새 표 2개와 함수만 만들고 지금 있는 표와 기록은 건드리지 않아요. 여러 번 실행해도 안전해요.
-- 학생은 표를 직접 읽지 못해요. 정답은 제출한 뒤에만 함수로 내려가고, 채점은 서버가 해요.
create table if not exists public.bank_exams (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  spec jsonb not null default '{}',
  questions jsonb not null check (jsonb_typeof(questions) = 'array' and jsonb_array_length(questions) > 0),
  created_at timestamptz not null default now()
);
create table if not exists public.bank_exam_students (
  exam_id uuid not null references public.bank_exams(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  answers jsonb,                                        -- 객관식은 보기 차례(0부터), 나머지는 쓴 글
  marks jsonb,                                          -- 문제마다 true / false / null(원장님 확인)
  pct int,                                              -- 확인할 문제가 남아 있으면 비어 있어요
  done_at timestamptz,
  created_at timestamptz not null default now(),
  primary key (exam_id, student_id)
);
create index if not exists bank_exam_students_idx on public.bank_exam_students (student_id);
alter table public.bank_exams enable row level security;
alter table public.bank_exam_students enable row level security;
drop policy if exists p_bex_t on public.bank_exams;
create policy p_bex_t on public.bank_exams for all using (public.is_teacher()) with check (public.is_teacher());
drop policy if exists p_bexs_t on public.bank_exam_students;
create policy p_bexs_t on public.bank_exam_students for all using (public.is_teacher()) with check (public.is_teacher());
revoke all on public.bank_exams, public.bank_exam_students from anon;
grant select, insert, update, delete on public.bank_exams, public.bank_exam_students to authenticated;

-- 대소문자·문장부호·띄어쓰기 차이는 봐 줘요 (bank.js 의 bkNorm 과 같아요)
create or replace function public.bank_norm(t text) returns text language sql immutable set search_path = public as $$
  select btrim(regexp_replace(regexp_replace(regexp_replace(lower(normalize(coalesce(t, ''), NFC)), '\mdo not\M', 'dont', 'g'), '\[\[|\]\]|[’''‘“”".,!?~]', '', 'g'), '[-\s]+', ' ', 'g'))
$$;
create or replace function public.bank_kind(q jsonb) returns text language sql immutable set search_path = public as $$
  select case when q->>'k' = 'mc' then 'mc' when coalesce(q->>'kd', '') <> '' then q->>'kd'
    when q->>'k' = 'or' or array_length(string_to_array(q->'a'->>0, ' '), 1) > 2 then 'wr' else 'sa' end
$$;
-- 맞음 true · 틀림 false · 원장님 확인 null
create or replace function public.bank_mark(q jsonb, ans text) returns boolean language plpgsql immutable set search_path = public as $$
declare a text := public.bank_norm(ans); k text := public.bank_kind(q); first text := q->'a'->>0;
begin
  if a = '' then return false; end if;
  if k = 'mc' then return ans ~ '^[0-9]$' and coalesce(q->'c'->>(ans::int) = first, false); end if;
  if exists (select 1 from jsonb_array_elements_text(q->'a') v where public.bank_norm(v) = a) then return true; end if;
  if q->>'k' = 'or' and public.bank_norm((select string_agg(v, ' ' order by n) from jsonb_array_elements_text(q->'t') with ordinality x(v, n))) = a then return true; end if;
  if first ~ '[가-힣]' then   -- 우리말 뜻: 뜻 하나만 써도 맞고, 다르게 쓴 것은 원장님이 봐요
    if exists (select 1 from regexp_split_to_table(first, '[,;/]') v where replace(public.bank_norm(v), ' ', '') = replace(a, ' ', '')) then return true; end if;
    return null;
  end if;
  if k = 'wr' then return null; end if;
  return false;
end $$;
create or replace function public.bank_pct(qs jsonb, m jsonb) returns int language sql immutable set search_path = public as $$
  select case when bool_or(jsonb_typeof(m->(n - 1)::int) is distinct from 'boolean') then null
    else round(100 * sum(case when m->(n - 1)::int = 'true' then coalesce((q->>'pt')::numeric, 1) else 0 end) / sum(coalesce((q->>'pt')::numeric, 1)))::int end
  from jsonb_array_elements(qs) with ordinality x(q, n)
$$;

create or replace function public.bank_exam_list() returns jsonb language sql stable security definer set search_path = public as $$
  select coalesce(jsonb_agg(jsonb_build_object('id', e.id, 'title', e.title, 'n', jsonb_array_length(e.questions), 'done_at', s.done_at, 'pct', s.pct, 'created_at', s.created_at) order by s.created_at desc), '[]')
  from public.bank_exam_students s join public.bank_exams e on e.id = s.exam_id where s.student_id = auth.uid()
$$;
create or replace function public.bank_exam_get(p_exam uuid) returns jsonb language plpgsql stable security definer set search_path = public as $$
declare e public.bank_exams%rowtype; s public.bank_exam_students%rowtype; qs jsonb;
begin
  select * into s from public.bank_exam_students where exam_id = p_exam and student_id = auth.uid();
  if not found then raise exception 'no_exam'; end if;
  select * into e from public.bank_exams where id = p_exam;
  select jsonb_agg(jsonb_strip_nulls(jsonb_build_object('k', q->'k', 'kd', public.bank_kind(q), 's', q->'s', 'p', q->'p', 'q', q->'q', 'c', q->'c', 'col', q->'col', 'pt', q->'pt',
      'h', case when q->>'lv' = 'mid' and not q ? 'qid' then q->'h' end,
      't', case when q->>'k' = 'or' then (select jsonb_agg(q->'t'->(j::int) order by o) from jsonb_array_elements_text(q->'m') with ordinality y(j, o)) end,
      'a', case when s.done_at is not null then q->'a' end, 'e', case when s.done_at is not null then q->'e' end)) order by n)
    into qs from jsonb_array_elements(e.questions) with ordinality x(q, n);
  return jsonb_build_object('id', e.id, 'title', e.title, 'questions', qs, 'done_at', s.done_at, 'pct', s.pct, 'answers', s.answers, 'marks', s.marks);
end $$;
create or replace function public.bank_exam_submit(p_exam uuid, p_answers jsonb) returns jsonb language plpgsql security definer set search_path = public as $$
declare qs jsonb; m jsonb;
begin
  select e.questions into qs from public.bank_exams e join public.bank_exam_students s on s.exam_id = e.id where e.id = p_exam and s.student_id = auth.uid() and s.done_at is null for update of s;
  if not found then raise exception 'exam_done'; end if;
  if jsonb_typeof(p_answers) is distinct from 'array' or jsonb_array_length(p_answers) <> jsonb_array_length(qs) or length(p_answers::text) > 60000 then raise exception 'bad_answer'; end if;
  select jsonb_agg(public.bank_mark(q, p_answers->>(n - 1)::int) order by n) into m from jsonb_array_elements(qs) with ordinality x(q, n);
  update public.bank_exam_students set answers = p_answers, marks = m, pct = public.bank_pct(qs, m), done_at = now() where exam_id = p_exam and student_id = auth.uid();
  return public.bank_exam_get(p_exam);
end $$;
-- 원장님: 한 문제의 맞음·틀림을 정하거나 고쳐요
create or replace function public.bank_exam_mark(p_exam uuid, p_student uuid, p_i int, p_ok boolean) returns jsonb language plpgsql security definer set search_path = public as $$
declare r public.bank_exam_students%rowtype;
begin
  if not public.is_teacher() then raise exception 'not_allowed'; end if;
  update public.bank_exam_students s set marks = jsonb_set(s.marks, array[p_i::text], to_jsonb(p_ok), false), pct = public.bank_pct(e.questions, jsonb_set(s.marks, array[p_i::text], to_jsonb(p_ok), false))
    from public.bank_exams e where e.id = s.exam_id and s.exam_id = p_exam and s.student_id = p_student and s.done_at is not null and p_ok is not null returning s.* into r;
  if not found then raise exception 'no_exam'; end if;
  return jsonb_build_object('marks', r.marks, 'pct', r.pct);
end $$;
do $$ declare f text; begin
  foreach f in array array['bank_norm(text)', 'bank_kind(jsonb)', 'bank_mark(jsonb,text)', 'bank_pct(jsonb,jsonb)', 'bank_exam_list()', 'bank_exam_get(uuid)', 'bank_exam_submit(uuid,jsonb)', 'bank_exam_mark(uuid,uuid,int,boolean)'] loop
    execute format('revoke all on function public.%s from public, anon', f);
    execute format('grant execute on function public.%s to authenticated', f);
  end loop;
end $$;
