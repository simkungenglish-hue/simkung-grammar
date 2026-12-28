/* 심쿵문법 - 선생님 화면 「영상 강의」 탭: 교재·단원별 유튜브 영상 보기/추가/삭제 + 학생 시청 현황 */
'use strict';
(function () {
  try {
    TAB_ICON.videos = '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9.5 5 2.5-5 2.5z"/>';
    const qi = TABS.findIndex(t => t[0] === 'questions');
    if (!TABS.some(t => t[0] === 'videos')) TABS.splice(qi >= 0 ? qi + 1 : TABS.length, 0, ['videos', '영상 강의']);
  } catch (e) { /* 탭 등록 실패 시 기존 화면은 그대로 */ }
})();

const TV = { book: null, vids: [], lec: {}, prog: [] };
const tvLen = s => { s = Math.round(s || 0); return s ? Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') : ''; };
const tvYtId = s => { s = String(s || '').trim(); const m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : (/^[\w-]{11}$/.test(s) ? s : ''); };
const tvGradeIdx = b => { const m = String(b || '').match(/(초|중|고)\s?(\d)/); return m ? ({ 초: 0, 중: 10, 고: 20 }[m[1]] + Number(m[2])) : 99; };
// 교재 단추를 학년별 줄로 나눠요. 학년이 없는 교재(부트캠프)는 「공통」, 줄 이름에 학년이 있으니 단추에서는 뺍니다
const tvGrade = b => { const m = String(b || '').match(/(초|중|고)\s?(\d)/); return m ? m[1] + m[2] : '공통'; };
function tvBookRows(books, vidCount) {
  return [...new Set(books.map(tvGrade))].map(g => `<div class="tvg"><b class="tvg-n tvg-${g}">${g}</b><div class="tvg-b">${books.filter(b => tvGrade(b) === g).map(b =>
    `<button class="btn small ${b === TV.book ? '' : 'ghost'}" data-tvb="${esc(b)}">${esc(b.replace(/\s*(초|중|고)\s?\d$/, ''))}${vidCount(b) ? ` · 🎬${vidCount(b)}` : ''}</button>`).join('')}</div></div>`).join('');
}

// 영상을 과(천일문은 Ch., 부트캠프는 단계)별로 묶고, 고른 과만 보여요. 「전체」는 과별로 나눈 채 모두 보여요
const tvTag = (book, l) => l === 99 ? '외부지문' : (l ? (/천일문/.test(book) ? 'Ch.' + l : l + '과') : '기타');
function tvByLesson(items) {
  const ks = [...new Set(items.map(x => x.k))], of = k => items.filter(x => x.k === k);
  if (TV.les !== '전체' && !ks.includes(TV.les)) TV.les = ks[0];
  return `<div class="tvl">${[...ks, '전체'].map(k => `<button class="btn small ${k === TV.les ? '' : 'ghost'}" data-tvls="${esc(k)}">${esc(k)}</button>`).join('')}</div>
    ${ks.map(k => `<section class="tvl-s" data-tvsec="${esc(k)}" ${TV.les === '전체' || TV.les === k ? '' : 'hidden'}><h3>${esc(k)} <span class="tiny">영상 ${of(k).filter(x => x.vid).length}개</span></h3><div class="bcv-grid">${of(k).map(x => x.html).join('')}</div></section>`).join('')}`;
}
function tvPickLesson(k) {
  TV.les = k;
  document.querySelectorAll('#tb [data-tvls]').forEach(b => b.classList.toggle('ghost', b.dataset.tvls !== k));
  document.querySelectorAll('#tb [data-tvsec]').forEach(s => { s.hidden = k !== '전체' && s.dataset.tvsec !== k; });
}

async function tvLoad() {
  const [v, l, p] = await Promise.all([
    S.sb.from('unit_videos').select('*').order('ord'),
    S.sb.from('lec_videos').select('id,yt_id'),
    S.sb.from('lec_progress').select('student_id,video_id,watched_sec,completed,updated_at')
  ]);
  if (v.error) throw v.error;
  TV.vids = v.data || [];
  TV.lec = Object.fromEntries(((l && l.data) || []).map(x => [x.yt_id, x.id]));
  TV.prog = (p && p.data) || [];
}
function tvStats(yt) {
  const lid = TV.lec[yt]; if (!lid) return null;
  const rows = TV.prog.filter(r => r.video_id === lid && (r.watched_sec > 0 || r.completed));
  return { n: rows.length, done: rows.filter(r => r.completed).length, rows };
}

async function tabVideos() {
  const tb = $('#tb'); tb.innerHTML = '<p class="muted">영상 목록을 불러오는 중…</p>';
  await tvLoad();
  const books = [...new Set(T.units.map(u => u.school_book).concat(TV.vids.map(v => v.school_book)).filter(Boolean))].sort((a, b) => tvGradeIdx(a) - tvGradeIdx(b) || a.localeCompare(b, 'ko'));
  const vidCount = b => new Set(TV.vids.filter(v => v.school_book === b).map(v => v.yt_id)).size;
  if (!TV.book || !books.includes(TV.book)) TV.book = books.slice().sort((a, b) => vidCount(b) - vidCount(a))[0] || books[0];
  const units = T.units.filter(u => u.school_book === TV.book)
    .sort(unitSort);
  const total = TV.vids.length;
  const tvLen2 = s => tvLen(s);
  const isCh = /천일문/.test(TV.book);
  const chapterRows = () => {
    const vs = TV.vids.filter(v => v.school_book === TV.book && v.unit_id);
    const byYt = new Map(); vs.forEach(v => { if (!byYt.has(v.yt_id)) byYt.set(v.yt_id, []); byYt.get(v.yt_id).push(v); });
    const groups = [...byYt.values()].map(arr => ({ v: arr[0], arr })).sort((a, b) => (a.v.lesson || 0) - (b.v.lesson || 0) || (a.v.no || 0) - (b.v.no || 0));
    const used = new Set();
    const html = groups.map(g => {
      const us = g.arr.map(v => ({ v, u: T.units.find(x => x.id === v.unit_id) })).filter(x => x.u).sort((a, b) => String(a.u.lesson).localeCompare(String(b.u.lesson), undefined, { numeric: true }));
      us.forEach(x => used.add(x.u.id));
      const urows = us.map(({ v, u }) => `<div class="row between" style="align-items:center;gap:8px;padding:8px 10px;border:1px solid #e2e8f0;border-radius:10px;margin-top:6px;background:#fff">
        <div><span class="badge gray">${esc(u.lesson || '')}</span> <b>${esc(u.title)}</b></div>
        <div class="row" style="gap:6px">${v.start_sec != null ? `<button class="btn small ghost" data-tvp="${v.id}" data-at="${v.start_sec}">▶ 이 부분 (${tvLen2(v.start_sec)})</button>` : ''}${v.start_sec == null && v.serse_sec != null ? `<button class="btn small ghost" data-tvp="${v.id}" data-at="${v.serse_sec}">✍️ 서술형 (${tvLen2(v.serse_sec)})</button>` : ''}</div></div>`).join('');
      return `<div class="card" style="padding:14px 16px;margin-bottom:12px;border:2px solid #c7d2fe;background:linear-gradient(180deg,#f5f7ff,#fff)">
        <h3 style="margin:0 0 8px">${esc(g.v.title)}</h3>
        <div class="vgrid" style="grid-template-columns:minmax(0,200px)">${tvChip(g.v)}</div>
        ${g.v.serse_sec != null ? `<button class="btn small" style="margin-top:8px" data-tvp="${g.v.id}" data-at="${g.v.serse_sec}">✍️ 서술형 풀이 보기 (${tvLen2(g.v.serse_sec)})</button>` : ''}
        <div style="margin-top:6px">${urows}</div></div>`;
    }).join('');
    const restUnits = units.filter(u => !used.has(u.id));
    return { html, restUnits };
  };
  const chap = isCh ? chapterRows() : null;
  // 부트캠프: 유닛마다 한 줄씩이 아니라 썸네일 격자로 한 화면에, 유닛 번호 순서(U1, U2, … U10, U11)로 보여요
  if (!document.getElementById('tv-bc2-css')) {
    const st = document.createElement('style'); st.id = 'tv-bc2-css';
    st.textContent = '.bcv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px}'
      + '.bcv-card{background:#fff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden;display:flex;flex-direction:column}'
      + '.bcv-hd{display:flex;align-items:center;gap:6px;padding:7px 9px 6px;min-height:36px}.bcv-hd b{font-size:.82rem;line-height:1.3}.bcv-hd .badge{font-size:.72rem;padding:2px 7px;white-space:nowrap;flex:none}'
      // 관·영역을 고르면 다른 교재 단추가 빠지므로, 단추가 하나도 없는 학년 줄은 숨겨요
      + '.tvgs{margin:12px 0 16px;background:#fff;border:1px solid #e2e8f0;border-radius:14px;overflow:hidden}.tvg{display:flex;align-items:flex-start;gap:12px;padding:10px 12px;border-top:1px solid #eef2f7}.tvg:first-child{border-top:0}.tvg:not(:has([data-tvb])){display:none}'
      + '.tvg-n{flex:none;width:52px;text-align:center;border-radius:10px;padding:7px 0;color:#fff;background:#475569}.tvg-b{display:flex;flex-wrap:wrap;gap:8px}'
      + '.tvl{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 14px}.tvl-s{margin:0 0 22px}.tvl-s[hidden]{display:none}.tvl-s h3{margin:0 0 8px;font-size:1.05rem}'
      + '.tvg-중1{background:#c8452f}.tvg-중2{background:#6d3fc4}.tvg-중3{background:#1d5fc2}.tvg-고1{background:#0f6b4f}'
      + '.bcv-ft{display:flex;flex-direction:column;gap:5px;padding:7px 9px 9px}.bcv-ft .row{gap:5px;flex-wrap:wrap}.bcv-ft .btn.small{padding:4px 9px;font-size:.78rem}.bcv-ft .badge{font-size:.72rem}'
      + '.bcv-card .vthumb .vplay{width:30px;height:30px;font-size:12px}.bcv-card .vthumb .vlen{font-size:10px;padding:1px 5px}.bcv-card .vthumb .vfb{font-size:12px;padding:6px}'
      + '.bcv-empty{border-style:dashed;justify-content:center}.bcv-empty .bcv-ft{align-items:flex-start}'
      + '@media (max-width:600px){.bcv-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}}';
    document.head.appendChild(st);
  }
  const bcNo = u => { const m = String(u.code || '').match(/(\d+)\s*$/); return m ? Number(m[1]) : 999; };
  const bcGrid = () => {
    const us = units.slice().sort(unitSort);
    const nVid = us.filter(u => TV.vids.some(v => v.unit_id === u.id)).length;
    return `<div class="tiny" style="margin:0 0 8px">유닛 ${us.length}개 · 영상이 있는 유닛 ${nVid}개 — 썸네일을 누르면 미리보기로 재생돼요.</div>${tvByLesson(us.map(u => {
      const no = +(String(u.code || '').match(/U(\d+)$/) || [])[1], ts = +(String(u.code || '').match(/T(\d+)$/) || [])[1];   // 8개 단원마다 한 단계 (통과 테스트와 같은 기준)
      const k = no ? Math.ceil(no / 8) + '단계' : ts ? ts + '단계' : '기타';
      const code = String(u.code || '').replace(/^BC-/, ''), title = String(u.title || '').replace(/^U\d+\s*/, '');
      const v = TV.vids.filter(x => x.unit_id === u.id).sort((a, b) => a.ord - b.ord)[0];
      const hd = `<div class="bcv-hd"><span class="badge gray">${esc(code)}</span><b>${esc(title)}</b></div>`;
      if (!v) return { k, html: `<div class="bcv-card bcv-empty">${hd}<div class="bcv-ft"><span class="tiny">아직 영상이 없어요.</span><button class="btn small" data-tva="${u.id}">+ 영상 넣기</button></div></div>` };
      const s = tvStats(v.yt_id);
      return { k, vid: 1, html: `<div class="bcv-card">${hd}<button class="vthumb" data-tvp="${v.id}" title="미리보기">${typeof vThumb === 'function' ? vThumb(v) : ''}</button>
        <div class="bcv-ft">${s ? `<span class="badge ${s.n ? 'ok' : 'gray'}" style="align-self:flex-start">본 학생 ${s.n}명 · 완료 ${s.done}명</span>` : ''}
        <div class="row"><button class="btn small ghost" data-tvp="${v.id}">미리보기</button><button class="btn small ghost" data-tvd="${v.id}">빼기</button></div></div></div>` };
    }))}`;
  };
  // 모든 교재: 그 교재의 영상 전체를 썸네일 격자로 한눈에 (과/챕터 순서). 한 영상이 여러 단원에 걸리면 카드 하나로 묶어요.
  const genGrid = () => {
    const bookVids = TV.vids.filter(v => v.school_book === TV.book);
    const byYt = new Map(); bookVids.forEach(v => { if (!byYt.has(v.yt_id)) byYt.set(v.yt_id, []); byYt.get(v.yt_id).push(v); });
    const groups = [...byYt.values()].map(arr => { arr.sort((a, b) => (a.ord || 0) - (b.ord || 0)); return { v: arr[0], arr }; })
      .sort((a, b) => (a.v.lesson || 999) - (b.v.lesson || 999) || (a.v.no || 0) - (b.v.no || 0) || (a.v.ord || 0) - (b.v.ord || 0));
    const cards = groups.map(({ v, arr }) => {
      const us = arr.map(x => ({ x, u: x.unit_id ? T.units.find(u => u.id === x.unit_id) : null })).filter(z => z.u)
        .sort((a, b) => String(a.u.lesson).localeCompare(String(b.u.lesson), undefined, { numeric: true }));
      const s = tvStats(v.yt_id);
      const part = us.filter(z => z.x.start_sec != null).map(z => `<button class="btn small ghost" data-tvp="${z.x.id}" data-at="${z.x.start_sec}" title="${esc(z.u.title)}">▶ ${esc(z.u.lesson || '')} (${tvLen2(z.x.start_sec)})</button>`).join('');
      const serse = v.serse_sec != null ? `<button class="btn small ghost" data-tvp="${v.id}" data-at="${v.serse_sec}">✍️ 서술형 (${tvLen2(v.serse_sec)})</button>` : '';
      return { k: tvTag(TV.book, v.lesson), vid: 1, html: `<div class="bcv-card"><div class="bcv-hd"><b>${esc(String(v.title || '').replace(/^\d+과\s+/, ''))}</b></div>
        <button class="vthumb" data-tvp="${v.id}" title="미리보기">${typeof vThumb === 'function' ? vThumb(v) : ''}</button>
        <div class="bcv-ft">${s ? `<span class="badge ${s.n ? 'ok' : 'gray'}" style="align-self:flex-start">본 학생 ${s.n}명 · 완료 ${s.done}명</span>` : ''}
        ${part || serse ? `<div class="row">${part}${serse}</div>` : ''}
        <div class="row"><button class="btn small ghost" data-tvp="${v.id}">미리보기</button><button class="btn small ghost" data-tvd="${v.id}">빼기</button></div></div></div>` };
    });
    const withV = new Set(bookVids.map(v => v.unit_id).filter(Boolean));
    const empty = units.filter(u => !withV.has(u.id));
    const emptyHtml = empty.length ? `<details style="margin-top:12px"><summary class="tiny" style="cursor:pointer">영상이 없는 단원 ${empty.length}개 (눌러서 영상 넣기)</summary>
      <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:8px">${empty.map(u => `<button class="btn small ghost" data-tva="${u.id}">${esc(u.lesson ? u.lesson + ' ' : '')}${esc(u.title)} +</button>`).join('')}</div></details>` : '';
    return cards.length ? `${tvByLesson(cards)}${emptyHtml}` : `<p class="tiny">이 교재에는 아직 영상이 없어요.</p>${emptyHtml}`;
  };
  const rowsOld = (chap ? chap.html : '') + (chap ? chap.restUnits : units).map(u => {
    const vs = TV.vids.filter(v => v.unit_id === u.id).sort((a, b) => a.ord - b.ord);
    const chips = vs.length ? `<div class="vgrid">${vs.map(tvChip).join('')}</div>` : '';
    return `<div class="card" style="padding:14px 16px;margin-bottom:10px">
      <div class="row between" style="align-items:center;gap:8px"><div><span class="badge gray">${esc(u.lesson || '')}</span> <b>${esc(u.title)}</b></div>
      <button class="btn small" data-tva="${u.id}">+ 영상 넣기</button></div>
      ${chips || '<p class="tiny" style="margin-top:6px">아직 영상이 없어요.</p>'}</div>`;
  }).join('');
  const rows = TV.book === '부트캠프' ? bcGrid() : genGrid();
  if (!document.getElementById('tv-compact-css')) {
    const cs = document.createElement('style'); cs.id = 'tv-compact-css';
    cs.textContent = '.tv-compact .vgrid{grid-template-columns:repeat(auto-fill,minmax(180px,1fr))!important;gap:10px}'
      + '.tv-compact .vbody{padding:7px 9px 9px;gap:5px}.tv-compact .vbody b{font-size:.82rem}'
      + '.tv-compact .vbody .btn.small{padding:4px 9px;font-size:.78rem}'
      + '.tv-compact .vthumb .vplay{width:30px;height:30px;font-size:12px}.tv-compact .vthumb .vlen{font-size:10px;padding:1px 5px}.tv-compact .vthumb .vfb{font-size:12px;padding:6px}'
      + '.tv-compact .chgroup .chvid .vcard{max-width:200px}';
    document.head.appendChild(cs);
  }
  tb.innerHTML = `<div class="tv-compact"><section class="hero"><div><small>교재·단원별 유튜브 강의</small><h1>영상 강의</h1></div></section>
    <div class="card soft"><p class="muted" style="margin:0">여기서 넣은 영상은 학생 화면의 해당 단원에 <b>🎬 영상 강의</b> 버튼으로 나와요. 학생에게는 그 단원이 <b>배정</b>되어 있어야 보여요. 지금 연결된 영상은 모두 <b>${total}개</b>예요.</p></div>
    <div class="tvgs">${tvBookRows(books, vidCount)}</div>
    ${tvLibBar()}${rows || ''}</div>`;
  tb.querySelectorAll('[data-tvb]').forEach(b => b.onclick = () => { TV.book = b.dataset.tvb; TV.les = null; tabVideos(); });
  tb.querySelectorAll('[data-tvls]').forEach(b => b.onclick = () => tvPickLesson(b.dataset.tvls));
  tb.querySelectorAll('[data-tvp]').forEach(b => b.onclick = () => tvPreview(b.dataset.tvp, b.dataset.at != null ? +b.dataset.at : null));
  tb.querySelectorAll('[data-tvd]').forEach(b => b.onclick = () => tvDelete(b.dataset.tvd));
  tb.querySelectorAll('[data-tva]').forEach(b => b.onclick = () => tvAdd(b.dataset.tva));
  tb.querySelectorAll('[data-tvlib]').forEach(b => b.onclick = () => tvAddLib());
}


function tvChip(v) {
  const st = tvStats(v.yt_id);
  return `<div class="vcard" style="cursor:default"><button class="vthumb" data-tvp="${v.id}" title="미리보기">${typeof vThumb === 'function' ? vThumb(v) : ''}</button>
    <div class="vbody"><b>${esc(v.title)}</b>
    ${st ? `<span class="badge ${st.n ? 'ok' : 'gray'}" style="align-self:flex-start">본 학생 ${st.n}명 · 완료 ${st.done}명</span>` : ''}
    <div class="row" style="gap:6px"><button class="btn small ghost" data-tvp="${v.id}">미리보기</button><button class="btn small ghost" data-tvd="${v.id}">빼기</button></div></div></div>`;
}
function tvLibBar() {
  const n = new Set(TV.vids.filter(v => v.school_book === TV.book).map(v => v.yt_id)).size;
  return `<div class="row between" style="align-items:center;gap:8px;margin:0 0 10px"><div><b>📚 ${esc(TV.book)}</b> <span class="tiny">영상 ${n}개 · 썸네일을 누르면 미리보기로 재생돼요.</span></div><button class="btn small" data-tvlib="1">+ 영상 넣기</button></div>`;
}
function tvLibSection() {
  const lv = TV.vids.filter(v => !v.unit_id && v.school_book === TV.book).sort((a, b) => (a.lesson || 0) - (b.lesson || 0) || (a.no || 0) - (b.no || 0));
  const ls = [...new Set(lv.map(v => v.lesson))];
  const inner = ls.map(l => `<div style="margin-top:10px"><span class="badge gray">${l === 99 ? '외부지문' : (l ? (/천일문/.test(TV.book) ? 'Ch.' + l : l + '과') : '기타')}</span><div class="vgrid">${lv.filter(v => v.lesson === l).map(tvChip).join('')}</div></div>`).join('');
  return `<div class="card" style="padding:14px 16px;margin-bottom:14px;border:2px solid #c7d2fe">
    <div class="row between" style="align-items:center;gap:8px"><div><b>📚 ${esc(TV.book)} 영상 강의실</b><div class="tiny">이 교재·학년 학생 화면의 「🎬 영상 강의실」에 과별로 보여요. (단원 문제와 연결되지 않은 영상)</div></div>
    <button class="btn small" data-tvlib="1">+ 영상 넣기</button></div>
    ${inner || '<p class="tiny" style="margin-top:6px">단원과 따로 넣은 영상이 없어요. 단원에 넣은 영상도 학생 영상 강의실에 함께 보여요.</p>'}</div>`;
}
function tvAddLib() {
  const bg = modal(`<h3 style="margin-top:0">+ 영상 강의실에 넣기</h3><p class="tiny">${esc(TV.book)} · 이 학년 학생 모두에게 과별로 보여요</p>
    <label class="tiny">유튜브 주소</label><input id="tvu" placeholder="https://youtu.be/…" style="width:100%">
    <div class="row" style="gap:8px;margin-top:8px"><div style="flex:1"><label class="tiny">과 (숫자)</label><input id="tvls" placeholder="1" style="width:100%"></div><div style="flex:1"><label class="tiny">순서 (① = 1, ② = 2)</label><input id="tvno" placeholder="1" style="width:100%"></div></div>
    <label class="tiny" style="display:block;margin-top:8px">영상 이름</label><input id="tvt" placeholder="예: 1과 문법① be동사" style="width:100%">
    <label class="tiny" style="display:block;margin-top:8px">길이 (예: 13:29, 몰라도 돼요)</label><input id="tvl" placeholder="13:29" style="width:100%">
    <label class="tiny" style="display:block;margin-top:8px">바로가기 (한 줄에 하나씩 "00:36 개념", 없어도 돼요)</label><textarea id="tvc" rows="4" style="width:100%"></textarea>
    <div class="row between" style="margin-top:12px"><button class="btn small ghost" id="tvcx">취소</button><button class="btn small" id="tvok">넣기</button></div>`);
  bg.querySelector('#tvcx').onclick = () => bg.remove();
  bg.querySelector('#tvok').onclick = async () => {
    const yt = tvYtId(bg.querySelector('#tvu').value), title = bg.querySelector('#tvt').value.trim();
    const lesson = parseInt(bg.querySelector('#tvls').value) || null, no = parseInt(bg.querySelector('#tvno').value) || 1;
    if (!yt) return toast('유튜브 주소를 확인해 주세요'); if (!title) return toast('영상 이름을 넣어 주세요'); if (!lesson) return toast('몇 과인지 숫자로 넣어 주세요');
    const lt = bg.querySelector('#tvl').value.trim(); let len = null;
    if (lt) { const p = lt.split(':').map(Number); len = p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p.length === 2 ? p[0] * 60 + p[1] : null; }
    const chapters = bg.querySelector('#tvc').value.split('\n').map(l => l.trim().match(/^(\d{1,2}:\d{2}(?::\d{2})?)\s+(.+)$/)).filter(Boolean).map(m => [m[1], m[2]]);
    const { error } = await S.sb.from('unit_videos').insert({ unit_id: null, school_book: TV.book, lesson, no, yt_id: yt, title, len_sec: len, chapters, ord: no });
    if (error) return toast('넣지 못했어요: ' + (/duplicate|unique/i.test(error.message) ? '이미 들어 있는 영상이에요' : error.message));
    TV.les = tvTag(TV.book, lesson); bg.remove(); toast('영상 강의실에 넣었어요 ♥'); tabVideos();
  };
}

function tvPreview(id, at) {
  const v = TV.vids.find(x => x.id === id); if (!v) return;
  const st = tvStats(v.yt_id);
  const who = st && st.rows.length ? st.rows.map(r => { const s = T.students.find(x => x.id === r.student_id); return `<span class="badge ${r.completed ? 'ok' : ''}" style="margin:2px">${esc(s ? s.name : '?')} ${r.completed ? '✓' : Math.round(r.watched_sec / 60) + '분'}</span>`; }).join('') : '<span class="tiny">아직 본 학생이 없어요.</span>';
  const ch = (v.chapters || []).map(([t, x]) => `<div class="tiny"><b>${esc(t)}</b> ${esc(x)}</div>`).join('');
  const bg = modal(`<h3 style="margin-top:0">🎬 ${esc(v.title)}</h3>
    <div style="position:relative;width:100%;aspect-ratio:16/9;border-radius:10px;overflow:hidden;background:#000"><iframe src="https://www.youtube.com/embed/${esc(v.yt_id)}?rel=0${at ? `&start=${Math.floor(at)}&autoplay=1` : ''}" style="position:absolute;inset:0;width:100%;height:100%;border:0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>
    <p style="margin:10px 0 4px"><b>본 학생</b></p><div>${who}</div>
    ${ch ? `<p style="margin:10px 0 4px"><b>바로가기</b></p>${ch}` : ''}
    <div class="row between" style="margin-top:12px"><a class="btn small ghost" href="https://www.youtube.com/watch?v=${esc(v.yt_id)}" target="_blank" rel="noopener">유튜브에서 열기</a><button class="btn small" id="tvx">닫기</button></div>`);
  bg.querySelector('#tvx').onclick = () => bg.remove();
}

async function tvDelete(id) {
  const v = TV.vids.find(x => x.id === id); if (!v) return;
  if (!confirm(`「${v.title}」 영상을 이 단원에서 뺄까요?\n(유튜브 영상과 학생 시청 기록은 지워지지 않아요)`)) return;
  const { error } = await S.sb.from('unit_videos').delete().eq('id', id);
  if (error) return toast('빼지 못했어요: ' + error.message);
  toast('단원에서 영상을 뺐어요'); tabVideos();
}

function tvAdd(unitId) {
  const u = T.units.find(x => x.id === unitId); if (!u) return;
  const n = TV.vids.filter(v => v.unit_id === unitId).length;
  const bg = modal(`<h3 style="margin-top:0">+ 영상 넣기</h3><p class="tiny">${esc(u.school_book)} · ${esc(u.title)}</p>
    <label class="tiny">유튜브 주소</label><input id="tvu" placeholder="https://youtu.be/… 또는 https://www.youtube.com/watch?v=…" style="width:100%">
    <label class="tiny" style="display:block;margin-top:8px">영상 이름 (학생에게 보이는 이름)</label><input id="tvt" placeholder="예: 5과 문법① 분사" style="width:100%">
    <label class="tiny" style="display:block;margin-top:8px">길이 (예: 13:29, 몰라도 돼요)</label><input id="tvl" placeholder="13:29" style="width:100%">
    <label class="tiny" style="display:block;margin-top:8px">바로가기 (한 줄에 하나씩 "00:36 분사 개념", 없어도 돼요)</label><textarea id="tvc" rows="5" style="width:100%" placeholder="00:00 시작&#10;00:36 분사 개념"></textarea>
    <div class="row between" style="margin-top:12px"><button class="btn small ghost" id="tvcx">취소</button><button class="btn small" id="tvok">넣기</button></div>`);
  bg.querySelector('#tvcx').onclick = () => bg.remove();
  bg.querySelector('#tvok').onclick = async () => {
    const yt = tvYtId(bg.querySelector('#tvu').value), title = bg.querySelector('#tvt').value.trim();
    if (!yt) return toast('유튜브 주소를 확인해 주세요');
    if (!title) return toast('영상 이름을 넣어 주세요');
    const lt = bg.querySelector('#tvl').value.trim(); let len = null;
    if (lt) { const p = lt.split(':').map(Number); len = p.length === 3 ? p[0] * 3600 + p[1] * 60 + p[2] : p.length === 2 ? p[0] * 60 + p[1] : null; }
    const chapters = bg.querySelector('#tvc').value.split('\n').map(l => l.trim().match(/^(\d{1,2}:\d{2}(?::\d{2})?)\s+(.+)$/)).filter(Boolean).map(m => [m[1], m[2]]);
    const { error } = await S.sb.from('unit_videos').upsert({ unit_id: unitId, yt_id: yt, title, len_sec: len, chapters, ord: n + 1, school_book: u.school_book, lesson: parseInt(u.lesson) || null, no: n + 1 }, { onConflict: 'unit_id,yt_id' });
    if (error) return toast('넣지 못했어요: ' + error.message);
    bg.remove(); toast('영상을 넣었어요 ♥'); tabVideos();
  };
}
