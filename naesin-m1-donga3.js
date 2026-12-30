/* 심쿵에듀 내신대비 단원 자료: 동아(윤정미) 중1 3과
   우리 워크북 「중1 동아 본문학습 3과」의 단어와, 새로 쓴 지문(A Note on the Roof)·대화문·문제예요. 교과서 원문은 넣지 않아요.
   화면은 naesin-study.js 가 그려요. */
'use strict';
window.NS_PACKS = window.NS_PACKS || [];
NS_PACKS.push({ id: 'donga-m1-3', book: '동아(윤정미)', grade: '중1', lesson: '3과', title: '위로하고 축하하기 · 긍정적인 태도', passage: 'A Note on the Roof · 옥상 문에 붙은 쪽지',
  book_parts: { 어휘: [3, 4, 5, 7], 대화문: [2, 6], 문법: [17, 18, 19], 본문: [8, 9, 10, 11, 12, 13, 14, 15, 16, 20, 21] }, make(E) {
const { shuf, mc, ox, ty, or, wr, vList, memo, pairs, quiz, talk, read, blank, gram, pick, fix } = E;
const W = [
['대화문 어휘',2,`What’s wrong?|무슨 일이야?, 어디 안 좋아?|= What’s the matter?
look worried|걱정스러워 보이다|look + 형용사 ~해 보이다
sick|(몸이) 아픈, 병든|= ill
I’m sorry to hear that.|그 말을 들으니 안타깝다.|안 좋은 소식을 들었을 때 하는 말
What should I do?|내가 어떻게 해야 할까?|should ~해야 한다
excited|신이 난, 들뜬|exciting 신나게 하는
get a ticket to|~의 표를 구하다|a ticket to the game 경기 표
concert|콘서트, 연주회|a piano concert 피아노 연주회
work|(기계가) 작동하다|‘일하다’라는 뜻도 있다
That’s too bad.|정말 안됐다.|위로할 때 쓰는 말
present|선물|= gift
upset|속상한|look upset 속상해 보이다
You know what?|있잖아, 그거 알아?|새 소식을 꺼낼 때 쓴다
tournament|토너먼트, 경기 대회|a tennis tournament 테니스 대회
Congratulations!|축하해!|축하할 때는 -s를 붙여 쓴다
fair|박람회, 전시회|a book fair 도서 박람회
win a prize|상을 타다|win – won
cheer up|기운 내다|Cheer up! 기운 내!
do one’s best|최선을 다하다|do – did / do my best
speech contest|말하기 대회|speech 연설, 말하기`],
['본문 어휘 ①',3,`every year|매년, 해마다|every + 단수명사
hold|(행사를) 열다, 개최하다|hold – held / ‘잡다’라는 뜻도 있다
dance contest|춤 경연 대회|contest 대회
make a team|팀을 만들다|team 팀 / teammate 팀원
enter|(대회에) 참가하다|enter 뒤에 into를 쓰지 않는다
kid|농담하다|명사로는 ‘아이’
terrible|형편없는, 끔찍한|= very bad
interested|관심 있는|be interested in ~에 관심이 있다
I guess so.|그런 것 같아.|guess 추측하다
happen|일어나다, 생기다|What happened? 무슨 일이 있었니?
following|다음의, 아래의|follow 따라가다, 따르다
different|다른|↔ same 같은
situation|상황|a difficult situation 어려운 상황
practice room|연습실|practice 연습하다, 연습
no one|아무도 ~ 않다|단수로 취급한다
make a mistake|실수하다|make – made
hopeless|가망 없는, 희망이 없는|hope 희망 + -less ‘없는’
by the way|그런데|화제를 바꿀 때 쓰는 말`],
['본문 어휘 ②',4,`text|(문자) 메시지를 보내다|text me 나에게 문자하다 (to를 쓰지 않음)
last night|어젯밤|this morning 오늘 아침
tired|피곤한, 지친|be tired 피곤하다
get anywhere|진전이 있다|주로 부정문에 쓴다
waste|낭비하다|waste money 돈을 낭비하다
agree|동의하다|↔ disagree 동의하지 않다
fault|잘못|It’s my fault. 내 잘못이야.
quit|그만두다|quit – quit
finally|결국, 마침내|= in the end
worry|걱정하다|Don’t worry. 걱정하지 마.
one more time|한 번 더|= once more
be almost there|거의 다 됐다|almost 거의
be over|끝나다|The game is over. 경기가 끝났다.
make it|해내다, 성공하다|make – made
finish|끝내다|finish – finished
without|~ 없이|↔ with ~와 함께
be proud of|~을 자랑스러워하다|of 뒤에 대상을 쓴다
support|응원, 지지|동사로는 ‘응원하다, 지지하다’`]
].map(([t,p,s])=>({t,p,w:s.split('\n').map(l=>{const [en,ko,n]=l.split('|');return {en,ko,n};})}));
const ALL = W.flatMap(g=>g.w);

const D = [
{t:'아픈 강아지 코코',f:'무슨 일인지 묻기 · 위로하기',l:[
 ['Harin','You look upset, Noah. What’s wrong?','노아야, 속상해 보여. 무슨 일이야?'],
 ['Noah','My dog Coco is sick. She didn’t eat breakfast.','우리 강아지 코코가 아파. 아침을 안 먹었어.'],
 ['Harin','Oh, I’m sorry to hear that.','아, 그 말을 들으니 안타깝다.'],
 ['Noah','She sleeps all day, too. What should I do?','하루 종일 잠도 자. 내가 어떻게 해야 할까?'],
 ['Harin','Take her to an animal doctor today.','오늘 코코를 수의사 선생님께 데려가 봐.'],
 ['Noah','You’re right. I’ll call my mom now.','네 말이 맞아. 지금 엄마께 전화할게.'],
 ['Harin','Cheer up! Coco will be fine.','기운 내! 코코는 괜찮을 거야.'],
 ['Noah','Thanks, Harin. I feel better now.','고마워, 하린아. 이제 기분이 좀 나아졌어.']]},
{t:'지우의 로봇',f:'새 소식 전하기 · 축하하기',l:[
 ['Ben','Jiwoo, you look excited!','지우야, 신이 나 보인다!'],
 ['Jiwoo','You know what? My robot won a prize at the school fair!','있잖아, 내 로봇이 학교 박람회에서 상을 탔어!'],
 ['Ben','Wow, congratulations! What can your robot do?','와, 축하해! 네 로봇은 무엇을 할 수 있어?'],
 ['Jiwoo','It can draw pictures. It didn’t work at first, but I didn’t quit.','그림을 그릴 수 있어. 처음에는 작동하지 않았지만 나는 그만두지 않았어.'],
 ['Ben','Good for you! You really did your best.','잘했다! 너 정말 최선을 다했구나.'],
 ['Jiwoo','Thanks, Ben. How was your speech contest?','고마워, 벤. 네 말하기 대회는 어땠어?'],
 ['Ben','I made a mistake, so I didn’t win.','나는 실수를 해서 우승하지 못했어.'],
 ['Jiwoo','That’s too bad. Don’t give up! Try again next year.','정말 안됐다. 포기하지 마! 내년에 다시 도전해 봐.']]}];

const S = [
['Last April, our class planted twenty tomato plants on the school roof.','지난 4월에 우리 반은 학교 옥상에 토마토 모종 스무 개를 심었다.','plant 심다 → planted (과거형). 뒤의 plants는 ‘식물, 모종’',1],
['We were excited, and we watered them every morning.','우리는 신이 났고, 아침마다 그것들에 물을 주었다.','주어 We의 be동사 과거형은 were / water는 여기서 ‘물을 주다’',1],
['But we made a big mistake.','그런데 우리는 큰 실수를 했다.','made: make의 과거형 / make a mistake 실수하다',1],
['We gave them too much water, and their leaves turned yellow.','우리는 그것들에 물을 너무 많이 주었고, 잎이 노랗게 변했다.','gave: give의 과거형 / too much + 셀 수 없는 명사',1],
['One night, a strong wind broke five plants.','어느 날 밤, 강한 바람이 토마토 다섯 그루를 부러뜨렸다.','broke: break의 과거형',1],
['We felt hopeless, and no one smiled.','우리는 희망이 없다고 느꼈고, 아무도 웃지 않았다.','felt: feel의 과거형 / feel + 형용사 / no one 아무도 ~ 않다',1],
['“Let’s stop here,” Jun said, and many of us agreed.','“여기서 그만하자.”라고 준이 말했고, 우리 중 많은 아이들이 동의했다.','Let’s + 동사원형 ~하자 / said: say의 과거형 / agree → agreed',3],
['The next day, we found a note on the door.','다음 날, 우리는 문에서 쪽지를 발견했다.','found: find의 과거형',1],
['It said, “Don’t give up. Plants need time.”','쪽지에는 “포기하지 마세요. 식물에게는 시간이 필요해요.”라고 적혀 있었다.','Don’t + 동사원형 ~하지 마라 / It said 거기에 ~라고 적혀 있었다',3],
['It also said, “Tie them to sticks, and don’t water them every day.”','또 “그것들을 막대에 묶고, 날마다 물을 주지는 마세요.”라고도 적혀 있었다.','동사원형으로 시작하는 명령문: Tie ~ 묶어라 / don’t water 물을 주지 마라',3],
['The note was from Mr. Han, our science teacher.','그 쪽지는 우리 과학 선생님이신 한 선생님이 쓰신 것이었다.','The note는 it으로 바꿀 수 있어서 was / 쉼표(,): Mr. Han = our science teacher',1],
['We followed his advice and worked hard for two months.','우리는 선생님의 조언을 따랐고 두 달 동안 열심히 일했다.','followed와 worked 둘 다 과거형 / hard 열심히',1],
['Some plants didn’t grow well, but we didn’t quit.','몇 그루는 잘 자라지 않았지만 우리는 그만두지 않았다.','didn’t + 동사원형: didn’t grow (didn’t grew ✕)',1],
['Finally, we picked fifty tomatoes in July!','마침내 우리는 7월에 토마토 쉰 개를 땄다!','pick 따다 → picked',1],
['They were not big, but they tasted great.','토마토는 크지 않았지만 맛이 아주 좋았다.','were not = weren’t / taste + 형용사 ~한 맛이 나다',1],
['Did we do everything well?','우리가 모든 것을 잘했을까?','과거를 묻는 의문문: Did + 주어 + 동사원형 ~?',1],
['No, we didn’t, but we were proud of our garden.','아니, 그렇지 않다. 하지만 우리는 우리 텃밭이 자랑스러웠다.','Did로 물으면 did / didn’t로 대답한다 / be proud of ~을 자랑스러워하다',1],
['Then we put a new note on the door: “Come in, and try our tomatoes!”','그러고 나서 우리는 문에 새 쪽지를 붙였다. “들어와서 우리 토마토를 먹어 보세요!”','put은 과거형도 put / 명령문: Come in 들어오세요, try 먹어 보세요',3]];

const word=en=>ALL.find(w=>w.en===en);
/* 다르게 써도 맞는 말 */
const ALSO={'What’s wrong?':['What is wrong?','What’s the matter?','What is the matter?'],'look worried':['seem worried','look concerned'],sick:['ill','unwell'],'I’m sorry to hear that.':['I am sorry to hear that.','I’m sad to hear that.','I am sad to hear that.'],'What should I do?':['What shall I do?','What must I do?'],'get a ticket to':['get a ticket for','get tickets to','get tickets for','buy a ticket to','buy a ticket for'],work:['run','operate','function'],'That’s too bad.':['That is too bad.'],present:['gift'],upset:['unhappy','sad'],'You know what?':['Do you know what?','Guess what?'],'Congratulations!':['Congrats!'],fair:['expo','exhibition'],'win a prize':['win an award','win prizes','get a prize'],'do one’s best':['do my best','do your best','do our best','try one’s best'],'speech contest':['speaking contest','speech competition','speaking competition'],
 'every year':['each year','yearly'],hold:['host','have'],'dance contest':['dance competition','dancing contest','dancing competition'],'make a team':['form a team'],enter:['join','take part in','participate in','compete in'],following:['next'],concert:['recital'],'be proud of':['feel proud of','take pride in'],kid:['joke'],terrible:['very bad','horrible','awful','dreadful'],'I guess so.':['I think so.','I suppose so.'],happen:['occur','take place'],'no one':['nobody'],'make a mistake':['make mistakes','make an error'],
 text:['message'],tired:['weary','exhausted'],'get anywhere':['get somewhere','make progress'],fault:['error','mistake'],quit:['stop','give up'],finally:['in the end','eventually','at last'],'one more time':['once more','once again'],'be almost there':['be nearly there'],'be over':['be done','be finished','end','finish'],'make it':['succeed'],finish:['complete','end']};
const more=(q,w)=>ALSO[w.en]?{...q,a:[].concat(q.a,ALSO[w.en])}:q, wk=w=>more(wr(w.ko,w.en),w);
/* 뜻이 비슷한 말끼리는 서로 틀린 보기로 나오지 않게 해요 */
const NEAR=[['I’m sorry to hear that.','That’s too bad.'],['upset','look worried'],['look worried','worry'],['finish','be over'],['finish','make it'],['finish','quit'],['be over','quit'],['make a mistake','fault'],['make it','get anywhere'],['cheer up','support'],['terrible','hopeless'],['tournament','dance contest'],['fair','tournament']];
const far=(w,x)=>x.ko!==w.ko&&!NEAR.some(p=>p.includes(w.en)&&p.includes(x.en));
const Qs = {
 write:()=>'look worried|sick|What should I do?|concert|That’s too bad.|present|upset|win a prize|do one’s best|hold|enter|terrible|happen|situation|make a mistake|tired|waste|fault|quit|finally|be proud of'.split('|').map(e=>wk(word(e))),
 fill:()=>[['Please don’t ____ water. We need it every day.','waste',['happen','agree','worry']],['I ran for two hours. I am very ____ now.','tired',['following','different','interested']],['It is raining. Don’t go out ____ an umbrella.','without',['between','during','until']],['The singer sang twelve songs at the ____.','concert',['present','fault','mistake']],['He is ____, so he is in the hospital now.','sick',['proud','interested','different']],
  ['Grandma gave me a red hat as a birthday ____.','present',['situation','concert','fault']],['My old computer doesn’t ____. I need a new one.','work',['agree','worry','enter']],['She is ____ in music. She plays three instruments.','interested',['sick','upset','sorry']],['They ____ a music festival in our town every summer.','hold',['happen','agree','text']],['The twins look the same, but their hobbies are ____.','different',['sick','following','tired']],['The score is 3 to 3. What will ____ next?','happen',['waste','hold','text']]].map(([q,a,w])=>mc(q,a,w,'','빈칸에 알맞은 낱말은?')).concat(
  [['to stop, and not do it any more','quit',['enter','hold','happen']],['to think the same way as another person','agree',['waste','enter','happen']],['having no chance at all','hopeless',['different','interested','following']],['to do something wrong','make a mistake',['cheer up','make a team','do one’s best']],['to get money or a book because you did well in a contest','win a prize',['make a mistake','cheer up','be over']],['sad because something bad happened','upset',['excited','interested','different']],['to do something to the end','finish',['waste','enter','happen']],['to send a short message by phone','text',['support','agree','kid']]].map(([q,a,w])=>mc(q,a,w,word(a).ko,'영어 풀이에 맞는 낱말은?'))),
 vtest:()=>{const L=shuf(ALL).slice(0,20);return L.map((w,i)=>i%2?wk(w):mc(w.en,w.ko,shuf(ALL.filter(x=>far(w,x))).slice(0,3).map(x=>x.ko),w.n,'알맞은 뜻은?'));},
 dexp:()=>[
  mc('속상해 보이는 친구에게 무슨 일인지 물을 때','What’s wrong?',['What’s this?','What time is it?','What’s your name?'],'What’s the matter?와 같은 뜻이에요.','알맞은 말은?'),
  mc('친구의 안 좋은 소식을 듣고 안타까움을 나타낼 때','I’m sorry to hear that.',['I’m excited about that.','I’m interested in that.','I’m proud of that.'],'여기서 I’m sorry는 ‘미안하다’가 아니라 ‘안타깝다’라는 뜻이에요.','알맞은 말은?'),
  mc('새 소식을 꺼내면서 “있잖아.”라고 말할 때','You know what?',['Do you know him?','What do you do?','What is that?'],'새 소식을 꺼내기 전에 쓰는 말이에요.','알맞은 말은?'),
  mc('대회에서 우승한 친구에게 축하한다고 말할 때','Congratulations!',['That’s too bad.','Cheer up!','Don’t worry.'],'축하할 때는 -s를 붙여서 Congratulations!라고 해요.','알맞은 말은?')],
 dfill:()=>[
  ty('You look ____, Noah.',['upset','unhappy','sad'],'look + 형용사 ~해 보이다','노아야, 속상해 보여.','u _'),
  ty('My dog Coco is ____.',['sick','ill','unwell'],'sick 아픈 = ill','우리 강아지 코코가 아파.','s _'),
  ty('Oh, I’m ____ to hear that.',['sorry','sad'],'I’m sorry to hear that. 그 말을 들으니 안타깝다.','아, 그 말을 들으니 안타깝다.','s _'),
  ty('What ____ I do?',['should','shall','must'],'should ~해야 한다','내가 어떻게 해야 할까?','s _'),
  ty('____ up! Coco will be fine.','Cheer','Cheer up! 기운 내!','기운 내! 코코는 괜찮을 거야.','C _'),
  ty('Wow, ____! What can your robot do?',['congratulations','congrats'],'축하할 때는 -s를 붙여 써요.','와, 축하해! 네 로봇은 무엇을 할 수 있어?','c _'),
  ty('It didn’t ____ at first, but I didn’t quit.',['work','run','operate','function'],'work는 여기서 ‘(기계가) 작동하다’라는 뜻이에요.','처음에는 작동하지 않았지만 나는 그만두지 않았어.','w _'),
  ty('Good for you! You really did your ____.','best','do one’s best 최선을 다하다','잘했다! 너 정말 최선을 다했구나.','b _')],
 dorder:()=>D.map(d=>({k:'or',col:1,q:d.t,sub:'대화가 자연스럽게 이어지도록 순서대로 눌러요',a:d.l.map(x=>x[0]+': '+x[1]).join('\n'),t:d.l.map(x=>x[0]+': '+x[1]),n:''})),
 dtest:()=>[
  mc('A: You don’t look happy. What’s wrong?\nB: ____','I lost my bag on the bus.',['It’s on the desk.','I’m glad to hear that.','That’s a great idea.'],'무슨 일인지 물었으니 안 좋은 일을 말해요.','알맞은 대답은?'),
  mc('A: My grandma is in the hospital.\nB: ____','I’m sorry to hear that.',['You did a good job!','Good for you!','That sounds fun!'],'안 좋은 소식에는 안타까운 마음을 나타내요.','알맞은 대답은?'),
  mc('A: You know what? Our team won the tournament!\nB: ____','Congratulations!',['That’s too bad.','Cheer up!','You’re welcome.'],'좋은 소식에는 축하하는 말을 해요.','알맞은 대답은?'),
  mc('A: ____\nB: Drink warm water and go to bed early.','I have a cold. What should I do?',['I won a prize. Isn’t it great?','I got a ticket to the concert.','I’m interested in music.'],'어떻게 하라고 알려 주는 대답이니, 어떻게 해야 할지 묻는 말이 와야 해요.','알맞은 말은?'),
  mc('코코에게 있었던 일은?','아침을 먹지 않았다',['집을 나갔다','노아를 물었다','밤새 짖었다'],'She didn’t eat breakfast.','대화 「아픈 강아지 코코」'),
  mc('하린이가 노아에게 하라고 한 일은?','코코를 수의사에게 데려가기',['코코에게 약을 사 주기','코코와 산책하기','코코를 목욕시키기'],'Take her to an animal doctor today.','대화 「아픈 강아지 코코」'),
  mc('지우의 로봇이 할 수 있는 일은?','그림 그리기',['노래 부르기','교실 청소하기','춤추기'],'It can draw pictures.','대화 「지우의 로봇」'),
  mc('벤이 말하기 대회에서 우승하지 못한 까닭은?','실수를 해서',['목이 아파서','대회에 늦어서','연습실이 없어서'],'I made a mistake, so I didn’t win.','대화 「지우의 로봇」'),
  mc('두 대화에 모두 나오는 말은?','You look ~.',['Cheer up!','You know what?','What should I do?'],'You look upset / you look excited','두 대화를 떠올려 보세요'),
  mc('Don’t ____, Minho. Everything will be fine.','worry',['worrying','worried','worries'],'Don’t 뒤에는 동사원형을 써요.','알맞은 말은?')],
 flow:()=>[
  mc('우리 반이 토마토를 심은 때는?','지난 4월',['지난 3월','지난 6월','지난 9월'],'Last April','글의 흐름 ①'),
  mc('쪽지를 발견하기 전날, 준이 하자고 한 것은?','여기서 그만하자',['물을 더 주자','선생님께 여쭤보자','막대를 사 오자'],'“Let’s stop here,” Jun said','글의 흐름 ②'),
  mc('우리가 문에서 발견한 쪽지를 쓴 사람은?','과학 선생님',['준','교장 선생님','다른 반 친구'],'The note was from Mr. Han, our science teacher.','글의 흐름 ③'),
  mc('They were small, but everyone liked the taste.','the tomatoes',['the sticks','the leaves','the notes'],'크지 않았지만 맛이 아주 좋았던 것','무엇에 대한 설명일까요?'),
  mc('It broke five plants.','a strong wind',['a big dog','Jun','a heavy stick'],'강한 바람','무엇에 대한 설명일까요?'),
  ty('Last spring, our class ____ tomato plants.',['planted','put'],'plant의 과거형','한 문단으로 요약하기','p _'),
  ty('Things went wrong, and we felt ____.',['hopeless','helpless','horrible'],'hopeless 희망이 없는','한 문단으로 요약하기','h _'),
  ty('But a note gave us good ____.','advice','followed his advice','한 문단으로 요약하기','a _'),
  ty('We worked ____, and we were proud of our garden.','hard','work hard 열심히 일하다','한 문단으로 요약하기','h _')],
 chunk:()=>[['Last April, / our class planted / twenty tomato plants / on the school roof.','지난 4월에/우리 반은 심었다/토마토 모종 스무 개를/학교 옥상에'],['We gave them / too much water, / and their leaves / turned yellow.','우리는 그것들에 주었다/너무 많은 물을/그리고 그 잎이/노랗게 변했다'],['The next day, / we found a note / on the door.','다음 날/우리는 쪽지를 발견했다/문에서'],['We followed his advice / and worked hard / for two months.','우리는 선생님의 조언을 따랐다/그리고 열심히 일했다/두 달 동안'],['Some plants / didn’t grow well, / but we didn’t quit.','몇 그루는/잘 자라지 않았다/하지만 우리는 그만두지 않았다'],['Finally, / we picked fifty tomatoes / in July!','마침내/우리는 토마토 쉰 개를 땄다/7월에']].map(([q,a])=>({k:'or',q,a:a.split('/').join(' '),t:a.split('/'),n:a.split('/').join(' / '),sub:'영어 순서대로 우리말을 눌러요'})),
 check:()=>[ox('우리 반은 토마토를 교실 안에 심었다.','✕','on the school roof'),ox('우리는 처음에 물을 너무 많이 주었다.','○','We gave them too much water'),ox('강한 바람에 토마토 다섯 그루가 부러졌다.','○','a strong wind broke five plants'),ox('준은 토마토를 계속 키우자고 말했다.','✕','“Let’s stop here,” Jun said'),ox('쪽지에는 날마다 물을 주라고 적혀 있었다.','✕','don’t water them every day'),ox('토마토는 모두 잘 자랐다.','✕','Some plants didn’t grow well'),ox('우리는 7월에 토마토 쉰 개를 땄다.','○','we picked fifty tomatoes in July'),ox('우리는 우리 텃밭을 자랑스러워했다.','○','we were proud of our garden'),
  mc('We gave them too much water. 에서 them은?','the tomato plants',['the students','the leaves','the sticks'],'우리가 심은 토마토','가리키는 말 찾기'),
  mc('We felt hopeless, and no one smiled. 에서 We는?','the writer’s class',['the science teachers','the tomato plants','Jun’s family'],'글쓴이네 반 학생들','가리키는 말 찾기'),
  mc('It said, “Don’t give up.” 에서 It은?','the note',['the door','the wind','the plant'],'문에 붙어 있던 쪽지','가리키는 말 찾기'),
  mc('We followed his advice. 에서 his는?','Mr. Han’s',['Jun’s','Jun’s father’s','the principal’s'],'쪽지를 쓴 한 선생님의','가리키는 말 찾기'),
  mc('They were not big, but they tasted great. 에서 They는?','the tomatoes',['the leaves','the sticks','the teachers'],'우리가 딴 토마토','가리키는 말 찾기')],
 pwrite:()=>[
  ty('When did the class pick fifty tomatoes?',['In July.','July.','They picked fifty tomatoes in July.','They picked them in July.','The class picked fifty tomatoes in July.','The class picked them in July.','It picked fifty tomatoes in July.','It picked them in July.','In July, they picked fifty tomatoes.','In July, they picked them.','In July, the class picked fifty tomatoes.','It was in July.','They did it in July.','They did in July.','We picked fifty tomatoes in July.','We picked them in July.','Finally, we picked fifty tomatoes in July.','Finally, they picked fifty tomatoes in July.','They finally picked fifty tomatoes in July.','The class finally picked fifty tomatoes in July.','In July, the class picked them.','In July, we picked fifty tomatoes.','They picked the tomatoes in July.','The class picked the tomatoes in July.'],'when 언제 / did로 물었으니 과거형 picked로 답해요.','질문에 영어로 답하세요'),
  or('나는 그 창문을 깨지 않았다.','I didn’t break the window.',['I','didn’t','break','the window'],'didn’t + 동사원형'),
  ty('Who was the first note from?',['It was from Mr. Han.','The note was from Mr. Han.','The first note was from Mr. Han.','From Mr. Han.','Mr. Han.','Mr. Han was.','Mr. Han, our science teacher.','Mr. Han, their science teacher.','Mr. Han, the science teacher.','From Mr. Han, our science teacher.','From Mr. Han, their science teacher.','From Mr. Han, the science teacher.','It was from Mr. Han, our science teacher.','It was from Mr. Han, the science teacher.','It was from Mr. Han, their science teacher.','The note was from Mr. Han, our science teacher.','The note was from Mr. Han, the science teacher.','The note was from Mr. Han, their science teacher.','The first note was from Mr. Han, the science teacher.','The first note was from Mr. Han, our science teacher.','The first note was from Mr. Han, their science teacher.','It was from the science teacher.','It was from their science teacher.','It was from our science teacher.','The note was from the science teacher.','The note was from their science teacher.','The note was from our science teacher.','From the science teacher.','From their science teacher.','The science teacher.','Their science teacher.'],'was로 물었으니 was로 답해요.','질문에 영어로 답하세요'),
  ty('Open the box. (‘~하지 마라’라는 문장으로 바꾸기)',['Don’t open the box.','Never open the box.'],'Don’t + 동사원형','조건에 맞게 쓰세요')],
 key:()=>[[0,'planted',0,'plant + -ed'],[3,'gave',0,'give의 과거형은 gave'],[5,'felt',0,'feel의 과거형은 felt'],[12,'didn’t grow','did not grow','didn’t + 동사원형'],[14,'were not','weren’t','be동사 과거형 + not'],[8,'Don’t give',['Do not give','Never give'],'Don’t + 동사원형 ~하지 마라'],[9,'Tie',0,'명령문은 동사원형으로 시작해요.'],[17,'Come',0,'명령문은 동사원형으로 시작해요.']].map(([i,a,b,n])=>ty(S[i][0].replace(a,a.split(' ').map(()=>'____').join(' ')),b?[a].concat(b):a,n,S[i][1],a.split(' ').map(x=>x[0]+' _').join('  '))),
 gwrite:()=>[
  ty('I go to the park. (맨 뒤에 yesterday를 넣어 과거의 일로)','I went to the park yesterday.','go의 과거형은 went','조건에 맞게 쓰세요'),
  ty('She finished her homework.',['She didn’t finish her homework.','She did not finish her homework.'],'didn’t 뒤에는 finished가 아니라 finish','‘~하지 않았다’는 문장(부정문)으로 바꾸세요'),
  ty('교실에서 뛰지 마라. (run, in the classroom)',['Don’t run in the classroom.','Never run in the classroom.'],'Don’t + 동사원형','우리말에 맞게 쓰세요'),
  ty('우리는 어젯밤에 매우 피곤했다. (very, tired, last night)',['We were very tired last night.','Last night, we were very tired.'],'주어가 We이고 과거의 일이라서 were','우리말에 맞게 쓰세요')]
};
const CORE='sick,excited,concert,work,present,upset,tournament,fair,win a prize,cheer up,every year,hold,enter,terrible,interested,happen,different,situation,no one,make a mistake,text,last night,tired,waste,agree,quit,finally,worry,finish,without'.split(',');
const core=()=>ALL.filter(w=>CORE.includes(w.en));
const groups=()=>E.lv()!=='lo'?W:W.map(g=>({...g,w:g.w.filter(w=>CORE.includes(w.en))}));
const say3=(w)=>({...mc(w.en,w.ko,shuf(core().filter(x=>far(w,x))).slice(0,2).map(x=>x.ko),w.n,'알맞은 뜻은?'),en:w.en});
const len=e=>e.replace(/[A-Za-z]/g,'_ ').trim();
const wl=w=>more(ty(w.ko,w.en,w.n,'영어로 써요','글자 수  '+len(w.en)),w);
const dl=()=>D.flatMap(d=>d.l).map(x=>[x[1],x[2]]);
const mean=(L,i,k,no=[])=>({...mc(L[i][0],L[i][1],shuf(L.filter((p,j)=>p[1]!==L[i][1]&&!no.includes(j))).slice(0,2).map(p=>p[1]),'',k),en:L[i][0]});
const noh=q=>({...q,h:''});
Object.assign(Qs,{
 lmean:()=>shuf(core()).map((w,i)=>i<15?say3(w):mc(w.ko,w.en,shuf(core().filter(x=>far(w,x))).slice(0,2).map(x=>x.en),w.n,'알맞은 영어는?')),
 ltest:()=>shuf(core()).slice(0,15).map(say3),
 ldmean:()=>[0,2,3,4,8,9,11,13].map(i=>mean(dl(),i,'무슨 뜻일까요?')),
 ldcheck:()=>[
  mc('“You look upset, Noah.”\n노아는 어때 보이나요?','속상해 보인다',['신이 나 보인다','졸려 보인다'],'upset 속상한','대화 「아픈 강아지 코코」'),
  mc('“She didn’t eat breakfast.”\n코코가 하지 않은 것은?','아침 먹기',['산책하기','잠자기'],'breakfast 아침 식사','대화 「아픈 강아지 코코」'),
  mc('“Take her to an animal doctor today.”\n하린이는 코코를 누구에게 데려가라고 하나요?','수의사 선생님',['담임 선생님','노아의 할머니'],'animal doctor 수의사','대화 「아픈 강아지 코코」'),
  mc('“My robot won a prize at the school fair!”\n지우에게 어떤 일이 있었나요?','로봇이 상을 탔다',['새 로봇을 샀다','로봇을 잃어버렸다'],'win a prize 상을 타다 (win – won)','대화 「지우의 로봇」'),
  mc('“It can draw pictures.”\n로봇은 무엇을 할 수 있나요?','그림 그리기',['노래하기','요리하기'],'draw pictures 그림을 그리다','대화 「지우의 로봇」'),
  mc('“I made a mistake, so I didn’t win.”\n벤은 왜 우승하지 못했나요?','실수를 해서',['늦게 도착해서','몸이 아파서'],'make a mistake 실수하다 (make – made)','대화 「지우의 로봇」')],
 ldtest:()=>[5,7,12,15].map(i=>mean(dl(),i,'무슨 뜻일까요?',[0,1,3,11,13,14])).concat([
  mc('강아지가 아픈 사람은?','노아',['하린','벤'],'My dog Coco is sick.','누구일까요?'),
  mc('말하기 대회에 나간 사람은?','벤',['지우','노아'],'How was your speech contest? 하고 지우가 벤에게 물었어요.','누구일까요?'),
  mc('코코가 하루 종일 하는 것은?','잠자기',['밥 먹기','뛰어놀기'],'She sleeps all day','내용 알기'),
  mc('지우의 로봇은 처음에 어땠나요?','작동하지 않았다',['아주 잘 작동했다','너무 빨리 움직였다'],'It didn’t work at first','내용 알기')]),
 lflow:()=>[
  mc('우리 반은 토마토를 어디에 심었나요?','학교 옥상',['교실 창가','운동장 옆'],'on the school roof','글의 흐름'),
  mc('토마토 잎은 왜 노랗게 변했나요?','물을 너무 많이 주어서',['물을 전혀 주지 않아서','날씨가 너무 추워서'],'We gave them too much water','글의 흐름'),
  mc('우리가 문에서 발견한 쪽지를 쓴 사람은 누구인가요?','과학 선생님',['준','교장 선생님'],'The note was from Mr. Han, our science teacher.','글의 흐름'),
  mc('쪽지를 읽은 뒤 우리 반은 어떻게 했나요?','조언대로 열심히 일했다',['텃밭 일을 그만두었다','다른 꽃을 새로 심었다'],'We followed his advice and worked hard','글의 흐름'),
  mc('7월에 어떤 일이 있었나요?','토마토 쉰 개를 땄다',['대회에서 상을 탔다','토마토가 모두 부러졌다'],'we picked fifty tomatoes in July','글의 흐름')],
 lsent:()=>[0,2,3,4,7,11,13,14].map(i=>mean(S,i,'무슨 뜻일까요?')),
 lcheck:()=>Qs.check().slice(0,8),
 lphr:()=>[['We were excited.','우리는 신이 났었다.',['우리는 신이 날 것이다.','우리는 신이 나지 않았다.'],'were ~했다, ~이었다 (과거)'],['They were not big.','그것들은 크지 않았다.',['그것들은 컸다.','그것들은 컸니?'],'were not ~하지 않았다'],['We planted tomatoes.','우리는 토마토를 심었다.',['우리는 토마토를 심을 것이다.','우리는 토마토를 심지 않았다.'],'-ed가 붙어서 ‘~했다’예요.'],['We didn’t quit.','우리는 그만두지 않았다.',['우리는 그만두었다.','우리는 그만두었니?'],'didn’t ~하지 않았다'],['Did you see the note?','너는 그 쪽지를 봤니?',['너는 그 쪽지를 봤다.','너는 그 쪽지를 보지 않았다.'],'Did가 맨 앞에 오면 ‘~했니?’ 하고 묻는 문장이에요.'],['Don’t give up.','포기하지 마.',['포기해.','포기하지 않았어.'],'Don’t로 시작하면 ‘~하지 마’예요.'],['Come in.','들어와.',['들어오지 마.','들어왔어.'],'동사로 바로 시작하면 ‘~해’ 하고 시키는 말이에요.'],['Let’s stop here.','여기서 그만하자.',['여기서 그만하지 마.','여기서 그만했어.'],'Let’s ~하자']].map(([q,a,w,n])=>mc(q,a,w,n,'무슨 뜻일까요?')),
 lorder:()=>[['나는 신이 났었다.',['I','was','excited.'],'I 뒤의 과거형은 was'],['그들은 피곤하지 않았다.',['They','were','not','tired.'],'be동사 과거형 + not'],['나는 그 쪽지를 봤다.',['I','saw','the note.'],'누가 + 했다 + 무엇을 / see – saw'],['그는 그만두지 않았다.',['He','didn’t','quit.'],'didn’t 뒤에는 동사의 원래 모양'],['그녀는 상을 탔니?',['Did','she','win','a prize?'],'Did + 누가 + 동사의 원래 모양 ~?'],['그 문을 열지 마라.',['Don’t','open','the door.'],'Don’t + 동사의 원래 모양']].map(([q,t,n])=>or(q,t.join(' '),t,n)),
 lright:()=>[
  mc('그 잎들은 노란색이었다.\nThe leaves ____ yellow.','were',['was'],'The leaves는 they로 바꿀 수 있어서 were예요.','알맞은 말은?'),
  mc('그 쪽지는 선생님이 쓰신 것이었다.\nThe note ____ from the teacher.','was',['were'],'The note는 it으로 바꿀 수 있어서 was예요.','알맞은 말은?'),
  mc('우리는 지난 4월에 토마토를 심었다.\nWe ____ tomatoes last April.','planted',['plant'],'지난 일이라서 -ed를 붙여요.','알맞은 말은?'),
  mc('우리는 큰 실수를 했다.\nWe ____ a big mistake.','made',['maked'],'make는 -ed를 붙이지 않고 made로 바뀌어요.','알맞은 말은?'),
  mc('그는 잘 자지 못했다.\nHe ____ sleep well.','didn’t',['wasn’t'],'sleep 같은 일반동사 앞에는 didn’t를 써요.','알맞은 말은?'),
  mc('조용히 해라.\n____ quiet.','Be',['Are'],'시키는 말은 동사의 원래 모양으로 시작해요. be동사는 Be예요.','알맞은 말은?')],
 hform:()=>[['hope 희망 → 희망이 없는','hopeless'],['happy 행복한 → 불행한','unhappy'],['final 마지막의 → 마침내','finally'],['dance 춤추다 → 춤추는 사람','dancer'],['hold 열다 → 열었다 (과거)','held'],['feel 느끼다 → 느꼈다 (과거)','felt']].map(([q,a])=>ty(q,a,'','형태를 바꿔 써요')),
 hword:()=>shuf(ALL).slice(0,40).map(wl),
 htest:()=>shuf(ALL).slice(0,30).map(wl),
 hfill:()=>Qs.fill().map((q,i)=>{const w=word(q.a);return i<11?more(ty(q.q,q.a,w.n,'우리말 뜻: '+w.ko),w):more(ty(q.q,q.a,w.ko,'영어 풀이에 맞는 낱말을 써요','글자 수  '+len(q.a)),w);}),
 hdfill:()=>Qs.dfill().map(noh),
 hdwrite:()=>[['너 속상해 보여. (look, upset)','You look upset.'],['우리 강아지가 아파. (dog, sick)',['My dog is sick.','My dog’s sick.','Our dog is sick.','Our dog’s sick.']],['내가 어떻게 해야 할까? (what, should)','What should I do?'],['내 로봇이 상을 탔어! (robot, win, a prize)','My robot won a prize!'],['그것은 처음에는 작동하지 않았어. (work, at first)',['It didn’t work at first.','It did not work at first.','At first, it didn’t work.','At first, it did not work.']],['포기하지 마! 내년에 다시 도전해 봐. (give up, try, again)',['Don’t give up! Try again next year.','Don’t give up, and try again next year.','Don’t give up! Next year, try again.','Don’t give up! Try it again next year.','Never give up! Try again next year.','Never give up, and try again next year.','Never give up! Next year, try again.']]].map(([q,a])=>ty(q,a,'','괄호 안의 말을 써서 문장을 완성해요 (모양을 바꿔야 할 수도 있어요)')),
 hpwrite:()=>Qs.pwrite().concat([
  ty('Did the class quit after the first note?',['No, they didn’t.','No, they did not.','No, it didn’t.','No, it did not.','No, we didn’t.','No, we did not.','No, the class didn’t.','No, the class did not.','No, they didn’t quit.','No, they did not quit.','No, it didn’t quit.','No, it did not quit.','No, the class didn’t quit.','No, the class did not quit.','No, we didn’t quit.','No, we did not quit.','They didn’t quit.','They did not quit.','We didn’t quit.','We did not quit.','The class didn’t quit.','The class did not quit.','No.'],'Did로 물으면 did나 didn’t로 답해요.','질문에 영어로 답하세요'),
  ty('How did the tomatoes taste?',['They tasted great.','The tomatoes tasted great.','They tasted great, but they were not big.','They were not big, but they tasted great.','They weren’t big, but they tasted great.','They tasted good.','The tomatoes tasted good.','They tasted very good.','They were great.','They were delicious.','They tasted delicious.','The tomatoes tasted very good.','The tomatoes tasted delicious.','The tomatoes were great.','The tomatoes were delicious.','Very good.','Great.','Good.','Delicious.'],'taste의 과거형은 tasted','질문에 영어로 답하세요'),
  ty('우리는 선생님의 조언을 따랐고 두 달 동안 열심히 일했다. (follow, his advice, and, work, hard)',['We followed his advice and worked hard for two months.','We followed his advice and we worked hard for two months.','We followed his advice and worked hard two months.','We followed his advice, and for two months, we worked hard.'],'followed와 worked 둘 다 과거형으로 써요.','우리말에 맞게 쓰세요'),
  ty('우리는 우리 텃밭이 자랑스러웠다. (proud, our garden)',['We were proud of our garden.','We felt proud of our garden.'],'be proud of ~을 자랑스러워하다','우리말에 맞게 쓰세요')]),
 hkey:()=>Qs.key().map(noh),
 hgram:()=>[
  mc('어법상 틀린 문장은?','My parents was busy last week.',['I saw him in the park.','He put the book on my desk.','We made a mistake.'],'My parents는 they로 바꿀 수 있어서 were를 써야 해요. put은 과거형도 put이에요.','심화'),
  mc('빈칸에 들어갈 말이 나머지와 다른 것은?','____ you at home yesterday?',['____ he call you last night?','____ they win the game?','____ you feel tired?'],'뒤에 일반동사가 없으니 Were예요. 나머지는 모두 Did예요.','심화'),
  mc('He ____ sick yesterday, so he ____ to school.','was – didn’t go',['were – didn’t go','was – didn’t went','were – didn’t went'],'He의 be동사 과거형은 was, didn’t 뒤에는 동사원형이에요.','빈칸에 차례로 알맞은 것은?'),
  mc('A: Did you and Jun enter the contest?\nB: ____','No, we didn’t.',['No, we weren’t.','No, they didn’t.','No, I wasn’t.'],'‘너와 준’을 물었으니 we로, Did로 물었으니 didn’t로 답해요.','알맞은 대답은?'),
  mc('You are kind to your friends.\n명령문으로 바르게 바꾼 것은?','Be kind to your friends.',['Are kind to your friends.','Kind to your friends.','Do kind to your friends.'],'You를 빼고 are를 동사원형 Be로 바꿔요.','심화'),
  mc('명령문이 아닌 것은?','Some students open the windows.',['Please open the windows.','Open the windows, Minho.','Don’t open the windows.'],'주어 Some students가 있는 보통 문장이에요. 명령문은 주어 없이 동사원형이나 Don’t로 시작하고, please나 부르는 이름이 붙기도 해요.','심화')],
 hgwrite:()=>Qs.gwrite().concat([
  ty('They were at the concert.','Were they at the concert?','be동사를 주어 앞으로 보내요.','묻는 문장(의문문)으로 바꾸세요'),
  ty('Mina broke the cup.','Did Mina break the cup?','Did + 주어 + 동사원형 ~? / break – broke','묻는 문장(의문문)으로 바꾸세요'),
  ty('걱정하지 말고 최선을 다해라. (worry, and, do, best)',['Don’t worry, and do your best.','Don’t worry and just do your best.','Never worry, and do your best.'],'Don’t + 동사원형, 그리고 동사원형 do','우리말에 맞게 쓰세요'),
  ty('그들은 대회에 참가했지만 상을 타지 못했다. (enter, the contest, but, win, a prize)',['They entered the contest, but they didn’t win a prize.','They entered the contest, but they did not win a prize.','They entered the contest but didn’t win a prize.','They entered the contest but did not win a prize.','They entered the contest, but they couldn’t win a prize.','They entered the contest, but they could not win a prize.','They entered the contest but couldn’t win a prize.','They entered the contest but could not win a prize.'],'enter → entered / didn’t + 동사원형 win','우리말에 맞게 쓰세요')])
});
const PICK=`# 옥상의 토마토
Last April, our class [planted*/plants] twenty tomato plants on the school roof. We [was/were*] excited, and we watered them every morning. But we [make/made*] a big mistake. We gave them too [much*/many] water, and their leaves turned yellow. One night, a strong wind [breaks/broke*] five plants. We felt [hopeless*/hopelessly], and no one smiled. “Let’s [stop*/stopping] here,” Jun said, and many of us agreed.
# 문에 붙은 쪽지
The next day, we [find/found*] a note on the door. It said, “Don’t [give*/giving] up. Plants need time.” It also said, “[Tie*/Tying] them to sticks, and don’t water them every day.” The note [were/was*] from Mr. Han, our science teacher. We followed his advice and [work/worked*] hard for two months. Some plants didn’t [grew/grow*] well, but we didn’t quit. Finally, we picked fifty tomatoes in July! They were not big, but they tasted [great*/greatly]. [Did*/Were] we do everything well? No, we didn’t, but we were proud [for/of*] our garden. Then we put a new note on the door: “Come in, and try our tomatoes!”`;
const BLANK=`# 옥상의 토마토
Last April, our [class] planted twenty tomato plants on the school [roof]. We were [excited], and we watered them every [morning]. But we made a big [mistake]. We gave them too much water, and their [leaves] turned [yellow]. One night, a strong [wind] broke five plants. We felt [hopeless], and no one [smiled]. “Let’s [stop] here,” Jun said, and many of us agreed.
# 문에 붙은 쪽지
The next day, we found a note on the door. It said, “Don’t give up. Plants need [time].” It also said, “Tie them to [sticks], and don’t water them every day.” The note was from Mr. Han, our [science] [teacher]. We followed his [advice] and worked hard for two [months]. Some plants didn’t grow well, but we didn’t quit. [Finally], we picked fifty tomatoes in [July]! They were not big, but they tasted great. Did we do everything well? No, we didn’t, but we were [proud] of our [garden]. Then we put a new note on the door: “Come in, and try our tomatoes!”`;
const HBLANK=['class] [planted] twenty|class] planted twenty','we [watered] them|we watered them','[broke] five|broke five','us [agreed].|us agreed.','we [found] a|we found a','“[Tie] them|“Tie them','We [followed] his|We followed his','didn’t [grow] well|didn’t grow well','didn’t [quit].|didn’t quit.','we [picked] fifty|we picked fifty'].reduce((t,x)=>{const [a,b]=x.split('|');return t.replace(b,a);},BLANK);
const FIX=`# 지문 1 · 지난 4월에 있었던 일(과거)이에요 · 어법상 틀린 곳 다섯 군데
Last April, our class planted twenty tomato plants on the school roof. We [was=were=주어 We] excited, and we [water=watered=지난 4월의 일이라서 과거형] them every morning. But we made a big mistake. We gave them too [many=much=water는 셀 수 없는 말] water, and their leaves turned yellow. One night, a strong wind [breaks=broke=지난 일이라서 과거형] five plants. We felt [hopelessly=hopeless=feel 뒤에는 형용사], and no one smiled. “Let’s stop here,” Jun said, and many of us agreed.
# 지문 2 · 어법상 틀린 곳 세 군데와 내용이 맞지 않는 낱말 두 개
The next day, we found a note on the door. It said, “[Doesn’t=Don’t/Do not/Never=‘~하지 마라’는 Don’t로 시작한다] give up. Plants need time.” It also said, “Tie them to sticks, and don’t water them every day.” The note was from Mr. Han, our [music=science=과학 선생님] teacher. We followed his advice and worked hard for two months. Some plants didn’t [grew=grow=didn’t 뒤에는 동사원형] well, but we didn’t quit. Finally, we picked fifty tomatoes in [March=July=4월에 심고 두 달 넘게 지난 7월]! They were not big, but they tasted great. [Were=Did=일반동사 do가 있는 과거 의문문] we do everything well? No, we didn’t, but we were proud of our garden. Then we put a new note on the door: “Come in, and try our tomatoes!”`;

/* ===== 단계 ===== */
const MID=[
{t:'어휘',d:'워크북 2~7쪽 · 56개',s:[
 ['단어 보기','발음을 듣고 뜻을 가려 봐요','2~4쪽',()=>vList()],
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~4쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','5쪽',()=>pairs(SYN)],
 ['뜻 보고 쓰기','첫 글자를 보고 영어로 써요 · 21문제','6~7쪽',()=>quiz('write')],
 ['문장·영어 풀이','문장과 영영풀이에 맞는 낱말을 골라요 · 19문제','3~7쪽',()=>quiz('fill')],
 ['어휘 시험','80점이면 통과 · 20문제','전체',()=>quiz('vtest',80)]]},
{t:'대화문',d:'새로 쓴 대화 2개',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['핵심 표현','무슨 일인지 묻고, 위로하고 축하하는 말 · 4문제','새로 씀',()=>quiz('dexp')],
 ['대화 빈칸','들은 말을 써요 · 8문제','새로 씀',()=>quiz('dfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화문 시험','80점이면 통과 · 10문제','새로 씀',()=>quiz('dtest',80)]]},
{t:'본문',d:'A Note on the Roof · 새로 쓴 지문',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['끊어 읽고 해석하기','빗금대로 끊어 읽고 우리말을 맞춰요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 4문제','새로 씀',()=>quiz('pwrite')],
 ['지문 빈칸 완성','첫 글자를 보고 21곳을 채워요','새로 씀',()=>blank()]]},
{t:'문법',d:'과거시제 · 명령문 · 워크북 17~19쪽',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','9·11·13·15·18쪽',()=>gram()],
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
{t:'본문',d:'A Note on the Roof · 내용 파악 위주',s:[
 ['듣고 읽기','문장마다 해석을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','누가 무엇을 왜 했는지 · 5문제','새로 씀',()=>quiz('lflow')],
 ['끊어 읽고 해석하기','우리말 조각을 순서대로 눌러요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['문장 뜻 고르기','셋 가운데 알맞은 뜻을 골라요 · 8문제','새로 씀',()=>quiz('lsent')],
 ['내용 확인','○✕로 답해요 · 8문제','새로 씀',()=>quiz('lcheck')]]},
{t:'문법',d:'쓰지 않고 고르고 순서 맞추기',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','9·11·13·15·18쪽',()=>gram()],
 ['무슨 뜻일까','‘~했다, ~하지 않았다, ~해라’를 가려요 · 8문제','새로 씀',()=>quiz('lphr')],
 ['순서 맞추기','낱말 조각을 눌러 문장을 만들어요 · 6문제','새로 씀',()=>quiz('lorder')],
 ['맞는 말 고르기','둘 가운데 하나를 골라요 · 6문제','새로 씀',()=>quiz('lright')]]}];
/* 상: 첫 글자 힌트 없이, 문장 쓰기와 심화 문제를 더함 */
const HI=[
{t:'어휘',d:'56개 전부 · 첫 글자 힌트 없음',s:[
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~4쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','5쪽',()=>pairs(SYN)],
 ['형태 바꾸기','반대말·사람을 나타내는 말·과거형 등으로 바꿔 써요 · 6문제','5쪽',()=>quiz('hform')],
 ['뜻 보고 쓰기','글자 수만 보고 써요 · 40문제','2~7쪽',()=>quiz('hword')],
 ['문장·영어 풀이 쓰기','보기 없이 직접 써요 · 19문제','3~7쪽',()=>quiz('hfill')],
 ['어휘 시험','쓰기 30문제 · 90점이면 통과','전체',()=>quiz('htest',90)]]},
{t:'대화문',d:'대화 2개 · 문장 쓰기까지',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['대화 빈칸','힌트 없이 써요 · 8문제','새로 씀',()=>quiz('hdfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화 영작','우리말을 보고 문장을 써요 · 6문제','새로 씀',()=>quiz('hdwrite')],
 ['대화문 시험','10문제 · 90점이면 통과','새로 씀',()=>quiz('dtest',90)]]},
{t:'본문',d:'A Note on the Roof · 서술형 강화',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 8문제','새로 씀',()=>quiz('hpwrite')],
 ['지문 빈칸 완성','힌트 없이 31곳을 채워요','새로 씀',()=>blank(true)]]},
{t:'문법',d:'과거시제 · 명령문 · 심화',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','9·11·13·15·18쪽',()=>gram()],
 ['지문 속 핵심문법','힌트 없이 완성해요 · 8문제','새로 씀',()=>quiz('hkey')],
 ['어법 고르기','지문을 읽으며 16곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['심화 문제','시험에 나오는 어려운 유형 · 6문제','새로 씀',()=>quiz('hgram')],
 ['문법 서술형','문장 바꾸기와 영작 · 8문제','새로 씀',()=>quiz('hgwrite')]]}];
const LV={lo:{n:'🌱 하 · 기초',st:LO,m:'단어 30개 · 영어 쓰기 없음 · 통과 70점'},mid:{n:'🌿 중 · 기본',st:MID,m:'단어 56개 · 첫 글자 힌트를 보고 쓰기 · 통과 80점'},hi:{n:'🌳 상 · 심화',st:HI,m:'단어 56개 · 힌트 줄이고 문장 쓰기 추가 · 통과 90점'}};
const total=l=>LV[l].st.flatMap(x=>x.s).reduce((n,y)=>{const f=y[3].toString(),m=f.match(/quiz\('(\w+)'/);return n+(m?Qs[m[1]]().length:/blank\(true/.test(f)?31:/blank/.test(f)?21:/pick/.test(f)?16:/fix/.test(f)?10:/pairs\(\[/.test(f)?15:/pairs/.test(f)?10:0);},0);
const SYN=[['뜻이 같은 말',[['sick','ill'],['present','gift'],['finally','in the end'],['What’s wrong?','What’s the matter?'],['one more time','once more']]],['뜻이 반대인 말',[['different','same'],['win','lose'],['without','with'],['agree','disagree'],['quit','start']]]];
const GRAM=`<div class="card"><b>핵심문법 ① 과거시제</b><div class="gr"><b>~했다, ~이었다 (지난 일)</b><br>be동사: am, is → was &nbsp; · &nbsp; are → were<br>일반동사: 동사 + -(e)d 또는 불규칙</div><p><b>The note was from Mr. Han.</b> 그 쪽지는 한 선생님이 쓰신 것이었다.<br><b>We watered them every morning.</b> 우리는 아침마다 그것들에 물을 주었다.</p><p>I와 he, she, it으로 바꿀 수 있는 주어는 was, you와 we, they로 바꿀 수 있는 주어는 were예요. (the note → it, the leaves → they)</p><p>· 대부분 -ed: planted, picked &nbsp; · e로 끝나면 -d: agreed, smiled<br>· 자음 + y로 끝나면 y를 i로 바꾸고 -ed: study → studied<br>· 불규칙: make – made, give – gave, feel – felt, find – found, break – broke, see – saw, go – went, do – did, win – won<br>· 모양이 같은 것: put – put, quit – quit</p><p>· 부정문: was / were + not, didn’t + 동사원형(동사의 원래 모양)<br><b>They were not big.</b> &nbsp; <b>We didn’t quit.</b><br>Some plants didn’t grow well. ○ &nbsp; Some plants didn’t grew well. ✕</p><p>· 의문문: Was / Were + 주어 ~? &nbsp; Did + 주어 + 동사원형 ~?<br><b>Did we do everything well?</b> – Yes, we did. / No, we didn’t.<br>· you and Jun(너와 준)으로 물으면 we로 답해요.</p></div>
 <div class="card"><b>핵심문법 ② 명령문</b><div class="gr"><b>동사원형 ~. &nbsp; ~해라, ~하세요</b><br><b>Don’t + 동사원형 ~. &nbsp; ~하지 마라</b><br>듣는 사람(You)에게 하는 말이라서 주어를 쓰지 않아요.</div><p><b>Tie them to sticks.</b> 그것들을 막대에 묶으세요.<br><b>Don’t give up.</b> 포기하지 마세요.</p><p>· be동사는 Be로 시작해요. &nbsp; You are quiet. → <b>Be quiet.</b> 조용히 해라.<br>· 부정 명령문은 누구에게 말하든 Don’t로 시작해요. Doesn’t나 Didn’t는 쓰지 않아요. (Don’t 대신 Never를 쓰면 ‘절대 ~하지 마라’라는 뜻이에요.)<br>· please나 부르는 이름을 붙이기도 해요. &nbsp; <b>Please sit down. / Sit down, Jun.</b></p><p>함께 하자고 할 때는 Let’s + 동사원형을 써요.<br><b>Let’s stop here.</b> 여기서 그만하자.</p></div>`;
/* 음원: 단어 w00~, 대화 d0-0~, 본문 s00~ (차례대로) */
const AUDIO={};const no=i=>String(i).padStart(2,'0');
ALL.forEach((w,i)=>AUDIO[w.en]='w'+no(i));D.forEach((d,i)=>d.l.forEach((x,k)=>AUDIO[x[1]]=`d${i}-${k}`));S.forEach((x,i)=>AUDIO[x[0]]='s'+no(i));
return { W, D, S, Qs, PICK, BLANK, HBLANK, FIX, GRAM, SYN, LV, total, groups, AUDIO, audioBase: 'naesin-audio/m1-donga3/' };
} });
