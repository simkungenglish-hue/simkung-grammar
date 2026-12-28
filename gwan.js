/* 심쿵에듀 - 초등관 / 중등관 / 고등관.
   배정한 교재가 어느 관 것인지로 정해요. 로그인·배정·기록은 바꾸지 않고 화면에서 골라 보여 주기만 해요.
   영어구구단·불규칙동사는 세 관에 모두 보여요. 새 문법 교재는 이름에 '고1'·'고등' / '초5'·'초등'이 있으면 그 관, 없으면 중등관이에요.
   고등학생은 부트캠프처럼 중학 과정 교재를 배정받아도 모두 고등관에 함께 보여요. */
'use strict';
const GW = ['초등', '중등', '고등'];
const GW_ICON = { 초등: '🌱', 중등: '📘', 고등: '🎓' };
const gwOfBook = b => { const s = String(b || ''); return /고등|고\s?[1-3]/.test(s) ? '고등' : /초등|초\s?[1-6]|EGU/.test(s) ? '초등' : '중등'; };
const gwOfGrade = g => ({ 초: '초등', 고: '고등' })[String(g || '').trim().charAt(0)] || '중등';
/* 배정한 교재들이 속한 관. 아직 교재가 없으면(구구단·불규칙동사만 있을 때도) 학년으로 정해요 */
const gwList = (bands, grade) => { const s = new Set(bands), l = GW.filter(g => s.has(g)); return l.length ? l : [gwOfGrade(grade)]; };
/* 화면을 그리는 동안만 자료를 바꿔 끼우고 바로 되돌려요 */
function gwSwap(list, fn) {
  const old = list.map(([o, k]) => o[k]);
  list.forEach(([o, k, v]) => { o[k] = v; });
  try { return fn(); } finally { list.forEach(([o, k], i) => { o[k] = old[i]; }); }
}
(function () {
  const st = document.createElement('style');
  st.textContent = '.gwbar{display:flex;gap:8px;margin:0 0 12px}.gwbar button,.gwbar b{flex:1;font:inherit;font-weight:800;font-size:1.02rem;padding:12px 8px;border-radius:14px;border:2px solid #c7d2fe;background:#fff;color:#4338ca;text-align:center}.gwbar button{cursor:pointer}.gwbar button.on{background:#4338ca;border-color:#4338ca;color:#fff}'
    + '.gwbar b{flex:none;padding:7px 16px;border-radius:99px;font-size:.95rem;background:#eef2ff}.gwmore{margin-top:14px}.gwmore .row{gap:6px;margin-top:8px;flex-wrap:wrap}';
  document.head.appendChild(st);
})();

/* ---------- 학생 화면 ---------- */
const gwHi = () => gwOfGrade((S.profile || {}).grade) === '고등';
const gwStuAsgBand = a => gwHi() ? '고등' : gwOfBook((a.units || {}).school_book);
const gwVocBand = a => gwHi() ? '고등' : vBand(vBook(a.book_id));
function gwMine(asgOnly) {
  const v = typeof VS !== 'undefined' && VS.ok ? VS.asg.map(gwVocBand) : [];
  const p = typeof PS !== 'undefined' && Array.isArray(PS.asg) && PS.asg.length ? [gwHi() ? '고등' : '중등'] : [];
  const gr = String((S.profile || {}).grade || '').trim(), n = !asgOnly && gr && (ST.videos || []).some(x => x.school_book && x.school_book.trim().endsWith(gr)) ? [gwOfGrade(gr)] : [];   // 내 학년 내신 영상이 있으면 그 관도 열어요
  return gwList(ST.asg.map(gwStuAsgBand).concat(v, p, n), gr);
}
function gwCur() {
  if (ST.gw) return ST.gw;   // 그리는 중에는 정해 둔 관 그대로
  const l = gwMine(); let k = null;
  try { k = localStorage.getItem('gw_' + S.user.id); } catch (e) { /* 저장이 막힌 기기는 학년으로 정해요 */ }
  if (l.includes(k)) return k;
  const g = gwOfGrade((S.profile || {}).grade), a = gwMine(true);   // 처음에는 배정된 공부가 있는 관부터 (영상만 있는 관은 나중에)
  return a.includes(g) ? g : a[a.length - 1];
}
function gwStu(fn) {
  const g = gwCur(), asg = ST.asg.filter(a => gwStuAsgBand(a) === g), sw = [[ST, 'gw', g], [ST, 'asg', asg], [ST, 'bootcamp', !!ST.bootcamp && g === (gwHi() ? '고등' : '중등')]];
  if (typeof VS !== 'undefined' && VS.ok) {
    const bk = new Set(VS.books.filter(b => gwHi() || vBand(b) === g).map(b => b.id)), us = new Set(VS.units.filter(u => bk.has(u.book_id)).map(u => u.id));
    sw.push([VS, 'asg', VS.asg.filter(a => gwVocBand(a) === g)], [VS, 'items', VS.items.filter(i => us.has(i.unit_id))]);
  }
  if (typeof PS !== 'undefined' && g !== '중등' && !gwHi()) sw.push([PS, 'asg', []]);
  return gwSwap(sw, fn);
}
(function () {
  const _lib = myLib;
  myLib = function () { const g = gwCur(); return _lib.apply(this, arguments).filter(v => gwHi() || gwOfBook(v.school_book) === g); };
  const _home = studentHome;
  studentHome = function () {
    const g = gwCur(), l = gwMine(), args = arguments;
    const [nG, nV] = gwStu(() => { _home.apply(this, args); return [ST.asg.length, typeof VS !== 'undefined' && VS.ok ? VS.asg.length : 0]; });
    const top = document.querySelector('.s2-hero') || document.querySelector('#main h1'); if (!top) return;
    top.insertAdjacentHTML('beforebegin', `<div class="gwbar noprint">${l.length > 1 ? l.map(x => `<button type="button" data-gw="${x}" class="${x === g ? 'on' : ''}">${GW_ICON[x]} ${x}관</button>`).join('') : `<b>${GW_ICON[g]} ${g}관</b>`}</div>`);
    document.querySelectorAll('.gwbar [data-gw]').forEach(b => b.onclick = () => { try { localStorage.setItem('gw_' + S.user.id, b.dataset.gw); } catch (e) { /* 이번만 못 기억해요 */ } studentHome(); });
    if (!nG && nV) {   // 문법 없이 어휘만 배정한 관: "모두 끝냈어요" 같은 문법 안내는 빼요
      const now = document.querySelector('.s2-now'); if (now) now.remove();
      const sub = document.querySelector('.s2-hero .sub'); if (sub && /모두 끝냈/.test(sub.textContent)) sub.textContent = '오늘도 한 걸음씩, 가 볼까요? 🚀';
      document.querySelectorAll('.s2-sec').forEach(s => { if (/오늘의 미션/.test(s.textContent)) { const n = s.nextElementSibling; if (n && n.classList.contains('s2-done')) n.remove(); s.remove(); } });
    }
  };
  if (typeof vocabHome === 'function') { const _v = vocabHome; vocabHome = function () { return gwStu(() => _v.apply(this, arguments)); }; }
  if (typeof vReviewStart === 'function') { const _r = vReviewStart; vReviewStart = function () { return gwStu(() => _r.apply(this, arguments)); }; }
  const _nh = naesinHub; naesinHub = function () { return gwStu(() => _nh.apply(this, arguments)); };
  const _nk = naesinKind; naesinKind = function () { return gwStu(() => _nk.apply(this, arguments)); };
  const _lv = libView; libView = function () { return gwStu(() => _lv.apply(this, arguments)); };
  const _w = wrongNote; wrongNote = function () { return gwStu(() => _w.apply(this, arguments)); };
})();

/* ---------- 선생님 화면 ---------- */
(function () {
  const KEY = 'gwTeacher';
  T.gwan = '';
  try { const k = localStorage.getItem(KEY); if (GW.includes(k) && !/^#a-voc~/.test(location.hash || '')) T.gwan = k; } catch (e) { /* 전체로 열어요 */ }
  const uBand = u => gwOfBook((u || {}).school_book), hi = sid => gwOfGrade((T.sById[sid] || {}).grade) === '고등';   // 고등학생의 배정은 어느 교재든 고등관
  const aBand = a => hi(a.student_id) ? '고등' : uBand(T.uById[a.unit_id]), vaBand = a => hi(a.student_id) ? '고등' : vBand(vtBook(a.book_id)), paBand = a => hi(a.student_id) ? '고등' : '중등';
  const bandsOf = s => { const ar = stuArchSet(s.id), on = a => a.student_id === s.id;   // 학습 종료한 교재는 빼요
    return gwList(T.asg.filter(a => on(a) && !ar.has((T.uById[a.unit_id] || {}).school_book)).map(aBand).concat(VT.asg.filter(a => on(a) && !ar.has(stuArchKey.v(a.book_id))).map(vaBand), PT.asg.filter(on).map(paBand)), s.grade); };
  T.gwBands = bandsOf;   // 원장님 화면 정리(tmenu.js)에서 써요
  T.gwanHas = t => { if (!T.gwan) return true; const a = T.asg.find(x => x.id === t.assignment_id); return !a || aBand(a) === T.gwan; };   // 채점 대기에서 써요
  function view(fn, allStu, sid) {
    const g = T.gwan; if (!g) return fn();
    const all = g === '고등' && hi(sid), ub = new Set(g === '고등' ? T.asg.filter(a => hi(a.student_id)).map(a => (T.uById[a.unit_id] || {}).school_book) : []), vb = new Set(g === '고등' ? VT.asg.filter(a => hi(a.student_id)).map(a => a.book_id) : []);   // 고등학생이 쓰는 중학 과정 교재도 고등관에 넣어요
    const sw = [[T, 'asg', T.asg.filter(a => aBand(a) === g)], [T, 'units', T.units.filter(u => all || uBand(u) === g || ub.has(u.school_book))], [T, 'covers', Object.fromEntries(Object.entries(T.covers || {}).filter(([b]) => all || gwOfBook(b) === g || ub.has(b)))],
      [VT, 'books', VT.books.filter(b => all || vBand(b) === g || vb.has(b.id))], [VT, 'asg', VT.asg.filter(a => vaBand(a) === g)], [VT, 'band', all ? VT.band : g], [PT, 'asg', PT.asg.filter(a => paBand(a) === g)]];
    if (!allStu) sw.push([T, 'students', T.students.filter(s => bandsOf(s).includes(g))]);
    return gwSwap(sw, fn);
  }
  const _draw = drawTeacher;
  drawTeacher = function () {
    _draw.apply(this, arguments);
    const at = document.querySelector('.areabar') || document.querySelector('.tshell'); if (!at) return;
    at.insertAdjacentHTML('beforebegin', `<div class="gwbar noprint">${[''].concat(GW).map(g => `<button type="button" data-tgw="${g}" class="${T.gwan === g ? 'on' : ''}">${g ? GW_ICON[g] + ' ' + g + '관' : '전체'}</button>`).join('')}</div>`);
    const pt = document.querySelector('.side [data-t="naesin"]'); if (pt && T.gwan && T.gwan !== '중등') pt.remove();
    document.querySelectorAll('[data-tgw]').forEach(b => b.onclick = () => {
      T.gwan = b.dataset.tgw; T.stuSid = null; T.view = null; QB = QU = QS = null; VT.bookId = null;
      if (T.tab === 'naesin' && T.gwan && T.gwan !== '중등') T.tab = 'today';
      try { localStorage.setItem(KEY, T.gwan); } catch (e) { /* 이번만 못 기억해요 */ }
      drawTeacher();
    });
  };
  const _today = tabToday;
  tabToday = function () {
    const args = arguments, at = T.gwan ? T.attempts.filter(T.gwanHas) : T.attempts, by = new Map();
    if (T.gwan) at.forEach(a => { if (!by.has(a.student_id)) by.set(a.student_id, []); by.get(a.student_id).push(a); });
    const r = gwSwap(T.gwan ? [[T, 'attempts', at], [T, 'byStu', by]] : [], () => view(() => _today.apply(this, args))), tb = document.getElementById('tb');
    if (!T.gwan || !tb) return r;
    const rest = T.students.filter(s => !bandsOf(s).includes(T.gwan)), g = tb.querySelector('.sgrid');
    if (g && rest.length) g.insertAdjacentHTML('afterend', `<div class="card gwmore"><b>${T.gwan}관 교재를 아직 배정하지 않은 학생</b><div class="tiny">이름을 눌러 ${T.gwan} 교재를 배정하면 학생 화면에 ${T.gwan}관이 열려요.</div><div class="row">${rest.map(s => `<button class="btn small ghost" data-stuopen="${s.id}">${esc(s.name)} · ${esc(s.grade)}</button>`).join('')}</div></div>`);
    return r;
  };
  const _stu = stuView;
  stuView = function (sid) {
    const r = view(() => _stu.apply(this, arguments), false, sid);
    if ((T.gwan === '초등' || T.gwan === '고등') && T.stuSid) document.querySelectorAll('#padd,[data-clickbtn="padd"]').forEach(x => { x.style.display = 'none'; });   // 내신 본문은 중등관에만 있어요
    return r;
  };
  const _rows = progressRows; progressRows = function (sid) { return view(() => _rows.apply(this, arguments), true, sid); };
  const _stus = tabStudents; tabStudents = function () { return T.view ? _stus.apply(this, arguments) : view(() => _stus.apply(this, arguments)); };   // 리포트는 배운 것을 모두 담아요
  const none = what => toast(`${T.gwan}관에는 아직 ${what}가 없어요. 위에서 다른 관을 눌러 주세요.`, 4000);
  const _ga = stuGAssign; stuGAssign = function (sid) { return view(() => T.units.length ? _ga.apply(this, arguments) : none('문법 교재'), true, sid); };
  const _va = stuVAssign; stuVAssign = function (sid) { return view(() => !T.gwan || VT.books.some(b => b.status === 'published') ? _va.apply(this, arguments) : none('단어장 교재'), true, sid); };
  const _asg = tabAssign; tabAssign = function () { return view(() => _asg.apply(this, arguments), true); };
  const _q = tabQuestions;
  tabQuestions = async function () {
    const r = await _q.apply(this, arguments);
    if (T.gwan && T.tab === 'questions') {
      document.querySelectorAll('#tb .qcard[data-book]').forEach(c => { if (gwOfBook(c.dataset.book) !== T.gwan) c.remove(); });
      document.querySelectorAll('#tb .qroot').forEach(g => { if (!g.children.length) { const t = g.previousElementSibling; if (t && t.tagName === 'H3') t.remove(); g.remove(); } });
    }
    return r;
  };
  const _now = vtNow;
  vtNow = function () { view(() => _now.apply(this, arguments)); if (T.gwan) document.querySelectorAll('[data-nb]').forEach(b => b.remove()); };
  const _vas = vtAssign; vtAssign = function () { return view(() => _vas.apply(this, arguments), true); };
  const _vb = vtBooks;
  vtBooks = function () { view(() => _vb.apply(this, arguments), true); if (T.gwan) document.querySelectorAll('#vb .vt-track').forEach(t => { if (!t.querySelector('h2').textContent.startsWith(T.gwan)) t.remove(); }); };
  const _vid = tabVideos;
  tabVideos = async function () {
    if (!T.gwan) return _vid.apply(this, arguments);
    if (!TV.vids.length) await tvLoad();
    const ok = b => gwOfBook(b) === T.gwan && (!T.area || T.area === 'voc' || (bookKind(b) === 'naesin') === (T.area === 'nae'));
    if (!TV.book || !ok(TV.book)) {
      const n = {}; TV.vids.forEach(v => { if (v.school_book && ok(v.school_book)) n[v.school_book] = (n[v.school_book] || 0) + 1; });
      const b = Object.keys(n).sort((x, y) => n[y] - n[x])[0];
      if (!b) { $('#tb').innerHTML = `<div class="card muted">${T.gwan}관에는 아직 영상이 없어요.</div>`; return; }
      TV.book = b;
    }
    const r = await _vid.apply(this, arguments);
    if (T.gwan && T.tab === 'videos') document.querySelectorAll('#tb [data-tvb]').forEach(b => { if (gwOfBook(b.dataset.tvb) !== T.gwan) b.remove(); });
    return r;
  };
})();
