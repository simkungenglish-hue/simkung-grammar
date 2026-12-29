/* 내신대비 단원 학습: 자료(보기·정답·문제 수)와 난이도 규칙을 점검해요 */
'use strict';
const test = require('node:test'), assert = require('node:assert'), vm = require('vm'), fs = require('fs'), path = require('path');
const { loadApp } = require('./load-app');
const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="([\w-]+\.js)\?v=/g)].map(m => m[1]).filter(f => f !== 'install.js');
const ctx = loadApp(files), run = c => vm.runInContext(c, ctx);
run(`var __K = l => { const shuf = a => a.slice(), f = () => {}, mc = (q, a, w, n, k) => ({ k: 'mc', q, a, c: [a, ...w], n, sub: k }), ty = (q, a, n, k, h) => ({ k: 'ty', q, a: [].concat(a), h });
  return NS_PACKS.map(p => [p, p.make({ lv: () => l, shuf, mc, ty, ox: (q, a, n) => ({ k: 'mc', q, a, c: ['○', '✕'], n }), or: (q, a, t) => ({ k: 'or', q, a, t }), first: w => w, wr: (ko, en) => ty(ko, en), vList: f, memo: f, pairs: f, quiz: f, talk: f, read: f, blank: f, gram: f, pick: f, fix: f })]); };`);
const steps = (l, i) => run(`__K('${l}').slice(${i == null ? '' : i + ',' + (i + 1)}).map(([p, K]) => K.LV['${l}'].st.flatMap(s => s.s.map(x => ({ d: x[1], n: s.t + '/' + x[0], q: (x[3].toString().match(/quiz\\('(\\w+)'/) || [])[1] })).map(x => ({ ...x, list: x.q ? K.Qs[x.q]() : [] }))))`).flat();
test('모든 난이도: 정답은 보기 안에 하나만 있고, 적힌 문제 수와 실제 문제 수가 같다', () => {
  for (const l of ['lo', 'mid', 'hi']) for (const s of steps(l)) {
    const m = s.d.match(/(\d+)문제/); if (m && s.q) assert.strictEqual(s.list.length, +m[1], l + ' ' + s.n);
    for (const q of s.list) {
      if (q.k === 'mc') { assert.strictEqual(new Set(q.c).size, q.c.length, q.q); assert.strictEqual(q.c.filter(c => c === q.a).length, 1, q.q); }
      else if (q.k === 'ty') assert.ok(q.a.length && q.a.every(Boolean), q.q);
      else assert.ok(q.t.length > 1, q.q);
    }
  }
});
test('하: 영어를 쓰는 문제가 하나도 없다', () => {
  const L = steps('lo'); assert.ok(L.length > 10);
  assert.ok(L.every(s => s.list.every(q => q.k !== 'ty')));
  assert.ok(!run(`__K('lo').some(([, K]) => K.LV.lo.st.some(s => s.s.some(x => /blank\\(|fix\\(/.test(x[3].toString()))))`));
});
test('원장님 화면의 단계 이름은 학생 화면 단계와 같고 겹치지 않는다', () => {
  for (const l of ['lo', 'mid', 'hi']) {
    const a = [...run(`nsSteps(NS_PACKS[0], '${l}', [{ school_book: '미래엔(문영인) 중2', lesson: 1, title: '1과 본문' }, { school_book: '미래엔(문영인) 중2', lesson: 2, title: '2과 본문' }])`)];
    assert.deepStrictEqual([...new Set(a.map(k => k.split('/')[0]))], ['어휘', '워크북 어휘', '종이 시험 어휘', '대화문', '워크북 대화문', '종이 시험 대화문', '문법', '워크북 문법', '종이 시험 문법', '본문 영상', '본문', '워크북 본문', '종이 시험 본문']); assert.strictEqual(a.filter(k => /영상/.test(k)).length, 1);   // 같은 과 영상만
    assert.deepStrictEqual(a.filter(k => !/(영상|워크북|종이 시험)/.test(k.split('/')[0])).sort(), [...steps(l, 0).map(s => s.n)].sort()); assert.strictEqual(new Set(a).size, a.length);
    assert.ok(a.every(k => k.length <= 60));
  }
});
test('학생마다 정한 순서를 따르고, 나중에 생긴 영상은 맨 앞에 온다', () => {
  const o = v => [...run(`nsStages(NS_PACKS[0], 'mid', ${v}, ['본문', '워크북 본문', '어휘', '워크북 어휘', '대화문', '워크북 대화문', '문법', '워크북 문법']).map(s => s.t)`)];
  assert.strictEqual(o('[]').filter(t => !/^종이/.test(t))[0], '본문'); assert.strictEqual(o('[]').length, 12);
  assert.deepStrictEqual(o("[{ school_book: '미래엔(문영인) 중2', lesson: 1, title: 'x' }]").filter(t => !/^종이/.test(t)).slice(0, 2), ['영상', '본문']);
  assert.strictEqual(run('nsPages([3, 4, 5, 7])'), '3~5·7쪽');
});
test('원장님은 워크북과 종이 시험만 대신 표시할 수 있다', () => {
  assert.deepStrictEqual(['워크북 어휘/워크북 풀기', '종이 시험 본문/종이 시험 보기', '어휘/어휘 시험', '문법 영상/2과 문법'].map(k => run(`nsHand('${k}')`)), [true, true, false, false]);
});
test('워크북 그림을 넣은 과는 쪽마다 그림이 있고 인쇄용 파일이 있다', () => {
  for (const p of JSON.parse(run('JSON.stringify(NS_PACKS)')).filter(p => p.book_dir)) {
    const dir = path.join(__dirname, '..', p.book_dir); assert.ok(fs.existsSync(dir + 'book.pdf'));
    const all = Object.values(p.book_parts).flat(); assert.strictEqual(new Set(all).size, all.length);   // 같은 쪽이 두 번 나오지 않게
    for (const i of all) assert.ok(fs.statSync(dir + String(i).padStart(2, '0') + '.webp').size > 3000);
  }
});
test('읽어 주는 단어·대화·본문마다 음원 파일이 있다', () => {
  const dir = path.join(__dirname, '..');
  for (const l of ['lo', 'mid', 'hi']) {
    const L = JSON.parse(run(`JSON.stringify(__K('${l}').map(([, K]) => ({ a: K.AUDIO, b: K.audioBase, t: [...K.groups().flatMap(g => g.w.map(w => w.en)), ...K.D.flatMap(d => d.l.map(x => x[1])), ...K.S.map(s => s[0])] })))`));
    for (const p of L) for (const t of p.t) { assert.ok(p.a[t], '음원 없음: ' + t); assert.ok(fs.statSync(path.join(dir, p.b, p.a[t] + '.mp3')).size > 3000, t); }
  }
});
