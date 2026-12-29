/* 심쿵에듀 문제은행: 내신 단원·문법 교재·단어장·불규칙동사 문제를 하·중·상, 객관식·주관식·서술형으로 무작위로 뽑아요.
   학생: 온라인 학습을 마친 영역에서 10문제씩 몇 번이고 복습해요 (기록은 bank_runs).
   원장님: 왼쪽 메뉴 문제은행에서 시험지를 만들어 인쇄해요 (문제와 정답은 vocab_papers에 spec.kind='bank' 로 저장).
   새 내신 단원은 NS_BANK에 자료를 넣으면 되고, 문법 단원(questions)과 단어장은 따로 넣지 않아도 바로 나와요. */
'use strict';
const BK_AR = ['대화문', '본문', '문법'], BK_NO = '①②③④⑤', BK_ABC = 'ABCDEFGH';
const bkNorm = s => String(s || '').toLowerCase().replace(/\bdo not\b/g, 'dont').replace(/\[\[|\]\]|[’'‘“”".,!?~]/g, '').replace(/[-\s]+/g, ' ').trim();
const bkWr = x => x.k !== 'mc';
/* 객관식(mc) · 주관식(sa: 낱말이나 짧은 말) · 서술형(wr: 문장 쓰기와 배열) */
const bkKd = x => x.k === 'mc' ? 'mc' : x.kd || (x.k === 'or' || String(x.a[0] || '').split(' ').length > 2 ? 'wr' : 'sa');
/* 답이 보이는지 견줄 때는 ⓐ·( ① ) 같은 표시를 빼고 봐요 */
const bkSee = s => bkNorm(String(s || '').replace(/[ⓐ-ⓔ①-⑤○✕()]/g, ' '));

/* ---------- 문제 모으기 ---------- */
/* 단원 학습에 있는 문제 가운데 문제은행에 쓰는 것 */
const BK_USE = { lo: { 대화문: ['ldcheck', 'ldtest'], 본문: ['lflow', 'lcheck', 'chunk'], 문법: ['lwho', 'lorder', 'lright'] },
  mid: { 대화문: ['dexp', 'dfill', 'dorder', 'dtest'], 본문: ['flow', 'check', 'pwrite'], 문법: ['key', 'gwrite'] },
  hi: { 대화문: ['hdfill', 'hdwrite'], 본문: ['hpwrite'], 문법: ['hkey', 'hgram', 'hgwrite'] } };
function bkPool(packId, areas, levels) {
  const pack = nsPack(packId), B = (window.NS_BANK || {})[packId]; if (!pack || !B) return [];
  const out = [], ids = new Set(), any = (a, n) => shuffle(a).slice(0, n);
  const mc = (q, a, w, n, s) => ({ k: 'mc', q, a, c: [a, ...w], n, sub: s }), ty = (q, a, n, s, h) => ({ k: 'ty', q, a: [].concat(a), n, sub: s, h });
  const E = { lv: () => 'mid', shuf: shuffle, mc, ty, ox: (q, a, n) => ({ k: 'mc', q, a, c: ['○', '✕'], n: '근거: ' + n, sub: '지문 내용과 맞으면 ○, 틀리면 ✕', fix: 1 }), or: (q, a, t, n) => ({ k: 'or', q, a, t, n, sub: '우리말에 맞게 순서대로 배열하세요' }), first: () => '', wr: () => ({}) };
  const K = pack.make(new Proxy(E, { get: (o, k) => o[k] || (() => ({})) }));
  const talk = d => d.l.map(x => x[0] + ': ' + x[1]).join('\n'), text = (a, b) => K.S.slice(a, b).map(s => s[0]).join(' ');
  const stim = { D1: talk(K.D[0]), D2: talk(K.D[1]), P1: text(0, 8), P2: text(8, 15) };
  /* 내용을 묻는 문제에는 지문을 붙여요 */
  const about = (ar, x) => { const t = x.q + ' ' + (x.sub || '') + (x.n || '');
    if (ar === '대화문') return x.k !== 'mc' || /두 대화|두 친구|알맞은 (대답|말|뜻)은|어법/.test(t) ? '' : /감기에 걸린|민호|소라/.test(t) ? 'D2' : /준오|미나|말하기 시험/.test(t) ? 'D1' : '';
    if (ar !== '본문' || x.k === 'or' || /우리말에 맞게/.test(t) || /무슨 뜻/.test(t)) return '';
    return /도윤|Doyun|특별|감사|나는 재미|special/.test(t) ? 'P2' : 'P1'; };
  /* 같은 내용을 두 번 묻지 않게 묶어요 */
  const same = x => { const t = x.q + ' ' + [].concat(x.a)[0] + ' ' + (x.c || []).join(' '); return [[/What did Yuna write/, 'P1'], [/Doyun gets|How does Doyun feel|도윤은 새로운 사람/, 'P2'], [/I have a friend (\[\[)?who/, '친구who'], [/두 문장을/, '두문장'], [/I want to \w+ something/, '원해something']].filter(r => r[0].test(t + ' ' + (x.sub || ''))).map(r => r[1]).concat(x.k !== 'mc' && BK_SM.test(t) ? 'something쓰기' : []); };
  /* 대화에서 떼어 온 문장에 남은 닫는 따옴표 지우기, 겹친 질문 하나로 */
  const cl = v => typeof v === 'string' && !v.includes('“') ? v.replace(/”/g, '') : v;
  const add = (ar, lv, x, pk, ks) => {
    x = { ...x, q: cl(x.q).replace(/^밑줄에 알맞은 말은\? /, '빈칸에 알맞은 말은? '), a: [].concat(x.a).map(cl) }; if (x.c) x.c = x.c.map(cl); if (x.t) x.t = x.t.map(cl); if (/^빈칸에 알맞은/.test(x.q)) x.sub = '';
    const id = x.id || bkNorm(`${pk || ''}`).slice(0, 60) + '|' + bkNorm(x.q).slice(0, 160) + '|' + bkNorm([].concat(x.a)[0]).slice(0, 60); if (ids.has(ar + lv + id)) return; ids.add(ar + lv + id);
    const p = pk ? stim[pk] || pk : '';
    const y = { id, ar, lv, k: x.k, s: x.sub === '한 문단으로 요약하기' ? '빈칸에 알맞은 말을 쓰세요' : x.sub || '', p, q: x.q, a: [].concat(x.a), e: x.n || '', h: x.h || '', ks: [...(ks || []), ...same(x), ...(x.g && !/!$/.test(x.g) ? [x.g] : [])], z: x.z ? [x.z] : [], tg: x.g && /!$/.test(x.g) ? x.g : stim[pk] ? pk : '' };
    if (BK_SM.test([x.q, ...(x.c || []), ...y.a].join(' '))) y.cap = 'something';
    if (x.k === 'mc') { y.c = x.c.slice(); y.fix = x.fix; } if (x.k === 'or') { y.t = x.t; y.col = x.col; }
    out.push(y);
  };
  const seq = (n, c) => Array.from({ length: n }, (_, i) => c(i));
  for (const lv of levels) for (const ar of areas) {
    for (const f of BK_USE[lv][ar]) for (const x of K.Qs[f]()) { const pk = about(ar, x); add(ar, lv, x.fix || x.c || x.k !== 'or' ? x : { ...x, sub: x.col ? '대화가 자연스럽게 이어지도록 순서를 맞추세요' : x.sub, g: x.col ? (/감기/.test(x.q) ? 'D2!' : 'D1!') : '' }, pk); }
    for (const [a, l, s, pk, q, c, n, z, g] of B.fixed) if (a === ar && l === lv) {
      const x = Array.isArray(c) ? (typeof c[0] === 'number' ? { k: 'mc', c: c.slice(1), a: c[c[0] + 1], fix: 1 } : { k: 'mc', c, a: c[0] }) : { k: 'ty', a: c.a };
      add(ar, lv, { ...x, q, n, z, g, sub: s }, pk); }
    if (lv === 'lo' && ar !== '문법') {   // 문장 뜻 고르기
      const L = ar === '대화문' ? K.D.flatMap(d => d.l.map(x => [x[1], x[2]])) : K.S.map(s => [s[0], s[1]].map(t => t.replace(/[“”]/g, '')));
      L.forEach(x => add(ar, lv, mc(x[0], x[1], any(L.filter(y => y !== x), 2).map(y => y[1]), '', '무슨 뜻일까요?')));
    }
    if (ar !== '문법') for (const pk of ar === '대화문' ? ['D1', 'D2'] : ['P1', 'P2']) {
      const F = B.facts[pk], word = ar === '대화문' ? '대화' : '글', en = lv === 'hi' ? 2 : 0, ks = [pk];
      const fact = (nT, nF, q, s) => { const L = any(F, nT + nF), odd = nT === 1 ? L.slice(0, 1) : L.slice(nT), T = L.slice(0, nT), W = L.slice(nT), say = (f, t) => f[en + (t ? 0 : 1)];
        const c = [...T.map(f => say(f, 1)), ...W.map(f => say(f, 0))]; add(ar, lv, { id: pk + s + c.slice().sort().join(), k: 'mc', q, a: say(odd[0], nT === 1), c, sub: s, n: W.map(f => `${say(f, 0)} → ${say(f, 1)}`).join(' / ') }, pk, ks); };
      if (lv === 'lo') { fact(1, 2, `${word}의 내용과 맞는 것은?`, '내용 알기'); continue; }
      fact(4, 1, `${word}의 내용과 일치하지 않는 것은?`, '내용 불일치'); fact(1, 4, `${word}의 내용과 일치하는 것은?`, '내용 일치');
      if (lv === 'hi') {
        const k = 1 + Math.floor(Math.random() * 4), L = any(F, 5), W = new Set(any(L, k)), nm = any(['하준', '서윤', '지호', '예린', '민재', '수아', '태오'], 5);
        add(ar, lv, { id: pk + '사람수' + L.map(f => f[W.has(f) ? 1 : 0]).sort().join(), k: 'mc', fix: 1, q: `${word}의 내용을 잘못 이해한 사람은 모두 몇 명인가요?\n\n` + L.map((f, i) => `${nm[i]}: ${f[W.has(f) ? 1 : 0]}`).join('\n'), a: k + '명', c: seq(5, i => i + 1 + '명'), sub: '내용 이해', n: L.map((f, i) => W.has(f) ? `${nm[i]}: ${f[0]}` : '').filter(Boolean).join(' / ') }, pk, ks);
        const [Y, N] = B.unk[pk], no = any(N, 1)[0], yes = any(Y, 4); add(ar, lv, { id: pk + no + yes.slice().sort().join(), k: 'mc', q: `${word}을 읽고 답할 수 없는 질문은?`.replace('대화을', '대화를'), a: no, c: [no, ...yes], sub: '답할 수 없는 질문', n: `「${no}」의 답은 ${word}에 나오지 않아요.` }, pk);
      }
    }
    if (ar === '문법' && lv !== 'lo') {
      const G = shuffle(B.gram.map((g, i) => [...g, 'g' + i])), take = n => G.splice(0, n), why = L => L.map(g => `${g[1]} → ${g[2]}`).join(' / ');
      const pickOne = (bad, q, s) => { const L = take(5), a = bad ? L[0][1] : L[0][0]; add(ar, lv, { id: s + L.map(g => g[3]).sort().join() + a, k: 'mc', q, a, c: L.map((g, i) => g[(i === 0) === bad ? 1 : 0]), sub: s, n: why(bad ? L.slice(0, 1) : L.slice(1)) }, '', L.map(g => g[3])); };
      if (lv === 'mid') { pickOne(true, '어법상 틀린 문장은?', '어법상 틀린 것'); pickOne(false, '어법상 올바른 문장은?', '어법상 올바른 것'); }
      else {
        const list = (L, W) => L.map((g, i) => `(${'abcde'[i]}) ${g[W.has(g) ? 1 : 0]}`).join('\n'), note = (L, W) => L.map((g, i) => W.has(g) ? `(${'abcde'[i]}) ${g[2]}` : '').filter(Boolean).join(' / ');
        const L1 = take(5), n1 = 1 + Math.floor(Math.random() * 4), W1 = new Set(any(L1, 5 - n1)); add(ar, lv, { id: '개수' + L1.map(g => g[3]).sort().join() + n1, k: 'mc', fix: 1, q: '어법상 올바른 문장은 모두 몇 개인가요?\n\n' + list(L1, W1), a: n1 + '개', c: seq(5, i => i + 1 + '개'), sub: '올바른 문장의 개수', n: '틀린 문장: ' + note(L1, W1) }, '', L1.map(g => g[3]));
        const L2 = take(5), R = any([0, 1, 2, 3, 4], 2).sort(), W2 = new Set(L2.filter((_, i) => !R.includes(i))), nm = p => p.map(i => `(${'abcde'[i]})`).join(', '), all = []; for (let i = 0; i < 5; i++) for (let j = i + 1; j < 5; j++) all.push([i, j]);
        const C = [R, ...any(all.filter(p => p.join() !== R.join()), 4)].sort((a, b) => a[0] - b[0] || a[1] - b[1]); add(ar, lv, { id: '짝' + L2.map(g => g[3]).sort().join() + R, k: 'mc', fix: 1, q: '어법상 올바른 문장끼리 짝지은 것은?\n\n' + list(L2, W2), a: nm(R), c: C.map(nm), sub: '올바른 문장 짝짓기', n: '틀린 문장: ' + note(L2, W2) }, '', L2.map(g => g[3]));
        for (const w in B.use) { const [rel, etc, name] = B.use[w], one = any(etc, 1)[0], four = any(rel, 4); add(ar, lv, { id: '쓰임' + one + four.slice().sort().join(), k: 'mc', q: `밑줄 친 ${w}의 쓰임이 나머지와 다른 것은?`, a: one, c: [one, ...four], sub: '쓰임 구별', n: `${one.replace(/\[\[|\]\]/g, '')}의 ${w}는 ${name}이고, 나머지는 앞의 명사를 꾸미는 관계대명사예요.` }, '', ['use' + w]); }
      }
    }
  }
  return out;
}
/* 문법 단원(questions)의 문제. 학생 화면에는 정답이 없어서 keys 없이도 만들어요 */
const bkLv = q => /adv|writing|exam/.test(q.stage) ? 'hi' : q.stage === 'mid' || q.qtype !== 'mc' ? 'mid' : 'lo';
function bkUnit(qs, keys) {
  return qs.filter(q => q.review_status === 'approved' && /^(mc|fill|write)$/.test(q.qtype)).map(q => {
    const k = (keys || {})[q.id], mc = q.qtype === 'mc', num = mc && q.choices.every(c => /^\d+(개|명)$/.test(c)), c = num ? q.choices.slice().sort((a, b) => parseInt(a, 10) - parseInt(b, 10)) : q.choices, a = k ? k.answers : [];
    return { id: q.id, qid: q.id, ar: '문법', lv: bkLv(q), k: mc ? 'mc' : 'ty', kd: { fill: 'sa', write: 'wr' }[q.qtype], s: mc && /___/.test(q.prompt) && !/[가-힣]{2,}[^)]*$/.test(q.prompt.replace(/\([^)]*\)/g, '')) ? '빈칸에 알맞은 것은?' : '', p: '', q: q.prompt + (q.ko && q.ko !== '단어 배열' ? '\n' + q.ko : ''),
      c: mc ? c : undefined, fix: num || (mc && c.every(v => /^[①②③④⑤]/.test(v))) ? 1 : 0, a: mc ? a.filter(v => c.includes(v)).slice(0, 1) : a, e: k ? k.explanation || '' : '', h: q.hint || '', ks: [], z: [] };
  });
}

/* something + 형용사 문제는 한 시험지에 많아야 4개 */
const BK_SM = /\b(some|any|no)thing\b/i;
/* ---------- 고르기: 한 시험지 안에서 다른 문제의 답이 보이지 않게 ---------- */
function bkClash(a, b) {
  /* D1! 처럼 지문을 고쳐 만든 문제는 그 지문이나 같은 묶음과 함께 내지 않아요 */
  const ta = a.tg || '', tb = b.tg || ''; if ((/!$/.test(ta) || /!$/.test(tb)) && ta.replace('!', '') === tb.replace('!', '')) return true;
  if (a.id === b.id || a.ks.some(k => b.ks.includes(k))) return true;
  const leak = x => { if (x.lk) return x.lk; const L = x.z.slice(), A = x.a[0] || '';
    for (const l0 of (x.p && /____/.test(x.p) ? x.p : x.q).split('\n')) if (/_{3,}/.test(l0) && A) {
      /* 우리말 지시문과 말한 사람 이름은 떼고 영어 문장만 견줘요 */
      const l = (l0.split(/[가-힣]+[^A-Za-z_]*/).find(t => /_{3,}/.test(t)) || l0).replace(/^\s*[A-Z][a-z]*: /, '');
      if (!x.qid && x.ar !== '문법' && !/[가-힣]/.test(A)) { const m = l.match(/(\S+ )?_{3,}( \S+)?/); L.push((m[1] || '') + A + (m[2] || '')); }
      const w = x.k === 'mc' ? A.split(' – ') : A.split(' '), n = (l.match(/_{3,}/g) || []).length; let i = 0; L.push(l.replace(/\([AB]\)(?=_)/g, '').replace(/_{3,}/g, () => n === 1 ? A : w[i++] || '')); }
    if (!x.qid && x.k === 'ty' && A.length > 3 && !A.includes(' ')) { const m = x.q.match(/(\S+ \S+ )_{3,}/); if (m) L.push(m[1] + A); }
    if (!x.qid && bkWr(x)) L.push(...(A.match(/\b(some|any|no)thing [a-z]+/g) || []));
    /* 대화문 표현: 정답의 끝 세 낱말(get some rest)이 다른 문제에 보여도 안 돼요 */
    if (!x.qid && x.k === 'mc' && x.ar === '대화문' && !/[가-힣]/.test(A) && A.split(' ').length > 2) L.push(A.split(' ').slice(-3).join(' '));
    if (bkWr(x)) L.push(...x.a.filter(v => v.split(' ').length > 2));
    return x.lk = L.map(bkSee).filter(t => t.length > 6); };
  const see = x => x.se = x.se || bkSee([x.p, x.q, ...(x.c || []), x.col ? x.t.join(' ') : x.k === 'or' ? x.a[0] : ''].join(' '));
  const word = (x, y) => x.wd && ` ${see(y)} `.includes(` ${bkSee(x.wd)} `);
  return word(a, b) || word(b, a) || leak(a).some(t => see(b).includes(t)) || leak(b).some(t => see(a).includes(t));
}
/* quota: 묶음(과·영역·난이도)마다 고르게. used: 전에 낸 문제는 뒤로 */
function bkPick(pool, n, { used, weight, five, taken } = {}) {
  const got = [], old = taken || [], by = new Map();
  shuffle(pool).sort((a, b) => ((used && used.get(a.id)) || 0) - ((used && used.get(b.id)) || 0) || (five && !bkWr(a) && !bkWr(b) ? (b.c.length === 5) - (a.c.length === 5) : 0))
    .forEach(x => { const k = [x.ls || '', x.ar, x.lv].join('|'); if (!by.has(k)) by.set(k, { w: weight ? weight(x) : 1, n: 0, L: [] }); by.get(k).L.push(x); });
  while (got.length < n) {
    const b = [...by.values()].filter(v => v.L.length).sort((x, y) => (x.n + 1) / x.w - (y.n + 1) / y.w)[0]; if (!b) break;
    const x = b.L.shift(); if (x.cap && old.concat(got).filter(y => y.cap === x.cap).length > 3) continue; if (old.concat(got).some(y => bkClash(x, y))) continue; got.push(x); b.n++;
  }
  return got;
}
/* 보기 순서를 섞되 정답 번호가 한쪽에 몰리지 않게 하고, 저장할 것만 남겨요 */
function bkSeal(L) {
  const bag = {}, cnt = {}; L.filter(x => x.k === 'mc' && x.fix && x.a[0]).forEach(x => { const n = x.c.length; (cnt[n] = cnt[n] || [])[x.c.indexOf(x.a[0])] = (cnt[n][x.c.indexOf(x.a[0])] || 0) + 1; });
  const seat = n => { const c = cnt[n] = cnt[n] || [], m = Math.min(...Array.from({ length: n }, (_, i) => c[i] || 0)), i = shuffle(Array.from({ length: n }, (_, j) => j).filter(j => (c[j] || 0) === m))[0]; c[i] = (c[i] || 0) + 1; return i; };
  return L.map(x => { const y = { id: x.id, ar: x.ar, lv: x.lv, k: x.k, s: x.s, p: x.p, q: x.q, a: x.a, e: x.e, h: x.h }; if (x.ls) y.ls = x.ls; if (x.qid) y.qid = x.qid; if (x.kd) y.kd = x.kd;
    if (x.k === 'mc') { if (x.fix) y.c = x.c.slice(); else if (!x.a[0]) y.c = shuffle(x.c); else { const c = shuffle(x.c.filter(v => v !== x.a[0])); c.splice(seat(x.c.length), 0, x.a[0]); y.c = c; } }
    if (x.k === 'or') { let m; do m = shuffle(x.t.map((_, i) => i)); while (x.t.length > 1 && m.every((v, i) => v === i)); y.t = x.t; y.m = m; if (x.col) y.col = 1; }
    return y; });
}

/* ---------- 학생: 무작위 10문제 풀기 ---------- */
const bkText = s => esc(s).replace(/\[\[(.+?)\]\]/g, '<u>$1</u>').replace(/\n/g, '<br>');
const bkLocal = async (x, v) => ({ ok: x.a.some(a => bkNorm(a) === bkNorm(v)), a: x.a[0], e: x.e });
/* o: {title, make(문제 뽑기), grade, save(문제 수, 맞힌 수), back} */
function bkPlay(host, o) {
  let L = [], i = 0, bad = [], out = null, pk = [], re = false;
  const start = l => { L = l || o.make(); i = 0; bad = []; out = null; pk = []; re = !!l; draw(); window.scrollTo(0, 0); };
  const top = `<p><a href="#" id="bkb">← 돌아가기</a></p><h1 style="font-size:1.3rem">🎲 ${esc(o.title)}</h1>`;
  const back = () => { $('#bkb').onclick = e => { e.preventDefault(); o.back(); }; };
  let busy = false;
  async function answer(v) {
    if (out || busy || !bkNorm(v)) return; busy = true;
    try { const r = await o.grade(L[i], v); out = { ...r, v }; if (!r.ok) bad.push(L[i]); } catch (e) { toast('채점하지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.', 4000); } finally { busy = false; }
    if (host.isConnected && out) draw();
  }
  function draw() {
    const x = L[i]; if (!x) return end();
    let b = '';
    if (x.k === 'mc') b = `<div class="bkch">${x.c.map((c, j) => `<button type="button" data-c="${j}" class="${out ? (c === out.a ? 'ok' : c === out.v ? 'no' : '') : ''}" ${out ? 'disabled' : ''}><b>${BK_NO[j]}</b><span>${bkText(c)}</span></button>`).join('')}</div>`;
    if (x.k === 'ty') b = `${x.h && !out ? `<p class="muted">힌트: ${esc(x.h)}</p>` : ''}<input type="text" id="bki" aria-label="답 쓰기" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="여기에 써요" value="${out ? esc(out.v) : ''}" ${out ? 'readonly' : ''}>${out ? '' : '<button class="btn" id="bko" style="margin-top:10px">확인</button>'}`;
    if (x.k === 'or') b = `<div class="bko ${x.col ? 'col' : ''}">${pk.map((j, n) => `<button type="button" data-un="${n}" ${out ? 'disabled' : ''}>${esc(x.t[j])}</button>`).join('')}</div>${out ? '' : `<div class="bkw ${x.col ? 'col' : ''}">${x.m.filter(j => !pk.includes(j)).map(j => `<button type="button" data-pk="${j}">${esc(x.t[j])}</button>`).join('')}</div>${pk.length === x.t.length ? '<button class="btn" id="bko" style="margin-top:10px">확인</button>' : ''}`}`;
    host.innerHTML = `${top}<div class="progress"><i style="width:${i / L.length * 100}%"></i></div>${x.p ? `<div class="card bkp">${bkText(x.p)}</div>` : ''}<div class="card" style="margin-top:12px"><p class="muted">${i + 1} / ${L.length}${x.s ? ' · ' + esc(x.s) : ''}</p><p class="bkq">${bkText(x.q)}</p>${b}
      ${out ? `<div class="bkr ${out.ok ? 'ok' : 'no'}" role="status"><b>${out.ok ? '맞았어요!' : (bkKd(x) === 'wr' ? '모범 답안과 견주어 보세요: ' : '정답: ') + bkText(out.a)}</b>${out.e ? `<p>${bkText(out.e)}</p>` : ''}</div><button class="btn" id="bkn" style="margin-top:10px">${i + 1 < L.length ? '다음' : '결과 보기'}</button>` : ''}</div>`;
    back(); const all = s => host.querySelectorAll(s);
    all('[data-c]').forEach(e => e.onclick = () => answer(x.c[+e.dataset.c]));
    all('[data-pk]').forEach(e => e.onclick = () => { pk.push(+e.dataset.pk); draw(); });
    all('[data-un]').forEach(e => e.onclick = () => { pk.splice(+e.dataset.un, 1); draw(); });
    const inp = $('#bki'); if ($('#bko')) $('#bko').onclick = () => answer(x.k === 'ty' ? inp.value : pk.map(j => x.t[j]).join(x.col ? '\n' : ' '));
    if (inp && !out) { inp.focus(); inp.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); answer(inp.value); } }; }
    if ($('#bkn')) { $('#bkn').onclick = () => { i++; out = null; pk = []; draw(); window.scrollTo(0, 0); }; $('#bkn').focus(); }
  }
  function end() {
    const n = L.length, ok = n - bad.length; if (!n) { host.innerHTML = top + '<div class="card muted">아직 문제가 없어요.</div>'; return back(); }
    if (!re && o.save) o.save(n, ok);
    host.innerHTML = `${top}<div class="card" style="text-align:center"><p style="font-size:2.4rem;font-weight:800;margin:6px 0">${Math.round(ok / n * 100)}점</p><p>${n}문제 가운데 ${ok}문제를 맞혔어요.</p><div class="row" style="justify-content:center">${bad.length ? '<button class="btn ghost" id="bkw">틀린 문제만 다시</button>' : ''}<button class="btn" id="bkm">새 문제로 한 번 더</button></div></div>`;
    back(); const again = bad.slice(); if ($('#bkw')) $('#bkw').onclick = () => start(again); $('#bkm').onclick = () => start();
  }
  start();
}
/* 최근에 푼 문제는 뒤로 미뤄요 (이 기기에서만 기억) */
function bkRound(key, pool, n) {
  const k = 'bk_' + S.user.id + '_' + key; let m = {}; try { m = JSON.parse(localStorage.getItem(k) || '{}'); } catch (e) { /* 새로 시작 */ }
  const used = new Map(Object.entries(m)), P = bkPick(pool, n, { used }), rest = shuffle(pool.filter(x => !P.includes(x))).sort((a, b) => (used.get(a.id) || 0) - (used.get(b.id) || 0)), L = bkSeal(shuffle(P.concat(rest.slice(0, n - P.length)))); L.forEach(x => { m[x.id] = (m[x.id] || 0) + 1; });
  try { localStorage.setItem(k, JSON.stringify(Object.fromEntries(Object.entries(m).slice(-400)))); } catch (e) { /* 저장이 막힌 기기 */ }
  return L;
}
async function bkSave(ref, area, level, n, ok) {
  const row = { student_id: S.user.id, ref, area, level, n, ok, created_at: new Date().toISOString() };
  let error; try { error = (await S.sb.from('bank_runs').insert(row)).error; } catch (e) { error = e; }
  if (error) return toast('점수를 저장하지 못했어요. 인터넷을 확인해 주세요.', 4000); (ST.bank = ST.bank || []).push(row);
}
const bkPast = (ref, area, level) => { const L = (ST.bank || []).filter(r => r.ref === ref && r.area === area && (!level || r.level === level)); return L.length ? `${L.length}번 풀었어요 · 최고 ${Math.max(...L.map(r => Math.round(r.ok / r.n * 100)))}점` : ''; };
const bkPackOpt = (packId, area, level, back) => ({ title: `복습 문제은행 · ${area} ${NS_LV[level]}`, back, grade: bkLocal, make: () => bkRound(packId + area + level, bkPool(packId, [area], [level]), 10) });
function bkOpenPack(packId, area, level, back) {
  shell('<div id="bkh"></div>');
  bkPlay($('#bkh'), { ...bkPackOpt(packId, area, level, back), save: (n, ok) => bkSave('p:' + packId, area, level, n, ok) });
}
/* 문법 단원: 정답은 서버가 알려 줘요 (온라인 학습에서 한 번 풀어 본 문제만) */
function bkOpenUnit(a, level) {
  shell('<div id="bkh"></div>');
  const pool = bkUnit(ST.questions.filter(q => q.unit_id === a.unit_id)).filter(x => x.lv === level);
  bkPlay($('#bkh'), { title: `복습 문제은행 · ${NS_LV[level]}`, back: () => unitView(a.id), make: () => bkRound(a.unit_id + level, pool, 10), save: (n, ok) => bkSave('u:' + a.unit_id, '문법', level, n, ok),
    grade: async (x, v) => { const { data, error } = await S.sb.rpc('review_answer', { p_question: x.qid, p_answer: v }); if (error || !data) throw error || Error('no data'); return { ok: data.ok, a: data.answer, e: data.explanation }; } });
}
(function () {
  const _load = loadStudent;
  loadStudent = async function () { const r = await _load.apply(this, arguments); try { const b = await S.sb.from('bank_runs').select('*').eq('student_id', S.user.id).order('created_at', { ascending: false }).limit(500); ST.bank = b.error ? null : b.data || []; } catch (e) { ST.bank = null; } return r; };
  const _unit = unitView;
  unitView = function (id) {
    const r = _unit.apply(this, arguments), a = ST.asg.find(x => x.id === id); if (!a || !ST.bank || !usOnlineDone(a) || !$('#cv')) return r;
    const P = bkUnit(ST.questions.filter(q => q.unit_id === a.unit_id)), lv = Object.keys(NS_LV).filter(l => P.some(x => x.lv === l)); if (!lv.length) return r;
    const at = $('#ubk') ? $('#ubk').closest('.card') : [...document.querySelectorAll('.card')].pop();
    at.insertAdjacentHTML('afterend', `<h2 style="margin:18px 0 8px">🎲 복습 문제은행</h2><div class="card"><p class="muted">누를 때마다 문제가 무작위로 나와요. 몇 번이든 풀어도 돼요. ${esc(bkPast('u:' + a.unit_id, '문법'))}</p><div class="row">${lv.map(l => `<button class="btn ghost" data-bku="${l}">${NS_LV[l]}</button>`).join('')}</div></div>`);
    document.querySelectorAll('[data-bku]').forEach(b => b.onclick = () => bkOpenUnit(a, b.dataset.bku));
    return r;
  };
})();

/* ---------- 어휘·불규칙동사 문제 (원장님 시험지용) ---------- */
/* 같은 낱말이 다른 문제의 보기에 나오면 답이 보여서 wd(숨길 낱말)로 막아요 */
function bkWords(W, all, levels) {
  const out = [], add = (lv, k, t, x) => { if (levels.includes(lv)) out.push({ id: `v|${t}|${vpKey(x.w)}`, ar: '어휘', lv, k, s: '', p: '', e: '', h: '', z: [], ks: ['w:' + vpKey(x.w)], ...x }); };
  const vw = shuffle(all);
  shuffle(W).slice(0, 150).forEach(i => {
    const w = i.word, i0 = Math.floor(Math.random() * vw.length), wrong = [], pos = x => (x.pos || '')[0];   // 품사가 같은 낱말부터 오답 보기로 써요
    for (let j = 0; j < vw.length * 2 && wrong.length < 4; j++) { const x = vw[(i0 + j) % vw.length]; if ((j >= vw.length || pos(x) === pos(i)) && vpKey(x.word) !== vpKey(w) && ![i, ...wrong].some(o => vpClash(o.meaning, x.meaning) || vpKey(o.word) === vpKey(x.word))) wrong.push(x); }
    const alt = [w, ...(i.alt_answers || [])], twin = all.some(x => vpKey(x.word) !== vpKey(w) && vpClash(x.meaning, i.meaning));
    if (wrong.length === 4) { add('lo', 'mc', 'cko', { w, q: `다음 낱말의 뜻으로 알맞은 것은?\n\n${w}`, a: [i.meaning], c: [i.meaning, ...wrong.map(x => x.meaning)] });
      ['mid', 'hi'].forEach(l => add(l, 'mc', 'cen', { w, q: `다음 뜻에 맞는 낱말은?\n\n${i.meaning}`, a: [w], c: [w, ...wrong.map(x => x.word)] })); }
    add('mid', 'ty', 'ko', { w, kd: 'sa', q: `다음 낱말의 뜻을 교재에서 배운 대로 우리말로 쓰세요.\n\n${w}`, a: [i.meaning] });
    add('mid', 'ty', 'en', { w, kd: 'sa', wd: w, q: `다음 뜻에 맞는 낱말을 영어로 쓰세요.\n\n${i.meaning}${twin || (/ /.test(w) && w.length < 20) ? ` (${vpHint(w)})` : ''}`, a: alt });
    const b = vpBlank(i); if (b) add('hi', 'ty', 'blank', { w, kd: 'sa', wd: b.a, q: `우리말에 맞게 빈칸에 알맞은 말을 쓰세요. 첫 글자는 나와 있어요.\n\n${b.q}\n${i.example_ko}`, a: [b.a] });
    const o = bkOrder(i.example, i.example_ko); if (o) { add('hi', 'or', 'or', { w, ...o }); }
  });
  return out;
}
const bkOrder = (en, ko) => { const s = String(en || '').trim().replace(/[.?!]$/, ''), t = s.split(/\s+/); return ko && t.length > 3 && t.length < 11 && !/[,.?!"“”()]/.test(s) ? { q: ko, s: '우리말에 맞게 순서대로 배열하세요', t, a: [en.trim()] } : null; };
function bkVerbs(V, levels) {
  const out = [], add = (lv, k, t, v, x) => { if (levels.includes(lv)) out.push({ id: `i|${t}|${v.no}`, ar: '불규칙동사', lv, k, s: '', p: '', e: `${v.base} – ${v.past} – ${v.pp}`, h: '', z: [], ks: ['iv:' + v.no], w: v.base, ...x }); };
  V.forEach(v => {
    [['past', '과거형', 1], ['pp', '과거분사형(p.p.)', 2]].forEach(([f, name, n]) => {
      const c = [...new Set([v[f], v.base, v.past, v.pp])], near = shuffle(IV_ALL.filter(x => x.no !== v.no)).sort((a, b) => (b.pat === v.pat) - (a.pat === v.pat)); for (const x of near) { if (c.length > 4) break; if (!c.includes(x[f])) c.push(x[f]); }
      add('lo', 'mc', 'c' + f, v, { q: `${v.base}의 ${name}으로 알맞은 것은?`, a: [v[f]], c });
      add('mid', 'ty', 'w' + f, v, { kd: 'sa', wd: v[f] === v.base ? '' : v[f], q: `${v.base} (${v.ko})의 ${name}을 쓰세요.`, a: [v[f]] });
      const [en, ko] = v.ex[n], re = new RegExp('(?<![A-Za-z])' + v[f] + '(?![A-Za-z])', 'g'), one = v[f] !== v.base && (en.match(re) || []).length === 1;
      if (one) { add('hi', 'ty', 'b' + f, v, { kd: 'sa', wd: v[f], q: `괄호 안의 동사를 알맞은 꼴로 바꿔 빈칸에 쓰세요.\n\n${en.replace(re, '____')} (${v.base})\n${ko}`, a: [v[f]] }); add('mid', 'mc', 'm' + f, v, { q: `빈칸에 알맞은 것은?\n\n${en.replace(re, '____')}\n${ko}`, a: [v[f]], c }); }
      const o = bkOrder(en, ko); if (o) add('hi', 'or', 'o' + f, v, o);
    });
  });
  return out;
}

/* ---------- 원장님: 문제 내기 · 인쇄 · 저장 ---------- */
const BK = { f: null, runs: null, more: false };
const BK_ALL = ['어휘', ...BK_AR, '불규칙동사'], BK_KD = { mc: '객관식', sa: '주관식', wr: '서술형' };
/* 우리 학생들 학교의 시험 형식 (섬강중: 2026학년도 평가 계획의 배점과 기출 분석의 영역 비율) */
const BK_FORMS = { my: { n: '문제 수 직접 정하기' }, sg2: { n: '섬강중 2학년 시험처럼 (25문항 · 객관식 80점 + 서술형 20점)', c: { mc: 21, wr: 4 }, pt: [80, 20] }, sg1: { n: '섬강중 1·3학년 시험처럼 (25문항 · 객관식 90점 + 서술형 10점)', c: { mc: 23, wr: 2 }, pt: [90, 10] } };
/* 앱 안의 모든 학습: 내신 단원·문법 교재·단어장·불규칙동사. 교재 하나에 단원(L)이 있고, 단원마다 낼 수 있는 자료가 달라요 */
function bkBooks() {
  const m = new Map(), get = (b, l, grp) => { if (!m.has(b)) m.set(b, { id: b, grp, L: new Map(), words: [] }); const L = m.get(b).L; if (!L.has(l)) L.set(l, { id: l, units: [], pack: null, words: null, verbs: null }); return L.get(l); };
  const V = vpBooks(), num = (a, b) => String(a.id).localeCompare(String(b.id), 'ko', { numeric: true });
  (window.NS_PACKS || []).filter(p => (window.NS_BANK || {})[p.id]).forEach(p => { const b = p.book + ' ' + p.grade, x = get(b, p.lesson, '내신'), v = V.find(v => v.id === 'ns:' + p.id); x.pack = p.id; if (v) { x.words = v.units.flatMap(u => u.items); m.get(b).words.push(...x.words); } });
  T.units.filter(u => u.status === 'published').forEach(u => { const b = u.school_book || '교재 미정', nae = bookKind(b) === 'naesin'; get(b, nae && u.lesson ? u.lesson : u.lesson && !u.title.startsWith(u.lesson) ? u.lesson + ' ' + u.title : u.title, nae ? '내신' : '문법').units.push(u); });
  m.forEach(b => { b.L = [...b.L.values()].sort(num); });
  const G = [...m.values()].sort((a, b) => (b.grp === '내신') - (a.grp === '내신') || num(a, b));
  V.filter(v => !v.id.startsWith('ns:')).forEach(v => G.push({ id: v.title, grp: '어휘', words: v.units.flatMap(u => u.items), L: v.units.map(u => ({ id: u.name, units: [], pack: null, words: u.items })) }));
  G.push({ id: '불규칙동사', grp: '어휘', words: [], L: IV_STAGES.map(s => ({ id: ivStageName(s), units: [], pack: null, verbs: ivStageVerbs(s) })) });
  return G;
}
const bkAreas = L => BK_ALL.filter(a => L.some(l => a === '어휘' ? l.words : a === '불규칙동사' ? l.verbs : l.pack || (a === '문법' && l.units.length)));
function bkGather(book, f, keys) {
  return book.L.filter(l => f.ls.includes(l.id)).flatMap(l => { const ids = new Set(l.units.map(u => u.id)), has = a => f.ar.includes(a);
    return [...(l.pack ? bkPool(l.pack, BK_AR.filter(has), f.lv) : []), ...(has('문법') && ids.size ? bkUnit(T.questions.filter(q => ids.has(q.unit_id)), keys).filter(x => (!keys || x.a.length) && f.lv.includes(x.lv)) : []),
      ...(l.words && has('어휘') ? bkWords(l.words, book.words, f.lv) : []), ...(l.verbs && has('불규칙동사') ? bkVerbs(l.verbs, f.lv) : [])].map(x => ({ ...x, ls: l.id })); });
}
const bkPts = (tot, n) => { const b = Math.floor(tot / n * 2) / 2, k = Math.round((tot - b * n) * 2); return Array.from({ length: n }, (_, i) => b + (i >= n - k ? .5 : 0)); };
const bkWant = f => { const c = (BK_FORMS[f.form] || {}).c || f.c; return { mc: c.mc || 0, sa: c.sa || 0, wr: c.wr || 0 }; };
function bkMake(book, f, used) {
  const F = BK_FORMS[f.form] || BK_FORMS.my, exam = !!F.pt, want = bkWant(f), sum = want.mc + want.sa + want.wr, arW = { 대화문: 2, 본문: 4.5, 문법: 3.5 };
  const weight = x => (exam ? arW[x.ar] || 1 : 1) * (exam && f.lv.length === 3 && x.lv === 'lo' ? .2 : 1);
  let best = null;
  /* 서로 답이 새는 문제를 빼다가 모자라면 몇 번 더 뽑아 봐요 */
  for (let k = 0; k < 15 && (!best || best.n < sum); k++) {
    const pool = bkGather(book, f, T.keys).filter(x => !exam || k > 9 || x.k !== 'mc' || x.c.length === 5), G = {}; let taken = [];
    for (const kd of ['wr', 'sa', 'mc']) { let L = bkPick(pool.filter(x => bkKd(x) === kd), want[kd], { used, weight, five: true, taken }); if (exam && kd === 'wr' && L.length < want.wr) L = L.concat(bkPick(pool.filter(x => bkKd(x) === 'sa'), want.wr - L.length, { used, taken: L })); G[kd] = L; taken = taken.concat(L); }
    if (!best || taken.length > best.n) best = { n: taken.length, G };
  }
  /* 단원 → 영역 순서로, 같은 지문을 쓰는 문제는 붙여 놓아요 */
  const at = x => [f.ls.indexOf(x.ls), BK_ALL.indexOf(x.ar)], sort = A => { const first = new Map(); A.forEach((x, i) => { if (!first.has(x.p || i)) first.set(x.p || i, i); }); return A.map((x, i) => [x, first.get(x.p || i), i]).sort((a, b) => { const p = at(a[0]), q = at(b[0]); return p[0] - q[0] || p[1] - q[1] || a[1] - b[1] || a[2] - b[2]; }).map(x => x[0]); };
  const Q = bkSeal(['mc', 'sa', 'wr'].flatMap(k => sort(best.G[k])));
  if (exam && Q.length) { const a = Q.filter(x => x.k === 'mc'), b = Q.filter(bkWr); [[a, b.length ? F.pt[0] : 100], [b, a.length ? F.pt[1] : 100]].forEach(([A, tot]) => { const P = A.length ? bkPts(tot, A.length) : []; A.slice().sort((x, y) => ['lo', 'mid', 'hi'].indexOf(x.lv) - ['lo', 'mid', 'hi'].indexOf(y.lv)).forEach((x, i) => { x.pt = P[i]; }); }); }
  return Q;
}
function bkHtml(p, what) {
  const Q = p.questions, exam = Q.some(q => q.pt), hd = (l, r) => `<div class="hd"><div><b>스텔라의 심쿵영어</b> · ${l}</div><div>${r}</div></div><h1>${esc(p.title)}</h1>`;
  const part = (q, i) => { const k = exam ? (q.k === 'mc' ? 'mc' : 'wr') : bkKd(q), b = Q[i - 1] && (exam ? (Q[i - 1].k === 'mc' ? 'mc' : 'wr') : bkKd(Q[i - 1])); return k === b ? '' : `<div class="pt">${BK_KD[k]}</div>`; };
  const show = (q, i) => { const n = i + 1, pt = q.pt ? ` <small>[${q.pt}점]</small>` : ''; let same = 0; if (q.p && (i === 0 || Q[i - 1].p !== q.p)) { same = 1; while (Q[i + same] && Q[i + same].p === q.p) same++; }
    const box = same ? `<div class="ps">${same > 1 ? `<div class="rg">[${n}~${n + same - 1}] 다음을 읽고 물음에 답하세요.</div>` : ''}<div class="bx">${bkText(q.p)}</div></div>` : '';
    const say = q.s && (q.k !== 'mc' || /[은는]\?$|[○✕]|무슨 뜻/.test(q.s)) && !/^(조건 영작|틀린 곳 고치기)$/.test(q.s) ? `<div class="sy">${esc(q.s)}</div>` : '';
    const body = q.k === 'mc' ? `<div class="o ${q.c.every(c => c.length < 9) ? 'in' : ''}">${q.c.map((c, j) => `<div>${/^[①-⑤]/.test(c) ? bkText(c) : BK_NO[j] + ' <span>' + bkText(c) + '</span>'}</div>`).join('')}</div>`
      : q.k === 'or' ? (q.col ? `<div class="o">${q.m.map((j, x) => `<div>(${BK_ABC[x]}) <span>${esc(q.t[j])}</span></div>`).join('')}</div><div class="ln"></div>` : `<div class="k">( ${q.m.map(j => esc(q.t[j])).join(' / ')} )</div><div class="ln"></div>`)
      : `${q.h && q.lv === 'mid' && !q.qid ? `<div class="k">힌트: ${esc(q.h)}</div>` : ''}<div class="ln ${bkKd(q) === 'sa' ? 'sh' : ''}"></div>`;
    return `${part(q, i)}${box}<div class="c"><div class="t"><span class="n">${n}</span><div>${say}${bkText(q.q.replace(/\n\n/g, '\n')).replace(/<br>|$/, m => pt + m)}</div></div>${body}</div>`; };
  const ans = q => q.k === 'mc' ? (/^[①-⑤]/.test(q.a[0]) ? bkText(q.a[0]) : `${BK_NO[q.c.indexOf(q.a[0])]} ${bkText(q.a[0])}`) : q.col ? q.t.map((_, j) => `(${BK_ABC[q.m.indexOf(j)]})`).join(' – ') : bkText(q.a[0]) + (q.k === 'ty' && q.a.length > 1 ? ` <small>인정: ${q.a.slice(1).map(esc).join(' / ')}</small>` : '');
  const a = hd('확인 문제', `이름 <span class="nm"></span> 날짜 <span class="nm"></span> 점수 <span class="nm"></span> / ${exam ? 100 : Q.length}`) + `<div class="cols">${Q.map(show).join('')}</div>`;
  const b = hd('정답과 해설', `모두 ${Q.length}문제 · 만든 날 ${esc(fmtDT(p.created_at))}`) + `<div class="cols">${Q.map((q, i) => `${part(q, i)}<div class="a"><span class="n">${i + 1}</span><b>${ans(q)}</b> <small>${esc(q.ar)} · ${{ lo: '하', mid: '중', hi: '상' }[q.lv]}${q.pt ? ` · ${q.pt}점` : ''}</small>${q.e ? `<div class="k">${bkText(q.e)}</div>` : ''}</div>`).join('')}</div>`;
  return what === 'q' ? a : what === 'a' ? b : a + '<div class="pb"></div>' + b;
}
const BK_CSS = `.hd{display:flex;justify-content:space-between;align-items:flex-end;font-size:9.5pt;border-bottom:1.5px solid #d4544b;padding-bottom:3px;gap:10px}.nm{display:inline-block;min-width:62px;border-bottom:1px solid #999;margin-right:6px}
  h1{font-size:13pt;margin:6px 0 8px}.cols{column-count:2;column-gap:8mm;column-rule:1px solid #e5e5e5}.n{color:#d4544b;font-weight:700;min-width:22px;flex:none;display:inline-block}small{color:#666;font-size:8.5pt;font-weight:400}
  .pt{font-size:10.5pt;font-weight:700;padding:3px 8px;margin:4px 0 6px;background:#f3f4f6;border-radius:4px;break-after:avoid}
  .c{break-inside:avoid;padding:5px 0 13px;font-size:10pt}.t{display:flex}.t>div{flex:1;min-width:0}.sy{color:#555;font-size:9pt}.o{padding:3px 0 0 22px}.o>div{display:flex;gap:5px;padding:1px 0}.o.in{display:flex;flex-wrap:wrap;gap:1px 16px}.k{padding-left:22px;color:#444;font-size:9pt}
  .ln{margin:0 0 0 22px;height:30px;border-bottom:1px solid #777}.ln.sh{width:45%}.ps{padding:4px 0;break-inside:avoid;break-after:avoid}.rg{font-weight:700;font-size:9.5pt;padding-bottom:3px;break-after:avoid}.bx{border:1px solid #999;border-radius:4px;padding:7px 9px;font-size:10pt;line-height:1.6;break-inside:avoid}.a{break-inside:avoid;padding:3px 0;font-size:9.5pt}.pb{break-after:page}`;
const bkPrint = (p, what, win) => vtOpenPrint(p.title + (what === 'a' ? ' 정답과 해설' : ''), bkHtml(p, what), BK_CSS, win);
const bkPapers = () => (VP.all || []).filter(p => p.spec.kind === 'bank');
const bkCount = Q => Object.entries(BK_KD).map(([k, n]) => [n, Q.filter(q => bkKd(q) === k).length]).filter(x => x[1]).map(x => x.join(' ')).join(' · ');
async function bkCreate(f) {
  const book = bkBooks().find(b => b.id === f.book); if (!book) return toast('교재를 찾을 수 없어요');
  const win = window.open('', '_blank'); if (!win) return toast('팝업이 막혀 있어요. 브라우저 주소창 옆에서 팝업을 허용해 주세요.', 5000);
  try {
    if (!Object.keys(T.keys).length) await loadKeys();
    const used = new Map(); if (f.fresh) bkPapers().forEach(p => p.questions.forEach(q => used.set(q.id, (used.get(q.id) || 0) + 1)));
    const qs = bkMake(book, f, used); if (!qs.length) { win.close(); return toast('고른 범위에 낼 수 있는 문제가 없어요'); }
    const n = f.ls.length, base = `${book.id} · ${n < 3 ? f.ls.join(', ') : `${f.ls[0]} 외 ${n - 1}개`} · ${f.lv.map(l => ({ lo: '하', mid: '중', hi: '상' }[l])).join('')}`, no = bkPapers().filter(p => p.title === base || p.title.startsWith(base + ' (')).length + 1;
    const { data, error } = await S.sb.from('vocab_papers').insert({ title: no > 1 ? `${base} (${no}회)` : base, spec: { ...f, kind: 'bank' }, questions: qs }).select().single(); if (error) throw error;
    VP.all.unshift(data); bkPrint(data, '', win); const w = bkWant(f);
    toast(qs.length < w.mc + w.sa + w.wr ? `고른 범위에서 겹치지 않게 뽑으니 ${qs.length}문제예요. 저장했어요` : `${qs.length}문제 시험지와 정답지를 저장했어요`, 4000);
  } catch (e) { win.close(); return toast('시험지를 만들지 못했어요. ' + errText(e), 5000); }
  if (T.tab === 'bank' && $('#bkgo')) bkDraw();
}
async function bkTab() {
  const tb = $('#tb'); tb.innerHTML = '<p class="muted">문제은행을 불러오는 중…</p>';
  try { if (!VT.loaded) await loadVT(); if (!VP.all) await vpLoad(); const r = await S.sb.from('bank_runs').select('*').order('created_at', { ascending: false }).limit(300); BK.runs = r.error ? [] : r.data || []; }
  catch (e) { tb.innerHTML = `<div class="card">문제은행을 불러오지 못했어요. ${esc(errText(e))}</div>`; return; }
  if (tb.isConnected && T.tab === 'bank') bkDraw();
}
function bkDraw() {
  const tb = $('#tb'), books = bkBooks(), pick0 = b => { const L = b.L.filter(l => l.pack)[0] || b.L[0]; return { book: b.id, ls: [L.id], ar: bkAreas([L]) }; };
  if (!BK.f) BK.f = { ...pick0(books[0]), lv: ['mid'], form: 'my', c: { mc: 12, sa: 4, wr: 4 }, fresh: true };
  const f = BK.f, bk = books.find(b => b.id === f.book) || books[0]; if (bk.id !== f.book) Object.assign(f, pick0(bk));
  const sel = bk.L.filter(l => f.ls.includes(l.id)), can = bkAreas(sel.length ? sel : bk.L); f.ar = f.ar.filter(a => can.includes(a)); if (!f.ar.length) f.ar = can.slice();
  const P = bkPapers(), shown = P.slice(0, BK.more ? 500 : 20), exam = f.form !== 'my', want = bkWant(f), have = { mc: 0, sa: 0, wr: 0 }; bkGather(bk, f).forEach(x => have[bkKd(x)]++);
  const runs = BK.runs.filter(r => T.sById[r.student_id]), nm = ref => { if (ref[0] === 'p') { const p = nsPack(ref.slice(2)); return p ? `${p.book} ${p.grade} ${p.lesson}` : ref; } const u = T.units.find(u => u.id === ref.slice(2)); return u ? unitLabel(u) : '지운 단원'; };
  tb.innerHTML = `<div class="card"><h2 style="margin:0 0 4px">🗂 문제 내기</h2><p class="muted">누를 때마다 문제가 새로 뽑혀요. 문제지와 정답지는 아래 목록에 자동으로 저장돼요.</p>
    <label for="bkb1">교재</label><select id="bkb1">${['내신', '문법', '어휘'].map(g => `<optgroup label="${g}">${books.filter(b => b.grp === g).map(b => `<option ${b === bk ? 'selected' : ''}>${esc(b.id)}</option>`).join('')}</optgroup>`).join('')}</select>
    <label style="margin-top:10px">단원 <button class="btn ghost small" id="bkal" type="button">전체 고르기·풀기</button></label><div class="uchips" id="bkls" style="max-height:260px;overflow:auto">${bk.L.map(l => `<label class="uchip pickable wide"><input type="checkbox" value="${esc(l.id)}" ${f.ls.includes(l.id) ? 'checked' : ''}><span>${esc(l.id)}</span></label>`).join('')}</div>
    ${can.length > 1 ? `<label style="margin-top:10px">영역</label><div class="picks" id="bkar">${can.map(a => `<label class="pick"><input type="checkbox" value="${a}" ${f.ar.includes(a) ? 'checked' : ''}> ${a}</label>`).join('')}</div>` : ''}
    <label style="margin-top:10px">난이도 (여러 개 고르면 섞여요)</label><div class="picks" id="bklv">${Object.entries(NS_LV).map(([k, n]) => `<label class="pick"><input type="checkbox" value="${k}" ${f.lv.includes(k) ? 'checked' : ''}> ${n}</label>`).join('')}</div>
    <label for="bkfm" style="margin-top:10px">시험 형식</label><select id="bkfm">${Object.entries(BK_FORMS).map(([k, v]) => `<option value="${k}" ${f.form === k ? 'selected' : ''}>${v.n}</option>`).join('')}</select>
    <div class="setgrid" style="margin-top:10px">${Object.entries(BK_KD).map(([k, n]) => `<div><label for="bkn_${k}">${n} 문제 수</label><input type="number" id="bkn_${k}" min="0" max="50" value="${want[k]}" ${exam ? 'disabled' : ''}><div class="tiny">${have[k] ? `고를 수 있는 문제 ${have[k]}개` : '이 범위에는 없어요'}</div></div>`).join('')}</div>
    <div style="margin-top:10px"><label class="pick"><input type="checkbox" id="bkfr" ${f.fresh ? 'checked' : ''}> 전에 안 낸 문제부터 뽑기</label></div>
    <div class="row" style="margin-top:12px"><button class="btn" id="bkgo">시험지 만들고 인쇄</button></div></div>
    <h2 class="sect">저장된 시험지 ${P.length}개</h2>${shown.map(p => `<div class="card" style="padding:12px 16px"><div class="row between"><div><b>${esc(p.title)}</b><div class="tiny">${fmtDT(p.created_at)} · ${p.questions.length}문제 · ${bkCount(p.questions)}</div></div>
      <div class="row"><button class="btn small" data-bq="${p.id}">문제지</button><button class="btn small" data-ba="${p.id}">정답지</button><button class="btn small ghost" data-br="${p.id}">같은 범위로 새로</button><button class="btn small ghost" data-bd="${p.id}" style="color:#dc2626">삭제</button></div></div></div>`).join('') || '<div class="card muted">아직 만든 시험지가 없어요.</div>'}${P.length > shown.length ? '<button class="btn ghost" id="bkmr">더 보기</button>' : ''}
    <h2 class="sect">학생 복습 기록</h2><div class="card">${runs.length ? `<div class="tablewrap"><table><thead><tr><th>학생</th><th>단원</th><th>영역·난이도</th><th>점수</th><th>푼 때</th></tr></thead><tbody>${runs.slice(0, 40).map(r => `<tr><td>${esc(T.sById[r.student_id].name)}</td><td>${esc(nm(r.ref))}</td><td>${esc(r.area)} ${NS_LV[r.level] || ''}</td><td>${Math.round(r.ok / r.n * 100)}점 (${r.ok}/${r.n})</td><td>${fmtDT(r.created_at)}</td></tr>`).join('')}</tbody></table></div>` : '<p class="muted">아직 복습한 학생이 없어요. 학생은 온라인 학습을 마친 단원에서 풀 수 있어요.</p>'}</div>`;
  const on = id => [...tb.querySelectorAll(id + ' input:checked')].map(i => i.value);
  const keep = () => { if (!exam) for (const k in BK_KD) f.c[k] = Math.max(0, Math.min(50, Math.floor(+$('#bkn_' + k).value) || 0)); f.ls = on('#bkls'); if ($('#bkar')) f.ar = on('#bkar'); f.lv = on('#bklv'); f.form = $('#bkfm').value; f.fresh = $('#bkfr').checked; };
  const redo = () => { const y = $('#bkls').scrollTop; keep(); bkDraw(); $('#bkls').scrollTop = y; };
  $('#bkb1').onchange = e => { keep(); Object.assign(f, pick0(books.find(b => b.id === e.target.value))); bkDraw(); };
  $('#bkls').onchange = $('#bkfm').onchange = $('#bklv').onchange = redo; if ($('#bkar')) $('#bkar').onchange = redo;
  $('#bkal').onclick = () => { const I = [...tb.querySelectorAll('#bkls input')], v = !I.every(i => i.checked); I.forEach(i => { i.checked = v; }); redo(); };
  const busy = async (b, spec) => { b.disabled = true; try { await bkCreate(spec); } finally { b.disabled = false; } };
  $('#bkgo').onclick = e => { keep(); const w = bkWant(f); if (!f.ls.length || !f.lv.length || !(w.mc + w.sa + w.wr)) return toast(!f.ls.length ? '단원을 골라 주세요' : !f.lv.length ? '난이도를 골라 주세요' : '문제 수를 적어 주세요'); busy(e.target, JSON.parse(JSON.stringify(f))); };
  if ($('#bkmr')) $('#bkmr').onclick = () => { BK.more = true; bkDraw(); };
  const of = id => P.find(p => p.id === id), each = (k, fn) => tb.querySelectorAll(`[data-${k}]`).forEach(b => b.onclick = () => fn(of(b.getAttribute('data-' + k)), b));
  each('bq', p => bkPrint(p, 'q')); each('ba', p => bkPrint(p, 'a')); each('br', (p, b) => busy(b, p.spec));
  each('bd', async p => { if (!confirm(`「${p.title}」 시험지와 정답지를 삭제할까요? 되돌릴 수 없어요.`)) return; const { error } = await S.sb.from('vocab_papers').delete().eq('id', p.id); if (error) return toast(errText(error), 4000); VP.all = VP.all.filter(x => x !== p); toast('삭제했어요'); bkDraw(); });
}
