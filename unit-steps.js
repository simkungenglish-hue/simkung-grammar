/* 문법 단원: 영상 → 온라인 학습 → 워크북 순서로 이어 줘요.
   영상을 80% 보면 온라인 학습이, 문제를 모두 풀면 워크북 완료 단추가 열려요. 끝낸 기록은 unit_steps에 남아요. */
'use strict';
/* 이 기능이 생기기 전에 문제를 다 푼 단원은 워크북이 남았다고 되돌리지 않아요 */
const UB_FROM = '2026-12-30T00:00:00+09:00';

const usHas = (a, step) => (ST.usteps || []).some(r => r.unit_id === a.unit_id && r.step === step);
const usVids = a => (ST.videos || []).filter(v => v.unit_id === a.unit_id);
const usBook = a => !/^BC-T/.test((a.units || {}).code || '');   // 단계 통과 테스트에는 워크북이 없어요
const usTried = a => (ST.allAttempts || []).filter(t => t.assignment_id === a.id);
/* 한 영상에 여러 단원이 있으면 이 단원 부분만 봐도 돼요 */
function usPart(v) {
  const len = v.len_sec || 0; if (v.start_sec == null) return [0, len];
  const nx = (ST.videos || []).filter(x => x.yt_id === v.yt_id && x.school_book === v.school_book && x.start_sec > v.start_sec).map(x => x.start_sec);
  return [v.start_sec, Math.min(len, v.serse_sec > v.start_sec ? v.serse_sec : len, ...nx)];
}
/* 본 자리를 5초 칸으로 기억해요 (건너뛴 곳은 안 세고, 나갔다 와도 이어져요) */
const usKey = v => 'uv_' + (S.user ? S.user.id : 'pv') + '_' + v.yt_id;
function usSeen(v) { try { return new Set(JSON.parse(localStorage.getItem(usKey(v)) || '[]')); } catch (e) { return new Set(); } }
function usPct(v, seen) {
  const [s, e] = usPart(v), from = Math.floor(s / 5), to = Math.max(from + 1, Math.floor(e / 5));
  let n = 0; for (let i = from; i < to; i++) if (seen.has(i)) n++;
  return Math.round(n / (to - from) * 100);
}
const usVideoDone = a => { const vs = usVids(a); return !vs.length || usHas(a, 'video') || usTried(a).length > 0 || vs.some(v => (ST.lecDone || []).includes((ST.lecIds || {})[v.yt_id])); };
const usOnlineDone = a => { const k = STAGES.map(s => s[0]).filter(s => stageQs(a, s).length); return k.length > 0 && k.every(s => stageSummary(a, s).finished); };
const usBookDone = a => usHas(a, 'book') || (usOnlineDone(a) && usTried(a).every(t => new Date(t.submitted_at) < new Date(UB_FROM)));
async function usSave(a, step) {
  if (usHas(a, step)) return true;
  let error; try { error = (await S.sb.from('unit_steps').upsert([{ student_id: S.user.id, unit_id: a.unit_id, step }], { onConflict: 'student_id,unit_id,step', ignoreDuplicates: true })).error; } catch (e) { error = e; }
  if (error) { toast('기록을 저장하지 못했어요. 인터넷을 확인하고 다시 눌러 주세요.', 4000); return false; }
  (ST.usteps = ST.usteps || []).push({ unit_id: a.unit_id, step });
  return true;
}
/* 영상 화면 아래 단추: 80%를 보면 켜져요. 영상이 열리지 않으면 10초 뒤에 눌러서 넘어갈 수 있어요 */
function usVideoBar(v) {
  const a = ST.asg.find(x => x.unit_id === v.unit_id); if (!a || !document.getElementById('usbar')) return null;
  const box = document.getElementById('usbar'), seen = usSeen(v), t0 = Date.now(); let on = false;
  const enable = msg => { if (on) return; on = true; box.innerHTML = `<p class="muted" role="status">${msg}</p><button class="btn" id="usgo">온라인 학습하러 가기</button>`; $('#usgo').onclick = async () => { if (usVideoDone(a) || await usSave(a, 'video')) { vidStop(); unitView(a.id); } }; };
  const show = () => { const p = usPct(v, seen); if (p >= 80) enable('잘 봤어요! 이제 문제를 풀어 봐요.'); else if (!on) box.innerHTML = `<p class="muted" role="status">${p}% 봤어요. 80%를 넘으면 온라인 학습이 열려요. (유튜브 앱에서 본 것은 세지 못해요)</p>`; };
  if (usVideoDone(a)) enable('이미 본 영상이에요. 다시 봐도 좋아요.'); else show();
  return (pos, playing) => {
    if (playing && pos != null) { const k = Math.floor(pos / 5); if (!seen.has(k)) { seen.add(k); try { localStorage.setItem(usKey(v), JSON.stringify([...seen])); } catch (e) { } show(); } }
    else if (pos == null && Date.now() - t0 > 10000) enable('영상이 열리지 않나요? 원장님께 말하고 다음으로 넘어가요.');
  };
}
/* 워크북은 종이로 풀고, 학생이나 원장님이 완료 단추만 눌러요 */
async function usBookPress(a) {
  if (!confirm('이 단원 워크북을 다 풀었나요?\n완료로 표시하면 원장님 화면에도 보여요.')) return;
  if (await usSave(a, 'book')) { toast('수고했어요! 워크북까지 마쳤어요 🎉'); unitView(a.id); }
}
/* 원장님: 학생 대신 워크북 완료를 표시하거나 취소해요 */
const usT = (sid, unitId, step) => (T.usteps || []).find(r => r.student_id === sid && r.unit_id === unitId && r.step === step);
async function usTeacherBook(a) {
  const on = usT(a.student_id, a.unit_id, 'book'), row = { student_id: a.student_id, unit_id: a.unit_id, step: 'book', done_at: new Date().toISOString() };
  if (on && !confirm('워크북 완료 표시를 취소할까요?')) return;
  const t = S.sb.from('unit_steps');
  const { error } = on ? await t.delete().eq('student_id', row.student_id).eq('unit_id', row.unit_id).eq('step', 'book') : await t.upsert([row], { onConflict: 'student_id,unit_id,step' });
  if (error) return toast(errText(error), 4000);
  T.usteps = (T.usteps || []).filter(r => r !== on); if (!on) T.usteps.push(row);
  toast(on ? '워크북 완료를 취소했어요' : '워크북 완료로 표시했어요'); stuView(a.student_id);
}
