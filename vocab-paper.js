/* 심쿵에듀 어휘 - 시험지 은행(원장님): 단어를 무작위로 뽑아 시험지를 만들고, 문제와 정답을 vocab_papers에 그대로 저장해요.
   저장된 시험지는 나중에 단어장을 고쳐도 바뀌지 않아요. */
'use strict';
const VP = { list: null, f: null };
const VP_TYPES = [['ko', '영어 보고 뜻 쓰기', '영어를 보고 우리말 뜻을 쓰세요.'], ['en', '뜻 보고 영어 쓰기', '우리말 뜻에 맞는 영어를 쓰세요.'],
  ['cko', '뜻 고르기 (5지선다)', '낱말의 뜻으로 알맞은 것을 고르세요.'], ['cen', '영어 고르기 (5지선다)', '우리말 뜻에 맞는 낱말을 고르세요.'],
  ['blank', '예문 빈칸 쓰기', '해석을 보고 빈칸에 알맞은 말을 쓰세요. 첫 글자는 나와 있어요.']];
const VP_NO = '①②③④⑤';

/* ---------- 단어 모으기: 단어장 + 내신대비 단원 어휘 ---------- */
function vpBooks() {
  const L = VT.books.filter(b => vtUnits(b.id).length).map(b => ({ id: b.id, title: b.title, units: vtUnits(b.id).map(u => ({ id: u.id, name: vtUnitLabel(b, u), items: vtItems(u.id) })) }));
  [...(window.NS_PACKS || [])].reverse().forEach(p => {
    const W = p.make(new Proxy({ lv: () => 'mid', shuf: a => a }, { get: (o, k) => o[k] || (() => ({})) })).W; if (!W) return;
    L.unshift({ id: 'ns:' + p.id, title: `내신 ${p.book} ${p.grade} ${p.lesson}`, units: W.map((g, i) => ({ id: 'ns' + i, name: g.t, items: g.w.map(w => ({ word: w.en, meaning: w.ko })) })) });
  });
  return L;
}
/* ---------- 문제 만들기 ---------- */
const vpKey = w => String(w).trim().toLowerCase();
/* 괄호를 뺀 꼴과 푼 꼴을 모두 봐요: ~ (위)에 → 위에 */
const vpGloss = s => [String(s || '').replace(/\([^)]*\)|\[[^\]]*\]/g, ''), String(s || '').replace(/[()[\]]/g, '')].flatMap(t => t.split(/[,;/·]/)).map(x => x.replace(/[~\s.]/g, '')).filter(x => x && !/^(에|에서|의|를|을)$/.test(x));
/* 뜻이 같거나 한쪽이 다른 쪽을 품으면 겹친 것으로 봐요 (책임 / 책임이 있다) */
const vpClash = (a, b) => { const y = vpGloss(b); return vpGloss(a).some(p => y.some(q => p === q || (Math.min(p.length, q.length) > 1 && (p.includes(q) || q.includes(p))))); };
const vpHint = w => String(w).split('/')[0].split(' ').map(x => x[0] + '_____').join(' ');
function vpBlank(it) {
  const ex = String(it.example || '').replace(/\ba\(n\) /g, 'a(n) '); if (!ex || !it.example_ko || /[/(]/.test(it.word)) return null;
  const re = new RegExp('(?<![A-Za-z])' + it.word.replace(/[.*+?^${}|[\]\\]/g, '\\$&') + '(?![A-Za-z])', 'gi'), m = ex.match(re);
  return m && m.length === 1 ? { q: ex.replace(re, vpHint(m[0])), a: m[0] } : null;   // 문장에 답이 두 번 나오면 답이 보여서 안 써요
}
function vpMake(book, spec, used = new Map()) {
  const uniq = L => { const s = new Set(); return L.filter(i => { const k = vpKey(i.word); return i.word && i.meaning && !s.has(k) && s.add(k); }); };
  const all = uniq(book.units.flatMap((u, n) => u.items.map(i => ({ ...i, un: n })))), at = book.units.map((u, i) => spec.units.includes(u.id) ? i : -1).filter(i => i >= 0);
  let pool = shuffle(uniq(book.units.flatMap((u, n) => spec.units.includes(u.id) ? u.items.map(i => ({ ...i, un: n })) : [])));
  const types = VP_TYPES.map(t => t[0]).filter(t => spec.types.includes(t)); if (!types.length) return [];
  if (types.length === 1 && types[0] === 'blank') pool = pool.filter(vpBlank);
  if (spec.fresh) pool.sort((a, b) => (used.get(vpKey(a.word)) || 0) - (used.get(vpKey(b.word)) || 0));
  const pick = shuffle(pool.slice(0, spec.n)), mine = new Set(pick.map(i => vpKey(i.word))), by = Object.fromEntries(types.map(t => [t, []]));
  /* 예문이 있는 단어부터 빈칸 문제로 쓰고, 나머지는 종류마다 고르게 나눠요 */
  let rest = pick; const other = types.filter(t => t !== 'blank');
  if (by.blank) { const can = pick.filter(vpBlank).slice(0, other.length ? Math.ceil(pick.length / types.length) : pick.length), s = new Set(can); by.blank = can; rest = pick.filter(i => !s.has(i)); }
  rest.forEach((it, i) => by[other[i % other.length]].push(it));
  const far = i => Math.min(...at.map(n => Math.abs(n - i.un)));
  /* 오답 보기: 이 시험지 문제로 안 나온 단어 → 품사가 같은 단어 → 가까운 단원 순서로, 뜻이 겹치지 않게 */
  const wrong = it => { const out = []; for (const x of shuffle(all).sort((a, b) => mine.has(vpKey(a.word)) - mine.has(vpKey(b.word)) || ((a.pos || '')[0] !== (it.pos || '')[0]) - ((b.pos || '')[0] !== (it.pos || '')[0]) || far(a) - far(b))) {
    if (vpKey(x.word) === vpKey(it.word) || [it, ...out].some(o => vpClash(o.meaning, x.meaning))) continue; out.push(x); if (out.length === 4) break; } return out; };
  let seat = []; const place = () => { if (!seat.length) seat = shuffle([0, 1, 2, 3, 4]); return seat.pop(); };
  const ans = it => [it.word, ...(it.alt_answers || [])].join(' / ');
  return types.flatMap(t => by[t].map(it => {
    if (t === 'blank') { const b = vpBlank(it); return { t, q: b.q, k: it.example_ko, a: b.a, w: it.word }; }
    if (t === 'ko') return { t, q: it.word, a: it.meaning, w: it.word };
    if (t === 'en') return { t, q: it.meaning, h: all.some(x => vpKey(x.word) !== vpKey(it.word) && vpClash(x.meaning, it.meaning)) ? vpHint(it.word) : '', a: ans(it), w: it.word };
    const f = t === 'cko' ? 'meaning' : 'word', c = wrong(it).map(x => x[f]), i = Math.min(place(), c.length); c.splice(i, 0, it[f]);
    return { t, q: t === 'cko' ? it.word : it.meaning, c, n: i, a: it[f], w: it.word };
  }));
}
/* ---------- 인쇄 ---------- */
function vpHtml(p, what) {
  const Q = p.questions, hd = (l, r) => `<div class="hd"><div><b>스텔라의 심쿵영어</b> · ${l}</div><div>${r}</div></div><h1>${esc(p.title)}</h1>`;
  let no = 0;
  const secs = VP_TYPES.map(([t, , say]) => { const L = Q.filter(q => q.t === t); if (!L.length) return '';
    return `<h2>${esc(say)}</h2><div class="cols">${L.map(q => { no++;
      if (q.c) return `<div class="c"><div><span class="n">${no}</span><b>${esc(q.q)}</b></div><div class="o">${q.c.map((x, i) => `<span>${VP_NO[i]} ${esc(x)}</span>`).join('')}</div></div>`;
      if (t === 'blank') return `<div class="c"><div><span class="n">${no}</span>${esc(q.q)}</div><div class="k">${esc(q.k)}</div></div>`;
      return `<div class="q"><span class="n">${no}</span><span class="p">${esc(q.q)}${q.h ? ` <small>(${esc(q.h)})</small>` : ''}</span><span class="line"></span></div>`; }).join('')}</div>`; }).join('');
  let k = 0;
  const key = VP_TYPES.map(([t, name]) => { const L = Q.filter(q => q.t === t); return L.length ? `<h2>${esc(name)}</h2><div class="cols ans">${L.map(q => `<div class="a"><span class="n">${++k}</span>${q.c ? VP_NO[q.n] + ' ' : ''}${esc(q.a)}${t === 'en' || t === 'blank' ? '' : ` <small>${esc(t === 'cen' ? q.q : q.w)}</small>`}</div>`).join('')}</div>` : ''; }).join('');
  const a = hd('어휘 시험', `날짜 <span class="nm"></span> 이름 <span class="nm"></span> 점수 <span class="nm"></span> / ${Q.length}`) + secs, b = hd('정답지', `모두 ${Q.length}문제 · 만든 날 ${esc(fmtDT(p.created_at))}`) + key;
  return what === 'q' ? a : what === 'a' ? b : a + '<div class="pb"></div>' + b;
}
const VP_CSS = `.hd{display:flex;justify-content:space-between;align-items:flex-end;font-size:9.5pt;border-bottom:1.5px solid #d4544b;padding-bottom:3px;gap:10px}.nm{display:inline-block;min-width:62px;border-bottom:1px solid #999;margin-right:6px}
  h1{font-size:13pt;margin:6px 0 4px}h2{font-size:10.5pt;margin:12px 0 4px;padding:3px 8px;background:#f3f4f6;border-radius:4px;break-after:avoid}
  .cols{column-count:2;column-gap:8mm;column-rule:1px solid #e5e5e5}.cols.ans{column-count:3;font-size:9.5pt}
  .n{color:#d4544b;font-weight:700;display:inline-block;min-width:22px;font-size:9pt;flex:none}small{color:#666;font-size:8.5pt}
  .q{display:flex;align-items:flex-end;gap:4px;break-inside:avoid;padding:6px 0 4px;font-size:10.5pt}.q .p{flex:0 1 auto;max-width:62%}.q .line{flex:1;border-bottom:1px solid #777;min-width:28mm;height:15px}
  .c{break-inside:avoid;padding:5px 0;font-size:10.5pt}.c .o{display:flex;flex-wrap:wrap;gap:1px 12px;padding-left:22px;font-size:10pt}.c .k{padding-left:22px;color:#555;font-size:9.5pt}
  .a{break-inside:avoid;padding:1.5px 0}.pb{break-after:page}`;
const vpPrint = (p, what, win) => vtOpenPrint(p.title + (what === 'a' ? ' 정답지' : ''), vpHtml(p, what), VP_CSS, win);

/* ---------- 화면 ---------- */
async function vpLoad() {
  const r = await S.sb.from('vocab_papers').select('*').order('created_at', { ascending: false }).limit(500);
  if (r.error) throw r.error; VP.all = r.data || []; VP.list = VP.all.filter(p => !p.spec.kind);   // spec.kind이 있으면 문제은행 시험지예요
}
const vpUsed = bookId => { const m = new Map(); (VP.list || []).filter(p => p.spec.book === bookId).forEach(p => p.questions.forEach(q => m.set(vpKey(q.w), (m.get(vpKey(q.w)) || 0) + 1))); return m; };
/* 만들기 → 저장 → 인쇄. 새 창은 누른 순간 열어야 막히지 않아서 먼저 열어 둬요 */
async function vpCreate(spec) {
  const book = vpBooks().find(b => b.id === spec.book); if (!book) return toast('단어장을 찾을 수 없어요');
  const qs = vpMake(book, spec, vpUsed(book.id)); if (!qs.length) return toast(spec.types.length ? '고른 범위에 낼 수 있는 단어가 없어요' : '문제 종류를 골라 주세요');
  const win = window.open('', '_blank'); if (!win) return toast('팝업이 막혀 있어요. 브라우저 주소창 옆에서 팝업을 허용해 주세요.', 5000);
  const at = book.units.map((u, i) => spec.units.includes(u.id) ? i : -1).filter(i => i >= 0), us = at.map(i => book.units[i].name), n = us.length;
  const range = n < 3 ? us.join(', ') : at[n - 1] - at[0] === n - 1 ? `${us[0]} ~ ${us[n - 1]}` : `${us[0]} 외 ${n - 1}개`;
  const base = `${book.title} · ${range}`, no = (VP.list || []).filter(p => p.title === base || p.title.startsWith(base + ' (')).length + 1;
  const { data, error } = await S.sb.from('vocab_papers').insert({ title: no > 1 ? `${base} (${no}회)` : base, spec, questions: qs }).select().single();
  if (error) { win.close(); return toast('시험지를 저장하지 못했어요. ' + errText(error), 5000); }
  VP.list.unshift(data); vpPrint(data, '', win);
  toast(qs.length < spec.n ? `낼 수 있는 단어가 ${qs.length}개라 ${qs.length}문제로 만들고 저장했어요` : `${qs.length}문제 시험지와 정답지를 저장했어요`, 4000);
  if (T.tab === 'vocab' && VT.sub === 'print') vtPrint();
}
const _vtPrint = vtPrint;
vtPrint = async function () {
  _vtPrint();
  const vb = $('#vb'), box = document.createElement('div'); vb.prepend(box);
  if (!VP.list) { box.innerHTML = '<div class="card muted">시험지를 불러오는 중…</div>'; try { await vpLoad(); } catch (e) { box.innerHTML = `<div class="card">시험지 은행을 불러오지 못했어요. ${esc(errText(e))}</div>`; return; } if (!box.isConnected) return; }
  const books = vpBooks(); if (!books.length) return box.remove();
  const f = VP.f = VP.f || { book: books[0].id, units: [], types: ['ko', 'en', 'cko'], n: 20, fresh: true };
  if (VT.printBook && VT.printBook !== VP.seen) { VP.seen = VT.printBook; if (f.book !== VT.printBook) { f.book = VT.printBook; f.units = []; } }
  const bk = books.find(b => b.id === f.book) || books[0]; f.book = bk.id;
  const L = VP.list, shown = L.slice(0, VP.more ? 500 : 20);
  box.innerHTML = `<div class="card"><h2 style="margin:0 0 4px">🖨 어휘 시험지 만들기</h2><p class="muted">누를 때마다 문제가 새로 뽑혀요. 문제지와 정답지는 아래 목록에 자동으로 저장돼요.</p>
    <div class="setgrid"><div><label for="vpb">단어장</label><select id="vpb">${books.map(b => `<option value="${esc(b.id)}" ${b === bk ? 'selected' : ''}>${esc(b.title)}</option>`).join('')}</select></div>
      <div><label for="vpn">문제 수</label><input type="number" id="vpn" min="1" max="100" value="${f.n}"></div></div>
    <label style="margin-top:10px">범위 <button class="btn ghost small" id="vpall" type="button">전체 고르기·풀기</button></label>
    <div class="uchips" id="vpu">${bk.units.map(u => `<label class="uchip pickable wide"><input type="checkbox" value="${esc(u.id)}" ${f.units.includes(u.id) ? 'checked' : ''}><span>${esc(u.name)}</span><small>${u.items.length}</small></label>`).join('')}</div>
    <label style="margin-top:10px">문제 종류 (여러 개 고르면 고르게 섞여요)</label><div class="picks" id="vpt">${VP_TYPES.map(([k, n]) => `<label class="pick"><input type="checkbox" value="${k}" ${f.types.includes(k) ? 'checked' : ''}> ${n}</label>`).join('')}</div>
    <div style="margin-top:10px"><label class="pick"><input type="checkbox" id="vpf" ${f.fresh ? 'checked' : ''}> 전에 안 낸 단어부터 뽑기</label></div>
    <div class="row" style="margin-top:12px"><button class="btn" id="vpgo">시험지 만들고 인쇄</button></div></div>
    <h2 class="sect">저장된 시험지 ${L.length}개</h2>
    ${shown.map(p => `<div class="card" style="padding:12px 16px"><div class="row between"><div><b>${esc(p.title)}</b><div class="tiny">${fmtDT(p.created_at)} · ${p.questions.length}문제 · ${VP_TYPES.filter(t => p.questions.some(q => q.t === t[0])).map(t => t[1]).join(', ')}</div></div>
      <div class="row"><button class="btn small" data-vpq="${p.id}">문제지</button><button class="btn small" data-vpa="${p.id}">정답지</button><button class="btn small ghost" data-vpr="${p.id}">같은 범위로 새로</button><button class="btn small ghost" data-vpd="${p.id}" style="color:#dc2626">삭제</button></div></div></div>`).join('') || '<div class="card muted">아직 만든 시험지가 없어요.</div>'}
    ${L.length > shown.length ? '<button class="btn ghost" id="vpm">더 보기</button>' : ''}`;
  const on = id => [...box.querySelectorAll(id + ' input:checked')].map(i => i.value);
  const keep = () => { f.n = Math.max(1, Math.min(100, Math.floor(+$('#vpn').value) || 20)); f.units = on('#vpu'); f.types = on('#vpt'); f.fresh = $('#vpf').checked; };
  $('#vpb').onchange = e => { keep(); f.book = e.target.value; f.units = []; vtPrint(); };
  $('#vpall').onclick = () => { const I = [...box.querySelectorAll('#vpu input')], v = !I.every(i => i.checked); I.forEach(i => { i.checked = v; }); };
  const busy = async (b, spec) => { b.disabled = true; try { await vpCreate(spec); } finally { b.disabled = false; } };
  $('#vpgo').onclick = e => { keep(); if (!f.units.length) return toast('범위를 골라 주세요'); busy(e.target, { ...f }); };
  if ($('#vpm')) $('#vpm').onclick = () => { VP.more = true; vtPrint(); };
  const of = id => L.find(p => p.id === id);
  box.querySelectorAll('[data-vpq]').forEach(b => b.onclick = () => vpPrint(of(b.dataset.vpq), 'q'));
  box.querySelectorAll('[data-vpa]').forEach(b => b.onclick = () => vpPrint(of(b.dataset.vpa), 'a'));
  box.querySelectorAll('[data-vpr]').forEach(b => b.onclick = () => busy(b, of(b.dataset.vpr).spec));
  box.querySelectorAll('[data-vpd]').forEach(b => b.onclick = async () => {
    const p = of(b.dataset.vpd); if (!confirm(`「${p.title}」 시험지와 정답지를 삭제할까요? 되돌릴 수 없어요.`)) return;
    const { error } = await S.sb.from('vocab_papers').delete().eq('id', p.id); if (error) return toast(errText(error), 4000);
    VP.list = L.filter(x => x !== p); toast('삭제했어요'); vtPrint();
  });
};
