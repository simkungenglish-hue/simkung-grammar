/* 심쿵채점 (표·함수: supabase/schema23_paper.sql).
   학생: 종이 숙제를 사진으로 내고, 원장님이 오답을 보내면 그 번호만 다시 풀어 내요. 점수는 확정한 뒤에만 보여요.
   원장님: 사진을 눌러 ○와 ✕를 매기거나 「AI채점」을 눌러요. AI채점은 앱이 직접 하지 않고, 부탁만 남기면 원장님 PC의 클로드가 가져가 매겨요. */
'use strict';
const PG = { hw: [], st: [] };
const PG_W = ['주어·동사', '시제', '동사 모양', '철자', '뜻·어휘', '어순', '빠뜨림', '안 씀'];
const pgPct = L => L.length ? Math.round(100 * L.filter(i => i.v === 'ok').length / L.length) : null;
const pgErr = e => /not_open/.test((e && e.message) || '') ? '이미 낸 숙제예요.' : errText(e);
const pgNo = (i, n) => i.no || String(n + 1), pgBad = L => L.map((i, n) => ({ ...i, no: pgNo(i, n) })).filter(i => i.v === 'no');
const pgMarks = (items, ph) => items.map((i, n) => i.ph === ph ? `<i class="pgm ${i.v}" data-m="${n}" style="left:${i.x * 100}%;top:${i.y * 100}%"><em>${esc(pgNo(i, n))}</em>${i.v === 'check' ? '?' : ''}</i>` : '').join('');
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
  at.insertAdjacentHTML('afterend', `<div id="pghome"><div class="s2-sec"><h3>📷 사진으로 내는 숙제</h3></div>${L.map((e, n) => `<div class="card"><div class="row between"><div style="flex:1;min-width:0"><b>${esc(e.title)}</b><div class="muted">${e.again ? '다시 내 주세요: ' + esc(e.again) : { open: '아직 안 냈어요', sent: '냈어요 · 선생님이 확인하고 있어요', redo: `<b>${esc(e.nos.join(', '))}번</b>을 다시 풀어 보세요`, resent: '다시 푼 것을 냈어요 · 선생님이 확인하고 있어요', done: e.pct + '점' }[e.status]}</div></div>
    ${/sent/.test(e.status) ? '' : `<button class="btn ${e.status === 'done' ? 'ghost' : ''}" data-pg="${n}">${e.status === 'done' ? '결과 보기' : e.status === 'redo' ? '다시 풀기' : '사진 내기'}</button>`}</div></div>`).join('')}<div id="pgbell"></div></div>`); pgBell();
  document.querySelectorAll('[data-pg]').forEach(b => b.onclick = () => { const e = L[b.dataset.pg]; e.status === 'done' ? pgResult(e) : pgTake(e); window.scrollTo(0, 0); });
}
/* 앱 알림: 아이가 이 기기에서 한 번 켜 두면 오답이 왔을 때 알려 줘요 */
async function pgBell() {
  const box = $('#pgbell'), K = 'pgbell_' + S.user.id; if (!box) return;
  const say = (t, b) => { box.innerHTML = `<div class="card row between"><div style="flex:1;min-width:0">${t}</div>${b ? `<button class="btn small ghost" id="pgbl">${b}</button>` : ''}</div>`; };
  const put = async (sub, on) => { const j = sub.toJSON(), { error } = await S.sb.rpc('stu_push_set', { p_endpoint: j.endpoint, p_p256dh: j.keys.p256dh, p_auth: j.keys.auth, p_on: on }); if (error) throw error; try { on ? localStorage.setItem(K, j.endpoint) : localStorage.removeItem(K); } catch (e) { /* 저장이 막힌 기기 */ } };
  const mySub = async () => { const reg = await navigator.serviceWorker.getRegistration(); return reg && reg.pushManager.getSubscription(); };
  if (!pushSupported()) return /iPhone|iPad/.test(navigator.userAgent) ? say('🔔 사파리의 <b>공유 → 홈 화면에 추가</b>로 앱을 만들면 알림을 받을 수 있어요.') : undefined;
  if (Notification.permission === 'denied') return say('🔕 휴대폰 설정에서 심쿵에듀 알림을 허용하면 다시 풀 문제를 알려 줘요.');
  let on = false; try { const sub = Notification.permission === 'granted' && await mySub(); on = !!sub && localStorage.getItem(K) === sub.endpoint; } catch (e) { /* 꺼진 것으로 봐요 */ }
  say(on ? '🔔 알림이 켜져 있어요.' : '🔔 다시 풀 문제가 오면 알려 줄까요?', on ? '끄기' : '알림 켜기');
  $('#pgbl').onclick = async b => { b.target.disabled = true;
    try {
      if (on) await put(await mySub(), false);
      else { if (await Notification.requestPermission() !== 'granted') throw new Error('알림 허용을 눌러 주세요'); const { data: key, error } = await S.sb.rpc('push_public_key'); if (error || !key) throw new Error('알림을 켜지 못했어요. 선생님께 말해 주세요.');
        const reg = await navigator.serviceWorker.ready; await put(await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64uToBytes(key) }), true); toast('알림을 켰어요'); }
    } catch (e) { toast(errText(e), 4000); } pgBell(); };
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
    shell(`<p><a href="#" id="back">← 처음으로</a></p><h1 style="font-size:1.2rem">📷 ${esc(e.title)}</h1>${e.status === 'redo' ? `<div class="card" style="text-align:center"><div class="muted">이 번호만 다시 풀어요</div><p style="font-size:1.8rem;font-weight:800;margin:6px 0">${esc(e.nos.join(', '))}번</p><p class="muted">종이에 번호와 답을 다시 쓰고 사진을 찍어요.</p></div>` : ''}${e.again ? `<div class="card">선생님 말씀: <b>${esc(e.again)}</b></div>` : ''}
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
  const no = pgBad(e.items), ok = e.items.length - no.length, two = e.photos2.length, v2 = n => (e.items2.find(i => i.no === n) || {}).v;
  shell(`<p><a href="#" id="back">← 처음으로</a></p><div class="card" style="text-align:center"><div class="muted">${esc(e.title)}</div><p style="font-size:2.2rem;font-weight:800;margin:6px 0">${e.pct}점</p><p>${e.items.length}문제 가운데 ${ok}문제를 맞혔어요.${e.pct >= e.pass ? '<br><b>통과했어요! 👏</b>' : ''}${two ? `<br>다시 푼 ${no.length}문제 가운데 <b>${e.items2.filter(i => i.v === 'ok').length}문제</b>를 맞혔어요.` : ''}</p></div>
    ${no.length ? `<div class="s2-sec"><h3>다시 볼 문제</h3></div>${no.map(i => `<div class="bxr ${v2(i.no) === 'ok' ? 'ok' : 'no'}"><div class="tiny">${esc(i.no)}번${i.w ? ' · ' + esc(i.w) : ''}${v2(i.no) ? ` · <b>${v2(i.no) === 'ok' ? '다시 풀어 맞혔어요 ○' : '다시 풀어도 틀렸어요 ✕'}</b>` : ''}</div>${i.c ? `<div>${esc(i.c)}</div>` : '<div class="muted">아래 사진에서 확인해 보세요.</div>'}</div>`).join('')}` : ''}${two ? '<div class="s2-sec"><h3>다시 푼 것</h3></div><div id="pgbox2"></div>' : ''}<div class="s2-sec"><h3>내가 낸 숙제</h3></div><div id="pgbox"><p class="muted">사진을 불러오는 중…</p></div>`);
  $('#back').onclick = x => { x.preventDefault(); studentHome(); }; pgPhotos($('#pgbox'), e.photos, e.items); if (two) pgPhotos($('#pgbox2'), e.photos2, e.items2);
}
(function () { const _home = studentHome; studentHome = function () { const r = _home.apply(this, arguments); pgHome(); return r; }; })();

/* ---------- 원장님 화면 ---------- */
/* 바탕화면 아이콘(?open=paper)으로 열면 이 탭부터 보여요 */
if (/[?&]open=paper\b/.test(location.search)) T.tab = 'paper';
/* 숙제 알림을 누르면 열려 있던 앱도 이 탭으로 와요. 채점 창이 열려 있으면 그대로 둬요 */
if ('serviceWorker' in navigator) navigator.serviceWorker.addEventListener('message', e => { if (/open=paper/.test((e.data || {}).open || '') && S.profile && S.profile.role === 'teacher' && !document.querySelector('.modal-bg')) { T.tab = 'paper'; drawTeacher(); } });
/* AI채점: 앱은 부탁만 남기고, 원장님이 클로드에게 「숙제 채점해 줘」라고 하면 PC의 클로드가 가져가 매겨요 (supabase/functions/paper-photo) */
const PG_AI = true, PG_SAY = '숙제 채점해 줘', pgPhone = () => /Android|iPhone|iPad/.test(navigator.userAgent);
/* PC: 클로드 앱이 말을 적어 둔 채로 열려요. 핸드폰: 말을 복사하고 클로드를 열어요 */
function pgClaude() {
  if (!pgPhone()) { location.href = 'claude://code/new?q=' + encodeURIComponent(PG_SAY); return toast('클로드가 열리면 보내기를 눌러 주세요', 5000); }
  const w = window.open('https://claude.ai/code', '_blank'); navigator.clipboard.writeText(PG_SAY).then(() => toast('「숙제 채점해 줘」를 복사했어요. 클로드 대화에 붙여 넣고 보내 주세요.', 6000), () => toast('클로드 대화에 「숙제 채점해 줘」라고 써 주세요.', 6000)); return w;
}
const pgWait = r => r.status === 'sent' && /wait|busy/.test(r.ai), pgCan = r => PG_AI && r.status === 'sent' && !pgWait(r) && !r.items.length;
/* AI채점 부탁하기 */
async function pgAsk(L) {
  const { data, error } = await S.sb.from('paper_subs').update({ ai: 'wait', ai_at: new Date().toISOString() }).in('id', L.map(r => r.id)).eq('status', 'sent').select(); if (error) { toast(errText(error), 4000); return false; }
  data.forEach(d => Object.assign(PG.st.find(r => r.id === d.id), d)); toast(`${data.length}명의 숙제를 골라 두었어요. 이제 「숙제 채점해 줘」를 눌러 주세요.`, 4500); return true;
}
async function pgNote(r, kind) {
  const { data, error } = await S.sb.rpc('paper_push', { p_sub: r.id, p_kind: kind }); return error ? '앱 알림은 보내지 못했어요. 아이 첫 화면에는 보여요.' : data ? '아이 휴대폰으로 앱 알림을 보냈어요.' : '아이가 아직 앱 알림을 안 켰어요. 아이 첫 화면에는 보여요.';
}
const pgStu = id => (T.allStu || T.students).find(s => s.id === id);
async function pgTab() {
  const tb = $('#tb'); tb.innerHTML = '<p class="muted">숙제를 불러오는 중…</p>';
  const h = await S.sb.from('paper_hw').select('*').order('created_at', { ascending: false }).limit(100), s = h.error || !h.data.length ? { data: [] } : await S.sb.from('paper_subs').select('*').in('hw_id', h.data.map(x => x.id)).limit(1000);
  if (h.error || s.error) { tb.innerHTML = `<div class="card">심쿵채점을 불러오지 못했어요. ${esc(errText(h.error || s.error))}</div>`; return; }
  PG.hw = h.data; PG.st = s.data; if (tb.isConnected && T.tab === 'paper') pgDraw();
}
/* 이 기기에서 알림이 꺼져 있을 때만 켜기 단추를 보여요 */
async function pgOwnerBell() {
  let st = ''; try { st = await pushState(); } catch (e) { /* 모르면 안 보여요 */ } const box = $('#pgob'); if (!box || !/off|denied/.test(st)) return;
  box.innerHTML = `<div class="card row between"><div style="flex:1;min-width:0">${st === 'off' ? '🔔 이 기기에서 숙제 알림을 받을까요?' : '🔕 이 기기는 알림이 막혀 있어요. 휴대폰 설정에서 심쿵에듀 알림을 허용해 주세요.'}</div>${st === 'off' ? '<button class="btn small" id="pgobb">알림 켜기</button>' : ''}</div>`;
  if (st === 'off') $('#pgobb').onclick = async e => { e.target.disabled = true; try { await pushEnable(); toast('알림을 켰어요. 아이가 숙제를 내면 알려 드려요.', 4000); box.innerHTML = ''; } catch (x) { toast(errText(x), 4500); pgOwnerBell(); } };
}
function pgDraw() {
  const tb = $('#tb'), R = PG.st.filter(r => pgStu(r.student_id)), n = f => R.filter(f).length;
  const B = (c, t) => `<span class="badge ${c}">${t}</span>`, can = R.filter(pgCan), W = n(pgWait);
  const state = r => pgWait(r) ? B('', 'AI채점 기다리는 중') : r.status === 'sent' && r.ai === 'done' ? B('warn', 'AI가 채점했어요 · 확인해 주세요') : r.status === 'sent' && r.ai === 'fail' ? B('bad', 'AI가 못 읽었어요 · 직접 채점해 주세요') : ({ open: B('bad', '안 냈어요'), sent: B('warn', '채점할 차례'), redo: B('', `오답 ${pgBad(r.items).length}문제 다시 푸는 중`), resent: B('warn', '다시 푼 것 채점할 차례'), done: B('ok', '확정') }[r.status]) + (r.sim ? ' ' + B('', '비슷한 문제 냄') : '');
  tb.innerHTML = `<div class="row between" style="margin-bottom:12px"><p class="muted" style="margin:0">점수는 확정해야 아이에게 보여요.</p><div class="row" style="gap:8px;flex-wrap:wrap">${PG_AI ? `<button class="btn ghost" id="pgall" ${can.length ? '' : 'disabled'}>🤖 AI채점 (${can.length}명)</button>` : ''}<button class="btn" id="pgnew">＋ 숙제 내기</button></div></div>
    <div id="pgob"></div>${W ? `<div class="card row between"><div style="flex:1;min-width:0">🤖 <b>${W}명</b>의 숙제가 클로드를 기다려요.<div class="tiny">${pgPhone() ? '누르면 말이 복사되고 클로드가 열려요. 대화에 붙여 넣고 보내 주세요.' : '누르면 클로드가 열려요. 거기서 보내기를 눌러 주세요.'}</div></div><button class="btn" id="pgsay">숙제 채점해 줘</button></div>` : ''}<div class="pgk">${[['낸 숙제', R.length], ['채점할 숙제', n(r => /sent/.test(r.status) && !pgWait(r))], ['아직 안 낸 학생', n(r => /open|redo/.test(r.status))]].map(([a, b]) => `<div class="card"><div class="muted">${a}</div><b>${b}</b></div>`).join('')}</div>
    ${PG.hw.map(h => { const L = R.filter(r => r.hw_id === h.id).sort((a, b) => 'sent resent redo open done'.split(' ').indexOf(a.status) - 'sent resent redo open done'.split(' ').indexOf(b.status));
      return `<div class="card"><div class="row between"><div><b>${esc(h.title)}</b><div class="tiny">${fmtDT(h.created_at)} · 통과 ${h.pass}점</div></div><button class="btn small ghost" data-ph="${h.id}">삭제</button></div>
      <div class="tablewrap"><table><thead><tr><th>학생</th><th>상태</th><th>점수</th><th></th></tr></thead><tbody>${L.map(r => `<tr><td><b>${esc(pgStu(r.student_id).name)}</b></td><td>${state(r)}</td><td>${r.pct != null && /redo|resent|done/.test(r.status) ? `<b>${r.pct}점</b>${r.pct >= h.pass ? ' 통과' : ' 미통과'}${r.status === 'done' && r.photos2.length ? `<div class="tiny">다시 풀어 ${r.items2.filter(i => i.v === 'ok').length}/${pgBad(r.items).length}</div>` : ''}` : '-'}</td><td>${r.status === 'open' ? '' : `<button class="btn small ${/done|redo/.test(r.status) ? 'ghost' : ''}" data-ps="${r.id}">${/done|redo/.test(r.status) ? '열기' : r.ai === 'done' && r.status === 'sent' ? '확인하기' : '채점하기'}</button>${pgCan(r) ? ` <button class="btn small ghost" data-pa="${r.id}">AI채점</button>` : ''}`}</td></tr>`).join('')}</tbody></table></div></div>`; }).join('') || '<div class="card muted">아직 낸 숙제가 없어요.</div>'}`;
  if (W) $('#pgsay').onclick = pgClaude;
  /* 기다리는 동안에는 20초마다 새로 봐요 */
  clearTimeout(PG.t); if (W) PG.t = setTimeout(function look() { if (T.tab !== 'paper' || !$('#pgsay')) return; if (document.querySelector('.modal-bg') || document.hidden) PG.t = setTimeout(look, 20000); else pgTab(); }, 20000);
  pgOwnerBell(); $('#pgnew').onclick = pgNew; if (PG_AI) $('#pgall').onclick = async () => { if (confirm(`${can.length}명의 숙제를 클로드에게 맡길까요?`) && await pgAsk(can)) pgDraw(); };
  tb.querySelectorAll('[data-pa]').forEach(b => b.onclick = async () => { b.disabled = true; if (await pgAsk([PG.st.find(r => r.id === b.dataset.pa)])) pgDraw(); else b.disabled = false; });
  tb.querySelectorAll('[data-ps]').forEach(b => b.onclick = () => pgCheck(PG.st.find(r => r.id === b.dataset.ps)));
  tb.querySelectorAll('[data-ph]').forEach(b => b.onclick = async () => {
    const h = PG.hw.find(x => x.id === b.dataset.ph), ps = PG.st.filter(r => r.hw_id === h.id).flatMap(r => [...r.photos, ...r.photos2].map(p => p.p)); if (!confirm(`「${h.title}」 숙제를 삭제할까요?\n아이들이 낸 사진과 점수도 함께 없어지고 되돌릴 수 없어요.`)) return;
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
  const h = PG.hw.find(x => x.id === r.hw_id), s = pgStu(r.student_id), m = modal(`<h2>${esc(s.name)} · ${esc(h.title)}</h2><div class="pg2"><div id="pgbox" class="pgtap"></div><div id="pgr"></div></div><div class="row" id="pgb" style="gap:8px;margin-top:14px;flex-wrap:wrap"></div>`);
  m.firstElementChild.classList.add('pgwide');
  /* two: 오답만 다시 푼 것을 채점하는 화면. 번호는 처음에 틀린 번호가 차례로 붙어요 */
  let two = r.photos2.length > 0, I, dirty, lock;
  const nos = pgBad(r.items).map(i => i.no), shut = () => { m.remove(); pgTab(); }, box = $('#pgbox');
  const save = async up => { let q = S.sb.from('paper_subs').update(up).eq('id', r.id).eq('status', r.status); q = r.status === 'sent' ? q.eq('sent_at', r.sent_at) : q; const { data, error } = await q.select(); if (error || !data.length) { toast(error ? errText(error) : '그사이 숙제가 바뀌었어요. 다시 열어 주세요.', 4000); return false; } Object.assign(r, data[0]); dirty = false; return true; };
  const show = () => { I = (two ? r.items2 : r.items).map(i => ({ ...i })); dirty = false; lock = r.status === 'redo' || (!two && r.photos2.length > 0); box.classList.toggle('pgtap', !lock); box.innerHTML = '<p class="muted">사진을 불러오는 중…</p>'; draw(); pgPhotos(box, two ? r.photos2 : r.photos, I); };
  /* 실수로 다른 곳을 눌러 창이 닫히면 채점이 사라지니, 닫기 단추로만 닫아요 */
  m.addEventListener('mousedown', e => { if (e.target === m) e.stopImmediatePropagation(); }, true);
  const marks = () => box.querySelectorAll('.pgph').forEach(d => { d.querySelectorAll('.pgm').forEach(x => x.remove()); d.insertAdjacentHTML('beforeend', pgMarks(I, +d.dataset.ph)); });
  const draw = () => {
    const pct = pgPct(I), ok = I.filter(i => i.v === 'ok').length, chk = I.filter(i => i.v === 'check').length, y = $('#pgr').scrollTop, D = lock ? 'disabled' : ''; marks();
    $('#pgr').innerHTML = `${r.photos2.length ? `<div class="row" style="gap:6px;margin-bottom:8px"><button class="btn small ${two ? 'ghost' : ''}" data-two="">처음 푼 것</button><button class="btn small ${two ? '' : 'ghost'}" data-two="1">다시 푼 것</button></div>` : ''}
      <div class="pgsc">${pct == null ? '채점을 시작해요' : chk ? `확인할 문제 ${chk}개` : two ? `다시 푼 ${nos.length}문제 중 ${ok}문제 맞음` : `${pct}점 · ${pct >= h.pass ? '통과' : '미통과'}`}</div><p class="muted">${two ? `채점할 번호: ${esc(nos.join(', '))}번` : pct == null ? '' : `${I.length}문제 중 ${ok}문제 맞음 · 기준 ${h.pass}점`}</p>
      ${lock ? (r.status === 'redo' ? `<div class="pghow">아이가 <b>${esc(nos.join(', '))}번</b>을 다시 풀고 있어요.</div>` : '') : `<div class="pghow"><b>사진에서 문제 번호를 눌러요</b><br>한 번 ○ · 두 번 ✕ · 세 번 지우기</div>`}
      ${pgWait(r) && !two ? '<div class="pghow">🤖 클로드를 기다리는 중이에요. 목록에서 「숙제 채점해 줘」를 눌러 주세요. 지금 직접 채점하셔도 돼요.</div>' : ''}
      ${chk ? '<h3>확인해 주세요</h3>' + I.map((i, n) => i.v === 'check' ? `<div class="bxr wait"><b>${esc(pgNo(i, n))}번</b> 쓴 답: <b>${esc(i.a || '-')}</b>${i.c ? `<div>정답: ${esc(i.c)}</div>` : ''}${i.t ? `<div class="muted">${esc(i.t)}</div>` : ''}<div class="row" style="gap:6px;margin-top:6px"><button class="btn small ghost" data-v="${n},ok">○ 맞음</button><button class="btn small ghost" data-v="${n},no">✕ 틀림</button></div></div>` : '').join('') : ''}
      ${!two && I.some(i => i.v === 'no') ? '<h3>틀린 문제</h3><p class="tiny">교재 번호와 다르면 번호를 고쳐 주세요. 이유와 정답은 안 써도 돼요.</p>' + I.map((i, n) => i.v === 'no' ? `<div class="bxr no pgno"><span><input class="pgn" data-n="${n}" maxlength="8" value="${esc(pgNo(i, n))}" aria-label="문제 번호" ${D}>번</span><select data-w="${n}" aria-label="틀린 이유" ${D}><option value="">틀린 이유</option>${[...new Set([...PG_W, ...(i.w ? [i.w] : [])])].map(w => `<option ${i.w === w ? 'selected' : ''}>${esc(w)}</option>`).join('')}</select><input data-c="${n}" maxlength="200" aria-label="정답이나 한마디" placeholder="정답이나 한마디" value="${esc(i.c || '')}" ${D}>${i.a ? `<div class="tiny" style="grid-column:1/-1">쓴 답: ${esc(i.a)}</div>` : ''}</div>` : '').join('') : ''}`;
    $('#pgr').scrollTop = y; foot();
    const on = (q, k, f) => m.querySelectorAll(q).forEach(e => e[k] = () => { f(e); if (!dirty) { dirty = true; foot(); } });
    on('[data-w]', 'onchange', e => { I[+e.dataset.w].w = e.value; }); on('[data-c]', 'oninput', e => { I[+e.dataset.c].c = e.value; }); on('[data-n]', 'oninput', e => { I[+e.dataset.n].no = e.value.trim(); marks(); });
    m.querySelectorAll('[data-v]').forEach(e => e.onclick = () => { const [n, v] = e.dataset.v.split(','); I[+n].v = v; if (v === 'ok') I[+n].c = ''; dirty = true; draw(); });
    m.querySelectorAll('[data-two]').forEach(e => e.onclick = () => { if (dirty && !confirm('아직 저장하지 않은 채점이 있어요. 지우고 넘어갈까요?')) return; two = !!e.dataset.two; show(); });
  };
  const foot = () => {
    const done = r.status === 'done', bad = pgBad(I).length, left = two ? nos.length - I.length : 0, off = !I.length || left || I.some(i => i.v === 'check') || (done && !dirty) ? 'disabled' : '', b = (id, t, c, x) => `<button class="btn ${c || ''}" id="${id}" ${x || ''}>${t}</button>`;
    $('#pgb').innerHTML = lock ? (r.status === 'redo' ? b('pgok', '기다리지 않고 확정', 'ghost') : '') + b('pgq', '닫기', 'ghost')
      : (!two && bad && !done ? b('pgsend', `오답 ${bad}문제 보내기`, '', off) + b('pgok', '다시 풀기 없이 확정', 'ghost', off) : b('pgok', done ? (dirty ? '고친 점수로 확정' : '확정했어요') : left ? `${left}문제 남았어요` : '점수 확정', done && !dirty ? 'ghost' : '', off))
      + (done && nos.length && !dirty ? b('pgsim', '비슷한 문제 내기') : '') + (pgCan(r) && !I.length ? b('pgai', '🤖 AI채점', 'ghost') : '') + (I.length ? b('pgun', '마지막 표시 지우기', 'ghost') : '') + (done && r.photos2.length ? '' : b('pgre', '다시 내게 하기', 'ghost')) + b('pgq', '닫기', 'ghost');
    const on = (id, f) => { if ($(id)) $(id).onclick = f; }, now = () => new Date().toISOString();
    /* 번호를 굳혀서 저장해요 */
    const fix = () => I.map((i, n) => ({ ...i, no: pgNo(i, n), c: (i.c || '').trim() })), go = async (e, up, f) => { e.target.disabled = true; if (await save(up)) await f(); else e.target.disabled = false; };
    on('#pgq', () => { if (!dirty || confirm('아직 저장하지 않은 채점이 있어요. 지우고 닫을까요?')) shut(); });
    on('#pgun', () => { I.pop(); dirty = true; draw(); });
    on('#pgai', async () => { if (await pgAsk([r])) shut(); });
    on('#pgok', e => go(e, { ...(lock ? {} : two ? { items2: fix() } : { items: fix(), pct: pgPct(I) }), status: 'done', again: '', ai: '', done_at: now() }, () => { toast('확정했어요. 아이 화면에 점수가 보여요.'); pgCheckAgain(m, r); }));
    on('#pgsend', e => go(e, { items: fix(), pct: pgPct(I), status: 'redo', again: '', ai: '' }, async () => { toast(`오답 ${bad}문제를 보냈어요. ` + await pgNote(r, 'redo'), 5000); shut(); }));
    on('#pgsim', async e => { const b = e.target; b.disabled = true; b.textContent = '문제은행 여는 중…'; await pgSim(r, h, s, () => pgCheckAgain(m, r)); b.disabled = false; b.textContent = '비슷한 문제 내기'; }); if ($('#pgsim')) pgBank().catch(() => { /* 누를 때 다시 해 봐요 */ });
    on('#pgre', async () => { const t = prompt('아이에게 보일 말을 써 주세요. 지금 낸 사진과 채점은 없어져요.', '글씨가 잘 안 보여요. 다시 찍어 주세요.'); if (t == null) return;
      const ps = (two ? r.photos2 : r.photos).map(p => p.p), again = t.trim().slice(0, 100) || '다시 찍어 주세요.';
      if (await save(two ? { status: 'redo', photos2: [], items2: [], done_at: null, again } : { status: 'open', photos: [], items: [], pct: null, done_at: null, ai: '', again })) { await S.sb.storage.from('paper').remove(ps); toast('다시 내 달라고 했어요. ' + await pgNote(r, 'again'), 5000); shut(); } });
  };
  box.onclick = e => {
    const d = e.target.closest('.pgph'), k = e.target.closest('.pgm'); if (!d || lock) return;
    if (k) { const i = I[+k.dataset.m]; if (i.v === 'check') i.v = 'ok'; else if (i.v === 'ok') i.v = 'no'; else I.splice(+k.dataset.m, 1); if (i.v === 'ok') i.c = ''; }
    else { const no = two ? nos.find(x => !I.some(i => i.no === x)) : ''; if (two && !no) return toast('다시 푼 문제를 모두 매겼어요');
      const b = d.getBoundingClientRect(), f = v => Math.round(Math.min(Math.max(v, 0.02), 0.98) * 1e4) / 1e4; I.push({ ph: +d.dataset.ph, no, v: 'ok', w: '', c: '', x: f((e.clientX - b.left) / b.width), y: f((e.clientY - b.top) / b.height) }); }
    dirty = true; draw(); };
  show();
}
const pgCheckAgain = (m, r) => { m.remove(); pgCheck(r); };
/* 비슷한 문제: 틀린 번호마다 단원을 고르면 문제은행에서 아직 안 푼 문제를 뽑아 앱 시험으로 내요 */
/* 문제은행은 불러오는 데 몇 초 걸려서, 확정한 숙제를 여는 순간 미리 불러 둬요 */
const pgBank = () => PG.bank || (PG.bank = Promise.all([(async () => { if (!VT.loaded) await loadVT(); if (!VP.all) await vpLoad(); await bxLoad(); })(), Object.keys(T.keys).length ? 0 : loadKeys()]).catch(e => { PG.bank = null; throw e; }));
async function pgSim(r, h, s, after) {
  try { await pgBank(); } catch (e) { return toast('문제은행을 불러오지 못했어요. ' + errText(e), 4000); }
  const books = bkBooks().filter(b => bkAreas(b.L).length), bad = pgBad(r.items), again = n => (r.items2.find(i => i.no === n) || {}).v === 'no', opt = (v, t, on) => `<option value="${esc(v)}" ${on ? 'selected' : ''}>${esc(t)}</option>`;
  if (!books.length) return toast('문제은행에 아직 문제가 없어요', 4000);
  let last = ''; try { last = localStorage.getItem('pgsim_' + s.id) || ''; } catch (e) { /* 첫 교재부터 */ }
  /* 클로드가 채점하며 골라 둔 단원(i.u). 한 번에 교재 하나로 내니 가장 많이 나온 교재로 열어요 */
  const ai = (b, i) => i.u ? b.L.find(l => l.units.some(u => u.code === i.u)) : null, hit = b => bad.filter(i => ai(b, i)).length, top = books.reduce((a, b) => hit(b) > hit(a) ? b : a), any = hit(top) > 0; if (any) last = top.id;
  const m = modal(`<h2>비슷한 문제 내기 · ${esc(s.name)}</h2><p class="muted">${any ? 'AI가 틀린 내용에 맞는 단원을 골라 두었어요. 다르면 바꿔 주세요.' : '틀린 번호가 어느 단원인지 골라 주세요. 그 단원에서 아직 안 푼 문제를 뽑아요.'}</p>
    <div class="row" style="gap:8px;flex-wrap:wrap"><label style="flex:2;min-width:180px">교재<select id="psb">${books.map(b => opt(b.id, b.id, b.id === last)).join('')}</select></label><label style="flex:1;min-width:110px">난이도<select id="psl">${['lo', 'mid', 'hi'].map(l => opt(l, NS_LV[l], l === ({ 70: 'lo', 90: 'hi' }[h.pass] || 'mid'))).join('')}</select></label></div>
    ${bad.map((i, n) => `<div class="bxr no pssr"><label><input type="checkbox" data-sk="${n}" checked> <b>${esc(i.no)}번</b>${again(i.no) ? ' <span class="badge bad">또 틀림</span>' : ''}${i.w ? ` <span class="tiny">${esc(i.w)}</span>` : ''}</label><div class="row" style="gap:6px"><select data-su="${n}" aria-label="단원" style="flex:3;min-width:0"></select><select data-sa="${n}" aria-label="영역" style="flex:2;min-width:0"></select><select data-sn="${n}" aria-label="문제 수" style="flex:1;min-width:0">${[1, 2, 3].map(x => opt(x, x + '문제', x === 2)).join('')}</select></div></div>`).join('')}
    <div class="row" style="gap:8px;margin-top:14px"><button class="btn" id="pso">학생에게 내기</button><button class="btn ghost" id="psx">취소</button></div>`);
  const E = (k, n) => m.querySelector(`[data-${k}="${n}"]`), book = () => books.find(b => b.id === $('#psb').value), own = new Set();
  const areas = n => { const a = bkAreas(book().L.filter(l => l.id === E('su', n).value)), v = E('sa', n).value; E('sa', n).innerHTML = a.map(x => opt(x, x, x === (a.includes(v) ? v : a.includes('문법') ? '문법' : a[0]))).join(''); };
  const fill = () => { own.clear(); const L = book().L.filter(l => bkAreas([l]).length); bad.forEach((i, n) => { const a = ai(book(), i); if (a) own.add(n); E('su', n).innerHTML = opt('', '단원을 골라 주세요', !a) + L.map(l => opt(l.id, l.id, l === a)).join(''); areas(n); }); };
  /* 위에서 고른 단원을 아래 번호들도 따라가요. 따로 고른 번호는 그대로 둬요 */
  bad.forEach((_, n) => { const down = k => { own.add(n); for (let j = n + 1; j < bad.length && !own.has(j); j++) { E(k, j).value = E(k, n).value; if (k === 'su') areas(j); } }; E('su', n).onchange = () => { areas(n); down('su'); }; E('sa', n).onchange = () => down('sa'); });
  $('#psb').onchange = fill; fill(); $('#psx').onclick = () => m.remove();
  $('#pso').onclick = async e => {
    const P = bad.map((i, n) => ({ n: +E('sn', n).value, ls: E('su', n).value, ar: E('sa', n).value, no: i.no, on: E('sk', n).checked })).filter(x => x.on); if (!P.length) return toast('번호를 골라 주세요'); const no = P.find(x => !x.ls); if (no) return toast(`${no.no}번 단원을 골라 주세요. 안 낼 번호는 체크를 빼면 돼요.`, 4000);
    e.target.disabled = true; e.target.textContent = '문제 내는 중…'; const b = book(), lv = $('#psl').value, used = new Map(BX.st.filter(x => x.student_id === s.id).flatMap(x => ((BX.ex.find(y => y.id === x.exam_id) || {}).questions || []).map(q => [q.id, 1]))), got = [], less = [];
    for (const p of P) { const pick = L => bkPick(bkGather(b, { ls: [p.ls], ar: [p.ar], lv: L }, T.keys), p.n - (got.length - at), { used, taken: got }), at = got.length; got.push(...pick([lv])); if (got.length - at < p.n) got.push(...pick(['lo', 'mid', 'hi'])); if (got.length - at < p.n) less.push(p.no); }
    if (!got.length) { e.target.disabled = false; e.target.textContent = '학생에게 내기'; return toast('고른 단원에는 낼 수 있는 문제가 없어요. 다른 단원을 골라 주세요.', 4500); }
    try {
      await bxSend(h.title.slice(0, 60) + ' 비슷한 문제', { book: b.id, ls: [...new Set(P.map(p => p.ls))], ar: [...new Set(P.map(p => p.ar))], lv: [lv], paper: r.id }, bkSeal(got), [s.id]);
      const u = await S.sb.from('paper_subs').update({ sim: BX.ex[0].id }).eq('id', r.id).select(); if (!u.error && u.data.length) Object.assign(r, u.data[0]); try { localStorage.setItem('pgsim_' + s.id, b.id); } catch (x) { /* 다음에 다시 골라요 */ }
      toast(`${s.name} 학생에게 ${got.length}문제를 냈어요. ${less.length ? `${less.join(', ')}번은 남은 문제가 모자라 적게 나왔어요. ` : ''}` + await pgNote(r, 'sim'), 6000); m.remove(); after();
    } catch (x) { toast('문제를 내지 못했어요. ' + errText(x), 5000); e.target.disabled = false; e.target.textContent = '학생에게 내기'; }
  };
}
