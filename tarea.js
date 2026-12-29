/* 심쿵에듀 - 선생님 화면을 문법 / 내신 / 어휘로 나눠 보기.
   위쪽 단추로 바꾸거나 주소 뒤에 #a-gram · #a-nae · #a-voc 를 붙여 바로 열어요. #a-voc~단어장이름 이면 그 단어장 배정 창까지 열려요.
   화면에서 골라 보여 주기만 해요. 배정·기록은 그대로예요. */
'use strict';
(function () {
  const AREAS = [['', '전체'], ['gram', '문법'], ['nae', '내신'], ['voc', '어휘']];
  const TABSET = { gram: ['today', 'review', 'bank', 'questions', 'videos'], nae: ['today', 'review', 'bank', 'questions', 'videos'], voc: ['vocab', 'bank', 'today'] };
  const TABNAME = { today: '학생별 현황·배정' };
  const h = /^#a-(gram|nae|voc)(?:~(.+))?$/.exec(location.hash || '');
  T.area = h ? h[1] : '';
  let openBook = '';
  try { openBook = h && h[1] === 'voc' && h[2] ? decodeURIComponent(h[2]) : ''; } catch (e) { /* 주소가 깨졌으면 어휘 화면만 열어요 */ }
  if (T.area) T.tab = TABSET[T.area][0];

  const kindArea = b => bookKind(b) === 'naesin' ? 'nae' : 'gram';
  const areaOfAsg = a => kindArea(((T.uById[a.unit_id] || {}).school_book) || '교재 미정');
  const inArea = t => { if (T.gwanHas && !T.gwanHas(t)) return false; if (!T.area) return true; const a = T.asg.find(x => x.id === t.assignment_id); return !a || areaOfAsg(a) === T.area; };   // 어느 교재인지 모르는 답안은 숨기지 않아요
  const setHash = () => { try { history.replaceState(null, '', location.pathname + location.search + (T.area ? '#a-' + T.area : '')); } catch (e) { /* 주소 표시만 못 바꿔요 */ } };

  const st = document.createElement('style');
  st.textContent = '.areabar{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}.areabar button{font:inherit;font-weight:700;padding:8px 18px;border-radius:99px;border:1px solid #cbd5e1;background:#fff;color:#475569;cursor:pointer}.areabar button.on{background:#4f46e5;border-color:#4f46e5;color:#fff}'
    + ['nae', 'voc'].map(k => ['ggset', 'ggempty', 'ggcard', 'ggbank'].map(i => `body[data-eduarea="${k}"] #${i}`).join(',')).join(',') + '{display:none!important}';   // 영어구구단은 늦게 그려져서 모양으로 숨겨요
  document.head.appendChild(st);

  const _draw = drawTeacher;
  drawTeacher = function () {
    const set = TABSET[T.area];
    document.body.dataset.eduarea = T.area;
    if (set && !set.includes(T.tab) && T.tab !== 'students') T.tab = set[0];   // 학생 리포트는 어느 영역에서든 열려요
    _draw.apply(this, arguments);
    const sh = document.querySelector('.tshell'); if (!sh) return;
    if (set) {
      const nav = sh.querySelector('.side');
      nav.querySelectorAll('[data-t]').forEach(b => { const k = b.dataset.t; if (!set.includes(k)) b.remove(); else if (TABNAME[k]) b.querySelector('.tn').textContent = TABNAME[k]; });
      set.forEach(k => { const b = nav.querySelector(`[data-t="${k}"]`); if (b) nav.appendChild(b); });
    }
    sh.insertAdjacentHTML('beforebegin', `<div class="areabar noprint">${AREAS.map(([k, n]) => `<button type="button" data-area="${k}" class="${T.area === k ? 'on' : ''}">${n}</button>`).join('')}</div>`);
    const bd = sh.querySelector('[data-t="review"] .badge');
    if ((set || T.gwan) && bd) { const n = T.attempts.filter(a => a.status === 'needs_review' && inArea(a)).length; if (n) bd.textContent = n; else bd.remove(); }
    document.querySelectorAll('.areabar [data-area]').forEach(b => b.onclick = () => { T.area = b.dataset.area; T.tab = T.area ? TABSET[T.area][0] : 'today'; T.stuSid = null; T.view = null; setHash(); drawTeacher(); });
  };

  /* 학생 카드의 진행 칩: 고른 영역 것만 */
  const _rows = progressRows;
  progressRows = function (sid) {
    if (!T.area) return _rows.apply(this, arguments);
    const all = T.asg;
    let html;
    if (T.area !== 'voc') T.asg = all.filter(a => areaOfAsg(a) === T.area);
    try { html = _rows.apply(this, arguments); } finally { T.asg = all; }
    const box = document.createElement('div'); box.innerHTML = html;
    const keep = { gram: /문법|구구단/, nae: /문법/, voc: /어휘|불규칙/ }[T.area];
    box.querySelectorAll('.sgchip').forEach(c => { if (!keep.test(c.textContent)) c.remove(); else if (T.area === 'nae') c.innerHTML = c.innerHTML.replace('문법', '내신 문법'); });
    return box.innerHTML;
  };

  /* 학생 화면: 고른 영역의 교재 카드와 배정 단추만 */
  const areaOfCard = c => {
    const t = (c.querySelector('.alb') || {}).textContent || '', nm = ((c.querySelector('.bkg-i > b') || {}).textContent || '').trim();
    if (/본문/.test(t)) return 'nae';
    if (/어휘|불규칙/.test(t) || nm === '불규칙동사') return 'voc';
    if (/구구단/.test(t)) return 'gram';
    if (T.units.some(u => (u.school_book || '교재 미정') === nm)) return kindArea(nm);
    return VT.books.some(b => b.title === nm) ? 'voc' : 'nae';
  };
  const _stu = stuView;
  stuView = function () {
    const r = _stu.apply(this, arguments);
    const tb = document.getElementById('tb'); if (!T.area || !tb || !T.stuSid) return r;
    tb.querySelectorAll('.bkgrp').forEach(c => { if (areaOfCard(c) !== T.area) c.remove(); });
    const btn = { vadd: ['voc'], ivset: ['voc'], gadd: ['gram', 'nae'], padd: PT.ok ? ['nae'] : [] };
    Object.keys(btn).forEach(k => { if (btn[k].includes(T.area)) return; const b = document.getElementById(k); if (b) b.style.display = 'none'; tb.querySelectorAll(`[data-clickbtn="${k}"]`).forEach(x => x.remove()); });
    const g = document.getElementById('gadd'); if (g && T.area === 'nae') g.textContent = '+ 내신 단원';
    if (T.area === 'nae') tb.querySelectorAll('[data-clickbtn="gadd"]').forEach(x => { x.firstChild.textContent = '📗 내신 단원'; });
    tb.querySelectorAll('.archsec').forEach(a => { const n = a.querySelectorAll('.bkgrp').length; if (!n) a.remove(); else { const s = a.querySelector('summary'); s.innerHTML = s.innerHTML.replace(/교재 \d+개/, `교재 ${n}개`); } });
    const grid = tb.querySelector('.stu-sec + .bkgrid');
    if (grid) grid.querySelectorAll('.bkgrid').forEach(g => { if (!g.children.length) g.remove(); });
    if (grid && !grid.querySelector(T.area === 'gram' ? '.bkgrp,.ph-empty' : '.bkgrp:not(#ggcard),.ph-empty:not(#ggempty)')) grid.insertAdjacentHTML('afterbegin', `<p class="muted">배정한 ${AREAS.find(x => x[0] === T.area)[1]} 학습이 없어요. 위 단추로 배정해 주세요.</p>`);
    return r;
  };
  const _ga = stuGAssign;
  stuGAssign = function () { const r = _ga.apply(this, arguments); if (T.area === 'nae') { const b = document.querySelector('.modal-bg [data-gm="naesin"]'); if (b) b.click(); } return r; };

  /* 문항 관리 첫 화면: 고른 영역의 교재만 */
  const _tq = tabQuestions;
  tabQuestions = async function () {
    const r = await _tq.apply(this, arguments);
    if (T.area && T.tab === 'questions') {
      document.querySelectorAll('#tb .qcard[data-book]').forEach(c => { if (kindArea(c.dataset.book) !== T.area) c.remove(); });
      document.querySelectorAll('#tb .qroot').forEach(g => { if (T.area === 'nae' ? !g.querySelector('.qcard:not(#ggbank)') : !g.children.length) { const t = g.previousElementSibling; if (t && t.tagName === 'H3') t.remove(); g.remove(); } });
    }
    return r;
  };

  /* 채점 대기 · 영상 강의도 고른 영역만 */
  const _tr = tabReview;
  tabReview = async function () {
    if (!T.area && !T.gwan) return _tr.apply(this, arguments);
    if (!Object.keys(T.keys).length) await loadKeys();
    const all = T.attempts; T.attempts = all.filter(inArea);
    try { return _tr.apply(this, arguments); } finally { T.attempts = all; }
  };
  const _tvd = tabVideos;
  tabVideos = async function () {
    if (T.area) {
      if (!TV.vids.length) await tvLoad();
      if (!TV.book || kindArea(TV.book) !== T.area) {
        const n = {}; TV.vids.forEach(v => { if (v.school_book && kindArea(v.school_book) === T.area) n[v.school_book] = (n[v.school_book] || 0) + 1; });
        TV.book = Object.keys(n).sort((a, b) => n[b] - n[a])[0] || TV.book;
      }
    }
    const r = await _tvd.apply(this, arguments);
    if (T.area && T.tab === 'videos') document.querySelectorAll('#tb [data-tvb]').forEach(b => { if (kindArea(b.dataset.tvb) !== T.area) b.remove(); });
    return r;
  };

  /* 대시보드에서 단어장을 골라 들어오면 배정 창을 한 번 열어요 */
  const _tv = tabVocab;
  tabVocab = async function () {
    const r = await _tv.apply(this, arguments);
    if (openBook && VT.loaded) { const b = VT.books.find(x => x.title === openBook && x.status === 'published'); openBook = ''; if (b) vtAssignModal(b.id); setHash(); }
    return r;
  };
})();
