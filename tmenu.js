/* 심쿵에듀 - 원장님 화면 정리: 왼쪽 메뉴를 묶음으로 나누고, 관마다 색을 달리하고, 학생 카드를 관·학년별로 묶어요.
   이미 그려진 화면의 자리만 옮겨요. 배정·기록·학생 화면은 바꾸지 않아요. */
'use strict';
(function () {
  const GROUPS = [['매일 보기', ['today', 'review', 'paper']], ['학생', ['students', 'accounts']], ['수업 자료', ['bank', 'vocab', 'naesin', 'questions', 'videos']], ['설정', ['ai', 'settings']]];
  const AREA = { gram: '문법', nae: '내신', voc: '어휘' };
  
  /* 두 관 교재가 있으면 학년의 관에 한 번만 넣어요 (학년 관 교재가 없으면 배정된 관) */
  const home = s => { const l = T.gwBands(s), g = gwOfGrade(s.grade); return l.includes(g) ? g : l[l.length - 1]; };
  const inGwan = g => g ? T.students.filter(s => T.gwBands(s).includes(g)) : T.students;

  const st = document.createElement('style');
  st.textContent = `
  body[data-tgwan]{--gw:#334155;--gw2:#1e293b;--gws:#f1f5f9}
  body[data-tgwan="초등"]{--gw:#c2410c;--gw2:#9a3412;--gws:#fff3ea}
  body[data-tgwan="중등"]{--gw:#4338ca;--gw2:#312e81;--gws:#eef2ff}
  body[data-tgwan="고등"]{--gw:#0f6b4f;--gw2:#0b4a38;--gws:#e8f5ef}
  .gwp-초등{--g:#c2410c;--gs:#fff3ea}.gwp-중등{--g:#4338ca;--gs:#eef2ff}.gwp-고등{--g:#0f6b4f;--gs:#e8f5ef}.gwp-{--g:#334155;--gs:#f1f5f9}
  body[data-tgwan] .gwbar{gap:10px;margin-bottom:16px}
  body[data-tgwan] .gwbar button{display:flex;align-items:center;justify-content:center;gap:8px;border-color:transparent;background:var(--gs);color:var(--g);min-height:52px}
  body[data-tgwan] .gwbar button:hover{border-color:var(--g)}
  body[data-tgwan] .gwbar button.on{background:var(--g);border-color:var(--g);color:#fff}
  .gwbar em{font-style:normal;font-size:.8rem;font-weight:700;padding:1px 9px;border-radius:99px;background:rgba(255,255,255,.75);color:inherit}
  .gwbar button.on em{background:rgba(255,255,255,.22)}
  body[data-tgwan] .hero{background:linear-gradient(120deg,var(--gw2),var(--gw))!important;box-shadow:0 10px 24px rgba(15,23,42,.16)!important}
  body[data-tgwan] .areabar button.on{background:var(--gw);border-color:var(--gw)}
  body[data-tgwan] .seg.on{background:var(--gw);border-color:var(--gw)}
  body[data-tgwan] .tcol{flex:1;min-width:0}
  .thead{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;margin-bottom:12px}
  .thead .areabar{margin:0}.thead h1{margin:0;font-size:1.3rem}.thead h1 small{color:var(--gw);font-size:.95rem;font-weight:800;margin-right:8px}
  body[data-tgwan] .side{flex-basis:216px;gap:0;padding:14px 12px;background:var(--gw2);border:0;border-radius:20px}
  .sidegrp{display:flex;flex-direction:column;gap:2px}
  .sidegrp+.sidegrp{margin-top:12px;padding-top:12px;border-top:1px solid rgba(255,255,255,.14)}
  .sidegrp>small{color:rgba(255,255,255,.72);font-size:.78rem;font-weight:700;padding:0 12px 4px}
  body[data-tgwan] .side .tab{color:#fff;min-height:44px}
  body[data-tgwan] .side .tab:hover{background:rgba(255,255,255,.12)}
  body[data-tgwan] .side .tab.on{background:#fff;color:var(--gw2)}
  body[data-tgwan] .side .tab.on::before{display:none}
  .gwsec{margin-bottom:26px}
  .gwsec>header{display:flex;align-items:center;gap:10px;margin:0 0 12px;padding:9px 14px;border-radius:14px;background:var(--gs);color:var(--g)}
  .gwsec>header h2{margin:0;font-size:1.1rem;color:inherit}.gwsec>header span{font-size:.86rem;font-weight:700}
  .gwsec>header button{margin-left:auto;font:inherit;font-size:.86rem;font-weight:800;border:0;background:#fff;color:var(--g);border-radius:99px;padding:7px 14px;cursor:pointer}
  .gwsec .av{background:var(--gs);color:var(--g)}
  .gwsec>.muted{margin:0 4px}
  .gralso{align-self:flex-start;font-size:.72rem;font-weight:800;margin-top:2px;padding:1px 8px;border-radius:99px;background:var(--gs);color:var(--g)!important}
  @media (max-width:760px){
    body[data-tgwan] .gwbar{gap:6px}
    body[data-tgwan] .gwbar button{flex-direction:column;gap:2px;font-size:.86rem;padding:8px 2px}
    body[data-tgwan] .side{padding:8px}
    .sidegrp{display:contents}.sidegrp>small{display:none}
  }`;
  document.head.appendChild(st);

  function counts() {
    document.querySelectorAll('.gwbar [data-tgw]').forEach(b => {
      let e = b.querySelector('em'); if (!e) { e = document.createElement('em'); b.appendChild(e); }
      e.textContent = inGwan(b.dataset.tgw).length + '명';
    });
  }

  /* 화면을 새로 그릴 때마다 원장님 색을 지워요. 원장님 화면일 때만 아래에서 다시 켜져서, 같은 기기에서 학생 화면으로 넘어가도 색이 남지 않아요. */
  const _shell = shell;
  shell = function () { delete document.body.dataset.tgwan; return _shell.apply(this, arguments); };

  const _draw = drawTeacher;
  drawTeacher = function () {
    _draw.apply(this, arguments);
    const sh = document.querySelector('.tshell'), side = sh && sh.querySelector('.side'), tb = document.getElementById('tb'); if (!side || !tb) return;
    document.body.dataset.tgwan = T.gwan || '';
    document.querySelectorAll('.gwbar [data-tgw]').forEach(b => b.classList.add('gwp-' + b.dataset.tgw));
    counts();
    const tab = k => side.querySelector(`[data-t="${k}"]`), left = new Set([...side.querySelectorAll('[data-t]')].map(b => b.dataset.t));
    GROUPS.concat([['그 밖에', null]]).forEach(([name, keys]) => {   // 나중에 새 메뉴가 생겨도 사라지지 않게 '그 밖에'로 모아요
      const ks = (keys || [...left]).filter(k => left.has(k)); if (!ks.length) return;
      const g = document.createElement('div'); g.className = 'sidegrp'; g.innerHTML = `<small>${name}</small>`;
      ks.forEach(k => { g.appendChild(tab(k)); left.delete(k); });
      side.appendChild(g);
    });
    const col = document.createElement('div'), head = document.createElement('div'), area = document.querySelector('.areabar'), on = side.querySelector('.tab.on .tn');
    col.className = 'tcol'; head.className = 'thead noprint';
    if (T.tab !== 'today' && on) head.innerHTML = `<h1><small>${T.gwan ? T.gwan + '관' : '전체'}${T.area ? ' · ' + AREA[T.area] : ''}</small>${esc(on.textContent)}</h1>`;
    if (area) head.appendChild(area);
    sh.insertBefore(col, tb); col.appendChild(head); col.appendChild(tb);
  };

  const sidOf = c => { const b = c.querySelector('[data-sid]'); return b && b.dataset.sid; };
  function section(g, title, cards, btn) {
    const el = document.createElement('section'), on = cards.filter(c => c.classList.contains('on')).length;
    el.className = 'gwsec gwp-' + g;
    el.innerHTML = `<header><h2>${title}</h2><span>${cards.length}명${cards.length ? ` · 오늘 학습 ${on}명` : ''}</span>${btn ? `<button type="button" class="noprint" data-gwgo="${g}">${g}관 열기</button>` : ''}</header>`;
    if (cards.length) { const grid = document.createElement('div'); grid.className = 'sgrid'; cards.forEach(c => grid.appendChild(c)); el.appendChild(grid); }
    else el.insertAdjacentHTML('beforeend', '<p class="muted">해당하는 학생이 없어요.</p>');
    return el;
  }
  const _today = tabToday;
  tabToday = function () {
    const r = _today.apply(this, arguments), tb = document.getElementById('tb'), grid = tb && tb.querySelector('.sgrid'); if (!grid) return r;
    counts();
    const g = T.gwan;
    if (g) {
      tb.querySelector('.hero h1').textContent = `${GW_ICON[g]} ${g}관 오늘 현황`;
      tb.querySelectorAll('.kpi small').forEach(x => { if (x.textContent === '전체 학생') x.textContent = g + '관 학생'; });
    }
    const cards = [...grid.querySelectorAll('.scard')]; if (!cards.length) return r;
    cards.forEach(c => {
      const s = T.sById[sidOf(c)];
      c.querySelectorAll('.sgchip.zero').forEach(x => x.remove());   // 배정하지 않은 과목 칸은 빼요
      const line = c.querySelector('.sgline'); if (line && !line.children.length) line.innerHTML = '<span class="muted tiny">아직 배정한 학습이 없어요</span>';
      if (!g && s) T.gwBands(s).filter(x => x !== home(s)).forEach(x => c.querySelector('.sn').insertAdjacentHTML('beforeend', `<span class="gralso gwp-${x}">${x}관 교재도 있음</span>`));
    });
    const by = new Map(), put = (k, c) => { if (!by.has(k)) by.set(k, []); by.get(k).push(c); };
    if (!g) GW.forEach(k => by.set(k, []));
    cards.forEach(c => { const s = T.sById[sidOf(c)] || {}; put(g ? (String(s.grade || '').trim() || '학년 미정') : home(s), c); });
    const keys = g ? [...by.keys()].sort((a, b) => gradeRank(a) - gradeRank(b)) : [...by.keys()];
    keys.forEach(k => grid.before(section(g || k, g ? esc(k) : `${GW_ICON[k]} ${k}관`, by.get(k), !g)));
    grid.remove();
    tb.querySelectorAll('[data-gwgo]').forEach(b => b.onclick = () => { document.querySelector(`[data-tgw="${b.dataset.gwgo}"]`).click(); window.scrollTo(0, 0); });
    return r;
  };
})();
