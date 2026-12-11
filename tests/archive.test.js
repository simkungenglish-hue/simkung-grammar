/* 회귀 테스트: 📦 학습 종료 — 문법 교재뿐 아니라 어휘 단어장·내신 본문·불규칙동사도
   학생 화면과 복습 목록에서 숨겨지고, 종료하지 않은 학습은 그대로 보여요. 실행: node --test tests/*.test.js */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const vm = require('vm');
const { createFake } = require('./fake-supabase');
const { loadApp } = require('./load-app');
const run = (ctx, code) => vm.runInContext(code, ctx);
const today = '2026-12-11';
function data(arch) {
  return {
    book_archive: arch.map(k => ({ student_id: 's1', school_book: k })),
    vocab_assignments: [{ id: 'va1', student_id: 's1', book_id: 'b1', settings: {}, created_at: '1' }, { id: 'va2', student_id: 's1', book_id: 'b2', settings: {}, created_at: '2' }],
    vocab_books: [{ id: 'b1', title: '중등보카', status: 'published' }, { id: 'b2', title: '초등보카', status: 'published' }],
    vocab_units: [{ id: 'u1', book_id: 'b1', ord: 1 }, { id: 'u2', book_id: 'b2', ord: 1 }],
    vocab_items: [{ id: 'i1', unit_id: 'u1', ord: 1 }, { id: 'i2', unit_id: 'u2', ord: 1 }],
    vocab_srs: [{ student_id: 's1', item_id: 'i1', box: 1, due_on: '2026-01-01' }, { student_id: 's1', item_id: 'i2', box: 1, due_on: '2026-01-01' }],
    passage_assignments: [{ id: 'pa1', student_id: 's1', passage_id: 'p1', created_at: '1' }, { id: 'pa2', student_id: 's1', passage_id: 'p2', created_at: '2' }],
    passages: [{ id: 'p1', title: '1과' }, { id: 'p2', title: '2과' }],
    passage_sentences: [{ id: 'x1', passage_id: 'p1', ord: 1 }, { id: 'x2', passage_id: 'p2', ord: 1 }],
    passage_srs: [{ student_id: 's1', sentence_id: 'x1', box: 1, due_on: '2026-01-01' }, { student_id: 's1', sentence_id: 'x2', box: 1, due_on: '2026-01-01' }],
    iv_assign: [{ student_id: 's1', stages: [1], per_day: 5, settings: {} }]
  };
}
async function student(arch) {
  const ctx = loadApp(['app.js', 'vocab.js', 'iverb-data1.js', 'iverb-data2.js', 'iverb-data3.js', 'iverb-data4.js', 'iverb.js', 'passage.js']);
  const sb = createFake(data(arch)); sb.rpc = async () => ({ data: {}, error: null });
  ctx.__sb = sb;
  run(ctx, `S.sb = __sb; S.user = { id: "s1" }; kstToday = () => "${today}"; vBuildAudio = () => {}; loadGame = undefined;`);
  await run(ctx, 'Promise.all([loadVocab(), loadPassage(), ivLoad(true)])');
  return ctx;
}
test('종료한 학습이 없으면 어휘·본문·불규칙동사가 모두 그대로 보인다', async () => {
  const c = await student([]);
  assert.deepStrictEqual(run(c, 'VS.asg.map(a => a.book_id).join()'), 'b1,b2');
  assert.strictEqual(run(c, 'vDue().length'), 2);
  assert.deepStrictEqual(run(c, 'PS.asg.map(a => a.passage_id).join()'), 'p1,p2');
  assert.strictEqual(run(c, 'pDue().length'), 2);
  assert.ok(run(c, '!!IV.asg'));
});
test('학습 종료한 단어장·본문·불규칙동사는 학생 화면과 복습에서 빠지고, 나머지는 남는다', async () => {
  const c = await student(['vocab:b1', 'passage:p2', 'iverb', '동아(윤정미) 중3']);
  assert.deepStrictEqual(run(c, 'VS.asg.map(a => a.book_id).join()'), 'b2');
  assert.deepStrictEqual(run(c, 'vDue().map(r => r.item_id).join()'), 'i2');
  assert.deepStrictEqual(run(c, 'PS.asg.map(a => a.passage_id).join()'), 'p1');
  assert.deepStrictEqual(run(c, 'pDue().map(r => r.sentence_id).join()'), 'x1');
  assert.strictEqual(run(c, 'IV.asg'), null);
  assert.strictEqual(run(c, 'ivHomeCardHtml()'), '');
});
