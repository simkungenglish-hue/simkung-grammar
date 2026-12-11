-- 학습 종료(📦)를 문법 교재뿐 아니라 어휘 단어장·내신 본문·불규칙동사에도 써요.
-- book_archive.school_book 에 문법은 교재 이름, 나머지는 이름표('vocab:<단어장 id>', 'passage:<본문 id>', 'iverb')를 적어요.
-- 표 구조는 그대로이고, 오늘 복습 개수(게임이 열리는 조건)에서 학습 종료한 단어장 단어만 빼요.
create or replace function public.vocab_due_count(p_student uuid)
returns int language sql stable security definer set search_path = public as $$
  select count(*)::int from public.vocab_srs s
    join public.vocab_items i on i.id = s.item_id join public.vocab_units u on u.id = i.unit_id
    join public.vocab_books b on b.id = u.book_id and b.status = 'published'
    join public.vocab_assignments a on a.book_id = b.id and a.student_id = s.student_id
   where s.student_id = p_student and s.due_on <= public.vocab_kst_today()
     and not exists (select 1 from public.book_archive x where x.student_id = s.student_id and x.school_book = 'vocab:' || b.id::text);
$$;
