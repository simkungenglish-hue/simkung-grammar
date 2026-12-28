/* 회귀 테스트: 중등 내신 화면 — 내 학년 교과서의 문법·본문 영상이 배정이 없어도 칸에 나눠 보여요. 실행: node --test tests/ */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const vm = require('vm');
const { loadApp } = require('./load-app');
const run = (ctx, code) => vm.runInContext(code, ctx);
const VID = [
  ['a', '동아(윤정미) 중1', 1, 1, '1과 문법① be동사'], ['b', '동아(윤정미) 중1', 1, 3, '1과 본문 Who Is in Your Heart?'], ['c', '동아(윤정미) 중1', 2, 3, '2과 본문 Healthy and Yummy Snacks for You'],
  ['d', '동아(윤정미) 중2', 1, 3, '1과 본문 Live Freely and Happily Ever After!'], ['e', '천일문 그래머 중1', 1, 1, 'Ch.1 be동사'],
].map(([yt_id, school_book, lesson, no, title]) => ({ id: 'v' + yt_id, unit_id: null, yt_id, title, school_book, lesson, no, ord: 1 }));
function app(grade, bootcamp) {
  const ctx = loadApp(['app.js', 'student2.js']); ctx.__v = VID;
  run(ctx, `document.querySelector = () => ({}); document.querySelectorAll = () => []; S.profile = { name: "김하나", grade: "${grade}" }; ST.videos = __v; ST.bootcamp = ${!!bootcamp}; var __html = ""; shell = h => { __html = h; };`);
  return ctx;
}
const vids = h => [...h.matchAll(/data-vid="([^"]+)"/g)].map(m => m[1]);
test('중1은 중1 본문 영상만, 과 순서로 본문 칸에 보인다', () => {
  const ctx = app('중1'); run(ctx, "naesinKind('reading')");
  assert.deepStrictEqual(vids(run(ctx, '__html')), ['vb', 'vc']);
  run(ctx, "naesinKind('grammar')"); assert.deepStrictEqual(vids(run(ctx, '__html')), ['va']);
});
test('중2는 중2 본문 영상만 보인다', () => { const ctx = app('중2'); run(ctx, "naesinKind('reading')"); assert.deepStrictEqual(vids(run(ctx, '__html')), ['vd']); });
test('배정이 없어도 홈에 중등 내신 타일이 있고, 영상 있는 칸만 열린다', () => {
  const ctx = app('중1'); run(ctx, 'studentHome()'); assert.ok(run(ctx, '__html').includes('id="t-nh"'));
  run(ctx, 'naesinHub()'); const h = run(ctx, '__html');
  assert.deepStrictEqual([...h.matchAll(/data-nk="([^"]+)"/g)].map(m => m[1]), ['grammar', 'reading']);
});
test('영상 없는 학년에는 내신 타일이 없다', () => {
  const c = app('고1'); run(c, 'studentHome()'); assert.ok(!run(c, '__html').includes('id="t-nh"'));
});
test('부트캠프 학생도 내 학년 내신 영상을 본다 (영상 강의실은 부트캠프 영상만)', () => {
  const c = app('중2', true); run(c, 'studentHome()'); assert.ok(run(c, '__html').includes('id="t-nh"'));
  run(c, "naesinKind('reading')"); assert.deepStrictEqual(vids(run(c, '__html')), ['vd']);
  assert.strictEqual(run(c, 'myLib().length'), 0);
});
