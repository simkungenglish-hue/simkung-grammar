/* 심쿵에듀 내신대비 단원 자료: 능률(오선영) 고1 공통영어1 1과
   우리 워크북 「고1 능률(오선영) 1과」의 단어와, 같은 주제·문법으로 새로 쓴 지문(The Saturday Repair Shop)·대화문·문제예요. 교과서 원문은 넣지 않아요.
   화면은 naesin-study.js 가 그려요. */
'use strict';
window.NS_PACKS = window.NS_PACKS || [];
NS_PACKS.push({ id: 'neung-h1-1', book: '능률(오선영)', grade: '고1', lesson: '1과', title: '잘하는 것·관심 말하기 · 새로운 도전과 성장', passage: 'The Saturday Repair Shop · 토요일의 자전거 수리점',
  book_parts: { 어휘: [2, 3, 4, 5], 대화문: [6, 7, 8, 9], 문법: [10, 11], 본문: [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29] }, make(E) {
const { shuf, mc, ox, ty, or, wr, vList, memo, pairs, quiz, talk, read, blank, gram, pick, fix } = E;
const W = [
['본문 어휘 ①',2,`grow into|성장하여 ~이 되다|grow – grew – grown
version|(이전과 다른) 모습, 판|a better version 더 나은 모습
semester|학기|the first semester 1학기
push|밀다, 밀어붙이다|↔ pull 당기다
comfort zone|안전지대, 편하게 느끼는 영역|leave one’s comfort zone 안전지대를 떠나다
assignment|과제|assign 배정하다, 맡기다
challenge|도전; 도전하다|challenge oneself 스스로에게 도전하다
involve|포함하다, 수반하다|involve + 명사 / 동명사
relationship|관계|relate 관련시키다
experience|경험; 경험하다|경험 하나하나는 셀 수 있다
tend to|~하는 경향이 있다|tend to + 동사원형
give it a try|한번 해 보다|try 시도 (명사)
on one’s own|혼자서, 스스로|= by oneself
preference|선호, 좋아하는 것|prefer 더 좋아하다
opportunity|기회|= chance
curious|궁금한, 호기심이 많은|be curious about ~을 궁금해하다
awkward|어색한|feel awkward 어색하게 느끼다
once|일단 ~하면, ~하자마자|접속사. 부사일 때는 ‘한 번’
absorbed|몰두한, 푹 빠진|be absorbed in ~에 몰두하다
satisfying|만족스러운|satisfied (사람이) 만족한
distract|(주의를) 산만하게 하다|distraction 주의를 흩뜨리는 것
realize|깨닫다|realize that ~라는 것을 깨닫다`],
['본문 어휘 ②',3,`be afraid of|~을 두려워하다|= be scared of
overcome|극복하다|overcome – overcame – overcome
discomfort|불편함|↔ comfort 편안함
come across|우연히 보다, 우연히 만나다|come – came – come
take place|일어나다, 열리다|= happen
assure|장담하다, 안심시키다|assure + 사람 + that ~
sign up for|~에 등록하다|= register for
instructor|강사|instruct 가르치다
properly|제대로, 적절히|proper 적절한
manage to|용케 ~해내다|manage to + 동사원형
adventure|모험|a sense of adventure 모험심
nervous|초조한, 긴장한|= anxious
draw attention to|~에 주의를 끌다|draw – drew – drawn
confident|자신 있는|confidence 자신감
concern|걱정, 우려|= worry
suit|~에게 어울리다|It suits you. 너에게 어울린다.
overall|전반적으로|문장 맨 앞에도 자주 온다
reaction|반응|react 반응하다
positive|긍정적인|↔ negative 부정적인
have an effect on|~에 영향을 미치다|= affect, influence
perspective|관점, 시각|= viewpoint
be capable of|~할 수 있다|of 뒤에 명사나 동명사`],
['대화문 표현','6~9',`be good at|~을 잘하다|= be skilled at / at 뒤에 명사나 동명사
be interested in|~에 관심이 있다|= be into / in 뒤에 명사나 동명사
personality|성격|personal 개인적인
treat|(사람을) 대하다|treat people kindly 사람들을 친절하게 대하다
atmosphere|분위기|a warm atmosphere 따뜻한 분위기
conflict|갈등|have a conflict 갈등을 겪다
inspire|영감을 주다|inspiration 영감
seek|찾다, 구하다|seek – sought – sought
attitude|태도|a good attitude 좋은 태도
unique|독특한, 하나뿐인|a unique idea 독특한 생각
emotion|감정|emotional 감정적인
advice|조언|셀 수 없는 명사 / advise 조언하다
pursue|(꿈·목표를) 좇다|pursue a dream 꿈을 좇다
strength|강점, 장점|↔ weakness 약점
quality|(사람의) 자질|good qualities 좋은 자질
praise|칭찬하다|praise A for B B 때문에 A를 칭찬하다
stand out|눈에 띄다|stand – stood – stood
identity|정체성|identify 알아보다, 확인하다
make sense|일리가 있다, 말이 되다|make – made – made
in front of|~의 앞에(서)|in front of others 다른 사람들 앞에서`]
].map(([t,p,s])=>({t,p,w:s.split('\n').map(l=>{const [en,ko,n]=l.split('|');return {en,ko,n};})}));
const ALL = W.flatMap(g=>g.w);

const D = [
{t:'동아리 고르기',f:'관심 말하기 · 잘하는 것 묻고 답하기',l:[
 ['Sumin','Daniel, have you decided which club to join this semester?','다니엘, 이번 학기에 어떤 동아리에 들지 정했어?'],
 ['Daniel','Not yet. I’m interested in cooking, but I’ve never cooked on my own.','아직이야. 나는 요리에 관심이 있는데, 혼자 요리해 본 적은 없어.'],
 ['Sumin','Then why don’t you join our baking club? The atmosphere is really warm.','그러면 우리 제빵 동아리에 들어오는 게 어때? 분위기가 정말 따뜻해.'],
 ['Daniel','Sounds fun, but what if I burn everything? I don’t want to stand out like that.','재미있겠다. 그런데 내가 다 태워 버리면 어떡해? 그렇게 눈에 띄고 싶지는 않아.'],
 ['Sumin','Don’t worry. I burned my first cookies, too. Making mistakes is part of learning.','걱정하지 마. 나도 처음 만든 쿠키를 태웠어. 실수하는 것은 배움의 일부야.'],
 ['Daniel','That makes sense. What are you good at, Sumin?','일리가 있네. 수민아, 너는 무엇을 잘해?'],
 ['Sumin','I’m good at decorating cakes. I can show you how on Friday.','나는 케이크를 잘 꾸며. 금요일에 어떻게 하는지 보여 줄게.'],
 ['Daniel','Great! Count me in. I’ll bring some chocolate.','좋아! 나도 할게. 초콜릿을 좀 가져갈게.']]},
{t:'축제 영화 만들기',f:'잘하는 것과 못하는 것 · 관심 말하기',l:[
 ['Mina','Jaeho, our class needs someone to make a short film for the festival.','재호야, 우리 반에 축제에서 보여 줄 단편 영화를 만들 사람이 필요해.'],
 ['Jaeho','I’d love to help. I’m good at editing videos, but I’m not good at writing stories.','기꺼이 도울게. 나는 영상 편집은 잘하는데, 이야기 쓰기는 잘 못해.'],
 ['Mina','That’s fine. Hana is interested in writing, so you two can work together.','괜찮아. 하나가 글쓰기에 관심이 있으니까 둘이 함께 하면 돼.'],
 ['Jaeho','Perfect. But what if we have different opinions? I don’t like conflicts.','딱 좋다. 그런데 우리 의견이 다르면 어떡하지? 나는 갈등을 좋아하지 않아.'],
 ['Mina','Here’s my advice. Listen to her ideas first, and then share yours.','내가 조언해 줄게. 하나의 생각을 먼저 듣고, 그다음에 네 생각을 말해 봐.'],
 ['Jaeho','Good point. Which part are you interested in, Mina?','좋은 생각이야. 미나야, 너는 어떤 역할에 관심이 있어?'],
 ['Mina','I’m interested in acting. Showing different emotions is exciting to me.','나는 연기에 관심이 있어. 여러 가지 감정을 보여 주는 것은 나에게 신나는 일이야.'],
 ['Jaeho','Then you should be our main character. You always inspire us with your positive attitude!','그럼 네가 주인공을 해야겠다. 너는 늘 긍정적인 태도로 우리에게 영감을 주잖아!']]}];

const S = [
['Yuna was a careful student who tended to choose only the things she could already do well.','유나는 자기가 이미 잘할 수 있는 일만 고르는 경향이 있는 조심스러운 학생이었다.','tend to + 동사원형 ~하는 경향이 있다 / the things (that) she could ~ 목적격 관계대명사 생략'],
['For her, making mistakes in front of other people was the worst thing she could imagine.','그녀에게 다른 사람들 앞에서 실수하는 것은 상상할 수 있는 가장 나쁜 일이었다.','주어는 making. 바로 앞의 people이 아니라 making에 맞춰 단수 was를 쓴다',1],
['One spring afternoon, however, the chain of her old bicycle broke on the way home from school.','그런데 어느 봄날 오후, 학교에서 집으로 가는 길에 그녀의 낡은 자전거 체인이 끊어졌다.','however 그런데, 하지만 (이야기의 방향이 바뀐다) / break – broke – broken'],
['She pushed it to a small repair shop, where the owner, Mr. Han, was cleaning his tools.','그녀는 자전거를 작은 수리점까지 밀고 갔는데, 그곳에서는 주인인 한 아저씨가 도구를 닦고 있었다.','where: 관계부사. 앞의 장소(a small repair shop)를 덧붙여 설명한다. 뒤에 완전한 문장이 온다'],
['Instead of repairing the bicycle himself, he made her look closely at the broken chain.','자전거를 직접 고쳐 주는 대신, 그는 그녀가 끊어진 체인을 자세히 보게 했다.','made + her + look (동사원형) / instead of + 동명사 ~하는 대신',2],
['“Fixing it on your own will teach you more than watching me,” he said with a smile.','“네 힘으로 그것을 고쳐 보는 것이 나를 지켜보는 것보다 더 많은 것을 가르쳐 줄 거야.”라고 그가 웃으며 말했다.','Fixing it on your own이 주어, will teach가 동사 / Fixing과 watching을 비교한다',1],
['His words made Yuna feel nervous, but she was also curious about how the chain worked.','그의 말은 유나가 초조함을 느끼게 했지만, 그녀는 체인이 어떻게 작동하는지도 궁금했다.','made + Yuna + feel (동사원형) / how + 주어 + 동사: 간접의문문의 어순',2],
['As a result, she decided to visit the shop every Saturday until the end of the semester.','그 결과, 그녀는 학기가 끝날 때까지 토요일마다 그 가게에 가기로 결심했다.','As a result 그 결과 / decide + to부정사 ~하기로 결심하다'],
['Learning to use the tools properly took much longer than she had expected.','도구를 제대로 쓰는 법을 배우는 것은 그녀가 예상했던 것보다 훨씬 오래 걸렸다.','주어는 Learning, 동사는 took / much + 비교급 훨씬 더 / had expected 과거완료',1],
['Her hands turned black with oil, and she put the chain on the wrong way three times.','그녀의 손은 기름으로 까매졌고, 그녀는 체인을 세 번이나 잘못 끼웠다.','turn + 형용사 ~하게 되다 / the wrong way 잘못된 방식으로 / put은 과거형도 put'],
['Nevertheless, Mr. Han never blamed her; instead, he made her explain what had gone wrong each time.','그럼에도 불구하고 한 아저씨는 결코 그녀를 탓하지 않았고, 대신 매번 무엇이 잘못되었는지 설명하게 했다.','made + her + explain (동사원형) / blame 탓하다 / go wrong 잘못되다',2],
['Explaining her mistakes aloud was awkward, but it helped her see them from a different perspective.','자기 실수를 소리 내어 설명하는 것은 어색했지만, 그녀가 실수를 다른 관점에서 보도록 도와주었다.','주어는 Explaining → 단수 was / help + 목적어 + (to) 동사원형',1],
['After five weeks of practice, she finally managed to fix the chain without any help.','5주 동안 연습한 끝에, 그녀는 마침내 아무 도움 없이 체인을 고쳐 냈다.','manage to + 동사원형 용케 ~해내다'],
['Riding home on the bicycle that she had repaired herself was more satisfying than getting a perfect score.','자기가 직접 고친 자전거를 타고 집에 가는 것은 만점을 받는 것보다 더 만족스러웠다.','Riding ~ herself가 긴 주어, 동사는 was / satisfying 만족감을 주는',1],
['That summer, Yuna and Mr. Han held a free repair day for the children in their neighborhood.','그해 여름, 유나와 한 아저씨는 동네 아이들을 위해 무료 수리의 날을 열었다.','hold(열다) – held – held'],
['When a worried boy dropped a tool, Yuna made him laugh by telling him about her own mistakes.','걱정하던 한 소년이 도구를 떨어뜨렸을 때, 유나는 자기 실수를 이야기해 주어 그를 웃게 했다.','made + him + laugh (동사원형) / by + 동명사 ~함으로써',2],
['Leaving her comfort zone did not make Yuna perfect, but it made her grow into a braver person.','안전지대를 떠나는 것은 유나를 완벽하게 만들지는 않았지만, 그녀가 더 용감한 사람으로 성장하게 했다.','핵심문법 두 가지가 모두 들어 있는 문장 / make Yuna perfect: make + 목적어 + 형용사',3]];

const word=en=>ALL.find(w=>w.en===en);
/* 첫 글자나 글자 수 힌트에 맞는 다른 낱말도 정답으로 받아요 */
const SAME={'stand out':['stick out'],relationship:['relation'],'draw attention to':['call attention to'],involve:['include','contain'],reaction:['response'],absorbed:['immersed'],nervous:['anxious'],concern:['anxiety'],emotion:['feeling'],realize:['realise','recognize'],satisfying:['satisfactory','fulfilling'],version:['edition'],seek:['find','search'],pursue:['follow'],properly:['suitably'],'be afraid of':['be scared of'],'have an effect on':['have an impact on','have effect on']};
const more=(q,w)=>({...q,a:[].concat(q.a,SAME[w.en]||[])}), wk=w=>more(wr(w.ko,w.en),w);
/* 말 조각을 이어 인정하는 답을 모두 만들어요 */
const all=(...p)=>p.reduce((r,b)=>r.flatMap(x=>b.map(y=>(x+' '+y).trim())),['']);
const IM=['I’m','I am'];
const Qs = {
 write:()=>'opportunity|semester|comfort zone|assignment|curious|awkward|preference|realize|distract|on one’s own|overcome|instructor|properly|manage to|confident|perspective|have an effect on|personality|conflict|attitude|advice'.split('|').map(e=>wk(word(e))),
 fill:()=>{const g=(L,box)=>L.map(([q,a])=>mc(q,a,shuf(box.filter(b=>b!==a)).slice(0,3),'','빈칸에 알맞은 낱말은?'));
  return g([['The little boy was so ____ about the magic box that he tried to look inside.','curious'],['The ____ silence made everyone look down at the floor.','awkward'],['The ending was not ____ because too many questions were left unanswered.','satisfying'],['The opposite of a “negative” answer is a ____ one.','positive'],['No two snowflakes are the same. Each one is ____.','unique']],['curious','awkward','satisfying','positive','unique'])
  .concat(g([['A school year is divided into two parts. The first ____ starts in March.','semester'],['Studying abroad is a great ____ to meet new people.','opportunity'],['The two brothers had a ____ over who would use the computer.','conflict'],['I didn’t know which course to take, so I asked my teacher for ____.','advice'],['Patience is her greatest ____. She never gives up easily.','strength'],['I stayed up late to finish my science ____.','assignment']],['semester','opportunity','conflict','advice','strength','assignment']),
  g([['to succeed in controlling something difficult, such as fear','overcome'],['to make someone stop paying attention to something','distract'],['to say good things about someone’s work or actions','praise'],['to look for something that you want or need','seek'],['to give someone the desire to do something creative','inspire'],['to begin to understand a fact that was not clear before','realize'],['to look good on someone','suit'],['to behave toward someone in a certain way','treat']],['overcome','distract','praise','seek','inspire','realize','suit','treat']).map(q=>({...q,sub:'영어 풀이에 맞는 낱말은?'})));},
 vtest:()=>{const L=shuf(ALL).slice(0,20);return L.map((w,i)=>i%2?wk(w):mc(w.en,w.ko,shuf(ALL.filter(x=>x.ko!==w.ko)).slice(0,3).map(x=>x.ko),w.n,'알맞은 뜻은?'));},
 dexp:()=>[
  mc('내가 케이크를 잘 꾸민다고 말할 때','I’m good at decorating cakes.',['I’m interested in decorating cakes.','I’m tired of decorating cakes.','I’m afraid of decorating cakes.'],'I’m good at + 명사 / 동명사 나는 ~을 잘해.','알맞은 말은?'),
  mc('내가 연기에 관심이 있다고 말할 때','I’m interested in acting.',['I’m good at acting.','I’ve never tried acting.','I’m worried about acting.'],'I’m interested in + 명사 / 동명사 나는 ~에 관심이 있어.','알맞은 말은?'),
  mc('상대가 무엇을 잘하는지 물을 때','What are you good at?',['What are you looking at?','What are you afraid of?','What are you waiting for?'],'문장 끝의 at을 빠뜨리지 않아요.','알맞은 말은?'),
  mc('I’m good at singing. 과 뜻이 가장 가까운 것은?','I’m skilled at singing.',['I’m into singing.','I’m curious about singing.','I’m nervous about singing.'],'be skilled at ~에 능숙하다 / be into, be curious about은 관심을 나타내요.','바꿔 쓸 수 있는 말은?')],
 dfill:()=>[
  ty('I’m ____ in cooking, but I’ve never cooked on my own.','interested','be interested in ~에 관심이 있다','나는 요리에 관심이 있는데, 혼자 요리해 본 적은 없어.','i _'),
  ty('The ____ is really warm.',['atmosphere','mood','vibe'],'atmosphere 분위기','분위기가 정말 따뜻해.','a _'),
  ty('I don’t want to ____ out like that.',['stand','stick'],'stand out 눈에 띄다','그렇게 눈에 띄고 싶지는 않아.','s _'),
  ty('That makes ____.','sense','make sense 일리가 있다','일리가 있네.','s _'),
  ty('I’m good ____ decorating cakes.','at','be good at ~을 잘하다','나는 케이크를 잘 꾸며.','a _'),
  ty('But what if we have different opinions? I don’t like ____.',['conflicts','conflict'],'conflict 갈등','그런데 우리 의견이 다르면 어떡하지? 나는 갈등을 좋아하지 않아.','c _'),
  ty('Here’s my ____. Listen to her ideas first, and then share yours.',['advice','tip'],'advice 조언 (셀 수 없는 명사)','내가 조언해 줄게. 하나의 생각을 먼저 듣고, 그다음에 네 생각을 말해 봐.','a _'),
  ty('You always ____ us with your positive attitude!','inspire','inspire 영감을 주다','너는 늘 긍정적인 태도로 우리에게 영감을 주잖아!','i _')],
 dorder:()=>D.map(d=>({k:'or',col:1,q:d.t,sub:'대화가 자연스럽게 이어지도록 순서대로 눌러요',a:d.l.map(x=>x[0]+': '+x[1]).join('\n'),t:d.l.map(x=>x[0]+': '+x[1]),n:''})),
 dtest:()=>[
  mc('A: What are you good at?\nB: ____','I’m good at taking care of plants.',['I’m looking at the stars.','I’m afraid of the dark.','It’s good for your health.'],'잘하는 것을 묻는 말이에요.','알맞은 대답은?'),
  mc('A: I’m interested in history, but I don’t know where to start.\nB: ____','How about visiting a museum first?',['The semester ends in July.','I’m good at swimming.','That’s why I don’t like museums.'],'관심 있는 일을 어떻게 시작할지 알려 주는 말이 와야 해요.','알맞은 대답은?'),
  mc('A: I’m not good at singing. What if I make a mistake on stage?\nB: ____','Don’t worry. Everyone makes mistakes at first.',['Sure. The stage is next to the gym.','Congratulations! You won first prize.','Yes, I sang it yesterday.'],'걱정하는 친구를 안심시켜요.','알맞은 대답은?'),
  mc('A: ____\nB: Yes, I love it! I draw every weekend.','Are you interested in drawing?',['What are you good at?','Have you finished your assignment?','Which club did you join?'],'Yes로 답할 수 있고, 그림에 관심이 있는지 묻는 말이어야 해요.','알맞은 말은?'),
  mc('다니엘이 관심 있는 것은?','요리',['노래','연기','영상 편집'],'I’m interested in cooking','대화 「동아리 고르기」'),
  mc('수민이가 잘하는 것은?','케이크 꾸미기',['초콜릿 고르기','사진 찍기','이야기 쓰기'],'I’m good at decorating cakes.','대화 「동아리 고르기」'),
  mc('재호가 잘 못한다고 말한 것은?','이야기 쓰기',['영상 편집','연기','요리'],'I’m not good at writing stories','대화 「축제 영화 만들기」'),
  mc('미나가 재호에게 해 준 조언은?','상대의 생각을 먼저 듣기',['혼자서 영화를 만들기','의견을 말하지 않기','주인공을 바꾸기'],'Listen to her ideas first','대화 「축제 영화 만들기」'),
  mc('두 대화에 모두 나오는 말은?','I’m good at ~.',['Count me in.','That makes sense.','Good point.'],'수민이와 재호가 모두 자기가 잘하는 것을 말해요.','두 대화를 떠올려 보세요'),
  mc('I’m interested in ____ short films.','making',['make','made','to make'],'전치사 in 뒤에는 명사나 동명사가 와요.','알맞은 말은?')],
 flow:()=>[
  mc('자전거가 고장 나기 전, 유나는 어떤 학생이었나요?','이미 잘하는 일만 고르는 학생',['새로운 일을 즐겨 하는 학생','실수를 자주 자랑하는 학생','남의 물건을 고쳐 주는 학생'],'tended to choose only the things she could already do well','글의 흐름 ①'),
  mc('유나가 혼자 힘으로 체인을 고치기까지 얼마나 연습했나요?','5주',['3일','일주일','1년'],'After five weeks of practice','글의 흐름 ②'),
  mc('유나의 마음은 어떻게 바뀌었나요?','초조함 → 만족스러움',['지루함 → 화남','신남 → 실망함','편안함 → 부끄러움'],'feel nervous → more satisfying than getting a perfect score','글의 흐름 ③'),
  mc('이 글의 주제로 가장 알맞은 것은?','실수를 겪으며 성장하는 과정',['좋은 자전거를 고르는 방법','만점을 받는 공부 습관','동네 가게를 살리는 방법'],'마지막 문장에 글쓴이가 하고 싶은 말이 담겨 있어요.','글 전체 보기'),
  mc('이 글의 교훈과 가장 가까운 말은?','서툴러도 직접 해 보면 배운다',['잘 못하는 일은 남에게 맡긴다','실수는 숨기는 것이 좋다','빨리 끝내는 것이 가장 중요하다'],'Fixing it on your own will teach you more','글 전체 보기'),
  ty('Yuna was afraid of making ____.',['mistakes','a mistake'],'making mistakes ~ was the worst thing','한 문단으로 요약하기','m _'),
  ty('Mr. Han told her to ____ the bicycle on her own.',['fix','repair'],'tell + 사람 + to부정사 ~에게 …하라고 말하다','한 문단으로 요약하기','f _'),
  ty('She visited the shop every ____ and finally succeeded.',['Saturday','week'],'every + 단수 명사 ~마다','한 문단으로 요약하기','S _'),
  ty('In the end, leaving her comfort zone helped her ____ into a braver person.',['grow','to grow'],'help + 목적어 + (to) 동사원형','한 문단으로 요약하기','g _')],
 chunk:()=>[['For her, / making mistakes / in front of other people / was the worst thing / she could imagine.','그녀에게/실수하는 것은/다른 사람들 앞에서/가장 나쁜 일이었다/그녀가 상상할 수 있는'],['Instead of repairing the bicycle himself, / he made her look closely / at the broken chain.','자전거를 직접 고쳐 주는 대신/그는 그녀가 자세히 보게 했다/끊어진 체인을'],['Learning to use the tools properly / took much longer / than she had expected.','도구를 제대로 쓰는 법을 배우는 것은/훨씬 오래 걸렸다/그녀가 예상했던 것보다'],['Nevertheless, / Mr. Han never blamed her; / instead, he made her explain / what had gone wrong / each time.','그럼에도 불구하고/한 아저씨는 결코 그녀를 탓하지 않았다/대신 그녀가 설명하게 했다/무엇이 잘못되었는지/매번'],['Riding home on the bicycle / that she had repaired herself / was more satisfying / than getting a perfect score.','자전거를 타고 집에 가는 것은/그녀가 직접 고친/더 만족스러웠다/만점을 받는 것보다'],['Leaving her comfort zone / did not make Yuna perfect, / but it made her grow / into a braver person.','안전지대를 떠나는 것은/유나를 완벽하게 만들지는 않았다/하지만 그녀가 성장하게 했다/더 용감한 사람으로']].map(([q,a])=>({k:'or',q,a:a.split('/').join(' '),t:a.split('/'),n:a.split('/').join(' / '),sub:'영어 순서대로 우리말을 눌러요'})),
 check:()=>[ox('유나는 잘 못하는 일에도 자주 도전하는 학생이었다.','✕','tended to choose only the things she could already do well'),ox('자전거 체인은 집으로 가는 길에 끊어졌다.','○','broke on the way home from school'),ox('한 아저씨는 유나의 자전거를 바로 고쳐 주었다.','✕','Instead of repairing the bicycle himself'),ox('유나는 체인이 어떻게 작동하는지 궁금해했다.','○','curious about how the chain worked'),ox('유나는 도구 쓰는 법을 예상보다 빨리 배웠다.','✕','took much longer than she had expected'),ox('한 아저씨는 유나가 실수할 때마다 탓했다.','✕','Mr. Han never blamed her'),ox('유나는 마침내 도움 없이 체인을 고쳤다.','○','she finally managed to fix the chain without any help'),ox('유나와 한 아저씨는 여름에 무료 수리의 날을 열었다.','○','That summer, Yuna and Mr. Han held a free repair day'),
  mc('She pushed it to a small repair shop, 에서 it은?','her bicycle',['her school','the shop','a tool'],'앞 문장의 her old bicycle','가리키는 말 찾기'),
  mc('“Fixing it on your own will teach you more than watching me,” 에서 me는?','Mr. Han',['Yuna','the worried boy','Yuna’s teacher'],'수리점 주인인 한 아저씨가 한 말이에요.','가리키는 말 찾기'),
  mc('it helped her see them from a different perspective 에서 them은?','her mistakes',['the tools','her hands','the children'],'같은 문장 앞쪽의 her mistakes','가리키는 말 찾기'),
  mc('Yuna made him laugh 에서 him은?','the worried boy',['Mr. Han','Yuna’s father','the shop owner'],'도구를 떨어뜨린 소년','가리키는 말 찾기'),
  mc('but it made her grow into a braver person 에서 it은?','leaving her comfort zone',['being perfect','the free repair day','getting a perfect score'],'문장 맨 앞의 Leaving her comfort zone','가리키는 말 찾기')],
 pwrite:()=>[
  ty('How often did Yuna visit the repair shop?',[...all(['She','Yuna'],['visited','went to'],['the repair shop','the shop','it'],['every Saturday.','every Saturday until the end of the semester.','on Saturdays.','once a week.','every week.']),...all(['She','Yuna'],['went there','visited there'],['every Saturday.','every Saturday until the end of the semester.','on Saturdays.','once a week.','every week.']),'Every Saturday.','Every Saturday until the end of the semester.','On Saturdays.','Once a week.','Every week.'],'Every Saturday.도 정답이에요.','질문에 영어로 답하세요'),
  or('매일 일기를 쓰는 것은 너를 더 나은 작가로 만든다.','Keeping a diary every day makes you a better writer.',['Keeping','a diary','every day','makes','you','a better writer'],'주어는 Keeping a diary every day → 단수 makes'),
  ty('What did Mr. Han make Yuna do each time she made a mistake?',['He made her explain what had gone wrong.','She was made to explain what had gone wrong.',...all(['He made her','He made Yuna','Mr. Han made her','Mr. Han made Yuna','She had to','Yuna had to','He had her','Explain','To explain'].map(x=>/xplain/.test(x)?x:x+' explain'),['what had gone wrong','what went wrong','her mistake','her mistakes','her mistakes aloud','the mistake','what was wrong'],['','each time','every time'])],'made + 목적어 + 동사원형','질문에 영어로 답하세요'),
  ty('그 소식은 우리를 웃게 했다. (the news, make, laugh)','The news made us laugh.','made + us + laugh (동사원형)','우리말에 맞게 쓰세요')],
 key:()=>[[1,'making'],[5,['Fixing','Repairing']],[8,'Learning'],[11,['Explaining','Describing']]].map(([i,x])=>{const a=[].concat(x)[0];return ty(S[i][0].replace(a,'____'),x,'주어 자리의 동명사(-ing) ~하는 것은',S[i][1],a[0]+' _');}).concat([[4,['her look','Yuna look']],[6,['Yuna feel','her feel']],[10,['her explain','Yuna explain']],[15,['him laugh','the boy laugh','him smile']]].map(([i,x])=>ty(S[i][0].replace(x[0],'____ ____'),x,'make + 목적어 + 동사원형 ~가 …하게 하다',S[i][1],x[0].split(' ').map(y=>y[0]+' _').join('  ')))),
 gwrite:()=>[
  ty('It is difficult to get up early. → Getting으로 시작','Getting up early is difficult.','동명사 주어 + 단수 동사 is','뜻이 같도록 바꿔 쓰세요'),
  ty('When I heard the song, I felt happy. → The song made로 시작',['The song made me feel happy.','The song made me happy.'],'made + me + feel (동사원형) / made me happy도 정답','뜻이 같도록 바꿔 쓰세요'),
  ty('매일 걷는 것은 네 건강에 좋다. (walk, every day, good for, health)','Walking every day is good for your health.','Walking every day가 주어 → is','동명사 주어로 쓰세요'),
  ty('우리 선생님은 우리가 영어로 말하게 하신다. (make, speak, in English)',['Our teacher makes us speak in English.','My teacher makes us speak in English.'],'주어 Our teacher는 he/she로 바꿀 수 있어서 makes, 목적어 뒤에는 speak','우리말에 맞게 쓰세요')]
};
const CORE='semester,push,comfort zone,assignment,challenge,experience,opportunity,curious,awkward,realize,be afraid of,overcome,properly,manage to,nervous,confident,concern,reaction,positive,perspective,be good at,be interested in,atmosphere,conflict,inspire,emotion,advice,strength,make sense,in front of'.split(',');
const core=()=>ALL.filter(w=>CORE.includes(w.en));
const groups=()=>E.lv()!=='lo'?W:W.map(g=>({...g,w:g.w.filter(w=>CORE.includes(w.en))}));
const say3=(w)=>({...mc(w.en,w.ko,shuf(core().filter(x=>x.ko!==w.ko)).slice(0,2).map(x=>x.ko),w.n,'알맞은 뜻은?'),en:w.en});
const len=e=>e.replace(/[A-Za-z]/g,'_ ').trim();
const wl=w=>more(ty(w.ko,w.en,w.n,'영어로 써요','글자 수  '+len(w.en)),w);
const dl=()=>D.flatMap(d=>d.l).map(x=>[x[1],x[2]]);
const mean=(L,i,k)=>({...mc(L[i][0],L[i][1],shuf(L.filter(p=>p[1]!==L[i][1])).slice(0,2).map(p=>p[1]),'',k),en:L[i][0]});
const noh=q=>({...q,h:''});
/* 우리말 뜻만 보고 쓸 때 문장에 넣어도 맞는 말 */
const ALSO={opportunity:'chance',semester:'term',assignment:['homework','project'],satisfying:'satisfactory',strength:'strong point'};
Object.assign(Qs,{
 lmean:()=>shuf(core()).map((w,i)=>i<15?say3(w):mc(w.ko,w.en,shuf(core().filter(x=>x.ko!==w.ko)).slice(0,2).map(x=>x.en),w.n,'알맞은 영어는?')),
 ltest:()=>shuf(core()).slice(0,15).map(say3),
 ldmean:()=>[0,1,3,4,8,9,12,14].map(i=>mean(dl(),i,'무슨 뜻일까요?')),
 ldcheck:()=>[
  mc('“I’m interested in cooking, but I’ve never cooked on my own.”\n다니엘은 요리에 대해 뭐라고 하나요?','관심은 있지만 혼자 해 본 적은 없다',['매일 혼자 요리한다','관심이 전혀 없다'],'be interested in ~에 관심이 있다 / on my own 혼자서','대화 「동아리 고르기」'),
  mc('“What if I burn everything?”\n다니엘이 걱정하는 것은?','음식을 다 태우는 것',['동아리에 늦는 것','초콜릿을 잃어버리는 것'],'burn 태우다','대화 「동아리 고르기」'),
  mc('“Making mistakes is part of learning.”\n수민이가 하고 싶은 말은?','실수해도 괜찮다',['실수하면 안 된다','혼자 배워야 한다'],'part of learning 배움의 일부','대화 「동아리 고르기」'),
  mc('“I’m good at editing videos.”\n재호가 잘하는 것은?','영상 편집',['이야기 쓰기','노래 부르기'],'be good at ~을 잘하다','대화 「축제 영화 만들기」'),
  mc('“Listen to her ideas first, and then share yours.”\n미나는 무엇을 먼저 하라고 하나요?','하나의 생각을 듣는 것',['자기 생각을 말하는 것','영화를 찍는 것'],'first 먼저','대화 「축제 영화 만들기」'),
  mc('“You always inspire us with your positive attitude!”\n재호는 미나를 어떻게 생각하나요?','긍정적인 태도로 힘을 주는 친구',['걱정이 많은 친구','약속을 안 지키는 친구'],'positive attitude 긍정적인 태도','대화 「축제 영화 만들기」')],
 ldtest:()=>[2,6,10,11].map(i=>mean(dl(),i,'무슨 뜻일까요?')).concat([
  mc('케이크를 잘 꾸미는 사람은?','수민',['다니엘','재호'],'I’m good at decorating cakes.','누구일까요?'),
  mc('연기에 관심이 있는 사람은?','미나',['재호','수민'],'I’m interested in acting.','누구일까요?'),
  mc('다니엘이 가져오겠다고 한 것은?','초콜릿',['쿠키','케이크'],'I’ll bring some chocolate.','내용 알기'),
  mc('재호네 반이 축제를 위해 만들려는 것은?','단편 영화',['빵과 쿠키','노래'],'make a short film for the festival','내용 알기')]),
 lflow:()=>[
  mc('유나가 가장 나쁜 일이라고 생각한 것은?','사람들 앞에서 실수하는 것',['학교에 늦는 것','자전거를 타는 것'],'making mistakes in front of other people was the worst thing','글의 흐름'),
  mc('자전거에 무슨 일이 생겼나요?','체인이 끊어졌다',['바퀴가 없어졌다','누가 훔쳐 갔다'],'the chain of her old bicycle broke','글의 흐름'),
  mc('한 아저씨는 유나에게 무엇을 하게 했나요?','체인을 자세히 보게 했다',['새 자전거를 사게 했다','가게를 청소하게 했다'],'he made her look closely at the broken chain','글의 흐름'),
  mc('유나는 수리점에 언제 갔나요?','토요일마다',['날마다','한 달에 한 번'],'every Saturday','글의 흐름'),
  mc('안전지대를 떠난 유나는 어떻게 되었나요?','더 용감한 사람으로 성장했다',['무엇이든 완벽하게 하게 되었다','자전거를 다시 타지 않았다'],'it made her grow into a braver person','글의 흐름')],
 lsent:()=>[0,2,4,6,8,10,12,16].map(i=>mean(S,i,'무슨 뜻일까요?')),
 lcheck:()=>Qs.check().slice(0,8),
 lphr:()=>[['making mistakes in front of people','사람들 앞에서 실수하는 것',['사람들 앞에서 실수한 학생','사람들의 실수를 고치는 것'],'동사 + -ing ~하는 것'],['learning to use the tools','도구 쓰는 법을 배우는 것',['도구 쓰는 법을 가르치는 것','도구를 새로 사는 것'],'learning 배우는 것'],['riding home on the bicycle','자전거를 타고 집에 가는 것',['자전거를 집에 두는 것','집에서 자전거를 고치는 것'],'riding 타고 가는 것'],['leaving her comfort zone','안전지대를 떠나는 것',['안전지대에 머무는 것','안전지대를 만드는 것'],'leaving 떠나는 것'],['He made her look at the chain.','그는 그녀가 체인을 보게 했다.',['그는 그녀에게 체인을 만들어 주었다.','그녀는 그가 체인을 보게 했다.'],'made + 누구 + 하다: ~가 …하게 했다'],['Yuna made him laugh.','유나는 그를 웃게 했다.',['그가 유나를 웃게 했다.','유나는 그를 보고 웃었다.'],'웃은 사람은 him(그)이에요.'],['His words made Yuna feel nervous.','그의 말은 유나가 초조함을 느끼게 했다.',['유나의 말은 그가 초조함을 느끼게 했다.','그는 유나에게 초조하다고 말했다.'],'초조함을 느낀 사람은 유나예요.'],['It made her grow.','그것은 그녀가 성장하게 했다.',['그녀는 그것을 키웠다.','그것은 그녀를 멈추게 했다.'],'grow 성장하다']].map(([q,a,w,n])=>mc(q,a,w,n,'무슨 뜻일까요?')),
 lorder:()=>[['유나는 그를 웃게 했다.',['Yuna','made','him','laugh'],'made + 누구 + 하다'],['혼자 여행하는 것은 신난다.',['Traveling alone','is','exciting'],'‘~하는 것’이 문장 맨 앞에 와요.'],['그는 그녀가 체인을 보게 했다.',['He','made','her','look at','the chain'],'made + 누구 + 하다'],['그 도구를 쓰는 것은 어려웠다.',['Using','the tools','was','difficult'],'Using the tools 그 도구를 쓰는 것'],['그 영화는 나를 울게 했다.',['The movie','made','me','cry'],'made + 누구 + 하다'],['새 친구를 사귀는 것은 쉽지 않다.',['Making','new friends','is not','easy'],'make friends 친구를 사귀다']].map(([q,t,n])=>or(q,t.join(' '),t,n)),
 lright:()=>[
  mc('실수하는 것은 나쁜 일이 아니다.\n____ mistakes is not a bad thing.','Making',['Make'],'‘~하는 것은’은 동사에 -ing를 붙여요.','알맞은 말은?'),
  mc('자전거를 고치는 것은 시간이 걸린다.\nFixing bicycles ____ time.','takes',['take'],'‘고치는 것’ 하나를 말하니까 it으로 바꿀 수 있어서 takes예요.','알맞은 말은?'),
  mc('일찍 자는 것은 건강에 좋다.\n____ to bed early is good for your health.','Going',['Goes'],'‘~하는 것은’은 동사에 -ing를 붙여요.','알맞은 말은?'),
  mc('그 광대는 우리를 웃게 했다.\nThe clown made us ____.','laugh',['to laugh'],'made + 누구 뒤에는 동사의 원래 모양을 써요.','알맞은 말은?'),
  mc('선생님은 내가 그 책을 읽게 하셨다.\nMy teacher made me ____ the book.','read',['reading'],'made + 누구 뒤에는 동사의 원래 모양을 써요.','알맞은 말은?'),
  mc('엄마는 내가 늦게까지 깨어 있게 해 주셨다.\nMy mom let me ____ up late.','stay',['to stay'],'let도 make처럼 뒤에 동사의 원래 모양을 써요.','알맞은 말은?')],
 hform:()=>[['satisfy 만족시키다 → 만족스러운 (형용사)',['satisfying','satisfactory']],['prefer 더 좋아하다 → 선호 (명사)','preference'],['react 반응하다 → 반응 (명사)','reaction'],['instruct 가르치다 → 강사 (명사)','instructor'],['confident 자신 있는 → 자신감 (명사)','confidence'],['distract 산만하게 하다 → 주의를 흩뜨리는 것 (명사)','distraction']].map(([q,a])=>ty(q,a,'','형태를 바꿔 써요')),
 hword:()=>shuf(ALL).slice(0,40).map(wl),
 htest:()=>shuf(ALL).slice(0,30).map(wl),
 hfill:()=>Qs.fill().map((q,i)=>{const w=word(q.a);return i<11?ty(q.q,[q.a].concat(ALSO[q.a]||[]),w.n,'우리말 뜻: '+w.ko):ty(q.q,q.a==='realize'?['realize','realise']:q.a,w.ko,'영어 풀이에 맞는 낱말을 써요','글자 수  '+len(q.a));}),
 hdfill:()=>Qs.dfill().map(noh),
 hdwrite:()=>[['나는 연기에 관심이 있어. (interested, act)',all(IM,['interested in acting.'])],['나는 영상 편집을 잘해. (good, edit, videos)',all(IM,['good at editing videos.','good at editing the videos.'])],['실수하는 것은 배움의 일부야. (make mistakes, part of, learn)',['Making mistakes is part of learning.','Making mistakes is a part of learning.','To make mistakes is part of learning.','To make mistakes is a part of learning.','It is part of learning to make mistakes.','It’s part of learning to make mistakes.','It is a part of learning to make mistakes.','It’s a part of learning to make mistakes.']],['우리 제빵 동아리에 들어오는 게 어때? (why, join, baking club)',['Why don’t you join our baking club?','Why do you not join our baking club?','Why not join our baking club?']],['미나야, 너는 어떤 역할에 관심이 있어? (which part, interested)',['Which part are you interested in, Mina?','Mina, which part are you interested in?','In which part are you interested, Mina?','Mina, in which part are you interested?','In which part are you interested?','Which part are you interested in?']],['여러 가지 감정을 보여 주는 것은 나에게 신나는 일이야. (show, different emotions, exciting)',[...all(['Showing different emotions','To show different emotions'],['is exciting'],['to me.','for me.']),...all(['It is exciting','It’s exciting'],['to me','for me'],['to show different emotions.'])]]].map(([q,a])=>ty(q,a,'','괄호 안의 말을 쓰되 필요하면 형태를 바꿔요')),
 hpwrite:()=>Qs.pwrite().concat([
  ty('Yuna used to avoid mistakes. However, Mr. Han made her ____ the chain on her own, and ____ out of her comfort zone changed her. (step, repair)',['repair stepping','repair, and stepping'],'made + her + 동사원형 repair / 주어 자리의 동명사 stepping','요약문 빈칸 두 개에 들어갈 말을 차례로 쓰세요 (괄호 안의 말을 알맞은 형태로, 두 낱말)'),
  ty('What was more satisfying to Yuna than getting a perfect score?',(()=>{const r=all(['Riding home on the bicycle','Riding home on her bicycle','Riding the bicycle home','Riding home on a bicycle','Riding home on the bike'],['that she','which she','she'],['had repaired','repaired','had fixed','fixed'],['herself','by herself','on her own','']);return ['Riding home on the bicycle that she had repaired herself.',...r,...r.map(x=>'It was '+x),...all(r,['was more satisfying','was more satisfying than getting a perfect score','was more satisfying to her','was more satisfying to Yuna'])];})(),'Riding ~ herself 전체가 주어예요.','질문에 영어로 답하세요'),
  ty('그녀의 안전지대를 떠나는 것은 그녀를 성장하게 했다. (leave, comfort zone, make, grow)','Leaving her comfort zone made her grow.','Leaving(동명사 주어) + made + her + grow(동사원형)','일곱 낱말로 쓰세요 (필요하면 형태를 바꿔요)'),
  ty('Explain her mistakes aloud to him were awkward at first.',['Explaining her mistakes aloud to him was awkward at first.','To explain her mistakes aloud to him was awkward at first.'],'주어 자리의 Explain → Explaining, 주어가 단수이므로 were → was','틀린 곳 두 군데를 고쳐 문장 전체를 다시 쓰세요')]),
 hkey:()=>Qs.key().map(noh),
 hgram:()=>[
  mc('어법상 틀린 문장은?','Reading books in different languages help us think deeply.',['Not having breakfast makes people tired.','My parents let me stay at my friend’s house.','The coach had us run faster.'],'주어는 languages가 아니라 Reading이므로 help → helps','심화'),
  mc('____ with people from other countries ____ us see the world differently.','Talking – makes',['Talk – makes','Talking – make','Talk – make'],'동명사 주어는 단수로 보므로 makes를 써요.','빈칸에 차례로 알맞은 것은?'),
  mc('-ing가 붙은 말의 쓰임이 나머지와 다른 것은?','The boy playing the drums is my cousin.',['Playing the drums is my hobby.','Growing vegetables takes time.','Her dream is opening a bakery.'],'playing the drums가 The boy를 꾸며요. 나머지는 ‘~하는 것’이라는 뜻의 동명사예요.','심화'),
  mc('My father had his car ____ at the shop yesterday.','washed',['wash','to wash','washing'],'차는 씻기는 것이므로 과거분사(p.p.)를 써요.','빈칸에 알맞은 것은?'),
  mc('ⓐ The sad movie made us cry.\nⓑ She got me clean the kitchen.\nⓒ Keeping promises are important.\nⓓ He had the roof repaired last month.','2개',['1개','3개','4개'],'맞는 문장은 ⓐ, ⓓ. ⓑ clean → to clean, ⓒ are → is','어법상 맞는 문장은 모두 몇 개일까요?'),
  mc('make의 쓰임이 나머지와 다른 것은?','My grandmother made me a warm sweater.',['His joke made me smile.','The rain made us stay home.','The coach made them run every day.'],'‘나에게 스웨터를 만들어 주었다’는 뜻이에요. 나머지는 ‘~가 …하게 하다’예요.','심화')],
 hgwrite:()=>Qs.gwrite().concat([
  ty('After I watched the documentary, I thought about my future. → The documentary made로 시작','The documentary made me think about my future.','made + me + think (동사원형)','뜻이 같도록 바꿔 쓰세요'),
  ty('다른 사람들의 말을 듣는 것은 우리가 세상을 이해하도록 돕는다. (listen to, others, help, understand, the world)',all(['Listening to others helps us'],['understand the world.','to understand the world.']),'주어는 Listening → 단수 helps / help + 목적어 + (to) 동사원형','동명사 주어로 쓰세요'),
  ty('충분히 자지 않는 것은 너를 피곤하게 느끼게 한다. (not, sleep, enough, make, feel, tired)','Not sleeping enough makes you feel tired.','not은 동명사 바로 앞에 써요 / makes + you + feel','동명사 주어를 써서 일곱 낱말로 쓰세요'),
  ty('Spending time with my friends always make me to smile.',['Spending time with my friends always makes me smile.','Spending time with my friends always made me smile.'],'주어가 Spending이므로 make → makes, 목적어 뒤에는 to smile → smile','틀린 곳 두 군데를 고쳐 문장 전체를 다시 쓰세요')])
});
const PICK=`# 고장 난 자전거
Yuna was a careful student who [tended*/tending] to choose only the things she could already do well. For her, [make/making*] mistakes in front of other people [were/was*] the worst thing she could imagine. One spring afternoon, however, the chain of her old bicycle broke on the way home from school. She pushed it to a small repair shop, [where*/which] the owner, Mr. Han, was cleaning his tools. Instead of repairing the bicycle himself, he made her [look*/to look] closely at the broken chain. “Fixing it on your own will teach you more than watching me,” he said with a smile. His words made Yuna [felt/feel*] nervous, but she was also curious about how [the chain worked*/did the chain work]. As a result, she decided [visiting/to visit*] the shop every Saturday until the end of the semester.
# 토요일마다 배운 것
Learning to use the tools [properly*/proper] took much longer than she had expected. Her hands turned black with oil, and she put the chain on the wrong way three times. Nevertheless, Mr. Han never blamed her; instead, he made her explain [how/what*] had gone wrong each time. Explaining her mistakes aloud was [awkwardly/awkward*], but it helped her [see*/seeing] them from a different perspective. After five weeks of practice, she finally managed to fix the chain without any help. Riding home on the bicycle [what/that*] she had repaired herself was more [satisfying*/satisfied] than getting a perfect score. That summer, Yuna and Mr. Han held a free repair day for the children in their neighborhood. When a worried boy dropped a tool, Yuna made him laugh by telling him about her own mistakes. Leaving her comfort zone did not make Yuna perfect, but it made her [to grow/grow*] into a braver person.`;
const BLANK=`# 고장 난 자전거
Yuna was a careful student who tended to choose only the things she could already do well. For her, making mistakes in front of other [people] was the [worst] thing she could imagine. One spring afternoon, however, the chain of her old bicycle [broke] on the way home from school. She pushed it to a small repair shop, where the [owner], Mr. Han, was cleaning his tools. Instead of repairing the bicycle himself, he made her look closely at the broken chain. “Fixing it on your own will [teach] you more than watching me,” he said with a [smile]. His words made Yuna feel nervous, but she was also [curious] about how the chain [worked]. As a [result], she [decided] to visit the shop every Saturday until the [end] of the semester.
# 토요일마다 배운 것
Learning to use the tools [properly] took much longer than she had [expected]. Her hands turned black with [oil], and she put the chain on the wrong way three times. Nevertheless, Mr. Han never blamed her; instead, he made her explain what had gone wrong each time. Explaining her mistakes aloud was awkward, but it helped her see them from a different [perspective]. After five weeks of [practice], she finally [managed] to fix the chain without any help. Riding home on the bicycle that she had repaired herself was more satisfying than getting a perfect [score]. That summer, Yuna and Mr. Han held a free repair day for the children in their [neighborhood]. When a worried boy dropped a tool, Yuna made him [laugh] by telling him about her own mistakes. Leaving her comfort [zone] did not make Yuna perfect, but it made her grow into a braver person.`;
const HBLANK=['spring [afternoon],|spring afternoon,','every [Saturday] until|every Saturday until','the [semester].|the semester.','much [longer] than|much longer than','turned [black] with|turned black with','three [times].|three times.','five [weeks] of|five weeks of','more [satisfying] than|more satisfying than','That [summer], Yuna|That summer, Yuna','a [braver] person|a braver person'].reduce((t,x)=>{const [a,b]=x.split('|');return t.replace(b,a);},BLANK);
const FIX=`# 지문 1 · 지난봄에 있었던 일이에요 · 어법상 틀린 곳 다섯 군데
Yuna was a careful student who tended to choose only the things she could already do [good=well=동사 do를 꾸미는 부사]. For her, making mistakes in front of other people [were=was=주어는 people이 아니라 making이므로 단수] the worst thing she could imagine. One spring afternoon, however, the chain of her old bicycle broke on the way home from school. She pushed it to a small repair shop, [which=where/in which/at which=뒤에 빠진 것이 없는 완전한 문장이 오므로 관계부사] the owner, Mr. Han, was cleaning his tools. Instead of repairing the bicycle himself, he made her [looking=look=made + 목적어 + 동사원형] closely at the broken chain. “[Fix=Fixing/To fix=주어 자리에는 동명사나 to부정사] it on your own will teach you more than watching me,” he said with a smile. His words made Yuna feel nervous, but she was also curious about how the chain worked. As a result, she decided to visit the shop every Saturday until the end of the semester.
# 지문 2 · 어법상 틀린 곳 세 군데와 흐름에 맞지 않는 낱말 두 개
Learning to use the tools properly took much longer than she had expected. Her hands turned black with oil, and she put the chain on the wrong way three times. [Similarly=Nevertheless/However/Still/Nonetheless/Yet=실수가 많았는데도 탓하지 않았다는 흐름], Mr. Han never blamed her; instead, he made her explain what had gone wrong each time. Explaining her mistakes aloud was awkward, but it helped her [seeing=see/to see=help + 목적어 + 동사원형이나 to부정사] them from a different perspective. After five weeks of practice, she finally managed [fixing=to fix=manage 뒤에는 to부정사] the chain without any help. Riding home on the bicycle that she had repaired herself was more [satisfied=satisfying=만족감을 주는 일이므로 satisfying] than getting a perfect score. That summer, Yuna and Mr. Han held a free repair day for the children in their neighborhood. When a worried boy dropped a tool, Yuna made him laugh by telling him about her own mistakes. Leaving her comfort zone did not make Yuna perfect, but it made her grow into a [lazier=braver/bolder/stronger/better=도전하며 성장했다는 흐름] person.`;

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
 ['핵심 표현','잘하는 것과 관심을 말하기 · 4문제','새로 씀',()=>quiz('dexp')],
 ['대화 빈칸','첫 글자를 보고 써요 · 8문제','새로 씀',()=>quiz('dfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화문 시험','80점이면 통과 · 10문제','새로 씀',()=>quiz('dtest',80)]]},
{t:'본문',d:'The Saturday Repair Shop · 새로 쓴 지문',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['끊어 읽고 해석하기','빗금대로 끊어 읽고 우리말을 맞춰요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 4문제','새로 씀',()=>quiz('pwrite')],
 ['지문 빈칸 완성','첫 글자를 보고 21곳을 채워요','새로 씀',()=>blank()]]},
{t:'문법',d:'동명사 주어 · make + 목적어 + 동사원형 · 워크북 10~11쪽',s:[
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
{t:'본문',d:'The Saturday Repair Shop · 내용 파악 위주',s:[
 ['듣고 읽기','문장마다 해석을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','누가 무엇을 왜 했는지 · 5문제','새로 씀',()=>quiz('lflow')],
 ['끊어 읽고 해석하기','우리말 조각을 순서대로 눌러요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['문장 뜻 고르기','셋 가운데 알맞은 뜻을 골라요 · 8문제','새로 씀',()=>quiz('lsent')],
 ['내용 확인','○✕로 답해요 · 8문제','새로 씀',()=>quiz('lcheck')]]},
{t:'문법',d:'쓰지 않고 고르고 순서 맞추기',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','10~11쪽',()=>gram()],
 ['무슨 뜻일까','‘~하는 것’과 ‘~하게 하다’의 뜻을 골라요 · 8문제','10~11쪽 활용',()=>quiz('lphr')],
 ['순서 맞추기','낱말 조각을 눌러 문장을 만들어요 · 6문제','10~11쪽 활용',()=>quiz('lorder')],
 ['맞는 말 고르기','둘 가운데 하나를 골라요 · 6문제','10~11쪽 활용',()=>quiz('lright')]]}];
/* 상: 첫 글자 힌트 없이, 문장 쓰기와 심화 문제를 더함 */
const HI=[
{t:'어휘',d:'64개 전부 · 첫 글자 힌트 없음',s:[
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2·3·6~9쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','2~3쪽',()=>pairs(SYN)],
 ['형태 바꾸기','명사나 형용사로 바꿔 써요 · 6문제','2~3쪽',()=>quiz('hform')],
 ['뜻 보고 쓰기','글자 수만 보고 써요 · 40문제','2~9쪽',()=>quiz('hword')],
 ['문장·영어 풀이 쓰기','보기 없이 직접 써요 · 19문제','4~5쪽',()=>quiz('hfill')],
 ['어휘 시험','쓰기 30문제 · 90점이면 통과','전체',()=>quiz('htest',90)]]},
{t:'대화문',d:'대화 2개 · 문장 쓰기까지',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['대화 빈칸','힌트 없이 써요 · 8문제','새로 씀',()=>quiz('hdfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화 영작','우리말을 보고 문장을 써요 · 6문제','새로 씀',()=>quiz('hdwrite')],
 ['대화문 시험','10문제 · 90점이면 통과','새로 씀',()=>quiz('dtest',90)]]},
{t:'본문',d:'The Saturday Repair Shop · 서술형 강화',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 8문제','새로 씀',()=>quiz('hpwrite')],
 ['지문 빈칸 완성','힌트 없이 31곳을 채워요','새로 씀',()=>blank(true)]]},
{t:'문법',d:'동명사 주어 · make + 목적어 + 동사원형 · 심화',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','10~11쪽',()=>gram()],
 ['지문 속 핵심문법','힌트 없이 완성해요 · 8문제','새로 씀',()=>quiz('hkey')],
 ['어법 고르기','지문을 읽으며 15곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['심화 문제','시험에 나오는 어려운 유형 · 6문제','새로 씀',()=>quiz('hgram')],
 ['문법 서술형','문장 바꿔 쓰기와 영작 · 8문제','새로 씀',()=>quiz('hgwrite')]]}];
const LV={lo:{n:'🌱 하 · 기초',st:LO,m:'단어 30개 · 영어 쓰기 없음 · 통과 70점'},mid:{n:'🌿 중 · 기본',st:MID,m:'단어 64개 · 첫 글자 힌트를 보고 쓰기 · 통과 80점'},hi:{n:'🌳 상 · 심화',st:HI,m:'단어 64개 · 힌트 줄이고 문장 쓰기 추가 · 통과 90점'}};
const total=l=>LV[l].st.flatMap(x=>x.s).reduce((n,y)=>{const f=y[3].toString(),m=f.match(/quiz\('(\w+)'/);return n+(m?Qs[m[1]]().length:/blank\(true/.test(f)?31:/blank/.test(f)?21:/pick/.test(f)?15:/fix/.test(f)?10:/pairs\(\[/.test(f)?15:/pairs/.test(f)?10:0);},0);
const SYN=[['뜻이 같은 말',[['opportunity','chance'],['concern','worry'],['perspective','viewpoint'],['sign up for','register for'],['on one’s own','by oneself']]],['뜻이 반대인 말',[['positive','negative'],['comfort','discomfort'],['strength','weakness'],['indoor','outdoor'],['shallow','deep']]]];
const GRAM=`<div class="card"><b>핵심문법 ① 동명사 주어</b><div class="gr"><b>동사원형 + -ing ~ + 단수 동사</b> ~하는 것은<br>동사에 -ing를 붙이면 ‘~하는 것’이라는 뜻이 되어 주어 자리에 올 수 있어요.</div><p><b>Learning to use the tools took a long time.</b> 도구 쓰는 법을 배우는 것은 오래 걸렸다.</p><p>동명사 주어는 하나로 보고 단수 동사를 써요. 동사 바로 앞의 복수 명사에 속지 마세요.<br>○ <b>Fixing old bicycles is fun.</b> 낡은 자전거를 고치는 것은 재미있다.<br>✕ Fixing old bicycles are fun.</p><p>· 부정: -ing 바로 앞에 not / never &nbsp; <b>Not sleeping well makes me tired.</b><br>· 바꿔 쓰기: It ~ to + 동사원형 &nbsp; <b>It is fun to fix old bicycles.</b></p><p>구별하기: <b>the girl fixing a bicycle</b>(자전거를 고치고 있는 소녀)의 fixing은 앞의 명사를 꾸미는 말이라 동명사가 아니에요.</p></div>
 <div class="card"><b>핵심문법 ② make + 목적어 + 동사원형</b><div class="gr"><b>make + 목적어 + 동사원형</b> ~가 …하게 하다<br>목적어 뒤에 to부정사나 -ing를 쓰지 않아요.</div><p>○ <b>He made her look at the chain.</b> 그는 그녀가 체인을 보게 했다.<br>✕ He made her to look at the chain.</p><p>· make / have / let + 목적어 + 동사원형<br>· help + 목적어 + 동사원형 / to부정사<br>· get + 목적어 + to부정사 &nbsp; <b>I got him to call me.</b> 나는 그가 나에게 전화하게 했다.</p><p>목적어가 ‘당하는’ 쪽이면 have / get + 목적어 + 과거분사(p.p.)를 써요.<br><b>She had her bicycle repaired.</b> 그녀는 자전거를 수리받았다.</p><p>구별하기: make는 다른 모양으로도 써요.<br><b>make + 목적어 + 형용사</b> The news made us happy. 그 소식은 우리를 행복하게 했다.<br><b>make + 사람 + 물건</b> Dad made me a chair. 아빠는 나에게 의자를 만들어 주셨다.</p></div>`;
/* 음원: 단어 w00~, 대화 d0-0~, 본문 s00~ (차례대로) */
const AUDIO={};const no=i=>String(i).padStart(2,'0');
ALL.forEach((w,i)=>AUDIO[w.en]='w'+no(i));D.forEach((d,i)=>d.l.forEach((x,k)=>AUDIO[x[1]]=`d${i}-${k}`));S.forEach((x,i)=>AUDIO[x[0]]='s'+no(i));
return { W, D, S, Qs, PICK, BLANK, HBLANK, FIX, GRAM, SYN, LV, total, groups, AUDIO, audioBase: 'naesin-audio/h1-neung1/' };
} });
