/* 심쿵에듀 내신대비 단원 자료: 동아(윤정미) 중1 1과
   우리 워크북 「중1 동아 본문학습 1과」의 단어와, 새로 쓴 지문(My Grandpa and Our Cat)·대화문·문제예요. 교과서 원문은 넣지 않아요.
   화면은 naesin-study.js 가 그려요. */
'use strict';
window.NS_PACKS = window.NS_PACKS || [];
NS_PACKS.push({ id: 'donga-m1-1', book: '동아(윤정미)', grade: '중1', lesson: '1과', title: '안부 묻고 제안하기 · 소중한 가족', passage: 'My Grandpa and Our Cat · 할아버지와 고양이 나비',
  book_parts: { 어휘: [3, 4, 5, 7], 대화문: [2, 6], 문법: [15, 16, 17], 본문: [8, 9, 10, 11, 12, 13, 14, 18] }, make(E) {
const { shuf, mc, ox, ty, or, wr, vList, memo, pairs, quiz, talk, read, blank, gram, pick, fix } = E;
const W = [
['대화문 어휘',2,`favorite|가장 좋아하는 (것)|my favorite sport 내가 가장 좋아하는 운동
play the guitar|기타를 치다|악기 이름 앞에는 the를 쓴다
so well|아주 잘|well 잘 / good 좋은
What’s up?|무슨 일이야?, 잘 지내?|친한 사이의 가벼운 인사
Not much.|별일 없어.|What’s up?에 대한 대답
How’s it going?|어떻게 지내?|= How are you doing?
Not bad.|나쁘지 않아.|How’s it going?에 대한 대답
pretty good|꽤 좋은|pretty 꽤 / 예쁜
delicious|아주 맛있는|= yummy
bake|(빵·과자를) 굽다|bake cookies / bakery 빵집
smell|~한 냄새가 나다|smell good 좋은 냄새가 나다
again|다시, 또|Try again. 다시 해 봐.
flower|꽃|같은 소리 flour 밀가루
sport|운동, 스포츠|play sports 운동을 하다
every Saturday|토요일마다|every 뒤에는 단수명사
together|함께|play together 함께 놀다
sometime|언젠가|sometimes 가끔
afternoon|오후|this Saturday afternoon 이번 토요일 오후
in front of|~ 앞에서|↔ behind ~ 뒤에
gym|체육관|in the gym 체육관에서`],
['본문 어휘 ①',3,`best friend|가장 친한 친구|best 가장 좋은
member|구성원, 회원|a member of ~의 구성원
band|밴드, 악단|the school band 학교 밴드
play the drums|드럼을 치다|drums는 보통 복수형으로 쓴다
player|연주자, 선수|play + -er
have fun|즐겁게 지내다|have so much fun 아주 재미있게 지내다
laugh|(소리 내어) 웃다|gh는 ‘f’ 소리가 난다
all the time|항상, 늘|= always
neighbor|이웃|neighborhood 동네
dear|소중한|a dear friend 소중한 친구
listener|들어 주는 사람|listen 듣다 + -er
often|자주, 종종|일반동사 앞, be동사 뒤에 쓴다
nod|(고개를) 끄덕이다|nod my head 고개를 끄덕이다
smile at|~에게 미소 짓다|at 뒤에 대상을 쓴다
sometimes|가끔, 때때로|문장 맨 앞에도 쓴다
yummy|맛있는|= delicious
magic|마법, 마술|like magic 마법처럼`],
['본문 어휘 ②',4,`like|~처럼|‘좋아하다’라는 뜻도 있다
feel all right|괜찮은 기분이 들다|feel + 형용사
feel at home|(집처럼) 마음이 편안하다|= feel comfortable
guide dog|(시각장애인) 안내견|guide 안내인, 안내하다
by one’s side|~의 곁에|by my side 내 곁에
24/7|하루 24시간 내내, 언제나|twenty-four seven으로 읽는다
even|심지어, ~까지도|뜻을 강조하는 말
go to school|학교에 가다|school 앞에 the를 쓰지 않는다
student|학생|teacher 선생님
well|음, 글쎄|‘잘’이라는 뜻도 있다
mostly|대부분, 주로|most 대부분의
sleep|(잠을) 자다|sleep on the sofa 소파에서 자다
in class|수업 중에|class 수업, 반
mind|신경 쓰다, 싫어하다|don’t mind 신경 쓰지 않다
on weekends|주말마다|= every weekend
park|공원|in the park 공원에서
free|자유로운|‘시간이 있는, 한가한’이라는 뜻도 있다
strong|강한, 튼튼한|↔ weak 약한`]
].map(([t,p,s])=>({t,p,w:s.split('\n').map(l=>{const [en,ko,n]=l.split('|');return {en,ko,n};})}));
const ALL = W.flatMap(g=>g.w);

const D = [
{t:'새 기타와 꽃 모양 쿠키',f:'안부 묻고 답하기 · 칭찬하기',l:[
 ['Jia','Hi, Minho! How’s it going?','안녕, 민호야! 어떻게 지내?'],
 ['Minho','Pretty good. I have a new guitar.','꽤 좋아. 나 새 기타가 있어.'],
 ['Jia','Wow! Do you play it every day?','와! 그걸 매일 치니?'],
 ['Minho','No, I don’t. I play it every Saturday.','아니. 토요일마다 쳐.'],
 ['Jia','That’s cool. I bake cookies on weekends. This flower cookie is for you.','멋지다. 나는 주말마다 쿠키를 구워. 이 꽃 모양 쿠키는 네 거야.'],
 ['Minho','Thanks, Jia! It smells so good.','고마워, 지아야! 냄새가 정말 좋다.'],
 ['Jia','Try it! It’s my favorite.','먹어 봐! 내가 가장 좋아하는 거야.'],
 ['Minho','Mmm, it’s delicious! You bake so well.','음, 아주 맛있어! 너 정말 잘 굽는다.']]},
{t:'토요일 오후의 약속',f:'함께 하자고 제안하기 · 약속 정하기',l:[
 ['Yuna','Hi, Eric! What’s up?','안녕, 에릭! 잘 지내?'],
 ['Eric','Not much. What is your favorite sport, Yuna?','별일 없어. 유나야, 네가 가장 좋아하는 운동은 뭐야?'],
 ['Yuna','It’s badminton. My sister plays it with me.','배드민턴이야. 우리 언니가 나와 함께 쳐.'],
 ['Eric','I like badminton, too! Let’s play together sometime.','나도 배드민턴을 좋아해! 언젠가 함께 치자.'],
 ['Yuna','Sounds good! Are you free this Saturday afternoon?','좋아! 이번 토요일 오후에 시간 있어?'],
 ['Eric','Yes, I am. How about three o’clock in front of the gym?','응, 있어. 체육관 앞에서 세 시 어때?'],
 ['Yuna','Great! I have two rackets.','아주 좋아! 나한테 라켓이 두 개 있어.'],
 ['Eric','Perfect. See you on Saturday!','완벽해. 토요일에 보자!']]}];

const S = [
['My name is Sora, and I live with my grandpa.','내 이름은 소라이고, 나는 할아버지와 함께 산다.','My name은 it으로 바꿀 수 있어서 is / 주어가 I라서 live',3],
['He is seventy years old, but he is very strong.','할아버지는 일흔 살이시지만 힘이 아주 세시다.','He 뒤에는 is / ~ years old ~살',1],
['He gets up early and runs in the park every morning.','할아버지는 아침마다 일찍 일어나 공원에서 달리신다.','주어가 He라서 gets와 runs 둘 다 -s를 붙인다',2],
['He doesn’t drink coffee, but he loves milk.','할아버지는 커피를 마시지 않으시지만 우유를 정말 좋아하신다.','doesn’t + 동사원형: doesn’t drink (doesn’t drinks ✕)',2],
['On weekends, we play tennis together.','주말마다 우리는 함께 테니스를 친다.','주어가 we라서 play / 운동 이름 앞에는 the를 쓰지 않는다',2],
['I often miss the ball, but he doesn’t mind.','나는 자주 공을 놓치지만 할아버지는 신경 쓰지 않으신다.','often은 일반동사 앞에 쓴다 / doesn’t + 동사원형',2],
['He just laughs and says, “Try again!”','할아버지는 그저 소리 내어 웃으시고 “다시 해 봐!”라고 말씀하신다.','주어가 He라서 laughs와 says 둘 다 -s',2],
['After the game, we are hungry, so he cooks noodles.','경기가 끝나면 우리는 배가 고파서 할아버지가 국수를 요리하신다.','we 뒤에는 are / he 뒤에는 cooks',3],
['Nabi, our cat, is a member of our family, too.','우리 고양이 나비도 우리 가족의 구성원이다.','쉼표(,): Nabi = our cat / Nabi는 she로 바꿀 수 있어서 is',1],
['Her eyes are green, and her tail is long.','나비의 눈은 초록색이고 꼬리는 길다.','Her eyes는 they로 바꿀 수 있어서 are, her tail은 it으로 바꿀 수 있어서 is',1],
['Does she like toys?','나비는 장난감을 좋아할까?','일반동사 의문문: Does + 주어 + 동사원형 ~?',2],
['No, she doesn’t, but she likes music.','아니, 그렇지 않다. 하지만 나비는 음악을 좋아한다.','Does로 물으면 does / doesn’t로 대답한다',2],
['In the evening, Grandpa plays the guitar, and I sing.','저녁에 할아버지는 기타를 치시고 나는 노래한다.','Grandpa는 he로 바꿀 수 있어서 plays / I 뒤에는 sing',2],
['Nabi sits in front of us and listens.','나비는 우리 앞에 앉아서 듣는다.','sits와 listens 둘 다 -s / in front of ~ 앞에',2],
['Sometimes she even nods her head, like a music teacher!','가끔 나비는 음악 선생님처럼 고개를 끄덕이기까지 한다!','like는 여기서 ‘~처럼’ / 주어가 she라서 nods',2],
['Are we a big family?','우리는 대가족일까?','be동사 의문문: be동사를 주어 앞으로 보낸다',1],
['No, we aren’t, but our home is full of love.','아니, 그렇지 않다. 하지만 우리 집은 사랑으로 가득하다.','aren’t = are not / be full of ~로 가득하다',1]];

const word=en=>ALL.find(w=>w.en===en);
/* 다르게 써도 맞는 말 */
const ALSO={sometime:['someday'],'Not much.':['Nothing much.'],gym:['gymnasium'],strong:['sturdy'],favorite:['favourite'],neighbor:['neighbour'],sport:['sports'],mostly:['mainly'],yummy:['tasty','delicious'],delicious:['yummy','tasty'],'What’s up?':['What is up?'],'How’s it going?':['How is it going?'],'feel all right':['feel alright'],'play the drums':['play the drum'],'by one’s side':['by my side']};
const more=(q,w)=>ALSO[w.en]?{...q,a:[].concat(q.a,ALSO[w.en])}:q, wk=w=>more(wr(w.ko,w.en),w);
/* 뜻이 비슷한 말끼리는 서로 틀린 보기로 나오지 않게 해요 */
const NEAR=[['What’s up?','How’s it going?'],['yummy','delicious'],['all the time','24/7'],['laugh','smile at'],['feel all right','feel at home']];
const far=(w,x)=>x.ko!==w.ko&&!NEAR.some(p=>p.includes(w.en)&&p.includes(x.en));
const Qs = {
 write:()=>'favorite|delicious|sport|flower|gym|together|in front of|What’s up?|Not much.|How’s it going?|neighbor|laugh|player|magic|have fun|sometimes|mostly|guide dog|student|strong|on weekends'.split('|').map(e=>wk(word(e))),
 fill:()=>[['On rainy days, we play basketball in the ____.','gym',['flower','member','guitar']],['Red is my ____ color.','favorite',['delicious','free','sleepy']],['I like this pizza. It is ____.','delicious',['sad','kind','sleepy']],['We ____ cookies in the oven.','bake',['laugh','nod','mind']],['My bike is ____ the door.','in front of',['all the time','so well','on weekends']],
  ['Ms. Kim lives next door. She is my ____.','neighbor',['member','player','sport']],['The movie is very funny. We ____ a lot.','laugh',['bake','mind','sleep']],['The box is heavy, but he carries it. He is ____.','strong',['weak','sad','sleepy']],['The music is loud, but I don’t ____. I like it.','mind',['bake','smell','nod']],['Many dogs run and play in the ____.','park',['magic','member','student']],['He is a ____ of the reading club.','member',['sport','magic','park']]].map(([q,a,w])=>mc(q,a,w,'','빈칸에 알맞은 낱말은?')).concat(
  [['a big room for sports','gym',['band','flower','park']],['to cook bread or cookies in an oven','bake',['laugh','nod','sleep']],['a person in the house next door','neighbor',['player','listener','student']],['to move your head up and down','nod',['laugh','sleep','bake']],['a person in a club or a group','member',['neighbor','listener','guide dog']],['a helper dog for blind people','guide dog',['neighbor','student','player']],['very good to eat','delicious',['strong','free','dear']],['having a lot of power','strong',['delicious','free','dear']]].map(([q,a,w])=>mc(q,a,w,word(a).ko,'영어 풀이에 맞는 낱말은?'))),
 vtest:()=>{const L=shuf(ALL).slice(0,20);return L.map((w,i)=>i%2&&w.en!=='24/7'?wk(w):mc(w.en,w.ko,shuf(ALL.filter(x=>far(w,x))).slice(0,3).map(x=>x.ko),w.n,'알맞은 뜻은?'));},
 dexp:()=>[
  mc('친구에게 어떻게 지내는지 물을 때','How’s it going?',['What is this?','Who is she?','Where is it?'],'How are you doing?과 같은 뜻이에요.','알맞은 말은?'),
  mc('“What’s up?”이라는 인사에 별일 없다고 대답할 때','Not much.',['Not here.','No, it isn’t.','Not now.'],'Not much. 별일 없어.','알맞은 말은?'),
  mc('언젠가 함께 치자고 제안할 때','Let’s play together sometime.',['I play alone every day.','We play on Saturdays.','Do you play with your sister?'],'Let’s + 동사원형 ~하자. / sometime 언젠가','알맞은 말은?'),
  mc('이번 토요일에 시간이 있는지 물을 때','Are you free this Saturday?',['Do you like Saturdays?','Is today Saturday?','Are you strong and happy?'],'여기서 free는 ‘시간이 있는, 한가한’이라는 뜻이에요.','알맞은 말은?')],
 dfill:()=>[
  ty('Hi, Minho! How’s it ____?','going','How’s it going? 어떻게 지내?','안녕, 민호야! 어떻게 지내?','g _'),
  ty('____ good. I have a new guitar.',['Pretty','Quite'],'pretty는 여기서 ‘꽤’라는 뜻이에요.','꽤 좋아. 나 새 기타가 있어.','P _'),
  ty('Thanks, Jia! It ____ so good.','smells','주어가 It이라서 smells','고마워, 지아야! 냄새가 정말 좋다.','s _'),
  ty('You bake so ____.','well','well 잘','너 정말 잘 굽는다.','w _'),
  ty('What is your ____ sport, Yuna?',['favorite','favourite'],'favorite 가장 좋아하는','유나야, 네가 가장 좋아하는 운동은 뭐야?','f _'),
  ty('Let’s play together ____.',['sometime','someday'],'sometime 언젠가 / sometimes 가끔','언젠가 함께 치자.','s _'),
  ty('Are you ____ this Saturday afternoon?',['free','available'],'free 시간이 있는, 한가한','이번 토요일 오후에 시간 있어?','f _'),
  ty('How about three o’clock in ____ of the gym?','front','in front of ~ 앞에서','체육관 앞에서 세 시 어때?','f _')],
 dorder:()=>D.map(d=>({k:'or',col:1,q:d.t,sub:'대화가 자연스럽게 이어지도록 순서대로 눌러요',a:d.l.map(x=>x[0]+': '+x[1]).join('\n'),t:d.l.map(x=>x[0]+': '+x[1]),n:''})),
 dtest:()=>[
  mc('A: How’s it going?\nB: ____','Not bad. How about you?',['It’s a flower.','I play the guitar.','It’s in the gym.'],'안부를 묻는 말에 잘 지낸다고 답해요.','알맞은 대답은?'),
  mc('A: What’s up?\nB: ____','Not much.',['Yes, I am.','It’s three o’clock.','On Saturdays.'],'What’s up?은 친한 사이의 가벼운 인사예요.','알맞은 대답은?'),
  mc('A: Let’s ride bikes together sometime.\nB: ____','Sounds good!',['It smells good.','No, it isn’t.','I’m in the gym.'],'제안을 받아들이는 말이에요.','알맞은 대답은?'),
  mc('A: ____\nB: Yes, I am. Let’s meet at two.','Are you free this Sunday?',['What’s up?','Do you like flowers?','What is your favorite sport?'],'Yes, I am.으로 답했으니 Are you ~?로 물어야 해요.','알맞은 말은?'),
  mc('민호에게 새로 생긴 것은?','기타',['자전거','라켓','모자'],'I have a new guitar.','대화 「새 기타와 꽃 모양 쿠키」'),
  mc('지아가 민호에게 준 것은?','꽃 모양 쿠키',['꽃 한 송이','초콜릿 케이크','기타 책'],'This flower cookie is for you.','대화 「새 기타와 꽃 모양 쿠키」'),
  mc('유나가 가장 좋아하는 운동은?','배드민턴',['축구','농구','테니스'],'It’s badminton.','대화 「토요일 오후의 약속」'),
  mc('유나와 에릭이 만나는 시각과 장소는?','세 시, 체육관 앞',['두 시, 체육관 앞','세 시, 공원 앞','두 시, 공원 앞'],'How about three o’clock in front of the gym?','대화 「토요일 오후의 약속」'),
  mc('두 대화에 모두 나오는 낱말은?','favorite',['delicious','badminton','cookie'],'It’s my favorite. / your favorite sport','두 대화를 떠올려 보세요'),
  mc('My sister ____ badminton with me.','plays',['play','playing','is play'],'My sister는 she로 바꿀 수 있어서 plays예요.','알맞은 말은?')],
 flow:()=>[
  mc('글쓴이 소라는 누구와 함께 사나요?','할아버지',['할머니','이모','사촌'],'I live with my grandpa.','글의 흐름 ①'),
  mc('소라와 할아버지가 주말마다 하는 운동은?','테니스',['축구','배드민턴','수영'],'On weekends, we play tennis together.','글의 흐름 ②'),
  mc('할아버지가 기타를 치실 때 나비는 무엇을 하나요?','앞에 앉아서 듣는다',['장난감을 가지고 논다','공원에서 달린다','우유를 마신다'],'Nabi sits in front of us and listens.','글의 흐름 ③'),
  mc('He is seventy years old.','Sora’s grandpa',['Sora','Nabi','a music teacher'],'일흔 살이신 할아버지','누구에 대한 설명일까요?'),
  mc('Her tail is long.','Nabi',['Sora','Sora’s grandpa','a music teacher'],'우리 고양이 나비','누구에 대한 설명일까요?'),
  ty('Sora ____ with her grandpa.','lives','Sora는 she로 바꿀 수 있어서 lives','한 문단으로 요약하기','l _'),
  ty('He runs every morning, and he is very ____.','strong','','한 문단으로 요약하기','s _'),
  ty('Nabi, the cat, is a ____ of the family, too.','member','a member of ~의 구성원','한 문단으로 요약하기','m _'),
  ty('Their home is full of ____.',['love','laughter'],'지문에서는 full of love라고 했어요.','한 문단으로 요약하기','l _')],
 chunk:()=>[['My name is Sora, / and I live / with my grandpa.','내 이름은 소라이다/그리고 나는 산다/할아버지와 함께'],['He gets up early / and runs in the park / every morning.','할아버지는 일찍 일어나신다/그리고 공원에서 달리신다/아침마다'],['On weekends, / we play tennis / together.','주말마다/우리는 테니스를 친다/함께'],['Nabi sits / in front of us / and listens.','나비는 앉는다/우리 앞에/그리고 듣는다'],['Sometimes / she even nods her head, / like a music teacher!','가끔/나비는 고개를 끄덕이기까지 한다/음악 선생님처럼'],['No, we aren’t, / but our home / is full of love.','아니, 그렇지 않다/하지만 우리 집은/사랑으로 가득하다']].map(([q,a])=>({k:'or',q,a:a.split('/').join(' '),t:a.split('/'),n:a.split('/').join(' / '),sub:'영어 순서대로 우리말을 눌러요'})),
 check:()=>[ox('할아버지는 아침마다 공원에서 달리신다.','○','runs in the park every morning'),ox('할아버지는 커피를 즐겨 드신다.','✕','He doesn’t drink coffee'),ox('할아버지는 일흔 살이시다.','○','He is seventy years old'),ox('소라가 공을 놓치면 할아버지는 화를 내신다.','✕','he doesn’t mind'),ox('나비의 눈은 초록색이다.','○','Her eyes are green'),ox('나비는 장난감을 좋아한다.','✕','Does she like toys? No, she doesn’t'),ox('저녁에 할아버지는 기타를 치시고 소라는 노래한다.','○','Grandpa plays the guitar, and I sing'),ox('소라네는 대가족이다.','✕','Are we a big family? No, we aren’t'),
  mc('He gets up early and runs in the park every morning. 에서 He는?','Sora’s grandpa',['Nabi','the music teacher','Sora’s brother'],'소라의 할아버지','가리키는 말 찾기'),
  mc('On weekends, we play tennis together. 에서 we는?','Sora and her grandpa',['Sora and Nabi','Sora and her friend','Grandpa and Nabi'],'소라와 할아버지','가리키는 말 찾기'),
  mc('Her eyes are green, and her tail is long. 에서 Her는?','Nabi’s',['Sora’s','Grandpa’s','the teacher’s'],'나비의','가리키는 말 찾기'),
  mc('No, she doesn’t, but she likes music. 에서 she는?','Nabi',['Sora','Sora’s mom','the music teacher'],'고양이 나비','가리키는 말 찾기'),
  mc('Nabi sits in front of us and listens. 에서 us는?','Sora and her grandpa',['Sora and Nabi','Grandpa and Nabi','Sora’s friends'],'기타를 치는 할아버지와 노래하는 소라','가리키는 말 찾기')],
 pwrite:()=>[
  ty('What do Sora and her grandpa do on weekends?',['They play tennis together.','They play tennis.','They play tennis together on weekends.','They play tennis on weekends.','They play tennis on weekends together.','They play tennis every weekend.','They play tennis together every weekend.','Every weekend, they play tennis.','Every weekend, they play tennis together.','On weekends, they play tennis together.','On weekends, they play tennis.','Sora and her grandpa play tennis together.','Sora and her grandpa play tennis.','Sora and her grandpa play tennis together on weekends.','Sora and her grandpa play tennis on weekends.','On weekends, Sora and her grandpa play tennis together.','On weekends, Sora and her grandpa play tennis.','Play tennis together.','Play tennis.'],'Sora and her grandpa는 They로 바꿔 답해요.','질문에 영어로 답하세요'),
  or('우리 엄마는 당근을 좋아하지 않으신다.','My mom doesn’t like carrots.',['My mom','doesn’t','like','carrots'],'doesn’t + 동사원형'),
  ty('What does Nabi like?',['She likes music.','Nabi likes music.','It likes music.','Music.'],'주어가 She라서 likes','질문에 영어로 답하세요'),
  ty('I get up early. (주어를 He로 바꾸어 다시 쓰기)','He gets up early.','주어가 He라서 gets','조건에 맞게 쓰세요')],
 key:()=>[[7,'are','feel','we 뒤에는 are'],[8,'is',0,'Nabi는 she로 바꿀 수 있어서 is'],[9,'are',0,'Her eyes는 they로 바꿀 수 있어서 are'],[15,'Are',0,'be동사를 주어 앞으로 보내면 묻는 문장이 돼요.'],[2,'runs',0,'gets와 똑같이 -s를 붙여요.'],[3,'doesn’t drink','does not drink','doesn’t + 동사원형'],[10,'Does',0,'주어가 she이고 일반동사 like가 있어서 Does로 물어요.'],[12,'plays',0,'Grandpa는 he로 바꿀 수 있어서 plays']].map(([i,a,b,n])=>ty(S[i][0].replace(a,a.split(' ').map(()=>'____').join(' ')),b?[a,b]:a,n,S[i][1],a.split(' ').map(x=>x[0]+' _').join('  '))),
 gwrite:()=>[
  ty('She likes dogs.',['She doesn’t like dogs.','She does not like dogs.'],'doesn’t 뒤에는 likes가 아니라 like','‘~하지 않는다’는 문장(부정문)으로 바꾸세요'),
  ty('He is your brother.','Is he your brother?','be동사를 주어 앞으로 보내요.','묻는 문장(의문문)으로 바꾸세요'),
  ty('우리 언니는 방과 후에 피아노를 친다. (my sister, play the piano, after school)',['My sister plays the piano after school.','After school, my sister plays the piano.'],'My sister는 she로 바꿀 수 있어서 plays','우리말에 맞게 쓰세요'),
  ty('그들은 내 친구가 아니다. (they, my friends)',['They are not my friends.','They aren’t my friends.','They’re not my friends.'],'be동사의 부정은 be동사 뒤에 not','우리말에 맞게 쓰세요')]
};
const CORE='favorite,delicious,bake,smell,flower,sport,together,afternoon,in front of,gym,best friend,member,play the drums,have fun,laugh,all the time,neighbor,often,nod,sometimes,guide dog,go to school,student,sleep,in class,mind,on weekends,park,free,strong'.split(',');
const core=()=>ALL.filter(w=>CORE.includes(w.en));
const groups=()=>E.lv()!=='lo'?W:W.map(g=>({...g,w:g.w.filter(w=>CORE.includes(w.en))}));
const say3=(w)=>({...mc(w.en,w.ko,shuf(core().filter(x=>far(w,x))).slice(0,2).map(x=>x.ko),w.n,'알맞은 뜻은?'),en:w.en});
const len=e=>e.replace(/[A-Za-z]/g,'_ ').trim();
const wl=w=>more(ty(w.ko,w.en,w.n,'영어로 써요','글자 수  '+len(w.en)),w);
const wrt=()=>shuf(ALL.filter(w=>w.en!=='24/7'));   // 숫자로 된 말은 글자 수 힌트가 답이 되어서 빼요
const dl=()=>D.flatMap(d=>d.l).map(x=>[x[1],x[2]]);
const mean=(L,i,k)=>({...mc(L[i][0],L[i][1],shuf(L.filter(p=>p[1]!==L[i][1])).slice(0,2).map(p=>p[1]),'',k),en:L[i][0]});
const noh=q=>({...q,h:''});
Object.assign(Qs,{
 lmean:()=>shuf(core()).map((w,i)=>i<15?say3(w):mc(w.ko,w.en,shuf(core().filter(x=>far(w,x))).slice(0,2).map(x=>x.en),w.n,'알맞은 영어는?')),
 ltest:()=>shuf(core()).slice(0,15).map(say3),
 ldmean:()=>[0,1,4,5,7,9,11,12].map(i=>mean(dl(),i,'무슨 뜻일까요?')),
 ldcheck:()=>[
  mc('“Pretty good. I have a new guitar.”\n민호는 어떻게 지내나요?','꽤 잘 지낸다',['아파서 쉬고 있다','심심해하고 있다'],'pretty good 꽤 좋은','대화 「새 기타와 꽃 모양 쿠키」'),
  mc('“I bake cookies on weekends.”\n지아는 주말마다 무엇을 하나요?','쿠키를 굽는다',['기타를 친다','꽃을 산다'],'bake 굽다 / on weekends 주말마다','대화 「새 기타와 꽃 모양 쿠키」'),
  mc('“It smells so good.”\n민호는 쿠키가 어떻다고 하나요?','냄새가 정말 좋다',['모양이 이상하다','너무 딱딱하다'],'smell ~한 냄새가 나다','대화 「새 기타와 꽃 모양 쿠키」'),
  mc('“Not much.”\n에릭의 대답은 무슨 뜻인가요?','별일 없다',['많이 아프다','아주 바쁘다'],'What’s up?에 대한 대답이에요.','대화 「토요일 오후의 약속」'),
  mc('“Let’s play together sometime.”\n에릭은 무엇을 하자고 하나요?','언젠가 함께 배드민턴을 치자고',['함께 쿠키를 굽자고','지금 집에 가자고'],'Let’s ~ ~하자 / sometime 언젠가','대화 「토요일 오후의 약속」'),
  mc('“How about three o’clock in front of the gym?”\n두 사람은 어디에서 만나나요?','체육관 앞',['체육관 뒤','공원 앞'],'in front of ~ 앞에서','대화 「토요일 오후의 약속」')],
 ldtest:()=>[3,6,10,14].map(i=>mean(dl(),i,'무슨 뜻일까요?')).concat([
  mc('새 기타가 있는 사람은?','민호',['지아','유나'],'I have a new guitar.','누구일까요?'),
  mc('언니와 함께 배드민턴을 치는 사람은?','유나',['에릭','지아'],'My sister plays it with me.','누구일까요?'),
  mc('지아가 민호에게 준 것은?','꽃 모양 쿠키',['노란 꽃','빵'],'This flower cookie is for you.','내용 알기'),
  mc('유나와 에릭은 언제 만나나요?','토요일 오후',['토요일 아침','일요일 오후'],'this Saturday afternoon','내용 알기')]),
 lflow:()=>[
  mc('소라는 누구와 함께 사나요?','할아버지',['할머니','이모'],'I live with my grandpa.','글의 흐름'),
  mc('할아버지는 아침마다 무엇을 하시나요?','공원에서 달리신다',['커피를 드신다','노래를 하신다'],'runs in the park every morning','글의 흐름'),
  mc('경기가 끝나면 할아버지는 왜 국수를 요리하시나요?','둘 다 배가 고파서',['나비가 좋아해서','소라의 생일이라서'],'we are hungry, so he cooks noodles','글의 흐름'),
  mc('나비는 누구인가요?','소라네 고양이',['소라의 친구','음악 선생님'],'Nabi, our cat','글의 흐름'),
  mc('나비가 좋아하는 것은?','음악',['장난감','우유'],'she likes music','글의 흐름')],
 lsent:()=>[0,1,2,4,5,8,12,13].map(i=>mean(S,i,'무슨 뜻일까요?')),
 lcheck:()=>Qs.check().slice(0,8),
 lphr:()=>[['He is very strong.','그는 힘이 아주 세다.',['그는 힘이 세지 않다.','그는 힘이 아주 세니?'],'is ~하다, ~이다'],['They are in the park.','그들은 공원에 있다.',['그들은 공원에 없다.','그들은 공원에 있니?'],'be동사 뒤에 장소가 오면 ‘~에 있다’예요.'],['We aren’t a big family.','우리는 대가족이 아니다.',['우리는 대가족이다.','우리는 대가족이니?'],'aren’t = are not ~이 아니다'],['Is she a teacher?','그녀는 선생님이니?',['그녀는 선생님이다.','그녀는 선생님이 아니다.'],'be동사가 맨 앞에 오면 묻는 문장이에요.'],['Grandpa plays the guitar.','할아버지는 기타를 치신다.',['할아버지는 기타를 치지 않으신다.','할아버지는 기타를 치시니?'],'plays 치다, 연주하다'],['He doesn’t drink coffee.','그는 커피를 마시지 않는다.',['그는 커피를 마신다.','그는 커피를 마시니?'],'doesn’t ~하지 않는다'],['Does she like toys?','그녀는 장난감을 좋아하니?',['그녀는 장난감을 좋아한다.','그녀는 장난감을 좋아하지 않는다.'],'Does가 맨 앞에 오면 묻는 문장이에요.'],['I don’t mind.','나는 신경 쓰지 않는다.',['나는 신경 쓴다.','너는 신경 쓰니?'],'don’t ~하지 않는다']].map(([q,a,w,n])=>mc(q,a,w,n,'무슨 뜻일까요?')),
 lorder:()=>[['우리는 배고프다.',['We','are','hungry.'],'we 뒤에는 are'],['그들은 선수가 아니다.',['They','are','not','players.'],'be동사 + not ~이 아니다'],['너는 학생이니?',['Are','you','a student?'],'be동사를 맨 앞에 써요.'],['우리 누나는 기타를 친다.',['My sister','plays','the guitar.'],'누가 + 하다 + 무엇을'],['그는 커피를 마시지 않는다.',['He','doesn’t','drink','coffee.'],'doesn’t 뒤에는 동사의 원래 모양'],['그녀는 음악을 좋아하니?',['Does','she','like','music?'],'Does + 누가 + 동사의 원래 모양 ~?']].map(([q,t,n])=>or(q,t.join(' '),t,n)),
 lright:()=>[
  mc('내 이름은 소라이다.\nMy name ____ Sora.','is',['are'],'My name은 it으로 바꿀 수 있어서 is예요.','알맞은 말은?'),
  mc('나는 배고프다.\nI ____ hungry.','am',['is'],'I 뒤에는 am을 써요.','알맞은 말은?'),
  mc('나는 할아버지와 함께 산다.\nI ____ with my grandpa.','live',['lives'],'I 뒤에는 동사의 원래 모양을 써요.','알맞은 말은?'),
  mc('그는 공원에서 달린다.\nHe ____ in the park.','runs',['run'],'he, she, it 뒤에는 동사에 -s를 붙여요.','알맞은 말은?'),
  mc('그는 커피를 마시지 않는다.\nHe ____ drink coffee.','doesn’t',['don’t'],'he, she, it 뒤에는 doesn’t예요.','알맞은 말은?'),
  mc('그녀는 장난감을 좋아하니?\n____ she like toys?','Does',['Is'],'‘좋아하다’ 같은 일반동사는 Do나 Does로 물어요.','알맞은 말은?')],
 hform:()=>[['listen 듣다 → 들어 주는 사람','listener'],['play 연주하다 → 연주자','player'],['teach 가르치다 → 선생님','teacher'],['bake 굽다 → 빵집','bakery'],['free 자유로운 → 자유롭게','freely'],['strong 강한 → 강하게','strongly']].map(([q,a])=>ty(q,a,'','형태를 바꿔 써요')),
 hword:()=>wrt().slice(0,40).map(wl),
 htest:()=>wrt().slice(0,30).map(wl),
 hfill:()=>Qs.fill().map((q,i)=>{const w=word(q.a);return i<11?more(ty(q.q,q.a,w.n,'우리말 뜻: '+w.ko),w):more(ty(q.q,q.a,w.ko,'영어 풀이에 맞는 낱말을 써요','글자 수  '+len(q.a)),w);}),
 hdfill:()=>Qs.dfill().map(noh),
 hdwrite:()=>[['나는 새 기타가 있어. (have, new)','I have a new guitar.'],['(그것은) 냄새가 정말 좋다. (smell, so, good)','It smells so good.'],['너 정말 잘 굽는다. (bake, so)','You bake so well.'],['네가 가장 좋아하는 운동은 뭐야? (what, favorite)',['What is your favorite sport?','What’s your favorite sport?','What is your favourite sport?','What’s your favourite sport?','What sport is your favorite?']],['언젠가 함께 치자. (let’s, play, sometime)',['Let’s play together sometime.','Let us play together sometime.','Let’s play sometime together.','Sometime, let’s play together.']],['이번 토요일 오후에 시간 있어? (free, this)',['Are you free this Saturday afternoon?','This Saturday afternoon, are you free?']]].map(([q,a])=>ty(q,a,'','괄호 안의 말을 써서 문장을 완성해요 (모양을 바꿔야 할 수도 있어요)')),
 hpwrite:()=>Qs.pwrite().concat([
  ty('Is Sora’s grandpa strong?',['Yes, he is.','Yes, Sora’s grandpa is.','Yes, he is strong.','Yes, he’s strong.','Yes, he is very strong.','Yes, he’s very strong.','Yes, Sora’s grandpa is strong.','Yes, Sora’s grandpa is very strong.','Yes.'],'Is로 물으면 is로 답해요.','질문에 영어로 답하세요'),
  ty('Does Sora’s grandpa drink coffee?',['No, he doesn’t.','No, he does not.','No, Sora’s grandpa doesn’t.','No, Sora’s grandpa does not.','No, he doesn’t drink coffee.','No, he does not drink coffee.','No, Sora’s grandpa doesn’t drink coffee.','No, Sora’s grandpa does not drink coffee.','No, he doesn’t, but he loves milk.','No.'],'Does로 물으면 does나 doesn’t로 답해요.','질문에 영어로 답하세요'),
  ty('나비는 우리 앞에 앉아서 듣는다. (Nabi, sit, in front of, listen)',['Nabi sits in front of us and listens.','Nabi sits in front of us and she listens.','Nabi sits and listens in front of us.'],'sits와 listens 둘 다 -s를 붙여요.','우리말에 맞게 쓰세요'),
  ty('우리 집은 사랑으로 가득하다. (our home, full, love)',['Our home is full of love.','Our home’s full of love.'],'be full of ~로 가득하다','우리말에 맞게 쓰세요')]),
 hkey:()=>Qs.key().map(noh),
 hgram:()=>[
  mc('어법상 틀린 문장은?','My brother don’t like carrots.',['My parents are at home.','Does your aunt live here?','Tom and I play chess.'],'My brother는 he로 바꿀 수 있어서 doesn’t를 써야 해요.','심화'),
  mc('빈칸에 들어갈 말이 나머지와 다른 것은?','____ they your friends?',['____ you like music?','____ they live here?','____ we have a test today?'],'뒤에 일반동사가 없으니 Are예요. 나머지는 모두 Do예요.','심화'),
  mc('My sister ____ TV, but I ____ books.','watches – read',['watch – read','watches – reads','watch – reads'],'watch는 -ch로 끝나서 -es를 붙여요. I 뒤에는 동사원형이에요.','빈칸에 차례로 알맞은 것은?'),
  mc('A: Are you and Yuna in the same class?\nB: ____','Yes, we are.',['Yes, I am.','Yes, they are.','Yes, we do.'],'‘너와 유나’를 물었으니 ‘우리(we)’로 답해요.','알맞은 대답은?'),
  mc('Kevin gets up early.\n부정문으로 바르게 바꾼 것은?','Kevin doesn’t get up early.',['Kevin doesn’t gets up early.','Kevin don’t get up early.','Kevin isn’t get up early.'],'doesn’t 뒤에는 동사원형을 써요.','심화'),
  mc('like의 뜻이 나머지와 다른 것은?','He runs like the wind.',['I like my grandpa.','They like green tea.','Do you like cats?'],'‘바람처럼’이라는 뜻이에요. 나머지는 ‘좋아하다’예요.','심화')],
 hgwrite:()=>Qs.gwrite().concat([
  ty('I watch TV after dinner. (주어를 Mina로 바꾸어 다시 쓰기)',['Mina watches TV after dinner.','After dinner, Mina watches TV.'],'watch는 -ch로 끝나서 watches','조건에 맞게 쓰세요'),
  ty('Your father cooks well.','Does your father cook well?','Does + 주어 + 동사원형 ~?','묻는 문장(의문문)으로 바꾸세요'),
  ty('지수와 나는 야구를 좋아하지 않는다. (Jisu and I, like, baseball)','Jisu and I don’t like baseball.','Jisu and I는 we로 바꿀 수 있어서 don’t','우리말에 맞게 쓰세요'),
  ty('그녀는 간호사이고 병원에서 일한다. (a nurse, and, work, in a hospital)',['She is a nurse, and she works in a hospital.','She’s a nurse, and she works in a hospital.','She is a nurse and works in a hospital.','She’s a nurse and works in a hospital.'],'‘~이다’는 is, ‘일하다’는 works','우리말에 맞게 쓰세요')])
});
const PICK=`# 할아버지와 나
My name [is*/are] Sora, and I [lives/live*] with my grandpa. He is seventy years old, but he [are/is*] very strong. He gets up early and [runs*/run] in the park every morning. He [don’t/doesn’t*] drink coffee, but he loves milk. On weekends, we [play*/plays] tennis together. I often [miss*/misses] the ball, but he doesn’t [minds/mind*]. He just laughs and says, “Try again!” After the game, we [is/are*] hungry, so he cooks noodles.
# 우리 고양이 나비
Nabi, our cat, [is*/are] a member of our family, too. Her eyes [is/are*] green, and her tail is long. [Does*/Is] she like toys? No, she doesn’t, but she [likes*/like] music. In the evening, Grandpa [play/plays*] the guitar, and I sing. Nabi sits in front of us and listens. Sometimes she even [nod/nods*] her head, like a music teacher! [Are*/Do] we a big family? No, we aren’t, but our home is full of love.`;
const BLANK=`# 할아버지와 나
My [name] is Sora, and I live with my grandpa. He is seventy years [old], but he is very [strong]. He gets up [early] and runs in the [park] every morning. He doesn’t drink coffee, but he loves [milk]. On [weekends], we play tennis [together]. I often miss the [ball], but he doesn’t [mind]. He just laughs and says, “Try [again]!” After the game, we are [hungry], so he cooks noodles.
# 우리 고양이 나비
Nabi, our cat, is a [member] of our family, too. Her [eyes] are green, and her [tail] is long. Does she like toys? No, she doesn’t, but she likes music. In the [evening], Grandpa plays the [guitar], and I sing. Nabi sits in [front] of us and listens. Sometimes she even [nods] her head, like a music [teacher]! Are we a big family? No, we aren’t, but our home is [full] of love.`;
const HBLANK=['I [live] with|I live with','and [runs] in|and runs in','[drink] coffee|drink coffee','I [often] [miss] the|I often miss the','just [laughs] and|just laughs and','he [cooks] noodles|he cooks noodles','Nabi [sits] in|Nabi sits in','she [even] |she even '].reduce((t,x)=>{const [a,b]=x.split('|');return t.replace(b,a);},BLANK);
const FIX=`# 지문 1 · 지금의 이야기(현재)예요 · 어법상 틀린 곳 다섯 군데
My name is Sora, and I [lives=live=주어가 I라서 -s를 붙이지 않는다] with my grandpa. He is seventy years old, but he [are=is=주어 he] very strong. He gets up early and [run=runs=gets와 똑같이 -s를 붙인다] in the park every morning. He [don’t=doesn’t/does not=주어 He] drink coffee, but he loves milk. On weekends, we [plays=play=주어 we] tennis together. I often miss the ball, but he doesn’t mind. He just laughs and says, “Try again!” After the game, we are hungry, so he cooks noodles.
# 지문 2 · 어법상 틀린 곳 세 군데와 내용이 맞지 않는 낱말 두 개
Nabi, our cat, [are=is=Nabi는 she로 바꿀 수 있어서 is] a member of our family, too. Her eyes are [blue=green=초록색 눈], and her tail is long. [Is=Does=일반동사 like가 있는 의문문] she like toys? No, she doesn’t, but she likes music. In the evening, Grandpa plays the [piano=guitar=할아버지는 기타를 치신다], and I sing. Nabi sits in front of us and listens. Sometimes she even [nod=nods=주어 she] her head, like a music teacher! Are we a big family? No, we aren’t, but our home is full of love.`;

/* ===== 단계 ===== */
const MID=[
{t:'어휘',d:'워크북 2~7쪽 · 55개',s:[
 ['단어 보기','발음을 듣고 뜻을 가려 봐요','2~4쪽',()=>vList()],
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~4쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','5쪽',()=>pairs(SYN)],
 ['뜻 보고 쓰기','첫 글자를 보고 영어로 써요 · 21문제','6~7쪽',()=>quiz('write')],
 ['문장·영어 풀이','문장과 영영풀이에 맞는 낱말을 골라요 · 19문제','3~7쪽',()=>quiz('fill')],
 ['어휘 시험','80점이면 통과 · 20문제','전체',()=>quiz('vtest',80)]]},
{t:'대화문',d:'새로 쓴 대화 2개',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['핵심 표현','안부를 묻고, 함께 하자고 제안하는 말 · 4문제','새로 씀',()=>quiz('dexp')],
 ['대화 빈칸','들은 말을 써요 · 8문제','새로 씀',()=>quiz('dfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화문 시험','80점이면 통과 · 10문제','새로 씀',()=>quiz('dtest',80)]]},
{t:'본문',d:'My Grandpa and Our Cat · 새로 쓴 지문',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['끊어 읽고 해석하기','빗금대로 끊어 읽고 우리말을 맞춰요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 4문제','새로 씀',()=>quiz('pwrite')],
 ['지문 빈칸 완성','첫 글자를 보고 21곳을 채워요','새로 씀',()=>blank()]]},
{t:'문법',d:'be동사 현재형 · 일반동사 현재형 · 워크북 15~17쪽',s:[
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
{t:'본문',d:'My Grandpa and Our Cat · 내용 파악 위주',s:[
 ['듣고 읽기','문장마다 해석을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','누가 무엇을 왜 하는지 · 5문제','새로 씀',()=>quiz('lflow')],
 ['끊어 읽고 해석하기','우리말 조각을 순서대로 눌러요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['문장 뜻 고르기','셋 가운데 알맞은 뜻을 골라요 · 8문제','새로 씀',()=>quiz('lsent')],
 ['내용 확인','○✕로 답해요 · 8문제','새로 씀',()=>quiz('lcheck')]]},
{t:'문법',d:'쓰지 않고 고르고 순서 맞추기',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','9·11·13·16쪽',()=>gram()],
 ['무슨 뜻일까','‘~이다, ~하지 않는다, ~하니?’를 가려요 · 8문제','새로 씀',()=>quiz('lphr')],
 ['순서 맞추기','낱말 조각을 눌러 문장을 만들어요 · 6문제','새로 씀',()=>quiz('lorder')],
 ['맞는 말 고르기','둘 가운데 하나를 골라요 · 6문제','새로 씀',()=>quiz('lright')]]}];
/* 상: 첫 글자 힌트 없이, 문장 쓰기와 심화 문제를 더함 */
const HI=[
{t:'어휘',d:'55개 전부 · 첫 글자 힌트 없음',s:[
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~4쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','5쪽',()=>pairs(SYN)],
 ['형태 바꾸기','사람·장소를 나타내는 말, ‘~하게’로 바꿔 써요 · 6문제','5쪽',()=>quiz('hform')],
 ['뜻 보고 쓰기','글자 수만 보고 써요 · 40문제','2~7쪽',()=>quiz('hword')],
 ['문장·영어 풀이 쓰기','보기 없이 직접 써요 · 19문제','3~7쪽',()=>quiz('hfill')],
 ['어휘 시험','쓰기 30문제 · 90점이면 통과','전체',()=>quiz('htest',90)]]},
{t:'대화문',d:'대화 2개 · 문장 쓰기까지',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['대화 빈칸','힌트 없이 써요 · 8문제','새로 씀',()=>quiz('hdfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화 영작','우리말을 보고 문장을 써요 · 6문제','새로 씀',()=>quiz('hdwrite')],
 ['대화문 시험','10문제 · 90점이면 통과','새로 씀',()=>quiz('dtest',90)]]},
{t:'본문',d:'My Grandpa and Our Cat · 서술형 강화',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 8문제','새로 씀',()=>quiz('hpwrite')],
 ['지문 빈칸 완성','힌트 없이 30곳을 채워요','새로 씀',()=>blank(true)]]},
{t:'문법',d:'be동사 현재형 · 일반동사 현재형 · 심화',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','9·11·13·16쪽',()=>gram()],
 ['지문 속 핵심문법','힌트 없이 완성해요 · 8문제','새로 씀',()=>quiz('hkey')],
 ['어법 고르기','지문을 읽으며 16곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['심화 문제','시험에 나오는 어려운 유형 · 6문제','새로 씀',()=>quiz('hgram')],
 ['문법 서술형','문장 바꾸기와 영작 · 8문제','새로 씀',()=>quiz('hgwrite')]]}];
const LV={lo:{n:'🌱 하 · 기초',st:LO,m:'단어 30개 · 영어 쓰기 없음 · 통과 70점'},mid:{n:'🌿 중 · 기본',st:MID,m:'단어 55개 · 첫 글자 힌트를 보고 쓰기 · 통과 80점'},hi:{n:'🌳 상 · 심화',st:HI,m:'단어 55개 · 힌트 줄이고 문장 쓰기 추가 · 통과 90점'}};
const total=l=>LV[l].st.flatMap(x=>x.s).reduce((n,y)=>{const f=y[3].toString(),m=f.match(/quiz\('(\w+)'/);return n+(m?Qs[m[1]]().length:/blank\(true/.test(f)?30:/blank/.test(f)?21:/pick/.test(f)?16:/fix/.test(f)?10:/pairs\(\[/.test(f)?15:/pairs/.test(f)?10:0);},0);
const SYN=[['뜻이 같은 말',[['yummy','delicious'],['all the time','always'],['on weekends','every weekend'],['How’s it going?','How are you doing?'],['feel all right','feel OK']]],['뜻이 반대인 말',[['strong','weak'],['sad','happy'],['in front of','behind'],['laugh','cry'],['good','bad']]]];
const GRAM=`<div class="card"><b>핵심문법 ① be동사 현재형 am / are / is</b><div class="gr"><b>~이다, ~하다, ~에 있다</b><br>I → am &nbsp; · &nbsp; you, we, they → are &nbsp; · &nbsp; he, she, it → is</div><p><b>He is very strong.</b> 그는 힘이 아주 세다.<br><b>Her eyes are green.</b> 그녀의 눈은 초록색이다.</p><p>주어를 he, she, it으로 바꿀 수 있으면 is예요. (my name → it, my grandpa → he)<br>둘 이상이면 are예요. (her eyes → they, Jisu and I → we)</p><p>· 부정문: be동사 + not &nbsp; <b>We are not (aren’t) a big family.</b><br>· 의문문: be동사 + 주어 ~? &nbsp; <b>Is she a teacher?</b> – Yes, she is. / No, she isn’t.<br>· you and Yuna(너와 유나)로 물으면 we로 답해요. &nbsp; – Yes, we are.</p></div>
 <div class="card"><b>핵심문법 ② 일반동사 현재형</b><div class="gr"><b>be동사가 아닌, 움직임이나 마음을 나타내는 동사</b><br>I, you, we, they → 원래 모양 그대로 (run)<br>he, she, it → 동사에 -s나 -es (runs)</div><p><b>I sing.</b> 나는 노래한다. &nbsp; <b>Grandpa plays the guitar.</b> 할아버지는 기타를 치신다.</p><p>· 대부분 -s: gets, runs, likes<br>· -o, -s, -x, -ch, -sh로 끝나면 -es: goes, watches<br>· 자음 + y로 끝나면 y를 i로 바꾸고 -es: study → studies<br>· have는 has</p><p>· 부정문: don’t / doesn’t + 동사원형(동사의 원래 모양)<br><b>He doesn’t drink coffee.</b> ○ &nbsp; He doesn’t drinks coffee. ✕</p><p>· 의문문: Do / Does + 주어 + 동사원형 ~?<br><b>Does she like toys?</b> – Yes, she does. / No, she doesn’t.</p><p>구별하기: like는 ‘좋아하다’도 되고 ‘~처럼’도 돼요.<br><b>She likes music.</b> 그녀는 음악을 좋아한다. &nbsp; <b>like a music teacher</b> 음악 선생님처럼</p></div>`;
/* 음원: 단어 w00~, 대화 d0-0~, 본문 s00~ (차례대로) */
const AUDIO={};const no=i=>String(i).padStart(2,'0');
ALL.forEach((w,i)=>AUDIO[w.en]='w'+no(i));D.forEach((d,i)=>d.l.forEach((x,k)=>AUDIO[x[1]]=`d${i}-${k}`));S.forEach((x,i)=>AUDIO[x[0]]='s'+no(i));
return { W, D, S, Qs, PICK, BLANK, HBLANK, FIX, GRAM, SYN, LV, total, groups, AUDIO, audioBase: 'naesin-audio/m1-donga1/' };
} });
