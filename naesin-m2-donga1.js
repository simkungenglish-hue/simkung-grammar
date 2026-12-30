/* 심쿵에듀 내신대비 단원 자료: 동아(윤정미) 중2 1과
   우리 워크북 「중2 동아 본문학습 1과」의 단어와, 새로 쓴 지문(A Safe School for Birds)·대화문·문제예요. 교과서 원문은 넣지 않아요.
   화면은 naesin-study.js 가 그려요. */
'use strict';
window.NS_PACKS = window.NS_PACKS || [];
NS_PACKS.push({ id: 'donga-m2-1', book: '동아(윤정미)', grade: '중2', lesson: '1과', title: '걱정·희망 말하기 · 세상을 바꾸는 작은 행동', passage: 'A Safe School for Birds · 새들에게 안전한 학교',
  book_parts: { 어휘: [3, 4, 5, 6, 7, 9], 대화문: [2, 8], 문법: [25, 26, 27], 본문: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 28, 29] }, make(E) {
const { shuf, mc, ox, ty, or, wr, vList, memo, pairs, quiz, talk, read, blank, gram, pick, fix } = E;
const W = [
['대화문 어휘',2,`hope|바라다, 희망하다|hope (that) + 주어 + 동사
worried|걱정하는|be worried about ~에 대해 걱정하다
nervous|긴장한, 초조한|↔ calm 차분한
excited|신이 난, 들뜬|exciting 신나게 하는
do one’s best|최선을 다하다|= try one’s best
finish the race|경주를 완주하다|race 경주
for the first time|처음으로|first 첫 번째의
well prepared|준비가 잘된|prepare 준비하다
do well on|(시험 등을) 잘 보다|do well on the test
take a trip to|~로 여행을 가다|= go on a trip to
flight|항공편, 비행|fly 날다, 비행하다
make friends|친구를 사귀다|보통 friends처럼 복수형으로 쓴다
introduce A to B|A를 B에게 소개하다|introduce my friend to my mom
main goal|가장 중요한 목표|main 가장 중요한, 주된
be interested in|~에 관심이 있다|in 뒤에는 명사나 동명사
good enough|충분히 좋은|형용사 + enough 순서
have a chance to|~할 기회를 갖다|to 뒤에는 동사원형
global warming|지구 온난화|global 지구의
make a difference|변화를 가져오다|difference 차이, 변화
win first prize|1등상을 타다|win – won – won
have a cold|감기에 걸리다|have a bad cold 심한 감기에 걸리다
feel better|(몸·기분이) 나아지다|better는 good, well의 비교급`],
['본문 어휘 ①','3~4',`as|~로서 (자격)|as a teacher 선생님으로서
teenager|십 대 청소년|= teen
social issue|사회 문제|issue 문제, 사안
below|아래에|↔ above 위에
grow up|자라다, 성장하다|grow – grew – grown
chance|기회|= opportunity
in danger|위험에 처한|danger 위험 / dangerous 위험한
endangered|멸종 위기에 처한|endangered animals 멸종 위기 동물
search|찾다, 검색하다|search the Internet 인터넷을 검색하다
various|다양한|= different kinds of
activity|활동|복수형 activities
such as|~와 같은|= like
join|가입하다, 함께하다|join to it ✕ → join it ○
even|심지어|뜻을 강조하는 말
because of|~ 때문에|+ 명사 (because + 주어 + 동사)
plastic waste|플라스틱 쓰레기|waste = trash, garbage
cleanup|대청소|clean up 깨끗이 치우다
take part in|~에 참여하다|= participate in
member|회원, 구성원|a member of ~의 회원`],
['본문 어휘 ②','5~6',`aquarium|수족관|복수형 aquariums
latest|최신의, 가장 최근의|lately 최근에
project|프로젝트, 계획|a school project 학교 프로젝트
return A to B|A를 B로 돌려보내다|return 돌아가다, 돌려주다
skill|기술, 능력|learn a skill 기술을 배우다
survive|살아남다, 생존하다|survival 생존 (명사)
in the wild|야생에서|wild 야생 (명사) / 야생의 (형용사)
be part of|~의 일원이 되다|part 부분, 일부
luckily|운 좋게도|lucky 운 좋은 (형용사)
just|그저, 단지|= only
run an errand|심부름을 하다|run – ran – run
experience|경험|동사로는 ‘경험하다’
ceremony|의식, 행사|복수형 ceremonies
quite|꽤, 상당히|quiet 조용한 / quit 그만두다
emotional|감정이 북받치는|emotion 감정
in fact|사실은|= actually
anymore|(부정문에서) 더 이상|not ~ anymore = no longer
however|그러나, 하지만|앞뒤 내용이 반대일 때
at the same time|동시에|same 같은 ↔ different
freely|자유롭게|free 자유로운 + -ly
ever after|그 후로 오래오래|동화의 끝에 자주 쓰는 말
shout|외치다|= cry out
wave goodbye to|~에게 손 흔들며 작별하다|wave 손을 흔들다 / 파도`]
].map(([t,p,s])=>({t,p,w:s.split('\n').map(l=>{const [en,ko,n]=l.split('|');return {en,ko,n};})}));
const ALL = W.flatMap(g=>g.w);

const D = [
{t:'떨리는 전날',f:'걱정하는 것 말하기 · 바라는 것 말하기',l:[
 ['Sena','You look nervous, Junho. What’s wrong?','준호야, 너 긴장한 것 같아. 무슨 일이야?'],
 ['Junho','I’m worried about the piano contest tomorrow.','내일 있을 피아노 대회가 걱정돼.'],
 ['Sena','Is it your first contest?','이번이 첫 대회야?'],
 ['Junho','Yes. I’m playing in front of many people for the first time.','응. 많은 사람 앞에서 처음으로 연주하는 거야.'],
 ['Sena','You practiced every day, so you’re well prepared.','너는 매일 연습했으니까 준비가 잘되어 있어.'],
 ['Junho','Do you think I’m good enough?','내가 충분히 잘한다고 생각해?'],
 ['Sena','Of course! Just do your best. I hope you win first prize.','물론이지! 그냥 최선을 다해. 네가 1등상을 타기를 바라.'],
 ['Junho','Thanks, Sena. I feel better now.','고마워, 세나야. 이제 기분이 나아졌어.']]},
{t:'지구를 위한 토요일',f:'관심 묻기 · 바라는 것 말하기',l:[
 ['Bomi','What are you reading, Daniel?','다니엘, 뭐 읽고 있어?'],
 ['Daniel','It’s a poster about the Green Club. Are you interested in global warming?','환경 동아리 포스터야. 너는 지구 온난화에 관심이 있니?'],
 ['Bomi','Yes, I am. I’m worried about our planet.','응, 있어. 나는 우리 지구가 걱정돼.'],
 ['Daniel','Me, too. This Saturday, we’re going to plant trees in our town.','나도 그래. 이번 토요일에 우리는 동네에 나무를 심을 거야.'],
 ['Bomi','That’s great! Can new students join?','멋지다! 새로 온 학생도 가입할 수 있어?'],
 ['Daniel','Sure. You’ll have a chance to make friends, too.','물론이지. 친구를 사귈 기회도 있을 거야.'],
 ['Bomi','I’m so excited! I hope it doesn’t rain on Saturday.','정말 신난다! 토요일에 비가 오지 않기를 바라.'],
 ['Daniel','Don’t worry. It’s going to be sunny all day.','걱정하지 마. 하루 종일 맑을 거야.']]}];

const S = [
['One morning last spring, I found a small bird below our classroom window.','지난봄 어느 날 아침, 나는 우리 교실 창문 아래에서 작은 새 한 마리를 발견했다.','found: find(발견하다)의 과거형 / below ~ 아래에'],
['It was alive, but it could not fly.','새는 살아 있었지만 날지 못했다.','could not + 동사원형 ~할 수 없었다 / It = 작은 새'],
['My teacher said, “Because of windows, many birds get hurt every year, and some die.”','선생님은 “창문 때문에 해마다 많은 새가 다치고, 죽는 새도 있단다.”라고 말씀하셨다.','because of + 명사 ~ 때문에 / get hurt 다치다'],
['The news made me sad.','그 소식은 나를 슬프게 했다.','make + 목적어 + 형용사 ~을 …하게 만들다. sadly ✕',2],
['That night, I searched the Internet for ways to protect birds.','그날 밤, 나는 새를 보호할 방법을 찾아 인터넷을 검색했다.','to protect ‘보호할’이 ways를 꾸민다',1],
['I learned that birds often cannot see glass, but small dots make windows safer.','새는 유리를 보지 못할 때가 많지만, 작은 점이 창문을 더 안전하게 만든다는 것을 알게 되었다.','that ‘~라는 것’ / make + 목적어 + 형용사. safer는 safe의 비교급',2],
['Soon, I had a plan to make our school safe for birds.','곧 나는 우리 학교를 새들에게 안전하게 만들 계획이 생겼다.','핵심문법 두 가지가 모두 들어 있는 문장. to make가 a plan을 꾸미고, make 뒤에 목적어 + 형용사가 온다',3],
['Eight friends joined me, but we had no money to buy stickers.','친구 여덟 명이 나와 함께했지만, 우리는 스티커를 살 돈이 없었다.','to buy ‘살’이 money를 꾸민다 / join 바로 뒤에 목적어',1],
['Luckily, the art teacher gave us some white paint to use.','운 좋게도 미술 선생님이 우리에게 사용할 흰색 페인트를 주셨다.','to use ‘사용할’이 paint를 꾸민다 / Luckily는 문장 전체를 꾸민다',1],
['On Saturday, we painted hundreds of dots on the big windows.','토요일에 우리는 큰 창문에 수백 개의 점을 그렸다.','hundreds of 수백 개의 ~'],
['The work took five hours, and it made us tired.','그 일은 다섯 시간이 걸렸고, 우리를 지치게 했다.','made us tired: 우리가 느끼는 상태라서 tired. tiring ✕',2],
['However, Minjae’s funny songs made everyone happy.','하지만 민재의 재미있는 노래가 모두를 행복하게 했다.','However 하지만 / made + 목적어 + 형용사. happily ✕',2],
['After that, we checked the ground below the windows every day.','그 후로 우리는 매일 창문 아래의 땅을 확인했다.','after that 그 후로'],
['For a month, we did not find any hurt birds!','한 달 동안 우리는 다친 새를 한 마리도 찾지 못했다!','for + 기간 ~ 동안 / not ~ any 하나도 ~ 않다'],
['Now other schools want to do the same thing, so we have many questions to answer.','이제 다른 학교들도 같은 일을 하고 싶어 해서, 우리에게는 대답할 질문이 많다.','to answer ‘대답할’이 questions를 꾸민다 / want to do의 to do는 ‘하는 것을’이라는 뜻이다',1],
['Small dots can make a big difference.','작은 점이 큰 변화를 가져올 수 있다.','make a difference 변화를 가져오다. 여기서는 make 뒤에 명사만 온다']];

const word=en=>ALL.find(w=>w.en===en);
/* 다르게 써도 맞는 말 */
const ALSO={hope:['wish','want'],worried:['anxious','concerned'],nervous:['anxious','tense'],excited:['thrilled'],'do one’s best':['try one’s best','do my best','do your best','try my best','try your best'],'finish the race':['complete the race','finish a race'],'well prepared':['well-prepared'],'do well on':['do well in'],'take a trip to':['go on a trip to','make a trip to','travel to'],flight:['flying'],'ever after':['forever after','happily ever after'],'make friends':['make a friend'],'main goal':['major goal'],'be interested in':['have an interest in'],'have a chance to':['get a chance to','have the chance to','get the chance to','have an opportunity to','have the opportunity to','get an opportunity to'],'make a difference':['make a change','make changes','bring change'],'win first prize':['win the first prize','win 1st prize','win first place','take first prize','get first prize'],'have a cold':['catch a cold','get a cold','catch cold'],'feel better':['get better'],
teenager:['teen','adolescent'],'social issue':['social problem','social issues','social problems'],below:['under','beneath','underneath'],chance:['opportunity'],'in danger':['at risk'],endangered:['threatened'],search:['search for','look for','look up','seek'],various:['different','diverse','varied','different kinds of'],'such as':['like'],join:['join in'],'because of':['due to','owing to'],'plastic waste':['plastic trash','plastic garbage','plastic litter'],cleanup:['clean-up'],'take part in':['participate in','join in','join'],
latest:['newest','most recent'],project:['plan'],'return A to B':['send A back to B','bring A back to B','take A back to B'],skill:['ability','technique'],survive:['stay alive'],'in the wild':['in nature'],'be part of':['be a part of','become part of','become a part of','be a member of','become a member of'],luckily:['fortunately'],just:['only','simply'],'run an errand':['run errands','do an errand','do errands'],ceremony:['event'],quite:['pretty','fairly','rather'],emotional:['moved','touched'],'in fact':['actually','as a matter of fact','in reality'],anymore:['any more','any longer'],however:['but','though'],'at the same time':['simultaneously'],shout:['yell','scream','cry out','cry'],'wave goodbye to':['wave bye to','wave good-bye to']};
const more=(q,w)=>ALSO[w.en]?{...q,a:[].concat(q.a,ALSO[w.en])}:q, wk=w=>more(wr(w.ko,w.en),w);
/* 뜻이 비슷한 말끼리는 서로 틀린 보기로 나오지 않게 해요 */
const NEAR=[['take part in','join','be part of'],['worried','nervous'],['in danger','endangered'],['chance','have a chance to']];
const far=(w,x)=>x.ko!==w.ko&&!NEAR.some(p=>p.includes(w.en)&&p.includes(x.en));
/* 주어와 뒷말을 이어서 인정하는 답을 만들어요 */
const join2=(A,B)=>A.flatMap(a=>B.map(b=>a+' '+b));
const Qs = {
 write:()=>'nervous|worried|make friends|global warming|do one’s best|for the first time|have a cold|teenager|social issue|chance|endangered|various|take part in|because of|latest|survive|skill|ceremony|freely|shout|in fact'.split('|').map(e=>wk(word(e))),
 fill:()=>[
  ['This is my first speech in front of many people. I feel so ____.','nervous',['latest','various','endangered']],
  ['It is very cold today. The temperature fell ____ zero.','below',['as','such as','because of']],
  ['My phone is too old. I want the ____ model.','latest',['nervous','emotional','worried']],
  ['We stayed inside ____ the heavy rain.','because of',['such as','below','as']],
  ['Let’s ____ the Internet for cheap tickets.','search',['join','shout','survive']],
  ['The library has ____ books: novels, comics, and magazines.','various',['excited','nervous','worried']],
  ['I lost my bag, but ____ a kind man found it.','luckily',['anymore','freely','below']],
  ['I want to ____ the science club.','join',['shout','survive','hope']],
  ['He doesn’t live here ____. He moved to Busan.','anymore',['even','quite','just']],
  ['The bag is small. It is very heavy, ____.','however',['freely','anymore','for the first time']],
  ['This fox was born in a zoo, so it can’t live ____.','in the wild',['in fact','at the same time','ever after']]].map(([q,a,w])=>mc(q,a,w,'','빈칸에 알맞은 낱말은?')).concat([
  ['a boy or a girl from 13 to 19','teenager',['ceremony','aquarium','activity']],
  ['to stay alive after something dangerous','survive',['search','join','shout']],
  ['to speak very loudly','shout',['hope','search','join']],
  ['a formal event on a special day, like a wedding','ceremony',['skill','aquarium','chance']],
  ['a building with big water tanks for fish','aquarium',['ceremony','member','project']],
  ['something you can do well after a lot of practice','skill',['ceremony','member','cleanup']],
  ['one person in a club or a team','member',['project','activity','skill']],
  ['very happy because something good will happen','excited',['worried','nervous','endangered']]].map(([q,a,w])=>mc(q,a,w,word(a).ko,'영어 풀이에 맞는 낱말은?'))),
 vtest:()=>{const L=shuf(ALL).slice(0,20);return L.map((w,i)=>i%2?wk(w):mc(w.en,w.ko,shuf(ALL.filter(x=>far(w,x))).slice(0,3).map(x=>x.ko),w.n,'알맞은 뜻은?'));},
 dexp:()=>[
  mc('내일 있을 대회가 걱정된다고 말할 때','I’m worried about the contest tomorrow.',['I’m ready for the contest tomorrow.','I’m excited about the contest tomorrow.','I’m late for the contest today.'],'be worried about ~에 대해 걱정하다','알맞은 말은?'),
  mc('친구가 1등상을 타기를 바란다고 말할 때','I hope you win first prize.',['I heard you won first prize.','Did you win first prize?','I want to win first prize.'],'I hope (that) + 주어 + 동사 ~하기를 바라.','알맞은 말은?'),
  mc('지구 온난화에 관심이 있는지 물을 때','Are you interested in global warming?',['Are you worried about global warming?','Did you hear about global warming?','What is global warming?'],'be interested in ~에 관심이 있다','알맞은 말은?'),
  mc('긴장한 친구에게 최선을 다하라고 격려할 때','Just do your best.',['Just go home.','I did my best.','You look the best.'],'do one’s best 최선을 다하다','알맞은 말은?')],
 dfill:()=>[
  ty('You look ____, Junho. What’s wrong?',['nervous','anxious','tense'],'nervous ↔ calm','준호야, 너 긴장한 것 같아. 무슨 일이야?','n _'),
  ty('I’m ____ about the piano contest tomorrow.',['worried','anxious','concerned'],'be worried about ~에 대해 걱정하다','내일 있을 피아노 대회가 걱정돼.','w _'),
  ty('I’m playing in front of many people for the first ____.','time','for the first time 처음으로','많은 사람 앞에서 처음으로 연주하는 거야.','t _'),
  ty('Of course! Just do your ____.','best','do one’s best 최선을 다하다','물론이지! 그냥 최선을 다해.','b _'),
  ty('Thanks, Sena. I feel ____ now.','better','feel better 나아지다','고마워, 세나야. 이제 기분이 나아졌어.','b _'),
  ty('Are you ____ in global warming?','interested','be interested in ~에 관심이 있다','너는 지구 온난화에 관심이 있니?','i _'),
  ty('You’ll have a ____ to make friends, too.','chance','have a chance to ~할 기회를 갖다','친구를 사귈 기회도 있을 거야.','c _'),
  ty('I’m so ____! I hope it doesn’t rain on Saturday.',['excited','thrilled'],'excited 신이 난','정말 신난다! 토요일에 비가 오지 않기를 바라.','e _')],
 dorder:()=>D.map(d=>({k:'or',col:1,q:d.t,sub:'대화가 자연스럽게 이어지도록 순서대로 눌러요',a:d.l.map(x=>x[0]+': '+x[1]).join('\n'),t:d.l.map(x=>x[0]+': '+x[1]),n:''})),
 dtest:()=>[
  mc('A: I have a math test tomorrow. I’m so nervous.\nB: ____','Don’t worry. You’ll do well on it.',['I took a trip to Jeju-do.','You took it last month.','It was a great party.'],'긴장한 친구를 격려하는 말이 어울려요.','알맞은 대답은?'),
  mc('A: Are you interested in history?\nB: ____','Yes. I often read books about it.',['No, it’s not mine.','Yes. I was at school.','It’s on my desk.'],'관심이 있다고 답하고 까닭을 덧붙여요.','알맞은 대답은?'),
  mc('A: My dog is sick. I’m worried about her.\nB: ____','I hope she gets well soon.',['That sounds fun!','Nice to meet you.','She won first prize.'],'I hope ~로 바라는 것을 말해요.','알맞은 대답은?'),
  mc('A: ____\nB: Thanks. I’ll do my best.','I hope you win the race.',['Where is the race?','Who won the race?','Do you have a cold?'],'고맙다고 답했으니 앞에는 응원하는 말이 와야 해요.','알맞은 말은?'),
  mc('준호가 걱정하는 것은?','피아노 대회',['수학 시험','말하기 대회','달리기 경주'],'I’m worried about the piano contest tomorrow.','대화 「떨리는 전날」'),
  mc('세나가 준호는 준비가 잘되어 있다고 말한 까닭은?','매일 연습해서',['작년에 상을 타서','좋은 피아노가 있어서','선생님이 도와주셔서'],'You practiced every day','대화 「떨리는 전날」'),
  mc('다니엘이 읽고 있는 것은?','동아리 포스터',['과학 잡지','학교 신문','친구의 편지'],'It’s a poster about the Green Club.','대화 「지구를 위한 토요일」'),
  mc('환경 동아리가 이번 토요일에 하려는 일은?','동네에 나무 심기',['강에서 쓰레기 줍기','포스터 그리기','공원에서 꽃 팔기'],'This Saturday, we’re going to plant trees in our town.','대화 「지구를 위한 토요일」'),
  mc('두 대화에 모두 나오는 말은?','I’m worried about ~.',['Are you interested in ~?','for the first time','Can new students join?'],'준호는 대회를, 보미는 지구를 걱정해요.','두 대화를 떠올려 보세요'),
  mc('You’ll have a chance ____ new friends.','to make',['make','made','making'],'have a chance to 뒤에는 동사원형을 써요.','알맞은 말은?')],
 flow:()=>[
  mc('글쓴이가 교실 창문 아래에서 발견한 것은?','작은 새',['흰색 페인트','스티커','깨진 유리'],'I found a small bird below our classroom window.','글의 흐름 ①'),
  mc('글쓴이와 친구들이 창문에 한 일은?','점을 그렸다',['스티커를 붙였다','커튼을 달았다','새집을 걸었다'],'we painted hundreds of dots on the big windows','글의 흐름 ②'),
  mc('한 달 동안 확인한 결과는 어땠나요?','다친 새가 한 마리도 없었다',['다친 새가 더 많아졌다','점이 모두 지워졌다','새들이 학교에 집을 지었다'],'we did not find any hurt birds','글의 흐름 ③'),
  mc('This person gave the students some paint.','the art teacher',['Minjae','the writer','the writer’s mom'],'the art teacher gave us some white paint to use','누구에 대한 설명일까요?'),
  mc('This person’s songs were funny.','Minjae',['the art teacher','the writer','the writer’s mom'],'Minjae’s funny songs made everyone happy.','누구에 대한 설명일까요?'),
  ty('One day, the writer found a bird. It could not ____.','fly','','한 문단으로 요약하기','f _'),
  ty('Many birds get hurt because of ____.','windows','because of + 명사','한 문단으로 요약하기','w _'),
  ty('The students painted white ____ on the glass.','dots','','한 문단으로 요약하기','d _'),
  ty('Now the school is ____ for birds.',['safe','safer'],'','한 문단으로 요약하기','s _')],
 chunk:()=>[['That night, / I searched the Internet / for ways to protect birds.','그날 밤/나는 인터넷을 검색했다/새를 보호할 방법을 찾아'],['Eight friends joined me, / but we had no money / to buy stickers.','친구 여덟 명이 나와 함께했다/하지만 우리는 돈이 없었다/스티커를 살'],['Luckily, / the art teacher gave us / some white paint to use.','운 좋게도/미술 선생님이 우리에게 주셨다/사용할 흰색 페인트를'],['On Saturday, / we painted hundreds of dots / on the big windows.','토요일에/우리는 수백 개의 점을 그렸다/큰 창문에'],['However, / Minjae’s funny songs / made everyone happy.','하지만/민재의 재미있는 노래가/모두를 행복하게 했다'],['Now other schools want to do the same thing, / so we have many questions / to answer.','이제 다른 학교들도 같은 일을 하고 싶어 한다/그래서 우리는 질문이 많다/대답할']].map(([q,a])=>({k:'or',q,a:a.split('/').join(' '),t:a.split('/'),n:a.split('/').join(' / '),sub:'영어 순서대로 우리말을 눌러요'})),
 check:()=>[ox('글쓴이가 발견한 새는 이미 죽어 있었다.','✕','It was alive'),ox('선생님은 창문 때문에 해마다 많은 새가 다친다고 하셨다.','○','Because of windows, many birds get hurt every year'),ox('새는 유리를 언제나 잘 본다.','✕','birds often cannot see glass'),ox('글쓴이와 친구들은 스티커를 샀다.','✕','we had no money to buy stickers'),ox('미술 선생님은 흰색 페인트를 주셨다.','○','gave us some white paint'),ox('점을 그리는 데 다섯 시간이 걸렸다.','○','The work took five hours'),ox('한 달 동안 다친 새를 여러 마리 찾았다.','✕','we did not find any hurt birds'),ox('다른 학교들도 같은 일을 하고 싶어 한다.','○','other schools want to do the same thing'),
  mc('It was alive, but it could not fly. 에서 It은?','a small bird',['the classroom','the window','my teacher'],'글쓴이가 발견한 작은 새','가리키는 말 찾기'),
  mc('The news made me sad. 에서 The news는?','새들이 창문 때문에 다치거나 죽는다는 것',['교실 창문이 깨졌다는 것','스티커를 살 돈이 없다는 것','친구들이 도와주지 않는다는 것'],'바로 앞에서 선생님이 하신 말씀','가리키는 말 찾기'),
  mc('Luckily, the art teacher gave us some white paint to use. 에서 us는?','the writer and eight friends',['the art teacher and Minjae','the writer and the birds','other schools'],'글쓴이와 친구 여덟 명','가리키는 말 찾기'),
  mc('The work took five hours, and it made us tired. 에서 it은?','the work',['the paint','the window','the bird'],'점을 그리는 일','가리키는 말 찾기'),
  mc('Now other schools want to do the same thing. 에서 the same thing은?','창문에 점을 그리는 것',['인터넷에서 새를 검색하는 것','질문에 대답하는 것','재미있는 노래를 부르는 것'],'글쓴이의 학교가 새를 위해 한 일','가리키는 말 찾기')],
 pwrite:()=>[
  ty('What did the writer search the Internet for?',join2(['He searched','She searched','The writer searched'],['the Internet for ways to protect birds.','for ways to protect birds.','the Internet for ways to protect birds that night.','the Internet for the ways to protect birds.']).concat(join2(['He','She','The writer'],['searched for ways to protect birds on the Internet.']),join2(['That night, he','That night, she','That night, the writer'],['searched the Internet for ways to protect birds.']),['Ways to protect birds.','For ways to protect birds.','The ways to protect birds.','To find ways to protect birds.','It was ways to protect birds.']),'짧게 Ways to protect birds.라고 써도 정답이에요.','질문에 영어로 답하세요'),
  or('나는 외국인 친구를 사귈 기회가 있었다.','I had a chance to make foreign friends.',['I','had','a chance','to','make','foreign friends'],'to make가 a chance를 꾸며요.'),
  ty('What did the art teacher give the students?',join2(['She gave','He gave','The art teacher gave'],['them some white paint.','them some white paint to use.','them white paint.','them white paint to use.','them some paint.','them some paint to use.','the students some white paint.','the students some white paint to use.','the students white paint.','some white paint to them.','some white paint to the students.','some white paint.','white paint.','the students white paint to use.','the students some paint.','the students some paint to use.','the students paint.','them paint.','some paint to them.','some paint to the students.','some paint.','white paint to them.','white paint to the students.']).concat(['Some white paint.','White paint.','Some paint.','Some white paint to use.','White paint to use.','Paint.','Luckily, the art teacher gave them some white paint to use.']),'짧게 Some white paint.라고 써도 정답이에요.','질문에 영어로 답하세요'),
  ty('그 영화는 그를 유명하게 했다. (the movie, make, famous)','The movie made him famous.','make + 목적어 + 형용사','우리말에 맞게 쓰세요')],
 key:()=>[[4,'to protect',['to save']],[6,'to make'],[7,'to buy',['to purchase']],[14,'to answer'],[3,'made me sad'],[5,'safer'],[10,'made us tired'],[11,'made everyone happy',['made everybody happy']]].map(([i,a,b],k)=>ty(S[i][0].replace(a,a.split(' ').map(()=>'____').join(' ')),[a].concat(b||[]),k<4?'명사 + to + 동사원형 ~할 …':'make + 목적어 + 형용사 ~을 …하게 만들다',S[i][1],a.split(' ').map(x=>x[0]+' _').join('  '))),
 gwrite:()=>[
  ty('나는 읽을 책이 한 권 있다. (have, a book, read)',['I have a book to read.','I’ve got a book to read.','I have one book to read.'],'to read가 a book을 꾸며요.','우리말에 맞게 쓰세요'),
  ty('I was angry because of his words. (His words로 시작하고 make를 쓸 것)',['His words made me angry.','His words made me feel angry.'],'make + 목적어 + 형용사','뜻이 같도록 바꾸어 쓰세요'),
  ty('그 경기는 우리를 신나게 했다. (the game, make, excite의 모양을 바꿀 것)',['The game made us excited.','The game made us feel excited.'],'우리가 느끼는 감정이라서 excited','우리말에 맞게 쓰세요'),
  ty('그것은 물을 아끼는 좋은 방법이다. (a good way, save water)',['It is a good way to save water.','It’s a good way to save water.','That is a good way to save water.','That’s a good way to save water.'],'to save가 a good way를 꾸며요.','우리말에 맞게 쓰세요')]
};
const CORE='worried,nervous,excited,do one’s best,for the first time,make friends,be interested in,have a chance to,have a cold,feel better,teenager,below,in danger,search,various,activity,join,because of,take part in,member,latest,skill,survive,luckily,experience,ceremony,in fact,however,at the same time,shout'.split(',');
const core=()=>ALL.filter(w=>CORE.includes(w.en));
const groups=()=>E.lv()!=='lo'?W:W.map(g=>({...g,w:g.w.filter(w=>CORE.includes(w.en))}));
const say3=(w)=>({...mc(w.en,w.ko,shuf(core().filter(x=>far(w,x))).slice(0,2).map(x=>x.ko),w.n,'알맞은 뜻은?'),en:w.en});
const len=e=>e.replace(/[A-Za-z]/g,'_ ').trim();
const wl=w=>more(ty(w.ko,w.en,w.n,'영어로 써요','글자 수  '+len(w.en)),w);
const dl=()=>D.flatMap(d=>d.l).map(x=>[x[1],x[2]]);
const mean=(L,i,k,no=[])=>({...mc(L[i][0],L[i][1],shuf(L.filter((p,j)=>p[1]!==L[i][1]&&!no.includes(j))).slice(0,2).map(p=>p[1]),'',k),en:L[i][0]});
const noh=q=>({...q,h:''});
/* 문장 빈칸을 직접 쓸 때 함께 맞는 말 (그 문장에 맞는 것만) */
const FILL={nervous:['anxious','tense'],latest:['newest'],'because of':['due to','owing to'],search:['surf','browse'],various:['different','diverse','varied','many different','different kinds of'],luckily:['fortunately'],anymore:['any more','any longer'],however:['though'],'in the wild':['in nature'],teenager:['teen','adolescent'],shout:['yell','scream'],excited:['thrilled']};
Object.assign(Qs,{
 lmean:()=>shuf(core()).map((w,i)=>i<15?say3(w):mc(w.ko,w.en,shuf(core().filter(x=>far(w,x))).slice(0,2).map(x=>x.en),w.n,'알맞은 영어는?')),
 ltest:()=>shuf(core()).slice(0,15).map(say3),
 ldmean:()=>[0,1,3,5,7,8,9,14].map(i=>mean(dl(),i,'무슨 뜻일까요?')),
 ldcheck:()=>[
  mc('“I’m worried about the piano contest tomorrow.”\n준호의 마음은 어떤가요?','대회가 걱정된다',['대회가 지루하다','대회가 끝나서 기쁘다'],'worried 걱정하는','대화 「떨리는 전날」'),
  mc('“You practiced every day, so you’re well prepared.”\n세나는 준호가 어떻다고 하나요?','준비가 잘되어 있다',['연습이 더 필요하다','쉬는 것이 좋겠다'],'well prepared 준비가 잘된','대화 「떨리는 전날」'),
  mc('“I feel better now.”\n준호는 이제 어떤가요?','기분이 나아졌다',['배가 고파졌다','더 긴장되었다'],'feel better 나아지다','대화 「떨리는 전날」'),
  mc('“Are you interested in global warming?”\n다니엘이 묻는 것은?','지구 온난화에 관심이 있는지',['지구 온난화를 배웠는지','지구 온난화가 무서운지'],'be interested in ~에 관심이 있다','대화 「지구를 위한 토요일」'),
  mc('“This Saturday, we’re going to plant trees in our town.”\n동아리는 이번 토요일에 무엇을 하나요?','나무를 심는다',['꽃을 판다','공원을 청소한다'],'plant trees 나무를 심다','대화 「지구를 위한 토요일」'),
  mc('“You’ll have a chance to make friends, too.”\n동아리에서 또 무엇을 할 수 있나요?','친구를 사귈 수 있다',['상을 탈 수 있다','여행을 갈 수 있다'],'make friends 친구를 사귀다','대화 「지구를 위한 토요일」')],
 ldtest:()=>[2,4,10,12].map(i=>mean(dl(),i,'무슨 뜻일까요?',[0,1,6,8,9,11,14])).concat([
  mc('내일 피아노 대회에 나가는 사람은?','준호',['세나','다니엘'],'I’m worried about the piano contest tomorrow.','누구일까요?'),
  mc('동아리 포스터를 읽고 있는 사람은?','다니엘',['보미','세나'],'It’s a poster about the Green Club.','누구일까요?'),
  mc('세나가 준호에게 바라는 것은?','1등상을 타는 것',['일찍 자는 것','피아노를 새로 사는 것'],'I hope you win first prize.','내용 알기'),
  mc('환경 동아리가 동네에 심으려는 것은?','나무',['꽃','채소'],'we’re going to plant trees in our town','내용 알기')]),
 lflow:()=>[
  mc('글쓴이는 어디에서 새를 발견했나요?','교실 창문 아래',['운동장 나무 위','집 앞 공원'],'below our classroom window','글의 흐름'),
  mc('글쓴이는 왜 인터넷을 검색했나요?','새를 보호할 방법을 찾으려고',['새의 이름을 알려고','새를 사려고'],'ways to protect birds','글의 흐름'),
  mc('글쓴이와 친구들은 왜 스티커를 쓰지 않았나요?','살 돈이 없어서',['색이 예쁘지 않아서','선생님이 싫어하셔서'],'we had no money to buy stickers','글의 흐름'),
  mc('민재의 노래는 친구들을 어떻게 했나요?','행복하게 했다',['졸리게 했다','화나게 했다'],'made everyone happy','글의 흐름'),
  mc('점을 그린 뒤 한 달 동안 어떤 일이 있었나요?','다친 새가 없었다',['창문이 깨졌다','페인트가 모자랐다'],'we did not find any hurt birds','글의 흐름')],
 lsent:()=>[0,3,4,7,8,9,11,12].map(i=>mean(S,i,'무슨 뜻일까요?')),
 lcheck:()=>Qs.check().slice(0,8),
 lphr:()=>[['ways to protect birds','새를 보호할 방법',['보호받은 새','새가 숨는 방법'],'to protect birds가 앞에 있는 ways를 꾸며요.'],['money to buy stickers','스티커를 살 돈',['돈을 주고 산 스티커','스티커를 사고 남은 돈'],'to buy stickers가 앞에 있는 money를 꾸며요.'],['some paint to use','사용할 페인트',['사용한 페인트','페인트를 사용한 사람'],'to use ‘사용할’'],['many questions to answer','대답할 많은 질문',['이미 대답한 많은 질문','질문에 대답한 많은 사람'],'to answer ‘대답할’'],['The news made me sad.','그 소식은 나를 슬프게 했다.',['나는 슬픈 소식을 만들었다.','나는 그 소식을 슬프게 전했다.'],'make + 누구 + 어떠한: ~을 …하게 만들다'],['The work made us tired.','그 일은 우리를 지치게 했다.',['우리는 지쳐서 일을 그만두었다.','우리는 힘든 일을 만들었다.'],'made us tired 우리를 지치게 했다'],['His songs made everyone happy.','그의 노래는 모두를 행복하게 했다.',['모두가 행복한 노래를 만들었다.','그는 모두에게 노래를 만들어 주었다.'],'made everyone happy 모두를 행복하게 했다'],['Small dots make windows safer.','작은 점은 창문을 더 안전하게 만든다.',['안전한 창문에는 작은 점이 없다.','창문은 작은 점을 더 크게 만든다.'],'make windows safer 창문을 더 안전하게 만들다']].map(([q,a,w,n])=>mc(q,a,w,n,'무슨 뜻일까요?')),
 lorder:()=>[['읽을 책',['a book','to','read'],'사물이 먼저, 그 뒤에 to + 동사의 원래 모양'],['집에 갈 시간',['time','to','go home'],'time to go home 집에 갈 시간'],['나는 동물을 도울 기회가 있었다.',['I had','a chance','to help','animals.'],'to help animals가 a chance를 꾸며요.'],['그 소식은 나를 슬프게 했다.',['The news','made','me','sad.'],'make + 누구 + 어떠한'],['그 노래는 우리를 행복하게 했다.',['The song','made','us','happy.'],'make + 누구 + 어떠한'],['그 스카프는 그녀를 따뜻하게 했다.',['The scarf','made','her','warm.'],'make + 누구 + 어떠한']].map(([q,t,n])=>or(q,t.join(' '),t,n)),
 lright:()=>[
  mc('새를 보호할 방법\nways ____ birds','to protect',['protect'],'to + 동사의 원래 모양이 앞의 명사를 꾸며요.','알맞은 말은?'),
  mc('대답할 질문\nquestions to ____','answer',['answered'],'to 뒤에는 동사의 원래 모양을 써요.','알맞은 말은?'),
  mc('마실 물\nwater ____','to drink',['drink'],'to drink가 water를 꾸며요.','알맞은 말은?'),
  mc('그 소식은 나를 슬프게 했다.\nThe news made me ____.','sad',['sadly'],'make + 누구 뒤에는 형용사를 써요.','알맞은 말은?'),
  mc('노래가 모두를 행복하게 했다.\nThe songs made everyone ____.','happy',['happily'],'우리말은 ‘행복하게’지만 영어로는 형용사 happy를 써요.','알맞은 말은?'),
  mc('그 일은 우리를 지치게 했다.\nThe work made ____ tired.','us',['we'],'make 뒤에는 ‘~을’에 해당하는 말(us)을 써요.','알맞은 말은?')],
 hform:()=>[['danger 위험 → 위험한 (형용사)','dangerous'],['lucky 운 좋은 → 운 좋게도 (부사)','luckily'],['free 자유로운 → 자유롭게 (부사)','freely'],['emotion 감정 → 감정이 북받치는 (형용사)','emotional'],['survive 살아남다 → 생존 (명사)','survival'],['active 활동적인 → 활동 (명사)','activity']].map(([q,a])=>ty(q,a,'','형태를 바꿔 써요')),
 hword:()=>shuf(ALL).slice(0,40).map(wl),
 htest:()=>shuf(ALL).slice(0,30).map(wl),
 hfill:()=>Qs.fill().map((q,i)=>{const w=word(q.a),a=[q.a].concat(FILL[q.a]||[]);return i<11?ty(q.q,a,w.n,'우리말 뜻: '+w.ko):ty(q.q,a,w.ko,'영어 풀이에 맞는 낱말을 써요','글자 수  '+len(q.a));}),
 hdfill:()=>Qs.dfill().map(noh),
 hdwrite:()=>[
  ['나는 내일 있을 피아노 대회가 걱정돼. (worried, the piano contest)',join2(['I’m','I am'],['worried about the piano contest tomorrow.','worried about tomorrow’s piano contest.'])],
  ['나는 네가 1등상을 타기를 바라. (hope, win)',join2(['I hope','I hope that'],['you win','you will win','you’ll win','you can win','you’re going to win','you are going to win']).flatMap(x=>[x+' first prize.',x+' the first prize.'])],
  ['이제 기분이 나아졌어. (feel, now)',['I feel better now.','Now I feel better.','I now feel better.','I’m feeling better now.','I am feeling better now.','Now I’m feeling better.','Now I am feeling better.']],
  ['너는 지구 온난화에 관심이 있니? (interested)','Are you interested in global warming?'],
  ['너는 친구를 사귈 기회가 있을 거야. (will, have a chance)',join2(['You’ll','You will'],['have a chance to make friends.','have a chance to make a friend.'])],
  ['토요일에 비가 오지 않기를 바라. (hope, it, rain)',join2(['I hope it','I hope that it'],['doesn’t rain','does not rain','won’t rain','will not rain','isn’t going to rain','is not going to rain']).concat('I hope it’s not going to rain','I hope that it’s not going to rain').flatMap(x=>[x+' on Saturday.',x+' this Saturday.']).concat('On Saturday, I hope it doesn’t rain.')]].map(([q,a])=>ty(q,a,'','괄호 안의 말을 써서 문장을 완성해요 (모양을 바꿔야 할 수도 있어요)')),
 hpwrite:()=>Qs.pwrite().concat([
  ty('How many friends joined the writer?',['Eight friends joined him.','Eight friends joined her.','Eight friends joined the writer.','Eight friends joined him, but they had no money to buy stickers.','Eight friends joined her, but they had no money to buy stickers.','Eight friends joined the writer, but they had no money to buy stickers.','Eight friends did.','Eight friends.','Eight.','Eight joined him.','Eight joined her.','Eight joined the writer.','8 friends joined him.','8 friends joined her.','8 friends joined the writer.','8 friends.','8.'],'Eight friends joined me','질문에 영어로 답하세요'),
  ty('How long did the work take?',['It took five hours.','The work took five hours.','It took them five hours.','The work took five hours, and it made them tired.','Five hours.','It took 5 hours.','The work took 5 hours.','It took them 5 hours.','5 hours.'],'take의 과거형은 took이에요.','질문에 영어로 답하세요'),
  ty('작은 점은 창문을 더 안전하게 만든다. (small dots, windows, safe의 모양을 바꿀 것)',['Small dots make windows safer.','Small dots make the windows safer.','Small dots can make windows safer.'],'make + 목적어 + 형용사 / safe의 비교급은 safer','우리말에 맞게 쓰세요'),
  ty('이제 우리는 대답할 질문이 많다. (now, have, many)',['Now we have many questions to answer.','We have many questions to answer now.','We now have many questions to answer.'],'to answer가 many questions를 꾸며요.','우리말에 맞게 쓰세요')]),
 hkey:()=>Qs.key().map((q,i)=>noh({...q,a:q.a.concat({0:['of protecting'],2:['for buying']}[i]||[])})),
 hgram:()=>[
  mc('어법상 틀린 문장은?','Her smile made him happily.',['The heat made us thirsty.','He found a way to open the box.','I have something to tell you.'],'make + 목적어 뒤에는 부사가 아니라 형용사 happy를 써야 해요.','심화'),
  mc('to부정사의 쓰임이 나머지와 다른 것은?','She got up early to catch the bus.',['I have a lot of work to do.','It is time to go to bed.','He had a chance to meet the singer.'],'‘타기 위해’라는 목적이에요. 나머지는 앞에 있는 명사를 꾸며요.','심화'),
  mc('make의 쓰임이 나머지와 다른 것은?','My dad made my sister a kite.',['The smell made the dog hungry.','The rain made the road wet.','The joke made Amy angry.'],'‘내 여동생에게 연을 만들어 주었다’는 뜻이에요. 나머지는 ‘~을 …하게 만들었다’예요.','심화'),
  mc('The long walk made us ____, but Jimin’s stories made the walk ____.','tired – exciting',['tiring – exciting','tired – excited','tiring – excited'],'우리가 느끼는 것은 tired, 걷기가 신나게 하는 것은 exciting이에요.','빈칸에 차례로 알맞은 것은?'),
  mc('I’m thirsty. I need some water ____.','to drink',['drink','drinks','drank'],'to + 동사원형이 some water를 꾸며요.','빈칸에 알맞은 것은?'),
  mc('그 소식은 그들을 놀라게 했다.\n바르게 옮긴 것은?','The news made them surprised.',['The news made surprised them.','The news made they surprised.','The news made them surprisingly.'],'make + 목적어(them) + 형용사(surprised) 순서예요.','심화')],
 hgwrite:()=>Qs.gwrite().concat([
  ty('이 모자는 너를 따뜻하게 해 줄 것이다. (this hat, will, make)',['This hat will make you warm.','This hat’ll make you warm.','This hat will make you feel warm.'],'will 뒤에는 동사원형 make, 목적어 뒤에는 형용사 warm','우리말에 맞게 쓰세요'),
  ty('그녀는 해야 할 숙제가 많다. (a lot of, homework, do)',['She has a lot of homework to do.','She’s got a lot of homework to do.'],'to do가 homework를 꾸며요.','우리말에 맞게 쓰세요'),
  ty('We were bored because of the long speech. (The long speech로 시작하고 make를 쓸 것)',['The long speech made us bored.','The long speech made us feel bored.'],'우리가 느끼는 감정이라서 bored','뜻이 같도록 바꾸어 쓰세요'),
  ty('This is a chance. I can help animals. (to부정사를 쓸 것)',['This is a chance to help animals.','This is a chance for me to help animals.','This is my chance to help animals.'],'to help animals가 a chance를 꾸며요.','한 문장으로 쓰세요')])
});
const PICK=`# 창문 아래의 작은 새
One morning last spring, I [find/found*] a small bird below our classroom window. It was alive, but it could not [fly*/flew]. My teacher said, “[Because/Because of*] windows, many birds get hurt every year, and some die.” The news made me [sad*/sadly]. That night, I searched the Internet for ways [protecting/to protect*] birds. I learned [that*/what] birds often cannot see glass, but small dots make windows [safely/safer*]. Soon, I had a plan [to make*/makes] our school safe for birds.
# 점을 그린 토요일
Eight friends joined me, but we had no money [to buy*/buy] stickers. [Luckily*/Lucky], the art teacher gave us some white paint [using/to use*]. On Saturday, we painted hundreds of dots on the big windows. The work took five hours, and it made us [tired*/tiring]. However, Minjae’s funny songs made everyone [happily/happy*]. After that, we [checked*/checking] the ground below the windows every day. For a month, we did not find any hurt birds! Now other schools want to do the same thing, so we have many questions to answer. Small dots can [makes/make*] a big difference.`;
const BLANK=`# 창문 아래의 작은 새
One [morning] last [spring], I found a small bird below our [classroom] window. It was [alive], but it could not fly. My teacher said, “Because of windows, many birds get hurt every year, and some [die].” The [news] made me [sad]. That night, I searched the [Internet] for ways to protect birds. I learned that birds often cannot see [glass], but small dots make windows safer. Soon, I had a plan to make our school safe for birds.
# 점을 그린 토요일
Eight friends [joined] me, but we had no [money] to buy stickers. [Luckily], the art teacher gave us some white [paint] to use. On [Saturday], we painted hundreds of dots on the big windows. The work took five hours, and it made us [tired]. However, Minjae’s [funny] [songs] made everyone happy. After that, we checked the [ground] below the windows every day. For a [month], we did not find any hurt birds! Now other schools want to do the same thing, so we have many [questions] to answer. Small dots can make a big [difference].`;
const HBLANK=['I [searched] the|I searched the','to [protect] birds|to protect birds','windows [safer].|windows safer.','a [plan] to|a plan to','to [use]. On|to use. On','painted [hundreds] of|painted hundreds of','five [hours], and|five hours, and','[However], Minjae|However, Minjae','we [checked] the|we checked the','the [same] thing|the same thing'].reduce((t,x)=>{const [a,b]=x.split('|');return t.replace(b,a);},BLANK);
const FIX=`# 지문 1 · 지난봄에 있었던 일이에요 · 어법상 틀린 곳 다섯 군데
One morning last spring, I [find=found=지난봄의 일이므로 과거형] a small bird below our classroom window. It was alive, but it could not [flew=fly=could not 뒤에는 동사원형]. My teacher said, “[Because=Because of/Due to/Owing to=뒤에 명사만 있으므로 of가 필요하다] windows, many birds get hurt every year, and some die.” The news made me [sadly=sad=목적어 me 뒤에는 형용사]. That night, I searched the Internet for ways [protect=to protect/of protecting=‘보호할’이라는 뜻으로 ways를 꾸민다] birds. I learned that birds often cannot see glass, but small dots make windows safer. Soon, I had a plan to make our school safe for birds.
# 지문 2 · 어법상 틀린 곳 세 군데와 내용이 맞지 않는 낱말 두 개
Eight friends joined me, but we had no money [buy=to buy/for buying=‘살’이라는 뜻으로 money를 꾸민다] stickers. Luckily, the art teacher gave us some [black=white=흰색 페인트] paint to use. On Saturday, we painted hundreds of dots on the big windows. The work took five hours, and it made us [tiring=tired=우리가 느끼는 상태]. However, Minjae’s funny songs made everyone [sad=happy/glad/cheerful=앞 문장과 반대되는 내용이 와야 한다]. After that, we checked the ground below the windows every day. For a month, we did not find any hurt birds! Now other schools want to do the same thing, so we have many questions [answer=to answer=‘대답할’이라는 뜻으로 questions를 꾸민다]. Small dots can make a big difference.`;

/* ===== 단계 ===== */
const MID=[
{t:'어휘',d:'워크북 2~9쪽 · 64개',s:[
 ['단어 보기','발음을 듣고 뜻을 가려 봐요','2~6쪽',()=>vList()],
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~6쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','7쪽',()=>pairs(SYN)],
 ['뜻 보고 쓰기','첫 글자를 보고 영어로 써요 · 21문제','8~9쪽',()=>quiz('write')],
 ['문장·영어 풀이','문장과 영영풀이에 맞는 낱말을 골라요 · 19문제','3~9쪽',()=>quiz('fill')],
 ['어휘 시험','80점이면 통과 · 20문제','전체',()=>quiz('vtest',80)]]},
{t:'대화문',d:'새로 쓴 대화 2개',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['핵심 표현','걱정하는 것과 바라는 것을 말하고 관심을 묻는 말 · 4문제','새로 씀',()=>quiz('dexp')],
 ['대화 빈칸','들은 말을 써요 · 8문제','새로 씀',()=>quiz('dfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화문 시험','80점이면 통과 · 10문제','새로 씀',()=>quiz('dtest',80)]]},
{t:'본문',d:'A Safe School for Birds · 새로 쓴 지문',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['끊어 읽고 해석하기','빗금대로 끊어 읽고 우리말을 맞춰요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 4문제','새로 씀',()=>quiz('pwrite')],
 ['지문 빈칸 완성','첫 글자를 보고 21곳을 채워요','새로 씀',()=>blank()]]},
{t:'문법',d:'명사를 꾸미는 to부정사 · make + 목적어 + 형용사 · 워크북 25~27쪽',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','11·17·20·26쪽',()=>gram()],
 ['지문 속 핵심문법','지문에서 찾아 완성해요 · 8문제','새로 씀',()=>quiz('key')],
 ['어법 고르기','지문을 읽으며 15곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['문법 서술형','영작과 문장 바꾸기 · 4문제','새로 씀',()=>quiz('gwrite')]]}];
/* 하: 쓰기 없이 고르고 누르기만. 뜻과 내용 파악 위주 */
const LO=[
{t:'어휘',d:'꼭 필요한 단어 30개 · 한글 뜻 위주',s:[
 ['단어 보기','소리를 듣고 뜻을 봐요','2~6쪽',()=>vList()],
 ['외우기 카드','한 묶음에 10개씩 넘겨요','2~6쪽',()=>memo()],
 ['뜻 짝짓기','영어와 우리말 뜻을 짝지어요','2~6쪽',()=>{const c=shuf(core());pairs([0,1,2].map(k=>['단어와 뜻',c.slice(k*5,k*5+5).map(w=>[w.en,w.ko])]));}],
 ['뜻 고르기','셋 가운데 알맞은 것을 골라요 · 30문제','2~6쪽',()=>quiz('lmean')],
 ['어휘 시험','한글 뜻 고르기 · 15문제 · 70점이면 통과','2~6쪽',()=>quiz('ltest',70)]]},
{t:'대화문',d:'대화 2개 · 무슨 말인지 알기',s:[
 ['대화 듣기','우리말과 함께 듣고 읽어요','새로 씀',()=>talk()],
 ['말뜻 고르기','영어 문장의 뜻을 골라요 · 8문제','새로 씀',()=>quiz('ldmean')],
 ['내용 알기','누가 무엇을 하는지 찾아요 · 6문제','새로 씀',()=>quiz('ldcheck')],
 ['대화문 시험','8문제 · 70점이면 통과','새로 씀',()=>quiz('ldtest',70)]]},
{t:'본문',d:'A Safe School for Birds · 내용 파악 위주',s:[
 ['듣고 읽기','문장마다 해석을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','누가 무엇을 왜 했는지 · 5문제','새로 씀',()=>quiz('lflow')],
 ['끊어 읽고 해석하기','우리말 조각을 순서대로 눌러요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['문장 뜻 고르기','셋 가운데 알맞은 뜻을 골라요 · 8문제','새로 씀',()=>quiz('lsent')],
 ['내용 확인','○✕로 답해요 · 8문제','새로 씀',()=>quiz('lcheck')]]},
{t:'문법',d:'쓰지 않고 고르고 순서 맞추기',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','11·17·20·26쪽',()=>gram()],
 ['무슨 뜻일까','‘~할 …’과 ‘~을 …하게 만들다’의 뜻을 골라요 · 8문제','새로 씀',()=>quiz('lphr')],
 ['순서 맞추기','낱말 조각을 눌러 말을 만들어요 · 6문제','새로 씀',()=>quiz('lorder')],
 ['맞는 말 고르기','둘 가운데 하나를 골라요 · 6문제','새로 씀',()=>quiz('lright')]]}];
/* 상: 첫 글자 힌트 없이, 문장 쓰기와 심화 문제를 더함 */
const HI=[
{t:'어휘',d:'64개 전부 · 첫 글자 힌트 없음',s:[
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~6쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','7쪽',()=>pairs(SYN)],
 ['형태 바꾸기','명사·형용사·부사로 바꿔 써요 · 6문제','7쪽',()=>quiz('hform')],
 ['뜻 보고 쓰기','글자 수만 보고 써요 · 40문제','2~9쪽',()=>quiz('hword')],
 ['문장·영어 풀이 쓰기','보기 없이 직접 써요 · 19문제','3~9쪽',()=>quiz('hfill')],
 ['어휘 시험','쓰기 30문제 · 90점이면 통과','전체',()=>quiz('htest',90)]]},
{t:'대화문',d:'대화 2개 · 문장 쓰기까지',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['대화 빈칸','힌트 없이 써요 · 8문제','새로 씀',()=>quiz('hdfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화 영작','우리말을 보고 문장을 써요 · 6문제','새로 씀',()=>quiz('hdwrite')],
 ['대화문 시험','10문제 · 90점이면 통과','새로 씀',()=>quiz('dtest',90)]]},
{t:'본문',d:'A Safe School for Birds · 서술형 강화',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 8문제','새로 씀',()=>quiz('hpwrite')],
 ['지문 빈칸 완성','힌트 없이 31곳을 채워요','새로 씀',()=>blank(true)]]},
{t:'문법',d:'명사를 꾸미는 to부정사 · make + 목적어 + 형용사 · 심화',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','11·17·20·26쪽',()=>gram()],
 ['지문 속 핵심문법','힌트 없이 완성해요 · 8문제','새로 씀',()=>quiz('hkey')],
 ['어법 고르기','지문을 읽으며 15곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['심화 문제','시험에 나오는 어려운 유형 · 6문제','새로 씀',()=>quiz('hgram')],
 ['문법 서술형','영작과 문장 바꾸기 · 8문제','새로 씀',()=>quiz('hgwrite')]]}];
const LV={lo:{n:'🌱 하 · 기초',st:LO,m:'단어 30개 · 영어 쓰기 없음 · 통과 70점'},mid:{n:'🌿 중 · 기본',st:MID,m:'단어 64개 · 첫 글자 힌트를 보고 쓰기 · 통과 80점'},hi:{n:'🌳 상 · 심화',st:HI,m:'단어 64개 · 힌트 줄이고 문장 쓰기 추가 · 통과 90점'}};
const total=l=>LV[l].st.flatMap(x=>x.s).reduce((n,y)=>{const f=y[3].toString(),m=f.match(/quiz\('(\w+)'/);return n+(m?Qs[m[1]]().length:/blank\(true/.test(f)?31:/blank/.test(f)?21:/pick/.test(f)?15:/fix/.test(f)?10:/pairs\(\[/.test(f)?15:/pairs/.test(f)?10:0);},0);
const SYN=[['뜻이 같은 말',[['chance','opportunity'],['take part in','participate in'],['in fact','actually'],['just','only'],['such as','like']]],['뜻이 반대인 말',[['nervous','calm'],['below','above'],['survive','die'],['luckily','unluckily'],['easy','difficult']]]];
const GRAM=`<div class="card"><b>핵심문법 ① 명사를 꾸미는 to부정사</b><div class="gr"><b>명사 + to + 동사원형</b> ~할 …, ~하는 …<br>to부정사가 바로 앞에 있는 명사를 뒤에서 꾸며요.</div><p><b>ways to protect birds</b> 새를 보호할 방법<br><b>money to buy stickers</b> 스티커를 살 돈<br><b>questions to answer</b> 대답할 질문</p><p>자주 함께 쓰는 명사: way 방법, chance 기회, time 시간, plan 계획, something 무언가<br><b>I have something to tell you.</b> 너에게 말할 것이 있어.</p><p>이때 to 뒤에는 동사의 원래 모양을 써요.<br>○ a book to read &nbsp; ✕ a book to reading &nbsp; ✕ a book read</p><p>구별하기: 앞의 명사를 꾸미지 않고 ‘~하기 위해’라는 뜻이면 목적을 나타내요.<br><b>I ran to catch the bus.</b> 나는 버스를 타기 위해 달렸다.</p></div>
 <div class="card"><b>핵심문법 ② make + 목적어 + 형용사</b><div class="gr"><b>~을 …하게 만들다</b><br>우리말로는 ‘~하게’지만, 영어로는 부사가 아니라 형용사를 써요.</div><p><b>The news made me sad.</b> 그 소식은 나를 슬프게 했다.<br>✕ The news made me sadly. &nbsp; ✕ The news made sad me.</p><p>· 목적어 자리에 대명사가 오면 me, you, him, her, it, us, them을 써요.<br>· 비교급도 쓸 수 있어요. <b>Small dots make windows safer.</b></p><p>감정을 나타내는 말은 잘 골라 써요.<br>· 목적어가 느끼는 것이면 -ed: <b>The work made us tired.</b> 그 일은 우리를 지치게 했다.<br>· 목적어가 남에게 그런 느낌을 주는 것이면 -ing: <b>The songs made the work exciting.</b> 노래가 그 일을 신나게 만들었다.</p><p>구별하기: make + 사람 + 물건은 ‘~에게 …을 만들어 주다’예요.<br><b>Mom made me a cake.</b> 엄마는 나에게 케이크를 만들어 주셨다.</p></div>`;
/* 음원: 단어 w00~, 대화 d0-0~, 본문 s00~ (차례대로) */
const AUDIO={};const no=i=>String(i).padStart(2,'0');
ALL.forEach((w,i)=>AUDIO[w.en]='w'+no(i));D.forEach((d,i)=>d.l.forEach((x,k)=>AUDIO[x[1]]=`d${i}-${k}`));S.forEach((x,i)=>AUDIO[x[0]]='s'+no(i));
return { W, D, S, Qs, PICK, BLANK, HBLANK, FIX, GRAM, SYN, LV, total, groups, AUDIO, audioBase: 'naesin-audio/m2-donga1/' };
} });
