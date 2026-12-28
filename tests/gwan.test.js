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
test('고1은 고등관 하나만 보이고, 내신 본문 칸에서 과·편 순서로 영상을 본다 (부트캠프 배정이 있어도)', () => {
  for (const books of [[], ['부트캠프'], ['부트캠프', '능률(오선영) 고1']]) {
    const go = homeOf('고1', books);
    go("localStorage.getItem = () => '중등'");   // 예전에 중등관을 눌러 둔 기기도 고등관으로 열려요
    assert.deepStrictEqual([...go('gwMine()')], ['고등']); assert.strictEqual(go('gwCur()'), '고등');
    go('naesinHub()'); assert.ok(go('__html').includes('📘 고등 내신')); assert.ok(go('__html').includes('data-nk="reading"'));
    go("naesinKind('reading')"); assert.deepStrictEqual(seen(go), ['va', 'vb', 'vc']);
    assert.strictEqual(go('!!ST.bootcamp'), books.length > 0);
  }
});
test('고1의 부트캠프·중학 교재·어휘·영상은 고등관에 그대로 함께 보인다', () => {
  const go = homeOf('고1', ['부트캠프', '부트캠프']);
  go(`ST.videos = ST.videos.concat([{ id: 'vbc', unit_id: null, yt_id: 'bc', title: 'U1 문장', school_book: '부트캠프' }]);`);
  assert.deepStrictEqual([...go('gwStu(() => [ST.asg.length, ST.bootcamp, ST.gw])')], [2, true, '고등']);
  go('libView()'); assert.deepStrictEqual(seen(go), ['vbc']);
  go(`VS.ok = true; VS.books = [{ id: 'k1', band: '중등' }, { id: 'k2', band: '고등' }]; VS.units = [{ id: 'w1', book_id: 'k1' }]; VS.items = [{ id: 'i1', unit_id: 'w1' }]; VS.asg = [{ book_id: 'k1' }, { book_id: 'k2' }];`);
  assert.deepStrictEqual([...go('gwStu(() => [VS.asg.length, VS.items.length])')], [2, 1]);
  const m = homeOf('중3', ['부트캠프']);   // 중학생은 예전처럼 교재로 나눠요
  m(`VS.ok = true; VS.books = [{ id: 'k1', band: '중등' }, { id: 'k2', band: '고등' }]; VS.units = []; VS.items = []; VS.asg = [{ book_id: 'k1' }, { book_id: 'k2' }];`);
  assert.deepStrictEqual([...m('gwMine()')], ['중등', '고등']); assert.strictEqual(m('gwStu(() => VS.asg.length)'), 1);
});
test('원장님 화면: 고등학생의 부트캠프는 고등관에, 중학생 것은 중등관에 있다', () => {
  const c = loadApp(files), go = x => vm.runInContext(x, c);
  go(`document.querySelector = () => null; document.querySelectorAll = () => [];
    T.students = [{ id: 'h', name: '고', grade: '고1' }, { id: 'm', name: '중', grade: '중2' }]; T.sById = { h: T.students[0], m: T.students[1] };
    T.units = [{ id: 'u1', school_book: '부트캠프' }, { id: 'u2', school_book: '천일문 그래머 중1' }]; T.uById = { u1: T.units[0], u2: T.units[1] };
    T.asg = [{ id: 'ah', student_id: 'h', unit_id: 'u1' }, { id: 'am', student_id: 'm', unit_id: 'u1' }]; T.covers = {}; VT.books = []; VT.asg = []; PT.asg = [];`);
  assert.deepStrictEqual([...go('T.gwBands(T.sById.h)')], ['고등']); assert.deepStrictEqual([...go('T.gwBands(T.sById.m)')], ['중등']);
  for (const [g, a, b] of [['고등', true, false], ['중등', false, true]]) { go(`T.gwan = '${g}'`); assert.strictEqual(go("T.gwanHas({ assignment_id: 'ah' })"), a); assert.strictEqual(go("T.gwanHas({ assignment_id: 'am' })"), b); }
});
test('중3은 중등관에서 중3 내신 영상을 본다 (부트캠프 학생도)', () => {
  const a = homeOf('중3', []); a('naesinHub()'); assert.ok(a('__html').includes('📘 중등 내신')); a("naesinKind('reading')"); assert.deepStrictEqual(seen(a), ['vd']);
  const b = homeOf('중3', ['부트캠프']); assert.deepStrictEqual([...b('gwMine()')], ['중등']); b("naesinKind('reading')"); assert.deepStrictEqual(seen(b), ['vd']);
});
