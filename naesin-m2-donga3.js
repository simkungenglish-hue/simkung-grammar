/* 심쿵에듀 내신대비 단원 자료: 동아(윤정미) 중2 3과
   우리 워크북 「중2 동아 본문학습 3과」의 단어와, 새로 쓴 지문(Wheels for the Garden)·대화문·문제예요. 교과서 원문은 넣지 않아요.
   화면은 naesin-study.js 가 그려요. */
'use strict';
window.NS_PACKS = window.NS_PACKS || [];
NS_PACKS.push({ id: 'donga-m2-3', book: '동아(윤정미)', grade: '중2', lesson: '3과', title: '날씨 묻기 · 관심 말하기 · 생활 속 발명', passage: 'Wheels for the Garden · 텃밭으로 가는 바퀴',
  book_parts: { 어휘: [3, 4, 5, 7], 대화문: [2, 6], 문법: [20, 21, 22], 본문: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 23] }, make(E) {
const { shuf, mc, ox, ty, or, wr, vList, memo, pairs, quiz, talk, read, blank, gram, pick, fix } = E;
const W = [
['대화문 어휘',2,`What will ~ be like?|~은 어떨까?|What will the party be like? 파티는 어떨까?
quite|꽤, 상당히|quiet 조용한
weather forecast|일기예보|forecast 예보, 예측
Are you sure?|확실해?|확신하는지 묻는 말
both|둘 다|both + 복수명사
star player|인기 선수, 주전 선수|star 주연, 인기 있는 사람
movie|영화|see a movie 영화를 보다
right away|곧바로, 즉시|= at once
catch|(시간에 맞춰) 잡다|catch – caught – caught
only|겨우, ~밖에|only five minutes 겨우 5분
program|프로그램, 일정표|a TV program 텔레비전 프로그램
activity|활동|복수형 activities
free|무료의|‘자유로운’, ‘한가한’의 뜻도 있다
be interested in|~에 관심이 있다|in 뒤에 명사나 동명사
the most|가장 많이|much – more – most
lecture|강의, 강연|a lecture on history 역사에 관한 강의
take part in|~에 참여하다|= participate in
I can’t wait.|너무 기대된다.|기다릴 수 없을 만큼 기대될 때
change one’s mind|마음을 바꾸다|mind 마음, 생각
hurry|서두르다|Hurry up! 서둘러!`],
['본문 어휘 ①',3,`necessity|필요, 필요성|necessary 필요한
invention|발명, 발명품|invent 발명하다 / inventor 발명가
volcano|화산|an active volcano 활화산
explode|폭발하다|explosion 폭발 (명사)
create|만들어 내다, 창조하다|= make
huge|거대한|= very big
ash|재|a cloud of ash 구름처럼 피어오른 재
crop|농작물|crops failed 농사를 망쳤다
fail|실패하다, (농사가) 안되다|↔ succeed 성공하다
around the world|전 세계에서|= all over the world
as a result|그 결과|result 결과
surprisingly|놀랍게도|surprising 놀라운
make A difficult|A를 어렵게 만들다|make + 목적어 + 형용사
in those days|그 시절에는|↔ these days 요즘
wooden|나무로 된|wood 나무 + -en
wheel|바퀴|four wheels 바퀴 네 개
without|~ 없이|↔ with ~와 함께, ~을 가지고
push forward|앞으로 밀다|forward 앞으로 ↔ backward
present-day|오늘날의, 현대의|present 현재의
century|세기, 100년|the 21st century 21세기`],
['본문 어휘 ②',4,`at that time|그때, 그 당시에|= then
retype|다시 타자하다|re- 다시 + type 타자하다
whole|전체의|the whole class 반 전체
make a mistake|실수하다|mistake 실수
typist|타자 치는 사람|type 타자하다 + -ist
solution|해결책|solve 해결하다
correct|고치다, 바로잡다|형용사로는 ‘맞는, 정확한’
paint over|~ 위에 덧칠하다|paint 페인트, 칠하다
notice|알아차리다|명사로는 ‘공지, 안내문’
soon|곧, 이내|sooner 더 빨리
pot|주전자, 단지|a pot of tea 차 한 주전자
lab|연구실, 실험실|= laboratory
machine|기계|a washing machine 세탁기
building|건물|build 짓다
disappointing|실망스러운|disappointed (사람이) 실망한
trip|(어디를 다녀오는) 이동, 여행|make a trip to ~에 다녀오다
empty|비어 있는|↔ full 가득 찬
researcher|연구원|research 연구, 연구하다
set up|설치하다|set – set – set
three times a minute|1분에 세 번|minute 분
local network|근거리 통신망|network 통신망`]
].map(([t,p,s])=>({t,p,w:s.split('\n').map(l=>{const [en,ko,n]=l.split('|');return {en,ko,n};})}));
const ALL = W.flatMap(g=>g.w);

const D = [
{t:'출발 하루 전날',f:'날씨 묻고 답하기 · 확실한지 묻기',l:[
 ['Suji','Tomorrow is the kite festival! I can’t wait.','내일이 연 축제야! 너무 기대돼.'],
 ['Ben','What will the weather be like? We need wind for our kites.','날씨가 어떨까? 우리 연에는 바람이 필요하잖아.'],
 ['Suji','The weather forecast says it will be sunny and quite windy.','일기예보에서는 맑고 바람이 꽤 불 거래.'],
 ['Ben','Are you sure? Look at those dark clouds.','확실해? 저 먹구름 좀 봐.'],
 ['Suji','Let me check again. Yes, the clouds will be gone by tonight.','다시 확인해 볼게. 응, 구름은 오늘 밤까지 사라질 거래.'],
 ['Ben','Great! The first bus leaves at eight. Can we catch it?','좋아! 첫 버스가 여덟 시에 떠나. 우리가 그 버스를 탈 수 있을까?'],
 ['Suji','Of course. The bus stop is only five minutes from my house.','물론이지. 버스 정류장은 우리 집에서 겨우 5분 거리야.'],
 ['Ben','Perfect. Let’s finish both kites right away!','완벽해. 당장 연 두 개를 다 완성하자!']]},
{t:'금요일에 뭐 할래?',f:'관심 있는 것 말하기 · 마음 바꾸기',l:[
 ['Yuri','Tom, the book festival is this Friday. Do you have the program?','톰, 책 축제가 이번 금요일이야. 너 일정표 있어?'],
 ['Tom','Yes, here it is. Which activity do you like the most?','응, 여기 있어. 어떤 활동이 가장 마음에 들어?'],
 ['Yuri','I’m interested in drawing, so I want to go to the lecture on webtoons.','나는 그림 그리기에 관심이 있어서 웹툰 강의에 가고 싶어.'],
 ['Tom','Sounds fun! Is it free?','재미있겠다! 그거 무료야?'],
 ['Yuri','Yes, but only thirty students can take part in it.','응, 그런데 서른 명의 학생만 참여할 수 있어.'],
 ['Tom','I was going to see a movie that day, but I changed my mind. I’ll go with you.','그날 영화를 보려고 했는데 마음을 바꿨어. 너랑 같이 갈게.'],
 ['Yuri','Really? Then hurry! We have to sign up today.','정말? 그럼 서둘러! 우리 오늘 신청해야 해.'],
 ['Tom','Okay. Let’s do it now.','알았어. 지금 하자.']]}];

const S = [
['Our school garden was made by the science club last spring.','우리 학교 텃밭은 지난봄에 과학 동아리에 의해 만들어졌다.','was made by ~에 의해 만들어졌다 (수동태 과거)',1],
['It is on a hill behind the main building, and many vegetables are grown there.','텃밭은 본관 뒤 언덕에 있고, 많은 채소가 그곳에서 길러진다.','are grown 길러진다. grow – grew – grown / 누가 기르는지 중요하지 않아서 by ~가 없다',1],
['But the garden has no water tap.','하지만 텃밭에는 수도가 없다.','has no + 명사 ~이 없다 / water tap 수도(꼭지)'],
['Every day, we had to carry heavy water bottles up the hill.','날마다 우리는 무거운 물병을 언덕 위로 날라야 했다.','had to + 동사원형 ~해야 했다 / up the hill 언덕 위로',2],
['On hot days, we had to go up and down again and again, and everyone was tired.','더운 날에는 몇 번이고 오르내려야 했고, 모두 지쳤다.','had to go 가야 했다 / again and again 몇 번이고 / everyone은 단수로 쓴다',2],
['Then, one week in July, nobody watered the garden.','그러다가 7월의 어느 한 주 동안 아무도 텃밭에 물을 주지 않았다.','nobody 아무도 ~않다. 뒤에 not을 또 쓰지 않는다 / water 물을 주다 (동사)'],
['As a result, the tomatoes died, and we had to find a solution.','그 결과 토마토가 죽었고, 우리는 해결책을 찾아야 했다.','As a result 그 결과 / had to find 찾아야 했다 / solution 해결책',2],
['A few days later, I noticed my grandma’s old suitcase at home.','며칠 뒤 집에서 할머니의 낡은 여행 가방이 내 눈에 들어왔다.','notice 알아차리다 / grandma’s 할머니의'],
['It was huge, but she moved it easily because it had wheels.','그것은 거대했지만 바퀴가 있어서 할머니는 그것을 쉽게 옮기셨다.','It, it = 여행 가방 / easily 쉽게 (동사 moved를 꾸민다)'],
['“Our water bottles need wheels, too!” I thought.','“우리 물병에도 바퀴가 필요해!”라고 나는 생각했다.','think의 과거형은 thought'],
['My friend Daon and I made a wooden cart for the bottles.','내 친구 다온이와 나는 물병을 실을 나무 수레를 만들었다.','wooden 나무로 된 / make의 과거형은 made'],
['Its wheels were taken from an old office chair.','수레의 바퀴는 낡은 사무용 의자에서 떼어졌다.','were taken 떼어졌다. take – took – taken / Its = 수레의',1],
['The first cart was too weak, so we had to build it again.','첫 번째 수레는 너무 약해서 우리는 그것을 다시 만들어야 했다.','too weak 너무 약한 / had to build 만들어야 했다',2],
['The second one was stronger, and all the bottles were carried in one trip!','두 번째 수레는 더 튼튼했고, 모든 물병이 한 번에 옮겨졌다!','one = cart / were carried 옮겨졌다 / in one trip 한 번 다녀오는 것으로',1],
['Now, the cart is used by the whole school.','이제 그 수레는 학교 전체에 의해 쓰인다.','is used by ~에 의해 쓰인다 (수동태 현재)',1],
['We don’t have to carry heavy bottles by hand anymore.','우리는 더 이상 무거운 병을 손으로 나를 필요가 없다.','don’t have to ~할 필요가 없다 (‘~하면 안 된다’가 아니다)',2],
['Daon only has to push the cart forward, and the garden is green again.','다온이는 수레를 앞으로 밀기만 하면 되고, 텃밭은 다시 푸르다.','only has to ~하기만 하면 된다 / Daon은 한 사람의 이름이라 has to',2],
['A small problem created a great invention!','작은 문제 하나가 멋진 발명품을 만들어 냈다!','create 만들어 내다 / invention 발명품']];

const word=en=>ALL.find(w=>w.en===en);
/* 다르게 써도 맞는 말 */
const ALSO={'What will ~ be like?':['What’ll ~ be like?'],'weather forecast':['the weather forecast'],'star player':['starting player'],movie:['film'],only:['just'],program:['programme'],'the most':['most'],'be interested in':['have an interest in'],'I can’t wait.':['I cannot wait.','I can not wait.'],'change one’s mind':['change my mind','change your mind'],hurry:['hurry up','rush'],explode:['erupt','blow up'],huge:['vast','enormous'],ash:['ashes'],crop:['crops'],'around the world':['across the world','all over the world'],'present-day':['present','modern'],'at that time':['at the time','in those days','then'],'in those days':['at that time'],retype:['re-type'],create:['make','invent'],notice:['detect'],'make A difficult':['make A hard'],whole:['total','entire'],correct:['fix'],pot:['jar','pitcher','jug'],necessity:['need'],soon:['shortly'],lecture:['lesson'],lab:['laboratory'],trip:['tour','travel'],empty:['blank','vacant'],'set up':['put up','install'],'take part in':['participate in'],'right away':['at once'],'three times a minute':['three times per minute','3 times a minute','3 times per minute'],'local network':['local area network'],'make a mistake':['make mistakes']};
const more=(q,w)=>ALSO[w.en]?{...q,a:[].concat(q.a,ALSO[w.en])}:q, wk=w=>{const q=more(wr(w.ko,w.en),w);return {...q,h:(q.h||'').replace('~ _','~')};};
/* 뜻이 비슷한 말끼리는 서로 틀린 보기로 나오지 않게 해요 */
const NEAR=[['at that time','in those days'],['right away','soon'],['invention','create']];
const far=(w,x)=>x.ko!==w.ko&&!NEAR.some(p=>p.includes(w.en)&&p.includes(x.en));
/* 앞말과 뒷말을 이어 맞는 답을 모두 만들어요 */
const mix=(...p)=>p.reduce((a,b)=>a.flatMap(x=>b.map(y=>[x,y].filter(Boolean).join(' '))),['']).map(x=>x+'.');
const Qs = {
 write:()=>'quite|right away|catch|activity|weather forecast|program|Are you sure?|lecture|hurry|invention|huge|wooden|crop|without|century|whole|retype|trip|researcher|building|notice'.split('|').map(e=>wk(word(e))),
 fill:()=>[['The ____ says it will snow on Sunday.','weather forecast',['star player','local network','three times a minute']],['We have to ____. The train leaves in two minutes.','hurry',['fail','explode','retype']],['I didn’t pay for this ticket. It was ____.','free',['wooden','whole','present-day']],['My uncle gave a ____ on Korean art at the college.','lecture',['century','building','crop']],['The elephant was ____. It was bigger than our car!','huge',['empty','whole','present-day']],['The toy car can’t roll because one ____ is missing.','wheel',['century','crop','trip']],
  ['Hot rocks and smoke came out of the top of the ____.','volcano',['typist','lecture','century']],['The bottle is ____. Let’s fill it with water.','empty',['whole','disappointing','present-day']],['He ate the ____ pizza by himself, so nothing is left for us.','whole',['empty','wooden','present-day']],['You can’t make an omelet ____ eggs.','without',['between','over','around']],['I pushed the button, but the ____ didn’t work.','machine',['crop','century','trip']]].map(([q,a,w])=>mc(q,a,w,'','빈칸에 알맞은 낱말은?')).concat(
  [['to break apart suddenly with a loud sound','explode',['create','notice','retype']],['one hundred years','century',['trip','crop','lab']],['a way to end a problem','solution',['volcano','building','century']],['to see something and know that it is there','notice',['explode','fail','create']],['a person who studies something to learn new facts','researcher',['typist','star player','painter']],['made from the hard part of a tree','wooden',['empty','huge','free']],['a plant like rice or corn that farmers grow in their fields','crop',['wheel','pot','ash']],['an act of going to a place and coming back','trip',['century','building','machine']]].map(([q,a,w])=>mc(q,a,w,word(a).ko,'영어 풀이에 맞는 낱말은?'))),
 vtest:()=>{const L=shuf(ALL).slice(0,20);return L.map((w,i)=>i%2?wk(w):mc(w.en,w.ko,shuf(ALL.filter(x=>far(w,x))).slice(0,3).map(x=>x.ko),w.n,'알맞은 뜻은?'));},
 dexp:()=>[
  mc('내일 날씨가 어떨지 물을 때','What will the weather be like tomorrow?',['How was the weather yesterday?','Do you like rainy days?','Where will you go tomorrow?'],'What will ~ be like? ~은 어떨까?','알맞은 말은?'),
  mc('상대가 한 말이 확실한지 물을 때','Are you sure?',['Are you ready?','Are you tired?','Are you free?'],'sure 확신하는','알맞은 말은?'),
  mc('그림 그리기에 관심이 있다고 말할 때','I’m interested in drawing.',['I’m tired of drawing.','I have to stop drawing.','I finished drawing it.'],'be interested in ~에 관심이 있다','알맞은 말은?'),
  mc('축제가 무척 기대된다고 말할 때','I can’t wait.',['I can’t remember.','I can’t go there.','I can’t hear you.'],'기다릴 수 없을 만큼 기대된다는 뜻이에요.','알맞은 말은?')],
 dfill:()=>[
  ty('Tomorrow is the kite festival! I can’t ____.','wait','I can’t wait. 너무 기대된다.','내일이 연 축제야! 너무 기대돼.','w _'),
  ty('What will the weather be ____?','like','What will ~ be like? ~은 어떨까?','날씨가 어떨까?','l _'),
  ty('The weather ____ says it will be sunny and quite windy.',['forecast','report'],'weather forecast 일기예보','일기예보에서는 맑고 바람이 꽤 불 거래.','f _'),
  ty('Are you ____? Look at those dark clouds.',['sure','certain','positive'],'Are you sure? 확실해?','확실해? 저 먹구름 좀 봐.','s _'),
  ty('The first bus leaves at eight. Can we ____ it?',['catch','take','make'],'catch (시간에 맞춰) 잡다','첫 버스가 여덟 시에 떠나. 우리가 그 버스를 탈 수 있을까?','c _'),
  ty('I’m ____ in drawing, so I want to go to the lecture on webtoons.','interested','be interested in ~에 관심이 있다','나는 그림 그리기에 관심이 있어서 웹툰 강의에 가고 싶어.','i _'),
  ty('Yes, but only thirty students can take ____ in it.','part','take part in ~에 참여하다','응, 그런데 서른 명의 학생만 참여할 수 있어.','p _'),
  ty('I was going to see a movie that day, but I changed my ____.','mind','change one’s mind 마음을 바꾸다','그날 영화를 보려고 했는데 마음을 바꿨어.','m _')],
 dorder:()=>D.map(d=>({k:'or',col:1,q:d.t,sub:'대화가 자연스럽게 이어지도록 순서대로 눌러요',a:d.l.map(x=>x[0]+': '+x[1]).join('\n'),t:d.l.map(x=>x[0]+': '+x[1]),n:''})),
 dtest:()=>[
  mc('A: What will the weather be like this weekend?\nB: ____','It will be cold and windy.',['It was sunny last weekend.','I like cold weather.','I’m going to the beach.'],'앞으로의 날씨를 물었으니 It will be ~로 답해요.','알맞은 대답은?'),
  mc('A: Our school library opens at five in the morning.\nB: ____','Are you sure? That’s too early.',['I’m five years old.','It will be rainy.','It’s in my bag.'],'들은 말이 확실한지 되물어요.','알맞은 대답은?'),
  mc('A: What are you interested in?\nB: ____','I’m interested in cooking.',['I’m in the kitchen now.','It will be sunny.','Yes, that’s right.'],'관심 있는 것을 묻고 답하는 말이에요.','알맞은 대답은?'),
  mc('A: ____\nB: Okay, let’s hurry!','The bus is coming! It leaves in one minute.',['How was the lecture yesterday?','What is your favorite food?','I’m interested in old machines.'],'서두르자고 답했으니 시간이 없다는 말이 앞에 와야 해요.','알맞은 말은?'),
  mc('수지와 벤이 내일 가는 곳은?','연 축제',['책 축제','음악회','운동회'],'Tomorrow is the kite festival!','대화 「출발 하루 전날」'),
  mc('벤이 일기예보를 믿지 못한 까닭은?','먹구름이 보여서',['바람이 불지 않아서','비를 맞아서','버스를 놓쳐서'],'Look at those dark clouds.','대화 「출발 하루 전날」'),
  mc('유리가 가고 싶어 하는 강의는 무엇에 관한 것인가요?','웹툰',['영화','우주','요리'],'the lecture on webtoons','대화 「금요일에 뭐 할래?」'),
  mc('톰이 금요일에 원래 하려던 일은?','영화 보기',['그림 그리기','책 사기','연 만들기'],'I was going to see a movie that day','대화 「금요일에 뭐 할래?」'),
  mc('두 대화에 모두 나오는 낱말은?','only',['forecast','lecture','kite'],'only five minutes / only thirty students','두 대화를 떠올려 보세요'),
  mc('Many students took ____ in the contest.','part',['place','care','turn'],'take part in ~에 참여하다','알맞은 말은?')],
 flow:()=>[
  mc('학교 텃밭은 누가 만들었나요?','과학 동아리',['미술 동아리','선생님들','글쓴이의 할머니'],'was made by the science club','글의 흐름 ①'),
  mc('토마토가 죽은 까닭은 무엇인가요?','아무도 물을 주지 않아서',['비가 너무 많이 와서','벌레가 먹어서','날씨가 추워서'],'nobody watered the garden','글의 흐름 ②'),
  mc('수레의 바퀴는 어디에서 떼어 온 것인가요?','낡은 사무용 의자',['할머니의 여행 가방','친구의 자전거','장난감 자동차'],'Its wheels were taken from an old office chair.','글의 흐름 ③'),
  mc('It is on a hill behind the main building.','the school garden',['the office','Daon’s house','the science lab'],'언덕에 있는 학교 텃밭','설명에 맞는 것은?'),
  mc('It was very big, but it moved easily.','the writer’s grandma’s suitcase',['the first cart','the office chair','the water bottle'],'It was huge, but she moved it easily','설명에 맞는 것은?'),
  ty('We had to ____ water bottles up the hill.','carry','had to + 동사원형','한 문단으로 요약하기','c _'),
  ty('We made a ____ cart with wheels.','wooden','wooden 나무로 된','한 문단으로 요약하기','w _'),
  ty('The first cart was too ____, so we built a second one.','weak','weak 약한','한 문단으로 요약하기','w _'),
  ty('Now, the ____ school uses the cart.','whole','whole 전체의','한 문단으로 요약하기','w _')],
 chunk:()=>[['It is on a hill / behind the main building, / and many vegetables are grown there.','그것은 언덕에 있다/본관 뒤에 있는/그리고 많은 채소가 그곳에서 길러진다'],['Every day, / we had to carry / heavy water bottles / up the hill.','날마다/우리는 날라야 했다/무거운 물병을/언덕 위로'],['As a result, / the tomatoes died, / and we had to find a solution.','그 결과/토마토가 죽었다/그리고 우리는 해결책을 찾아야 했다'],['It was huge, / but she moved it easily / because it had wheels.','그것은 거대했다/하지만 할머니는 그것을 쉽게 옮기셨다/바퀴가 있었기 때문에'],['The second one was stronger, / and all the bottles were carried / in one trip!','두 번째 것은 더 튼튼했다/그리고 모든 물병이 옮겨졌다/한 번 다녀오는 것으로'],['We don’t have to carry / heavy bottles / by hand / anymore.','우리는 나를 필요가 없다/무거운 병을/손으로/더 이상']].map(([q,a])=>({k:'or',q,a:a.split('/').join(' '),t:a.split('/'),n:a.split('/').join(' / '),sub:'영어 순서대로 우리말을 눌러요'})),
 check:()=>[ox('학교 텃밭은 지난봄에 만들어졌다.','○','last spring'),ox('텃밭에는 수도가 있다.','✕','the garden has no water tap'),ox('더운 날에는 언덕을 여러 번 오르내려야 했다.','○','we had to go up and down again and again'),ox('할머니의 여행 가방에는 바퀴가 없었다.','✕','because it had wheels'),ox('글쓴이는 다온이와 함께 나무 수레를 만들었다.','○','My friend Daon and I made a wooden cart'),ox('첫 번째 수레는 아주 튼튼했다.','✕','The first cart was too weak'),ox('두 번째 수레로 모든 물병을 한 번에 옮겼다.','○','all the bottles were carried in one trip'),ox('지금은 과학 동아리만 수레를 쓴다.','✕','the cart is used by the whole school'),
  mc('It is on a hill behind the main building. 에서 It은?','the school garden',['the science club','the first cart','last spring'],'학교 텃밭','가리키는 말 찾기'),
  mc('It was huge, but she moved it easily. 에서 It은?','the suitcase',['the garden','the cart','the hill'],'할머니의 낡은 여행 가방','가리키는 말 찾기'),
  mc('She moved it easily. 에서 She는?','the writer’s grandma',['Daon','the science teacher','the writer’s sister'],'글쓴이의 할머니','가리키는 말 찾기'),
  mc('Its wheels were taken from an old office chair. 에서 Its는?','the cart’s',['the suitcase’s','the garden’s','the building’s'],'나무 수레의','가리키는 말 찾기'),
  mc('The second one was stronger. 에서 one은?','cart',['bottle','chair','trip'],'앞 문장의 The first cart와 견주는 말이에요.','가리키는 말 찾기')],
 pwrite:()=>[
  ty('Why did the tomatoes die?',mix(['Because','They died because','The tomatoes died because','It was because'],['nobody','no one'],['watered the garden','watered them','watered the tomatoes','gave them water','gave water to them','gave water to the garden','gave the tomatoes water'],['','for a week','for one week','in July','one week in July']).concat(mix(['Because','They died because','The tomatoes died because'],['they were not watered','they weren’t watered','they had no water','they didn’t have water','they did not have water','they didn’t get water','they did not get water','one week in July nobody watered the garden','one week in July no one watered the garden','the garden was not watered','the garden wasn’t watered','the garden had no water','there was no water','we didn’t water the garden','we did not water the garden','the students didn’t water the garden','the students did not water the garden']),mix(['Nobody','No one'],['watered the garden','watered them','watered the tomatoes','gave them water']),['One week in July, nobody watered the garden.']),'nobody(아무도 ~않다) 뒤에는 not을 또 쓰지 않아요.','질문에 영어로 답하세요'),
  or('이 다리는 작년에 지어졌다.','This bridge was built last year.',['This bridge','was','built','last year'],'be동사 + 과거분사. build – built – built'),
  ty('Who uses the cart now?',mix(['The whole school','The entire school'],['uses','is using'],['it','the cart'],['','now']).concat(mix(['Now,'],['the whole school'],['uses'],['it','the cart']),mix(['It is','It’s','The cart is','Now, it is','Now, the cart is'],['used by the whole school'],['','now']),['It is now used by the whole school.','The cart is now used by the whole school.','The whole school does.','The whole school.','Everyone at the school uses it.','Everyone at the school uses the cart.','Everyone at school uses it.','Everyone at school uses the cart.','Everyone in the school uses it.','Everyone in the school uses the cart.','Everybody in the school uses it.','Everybody in the school uses the cart.','Everyone at school does.','Everyone in the school does.','The entire school does.','The entire school.']),'the cart is used by the whole school를 능동태로 바꾸면 돼요.','질문에 영어로 답하세요'),
  ty('나는 그 그림을 다시 그려야 했다. (have to, draw, the picture)',['I had to draw the picture again.','I had to draw the picture once again.','I had to draw the picture once more.','I had to draw the picture one more time.'],'‘~해야 했다’는 had to + 동사원형이에요.','우리말에 맞게 쓰세요')],
 key:()=>[[0,'was made',['was created','was built'],'be동사 + 과거분사 + by ~에 의해 …되다'],[1,'are grown',['are raised'],'many vegetables는 they로 바꿀 수 있어서 are'],[11,'were taken',['were removed'],'take – took – taken'],[14,'is used',[],'‘쓰인다’는 현재의 일이라 is used'],[3,'had to carry',['needed to carry','had to bring','had to take','had to move'],'had to + 동사원형 ~해야 했다'],[12,'had to build',['had to make','needed to build','needed to make'],'had to + 동사원형 ~해야 했다'],[15,'don’t have to carry',['don’t need to carry','don’t have to move','don’t need to move'],'don’t have to ~할 필요가 없다'],[16,'has to push',['needs to push'],'Daon은 한 사람의 이름이라 has to']].map(([i,a,b,n])=>ty(S[i][0].replace(a,a.split(' ').map(()=>'____').join(' ')),[a,...b],n,S[i][1],a.split(' ').map(x=>x[0]+' _').join('  '))),
 gwrite:()=>[
  ty('My grandfather planted this tree. (수동태로)',['This tree was planted by my grandfather.','This tree was planted by my grandpa.'],'this tree를 주어로 보내고 was planted by를 써요.','문장을 바꿔 쓰세요'),
  ty('I have to wash the dishes. (과거의 일로)','I had to wash the dishes.','have to의 과거형은 had to예요.','문장을 바꿔 쓰세요'),
  ty('이 빵은 아침마다 구워진다. (this bread, bake, every morning)',['This bread is baked every morning.','Every morning, this bread is baked.','This bread is baked each morning.','Each morning, this bread is baked.'],'this bread는 it으로 바꿀 수 있고 지금의 일이라 is baked예요.','우리말에 맞게 쓰세요'),
  ty('너는 걱정할 필요가 없다. (have to, worry)','You don’t have to worry.','don’t have to ~할 필요가 없다','우리말에 맞게 쓰세요')]
};
const CORE='weather forecast,both,movie,right away,activity,free,be interested in,lecture,take part in,hurry,invention,volcano,explode,create,huge,crop,as a result,wooden,wheel,without,whole,make a mistake,solution,notice,soon,machine,building,trip,empty,researcher'.split(',');
const core=()=>ALL.filter(w=>CORE.includes(w.en));
const groups=()=>E.lv()!=='lo'?W:W.map(g=>({...g,w:g.w.filter(w=>CORE.includes(w.en))}));
const say3=(w)=>({...mc(w.en,w.ko,shuf(core().filter(x=>far(w,x))).slice(0,2).map(x=>x.ko),w.n,'알맞은 뜻은?'),en:w.en});
const len=e=>e.replace(/[A-Za-z]/g,'_ ').trim();
const wl=w=>more(ty(w.ko,w.en,w.n,'영어로 써요','글자 수  '+len(w.en)),w);
const dl=()=>D.flatMap(d=>d.l).map(x=>[x[1],x[2]]);
/* no: 틀린 보기로 나오면 뒤 문제의 답이 비치는 줄 */
const mean=(L,i,k,no=[])=>({...mc(L[i][0],L[i][1],shuf(L.filter((p,j)=>p[1]!==L[i][1]&&!no.includes(j))).slice(0,2).map(p=>p[1]),'',k),en:L[i][0]});
const noh=q=>({...q,h:''});
/* 문장 빈칸에서 다르게 써도 맞는 말 */
const FILLS={'weather forecast':['forecast','weather report'],hurry:['hurry up','rush'],lecture:['talk','class','lesson','speech'],huge:['enormous','gigantic','giant','massive','very big'],whole:['entire']};
Object.assign(Qs,{
 lmean:()=>shuf(core()).map((w,i)=>i<15?say3(w):mc(w.ko,w.en,shuf(core().filter(x=>far(w,x))).slice(0,2).map(x=>x.en),w.n,'알맞은 영어는?')),
 ltest:()=>shuf(core()).slice(0,15).map(say3),
 ldmean:()=>[0,1,2,5,6,10,12,14].map(i=>mean(dl(),i,'무슨 뜻일까요?')),
 ldcheck:()=>[
  mc('“What will the weather be like?”\n벤이 궁금해하는 것은?','날씨',['버스 시간','연의 색깔'],'weather 날씨','대화 「출발 하루 전날」'),
  mc('“It will be sunny and quite windy.”\n내일 날씨는 어떨 것 같나요?','맑고 바람이 분다',['비가 많이 온다','흐리고 눈이 온다'],'sunny 맑은 / windy 바람이 부는','대화 「출발 하루 전날」'),
  mc('“The bus stop is only five minutes from my house.”\n버스 정류장은 어디에 있나요?','수지네 집 가까이',['수지네 집에서 먼 곳','축제가 열리는 곳'],'only five minutes 겨우 5분','대화 「출발 하루 전날」'),
  mc('“I’m interested in drawing.”\n유리는 무엇에 관심이 있나요?','그림 그리기',['노래 부르기','요리하기'],'be interested in ~에 관심이 있다','대화 「금요일에 뭐 할래?」'),
  mc('“Only thirty students can take part in it.”\n강의에는 몇 명이 참여할 수 있나요?','서른 명',['세 명','열세 명'],'thirty 30 / thirteen 13','대화 「금요일에 뭐 할래?」'),
  mc('“I changed my mind. I’ll go with you.”\n톰은 어떻게 하기로 했나요?','유리와 함께 가기로 했다',['혼자 영화를 보기로 했다','집에서 쉬기로 했다'],'change one’s mind 마음을 바꾸다','대화 「금요일에 뭐 할래?」')],
 ldtest:()=>[3,7,9,13].map(i=>mean(dl(),i,'무슨 뜻일까요?',[0,5,10,14])).concat([
  mc('연 축제를 무척 기다리는 사람은?','수지',['유리','톰'],'I can’t wait.','누구일까요?'),
  mc('그림 그리기에 관심이 있는 사람은?','유리',['벤','수지'],'I’m interested in drawing','누구일까요?'),
  mc('첫 버스는 몇 시에 떠나나요?','여덟 시',['다섯 시','열 시'],'The first bus leaves at eight.','내용 알기'),
  mc('유리와 톰이 오늘 해야 하는 일은?','강의 신청하기',['영화표 사기','책 빌리기'],'We have to sign up today.','내용 알기')]),
 lflow:()=>[
  mc('학교 텃밭은 어디에 있나요?','본관 뒤 언덕',['운동장 옆','건물 옥상'],'on a hill behind the main building','글의 흐름'),
  mc('처음에 학생들은 텃밭에 줄 물을 어떻게 가져왔나요?','물병을 손으로 날랐다',['긴 호스를 썼다','빗물을 모았다'],'we had to carry heavy water bottles','글의 흐름'),
  mc('글쓴이는 무엇을 보고 바퀴를 떠올렸나요?','할머니의 여행 가방',['친구의 자전거','선생님의 자동차'],'It was huge, but she moved it easily because it had wheels.','글의 흐름'),
  mc('글쓴이와 다온이가 만든 것은?','나무 수레',['커다란 물통','새 의자'],'made a wooden cart','글의 흐름'),
  mc('지금 텃밭은 어떤가요?','다시 푸르다',['없어졌다','물에 잠겼다'],'the garden is green again','글의 흐름')],
 lsent:()=>[0,2,3,6,8,10,14,15].map(i=>mean(S,i,'무슨 뜻일까요?')),
 lcheck:()=>Qs.check().slice(0,8),
 lphr:()=>[['was made by the science club','과학 동아리에 의해 만들어졌다',['과학 동아리를 만들었다','과학 동아리에 들어갔다'],'be동사 + 과거분사 + by ~에 의해 …되다'],['are grown there','그곳에서 길러진다',['그곳에서 기른다','그곳에서 기를 것이다'],'are grown 길러진다'],['were taken from an old chair','낡은 의자에서 떼어졌다',['낡은 의자를 떼어 냈다','낡은 의자를 가져갔다'],'were taken 떼어졌다'],['is used by the whole school','학교 전체에 의해 쓰인다',['학교 전체를 쓴다','학교 전체를 썼다'],'is used 쓰인다'],['had to carry','날라야 했다',['나르고 싶었다','나를 수 있었다'],'had to ~해야 했다'],['had to build it again','그것을 다시 만들어야 했다',['그것을 다시 만들 필요가 없었다','그것을 다시 만들 수 없었다'],'had to ~해야 했다'],['don’t have to carry','나를 필요가 없다',['나르면 안 된다','날라야 한다'],'don’t have to ~할 필요가 없다'],['has to push the cart','수레를 밀어야 한다',['수레를 밀고 있다','수레를 밀 필요가 없다'],'has to ~해야 한다']].map(([q,a,w,n])=>mc(q,a,w,n,'무슨 뜻일까요?')),
 lorder:()=>[['과학 동아리에 의해 만들어졌다',['was','made','by the science club'],'be동사 + 과거분사 + by ~에 의해 …되다'],['많은 채소가 그곳에서 길러진다.',['Many vegetables','are','grown','there.'],'be동사 + 과거분사 ~되다'],['그 케이크는 우리 아빠에 의해 구워졌다.',['The cake','was','baked','by my dad.'],'주어가 동작을 받으니까 was baked예요.'],['나는 버스를 기다려야 했다.',['I','had to','wait for','the bus.'],'had to + 동사원형 ~해야 했다'],['그녀는 일찍 일어나야 한다.',['She','has to','get up','early.'],'she 뒤에는 has to'],['너는 서두를 필요가 없다.',['You','don’t','have to','hurry.'],'don’t have to ~할 필요가 없다']].map(([q,t,n])=>or(q,t.join(' '),t,n)),
 lright:()=>[
  mc('텃밭은 과학 동아리에 의해 만들어졌다.\nThe garden was ____ by the science club.','made',['making'],'텃밭은 만들어지는 것이라 was + 과거분사 made예요.','알맞은 말은?'),
  mc('많은 채소가 그곳에서 길러진다.\nMany vegetables ____ grown there.','are',['is'],'many vegetables는 they로 바꿀 수 있어서 are예요.','알맞은 말은?'),
  mc('그 수레는 학교 전체에 의해 쓰인다.\nThe cart is used ____ the whole school.','by',['to'],'by ~에 의해','알맞은 말은?'),
  mc('어제 우리는 물병을 날라야 했다.\nYesterday, we ____ carry the bottles.','had to',['have to'],'지난 일이라 had to예요.','알맞은 말은?'),
  mc('다온이는 수레를 밀어야 한다.\nDaon ____ push the cart.','has to',['have to'],'Daon은 한 사람의 이름이라 has to예요.','알맞은 말은?'),
  mc('너는 점심을 가져올 필요가 없다.\nYou ____ bring your lunch.','don’t have to',['must not'],'must not은 ‘~하면 안 된다’예요.','알맞은 말은?')],
 hform:()=>[['invent 발명하다 → 발명가 (사람)','inventor'],['explode 폭발하다 → 폭발 (명사)','explosion'],['solve 해결하다 → 해결책 (명사)','solution'],['wood 나무 → 나무로 된 (형용사)','wooden'],['necessary 필요한 → 필요 (명사)','necessity'],['surprising 놀라운 → 놀랍게도 (부사)','surprisingly']].map(([q,a])=>ty(q,a,'','형태를 바꿔 써요')),
 hword:()=>shuf(ALL).slice(0,40).map(wl),
 htest:()=>shuf(ALL).slice(0,30).map(wl),
 hfill:()=>Qs.fill().map((q,i)=>{const w=word(q.a);return i<11?ty(q.q,[q.a,...(FILLS[q.a]||[])],w.n,'우리말 뜻: '+w.ko):ty(q.q,[q.a,...({trip:['tour'],notice:['detect'],explode:['shatter']}[q.a]||[])],w.ko,'영어 풀이에 맞는 낱말을 써요','글자 수  '+len(q.a));}),
 hdfill:()=>Qs.dfill().map(noh),
 hdwrite:()=>[['날씨가 어떨까? (what, will, the weather)',['What will the weather be like?','What’ll the weather be like?']],['일기예보에서는 맑을 거라고 해. (the weather forecast, say, will, sunny)',['The weather forecast says it will be sunny.','The weather forecast says it’ll be sunny.','The weather forecast says that it will be sunny.','The weather forecast says that it’ll be sunny.','The weather forecast says the weather will be sunny.','The weather forecast says that the weather will be sunny.']],['나는 그림 그리기에 관심이 있어. (interested, drawing)',['I’m interested in drawing.','I am interested in drawing.','I’m interested in drawing pictures.','I am interested in drawing pictures.']],['서른 명의 학생만 그것에 참여할 수 있어. (only, thirty, take part in)',['Only thirty students can take part in it.','Only 30 students can take part in it.','Only thirty students can take part in that.']],['나는 마음을 바꿨어. (change, mind)',['I changed my mind.','I’ve changed my mind.','I have changed my mind.']],['우리는 오늘 신청해야 해. (have to, sign up)',['We have to sign up today.','Today, we have to sign up.','We have to sign up for it today.']]].map(([q,a])=>ty(q,a,'','괄호 안의 말을 써서 문장을 완성해요 (모양을 바꿔야 할 수도 있어요)')),
 hpwrite:()=>Qs.pwrite().concat([
  ty('Where is the school garden?',mix(['It is','It’s','The school garden is','The garden is','The school’s garden is',''],['on a hill behind the main building','on the hill behind the main building','behind the main building on a hill','on a hill','on the hill','behind the main building']).map(x=>x[0].toUpperCase()+x.slice(1)),'on a hill behind the main building 본관 뒤 언덕에','질문에 영어로 답하세요'),
  ty('What were the cart’s wheels taken from?',mix(['They were taken from','The wheels were taken from','The cart’s wheels were taken from','Its wheels were taken from','From',''],['an old office chair','an office chair','an old chair']).map(x=>x[0].toUpperCase()+x.slice(1)),'수동태로 물었으니 were taken으로 답해요.','질문에 영어로 답하세요'),
  ty('첫 번째 수레는 너무 약해서 우리는 그것을 다시 만들어야 했다. (the first cart, too, so, build)',['The first cart was too weak, so we had to build it again.','The first cart was too weak, so we had to rebuild it.','The first cart was too weak, so we had to build it once again.','The first cart was too weak, so we had to build it once more.'],'앞은 까닭, so 뒤는 결과예요. had to + 동사원형','우리말에 맞게 쓰세요'),
  ty('우리는 더 이상 무거운 병을 손으로 나를 필요가 없다. (have to, carry, by hand, anymore)',mix(['We don’t have to carry'],['heavy bottles','the heavy bottles'],['by hand anymore','by hand any more','anymore by hand']),'don’t have to ~할 필요가 없다 / anymore 더 이상','우리말에 맞게 쓰세요')]),
 hkey:()=>Qs.key().map(noh),
 hgram:()=>[
  mc('어법상 틀린 문장은?','Did you had to wait for a long time?',['She had to leave early yesterday.','He doesn’t have to cook today.','Do they have to wear a uniform?'],'Did로 물으면 뒤에는 동사원형 have to를 써요. had → have','심화'),
  mc('어법상 틀린 문장은?','The train was arrived at noon.',['The window was broken by the ball.','English is spoken in many countries.','These cookies were baked this morning.'],'arrive(도착하다)는 목적어가 없는 동사라 수동태로 쓰지 않아요. was arrived → arrived','심화'),
  mc('You ____ bring any food. We already have enough for everyone.','don’t have to',['have to','must','has to'],'음식이 충분하니 ‘가져올 필요가 없다’가 알맞아요.','빈칸에 알맞은 것은?'),
  mc('These photos ____ by my aunt last week, and she ____ this one yesterday.','were taken – took',['took – was taken','was taken – took','were taken – was taken'],'사진은 찍히는 것이라 were taken, 이모는 직접 찍는 사람이라 took이에요.','빈칸에 차례로 알맞은 것은?'),
  mc('by 뒤의 말까지 함께 빼도 뜻이 잘 통하는 문장은?','My bike was stolen by someone.',['This poem was written by my sister.','The soup was made by Minho.','The picture was painted by my uncle.'],'누가 했는지 모르거나 중요하지 않으면 by ~를 빼요. 나머지는 누가 했는지 알려 주는 말이라 빼면 그 내용이 사라져요.','심화'),
  mc('____ this chair made by your brother?','Was',['Did','Does','Were'],'수동태의 의문문은 be동사를 주어 앞으로 보내요. this chair는 it으로 바꿀 수 있어서 Was예요.','빈칸에 알맞은 것은?')],
 hgwrite:()=>Qs.gwrite().concat([
  ty('This room was cleaned by the students. (부정문으로)',['This room was not cleaned by the students.','This room wasn’t cleaned by the students.'],'수동태의 부정문은 be동사 뒤에 not을 써요.','문장을 바꿔 쓰세요'),
  ty('She has to wear glasses. (의문문으로)','Does she have to wear glasses?','Does + 주어 + have to ~?','문장을 바꿔 쓰세요'),
  ty('이 편지들은 우리 할머니에 의해 쓰였다. (these letters, write, my grandmother)',['These letters were written by my grandmother.','These letters were written by my grandma.'],'write – wrote – written. these letters는 they로 바꿀 수 있어서 were','우리말에 맞게 쓰세요'),
  ty('그는 어제 학교에 갈 필요가 없었다. (have to, go to school)',['He didn’t have to go to school yesterday.','He did not have to go to school yesterday.','Yesterday, he didn’t have to go to school.','Yesterday, he did not have to go to school.'],'‘~할 필요가 없었다’는 didn’t have to예요.','우리말에 맞게 쓰세요')])
});
const PICK=`# 물병과 언덕
Our school garden [was made*/made] by the science club last spring. It is on a hill behind the main building, and many vegetables [is/are*] grown there. But the garden [has*/have] no water tap. Every day, we had to [carried/carry*] [heavy*/heavily] water bottles up the hill. On hot days, we [has/had*] to go up and down again and again, and everyone [was*/were] tired. Then, one week in July, nobody [watered*/didn’t water] the garden. As a result, the tomatoes died, and we had to [found/find*] a solution.
# 바퀴 달린 수레
A few days later, I noticed my [grandma/grandma’s*] old suitcase at home. It was huge, but she moved it [easily*/easy] because it had wheels. “Our water bottles need wheels, too!” I thought. My friend Daon and I [made*/making] a wooden cart for the bottles. Its wheels were [took/taken*] from an old office chair. The first cart was too weak, so we had to build it again. The second one was stronger, and all the bottles [were carried*/carried] in one trip! Now, the cart is [using/used*] by the whole school. We don’t have to carry heavy bottles by hand anymore. Daon only [has*/have] to push the cart forward, and the garden is green again. A small problem created a great invention!`;
const BLANK=`# 물병과 언덕
Our school garden was made by the science [club] last [spring]. It is on a hill behind the main [building], and many vegetables are grown there. But the garden has no water tap. Every day, we had to carry heavy water bottles up the hill. On [hot] days, we had to go up and down again and again, and everyone was [tired]. Then, one week in July, nobody watered the garden. As a [result], the tomatoes [died], and we had to find a [solution].
# 바퀴 달린 수레
A few days later, I [noticed] my grandma’s old [suitcase] at home. It was [huge], but she moved it [easily] because it had wheels. “Our water bottles need wheels, too!” I thought. My friend Daon and I made a [wooden] cart for the bottles. Its wheels were taken from an old [office] [chair]. The first cart was too [weak], so we had to build it again. The second one was [stronger], and all the bottles were carried in one trip! Now, the cart is used by the [whole] school. We don’t have to carry heavy bottles by [hand] anymore. Daon only has to push the cart [forward], and the garden is green again. A small problem created a great [invention]!`;
const HBLANK=['are [grown] there|are grown there','July, [nobody] watered|July, nobody watered','the [tomatoes] [died]|the tomatoes [died]','at [home].|at home.','[because] it had|because it had','I [thought].|I thought.','My [friend] Daon|My friend Daon','to [build] it|to build it','is [used] by|is used by','is [green] again|is green again'].reduce((t,x)=>{const [a,b]=x.split('|');return t.replace(b,a);},BLANK);
const FIX=`# 지문 1 · 텃밭에 물을 나르던 때의 이야기예요 · 어법상 틀린 곳 다섯 군데
Our school garden was [make=made=be동사 + 과거분사] by the science club last spring. It is on a hill behind the main building, and many vegetables [is=are/were=many vegetables는 they로 바꿀 수 있다] grown there. But the garden has no water tap. Every day, we had to [carried=carry=had to 뒤에는 동사원형] heavy water bottles up the hill. On hot days, we had to go up and down again and again, and everyone [were=was=everyone은 단수로 쓴다] tired. Then, one week in July, nobody watered the garden. As a result, the tomatoes [dying=died=문장의 동사가 필요하다], and we had to find a solution.
# 지문 2 · 어법상 틀린 곳 세 군데와 내용이 맞지 않는 낱말 두 개
A few days later, I noticed my grandma’s [new=old=낡은 여행 가방] suitcase at home. It was huge, but she moved it easily because it had wheels. “Our water bottles need wheels, too!” I thought. My friend Daon and I made a wooden cart for the bottles. Its wheels were [took=taken=take – took – taken] from an old office chair. The first cart was too [strong=weak=약해서 다시 만들어야 했다], so we had to build it again. The second one was stronger, and all the bottles were carried in one trip! Now, the cart is [using=used=수레는 쓰이는 것] by the whole school. We don’t have to carry heavy bottles by hand anymore. Daon only [have=has=Daon은 한 사람의 이름] to push the cart forward, and the garden is green again. A small problem created a great invention!`;

/* ===== 단계 ===== */
const MID=[
{t:'어휘',d:'워크북 2~7쪽 · 61개',s:[
 ['단어 보기','발음을 듣고 뜻을 가려 봐요','2~4쪽',()=>vList()],
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~4쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','5쪽',()=>pairs(SYN)],
 ['뜻 보고 쓰기','첫 글자를 보고 영어로 써요 · 21문제','6~7쪽',()=>quiz('write')],
 ['문장·영어 풀이','문장과 영영풀이에 맞는 낱말을 골라요 · 19문제','3~7쪽',()=>quiz('fill')],
 ['어휘 시험','80점이면 통과 · 20문제','전체',()=>quiz('vtest',80)]]},
{t:'대화문',d:'새로 쓴 대화 2개',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['핵심 표현','앞으로의 날씨를 묻고, 관심 있는 것을 말해요 · 4문제','새로 씀',()=>quiz('dexp')],
 ['대화 빈칸','들은 말을 써요 · 8문제','새로 씀',()=>quiz('dfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화문 시험','80점이면 통과 · 10문제','새로 씀',()=>quiz('dtest',80)]]},
{t:'본문',d:'Wheels for the Garden · 새로 쓴 지문',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['끊어 읽고 해석하기','빗금대로 끊어 읽고 우리말을 맞춰요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 4문제','새로 씀',()=>quiz('pwrite')],
 ['지문 빈칸 완성','첫 글자를 보고 21곳을 채워요','새로 씀',()=>blank()]]},
{t:'문법',d:'수동태 · have to · 워크북 20~22쪽',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','9·12·15·21쪽',()=>gram()],
 ['지문 속 핵심문법','지문에서 찾아 완성해요 · 8문제','새로 씀',()=>quiz('key')],
 ['어법 고르기','지문을 읽으며 16곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['문법 서술형','문장 바꾸기와 영작 · 4문제','새로 씀',()=>quiz('gwrite')]]}];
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
{t:'본문',d:'Wheels for the Garden · 내용 파악 위주',s:[
 ['듣고 읽기','문장마다 해석을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','무슨 문제를 어떻게 풀었는지 · 5문제','새로 씀',()=>quiz('lflow')],
 ['끊어 읽고 해석하기','우리말 조각을 순서대로 눌러요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['문장 뜻 고르기','셋 가운데 알맞은 뜻을 골라요 · 8문제','새로 씀',()=>quiz('lsent')],
 ['내용 확인','○✕로 답해요 · 8문제','새로 씀',()=>quiz('lcheck')]]},
{t:'문법',d:'쓰지 않고 고르고 순서 맞추기',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','9·12·15·21쪽',()=>gram()],
 ['무슨 뜻일까','‘~되다’와 ‘~해야 한다’의 뜻을 골라요 · 8문제','새로 씀',()=>quiz('lphr')],
 ['순서 맞추기','낱말 조각을 눌러 문장을 만들어요 · 6문제','새로 씀',()=>quiz('lorder')],
 ['맞는 말 고르기','둘 가운데 하나를 골라요 · 6문제','새로 씀',()=>quiz('lright')]]}];
/* 상: 첫 글자 힌트 없이, 문장 쓰기와 심화 문제를 더함 */
const HI=[
{t:'어휘',d:'61개 전부 · 첫 글자 힌트 없음',s:[
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~4쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','5쪽',()=>pairs(SYN)],
 ['형태 바꾸기','명사형·형용사형·부사형으로 바꿔 써요 · 6문제','5쪽',()=>quiz('hform')],
 ['뜻 보고 쓰기','글자 수만 보고 써요 · 40문제','2~7쪽',()=>quiz('hword')],
 ['문장·영어 풀이 쓰기','보기 없이 직접 써요 · 19문제','3~7쪽',()=>quiz('hfill')],
 ['어휘 시험','쓰기 30문제 · 90점이면 통과','전체',()=>quiz('htest',90)]]},
{t:'대화문',d:'대화 2개 · 문장 쓰기까지',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['대화 빈칸','힌트 없이 써요 · 8문제','새로 씀',()=>quiz('hdfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화 영작','우리말을 보고 문장을 써요 · 6문제','새로 씀',()=>quiz('hdwrite')],
 ['대화문 시험','10문제 · 90점이면 통과','새로 씀',()=>quiz('dtest',90)]]},
{t:'본문',d:'Wheels for the Garden · 서술형 강화',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 8문제','새로 씀',()=>quiz('hpwrite')],
 ['지문 빈칸 완성','힌트 없이 31곳을 채워요','새로 씀',()=>blank(true)]]},
{t:'문법',d:'수동태 · have to · 심화',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','9·12·15·21쪽',()=>gram()],
 ['지문 속 핵심문법','힌트 없이 완성해요 · 8문제','새로 씀',()=>quiz('hkey')],
 ['어법 고르기','지문을 읽으며 16곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['심화 문제','시험에 나오는 어려운 유형 · 6문제','새로 씀',()=>quiz('hgram')],
 ['문법 서술형','문장 바꾸기와 영작 · 8문제','새로 씀',()=>quiz('hgwrite')]]}];
const LV={lo:{n:'🌱 하 · 기초',st:LO,m:'단어 30개 · 영어 쓰기 없음 · 통과 70점'},mid:{n:'🌿 중 · 기본',st:MID,m:'단어 61개 · 첫 글자 힌트를 보고 쓰기 · 통과 80점'},hi:{n:'🌳 상 · 심화',st:HI,m:'단어 61개 · 힌트 줄이고 문장 쓰기 추가 · 통과 90점'}};
const total=l=>LV[l].st.flatMap(x=>x.s).reduce((n,y)=>{const f=y[3].toString(),m=f.match(/quiz\('(\w+)'/);return n+(m?Qs[m[1]]().length:/blank\(true/.test(f)?31:/blank/.test(f)?21:/pick/.test(f)?16:/fix/.test(f)?10:/pairs\(\[/.test(f)?15:/pairs/.test(f)?10:0);},0);
const SYN=[['뜻이 같은 말',[['take part in','participate in'],['right away','at once'],['huge','very big'],['lab','laboratory'],['around the world','all over the world']]],['뜻이 반대인 말',[['empty','full'],['fail','succeed'],['with','without'],['forward','backward'],['in those days','these days']]]];
const GRAM=`<div class="card"><b>핵심문법 ① 수동태 (~되다, ~당하다)</b><div class="gr"><b>be동사 + 과거분사 (+ by 행위자)</b><br>주어가 동작을 직접 하지 않고 받을 때 써요. 시제와 수는 be동사로 나타내요.</div><p>능동태 <b>The whole school uses the cart.</b> 학교 전체가 수레를 쓴다.<br>수동태 <b>The cart is used by the whole school.</b> 수레는 학교 전체에 의해 쓰인다.</p><p>· 현재: am / are / is + 과거분사 &nbsp; <b>Many vegetables are grown there.</b><br>· 과거: was / were + 과거분사 &nbsp; <b>The garden was made last spring.</b></p><p>· 부정문: be동사 + not + 과거분사 &nbsp; <b>It was not made by me.</b><br>· 의문문: be동사 + 주어 + 과거분사 ~? &nbsp; <b>Was it made by Daon?</b></p><p>누가 했는지 모르거나 중요하지 않으면 by ~를 쓰지 않아요.<br><b>My bag was stolen.</b> 내 가방이 도난당했다.</p><p>arrive, happen처럼 목적어가 없는 동사는 수동태로 쓰지 않아요.<br><b>The bus arrived late.</b> ○ &nbsp; The bus was arrived late. ✕</p></div>
 <div class="card"><b>핵심문법 ② have to (~해야 한다)</b><div class="gr"><b>have / has to + 동사원형</b><br>he, she, it으로 바꿀 수 있는 주어에는 has to를 써요. 과거의 일은 주어와 상관없이 had to예요.</div><p><b>Daon has to push the cart.</b> 다온이는 수레를 밀어야 한다.<br><b>We had to carry heavy bottles.</b> 우리는 무거운 병을 날라야 했다.</p><p>must도 ‘~해야 한다’이지만 과거형이 없어서, 과거는 had to로 써요.</p><p>· 부정문: don’t / doesn’t / didn’t have to ~할 필요가 없다(없었다)<br><b>We don’t have to carry them.</b> 우리는 그것들을 나를 필요가 없다.<br>· 의문문: Do / Does / Did + 주어 + have to ~?<br><b>Does he have to go now?</b> 그는 지금 가야 하니?</p><p>구별하기: must not은 ‘~하면 안 된다’예요.<br><b>You don’t have to run.</b> 뛸 필요가 없다. &nbsp; <b>You must not run.</b> 뛰면 안 된다.</p></div>`;
/* 음원: 단어 w00~, 대화 d0-0~, 본문 s00~ (차례대로) */
const AUDIO={};const no=i=>String(i).padStart(2,'0');
ALL.forEach((w,i)=>AUDIO[w.en]='w'+no(i));D.forEach((d,i)=>d.l.forEach((x,k)=>AUDIO[x[1]]=`d${i}-${k}`));S.forEach((x,i)=>AUDIO[x[0]]='s'+no(i));
return { W, D, S, Qs, PICK, BLANK, HBLANK, FIX, GRAM, SYN, LV, total, groups, AUDIO, audioBase: 'naesin-audio/m2-donga3/' };
} });
