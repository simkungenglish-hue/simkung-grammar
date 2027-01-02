/* 심쿵에듀 문제은행 시험을 앱으로 내기 (표·함수: supabase/schema20_bank_exam.sql).
   학생: 원장님이 낸 시험만 첫 화면에 보여요. 제출하기 전에는 정답이 내려오지 않고, 채점은 서버가 해요.
   원장님: 문제은행 탭에서 학생을 골라 내고, 서술형을 확인하고, 틀린 것만 새 문제로 다시 내요. */
'use strict';
const BX = { ex: [], st: [], ok: false };
const bxErr = e => /exam_done/.test((e && e.message) || '') ? '이미 제출한 시험이에요.' : /no_exam/.test((e && e.message) || '') ? '원장님이 거둔 시험이에요.' : errText(e);
const bxBlank = v => v == null || !String(v).trim();

/* ---------- 결과 한 문제 (학생·원장님 함께 써요) ---------- */
function bxRow(q, i, v, m, btn) {
  const say = q.k === 'mc' ? (v == null ? '' : q.c[v]) : v, txt = bxBlank(say) ? '<i>안 썼어요</i>' : bkText(String(say));
  return `<div class="bxr ${m === true ? 'ok' : m === false ? 'no' : 'wait'}" data-bxi="${i}"><div class="tiny">${i + 1}번${q.s ? ' · ' + esc(q.s) : ''} · <b>${m === true ? '○ 맞음' : m === false ? '✕ 틀림' : '확인 중'}</b></div>
    ${q.p ? `<details><summary class="tiny">지문 보기</summary><div class="bxp">${bkText(q.p)}</div></details>` : ''}<p class="bxq">${bkText(q.q)}</p>
    <div>쓴 답: <b>${txt}</b></div>${m === true ? '' : `<div>${q.kd === 'wr' ? '모범 답안' : '정답'}: <b>${bkText(q.a[0])}</b></div>`}${q.e && m !== true ? `<div class="muted">${bkText(q.e)}</div>` : ''}${btn || ''}</div>`;
}

/* ---------- 학생 화면 ---------- */
async function bxHome() {
  let L; try { const { data, error } = await S.sb.rpc('bank_exam_list'); if (error) return; L = data || []; } catch (e) { return; }
  const at = document.querySelector('.s2-hero'), old = $('#bxhome'); if (old) old.remove();
  L = L.filter(e => !e.done_at || Date.now() - new Date(e.done_at) < 14 * 864e5).sort((a, b) => !!a.done_at - !!b.done_at); if (!at || !L.length) return;
  at.insertAdjacentHTML('afterend', `<div id="bxhome"><div class="s2-sec"><h3>📝 선생님이 낸 시험</h3></div>${L.map(e => `<div class="card"><div class="row between"><div style="flex:1;min-width:0"><b>${esc(e.title)}</b><div class="muted">${e.n}문제${e.done_at ? ' · ' + (e.pct == null ? '선생님이 확인하고 있어요' : e.pct + '점') : ''}</div></div>
    <button class="btn ${e.done_at ? 'ghost' : ''}" data-bx="${e.id}">${e.done_at ? '결과 보기' : '시험 보기'}</button></div></div>`).join('')}</div>`);
  document.querySelectorAll('[data-bx]').forEach(b => b.onclick = () => bxOpen(b.dataset.bx, b));
}
async function bxOpen(id, b) {
  b.disabled = true;
  try { const { data, error } = await S.sb.rpc('bank_exam_get', { p_exam: id }); if (error) throw error; data.done_at ? bxResult(data) : bxTake(data); }
  catch (e) { toast(bxErr(e), 4000); b.disabled = false; }
}
function bxTake(E) {
  const Q = E.questions, KEY = 'bx_' + S.user.id + '_' + E.id; let i = 0, A = Q.map(() => null), P = {}, busy = false;
  /* 풀다가 나가도 이 기기에 남아 있어요 */
  try { const d = JSON.parse(localStorage.getItem(KEY) || 'null'); if (d && d.A.length === Q.length) { A = d.A; P = d.P; i = d.i; } } catch (e) { /* 처음부터 */ }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify({ A, P, i })); } catch (e) { /* 저장이 막힌 기기 */ } };
  const go = n => { i = Math.max(0, Math.min(Q.length - 1, n)); keep(); draw(); window.scrollTo(0, 0); };
  async function send() {
    const left = A.map((v, n) => bxBlank(v) ? n + 1 : 0).filter(Boolean);
    if (busy || !confirm(left.length ? `아직 안 푼 문제가 있어요: ${left.join(', ')}번\n그래도 제출할까요?` : '제출할까요? 제출하면 고칠 수 없어요.')) return;
    busy = true; const b = $('#bxs'); if (b) b.disabled = true;
    try { const { data, error } = await S.sb.rpc('bank_exam_submit', { p_exam: E.id, p_answers: A }); if (error) throw error; try { localStorage.removeItem(KEY); } catch (e) { /* 그대로 */ } bxResult(data); window.scrollTo(0, 0); }
    catch (e) { toast(/fetch|network/i.test(e.message || '') ? '인터넷이 끊겼어요. 답은 남아 있으니 다시 눌러 주세요.' : bxErr(e), 4000); busy = false; if (b) b.disabled = false; }
  }
  function draw() {
    const x = Q[i], pk = P[i] || []; let b;
    if (x.k === 'mc') b = `<div class="bkch">${x.c.map((c, j) => `<button type="button" data-c="${j}" class="${A[i] === j ? 'on' : ''}" aria-pressed="${A[i] === j}"><b>${BK_NO[j]}</b><span>${bkText(c)}</span></button>`).join('')}</div>`;
    else if (x.k === 'or') b = `<div class="bko ${x.col ? 'col' : ''}">${pk.map((j, n) => `<button type="button" data-un="${n}">${esc(x.t[j])}</button>`).join('')}</div><div class="bkw ${x.col ? 'col' : ''}">${x.t.map((t, j) => pk.includes(j) ? '' : `<button type="button" data-pk="${j}">${esc(t)}</button>`).join('')}</div>`;
    else b = `${x.h ? `<p class="muted">힌트: ${esc(x.h)}</p>` : ''}<textarea id="bxi" rows="${x.kd === 'wr' ? 3 : 1}" maxlength="400" aria-label="답 쓰기" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="여기에 써요">${esc(A[i] || '')}</textarea>`;
    shell(`<p><a href="#" id="back">← 처음으로</a></p><h1 style="font-size:1.2rem">📝 ${esc(E.title)}</h1><div class="bxn">${Q.map((_, n) => `<button type="button" data-go="${n}" class="${n === i ? 'cur' : ''} ${bxBlank(A[n]) ? '' : 'did'}" aria-label="${n + 1}번${bxBlank(A[n]) ? '' : ' 풀었음'}">${n + 1}</button>`).join('')}</div>
      ${x.p ? `<div class="card bkp">${bkText(x.p)}</div>` : ''}<div class="card" style="margin-top:12px"><p class="muted">${i + 1} / ${Q.length}${x.pt ? ` · ${x.pt}점` : ''}${x.s ? ' · ' + esc(x.s) : ''}</p><p class="bkq">${bkText(x.q)}</p>${b}</div>
      <div class="row between" style="margin-top:12px"><button class="btn ghost" id="bxb" ${i ? '' : 'disabled'}>이전</button>${i < Q.length - 1 ? '<button class="btn" id="bxf">다음</button>' : '<button class="btn" id="bxs">제출하기</button>'}</div>`);
    const all = (s, f) => document.querySelectorAll(s).forEach(e => e.onclick = () => f(e));
    $('#back').onclick = e => { e.preventDefault(); keep(); studentHome(); };
    all('[data-go]', e => go(+e.dataset.go)); all('[data-c]', e => { A[i] = +e.dataset.c; keep(); draw(); });
    const set = p => { P[i] = p; A[i] = p.length ? p.map(j => x.t[j]).join(x.col ? '\n' : ' ') : null; keep(); draw(); };
    all('[data-pk]', e => set(pk.concat(+e.dataset.pk))); all('[data-un]', e => set(pk.filter((_, n) => n !== +e.dataset.un)));
    if ($('#bxi')) $('#bxi').oninput = e => { A[i] = e.target.value; keep(); document.querySelector(`[data-go="${i}"]`).classList.toggle('did', !bxBlank(A[i])); };
    $('#bxb').onclick = () => go(i - 1); if ($('#bxf')) $('#bxf').onclick = () => go(i + 1); if ($('#bxs')) $('#bxs').onclick = send;
  }
  draw();
}
function bxResult(E) {
  const Q = E.questions, M = E.marks, ok = M.filter(m => m === true).length, wait = M.filter(m => m == null).length, rows = f => Q.map((q, i) => f(M[i]) ? bxRow(q, i, E.answers[i], M[i]) : '').join('');
  shell(`<p><a href="#" id="back">← 처음으로</a></p><div class="card" style="text-align:center"><div class="muted">${esc(E.title)}</div><p style="font-size:2.2rem;font-weight:800;margin:6px 0">${wait ? '제출했어요' : E.pct + '점'}</p>
    <p>${Q.length}문제 가운데 ${ok}문제를 맞혔어요.${wait ? `<br>${wait}문제는 선생님이 확인한 뒤 점수가 나와요.` : ''}</p></div>
    ${ok < Q.length ? `<div class="s2-sec"><h3>다시 볼 문제</h3></div>${rows(m => m !== true)}` : '<div class="card" style="text-align:center">모두 맞혔어요! 👏</div>'}${ok ? `<details style="margin-top:14px"><summary>맞은 문제 ${ok}개 보기</summary>${rows(m => m === true)}</details>` : ''}`);
  $('#back').onclick = e => { e.preventDefault(); studentHome(); };
}
(function () { const _home = studentHome; studentHome = function () { const r = _home.apply(this, arguments); bxHome(); return r; }; })();

/* ---------- 원장님 화면 ---------- */
async function bxLoad() {
  const e = await S.sb.from('bank_exams').select('*').order('created_at', { ascending: false }).limit(100); BX.ok = !e.error; BX.ex = e.data || []; BX.st = []; if (!BX.ex.length) return;
  const s = await S.sb.from('bank_exam_students').select('*').in('exam_id', BX.ex.map(x => x.id)).limit(1000); if (s.error) throw s.error; BX.st = s.data || [];
}
const bxWait = r => r.done_at ? r.marks.filter(m => m == null).length : 0;
const bxStu = id => (T.allStu || T.students).find(s => s.id === id);
function bxList() {
  if (!BX.ok) return '';
  const w = BX.st.filter(bxWait).length;
  return `<h2 class="sect">📱 앱으로 낸 시험 ${BX.ex.length}개${w ? ` <span class="badge bad">확인할 답안 ${w}명</span>` : ''}</h2>${BX.ex.map(e => `<div class="card" style="padding:12px 16px"><div class="row between"><div><b>${esc(e.title)}</b><div class="tiny">${fmtDT(e.created_at)} · ${(e.spec.lv || []).map(l => NS_LV[l]).join('·')} · ${e.questions.length}문제 · ${bkCount(e.questions)}</div></div><button class="btn small ghost" data-xd="${e.id}" style="color:#dc2626">삭제</button></div>
    <div class="row" style="gap:6px;flex-wrap:wrap;margin-top:8px">${BX.st.filter(r => r.exam_id === e.id && bxStu(r.student_id)).map(r => `<button class="btn small ${bxWait(r) ? '' : 'ghost'}" data-xs="${e.id}|${r.student_id}">${esc(bxStu(r.student_id).name)} · ${!r.done_at ? '아직 안 봤어요' : bxWait(r) ? `확인 ${bxWait(r)}문제` : r.pct + '점'}</button>`).join('')}</div></div>`).join('') || '<div class="card muted">아직 앱으로 낸 시험이 없어요.</div>'}`;
}
function bxBind(tb) {
  tb.querySelectorAll('[data-xs]').forEach(b => b.onclick = () => bxCheck(...b.dataset.xs.split('|')));
  tb.querySelectorAll('[data-xd]').forEach(b => b.onclick = async () => {
    const e = BX.ex.find(x => x.id === b.dataset.xd); if (!confirm(`「${e.title}」 시험을 삭제할까요?\n학생들이 쓴 답과 점수도 함께 없어지고 되돌릴 수 없어요.`)) return;
    const { error } = await S.sb.from('bank_exams').delete().eq('id', e.id); if (error) return toast(errText(error), 4000); BX.ex = BX.ex.filter(x => x !== e); BX.st = BX.st.filter(r => r.exam_id !== e.id); toast('삭제했어요'); bkDraw(); });
}
async function bxSend(title, spec, questions, ids) {
  const { data, error } = await S.sb.from('bank_exams').insert({ title, spec, questions }).select().single(); if (error) throw error;
  const r = await S.sb.from('bank_exam_students').insert(ids.map(student_id => ({ exam_id: data.id, student_id }))).select();
  if (r.error) { await S.sb.from('bank_exams').delete().eq('id', data.id); throw r.error; }
  BX.ex.unshift(data); BX.st.push(...r.data);
}
/* src: 저장된 시험지(questions가 있음)나 새로 뽑을 범위. 학생이 보는 제목에는 난이도를 빼요 */
function bxGive(src) {
  if (!BX.ok) return toast('앱으로 시험 내기가 아직 준비되지 않았어요', 4000);
  const L = (T.allStu || T.students).slice().sort((a, b) => isPvStu(a) - isPvStu(b));
  const m = modal(`<h2>📱 앱으로 시험 내기</h2><p class="muted">${src.questions ? `「${esc(src.title)}」 ${src.questions.length}문제를 내요.` : '고른 범위에서 새 문제를 뽑아 내요. 시험지 목록에도 저장돼요.'} 고른 학생의 첫 화면에만 보여요.</p>
    <div class="picks" id="bxp">${L.map(s => `<label class="pick"><input type="checkbox" value="${s.id}"> ${esc(s.name)} <span class="tiny">${isPvStu(s) ? '연습용' : esc(s.grade)}</span></label>`).join('')}</div>
    <div class="row" style="gap:8px;margin-top:14px"><button class="btn" id="bxo">시험 내기</button><button class="btn ghost" id="bxx">취소</button></div>`);
  $('#bxx').onclick = () => m.remove();
  $('#bxo').onclick = async e => {
    const ids = [...m.querySelectorAll('#bxp input:checked')].map(i => i.value); if (!ids.length) return toast('학생을 골라 주세요');
    e.target.disabled = true;
    try { const p = src.questions ? src : await bkSave(src); if (!p) { e.target.disabled = false; return; } src = p; await bxSend(p.title.replace(/ · [하중상]+(?= \(|$)/, ''), p.spec, p.questions, ids); m.remove(); toast(`${ids.length}명에게 ${p.questions.length}문제 시험을 냈어요`, 4000); bkDraw(); }
    catch (x) { toast('시험을 내지 못했어요. ' + errText(x), 5000); e.target.disabled = false; }
  };
}
function bxCheck(eid, sid) {
  const e = BX.ex.find(x => x.id === eid), r = BX.st.find(x => x.exam_id === eid && x.student_id === sid), s = bxStu(sid), m = modal('<div id="bxc"></div>');
  const shut = () => { m.remove(); bkDraw(); };
  const draw = () => {
    const Q = e.questions, bad = r.done_at ? Q.filter((_, i) => r.marks[i] === false).length : 0, rows = f => Q.map((q, i) => f(r.marks[i]) ? bxRow({ ...q, kd: bkKd(q) }, i, r.answers[i], r.marks[i], `<div class="row" style="gap:6px;margin-top:6px"><button class="btn small ghost" data-mk="${i},1" ${r.marks[i] === true ? 'disabled' : ''}>○ 맞음</button><button class="btn small ghost" data-mk="${i},0" ${r.marks[i] === false ? 'disabled' : ''}>✕ 틀림</button></div>`) : '').join('');
    $('#bxc').innerHTML = `<h2>${esc(s.name)} · ${!r.done_at ? '아직 안 봤어요' : r.pct == null ? `확인할 문제 ${bxWait(r)}개` : r.pct + '점'}</h2><p class="muted">${esc(e.title)}${r.done_at ? ' · ' + fmtDT(r.done_at) + ' 제출' : ''}</p>
      ${r.done_at ? `${bxWait(r) ? '<h3>확인해 주세요</h3>' + rows(x => x == null) : ''}${bad ? '<h3>틀린 문제</h3>' + rows(x => x === false) : ''}<details style="margin-top:10px"><summary>맞은 문제 보기</summary>${rows(x => x === true)}</details>` : ''}
      <div class="row" style="gap:8px;margin-top:14px;flex-wrap:wrap">${bad && !bxWait(r) ? `<button class="btn" id="bxa">틀린 ${bad}문제, 새 문제로 다시 내기</button>` : ''}${r.done_at ? '<button class="btn ghost" id="bxre">같은 시험 다시 보게 하기</button>' : '<button class="btn ghost" id="bxre">이 학생 시험 거두기</button>'}<button class="btn ghost" id="bxq">닫기</button></div>`;
    $('#bxq').onclick = shut;
    m.querySelectorAll('[data-mk]').forEach(b => b.onclick = async () => {
      const [i, ok] = b.dataset.mk.split(',').map(Number); b.disabled = true;
      const { data, error } = await S.sb.rpc('bank_exam_mark', { p_exam: eid, p_student: sid, p_i: i, p_ok: !!ok }); if (error) { b.disabled = false; return toast(errText(error), 4000); } Object.assign(r, data); draw(); });
    $('#bxre').onclick = async () => {
      if (!confirm(r.done_at ? `${s.name} 학생이 쓴 답과 점수를 지우고 같은 시험을 다시 보게 할까요?` : `${s.name} 학생 화면에서 이 시험을 거둘까요?`)) return;
      const off = { answers: null, marks: null, pct: null, done_at: null }, q = S.sb.from('bank_exam_students'), { error } = await (r.done_at ? q.update(off) : q.delete()).eq('exam_id', eid).eq('student_id', sid);
      if (error) return toast(errText(error), 4000); if (r.done_at) Object.assign(r, off); else BX.st = BX.st.filter(x => x !== r); toast('처리했어요'); shut(); };
    if ($('#bxa')) $('#bxa').onclick = async b => {
      b.target.disabled = true;
      try { if (!Object.keys(T.keys).length) await loadKeys(); const qs = bxAgain(e, r), n = qs.filter(q => e.questions.some(o => o.id === q.id)).length; await bxSend(e.title.replace(/ 재시험$/, '') + ' 재시험', e.spec, qs, [sid]); toast(`${s.name} 학생에게 ${qs.length}문제 재시험을 냈어요${n ? ` (${n}문제는 새 문제가 없어 같은 문제예요)` : ''}`, 5000); shut(); }
      catch (x) { toast('재시험을 내지 못했어요. ' + errText(x), 5000); b.target.disabled = false; }
    };
  };
  draw();
}
/* 틀린 문제마다 단원·영역·난이도·종류가 같은 새 문제로 바꿔요. 새 문제가 없으면 같은 문제를 내요 */
function bxAgain(e, r) {
  const book = bkBooks().find(b => b.id === e.spec.book), seen = new Set(BX.st.filter(x => x.student_id === r.student_id).flatMap(x => ((BX.ex.find(y => y.id === x.exam_id) || {}).questions || []).map(q => q.id))), got = [];
  const pool = book ? shuffle(bkGather(book, e.spec, T.keys)) : [], key = q => [q.ls, q.ar, q.lv, bkKd(q)].join('|');
  e.questions.forEach((q, i) => { if (r.marks[i] !== false) return;
    const x = pool.find(p => key(p) === key(q) && !seen.has(p.id) && !got.some(g => bkClash(g, p))); if (x) seen.add(x.id); got.push(x || { ...q, pt: undefined, ks: [], z: [], old: 1 }); });
  return got.map(x => { if (!x.old) return bkSeal([x])[0]; const { old, ks, z, lk, se, ...q } = x; return q; });
}
