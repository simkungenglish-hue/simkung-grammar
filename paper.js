/* 심쿵채점 (표·함수: supabase/schema23_paper.sql). AI를 쓰지 않아요.
   학생: 원장님이 낸 종이 숙제를 사진으로 내요. 점수는 원장님이 확정한 뒤에만 보여요.
   원장님: 사진을 눌러 ○와 ✕를 매기고 확정해요. */
'use strict';
const PG = { hw: [], st: [] };
const PG_W = ['주어·동사', '시제', '동사 모양', '철자', '뜻·어휘', '어순', '빠뜨림', '안 씀'];
const pgPct = L => L.length ? Math.round(100 * L.filter(i => i.v === 'ok').length / L.length) : null;
const pgErr = e => /not_open/.test((e && e.message) || '') ? '이미 낸 숙제예요.' : errText(e);
const pgMarks = (items, ph) => items.map((i, n) => i.ph === ph ? `<i class="pgm ${i.v}" data-m="${n}" style="left:${i.x * 100}%;top:${i.y * 100}%"><em>${n + 1}</em></i>` : '').join('');
/* 사진과 빨간 채점 표시 */
async function pgPhotos(box, photos, items) {
  const { data, error } = await S.sb.storage.from('paper').createSignedUrls(photos.map(p => p.p), 3600); if (!box.isConnected) return;
  if (error) { box.innerHTML = '<p class="muted">사진을 불러오지 못했어요.</p>'; return; }
  box.innerHTML = photos.map((p, n) => `<div class="pgph" data-ph="${n}"><img src="${esc(data[n].signedUrl)}" alt="낸 사진 ${n + 1}" width="${p.w}" height="${p.h}" draggable="false">${pgMarks(items, n)}</div>`).join('');
}

/* ---------- 학생 화면 ---------- */
async function pgHome() {
  let L; try { const { data, error } = await S.sb.rpc('paper_list'); if (error) return; L = data || []; } catch (e) { return; }
  const at = document.querySelector('.s2-hero'), old = $('#pghome'); if (old) old.remove();
  L = L.filter(e => e.status !== 'done' || Date.now() - new Date(e.done_at) < 14 * 864e5); if (!at || !L.length) return;
  at.insertAdjacentHTML('afterend', `<div id="pghome"><div class="s2-sec"><h3>📷 사진으로 내는 숙제</h3></div>${L.map((e, n) => `<div class="card"><div class="row between"><div style="flex:1;min-width:0"><b>${esc(e.title)}</b><div class="muted">${{ open: e.again ? '다시 내 주세요: ' + esc(e.again) : '아직 안 냈어요', sent: '냈어요 · 선생님이 확인하고 있어요', done: e.pct + '점' }[e.status]}</div></div>
    ${e.status === 'sent' ? '' : `<button class="btn ${e.status === 'done' ? 'ghost' : ''}" data-pg="${n}">${e.status === 'done' ? '결과 보기' : '사진 내기'}</button>`}</div></div>`).join('')}</div>`);
  document.querySelectorAll('[data-pg]').forEach(b => b.onclick = () => { const e = L[b.dataset.pg]; e.status === 'done' ? pgResult(e) : pgTake(e); window.scrollTo(0, 0); });
}
/* 글씨는 잘 보이고 용량은 작게 줄여요 (긴 쪽 2200) */
async function pgShrink(file) {
  const im = await createImageBitmap(file, { imageOrientation: 'from-image' }); const k = Math.min(1, 2200 / Math.max(im.width, im.height)), w = Math.round(im.width * k), h = Math.round(im.height * k);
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
      toast('숙제를 냈어요! 선생님이 확인하면 점수가 나와요 👏', 3500); home();
    } catch (er) { toast(/not_open/.test(er.message || '') ? pgErr(er) : '내지 못했어요. 인터넷을 확인하고 다시 눌러 주세요. (사진은 그대로 있어요)', 4500); draw(); }
  };
  draw();
}
function pgResult(e) {
  const no = e.items.map((i, n) => ({ ...i, n: n + 1 })).filter(i => i.v === 'no'), ok = e.items.length - no.length;
  shell(`<p><a href="#" id="back">← 처음으로</a></p><div class="card" style="text-align:center"><div class="muted">${esc(e.title)}</div><p style="font-size:2.2rem;font-weight:800;margin:6px 0">${e.pct}점</p><p>${e.items.length}문제 가운데 ${ok}문제를 맞혔어요.${e.pct >= e.pass ? '<br><b>통과했어요! 👏</b>' : ''}</p></div>
    ${no.length ? `<div class="s2-sec"><h3>다시 볼 문제</h3></div>${no.map(i => `<div class="bxr no"><div class="tiny">${i.n}번${i.w ? ' · ' + esc(i.w) : ''}</div>${i.c ? `<div>${esc(i.c)}</div>` : '<div class="muted">아래 사진에서 확인해 보세요.</div>'}</div>`).join('')}` : ''}<div class="s2-sec"><h3>내가 낸 숙제</h3></div><div id="pgbox"><p class="muted">사진을 불러오는 중…</p></div>`);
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
  const tb = $('#tb'), R = PG.st.filter(r => pgStu(r.student_id)), n = f => R.filter(f).length;
  const state = r => ({ open: '<span class="badge bad">안 냈어요</span>', sent: '<span class="badge warn">채점할 차례</span>', done: '<span class="badge ok">확정</span>' }[r.status]);
  tb.innerHTML = `<div class="row between" style="margin-bottom:12px"><p class="muted" style="margin:0">아이가 낸 사진을 눌러서 채점해요. 점수는 확정해야 아이에게 보여요.</p><button class="btn" id="pgnew">＋ 숙제 내기</button></div>
    <div class="pgk">${[['낸 숙제', R.length], ['채점할 숙제', n(r => r.status === 'sent')], ['아직 안 낸 학생', n(r => r.status === 'open')]].map(([a, b]) => `<div class="card"><div class="muted">${a}</div><b>${b}</b></div>`).join('')}</div>
    ${PG.hw.map(h => { const L = R.filter(r => r.hw_id === h.id).sort((a, b) => 'sent open done'.indexOf(a.status) - 'sent open done'.indexOf(b.status));
      return `<div class="card"><div class="row between"><div><b>${esc(h.title)}</b><div class="tiny">${fmtDT(h.created_at)} · 통과 ${h.pass}점</div></div><button class="btn small ghost" data-ph="${h.id}">삭제</button></div>
      <div class="tablewrap"><table><thead><tr><th>학생</th><th>상태</th><th>점수</th><th></th></tr></thead><tbody>${L.map(r => `<tr><td><b>${esc(pgStu(r.student_id).name)}</b></td><td>${state(r)}</td><td>${r.status === 'done' ? `<b>${r.pct}점</b>${r.pct >= h.pass ? ' 통과' : ' 미통과'}` : '-'}</td><td>${r.status === 'open' ? '' : `<button class="btn small ${r.status === 'done' ? 'ghost' : ''}" data-ps="${r.id}">${r.status === 'done' ? '열기' : '채점하기'}</button>`}</td></tr>`).join('')}</tbody></table></div></div>`; }).join('') || '<div class="card muted">아직 낸 숙제가 없어요.</div>'}`;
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
    <label>학생</label><div class="picks" id="pgw">${L.map(s => `<label class="pick"><input type="checkbox" value="${s.id}"> ${esc(s.name)} <span class="tiny">${isPvStu(s) ? '연습용' : esc(s.grade)}</span></label>`).join('')}</div>
    <div class="row" style="gap:8px;margin-top:14px"><button class="btn" id="pgo">숙제 내기</button><button class="btn ghost" id="pgx">취소</button></div>`);
  $('#pgx').onclick = () => m.remove();
  $('#pgo').onclick = async e => {
    const ids = [...m.querySelectorAll('#pgw input:checked')].map(i => i.value), title = $('#pgt').value.trim(); if (!title) return toast('숙제 이름을 써 주세요'); if (!ids.length) return toast('학생을 골라 주세요');
    e.target.disabled = true;
    const { data, error } = await S.sb.from('paper_hw').insert({ title, pass: +$('#pgp').value }).select().single(); if (error) { e.target.disabled = false; return toast(errText(error), 4000); }
    const r = await S.sb.from('paper_subs').insert(ids.map(student_id => ({ hw_id: data.id, student_id }))).select();
    if (r.error) { await S.sb.from('paper_hw').delete().eq('id', data.id); e.target.disabled = false; return toast(errText(r.error), 4000); }
    m.remove(); toast(`${ids.length}명에게 숙제를 냈어요`); pgTab(); };
}
function pgCheck(r) {
  const h = PG.hw.find(x => x.id === r.hw_id), s = pgStu(r.student_id), m = modal(`<h2>${esc(s.name)} · ${esc(h.title)}</h2><div class="pg2"><div id="pgbox" class="pgtap"><p class="muted">사진을 불러오는 중…</p></div><div id="pgr"></div></div><div class="row" id="pgb" style="gap:8px;margin-top:14px;flex-wrap:wrap"></div>`);
  m.firstElementChild.classList.add('pgwide'); let I = r.items.map(i => ({ ...i })), dirty = false;
  const shut = () => { m.remove(); pgTab(); }, box = $('#pgbox');
  const save = async (up, msg) => { const { data, error } = await S.sb.from('paper_subs').update(up).eq('id', r.id).eq('sent_at', r.sent_at).select(); if (error || !data.length) { toast(error ? errText(error) : '그사이 숙제가 바뀌었어요. 다시 열어 주세요.', 4000); return false; } Object.assign(r, data[0]); dirty = false; toast(msg); return true; };
  /* 실수로 다른 곳을 눌러 창이 닫히면 채점이 사라지니, 닫기 단추로만 닫아요 */
  m.addEventListener('mousedown', e => { if (e.target === m) e.stopImmediatePropagation(); }, true);
  const draw = () => {
    const pct = pgPct(I), ok = I.filter(i => i.v === 'ok').length, y = $('#pgr').scrollTop;
    box.querySelectorAll('.pgph').forEach(d => { d.querySelectorAll('.pgm').forEach(x => x.remove()); d.insertAdjacentHTML('beforeend', pgMarks(I, +d.dataset.ph)); });
    $('#pgr').innerHTML = `<div class="pgsc">${pct == null ? '채점을 시작해요' : `${pct}점 · ${pct >= h.pass ? '통과' : '미통과'}`}</div><p class="muted">${pct == null ? '' : `${I.length}문제 중 ${ok}문제 맞음 · 기준 ${h.pass}점`}</p>
      <div class="pghow"><b>사진에서 문제 번호를 눌러요</b><br>한 번 ○ · 두 번 ✕ · 세 번 지우기</div>
      ${I.some(i => i.v === 'no') ? '<h3>틀린 문제 (안 써도 돼요)</h3>' + I.map((i, n) => i.v === 'no' ? `<div class="bxr no pgno"><b>${n + 1}번</b><select data-w="${n}" aria-label="${n + 1}번 틀린 이유"><option value="">틀린 이유</option>${PG_W.map(w => `<option ${i.w === w ? 'selected' : ''}>${w}</option>`).join('')}</select><input data-c="${n}" maxlength="200" aria-label="${n + 1}번 정답이나 한마디" placeholder="정답이나 한마디" value="${esc(i.c || '')}"></div>` : '').join('') : ''}`;
    $('#pgr').scrollTop = y; foot();
    m.querySelectorAll('[data-w]').forEach(e => e.onchange = () => { I[+e.dataset.w].w = e.value; dirty = true; foot(); });
    m.querySelectorAll('[data-c]').forEach(e => e.oninput = () => { I[+e.dataset.c].c = e.value; if (!dirty) { dirty = true; foot(); } });
  };
  const foot = () => {
    const done = r.status === 'done';
    $('#pgb').innerHTML = `<button class="btn" id="pgok" ${!I.length || (done && !dirty) ? 'disabled' : ''}>${done ? (dirty ? '고친 점수로 확정' : '확정했어요') : '점수 확정'}</button>${I.length ? '<button class="btn ghost" id="pgun">마지막 표시 지우기</button>' : ''}<button class="btn ghost" id="pgre">다시 내게 하기</button><button class="btn ghost" id="pgq">닫기</button>`;
    $('#pgq').onclick = () => { if (!dirty || confirm('아직 확정하지 않은 채점이 있어요. 지우고 닫을까요?')) shut(); };
    if ($('#pgun')) $('#pgun').onclick = () => { I.pop(); dirty = true; draw(); };
    $('#pgok').onclick = async b => { b.target.disabled = true; const items = I.map(i => ({ ...i, c: (i.c || '').trim() })); if (await save({ items, pct: pgPct(I), status: 'done', done_at: new Date().toISOString() }, '확정했어요. 아이 화면에 점수가 보여요.')) draw(); else b.target.disabled = false; };
    $('#pgre').onclick = async () => { const t = prompt('아이에게 보일 말을 써 주세요. 지금 낸 사진과 채점은 없어져요.', '글씨가 잘 안 보여요. 다시 찍어 주세요.'); if (t == null) return;
      const ps = r.photos.map(p => p.p); if (await save({ status: 'open', photos: [], items: [], pct: null, done_at: null, again: t.trim().slice(0, 100) || '다시 찍어 주세요.' }, '다시 내 달라고 했어요')) { await S.sb.storage.from('paper').remove(ps); shut(); } };
  };
  box.onclick = e => {
    const d = e.target.closest('.pgph'), k = e.target.closest('.pgm'); if (!d) return; dirty = true;
    if (k) { const n = +k.dataset.m; if (I[n].v === 'ok') I[n].v = 'no'; else I.splice(n, 1); }
    else { const b = d.getBoundingClientRect(), f = v => Math.round(Math.min(Math.max(v, 0.02), 0.98) * 1e4) / 1e4; I.push({ ph: +d.dataset.ph, v: 'ok', w: '', c: '', x: f((e.clientX - b.left) / b.width), y: f((e.clientY - b.top) / b.height) }); }
    draw(); };
  draw(); pgPhotos(box, r.photos, I);
}
