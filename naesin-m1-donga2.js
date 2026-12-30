/* 심쿵에듀 내신대비 단원 자료: 동아(윤정미) 중1 2과
   우리 워크북 「중1 동아 본문학습 2과」의 단어와, 새로 쓴 지문(Sweet Potato Boats for Dad)·대화문·문제예요. 교과서 원문은 넣지 않아요.
   화면은 naesin-study.js 가 그려요. */
'use strict';
window.NS_PACKS = window.NS_PACKS || [];
NS_PACKS.push({ id: 'donga-m1-2', book: '동아(윤정미)', grade: '중1', lesson: '2과', title: '횟수 묻고 권하기 · 건강한 간식', passage: 'Sweet Potato Boats for Dad · 아빠를 위한 고구마 보트',
  book_parts: { 어휘: [3, 4, 5, 7], 대화문: [2, 6], 문법: [15, 16, 17], 본문: [8, 9, 10, 11, 12, 13, 14, 18] }, make(E) {
const { shuf, mc, ox, ty, or, wr, vList, memo, pairs, quiz, talk, read, blank, gram, pick, fix } = E;
const W = [
['대화문 어휘',2,`how often|얼마나 자주|How often do you ~? 얼마나 자주 ~하니?
once a week|일주일에 한 번|once 한 번
twice a week|일주일에 두 번|= two times a week
three times a week|일주일에 세 번|세 번부터는 숫자 + times
every day|매일|everyday 매일의, 일상의 (형용사)
busy|바쁜|↔ free 한가한
Why don’t you ~?|~하는 게 어때?|뒤에 동사원형을 쓴다
awesome|아주 멋진|= great
work out|운동하다|= exercise
soda|탄산음료|drink soda 탄산음료를 마시다
be bad for|~에 나쁘다|↔ be good for ~에 좋다
health|건강|healthy 건강한 (형용사)
instead|대신에|주로 문장 끝에 쓴다
take a lesson|수업을 받다|take swimming lessons 수영 수업을 받다
beginner|초보자|begin 시작하다
only|오직, ~만|only once 딱 한 번
tip|조언, 비결|복수형 tips
breakfast|아침 식사|eat breakfast 아침을 먹다
at least|적어도, 최소한|↔ at most 많아야
get enough sleep|충분히 자다|enough 충분한`],
['본문 어휘 ①',3,`welcome to|~에 오신 것을 환영합니다|to 뒤에 장소나 프로그램 이름을 쓴다
teen|십 대, 십 대의|= teenager
kitchen|주방, 부엌|chicken 닭고기와 구별
chef|(식당의) 전문 요리사, 주방장|= cook
on the show|프로그램에 (나온)|show 쇼, 프로그램
healthy|건강한, 건강에 좋은|health 건강 (명사)
snack|간식|복수형 snacks
tell A about B|A에게 B에 대해 말하다|tell me about it 나에게 그것에 대해 말하다
anyone|누구나, 누구라도|단수로 취급한다
need|필요하다|need some milk 우유가 조금 필요하다
cherry tomato|방울토마토|복수형 cherry tomatoes
basil|바질 (허브의 한 종류)|basil leaves 바질 잎
leaf|잎|복수형 leaves
skewer|꼬치, 꼬챙이|put A on a skewer A를 꼬치에 끼우다
become|~이 되다|become a singer 가수가 되다
be low in|~이 적다, 낮다|↔ be high in ~이 많다
calorie|열량, 칼로리|복수형 calories
light|가벼운|↔ heavy 무거운 / ‘빛’이라는 뜻도 있다`],
['본문 어휘 ②',4,`bake|(오븐에) 굽다|bake → baking (e를 빼고 -ing)
tofu|두부|tofu soup 두부 국
chip|(얇게 썰어 만든) 과자|potato chips 감자칩
unlike|~와 달리|↔ like ~처럼
fry|튀기다|fried chicken 튀긴 닭, 치킨
not A but B|A가 아니라 B|A와 B는 같은 꼴로 쓴다
use|사용하다|useful 유용한
flour|밀가루|같은 소리 flower 꽃
either|(부정문에서) ~도, 또한|긍정문에서는 too
honey|꿀|with honey 꿀과 함께
garlic|마늘|garlic bread 마늘빵
powder|가루|baking powder 베이킹파우더
taste|~한 맛이 나다|taste + 형용사: taste good
right now|바로 지금|현재진행형과 자주 쓴다
thick|걸쭉한, 두꺼운|↔ thin 묽은, 얇은
bowl|(우묵한) 그릇|a bowl of rice 밥 한 그릇
add|더하다, 추가하다|add A to B A를 B에 넣다
nut|견과류|복수형 nuts
all over the world|전 세계에서|= around the world
enjoy|즐기다|enjoy the game 경기를 즐기다`]
].map(([t,p,s])=>({t,p,w:s.split('\n').map(l=>{const [en,ko,n]=l.split('|');return {en,ko,n};})}));
const ALL = W.flatMap(g=>g.w);

const D = [
{t:'레오의 운동 이야기',f:'얼마나 자주 하는지 묻고 답하기 · 권하기',l:[
 ['Hana','You look great, Leo! Do you work out?','너 아주 좋아 보인다, 레오! 운동하니?'],
 ['Leo','Yes, I do. I go to the climbing gym after school.','응, 해. 방과 후에 클라이밍장에 가.'],
 ['Hana','Awesome! How often do you go there?','정말 멋지다! 거기에 얼마나 자주 가?'],
 ['Leo','Twice a week. I’m a beginner, so I take a lesson, too.','일주일에 두 번. 나는 초보자라서 수업도 받아.'],
 ['Hana','Is it hard?','어려워?'],
 ['Leo','A little, but it’s fun. How often do you exercise?','조금. 하지만 재미있어. 너는 얼마나 자주 운동해?'],
 ['Hana','Only once a week. I’m always busy with homework.','일주일에 딱 한 번. 나는 숙제 때문에 늘 바빠.'],
 ['Leo','Why don’t you walk to school? You can exercise every day!','학교에 걸어가는 게 어때? 매일 운동할 수 있어!']]},
{t:'건강한 하루를 위한 조언',f:'건강에 대해 조언하기 · 조언 받아들이기',l:[
 ['Jake','I’m so tired, Minseo. I can’t wake up in the morning.','나 너무 피곤해, 민서야. 아침에 일어날 수가 없어.'],
 ['Minseo','Do you get enough sleep?','잠은 충분히 자?'],
 ['Jake','No, I don’t. I sleep only five hours a day.','아니. 하루에 다섯 시간만 자.'],
 ['Minseo','That’s bad for your health. You need at least eight hours.','그건 네 건강에 나빠. 적어도 여덟 시간은 필요해.'],
 ['Jake','I know, but I drink soda every night, and I can’t sleep.','알아. 하지만 밤마다 탄산음료를 마시고 잠을 못 자.'],
 ['Minseo','Soda? Why don’t you drink warm milk instead?','탄산음료를? 대신 따뜻한 우유를 마시는 게 어때?'],
 ['Jake','That’s a good tip! I’ll try it tonight.','좋은 조언이야! 오늘 밤에 해 볼게.'],
 ['Minseo','And eat breakfast every morning, too!','그리고 아침마다 아침밥도 먹어!']]}];

const S = [
['It is eight o’clock in the evening, but Dad is still working.','저녁 여덟 시이지만 아빠는 아직 일하고 계신다.','시각을 말할 때 주어는 It / is working ‘일하고 있다’ (지금 하고 있는 일)',1],
['He often eats fried chicken late at night, and it is bad for his health.','아빠는 밤늦게 치킨을 자주 드시는데, 그것은 아빠의 건강에 나쁘다.','평소에 자주 하는 일은 현재형 eats / be bad for ~에 나쁘다'],
['So my sister Yujin and I are making a healthy snack for him.','그래서 내 여동생 유진이와 나는 아빠를 위해 건강한 간식을 만들고 있다.','주어를 we로 바꿀 수 있어서 are / make → making (e를 빼고 -ing)',1],
['Its name is Sweet Potato Boat.','그것의 이름은 ‘고구마 보트’이다.','Its 그것의 (It’s = It is와 구별)'],
['Yujin is washing sweet potatoes, and I am reading the recipe.','유진이는 고구마를 씻고 있고, 나는 조리법을 읽고 있다.','Yujin은 she로 바꿀 수 있어서 is, I 뒤에는 am',1],
['It is easy, so even a beginner can follow it.','그것은 쉬워서 초보자도 따라 할 수 있다.','can + 동사원형: can follow (can follows ✕) / even 심지어 ~도',2],
['First, we will bake the sweet potatoes in the oven.','먼저 우리는 고구마를 오븐에 구울 것이다.','will + 동사원형 ~할 것이다',2],
['Then we will add cheese, nuts, and a little honey.','그런 다음 치즈와 견과류, 꿀 조금을 더할 것이다.','A, B, and C 세 가지를 나열 / a little 조금',2],
['Now the kitchen smells sweet, and the cheese is melting.','이제 부엌에서 달콤한 냄새가 나고, 치즈가 녹고 있다.','smell + 형용사 ~한 냄새가 나다 (sweetly ✕) / melt 녹다',1],
['Yujin is putting a basil leaf on each boat.','유진이는 보트마다 바질 잎을 하나씩 올리고 있다.','put → putting (t를 한 번 더 쓰고 -ing) / each + 단수 명사',1],
['“Look! The leaf can be a sail!” she says.','“봐! 이 잎은 돛이 될 수 있어!”라고 유진이가 말한다.','can 뒤에는 is가 아니라 be / sail 돛',2],
['Oh, Dad is coming in, and he is carrying a big box.','아, 아빠가 들어오고 계시고, 큰 상자를 들고 계신다.','come → coming / carry → carrying (y를 그대로 둔다)',1],
['It is fried chicken!','그것은 치킨이다!','It = 상자에 든 것'],
['“Can you try our boats first?” I ask.','“저희 보트를 먼저 드셔 보실래요?”라고 내가 묻는다.','의문문: Can + 주어 + 동사원형 ~? / ‘~해 줄래요?’ 하고 부탁할 때도 쓴다',2],
['Dad eats one and smiles.','아빠는 하나를 드시고 미소 지으신다.','one = a sweet potato boat / eats와 smiles 둘 다 -s'],
['“It tastes awesome! I can eat this every day!”','“맛이 정말 끝내주는구나! 이건 매일 먹을 수 있겠어!”','taste + 형용사 ~한 맛이 나다 / can + 동사원형',2],
['Now we are eating the boats together, and we aren’t opening the chicken box.','이제 우리는 함께 보트를 먹고 있고, 치킨 상자는 열지 않고 있다.','현재진행형 부정문: be동사 + not + -ing',1],
['“Tomorrow, I will cook with you,” Dad says.','“내일은 나도 너희와 함께 요리할게.”라고 아빠가 말씀하신다.','will + 동사원형 / tomorrow 내일',2]];

const word=en=>ALL.find(w=>w.en===en);
/* 다르게 써도 맞는 말 */
const ALSO={'twice a week':['two times a week'],'every day':['each day','daily'],awesome:['amazing'],'work out':['exercise'],soda:['soft drink'],'take a lesson':['take lessons','take a class','take classes','have a lesson','get a lesson','take a course'],'on the show':['in the show'],only:['just'],tip:['advice','tips'],'get enough sleep':['sleep enough'],teen:['teenager'],chef:['cook'],become:['turn into'],anyone:['anybody','everyone','everybody'],skewer:['stick'],chip:['chips','crisp','crisps'],'all over the world':['around the world','all around the world','across the world'],nut:['nuts'],calorie:['calories'],'be bad for':['is bad for'],'be low in':['is low in']};
const more=(q,w)=>ALSO[w.en]?{...q,a:[].concat(q.a,ALSO[w.en])}:q, wk=w=>more(wr(w.ko,w.en),w);
/* 뜻이 비슷한 말끼리는 서로 틀린 보기로 나오지 않게 해요 */
const NEAR=[['health','healthy'],['chip','snack'],['flour','powder']];
const far=(w,x)=>x.ko!==w.ko&&!NEAR.some(p=>p.includes(w.en)&&p.includes(x.en));
/* 문장의 앞·가운데·뒤를 이어 인정답을 만들어요 */
const mix=(...p)=>p.reduce((r,x)=>r.flatMap(a=>x.map(b=>(a+' '+b).trim())),['']).map(s=>s+'.');
const Qs = {
 write:()=>'how often|twice a week|busy|awesome|work out|instead|health|take a lesson|breakfast|at least|kitchen|chef|snack|anyone|become|light|bake|flour|thick|right now|enjoy'.split('|').map(e=>{const q=wk(word(e));return e==='become'?{...q,a:[].concat(q.a,'be')}:q;}),
 fill:()=>[['I can’t play today. I have a lot of work, so I am very ____.','busy',['healthy','light','thick']],['We don’t have any rice, so let’s eat noodles ____.','instead',['either','how often','unlike']],['I eat eggs and bread for ____ at seven in the morning.','breakfast',['kitchen','beginner','skewer']],['The oven is in the ____.','kitchen',['breakfast','calorie','health']],['This bag is ____. I can carry it with one finger.','light',['thick','busy','awesome']],
  ['The game is very easy, so ____ can play it.','anyone',['breakfast','flour','health']],['We make bread with milk, eggs, and ____.','flour',['breakfast','kitchen','skewer']],['Small caterpillars ____ beautiful butterflies.','become',['add','bake','fry']],['Minho is very quiet, ____ his noisy brother.','unlike',['either','instead','at least']],['Please ____ some milk to my tea.','add',['bake','become','enjoy']],['I can’t drink this milkshake with a straw. It is too ____.','thick',['busy','healthy','light']]].map(([q,a,w])=>mc(q,a,w,'','빈칸에 알맞은 낱말은?')).concat(
  [['a person who makes food in a restaurant','chef',['beginner','teen','bowl']],['a small amount of food between lunch and dinner','snack',['breakfast','flour','skewer']],['to cook food in hot oil','fry',['bake','add','enjoy']],['a deep, round dish for soup','bowl',['skewer','chip','leaf']],['a flat, green part of a tree','leaf',['powder','chip','honey']],['a person between the ages of thirteen and nineteen','teen',['chef','beginner','snack']],['two times in seven days','twice a week',['once a week','every day','three times a week']],['sweet, yellow food from bees','honey',['garlic','flour','tofu']]].map(([q,a,w])=>mc(q,a,w,word(a).ko,'영어 풀이에 맞는 낱말은?'))),
 vtest:()=>{const L=shuf(ALL).slice(0,20);return L.map((w,i)=>i%2?wk(w):mc(w.en,w.ko,shuf(ALL.filter(x=>far(w,x))).slice(0,3).map(x=>x.ko),w.n,'알맞은 뜻은?'));},
 dexp:()=>[
  mc('친구에게 운동을 얼마나 자주 하는지 물을 때','How often do you exercise?',['Where do you exercise?','Why do you exercise?','Who do you exercise with?'],'how often 얼마나 자주','알맞은 말은?'),
  mc('일주일에 두 번 한다고 대답할 때','Twice a week.',['In two weeks.','For two weeks.','At two o’clock.'],'twice 두 번 / a week 일주일에','알맞은 말은?'),
  mc('탄산음료를 마시는 친구에게 대신 우유를 마시라고 권할 때','Why don’t you drink milk instead?',['Why do you drink milk?','You don’t drink milk.','Do you like milk?'],'Why don’t you + 동사원형 ~? ~하는 게 어때?','알맞은 말은?'),
  mc('친구의 조언이 마음에 들 때','That’s a good tip!',['That’s not mine.','That’s my sister.','That’s your bag.'],'tip 조언, 비결','알맞은 말은?')],
 dfill:()=>[
  ty('Awesome! How ____ do you go there?','often','How often ~? 얼마나 자주 ~?','정말 멋지다! 거기에 얼마나 자주 가?','o _'),
  ty('____ a week. I’m a beginner, so I take a lesson, too.',['Twice','Two times'],'twice 두 번','일주일에 두 번. 나는 초보자라서 수업도 받아.','T _'),
  ty('Only ____ a week. I’m always busy with homework.',['once','one time'],'once 한 번','일주일에 딱 한 번. 나는 숙제 때문에 늘 바빠.','o _'),
  ty('____ don’t you walk to school?','Why','Why don’t you + 동사원형 ~? ~하는 게 어때?','학교에 걸어가는 게 어때?','W _'),
  ty('Do you get ____ sleep?','enough','enough 충분한','잠은 충분히 자?','e _'),
  ty('That’s bad for your ____.','health','be bad for ~에 나쁘다','그건 네 건강에 나빠.','h _'),
  ty('You need at ____ eight hours.','least','at least 적어도','적어도 여덟 시간은 필요해.','l _'),
  ty('That’s a good ____! I’ll try it tonight.','tip','tip 조언, 비결','좋은 조언이야! 오늘 밤에 해 볼게.','t _')],
 dorder:()=>D.map(d=>({k:'or',col:1,q:d.t,sub:'대화가 자연스럽게 이어지도록 순서대로 눌러요',a:d.l.map(x=>x[0]+': '+x[1]).join('\n'),t:d.l.map(x=>x[0]+': '+x[1]),n:''})),
 dtest:()=>[
  mc('A: Do you play soccer every day?\nB: ____','No. Only three times a week.',['No. It’s three o’clock.','Yes. I have three balls.','Yes. He is my friend.'],'three times a week 일주일에 세 번','알맞은 대답은?'),
  mc('A: I’m always tired in the morning.\nB: ____','Why don’t you go to bed early?',['It’s on the desk.','Yes, you can.','He is a beginner.'],'피곤하다는 친구에게 권하는 말이에요.','알맞은 대답은?'),
  mc('A: Why don’t you take a swimming lesson?\nB: ____','That’s a good idea.',['It’s Monday.','In the kitchen.','Yes, she is.'],'권하는 말을 받아들이는 대답이에요.','알맞은 대답은?'),
  mc('A: ____\nB: Once a week. I go there on Sundays.','How often do you go to the library?',['Where is the library?','What do you read there?','Who do you go there with?'],'일주일에 한 번이라고 횟수를 답했어요.','알맞은 말은?'),
  mc('레오가 방과 후에 가는 곳은?','클라이밍장',['수영장','도서관','농구장'],'I go to the climbing gym after school.','대화 「레오의 운동 이야기」'),
  mc('하나는 얼마나 자주 운동하나요?','일주일에 한 번',['일주일에 두 번','일주일에 세 번','매일'],'Only once a week.','대화 「레오의 운동 이야기」'),
  mc('제이크가 하루에 자는 시간은?','다섯 시간',['세 시간','일곱 시간','여덟 시간'],'I sleep only five hours a day.','대화 「건강한 하루를 위한 조언」'),
  mc('민서가 탄산음료 대신 마시라고 권한 것은?','따뜻한 우유',['시원한 물','녹차','오렌지 주스'],'warm milk 따뜻한 우유','대화 「건강한 하루를 위한 조언」'),
  mc('하나가 늘 바쁜 까닭은?','숙제 때문에',['동아리 때문에','집안일 때문에','수영 수업 때문에'],'I’m always busy with homework.','대화 「레오의 운동 이야기」'),
  mc('Candy is bad ____ your teeth.','for',['at','in','with'],'be bad for ~에 나쁘다','알맞은 말은?')],
 flow:()=>[
  mc('두 사람은 왜 건강한 간식을 만들고 있나요?','아빠의 건강을 생각해서',['아빠의 생신이라서','학교 숙제라서','요리 대회에 나가려고'],'it is bad for his health. So ~','글의 흐름 ①'),
  mc('두 사람이 오븐에 구울 것은?','고구마',['감자','두부','닭고기'],'sweet potatoes 고구마','글의 흐름 ②'),
  mc('아빠가 들고 오신 상자에 든 것은?','치킨',['피자','케이크','바질 잎'],'아빠가 들고 오신 큰 상자를 떠올려 보세요.','글의 흐름 ③'),
  mc('She is putting basil on the boats.','Yujin',['Dad','the writer','a chef'],'보트마다 바질 잎을 올리는 유진이','누구에 대한 설명일까요?'),
  mc('It is a sail for the boat.','the basil leaf',['the cheese','the big box','the oven'],'The leaf can be a sail!','무엇에 대한 설명일까요?'),
  ty('Dad often eats fried ____ at night.','chicken','fried chicken 치킨','한 문단으로 요약하기','c _'),
  ty('His children are making a healthy ____ for him.','snack','snack 간식','한 문단으로 요약하기','s _'),
  ty('They ____ the sweet potatoes in the oven.','bake','bake (오븐에) 굽다','한 문단으로 요약하기','b _'),
  ty('Dad ____ the boats, and he will cook with them tomorrow.',['likes','loves'],'지문에서는 하나를 먹고 미소 지으셨어요.','한 문단으로 요약하기','l _')],
 chunk:()=>[['He often eats fried chicken / late at night, / and it is bad / for his health.','아빠는 치킨을 자주 드신다/밤늦게/그리고 그것은 나쁘다/아빠의 건강에'],['So my sister Yujin and I / are making a healthy snack / for him.','그래서 내 여동생 유진이와 나는/건강한 간식을 만들고 있다/아빠를 위해'],['It is easy, / so even a beginner / can follow it.','그것은 쉽다/그래서 초보자도/그것을 따라 할 수 있다'],['First, / we will bake the sweet potatoes / in the oven.','먼저/우리는 고구마를 구울 것이다/오븐에'],['Yujin is putting / a basil leaf / on each boat.','유진이는 올리고 있다/바질 잎 하나를/보트마다'],['Now we are eating the boats together, / and we aren’t opening / the chicken box.','이제 우리는 함께 보트를 먹고 있다/그리고 우리는 열지 않고 있다/치킨 상자를']].map(([q,a])=>({k:'or',q,a:a.split('/').join(' '),t:a.split('/'),n:a.split('/').join(' / '),sub:'영어 순서대로 우리말을 눌러요'})),
 check:()=>[ox('저녁 여덟 시에 아빠는 집에서 쉬고 계신다.','✕','Dad is still working'),ox('밤늦게 먹는 치킨은 아빠의 건강에 좋지 않다.','○','it is bad for his health'),ox('이 간식은 초보자가 만들기에 너무 어렵다.','✕','even a beginner can follow it'),ox('간식에는 꿀이 조금 들어간다.','○','a little honey'),ox('보트마다 바질 잎이 하나씩 올라간다.','○','a basil leaf on each boat'),ox('바질 잎은 보트의 돛이 될 수 있다.','○','The leaf can be a sail!'),ox('아빠는 간식을 드시고 얼굴을 찡그리신다.','✕','Dad eats one and smiles.'),ox('마지막에 가족은 치킨 상자를 열고 있다.','✕','we aren’t opening the chicken box'),
  mc('So my sister Yujin and I are making a healthy snack for him. 에서 him은?','Dad',['Yujin','the writer','a beginner'],'아빠','가리키는 말 찾기'),
  mc('It is easy, so even a beginner can follow it. 에서 It은?','the recipe',['the oven','the box','the evening'],'글쓴이가 읽고 있는 조리법','가리키는 말 찾기'),
  mc('“Look! The leaf can be a sail!” she says. 에서 she는?','Yujin',['Mom','Dad','the writer'],'유진이','가리키는 말 찾기'),
  mc('Oh, Dad is coming in, and he is carrying a big box. 에서 he는?','Dad',['Yujin','the writer','a chef'],'아빠','가리키는 말 찾기'),
  mc('Dad eats one and smiles. 에서 one은?','a sweet potato boat',['a chicken box','a basil leaf','a nut'],'고구마 보트 하나','가리키는 말 찾기')],
 pwrite:()=>[
  ty('What are Yujin and the writer making for Dad?',[...mix(['They are','They’re','Yujin and the writer are',''],['making a healthy snack','making sweet potato boats','making a sweet potato boat','making healthy snacks','making Sweet Potato Boat'],['','for Dad','for him','for their dad','for their father']),...mix(['A healthy snack','Healthy snacks','Sweet potato boats','A sweet potato boat','Sweet Potato Boat'],['','for Dad','for him','for their dad','for their father'])],'Yujin and the writer는 They로 바꿔 답해요. are로 물으면 are + -ing로 답해요.','질문에 영어로 답하세요'),
  or('우리 엄마는 통화하고 계신다.','My mom is talking on the phone.',['My mom','is','talking','on the phone'],'be동사 + -ing ~하고 있다'),
  ty('What will Dad do tomorrow?',[...mix(['He will','He’ll','Dad will','Dad’ll','He is going to','He’s going to','Dad is going to',''],['cook'],['','with them','with his children','with his kids','with Yujin and the writer','with the writer and Yujin','together with them'],['','tomorrow']),...mix(['Tomorrow, he will','Tomorrow, he’ll','Tomorrow, Dad will','Tomorrow, he is going to','Tomorrow, he’s going to','Tomorrow, Dad is going to'],['cook'],['','with them','with his children','with his kids','with Yujin and the writer','with the writer and Yujin','together with them'])],'will로 물으면 will + 동사원형으로 답해요.','질문에 영어로 답하세요'),
  ty('I wash the dishes. (지금 하고 있는 일로 바꾸어 다시 쓰기)',[...mix(['I am washing the dishes','I’m washing the dishes'],['','now','right now']),...mix(['Now, I am','Now, I’m','Right now, I am','Right now, I’m','I am now','I’m now'],['washing the dishes'])],'am + washing','조건에 맞게 쓰세요')],
 key:()=>[[2,'are making',0,'주어를 we로 바꿀 수 있어서 are / make → making'],[4,'is washing',0,'Yujin은 she로 바꿀 수 있어서 is'],[8,'is melting',0,'the cheese는 it으로 바꿀 수 있어서 is'],[11,'is coming',0,'come → coming (e를 빼고 -ing)'],[5,'can follow',0,'can + 동사원형 ~할 수 있다'],[6,'will bake',0,'will + 동사원형 ~할 것이다'],[7,'will add',0,'will + 동사원형 ~할 것이다'],[10,'can be','can become','is의 원래 모양은 be예요.']].map(([i,a,b,n])=>ty(S[i][0].replace(a,a.split(' ').map(()=>'____').join(' ')),b?[a,b]:a,n,S[i][1],a.split(' ').map(x=>x[0]+' _').join('  '))),
 gwrite:()=>[
  ty('He is cooking dinner.',['He is not cooking dinner.','He isn’t cooking dinner.','He’s not cooking dinner.'],'be동사 뒤에 not을 써요.','‘~하고 있지 않다’는 문장(부정문)으로 바꾸세요'),
  ty('You can swim.','Can you swim?','can을 주어 앞으로 보내요.','묻는 문장(의문문)으로 바꾸세요'),
  ty('우리 형은 지금 책을 읽고 있다. (my brother, read, a book, now)',['My brother is reading a book now.','Now, my brother is reading a book.','My brother is now reading a book.','My brother’s reading a book now.','Now, my brother’s reading a book.','My brother’s now reading a book.'],'지금 하고 있는 일은 be동사 + -ing','우리말에 맞게 쓰세요'),
  ty('그들은 내일 축구를 할 것이다. (they, will, play soccer, tomorrow)',['They will play soccer tomorrow.','They’ll play soccer tomorrow.','Tomorrow, they will play soccer.','Tomorrow, they’ll play soccer.'],'will + 동사원형','우리말에 맞게 쓰세요')]
};
const CORE='how often,once a week,twice a week,busy,awesome,work out,health,instead,breakfast,at least,welcome to,kitchen,chef,healthy,snack,anyone,need,leaf,become,light,bake,unlike,fry,use,flour,honey,taste,right now,add,enjoy'.split(',');
const core=()=>ALL.filter(w=>CORE.includes(w.en));
const groups=()=>E.lv()!=='lo'?W:W.map(g=>({...g,w:g.w.filter(w=>CORE.includes(w.en))}));
const say3=(w)=>({...mc(w.en,w.ko,shuf(core().filter(x=>far(w,x))).slice(0,2).map(x=>x.ko),w.n,'알맞은 뜻은?'),en:w.en});
const len=e=>e.replace(/[A-Za-z]/g,'_ ').trim();
const wl=w=>more(ty(w.ko,w.en,w.n,'영어로 써요','글자 수  '+len(w.en)),w);
const wrt=()=>shuf(ALL);
const dl=()=>D.flatMap(d=>d.l).map(x=>[x[1],x[2]]);
const mean=(L,i,k,no=[])=>({...mc(L[i][0],L[i][1],shuf(L.filter((p,j)=>p[1]!==L[i][1]&&!no.includes(j))).slice(0,2).map(p=>p[1]),'',k),en:L[i][0]});
const noh=q=>({...q,h:''});
Object.assign(Qs,{
 lmean:()=>shuf(core()).map((w,i)=>i<15?say3(w):mc(w.ko,w.en,shuf(core().filter(x=>far(w,x))).slice(0,2).map(x=>x.en),w.n,'알맞은 영어는?')),
 ltest:()=>shuf(core()).slice(0,15).map(say3),
 ldmean:()=>[0,2,3,5,7,9,11,12].map(i=>mean(dl(),i,'무슨 뜻일까요?')),
 ldcheck:()=>[
  mc('“Twice a week.”\n레오는 클라이밍장에 얼마나 자주 가나요?','일주일에 두 번',['일주일에 한 번','매일'],'twice 두 번','대화 「레오의 운동 이야기」'),
  mc('“I’m a beginner, so I take a lesson, too.”\n레오는 왜 수업도 받나요?','초보자라서',['선수라서','키가 커서'],'beginner 초보자','대화 「레오의 운동 이야기」'),
  mc('“I’m always busy with homework.”\n하나는 왜 운동을 자주 못 하나요?','숙제 때문에 바빠서',['다리가 아파서','체육관이 멀어서'],'busy 바쁜','대화 「레오의 운동 이야기」'),
  mc('“I sleep only five hours a day.”\n제이크는 하루에 몇 시간 자나요?','다섯 시간',['네 시간','여덟 시간'],'only 오직, ~만','대화 「건강한 하루를 위한 조언」'),
  mc('“That’s bad for your health.”\n민서는 제이크의 습관이 어떻다고 하나요?','건강에 나쁘다',['건강에 좋다','아주 멋지다'],'be bad for ~에 나쁘다','대화 「건강한 하루를 위한 조언」'),
  mc('“Why don’t you drink warm milk instead?”\n민서는 무엇을 권하나요?','탄산음료 대신 우유 마시기',['탄산음료 매일 마시기','아침에 우유 사 오기'],'Why don’t you ~? ~하는 게 어때? / instead 대신에','대화 「건강한 하루를 위한 조언」')],
 ldtest:()=>[1,6,10,14].map(i=>mean(dl(),i,'무슨 뜻일까요?',[3,8,13])).concat([
  mc('일주일에 딱 한 번만 운동하는 사람은?','하나',['레오','민서'],'Only once a week.','누구일까요?'),
  mc('아침에 잘 일어나지 못하는 사람은?','제이크',['민서','레오'],'I can’t wake up in the morning.','누구일까요?'),
  mc('레오는 클라이밍장에 일주일에 몇 번 가나요?','두 번',['한 번','세 번'],'Twice a week.','내용 알기'),
  mc('민서가 제이크에게 권한 음료는?','따뜻한 우유',['탄산음료','시원한 물'],'Why don’t you drink warm milk instead?','내용 알기')]),
 lflow:()=>[
  mc('저녁 여덟 시에 아빠는 무엇을 하고 계시나요?','아직 일하고 계신다',['주무시고 계신다','요리하고 계신다'],'Dad is still working.','글의 흐름'),
  mc('아빠가 밤늦게 자주 드시는 것은?','치킨',['고구마','두부'],'He often eats fried chicken late at night','글의 흐름'),
  mc('두 사람이 만들고 있는 간식은?','고구마 보트',['치즈 케이크','과일 주스'],'Its name is Sweet Potato Boat.','글의 흐름'),
  mc('유진이는 바질 잎이 보트의 무엇이 될 수 있다고 하나요?','돛',['바퀴','의자'],'The leaf can be a sail!','글의 흐름'),
  mc('아빠는 내일 무엇을 하실까요?','아이들과 함께 요리하신다',['치킨을 또 사 오신다','늦게까지 일하신다'],'Tomorrow, I will cook with you','글의 흐름')],
 lsent:()=>[0,2,5,6,8,10,13,16].map(i=>mean(S,i,'무슨 뜻일까요?')),
 lcheck:()=>Qs.check().slice(0,8),
 lphr:()=>[['I am baking cookies.','나는 쿠키를 굽고 있다.',['나는 쿠키를 구울 것이다.','나는 쿠키를 구울 수 있다.'],'am + -ing ~하고 있다'],['We will bake sweet potatoes.','우리는 고구마를 구울 것이다.',['우리는 고구마를 굽고 있다.','우리는 고구마를 구울 수 있다.'],'will ~할 것이다'],['She can swim.','그녀는 수영할 수 있다.',['그녀는 수영하고 있다.','그녀는 수영할 것이다.'],'can ~할 수 있다'],['They are not sleeping.','그들은 자고 있지 않다.',['그들은 자고 있다.','그들은 자지 않을 것이다.'],'are not + -ing ~하고 있지 않다'],['Is she working?','그녀는 일하고 있니?',['그녀는 일하고 있다.','그녀는 일할 수 있니?'],'be동사가 맨 앞에 오면 묻는 문장이에요.'],['He won’t come.','그는 오지 않을 것이다.',['그는 올 것이다.','그는 올 수 없다.'],'won’t = will not ~하지 않을 것이다'],['Can you read this?','너는 이것을 읽을 수 있니?',['너는 이것을 읽을 수 있다.','너는 이것을 읽고 있니?'],'Can이 맨 앞에 오면 묻는 문장이에요.'],['I can’t hear you.','나는 네 말을 들을 수 없다.',['나는 네 말을 들을 수 있다.','나는 네 말을 듣지 않을 것이다.'],'can’t ~할 수 없다']].map(([q,a,w,n])=>mc(q,a,w,n,'무슨 뜻일까요?')),
 lorder:()=>[['나는 책을 읽고 있다.',['I','am','reading','a book.'],'누가 + am + -ing + 무엇을'],['그들은 춤추고 있니?',['Are','they','dancing?'],'be동사를 맨 앞에 써요.'],['그는 자고 있지 않다.',['He','is','not','sleeping.'],'be동사 + not + -ing'],['우리는 케이크를 만들 것이다.',['We','will','make','a cake.'],'will 뒤에는 동사의 원래 모양'],['그녀는 빨리 달릴 수 있다.',['She','can','run','fast.'],'can 뒤에는 동사의 원래 모양'],['너는 기타를 칠 수 있니?',['Can','you','play','the guitar?'],'Can + 누가 + 동사의 원래 모양 ~?']].map(([q,t,n])=>or(q,t.join(' '),t,n)),
 lright:()=>[
  mc('나는 고구마를 씻고 있다.\nI ____ washing sweet potatoes.','am',['is'],'I 뒤에는 am을 써요.','알맞은 말은?'),
  mc('유진이는 조리법을 읽고 있다.\nYujin is ____ the recipe.','reading',['read'],'‘~하고 있다’는 be동사 + -ing예요.','알맞은 말은?'),
  mc('우리는 그것을 구울 것이다.\nWe ____ bake it.','will',['can'],'will ~할 것이다 / can ~할 수 있다','알맞은 말은?'),
  mc('아빠는 요리하실 수 있다.\nDad can ____.','cook',['cooks'],'can 뒤에는 동사의 원래 모양을 써요.','알맞은 말은?'),
  mc('그들은 먹고 있니?\n____ they eating?','Are',['Do'],'뒤에 -ing가 있으면 be동사로 물어요.','알맞은 말은?'),
  mc('우리는 상자를 열고 있지 않다.\nWe ____ opening the box.','aren’t',['don’t'],'-ing 앞의 ‘아니다’는 be동사 + not이에요.','알맞은 말은?')],
 hform:()=>[['health 건강 → 건강한','healthy'],['begin 시작하다 → 초보자','beginner'],['use 사용하다 → 유용한','useful'],['taste 맛이 나다 → 맛있는','tasty'],['leaf 잎 하나 → 잎 여러 장','leaves'],['tomato 토마토 하나 → 토마토 여러 개','tomatoes']].map(([q,a])=>ty(q,a,'','형태를 바꿔 써요')),
 hword:()=>wrt().slice(0,40).map(wl),
 htest:()=>wrt().slice(0,30).map(wl),
 hfill:()=>Qs.fill().map((q,i)=>{const w=word(q.a);if(q.a==='become')return ty(q.q,['become',...ALSO.become,'grow into','change into'],w.n,'우리말 뜻: '+w.ko);return i<11?more(ty(q.q,q.a,w.n,'우리말 뜻: '+w.ko),w):more(ty(q.q,q.a,w.ko,'영어 풀이에 맞는 낱말을 써요','글자 수  '+len(q.a)),w);}),
 hdfill:()=>Qs.dfill().map(noh),
 hdwrite:()=>[['너는 운동을 얼마나 자주 하니? (how, exercise)','How often do you exercise?'],['나는 일주일에 두 번 수업을 받아. (take a lesson, twice)',['I take a lesson twice a week.','I take lessons twice a week.','Twice a week, I take a lesson.','Twice a week, I take lessons.']],['학교에 걸어가는 게 어때? (why, walk)',['Why don’t you walk to school?','Why not walk to school?']],['너는 잠을 충분히 자니? (get, enough)',['Do you get enough sleep?','Are you getting enough sleep?']],['그건 네 건강에 나빠. (bad, your health)',['That’s bad for your health.','That is bad for your health.','It’s bad for your health.','It is bad for your health.']],['너는 적어도 여덟 시간이 필요해. (need, least)',['You need at least eight hours.','You need at least 8 hours.','You need eight hours at least.','You need 8 hours at least.']]].map(([q,a])=>ty(q,a,'','괄호 안의 말을 써서 문장을 완성해요 (빠진 말은 채워 넣어요)')),
 hpwrite:()=>Qs.pwrite().concat([
  ty('Is Dad carrying a big box?',[...mix(['Yes, he is','Yes, Dad is','Yes, he’s'],['carrying a big box','carrying it','carrying one']),'Yes, he is.','Yes, Dad is.','Yes.'],'Is로 물으면 is로 답해요.','질문에 영어로 답하세요'),
  ty('Are they opening the chicken box at the end of the story?',[...mix(['No, they aren’t','No, they are not','No, they’re not'],['','opening the chicken box','opening the box','opening it']),'No.'],'Are로 물으면 are나 aren’t로 답해요.','질문에 영어로 답하세요'),
  ty('치즈가 녹고 있다. (the cheese, melt)',['The cheese is melting.','The cheese’s melting.','The cheese is melting now.','The cheese is melting right now.','The cheese’s melting now.','The cheese’s melting right now.'],'the cheese는 it으로 바꿀 수 있어서 is','우리말에 맞게 쓰세요'),
  ty('우리는 견과류와 꿀을 더할 것이다. (will, add, nuts, honey)',mix(['We will add','We’ll add'],['nuts and honey','some nuts and honey','some nuts and some honey','the nuts and honey','the nuts and the honey','honey and nuts','some honey and nuts','some honey and some nuts','the honey and nuts','the honey and the nuts']),'will + 동사원형','우리말에 맞게 쓰세요')]),
 hkey:()=>Qs.key().map(noh),
 hgram:()=>[
  mc('어법상 틀린 문장은?','My parents is cooking dinner.',['We are not watching TV.','I am making a cake.','The bus is coming.'],'My parents는 they로 바꿀 수 있어서 are를 써야 해요.','심화'),
  mc('동사와 -ing형이 잘못 짝지어진 것은?','run – runing',['write – writing','swim – swimming','study – studying'],'run은 n을 한 번 더 써서 running이에요.','심화'),
  mc('Look! The baby ____ now. He ____ every afternoon.','is sleeping – sleeps',['sleeps – is sleeping','is sleeping – sleep','sleep – sleeps'],'지금 하고 있는 일은 현재진행형, 평소에 하는 일은 현재형이에요.','빈칸에 차례로 알맞은 것은?'),
  mc('A: Are you doing your homework?\nB: ____ I’m playing a game.','No, I’m not.',['No, I don’t.','No, I can’t.','No, you aren’t.'],'Are you ~?로 물으면 I am이나 I’m not으로 답해요.','알맞은 대답은?'),
  mc('She can speak Chinese.\n의문문으로 바르게 바꾼 것은?','Can she speak Chinese?',['Can she speaks Chinese?','Does she can speak Chinese?','Is she can speak Chinese?'],'can을 주어 앞으로 보내면 묻는 문장이 돼요.','심화'),
  mc('My brother will come tomorrow.\n부정문으로 바르게 바꾼 것은?','My brother won’t come tomorrow.',['My brother won’t comes tomorrow.','My brother doesn’t will come tomorrow.','My brother will not coming tomorrow.'],'won’t = will not. 뒤에는 동사원형을 써요.','심화')],
 hgwrite:()=>Qs.gwrite().concat([
  ty('She makes a cake. (지금 하고 있는 일로 바꾸어 다시 쓰기)',[...mix(['She is making a cake','She’s making a cake'],['','now','right now']),...mix(['Now, she is','Now, she’s','Right now, she is','Right now, she’s','She is now','She’s now'],['making a cake'])],'make → making (e를 빼고 -ing)','조건에 맞게 쓰세요'),
  ty('They are running in the park.','Are they running in the park?','be동사를 주어 앞으로 보내요.','묻는 문장(의문문)으로 바꾸세요'),
  ty('나는 탄산음료를 마시지 않을 것이다. (will, drink, soda)',mix(['I will not drink','I won’t drink','I’ll not drink'],['soda','a soda','any soda','sodas']),'will not = won’t','우리말에 맞게 쓰세요'),
  ty('그녀는 수영할 수 있지만 춤출 수 없다. (she, can, swim, but, dance)',mix(['She can swim, but'],['she can’t dance','she cannot dance','she can not dance','can’t dance','cannot dance','can not dance']),'can의 부정은 can’t(cannot)','우리말에 맞게 쓰세요')])
});
const PICK=`# 부엌의 두 요리사
It is eight o’clock in the evening, but Dad is still [work/working*]. He often [eats*/eat] fried chicken late at night, and it is bad for his health. So my sister Yujin and I [am/are*] making a healthy snack for him. Its name is Sweet Potato Boat. Yujin is [washing*/washes] sweet potatoes, and I [am*/is] reading the recipe. It is easy, so even a beginner can [follow*/follows] it. First, we will [baking/bake*] the sweet potatoes in the oven. Then we [will*/are] add cheese, nuts, and a little honey.
# 고구마 보트 완성
Now the kitchen smells [sweetly/sweet*], and the cheese [is*/are] melting. Yujin is [puting/putting*] a basil leaf on each boat. “Look! The leaf can [is/be*] a sail!” she says. Oh, Dad is coming in, and he is [carrying*/carry] a big box. It is fried chicken! “Can you [tries/try*] our boats first?” I ask. Dad eats one and smiles. “It tastes awesome! I can eat this every day!” Now we are eating the boats together, and we [don’t/aren’t*] opening the chicken box. “Tomorrow, I will [cook*/cooks] with you,” Dad says.`;
const BLANK=`# 부엌의 두 요리사
It is eight o’clock in the [evening], but Dad is still [working]. He often eats fried chicken late at [night], and it is bad for his health. So my [sister] Yujin and I are making a healthy snack for him. Its [name] is Sweet Potato Boat. Yujin is [washing] sweet potatoes, and I am reading the [recipe]. It is [easy], so even a [beginner] can follow it. First, we will [bake] the sweet potatoes in the [oven]. Then we will [add] cheese, [nuts], and a little honey.
# 고구마 보트 완성
Now the [kitchen] [smells] sweet, and the cheese is [melting]. Yujin is putting a basil [leaf] on each boat. “Look! The [leaf] can be a sail!” she says. Oh, Dad is coming in, and he is carrying a big box. It is fried chicken! “Can you try our boats first?” I ask. Dad eats one and smiles. “It [tastes] awesome! I can eat this every [day]!” Now we are eating the boats together, and we aren’t [opening] the chicken box. “Tomorrow, I will cook with you,” Dad says.`;
const HBLANK=['is [still] [working]|is still [working]','chicken [late] at|chicken late at','healthy [snack] for|healthy snack for','am [reading] the|am reading the','can [follow] it|can follow it','be a [sail]!|be a sail!','and [smiles].|and smiles.','boats [together],|boats together,','“[Tomorrow],|“Tomorrow,','a little [honey].|a little honey.'].reduce((t,x)=>{const [a,b]=x.split('|');return t.replace(b,a);},BLANK);
const FIX=`# 지문 1 · 어법상 틀린 곳 다섯 군데
It is eight o’clock in the evening, but Dad is still [work=working=be동사 + -ing로 지금 하고 있는 일을 나타낸다]. He often [eat=eats=주어 He] fried chicken late at night, and it is bad for his health. So my sister Yujin and I [am=are=주어를 we로 바꿀 수 있어서 are] making a healthy snack for him. Its name is Sweet Potato Boat. Yujin is washing sweet potatoes, and I am reading the recipe. It is easy, so even a beginner can [follows=follow=can + 동사원형] it. First, we will [bakes=bake=will + 동사원형] the sweet potatoes in the oven. Then we will add cheese, nuts, and a little honey.
# 지문 2 · 어법상 틀린 곳 세 군데와 내용이 맞지 않는 낱말 두 개
Now the kitchen smells sweet, and the cheese is melting. Yujin is [puts=putting=t를 한 번 더 쓰고 -ing] a basil leaf on each boat. “Look! The leaf can [is=be=can 뒤에는 원래 모양 be] a sail!” she says. Oh, Dad is coming in, and he is carrying a big [bag=box=아빠는 상자를 들고 계신다]. It is fried chicken! “Can you try our boats first?” I ask. Dad eats one and [cries=smiles=아빠는 하나를 드시고 미소 지으신다]. “It tastes awesome! I can eat this every day!” Now we are eating the boats together, and we [don’t=aren’t/are not=opening 앞이라서 be동사 + not] opening the chicken box. “Tomorrow, I will cook with you,” Dad says.`;

/* ===== 단계 ===== */
const MID=[
{t:'어휘',d:'워크북 2~7쪽 · 58개',s:[
 ['단어 보기','발음을 듣고 뜻을 가려 봐요','2~4쪽',()=>vList()],
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~4쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','5쪽',()=>pairs(SYN)],
 ['뜻 보고 쓰기','첫 글자를 보고 영어로 써요 · 21문제','6~7쪽',()=>quiz('write')],
 ['문장·영어 풀이','문장과 영영풀이에 맞는 낱말을 골라요 · 19문제','3~7쪽',()=>quiz('fill')],
 ['어휘 시험','80점이면 통과 · 20문제','전체',()=>quiz('vtest',80)]]},
{t:'대화문',d:'새로 쓴 대화 2개',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['핵심 표현','얼마나 자주 하는지 묻고, 권하는 말 · 4문제','새로 씀',()=>quiz('dexp')],
 ['대화 빈칸','들은 말을 써요 · 8문제','새로 씀',()=>quiz('dfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화문 시험','80점이면 통과 · 10문제','새로 씀',()=>quiz('dtest',80)]]},
{t:'본문',d:'Sweet Potato Boats for Dad · 새로 쓴 지문',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['끊어 읽고 해석하기','빗금대로 끊어 읽고 우리말을 맞춰요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 4문제','새로 씀',()=>quiz('pwrite')],
 ['지문 빈칸 완성','첫 글자를 보고 21곳을 채워요','새로 씀',()=>blank()]]},
{t:'문법',d:'현재진행형 · 조동사 can, will · 워크북 15~17쪽',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','9·11·13·16쪽',()=>gram()],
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
{t:'본문',d:'Sweet Potato Boats for Dad · 내용 파악 위주',s:[
 ['듣고 읽기','문장마다 해석을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','누가 무엇을 왜 하는지 · 5문제','새로 씀',()=>quiz('lflow')],
 ['끊어 읽고 해석하기','우리말 조각을 순서대로 눌러요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['문장 뜻 고르기','셋 가운데 알맞은 뜻을 골라요 · 8문제','새로 씀',()=>quiz('lsent')],
 ['내용 확인','○✕로 답해요 · 8문제','새로 씀',()=>quiz('lcheck')]]},
{t:'문법',d:'쓰지 않고 고르고 순서 맞추기',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','9·11·13·16쪽',()=>gram()],
 ['무슨 뜻일까','‘~하고 있다, ~할 수 있다, ~할 것이다’를 가려요 · 8문제','새로 씀',()=>quiz('lphr')],
 ['순서 맞추기','낱말 조각을 눌러 문장을 만들어요 · 6문제','새로 씀',()=>quiz('lorder')],
 ['맞는 말 고르기','둘 가운데 하나를 골라요 · 6문제','새로 씀',()=>quiz('lright')]]}];
/* 상: 첫 글자 힌트 없이, 문장 쓰기와 심화 문제를 더함 */
const HI=[
{t:'어휘',d:'58개 전부 · 첫 글자 힌트 없음',s:[
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~4쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','5쪽',()=>pairs(SYN)],
 ['형태 바꾸기','‘~한’·사람·여러 개를 나타내는 말로 바꿔 써요 · 6문제','5쪽',()=>quiz('hform')],
 ['뜻 보고 쓰기','글자 수만 보고 써요 · 40문제','2~7쪽',()=>quiz('hword')],
 ['문장·영어 풀이 쓰기','보기 없이 직접 써요 · 19문제','3~7쪽',()=>quiz('hfill')],
 ['어휘 시험','쓰기 30문제 · 90점이면 통과','전체',()=>quiz('htest',90)]]},
{t:'대화문',d:'대화 2개 · 문장 쓰기까지',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['대화 빈칸','힌트 없이 써요 · 8문제','새로 씀',()=>quiz('hdfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화 영작','우리말을 보고 문장을 써요 · 6문제','새로 씀',()=>quiz('hdwrite')],
 ['대화문 시험','10문제 · 90점이면 통과','새로 씀',()=>quiz('dtest',90)]]},
{t:'본문',d:'Sweet Potato Boats for Dad · 서술형 강화',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 8문제','새로 씀',()=>quiz('hpwrite')],
 ['지문 빈칸 완성','힌트 없이 31곳을 채워요','새로 씀',()=>blank(true)]]},
{t:'문법',d:'현재진행형 · 조동사 can, will · 심화',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','9·11·13·16쪽',()=>gram()],
 ['지문 속 핵심문법','힌트 없이 완성해요 · 8문제','새로 씀',()=>quiz('hkey')],
 ['어법 고르기','지문을 읽으며 16곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['심화 문제','시험에 나오는 어려운 유형 · 6문제','새로 씀',()=>quiz('hgram')],
 ['문법 서술형','문장 바꾸기와 영작 · 8문제','새로 씀',()=>quiz('hgwrite')]]}];
const LV={lo:{n:'🌱 하 · 기초',st:LO,m:'단어 30개 · 영어 쓰기 없음 · 통과 70점'},mid:{n:'🌿 중 · 기본',st:MID,m:'단어 58개 · 첫 글자 힌트를 보고 쓰기 · 통과 80점'},hi:{n:'🌳 상 · 심화',st:HI,m:'단어 58개 · 힌트 줄이고 문장 쓰기 추가 · 통과 90점'}};
const total=l=>LV[l].st.flatMap(x=>x.s).reduce((n,y)=>{const f=y[3].toString(),m=f.match(/quiz\('(\w+)'/);return n+(m?Qs[m[1]]().length:/blank\(true/.test(f)?31:/blank/.test(f)?21:/pick/.test(f)?16:/fix/.test(f)?10:/pairs\(\[/.test(f)?15:/pairs/.test(f)?10:0);},0);
const SYN=[['뜻이 같은 말',[['work out','exercise'],['twice a week','two times a week'],['teen','teenager'],['chef','cook'],['all over the world','around the world']]],['뜻이 반대인 말',[['thick','thin'],['light','heavy'],['low','high'],['like ~처럼','unlike'],['at least','at most']]]];
const GRAM=`<div class="card"><b>핵심문법 ① 현재진행형 am / are / is + -ing</b><div class="gr"><b>~하고 있다</b> (지금 하고 있는 일)<br>I → am &nbsp; · &nbsp; you, we, they → are &nbsp; · &nbsp; he, she, it → is</div><p><b>Dad is working.</b> 아빠는 일하고 계신다.<br><b>We are making a snack.</b> 우리는 간식을 만들고 있다.</p><p>-ing 붙이기<br>· 대부분 그대로: wash → washing, carry → carrying<br>· e로 끝나면 e를 빼고: make → making, come → coming<br>· put, run, sit, swim은 끝 글자를 한 번 더: putting, running, sitting, swimming</p><p>· 부정문: be동사 + not + -ing &nbsp; <b>We aren’t opening the box.</b><br>· 의문문: be동사 + 주어 + -ing ~? &nbsp; <b>Are you reading?</b> – Yes, I am. / No, I’m not.</p><p>구별하기: 평소에 하는 일은 현재형, 지금 하고 있는 일은 현재진행형이에요.<br><b>He eats chicken every night.</b> 그는 밤마다 치킨을 먹는다.<br><b>He is eating chicken now.</b> 그는 지금 치킨을 먹고 있다.</p></div>
 <div class="card"><b>핵심문법 ② 조동사 can, will</b><div class="gr"><b>can + 동사원형</b> ~할 수 있다<br><b>will + 동사원형</b> ~할 것이다</div><p><b>A beginner can follow it.</b> 초보자도 그것을 따라 할 수 있다.<br><b>We will bake the sweet potatoes.</b> 우리는 고구마를 구울 것이다.</p><p>· 주어가 he, she, it이어도 모양이 같아요: cans ✕ &nbsp; wills ✕<br>· 뒤에는 동사원형(동사의 원래 모양): can follows ✕ &nbsp; will baking ✕<br>· am, are, is의 동사원형은 be예요. &nbsp; <b>The leaf can be a sail.</b></p><p>· 부정문: can’t(cannot) / won’t(will not) + 동사원형<br><b>I can’t sleep.</b> 나는 잠을 잘 수 없다. &nbsp; <b>He won’t come.</b> 그는 오지 않을 것이다.</p><p>· 의문문: Can / Will + 주어 + 동사원형 ~?<br><b>Can you swim?</b> – Yes, I can. / No, I can’t.</p><p>더 알기: Can you ~?는 ‘~해 줄래요?’ 하고 부탁할 때도 써요.<br>줄임말: I’ll = I will, we’ll = we will</p></div>`;
/* 음원: 단어 w00~, 대화 d0-0~, 본문 s00~ (차례대로) */
const AUDIO={};const no=i=>String(i).padStart(2,'0');
ALL.forEach((w,i)=>AUDIO[w.en]='w'+no(i));D.forEach((d,i)=>d.l.forEach((x,k)=>AUDIO[x[1]]=`d${i}-${k}`));S.forEach((x,i)=>AUDIO[x[0]]='s'+no(i));
return { W, D, S, Qs, PICK, BLANK, HBLANK, FIX, GRAM, SYN, LV, total, groups, AUDIO, audioBase: 'naesin-audio/m1-donga2/' };
} });
