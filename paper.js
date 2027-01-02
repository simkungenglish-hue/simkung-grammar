/* 심쿵채점 (표·함수: supabase/schema23_paper.sql, AI: supabase/functions/paper-grade).
   학생: 원장님이 낸 종이 숙제를 사진으로 내요. 점수는 원장님이 확정한 뒤에만 보여요.
   원장님: AI가 먼저 채점한 것을 보고, 헷갈린 문제만 정한 뒤 확정해요. */
'use strict';
const PG = { hw: [], st: [] };
const PG_V = { ok: '○ 맞음', no: '✕ 틀림', check: '확인해 주세요' };
const pgPct = L => L.length && !L.some(i => i.v === 'check') ? Math.round(100 * L.filter(i => i.v === 'ok').length / L.length) : null;
const pgErr = e => /not_open/.test((e && e.message) || '') ? '이미 낸 숙제예요.' : errText(e);
async function pgGrade(id) {
  const { data, error } = await S.sb.functions.invoke('paper-grade', { body: { sub_id: id } });
  if (error) throw new Error('채점 서버에 연결하지 못했어요.'); if (!data.ok) throw new Error(data.message || data.error); }
/* 사진 위에 빨간 채점 표시 */
async function pgPhotos(box, photos, items) {
  const { data, error } = await S.sb.storage.from('paper').createSignedUrls(photos.map(p => p.p), 3600); if (!box.isConnected) return;
  if (error) { box.innerHTML = '<p class="muted">사진을 불러오지 못했어요.</p>'; return; }
  box.innerHTML = photos.map((p, n) => `<div class="pgph"><img src="${esc(data[n].signedUrl)}" alt="낸 사진 ${n + 1}" width="${p.w}" height="${p.h}">${items.filter(i => i.ph === n).map(i => `<i class="pgm ${i.v}" style="left:${i.x * 100}%;top:${i.y * 100}%">${{ ok: '', no: '', check: '?' }[i.v]}</i>`).join('')}</div>`).join('');
}
const pgRow = (i, n, btn) => `<div class="bxr ${i.v === 'ok' ? 'ok' : i.v === 'no' ? 'no' : 'wait'}"><div class="tiny">${esc(i.no)}번 · <b>${PG_V[i.v]}</b>${i.v === 'no' && i.w ? ' · ' + esc(i.w) : ''}</div>
  <div>쓴 답: <b>${i.a ? esc(i.a) : '<i>안 썼어요</i>'}</b></div>${i.v === 'ok' ? '' : `<div>정답: <b>${esc(i.c)}</b></div>${i.t ? `<div class="muted">${esc(i.t)}</div>` : ''}`}${btn ? `<div class="row" style="gap:6px;margin-top:6px"><button class="btn small ghost" data-pv="${n},ok" ${i.v === 'ok' ? 'disabled' : ''}>○ 맞음</button><button class="btn small ghost" data-pv="${n},no" ${i.v === 'no' ? 'disabled' : ''}>✕ 틀림</button></div>` : ''}</div>`;

/* ---------- 학생 화면 ---------- */
async function pgHome() {
  let L; try { const { data, error } = await S.sb.rpc('paper_list'); if (error) return; L = data || []; } catch (e) { return; }
  const at = document.querySelector('.s2-hero'), old = $('#pghome'); if (old) old.remove();
  L = L.filter(e => e.status !== 'done' || Date.now() - new Date(e.done_at) < 14 * 864e5); if (!at || !L.length) return;
  at.insertAdjacentHTML('afterend', `<div id="pghome"><div class="s2-sec"><h3>📷 사진으로 내는 숙제</h3></div>${L.map((e, n) => `<div class="card"><div class="row between"><div style="flex:1;min-width:0"><b>${esc(e.title)}</b><div class="muted">${{ open: e.again ? '다시 내 주세요: ' + esc(e.again) : '아직 안 냈어요', sent: '냈어요 · 선생님이 확인하고 있어요', done: e.pct + '점' }[e.status]}</div></div>
    ${e.status === 'sent' ? '' : `<button class="btn ${e.status === 'done' ? 'ghost' : ''}" data-pg="${n}">${e.status === 'done' ? '결과 보기' : '사진 내기'}</button>`}</div></div>`).join('')}</div>`);
  document.querySelectorAll('[data-pg]').forEach(b => b.onclick = () => { const e = L[b.dataset.pg]; e.status === 'done' ? pgResult(e) : pgTake(e); window.scrollTo(0, 0); });
}
/* AI가 줄이지 않고 그대로 보는 가장 큰 크기로 맞춰요 (28픽셀 칸 4784개, 긴 쪽 2576) */
async function pgShrink(file) {
  const im = await createImageBitmap(file, { imageOrientation: 'from-image' }); let k = Math.min(1, 2576 / Math.max(im.width, im.height)), w, h;
  for (;; k *= 0.99) { w = Math.round(im.width * k); h = Math.round(im.height * k); if (Math.ceil(w / 28) * Math.ceil(h / 28) <= 4784) break; }
  const c = document.createElement('canvas'); c.width = w; c.height = h; c.getContext('2d').drawImage(im, 0, 0, w, h); im.close();
  const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.85)); if (!blob) throw new Error('no_blob'); return { blob, w, h, url: URL.createObjectURL(blob) };
}
function pgTake(e) {
  const P = [];
  const home = () => { P.forEach(p => URL.revokeObjectURL(p.url)); studentHome(); };
  const draw = () => {
    shell(`<p><a href="#" id="back">← 처음으로</a></p><h1 style="font-size:1.2rem">📷 ${esc(e.title)}</h1>${e.again ? `<div class="card">선생님 말씀: <b>${esc(e.again)}</b></div>` : ''}
      ${P.map((p, n) => `<div class="card pgsh"><img src="${p.url}" alt="찍은 사진 ${n + 1}"><button class="btn ghost small" data-pd="${n}">이 사진 빼기</button></div>`).join('')}
      <div class="card" style="text-align:center">${P.length ? '<b>글씨가 잘 보이나요?</b><p class="muted">흐리거나 잘렸으면 빼고 다시 찍어요.</p>' : '<b>종이 한 장이 화면에 꽉 차게 찍어요</b><p class="muted">밝은 곳에서 위에서 똑바로 찍으면 잘 보여요.</p>'}
      <div class="row" style="gap:8px;justify-content:center;flex-wrap:wrap">${P.length < 4 ? `<label class="btn ${P.length ? 'ghost' : ''}" for="pgf" tabindex="0">${P.length ? '사진 더하기' : '사진 찍기·고르기'}</label><input type="file" id="pgf" accept="image/*" multiple style="display:none">` : ''}${P.length ? '<button class="btn" id="pgs">이대로 내기</button>' : ''}</div></div>`);
    $('#back').onclick = x => { x.preventDefault(); home(); };
    document.querySelectorAll('[data-pd]').forEach(b => b.onclick = () => { URL.revokeObjectURL(P.splice(+b.dataset.pd, 1)[0].url); draw(); });
    if ($('#pgf')) $('#pgf').onchange = async x => {
      const F = [...x.target.files]; if (P.length + F.length > 4) toast('사진은 4장까지 낼 수 있어요');
      for (const f of F.slice(0, 4 - P.length)) { try { P.push(await pgShrink(f)); } catch (er) { toast('이 사진은 열 수 없어요. 다시 찍어 주세요.', 4000); } } draw(); };
    if ($('#pgs')) $('#pgs').onclick = send;
  };
  const send = async () => {
    const b = $('#pgs'); document.querySelectorAll('#app button').forEach(x => x.disabled = true); b.textContent = '내는 중…';
    try {
      for (const p of P) if (!p.p) { const path = `${S.user.id}/${e.id}-${crypto.randomUUID()}.jpg`, up = await S.sb.storage.from('paper').upload(path, p.blob, { contentType: 'image/jpeg' }); if (up.error) throw up.error; p.p = path; }
      const { error } = await S.sb.rpc('paper_send', { p_sub: e.id, p_photos: P.map(({ p, w, h }) => ({ p, w, h })) }); if (error) throw error;
      pgGrade(e.id).catch(() => { /* 원장님 화면에서 다시 채점할 수 있어요 */ });
      toast('숙제를 냈어요! 선생님이 확인하면 점수가 나와요 👏', 3500); home();
    } catch (er) { toast(/not_open/.test(er.message || '') ? pgErr(er) : '내지 못했어요. 인터넷을 확인하고 다시 눌러 주세요. (사진은 그대로 있어요)', 4500); draw(); }
  };
  draw();
}
function pgResult(e) {
  const no = e.items.filter(i => i.v === 'no'), ok = e.items.length - no.length;
  shell(`<p><a href="#" id="back">← 처음으로</a></p><div class="card" style="text-align:center"><div class="muted">${esc(e.title)}</div><p style="font-size:2.2rem;font-weight:800;margin:6px 0">${e.pct}점</p><p>${e.items.length}문제 가운데 ${ok}문제를 맞혔어요.${e.pct >= e.pass ? '<br><b>통과했어요! 👏</b>' : ''}</p></div>
    ${no.length ? `<div class="s2-sec"><h3>다시 볼 문제</h3></div>${no.map(i => pgRow(i)).join('')}` : ''}<div class="s2-sec"><h3>내가 낸 숙제</h3></div><div id="pgbox"><p class="muted">사진을 불러오는 중…</p></div>`);
  $('#back').onclick = x => { x.preventDefault(); studentHome(); }; pgPhotos($('#pgbox'), e.photos, e.items);
}
(function () { const _home = studentHome; studentHome = function () { const r = _home.apply(this, arguments); pgHome(); return r; }; })();

/* ---------- 원장님 화면 ---------- */
const pgStu = id => (T.allStu || T.students).find(s => s.id === id);
async function pgTab() {
  const tb = $('#tb'); tb.innerHTML = '<p class="muted">숙제를 불러오는 중…</p>';
  const h = await S.sb.from('paper_hw').select('*').order('created_at', { ascending: false }).limit(100), s = h.error || !h.data.length ? { data: [] } : await S.sb.from('paper_subs').select('*').in('hw_id', h.data.map(x => x.id)).limit(1000);
  if (h.error || s.error) { tb.innerHTML = `<div class="card">심쿵채점을 불러오지 못했어요. ${esc(errText(h.error || s.error))}</div>`; return; }
  PG.hw = h.data; PG.st = s.data; if (tb.isConnected && T.tab === 'paper') pgDraw();
}
function pgDraw() {
  const tb = $('#tb'), R = PG.st.filter(r => pgStu(r.student_id)), n = f => R.filter(f).length, chk = r => r.items.filter(i => i.v === 'check').length;
  const state = r => ({ open: '<span class="badge bad">안 냈어요</span>', sent: '<span class="badge">채점 전</span>', graded: `<span class="badge warn">${chk(r) ? `확인할 문제 ${chk(r)}개` : '확정만 하면 돼요'}</span>`, done: '<span class="badge ok">확정</span>' }[r.status]);
  tb.innerHTML = `<div class="row between" style="margin-bottom:12px"><p class="muted" style="margin:0">아이가 낸 사진을 AI가 먼저 채점해요. 점수는 확정해야 아이에게 보여요.</p><button class="btn" id="pgnew">＋ 숙제 내기</button></div>
    <div class="pgk">${[['낸 숙제', R.length], ['확정할 숙제', n(r => ['sent', 'graded'].includes(r.status))], ['아직 안 낸 학생', n(r => r.status === 'open')]].map(([a, b]) => `<div class="card"><div class="muted">${a}</div><b>${b}</b></div>`).join('')}</div>
    ${PG.hw.map(h => { const L = R.filter(r => r.hw_id === h.id).sort((a, b) => 'graded sent open done'.indexOf(a.status) - 'graded sent open done'.indexOf(b.status));
      return `<div class="card"><div class="row between"><div><b>${esc(h.title)}</b><div class="tiny">${fmtDT(h.created_at)} · 통과 ${h.pass}점${h.answer_key ? ' · 정답 넣음' : ''}</div></div><button class="btn small ghost" data-ph="${h.id}">삭제</button></div>
      <div class="tablewrap"><table><thead><tr><th>학생</th><th>상태</th><th>점수</th><th></th></tr></thead><tbody>${L.map(r => `<tr><td><b>${esc(pgStu(r.student_id).name)}</b></td><td>${state(r)}</td><td>${r.status === 'done' ? `<b>${r.pct}점</b>${r.pct >= h.pass ? ' 통과' : ' 미통과'}` : '-'}</td><td>${r.status === 'open' ? '' : `<button class="btn small ${r.status === 'done' ? 'ghost' : ''}" data-ps="${r.id}">열기</button>`}</td></tr>`).join('')}</tbody></table></div></div>`; }).join('') || '<div class="card muted">아직 낸 숙제가 없어요.</div>'}`;
  $('#pgnew').onclick = pgNew;
  tb.querySelectorAll('[data-ps]').forEach(b => b.onclick = () => pgCheck(PG.st.find(r => r.id === b.dataset.ps)));
  tb.querySelectorAll('[data-ph]').forEach(b => b.onclick = async () => {
    const h = PG.hw.find(x => x.id === b.dataset.ph), ps = PG.st.filter(r => r.hw_id === h.id).flatMap(r => r.photos.map(p => p.p)); if (!confirm(`「${h.title}」 숙제를 삭제할까요?\n아이들이 낸 사진과 점수도 함께 없어지고 되돌릴 수 없어요.`)) return;
    if (ps.length) { const x = await S.sb.storage.from('paper').remove(ps); if (x.error) return toast('사진을 지우지 못했어요. 다시 눌러 주세요.', 4000); }
    const { error } = await S.sb.from('paper_hw').delete().eq('id', h.id); if (error) return toast(errText(error), 4000); toast('삭제했어요'); pgTab(); });
}
function pgNew() {
  const L = (T.allStu || T.students).slice().sort((a, b) => isPvStu(a) - isPvStu(b)), m = modal(`<h2>＋ 숙제 내기</h2><label for="pgt">숙제 이름</label><input id="pgt" maxlength="80" placeholder="예) 2과 문법 시험지">
    <label for="pgp" style="margin-top:10px">통과 점수</label><select id="pgp"><option value="70">하 · 70점</option><option value="80" selected>중 · 80점</option><option value="90">상 · 90점</option></select>
    <label for="pga" style="margin-top:10px">정답 (안 넣어도 돼요)</label><textarea id="pga" rows="4" maxlength="6000" placeholder="1. plays&#10;2. goes"></textarea><p class="tiny">정답을 넣으면 더 정확해요. 비워 두면 AI가 문제를 직접 풀어 채점해요.</p>
    <label>학생</label><div class="picks" id="pgw">${L.map(s => `<label class="pick"><input type="checkbox" value="${s.id}"> ${esc(s.name)} <span class="tiny">${isPvStu(s) ? '연습용' : esc(s.grade)}</span></label>`).join('')}</div>
    <div class="row" style="gap:8px;margin-top:14px"><button class="btn" id="pgo">숙제 내기</button><button class="btn ghost" id="pgx">취소</button></div>`);
  $('#pgx').onclick = () => m.remove();
  $('#pgo').onclick = async e => {
    const ids = [...m.querySelectorAll('#pgw input:checked')].map(i => i.value), title = $('#pgt').value.trim(); if (!title) return toast('숙제 이름을 써 주세요'); if (!ids.length) return toast('학생을 골라 주세요');
    e.target.disabled = true;
    const { data, error } = await S.sb.from('paper_hw').insert({ title, pass: +$('#pgp').value, answer_key: $('#pga').value.trim() }).select().single(); if (error) { e.target.disabled = false; return toast(errText(error), 4000); }
    const r = await S.sb.from('paper_subs').insert(ids.map(student_id => ({ hw_id: data.id, student_id }))).select();
    if (r.error) { await S.sb.from('paper_hw').delete().eq('id', data.id); e.target.disabled = false; return toast(errText(r.error), 4000); }
    m.remove(); toast(`${ids.length}명에게 숙제를 냈어요`); pgTab(); };
}
function pgCheck(r) {
  const h = PG.hw.find(x => x.id === r.hw_id), s = pgStu(r.student_id), m = modal('<div id="pgc"></div>'); m.firstElementChild.classList.add('pgwide'); let dirty = false;
  const shut = () => { m.remove(); pgTab(); };
  const save = async (up, msg) => { const { data, error } = await S.sb.from('paper_subs').update(up).eq('id', r.id).eq('sent_at', r.sent_at).select(); if (error || !data.length) { toast(error ? errText(error) : '그사이 숙제가 바뀌었어요. 다시 열어 주세요.', 4000); return false; } Object.assign(r, data[0]); dirty = false; if (msg) toast(msg); return true; };
  const draw = first => {
    const I = r.items, c = I.filter(i => i.v === 'check').length, pct = pgPct(I), why = {}; I.forEach(i => { if (i.v === 'no') why[i.w || '기타'] = (why[i.w || '기타'] || 0) + 1; });
    const W = Object.entries(why).sort((a, b) => b[1] - a[1]), rows = f => I.map((i, n) => f(i) ? pgRow(i, n, true) : '').join(''), y = first ? 0 : $('#pgr').scrollTop;
    const right = `<div class="pgsc">${!I.length ? '아직 채점 전이에요' : c ? `확인할 문제 ${c}개` : `${pct}점 · ${pct >= h.pass ? '통과' : '미통과'} (기준 ${h.pass}점)`}</div>
      ${W.length ? `<h3>왜 틀렸을까?</h3>${W.map(([k, n]) => `<div class="pgw"><span>${esc(k)}</span><div><i style="width:${100 * n / W[0][1]}%"></i></div><b>${n}번</b></div>`).join('')}` : ''}
      ${c ? '<h3>확인해 주세요</h3>' + rows(i => i.v === 'check') : ''}${W.length ? '<h3>틀린 문제</h3>' + rows(i => i.v === 'no') : ''}${I.some(i => i.v === 'ok') ? `<details style="margin-top:10px"><summary>맞은 문제 보기</summary>${rows(i => i.v === 'ok')}</details>` : ''}`;
    if (first) $('#pgc').innerHTML = `<h2>${esc(s.name)} · ${esc(h.title)}</h2><div class="pg2"><div id="pgbox"><p class="muted">사진을 불러오는 중…</p></div><div id="pgr"></div></div><div class="row" id="pgb" style="gap:8px;margin-top:14px;flex-wrap:wrap"></div>`;
    $('#pgr').innerHTML = right; $('#pgr').scrollTop = y;
    $('#pgb').innerHTML = `${I.length ? `<button class="btn" id="pgok" ${c || (r.status === 'done' && !dirty) ? 'disabled' : ''}>${r.status === 'done' ? (dirty ? '고친 점수로 확정' : '확정했어요') : '점수 확정'}</button>` : ''}${r.status === 'done' ? '' : `<button class="btn ${I.length ? 'ghost' : ''}" id="pgai">${I.length ? 'AI 다시 채점' : 'AI로 채점하기'}</button>`}<button class="btn ghost" id="pgre">다시 내게 하기</button><button class="btn ghost" id="pgq">닫기</button>`;
    pgPhotosOnce(first);
    m.querySelectorAll('[data-pv]').forEach(b => b.onclick = () => { const [n, v] = b.dataset.pv.split(','), i = r.items[+n]; if (i.v === 'check') i.t = ''; i.v = v; i.w = v === 'no' ? i.w || '기타' : ''; dirty = true; draw(); });
    $('#pgq').onclick = () => { if (!dirty || confirm('고친 것을 확정하지 않았어요. 그냥 닫을까요?')) shut(); };
    if ($('#pgok')) $('#pgok').onclick = async b => { b.target.disabled = true; if (await save({ items: r.items, pct, status: 'done', done_at: new Date().toISOString() }, '확정했어요. 아이 화면에 점수가 보여요.')) draw(); else b.target.disabled = false; };
    if ($('#pgai')) $('#pgai').onclick = async b => {
      if (r.items.length && !confirm('AI로 다시 채점할까요? 고친 것은 없어지고 AI 사용료가 한 번 더 들어요.')) return;
      m.querySelectorAll('button').forEach(x => x.disabled = true); b.target.textContent = '채점하는 중… (1~2분)';
      try { await pgGrade(r.id); const q = await S.sb.from('paper_subs').select('*').eq('id', r.id).single(); if (q.error) throw q.error; Object.assign(r, q.data); dirty = false; } catch (x) { toast(x.message, 5000); } if (m.isConnected) draw(true); };
    $('#pgre').onclick = async () => { const t = prompt('아이에게 보일 말을 써 주세요. 지금 낸 사진과 채점은 없어져요.', '글씨가 잘 안 보여요. 다시 찍어 주세요.'); if (t == null) return;
      const ps = r.photos.map(p => p.p); if (await save({ status: 'open', photos: [], items: [], pct: null, done_at: null, again: t.trim().slice(0, 100) || '다시 찍어 주세요.' }, '다시 내 달라고 했어요')) { await S.sb.storage.from('paper').remove(ps); shut(); } };
  };
  const pgPhotosOnce = first => { const box = $('#pgbox'); if (first) return pgPhotos(box, r.photos, r.items); box.querySelectorAll('.pgph').forEach((d, n) => { d.querySelectorAll('.pgm').forEach((e, k) => { const i = r.items.filter(x => x.ph === n)[k]; e.className = 'pgm ' + i.v; e.textContent = i.v === 'check' ? '?' : ''; }); }); };
  draw(true);
}
