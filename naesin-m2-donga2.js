/* 심쿵에듀 내신대비 단원 자료: 동아(윤정미) 중2 2과
   우리 워크북 「중2 동아 본문학습 2과」의 단어와, 새로 쓴 지문(The Wrong Chat Room)·대화문·문제예요. 교과서 원문은 넣지 않아요.
   화면은 naesin-study.js 가 그려요. */
'use strict';
window.NS_PACKS = window.NS_PACKS || [];
NS_PACKS.push({ id: 'donga-m2-2', book: '동아(윤정미)', grade: '중2', lesson: '2과', title: '철자 묻기 · 되물어 확인하기 · 문자로 소통하기', passage: 'The Wrong Chat Room · 잘못 들어간 대화방',
  book_parts: { 어휘: [3, 4, 5, 7], 대화문: [2, 6], 문법: [20, 21, 22], 본문: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 23] }, make(E) {
const { shuf, mc, ox, ty, or, wr, vList, memo, pairs, quiz, talk, read, blank, gram, pick, fix } = E;
const W = [
['대화문 어휘',2,`sign up for|~을 신청하다|sign up for a class 수업을 신청하다
last name|성 (이름의 성)|first name 이름
list|명단, 목록|on the list 명단에
spell|철자를 말하다|spelling 철자
begin with|~로 시작하다|begin – began – begun
look for|~을 찾다|look for a key 열쇠를 찾다
airport|공항|at the airport 공항에서
flight|비행, 항공편|fly 날다, 비행기를 타고 가다
closest|가장 가까운|close – closer – closest
dish|요리, 음식|‘접시’라는 뜻도 있다
be all set|준비가 다 되다|= be ready
gate|탑승구, 문|at the gate 탑승구에서
Got it.|알겠습니다.|= I understand.
expect to|~할 것을 예상하다|to 뒤에 동사원형
say goodbye to|~에게 작별 인사를 하다|say – said
capital|수도|the capital of Korea 한국의 수도
get married|결혼하다|marry 결혼하다
wedding|결혼식|go to a wedding 결혼식에 가다
simple|간단한, 단순한|simply 간단히
focus on|~에 집중하다|on 뒤에 명사나 동명사`],
['본문 어휘 ①',3,`texting|문자 보내기|text 문자를 보내다, 문자
main|주된, 가장 중요한|the main idea 가장 중요한 생각
communication|의사소통|communicate 의사소통하다
these days|요즘|= nowadays
especially|특히|강조하고 싶은 말 앞에 쓴다
through|~을 통해|through texting 문자를 통해
useful|유용한|use 사용하다 + -ful
tip|조언, 비결|= advice
following|다음의|the following answer 다음과 같은 답
text message|문자 메시지|message 메시지, 전갈
a little longer|조금 더 오래|long – longer
correctly|제대로, 정확하게|correct 정확한, 고치다
probably|아마도|Probably not. 아마 아닐 거야.
expression|표현|express 표현하다
however|하지만, 그러나|앞뒤 내용이 반대일 때
be careful with|~을 조심하다|carefully 조심스럽게
such|그런, 그러한|such words 그런 말들
meaning|의미, 뜻|mean 의미하다`],
['본문 어휘 ②',4,`emoji|이모지, 그림 문자|복수형 emojis (emoji도 쓴다)
differently|다르게|different 다른 + -ly
gift|선물|= present
later|나중에, 후에|late 늦은
guess|추측하다, ~인 것 같다|I guess (that) ~
not only ~ but also|~뿐만 아니라 …도|강조하는 말은 but also 뒤에 온다
facial expression|얼굴 표정|face 얼굴 / facial 얼굴의
body language|몸짓 언어|language 언어
instead|대신에|instead of ~ 대신에
louder|더 크게|loud – louder
in the same way|같은 방식으로|way 방식, 길
in addition|게다가|= also, besides
pick up the phone|전화를 걸다, 전화를 받다|pick up 집어 들다
behind one’s back|~가 없는 데서, 몰래|behind my back 나 몰래
apologize to|~에게 사과하다|apology 사과 (명사)
say to oneself|혼잣말하다, 속으로 생각하다|say to myself 나 혼자 말하다
casual|평상시의, 가벼운|↔ formal 격식을 차린
misunderstanding|오해|misunderstand 오해하다
sensitive|민감한, 예민한|sensitive skin 민감한 피부
issue|문제, 사안|social issues 사회 문제`]
].map(([t,p,s])=>({t,p,w:s.split('\n').map(l=>{const [en,ko,n]=l.split('|');return {en,ko,n};})}));
const ALL = W.flatMap(g=>g.w);

const D = [
{t:'수민이와 콜 선생님',f:'철자 묻고 답하기 · 알겠다고 말하기',l:[
 ['Sumin','Hello. I want to sign up for the cooking class.','안녕하세요. 저는 요리 수업을 신청하고 싶어요.'],
 ['Mr. Cole','Sure. What’s your last name?','그래요. 성이 뭐예요?'],
 ['Sumin','It’s Cheon.','천이에요.'],
 ['Mr. Cole','How do you spell that?','그건 철자가 어떻게 되나요?'],
 ['Sumin','C-H-E-O-N. It begins with a C.','C-H-E-O-N이에요. C로 시작해요.'],
 ['Mr. Cole','Got it. You’re all set. We’ll make a simple egg dish first.','알겠어요. 신청이 다 됐어요. 우리는 먼저 간단한 달걀 요리를 만들 거예요.'],
 ['Sumin','Great! I expect to learn a lot.','좋아요! 많이 배울 거라고 기대해요.'],
 ['Mr. Cole','See you on Saturday. Don’t forget your apron!','토요일에 만나요. 앞치마 잊지 말아요!']]},
{t:'공항에서 온 전화',f:'되물어 확인하기 · 다시 말해 달라고 부탁하기',l:[
 ['Ryan','Hi, Ella! Where are you now?','안녕, 엘라! 지금 어디야?'],
 ['Ella','I’m at the airport. My flight leaves at six.','공항이야. 내 비행기는 여섯 시에 떠나.'],
 ['Ryan','Did you say six? It’s so noisy there.','여섯 시라고 말했어? 거기 너무 시끄럽다.'],
 ['Ella','Yes, six in the evening. I’m going to Wellington, the capital of New Zealand.','응, 저녁 여섯 시. 나는 뉴질랜드의 수도인 웰링턴에 가.'],
 ['Ryan','Wow! Why are you going there?','와! 거기에 왜 가는데?'],
 ['Ella','My uncle will get married there on Sunday.','삼촌이 일요일에 거기서 결혼하셔.'],
 ['Ryan','Can you say that again? I didn’t hear the last part.','다시 말해 줄래? 마지막 부분을 못 들었어.'],
 ['Ella','My uncle’s wedding is on Sunday. Oh, I have to go to my gate now!','삼촌의 결혼식이 일요일이야. 아, 나 이제 탑승구로 가야 해!']]}];

const S = [
['These days, the members of our drama club share ideas mostly through texting.','요즘 우리 연극 동아리 부원들은 주로 문자를 통해 아이디어를 나눈다.','주어는 the members(복수)라서 share / through ~을 통해'],
['Last week, we planned a surprise party for our teacher, Ms. Han.','지난주에 우리는 한 선생님을 위한 깜짝 파티를 계획했다.','쉼표(,): our teacher = Ms. Han (동격)'],
['I wanted everyone to bring a small gift.','나는 모두가 작은 선물을 가져오기를 바랐다.','want + 목적어 + to부정사 (목적어)가 ~하기를 원하다',2],
['“Do you know what Ms. Han likes?” I typed.','“한 선생님이 무엇을 좋아하시는지 아니?”라고 나는 입력했다.','의문사 + 주어 + 동사: what Ms. Han likes (what does Ms. Han like ✕)',1],
['Soon, I got the following answer: “I like green tea. But why?”','곧 나는 다음과 같은 답을 받았다. “나는 녹차를 좋아한단다. 그런데 왜?”','following 다음의 / got: get의 과거형'],
['It was from Ms. Han!','그것은 한 선생님에게서 온 것이었다!','from ~에게서 (온)'],
['Then I saw where my question was.','그때 나는 내 질문이 어디에 있는지 보았다.','의문사 + 주어 + be동사: where my question was (where was my question ✕)',1],
['It was in the class chat room, not in the club chat room.','그것은 동아리 대화방이 아니라 반 대화방에 있었다.','It = my question'],
['My face turned red, and I didn’t know what I should do.','내 얼굴은 빨개졌고, 나는 무엇을 해야 할지 몰랐다.','turn + 형용사 ~하게 변하다 / 의문사 + 주어 + 조동사 + 동사원형 (what should I do ✕)',1],
['“I want you to stay calm,” my friend Bora told me.','“네가 침착하면 좋겠어.”라고 내 친구 보라가 나에게 말했다.','want + 목적어 + to부정사 / stay + 형용사 ~한 상태로 있다',2],
['She didn’t want me to hide my mistake, so I told the club everything.','보라는 내가 실수를 숨기기를 원하지 않았고, 그래서 나는 동아리에 모든 것을 말했다.','목적어 자리라서 I가 아니라 me / hide 숨기다',2],
['They were not angry, and we made a new plan together.','부원들은 화를 내지 않았고, 우리는 함께 새로운 계획을 세웠다.','They = 동아리 부원들 / make a plan 계획을 세우다'],
['We wanted Ms. Han to laugh, too, so we wrote a short play about my mistake.','우리는 한 선생님도 웃으시기를 바라서 내 실수에 관한 짧은 연극을 썼다.','want + 목적어 + to부정사 / play는 여기서 ‘연극’',2],
['On the day of the party, we performed it and gave her a box of green tea.','파티 날에 우리는 그것을 공연하고 선생님께 녹차 한 상자를 드렸다.','give + 사람 + 사물 ~에게 …을 주다 / it = 짧은 연극'],
['Her facial expression was better than any emoji.','선생님의 얼굴 표정은 어떤 이모지보다도 더 좋았다.','비교급 + than ~보다 더 …한 / facial 얼굴의'],
['“Now I know why you asked that question,” she said with a big smile.','“네가 왜 그 질문을 했는지 이제 알겠구나.”라고 선생님은 활짝 미소 지으며 말씀하셨다.','의문사 + 주어 + 동사: why you asked (why did you ask ✕)',1],
['Now, I always check who is in the chat room before I send a message.','이제 나는 메시지를 보내기 전에 누가 대화방에 있는지 항상 확인한다.','who가 주어라서 바로 뒤에 동사 is가 온다 / before ~하기 전에',1]];

const word=en=>ALL.find(w=>w.en===en);
/* 다르게 써도 맞는 말 */
const ALSO={'sign up for':['apply for','register for'],'last name':['family name','surname'],'begin with':['start with'],'look for':['search for','seek'],flight:['flying'],closest:['nearest'],dish:['food'],'be all set':['be ready','be set'],'Got it.':['I got it.','I understand.','I see.'],'say goodbye to':['say bye to','say good-bye to'],capital:['capital city'],'get married':['marry'],wedding:['wedding ceremony'],simple:['easy'],'focus on':['concentrate on'],
 texting:['text messaging'],main:['major','primary'],'these days':['nowadays'],especially:['particularly'],through:['via'],useful:['helpful'],tip:['advice'],following:['next'],'text message':['text'],'a little longer':['a bit longer','a little bit longer'],correctly:['properly','accurately','exactly'],probably:['perhaps','maybe','possibly'],however:['but'],'be careful with':['be careful of','be careful about','be cautious with'],
 emoji:['emojis'],gift:['present'],later:['afterwards','afterward','after'],misunderstanding:['miscommunication'],guess:['suppose'],'not only ~ but also':['not only ~ but','not only A but also B','not only A but B','not just ~ but also','not just ~ but','not just A but also B'],louder:['more loudly'],instead:['instead of'],'in the same way':['the same way'],'in addition':['besides','also','moreover'],'pick up the phone':['pick the phone up','answer the phone'],'behind one’s back':['behind my back','behind your back','behind someone’s back','behind his back','behind her back'],'apologize to':['apologise to','say sorry to'],'say to oneself':['say to myself','say to yourself','speak to oneself','speak to myself','speak to yourself','talk to oneself','talk to myself','talk to yourself','think to oneself','think to myself'],casual:['informal'],issue:['problem','matter']};
const more=(q,w)=>ALSO[w.en]?{...q,a:[].concat(q.a,ALSO[w.en])}:q, wk=w=>{const q=more(wr(w.ko,w.en),w);return {...q,h:(q.h||'').replace('~ _','~')};};
/* 뜻이 비슷한 말끼리는 서로 틀린 보기로 나오지 않게 해요 */
const NEAR=[['texting','text message'],['texting','communication'],['expression','facial expression'],['get married','wedding'],['facial expression','body language']];
const far=(w,x)=>x.ko!==w.ko&&!NEAR.some(p=>p.includes(w.en)&&p.includes(x.en));
const WHO=['The writer','He','She'];
const Qs = {
 write:()=>'gate|get married|expect to|say goodbye to|be all set|spell|begin with|dish|focus on|closest|these days|communication|behind one’s back|through|misunderstanding|guess|later|following|sensitive|in addition|main'.split('|').map(e=>wk(word(e))),
 fill:()=>[['We waited at the ____ for two hours because our plane was late.','airport',['list','dish','meaning']],['How do you ____ your name? Is it S-A-R-A or S-A-R-A-H?','spell',['guess','send','keep']],['Paris is the ____ of France.','capital',['airport','list','wedding']],['This ____ has rice, eggs, and onions in it.','dish',['gate','wedding','flight']],['My sister will wear a white dress at her ____.','wedding',['list','issue','meaning']],
  ['The game has only two rules. It is very ____.','simple',['sensitive','following','facial']],['This map is very ____ for visitors. It shows every street.','useful',['casual','sensitive','following']],['I like all sports, ____ baseball.','especially',['correctly','differently','louder']],['It was raining, so we didn’t play outside. We watched a movie ____.','instead',['differently','correctly','louder']],['I brought you a small ____ for your birthday. Open it!','gift',['issue','flight','meaning']],['This word is new to me. What is its ____?','meaning',['gift','gate','flight']]].map(([q,a,w])=>mc(q,a,w,'','빈칸에 알맞은 낱말은?')).concat(
  [['to tell someone that you are sorry','apologize to',['look for','sign up for','focus on']],['a wrong idea about another person’s words','misunderstanding',['communication','body language','gift']],['a trip on a plane','flight',['airport','gate','capital']],['to try to find something','look for',['begin with','focus on','sign up for']],['relaxed, not for special events','casual',['sensitive','useful','main']],['to give all your attention to one thing','focus on',['look for','begin with','sign up for']],['names or things written one after another','list',['tip','gift','gate']],['a small picture that shows a feeling in a message','emoji',['capital','wedding','dish']]].map(([q,a,w])=>mc(q,a,w,word(a).ko,'영어 풀이에 맞는 낱말은?'))),
 vtest:()=>{const L=shuf(ALL).slice(0,20);return L.map((w,i)=>i%2?wk(w):mc(w.en,w.ko,shuf(ALL.filter(x=>far(w,x))).slice(0,3).map(x=>x.ko),w.n,'알맞은 뜻은?'));},
 dexp:()=>[
  mc('상대의 이름을 어떻게 쓰는지 철자를 물을 때','How do you spell your name?',['What does your name mean?','Who gave you your name?','Do you like your name?'],'spell은 ‘철자를 말하다’라는 뜻이에요.','알맞은 말은?'),
  mc('들은 말이 ‘여섯 시’가 맞는지 되물어 확인할 때','Did you say six?',['Did you get up at six?','Do you have six?','Are you six years old?'],'Did you say ~? ~라고 말했어?','알맞은 말은?'),
  mc('잘 못 들어서 한 번 더 말해 달라고 할 때','Can you say that again?',['Can you do that alone?','Can you see that sign?','Can you say hello to her?'],'say that again 그것을 다시 말하다','알맞은 말은?'),
  mc('상대의 말을 알아들었다고 할 때','Got it.',['Not yet.','Look at it.','Forget it.'],'Got it.은 I understand.와 같은 뜻이에요.','알맞은 말은?')],
 dfill:()=>[
  ty('I want to ____ up for the cooking class.','sign','sign up for ~을 신청하다','저는 요리 수업을 신청하고 싶어요.','s _'),
  ty('How do you ____ that?',['spell','write'],'spell 철자를 말하다','그건 철자가 어떻게 되나요?','s _'),
  ty('It ____ with a C.',['begins','starts'],'begin with ~로 시작하다. 주어가 It이라 begins','C로 시작해요.','b _'),
  ty('Got it. You’re all ____.',['set','ready','done'],'be all set 준비가 다 되다','알겠어요. 신청이 다 됐어요.','s _'),
  ty('I ____ to learn a lot.',['expect','hope'],'expect to ~할 것을 예상하다, 기대하다','많이 배울 거라고 기대해요.','e _'),
  ty('My ____ leaves at six.',['flight','plane','airplane'],'flight 비행, 항공편','내 비행기는 여섯 시에 떠나.','f _'),
  ty('____ you say six? It’s so noisy there.','Did','Did you say ~? 들은 말을 확인할 때','여섯 시라고 말했어? 거기 너무 시끄럽다.','D _'),
  ty('My uncle’s ____ is on Sunday.','wedding','wedding 결혼식','삼촌의 결혼식이 일요일이야.','w _')],
 dorder:()=>D.map(d=>({k:'or',col:1,q:d.t,sub:'대화가 자연스럽게 이어지도록 순서대로 눌러요',a:d.l.map(x=>x[0]+': '+x[1]).join('\n'),t:d.l.map(x=>x[0]+': '+x[1]),n:''})),
 dtest:()=>[
  mc('A: What’s your last name?\nB: ____','It’s Yun. Y-U-N.',['It starts at nine.','I’m looking for my bag.','It’s my first time.'],'last name은 ‘성’이에요.','알맞은 대답은?'),
  mc('A: How do you spell your dog’s name?\nB: ____','It’s M-O-K-A.',['He’s four years old.','I like it very much.','He’s in the garden.'],'철자를 물었으니 글자를 하나씩 말해요.','알맞은 대답은?'),
  mc('A: The bus leaves at four.\nB: ____\nA: Yes, I did. Four o’clock.','Did you say four?',['Can you drive a bus?','Are you at the station?','Is the bus blue?'],'Yes, I did.로 답했으니 Did you ~?로 물어야 해요.','알맞은 말은?'),
  mc('A: ____\nB: Sure. I said, “Meet me at Gate 7.”','Can you say that again?',['Can you open the gate?','Can you call my sister?','Can you spell your name?'],'앞에서 한 말을 다시 해 주고 있어요.','알맞은 말은?'),
  mc('수민이가 신청한 것은?','요리 수업',['수영 수업','사진 수업','영어 캠프'],'I want to sign up for the cooking class.','대화 「수민이와 콜 선생님」'),
  mc('콜 선생님이 철자를 물어본 것은?','수민이의 성',['친구의 이름','학교의 이름','수업의 이름'],'What’s your last name? – It’s Cheon. – How do you spell that?','대화 「수민이와 콜 선생님」'),
  mc('엘라의 비행기가 떠나는 때는?','저녁 여섯 시',['아침 여섯 시','저녁 일곱 시','아침 일곱 시'],'Yes, six in the evening.','대화 「공항에서 온 전화」'),
  mc('엘라가 웰링턴에 가는 까닭은?','삼촌의 결혼식에 가려고',['친구의 생일을 축하하려고','그곳의 학교에 다니려고','새집을 구하려고'],'My uncle will get married there on Sunday.','대화 「공항에서 온 전화」'),
  mc('두 대화에서 모두 하는 일은?','들은 말을 정확히 알려고 묻기',['잘못한 일을 사과하기','길을 물어보기','음식을 주문하기'],'How do you spell that? / Did you say six?','두 대화를 떠올려 보세요'),
  mc('I expect ____ you again soon.','to see',['see','saw','to saw'],'expect to + 동사원형','알맞은 말은?')],
 flow:()=>[
  mc('동아리 부원들은 요즘 주로 어떻게 아이디어를 나누나요?','문자로',['전화로','편지로','만나서'],'mostly through texting','글의 흐름 ①'),
  mc('글쓴이가 모두에게 가져오기를 바란 것은?','작은 선물',['맛있는 간식','연극 의상','재미있는 책'],'I wanted everyone to bring a small gift.','글의 흐름 ②'),
  mc('파티 날 한 선생님이 받으신 것은?','녹차',['꽃','책','쿠키'],'gave her a box of green tea','글의 흐름 ③'),
  mc('This person answered the writer’s question in the class chat room.','Ms. Han',['Bora','a club member','the writer’s mom'],'It was from Ms. Han!','누구에 대한 설명일까요?'),
  mc('This person is the writer’s friend.','Bora',['Ms. Han','a new teacher','the writer’s sister'],'my friend Bora','누구에 대한 설명일까요?'),
  ty('The writer sent a question to the ____ chat room.','wrong','반 대화방에 잘못 보냈어요.','한 문단으로 요약하기','w _'),
  ty('Bora wanted the writer to stay ____.',['calm','cool'],'stay calm 침착하게 있다','한 문단으로 요약하기','c _'),
  ty('The club wrote a short play about the writer’s ____.','mistake','mistake 실수','한 문단으로 요약하기','m _'),
  ty('Now, the writer always checks the chat room ____ sending a message.','before','before ~하기 전에','한 문단으로 요약하기','b _')],
 chunk:()=>[['These days, / the members of our drama club / share ideas / mostly through texting.','요즘/우리 연극 동아리 부원들은/아이디어를 나눈다/주로 문자를 통해'],['I wanted everyone / to bring / a small gift.','나는 모두에게 바랐다/가져오기를/작은 선물을'],['My face turned red, / and I didn’t know / what I should do.','내 얼굴은 빨개졌다/그리고 나는 몰랐다/내가 무엇을 해야 할지'],['We wanted Ms. Han / to laugh, too, / so we wrote a short play / about my mistake.','우리는 한 선생님께 바랐다/선생님도 웃으시기를/그래서 짧은 연극을 썼다/내 실수에 관한'],['On the day of the party, / we performed it / and gave her / a box of green tea.','파티 날에/우리는 그것을 공연했다/그리고 선생님께 드렸다/녹차 한 상자를'],['Now, I always check / who is in the chat room / before I send a message.','이제 나는 항상 확인한다/누가 대화방에 있는지/메시지를 보내기 전에']].map(([q,a])=>({k:'or',q,a:a.split('/').join(' '),t:a.split('/'),n:a.split('/').join(' / '),sub:'영어 순서대로 우리말을 눌러요'})),
 check:()=>[ox('동아리 부원들은 주로 전화로 아이디어를 나눈다.','✕','mostly through texting'),ox('글쓴이는 모두가 작은 선물을 가져오기를 바랐다.','○','I wanted everyone to bring a small gift'),ox('한 선생님은 녹차를 좋아하신다.','○','“I like green tea.”'),ox('글쓴이의 질문은 동아리 대화방에 올라갔다.','✕','It was in the class chat room'),ox('보라는 글쓴이가 실수를 숨기기를 바랐다.','✕','She didn’t want me to hide my mistake'),ox('부원들은 글쓴이에게 화를 냈다.','✕','They were not angry'),ox('부원들은 파티 날에 짧은 연극을 공연했다.','○','we performed it'),ox('글쓴이는 이제 메시지를 보내기 전에 대화방에 누가 있는지 확인한다.','○','I always check who is in the chat room'),
  mc('It was in the class chat room, not in the club chat room. 에서 It은?','the writer’s question',['the green tea','the party','the small gift'],'글쓴이의 질문','가리키는 말 찾기'),
  mc('She didn’t want me to hide my mistake. 에서 She는?','Bora',['Ms. Han','the writer’s mom','a new member'],'글쓴이의 친구 보라','가리키는 말 찾기'),
  mc('They were not angry. 에서 They는?','the club members',['the teachers','the writer’s parents','Bora and Ms. Han'],'동아리 부원들','가리키는 말 찾기'),
  mc('On the day of the party, we performed it. 에서 it은?','the short play',['the green tea','the chat room','the question'],'실수에 관한 짧은 연극','가리키는 말 찾기'),
  mc('“Now I know why you asked that question.” 에서 that question은?','Do you know what Ms. Han likes?',['But why?','Who is in the chat room?','What should I do?'],'글쓴이가 반 대화방에 올린 질문','가리키는 말 찾기')],
 pwrite:()=>[
  ty('What did the writer want everyone to bring?',WHO.flatMap(p=>['gift','present'].map(g=>`${p} wanted everyone to bring a small ${g}.`)).concat(['A small gift.','A small present.','To bring a small gift.','To bring a small present.','Small presents.','The writer wanted everyone to bring small gifts.','He wanted everyone to bring small gifts.','She wanted everyone to bring small gifts.','Small gifts.','A gift.','A present.','The writer wanted everyone to bring a gift.','He wanted everyone to bring a gift.','She wanted everyone to bring a gift.','The writer wanted them to bring a small gift.','He wanted them to bring a small gift.','She wanted them to bring a small gift.']),'want + 목적어 + to부정사로 답해요. A small gift.도 정답이에요.','질문에 영어로 답하세요'),
  or('나는 네가 창문을 열기를 원한다.','I want you to open the window.',['I','want','you','to open','the window'],'want + 목적어 + to부정사'),
  ty('What did the club members give Ms. Han on the day of the party?',['They','The club members'].flatMap(p=>['gave her a box of green tea.','gave Ms. Han a box of green tea.','gave a box of green tea to her.','gave a box of green tea to Ms. Han.','gave her green tea.','gave Ms. Han green tea.','gave green tea to her.','gave green tea to Ms. Han.','gave a box of green tea to her on the day of the party.','gave a box of green tea to Ms. Han on the day of the party.','performed the play and gave her a box of green tea.','performed it and gave her a box of green tea.','gave her a box of green tea on the day of the party.','gave Ms. Han a box of green tea on the day of the party.'].map(x=>p+' '+x)).concat(['A box of green tea.','Green tea.','On the day of the party, they gave her a box of green tea.','On the day of the party, they gave Ms. Han a box of green tea.','On the day of the party, they performed it and gave her a box of green tea.','On the day of the party, they performed the play and gave her a box of green tea.']),'give의 과거형은 gave예요.','질문에 영어로 답하세요'),
  ty('나는 그가 왜 웃었는지 안다. (know, why, laugh)','I know why he laughed.','의문사 + 주어 + 동사: why he laughed','우리말에 맞게 쓰세요')],
 key:()=>[[3,'Ms. Han likes',0,'의문사 + 주어 + 동사. does가 없어지고 like가 likes로 바뀌어요.'],[6,'my question was',0,'의문사 + 주어 + be동사'],[8,'I should do',['I had to do','I must do'],'의문사 + 주어 + 조동사 + 동사원형'],[15,'you asked',0,'did가 없어지고 ask가 asked로 바뀌어요.'],[2,'to bring',0,'want + 목적어 + to부정사'],[9,'to stay',['to keep','to be','to remain'],'want + 목적어 + to부정사'],[10,'me to hide',0,'목적어 자리에는 I가 아니라 me를 써요.'],[12,'to laugh',['to smile'],'want + 목적어 + to부정사']].map(([i,a,b,n])=>ty(S[i][0].replace(a,a.split(' ').map(()=>'____').join(' ')),b?[a].concat(b):a,n,S[i][1],a.split(' ').map(x=>x[0]+' _').join('  '))),
 gwrite:()=>[
  ty('I don’t know. + Where does he live?','I don’t know where he lives.','does가 없어지고 live가 lives로 바뀌어요.','한 문장으로 연결하세요'),
  ty('Can you tell me? + When did the movie start?','Can you tell me when the movie started?','did가 없어지고 start가 started로 바뀌어요.','한 문장으로 연결하세요'),
  ty('나는 네가 나를 도와주기를 원한다. (want, help)','I want you to help me.','want + 목적어 + to부정사','우리말에 맞게 쓰세요'),
  ty('우리 엄마는 내가 일찍 자기를 원하신다. (my mom, want, go to bed)','My mom wants me to go to bed early.','My mom은 she로 바꿀 수 있어서 wants, 목적어 자리에는 me','우리말에 맞게 쓰세요')]
};
const CORE='sign up for,list,spell,begin with,airport,flight,dish,gate,capital,wedding,main,communication,these days,especially,useful,text message,correctly,expression,however,meaning,emoji,differently,gift,later,guess,instead,in the same way,apologize to,misunderstanding,sensitive'.split(',');
const core=()=>ALL.filter(w=>CORE.includes(w.en));
const groups=()=>E.lv()!=='lo'?W:W.map(g=>({...g,w:g.w.filter(w=>CORE.includes(w.en))}));
const say3=(w)=>({...mc(w.en,w.ko,shuf(core().filter(x=>far(w,x))).slice(0,2).map(x=>x.ko),w.n,'알맞은 뜻은?'),en:w.en});
const len=e=>e.replace(/[A-Za-z]/g,'_ ').trim();
const wl=w=>more(ty(w.ko,w.en,w.n,'영어로 써요','글자 수  '+len(w.en)),w);
const dl=()=>D.flatMap(d=>d.l).map(x=>[x[1],x[2]]);
/* 넷째 자리: 뒤 문제의 답이 비치는 말은 틀린 보기에서 빼요 */
const mean=(L,i,k,no)=>({...mc(L[i][0],L[i][1],shuf(L.filter(p=>p[1]!==L[i][1]&&!(no&&no.test(p[1])))).slice(0,2).map(p=>p[1]),'',k),en:L[i][0]});
const noh=q=>({...q,h:''});
Object.assign(Qs,{
 lmean:()=>shuf(core()).map((w,i)=>i<15?say3(w):mc(w.ko,w.en,shuf(core().filter(x=>far(w,x))).slice(0,2).map(x=>x.en),w.n,'알맞은 영어는?')),
 ltest:()=>shuf(core()).slice(0,15).map(say3),
 ldmean:()=>[0,1,3,6,8,9,13,14].map(i=>mean(dl(),i,'무슨 뜻일까요?')),
 ldcheck:()=>[
  mc('“I want to sign up for the cooking class.”\n수민이는 무엇을 하고 싶어 하나요?','요리 수업을 신청하기',['요리 수업을 그만두기','요리책을 사기'],'sign up for ~을 신청하다','대화 「수민이와 콜 선생님」'),
  mc('“How do you spell that?”\n콜 선생님은 무엇을 물었나요?','철자',['뜻','나이'],'spell 철자를 말하다','대화 「수민이와 콜 선생님」'),
  mc('“We’ll make a simple egg dish first.”\n먼저 무엇을 만드나요?','간단한 달걀 요리',['어려운 생선 요리','커다란 케이크'],'simple 간단한 / dish 요리','대화 「수민이와 콜 선생님」'),
  mc('“My flight leaves at six.”\n엘라의 비행기는 몇 시에 떠나나요?','여섯 시',['다섯 시','일곱 시'],'flight 비행, 항공편 / six 여섯','대화 「공항에서 온 전화」'),
  mc('“Can you say that again?”\n라이언은 엘라에게 무엇을 부탁하나요?','다시 말해 달라고',['다시 와 달라고','조용히 해 달라고'],'say that again 그것을 다시 말하다','대화 「공항에서 온 전화」'),
  mc('“I have to go to my gate now!”\n엘라는 이제 어디로 가야 하나요?','탑승구',['식당','결혼식장'],'gate 탑승구, 문','대화 「공항에서 온 전화」')],
 ldtest:()=>[5,7,10,12].map(i=>mean(dl(),i,'무슨 뜻일까요?',/요리|천이에요|C로|결혼|웰링턴|많이 배울/)).concat([
  mc('요리 수업에서 많이 배울 거라고 기대하는 사람은?','수민',['엘라','라이언'],'I expect to learn a lot.','누구일까요?'),
  mc('뉴질랜드의 수도에 가는 사람은?','엘라',['수민','콜 선생님'],'I’m going to Wellington, the capital of New Zealand.','누구일까요?'),
  mc('수민이의 성은 어떤 글자로 시작하나요?','C',['S','K'],'It begins with a C.','내용 알기'),
  mc('엘라의 삼촌은 언제 결혼하나요?','일요일',['금요일','토요일'],'My uncle’s wedding is on Sunday.','내용 알기')]),
 lflow:()=>[
  mc('동아리 부원들은 한 선생님을 위해 무엇을 계획했나요?','깜짝 파티',['가족 여행','요리 수업'],'we planned a surprise party','글의 흐름'),
  mc('글쓴이의 질문은 어디에 올라갔나요?','반 대화방',['동아리 대화방','가족 대화방'],'It was in the class chat room','글의 흐름'),
  mc('글쓴이의 얼굴은 왜 빨개졌나요?','한 선생님이 질문을 보셔서',['날씨가 너무 더워서','운동장을 오래 달려서'],'It was from Ms. Han!','글의 흐름'),
  mc('부원들은 글쓴이의 실수로 무엇을 만들었나요?','짧은 연극',['신나는 노래','만화책'],'we wrote a short play about my mistake','글의 흐름'),
  mc('글쓴이는 이제 메시지를 보내기 전에 무엇을 하나요?','대화방에 누가 있는지 확인한다',['보라에게 전화를 건다','휴대 전화를 끈다'],'I always check who is in the chat room','글의 흐름')],
 lsent:()=>[0,1,2,3,8,10,14,16].map(i=>mean(S,i,'무슨 뜻일까요?')),
 lcheck:()=>Qs.check().slice(0,8),
 lphr:()=>[['what she likes','그녀가 무엇을 좋아하는지',['그녀가 누구를 좋아하는지','그녀가 왜 좋아하는지'],'what 무엇을'],['where my question was','내 질문이 어디에 있었는지',['내 질문이 무엇이었는지','내 질문이 왜 있었는지'],'where 어디에'],['what I should do','내가 무엇을 해야 할지',['내가 언제 해야 할지','내가 왜 해야 할지'],'what 무엇을 / should ~해야 한다'],['why you asked','네가 왜 물었는지',['네가 무엇을 물었는지','네가 누구에게 물었는지'],'why 왜'],['I want to bring a gift.','나는 선물을 가져오고 싶다.',['나는 네가 선물을 가져오면 좋겠다.','나는 선물을 받고 싶다.'],'want 바로 뒤에 to가 오면 내가 하고 싶은 일이에요.'],['I want you to sit here.','나는 네가 여기 앉으면 좋겠다.',['나는 여기 앉고 싶다.','너는 내가 여기 앉기를 원한다.'],'want you to ~ 네가 ~하기를 원하다'],['She wants me to stay calm.','그녀는 내가 침착하기를 바란다.',['그녀는 침착해지고 싶어 한다.','나는 그녀가 침착하기를 바란다.'],'침착해야 하는 사람은 me(나)예요.'],['We wanted her to laugh.','우리는 그녀가 웃기를 바랐다.',['우리는 웃고 싶었다.','그녀는 우리가 웃기를 바랐다.'],'웃는 사람은 her(그녀)예요.']].map(([q,a,w,n])=>mc(q,a,w,n,'무슨 뜻일까요?')),
 lorder:()=>[['그가 어디에 사는지',['where','he','lives'],'의문사 + 누가 + 하다'],['네가 왜 웃었는지',['why','you','laughed'],'의문사 + 누가 + 하다'],['나는 그녀가 무엇을 원하는지 안다.',['I know','what','she','wants'],'what 뒤에 ‘누가 + 하다’가 와요.'],['나는 네가 오기를 원한다.',['I','want','you','to come'],'want + 누구 + to ~'],['그녀는 내가 기다리기를 원한다.',['She','wants','me','to wait'],'want + 누구 + to ~'],['우리는 선생님이 웃으시기를 바랐다.',['We','wanted','our teacher','to laugh'],'want + 누구 + to ~']].map(([q,t,n])=>or(q,t.join(' '),t,n)),
 lright:()=>[
  mc('나는 그가 어디에 있는지 안다.\nI know where ____.','he is',['is he'],'문장 안에 들어가면 의문사 뒤에 ‘누가’가 먼저 와요.','알맞은 말은?'),
  mc('너는 그녀가 무엇을 좋아하는지 아니?\nDo you know what she ____?','likes',['like'],'does가 없어지고 likes가 돼요.','알맞은 말은?'),
  mc('나는 네가 왜 물었는지 안다.\nI know why ____.','you asked',['did you ask'],'did를 쓰지 않고 asked로 써요.','알맞은 말은?'),
  mc('나는 모두가 선물을 가져오기를 바랐다.\nI wanted everyone ____ a gift.','to bring',['brought'],'want + 누구 + to ~','알맞은 말은?'),
  mc('보라는 내가 침착하기를 바란다.\nBora wants ____ to stay calm.','me',['I'],'want 바로 뒤에는 I가 아니라 me를 써요.','알맞은 말은?'),
  mc('우리는 그녀가 웃기를 바랐다.\nWe wanted her to ____.','laugh',['laughed'],'to 뒤에는 동사의 원래 모양을 써요.','알맞은 말은?')],
 hform:()=>[['communicate 의사소통하다 → 의사소통 (명사)','communication'],['express 표현하다 → 표현 (명사)','expression'],['mean 의미하다 → 의미 (명사)','meaning'],['face 얼굴 → 얼굴의 (형용사)','facial'],['correct 정확한 → 정확하게 (부사)','correctly'],['use 사용하다 → 유용한 (형용사)','useful']].map(([q,a])=>ty(q,a,'','형태를 바꿔 써요')),
 hword:()=>shuf(ALL).slice(0,40).map(wl),
 htest:()=>shuf(ALL).slice(0,30).map(wl),
 hfill:()=>{const X={capital:['capital city'],wedding:['wedding ceremony'],dish:['food'],simple:['easy'],useful:['helpful'],especially:['particularly'],gift:['present'],'apologize to':['apologise to'],'look for':['search for','seek'],casual:['informal'],'focus on':['concentrate on']};return Qs.fill().map((q,i)=>{const w=word(q.a),a=[q.a].concat(X[q.a]||[]);return i<11?ty(q.q,a,w.n,'우리말 뜻: '+w.ko):ty(q.q,a,w.ko,'영어 풀이에 맞는 낱말을 써요','글자 수  '+len(q.a));});},
 hdfill:()=>Qs.dfill().map(noh),
 hdwrite:()=>[['저는 요리 수업을 신청하고 싶어요. (want, sign up, the cooking class)','I want to sign up for the cooking class.'],['그건 철자가 어떻게 되나요? (how, spell, that)',['How do you spell that?','How do I spell that?','How can I spell that?','How is that spelled?','How is that spelt?','How’s that spelled?']],['많이 배울 거라고 기대해요. (expect, learn, a lot)',['I expect to learn a lot.','I’m expecting to learn a lot.','I am expecting to learn a lot.','I expect I will learn a lot.','I expect I’ll learn a lot.','I expect that I will learn a lot.','I expect that I’ll learn a lot.']],['여섯 시라고 말했어? (say, six)',['Did you say six?','Did you say six o’clock?','Did you say at six?','Did you say at six o’clock?','You said six?','You said six o’clock?']],['다시 말해 줄래? (can, that, again)',['Can you say that again?','Can you say that again, please?','Can you please say that again?','Can you say that once again?','Can you say that again for me?','Can you tell me that again?','Can you repeat that again?']],['삼촌의 결혼식이 일요일이야. (my uncle, wedding)',['My uncle’s wedding is on Sunday.','My uncle’s wedding is Sunday.','My uncle’s wedding is this Sunday.','My uncle’s wedding will be on Sunday.','My uncle has his wedding on Sunday.','My uncle is having his wedding on Sunday.']]].map(([q,a])=>ty(q,a,'','괄호 안의 말을 써서 문장을 완성해요 (모양을 바꿔야 할 수도 있어요)')),
 hpwrite:()=>Qs.pwrite().concat([
  ty('Where was the writer’s question?',['It was in the class chat room.','In the class chat room.','The writer’s question was in the class chat room.','The question was in the class chat room.','His question was in the class chat room.','Her question was in the class chat room.','It was in the class chat room, not in the club chat room.','In the class chat room, not in the club chat room.','It was in the wrong chat room.','In the wrong chat room.','The writer’s question was in the wrong chat room.','The class chat room.'],'where로 물으면 장소로 답해요.','질문에 영어로 답하세요'),
  ty('What does the writer always check now before sending a message?',['The writer always checks','He always checks','She always checks','The writer checks','He checks','She checks'].flatMap(p=>[p+' who is in the chat room.',p+' who’s in the chat room.',p+' who is in the chat room before sending a message.']).concat(['The writer','He','She'].flatMap(p=>(p==='The writer'?['he','she']:[p.toLowerCase()]).flatMap(q=>['who is','who’s'].map(w=>`${p} always checks ${w} in the chat room before ${q} sends a message.`))),['The writer','He','She'].map(p=>p+' always checks who’s in the chat room before sending a message.'),['Who is in the chat room.','Who’s in the chat room.']),'who가 주어라서 who is ~ 순서로 써요.','질문에 영어로 답하세요'),
  ty('나는 내가 무엇을 해야 할지 몰랐다. (know, should)',['I didn’t know what I should do.','I did not know what I should do.'],'의문사 + 주어 + should + 동사원형','우리말에 맞게 쓰세요'),
  ty('그녀는 내가 나의 실수를 숨기기를 원하지 않았다. (want, hide, mistake)',['She didn’t want me to hide my mistake.','She did not want me to hide my mistake.','She didn’t want me to hide my mistakes.','She did not want me to hide my mistakes.'],'didn’t want + 목적어 + to부정사. 목적어 자리에는 me','우리말에 맞게 쓰세요')]),
 hkey:()=>Qs.key().map(noh),
 hgram:()=>[
  mc('어법상 틀린 문장은?','Do you know where does she live?',['I remember who he is.','She asked why I was sad.','We know when it begins.'],'where she lives로 써야 해요. 문장 안에 들어가면 does를 쓰지 않아요.','심화'),
  mc('My dad wants ____ to come home early.\n빈칸에 들어갈 수 없는 것은?','I',['her','us','my brother'],'want 뒤 목적어 자리에는 I가 아니라 me를 써요.','심화'),
  mc('Tell me. + What did she buy?\n한 문장으로 바르게 쓴 것은?','Tell me what she bought.',['Tell me what did she buy.','Tell me what she buy.','Tell me what bought she.'],'did가 없어지고 buy가 과거형 bought로 바뀌어요.','심화'),
  mc('My parents ____ my sister to read every day, but she ____ to play outside.','want – wants',['wants – want','want – want','wants – wants'],'My parents는 they로 바꿀 수 있어서 want, she 뒤에는 wants예요.','빈칸에 차례로 알맞은 것은?'),
  mc('‘문자를 보내는 사람’이 나머지와 다른 것은?','I want you to text Mina.',['I want to text Mina.','I have to text Mina.','I’m going to text Mina.'],'want 뒤에 you가 있어서 문자를 보내는 사람은 ‘너’예요. 나머지는 ‘나’예요.','심화'),
  mc('너는 누가 이 케이크를 만들었는지 아니?\nDo you know ____?','who made this cake',['who this cake made','who make this cake','who did this cake make'],'who가 주어일 때는 who 바로 뒤에 동사가 와요.','빈칸에 알맞은 것은?')],
 hgwrite:()=>Qs.gwrite().concat([
  ty('Do you know? + Who is that girl?','Do you know who that girl is?','의문사 + 주어 + be동사: who that girl is','한 문장으로 연결하세요'),
  ty('Please tell me. + What did Minho say?',['Please tell me what Minho said.','Tell me what Minho said, please.'],'did가 없어지고 say가 said로 바뀌어요.','한 문장으로 연결하세요'),
  ty('우리 선생님은 우리가 서로 돕기를 원하신다. (want, help, each other)',['Our teacher wants us to help each other.','My teacher wants us to help each other.'],'Our teacher는 he나 she로 바꿀 수 있어서 wants, 목적어 자리에는 us','우리말에 맞게 쓰세요'),
  ty('나는 그들이 어제 왜 늦었는지 모른다. (know, why, late)',['I don’t know why they were late yesterday.','I do not know why they were late yesterday.','I don’t know why they came late yesterday.','I don’t know why they arrived late yesterday.'],'의문사 + 주어 + 동사: why they were late','우리말에 맞게 쓰세요')])
});
const PICK=`# 잘못 보낸 질문
These days, the members of our drama club [shares/share*] ideas mostly through texting. Last week, we planned a surprise party for our teacher, Ms. Han. I wanted everyone [to bring*/bring] a small gift. “Do you know what [does Ms. Han like/Ms. Han likes*]?” I typed. Soon, I got the [following*/followed] answer: “I like green tea. But why?” It was from Ms. Han! Then I saw where [my question was*/was my question]. It was in the class chat room, not in the club chat room. My face turned [redly/red*], and I didn’t know what [I should*/should I] do.
# 실수에서 나온 연극
“I want you [stay/to stay*] [calm*/calmly],” my friend Bora told me. She didn’t want [I/me*] to hide my mistake, so I told the club everything. They were not angry, and we made a new plan together. We wanted Ms. Han [to laugh*/laughed], too, so we wrote a short play about my mistake. On the day of the party, we performed it and gave [to her/her*] a box of green tea. Her facial expression was better [than*/then] any emoji. “Now I know why [did you ask/you asked*] that question,” she said with a big smile. Now, I always [check*/checking] who is in the chat room before I send a message.`;
const BLANK=`# 잘못 보낸 질문
These [days], the [members] of our [drama] club share [ideas] mostly [through] texting. Last [week], we planned a [surprise] party for our [teacher], Ms. Han. I wanted everyone to bring a small gift. “Do you know what Ms. Han likes?” I typed. Soon, I got the following answer: “I like green tea. But why?” It was from Ms. Han! Then I saw where my question was. It was in the class chat room, not in the club chat room. My [face] turned [red], and I didn’t know what I should do.
# 실수에서 나온 연극
“I want you to stay [calm],” my friend Bora told me. She didn’t want me to hide my mistake, so I told the club everything. They were not angry, and we made a new [plan] together. We wanted Ms. Han to laugh, too, so we wrote a short [play] about my mistake. On the day of the party, we performed it and gave her a [box] of green tea. Her [facial] expression was [better] than any [emoji]. “Now I know why you asked that question,” she said with a big [smile]. Now, I [always] check who is in the chat room [before] I send a [message].`;
const HBLANK=['to [bring] a|to bring a','the [following] answer|the following answer','I [should] do|I should do','to [hide] my|to hide my','to [laugh], too|to laugh, too','we [wrote] a|we wrote a','[expression] was|expression was','[than] any|than any','you [asked] that|you asked that','[check] who|check who'].reduce((t,x)=>{const [a,b]=x.split('|');return t.replace(b,a);},BLANK);
const FIX=`# 지문 1 · 첫 문장과 따옴표 속 말은 지금의 일, 나머지는 지난주의 일이에요 · 어법상 틀린 곳 다섯 군데
These days, the members of our drama club [shares=share=주어 the members는 they로 바꿀 수 있어서 share] ideas mostly through texting. Last week, we planned a surprise party for our teacher, Ms. Han. I wanted everyone [bring=to bring=want 뒤 목적어 다음에는 to부정사] a small gift. “Do you know what Ms. Han [like=likes=의문사 뒤 주어 Ms. Han에 맞춘다]?” I typed. Soon, I [get=got=지난주의 일] the following answer: “I like green tea. But why?” It was from Ms. Han! Then I saw where my question was. It was in the class chat room, not in the club chat room. My face turned red, and I [don’t=didn’t/did not=지난주의 일] know what I should do.
# 지문 2 · 어법상 틀린 곳 세 군데와 내용이 맞지 않는 낱말 두 개
“I want you [stay=to stay=want 뒤 목적어 다음에는 to부정사] calm,” my friend Bora told me. She didn’t want [my=me=목적어 자리] to hide my mistake, so I told the club everything. They were not angry, and we made a new plan together. We wanted Ms. Han to laugh, too, so we [writing=wrote=문장의 동사가 필요하다] a short play about my mistake. On the day of the party, we performed it and gave her a box of green [apples=tea=한 선생님이 좋아하시는 것은 녹차]. Her facial expression was [worse=better=어떤 이모지보다도 더 좋았다] than any emoji. “Now I know why you asked that question,” she said with a big smile. Now, I always check who is in the chat room before I send a message.`;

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
 ['핵심 표현','철자를 묻고, 들은 말을 되물어 확인하는 말 · 4문제','새로 씀',()=>quiz('dexp')],
 ['대화 빈칸','들은 말을 써요 · 8문제','새로 씀',()=>quiz('dfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화문 시험','80점이면 통과 · 10문제','새로 씀',()=>quiz('dtest',80)]]},
{t:'본문',d:'The Wrong Chat Room · 새로 쓴 지문',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['끊어 읽고 해석하기','빗금대로 끊어 읽고 우리말을 맞춰요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 4문제','새로 씀',()=>quiz('pwrite')],
 ['지문 빈칸 완성','첫 글자를 보고 21곳을 채워요','새로 씀',()=>blank()]]},
{t:'문법',d:'간접의문문 · want + 목적어 + to부정사 · 워크북 20~22쪽',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','9·15·21쪽',()=>gram()],
 ['지문 속 핵심문법','지문에서 찾아 완성해요 · 8문제','새로 씀',()=>quiz('key')],
 ['어법 고르기','지문을 읽으며 15곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['문법 서술형','문장 연결하기와 영작 · 4문제','새로 씀',()=>quiz('gwrite')]]}];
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
{t:'본문',d:'The Wrong Chat Room · 내용 파악 위주',s:[
 ['듣고 읽기','문장마다 해석을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','누가 무엇을 왜 했는지 · 5문제','새로 씀',()=>quiz('lflow')],
 ['끊어 읽고 해석하기','우리말 조각을 순서대로 눌러요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['문장 뜻 고르기','셋 가운데 알맞은 뜻을 골라요 · 8문제','새로 씀',()=>quiz('lsent')],
 ['내용 확인','○✕로 답해요 · 8문제','새로 씀',()=>quiz('lcheck')]]},
{t:'문법',d:'쓰지 않고 고르고 순서 맞추기',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','9·15·21쪽',()=>gram()],
 ['무슨 뜻일까','‘무엇을 ~하는지’와 ‘네가 ~하기를’의 뜻을 골라요 · 8문제','새로 씀',()=>quiz('lphr')],
 ['순서 맞추기','낱말 조각을 눌러 말을 만들어요 · 6문제','새로 씀',()=>quiz('lorder')],
 ['맞는 말 고르기','둘 가운데 하나를 골라요 · 6문제','새로 씀',()=>quiz('lright')]]}];
/* 상: 첫 글자 힌트 없이, 문장 쓰기와 심화 문제를 더함 */
const HI=[
{t:'어휘',d:'58개 전부 · 첫 글자 힌트 없음',s:[
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~4쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','5쪽',()=>pairs(SYN)],
 ['형태 바꾸기','명사·형용사·부사로 바꿔 써요 · 6문제','5쪽',()=>quiz('hform')],
 ['뜻 보고 쓰기','글자 수만 보고 써요 · 40문제','2~7쪽',()=>quiz('hword')],
 ['문장·영어 풀이 쓰기','보기 없이 직접 써요 · 19문제','3~7쪽',()=>quiz('hfill')],
 ['어휘 시험','쓰기 30문제 · 90점이면 통과','전체',()=>quiz('htest',90)]]},
{t:'대화문',d:'대화 2개 · 문장 쓰기까지',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['대화 빈칸','힌트 없이 써요 · 8문제','새로 씀',()=>quiz('hdfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화 영작','우리말을 보고 문장을 써요 · 6문제','새로 씀',()=>quiz('hdwrite')],
 ['대화문 시험','10문제 · 90점이면 통과','새로 씀',()=>quiz('dtest',90)]]},
{t:'본문',d:'The Wrong Chat Room · 서술형 강화',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 8문제','새로 씀',()=>quiz('hpwrite')],
 ['지문 빈칸 완성','힌트 없이 31곳을 채워요','새로 씀',()=>blank(true)]]},
{t:'문법',d:'간접의문문 · want + 목적어 + to부정사 · 심화',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','9·15·21쪽',()=>gram()],
 ['지문 속 핵심문법','힌트 없이 완성해요 · 8문제','새로 씀',()=>quiz('hkey')],
 ['어법 고르기','지문을 읽으며 15곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['심화 문제','시험에 나오는 어려운 유형 · 6문제','새로 씀',()=>quiz('hgram')],
 ['문법 서술형','문장 연결하기와 영작 · 8문제','새로 씀',()=>quiz('hgwrite')]]}];
const LV={lo:{n:'🌱 하 · 기초',st:LO,m:'단어 30개 · 영어 쓰기 없음 · 통과 70점'},mid:{n:'🌿 중 · 기본',st:MID,m:'단어 58개 · 첫 글자 힌트를 보고 쓰기 · 통과 80점'},hi:{n:'🌳 상 · 심화',st:HI,m:'단어 58개 · 힌트 줄이고 문장 쓰기 추가 · 통과 90점'}};
const total=l=>LV[l].st.flatMap(x=>x.s).reduce((n,y)=>{const f=y[3].toString(),m=f.match(/quiz\('(\w+)'/);return n+(m?Qs[m[1]]().length:/blank\(true/.test(f)?31:/blank/.test(f)?21:/pick/.test(f)?15:/fix/.test(f)?10:/pairs\(\[/.test(f)?15:/pairs/.test(f)?10:0);},0);
const SYN=[['뜻이 같은 말',[['these days','nowadays'],['gift','present'],['in addition','besides'],['Got it.','I understand.'],['be all set','be ready']]],['뜻이 반대인 말',[['same','different'],['loud','quiet'],['understand','misunderstand'],['casual','formal'],['simple','complex']]]];
const GRAM=`<div class="card"><b>핵심문법 ① 간접의문문</b><div class="gr"><b>의문사 + 주어 + 동사</b><br>묻는 문장이 다른 문장의 한 부분이 되면 순서가 바뀌어요.</div><p>○ <b>Do you know what Ms. Han likes?</b> 한 선생님이 무엇을 좋아하시는지 아니?<br>✕ Do you know what does Ms. Han like?</p><p>· be동사: Where is he? → I know <b>where he is</b>.<br>· 조동사: What should I do? → I didn’t know <b>what I should do</b>.<br>· do, does, did는 없어져요. does나 did가 없어지면 동사의 모양이 바뀌어요.<br>What does she like? → what she <b>likes</b><br>Why did you ask? → why you <b>asked</b></p><p>who(누가)가 주어일 때는 who 바로 뒤에 동사가 와요.<br><b>I always check who is in the chat room.</b> 나는 누가 대화방에 있는지 항상 확인한다.<br>who가 ‘누구’라는 뜻이고 주어가 따로 있으면 순서가 바뀌어요.<br>Who is he? → I know <b>who he is</b>.</p></div>
 <div class="card"><b>핵심문법 ② want + 목적어 + to부정사</b><div class="gr"><b>want + 목적어 + to + 동사원형</b> (목적어)가 ~하기를 원하다<br>to를 빼거나 to 뒤에 과거형을 쓰지 않아요.</div><p><b>I wanted everyone to bring a small gift.</b> 나는 모두가 작은 선물을 가져오기를 바랐다.</p><p>· 목적어 자리에 대명사가 오면 me, you, him, her, it, us, them을 써요. everyone, my friend 같은 말도 올 수 있어요.<br>· want는 주어와 시제에 맞게 모양을 바꿔요. &nbsp; <b>She wants me to stay calm.</b><br>· 부정문: <b>She didn’t want me to hide my mistake.</b></p><p>누가 하는지 구별하기<br><b>I want to call Bora.</b> 전화하는 사람 = 나<br><b>I want you to call Bora.</b> 전화하는 사람 = 너</p></div>`;
/* 음원: 단어 w00~, 대화 d0-0~, 본문 s00~ (차례대로) */
const AUDIO={};const no=i=>String(i).padStart(2,'0');
ALL.forEach((w,i)=>AUDIO[w.en]='w'+no(i));D.forEach((d,i)=>d.l.forEach((x,k)=>AUDIO[x[1]]=`d${i}-${k}`));S.forEach((x,i)=>AUDIO[x[0]]='s'+no(i));
return { W, D, S, Qs, PICK, BLANK, HBLANK, FIX, GRAM, SYN, LV, total, groups, AUDIO, audioBase: 'naesin-audio/m2-donga2/' };
} });
