/* 심쿵에듀 내신대비 단원 학습: 영역마다 (영상) → 온라인 학습 → 워크북 → 종이 시험, 마지막에 동형 모의고사(준비 중), 난이도 하·중·상
   단원 자료는 naesin-m2-mirae1.js 같은 파일이 window.NS_PACKS 에 넣어요.
   난이도는 원장님이 학생마다 정하고(naesin_assign), 기록은 난이도마다 따로 남아요(naesin_progress).
   앱의 다른 화면과 모양·단추가 섞이지 않게 따로 떨어진 칸(shadow DOM) 안에 그려요. */
'use strict';
const NS_LV = { lo: '🌱 하', mid: '🌿 중', hi: '🌳 상' };
const NS = { asg: [], prog: [] };
const nsPack = id => (window.NS_PACKS || []).find(p => p.id === id);
/* 이 단원의 교과서 영상 (영상 강의 화면에 올린 것 가운데 교과서·과가 같은 것) */
const nsVids = (p, list) => (list || []).filter(v => v.school_book === p.book + ' ' + p.grade && parseInt(v.lesson) === parseInt(p.lesson)).sort((a, b) => (a.no || 0) - (b.no || 0));
/* 기본 순서: 어휘 → 대화문 → 문법 → 본문, 영역마다 (영상) → 온라인 학습 → 워크북 → 종이 시험.
   영상은 제목에 「문법」「본문」처럼 영역 이름이 있으면 그 영역 앞에, 없으면 맨 앞에 놓아요.
   원장님이 학생마다 바꾼 순서(naesin_assign.ord)가 있으면 그대로 따라요. 마지막 시험은 동형 모의고사가 준비되면 넣어요 */
const nsPages = a => a.reduce((r, n) => { const l = r[r.length - 1]; if (l && l[1] === n - 1) l[1] = n; else r.push([n, n]); return r; }, []).map(([x, y]) => x === y ? x : x + '~' + y).join('·') + '쪽';
function nsLink(p, st, vids, f, ord) {
  const out = [], vs = nsVids(p, vids);
  const AR = ['어휘', '대화문', '문법', '본문'], area = v => AR.find(t => String(v.title).includes(t)) || '';
  const film = t => { const l = vs.filter(v => area(v) === t), k = (t + ' 영상').trim(); if (l.length) out.push({ n: '🎬 ' + k, t: k, d: '교과서 영상으로 먼저 이해해요', s: l.map(v => [String(v.title).slice(0, 50), '끝까지 보면 완료돼요', '영상', () => f.video(v)]) }); };
  film('');
  for (const t of AR) {
    film(t);
    const s = st.find(x => x.t === t), b = (p.book_parts || {})[t];
    if (s) out.push({ ...s, n: '💻 ' + t });
    if (b) out.push({ n: '✏️ 워크북 ' + t, t: '워크북 ' + t, d: nsPages(b) + ' · 종이나 노트에 풀어요', s: [['워크북 풀기', '풀고 나서 완료를 눌러요', nsPages(b), () => f.book(b)]] });
    if (s) out.push({ n: '📝 종이 시험 ' + t, t: '종이 시험 ' + t, d: '원장님이 주신 시험지로 봐요', s: [['종이 시험 보기', '보고 나서 완료를 눌러요', '종이', () => f.paper(t)]] });
  }
  if (!ord) return out;
  // 순서를 정해 둔 뒤에 새로 생긴 단계(나중에 올린 영상 등)는 기본 순서의 앞 단계 바로 뒤에 놓아요
  const base = out.map(x => x.t), at = t => { for (let k = base.indexOf(t); k >= 0; k--) { const i = ord.indexOf(base[k]); if (i >= 0) return i + (base[k] === t ? 0 : .5); } return -1; };
  return out.sort((a, b) => at(a.t) - at(b.t));
}
const NS_CSS = `.vid{position:relative;width:100%;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:#000}.bkp{display:block;width:100%;border:1px solid var(--line);border-radius:12px;margin-bottom:12px;background:#fff}.btn:disabled{opacity:.5;cursor:default}
:host{--c:#4338ca;--c2:#312e81;--cs:#eef2ff;--bg:#f4f6fb;--ink:#0f172a;--mut:#55637a;--line:#dfe5ee;--ok:#047857;--oks:#e7f8f0;--bad:#c81e1e;--bads:#fdeeee}
*{box-sizing:border-box}
:host{display:block;color:var(--ink);font:16px/1.6 'Pretendard','Malgun Gothic','Apple SD Gothic Neo',sans-serif;word-break:keep-all;overflow-wrap:anywhere}
button,input{font:inherit;color:inherit}
button{cursor:pointer}
button:focus-visible,input:focus-visible{outline:3px solid #a5b4fc;outline-offset:2px}
.hero{background:linear-gradient(120deg,var(--c2),var(--c));color:#fff;border-radius:20px;padding:20px 22px;margin-bottom:16px}
.hero small{opacity:.85;font-weight:600}.hero h1{margin:2px 0 4px;font-size:1.45rem;line-height:1.35}.hero p{margin:0;opacity:.92}
.bar{height:9px;border-radius:9px;background:rgba(255,255,255,.25);margin-top:14px;overflow:hidden}.bar i{display:block;height:100%;background:#fff;border-radius:9px}
.stage{background:#fff;border:1px solid var(--line);border-radius:18px;margin-bottom:12px;overflow:hidden}
.stage>button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;gap:14px;align-items:center;width:100%;padding:16px}
.stage>button:focus-visible{outline:3px solid #a5b4fc;outline-offset:-3px}
.num{flex:none;width:44px;height:44px;border-radius:13px;background:var(--cs);color:var(--c);display:grid;place-items:center;font-weight:800;font-size:1.15rem}
.done .num{background:var(--oks);color:var(--ok)}.lock{opacity:.55}
.stage b{font-size:1.1rem}.stage .sub{color:var(--mut);font-size:.88rem;display:block}
.cnt{margin-left:auto;font-weight:700;color:var(--mut);white-space:nowrap}
.steps{border-top:1px solid var(--line);padding:6px 10px 10px}
.step{display:flex;align-items:center;gap:10px;width:100%;text-align:left;background:none;border:0;border-radius:12px;padding:10px;min-height:48px}
.step:hover{background:var(--cs)}
.step span:nth-child(2){flex:1}.step small{color:var(--mut);display:block;font-size:.82rem}
.ck{flex:none;width:24px;height:24px;border-radius:50%;border:2px solid #c3cddd;display:grid;place-items:center;font-size:.8rem;color:#fff}.ck.on{background:var(--ok);border-color:var(--ok)}
.pg{font-size:.78rem;font-weight:700;color:var(--c);background:var(--cs);padding:2px 9px;border-radius:9px;white-space:nowrap}.pg.new{background:#fff1e6;color:#a8410a}
.card{background:#fff;border:1px solid var(--line);border-radius:18px;padding:18px;margin-bottom:12px}
.top{display:flex;align-items:center;gap:12px;margin-bottom:12px}.top h2{margin:0;font-size:1.15rem;flex:1;line-height:1.35}
.back{background:#fff;border:1px solid var(--line);border-radius:11px;padding:7px 13px;font-weight:700}
.btn{background:var(--c);border:1px solid var(--c);color:#fff;border-radius:13px;font-weight:700;padding:11px 18px;min-height:48px}
.btn.g{background:#fff;color:var(--c)}.btn.w{width:100%;margin-top:12px}.row{display:flex;gap:8px;flex-wrap:wrap}.row .btn{flex:1}
.q{font-size:1.18rem;font-weight:700;margin:4px 0 12px;line-height:1.55}.qk{color:var(--mut);margin:0 0 4px;font-size:.94rem}
.ch{display:grid;gap:9px}.ch button{background:#fff;border:1.5px solid var(--line);border-radius:13px;padding:12px 15px;text-align:left;min-height:50px;font-weight:600}
.ch button:hover:not(:disabled){border-color:var(--c)}.ch button:disabled{cursor:default}
.ch .ok,.tok.ok{background:var(--oks);border-color:var(--ok);color:var(--ok)}.ch .no,.tok.no{background:var(--bads);border-color:var(--bad);color:var(--bad)}
input[type=text]{width:100%;border:1.5px solid #c3cddd;border-radius:12px;padding:11px 14px;background:#fff;min-height:48px}
.res{border-radius:13px;padding:12px 15px;margin-top:12px}.res.ok{background:var(--oks);color:#065f46}.res.no{background:var(--bads);color:#8f1717}.res p{margin:3px 0 0;color:var(--ink);font-size:.95rem}
.meter{height:7px;background:#e2e8f0;border-radius:7px;overflow:hidden;margin-bottom:14px}.meter i{display:block;height:100%;background:var(--c)}
.vw{display:grid;grid-template-columns:1fr 1.2fr;gap:2px 12px;padding:10px 4px;border-bottom:1px solid var(--line);align-items:baseline}.vw b{font-size:1.05rem}.vw small{grid-column:1/-1;color:var(--mut)}
.vw button,.sp{background:none;border:0;padding:0 6px;font-size:1rem}
.hide .mean{color:transparent;background:#e8edf5;border-radius:7px}
.flash{min-height:190px;display:grid;place-items:center;text-align:center;border:0;width:100%;background:var(--cs);border-radius:18px;padding:18px}.flash b{font-size:1.8rem;display:block}.flash span{color:var(--mut)}
.toks{display:flex;flex-wrap:wrap;gap:8px}.tok{border:1.5px solid var(--line);background:#fff;border-radius:11px;padding:8px 13px;font-weight:600;min-height:44px;text-align:left}
.toks.ans{min-height:58px;border:2px dashed #c3cddd;border-radius:14px;padding:8px;margin-bottom:12px}.toks.col{flex-direction:column}
.bub{max-width:86%;border-radius:16px;padding:10px 14px;margin-bottom:9px;background:var(--cs)}.bub.r{margin-left:auto;background:#fff1e6}.bub small{display:block;font-weight:700;color:var(--mut)}.bub.on{box-shadow:0 0 0 3px #a5b4fc}.bub .ko,.sen .ko{color:var(--mut);font-size:.93rem;display:block}
.noko .ko{display:none}
.sen{padding:11px 0;border-bottom:1px solid var(--line)}.sen .en{font-size:1.07rem;font-weight:600}.sen .pt{font-size:.88rem;color:#3730a3;display:block}
.tag{font-size:.75rem;font-weight:800;color:#a8410a;background:#fff1e6;border-radius:7px;padding:1px 7px;margin-left:5px;white-space:nowrap}
.pas{font-size:1.07rem;line-height:2.25}.pas h3{font-size:1rem;margin:14px 0 2px;color:var(--c)}
.pick{display:inline-flex;border:1.5px solid #c3cddd;border-radius:10px;overflow:hidden;line-height:1.5;vertical-align:middle;margin:0 2px}.pick button{border:0;background:#fff;padding:3px 9px;min-height:34px}.pick button+button{border-left:1.5px solid #c3cddd}.pick .sel{background:var(--c);color:#fff}.pick .ok{background:var(--ok);color:#fff}.pick .no{background:var(--bad);color:#fff}
.pas input{display:inline-block;width:7.4em;min-height:36px;padding:2px 9px;border-radius:9px}.pas input.ok{border-color:var(--ok);background:var(--oks)}.pas input.no{border-color:var(--bad);background:var(--bads)}
.wd{border:0;background:none;padding:2px 1px;border-radius:7px;line-height:1.5}.wd:hover{background:var(--cs)}.wd.fix{background:var(--oks);color:var(--ok);font-weight:700}.wd.act{background:#fff1a8}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:9px}.pair .tok{width:100%;margin-bottom:9px;min-height:50px}.tok.sel{border-color:var(--c);background:var(--cs)}.tok:disabled{opacity:.55}
.gr{border-left:5px solid var(--c);padding:3px 0 3px 14px;margin:14px 0}.gr b{color:var(--c)}
.sw{display:flex;gap:10px;align-items:center;font-size:.92rem;color:var(--mut);padding:4px 4px 12px;cursor:pointer}.sw input{width:20px;height:20px;accent-color:var(--c)}
.lv{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.lv button{border:1.5px solid var(--line);background:#fff;border-radius:14px;padding:10px 4px;font-weight:700;min-height:62px}.lv button small{display:block;font-weight:600;color:var(--mut)}.lv .on{background:var(--c);border-color:var(--c);color:#fff}.lv .on small{color:#dfe3ff}.lvm{text-align:center;margin:8px 0 4px;font-weight:600;color:var(--c2);font-size:.95rem}
.score{font-size:2.6rem;font-weight:800;color:var(--c);text-align:center;line-height:1.2}
@media(max-width:480px){.vw{grid-template-columns:1fr}.q{font-size:1.08rem}.stage>button{padding:14px 12px}}
`;

/* 단원 하나를 host 안에 열어요. opt: {lv, lock, preview, rows(지금까지 기록), save(기록 한 줄)} */
function nsRun(host, pack, opt) {
const root=host.attachShadow({mode:'open'});root.innerHTML=`<style>${NS_CSS}</style><div id="app"></div>`;
const app=root.getElementById('app'),$=s=>app.querySelector(s);
/* 문제 만들기: mc 고르기 / ty 쓰기 / or 배열 */
const mc=(q,a,wrong,n,k)=>({k:'mc',q,a,c:shuf([a,...wrong]),n,sub:k});
const ox=(q,a,n)=>({k:'mc',q,a,c:['○','✕'],n:'근거: '+n,sub:'지문 내용과 맞으면 ○, 틀리면 ✕'});
const ty=(q,a,n,k,h)=>({k:'ty',q,a:[].concat(a),n,sub:k,h});
const or=(q,a,t,n)=>({k:'or',q,a,t,n,sub:'우리말에 맞게 순서대로 눌러요'});
function shuf(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]];}return a;}
const first=w=>w.split(' ').map(x=>x[0]+' _').join('  ');
const wr=(ko,en)=>ty(ko,en,'',"뜻을 보고 영어로 써요",first(en));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const br=s=>esc(s).replace(/\n/g,'<br>');
const norm=s=>String(s).toLowerCase().replace(/\bdo not\b/g,'dont').replace(/[’'‘“”".,!?~]/g,'').replace(/[-\s]+/g,' ').trim();
let cur=null,M={};
const stDone=i=>ST[i].s.every((_,j)=>P.done[i+'.'+j]);
const gate=i=>{const n=ST[i].s.length-1;return /시험$/.test(ST[i].s[n][0])?!!P.done[i+'.'+n]:stDone(i);};   // 시험이 있는 칸은 시험 통과, 나머지는 모두 완료
const unlocked=i=>!opt.lock||i===0||(unlocked(i-1)&&gate(i-1));
/* 음원 파일이 있으면 그것을, 없거나 못 불러오면 기기 음성으로 읽어요 */
const au=new Audio();
function say(t,pitch,end){const id=K.AUDIO&&K.AUDIO[t];if(!id)return speak(t,pitch,end);let used=false;const alt=e=>{if(used||(e&&e.name==='AbortError'))return;used=true;au.onended=au.onerror=null;speak(t,pitch,end);};au.onended=()=>{au.onended=au.onerror=null;end&&end();};au.onerror=()=>alt();au.src=K.audioBase+id+'.mp3';const p=au.play();if(p&&p.catch)p.catch(alt);}
function speak(t,pitch,end){t=t.replace(/\bA\b(?= )/,m=>/^(take|make) A /.test(t)?'someone':m);if(!('speechSynthesis' in window)){end&&end();return;}const u=new SpeechSynthesisUtterance(t.replace(/[“”‘’]/g,m=>'‘’'.includes(m)?"'":''));u.lang='en-US';u.rate=.9;u.pitch=pitch||1;if(end)u.onend=end;speechSynthesis.speak(u);}
const hush=()=>{au.onended=au.onerror=null;au.pause();if('speechSynthesis' in window)speechSynthesis.cancel();};

function home(){
 hush();cur=null;const n=ST.reduce((a,s)=>a+s.s.length,0),d=ST.reduce((a,s,i)=>a+s.s.filter((_,j)=>P.done[i+'.'+j]).length,0);
 app.innerHTML=`<div class="hero"><small>📘 내신대비 · ${esc(K.LV[lv].n)}</small><h1>${esc(pack.book)} ${esc(pack.grade)} · ${esc(pack.lesson)}</h1><p>${esc(pack.title)}</p><div class="bar"><i style="width:${d/n*100}%"></i></div><p style="margin-top:6px;font-size:.9rem">${n}단계 가운데 ${d}단계 완료</p></div>${opt.preview?`<div class="lv" role="group" aria-label="난이도">${Object.keys(K.LV).map(k=>`<button data-lv="${k}" aria-pressed="${lv===k}" class="${lv===k?'on':''}">${K.LV[k].n}<small>${K.total(k)}문제</small></button>`).join('')}</div><p class="lvm">${K.LV[lv].m}</p>`:''}`+
 ST.map((s,i)=>{const c=s.s.filter((_,j)=>P.done[i+'.'+j]).length,u=unlocked(i),op=P.open===i&&u;
  return `<section class="stage ${c===s.s.length?'done':''} ${u?'':'lock'}"><button data-st="${i}" aria-expanded="${op}" ${u?'':'aria-disabled="true"'}><span class="num">${c===s.s.length?'✓':i+1}</span><span><b>${s.n}</b><span class="sub">${u?s.d:'🔒 앞 단계를 먼저 마쳐요'}</span></span><span class="cnt">${c}/${s.s.length}</span></button>${op?`<div class="steps">${s.s.map((x,j)=>`<button class="step" data-go="${i}.${j}"><span class="ck ${P.done[i+'.'+j]?'on':''}">✓</span><span><b>${x[0]}</b><small>${x[1]}${P.score[i+'.'+j]!=null?` · 최근 ${P.score[i+'.'+j]}점`:''}</small></span><span class="pg ${x[2]==='새로 씀'?'new':''}">${/^\d/.test(x[2])?'워크북 ':''}${x[2]}</span></button>`).join('')}</div>`:''}</section>`;}).join('')+bank()+'<section class="stage lock"><button aria-disabled="true"><span class="num">★</span><span><b>📝 시험 · 동형 모의고사</b><span class="sub">준비 중이에요</span></span></button></section>';
 app.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>{lv=b.dataset.lv;ST=K.LV[lv].st;P=fresh();M={};home();});
 app.querySelectorAll('[data-bk]').forEach(b=>b.onclick=()=>opt.bank(b.dataset.bk,lv));
 app.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{const i=+b.dataset.st;if(!unlocked(i))return;P.open=P.open===i?-1:i;home();});
 app.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>{const [i,j]=b.dataset.go.split('.').map(Number);cur=[i,j];if(typeof AT!=='undefined')AT.start();ST[i].s[j][3]();window.scrollTo(0,0);});
}
/* 복습 문제은행: 온라인 학습을 마친 영역부터 열려요 */
function bank(){
 if(!opt.bank||!(window.NS_BANK||{})[pack.id])return '';
 return `<section class="stage"><button aria-disabled="true" tabindex="-1" style="cursor:default"><span class="num">🎲</span><span><b>복습 문제은행</b><span class="sub">누를 때마다 새로운 10문제 · 몇 번이든 풀어요</span></span></button><div class="steps">${BK_AR.map(t=>{const i=ST.findIndex(s=>s.t===t),ok=opt.preview||(i>=0&&gate(i));return `<button class="step" data-bk="${t}" ${ok?'':'disabled style="opacity:.55;cursor:default"'}><span class="ck ${ok&&opt.past&&opt.past(t,lv)?'on':''}">✓</span><span><b>${t} 복습</b><small>${ok?esc(opt.past&&opt.past(t,lv)||'무작위 10문제'):'🔒 온라인 학습을 먼저 마쳐요'}</small></span></button>`;}).join('')}</div></section>`;
}
function page(html){const [i,j]=cur;app.innerHTML=`<div class="top"><button class="back">← 목록</button><h2>${ST[i].t} · ${ST[i].s[j][0]}</h2></div>${html}`;$('.back').onclick=home;}
const finish=()=>{P.done[cur.join('.')]=1;const [i,j]=cur;if(j===ST[i].s.length-1&&i<ST.length-1)P.open=i+1;record(true);home();window.scrollTo(0,0);};
const doneBtn=t=>`<button class="btn w" id="fin">${t||'다 했어요'}</button>`;

/* ----- 영상 · 워크북 ----- */
let yt=null;
const ytOff=()=>{clearInterval(yt&&yt.t);if(yt&&yt.p&&yt.p.destroy)try{yt.p.destroy();}catch(e){}yt=null;host.innerHTML='';};
/* 유튜브는 떨어진 칸 안에서 못 움직이는 때가 있어, 바깥 칸에 만들어 slot으로 끼워 넣어요. 80%를 봐야 완료돼요 */
async function video(v){
 const was=!!P.done[cur.join('.')];ytOff();const key='ns_vid_'+(opt.preview?'pv':S.user.id)+'_'+v.yt_id,me=yt={sec:0,last:null};let at=0;
 try{[me.sec,at]=JSON.parse(localStorage.getItem(key))||[0,0];}catch(e){}   // 보다가 나가도 이 기기에서는 이어 봐요
 page(`<div class="card"><b>${esc(v.title)}</b><div class="vid" style="margin-top:10px"><slot name="yt"></slot></div><p class="qk" id="vs" style="margin-top:10px" role="status">${was?'이미 끝까지 본 영상이에요.':'영상을 끝까지 보면 아래 단추가 켜져요.'}</p></div>${doneBtn('다 봤어요')}`);
 const fin=$('#fin'),on=t=>{if(fin.isConnected){fin.disabled=false;if(t)$('#vs').textContent=t;}};fin.disabled=!was;fin.onclick=()=>{ytOff();finish();};$('.back').onclick=()=>{ytOff();home();};
 host.innerHTML='<div slot="yt" style="position:absolute;inset:0"><div></div></div>';const box=host.firstChild.firstChild;
 const slow=setTimeout(()=>{if(yt===me&&!me.p)on('영상이 안 열리면 처음 화면의 영상 강의실에서 보고 눌러 주세요.');},10000);
 await loadYT();clearTimeout(slow);if(yt!==me)return;
 me.p=new YT.Player(box,{width:'100%',height:'100%',videoId:v.yt_id,playerVars:{rel:0,playsinline:1,start:Math.floor(at)}});
 me.t=setInterval(()=>{const p=me.p;if(!host.isConnected)return ytOff();if(!p.getPlayerState)return;const pos=p.getCurrentTime()||0,len=p.getDuration()||0;
  if(p.getPlayerState()===1&&me.last!=null&&pos>me.last&&pos-me.last<4){me.sec+=pos-me.last;try{localStorage.setItem(key,JSON.stringify([me.sec,pos]));}catch(e){}}me.last=pos;
  if(len&&me.sec>=len*.8)on('잘 봤어요! 아래 단추를 눌러 주세요.');else if(len&&!was)$('#vs').textContent=`${Math.floor(me.sec/len*100)}% 봤어요. 80%를 넘으면 아래 단추가 켜져요.`;},1000);
}
function book(ps){
 if(!pack.book_dir)page(`<div class="card"><p class="q">워크북 ${nsPages(ps)}</p><p class="qk">종이 워크북을 풀고 나서 아래 단추를 눌러요.</p></div>${doneBtn('다 풀었어요')}`);
 else page(`<div class="card"><p class="qk" style="margin:0 0 10px">워크북 ${nsPages(ps)}이에요. 종이 워크북이 있으면 거기에, 없으면 화면을 보며 노트에 풀어요.</p><a class="btn g w" style="display:block;text-align:center;text-decoration:none" href="${pack.book_dir}book.pdf#page=${ps[0]}" target="_blank" rel="noopener">인쇄용 파일 열기</a></div>${ps.map(n=>`<img class="bkp" loading="lazy" alt="워크북 ${n}쪽" src="${pack.book_dir}${String(n).padStart(2,'0')}.webp">`).join('')}${doneBtn('다 풀었어요')}`);
 $('#fin').onclick=finish;
}
function paper(t){
 page(`<div class="card"><p class="q">${t} 종이 시험</p><p class="qk">원장님이 주신 시험지로 시험을 보고 나서 아래 단추를 눌러요.</p></div>${doneBtn('시험 봤어요')}`);
 $('#fin').onclick=finish;
}

/* ----- 어휘 ----- */
function vList(){
 page(`<div class="row" style="margin-bottom:12px"><button class="btn g" id="hd">뜻 가리기</button></div>${K.groups().map(g=>`<div class="card"><b>${g.t}</b> <span class="pg">워크북 ${g.p}쪽 · ${g.w.length}개</span>${g.w.map(w=>`<div class="vw"><b>${esc(w.en)}<button aria-label="${esc(w.en)} 듣기" data-say="${esc(w.en)}">🔊</button></b><span class="mean">${esc(w.ko)}</span><small>${esc(w.n)}</small></div>`).join('')}</div>`).join('')}${doneBtn()}`);
 $('#hd').onclick=e=>{const h=app.classList.toggle('hide');e.target.textContent=h?'뜻 보이기':'뜻 가리기';};
 sayBtns();$('#fin').onclick=()=>{app.classList.remove('hide');finish();};$('.back').onclick=()=>{app.classList.remove('hide');home();};
}
function sayBtns(){app.querySelectorAll('[data-say]').forEach(b=>b.onclick=()=>{hush();say(b.dataset.say);});}
function memo(){
 page(`<div class="card"><p class="qk">한 묶음씩 외워요. 세 묶음을 모두 마치면 완료예요.</p>${K.groups().map((g,i)=>`<button class="btn ${M[i]?'':'g'} w" data-g="${i}">${M[i]?'✓ ':''}${g.t} · ${g.w.length}개</button>`).join('')}</div>`);
 app.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>card(+b.dataset.g));
}
function card(g){
 let q=shuf(K.groups()[g].w),n=q.length,flip=false;
 const draw=()=>{if(!q.length){M[g]=1;if(M[0]&&M[1]&&M[2]){M={};finish();}else memo();return;}
  const w=q[0];page(`<div class="meter"><i style="width:${(n-q.length)/n*100}%"></i></div><button class="flash" id="fl"><span><b>${esc(w.en)}</b>${flip?`<span style="font-size:1.2rem;color:var(--ink)">${esc(w.ko)}</span><br><span>${esc(w.n)}</span>`:'<span>눌러서 뜻 보기</span>'}</span></button><div class="row" style="margin-top:12px"><button class="btn g" id="ag">다시 볼래요</button><button class="btn" id="kn">외웠어요</button></div><p class="qk" style="text-align:center;margin-top:10px">남은 단어 ${q.length}개</p>`);
  $('.back').onclick=memo;$('#fl').onclick=()=>{flip=!flip;if(flip){hush();say(w.en);}draw();};
  $('#kn').onclick=()=>{q.shift();flip=false;draw();};$('#ag').onclick=()=>{q.push(q.shift());flip=false;draw();};};
 draw();
}
function pairs(sets){
 const given=sets!==K.SYN;
 let k=0,sel=null,got=[],bad=null;let L,R;const init=()=>{L=shuf(sets[k][1].map(x=>x[0]));R=shuf(sets[k][1].map(x=>x[1]));got=[];sel=null;};init();
 const draw=()=>{const all=got.length===5;
  page(`<div class="card"><p class="qk">${k+1} / ${sets.length}</p><p class="q">${given?'뜻이 맞는 것':sets[k][0]}끼리 짝지어요</p><div class="pair"><div>${L.map(x=>`<button class="tok ${sel===x?'sel':''}" data-l="${x}" ${got.includes(x)?'disabled':''}>${x}</button>`).join('')}</div><div>${R.map(x=>`<button class="tok ${bad===x?'no':''}" data-r="${x}" ${sets[k][1].some(p=>p[1]===x&&got.includes(p[0]))?'disabled':''}>${x}</button>`).join('')}</div></div>${all?`<button class="btn w" id="nx">${k===sets.length-1?'다 했어요':given?'다음 묶음':'다음: 뜻이 반대인 말'}</button>`:''}</div>`);
  bad=null;app.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{sel=b.dataset.l;draw();});
  app.querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{if(!sel)return;if(sets[k][1].some(p=>p[0]===sel&&p[1]===b.dataset.r)){got.push(sel);sel=null;}else bad=b.dataset.r;draw();});
  if(all)$('#nx').onclick=()=>{if(k===sets.length-1)finish();else{k++;init();draw();}};};
 draw();
}

/* ----- 공통 문제 풀이 ----- */
let Q=null;
function quiz(name,pass,list){Q={name,pass,list:list||K.Qs[name](),i:0,wrong:[],out:null,pk:[],n:0,re:!!list};Q.n=Q.list.length;qdraw();}
function answer(v){const x=Q.list[Q.i];if(Q.out)return;let ok;
 if(x.k==='mc')ok=v===x.a;else if(x.k==='ty'){if(!norm(v))return;ok=x.a.some(a=>norm(a)===norm(v));}else ok=norm(v)===norm(x.a);
 Q.out={ok,v};if(!ok)Q.wrong.push(x);qdraw();}
function qdraw(){
 const x=Q.list[Q.i];if(!x)return qend();const o=Q.out;let b='';
 if(x.k==='mc')b=`<div class="ch">${x.c.map((c,i)=>`<button data-c="${i}" class="${o?(c===x.a?'ok':c===o.v?'no':''):''}" ${o?'disabled':''}>${esc(c)}</button>`).join('')}</div>`;
 if(x.k==='ty')b=`${x.h&&!o?`<p class="qk">힌트: ${esc(x.h)}</p>`:''}<input type="text" id="in" aria-label="답 쓰기" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="여기에 써요" value="${o?esc(o.v):''}" ${o?'readonly':''}>${o?'':'<button class="btn w" id="ok">확인</button>'}`;
 if(x.k==='or'){if(!x.m)x.m=shuf(x.t.map((_,i)=>i));b=`<div class="toks ans ${x.col?'col':''}">${Q.pk.map((i,n)=>`<button class="tok" data-un="${n}" ${o?'disabled':''}>${esc(x.t[i])}</button>`).join('')}</div>${o?'':`<div class="toks ${x.col?'col':''}">${x.m.filter(i=>!Q.pk.includes(i)).map(i=>`<button class="tok" data-pk="${i}">${esc(x.t[i])}</button>`).join('')}</div>${Q.pk.length===x.t.length?'<button class="btn w" id="ok">확인</button>':''}`}`;}
 const ans=x.k==='ty'?x.a[0]:x.a;
 page(`<div class="meter"><i style="width:${Q.i/Q.n*100}%"></i></div><div class="card"><p class="qk">${Q.i+1} / ${Q.n}${x.sub?' · '+esc(x.sub):''}</p><p class="q">${br(x.q)}${x.en?`<button class="sp" aria-label="듣기" data-say="${esc(x.en)}">🔊</button>`:''}</p>${b}${o?`<div class="res ${o.ok?'ok':'no'}" role="status"><b>${o.ok?'맞았어요!':'정답: '}</b>${o.ok?'':br(ans)}${x.n?`<p>${esc(x.n)}</p>`:''}</div><button class="btn w" id="nx">${Q.i+1<Q.n?'다음':'결과 보기'}</button>`:''}</div>`);
 app.querySelectorAll('[data-c]').forEach(e=>e.onclick=()=>answer(x.c[+e.dataset.c]));
 app.querySelectorAll('[data-pk]').forEach(e=>e.onclick=()=>{Q.pk.push(+e.dataset.pk);qdraw();});
 app.querySelectorAll('[data-un]').forEach(e=>e.onclick=()=>{Q.pk.splice(+e.dataset.un,1);qdraw();});
 sayBtns();const g=$('#ok'),inp=$('#in');if(g)g.onclick=()=>answer(x.k==='ty'?inp.value:Q.pk.map(i=>x.t[i]).join(' '));
 if(inp&&!o){inp.focus();inp.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing){e.preventDefault();answer(inp.value);}};}
 const nx=$('#nx');if(nx){nx.onclick=()=>{Q.i++;Q.out=null;Q.pk=[];qdraw();};nx.focus();}
}
function qend(){
 const p=Math.round((Q.n-Q.wrong.length)/Q.n*100),need=Q.pass&&!Q.re,ok=!need||p>=Q.pass;if(!Q.re){P.score[cur.join('.')]=p;record(false);}
 page(`<div class="card"><p class="score">${p}점</p><p style="text-align:center">${Q.n}문제 가운데 ${Q.n-Q.wrong.length}문제를 맞혔어요.${need?(ok?' 통과했어요!':` ${Q.pass}점부터 통과예요.`):''}</p>${Q.wrong.length?'<button class="btn g w" id="rw">틀린 문제만 다시 풀기</button>':''}${need&&!ok?'<button class="btn w" id="rt">시험 다시 보기</button>':Q.pass&&Q.re?'<button class="btn w" id="rt">시험 다시 보기</button>':doneBtn('완료하고 목록으로')}</div>`);
 const {name,pass,wrong}=Q;if($('#rw'))$('#rw').onclick=()=>quiz(name,pass,wrong.map(x=>({...x,m:null})));if($('#rt'))$('#rt').onclick=()=>quiz(name,pass);if($('#fin'))$('#fin').onclick=finish;
}

/* ----- 대화문 듣기 · 본문 읽기 ----- */
const koBtn='<button class="btn g" id="ko">해석 가리기</button>';
const koWire=()=>{app.classList.remove('noko');$('#ko').onclick=e=>{const h=app.classList.toggle('noko');e.target.textContent=h?'해석 보이기':'해석 가리기';};$('.back').onclick=()=>{app.classList.remove('noko');home();};$('#fin').onclick=()=>{app.classList.remove('noko');finish();};};
let run=0;
function play(els,texts,pitch){hush();const me=++run;let i=0;const go=()=>{els.forEach(e=>e.classList.remove('on'));if(me!==run||i>=texts.length||!els[0]||!els[0].isConnected)return;els[i].classList.add('on');const k=i++;say(texts[k],pitch(k),go);};go();}
function talk(){
 page(`<div class="row" style="margin-bottom:12px">${koBtn}</div>${K.D.map((d,i)=>`<div class="card"><b>${d.t}</b> <span class="pg new">${d.f}</span><button class="btn g w" data-pl="${i}" style="margin-bottom:12px">▶ 대화 전체 듣기</button>${d.l.map((x,k)=>`<div class="bub ${k%2?'r':''}" data-d="${i}"><small>${x[0]} <button class="sp" aria-label="이 말 듣기" data-one="${i}.${k}">🔊</button></small>${esc(x[1])}<span class="ko">${esc(x[2])}</span></div>`).join('')}</div>`).join('')}${doneBtn()}`);
 koWire();app.querySelectorAll('[data-pl]').forEach(b=>b.onclick=()=>{const i=+b.dataset.pl;play([...app.querySelectorAll(`[data-d="${i}"]`)],K.D[i].l.map(x=>x[1]),k=>k%2?.75:1.25);});
 app.querySelectorAll('[data-one]').forEach(b=>b.onclick=()=>{run++;hush();const [i,k]=b.dataset.one.split('.').map(Number);say(K.D[i].l[k][1],k%2?.75:1.25);});
}
function read(){
 page(`<div class="row" style="margin-bottom:12px"><button class="btn" id="all">▶ 전체 듣기</button>${koBtn}</div><div class="card"><b>${esc(pack.passage)}</b>${K.S.map((s,i)=>`<div class="sen bub-r"><span class="en">${i+1}. ${esc(s[0])}</span><button class="sp" aria-label="${i+1}번 문장 듣기" data-say="${esc(s[0])}">🔊</button>${s[3]?`<span class="tag">핵심문법 ${['','①','②','①·②'][s[3]]}</span>`:''}<span class="ko">${esc(s[1])}</span>${lv==='lo'?'':`${lv==='lo'?'':`${lv==='lo'?'':`<span class="pt">${esc(s[2])}</span>`}`}`}</div>`).join('')}</div>${doneBtn()}`);
 koWire();app.querySelectorAll('[data-say]').forEach(b=>b.onclick=()=>{run++;hush();say(b.dataset.say);});$('#all').onclick=()=>play([...app.querySelectorAll('.sen')],K.S.map(s=>s[0]),()=>1);
}

/* ----- 지문 안에서 풀기 ----- */
const paras=(t,f)=>t.split('\n').map(l=>l[0]==='#'?`<h3>${esc(l.slice(2))}</h3>`:`<div>${f(l)}</div>`).join('');
function graded(n,tot,msg){return `<div class="res ${n===tot?'ok':'no'}" role="status"><b>${tot}곳 가운데 ${n}곳 맞았어요.</b><p>${msg}</p></div>`;}
function pick(){
 let n=0;const ans=[],sel=[];
 const body=paras(K.PICK,l=>l.split(/(\[[^\]]+\])/).map(x=>{if(x[0]!=='[')return esc(x);const o=x.slice(1,-1).split('/'),k=n++;ans[k]=o.findIndex(y=>y.endsWith('*'));return `<span class="pick" data-k="${k}">${o.map((y,j)=>`<button data-j="${j}">${esc(y.replace('*',''))}</button>`).join('')}</span>`;}).join(''));
 page(`<div class="card pas">${body}</div><div id="r"></div><button class="btn w" id="go">채점하기</button>`);
 app.querySelectorAll('.pick button').forEach(b=>b.onclick=()=>{const p=b.parentNode;sel[+p.dataset.k]=+b.dataset.j;p.querySelectorAll('button').forEach(x=>x.className=x===b?'sel':'');});
 $('#go').onclick=()=>{const left=ans.filter((_,i)=>sel[i]==null).length;if(left){$('#r').innerHTML=`<div class="res no">아직 ${left}곳을 고르지 않았어요.</div>`;return;}
  let ok=0;app.querySelectorAll('.pick').forEach(p=>{const k=+p.dataset.k;if(sel[k]===ans[k])ok++;[...p.children].forEach((b,j)=>{b.disabled=true;b.className=j===ans[k]?'ok':j===sel[k]?'no':'';});});
  $('#r').innerHTML=graded(ok,n,'초록색이 정답이에요. 소리 내어 한 번 더 읽어 보세요.');end(ok,n,pick);};
}
function end(ok,n,again){P.score[cur.join('.')]=Math.round(ok/n*100);record(false);const g=$('#go');g.outerHTML=`<div class="row" style="margin-top:12px"><button class="btn g" id="ag">다시 풀기</button><button class="btn" id="fin">다 했어요</button></div>`;$('#ag').onclick=()=>{again();window.scrollTo(0,0);};$('#fin').onclick=finish;}
function blank(hard){
 const ans=[];const body=paras(hard?K.HBLANK:K.BLANK,l=>l.split(/(\[[^\]]+\])/).map(x=>{if(x[0]!=='[')return esc(x);const a=x.slice(1,-1);ans.push(a);return `<input type="text" aria-label="${ans.length}번째 빈칸" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${hard?'':a[0]+'…'}">`;}).join(''));
 page(`<div class="card pas">${body}</div>${hard?`<details class="card"><summary>우리말 해석 보기</summary>${K.S.map(x=>esc(x[1])).join(' ')}</details>`:''}<div id="r"></div><button class="btn w" id="go">채점하기</button>`);
 $('#go').onclick=()=>{let ok=0;const miss=[];app.querySelectorAll('.pas input').forEach((e,i)=>{const good=norm(e.value)===norm(ans[i])||(ans[i]==='which'&&norm(e.value)==='that');e.readOnly=true;e.className=good?'ok':'no';if(good)ok++;else miss.push(`${i+1}번 ${ans[i]}`);});
  $('#r').innerHTML=graded(ok,ans.length,miss.length?'정답: '+miss.map(esc).join(' · '):'지문을 완성했어요.');end(ok,ans.length,()=>blank(hard));};
}
function fix(){
 const E=[];const body=paras(K.FIX,l=>l.split(/(\[[^\]]+\])/).map(x=>{if(x[0]==='['){const [w,a,n]=x.slice(1,-1).split('=');E.push({w,a:a.split('/'),n});return `<button class="wd" data-e="${E.length-1}">${esc(w)}</button>`;}return x.split(/(\s+)/).map(w=>/\w/.test(w)?`<button class="wd">${esc(w)}</button>`:esc(w)).join('');}).join(''));
 page(`<div class="card pas">${body}</div><div id="r"></div>`);let got=0;const r=$('#r');
 const tell=(t,c)=>{r.innerHTML=`<div class="res ${c}" role="status">${t}</div>`;};tell(`틀린 말을 찾아 눌러 보세요. 모두 ${E.length}곳이에요.`,'ok');
 app.querySelectorAll('.wd').forEach(b=>b.onclick=()=>{if(b.classList.contains('fix'))return;app.querySelectorAll('.act').forEach(x=>x.classList.remove('act'));
  if(b.dataset.e==null)return tell(`<b>${esc(b.textContent)}</b>은(는) 맞게 쓴 말이에요. 남은 곳: ${E.length-got}곳`,'no');
  const x=E[+b.dataset.e];b.classList.add('act');r.innerHTML=`<div class="card"><p class="q">${esc(x.w)} → </p><input type="text" id="in" aria-label="바르게 고치기" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="바르게 고쳐 써요"><div class="row" style="margin-top:12px"><button class="btn g" id="sh">정답 보기</button><button class="btn" id="ok">확인</button></div><p class="qk" id="ms" role="status"></p></div>`;
  const put=()=>{got++;b.textContent=x.a[0];b.className='wd fix';tell(`<b>${esc(x.w)} → ${x.a.map(esc).join(' / ')}</b><p>${esc(x.n)} · 남은 곳 ${E.length-got}곳</p>`,'ok');if(got===E.length){r.insertAdjacentHTML('beforeend',doneBtn());$('#fin').onclick=finish;}};
  const ck=()=>{if(x.a.some(a=>norm(a)===norm($('#in').value)))put();else $('#ms').textContent='다시 생각해 보세요.';};
  $('#ok').onclick=ck;$('#sh').onclick=put;$('#in').onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)ck();};$('#in').focus();});
}
function gram(){
 page(`${K.GRAM}${doneBtn()}`);
 $('#fin').onclick=finish;
}
const fresh=()=>({done:{},open:0,score:{}});
let lv=opt.lv||'mid';
const K=pack.make({lv:()=>lv,shuf,mc,ox,ty,or,first,wr,vList,memo,pairs,quiz,talk,read,blank,gram,pick,fix});
for(const l in K.LV)K.LV[l]={...K.LV[l],st:nsLink(pack,K.LV[l].st,opt.videos,{video,book,paper},opt.ord)};
let P=fresh(),ST=K.LV[lv].st;
const stepKey=(i,j)=>ST[i].t+'/'+ST[i].s[j][0];   // 기록 이름: 「어휘/단어 보기」처럼 원장님 화면에서도 그대로 읽혀요
ST.forEach((s,i)=>s.s.forEach((_,j)=>{const r=(opt.rows||[]).find(x=>x.step===stepKey(i,j));if(!r)return;if(r.done)P.done[i+'.'+j]=1;if(r.score!=null)P.score[i+'.'+j]=r.score;}));
P.open=Math.max(0,ST.findIndex((_,i)=>!stDone(i)));
function record(done){if(!opt.save)return;const k=cur.join('.'),sec=typeof AT!=='undefined'?AT.stop():0;if(typeof AT!=='undefined')AT.start();opt.save({step:stepKey(...cur),done:done||!!P.done[k],score:P.score[k]==null?null:P.score[k],sec,again:!done});}
home();
return {K,quit:()=>{hush();ytOff();},get Q(){return Q;},get P(){return P;},get ST(){return ST;}};
}

/* ---------- 학생 화면 ---------- */
const nsPendKey = () => 'ns_pend_' + S.user.id;
const nsPend = () => { try { return JSON.parse(localStorage.getItem(nsPendKey()) || '[]'); } catch (e) { return []; } };
const nsPendSet = l => { try { l.length ? localStorage.setItem(nsPendKey(), JSON.stringify(l)) : localStorage.removeItem(nsPendKey()); } catch (e) { /* 저장이 막힌 기기 */ } };
const nsSame = (a, b) => a.student_id === b.student_id && a.pack === b.pack && a.level === b.level && a.step === b.step;
let nsBusy = Promise.resolve();
/* 한 줄씩 차례로 저장해요. 인터넷이 끊겨 실패하면 이 기기에 두었다가 다음에 다시 보내요 */
function nsFlush() {
  return (nsBusy = nsBusy.then(async () => {
    for (const r of nsPend()) {
      let error = null;
      try { error = (await S.sb.from('naesin_progress').upsert([r], { onConflict: 'student_id,pack,level,step' })).error; } catch (e) { error = e; }
      if (error) { toast('인터넷이 불안해요. 기록은 이 기기에 두었다가 다시 보낼게요', 4000); return; }
      nsPendSet(nsPend().filter(x => !(nsSame(x, r) && x.done_at === r.done_at)));
    }
  }));
}
function nsSave(a, x) {
  const id = { student_id: S.user.id, pack: a.pack, level: a.level, step: x.step }, old = NS.prog.find(r => nsSame(r, id));
  const row = { ...id, score: x.score, done: x.done, tries: ((old && old.tries) || 0) + (x.again || !old ? 1 : 0), time_sec: Math.min(86400, ((old && old.time_sec) || 0) + x.sec), done_at: new Date().toISOString() };
  NS.prog = NS.prog.filter(r => !nsSame(r, id)).concat([row]);
  nsPendSet(nsPend().filter(r => !nsSame(r, id)).concat([row]));
  return nsFlush();
}
async function nsLoad() {
  try {
    const [a, p] = await Promise.all([S.sb.from('naesin_assign').select('*').eq('student_id', S.user.id), S.sb.from('naesin_progress').select('*').eq('student_id', S.user.id)]);
    if (a.error || p.error) { NS.asg = []; return; }
    const wait = nsPend();
    NS.asg = (a.data || []).filter(x => nsPack(x.pack)); NS.prog = (p.data || []).filter(r => !wait.some(w => nsSame(w, r))).concat(wait);
    if (wait.length) nsFlush();
  } catch (e) { NS.asg = []; }
}
const nsRows = (sid, pack, level) => NS.prog.filter(r => r.student_id === sid && r.pack === pack && r.level === level);
/* 단계 이름만 필요할 때 쓰는 단계 목록 */
const nsStages = (p, level, vids, ord) => nsLink(p, p.make(new Proxy({ lv: () => level, shuf: a => a }, { get: (o, k) => o[k] || (() => ({})) })).LV[level].st, vids, {}, ord);
const nsSteps = (...a) => nsStages(...a).flatMap(s => s.s.map(x => s.t + '/' + x[0]));
function nsHomeCards() {
  return NS.asg.map(a => { const p = nsPack(a.pack), st = nsSteps(p, a.level, ST.videos, a.ord), done = new Set(nsRows(a.student_id, a.pack, a.level).filter(r => r.done).map(r => r.step)), n = st.filter(k => done.has(k)).length, nx = st.find(k => !done.has(k));
    return `<div class="card nscard"><div class="row between"><div><h2 style="margin:0">📘 내신대비 · ${esc(p.lesson)}</h2><div class="muted">${esc(p.book)} ${esc(p.grade)} · ${NS_LV[a.level]} · ${nx ? '다음: ' + esc(nx.replace('/', ' · ')) : '모두 끝냈어요 🎉'}</div></div>
      <button class="btn" data-nsgo="${esc(a.pack)}">${nx ? (n ? '이어서' : '시작하기') : '다시 보기'}</button></div>
      <div class="progress" style="margin-top:10px"><i style="width:${pct(n, st.length) || 0}%"></i></div><div class="tiny">${n}/${st.length} 단계 완료 · 온라인 학습 → 워크북 → 종이 시험</div></div>`; }).join('');
}
function nsOpen(packId) {
  const a = NS.asg.find(x => x.pack === packId); if (!a) return studentHome();
  shell('<p><a href="#" id="back">← 처음으로</a></p><div id="nshost"></div>');
  const run = nsRun($('#nshost'), nsPack(packId), { lv: a.level, lock: a.locked, ord: a.ord, rows: nsRows(a.student_id, a.pack, a.level), videos: ST.videos, save: x => nsSave(a, x),
    bank: ST.bank ? (t, l) => { run.quit(); bkOpenPack(packId, t, l, () => nsOpen(packId)); } : null, past: (t, l) => bkPast('p:' + packId, t, l) });
  $('#back').onclick = e => { e.preventDefault(); run.quit(); studentHome(); };
  window.scrollTo(0, 0);
  return run;
}
(function () {
  const _load = loadStudent;
  loadStudent = async function () { const r = await _load.apply(this, arguments); await nsLoad(); return r; };
  const _home = studentHome;
  studentHome = function () {
    const r = _home.apply(this, arguments);
    if (!NS.asg.length || (gwCur() !== '중등' && gwMine().includes('중등'))) return r;   // 여러 관을 쓰는 학생은 중등관에서만
    const at = document.querySelector('.s2-now') || document.querySelector('.s2-hero'); if (!at) return r;
    at.insertAdjacentHTML('afterend', `<div class="s2-sec"><h3>내신대비</h3></div>${nsHomeCards()}`);
    document.querySelectorAll('[data-nsgo]').forEach(b => b.onclick = () => nsOpen(b.dataset.nsgo));
    return r;
  };
})();

/* ---------- 원장님 화면: 학생 화면 안의 「내신대비 단원 학습」 카드 ---------- */
const NST = { asg: [], prog: [], vids: [], ok: false };
async function nsTLoad() {
  try {
    const [a, p] = await Promise.all([S.sb.from('naesin_assign').select('*'), vFetchAll(() => S.sb.from('naesin_progress').select('*').order('student_id').order('pack').order('level').order('step'))]);
    const v = await S.sb.from('unit_videos').select('yt_id,title,school_book,lesson,no'); NST.vids = v.data || [];
    NST.ok = !a.error; NST.asg = a.data || []; NST.prog = p || [];
  } catch (e) { NST.ok = false; }
}
/* 학생의 교과서·학년에 맞는 단원 + 이미 정해 준 단원 (체험용 계정에는 모든 단원) */
const nsFor = s => (window.NS_PACKS || []).filter(p => isPvStu(s) || (p.book === s.naesin_book && p.grade === String(s.grade || '').trim()) || NST.asg.some(a => a.student_id === s.id && a.pack === p.id));
const nsHand = k => /^(워크북|종이 시험) /.test(k);   // 종이로 하는 단계: 학생이나 원장님이 완료만 눌러요
function nsTCard(s) {
  const rows = nsFor(s).map(p => {
    const a = NST.asg.find(x => x.student_id === s.id && x.pack === p.id), lvs = Object.keys(NS_LV).filter(l => (a && a.level === l) || NST.prog.some(r => r.student_id === s.id && r.pack === p.id && r.level === l));
    const hist = lvs.map(l => {
      const st = nsSteps(p, l, NST.vids, a && a.ord), rs = NST.prog.filter(r => r.student_id === s.id && r.pack === p.id && r.level === l), by = k => rs.find(r => r.step === k), n = st.filter(k => (by(k) || {}).done).length, last = rs.map(r => r.done_at).sort().pop();
      return `<details class="nsh" ${a && a.level === l ? 'open' : ''}><summary><b>${NS_LV[l]}</b> ${n}/${st.length}단계 <span class="tiny">시간 ${stuMin(rs.reduce((t, r) => t + (r.time_sec || 0), 0))}${last ? ' · 마지막 ' + fmtDT(last) : ''}</span></summary>
        <div class="spills">${st.map(k => { const r = by(k), nm = esc(k.replace('/', ' · ')); if (a && a.level === l && nsHand(k)) return `<button type="button" class="spill ${r && r.done ? 'done' : ''}" style="cursor:pointer;font:inherit" data-nsmk="${esc(p.id)}|${esc(k)}" aria-pressed="${!!(r && r.done)}">${r && r.done ? '✓' : '○'} ${esc(k.split('/')[0])}</button>`; return `<span class="spill ${r ? (r.done ? 'done' : 'bad') : ''}">${r ? (r.done ? '✓' : '⚠') : '·'} ${nm}${r && r.score != null ? ` <small>${r.score}점${r.tries > 1 ? ' · ' + r.tries + '번' : ''}</small>` : ''}</span>`; }).join('')}</div></details>`; }).join('');
    return `<div class="gu ${a ? 'ing' : ''}"><div class="gu-h"><div class="gu-t"><b>${esc(p.lesson)} · ${esc(p.title)}</b><div class="tiny">${esc(p.book)} ${esc(p.grade)}</div></div>
      <div class="row noprint" style="gap:6px;flex-wrap:wrap;align-items:center"><select data-nslv="${esc(p.id)}" aria-label="난이도"><option value="">배정 안 함</option>${Object.entries(NS_LV).map(([k, n]) => `<option value="${k}" ${a && a.level === k ? 'selected' : ''}>${n}</option>`).join('')}</select>
      ${a ? `<label class="tiny" style="display:flex;gap:4px;align-items:center;margin:0"><input type="checkbox" data-nslk="${esc(p.id)}" ${a.locked ? 'checked' : ''} style="width:auto"> 순서대로만 열기</label>` : ''}${a ? `<button class="btn small ghost" data-nsod="${esc(p.id)}">순서 바꾸기</button>` : ''}<button class="btn small ghost" data-nspv="${esc(p.id)}">미리 보기</button></div></div>${hist}</div>`; }).join('');
  return rows ? `<div class="card" id="nstcard" style="margin-top:12px"><h3 style="margin:0 0 6px">📘 내신대비 단원 학습 <span class="tiny">영역마다 온라인 학습 → 워크북 → 종이 시험 · 워크북과 종이 시험은 눌러서 완료를 표시해요 · 난이도나 순서를 바꿔도 앞 기록은 남아요</span></h3>${rows}</div>` : '';
}
async function nsTSet(sid, pack, ch) {
  const old = NST.asg.find(x => x.student_id === sid && x.pack === pack), q = S.sb.from('naesin_assign');
  const row = { student_id: sid, pack, level: ch.level != null ? ch.level : old.level, locked: ch.locked != null ? ch.locked : old ? old.locked : true, ord: 'ord' in ch ? ch.ord : old ? old.ord || null : null };
  const { error } = row.level ? await q.upsert([row], { onConflict: 'student_id,pack' }) : await q.delete().eq('student_id', sid).eq('pack', pack);
  if (error) toast(errText(error), 4000);
  else { NST.asg = NST.asg.filter(x => x !== old).concat(row.level ? [row] : []); toast('ord' in ch ? '이 학생의 순서를 저장했어요' : row.level ? `${NS_LV[row.level]} · ${row.locked ? '순서대로 열려요' : '모든 단계가 열려요'}` : '배정을 풀었어요. 학습 기록은 그대로 남아요'); }
  nsTInject(sid);
}
/* 원장님: 학생 대신 워크북·종이 시험 완료를 표시하거나 취소해요 */
async function nsTMark(sid, pack, step) {
  const a = NST.asg.find(x => x.student_id === sid && x.pack === pack), id = { student_id: sid, pack, level: a.level, step }, old = NST.prog.find(r => nsSame(r, id)), nm = step.split('/')[0];
  if (old && old.done && !confirm(nm + ' 완료 표시를 취소할까요?')) return;
  const q = S.sb.from('naesin_progress'), row = { ...id, score: null, done: true, tries: 1, time_sec: 0, done_at: new Date().toISOString() }, off = old && old.done;
  const { error } = off ? await q.delete().eq('student_id', sid).eq('pack', pack).eq('level', a.level).eq('step', step) : await q.upsert([row], { onConflict: 'student_id,pack,level,step' });
  if (error) return toast(errText(error), 4000);
  NST.prog = NST.prog.filter(r => r !== old).concat(off ? [] : [row]); toast(nm + (off ? ' 완료를 취소했어요' : ' 완료로 표시했어요')); nsTInject(sid);
}
/* 이 학생만의 순서 정하기 (시험은 늘 마지막) */
function nsTOrder(sid, pack) {
  const a = NST.asg.find(x => x.student_id === sid && x.pack === pack), get = ord => nsStages(nsPack(pack), a.level, NST.vids, ord);
  let L = get(a.ord), reset = !a.ord;
  const m = modal(`<h2>${esc(T.sById[sid].name)} · 학습 순서</h2><p class="tiny">화살표로 옮기고 저장을 눌러 주세요. 이 학생에게만 적용되고, 끝낸 기록은 그대로 남아요.</p><div id="odl"></div>
    <div class="row" style="gap:8px;margin-top:14px;flex-wrap:wrap"><button class="btn" id="ods">저장</button><button class="btn ghost" id="odr">기본 순서로</button><button class="btn ghost" id="odx">취소</button></div>`);
  const draw = () => {
    $('#odl').innerHTML = L.map((s, i) => `<div class="row between" style="flex-wrap:nowrap;padding:6px 0;border-bottom:1px solid #e5e9f0"><span><b>${i + 1}.</b> ${s.n}</span><span class="row" style="gap:6px;flex-wrap:nowrap"><button class="btn small ghost" data-od="${i},-1" aria-label="${s.t} 위로" ${i ? '' : 'disabled'}>▲</button><button class="btn small ghost" data-od="${i},1" aria-label="${s.t} 아래로" ${i < L.length - 1 ? '' : 'disabled'}>▼</button></span></div>`).join('');
    m.querySelectorAll('[data-od]').forEach(b => b.onclick = () => { const [i, d] = b.dataset.od.split(',').map(Number); [L[i], L[i + d]] = [L[i + d], L[i]]; reset = false; draw(); });
  };
  draw();
  $('#odr').onclick = () => { L = get(null); reset = true; draw(); };
  $('#odx').onclick = () => m.remove();
  $('#ods').onclick = () => { m.remove(); nsTSet(sid, pack, { ord: reset ? null : L.map(s => s.t) }); };
}
function nsTInject(sid) {
  const s = T.sById[sid], tb = $('#tb'); if (!s || !tb || T.stuSid !== sid) return;
  const old = $('#nstcard'); if (old) old.remove();
  if (!NST.ok || (T.gwan && T.gwan !== gwOfGrade(s.grade))) return;
  const at = tb.querySelector('.bkgrid'), h = nsTCard(s); if (!at || !h) return;
  at.insertAdjacentHTML('afterend', h);
  tb.querySelectorAll('[data-nslv]').forEach(e => e.onchange = () => nsTSet(sid, e.dataset.nslv, { level: e.value }));
  tb.querySelectorAll('[data-nslk]').forEach(e => e.onchange = () => nsTSet(sid, e.dataset.nslk, { locked: e.checked }));
  tb.querySelectorAll('[data-nsmk]').forEach(e => e.onclick = () => nsTMark(sid, ...e.dataset.nsmk.split('|')));
  tb.querySelectorAll('[data-nsod]').forEach(e => e.onclick = () => nsTOrder(sid, e.dataset.nsod));
  tb.querySelectorAll('[data-nspv]').forEach(e => e.onclick = () => {
    const a = NST.asg.find(x => x.student_id === sid && x.pack === e.dataset.nspv);
    tb.innerHTML = '<p class="row between"><button class="btn ghost small" id="nsback">← 학생 화면으로</button><span class="tiny">미리 보기예요. 풀어도 학생 기록에 남지 않아요.</span></p><div id="nshost"></div>';
    const run = nsRun($('#nshost'), nsPack(e.dataset.nspv), { lv: a ? a.level : 'mid', videos: NST.vids, ord: a && a.ord, preview: true,
      bank: (t, l) => { run.quit(); $('#nshost').outerHTML = '<div id="nshost"></div>'; bkPlay($('#nshost'), bkPackOpt(e.dataset.nspv, t, l, () => e.onclick())); } });
    $('#nsback').onclick = () => { run.quit(); stuView(sid); }; window.scrollTo(0, 0);
  });
}
(function () {
  const _load = stuLoad;
  stuLoad = async function (force) { const need = force || !STU.loaded, r = await _load.apply(this, arguments); if (need) await nsTLoad(); return r; };
  const _view = stuView;
  stuView = function (sid) { const r = _view.apply(this, arguments); try { nsTInject(sid); } catch (e) { console.error(e); } return r; };
})();
