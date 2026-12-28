-- 19단계: 내신대비 단원 학습 (어휘 → 대화문 → 본문 → 문법, 난이도 하·중·상). 새 표 2개만 만들고 지금 있는 표와 기록은 건드리지 않아요. 여러 번 실행해도 안전해요.
-- 난이도는 원장님만 정하고, 학생은 자기 기록만 읽고 써요.
create table if not exists public.naesin_assign (
  student_id uuid not null references public.profiles(id) on delete cascade,
  pack text not null,                                   -- 단원 이름표 (예: mirae-m2-1)
  level text not null check (level in ('lo','mid','hi')),
  locked boolean not null default true,                 -- true 면 앞 단계를 마쳐야 다음이 열려요
  created_at timestamptz not null default now(),
  primary key (student_id, pack)
);
create table if not exists public.naesin_progress (
  student_id uuid not null references public.profiles(id) on delete cascade,
  pack text not null,
  level text not null check (level in ('lo','mid','hi')),
  step text not null check (char_length(step) between 1 and 60),   -- 예: 어휘/단어 보기
  score int check (score between 0 and 100),
  done boolean not null default false,
  tries int not null default 1 check (tries >= 0),
  time_sec int not null default 0 check (time_sec between 0 and 86400),
  done_at timestamptz not null default now(),
  primary key (student_id, pack, level, step)
);
alter table public.naesin_assign enable row level security;
alter table public.naesin_progress enable row level security;
drop policy if exists p_na_sel on public.naesin_assign;
create policy p_na_sel on public.naesin_assign for select using (student_id = auth.uid() or public.is_teacher());
drop policy if exists p_na_all on public.naesin_assign;
create policy p_na_all on public.naesin_assign for all using (public.is_teacher()) with check (public.is_teacher());
drop policy if exists p_np_sel on public.naesin_progress;
create policy p_np_sel on public.naesin_progress for select using (student_id = auth.uid() or public.is_teacher());
-- 배정받은 단원의 자기 기록만 넣고 고칠 수 있어요 (지우기는 못 해요)
drop policy if exists p_np_ins on public.naesin_progress;
create policy p_np_ins on public.naesin_progress for insert with check (student_id = auth.uid()
  and exists (select 1 from public.naesin_assign a where a.student_id = auth.uid() and a.pack = naesin_progress.pack));
drop policy if exists p_np_upd on public.naesin_progress;
create policy p_np_upd on public.naesin_progress for update using (student_id = auth.uid()) with check (student_id = auth.uid()
  and exists (select 1 from public.naesin_assign a where a.student_id = auth.uid() and a.pack = naesin_progress.pack));
