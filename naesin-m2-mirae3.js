/* 심쿵에듀 내신대비 단원 자료: 미래엔(문영인) 중2 3과
   우리 워크북 「중2 미래엔 본문학습 3과」의 단어·새로 쓴 지문(Lines and Dots)·문제와, 새로 쓴 대화문이에요. 교과서 원문은 넣지 않아요.
   화면은 naesin-study.js 가 그려요. */
'use strict';
window.NS_PACKS = window.NS_PACKS || [];
NS_PACKS.push({ id: 'mirae-m2-3', book: '미래엔(문영인)', grade: '중2', lesson: '3과', title: '더 나은 것 고르기 · 화가와 그림', passage: 'Lines and Dots · 선과 점',
  book_parts: { 어휘: [3, 4, 5, 7], 대화문: [2, 6], 문법: [15, 16, 17], 본문: [8, 9, 10, 11, 12, 13, 14, 18] }, make(E) {
const { shuf, mc, ox, ty, or, wr, vList, memo, pairs, quiz, talk, read, blank, gram, pick, fix } = E;
const W = [
['대화문 어휘',2,`need a change|변화가 필요하다|change 변화
work out|운동하다|= exercise
during the week|주중에, 평일에|on weekends 주말에
Which is better, A or B?|A와 B 중 어느 것이 더 낫니?|선호를 묻는 말
helpful for|~에 도움이 되는|help 돕다 + -ful
mind|마음, 정신|the mind and the body 몸과 마음
inside|안에서, 실내에서|↔ outside 밖에서
rainy|비가 오는|rain 비 + -y
artwork|미술 작품|= a work of art
a bit|약간, 조금 (= a little)|a bit tired 조금 피곤한
strange|이상한, 낯선|stranger 낯선 사람
upside down|거꾸로, 뒤집혀|stand upside down 거꾸로 서다
Why do you think so?|왜 그렇게 생각하니?|이유를 묻는 말
I see your point.|네 말뜻은 알겠어.|point 의견, 요점
unique|독특한|= special
differently|다르게|different 다른 + -ly
must-see|꼭 봐야 할 것|It’s a must-see.
musician|음악가|music 음악
closely|가까이에서, 자세히|close 가까운 + -ly / look closely 자세히 보다
standing ticket|입석표|stand 서다`],
['본문 어휘 ①',3,`master|대가, 거장|a master of art 미술의 거장
century|세기, 100년|the 19th century 19세기
confuse A with B|A를 B와 혼동하다|confusing 헷갈리는
mix up|혼동하다, 뒤섞다|= confuse
tell A apart|A를 구별하다|tell the twins apart 쌍둥이를 구별하다
differ in|~에 있어서 다르다|difference 차이
similar|비슷한, 닮은|similarity 유사점
subject|(그림의) 대상, 주제|‘과목’이라는 뜻도 있다
focus on|~에 초점을 맞추다|focus 초점
nature|자연|natural 자연의
landscape|풍경, 풍경화|paint a landscape 풍경화를 그리다
water lily|수련|복수형 water lilies
series|연작, 시리즈|단수와 복수의 모양이 같다
light|(색이) 연한, 밝은|↔ dark 어두운, 짙은
instead|대신에|instead of ~ 대신에
realize|깨닫다, 알아차리다|realize that ~라는 것을 깨닫다
exhibit|전시회, 전시하다|= exhibition
praise|칭찬하다|praise A for B B 때문에 A를 칭찬하다
probably|아마|maybe보다 가능성이 높을 때 쓴다
choice|선택|choose 선택하다`],
['본문 어휘 ②',4,`starry|별이 빛나는|star 별 + -y
painting|그림|paint 그리다, 물감
be painted by|~에 의해 그려지다|by 뒤에 그린 사람
at that time|그 당시에|= then
stay at|~에 머무르다|stay at a hospital 병원에 머무르다
hospital|병원|in the hospital 입원 중인
south|남쪽|↔ north 북쪽
thick|두꺼운|↔ thin 얇은
brush|붓|동사로는 ‘솔질하다’
alive|살아 있는|look alive 살아 있는 듯 보이다
village|마을|a quiet village 조용한 마을
below|아래에|↔ above 위에
be kept|보관되다|keep – kept – kept
finish|끝내다, 완성하다|be finished 완성되다
rest|쉬다|명사로는 ‘휴식’
be made with|~로 만들어지다|with 뒤에 도구나 재료
dot|점|many small dots 수많은 작은 점
stand close to|~에 가까이 서다|close 가까이
step back|뒤로 물러서다|step 걸음, 발을 내디디다
spend A on B|A(시간·돈)를 B에 쓰다|spend – spent – spent`]
].map(([t,p,s])=>({t,p,w:s.split('\n').map(l=>{const [en,ko,n]=l.split('|');return {en,ko,n};})}));
const ALL = W.flatMap(g=>g.w);

const D = [
{t:'토요일에 공부할 곳',f:'더 나은 것 묻기 · 이유 묻기',l:[
 ['Sora','I always study in my room during the week. I need a change.','나는 평일에 늘 내 방에서 공부해. 변화가 필요해.'],
 ['Eric','Then let’s study in a different place this Saturday.','그럼 이번 토요일에는 다른 곳에서 공부하자.'],
 ['Sora','Good idea! Which is better, the park or the library?','좋은 생각이야! 공원과 도서관 중 어느 곳이 더 나아?'],
 ['Eric','I think the library is better.','나는 도서관이 더 낫다고 생각해.'],
 ['Sora','Hmm, why do you think so?','음, 왜 그렇게 생각해?'],
 ['Eric','It will be rainy on Saturday, so we should stay inside.','토요일에는 비가 올 거라서 실내에 있는 게 좋겠어.'],
 ['Sora','I see your point. Let’s meet at the library at ten.','네 말뜻은 알겠어. 도서관에서 열 시에 만나자.'],
 ['Eric','Great. Let’s take short breaks, too. They’re helpful for the mind.','좋아. 짧은 휴식도 갖자. 그것들은 마음에 도움이 돼.']]},
{t:'사진 대회에 낼 사진',f:'더 나은 것 묻기 · 상대의 의견 이해하기',l:[
 ['Yuna','I want to enter the photo contest. Which is better, the beach photo or the cat photo?','나 사진 대회에 나가고 싶어. 바닷가 사진과 고양이 사진 중 어느 것이 더 나아?'],
 ['Ben','I think the cat photo is better.','나는 고양이 사진이 더 낫다고 생각해.'],
 ['Yuna','Really? Why do you think so? It looks a bit strange.','정말? 왜 그렇게 생각해? 그건 조금 이상해 보여.'],
 ['Ben','It’s unique. The cat is upside down!','독특하잖아. 고양이가 거꾸로 있어!'],
 ['Yuna','Look closely. It’s just lying on its back.','자세히 봐. 그냥 등을 대고 누워 있는 거야.'],
 ['Ben','That’s the fun part. Everyone will see the photo differently.','그게 재미있는 점이야. 모두가 그 사진을 다르게 볼 거야.'],
 ['Yuna','I see your point. I’ll send the cat photo.','네 말뜻은 알겠어. 고양이 사진을 보낼게.']]}];

const S = [
['The Starry Night was painted by Vincent van Gogh in 1889.','〈별이 빛나는 밤〉은 1889년에 빈센트 반 고흐가 그렸다.','be동사 + 과거분사 + by ~에 의해 …되다 / = Vincent van Gogh painted The Starry Night in 1889.',1],
['At that time, he was staying at a hospital in the south of France.','그 당시 그는 프랑스 남부의 병원에 머물고 있었다.','was + -ing ~하고 있었다 (과거진행형)'],
['He often looked at the night sky from his window.','그는 자주 창문으로 밤하늘을 바라보았다.','often: 빈도부사는 일반동사 앞에 온다'],
['Thick paint was used to show the moving sky.','움직이는 하늘을 나타내기 위해 두꺼운 물감이 쓰였다.','was used 쓰였다. 누가 썼는지 분명해서 by ~를 생략했다 / to show 보여 주기 위해',1],
['If you look closely, you can see the lines of his brush.','자세히 보면 그의 붓이 지나간 선을 볼 수 있다.','If 만약 ~하면 / closely 자세히 (부사)',2],
['The sky looks alive, and the village below is quiet.','하늘은 살아 있는 것처럼 보이고 아래의 마을은 조용하다.','look + 형용사 ~하게 보이다 / below 아래의'],
['Today, the painting is kept at a museum in New York.','오늘날 이 그림은 뉴욕의 한 미술관에 보관되어 있다.','is kept 보관되다. keep – kept – kept',1],
['A Sunday on La Grande Jatte was finished by Georges Seurat in 1886.','〈그랑드 자트 섬의 일요일 오후〉는 1886년에 조르주 쇠라가 완성했다.','was finished by ~에 의해 완성되었다',1],
['In the painting, people are resting in a park near a river.','그림 속에서 사람들은 강가의 공원에서 쉬고 있다.','are resting: people(복수) + 현재진행형'],
['It was not painted with long lines.','그것은 긴 선으로 그려지지 않았다.','수동태의 부정: be동사 + not + 과거분사',1],
['Instead, it was made with many small dots of color.','대신 수많은 작은 색점으로 만들어졌다.','be made with ~로 만들어지다 / Instead 대신에',1],
['If you stand close to it, you will see only dots.','가까이 서면 점만 보일 것이다.','if절에는 현재형을 쓴다. If you will stand ✕',2],
['If you step back, the dots become trees, people, and water.','뒤로 물러서면 점들은 나무와 사람과 물이 된다.','step back 뒤로 물러서다',2],
['Seurat spent about two years on this work.','쇠라는 이 작품에 약 2년을 들였다.','spend + 시간 + on ~에 시간을 들이다'],
['If you visit a museum this weekend, look at a painting from two different places.','이번 주말에 미술관에 간다면 그림을 서로 다른 두 자리에서 보아라.','if절 뒤에 명령문도 올 수 있다',2]];

const word=en=>ALL.find(w=>w.en===en);
/* 글자 힌트에 맞는 다른 답도 맞아요 */
const ALT={below:['under','beneath'],closely:'carefully','at that time':'at the time',rainy:'raining',light:'pale',inside:'indoors',unique:'unusual',master:'expert',strange:'unusual',rest:'relax',probably:['perhaps','possibly'],realize:['realise','recognize'],choice:'option',exhibit:['display','exhibition'],painting:['picture','drawing'],'stay at':'stay in','step back':['move back','stand back'],'be made with':'be made from','I see your point.':'I get your point.'};
const more=(q,w)=>ALT[w.en]?{...q,a:[].concat(q.a,ALT[w.en])}:q, wk=w=>more(wr(w.ko,w.en),w);
/* 자리마다 바꿔 쓸 수 있는 말을 이어 모든 인정답을 만들어요 */
const mix=(...p)=>p.reduce((t,o)=>t.flatMap(x=>[].concat(o).map(y=>(x+' '+y).trim())),['']), cap=x=>x[0].toUpperCase()+x.slice(1);
const ifs=(c,m)=>[...mix(c.map(x=>x+','),m).map(x=>x+'.'),...mix(m,c).map(x=>x+'.')].map(cap);
const Qs = {
 write:()=>'helpful for|must-see|differently|mind|standing ticket|upside down|work out|closely|Which is better, A or B?|Why do you think so?|mix up|starry|similar|finish|below|step back|realize|subject|at that time|rest|probably'.split('|').map(e=>wk(word(e))),
 fill:()=>[['It’s ____ today. Take your umbrella.','rainy','thick,alive,similar'],['I heard a ____ sound last night, so I was scared.','strange','rainy,alive,starry'],['Every snowflake has a ____ shape. No two are the same.','unique','thick,rainy,alive'],['This coat is very ____, so it keeps me warm in winter.','thick','starry,similar,alive'],['I painted the wall ____ blue, not dark blue.','light','alive,rainy,similar'],['She plays the violin very well. She is a great ____.','musician','village,century,hospital'],['My grandmother is sick, so she is in the ____.','hospital','century,brush,choice'],['The painter lived in the 19th ____.','century','village,brush,hospital'],['This ____ shows a boy and his dog.','painting','nature,south,choice'],['He told us to be quiet. We had no other ____.','choice','century,nature,south'],['Only twenty families live in our small ____.','village','brush,dot,subject']]
  .map(([q,a,w])=>mc(q,a,w.split(','),'','빈칸에 알맞은 낱말은?')).concat([['a small round mark','dot','brush,landscape,village'],['living, not dead','alive','similar,strange,thick'],['a tool with hair that you use to paint','brush','dot,village,landscape'],['to relax and not work','rest','praise,realize,finish'],['almost the same but not exactly','similar','alive,unique,starry'],['a picture or view of the countryside','landscape','dot,brush,century'],['to say that someone did something well','praise','realize,rest,finish'],['to begin to understand or know something','realize','praise,rest,finish']]
  .map(([q,a,w])=>mc(q,a,w.split(','),'','영어 풀이에 맞는 낱말은?'))),
 vtest:()=>{const L=shuf(ALL).slice(0,20);return L.map((w,i)=>i%2?wk(w):mc(w.en,w.ko,shuf(ALL.filter(x=>x.ko!==w.ko)).slice(0,3).map(x=>x.ko),w.n,'알맞은 뜻은?'));},
 dexp:()=>[
  mc('공원과 도서관 중 어느 곳이 더 나은지 물을 때','Which is better, the park or the library?',['Where are the park and the library?','When do you go to the library?','Is the library near the park?'],'Which is better, A or B? A와 B 중 어느 것이 더 낫니?','알맞은 말은?'),
  mc('상대의 의견을 듣고 그 이유를 물을 때','Why do you think so?',['What did you say?','Who told you that?','When did you hear that?'],'so는 ‘그렇게’라는 뜻으로 상대가 한 말을 가리켜요.','알맞은 말은?'),
  mc('상대의 말뜻을 이해했다고 할 때','I see your point.',['I can’t see you.','I have a question.','I don’t think so.'],'여기서 see는 ‘이해하다’, point는 ‘의견, 요점’이라는 뜻이에요.','알맞은 말은?'),
  mc('둘 중 도서관이 더 낫다는 의견을 말할 때','I think the library is better.',['I went to the library.','I think the library is closed.','I need a library card.'],'I think + 주어 + 동사 나는 ~라고 생각해.','알맞은 말은?')],
 dfill:()=>[
  ty('I always study in my room during the week. I need a ____.','change','need a change 변화가 필요하다','나는 평일에 늘 내 방에서 공부해. 변화가 필요해.','c _'),
  ty('Good idea! ____ is better, the park or the library?','Which','둘 중 하나를 고르게 할 때는 Which를 써요.','좋은 생각이야! 공원과 도서관 중 어느 곳이 더 나아?','W _'),
  ty('It will be ____ on Saturday, so we should stay inside.',['rainy','raining'],'rain 비 + -y','토요일에는 비가 올 거라서 실내에 있는 게 좋겠어.','r _'),
  ty('Let’s take short breaks, too. They’re ____ for the mind.',['helpful','good'],'helpful for ~에 도움이 되는','짧은 휴식도 갖자. 그것들은 마음에 도움이 돼.','h _'),
  ty('It looks a ____ strange.',['bit','little'],'a bit = a little 조금','그건 조금 이상해 보여.','b _'),
  ty('It’s ____. The cat is upside down!',['unique','special'],'unique 독특한','독특하잖아. 고양이가 거꾸로 있어!','u _'),
  ty('Look ____. It’s just lying on its back.',['closely','carefully'],'look closely 자세히 보다','자세히 봐. 그냥 등을 대고 누워 있는 거야.','c _'),
  ty('I see your ____. I’ll send the cat photo.','point','point 의견, 요점','네 말뜻은 알겠어. 고양이 사진을 보낼게.','p _')],
 dorder:()=>D.map(d=>({k:'or',col:1,q:d.t,sub:'대화가 자연스럽게 이어지도록 순서대로 눌러요',a:d.l.map(x=>x[0]+': '+x[1]).join('\n'),t:d.l.map(x=>x[0]+': '+x[1]),n:''})),
 dtest:()=>[
  mc('A: Which is better, tea or juice?\nB: ____','I think juice is better.',['Yes, I like it.','It’s on the table.','I drank it yesterday.'],'둘 중 하나를 골라 대답해요.','알맞은 대답은?'),
  mc('A: I think the blue bag is better.\nB: ____\nA: Because it has many pockets.','Why do you think so?',['Where did you buy it?','Whose bag is it?','How much is it?'],'Because로 이유를 대답하고 있어요.','알맞은 말은?'),
  mc('A: Let’s take the subway. The roads are busy now.\nB: ____','I see your point. Let’s go to the station.',['I see a bird in the sky.','It’s my favorite artwork.','She is a famous musician.'],'상대의 말뜻을 이해하고 따르는 대답이에요.','알맞은 대답은?'),
  mc('A: ____\nB: I think the movie is better. The musical is too long.','Which is better, the movie or the musical?',['When does the movie start?','Did you enjoy the musical?','Who is in the movie?'],'둘 중 어느 것이 더 나은지 묻는 말이 앞에 와야 해요.','알맞은 말은?'),
  mc('소라가 변화가 필요하다고 한 까닭은?','평일에 늘 자기 방에서 공부해서',['도서관이 너무 멀어서','매일 같은 운동을 해서','공원이 너무 시끄러워서'],'I always study in my room during the week.','대화 「토요일에 공부할 곳」'),
  mc('에릭이 도서관을 고른 까닭은?','토요일에 비가 올 거라서',['읽고 싶은 책이 있어서','집에서 가까워서','친구가 일하고 있어서'],'It will be rainy on Saturday, so we should stay inside.','대화 「토요일에 공부할 곳」'),
  mc('유나가 대회에 보내기로 한 사진은?','고양이 사진',['바닷가 사진','가족사진','꽃 사진'],'I’ll send the cat photo.','대화 「사진 대회에 낼 사진」'),
  mc('사진 속 고양이는 실제로 무엇을 하고 있나요?','등을 대고 누워 있다',['나무에 매달려 있다','바닷가를 걷고 있다','의자에 앉아 있다'],'It’s just lying on its back.','대화 「사진 대회에 낼 사진」'),
  mc('두 대화에 모두 나오는 말은?','Which is better, A or B?',['It looks a bit strange.','I need a change.','Let’s take short breaks.'],'두 대화 모두 둘 중 어느 것이 더 나은지 묻고 있어요.','두 대화를 떠올려 보세요'),
  mc('Walking is helpful ____ your health.','for',['at','from','of'],'helpful for ~에 도움이 되는','알맞은 말은?')],
 flow:()=>[
  mc('〈별이 빛나는 밤〉은 언제 그려졌나요?','1889년',['1898년','1920년','1986년'],'in 1889','글의 흐름 ①'),
  mc('고흐가 두꺼운 물감으로 나타낸 것은 무엇인가요?','움직이는 하늘',['강가의 공원','병원의 창문','프랑스의 거리'],'Thick paint was used to show the moving sky.','글의 흐름 ②'),
  mc('쇠라의 그림은 언제 완성되었나요?','1886년',['1868년','1890년','1968년'],'in 1886','글의 흐름 ③'),
  mc('It shows a quiet village at night.','The Starry Night',['A Sunday on La Grande Jatte','both paintings','neither painting'],'the village below is quiet','설명에 맞는 그림은?'),
  mc('In this painting, people are resting near a river.','A Sunday on La Grande Jatte',['The Starry Night','both paintings','neither painting'],'people are resting in a park near a river','설명에 맞는 그림은?'),
  ty('The Starry Night was ____ by van Gogh.','painted','be동사 + 과거분사','한 문단으로 요약하기','p _'),
  ty('At that time, he was in the ____ of France.','south','','한 문단으로 요약하기','s _'),
  ty('If you step ____, the dots become people and trees.','back','step back 뒤로 물러서다','한 문단으로 요약하기','b _'),
  ty('Look at a picture from two ____ places.','different','','한 문단으로 요약하기','d _')],
 chunk:()=>[['At that time, / he was staying at a hospital / in the south of France.','그 당시/그는 병원에 머물고 있었다/프랑스 남부의'],['If you look closely, / you can see / the lines of his brush.','자세히 보면/볼 수 있다/그의 붓이 지나간 선을'],['He often looked at / the night sky / from his window.','그는 자주 바라보았다/밤하늘을/그의 창문으로'],['If you step back, / the dots become / trees, people, and water.','뒤로 물러서면/점들은 된다/나무와 사람과 물이'],['If you stand close to it, / you will see / only dots.','가까이 서면/보일 것이다/점만'],['If you visit a museum this weekend, / look at a painting / from two different places.','이번 주말에 미술관에 간다면/그림을 보아라/서로 다른 두 자리에서']].map(([q,a])=>({k:'or',q,a:a.split('/').join(' '),t:a.split('/'),n:a.split('/').join(' / '),sub:'영어 순서대로 우리말을 눌러요'})),
 check:()=>[ox('〈별이 빛나는 밤〉은 1889년에 그려졌다.','○','in 1889'),ox('고흐는 그때 뉴욕에 살고 있었다.','✕','in the south of France'),ox('고흐의 그림에는 두꺼운 물감이 쓰였다.','○','Thick paint was used'),ox('고흐의 그림 속 마을은 시끄러워 보인다.','✕','the village below is quiet'),ox('쇠라의 그림 속 사람들은 일을 하고 있다.','✕','people are resting'),ox('쇠라는 긴 선으로 그렸다.','✕','It was not painted with long lines.'),ox('쇠라의 그림은 1886년에 완성되었다.','○','was finished by Georges Seurat in 1886'),ox('쇠라는 이 작품에 약 2년을 들였다.','○','about two years'),
  mc('At that time, he was staying at a hospital in the south of France. 에서 he는?','Vincent van Gogh',['Georges Seurat','a doctor','a museum guide'],'1번 문장의 화가를 가리켜요.','가리키는 말 찾기'),
  mc('If you look closely, you can see the lines of his brush. 에서 his는?','Vincent van Gogh’s',['Georges Seurat’s','a visitor’s','a doctor’s'],'〈별이 빛나는 밤〉을 그린 화가의 붓이에요.','가리키는 말 찾기'),
  mc('Today, the painting is kept at a museum in New York. 에서 the painting은?','The Starry Night',['A Sunday on La Grande Jatte','a painting of a museum','a painting of a hospital'],'고흐가 그린 그림','가리키는 말 찾기'),
  mc('It was not painted with long lines. 에서 It은?','A Sunday on La Grande Jatte',['The Starry Night','a park','a river'],'쇠라의 그림','가리키는 말 찾기'),
  mc('Seurat spent about two years on this work. 에서 this work는?','A Sunday on La Grande Jatte',['The Starry Night','a museum','a trip to France'],'쇠라의 그림. 여기서 work는 ‘작품’이라는 뜻이에요.','가리키는 말 찾기')],
 pwrite:()=>[
  ty('Where is The Starry Night today?',mix(['It’s','It is','It’s kept','It is kept','The Starry Night is','The Starry Night is kept','The painting is','The painting is kept',''],['at','in'],['a museum in New York.','a New York museum.']).concat('It’s in New York.','It is in New York.','The Starry Night is in New York.','In New York.'),'Today, the painting is kept at a museum in New York.','질문에 영어로 답하세요'),
  ty('Van Gogh painted the picture in 1889. (수동태로)',mix('The picture was painted',['by van Gogh in 1889.','in 1889 by van Gogh.','by Vincent van Gogh in 1889.','in 1889 by Vincent van Gogh.']),'be동사 + 과거분사 + by + 행위자','문장을 바꿔 쓰세요'),
  ty('What was Seurat’s painting made with?',mix(['It was made with','The painting was made with','Seurat’s painting was made with','His painting was made with','With',''],['many small dots','many small color dots','many small colored dots','small dots','dots'],['of color.','.']).filter(x=>!/color(ed)? dots of/.test(x)).map(x=>cap(x.replace(' .','.'))),'Many small dots.라고 짧게 답해도 정답이에요.','질문에 영어로 답하세요'),
  or('내일 비가 오면 우리는 집에 있을 것이다.','If it rains tomorrow, we will stay home.',['If','it rains','tomorrow,','we','will stay','home'],'미래의 일이라도 if절에는 현재형 rains를 써요.')],
 key:()=>[[0,'was painted by',['was painted by'],'be동사 + 과거분사 + by'],[3,'was used',['was used'],'be동사 + 과거분사'],[6,'is kept',['is kept'],'keep – kept – kept'],[9,'was not painted',['was not painted','wasn’t painted'],'수동태의 부정: be동사 + not + 과거분사'],[10,'was made',['was made'],'be made with ~로 만들어지다']].map(([i,x,a,n])=>ty(S[i][0].replace(x,x.replace(/\S+/g,'____')),a,n,S[i][1],x.split(' ').map(y=>y[0]+' _').join('  ')))
  .concat([[4,'look'],[11,'stand'],[12,'step']].map(([i,v])=>ty(S[i][0].replace('If you '+v,'____ you ____'),v==='step'?['If step','If move']:'If '+v,'If + 주어 + 현재형 만약 ~하면',S[i][1],'I _  '+v[0]+' _'))),
 gwrite:()=>[
  ty('그 창문은 매일 청소된다. (the window, clean, every day)',['The window is cleaned every day.','Every day, the window is cleaned.'],'현재의 일이라 is + 과거분사예요.','우리말에 맞게 쓰세요'),
  ty('이 책은 많은 학생이 읽는다. (this book, read, many students, 수동태)',['This book is read by many students.'],'read의 과거분사도 read예요.','우리말에 맞게 쓰세요'),
  ty('This picture was painted in Korea. (부정문으로)',['This picture wasn’t painted in Korea.','This picture was not painted in Korea.'],'be동사 뒤에 not을 써요.','문장을 바꿔 쓰세요'),
  ty('네가 일찍 오면 우리는 함께 점심을 먹을 수 있다. (come, early, have lunch, together)',ifs(['if you come early'],['we can have lunch together','together we can have lunch']),'if절에는 현재형 come을 써요.','우리말에 맞게 쓰세요')]
};
const CORE='work out,helpful for,mind,inside,rainy,strange,upside down,unique,musician,closely,century,similar,landscape,focus on,nature,light,instead,realize,exhibit,choice,painting,hospital,south,thick,brush,alive,village,below,finish,dot'.split(',');
const core=()=>ALL.filter(w=>CORE.includes(w.en));
const groups=()=>E.lv()!=='lo'?W:W.map(g=>({...g,w:g.w.filter(w=>CORE.includes(w.en))}));
const say3=(w)=>({...mc(w.en,w.ko,shuf(core().filter(x=>x.ko!==w.ko)).slice(0,2).map(x=>x.ko),w.n,'알맞은 뜻은?'),en:w.en});
const len=e=>e.replace(/[A-Za-z]/g,'_ ').trim();
const wl=w=>more(ty(w.ko,w.en,w.n,'영어로 써요','글자 수  '+len(w.en)),w);
const dl=()=>D.flatMap(d=>d.l).map(x=>[x[1],x[2]]);
const mean=(L,i,k,no=[])=>({...mc(L[i][0],L[i][1],shuf(L.filter((p,j)=>p[1]!==L[i][1]&&!no.includes(j))).slice(0,2).map(p=>p[1]),'',k),en:L[i][0]});
const noh=q=>({...q,h:''});
Object.assign(Qs,{
 lmean:()=>shuf(core()).map((w,i)=>i<15?say3(w):mc(w.ko,w.en,shuf(core().filter(x=>x.ko!==w.ko)).slice(0,2).map(x=>x.en),w.n,'알맞은 영어는?')),
 ltest:()=>shuf(core()).slice(0,15).map(say3),
 ldmean:()=>[0,2,5,7,8,10,12,14].map(i=>mean(dl(),i,'무슨 뜻일까요?')),
 ldcheck:()=>[
  mc('“I need a change.”\n소라는 무엇을 원하나요?','늘 하던 것과 다르게 해 보기',['잔돈 바꾸기','방에서 잠자기'],'need a change 변화가 필요하다','대화 「토요일에 공부할 곳」'),
  mc('“It will be rainy on Saturday.”\n토요일 날씨는 어떨까요?','비가 온다',['눈이 온다','맑고 덥다'],'rainy 비가 오는','대화 「토요일에 공부할 곳」'),
  mc('“Let’s meet at the library at ten.”\n두 사람은 몇 시에 만나나요?','열 시',['두 시','여섯 시'],'at ten 열 시에','대화 「토요일에 공부할 곳」'),
  mc('“I want to enter the photo contest.”\n유나는 무엇을 하고 싶어 하나요?','사진 대회에 나가기',['사진기를 사기','바닷가에 놀러 가기'],'photo contest 사진 대회','대화 「사진 대회에 낼 사진」'),
  mc('“It looks a bit strange.”\n유나는 고양이 사진을 어떻게 생각하나요?','조금 이상해 보인다',['아주 슬퍼 보인다','너무 어두워 보인다'],'a bit 조금 / strange 이상한','대화 「사진 대회에 낼 사진」'),
  mc('“Everyone will see the photo differently.”\n벤은 사람들이 사진을 어떻게 볼 거라고 하나요?','저마다 다르게',['모두 똑같이','아주 빠르게'],'differently 다르게','대화 「사진 대회에 낼 사진」')],
 ldtest:()=>[3,6,9,11].map(i=>mean(dl(),i,'무슨 뜻일까요?',[2,5,7])).concat([
  mc('평일에 늘 자기 방에서 공부하는 사람은?','소라',['에릭','벤'],'I always study in my room during the week.','누구일까요?'),
  mc('사진 대회에 나가고 싶어 하는 사람은?','유나',['벤','에릭'],'I want to enter the photo contest.','누구일까요?'),
  mc('에릭이 마음에 도움이 된다고 한 것은?','짧은 휴식',['긴 낮잠','빠른 달리기'],'Let’s take short breaks, too. They’re helpful for the mind.','내용 알기'),
  mc('소라가 도서관과 함께 떠올린 장소는?','공원',['미술관','바닷가'],'the park or the library','내용 알기')]),
 lflow:()=>[
  mc('고흐는 두꺼운 물감으로 무엇을 나타냈나요?','움직이는 하늘',['조용한 강','사람들의 옷'],'Thick paint was used to show the moving sky.','글의 흐름'),
  mc('고흐는 그때 어디에 머물고 있었나요?','프랑스 남부의 병원',['뉴욕의 미술관','한국의 학교'],'he was staying at a hospital in the south of France','글의 흐름'),
  mc('쇠라의 그림 속 사람들은 무엇을 하고 있나요?','강가의 공원에서 쉬고 있다',['밤하늘을 보고 있다','병원에서 일하고 있다'],'people are resting in a park near a river','글의 흐름'),
  mc('쇠라의 그림에 가까이 서면 무엇이 보이나요?','점만 보인다',['별만 보인다','긴 선만 보인다'],'you will see only dots','글의 흐름'),
  mc('쇠라의 그림에서 뒤로 물러서면 무엇이 보이나요?','나무와 사람과 물',['별과 마을','창문과 붓'],'the dots become trees, people, and water','글의 흐름')],
 lsent:()=>[0,2,4,5,8,10,11,13].map(i=>mean(S,i,'무슨 뜻일까요?')),
 lcheck:()=>Qs.check().slice(0,8),
 lphr:()=>[['was painted by van Gogh','고흐에 의해 그려졌다',['고흐를 그렸다','고흐를 만났다'],'be동사 + 과거분사 + by ~에 의해 …되다'],['is kept at a museum','미술관에 보관되어 있다',['미술관을 짓고 있다','미술관에서 사라졌다'],'is kept 보관되다'],['was made with small dots','작은 점으로 만들어졌다',['작은 점을 지웠다','작은 점을 세었다'],'be made with ~로 만들어지다'],['was not painted with long lines','긴 선으로 그려지지 않았다',['긴 선으로 그려졌다','긴 선을 좋아하지 않았다'],'not이 있으면 ‘~되지 않았다’예요.'],['If you look closely','자세히 보면',['자세히 보았지만','자세히 보기 전에'],'If 만약 ~하면'],['If you step back','뒤로 물러서면',['뒤로 물러섰지만','뒤로 물러서기 전에'],'If 만약 ~하면'],['If it rains tomorrow','내일 비가 오면',['내일 비가 오지만','내일 비가 오기 전에'],'If 만약 ~하면'],['If you visit a museum','미술관에 간다면',['미술관에 가기 위해','미술관에 갔지만'],'If 만약 ~하면']].map(([q,a,w,n])=>mc(q,a,w,n,'무슨 뜻일까요?')),
 lorder:()=>[['고흐에 의해 그려졌다',['was','painted','by van Gogh'],'be동사 + 과거분사 + by + 행위자'],['미술관에 보관되어 있다',['is','kept','at a museum'],'be동사 + 과거분사'],['그 창문은 매일 청소된다.',['The window','is','cleaned','every day'],'주어가 동작을 받으니까 is cleaned예요.'],['자세히 보면',['if','you look','closely'],'if + 주어 + 동사'],['내일 비가 오면',['if','it rains','tomorrow'],'if + 주어 + 현재형'],['뒤로 물러서면 나무가 보일 것이다.',['If you','step back,','you will','see trees'],'If + 주어 + 현재형, 주어 + will + 동사원형']].map(([q,t,n])=>or(q,t.join(' '),t,n)),
 lright:()=>[
  mc('오늘날 이 그림은 미술관에 보관되어 있다.\nToday, the painting is ____ at a museum.','kept',['keeping'],'그림은 보관되는 것이라 is + 과거분사 kept예요.','알맞은 말은?'),
  mc('두꺼운 물감이 쓰였다.\nThick paint ____ used.','was',['were'],'paint(물감)는 셀 수 없는 말이라 was를 써요.','알맞은 말은?'),
  mc('그것은 긴 선으로 그려지지 않았다.\nIt ____ painted with long lines.','was not',['did not'],'수동태의 부정은 be동사 뒤에 not을 써요.','알맞은 말은?'),
  mc('그것은 수많은 작은 점으로 만들어졌다.\nIt was ____ with many small dots.','made',['make'],'be동사 + 과거분사. make – made – made','알맞은 말은?'),
  mc('가까이 서면 점만 보일 것이다.\nIf you ____ close to it, you will see only dots.','stand',['will stand'],'미래의 일이라도 if절에는 현재형을 써요.','알맞은 말은?'),
  mc('내일 비가 오면 우리는 집에 있을 것이다.\n____ it rains tomorrow, we will stay home.','If',['But'],'If 만약 ~하면','알맞은 말은?')],
 hform:()=>[['music 음악 → 음악가 (사람)','musician'],['choose 선택하다 → 선택 (명사)','choice'],['nature 자연 → 자연의 (형용사)','natural'],['star 별 → 별이 빛나는 (형용사)','starry'],['differ 다르다 → 차이 (명사)','difference'],['paint 그리다 → 그림 (명사)','painting']].map(([q,a])=>ty(q,a,'','형태를 바꿔 써요')),
 hword:()=>shuf(ALL).slice(0,40).map(wl),
 htest:()=>shuf(ALL).slice(0,30).map(wl),
 hfill:()=>{const X={strange:'weird',unique:'special',village:'town'};return Qs.fill().map((q,i)=>{const w=word(q.a);const z=more(ty(q.q,[q.a].concat(X[q.a]||[]),w.n,'우리말 뜻: '+w.ko),w);return i<11?{...z,a:z.a.filter(x=>x!=='unusual')}:ty(q.q,q.a==='realize'?['realize','realise']:q.a,w.ko,'영어 풀이에 맞는 낱말을 써요','글자 수  '+len(q.a));});},
 hdfill:()=>Qs.dfill().map(noh),
 hdwrite:()=>[['나는 변화가 필요해. (need, change)','I need a change.'],['공원과 도서관 중 어느 곳이 더 나아? (which, the park, the library)',mix(['Which is better,','Which one is better,','Which place is better,'],['the park or the library?','the library or the park?'])],['왜 그렇게 생각해? (think, so)',['Why do you think so?','What makes you think so?']],['토요일에는 비가 올 거야. (will, rainy)',['It will be rainy on Saturday.','It’ll be rainy on Saturday.','On Saturday, it will be rainy.','On Saturday, it’ll be rainy.','It will be rainy this Saturday.','The weather will be rainy on Saturday.','It’ll be rainy this Saturday.']],['그것들은 마음에 도움이 돼. (they, helpful, the mind)',['They’re helpful for the mind.','They are helpful for the mind.','They’re helpful to the mind.','They are helpful to the mind.']],['네 말뜻은 알겠어. (see, point)',['I see your point.','I can see your point.']]].map(([q,a])=>ty(q,a,'','괄호 안의 말을 써서 문장을 완성해요')),
 hpwrite:()=>Qs.pwrite().concat([
  ty('How long did Seurat spend on A Sunday on La Grande Jatte?',mix(['He spent','Seurat spent','Georges Seurat spent'],['about two years','around two years','two years','about 2 years','2 years'],['on it.','on this work.','on the work.','on the painting.','on A Sunday on La Grande Jatte.','.']).map(x=>x.replace(' .','.')).concat('About two years.','Around two years.','Two years.','About 2 years.','2 years.','For about two years.'),'Seurat spent about two years on this work.','질문에 영어로 답하세요'),
  ty('What are the people doing in Seurat’s painting?',mix(['They are resting','They’re resting','The people are resting','People are resting','Resting'],['in a park near a river.','in a park by a river.','by a river.','by the river.','in the park near a river.','in the park near the river.','in a park.','in the park.','near a river.','near the river.','.']).map(x=>x.replace(' .','.')),'They are resting.이라고 짧게 답해도 정답이에요.','질문에 영어로 답하세요'),
  ty('뒤로 물러서면 점들은 나무와 사람과 물이 된다. (step back, the dots, become)',ifs(['if you step back'],mix('the dots',['become','will become'],['trees, people, and water','trees and people and water'])),'if절에는 현재형 step을 써요.','우리말에 맞게 쓰세요'),
  ty('그 당시 그는 프랑스 남부의 병원에 머물고 있었다. (at that time, stay, hospital, the south)',['at','in'].flatMap(p=>[`At that time, he was staying ${p} a hospital in the south of France.`,`He was staying ${p} a hospital in the south of France at that time.`,`He was staying at that time ${p} a hospital in the south of France.`,`He was at that time staying ${p} a hospital in the south of France.`]),'was + -ing ~하고 있었다','우리말에 맞게 쓰세요')]),
 hkey:()=>Qs.key().map(noh),
 hgram:()=>[
  mc('어법상 틀린 문장은?','If she will call me tonight, I will tell her the news.',['You can go out if you finish your homework.','If he is busy, I will help him.','We will be late if we don’t leave now.'],'미래의 일이라도 if절에는 현재형을 써요. will call → calls','심화'),
  mc('if의 뜻이 나머지와 다른 것은?','I don’t know if he likes music.',['If you are hungry, eat this bread.','You will feel better if you sleep well.','If it is sunny, we will go swimming.'],'‘~인지’라는 뜻이에요. 나머지는 ‘만약 ~하면’이에요.','심화'),
  mc('어법상 틀린 문장은?','The accident was happened last night.',['The letter was written in English.','These rooms are cleaned every morning.','The song is loved by many people.'],'happen은 목적어가 없는 동사라 수동태로 쓰지 않아요. was happened → happened','심화'),
  mc('These pictures ____ by my uncle last year, but this one ____ by me yesterday.','were taken – was taken',['was taken – were taken','were taken – were taken','took – was taken'],'These pictures는 복수라 were, this one은 단수라 was예요.','빈칸에 차례로 알맞은 것은?'),
  mc('When ____ the bridge built?','was',['did','does','has'],'수동태의 의문문은 (의문사) + be동사 + 주어 + 과거분사예요.','빈칸에 알맞은 것은?'),
  mc('If you don’t hurry, you will miss the bus.\n= ____ you hurry, you will miss the bus.','Unless',['Because','When','Before'],'unless = if ~ not (~하지 않으면)','두 문장의 뜻이 같아지려면?')],
 hgwrite:()=>Qs.gwrite().concat([
  ty('Many people love this song. (수동태로)','This song is loved by many people.','주어 this song은 it으로 바꿀 수 있고 현재의 일이라 is loved예요.','문장을 바꿔 쓰세요'),
  ty('This bridge was built in 1990. (의문문으로)','Was this bridge built in 1990?','be동사를 주어 앞으로 보내요.','문장을 바꿔 쓰세요'),
  ty('그 편지는 영어로 쓰이지 않았다. (the letter, write, in English)',['The letter was not written in English.','The letter wasn’t written in English.'],'write – wrote – written','우리말에 맞게 쓰세요'),
  ty('내일 비가 오지 않으면 우리는 축구를 할 것이다. (if, rain, tomorrow, play soccer)',ifs(['if it doesn’t rain tomorrow','if it does not rain tomorrow','if tomorrow it doesn’t rain','if it’s not raining tomorrow','if it isn’t raining tomorrow','if it is not raining tomorrow'],['we will play soccer','we’ll play soccer','we are going to play soccer','we’re going to play soccer']),'if절에는 현재형 doesn’t rain을 써요.','우리말에 맞게 쓰세요')])
});
const PICK=`# 고흐의 밤하늘
The Starry Night was painted [by*/to] Vincent van Gogh in 1889. At that time, he was [stayed/staying*] at a hospital in the south of France. He often [looked*/looking] at the night sky from his window. Thick paint was [using/used*] to show the moving sky. If you look [closed/closely*], you can see the lines of his brush. The sky looks alive, and the village below is [quiet*/quietly]. Today, the painting is [keeping/kept*] at a museum in New York.
# 쇠라의 점
A Sunday on La Grande Jatte was [finishing/finished*] by Georges Seurat in 1886. In the painting, people [are*/is] resting in a park near a river. It was not [painted*/paint] with long lines. Instead, it was made with [much/many*] small dots of color. If you [will stand/stand*] close to it, you will see only dots. If you step back, the dots [become*/becomes] trees, people, and water. Seurat spent about two years [for/on*] this work. If you [visit*/visited] a museum this weekend, look at a painting from two different places.`;
const BLANK=`# 고흐의 밤하늘
The Starry Night was [painted] by Vincent van Gogh in 1889. At that time, he was staying at a [hospital] in the [south] of France. He often looked at the night sky from his [window]. [Thick] paint was used to show the moving sky. If you look closely, you can see the [lines] of his [brush]. The sky looks [alive], and the [village] below is quiet. Today, the painting is kept at a [museum] in New York.
# 쇠라의 점
A [Sunday] on La Grande Jatte was finished by Georges Seurat in 1886. In the painting, people are resting in a [park] near a [river]. It was not [painted] with [long] [lines]. Instead, it was made with many [small] dots of color. If you stand [close] to it, you will see only dots. If you step back, the dots become [trees], people, and [water]. Seurat spent about two [years] on this work. If you visit a [museum] this [weekend], look at a painting from two different [places].`;
const HBLANK=['was [staying] at|was staying at','was [used] to|was used to','is [kept] at|is kept at','was [finished] by|was finished by','are [resting] in|are resting in','[Instead], it|Instead, it','you [stand] [|you stand [','you [step] back|you step back','dots [become] [|dots become [','Seurat [spent] about|Seurat spent about'].reduce((t,x)=>{const [a,b]=x.split('|');return t.replace(b,a);},BLANK);
const FIX=`# 지문 1 · 어법상 틀린 곳 네 군데
The Starry Night was [painting=painted=수동태는 be동사 + 과거분사] by Vincent van Gogh in 1889. At that time, he was staying at a hospital in the south of France. He often looked at the night sky from his window. Thick paint [were=was=paint(물감)는 셀 수 없는 말] used to show the moving sky. If you look closely, you can see the lines of his brush. The sky looks [alively=alive=look + 형용사 ~하게 보이다], and the village below is quiet. Today, the painting [are=is=the painting은 it으로 바꿀 수 있다] kept at a museum in New York.
# 지문 2 · 어법상 틀린 곳 세 군데와 내용이 맞지 않는 낱말 세 개
A Sunday on La Grande Jatte was finished by Georges Seurat in 1886. In the painting, people are resting in a park near a [school=river=강가의 공원]. It [did=was=수동태의 부정은 be동사 + not + 과거분사] not painted with long lines. Instead, it was [making=made=수동태는 be동사 + 과거분사] with many [big=small/little/tiny=작은 점] dots of color. If you stand close to it, you will [seeing=see=will + 동사원형] only dots. If you step back, the dots become trees, people, and water. Seurat spent about two [days=years=약 2년] on this work. If you visit a museum this weekend, look at a painting from two different places.`;

/* ===== 단계 ===== */
const MID=[
{t:'어휘',d:'워크북 2~7쪽 · 60개',s:[
 ['단어 보기','발음을 듣고 뜻을 가려 봐요','2~4쪽',()=>vList()],
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~4쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','5쪽',()=>pairs(SYN)],
 ['뜻 보고 쓰기','첫 글자를 보고 영어로 써요 · 21문제','6~7쪽',()=>quiz('write')],
 ['문장·영어 풀이','문장과 영영풀이에 맞는 낱말을 골라요 · 19문제','3~7쪽',()=>quiz('fill')],
 ['어휘 시험','80점이면 통과 · 20문제','전체',()=>quiz('vtest',80)]]},
{t:'대화문',d:'새로 쓴 대화 2개',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['핵심 표현','더 나은 것을 묻고, 이유를 묻는 말 · 4문제','새로 씀',()=>quiz('dexp')],
 ['대화 빈칸','빠진 말을 써요 · 8문제','새로 씀',()=>quiz('dfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화문 시험','80점이면 통과 · 10문제','새로 씀',()=>quiz('dtest',80)]]},
{t:'본문',d:'Lines and Dots · 워크북 10~14·18쪽',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','11·13쪽',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','10쪽',()=>quiz('flow')],
 ['끊어 읽고 해석하기','빗금대로 끊어 읽고 우리말을 맞춰요 · 6문제','12·14쪽',()=>quiz('chunk')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','12·14쪽',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 4문제','12·14쪽',()=>quiz('pwrite')],
 ['지문 빈칸 완성','첫 글자를 보고 24곳을 채워요','18쪽',()=>blank()]]},
{t:'문법',d:'수동태 · 접속사 if · 워크북 15~17쪽',s:[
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
{t:'본문',d:'Lines and Dots · 내용 파악 위주',s:[
 ['듣고 읽기','문장마다 해석을 봐요','11·13쪽',()=>read()],
 ['흐름 잡기','그림이 어떻게 그려졌는지 · 5문제','10쪽',()=>quiz('lflow')],
 ['끊어 읽고 해석하기','우리말 조각을 순서대로 눌러요 · 6문제','12·14쪽',()=>quiz('chunk')],
 ['문장 뜻 고르기','셋 가운데 알맞은 뜻을 골라요 · 8문제','11·13쪽',()=>quiz('lsent')],
 ['내용 확인','○✕로 답해요 · 8문제','12·14쪽',()=>quiz('lcheck')]]},
{t:'문법',d:'쓰지 않고 고르고 순서 맞추기',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','11·13·16쪽',()=>gram()],
 ['무슨 뜻일까','‘~되다’와 ‘~하면’의 뜻을 골라요 · 8문제','16쪽 활용',()=>quiz('lphr')],
 ['순서 맞추기','낱말 조각을 눌러 말을 만들어요 · 6문제','16쪽 활용',()=>quiz('lorder')],
 ['맞는 말 고르기','둘 가운데 하나를 골라요 · 6문제','15쪽',()=>quiz('lright')]]}];
/* 상: 첫 글자 힌트 없이, 문장 쓰기와 심화 문제를 더함 */
const HI=[
{t:'어휘',d:'60개 전부 · 첫 글자 힌트 없음',s:[
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~4쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','5쪽',()=>pairs(SYN)],
 ['형태 바꾸기','명사형·형용사형으로 바꿔 써요 · 6문제','5쪽',()=>quiz('hform')],
 ['뜻 보고 쓰기','글자 수만 보고 써요 · 40문제','2~7쪽',()=>quiz('hword')],
 ['문장·영어 풀이 쓰기','보기 없이 직접 써요 · 19문제','3~7쪽',()=>quiz('hfill')],
 ['어휘 시험','쓰기 30문제 · 90점이면 통과','전체',()=>quiz('htest',90)]]},
{t:'대화문',d:'대화 2개 · 문장 쓰기까지',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['대화 빈칸','힌트 없이 써요 · 8문제','새로 씀',()=>quiz('hdfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화 영작','우리말을 보고 문장을 써요 · 6문제','새로 씀',()=>quiz('hdwrite')],
 ['대화문 시험','10문제 · 90점이면 통과','새로 씀',()=>quiz('dtest',90)]]},
{t:'본문',d:'Lines and Dots · 서술형 강화',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','11·13쪽',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','10쪽',()=>quiz('flow')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','12·14쪽',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 8문제','12·14쪽+새로 씀',()=>quiz('hpwrite')],
 ['지문 빈칸 완성','힌트 없이 34곳을 채워요','18쪽 확장',()=>blank(true)]]},
{t:'문법',d:'수동태 · 접속사 if · 심화',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','11·13·16쪽',()=>gram()],
 ['지문 속 핵심문법','힌트 없이 완성해요 · 8문제','16쪽',()=>quiz('hkey')],
 ['어법 고르기','지문을 읽으며 15곳을 골라요','15쪽',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','17쪽',()=>fix()],
 ['심화 문제','시험에 나오는 어려운 유형 · 6문제','새로 씀',()=>quiz('hgram')],
 ['문법 서술형','문장 바꿔 쓰기와 영작 · 8문제','12·14·16쪽+새로 씀',()=>quiz('hgwrite')]]}];
const LV={lo:{n:'🌱 하 · 기초',st:LO,m:'단어 30개 · 영어 쓰기 없음 · 통과 70점'},mid:{n:'🌿 중 · 기본',st:MID,m:'단어 60개 · 첫 글자 힌트를 보고 쓰기 · 통과 80점'},hi:{n:'🌳 상 · 심화',st:HI,m:'단어 60개 · 힌트 줄이고 문장 쓰기 추가 · 통과 90점'}};
const total=l=>LV[l].st.flatMap(x=>x.s).reduce((n,y)=>{const f=y[3].toString(),m=f.match(/quiz\('(\w+)'/);return n+(m?Qs[m[1]]().length:/blank\(true/.test(f)?34:/blank/.test(f)?24:/pick/.test(f)?15:/fix/.test(f)?10:/pairs\(\[/.test(f)?15:/pairs/.test(f)?10:0);},0);
const SYN=[['뜻이 같은 말',[['work out','exercise'],['a bit','a little'],['mix up','confuse'],['exhibit','exhibition'],['artwork','a work of art']]],['뜻이 반대인 말',[['inside','outside'],['light','dark'],['thick','thin'],['below','above'],['alive','dead']]]];
const GRAM=`<div class="card"><b>핵심문법 ① 수동태</b><div class="gr"><b>be동사 + 과거분사 (+ by 행위자)</b> ~되다, ~해지다<br>주어가 동작을 하지 않고 받을 때 써요.</div><p>능동태 <b>Van Gogh painted the picture.</b> 고흐가 그 그림을 그렸다.<br>수동태 <b>The picture was painted by van Gogh.</b> 그 그림은 고흐에 의해 그려졌다.</p><p>· 부정문: be동사 + not + 과거분사<br><b>It was not painted with long lines.</b> 그것은 긴 선으로 그려지지 않았다.</p><p>· 의문문: (의문사) + be동사 + 주어 + 과거분사<br><b>Was it painted in France?</b> 그것은 프랑스에서 그려졌니?</p><p>누가 했는지 분명하거나 중요하지 않으면 by ~를 생략해요.</p><p>happen(일어나다), appear(나타나다)처럼 목적어가 없는 동사는 수동태로 쓰지 않아요.</p></div>
 <div class="card"><b>핵심문법 ② 접속사 if</b><div class="gr"><b>If + 주어 + 현재형, 주어 + will/can + 동사원형</b> 만약 ~하면<br>미래의 일이라도 if절에는 현재형을 써요. 뒤에 명령문이나 현재형이 올 수도 있어요.</div><p>○ <b>If you stand close to it, you will see only dots.</b> 가까이 서면 점만 보일 것이다.<br>✕ If you will stand close to it, …</p><p>if절은 앞에도 뒤에도 올 수 있어요. 앞에 올 때만 쉼표를 써요.<br><b>You can see trees if you step back.</b> 뒤로 물러서면 나무를 볼 수 있다.</p><p>unless는 if ~ not과 같은 뜻으로 ‘~하지 않으면’이에요.</p><p>구별하기: <b>I wonder if it is true.</b>의 if는 ‘~인지’라는 뜻이라 조건이 아니에요.</p></div>`;
/* 음원: 단어 w00~, 대화 d0-0~, 본문 s00~ (차례대로) */
const AUDIO={};const no=i=>String(i).padStart(2,'0');
ALL.forEach((w,i)=>AUDIO[w.en]='w'+no(i));D.forEach((d,i)=>d.l.forEach((x,k)=>AUDIO[x[1]]=`d${i}-${k}`));S.forEach((x,i)=>AUDIO[x[0]]='s'+no(i));
return { W, D, S, Qs, PICK, BLANK, HBLANK, FIX, GRAM, SYN, LV, total, groups, AUDIO, audioBase: 'naesin-audio/m2-mirae3/' };
} });
