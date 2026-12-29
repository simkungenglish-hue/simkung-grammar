/* 심쿵에듀 내신대비 단원 자료: 미래엔(문영인) 중2 4과
   우리 워크북 「중2 미래엔 본문학습 4과」의 단어·새로 쓴 지문(One Stop Early)·문제와, 새로 쓴 대화문이에요. 교과서 원문은 넣지 않아요.
   화면은 naesin-study.js 가 그려요. */
'use strict';
window.NS_PACKS = window.NS_PACKS || [];
NS_PACKS.push({ id: 'mirae-m2-4', book: '미래엔(문영인)', grade: '중2', lesson: '4과', title: '허락 구하기 · 당부하기 · 건강한 생활', passage: 'One Stop Early · 한 정거장 먼저',
  book_parts: { 어휘: [3, 4, 5, 7], 대화문: [2, 6], 문법: [15, 16, 17], 본문: [8, 9, 10, 11, 12, 13, 14, 18] }, make(E) {
const { shuf, mc, ox, ty, or, wr, vList, memo, pairs, quiz, talk, read, blank, gram, pick, fix } = E;
const W = [
['대화문 어휘',2,`Is it okay to ~?|~해도 될까요?|to 뒤에 동사원형
exhibition|전시회|= exhibit
be allowed|허용되다|allow 허락하다
feel free to|편하게 ~하다|Feel free to ask. 편하게 물어보세요.
attention|주목, 주의|May I have your attention, please? 주목해 주시겠어요?
reminder|알림, 상기시키는 것|remind 생각나게 하다
speech contest|말하기 대회|speech 연설, 말하기
Make sure ~.|꼭 ~하도록 해.|당부하는 말. Make sure that ~도 써요
on time|제시간에, 정각에|in time 늦지 않게
topic|주제|= subject, theme
technology|기술|new technology 새로운 기술
Don’t forget to ~.|~하는 것을 잊지 마.|to 뒤에 동사원형
presentation|발표|a presentation file 발표 파일
seem to|~인 것 같다|to 뒤에 동사원형
to be honest|솔직히 말하면|honest 정직한
have trouble|어려움을 겪다|have trouble + 동사-ing ~하는 데 어려움을 겪다
fall asleep|잠들다|fall – fell – fallen
Nothing much.|별거 없어.|= Not much.
check out|~을 확인하다, 살펴보다|check out the new shop 새 가게를 살펴보다
Go ahead.|그렇게 해.|허락할 때 쓰는 말
wear a helmet|헬멧을 쓰다|wear – wore – worn`],
['본문 어휘 ①',3,`nowadays|요즘에는|= these days
screen time|화면 보는 시간|screen 화면
pop up|갑자기 나타나다|pop-up 알림창, 팝업
suddenly|갑자기|sudden 갑작스러운
pay attention to|~에 주의를 기울이다|attention 주의
concentrate on|~에 집중하다|= focus on
brain|뇌|brain health 뇌 건강
hurt|해치다, 다치게 하다|hurt – hurt – hurt
connect|연결하다|↔ disconnect 연결을 끊다
experience|경험하다, 경험|have experience 경험이 있다
advise A to|A에게 ~하라고 조언하다|advice 조언 (명사)
cut down on|~을 줄이다|= reduce
habit|습관|a good habit 좋은 습관
give it a try|한번 시도해 보다|= try it
leave A in B|A를 B에 두다|leave – left – left
put away|치워 두다|put away your phone 휴대 전화를 치워 두다
pick up|집어 들다|↔ put down 내려놓다
mind|마음, 정신|body and mind 몸과 마음
thought|생각, 사고|think 생각하다
sunshine|햇빛|enjoy the sunshine 햇빛을 즐기다
at the same time|동시에|same 같은`],
['본문 어휘 ②',4,`P.E.|체육 (과목)|physical education의 줄임말
ask A to|A에게 ~해 달라고 부탁하다|to 뒤에 동사원형
join|함께하다, 참여하다|join 뒤에 to를 쓰지 않는다
challenge|도전, 챌린지|a walking challenge 걷기 도전
for 30 minutes|30분 동안|for + 숫자 기간
at first|처음에는|first 첫 번째의
keep a promise|약속을 지키다|↔ break a promise 약속을 어기다
be busy with|~로 바쁘다|be busy with homework 숙제로 바쁘다
take the bus|버스를 타다|take the subway 지하철을 타다
get off|(탈것에서) 내리다|↔ get on 타다
stop|정류장|동사로는 ‘멈추다’
work|효과가 있다|It worked. 효과가 있었다.
walk home|집까지 걸어가다|home 앞에 to를 쓰지 않는다
without|~ 없이|↔ with ~와 함께
street|거리|on our street 우리 동네 거리에서
for the first time|처음으로|first time 처음
share A with B|A를 B와 나누다|share my story 내 이야기를 나누다
classmate|반 친구|class 반 + mate 친구
necessary|필요한|↔ unnecessary 불필요한
important|중요한|importance 중요성`]
].map(([t,p,s])=>({t,p,w:s.split('\n').map(l=>{const [en,ko,n]=l.split('|');return {en,ko,n};})}));
const ALL = W.flatMap(g=>g.w);

const D = [
{t:'자전거 빌리기',f:'허락 구하기 · 허락하기',l:[
 ['Suji','Hi, Tom. What are you doing this afternoon?','안녕, 톰. 오늘 오후에 뭐 해?'],
 ['Tom','Nothing much. I just want to get some sunshine.','별거 없어. 그냥 햇볕을 좀 쬐고 싶어.'],
 ['Suji','Then let’s ride bikes at the park.','그럼 공원에서 자전거 타자.'],
 ['Tom','Sounds good, but my bike is broken. Is it okay to use your brother’s bike?','좋아, 그런데 내 자전거가 고장 났어. 네 오빠 자전거를 써도 될까?'],
 ['Suji','Go ahead. He doesn’t need it today.','그렇게 해. 오빠는 오늘 자전거가 필요 없어.'],
 ['Tom','Thanks. Do I need a helmet, too?','고마워. 헬멧도 필요해?'],
 ['Suji','Yes. You have to wear a helmet in the park, but feel free to use his, too.','응. 공원에서는 헬멧을 써야 하는데, 오빠 것도 편하게 써.']]},
{t:'발표 하루 전',f:'잊지 말라고 당부하기',l:[
 ['Kate','Minho, you look tired. Are you okay?','민호야, 피곤해 보여. 괜찮아?'],
 ['Minho','To be honest, I had trouble falling asleep last night.','솔직히 말하면, 어젯밤에 잠들기가 어려웠어.'],
 ['Kate','Are you worried about our presentation tomorrow?','내일 우리 발표 때문에 걱정돼?'],
 ['Minho','Yes. Our topic is brain health, and it’s not easy to explain.','응. 우리 주제가 뇌 건강인데, 설명하기가 쉽지 않아.'],
 ['Kate','You’ll do well. Don’t forget to practice one more time tonight.','잘할 거야. 오늘 밤에 한 번 더 연습하는 것을 잊지 마.'],
 ['Minho','Okay. What time should we meet tomorrow?','알겠어. 내일 몇 시에 만날까?'],
 ['Kate','At eight thirty. Make sure you come on time.','8시 30분에. 꼭 제시간에 오도록 해.'],
 ['Minho','I will. I’ll set a reminder on my phone right now.','그럴게. 지금 바로 휴대 전화에 알림을 맞춰 둘게.']]}];

const S = [
['Our P.E. teacher asked us to join a walking challenge.','체육 선생님은 우리에게 걷기 도전에 참여하라고 하셨다.','ask + 목적어 + to부정사 ~에게 …해 달라고 부탁하다 / us 자리에 we를 쓰지 않는다',1],
['She told us to walk for 30 minutes every day.','선생님은 우리에게 매일 30분 동안 걸으라고 말씀하셨다.','tell + 목적어 + to부정사 ~에게 …하라고 말하다 / 숫자가 있는 기간 앞에는 for',1],
['At first, it was hard to keep this promise.','처음에는 이 약속을 지키는 것이 어려웠다.','it 가주어, to keep this promise 진주어',2],
['I was busy with homework, and it was easy to take the bus.','나는 숙제로 바빴고 버스를 타는 것은 쉬웠다.','be busy with + 명사 ~로 바쁘다 / it 가주어, to take the bus 진주어',2],
['My sister wanted me to get off the bus one stop early.','누나는 내가 버스에서 한 정거장 먼저 내리기를 원했다.','want + 목적어 + to부정사 ~가 …하기를 원하다 / wanted that I라고 쓰지 않는다',1],
['It was a small change, but it worked.','그것은 작은 변화였지만 효과가 있었다.','It은 한 정거장 먼저 내리는 것을 가리킨다 (가주어가 아님) / work 효과가 있다'],
['I started to walk home with my friend Mina.','나는 친구 미나와 함께 집까지 걷기 시작했다.','start 뒤에는 to부정사와 -ing를 둘 다 쓸 수 있다 / home 앞에 to를 쓰지 않는다'],
['After two weeks, I felt better and slept well.','2주 뒤 나는 기분이 나아졌고 잠을 잘 잤다.','felt: feel의 과거형, slept: sleep의 과거형 / feel + 형용사'],
['It was fun to talk with Mina without our phones.','휴대 전화 없이 미나와 이야기하는 것은 재미있었다.','It 가주어, to talk 이하가 진주어 / without ~ 없이',2],
['We saw flowers and small shops on our street for the first time.','우리는 처음으로 우리 동네 길의 꽃과 작은 가게들을 보았다.','saw: see의 과거형 / for the first time 처음으로'],
['My teacher asked me to share my story with the class.','선생님은 나에게 반 친구들과 내 이야기를 나누어 달라고 하셨다.','ask + 목적어 + to부정사 / share A with B A를 B와 나누다',1],
['I told my classmates to start with something small.','나는 반 친구들에게 작은 것부터 시작하라고 말했다.','tell + 목적어 + to부정사 / something + 형용사 (어순 주의)',1],
['“It is not necessary to walk fast,” I said.','“빨리 걸을 필요는 없어.”라고 나는 말했다.','It 가주어, to walk fast 진주어 / fast 빨리 (fastly라는 말은 없다)',2],
['“It is important to walk every day.”','“매일 걷는 것이 중요해.”','It 가주어, to walk every day 진주어 / It 자리에 This나 That을 쓰지 않는다',2],
['Now my parents want me to walk with them after dinner.','이제 부모님은 내가 저녁 식사 후에 함께 걷기를 원하신다.','want + 목적어 + to부정사 / 주어 my parents(복수) → want',1]];

const word=en=>ALL.find(w=>w.en===en);
/* 뜻이 같아서 함께 맞는 말 */
const MORE={'Is it okay to ~?':['Is it OK to ~?'],exhibition:['exhibit'],topic:['theme','subject'],technology:['tech'],'Nothing much.':['Not much.'],hurt:['harm'],thought:['thinking'],sunshine:['sunlight'],'P.E.':['physical education'],'for 30 minutes':['for thirty minutes'],'take the bus':['take a bus','ride the bus'],'cut down on':['cut back on'],street:['avenue'],stop:['station','bus stop'],necessary:['needed','essential'],'Make sure ~.':['Make sure that ~.'],'have trouble':['have trouble -ing']};
const more=(q,w)=>MORE[w.en]?{...q,a:[].concat(q.a,MORE[w.en])}:q, wk=w=>{const q=more(wr(w.ko,w.en),w);return {...q,h:(q.h||'').replace('~ _','~')};};
/* 뜻이 비슷해서 서로 틀린 보기로 쓰지 않는 말 */
const NEAR=['pay attention to','concentrate on'],far=(w,x)=>x.ko!==w.ko&&!(NEAR.includes(w.en)&&NEAR.includes(x.en));
const Qs = {
 write:()=>'reminder|to be honest|fall asleep|be allowed|check out|Don’t forget to ~.|Is it okay to ~?|Nothing much.|Go ahead.|get off|brain|necessary|stop|nowadays|pop up|without|experience|pick up|work|put away|street'.split('|').map(e=>{const w=word(e);return wk(w);}),
 fill:()=>[
  ['There are many paintings at the ____.','exhibition',['reminder','habit','technology']],
  ['The ____ of my speech is “Healthy Food.”','topic',['classmate','street','sunshine']],
  ['I put a ____ on my phone, so I won’t miss the meeting.','reminder',['street','brain','classmate']],
  ['She made slides and gave a ____ to the class.','presentation',['street','habit','brain']],
  ['New ____ makes our lives easier.','technology',['exhibition','street','sunshine']],
  ['Biting your nails is a bad ____.','habit',['street','brain','sunshine']],
  ['It ____ started to rain, so we ran home.','suddenly',['nowadays','on time','without']],
  ['I want to ____ the book club.','join',['hurt','connect','put away']],
  ['My ____ sits next to me in math class.','classmate',['habit','challenge','exhibition']],
  ['Climbing that mountain was a big ____ for me.','challenge',['street','classmate','brain']],
  ['Sleep is very ____ for your health.','important',['busy','sudden','honest']]].map(([q,a,w])=>mc(q,a,w,'','빈칸에 알맞은 낱말은?')).concat([
  ['to link two things together, like a phone and a charger','connect',['hurt','put away','experience']],
  ['light and heat from the sun','sunshine',['street','screen time','mind']],
  ['the part of your body that you think with','brain',['habit','street','topic']],
  ['needed in order to do something','necessary',['sudden','busy','honest']],
  ['a place where buses pick up people','stop',['exhibition','brain','topic']],
  ['to cause pain to someone','hurt',['connect','pick up','join']],
  ['a road in a town with houses or shops along it','street',['exhibition','topic','habit']],
  ['to move something out of sight after you finish using it','put away',['hurt','pop up','connect']]].map(([q,a,w])=>mc(q,a,w,'','영어 풀이에 맞는 낱말은?'))),
 vtest:()=>{const L=shuf(ALL).slice(0,20);return L.map((w,i)=>i%2?wk(w):mc(w.en,w.ko,shuf(ALL.filter(x=>far(w,x))).slice(0,3).map(x=>x.ko),w.n,'알맞은 뜻은?'));},
 dexp:()=>[
  mc('친구 오빠의 자전거를 써도 되는지 물을 때','Is it okay to use your brother’s bike?',['Do you like your brother’s bike?','Is this your brother’s bike?','Did you see your brother’s bike?'],'Is it okay to + 동사원형 ~? ~해도 될까?','알맞은 말은?'),
  mc('상대의 부탁을 듣고 그렇게 하라고 허락할 때','Go ahead.',['Not yet.','Watch out.','Nothing much.'],'Go ahead. 그렇게 해.','알맞은 말은?'),
  mc('오늘 밤에 할 연습을 잊지 말라고 당부할 때','Don’t forget to practice tonight.',['I forgot to practice last night.','You don’t have to practice tonight.','Did you practice last night?'],'Don’t forget to + 동사원형 ~하는 것을 잊지 마.','알맞은 말은?'),
  mc('꼭 제시간에 오라고 당부할 때','Make sure you come on time.',['Are you sure about the time?','You came on time yesterday.','I’m not sure about the time.'],'Make sure (that) + 주어 + 동사 꼭 ~하도록 해.','알맞은 말은?')],
 dfill:()=>[
  ty('____ much. I just want to get some sunshine.',['Nothing','Not'],'Nothing much. = Not much.','별거 없어. 그냥 햇볕을 좀 쬐고 싶어.','N _'),
  ty('Is it ____ to use your brother’s bike?',['okay','OK','all right','alright','fine'],'Is it okay to ~? ~해도 될까?','네 오빠 자전거를 써도 될까?','o _'),
  ty('____ ahead. He doesn’t need it today.','Go','허락할 때 쓰는 말','그렇게 해. 오빠는 오늘 자전거가 필요 없어.','G _'),
  ty('You have to ____ a helmet in the park.','wear','wear – wore – worn','공원에서는 헬멧을 써야 해.','w _'),
  ty('To be ____, I had trouble falling asleep last night.',['honest','frank'],'to be honest 솔직히 말하면','솔직히 말하면, 어젯밤에 잠들기가 어려웠어.','h _'),
  ty('Our ____ is brain health, and it’s not easy to explain.',['topic','theme','subject'],'topic = subject, theme','우리 주제가 뇌 건강인데, 설명하기가 쉽지 않아.','t _'),
  ty('Don’t ____ to practice one more time tonight.','forget','Don’t forget to ~. ~하는 것을 잊지 마.','오늘 밤에 한 번 더 연습하는 것을 잊지 마.','f _'),
  ty('Make ____ you come on time.',['sure','certain'],'Make sure ~. 꼭 ~하도록 해.','꼭 제시간에 오도록 해.','s _')],
 dorder:()=>D.map(d=>({k:'or',col:1,q:d.t,sub:'대화가 자연스럽게 이어지도록 순서대로 눌러요',a:d.l.map(x=>x[0]+': '+x[1]).join('\n'),t:d.l.map(x=>x[0]+': '+x[1]),n:''})),
 dtest:()=>[
  mc('A: May I use this chair?\nB: ____','Go ahead. Nobody is using it.',['It starts at eight thirty.','I had trouble falling asleep.','I bought it last week.'],'부탁을 허락하는 말이에요.','알맞은 대답은?'),
  mc('A: I have a speech contest tomorrow, but I often get up late.\nB: ____','Make sure you set an alarm.',['You were on time yesterday.','It was a great contest.','I got up early this morning.'],'내일 늦지 않도록 당부하는 말이 어울려요.','알맞은 대답은?'),
  mc('A: What are you doing this weekend?\nB: ____','Nothing much. How about you?',['It was fun. How about you?','Yes, I am. Thank you.','I did my homework yesterday.'],'특별한 계획이 없을 때 Nothing much.라고 해요.','알맞은 대답은?'),
  mc('A: ____\nB: Sure, you can. It’s hot in here.','Is it okay to open the window?',['What time is it now?','Why did you open the window?','Where did you buy the fan?'],'Sure, you can.은 허락하는 대답이라서 앞에 허락을 구하는 말이 와야 해요.','알맞은 말은?'),
  mc('톰이 써도 되는지 물어본 것은?','수지 오빠의 자전거',['수지의 자전거','수지의 휴대 전화','수지 아빠의 자전거'],'Is it okay to use your brother’s bike?','대화 「자전거 빌리기」'),
  mc('톰이 자기 자전거를 탈 수 없는 까닭은?','고장 나서',['잃어버려서','동생이 타고 있어서','너무 작아서'],'my bike is broken','대화 「자전거 빌리기」'),
  mc('민호가 어젯밤에 겪은 일은?','잠들기가 어려웠다',['머리가 아팠다','늦게까지 게임을 했다','휴대 전화를 잃어버렸다'],'I had trouble falling asleep last night.','대화 「발표 하루 전」'),
  mc('민호가 지금 바로 하겠다고 한 일은?','휴대 전화에 알림 맞추기',['발표 주제 바꾸기','케이트에게 파일 보내기','헬멧 사러 가기'],'I’ll set a reminder on my phone right now.','대화 「발표 하루 전」'),
  mc('두 사람이 내일 만나는 시각은?','8시 30분',['8시','9시','9시 30분'],'At eight thirty.','대화 「발표 하루 전」'),
  mc('It’s going to rain. Don’t forget ____ your umbrella.','to bring',['bringing','bring','brought'],'앞으로 할 일을 잊지 말라고 할 때는 forget 뒤에 to + 동사원형을 써요.','알맞은 말은?')],
 flow:()=>[
  mc('체육 선생님은 매일 얼마 동안 걸으라고 하셨나요?','30분',['10분','20분','1시간'],'for 30 minutes every day','글의 흐름 ①'),
  mc('글쓴이가 걷는 습관을 만든 방법은 무엇인가요?','버스에서 한 정거장 먼저 내려 걸었다',['아침마다 운동장을 걸었다','버스 대신 자전거를 탔다','점심시간에 학교를 걸었다'],'get off the bus one stop early','글의 흐름 ②'),
  mc('2주 뒤 글쓴이에게 어떤 변화가 있었나요?','기분이 나아지고 잠을 잘 잤다',['성적이 올랐다','아침에 일찍 일어났다','걷기가 싫어졌다'],'I felt better and slept well','글의 흐름 ③'),
  mc('to join a walking challenge','the P.E. teacher',['the writer','the writer’s sister','Mina'],'Our P.E. teacher asked us to join a walking challenge.','이렇게 하라고 말한 사람은?'),
  mc('to start with something small','the writer',['the writer’s parents','the P.E. teacher','Mina'],'I told my classmates to start with something small.','이렇게 하라고 말한 사람은?'),
  ty('At first, it was ____ to keep the promise.','hard','hard 어려운','한 문단으로 요약하기','h _'),
  ty('My sister gave me an idea, and it ____.','worked','work 효과가 있다','한 문단으로 요약하기','w _'),
  ty('After two weeks, I felt ____.','better','feel better 기분이 나아지다','한 문단으로 요약하기','b _'),
  ty('It is ____ to walk every day.','important','','한 문단으로 요약하기','i _')],
 chunk:()=>[['It was a small change, / but it worked.','그것은 작은 변화였다/하지만 효과가 있었다'],['Our P.E. teacher asked us / to join / a walking challenge.','체육 선생님은 우리에게 부탁하셨다/참여하라고/걷기 도전에'],['My sister wanted me / to get off the bus / one stop early.','누나는 내가 ~하기를 원했다/버스에서 내리기를/한 정거장 먼저'],['We saw flowers and small shops / on our street / for the first time.','우리는 꽃과 작은 가게들을 보았다/우리 동네 길에서/처음으로'],['I told my classmates / to start / with something small.','나는 반 친구들에게 말했다/시작하라고/작은 것부터'],['Now my parents want me / to walk with them / after dinner.','이제 부모님은 내가 ~하기를 원하신다/함께 걷기를/저녁 식사 후에']].map(([q,a])=>({k:'or',q,a:a.split('/').join(' '),t:a.split('/'),n:a.split('/').join(' / '),sub:'영어 순서대로 우리말을 눌러요'})),
 check:()=>[ox('처음부터 약속을 지키기 쉬웠다.','✕','it was hard to keep this promise'),ox('누나는 두 정거장 먼저 내리라고 했다.','✕','one stop early'),ox('체육 선생님은 매일 30분씩 걸으라고 하셨다.','○','for 30 minutes every day'),ox('글쓴이는 미나와 함께 걸었다.','○','with my friend Mina'),ox('글쓴이와 미나는 걸을 때 휴대 전화를 보았다.','✕','without our phones'),ox('2주 뒤 글쓴이는 잠을 잘 잤다.','○','slept well'),ox('글쓴이는 빨리 걷는 것이 필요하다고 했다.','✕','It is not necessary to walk fast'),ox('부모님은 글쓴이와 함께 걷고 싶어 하신다.','○','want me to walk with them'),
  mc('She told us to walk for 30 minutes every day. 에서 She는?','our P.E. teacher',['my sister','Mina','my mom'],'체육 선생님','가리키는 말 찾기'),
  mc('At first, it was hard to keep this promise. 에서 this promise는?','매일 30분 동안 걷는 것',['버스를 타는 것','숙제를 끝내는 것','휴대 전화를 쓰지 않는 것'],'to walk for 30 minutes every day','가리키는 말 찾기'),
  mc('We saw flowers and small shops on our street for the first time. 에서 We는?','Mina and I',['my parents and I','my classmates and I','my sister and I'],'글쓴이와 미나','가리키는 말 찾기'),
  mc('“It is important to walk every day.” 에서 It이 대신하는 진짜 주어는?','to walk every day',['important','every day','is important'],'It은 가주어라서 뒤에 있는 to부정사가 진짜 주어예요.','가리키는 말 찾기'),
  mc('Now my parents want me to walk with them after dinner. 에서 them은?','my parents',['my classmates','Mina and her sister','my teachers'],'부모님','가리키는 말 찾기')],
 pwrite:()=>[
  ty('What was the writer busy with?',['He was busy with homework.','The writer was busy with homework.','He was busy with his homework.','The writer was busy with his homework.','Homework.','His homework.','With homework.','With his homework.','Busy with homework.','Busy with his homework.','It was his homework.','It was homework.'],'He 대신 The writer로 써도 정답이에요.','질문에 영어로 답하세요'),
  or('엄마는 내가 일찍 자기를 원하신다.','My mom wants me to go to bed early.',['My mom','wants','me','to','go to bed','early'],'want + 목적어 + to부정사'),
  ty('What did the teacher ask the writer to share with the class?',['His story.','The writer’s story.','To share his story.','To share his story with the class.','It was the writer’s story.','She asked the writer to share his story.','She asked the writer to share his story with the class.','He asked the writer to share his story.','He asked the writer to share his story with the class.','It was his story.','The teacher asked him to share his story.','The teacher asked him to share his story with the class.','The teacher asked the writer to share his story.','The teacher asked the writer to share his story with the class.','He asked him to share his story.','He asked him to share his story with the class.','She asked him to share his story.','She asked him to share his story with the class.','His teacher asked him to share his story.','His teacher asked him to share his story with the class.'],'짧게 His story.라고 써도 정답이에요.','질문에 영어로 답하세요'),
  ty('그는 나에게 기다려 달라고 부탁했다. (ask, wait)','He asked me to wait.','ask + 목적어 + to부정사. asked to me라고 쓰지 않아요.','우리말에 맞게 쓰세요')],
 key:()=>[[0,'to join'],[4,'me to get'],[10,'me to share',['me to share']],[11,'to start',['to start','to begin']],[2,'to keep'],[3,'to take',['to take','to catch','to ride']],[8,'to talk',['to talk','to speak','to chat']],[12,'to walk']].map(([i,a,all])=>ty(S[i][0].replace(a,a.replace(/\S+/g,'____')),all||a,i===2||i===3||i===8||i===12?'It ~ to + 동사원형 …하는 것은 ~하다':'동사 + 목적어 + to + 동사원형',S[i][1],a.split(' ').map(x=>x[0]+' _').join('  '))),
 gwrite:()=>[
  ty('To learn English is fun.',['It is fun to learn English.','It’s fun to learn English.'],'긴 주어를 뒤로 보내고 앞에 가주어 It을 써요.','It으로 시작하는 문장으로 바꾸세요'),
  ty('나는 네가 행복하기를 원한다. (want, happy)','I want you to be happy.','happy는 형용사라서 to 뒤에 be가 필요해요.','우리말에 맞게 쓰세요'),
  ty('물을 많이 마시는 것은 쉽다. (it, easy, drink, a lot of water)',['It is easy to drink a lot of water.','It’s easy to drink a lot of water.'],'It is + 형용사 + to + 동사원형','우리말에 맞게 쓰세요'),
  ty('아침을 먹는 것은 중요하다. (it, important, eat breakfast)',['It is important to eat breakfast.','It’s important to eat breakfast.'],'It is + 형용사 + to + 동사원형','우리말에 맞게 쓰세요')]
};
const CORE='exhibition,attention,reminder,on time,topic,technology,presentation,fall asleep,check out,wear a helmet,nowadays,suddenly,brain,hurt,connect,experience,habit,pick up,mind,sunshine,join,challenge,at first,get off,stop,without,street,classmate,necessary,important'.split(',');
const core=()=>ALL.filter(w=>CORE.includes(w.en));
const groups=()=>E.lv()!=='lo'?W:W.map(g=>({...g,w:g.w.filter(w=>CORE.includes(w.en))}));
const say3=(w)=>({...mc(w.en,w.ko,shuf(core().filter(x=>x.ko!==w.ko)).slice(0,2).map(x=>x.ko),w.n,'알맞은 뜻은?'),en:w.en});
const len=e=>e.replace(/[A-Za-z]/g,'_ ').trim();
const wl=w=>more(ty(w.ko,w.en,w.n,'영어로 써요','글자 수  '+len(w.en)),w);
const dl=()=>D.flatMap(d=>d.l).map(x=>[x[1],x[2]]);
const mean=(L,i,k)=>({...mc(L[i][0],L[i][1],shuf(L.filter(p=>p[1]!==L[i][1])).slice(0,2).map(p=>p[1]),'',k),en:L[i][0]});
const noh=q=>({...q,h:''});
Object.assign(Qs,{
 lmean:()=>shuf(core()).map((w,i)=>i<15?say3(w):mc(w.ko,w.en,shuf(core().filter(x=>x.ko!==w.ko)).slice(0,2).map(x=>x.en),w.n,'알맞은 영어는?')),
 ltest:()=>shuf(core()).slice(0,15).map(say3),
 ldmean:()=>[1,3,4,6,8,11,13,14].map(i=>mean(dl(),i,'무슨 뜻일까요?')),
 ldcheck:()=>[
  mc('“Nothing much.”\n톰은 오늘 오후에 어떤가요?','특별한 계획이 없다',['시험공부를 해야 한다','할머니 댁에 가야 한다'],'Nothing much. 별거 없어.','대화 「자전거 빌리기」'),
  mc('“Is it okay to use your brother’s bike?”\n톰이 묻는 것은?','자전거를 써도 되는지',['자전거가 얼마인지','자전거를 어디서 샀는지'],'Is it okay to ~? ~해도 될까?','대화 「자전거 빌리기」'),
  mc('“Go ahead.”\n수지의 대답은 무슨 뜻인가요?','써도 된다',['쓰면 안 된다','잘 모르겠다'],'Go ahead. 그렇게 해.','대화 「자전거 빌리기」'),
  mc('“I had trouble falling asleep last night.”\n민호는 어젯밤에 어땠나요?','잠이 잘 오지 않았다',['일찍 잠들었다','책을 읽다가 잠들었다'],'have trouble -ing ~하는 데 어려움을 겪다','대화 「발표 하루 전」'),
  mc('“Our topic is brain health.”\n발표 주제는 무엇인가요?','뇌 건강',['건강한 음식','새로운 기술'],'brain 뇌','대화 「발표 하루 전」'),
  mc('“Make sure you come on time.”\n케이트가 당부하는 것은?','제시간에 오는 것',['일찍 자는 것','발표 파일을 보내는 것'],'on time 제시간에','대화 「발표 하루 전」')],
 ldtest:()=>[0,2,9,12].map(i=>mean(dl(),i,'무슨 뜻일까요?')).concat([
  mc('자전거가 고장 난 사람은?','톰',['수지','케이트'],'my bike is broken','누구일까요?'),
  mc('어젯밤에 잠들기가 어려웠던 사람은?','민호',['케이트','톰'],'I had trouble falling asleep last night.','누구일까요?'),
  mc('공원에서 자전거를 탈 때 꼭 써야 하는 것은?','헬멧',['장갑','선글라스'],'You have to wear a helmet in the park','내용 알기'),
  mc('케이트와 민호는 내일 몇 시에 만나나요?','8시 30분',['8시','9시'],'At eight thirty.','내용 알기')]),
 lflow:()=>[
  mc('체육 선생님은 반 학생들에게 무엇을 하라고 하셨나요?','걷기 도전에 참여하라고',['축구를 하라고','버스를 타라고'],'asked us to join a walking challenge','글의 흐름'),
  mc('처음에 글쓴이는 어땠나요?','약속을 지키기가 어려웠다',['걷는 것이 아주 쉬웠다','약속을 까맣게 잊었다'],'At first, it was hard to keep this promise.','글의 흐름'),
  mc('누나는 글쓴이가 무엇을 하기를 원했나요?','버스에서 한 정거장 먼저 내리기',['버스를 더 오래 타기','지하철로 바꿔 타기'],'get off the bus one stop early','글의 흐름'),
  mc('글쓴이는 누구와 함께 집까지 걷기 시작했나요?','친구 미나',['누나','체육 선생님'],'with my friend Mina','글의 흐름'),
  mc('2주 뒤 글쓴이는 어떻게 되었나요?','기분이 나아지고 잘 잤다',['다리가 아파서 쉬었다','다시 버스만 탔다'],'I felt better and slept well','글의 흐름')],
 lsent:()=>[0,1,2,4,7,8,9,12].map(i=>mean(S,i,'무슨 뜻일까요?')),
 lcheck:()=>Qs.check().slice(0,8),
 lphr:()=>[['She told us to walk.','그녀는 우리에게 걸으라고 말했다.',['우리는 그녀에게 걸으라고 말했다.','그녀는 우리와 걸었다고 말했다.'],'us가 걷는 사람이에요. ‘우리에게 걸으라고’'],['My sister wanted me to get off the bus.','누나는 내가 버스에서 내리기를 원했다.',['누나는 자기가 버스에서 내리기를 원했다.','나는 누나가 버스에서 내리기를 원했다.'],'me가 버스에서 내리는 사람이에요.'],['He asked me to wait.','그는 나에게 기다려 달라고 부탁했다.',['나는 그에게 기다려 달라고 부탁했다.','그는 나를 기다렸다고 말했다.'],'me가 기다리는 사람이에요.'],['I want you to be happy.','나는 네가 행복하기를 원한다.',['너는 내가 행복하기를 원한다.','나는 내가 행복하기를 원한다.'],'you가 행복해지는 사람이에요.'],['It is important to walk every day.','매일 걷는 것은 중요하다.',['매일 걷는 것은 어렵다.','매일 걷지 않아도 된다.'],'It은 해석하지 않고 to walk부터 ‘걷는 것은’으로 읽어요.'],['It was hard to keep this promise.','이 약속을 지키는 것은 어려웠다.',['이 약속을 지키는 것은 쉬웠다.','이 약속을 지키는 것은 재미있었다.'],'hard 어려운'],['It is not necessary to walk fast.','빨리 걸을 필요는 없다.',['빨리 걸어야 한다.','빨리 걸으면 안 된다.'],'necessary 필요한. not necessary는 ‘안 해도 된다’는 뜻이에요.'],['It was fun to talk with Mina.','미나와 이야기하는 것은 재미있었다.',['미나는 재미있는 이야기를 했다.','미나와 이야기하고 싶었다.'],'to talk with Mina 미나와 이야기하는 것']].map(([q,a,w,n])=>mc(q,a,w,n,'무슨 뜻일까요?')),
 lorder:()=>[['그녀는 우리에게 걸으라고 말했다.',['She','told','us','to walk'],'말했다(told) + 우리에게(us) + 걸으라고(to walk)'],['나는 네가 오기를 원한다.',['I','want','you','to come'],'원한다(want) + 네가(you) + 오기를(to come)'],['그는 나에게 도와 달라고 부탁했다.',['He','asked','me','to help'],'부탁했다(asked) + 나에게(me) + 도와 달라고(to help)'],['영어를 배우는 것은 재미있다.',['It is','fun','to learn','English'],'It is + 어떠한 + to + 동사원형'],['이 약속을 지키는 것은 어려웠다.',['It was','hard','to keep','this promise'],'It was + 어떠한 + to + 동사원형'],['매일 걷는 것은 중요하다.',['It is','important','to walk','every day'],'It is + 어떠한 + to + 동사원형']].map(([q,t,n])=>or(q,t.join(' '),t,n)),
 lright:()=>[
  mc('그녀는 우리에게 걸으라고 말했다.\nShe told ____ to walk.','us',['we'],'told 뒤에는 ‘~에게’라는 뜻의 us를 써요.','알맞은 말은?'),
  mc('그는 나에게 기다려 달라고 부탁했다.\nHe asked me ____.','to wait',['waited'],'asked + 목적어 + to + 동사원형','알맞은 말은?'),
  mc('나는 네가 행복하기를 원한다.\nI want you ____ happy.','to be',['be'],'want + 목적어 + to + 동사원형','알맞은 말은?'),
  mc('부모님은 내가 함께 걷기를 원하신다.\nMy parents ____ me to walk with them.','want',['wants'],'My parents는 they로 바꿀 수 있어서 want예요.','알맞은 말은?'),
  mc('영어를 배우는 것은 재미있다.\n____ is fun to learn English.','It',['That'],'뒤에 있는 진짜 주어를 대신해서 앞에 It을 써요.','알맞은 말은?'),
  mc('빨리 걸을 필요는 없다.\nIt is not necessary ____ fast.','to walk',['walk'],'It is + 형용사 + to + 동사원형','알맞은 말은?')],
 hform:()=>[['think 생각하다 → 생각 (명사)',['thought','thinking']],['connect 연결하다 → 연결 (명사)','connection'],['sudden 갑작스러운 → 갑자기 (부사)','suddenly'],['important 중요한 → 중요성 (명사)','importance'],['present 발표하다 → 발표 (명사)','presentation'],['remind 생각나게 하다 → 알림, 상기시키는 것 (명사)','reminder']].map(([q,a])=>ty(q,a,'','형태를 바꿔 써요')),
 hword:()=>shuf(ALL).slice(0,40).map(wl),
 htest:()=>shuf(ALL).slice(0,30).map(wl),
 hfill:()=>Qs.fill().map((q,i)=>{const w=word(q.a);return more(i<11?ty(q.q,q.a,w.n,'우리말 뜻: '+w.ko):ty(q.q,q.a==='connect'?['connect','combine']:q.a,w.ko,'영어 풀이에 맞는 낱말을 써요','글자 수  '+len(q.a)),w);}),
 hdfill:()=>Qs.dfill().map(noh),
 hdwrite:()=>[['네 오빠 자전거를 써도 될까? (okay, use, your brother)',['Is it okay to use your brother’s bike?','Is it okay to use your brother’s bicycle?','Is it okay if I use your brother’s bike?','Is it okay if I use your brother’s bicycle?','Is it okay for me to use your brother’s bike?','Is it okay for me to use your brother’s bicycle?','Is it OK to use your brother’s bike?','Is it OK if I use your brother’s bike?','Is it OK for me to use your brother’s bike?','Is it OK to use your brother’s bicycle?','Is it OK if I use your brother’s bicycle?','Is it OK for me to use your brother’s bicycle?']],['공원에서는 헬멧을 써야 해. (have to, wear, in the park)',['You have to wear a helmet in the park.','In the park, you have to wear a helmet.','We have to wear a helmet in the park.','In the park, we have to wear a helmet.','You have to wear helmets in the park.','We have to wear helmets in the park.','I have to wear a helmet in the park.','In the park, I have to wear a helmet.','In the park, you have to wear helmets.','In the park, we have to wear helmets.']],['어젯밤에 잠들기가 어려웠어. (have trouble, fall asleep)',['I had trouble falling asleep last night.','Last night, I had trouble falling asleep.','I had trouble in falling asleep last night.','Last night, I had trouble in falling asleep.']],['우리 주제는 뇌 건강이야. (topic, brain health)',['Our topic is brain health.','Brain health is our topic.']],['오늘 밤에 한 번 더 연습하는 것을 잊지 마. (forget, practice, one more time)',['Don’t forget to practice one more time tonight.','Don’t forget to practice tonight one more time.','Tonight, don’t forget to practice one more time.']],['꼭 제시간에 오도록 해. (make sure, come, on time)',['Make sure you come on time.','Make sure that you come on time.','Make sure to come on time.']]].map(([q,a])=>ty(q,a,'','괄호 안의 말을 써서 문장을 완성해요')),
 hpwrite:()=>Qs.pwrite().concat([
  ty('Who wanted the writer to get off the bus one stop early?',['His sister.','His sister did.','It was his sister.','The writer’s sister.','The writer’s sister did.','It was the writer’s sister.','His older sister.','His older sister did.','The writer’s older sister.','The writer’s older sister did.','The writer’s sister wanted him to.','His sister wanted him to get off the bus one stop early.','His sister wanted him to.','His sister wanted the writer to get off the bus one stop early.','The writer’s sister wanted him to get off the bus one stop early.','The writer’s sister wanted the writer to get off the bus one stop early.'],'My sister wanted me to get off the bus one stop early.','질문에 영어로 답하세요'),
  ty('How did the writer feel after two weeks?',['He felt better.','The writer felt better.','Better.','He felt better and slept well.','The writer felt better and slept well.','He felt better after two weeks.','The writer felt better after two weeks.','He felt better and slept well after two weeks.','The writer felt better and slept well after two weeks.','After two weeks, he felt better.','After two weeks, the writer felt better.','After two weeks, he felt better and slept well.','After two weeks, the writer felt better and slept well.'],'After two weeks, I felt better and slept well.','질문에 영어로 답하세요'),
  ty('휴대 전화 없이 미나와 이야기하는 것은 재미있었다. (it, fun, to, Mina, our phones)',['It was fun to talk with Mina without our phones.','It was fun to talk to Mina without our phones.','It was fun to chat with Mina without our phones.','It was fun to speak with Mina without our phones.','It was fun to speak to Mina without our phones.','Without our phones, it was fun to talk with Mina.','Without our phones, it was fun to talk to Mina.'],'It 가주어, to talk 이하가 진주어예요.','우리말에 맞게 쓰세요'),
  ty('이제 부모님은 내가 저녁 식사 후에 함께 걷기를 원하신다. (now, my parents, walk with them)',['Now my parents want me to walk with them after dinner.','My parents now want me to walk with them after dinner.','My parents want me to walk with them after dinner now.','Now, after dinner, my parents want me to walk with them.'],'my parents는 복수라서 want예요.','우리말에 맞게 쓰세요')]),
 hkey:()=>Qs.key().map(noh),
 hgram:()=>[
  mc('어법상 틀린 문장은?','My dad wants me finish my homework.',['She told me to close the door.','They asked us to help them.','I want him to come early.'],'want + 목적어 뒤에는 to + 동사원형이 와야 해요. → to finish','심화'),
  mc('It의 쓰임이 나머지와 다른 것은?','It is my new bike.',['It is fun to play chess.','It was hard to find the key.','It is good to drink water.'],'‘그것’이라는 뜻의 대명사예요. 나머지는 뒤에 진짜 주어(to부정사)가 있는 가주어예요.','심화'),
  mc('Mom told me ____ up early, and it was hard ____ that.','to get – to do',['get – to do','to get – do','getting – did'],'tell + 목적어 + to부정사, It ~ to부정사','빈칸에 차례로 알맞은 것은?'),
  mc('‘그는 우리에게 늦지 말라고 부탁했다.’를 바르게 옮긴 것은?','He asked us not to be late.',['He asked us don’t be late.','He asked not us to be late.','He didn’t ask us to be late.'],'to부정사의 부정은 to 바로 앞에 not을 써요.','심화'),
  mc('빈칸에 들어갈 수 없는 것은?\nMy teacher ____ us to read the book.','said',['told','asked','wanted'],'say는 ‘동사 + 목적어 + to부정사’ 모양으로 쓰지 않아요.','심화'),
  mc('To learn a new language is not easy.와 뜻이 같은 문장은?','It is not easy to learn a new language.',['It is not easy learn a new language.','That is not easy to learn a new language.','It is easy not to learn a new language.'],'긴 주어를 뒤로 보내고 앞에 가주어 It을 써요.','심화')],
 hgwrite:()=>Qs.gwrite().concat([
  ty('To swim in this river is dangerous.',['It is dangerous to swim in this river.','It’s dangerous to swim in this river.'],'긴 주어를 뒤로 보내고 앞에 가주어 It을 써요.','It으로 시작하는 문장으로 바꾸세요'),
  ty('My sister said to me, “Clean your room.” (tell을 써서)','My sister told me to clean my room.','tell + 목적어 + to부정사. 내 방이므로 your가 my로 바뀌어요.','to부정사를 써서 한 문장으로 바꾸세요'),
  ty('선생님은 우리에게 뛰지 말라고 말씀하셨다. (the teacher, tell, not, to, run)','The teacher told us not to run.','to부정사의 부정은 to 앞에 not을 써요.','우리말에 맞게 쓰세요'),
  ty('친구들과 함께 걷는 것은 재미있었다. (it, fun, to, walk, my friends)',['It was fun to walk with my friends.','It was fun to walk together with my friends.'],'It was + 형용사 + to + 동사원형','우리말에 맞게 쓰세요')])
});
const PICK=`# 걷기 도전의 시작
Our P.E. teacher asked us [to join*/joining] a walking challenge. She told [we/us*] to walk for 30 minutes every day. At first, [it*/that] was hard to keep this promise. I was busy with homework, and it was [easy*/easily] to take the bus. My sister wanted me [get/to get*] off the bus one stop early. It was a small change, but it [working/worked*]. I started to walk home [with*/of] my friend Mina.
# 2주 뒤의 변화
After two weeks, I felt better and [slept*/sleep] well. It was fun [talk/to talk*] with Mina without our phones. We [saw*/seen] flowers and small shops on our street for the first time. My teacher asked me [shared/to share*] my story with the class. I told my classmates to start with something [smally/small*]. “It is not necessary to walk [fast*/fastly],” I said. “[It*/That] is important to walk every day.” Now my parents [wants/want*] me to walk with them after dinner.`;
const BLANK=`# 걷기 도전의 시작
Our P.E. [teacher] asked us to join a walking challenge. She told us to walk for 30 [minutes] every day. At first, it was hard to keep this [promise]. I was busy with [homework], and it was easy to take the bus. My [sister] wanted me to get off the bus one [stop] early. It was a small [change], but it worked. I started to walk home with my [friend] Mina.
# 2주 뒤의 변화
After two [weeks], I felt better and slept well. It was [fun] to talk with Mina without our [phones]. We saw [flowers] and small shops on our street for the first time. My [teacher] asked me to share my [story] with the class. I told my [classmates] to start with something small. “It is not [necessary] to walk fast,” I said. “It is [important] to walk every day.” Now my parents want me to walk with them after [dinner].`;
const HBLANK=['to [join] a|to join a','to [keep] this|to keep this','was [busy] with|was busy with','was [easy] to|was easy to','it [worked].|it worked.','felt [better] and [slept] well|felt better and slept well','Mina [without] our|Mina without our','We [saw] |We saw ','to [share] my|to share my'].reduce((t,x)=>{const [a,b]=x.split('|');return t.replace(b,a);},BLANK);
const FIX=`# 지문 1 · 어법상 틀린 곳 네 군데
Our P.E. teacher asked [our=us=동사 asked의 목적어] to join a walking challenge. She told us [walked=to walk=tell + 목적어 + to부정사] for 30 minutes every day. At first, it was hard [keep=to keep/keeping=앞의 it은 가주어이고 진짜 주어는 to부정사로 쓴다] this promise. I was busy with homework, and it was easy to take the bus. My sister wanted [I=me=동사 wanted의 목적어] to get off the bus one stop early. It was a small change, but it worked. I started to walk home with my friend Mina.
# 지문 2 · 어법상 틀린 곳 세 군데와 내용이 맞지 않는 낱말 세 개
After two weeks, I felt [worse=better=기분이 나아졌다] and slept well. It was fun to talk with Mina [with=without=휴대 전화 없이] our phones. We saw flowers and small shops on our street for the [last=first=처음으로] time. My teacher asked [my=me=동사 asked의 목적어] to share my story with the class. I told my classmates [started=to start=tell + 목적어 + to부정사] with something small. “It is not necessary to walk fast,” I said. “It is important to walk every day.” Now my parents want me [walk=to walk=want + 목적어 + to부정사] with them after dinner.`;

/* ===== 단계 ===== */
const MID=[
{t:'어휘',d:'워크북 2~7쪽 · 62개',s:[
 ['단어 보기','발음을 듣고 뜻을 가려 봐요','2~4쪽',()=>vList()],
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~4쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','5쪽',()=>pairs(SYN)],
 ['뜻 보고 쓰기','첫 글자를 보고 영어로 써요 · 21문제','6~7쪽',()=>quiz('write')],
 ['문장·영어 풀이','문장과 영영풀이에 맞는 낱말을 골라요 · 19문제','3~7쪽',()=>quiz('fill')],
 ['어휘 시험','80점이면 통과 · 20문제','전체',()=>quiz('vtest',80)]]},
{t:'대화문',d:'새로 쓴 대화 2개',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['핵심 표현','허락을 구하고, 잊지 말라고 당부하는 말 · 4문제','새로 씀',()=>quiz('dexp')],
 ['대화 빈칸','대화에 나온 말을 써요 · 8문제','새로 씀',()=>quiz('dfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화문 시험','80점이면 통과 · 10문제','새로 씀',()=>quiz('dtest',80)]]},
{t:'본문',d:'One Stop Early · 워크북 10~14·18쪽',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','11·13쪽',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','10쪽',()=>quiz('flow')],
 ['끊어 읽고 해석하기','빗금대로 끊어 읽고 우리말을 맞춰요 · 6문제','12·14쪽',()=>quiz('chunk')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','12·14쪽',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 4문제','12·14쪽',()=>quiz('pwrite')],
 ['지문 빈칸 완성','첫 글자를 보고 18곳을 채워요','18쪽',()=>blank()]]},
{t:'문법',d:'동사 + 목적어 + to부정사 · It ~ to부정사 · 워크북 15~17쪽',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','11·13·16쪽',()=>gram()],
 ['지문 속 핵심문법','지문에서 찾아 완성해요 · 8문제','16쪽',()=>quiz('key')],
 ['어법 고르기','지문을 읽으며 15곳을 골라요','15쪽',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','17쪽',()=>fix()],
 ['문법 서술형','문장 바꿔 쓰기와 영작 · 4문제','12·14·16쪽',()=>quiz('gwrite')]]}];
/* 하: 쓰기 없이 고르고 누르기만. 뜻과 내용 파악 위주 */
const LO=[
{t:'어휘',d:'꼭 필요한 단어 30개 · 한글 뜻 위주',s:[
 ['단어 보기','소리를 듣고 뜻을 봐요','2~4쪽',()=>vList()],
 ['외우기 카드','한 묶음에 10개씩 넘겨요','2~4쪽',()=>memo()],
 ['뜻 짝짓기','영어와 우리말 뜻을 짝지어요','2~4쪽',()=>{const c=shuf(core());pairs([0,1,2].map(k=>['단어와 뜻',c.slice(k*5,k*5+5).map(w=>[w.en,w.ko])]));}],
 ['뜻 고르기','셋 가운데 알맞은 것을 골라요 · 30문제','2~4쪽',()=>quiz('lmean')],
 ['어휘 시험','한글 뜻 고르기 · 15문제 · 70점이면 통과','2~4쪽',()=>quiz('ltest',70)]]},
{t:'대화문',d:'대화 2개 · 무슨 말인지 알기',s:[
 ['대화 듣기','우리말과 함께 듣고 읽어요','새로 씀',()=>talk()],
 ['말뜻 고르기','영어 문장의 뜻을 골라요 · 8문제','새로 씀',()=>quiz('ldmean')],
 ['내용 알기','누가 무엇을 하는지 찾아요 · 6문제','새로 씀',()=>quiz('ldcheck')],
 ['대화문 시험','8문제 · 70점이면 통과','새로 씀',()=>quiz('ldtest',70)]]},
{t:'본문',d:'One Stop Early · 내용 파악 위주',s:[
 ['듣고 읽기','문장마다 해석을 봐요','11·13쪽',()=>read()],
 ['흐름 잡기','누가 무엇을 왜 했는지 · 5문제','10쪽',()=>quiz('lflow')],
 ['끊어 읽고 해석하기','우리말 조각을 순서대로 눌러요 · 6문제','12·14쪽',()=>quiz('chunk')],
 ['문장 뜻 고르기','셋 가운데 알맞은 뜻을 골라요 · 8문제','11·13쪽',()=>quiz('lsent')],
 ['내용 확인','○✕로 답해요 · 8문제','12·14쪽',()=>quiz('lcheck')]]},
{t:'문법',d:'쓰지 않고 고르고 순서 맞추기',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','11·13·16쪽',()=>gram()],
 ['무슨 뜻일까','누가 하는 일인지 살펴 뜻을 골라요 · 8문제','16쪽 활용',()=>quiz('lphr')],
 ['순서 맞추기','낱말 조각을 눌러 말을 만들어요 · 6문제','16쪽 활용',()=>quiz('lorder')],
 ['맞는 말 고르기','둘 가운데 하나를 골라요 · 6문제','15쪽',()=>quiz('lright')]]}];
/* 상: 첫 글자 힌트 없이, 문장 쓰기와 심화 문제를 더함 */
const HI=[
{t:'어휘',d:'62개 전부 · 첫 글자 힌트 없음',s:[
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~4쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','5쪽',()=>pairs(SYN)],
 ['형태 바꾸기','다른 품사로 바꿔 써요 · 6문제','5쪽',()=>quiz('hform')],
 ['뜻 보고 쓰기','글자 수만 보고 써요 · 40문제','2~7쪽',()=>quiz('hword')],
 ['문장·영어 풀이 쓰기','보기 없이 직접 써요 · 19문제','3~7쪽',()=>quiz('hfill')],
 ['어휘 시험','쓰기 30문제 · 90점이면 통과','전체',()=>quiz('htest',90)]]},
{t:'대화문',d:'대화 2개 · 문장 쓰기까지',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['대화 빈칸','힌트 없이 써요 · 8문제','새로 씀',()=>quiz('hdfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화 영작','우리말을 보고 문장을 써요 · 6문제','새로 씀',()=>quiz('hdwrite')],
 ['대화문 시험','10문제 · 90점이면 통과','새로 씀',()=>quiz('dtest',90)]]},
{t:'본문',d:'One Stop Early · 서술형 강화',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','11·13쪽',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','10쪽',()=>quiz('flow')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','12·14쪽',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 8문제','12·14쪽+새로 씀',()=>quiz('hpwrite')],
 ['지문 빈칸 완성','힌트 없이 28곳을 채워요','18쪽 확장',()=>blank(true)]]},
{t:'문법',d:'동사 + 목적어 + to부정사 · It ~ to부정사 · 심화',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','11·13·16쪽',()=>gram()],
 ['지문 속 핵심문법','힌트 없이 완성해요 · 8문제','16쪽',()=>quiz('hkey')],
 ['어법 고르기','지문을 읽으며 15곳을 골라요','15쪽',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','17쪽',()=>fix()],
 ['심화 문제','시험에 나오는 어려운 유형 · 6문제','새로 씀',()=>quiz('hgram')],
 ['문법 서술형','문장 바꿔 쓰기와 영작 · 8문제','12·14·16쪽+새로 씀',()=>quiz('hgwrite')]]}];
const LV={lo:{n:'🌱 하 · 기초',st:LO,m:'단어 30개 · 영어 쓰기 없음 · 통과 70점'},mid:{n:'🌿 중 · 기본',st:MID,m:'단어 62개 · 첫 글자 힌트를 보고 쓰기 · 통과 80점'},hi:{n:'🌳 상 · 심화',st:HI,m:'단어 62개 · 힌트 줄이고 문장 쓰기 추가 · 통과 90점'}};
const total=l=>LV[l].st.flatMap(x=>x.s).reduce((n,y)=>{const f=y[3].toString(),m=f.match(/quiz\('(\w+)'/);return n+(m?Qs[m[1]]().length:/blank\(true/.test(f)?28:/blank/.test(f)?18:/pick/.test(f)?15:/fix/.test(f)?10:/pairs\(\[/.test(f)?15:/pairs/.test(f)?10:0);},0);
const SYN=[['뜻이 같은 말',[['nowadays','these days'],['concentrate on','focus on'],['cut down on','reduce'],['topic','subject'],['give it a try','try it']]],['뜻이 반대인 말',[['get off','get on'],['forget','remember'],['healthy','unhealthy'],['connect','disconnect'],['pick up','put down']]]];
const GRAM=`<div class="card"><b>핵심문법 ① ask / want / tell + 목적어 + to부정사</b><div class="gr"><b>동사 + 목적어 + to + 동사원형</b><br>ask ~에게 …해 달라고 부탁하다<br>want ~가 …하기를 원하다<br>tell ~에게 …하라고 말하다</div><p>목적어가 to부정사의 동작을 해요.<br><b>She told us to walk.</b> 그녀는 우리에게 걸으라고 말했다. (걷는 사람은 us)</p><p>목적어 자리에 대명사가 오면 me, you, him, her, it, us, them을 써요. my classmates 같은 말도 올 수 있어요.<br>○ She told <b>us</b> to walk. &nbsp; ✕ She told we to walk.</p><p>‘~하지 말라고’는 to 바로 앞에 not을 써요.<br><b>He told me not to run.</b> 그는 나에게 뛰지 말라고 말했다.</p><p>say는 이 모양으로 쓰지 않아요.<br>✕ She said us to walk.</p></div>
 <div class="card"><b>핵심문법 ② It ~ to부정사</b><div class="gr"><b>It is + 형용사 + to + 동사원형</b> …하는 것은 ~하다<br>주어가 길어서 뒤로 보내고, 앞에 뜻이 없는 It을 써요. It은 가주어, to부정사가 진주어예요.</div><p>To walk every day is important.<br>= <b>It is important to walk every day.</b> 매일 걷는 것은 중요하다.</p><p>It 자리에 This나 That을 쓰지 않아요.</p><p>구별하기: <b>It was a small change.</b>의 It은 ‘그것’이라는 뜻의 대명사예요. 뒤에 진짜 주어(to부정사)가 없어요.</p></div>`;
/* 음원: 단어 w00~, 대화 d0-0~, 본문 s00~ (차례대로) */
const AUDIO={};const no=i=>String(i).padStart(2,'0');
ALL.forEach((w,i)=>AUDIO[w.en]='w'+no(i));D.forEach((d,i)=>d.l.forEach((x,k)=>AUDIO[x[1]]=`d${i}-${k}`));S.forEach((x,i)=>AUDIO[x[0]]='s'+no(i));
return { W, D, S, Qs, PICK, BLANK, HBLANK, FIX, GRAM, SYN, LV, total, groups, AUDIO, audioBase: 'naesin-audio/m2-mirae4/' };
} });
