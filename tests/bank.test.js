/* 문제은행: 정답이 보기 안에 하나만 있는지, 한 시험지 안에서 답이 새지 않는지, 정답 번호가 몰리지 않는지 */
'use strict';
const test = require('node:test'), assert = require('node:assert'), vm = require('vm'), fs = require('fs'), path = require('path');
const { loadApp } = require('./load-app');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const ctx = loadApp([...html.matchAll(/<script src="([\w-]+\.js)\?v=/g)].map(m => m[1]).filter(f => f !== 'install.js')), run = c => JSON.parse(vm.runInContext(`JSON.stringify(${c})`, ctx));
const ID = 'mirae-m2-1', norm = s => run(`bkNorm(${JSON.stringify(s)})`);
vm.runInContext(`T.units=[{id:'x1',code:'x',title:'문법',status:'published',school_book:'미래엔(문영인) 중2',lesson:'1과'}];T.questions=[];T.keys={};VT.books=[];VT.units=[];VT.items=[];`, ctx);
const paper = f => run(`(() => { const L = bkMake(bkBooks()[0], ${JSON.stringify({ ls: ['1과'], ar: ['대화문', '본문', '문법'], lv: ['mid'], form: 'my', c: { mc: 12, sa: 4, wr: 4 }, ...f })}); return L; })()`);
test('자료: 보기가 모두 다르고 정답이 하나, 사실 자료의 짝이 맞다', () => {
  for (const lv of ['lo', 'mid', 'hi']) for (const ar of ['대화문', '본문', '문법']) { const P = run(`bkPool('${ID}', ['${ar}'], ['${lv}'])`); assert.ok(P.length >= 15, lv + ar + P.length);
    P.forEach(x => { assert.ok(x.q && x.a.length && x.a.every(Boolean), x.q); if (x.k === 'mc') { assert.strictEqual(new Set(x.c).size, x.c.length, x.q); assert.strictEqual(x.c.filter(c => c === x.a[0]).length, 1, x.q); assert.ok(x.c.length <= 5); } if (lv === 'lo') assert.notStrictEqual(x.k, 'ty', x.q); assert.ok(!/undefined|NaN/.test(JSON.stringify(x)), x.q); }); }
});
test('영작 조건의 낱말 수가 모범 답과 같다', () => { run(`NS_BANK['${ID}'].fixed`).filter(x => /(\d+)단어/.test(x[4])).forEach(x => assert.strictEqual(x[5].a[0].split(' ').length, +x[4].match(/(\d+)단어/)[1], x[4])); });
test('개수·사람 수 문제의 답이 실제 틀린 문장 수와 같다', () => {
  const G = run(`NS_BANK['${ID}'].gram`), F = run(`NS_BANK['${ID}'].facts`);
  for (let k = 0; k < 40; k++) run(`bkPool('${ID}', ['대화문', '본문', '문법'], ['hi'])`).forEach(x => { const L = x.q.split('\n').slice(2).map(l => l.replace(/^(\([a-e]\)|[가-힣]+:) /, ''));
    if (/모두 몇 개/.test(x.q)) assert.strictEqual(x.a[0], L.filter(l => G.some(g => g[0] === l)).length + '개'); if (/모두 몇 명/.test(x.q)) assert.strictEqual(x.a[0], L.filter(l => Object.values(F).flat().some(f => f[1] === l)).length + '명');
    if (/짝지은/.test(x.q)) assert.strictEqual(x.a[0], L.map((l, i) => G.some(g => g[0] === l) ? `(${'abcde'[i]})` : '').filter(Boolean).join(', ')); });
});
test('시험지: 문제 수·배점이 맞고, 정답 번호가 몰리지 않고, 다른 문제에 답이 보이지 않는다', () => {
  for (const f of [{}, { lv: ['hi'], c: { mc: 14, sa: 2, wr: 4 } }, { lv: ['lo'], c: { mc: 17, wr: 3 } }, { lv: ['lo', 'mid', 'hi'], form: 'sg2' }, { lv: ['mid', 'hi'], form: 'sg1' }, { ar: ['본문'], lv: ['hi'], c: { mc: 6 } }]) for (let k = 0; k < 12; k++) {
    const Q = paper(f), exam = /^sg/.test(f.form || ''); assert.strictEqual(Q.length, exam ? 25 : f.c ? (f.c.mc || 0) + (f.c.sa || 0) + (f.c.wr || 0) : 20); assert.strictEqual(new Set(Q.map(q => q.id)).size, Q.length);
    if (exam) { assert.strictEqual(Q.reduce((s, q) => s + q.pt, 0), 100); assert.strictEqual(Q.filter(q => q.k !== 'mc').length, f.form === 'sg2' ? 4 : 2); }
    const five = Q.filter(q => q.k === 'mc' && q.c.length === 5), c = [0, 0, 0, 0, 0]; five.forEach(q => c[q.c.indexOf(q.a[0])]++); if (five.length >= 15) assert.ok(Math.max(...c) <= Math.ceil(five.length * .32), c.join());
    Q.filter(q => q.k !== 'mc' && !/^(하|중)$/.test(q.s) && q.a[0].split(' ').length > 2).forEach(q => { const a = norm(q.a[0]); Q.filter(o => o.id !== q.id).forEach(o => assert.ok(!norm([o.p, o.q, ...(o.c || [])].join(' ')).includes(a), `${q.a[0]} ← ${o.q}`)); });
  }
});
test('인쇄: 문제지에 정답이 없고 정답지에 모든 번호가 있다', () => {
  const p = `{ title: '연습', created_at: '2026-12-29T00:00:00Z', questions: __q }`; ctx.__q = paper({ lv: ['hi'], form: 'sg2' });
  const a = run(`bkHtml(${p}, 'q')`), b = run(`bkHtml(${p}, 'a')`); assert.ok(!/undefined|NaN|\[\[/.test(a + b)); assert.ok(!/정답과 해설/.test(a)); assert.strictEqual((b.match(/class="a"/g) || []).length, ctx.__q.length); assert.ok(ctx.__q.length >= 23, String(ctx.__q.length));
  ctx.__q.filter(q => q.k === 'ty' && q.a[0].split(' ').length > 2).forEach(q => assert.ok(!a.includes(q.a[0].replace(/&/g, '&amp;')), q.a[0]));
});
test('문법 단원 문제는 난이도가 나뉘고, 하에는 쓰기가 없다', () => {
  const Q = [['concept', 'mc'], ['basic', 'fill'], ['mid', 'mc'], ['adv', 'mc'], ['writing', 'write']].map(([stage, qtype], i) => ({ id: 'q' + i, stage, qtype, prompt: 'p', choices: qtype === 'mc' ? ['a', 'b'] : null, review_status: 'approved' }));
  assert.deepStrictEqual(run(`bkUnit(${JSON.stringify(Q)}).map(x => x.lv)`), ['lo', 'mid', 'mid', 'hi', 'hi']);
});
test('지문을 고쳐 만든 문제는 그 지문과 함께 나오지 않고, 답이 되는 짧은 말도 다른 문제에 보이지 않는다', () => {
  for (let k = 0; k < 60; k++) { const Q = run(`(() => { const b = bkBooks()[0], G = bkGather(b, { ls: ['1과'], ar: ['대화문', '본문', '문법'], lv: ['lo', 'mid', 'hi'] }); return bkPick(G, 25).map(x => ({ tg: x.tg, q: x.q, a: x.a, k: x.k, t: bkSee([x.p, x.q, ...(x.c || [])].join(' ')) })); })()`);
    ['D1', 'D2', 'P1', 'P2'].forEach(p => { const n = Q.filter(x => x.tg === p + '!').length; assert.ok(n === 0 || (n === 1 && !Q.some(x => x.tg === p)), p); });
    if (Q.some(x => /as soon as ____/.test(x.q))) assert.ok(!Q.some(x => /soon as possible/.test(x.t)));
    Q.filter(x => x.k === 'or' && /something funny/.test(x.a[0])).forEach(x => assert.ok(!Q.some(y => y !== x && /something funny/.test(y.t)))); }
});
test('여러 부를 뽑아도 대화문 정답 표현이 다른 문제에 보이지 않고 something 문제는 4개까지만 나온다', () => {
  for (let k = 0; k < 80; k++) { const Q = run(`(() => { const b = bkBooks()[0], G = bkGather(b, { ls: ['1과'], ar: ['대화문', '본문', '문법'], lv: ['lo', 'mid', 'hi'] }); return bkPick(G, 25).map(x => ({ ar: x.ar, k: x.k, q: x.q, a: x.a, c: x.c, cap: x.cap || '', t: bkSee([x.p, x.q, ...(x.c || []), ...(x.t || [])].join(' ')) })); })()`);
    assert.ok(Q.filter(x => x.cap).length <= 4);
    const seen = (x, w) => Q.some(y => y !== x && y.t.includes(w));
    Q.forEach(x => { if (/What ____ I do/.test(x.q)) assert.ok(!seen(x, 'what should i do'));
      if (x.ar === '대화문' && x.k === 'mc' && /get some rest/.test(x.a[0])) assert.ok(!seen(x, 'get some rest')); }); }
});
test('빈칸을 채운 완성 문장이 같은 시험지의 다른 문제에 보이지 않는다', () => {
  let n = 0;
  for (let k = 0; k < 120; k++) { const lv = [['mid'], ['lo', 'mid', 'hi'], ['hi']][k % 3], Q = run(`(() => { const b = bkBooks()[0], G = bkGather(b, { ls: ['1과'], ar: ['대화문', '본문', '문법'], lv: ${JSON.stringify(lv)} }); return bkPick(G, 20).map(x => ({ q: x.q, a: x.a, t: bkSee([x.p, x.q, ...(x.c || []), ...(x.t || [])].join(' ')) })); })()`);
    Q.forEach(x => x.q.split('\n').forEach(l => { const m = l.match(/[A-Za-z][A-Za-z’', ]*_{3,}[A-Za-z’', ]*/); if (!m || (l.match(/_{3,}/g) || []).length > 1 || /[가-힣]/.test(x.a[0])) return;
      const f = run(`bkSee(${JSON.stringify(m[0].replace(/_{3,}/, x.a[0]))})`).trim(); if (f.length < 9) return; n++; assert.ok(!Q.some(y => y !== x && y.t.includes(f)), f); })); }
  assert.ok(n > 100);
});
test('어휘·불규칙동사: 보기가 모두 다르고, 뜻이 겹치지 않고, 하에는 쓰기가 없다', () => {
  vm.runInContext(`VT.books=[{id:'b',title:'단어장',status:'published'}];VT.units=[{id:'u',book_id:'b',ord:1,name:'1과',title:'1과'}];VT.items=[['apple','사과','I ate a red apple today.','나는 오늘 빨간 사과를 먹었다.'],['dog','개','My dog runs very fast.','나의 개는 아주 빨리 달린다.'],['book','책','This book is really fun.','이 책은 정말 재미있다.'],['tree','나무','The tree is very tall.','그 나무는 아주 크다.'],['rain','비','We like the soft rain.','우리는 보슬비를 좋아한다.'],['milk','우유','She drinks milk every day.','그녀는 매일 우유를 마신다.'],['moon','달','The moon is bright tonight.','오늘 밤 달이 밝다.'],['hat','모자','He has a blue hat.','그는 파란 모자가 있다.']].map((w,i)=>({id:'i'+i,unit_id:'u',ord:i,word:w[0],meaning:w[1],example:w[2],example_ko:w[3]}));`, ctx);
  for (const name of ['단어장', '불규칙동사']) for (const lv of ['lo', 'mid', 'hi']) {
    const P = run(`(() => { const b = bkBooks().find(b => b.id === '${name}'); return bkGather(b, { ls: [b.L[0].id], ar: ['어휘', '불규칙동사'], lv: ['${lv}'] }); })()`); assert.ok(P.length >= 8, name + lv + P.length);
    P.forEach(x => { assert.ok(!/undefined|NaN/.test(JSON.stringify(x)), JSON.stringify(x)); if (x.k === 'mc') { assert.strictEqual(new Set(x.c).size, 5, x.q + x.c); assert.ok(x.c.includes(x.a[0])); } else assert.notStrictEqual(lv, 'lo'); });
  }
  const Q = run(`(() => { const b = bkBooks().find(b => b.id === '불규칙동사'); return bkMake(b, { ls: b.L.slice(0, 5).map(l => l.id), ar: ['불규칙동사'], lv: ['mid', 'hi'], form: 'my', c: { mc: 10, sa: 6, wr: 4 } }); })()`);
  assert.strictEqual(Q.length, 20); assert.strictEqual(run(`['mc','sa','wr'].map(k => ${JSON.stringify(Q)}.filter(q => bkKd(q) === k).length)`).join(), '10,6,4');
});
test('문법 교재: 정답은 보기 가운데 하나, 개수 보기는 차례대로, 빈칸 문장이 다른 문제에 그대로 나오지 않는다', () => {
  const q = (id, stage, qtype, prompt, choices, answers, ko) => ({ id, unit_id: 'x1', stage, qtype, prompt, choices, ko: ko || '', review_status: 'approved', key: { answers, explanation: '까닭' } });
  const Q = [q('a', 'mid', 'mc', '올바른 문장은 몇 개인가요?', ['1개', '3개', '2개', '4개'], ['2개']), q('b', 'mid', 'mc', 'This soup smells ___.', ['well', 'delicious'], ['delicious']), q('c', 'mid', 'mc', '바른 문장은?', ['Find a cat which is sleeping on the car.', 'Find a cat who is sleeping on the car.'], ['Find a cat which is sleeping on the car.']),
    q('d', 'writing', 'write', '한 문장으로 쓰세요.', null, ['Find a cat that is sleeping on the car.', 'Find a cat which is sleeping on the car.'], 'Find a cat. + It is sleeping on the car.'), q('e', 'basic', 'fill', 'She ___ to school. (go)', null, ['goes'])];
  ctx.__Q = Q; vm.runInContext(`T.units=[{id:'x1',title:'be동사',lesson:'1-1',status:'published',school_book:'천일문 그래머 중1'}];T.questions=__Q;T.keys=Object.fromEntries(__Q.map(q=>[q.id,q.key]));`, ctx);
  const L = run(`(() => { const b = bkBooks().find(b => b.id === '천일문 그래머 중1'); return bkMake(b, { ls: [b.L[0].id], ar: ['문법'], lv: ['mid', 'hi'], form: 'my', c: { mc: 5, sa: 5, wr: 5 } }); })()`);
  assert.deepStrictEqual(L.map(x => x.id).sort(), ['a', 'b', 'd', 'e']); assert.deepStrictEqual(L.find(x => x.id === 'a').c, ['1개', '2개', '3개', '4개']); assert.strictEqual(L.find(x => x.id === 'b').s, '빈칸에 알맞은 것은?');
  assert.strictEqual(run(`bkBooks().find(b => b.id === '천일문 그래머 중1').L[0].id`), '1-1 be동사');
});
