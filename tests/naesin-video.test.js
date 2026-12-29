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
  const ctx = loadApp(['app.js', 'unit-steps.js', 'student2.js']); ctx.__v = VID;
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
test('교과서가 정해진 학생은 본문·대화문·문법·영상 강의실 모두 자기 교과서만 본다', () => {
  const more = [['m1', '미래엔(문영인) 중2', '1과 본문 Looking for Advice'], ['m2', '미래엔(문영인) 중2', '1과 대화문 A'], ['g2', '동아(윤정미) 중2', '1과 문법① to부정사'], ['g3', '동아(윤정미) 중2', '1과 대화문 B'], ['c2', '천일문 그래머 중2', 'Ch.1 시제']]
    .map(([yt_id, school_book, title], i) => ({ id: 'v' + yt_id, unit_id: null, yt_id, title, school_book, lesson: 1, no: i, ord: 1 }));
  const see = (book, boot) => { const c = app('중2', boot); c.__m = more; run(c, `ST.videos = __v.concat(__m); S.profile.naesin_book = ${JSON.stringify(book)};`);
    return ['reading', 'dialog', 'grammar'].map(k => { run(c, `naesinKind('${k}')`); return vids(run(c, '__html')); }).concat([JSON.parse(run(c, 'JSON.stringify(myLib().map(v => v.id))'))]); };
  assert.deepStrictEqual(see('미래엔(문영인)'), [['vm1'], ['vm2'], [], ['vm1', 'vm2', 'vc2']]);
  assert.deepStrictEqual(see('미래엔(문영인)', true).slice(0, 3), [['vm1'], ['vm2'], []]);
  assert.deepStrictEqual(see('동아(윤정미)').slice(0, 3), [['vd'], ['vg3'], ['vg2']]);
  assert.deepStrictEqual(see('천재(조수경)'), [[], [], [], ['vc2']]);
  assert.deepStrictEqual(see(null)[0].sort(), ['vd', 'vm1'], '교과서를 정하지 않으면 예전처럼 학년 전체');
});
