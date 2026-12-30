/* 심쿵에듀 내신대비 단원 자료: 능률(오선영) 고1 공통영어1 2과
   우리 워크북 「고1 능률(오선영) 2과」의 단어와, 같은 주제·문법으로 새로 쓴 지문(The Garden Behind the Gym)·대화문·문제예요. 교과서 원문은 넣지 않아요.
   화면은 naesin-study.js 가 그려요. */
'use strict';
window.NS_PACKS = window.NS_PACKS || [];
NS_PACKS.push({ id: 'neung-h1-2', book: '능률(오선영)', grade: '고1', lesson: '2과', title: '충고하기·희망 표현하기 · 마음 건강 돌보기', passage: 'The Garden Behind the Gym · 체육관 뒤의 정원',
  book_parts: { 어휘: [2, 3, 4, 5], 대화문: [6, 7, 8, 9], 문법: [10, 11], 본문: [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29] }, make(E) {
const { shuf, mc, ox, ty, or, wr, vList, memo, pairs, quiz, talk, read, blank, gram, pick, fix } = E;
const W = [
['본문 어휘 ①',2,`founder|창립자, 설립자|found 설립하다
come up with|~을 떠올리다, 생각해 내다|= think up
inspire|영감을 주다|inspire + 사람 + to부정사
psychiatrist|정신과 의사|psychiatry 정신의학
severely|심하게|severe 심한
depression|우울증|depressed 우울한
be unable to|~할 수 없다|↔ be able to
afford|~을 살[할] 여유가 있다|afford + 명사 / to부정사
consider|생각하다, 고려하다|consider + 명사 / 동명사
pay for|~의 값을 내다|pay – paid – paid
transportation|교통수단, 운송|transport 운송하다
treatment|치료|receive treatment 치료를 받다
furthermore|게다가, 더욱이|= in addition
lack|부족|a lack of ~의 부족
population|인구|a population of ~명의 인구
community|지역 사회, 공동체|a sense of community 공동체 의식
accessible|이용하기 쉬운, 접근하기 쉬운|access 접근, 이용
provide|제공하다|provide A with B = provide B to A
deal with|~을 다루다, ~에 대처하다|= cope with
anxiety|불안, 염려|anxious 불안해하는
emotional|정서적인, 감정의|emotion 감정
support|지지, 지원; 지지하다|support a friend 친구를 지지하다`],
['본문 어휘 ②',3,`quality|자질; 질|good qualities 좋은 자질
counselor|상담사|counsel 상담하다
empathy|공감|feel empathy for ~에게 공감하다
engage in|~에 참여하다|= take part in
reliable|믿음직한, 신뢰할 수 있는|rely on ~에 의지하다
encourage|권하다, 격려하다|encourage + 사람 + to부정사
be made up of|~로 구성되다|= consist of
relate to|~에 공감하다|relate – related – related
struggle|어려움; 어려움을 겪다|struggle with ~로 어려움을 겪다
face-to-face|직접 만나는, 대면의|↔ online 온라인의
available|이용할 수 있는|be available to ~가 이용할 수 있다
region|지역|= area
expand|확장하다, 확대하다|↔ reduce 줄이다
seek help|도움을 구하다|seek – sought – sought
be ashamed of|~을 부끄러워하다|↔ be proud of
make a difference|변화를 가져오다|make – made – made
go through|~을 겪다|= experience
pass away|돌아가시다|= die의 완곡한 말
recovery|회복|recover 회복하다
back on track|다시 정상 궤도에 오른|track 길, 궤도
rewarding|보람 있는|reward 보상
influence|영향; 영향을 주다|have an influence on ~에 영향을 주다`],
['대화문 표현','6~9',`go for a walk|산책하러 가다|= take a walk
cause|일으키다, ~의 원인이 되다|명사로는 ‘원인’
prevent|막다, 예방하다|prevent A from -ing A가 ~하는 것을 막다
go off|(알람이) 울리다|go – went – gone
productive|생산적인|produce 생산하다
organize|정리하다|organize a desk 책상을 정리하다
gain weight|살이 찌다|↔ lose weight 살이 빠지다
skip|(끼니 등을) 거르다, 건너뛰다|skip – skipped – skipped
keep up with|~에 뒤처지지 않고 따라가다|keep – kept – kept
device|기기, 장치|a digital device 디지털 기기
relaxed|편안한, 느긋한|relax 긴장을 풀다
mood|기분|in a good mood 기분이 좋은
constant|끊임없는|constantly 끊임없이
strategy|전략|복수형 strategies
negative|부정적인|↔ positive 긍정적인
take a break|쉬다, 휴식을 취하다|break 휴식
maintain|유지하다|maintain a healthy diet 건강한 식단을 유지하다
in advance|미리|= beforehand
end up|결국 ~하게 되다|end up + 동명사
balance|균형|lose one’s balance 균형을 잃다`]
].map(([t,p,s])=>({t,p,w:s.split('\n').map(l=>{const [en,ko,n]=l.split('|');return {en,ko,n};})}));
const ALL = W.flatMap(g=>g.w);

const D = [
{t:'무거운 책가방',f:'충고하기 · 희망 표현하기',l:[
 ['Bomi','Eric, you keep touching your shoulder. Does it hurt?','에릭, 너 자꾸 어깨를 만지네. 아파?'],
 ['Eric','Yes, it’s been sore all week, and I don’t know what’s causing it.','응, 일주일 내내 아픈데 뭐가 원인인지 모르겠어.'],
 ['Bomi','Maybe it’s your backpack. It looks so heavy!','네 책가방 때문일지도 몰라. 정말 무거워 보여!'],
 ['Eric','I carry every textbook because I never check my schedule in advance.','나는 시간표를 미리 확인하지 않아서 교과서를 전부 들고 다녀.'],
 ['Bomi','I think you should organize your bag every night and take only what you need.','나는 네가 매일 밤 가방을 정리하고 필요한 것만 가져가는 게 좋겠다고 생각해.'],
 ['Eric','You’re right. I also end up skipping my stretching when I’m busy.','네 말이 맞아. 나는 바쁘면 결국 스트레칭도 거르게 돼.'],
 ['Bomi','Stretching can prevent more pain. I hope your shoulder gets better soon.','스트레칭은 더 아파지는 것을 막아 줄 수 있어. 네 어깨가 곧 나아지기를 바라.'],
 ['Eric','Thanks, Bomi. I’ll empty my bag right now!','고마워, 보미야. 지금 바로 가방을 비울게!']]},
{t:'발표를 앞두고',f:'희망 표현하기 · 충고하기',l:[
 ['Narae','Juwon, you look pale. Is something bothering you?','주원아, 얼굴이 창백해 보여. 무슨 걱정 있어?'],
 ['Juwon','My speech is tomorrow, and I can’t stop having negative thoughts.','내일이 내 발표인데, 부정적인 생각이 멈추지 않아.'],
 ['Narae','I know how you feel. I was in a terrible mood before my piano concert.','그 마음 알아. 나도 피아노 연주회 전에 기분이 아주 안 좋았어.'],
 ['Juwon','What was your strategy for staying calm?','침착함을 유지하는 너의 전략은 무엇이었어?'],
 ['Narae','I went for a walk and listened to my favorite songs. I felt much more relaxed.','산책하러 가서 좋아하는 노래를 들었어. 마음이 훨씬 편안해졌어.'],
 ['Juwon','But I still have so much to practice.','하지만 나는 아직 연습할 게 너무 많아.'],
 ['Narae','I think you should take a break first. It’s hard to focus when you’re tired.','나는 네가 먼저 쉬는 게 좋겠다고 생각해. 피곤하면 집중하기 어려워.'],
 ['Juwon','Okay, I’ll get some fresh air. I hope I don’t forget my lines!','알았어, 바람 좀 쐴게. 할 말을 잊어버리지 않으면 좋겠다!']]}];

const S = [
['During her first semester of high school, Jiwon suffered from anxiety and could hardly sleep at night.','고등학교 첫 학기 동안 지원이는 불안에 시달렸고 밤에 거의 잠을 잘 수 없었다.','suffer from ~에 시달리다 / hardly 거의 ~ 않다 (hard ‘열심히’와 구별한다)'],
['It was difficult for her to talk about her feelings, so she told everyone that she was fine.','그녀가 자기 감정을 이야기하는 것은 어려워서, 그녀는 모두에게 괜찮다고 말했다.','It은 가주어, to talk 이하가 진주어 / for her: 이야기하는 사람을 밝히는 말',2],
['One morning, she suddenly felt dizzy in class, so her teacher took her to the school nurse.','어느 날 아침 그녀는 수업 중에 갑자기 어지러움을 느꼈고, 선생님은 그녀를 보건 선생님께 데려갔다.','feel + 형용사 ~하게 느끼다 / take – took – taken'],
['Instead of giving her medicine, the nurse, Ms. Seo, handed her a weak tomato plant in a small pot.','보건 교사인 서 선생님은 약을 주는 대신, 작은 화분에 심긴 약한 토마토 모종을 그녀에게 건네주었다.','instead of + 동명사 ~하는 대신 / hand + 사람 + 사물 ~에게 …을 건네주다'],
['“Everyone needs someone to lean on,” she said, “and this plant needs someone to look after it.”','“누구에게나 기댈 누군가가 필요하단다.”라고 그녀가 말했다. “그리고 이 식물에게는 돌봐 줄 누군가가 필요해.”','to lean on과 to look after it이 각각 앞의 someone을 꾸민다 / lean on someone이므로 on을 빠뜨리지 않는다',1],
['Behind the gym, there were a few empty flower beds that nobody had used for years, so Jiwon planted it there.','체육관 뒤에는 몇 년 동안 아무도 쓰지 않은 빈 화단이 몇 개 있어서, 지원이는 그것을 거기에 심었다.','it은 앞 문장의 this plant / a few + 복수 명사 / that nobody had used: 목적격 관계대명사절, 과거완료'],
['At first, it was not easy to find time to water the plant every day.','처음에는 식물에 날마다 물을 줄 시간을 내는 것이 쉽지 않았다.','핵심문법 두 가지가 모두 들어 있는 문장 / it ~ to find: 가주어와 진주어 / time to water: 물을 줄 시간',3],
['However, Jiwon soon discovered that the garden was the only place where she could breathe deeply.','그러나 지원이는 곧 그 정원이 자기가 깊이 숨 쉴 수 있는 유일한 곳이라는 것을 알게 되었다.','the only place where + 주어 + 동사: 관계부사 where 뒤에는 완전한 문장이 온다'],
['A few weeks later, she met Dohyun, a quiet classmate who was also looking for a way to deal with stress.','몇 주 뒤, 그녀는 역시 스트레스에 대처할 방법을 찾고 있던 조용한 반 친구 도현이를 만났다.','to deal with stress가 a way를 꾸민다 / Dohyun = a quiet classmate (동격)',1],
['It was comforting to work side by side with a friend who never asked too many questions.','질문을 너무 많이 하지 않는 친구와 나란히 일하는 것은 위로가 되었다.','It은 가주어, to work 이하가 진주어 / comforting 위로가 되는 / side by side 나란히',2],
['While they were pulling weeds, Jiwon finally found the courage to say that she had been struggling.','잡초를 뽑는 동안, 지원이는 마침내 자기가 힘들어하고 있었다고 말할 용기를 냈다.','to say 이하가 the courage를 꾸민다 / had been -ing: 과거의 그때까지 계속되던 일',1],
['Dohyun listened without interrupting, and then he admitted that he, too, had fears to overcome.','도현이는 말을 끊지 않고 들어 주었고, 그러고 나서 자기에게도 극복할 두려움이 있다고 털어놓았다.','to overcome이 fears를 꾸민다 / without + 동명사 ~하지 않고 / admit 털어놓다, 인정하다',1],
['From that day on, they encouraged each other to sleep well, eat properly, and visit the counselor regularly.','그날부터 그들은 잘 자고, 제대로 먹고, 정기적으로 상담 선생님을 찾아가도록 서로 격려했다.','encourage + 목적어 + to부정사 / to sleep ~, eat ~, and visit ~ 병렬'],
['By early summer, the tomato plant had grown taller than Jiwon and was covered with bright red fruit.','초여름 무렵 토마토 식물은 지원이보다 더 크게 자랐고 새빨간 열매로 덮여 있었다.','had grown 과거완료 / be covered with ~로 덮여 있다'],
['It was rewarding for them to share the tomatoes with classmates who looked tired before the exams.','시험을 앞두고 지쳐 보이는 반 친구들과 토마토를 나누는 것은 그들에게 보람 있는 일이었다.','It은 가주어, to share 이하가 진주어 / for them: 나누는 사람 / look + 형용사 ~해 보이다',2],
['Ms. Seo was so impressed that she asked the principal for permission to open the garden to everyone.','서 선생님은 매우 감동해서 교장 선생님께 정원을 모두에게 개방할 허락을 구했다.','to open 이하가 permission을 꾸민다 / so + 형용사 + that ~ 매우 …해서 ~하다',1],
['Jiwon still feels anxious sometimes, but she has learned that it is okay to slow down and ask for help.','지원이는 아직도 가끔 불안함을 느끼지만, 속도를 늦추고 도움을 청해도 괜찮다는 것을 배웠다.','it은 가주어, to slow down and (to) ask가 진주어 / has learned 현재완료',2]];

const word=en=>ALL.find(w=>w.en===en);
/* 첫 글자나 글자 수 힌트에 맞는 다른 낱말도 정답으로 받아요 */
const SAME={founder:['creator'],severely:['seriously','terribly'],consider:['contemplate'],transportation:['transport'],treatment:['therapy','healing'],furthermore:['in addition','moreover'],lack:['shortage'],accessible:['approachable'],'deal with':['cope with'],anxiety:['concern'],counselor:['counsellor','consultant'],encourage:['recommend'],support:['backing'],struggle:['hardship'],'seek help':['find help'],reliable:['dependable','trustworthy','credible'],'be made up of':['be composed of','consist of'],available:['accessible'],region:['area'],expand:['extend','enlarge'],influence:['impact'],'engage in':['take part in','participate in'],'go for a walk':['take a walk'],cause:['trigger'],prevent:['stop','block'],organize:['organise','arrange','tidy','sort'],skip:['miss'],device:['gadget'],relaxed:['comfortable','restful','at ease'],mood:['feeling'],constant:['continuous','continual','ceaseless','endless','nonstop'],strategy:['tactic'],'take a break':['take a rest','have a break','have a rest'],maintain:['preserve'],'in advance':['beforehand','ahead of time']};
const more=(q,w)=>({...q,a:[].concat(q.a,SAME[w.en]||[])}), wk=w=>more(wr(w.ko,w.en),w);
/* 말 조각을 이어 인정하는 답을 모두 만들어요 */
const all=(...p)=>p.reduce((r,b)=>r.flatMap(x=>b.map(y=>(x+' '+y).trim())),['']);
const IT=['It is','It’s'], THINK=['I think you should','I think that you should'];
const Qs = {
 write:()=>'founder|come up with|inspire|afford|treatment|lack|community|provide|anxiety|emotional|support|counselor|empathy|reliable|encourage|available|recovery|influence|prevent|strategy|negative'.split('|').map(e=>wk(word(e))),
 fill:()=>{const g=(L,box)=>L.map(([q,a])=>mc(q,a,shuf(box.filter(b=>b!==a)).slice(0,3),'','빈칸에 알맞은 낱말은?'));
  return g([['Sora always keeps her promises. She is the most ____ person I know.','reliable'],['The show is sold out. There are no more tickets ____.','available'],['The ____ noise from the street never stopped, so I couldn’t sleep at all.','constant'],['I had a ____ morning. I finished all my homework before lunch.','productive'],['The opposite of a “positive” answer is a ____ one.','negative']],['reliable','available','constant','productive','negative'])
  .concat(g([['The plants died because of a ____ of water.','lack'],['Seoul has a ____ of more than nine million people.','population'],['Our coach explained a new ____, or a clear plan, for beating the strongest team.','strategy'],['It is hard to stand on one foot because you can easily lose your ____.','balance'],['You wear this small ____ on your wrist, and it counts your steps.','device'],['Everyone in our ____ helped clean up the town after the storm.','community']],['lack','population','strategy','balance','device','community']),
  g([['to give people something that they need','provide'],['to think about something carefully before you decide','consider'],['to say things that give someone hope and confidence','encourage'],['to have enough money to buy something','afford'],['to keep something bad from happening','prevent'],['to put things in order so that they are easy to find','organize'],['to keep something at the same level or in the same condition','maintain'],['to not have or do something that you usually have or do','skip']],['provide','consider','encourage','afford','prevent','organize','maintain','skip']).map(q=>({...q,sub:'영어 풀이에 맞는 낱말은?'})));},
 vtest:()=>{const L=shuf(ALL).slice(0,20);return L.map((w,i)=>i%2?wk(w):mc(w.en,w.ko,shuf(ALL.filter(x=>x.ko!==w.ko&&![w.en,x.en].every(e=>e==='available'||e==='accessible'))).slice(0,3).map(x=>x.ko),w.n,'알맞은 뜻은?'));},
 dexp:()=>[
  mc('친구에게 가방을 정리하는 게 좋겠다고 충고할 때','I think you should organize your bag.',['I think you organized your bag well.','I hope you like your new bag.','I heard you lost your bag.'],'I think you should + 동사원형 나는 네가 ~하는 게 좋겠다고 생각해.','알맞은 말은?'),
  mc('친구의 어깨가 나아지기를 바랄 때','I hope your shoulder gets better.',['I think your shoulder looks strong.','I heard your shoulder was hurt.','I know why your shoulder hurts.'],'I hope (that) + 주어 + 동사 나는 ~하기를 바란다.','알맞은 말은?'),
  mc('I think you should take a break. 와 뜻이 가장 가까운 것은?','Why don’t you take a break?',['When did you take a break?','Do you often take a break?','Why did you take a break?'],'Why don’t you ~? / You’d better ~. 도 충고할 때 써요.','바꿔 쓸 수 있는 말은?'),
  mc('네가 오늘 밤 푹 자기를 바라.\nI hope ____ well tonight.','you sleep',['you sleeping','your sleep','to you sleep'],'I hope 뒤에는 주어 + 동사가 와요.','알맞은 말은?')],
 dfill:()=>[
  ty('It’s been sore all week, and I don’t know what’s ____ it.',['causing','behind','triggering'],'cause ~의 원인이 되다','일주일 내내 아픈데 뭐가 원인인지 모르겠어.','c _'),
  ty('I carry every textbook because I never check my schedule in ____.','advance','in advance 미리','나는 시간표를 미리 확인하지 않아서 교과서를 전부 들고 다녀.','a _'),
  ty('I think you should ____ your bag every night.',['organize','organise','arrange','tidy','tidy up','sort','clean out'],'I think you should + 동사원형 / organize 정리하다','나는 네가 매일 밤 가방을 정리하는 게 좋겠다고 생각해.','o _'),
  ty('Stretching can ____ more pain.',['prevent','stop','block'],'prevent 막다, 예방하다','스트레칭은 더 아파지는 것을 막아 줄 수 있어.','p _'),
  ty('I ____ your shoulder gets better soon.','hope','I hope + 주어 + 동사 나는 ~하기를 바란다','네 어깨가 곧 나아지기를 바라.','h _'),
  ty('My speech is tomorrow, and I can’t stop having ____ thoughts.','negative','negative 부정적인','내일이 내 발표인데, 부정적인 생각이 멈추지 않아.','n _'),
  ty('I went for a walk, and I felt much more ____.',['relaxed','comfortable','at ease'],'relaxed 편안한','산책하러 갔더니 마음이 훨씬 편안해졌어.','r _'),
  ty('You look tired. Take a ____ first.',['break','rest'],'take a break 쉬다','피곤해 보여. 먼저 좀 쉬어.','b _')],
 dorder:()=>D.map(d=>({k:'or',col:1,q:d.t,sub:'대화가 자연스럽게 이어지도록 순서대로 눌러요',a:d.l.map(x=>x[0]+': '+x[1]).join('\n'),t:d.l.map(x=>x[0]+': '+x[1]),n:''})),
 dtest:()=>[
  mc('A: I’ve been studying for five hours, and I can’t focus anymore.\nB: ____','I think you should get some rest.',['I hope you enjoyed your trip.','I think you should study all night.','You were right about the movie.'],'지친 친구에게 알맞은 충고를 해요.','알맞은 대답은?'),
  mc('A: My brother broke his leg last weekend.\nB: ____','I’m sorry to hear that. I hope he recovers quickly.',['That’s great! I hope he wins the race.','I think he should run faster.','I’m glad you had a good weekend.'],'안타까운 소식에는 나아지기를 바라는 말을 해요.','알맞은 대답은?'),
  mc('A: I have trouble sleeping these days.\nB: ____','Why don’t you stop drinking coffee at night?',['I slept on the bus this morning.','I hope the coffee tastes good.','You should wake me up later.'],'Why don’t you ~? 도 충고할 때 쓰는 말이에요.','알맞은 대답은?'),
  mc('A: ____\nB: Good idea. I’ll do that before I go to bed.','I think you should pack your bag tonight.',['I hope it doesn’t rain tomorrow.','What did you buy for your trip?','Did you sleep well last night?'],'Good idea.로 받을 수 있는 충고가 와야 해요.','알맞은 말은?'),
  mc('에릭이 바쁠 때 거르게 된다고 한 것은?','스트레칭',['아침 식사','학교 숙제','동아리 모임'],'I also end up skipping my stretching when I’m busy.','대화 「무거운 책가방」'),
  mc('에릭이 교과서를 전부 들고 다니는 까닭은?','시간표를 미리 확인하지 않아서',['사물함이 고장 나서','친구에게 빌려주려고','집에서 모두 복습하려고'],'I never check my schedule in advance.','대화 「무거운 책가방」'),
  mc('나래가 연주회 전에 한 일은?','산책하며 노래를 들었다',['밤새 피아노를 쳤다','친구와 영화를 보았다','따뜻한 차를 마셨다'],'I went for a walk and listened to my favorite songs.','대화 「발표를 앞두고」'),
  mc('주원이가 마지막에 바란 것은?','할 말을 잊어버리지 않는 것',['발표가 미뤄지는 것','나래가 대신 발표하는 것','피아노를 잘 치는 것'],'I hope I don’t forget my lines!','대화 「발표를 앞두고」'),
  mc('두 대화에 모두 나오는 말은?','I think you should ~.',['You’re right.','What was your strategy?','Does it hurt?'],'보미와 나래가 모두 친구에게 충고해요.','두 대화를 떠올려 보세요'),
  mc('I think you should ____ a warm hat today.','wear',['wearing','to wear','wore'],'should 뒤에는 동사원형이 와요.','알맞은 말은?')],
 flow:()=>[
  mc('글의 앞부분에서 지원이가 겪은 어려움은?','불안해서 밤에 거의 못 잤다',['친한 친구와 크게 다투었다','시험을 보지 못했다','먼 학교로 전학을 갔다'],'suffered from anxiety and could hardly sleep at night','글의 흐름 ①'),
  mc('지원이가 체육관 뒤에서 도현이와 함께 한 일은?','잡초를 뽑았다',['운동 경기를 했다','시험공부를 했다','벽에 그림을 그렸다'],'While they were pulling weeds','글의 흐름 ②'),
  mc('지원이의 마음은 어떻게 바뀌었나요?','불안함 → 보람 있음',['기대됨 → 실망함','자랑스러움 → 부끄러움','지루함 → 화남'],'suffered from anxiety → It was rewarding','글의 흐름 ③'),
  mc('이 글의 주제로 가장 알맞은 것은?','식물을 함께 돌보며 마음을 회복한 과정',['토마토를 빨리 키우는 방법','약을 안전하게 먹는 방법','체육관을 새로 짓는 까닭'],'식물을 돌보면서 친구를 만나고 마음이 나아지는 이야기예요.','글 전체 보기'),
  mc('이 글의 교훈과 가장 가까운 말은?','힘든 마음은 나누어도 괜찮다',['힘든 일은 혼자 참아야 한다','남의 일에 끼어들면 안 된다','쉬는 시간에도 공부해야 한다'],'두 사람은 힘든 마음을 서로 이야기한 뒤에 조금씩 나아졌어요.','글 전체 보기'),
  ty('At first, Jiwon told everyone that she was ____.','fine','she told everyone that she was fine','한 문단으로 요약하기','f _'),
  ty('The school nurse gave her a weak tomato ____.',['plant','seedling'],'a weak tomato plant in a small pot','한 문단으로 요약하기','p _'),
  ty('Jiwon and Dohyun took ____ of the garden together.',['care','charge'],'take care of ~을 돌보다','한 문단으로 요약하기','c _'),
  ty('In the end, she learned that she could ask others for ____.','help','ask for help 도움을 청하다','한 문단으로 요약하기','h _')],
 chunk:()=>[['It was difficult for her / to talk about her feelings, / so she told everyone / that she was fine.','그녀에게는 어려웠다/자기 감정을 이야기하는 것이/그래서 그녀는 모두에게 말했다/자기는 괜찮다고'],['Instead of giving her medicine, / the nurse, Ms. Seo, handed her / a weak tomato plant / in a small pot.','그녀에게 약을 주는 대신/보건 교사인 서 선생님은 그녀에게 건네주었다/약한 토마토 모종을/작은 화분에 심긴'],['At first, / it was not easy / to find time / to water the plant / every day.','처음에는/쉽지 않았다/시간을 내는 것이/식물에 물을 줄/날마다'],['A few weeks later, / she met Dohyun, / a quiet classmate / who was also looking for a way / to deal with stress.','몇 주 뒤/그녀는 도현이를 만났다/조용한 반 친구인/역시 방법을 찾고 있던/스트레스에 대처할'],['It was rewarding / for them to share the tomatoes / with classmates / who looked tired / before the exams.','보람 있었다/그들이 토마토를 나누는 것은/반 친구들과/지쳐 보이는/시험을 앞두고'],['Jiwon still feels anxious sometimes, / but she has learned / that it is okay / to slow down / and ask for help.','지원이는 아직도 가끔 불안함을 느낀다/하지만 그녀는 배웠다/괜찮다는 것을/속도를 늦추고/도움을 청해도']].map(([q,a])=>({k:'or',q,a:a.split('/').join(' '),t:a.split('/'),n:a.split('/').join(' / '),sub:'영어 순서대로 우리말을 눌러요'})),
 check:()=>[ox('지원이는 처음부터 모두에게 자기가 힘들다고 말했다.','✕','she told everyone that she was fine'),ox('지원이는 수업 중에 갑자기 어지러움을 느꼈다.','○','she suddenly felt dizzy in class'),ox('서 선생님은 지원이에게 약을 주었다.','✕','Instead of giving her medicine'),ox('체육관 뒤의 화단은 지원이가 모종을 심기 전 몇 년 동안 쓰이지 않았다.','○','nobody had used for years'),ox('지원이는 처음부터 식물에 물 줄 시간을 쉽게 냈다.','✕','it was not easy to find time to water the plant'),ox('도현이는 질문을 아주 많이 하는 친구였다.','✕','a friend who never asked too many questions'),ox('토마토 식물은 지원이보다 더 크게 자랐다.','○','had grown taller than Jiwon'),ox('지원이는 도움을 청해도 괜찮다는 것을 배웠다.','○','it is okay to slow down and ask for help'),
  mc('this plant needs someone to look after it 에서 it은?','the tomato plant',['the medicine','the gym','the school'],'같은 문장의 this plant, 곧 토마토 모종','가리키는 말 찾기'),
  mc('While they were pulling weeds 에서 they는?','Jiwon and Dohyun',['Jiwon and Ms. Seo','the teachers','all the classmates'],'함께 정원에서 일하던 두 사람','가리키는 말 찾기'),
  mc('From that day on 에서 that day는?','두 사람이 서로 속마음을 털어놓은 날',['지원이가 서 선생님을 만난 날','시험이 모두 끝난 날','정원이 모두에게 개방된 날'],'바로 앞 두 문장에서 두 사람이 힘든 마음을 이야기했어요.','가리키는 말 찾기'),
  mc('she asked the principal for permission 에서 she는?','Ms. Seo',['Jiwon','the principal','Jiwon’s classmate'],'같은 문장 앞쪽의 Ms. Seo','가리키는 말 찾기'),
  mc('It was difficult for her to talk about her feelings 에서 It이 대신하는 진짜 주어는?','to talk about her feelings',['her first semester','the school nurse','to sleep at night'],'It은 가주어, to부정사가 진짜 주어예요.','진짜 주어 찾기')],
 pwrite:()=>[
  ty('What did Ms. Seo give Jiwon instead of medicine?',(()=>{const t=['a weak tomato plant','a tomato plant','a weak plant','a plant','a small tomato plant'].flatMap(x=>[x,x+' in a small pot',x+' in a pot']);return [...all(['She','Ms. Seo','The nurse','The school nurse'],['gave','handed'],['her','Jiwon'],t,['','instead of medicine']),...all(['She','Ms. Seo','The nurse','The school nurse'],['gave','handed'],t,['to her','to Jiwon'],['','instead of medicine']),...t];})(),'A tomato plant.처럼 짧게 답해도 정답이에요.','질문에 영어로 답하세요'),
  or('그녀는 함께 여행할 누군가를 찾고 있다.','She is looking for someone to travel with.',['She','is looking for','someone','to travel','with'],'travel with someone이므로 with를 끝에 써요.'),
  ty('What did Jiwon and Dohyun do with the tomatoes?',(()=>{const t=all(['classmates','their classmates','the classmates','friends','their friends','tired classmates','their tired classmates','the tired classmates'],['','who looked tired','who were tired'],['','before the exams']),s=['They','Jiwon and Dohyun',''],o=['them','the tomatoes'];return [...all(s,['shared'],o,['with'],t),...all(s,['gave'],o,['to'],t),...all(s,['gave'],t,['the tomatoes'])];})(),'share 나누다 / shared + 나눈 것 + with + 사람','질문에 영어로 답하세요'),
  ty('그 문제를 푸는 것은 쉽지 않았다. (it, easy, solve, the problem)',['It was not easy to solve the problem.','It wasn’t easy to solve the problem.'],'It은 가주어, to solve the problem이 진주어','우리말에 맞게 쓰세요')],
 key:()=>[[6,'it',3],[4,['to lean','to rely','to depend','to count'],0],[8,['to deal','to cope'],0],[10,['to say','to admit','to confess'],0],[15,'to open',0],[1,['to talk','to speak'],1],[9,'to work',1],[14,'for them',2]].map(([i,x,k])=>{const a=[].concat(x)[0],b=a.split(' ');return ty(S[i][0].replace(a,b.map(()=>'____').join(' ')),x,['명사 + to부정사 ~할 …','가주어 It ~ 진주어 to부정사','to부정사를 하는 사람은 for + 목적격으로 밝혀요','진짜 주어 to find 이하를 대신하는 가주어'][k],S[i][1],b.map(y=>y[0]+' _').join('  '));}),
 gwrite:()=>[
  ty('To keep a diary in English is hard. → It으로 시작',all(IT,['hard to keep a diary in English.']),'가주어 It + to부정사','뜻이 같도록 바꿔 쓰세요'),
  ty('I have some letters. I must write them today. → I have some letters to로 시작','I have some letters to write today.','to write가 letters를 꾸며요. 뒤에 them을 또 쓰지 않아요.','뜻이 같도록 바꿔 쓰세요'),
  ty('나는 가지고 쓸 펜이 없다. (have, a pen, write)',['I don’t have a pen to write with.','I have no pen to write with.','I don’t have any pen to write with.','I don’t have any pens to write with.','I have no pens to write with.'],'write with a pen이므로 with를 끝에 써요.','to부정사를 써서 쓰세요'),
  ty('어르신들이 이 앱을 쓰는 것은 쉽다. (easy, elderly people, use, this app)',all(IT,['easy for elderly people to use this app.']),'to use를 하는 사람은 for elderly people로 밝혀요.','가주어 It으로 시작해 쓰세요')]
};
const CORE='come up with,inspire,consider,pay for,treatment,lack,community,provide,anxiety,support,quality,counselor,encourage,struggle,available,seek help,be ashamed of,make a difference,recovery,influence,go for a walk,cause,prevent,organize,skip,relaxed,mood,negative,take a break,balance'.split(',');
const core=()=>ALL.filter(w=>CORE.includes(w.en));
const groups=()=>E.lv()!=='lo'?W:W.map(g=>({...g,w:g.w.filter(w=>CORE.includes(w.en))}));
const say3=(w)=>({...mc(w.en,w.ko,shuf(core().filter(x=>x.ko!==w.ko)).slice(0,2).map(x=>x.ko),w.n,'알맞은 뜻은?'),en:w.en});
const len=e=>e.replace(/[A-Za-z]/g,'_ ').trim();
const wl=w=>more(ty(w.ko,w.en,w.n,'영어로 써요','글자 수  '+len(w.en)),w);
const dl=()=>D.flatMap(d=>d.l).map(x=>[x[1],x[2]]);
const mean=(L,i,k,no=[])=>({...mc(L[i][0],L[i][1],shuf(L.filter((p,j)=>p[1]!==L[i][1]&&!no.includes(j))).slice(0,2).map(p=>p[1]),'',k),en:L[i][0]});
const noh=q=>({...q,h:''});
/* 우리말 뜻만 보고 쓸 때 문장에 넣어도 맞는 말 */
const ALSO={reliable:['trustworthy','dependable'],constant:['continuous','continual','nonstop','endless','ceaseless','incessant','unceasing','persistent'],productive:['fruitful'],provide:['furnish'],lack:['shortage','scarcity'],strategy:['tactic'],device:['gadget'],community:['neighborhood'],organize:['organise'],skip:['miss'],maintain:['preserve']};
Object.assign(Qs,{
 lmean:()=>shuf(core()).map((w,i)=>i<15?say3(w):mc(w.ko,w.en,shuf(core().filter(x=>x.ko!==w.ko)).slice(0,2).map(x=>x.en),w.n,'알맞은 영어는?')),
 ltest:()=>shuf(core()).slice(0,15).map(say3),
 ldmean:()=>[0,1,3,4,8,9,10,14].map(i=>mean(dl(),i,'무슨 뜻일까요?')),
 ldcheck:()=>[
  mc('“It’s been sore all week.”\n에릭의 어깨는 얼마 동안 아팠나요?','일주일 내내',['하루','한 달'],'all week 일주일 내내','대화 「무거운 책가방」'),
  mc('“Take only what you need.”\n보미는 무엇을 가져가라고 하나요?','필요한 것만',['교과서 전부','새 가방'],'what you need 네가 필요한 것','대화 「무거운 책가방」'),
  mc('“I end up skipping my stretching when I’m busy.”\n에릭은 바쁘면 어떻게 하나요?','스트레칭을 거른다',['스트레칭을 더 한다','점심을 거른다'],'skip 거르다','대화 「무거운 책가방」'),
  mc('“I was in a terrible mood before my piano concert.”\n나래는 연주회 전에 어땠나요?','기분이 아주 안 좋았다',['아주 신이 났다','배가 고팠다'],'in a terrible mood 기분이 아주 안 좋은','대화 「발표를 앞두고」'),
  mc('“I still have so much to practice.”\n주원이는 무엇이 많다고 하나요?','연습할 것',['버릴 것','먹을 것'],'much to practice 연습할 많은 것','대화 「발표를 앞두고」'),
  mc('“It’s hard to focus when you’re tired.”\n나래가 하고 싶은 말은?','피곤하면 집중하기 어렵다',['집중하면 피곤하지 않다','피곤해도 계속해야 한다'],'focus 집중하다','대화 「발표를 앞두고」')],
 ldtest:()=>[2,7,11,13].map(i=>mean(dl(),i,'무슨 뜻일까요?',[0,1,3,4,5,6,9,10,12,14])).concat([
  mc('어깨가 아픈 사람은?','에릭',['보미','나래'],'it’s been sore all week','누구일까요?'),
  mc('내일 발표를 하는 사람은?','주원',['나래','보미'],'My speech is tomorrow','누구일까요?'),
  mc('보미가 에릭에게 매일 밤 하라고 한 것은?','가방 정리하기',['교과서 읽기','일기 쓰기'],'organize your bag every night','내용 알기'),
  mc('나래가 마음이 편안해지려고 한 일은?','산책하기',['낮잠 자기','요리하기'],'I went for a walk','내용 알기')]),
 lflow:()=>[
  mc('지원이는 자기가 어떻다고 모두에게 말했나요?','괜찮다고 했다',['잠을 못 잔다고 했다','도와 달라고 했다'],'she told everyone that she was fine','글의 흐름'),
  mc('서 선생님은 지원이에게 무엇을 건네주었나요?','토마토 모종',['약','책'],'handed her a weak tomato plant','글의 흐름'),
  mc('지원이에게 정원은 어떤 곳이었나요?','깊이 숨 쉴 수 있는 곳',['시끄럽고 붐비는 곳','시험공부를 하는 곳'],'the only place where she could breathe deeply','글의 흐름'),
  mc('두 사람은 토마토를 어떻게 했나요?','지친 반 친구들과 나누었다',['가게에 팔았다','모두 버렸다'],'share the tomatoes with classmates who looked tired','글의 흐름'),
  mc('지원이는 무엇을 배웠나요?','천천히 가도 괜찮다는 것',['늘 혼자 해내야 한다는 것','힘든 마음은 숨겨야 한다는 것'],'it is okay to slow down','글의 흐름')],
 lsent:()=>[0,1,3,6,7,10,14,16].map(i=>mean(S,i,'무슨 뜻일까요?')),
 lcheck:()=>Qs.check().slice(0,8),
 lphr:()=>[['someone to lean on','기댈 누군가',['나에게 기댄 누군가','누군가에게 기댄 나'],'to lean on ‘기댈’이 뒤에서 someone을 꾸며요.'],['time to water the plant','식물에 물을 줄 시간',['식물에 물을 준 사람','물을 많이 먹는 식물'],'to water ‘물을 줄’이 time을 꾸며요.'],['a way to deal with stress','스트레스에 대처할 방법',['스트레스를 받은 까닭','스트레스를 준 사람'],'to deal with ‘대처할’이 a way를 꾸며요.'],['fears to overcome','극복할 두려움',['두려움을 극복한 사람','극복하기 싫은 마음'],'to overcome ‘극복할’이 fears를 꾸며요.'],['It is okay to ask for help.','도움을 청하는 것은 괜찮다.',['그것은 도움을 청하고 있다.','도움을 청하면 안 된다.'],'이 문장의 It은 뜻이 없어요. ‘그것’이라고 하지 않아요.'],['It was not easy to find time.','시간을 내는 것은 쉽지 않았다.',['그것은 시간을 찾지 못했다.','시간을 내는 것은 쉬웠다.'],'to find time ‘시간을 내는 것’이 진짜 주어예요.'],['It was difficult for her to sleep.','그녀가 자는 것은 어려웠다.',['그것은 그녀 대신 잤다.','그녀는 쉽게 잠들었다.'],'여기서 for her는 ‘그녀가’라는 뜻이에요.'],['It was rewarding for them to share.','그들이 나누는 것은 보람 있었다.',['그것은 그들에게 나누어졌다.','그들은 나누고 싶지 않았다.'],'여기서 for them은 ‘그들이’라는 뜻이에요.']].map(([q,a,w,n])=>mc(q,a,w,n,'무슨 뜻일까요?')),
 lorder:()=>[['기댈 누군가',['someone','to lean','on'],'꾸밈을 받는 someone이 먼저 와요.'],['나는 할 일이 많다.',['I','have many','things','to do'],'things 뒤에 to do ‘할’이 와요.'],['그는 쉴 시간이 필요하다.',['He','needs','time','to rest'],'time 뒤에 to rest ‘쉴’이 와요.'],['도움을 청하는 것은 괜찮다.',['It is','okay','to ask','for help'],'It is + 어떠하다 + to ~'],['일찍 일어나는 것은 어렵다.',['It is','hard','to get up','early'],'It is + 어떠하다 + to ~'],['그녀가 수영하는 것은 쉽다.',['It is','easy','for her','to swim'],'누가 하는지는 to 앞에 for로 밝혀요.']].map(([q,t,n])=>or(q,t.join(' '),t,n)),
 lright:()=>[
  mc('그녀는 그 문제를 풀 방법을 찾았다.\nShe found a way ____ the problem.','to solve',['solved'],'‘풀 방법’은 a way 뒤에 to + 동사의 원래 모양을 써요.','알맞은 말은?'),
  mc('우리는 마실 물이 필요하다.\nWe need water ____.','to drink',['drink'],'‘마실 물’은 water 뒤에 to drink를 써요.','알맞은 말은?'),
  mc('나는 위에 글씨를 쓸 종이가 필요하다.\nI need some paper to ____.','write on',['write'],'write on paper(종이 위에 쓰다)이므로 on을 남겨요.','알맞은 말은?'),
  mc('매일 웃는 것은 좋다.\n____ is good to laugh every day.','It',['That'],'진짜 주어 to laugh를 대신하는 말은 It이에요.','알맞은 말은?'),
  mc('약속을 지키는 것은 중요하다.\nIt is important ____ promises.','to keep',['keep'],'It is ~ 뒤의 진짜 주어는 to + 동사의 원래 모양이에요.','알맞은 말은?'),
  mc('그가 그 상자를 옮기는 것은 쉬웠다.\nIt was easy ____ him to move the box.','for',['of'],'easy는 사람의 성격을 말하는 낱말이 아니라서 for를 써요.','알맞은 말은?')],
 hform:()=>[['anxious 불안해하는 → 불안 (명사)','anxiety'],['rely 의지하다 → 믿음직한 (형용사)','reliable'],['recover 회복하다 → 회복 (명사)','recovery'],['treat 치료하다 → 치료 (명사)','treatment'],['emotion 감정 → 정서적인 (형용사)','emotional'],['severe 심한 → 심하게 (부사)','severely']].map(([q,a])=>ty(q,a,'','형태를 바꿔 써요')),
 hword:()=>shuf(ALL).slice(0,40).map(wl),
 htest:()=>shuf(ALL).slice(0,30).map(wl),
 hfill:()=>Qs.fill().map((q,i)=>{const w=word(q.a),a=[q.a].concat(ALSO[q.a]||[]);return i<11?ty(q.q,a,w.n,'우리말 뜻: '+w.ko):ty(q.q,a,w.ko,'영어 풀이에 맞는 낱말을 써요','글자 수  '+len(q.a));}),
 hdfill:()=>Qs.dfill().map(noh),
 hdwrite:()=>[['나는 네가 먼저 쉬는 게 좋겠다고 생각해. (think, should, take a break, first)',[...all(THINK,['take a break first.','first take a break.']),'First, I think you should take a break.']],['네 어깨가 곧 나아지기를 바라. (hope, shoulder, get better, soon)',all(['I hope','I hope that'],['your shoulder gets better soon.','your shoulder will get better soon.','your shoulder’ll get better soon.','your shoulder soon gets better.','your shoulder will soon get better.','your shoulder is going to get better soon.','your shoulder’s going to get better soon.'])],['나는 시간표를 절대 미리 확인하지 않아. (never, check, my schedule, in advance)','I never check my schedule in advance.'],['네가 피곤할 때는 집중하기 어려워. (it, hard, focus, tired)',[...all(IT,['hard to focus when','hard for you to focus when'],['you are tired.','you’re tired.','you feel tired.','you get tired.','tired.']),...all(['When you are tired,','When you’re tired,','When you feel tired,','When you get tired,','When tired,'],['it is','it’s'],['hard to focus.','hard for you to focus.'])]],['침착함을 유지하는 너의 전략은 무엇이었어? (strategy, for, stay calm)','What was your strategy for staying calm?'],['나는 네가 매일 밤 가방을 정리하는 게 좋겠다고 생각해. (think, should, organize, every night)',all(THINK,['organize your bag every night.','organise your bag every night.'])]].map(([q,a])=>ty(q,a,'','괄호 안의 말을 쓰되 필요하면 형태를 바꿔요')),
 hpwrite:()=>Qs.pwrite().concat([
  ty('At first, it was hard for Jiwon to ____ about her worries. However, ____ care of a plant with a friend helped her recover. (take, talk)',['talk taking','talk, and taking'],'진주어 to talk / 주어 자리의 동명사 taking','요약문 빈칸 두 개에 들어갈 말을 차례로 쓰세요 (괄호 안의 말을 알맞은 형태로, 두 낱말)'),
  ty('What did Ms. Seo want to do with the garden?',[...all(['She wanted to open','Ms. Seo wanted to open','To open','Open','She asked the principal for permission to open','Ms. Seo asked the principal for permission to open'],['it','the garden'],['to everyone.','for everyone.','to all.','to every student.','to all students.','to all the students.']),...all(['She wanted to','Ms. Seo wanted to','To',''],['share it with everyone.','share the garden with everyone.','make it open to everyone.','make the garden open to everyone.'])],'permission to open the garden to everyone','질문에 영어로 답하세요'),
  ty('그녀가 자기 감정을 표현하는 것은 어려웠다. (it, difficult, express, feelings)','It was difficult for her to express her feelings.','It + was difficult + for her + to express','가주어 It을 써서 아홉 낱말로 쓰세요'),
  ty('It was brave for her tell the truth.','It was brave of her to tell the truth.','brave는 사람의 성격을 말하는 형용사이므로 for → of, 진주어이므로 tell → to tell','틀린 곳 두 군데를 고쳐 문장 전체를 다시 쓰세요')]),
 hkey:()=>Qs.key().map(noh),
 hgram:()=>[
  mc('어법상 틀린 문장은?','He is looking for a spoon to eat.',['We have a long way to go.','It takes courage to admit mistakes.','She was the first student to arrive.'],'eat with a spoon이므로 to eat with로 써야 해요.','심화'),
  mc('____ was kind ____ him to carry my bag.','It – of',['It – for','There – of','There – for'],'진주어 to carry를 대신하는 It / kind는 사람의 성격을 말하므로 of를 써요.','빈칸에 차례로 알맞은 것은?'),
  mc('to부정사의 쓰임이 나머지와 다른 것은?','He hopes to become a doctor.',['I have a report to finish.','It is time to say goodbye.','She had no chance to explain.'],'hopes의 목적어로 ‘되는 것’이라는 뜻이에요. 나머지는 앞의 명사를 꾸며요.','심화'),
  mc('It의 쓰임이 나머지와 다른 것은?','It is my favorite jacket.',['It is fun to ride a horse.','It is necessary to wear a helmet.','It is hard to say no.'],'‘그것’이라는 뜻의 대명사예요. 나머지는 뒤의 to부정사를 대신하는 가주어예요.','심화'),
  mc('ⓐ It is important for drivers to stay awake.\nⓑ Let’s find new something to try.\nⓒ She has three emails to answer.\nⓓ Do you have a friend to depend on?','3개',['1개','2개','4개'],'맞는 문장은 ⓐ, ⓒ, ⓓ. ⓑ new something → something new','어법상 맞는 문장은 모두 몇 개일까요?'),
  mc('to의 쓰임이 나머지와 다른 것은?','I lost the key to the classroom.',['He has the ability to learn fast.','We made a plan to save water.','They had a reason to celebrate.'],'뒤에 명사 the classroom이 왔으므로 전치사예요. 나머지는 to부정사의 to예요.','심화')],
 hgwrite:()=>Qs.gwrite().concat([
  ty('He was foolish to believe the rumor. → It으로 시작하고 to부정사를 쓸 것','It was foolish of him to believe the rumor.','foolish는 사람의 성격을 말하므로 of him을 써요.','뜻이 같도록 바꿔 쓰세요'),
  ty('그 마을에는 볼 만한 새로운 것이 없었다. (there, nothing, new, see, in the village)',['There was nothing new to see in the village.','In the village, there was nothing new to see.','There was nothing new in the village to see.'],'-thing + 형용사 + to부정사의 순서예요.','우리말에 맞게 쓰세요'),
  ty('모든 사람에게는 의지할 친구가 필요하다. (everyone, need, depend)',['Everyone needs a friend to depend on.','Everyone needs a friend to depend upon.'],'depend on a friend이므로 on을 끝에 써요.','to부정사를 써서 일곱 낱말로 쓰세요'),
  ty('This is difficult of children to sit still for an hour.',all(IT,['difficult for children to sit still for an hour.']),'가주어는 This → It, difficult는 사람의 성격을 말하는 말이 아니므로 of → for','틀린 곳 두 군데를 고쳐 문장 전체를 다시 쓰세요')])
});
const PICK=`# 약 대신 받은 화분
During her first semester of high school, Jiwon suffered from anxiety and could [hard/hardly*] sleep at night. It was difficult [for*/of] her to talk about her feelings, so she told everyone [what/that*] she was fine. One morning, she suddenly felt [dizzy*/dizzily] in class, so her teacher took her to the school nurse. Instead of [giving*/give] her medicine, the nurse, Ms. Seo, handed her a weak tomato plant in a small pot. “Everyone needs someone to lean on,” she said, “and this plant needs someone [looks/to look*] after it.” Behind the gym, there [was/were*] a few empty flower beds that nobody had used for years, so Jiwon planted it there. At first, it was not easy [to find*/find] time to water the plant every day. However, Jiwon soon discovered that the garden was the only place [which/where*] she could breathe deeply.
# 함께 키운 마음
A few weeks later, she met Dohyun, a quiet classmate who was also looking for a way [to deal*/deals] with stress. It was [comforted/comforting*] to work side by side with a friend who never asked too many questions. While they were pulling weeds, Jiwon finally found the courage [to say*/says] that she had been struggling. Dohyun listened without interrupting, and then he admitted that he, too, had fears to overcome. From that day on, they encouraged each other to sleep well, eat properly, and visit the counselor regularly. By early summer, the tomato plant had grown taller than Jiwon and was covered with bright red fruit. It was rewarding [of/for*] them to share the tomatoes with classmates who looked tired before the exams. Ms. Seo was so impressed [that*/what] she asked the principal for permission to open the garden to everyone. Jiwon still feels anxious sometimes, but she has learned that it is okay [to slow*/slow] down and ask for help.`;
const BLANK=`# 약 대신 받은 화분
During her first [semester] of high school, Jiwon suffered from [anxiety] and could hardly sleep at night. It was difficult for her to talk about her feelings, so she told everyone that she was [fine]. One morning, she suddenly felt [dizzy] in [class], so her teacher took her to the school nurse. Instead of giving her [medicine], the nurse, Ms. Seo, handed her a weak tomato plant in a small pot. “Everyone needs someone to lean on,” she said, “and this plant needs someone to look after it.” Behind the [gym], there were a few [empty] flower beds that nobody had used for years, so Jiwon planted it there. At first, it was not easy to find time to [water] the plant every day. However, Jiwon soon discovered that the garden was the only place where she could [breathe] deeply.
# 함께 키운 마음
A few [weeks] later, she met Dohyun, a quiet [classmate] who was also looking for a way to deal with [stress]. It was comforting to work side by side with a friend who never asked too many [questions]. While they were pulling weeds, Jiwon finally found the [courage] to say that she had been struggling. Dohyun listened without interrupting, and then he admitted that he, too, had fears to overcome. From that day on, they encouraged each other to sleep well, eat properly, and visit the counselor [regularly]. By early summer, the tomato plant had grown taller than Jiwon and was covered with bright red [fruit]. It was rewarding for them to [share] the tomatoes with classmates who looked tired before the [exams]. Ms. Seo was so impressed that she asked the principal for [permission] to open the garden to everyone. Jiwon still feels anxious sometimes, but she has learned that it is okay to [slow] down and ask for help.`;
const HBLANK=['small [pot].|small pot.','for [years],|for years,','only [place] where|only place where','a [friend] who|a friend who','pulling [weeds],|pulling weeds,','grown [taller] than|grown taller than','bright [red] |bright red ','looked [tired] before|looked tired before','the [principal] for|the principal for','anxious [sometimes],|anxious sometimes,'].reduce((t,x)=>{const [a,b]=x.split('|');return t.replace(b,a);},BLANK);
const FIX=`# 지문 1 · 어법상 틀린 곳 다섯 군데
During her first semester of high school, Jiwon suffered from anxiety and could hardly sleep at night. It was difficult for her [talk=to talk/to speak=가주어 It의 진주어이므로 to부정사] about her feelings, so she told everyone that she was fine. One morning, she suddenly felt dizzy in class, so her teacher took her to the school nurse. Instead of giving her medicine, the nurse, Ms. Seo, handed her a weak tomato plant in a small pot. “Everyone needs someone to [lean=lean on/rely on/depend on/count on/lean upon=lean on someone이므로 전치사 on을 남긴다],” she said, “and this plant needs someone to look after it.” Behind the gym, there were a few empty flower [bed=beds=a few 뒤에는 복수 명사] that nobody had used for years, so Jiwon planted it there. At first, it was not easy to find time [watering=to water/for watering=time을 꾸미는 to부정사 ‘물을 줄 시간’] the plant every day. However, Jiwon soon discovered that the garden was the only place [which=where/in which=뒤에 빠진 것이 없는 완전한 문장이 오므로 관계부사] she could breathe deeply.
# 지문 2 · 어법상 틀린 곳 세 군데와 흐름에 맞지 않는 낱말 두 개
A few weeks later, she met Dohyun, a quiet classmate who was also looking for a way to deal with stress. It was comforting [work=to work/working=가주어 It의 진주어이므로 to부정사 (말할 때는 working도 쓴다)] side by side with a friend who never asked too many questions. While they were pulling weeds, Jiwon finally found the courage to say that she had been [struggled=struggling=그때까지 계속되던 일이므로 had been + -ing]. Dohyun listened without interrupting, and then he admitted that he, too, had fears to overcome. From that day on, they encouraged each other to sleep well, eat properly, and visit the counselor regularly. By early summer, the tomato plant had grown [shorter=taller/bigger/larger/higher=잘 자라서 열매로 덮였다는 흐름] than Jiwon and was covered with bright red fruit. It was rewarding for them to share the tomatoes with classmates who looked tired before the exams. Ms. Seo was so [disappointed=impressed/moved/touched/pleased/delighted/happy/proud=감동해서 정원을 모두에게 열고 싶어 했다는 흐름] that she asked the principal for permission [opening=to open=permission을 꾸미는 to부정사] the garden to everyone. Jiwon still feels anxious sometimes, but she has learned that it is okay to slow down and ask for help.`;

/* ===== 단계 ===== */
const MID=[
{t:'어휘',d:'워크북 2~9쪽 · 64개',s:[
 ['단어 보기','발음을 듣고 뜻을 가려 봐요','2·3·6~9쪽',()=>vList()],
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2·3·6~9쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','2~3쪽',()=>pairs(SYN)],
 ['뜻 보고 쓰기','첫 글자를 보고 영어로 써요 · 21문제','4~5쪽',()=>quiz('write')],
 ['문장·영어 풀이','문장과 영영풀이에 맞는 낱말을 골라요 · 19문제','4~5쪽',()=>quiz('fill')],
 ['어휘 시험','80점이면 통과 · 20문제','전체',()=>quiz('vtest',80)]]},
{t:'대화문',d:'새로 쓴 대화 2개',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['핵심 표현','충고하기와 희망 표현하기 · 4문제','새로 씀',()=>quiz('dexp')],
 ['대화 빈칸','첫 글자를 보고 써요 · 8문제','새로 씀',()=>quiz('dfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화문 시험','80점이면 통과 · 10문제','새로 씀',()=>quiz('dtest',80)]]},
{t:'본문',d:'The Garden Behind the Gym · 새로 쓴 지문',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['끊어 읽고 해석하기','빗금대로 끊어 읽고 우리말을 맞춰요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 4문제','새로 씀',()=>quiz('pwrite')],
 ['지문 빈칸 완성','첫 글자를 보고 21곳을 채워요','새로 씀',()=>blank()]]},
{t:'문법',d:'명사를 꾸미는 to부정사 · 가주어 It · 워크북 10~11쪽',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','10~11쪽',()=>gram()],
 ['지문 속 핵심문법','지문에서 찾아 완성해요 · 8문제','새로 씀',()=>quiz('key')],
 ['어법 고르기','지문을 읽으며 15곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['문법 서술형','문장 바꿔 쓰기와 영작 · 4문제','새로 씀',()=>quiz('gwrite')]]}];
/* 하: 쓰기 없이 고르고 누르기만. 뜻과 내용 파악 위주 */
const LO=[
{t:'어휘',d:'꼭 필요한 단어 30개 · 한글 뜻 위주',s:[
 ['단어 보기','소리를 듣고 뜻을 봐요','2·3·6~9쪽',()=>vList()],
 ['외우기 카드','한 묶음에 10개씩 넘겨요','2·3·6~9쪽',()=>memo()],
 ['뜻 짝짓기','영어와 우리말 뜻을 짝지어요','2·3·6~9쪽',()=>{const c=shuf(core());pairs([0,1,2].map(k=>['단어와 뜻',c.slice(k*5,k*5+5).map(w=>[w.en,w.ko])]));}],
 ['뜻 고르기','셋 가운데 알맞은 것을 골라요 · 30문제','2·3·6~9쪽',()=>quiz('lmean')],
 ['어휘 시험','한글 뜻 고르기 · 15문제 · 70점이면 통과','2·3·6~9쪽',()=>quiz('ltest',70)]]},
{t:'대화문',d:'대화 2개 · 무슨 말인지 알기',s:[
 ['대화 듣기','우리말과 함께 듣고 읽어요','새로 씀',()=>talk()],
 ['말뜻 고르기','영어 문장의 뜻을 골라요 · 8문제','새로 씀',()=>quiz('ldmean')],
 ['내용 알기','누가 무엇을 하는지 찾아요 · 6문제','새로 씀',()=>quiz('ldcheck')],
 ['대화문 시험','8문제 · 70점이면 통과','새로 씀',()=>quiz('ldtest',70)]]},
{t:'본문',d:'The Garden Behind the Gym · 내용 파악 위주',s:[
 ['듣고 읽기','문장마다 해석을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','누가 무엇을 왜 했는지 · 5문제','새로 씀',()=>quiz('lflow')],
 ['끊어 읽고 해석하기','우리말 조각을 순서대로 눌러요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['문장 뜻 고르기','셋 가운데 알맞은 뜻을 골라요 · 8문제','새로 씀',()=>quiz('lsent')],
 ['내용 확인','○✕로 답해요 · 8문제','새로 씀',()=>quiz('lcheck')]]},
{t:'문법',d:'쓰지 않고 고르고 순서 맞추기',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','10~11쪽',()=>gram()],
 ['무슨 뜻일까','‘~할’과 ‘~하는 것은’의 뜻을 골라요 · 8문제','10~11쪽 활용',()=>quiz('lphr')],
 ['순서 맞추기','낱말 조각을 눌러 문장을 만들어요 · 6문제','10~11쪽 활용',()=>quiz('lorder')],
 ['맞는 말 고르기','둘 가운데 하나를 골라요 · 6문제','10~11쪽 활용',()=>quiz('lright')]]}];
/* 상: 첫 글자 힌트 없이, 문장 쓰기와 심화 문제를 더함 */
const HI=[
{t:'어휘',d:'64개 전부 · 첫 글자 힌트 없음',s:[
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2·3·6~9쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','2~3쪽',()=>pairs(SYN)],
 ['형태 바꾸기','명사·형용사·부사로 바꿔 써요 · 6문제','2~3쪽',()=>quiz('hform')],
 ['뜻 보고 쓰기','글자 수만 보고 써요 · 40문제','2~9쪽',()=>quiz('hword')],
 ['문장·영어 풀이 쓰기','보기 없이 직접 써요 · 19문제','4~5쪽',()=>quiz('hfill')],
 ['어휘 시험','쓰기 30문제 · 90점이면 통과','전체',()=>quiz('htest',90)]]},
{t:'대화문',d:'대화 2개 · 문장 쓰기까지',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['대화 빈칸','힌트 없이 써요 · 8문제','새로 씀',()=>quiz('hdfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화 영작','우리말을 보고 문장을 써요 · 6문제','새로 씀',()=>quiz('hdwrite')],
 ['대화문 시험','10문제 · 90점이면 통과','새로 씀',()=>quiz('dtest',90)]]},
{t:'본문',d:'The Garden Behind the Gym · 서술형 강화',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 8문제','새로 씀',()=>quiz('hpwrite')],
 ['지문 빈칸 완성','힌트 없이 31곳을 채워요','새로 씀',()=>blank(true)]]},
{t:'문법',d:'명사를 꾸미는 to부정사 · 가주어 It · 심화',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','10~11쪽',()=>gram()],
 ['지문 속 핵심문법','힌트 없이 완성해요 · 8문제','새로 씀',()=>quiz('hkey')],
 ['어법 고르기','지문을 읽으며 15곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['심화 문제','시험에 나오는 어려운 유형 · 6문제','새로 씀',()=>quiz('hgram')],
 ['문법 서술형','문장 바꿔 쓰기와 영작 · 8문제','새로 씀',()=>quiz('hgwrite')]]}];
const LV={lo:{n:'🌱 하 · 기초',st:LO,m:'단어 30개 · 영어 쓰기 없음 · 통과 70점'},mid:{n:'🌿 중 · 기본',st:MID,m:'단어 64개 · 첫 글자 힌트를 보고 쓰기 · 통과 80점'},hi:{n:'🌳 상 · 심화',st:HI,m:'단어 64개 · 힌트 줄이고 문장 쓰기 추가 · 통과 90점'}};
const total=l=>LV[l].st.flatMap(x=>x.s).reduce((n,y)=>{const f=y[3].toString(),m=f.match(/quiz\('(\w+)'/);return n+(m?Qs[m[1]]().length:/blank\(true/.test(f)?31:/blank/.test(f)?21:/pick/.test(f)?15:/fix/.test(f)?10:/pairs\(\[/.test(f)?15:/pairs/.test(f)?10:0);},0);
const SYN=[['뜻이 같은 말',[['deal with','cope with'],['furthermore','in addition'],['region','area'],['be made up of','consist of'],['go through','experience']]],['뜻이 반대인 말',[['expand','reduce'],['face-to-face','online'],['negative','positive'],['be unable to','be able to'],['be ashamed of','be proud of']]]];
const GRAM=`<div class="card"><b>핵심문법 ① 명사를 꾸미는 to부정사</b><div class="gr"><b>명사 + to + 동사원형</b> ~할 (명사), ~하는 (명사)<br>우리말과 달리 꾸미는 말이 명사 뒤에 와요.</div><p><b>She found time to water the plant.</b> 그녀는 식물에 물을 줄 시간을 냈다.</p><p>way, time, chance, ability, courage 같은 명사 뒤에 자주 와요.</p><p>꾸밈을 받는 명사가 전치사의 목적어이면 전치사를 끝에 남겨요.<br>○ <b>someone to lean on</b> 기댈 누군가 (lean on someone)<br>✕ someone to lean</p><p>· -thing, -one, -body는 형용사도 뒤에서 꾸며요. &nbsp; <b>something new to try</b> 해 볼 만한 새로운 것</p><p>구별하기: <b>She wants to rest.</b>의 to rest는 ‘쉬는 것’이라는 뜻으로 wants의 목적어예요.<br><b>the door to the garden</b>(정원으로 가는 문)처럼 to 뒤에 명사가 오면 to부정사가 아니라 전치사예요.</p></div>
 <div class="card"><b>핵심문법 ② 가주어 It ~ 진주어 to부정사</b><div class="gr"><b>It + be동사 + 형용사 + to + 동사원형</b> ~하는 것은 …하다<br>긴 to부정사 주어를 뒤로 보내고, 그 자리에 It을 써요. 이 It은 뜻이 없어요.</div><p><b>It is okay to ask for help.</b> 도움을 청하는 것은 괜찮다.<br>✕ This is okay to ask for help. / ✕ It is okay ask for help.</p><p>누가 하는지는 to 앞에 밝혀요.<br>· 대부분은 for + 목적격 &nbsp; <b>It was hard for her to sleep.</b> 그녀가 자는 것은 어려웠다.<br>· kind, wise, brave, foolish, careless처럼 사람의 성격을 말하는 형용사 뒤에는 of + 목적격 &nbsp; <b>It was wise of him to wait.</b> 그가 기다린 것은 현명했다.</p><p>형용사 말고 다른 말이 올 수도 있어요. &nbsp; <b>It takes time to make friends.</b> 친구를 사귀는 것은 시간이 걸린다.</p><p>구별하기: <b>It is my plant.</b>(그것은 내 식물이다.)의 It은 ‘그것’이라는 뜻의 대명사예요.</p></div>`;
/* 음원: 단어 w00~, 대화 d0-0~, 본문 s00~ (차례대로) */
const AUDIO={};const no=i=>String(i).padStart(2,'0');
ALL.forEach((w,i)=>AUDIO[w.en]='w'+no(i));D.forEach((d,i)=>d.l.forEach((x,k)=>AUDIO[x[1]]=`d${i}-${k}`));S.forEach((x,i)=>AUDIO[x[0]]='s'+no(i));
return { W, D, S, Qs, PICK, BLANK, HBLANK, FIX, GRAM, SYN, LV, total, groups, AUDIO, audioBase: 'naesin-audio/h1-neung2/' };
} });
