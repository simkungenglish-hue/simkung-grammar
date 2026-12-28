/* 초등관·중등관·고등관: 배정한 교재로 관이 정해지고, 화면을 그린 뒤 원래 자료로 되돌아와요 */
'use strict';
const test = require('node:test'), assert = require('node:assert'), vm = require('vm'), fs = require('fs'), path = require('path');
const { loadApp } = require('./load-app');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="([\w-]+\.js)\?v=/g)].map(m => m[1]).filter(f => f !== 'install.js');
const ctx = loadApp(files), run = c => JSON.parse(vm.runInContext(`JSON.stringify(${c})`, ctx));
test('교재 이름으로 관을 정한다', () => {
  assert.deepStrictEqual(run(`['부트캠프','동아(윤정미) 중3','천일문 그래머 중1','고등 문법 고1','EGU 문법','초등 문법 초5'].map(gwOfBook)`), ['중등', '중등', '중등', '고등', '초등', '초등']);
});
test('두 관의 교재가 있으면 둘 다, 없으면 학년으로 정한다', () => {
  assert.deepStrictEqual(run(`[gwList(['고등','중등','중등'],'중3'), gwList([],'초4'), gwList([],'고1')]`), [['중등', '고등'], ['초등'], ['고등']]);
});
test('바꿔 끼운 자료는 오류가 나도 되돌아온다', () => {
  assert.strictEqual(run(`(() => { const o = { a: 1 }; try { gwSwap([[o, 'a', 2]], () => { throw 1; }); } catch (e) {} return o.a; })()`), 1);
});
/* 고등관 내신: 고1이 되면 부트캠프를 배정받은 학생도 고등관에서 능률 본문 영상을 봐요 */
const homeOf = (grade, books) => {
  const c = loadApp(files); c.__v = [['a', '능률(오선영) 고1', 1, 1, '1과 본문 1편 도입'], ['b', '능률(오선영) 고1', 1, 2, '1과 본문 2편 도전 2'], ['c', '능률(오선영) 고1', 2, 1, '2과 본문 1편 시작과 운영'], ['d', '동아(윤정미) 중3', 1, 3, '1과 본문 Have Fun']].map(([y, school_book, lesson, no, title]) => ({ id: 'v' + y, unit_id: null, yt_id: y, title, school_book, lesson, no, ord: no }));
  c.__b = books;
  const go = x => vm.runInContext(x, c);
  go(`document.querySelector = () => ({}); document.querySelectorAll = () => []; S.user = { id: 'x' }; S.profile = { name: '김하나', grade: '${grade}' }; ST.videos = __v; ST.asg = __b.map((b, i) => ({ id: 'a' + i, unit_id: 'u' + i, units: { school_book: b, title: 't', lesson: '1' } })); ST.bootcamp = __b.includes('부트캠프'); var __html = ''; shell = h => { __html = h; };`);
  return go;
};
const seen = go => [...go('__html').matchAll(/data-vid="([^"]+)"/g)].map(m => m[1]);
test('고1은 고등관 내신 본문 칸에서 과·편 순서로 영상을 본다 (부트캠프 배정이 있어도)', () => {
  for (const books of [[], ['부트캠프']]) {
    const go = homeOf('고1', books);
    assert.strictEqual(go('gwCur()'), books.length ? '중등' : '고등');   // 처음에는 배정된 공부가 있는 관이 열려요
    go("localStorage.getItem = () => '고등'"); assert.strictEqual(go('gwCur()'), '고등');
    go('naesinHub()'); assert.ok(go('__html').includes('📘 고등 내신')); assert.ok(go('__html').includes('data-nk="reading"'));
    go("naesinKind('reading')"); assert.deepStrictEqual(seen(go), ['va', 'vb', 'vc']);
    go('libView()'); assert.deepStrictEqual(seen(go), ['va', 'vb', 'vc']);
    assert.strictEqual(go('!!ST.bootcamp'), books.length > 0);
  }
  assert.deepStrictEqual([...homeOf('고1', ['부트캠프'])('gwMine()')], ['중등', '고등']);
  assert.strictEqual(homeOf('고1', ['부트캠프', '능률(오선영) 고1'])('gwCur()'), '고등');
});
test('중3 화면은 그대로다: 중등 내신, 부트캠프 학생에게는 내신 영상 없음', () => {
  const a = homeOf('중3', []); a('naesinHub()'); assert.ok(a('__html').includes('📘 중등 내신')); a("naesinKind('reading')"); assert.deepStrictEqual(seen(a), ['vd']);
  const b = homeOf('중3', ['부트캠프']); assert.deepStrictEqual([...b('gwMine()')], ['중등']); b("naesinKind('reading')"); assert.deepStrictEqual(seen(b), []);
});
