/* 어휘 시험지 은행: 정답이 하나인지, 답이 새지 않는지, 고른 범위에서만 나오는지 */
'use strict';
const test = require('node:test'), assert = require('node:assert'), vm = require('vm'), fs = require('fs'), path = require('path');
const { loadApp } = require('./load-app');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const ctx = loadApp([...html.matchAll(/<script src="([\w-]+\.js)\?v=/g)].map(m => m[1]).filter(f => f !== 'install.js')), run = c => JSON.parse(vm.runInContext(`JSON.stringify(${c})`, ctx));
const P = ['명', '동', '형'];
ctx.__b = { id: 'b', title: '연습', units: [0, 1, 2, 3].map(u => ({ id: 'u' + u, name: 'U' + u, items: Array.from({ length: 20 }, (_, i) => { const w = 'w' + 'abcdefghijklmnopqrst'[i] + 'abcd'[u] + 'x'; return { word: w, meaning: `뜻${u}가${i}나, 둘째${u * 20 + i}끝`, pos: P[i % 3], example: i % 2 ? `I like ${w} now.` : '', example_ko: i % 2 ? '해석' : '' }; }) })) };
const make = (types, n = 20, extra = '') => run(`vpMake(__b, { units: ['u1', 'u2'], types: ${JSON.stringify(types)}, n: ${n}${extra} })`);
test('고른 범위에서만, 같은 단어 없이, 종류마다 고르게 나온다', () => {
  for (let k = 0; k < 30; k++) { const Q = make(['ko', 'en', 'cko', 'cen', 'blank']); assert.strictEqual(Q.length, 20); assert.strictEqual(new Set(Q.map(q => q.w)).size, 20); assert.ok(Q.every(q => /[bc]x$/.test(q.w)));
    for (const t of ['ko', 'en', 'cko', 'cen', 'blank']) assert.ok(Q.filter(q => q.t === t).length >= 3, t); }
});
test('고르기: 보기 5개가 모두 다르고 정답 번호가 맞고, 정답 자리가 고르게 퍼진다', () => {
  const Q = make(['cko', 'cen'], 40); assert.strictEqual(Q.length, 40); const c = [0, 0, 0, 0, 0];
  Q.forEach(q => { assert.strictEqual(new Set(q.c).size, 5); assert.strictEqual(q.c[q.n], q.a); c[q.n]++; }); assert.deepStrictEqual(c, [8, 8, 8, 8, 8]);
});
test('뜻이 겹치는 단어는 보기에 같이 안 나오고, 쓰기에는 첫 글자를 준다', () => {
  ctx.__s = { id: 's', units: [{ id: 'u', name: 'U', items: [['big', '큰'], ['large', '큰, 넓은'], ['duty', '책임'], ['responsible', '책임이 있다'], ['cat', '고양이'], ['dog', '개'], ['run', '달리다'], ['eat', '먹다'], ['red', '빨간']].map(([word, meaning]) => ({ word, meaning })) }] };
  for (let k = 0; k < 40; k++) for (const q of run(`vpMake(__s, { units: ['u'], types: ['cen', 'cko'], n: 9 })`)) { const has = a => q.c.some(x => a.includes(x)); if (['big', 'large'].includes(q.w)) assert.ok(!(q.c.includes('big') && q.c.includes('large')) && !(q.c.includes('큰') && q.c.includes('큰, 넓은'))); assert.ok(!(has(['duty']) && has(['responsible']))); }
  const E = Object.fromEntries(run(`vpMake(__s, { units: ['u'], types: ['en'], n: 9 })`).map(q => [q.w, q.h])); assert.strictEqual(E.big, 'b_____'); assert.strictEqual(E.cat, '');
});
test('괄호가 있는 뜻도 겹치면 걸러낸다', () => { for (const [a, b, r] of [['~ (위)에', '(닿지 않게) ~ 위에, ~위로', true], ['가게, 상점', '가게, 상점 / 사다, 쇼핑하다', true], ['~ 아래에', '~ 뒤에', false], ['(이빨로) 물다', '묻다', false], ['끝, 말 / 끝나다', '땅, 땅바닥', false]]) assert.strictEqual(run(`vpClash(${JSON.stringify(a)}, ${JSON.stringify(b)})`), r, a + b); });
test('빈칸: 답이 문장에 남지 않고, 두 번 나오는 예문은 안 쓴다', () => {
  make(['blank'], 20).forEach(q => assert.ok(!q.q.includes(q.a) && q.q.includes('_____')));
  assert.strictEqual(run(`vpBlank({ word: 'run', example: 'Run and run.', example_ko: 'x' })`), null);
  assert.strictEqual(run(`vpBlank({ word: 'run', example: 'He is running.', example_ko: 'x' })`), null);
});
test('전에 안 낸 단어부터 뽑는다', () => {
  ctx.__u = vm.runInContext(`new Map(__b.units[1].items.map(i => [i.word, 1]))`, ctx);
  assert.ok(run(`vpMake(__b, { units: ['u1', 'u2'], types: ['ko'], n: 20, fresh: true }, __u)`).every(q => /cx$/.test(q.w)));
});
test('내신대비 단원 어휘도 단어장처럼 쓴다', () => { const L = run(`(VT.books = [], vpBooks())`); assert.ok(L.length && L[0].units.length === 3 && L[0].units[0].items[0].word === 'look worried'); });
