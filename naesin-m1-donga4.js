/* 심쿵에듀 내신대비 단원 자료: 동아(윤정미) 중1 4과
   우리 워크북 「중1 동아 본문학습 4과」의 단어와, 새로 쓴 지문(A New Color for the Village)·대화문·문제예요. 교과서 원문은 넣지 않아요.
   화면은 naesin-study.js 가 그려요. */
'use strict';
window.NS_PACKS = window.NS_PACKS || [];
NS_PACKS.push({ id: 'donga-m1-4', book: '동아(윤정미)', grade: '중1', lesson: '4과', title: '계획 묻고 답하기 · 여행의 즐거움', passage: 'A New Color for the Village · 이모네 마을의 새로운 색',
  book_parts: { 어휘: [3, 4, 5, 7], 대화문: [2, 6], 문법: [15, 16, 17], 본문: [8, 9, 10, 11, 12, 13, 14, 18] }, make(E) {
const { shuf, mc, ox, ty, or, wr, vList, memo, pairs, quiz, talk, read, blank, gram, pick, fix } = E;
const W = [
['대화문 어휘',2,`during|~ 동안|during summer vacation 여름 방학 동안
vacation|방학, 휴가|= holiday
visit|방문하다|visit 뒤에 to를 쓰지 않는다
aunt|이모, 고모, 숙모|uncle 삼촌, 이모부
take a trip|여행을 가다|take a trip to ~로 여행 가다
look forward to|~을 기대하다|to 뒤에 명사나 동명사(-ing)
next month|다음 달|last month 지난달
take a cooking class|요리 수업을 듣다|class 수업
have plans for|~에 대한 계획이 있다|plan 계획, 계획하다
travel to|~로 여행하다|traveling 여행 (동명사)
for sure|확실히, 꼭|sure 확실한
surf|서핑하다|surfing 서핑
walk the trail|오솔길을 걷다|trail 오솔길
ride a horse|말을 타다|ride – rode
sound like|~처럼 들리다|뒤에 명사: Sounds like fun.
explain|설명하다|explain the rules 규칙을 설명하다
schedule|일정|today’s schedule 오늘의 일정
lastly|마지막으로|last 마지막의
amusement park|놀이공원|amusement 재미, 놀이
order|주문하다|명사로는 ‘순서, 주문’`],
['본문 어휘 ①',3,`colorful|다채로운, 알록달록한|color 색 + -ful
village|마을|villager 마을 사람
against|~을 배경으로|‘~에 반대하여’라는 뜻도 있다
view|경치, 전망|= scenery
cliff|절벽|on a cliff 절벽 위에
fantastic|환상적인|= wonderful
terrace|테라스|on the terrace 테라스에서
restaurant|식당|철자 주의: res-tau-rant
especially|특히|강조하고 싶은 말 앞에 쓴다
spend|(시간을) 보내다|spend – spent / ‘(돈을) 쓰다’도 된다
pearl|진주|a pearl necklace 진주 목걸이
all day long|하루 종일|= the whole day
take a picture|사진을 찍다|take – took
street|거리|on the street 거리에서
narrow|좁은|↔ wide 넓은
walk through|~을 지나 걷다|through ~을 통과하여
be full of|~로 가득하다|= be filled with
souvenir|기념품|a souvenir shop 기념품 가게
local|주민, 현지인|형용사로는 ‘지역의’`],
['본문 어휘 ②',4,`be famous for|~로 유명하다|for 뒤에 유명한 까닭
sunrise|일출, 해돋이|↔ sunset 일몰, 해넘이
get up|(잠자리에서) 일어나다|get up early 일찍 일어나다
early|일찍|↔ late 늦게
beautiful|아름다운|beauty 아름다움
island|섬|s는 소리 나지 않는다
almost|거의|almost everything 거의 모든 것
everything|모든 것|단수로 취급한다
bridge|다리|a long bridge 긴 다리
purple|보라색(의)|a purple T-shirt 보라색 티셔츠
perfect|완벽한|be perfect for ~에게 꼭 맞다
pay|(돈을) 내다|pay – paid
entrance|입구, 입장|enter 들어가다
fee|요금|an entrance fee 입장료
wear|입고 있다|wear – wore
on one’s way to|~로 가는 길에|on my way to school 학교 가는 길에
rental shop|대여점|rent 빌리다
explore|탐험하다, 둘러보다|explorer 탐험가
by bicycle|자전거를 타고|by + 탈것 (a, the 없이)`]
].map(([t,p,s])=>({t,p,w:s.split('\n').map(l=>{const [en,ko,n]=l.split('|');return {en,ko,n};})}));
const ALL = W.flatMap(g=>g.w);

const D = [
{t:'제주에서 보낼 방학',f:'방학 계획 묻고 답하기 · 기대 표현하기',l:[
 ['Sua','Ben, do you have any plans for the vacation?','벤, 방학에 대한 계획이 있어?'],
 ['Ben','Yes, I do. I’m going to visit my aunt in Jeju next month.','응, 있어. 다음 달에 제주에 계신 이모를 방문할 거야.'],
 ['Sua','That’s great! What are you going to do there?','멋지다! 거기서 뭐 할 거야?'],
 ['Ben','My aunt is going to teach me surfing.','이모가 나에게 서핑을 가르쳐 주실 거야.'],
 ['Sua','That sounds like fun! Are you good at swimming?','재미있겠다! 너 수영 잘해?'],
 ['Ben','Yes, I swim every week. I’m looking forward to riding the big waves!','응, 매주 수영해. 큰 파도를 타는 것이 기대돼!'],
 ['Sua','Take many pictures for me, okay?','나를 위해 사진 많이 찍어 줘, 알았지?'],
 ['Ben','For sure!','꼭 그럴게!']]},
{t:'토요일에 뭐 할 거야?',f:'주말 계획 묻고 답하기 · 기대 표현하기',l:[
 ['Nora','Jihun, what are you going to do this Saturday?','지훈아, 이번 토요일에 뭐 할 거야?'],
 ['Jihun','I’m going to take a cooking class with my dad.','아빠와 함께 요리 수업을 들을 거야.'],
 ['Nora','Cool! What are you going to make?','멋지다! 뭘 만들 거야?'],
 ['Jihun','We’re going to make pizza and lemon cake. How about you?','피자와 레몬 케이크를 만들 거야. 너는?'],
 ['Nora','I’m going to go to the new amusement park with my cousin.','나는 사촌과 새로 생긴 놀이공원에 갈 거야.'],
 ['Jihun','Are you going to ride the roller coaster?','롤러코스터를 탈 거야?'],
 ['Nora','No, I’m not. I’m looking forward to seeing the night parade.','아니. 나는 밤 퍼레이드를 보는 것이 기대돼.'],
 ['Jihun','Sounds great! Have fun!','좋겠다! 재미있게 보내!']]}];

const S = [
['My aunt lives in a small village by the sea.','우리 이모는 바닷가의 작은 마을에 사신다.','My aunt는 she로 바꿀 수 있어서 lives / by the sea 바닷가에'],
['The walls there were old and gray, so she started painting them last year.','그곳의 벽은 오래되고 회색이어서 이모는 작년에 벽을 칠하기 시작하셨다.','started painting 칠하는 것을 시작했다 (start는 to paint도 쓸 수 있다) / them = the walls',1],
['Painting a wall is hard work, but she never gives up.','벽을 칠하는 것은 힘든 일이지만 이모는 절대 포기하지 않으신다.','Painting a wall(벽을 칠하는 것)이 주어 / 동명사 주어는 it으로 바꿀 수 있어서 is를 쓴다',1],
['Now, the narrow streets are full of colorful pictures.','이제 좁은 거리는 알록달록한 그림으로 가득하다.','be full of ~로 가득하다'],
['This morning, I arrived here with my brother, Juno.','오늘 아침, 나는 남동생 주노와 함께 이곳에 도착했다.','쉼표(,): my brother = Juno / here는 이모네 마을'],
['He enjoyed counting the fish on the walls.','주노는 벽에 있는 물고기를 세는 것을 즐겼다.','enjoy + 동명사 (enjoyed to count ✕)',1],
['He found thirty blue fish and one orange octopus!','주노는 파란 물고기 서른 마리와 주황색 문어 한 마리를 찾았다!','found: find(찾다)의 과거형 / fish는 여러 마리도 보통 fish'],
['Before lunch, I finished drawing a map for visitors.','점심 전에 나는 방문객을 위한 지도를 그리는 것을 끝냈다.','finish + 동명사 (finished to draw ✕)',1],
['Tomorrow is going to be a special day.','내일은 특별한 날이 될 것이다.','be going to + 동사원형 / am, are, is의 원형은 be',2],
['We are going to paint the last gray wall together.','우리는 마지막 회색 벽을 함께 칠할 것이다.','we 뒤에는 are going to + 동사원형',2],
['Juno is going to draw a big whale, and I am going to add some birds.','주노는 큰 고래를 그릴 것이고, 나는 새를 몇 마리 더할 것이다.','be동사는 주어에 맞춘다: Juno is, I am',2],
['My aunt isn’t going to help us this time.','이모는 이번에는 우리를 도와주지 않으실 것이다.','부정문: be동사 뒤에 not (isn’t = is not)',2],
['“It’s your wall,” she said with a smile.','“그건 너희의 벽이야.”라고 이모가 미소를 지으며 말씀하셨다.','said: say의 과거형 / with a smile 미소를 지으며'],
['Are we going to make mistakes?','우리는 실수를 하게 될까?','의문문: be동사를 주어 앞으로 보낸다 / make a mistake 실수하다',2],
['Maybe, but I don’t mind trying again.','그럴지도 모르지만 나는 다시 해 보는 것이 싫지 않다.','mind + 동명사 ~하는 것을 싫어하다',1],
['After painting, we are going to watch the sunset from the cliff.','칠하고 난 뒤에 우리는 절벽에서 해넘이를 볼 것이다.','핵심문법 두 가지가 모두 들어 있는 문장 / After(전치사) + 동명사',3],
['My aunt says the view is fantastic, so I’m looking forward to seeing it!','이모 말씀으로는 경치가 환상적이라고 해서, 나는 그것을 보는 것이 기대된다!','look forward to + 동명사 (to see ✕) / 여기서 to는 전치사',1]];

const word=en=>ALL.find(w=>w.en===en);
/* 다르게 써도 맞는 말 */
const ALSO={vacation:['holiday','holidays','vacations','break'],aunt:['auntie'],'take a trip':['go on a trip','take trips','go on trips','travel'],'take a cooking class':['take cooking classes','take a cooking lesson','take cooking lessons','attend a cooking class'],'have plans for':['have a plan for'],'travel to':['take a trip to','go on a trip to'],'for sure':['surely','for certain','certainly','definitely'],surf:['go surfing'],'walk the trail':['walk a trail','walk on the trail','walk along the trail','walk the trails','walk trails','hike the trail','hike a trail','walk the path'],'ride a horse':['ride horses','ride on a horse'],'sound like':['sounds like'],explain:['describe'],schedule:['timetable','itinerary'],lastly:['last','finally'],'amusement park':['theme park'],colorful:['colourful'],village:['town'],view:['scenery','scene','sight'],fantastic:['wonderful','fabulous'],restaurant:['diner'],especially:['specially','particularly','in particular'],spend:['pass'],'all day long':['all day','the whole day'],'take a picture':['take pictures','take a photo','take photos','take a photograph'],street:['road'],'walk through':['walk past'],'be full of':['be filled with'],souvenir:['souvenirs','keepsake','memento'],local:['locals','resident'],'be famous for':['be known for','be well known for'],sunrise:['sunup','daybreak'],'get up':['get out of bed'],beautiful:['pretty','lovely','gorgeous'],island:['isle'],almost:['nearly'],everything:['all','all things'],purple:['violet'],entrance:['entry','admission','entryway'],fee:['fare','charge'],wear:['be wearing','have on'],'on one’s way to':['on my way to','on your way to','on the way to'],'rental shop':['rental store'],explore:['look around'],'by bicycle':['by bike','on a bicycle','on a bike']};
const more=(q,w)=>ALSO[w.en]?{...q,a:[].concat(q.a,ALSO[w.en])}:q, wk=w=>more(wr(w.ko,w.en),w);
/* 뜻이 비슷한 말끼리는 서로 틀린 보기로 나오지 않게 해요 */
const NEAR=[['take a trip','travel to'],['visit','travel to'],['fantastic','beautiful'],['fantastic','perfect'],['village','local'],['fee','pay'],['colorful','purple']];
const far=(w,x)=>x.ko!==w.ko&&!NEAR.some(p=>p.includes(w.en)&&p.includes(x.en));
const Qs = {
 write:()=>'during|vacation|aunt|next month|explain|schedule|lastly|amusement park|order|colorful|village|cliff|narrow|souvenir|street|island|almost|bridge|pay|entrance|early'.split('|').map(e=>wk(word(e))),
 fill:()=>[['Please don’t talk ____ the test.','during',['against','into','under']],['The door is too ____ for this big sofa.','narrow',['famous','early','purple']],['Our teacher is going to ____ the rules of the game.','explain',['surf','spend','wear']],['I bought this key ring as a ____ of my trip to Paris.','souvenir',['schedule','village','fee']],
  ['I’m hungry. Let’s ____ two hamburgers and a salad.','order',['explore','visit','surf']],['Many ships go under this long ____.','bridge',['street','island','cliff']],['You can buy tickets at the ____ to the zoo.','entrance',['vacation','sunrise','pearl']],['Our train leaves at six in the morning, so we have to get up ____.','early',['lastly','almost','especially']],['The ____ from the top of the tower was wonderful.','view',['fee','order','schedule']],['I like all fruits, but I ____ like mangoes.','especially',['lastly','early','together']],['He drank ____ all of the milk. There is only a little left.','almost',['lastly','especially','early']]].map(([q,a,w])=>mc(q,a,w,'','빈칸에 알맞은 낱말은?')).concat(
  [['land in the middle of the sea','island',['cliff','street','village']],['when the sun comes up in the morning','sunrise',['vacation','next month','schedule']],['a high side of a mountain or a rock that goes straight down','cliff',['bridge','island','trail']],['a small group of houses in the country, smaller than a town','village',['restaurant','amusement park','rental shop']],['a big place with many rides and games','amusement park',['restaurant','bridge','entrance']],['a list of times and things to do','schedule',['souvenir','fee','view']],['to go around a new place and find out about it','explore',['explain','order','wear']],['to have clothes or shoes on your body','wear',['spend','pay','surf']]].map(([q,a,w])=>mc(q,a,w,word(a).ko,'영어 풀이에 맞는 낱말은?'))),
 vtest:()=>{const L=shuf(ALL).slice(0,20);return L.map((w,i)=>i%2?wk(w):mc(w.en,w.ko,shuf(ALL.filter(x=>far(w,x))).slice(0,3).map(x=>x.ko),w.n,'알맞은 뜻은?'));},
 dexp:()=>[
  mc('친구에게 방학 계획이 있는지 물을 때','Do you have any plans for the vacation?',['Did you enjoy the vacation?','When does the vacation start?','Is the vacation too short?'],'plans for ~에 대한 계획','알맞은 말은?'),
  mc('다음 달에 이모를 방문할 계획이라고 말할 때','I’m going to visit my aunt.',['I visited my aunt.','I don’t visit my aunt.','I’m visiting my aunt now.'],'be going to + 동사원형 ~할 것이다','알맞은 말은?'),
  mc('밤 퍼레이드가 기대된다고 말할 때','I’m looking forward to the night parade.',['I’m looking at the night parade.','I’m tired of the night parade.','I’m talking about the night parade.'],'look forward to ~을 기대하다 / look at ~을 보다','알맞은 말은?'),
  mc('친구의 계획을 듣고 재미있겠다고 말할 때','That sounds like fun!',['That was my fault!','That’s not for me!','That looks like rain!'],'sound like ~처럼 들리다','알맞은 말은?')],
 dfill:()=>[
  ty('Ben, do you have any ____ for the vacation?','plans','have plans for ~에 대한 계획이 있다','벤, 방학에 대한 계획이 있어?','p _'),
  ty('I’m going to ____ my aunt in Jeju next month.',['visit','see'],'visit 뒤에는 to를 쓰지 않아요.','다음 달에 제주에 계신 이모를 방문할 거야.','v _'),
  ty('That ____ like fun! Are you good at swimming?',['sounds','seems','looks'],'주어가 That이라서 sounds','재미있겠다! 너 수영 잘해?','s _'),
  ty('I’m going to ____ a cooking class with my dad.',['take','attend','join'],'take a class 수업을 듣다','아빠와 함께 요리 수업을 들을 거야.','t _'),
  ty('We’re going to ____ pizza and lemon cake.',['make','bake','cook'],'be going to 뒤에는 동사원형','피자와 레몬 케이크를 만들 거야.','m _'),
  ty('I’m going to go to the new ____ park with my cousin.',['amusement','theme'],'amusement park 놀이공원','나는 사촌과 새로 생긴 놀이공원에 갈 거야.','a _'),
  ty('Are you going to ____ the roller coaster?',['ride','take','go on','ride on','get on'],'ride 타다','롤러코스터를 탈 거야?','r _'),
  ty('I’m ____ forward to seeing the night parade.','looking','look forward to ~을 기대하다','나는 밤 퍼레이드를 보는 것이 기대돼.','l _')],
 dorder:()=>D.map(d=>({k:'or',col:1,q:d.t,sub:'대화가 자연스럽게 이어지도록 순서대로 눌러요',a:d.l.map(x=>x[0]+': '+x[1]).join('\n'),t:d.l.map(x=>x[0]+': '+x[1]),n:''})),
 dtest:()=>[
  mc('A: What are you going to do after school?\nB: ____','I’m going to clean my room.',['I cleaned my room.','I’m from Busan.','Yes, I am.'],'앞으로 할 일을 물었으니 be going to로 답해요.','알맞은 대답은?'),
  mc('A: I’m going to take a surfing class this summer.\nB: ____','That sounds like fun!',['It’s next to the bank.','I’m sorry to hear that.','Yes, I was.'],'친구의 계획을 듣고 재미있겠다고 말해요.','알맞은 대답은?'),
  mc('A: Is your sister going to come with us?\nB: ____','No, she isn’t.',['No, she doesn’t.','No, she didn’t.','No, she wasn’t.'],'Is로 물으면 is나 isn’t로 답해요.','알맞은 대답은?'),
  mc('A: ____\nB: Yes, I do. I’m going to go camping with my family.','Do you have any plans for the weekend?',['Did you have a good weekend?','What did you do last weekend?','Are you busy on weekends?'],'Yes, I do.로 답했으니 Do you ~?로 물어야 해요.','알맞은 말은?'),
  mc('벤이 다음 달에 방문할 사람은?','이모',['사촌','삼촌','할머니'],'I’m going to visit my aunt in Jeju next month.','대화 「제주에서 보낼 방학」'),
  mc('벤이 기대하는 것은?','큰 파도를 타는 것',['말을 타는 것','오솔길을 걷는 것','배를 타는 것'],'I’m looking forward to riding the big waves!','대화 「제주에서 보낼 방학」'),
  mc('지훈이가 토요일에 할 일은?','요리 수업 듣기',['놀이공원 가기','수영하기','제주로 여행 가기'],'I’m going to take a cooking class with my dad.','대화 「토요일에 뭐 할 거야?」'),
  mc('노라가 토요일에 보고 싶어 하는 것은?','밤 퍼레이드',['불꽃놀이','마술 쇼','요리 대회'],'I’m looking forward to seeing the night parade.','대화 「토요일에 뭐 할 거야?」'),
  mc('두 대화에 모두 나오는 말은?','look forward to',['for sure','amusement park','next month'],'벤은 파도 타기를, 노라는 밤 퍼레이드를 기대해요.','두 대화를 떠올려 보세요'),
  mc('She is going to ____ a cake for me.','make',['makes','making','made'],'be going to 뒤에는 동사원형을 써요.','알맞은 말은?')],
 flow:()=>[
  mc('이모는 어디에 사시나요?','바닷가의 작은 마을',['산속의 큰 도시','강가의 아파트','공원 옆 학교'],'My aunt lives in a small village by the sea.','글의 흐름 ①'),
  mc('주노가 벽에서 센 것은?','물고기',['새','고래','별'],'He enjoyed counting the fish on the walls.','글의 흐름 ②'),
  mc('글쓴이와 주노가 내일 할 일은?','마지막 회색 벽 칠하기',['지도 그리기','바다에서 수영하기','집으로 돌아가기'],'We are going to paint the last gray wall together.','글의 흐름 ③'),
  mc('This person said, “It’s your wall.”','the writer’s aunt',['Juno','the writer','a visitor'],'“It’s your wall,” she said에서 she는 이모예요.','누구에 대한 설명일까요?'),
  mc('This person drew a map before lunch.','the writer',['Juno','the writer’s aunt','a visitor'],'Before lunch, I finished drawing a map','누구에 대한 설명일까요?'),
  ty('The old walls are now full of ____ pictures.',['colorful','colourful'],'be full of ~로 가득하다','한 문단으로 요약하기','c _'),
  ty('Juno enjoyed ____ the fish on the walls.','counting','enjoy + 동명사','한 문단으로 요약하기','c _'),
  ty('Tomorrow, the writer and Juno are ____ to paint a wall.','going','be going to + 동사원형','한 문단으로 요약하기','g _'),
  ty('They want to watch the sunset from the ____.','cliff','cliff 절벽','한 문단으로 요약하기','c _')],
 chunk:()=>[['The walls there were old and gray, / so she started painting them / last year.','그곳의 벽은 오래되고 회색이었다/그래서 이모는 그것들을 칠하기 시작하셨다/작년에'],['Painting a wall / is hard work, / but she never gives up.','벽을 칠하는 것은/힘든 일이다/하지만 이모는 절대 포기하지 않으신다'],['He enjoyed counting / the fish / on the walls.','주노는 세는 것을 즐겼다/물고기를/벽에 있는'],['Before lunch, / I finished drawing / a map for visitors.','점심 전에/나는 그리는 것을 끝냈다/방문객을 위한 지도를'],['Tomorrow / is going to be / a special day.','내일은/될 것이다/특별한 날이'],['After painting, / we are going to watch the sunset / from the cliff.','칠하고 난 뒤에/우리는 해넘이를 볼 것이다/절벽에서']].map(([q,a])=>({k:'or',q,a:a.split('/').join(' '),t:a.split('/'),n:a.split('/').join(' / '),sub:'영어 순서대로 우리말을 눌러요'})),
 check:()=>[ox('이모는 바닷가 마을에 사신다.','○','a small village by the sea'),ox('마을의 벽은 처음부터 알록달록했다.','✕','The walls there were old and gray'),ox('글쓴이는 혼자 마을에 왔다.','✕','I arrived here with my brother, Juno'),ox('주노는 주황색 문어 그림을 찾았다.','○','He found thirty blue fish and one orange octopus'),ox('글쓴이는 방문객을 위한 지도를 그렸다.','○','I finished drawing a map for visitors'),ox('내일 이모가 벽 칠하기를 도와주실 것이다.','✕','My aunt isn’t going to help us this time'),ox('글쓴이는 실수하면 다시 하지 않을 것이다.','✕','I don’t mind trying again'),ox('두 사람은 벽을 칠한 뒤 절벽에서 해넘이를 볼 것이다.','○','After painting, we are going to watch the sunset from the cliff'),
  mc('The walls there were old and gray, so she started painting them last year. 에서 them은?','the walls',['the streets','the pictures','the visitors'],'마을의 벽들','가리키는 말 찾기'),
  mc('This morning, I arrived here with my brother, Juno. 에서 here는?','the aunt’s village',['the writer’s school','the restaurant','the bus stop'],'이모네 마을','가리키는 말 찾기'),
  mc('He found thirty blue fish and one orange octopus! 에서 He는?','Juno',['the writer','a visitor','the writer’s uncle'],'글쓴이의 남동생 주노','가리키는 말 찾기'),
  mc('My aunt isn’t going to help us this time. 에서 us는?','the writer and Juno',['the aunt and Juno','the visitors','the writer and the aunt'],'글쓴이와 주노','가리키는 말 찾기'),
  mc('My aunt says the view is fantastic, so I’m looking forward to seeing it! 에서 it은?','the view',['the wall','the map','the village'],'절벽에서 보는 경치','가리키는 말 찾기')],
 pwrite:()=>[
  ty('What did Juno enjoy doing?',['He','Juno','My brother'].flatMap(s=>[' enjoyed counting the fish on the walls.',' enjoyed counting the fish on the wall.',' enjoyed counting the fish.',' enjoyed counting fish on the walls.',' enjoyed counting fish on the wall.',' enjoyed counting fish.'].map(x=>s+x)).concat(['Counting the fish on the walls.','Counting the fish.','Counting fish on the walls.','Counting fish.']),'enjoy 뒤에는 동명사(-ing)를 써요.','질문에 영어로 답하세요'),
  or('나는 그 섬을 둘러볼 것이다.','I am going to explore the island.',['I','am','going','to','explore','the island'],'be going to + 동사원형'),
  ty('What is Juno going to draw tomorrow?',['He is','He’s','Juno is','Juno’s','My brother is'].flatMap(s=>['a big whale','a whale'].flatMap(w=>[`${s} going to draw ${w}.`,`${s} going to draw ${w} tomorrow.`,`Tomorrow, ${s} going to draw ${w}.`,`${s} going to draw ${w} on the wall.`])).concat(['A big whale.','A whale.',...['He will','He’ll','Juno will','My brother will'].flatMap(s=>['a big whale','a whale'].flatMap(w=>[`${s} draw ${w}.`,`${s} draw ${w} tomorrow.`,`Tomorrow, ${s} draw ${w}.`,`${s} draw ${w} on the wall.`]))]),'be going to로 물으면 보통 be going to로 답해요. will을 써도 맞아요.','질문에 영어로 답하세요'),
  ty('We watch the sunset. (be going to를 넣어 다시 쓰기)',['We are going to watch the sunset.','We’re going to watch the sunset.'],'we 뒤에는 are going to + 동사원형','조건에 맞게 쓰세요')],
 key:()=>[[5,'counting',0,'enjoy + 동명사'],[7,'drawing',['sketching'],'finish + 동명사'],[14,'trying',0,'mind + 동명사'],[16,'seeing',['viewing'],'look forward to + 동명사. 여기서 to는 전치사예요.'],[8,'going to be',0,'be going to + 동사원형. is의 원형은 be예요.'],[9,'are going to paint',['are going to color'],'we 뒤에는 are going to + 동사원형'],[11,'isn’t going to help',['is not going to help'],'부정문은 be동사 뒤에 not을 써요.'],[13,'going to make',0,'의문문에서도 going to 뒤에는 동사원형이에요.']].map(([i,a,b,n])=>ty(S[i][0].replace(a,a.split(' ').map(()=>'____').join(' ')),b?[a].concat(b):a,n,S[i][1],a.split(' ').map(x=>x[0]+' _').join('  '))),
 gwrite:()=>[
  ty('She buys a ticket.',['She is going to buy a ticket.','She’s going to buy a ticket.'],'going to 뒤에는 buys가 아니라 buy','be going to를 넣어 ‘~할 것이다’라는 문장으로 바꾸세요'),
  ty('They are going to travel by train.','Are they going to travel by train?','be동사를 주어 앞으로 보내요.','묻는 문장(의문문)으로 바꾸세요'),
  ty('나는 사진 찍는 것을 즐긴다. (enjoy, take pictures)','I enjoy taking pictures.','enjoy 뒤에는 동명사 / take는 e를 빼고 taking','우리말에 맞게 쓰세요'),
  ty('그는 오늘 수영하지 않을 것이다. (be going to, swim, today)',['He isn’t going to swim today.','He is not going to swim today.','He’s not going to swim today.','Today, he isn’t going to swim.','Today, he is not going to swim.','Today, he’s not going to swim.'],'부정문은 be동사 뒤에 not','우리말에 맞게 쓰세요')]
};
const CORE='during,vacation,visit,aunt,look forward to,next month,ride a horse,explain,schedule,amusement park,colorful,village,view,cliff,restaurant,spend,take a picture,street,narrow,be full of,sunrise,get up,early,beautiful,island,almost,bridge,pay,wear,explore'.split(',');
const core=()=>ALL.filter(w=>CORE.includes(w.en));
const groups=()=>E.lv()!=='lo'?W:W.map(g=>({...g,w:g.w.filter(w=>CORE.includes(w.en))}));
const say3=(w)=>({...mc(w.en,w.ko,shuf(core().filter(x=>far(w,x))).slice(0,2).map(x=>x.ko),w.n,'알맞은 뜻은?'),en:w.en});
const len=e=>e.replace(/[A-Za-z]/g,'_ ').trim();
const wl=w=>more(ty(w.ko,w.en,w.n,'영어로 써요','글자 수  '+len(w.en)),w);
const dl=()=>D.flatMap(d=>d.l).map(x=>[x[1],x[2]]);
/* 넷째 자리: 틀린 보기로 쓰지 않을 문장 번호 (뒤 문제의 답이 비치는 대사) */
const mean=(L,i,k,no=[])=>({...mc(L[i][0],L[i][1],shuf(L.filter((p,j)=>p[1]!==L[i][1]&&!no.includes(j))).slice(0,2).map(p=>p[1]),'',k),en:L[i][0]});
const noh=q=>({...q,h:''});
Object.assign(Qs,{
 lmean:()=>shuf(core()).map((w,i)=>i<15?say3(w):mc(w.ko,w.en,shuf(core().filter(x=>far(w,x))).slice(0,2).map(x=>x.en),w.n,'알맞은 영어는?')),
 ltest:()=>shuf(core()).slice(0,15).map(say3),
 ldmean:()=>[0,1,3,5,9,11,12,14].map(i=>mean(dl(),i,'무슨 뜻일까요?')),
 ldcheck:()=>[
  mc('“Do you have any plans for the vacation?”\n수아가 궁금해하는 것은?','벤의 방학 계획',['벤의 생일','벤의 취미'],'plan 계획 / vacation 방학','대화 「제주에서 보낼 방학」'),
  mc('“My aunt is going to teach me surfing.”\n벤은 이모에게 무엇을 배울 건가요?','서핑',['요리','말타기'],'surfing 서핑','대화 「제주에서 보낼 방학」'),
  mc('“Take many pictures for me, okay?”\n수아는 벤에게 무엇을 부탁하나요?','사진을 많이 찍어 달라고',['그림을 그려 달라고','기념품을 사 달라고'],'take a picture 사진을 찍다','대화 「제주에서 보낼 방학」'),
  mc('“We’re going to make pizza and lemon cake.”\n지훈이와 아빠는 무엇을 할 건가요?','피자와 레몬 케이크를 만들 것이다',['피자와 레모네이드를 주문할 것이다','케이크 가게에 갈 것이다'],'be going to ~할 것이다 / make 만들다','대화 「토요일에 뭐 할 거야?」'),
  mc('“I’m going to go to the new amusement park with my cousin.”\n노라는 누구와 함께 가나요?','사촌',['아빠','이모'],'cousin 사촌','대화 「토요일에 뭐 할 거야?」'),
  mc('“I’m looking forward to seeing the night parade.”\n노라는 밤 퍼레이드를 어떻게 생각하나요?','기대하고 있다',['무서워하고 있다','지루해하고 있다'],'look forward to ~을 기대하다','대화 「토요일에 뭐 할 거야?」')],
 ldtest:()=>[2,6,8,13].map(i=>mean(dl(),i,'무슨 뜻일까요?',[1,3,5,9,11,12,14])).concat([
  mc('다음 달에 이모를 방문할 사람은?','벤',['수아','노라'],'I’m going to visit my aunt in Jeju next month.','누구일까요?'),
  mc('새로 생긴 놀이공원에 갈 사람은?','노라',['지훈','수아'],'I’m going to go to the new amusement park','누구일까요?'),
  mc('벤이 이모에게 배울 것은?','서핑',['수영','요리'],'My aunt is going to teach me surfing.','내용 알기'),
  mc('지훈이가 토요일에 아빠와 함께 할 일은?','요리 수업 듣기',['사진 찍기','제주 여행 가기'],'I’m going to take a cooking class with my dad.','내용 알기')]),
 lflow:()=>[
  mc('이모는 마을에서 어떤 일을 하시나요?','오래된 벽을 칠하신다',['물고기를 잡으신다','기념품을 파신다'],'she started painting them last year','글의 흐름'),
  mc('주노가 벽에서 찾은 것은?','파란 물고기와 주황색 문어',['하얀 고양이와 강아지','노란 꽃과 나비'],'thirty blue fish and one orange octopus','글의 흐름'),
  mc('글쓴이가 점심 전에 끝낸 일은?','지도 그리기',['벽 칠하기','점심 준비하기'],'Before lunch, I finished drawing a map','글의 흐름'),
  mc('내일 마지막 회색 벽을 칠할 사람은?','글쓴이와 주노',['이모와 방문객들','이모와 주노'],'We are going to paint the last gray wall / My aunt isn’t going to help us','글의 흐름'),
  mc('벽을 칠한 뒤에 두 사람이 할 일은?','절벽에서 해넘이 보기',['산에서 해돋이 보기','바다에서 수영하기'],'watch the sunset from the cliff','글의 흐름')],
 lsent:()=>[0,3,4,5,7,9,11,15].map(i=>mean(S,i,'무슨 뜻일까요?')),
 lcheck:()=>Qs.check().slice(0,8),
 lphr:()=>[['I’m going to visit my aunt.','나는 이모를 방문할 것이다.',['나는 이모를 방문했다.','나는 이모를 방문하지 않는다.'],'be going to + 동사 ~할 것이다'],['She isn’t going to help us.','그녀는 우리를 도와주지 않을 것이다.',['그녀는 우리를 도와줄 것이다.','그녀는 우리를 도와주지 않았다.'],'isn’t going to ~하지 않을 것이다'],['Are you going to paint the wall?','너는 벽을 칠할 거니?',['너는 벽을 칠했니?','너는 벽을 칠할 것이다.'],'be동사가 맨 앞에 오면 묻는 문장이에요.'],['We are going to the park now.','우리는 지금 공원에 가고 있다.',['우리는 지금 공원에서 놀고 있다.','우리는 어제 공원에 갔다.'],'going to 뒤에 장소가 오면 ‘~에 가고 있다’예요.'],['Swimming is fun.','수영하는 것은 재미있다.',['나는 수영하고 있다.','나는 수영할 것이다.'],'swimming 수영하는 것'],['I enjoy drawing maps.','나는 지도 그리는 것을 즐긴다.',['나는 지도를 그리고 있다.','나는 지도를 그릴 것이다.'],'enjoy -ing ~하는 것을 즐기다'],['He finished cleaning his room.','그는 방 청소하는 것을 끝냈다.',['그는 방 청소하는 것을 시작했다.','그는 방을 청소할 것이다.'],'finish -ing ~하는 것을 끝내다'],['I’m looking forward to seeing you.','나는 너를 만나는 것이 기대된다.',['나는 너를 찾고 있다.','나는 어제 너를 만났다.'],'look forward to -ing ~하는 것을 기대하다']].map(([q,a,w,n])=>mc(q,a,w,n,'무슨 뜻일까요?')),
 lorder:()=>[['나는 말을 탈 것이다.',['I’m','going to','ride','a horse.'],'be going to + 동사의 원래 모양'],['그녀는 오지 않을 것이다.',['She','isn’t','going to','come.'],'isn’t going to ~하지 않을 것이다'],['너는 그 섬을 방문할 거니?',['Are','you','going to','visit','the island?'],'be동사를 맨 앞에 써요.'],['우리는 노래하는 것을 즐긴다.',['We','enjoy','singing.'],'enjoy 뒤에는 -ing'],['그는 저녁 요리하는 것을 끝냈다.',['He','finished','cooking','dinner.'],'finish 뒤에는 -ing'],['책을 읽는 것은 재미있다.',['Reading','books','is','fun.'],'Reading books 책을 읽는 것']].map(([q,t,n])=>or(q,t.join(' '),t,n)),
 lright:()=>[
  mc('우리는 이모를 방문할 것이다.\nWe’re going to ____ our aunt.','visit',['visiting'],'going to 뒤에는 동사의 원래 모양을 써요.','알맞은 말은?'),
  mc('나는 여행을 갈 것이다.\nI ____ going to take a trip.','am',['is'],'I 뒤에는 am을 써요.','알맞은 말은?'),
  mc('그녀는 점심을 먹지 않을 것이다.\nShe ____ going to eat lunch.','isn’t',['doesn’t'],'be going to의 부정은 be동사 뒤에 not을 써요.','알맞은 말은?'),
  mc('그는 물고기 세는 것을 즐겼다.\nHe enjoyed ____ the fish.','counting',['count'],'enjoy 뒤에는 -ing를 써요.','알맞은 말은?'),
  mc('나는 지도 그리는 것을 끝냈다.\nI finished ____ a map.','drawing',['draw'],'finish 뒤에는 -ing를 써요.','알맞은 말은?'),
  mc('벽을 칠하는 것은 힘들다.\n____ a wall is hard.','Painting',['Paint'],'‘~하는 것은’으로 문장을 시작할 때 -ing를 써요.','알맞은 말은?')],
 hform:()=>[['color 색 → 색이 다채로운',['colorful','colourful']],['last 마지막의 → 마지막으로','lastly'],['beauty 아름다움 → 아름다운','beautiful'],['enter 들어가다 → 입구, 입장',['entrance','entry']],['explore 탐험하다 → 탐험가','explorer'],['spend (시간을) 보내다 → (시간을) 보냈다','spent']].map(([q,a])=>ty(q,a,'','형태를 바꿔 써요')),
 hword:()=>shuf(ALL).slice(0,40).map(wl),
 htest:()=>shuf(ALL).slice(0,30).map(wl),
 /* NO: 공통 목록에는 있지만 이 문장이나 풀이에는 맞지 않는 말 */
 hfill:()=>{const X={during:['throughout'],schedule:['calendar'],cliff:['bluff']},NO=['admission','town','souvenirs','in particular','be wearing'];return Qs.fill().map((q,i)=>{const w=word(q.a),z=more(ty(q.q,[q.a].concat(X[q.a]||[]),i<11?w.n:w.ko,i<11?'우리말 뜻: '+w.ko:'영어 풀이에 맞는 낱말을 써요',i<11?undefined:'글자 수  '+len(q.a)),w);return {...z,a:z.a.filter(x=>!NO.includes(x))};});},
 hdfill:()=>Qs.dfill().map(noh),
 hdwrite:()=>[['거기서 뭐 할 거야? (what, be going to, there)',['What are you going to do there?','What’re you going to do there?']],['이모가 나에게 서핑을 가르쳐 주실 거야. (be going to, teach, surfing)',['My aunt is going to teach me surfing.','My aunt’s going to teach me surfing.','My aunt is going to teach surfing to me.','My aunt’s going to teach surfing to me.']],['재미있겠다! (that, sound, like, fun)',['That sounds like fun!','That sounds like a lot of fun!','That sounds like so much fun!']],['너 수영 잘해? (good, at, swim)',['Are you good at swimming?']],['나는 사촌과 놀이공원에 갈 거야. (be going to, go, amusement park, with)',['I’m','I am'].flatMap(s=>['the','the new','an'].flatMap(t=>[`${s} going to go to ${t} amusement park with my cousin.`,`${s} going to go with my cousin to ${t} amusement park.`]))],['나는 밤 퍼레이드를 보는 것이 기대돼. (look forward to, see, the night parade)',['I’m looking forward to seeing the night parade.','I am looking forward to seeing the night parade.','I look forward to seeing the night parade.']]].map(([q,a])=>ty(q,a,'','괄호 안의 말을 써서 문장을 완성해요 (모양을 바꿔야 할 수도 있어요)')),
 hpwrite:()=>Qs.pwrite().concat([
  ty('Is the writer’s aunt going to help the writer and Juno tomorrow?',['No, she isn’t','No, she is not','No, she’s not','No, the writer’s aunt isn’t','No, the writer’s aunt is not','No, my aunt isn’t','No, my aunt is not','No, her aunt isn’t','No, her aunt is not','No, his aunt isn’t','No, his aunt is not'].flatMap(s=>[s+'.',s+' going to help them.',s+' going to help them tomorrow.',s+' going to help them this time.',s+' going to help the writer and Juno.',s+' going to help the writer and Juno tomorrow.',s+' going to help us.',s+' going to help us this time.',s+' going to help us tomorrow.']).concat('No.'),'Is로 물으면 is나 isn’t로 답해요.','질문에 영어로 답하세요'),
  ty('When did the writer finish drawing the map?',['The writer','He','She','They','I'].flatMap(s=>['the map','a map','it','the map for visitors','a map for visitors'].flatMap(o=>[`${s} finished drawing ${o} before lunch.`,`Before lunch, ${s} finished drawing ${o}.`])).concat(['Before lunch.','It was before lunch.',...['The writer','He','She','They','I'].flatMap(s=>[`${s} finished it before lunch.`,`Before lunch, ${s} finished it.`])]),'finish + 동명사','질문에 영어로 답하세요'),
  ty('벽을 칠하는 것은 힘든 일이다. (동명사 주어로, paint, a wall, hard work)','Painting a wall is hard work.','동명사 주어는 it으로 바꿀 수 있어서 is를 써요.','우리말에 맞게 쓰세요'),
  ty('나는 다시 해 보는 것이 싫지 않다. (mind, try, again)',['I don’t mind trying again.','I don’t mind trying it again.'],'mind 뒤에는 동명사를 써요.','우리말에 맞게 쓰세요')]),
 hkey:()=>Qs.key().map(noh),
 hgram:()=>[
  mc('어법상 틀린 문장은?','He finished to clean the room.',['Dancing is my hobby.','My uncle isn’t going to the party.','She doesn’t mind the noise.'],'finish 뒤에는 동명사를 써서 finished cleaning이라고 해야 해요.','심화'),
  mc('빈칸에 들어갈 swim의 모양이 나머지와 다른 것은?','We are going to ____ in the lake.',['She enjoys ____ with her friends.','He is good at ____.','I don’t mind ____ in cold water.'],'be going to 뒤에는 동사원형 swim이 와요. 나머지는 모두 동명사 swimming이에요.','심화'),
  mc('We are going to ____ a mountain, and I’m looking forward to ____ photos there.','climb – taking',['climb – take','climbing – taking','climbing – take'],'be going to의 to 뒤에는 동사원형, look forward to의 to 뒤에는 동명사를 써요.','빈칸에 차례로 알맞은 것은?'),
  mc('A: Are your parents going to come to the concert?\nB: ____','No, they aren’t.',['No, they don’t.','No, we aren’t.','No, they didn’t.'],'‘너의 부모님’을 물었으니 they로, Are로 물었으니 are로 답해요.','알맞은 대답은?'),
  mc('singing의 쓰임이 나머지와 다른 것은?','They are singing on the stage.',['His job is singing on TV.','The baby started singing.','Singing together is fun.'],'‘노래하고 있다’라는 뜻의 진행형이에요. 나머지는 모두 ‘노래하는 것’이라는 뜻의 동명사예요.','심화'),
  mc('going to의 쓰임이 나머지와 다른 것은?','We are going to the airport now.',['I’m going to call you tonight.','Is he going to buy a hat?','She isn’t going to eat lunch.'],'뒤에 장소가 와서 ‘~에 가고 있다’라는 뜻이에요. 나머지는 뒤에 동사원형이 와서 ‘~할 것이다’예요.','심화')],
 hgwrite:()=>Qs.gwrite().concat([
  ty('She draws maps. She enjoys it. (한 문장으로 쓰기)','She enjoys drawing maps.','it 자리에 ‘지도를 그리는 것’을 동명사로 넣어요.','조건에 맞게 쓰세요'),
  ty('나는 그 책을 읽는 것을 끝냈다. (finish, read, the book)','I finished reading the book.','finish 뒤에는 동명사','우리말에 맞게 쓰세요'),
  ty('말을 타는 것은 재미있다. (동명사 주어로, ride a horse, fun)','Riding a horse is fun.','ride는 e를 빼고 riding / 동명사 주어는 it으로 바꿀 수 있어서 is','우리말에 맞게 쓰세요'),
  ty('너는 다음 달에 무엇을 할 거니? (what, be going to, next month)',['What are you going to do next month?','What’re you going to do next month?','Next month, what are you going to do?'],'What + be동사 + 주어 + going to + 동사원형 ~?','우리말에 맞게 쓰세요')])
});
const PICK=`# 이모네 마을
My aunt [live/lives*] in a small village by the sea. The walls there were old and gray, so she started [painting*/paint] them last year. Painting a wall [is*/are] hard work, but she never gives up. Now, the narrow streets [is/are*] full [of*/with] colorful pictures. This morning, I [arrive/arrived*] here with my brother, Juno. He enjoyed [counting*/to count] the fish on the walls. He found thirty blue fish and one orange octopus! Before lunch, I finished [to draw/drawing*] a map for visitors.
# 내일의 계획
Tomorrow is going to [being/be*] a special day. We are going to [paint*/painting] the last gray wall together. Juno [are/is*] going to draw a big whale, and I am going to add some birds. My aunt [isn’t*/doesn’t] going to help us this time. “It’s your wall,” she said with a smile. [Do/Are*] we going to make mistakes? Maybe, but I don’t mind [trying*/to try] again. After painting, we are [go/going*] to watch the sunset from the cliff. My aunt says the view is fantastic, so I’m looking forward to [see/seeing*] it!`;
const BLANK=`# 이모네 마을
My aunt lives in a small [village] by the [sea]. The walls there were [old] and gray, so she started painting them last year. Painting a wall is [hard] work, but she never gives up. Now, the [narrow] streets are [full] of [colorful] pictures. This [morning], I arrived here with my [brother], Juno. He enjoyed counting the fish on the walls. He found thirty blue fish and one orange octopus! Before [lunch], I finished drawing a [map] for visitors.
# 내일의 계획
Tomorrow is going to be a special day. We are going to paint the last gray wall [together]. Juno is going to draw a big [whale], and I am going to add some birds. My aunt isn’t going to [help] us this time. “It’s your wall,” she said with a [smile]. Are we going to make [mistakes]? Maybe, but I don’t [mind] trying again. After painting, we are going to watch the [sunset] from the [cliff]. My aunt says the [view] is fantastic, so I’m looking [forward] to seeing it!`;
const HBLANK=['aunt [lives] in|aunt lives in','she [started] painting|she started painting','she [never] gives|she never gives','He [enjoyed] [counting] the|He enjoyed counting the','He [found] thirty|He found thirty','I [finished] drawing|I finished drawing','a [special] day|a special day','to [add] some|to add some','is [fantastic],|is fantastic,'].reduce((t,x)=>{const [a,b]=x.split('|');return t.replace(b,a);},BLANK);
const FIX=`# 지문 1 · 어법상 틀린 곳 다섯 군데
My aunt lives in a small village by the sea. The walls there were old and gray, so she started painting them last year. [Paint=Painting/To paint=‘칠하는 것’이 주어라서 동명사를 쓴다] a wall is hard work, but she never gives up. Now, the narrow streets [is=are=주어 the narrow streets는 they로 바꿀 수 있다] full [with=of=be full of ~로 가득하다] colorful pictures. This morning, I arrived here with my brother, Juno. He enjoyed [count=counting=enjoy 뒤에는 동명사] the fish on the walls. He found thirty blue fish and one orange octopus! Before lunch, I finished [draw=drawing=finish 뒤에는 동명사] a map for visitors.
# 지문 2 · 어법상 틀린 곳 세 군데와 내용이 맞지 않는 낱말 두 개
Tomorrow is going to [being=be=be going to 뒤에는 동사원형] a special day. We are going to paint the last gray wall together. Juno is going to draw a big [shark=whale=주노는 고래를 그릴 것이다], and I am going to add some birds. My aunt isn’t going to help us this time. “It’s your wall,” she said with a smile. [Do=Are=be going to의 의문문은 be동사를 주어 앞에 쓴다] we going to make mistakes? Maybe, but I don’t mind trying again. After painting, we are going to watch the [sunrise=sunset=벽을 칠한 뒤에 해넘이를 볼 것이다] from the cliff. My aunt says the view is fantastic, so I’m looking forward to [see=seeing=look forward to 뒤에는 동명사] it!`;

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
 ['핵심 표현','계획을 묻고, 기대된다고 하는 말 · 4문제','새로 씀',()=>quiz('dexp')],
 ['대화 빈칸','들은 말을 써요 · 8문제','새로 씀',()=>quiz('dfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화문 시험','80점이면 통과 · 10문제','새로 씀',()=>quiz('dtest',80)]]},
{t:'본문',d:'A New Color for the Village · 새로 쓴 지문',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['끊어 읽고 해석하기','빗금대로 끊어 읽고 우리말을 맞춰요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 4문제','새로 씀',()=>quiz('pwrite')],
 ['지문 빈칸 완성','첫 글자를 보고 21곳을 채워요','새로 씀',()=>blank()]]},
{t:'문법',d:'동명사 · be going to · 워크북 15~17쪽',s:[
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
{t:'본문',d:'A New Color for the Village · 내용 파악 위주',s:[
 ['듣고 읽기','문장마다 해석을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','누가 무엇을 왜 하는지 · 5문제','새로 씀',()=>quiz('lflow')],
 ['끊어 읽고 해석하기','우리말 조각을 순서대로 눌러요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['문장 뜻 고르기','셋 가운데 알맞은 뜻을 골라요 · 8문제','새로 씀',()=>quiz('lsent')],
 ['내용 확인','○✕로 답해요 · 8문제','새로 씀',()=>quiz('lcheck')]]},
{t:'문법',d:'쓰지 않고 고르고 순서 맞추기',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','9·11·13·16쪽',()=>gram()],
 ['무슨 뜻일까','‘~하는 것, ~할 것이다’를 가려요 · 8문제','새로 씀',()=>quiz('lphr')],
 ['순서 맞추기','낱말 조각을 눌러 문장을 만들어요 · 6문제','새로 씀',()=>quiz('lorder')],
 ['맞는 말 고르기','둘 가운데 하나를 골라요 · 6문제','새로 씀',()=>quiz('lright')]]}];
/* 상: 첫 글자 힌트 없이, 문장 쓰기와 심화 문제를 더함 */
const HI=[
{t:'어휘',d:'58개 전부 · 첫 글자 힌트 없음',s:[
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~4쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','5쪽',()=>pairs(SYN)],
 ['형태 바꾸기','‘~한’, ‘~으로’, 사람을 나타내는 말, 과거형으로 바꿔 써요 · 6문제','5쪽',()=>quiz('hform')],
 ['뜻 보고 쓰기','글자 수만 보고 써요 · 40문제','2~7쪽',()=>quiz('hword')],
 ['문장·영어 풀이 쓰기','보기 없이 직접 써요 · 19문제','3~7쪽',()=>quiz('hfill')],
 ['어휘 시험','쓰기 30문제 · 90점이면 통과','전체',()=>quiz('htest',90)]]},
{t:'대화문',d:'대화 2개 · 문장 쓰기까지',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['대화 빈칸','힌트 없이 써요 · 8문제','새로 씀',()=>quiz('hdfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화 영작','우리말을 보고 문장을 써요 · 6문제','새로 씀',()=>quiz('hdwrite')],
 ['대화문 시험','10문제 · 90점이면 통과','새로 씀',()=>quiz('dtest',90)]]},
{t:'본문',d:'A New Color for the Village · 서술형 강화',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 8문제','새로 씀',()=>quiz('hpwrite')],
 ['지문 빈칸 완성','힌트 없이 31곳을 채워요','새로 씀',()=>blank(true)]]},
{t:'문법',d:'동명사 · be going to · 심화',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','9·11·13·16쪽',()=>gram()],
 ['지문 속 핵심문법','힌트 없이 완성해요 · 8문제','새로 씀',()=>quiz('hkey')],
 ['어법 고르기','지문을 읽으며 16곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['심화 문제','시험에 나오는 어려운 유형 · 6문제','새로 씀',()=>quiz('hgram')],
 ['문법 서술형','문장 바꾸기와 영작 · 8문제','새로 씀',()=>quiz('hgwrite')]]}];
const LV={lo:{n:'🌱 하 · 기초',st:LO,m:'단어 30개 · 영어 쓰기 없음 · 통과 70점'},mid:{n:'🌿 중 · 기본',st:MID,m:'단어 58개 · 첫 글자 힌트를 보고 쓰기 · 통과 80점'},hi:{n:'🌳 상 · 심화',st:HI,m:'단어 58개 · 힌트 줄이고 문장 쓰기 추가 · 통과 90점'}};
const total=l=>LV[l].st.flatMap(x=>x.s).reduce((n,y)=>{const f=y[3].toString(),m=f.match(/quiz\('(\w+)'/);return n+(m?Qs[m[1]]().length:/blank\(true/.test(f)?31:/blank/.test(f)?21:/pick/.test(f)?16:/fix/.test(f)?10:/pairs\(\[/.test(f)?15:/pairs/.test(f)?10:0);},0);
const SYN=[['뜻이 같은 말',[['fantastic','wonderful'],['be full of','be filled with'],['by bicycle','by bike'],['vacation','holiday'],['all day long','the whole day']]],['뜻이 반대인 말',[['narrow','wide'],['early','late'],['sunrise','sunset'],['last month','next month'],['buy','sell']]]];
const GRAM=`<div class="card"><b>핵심문법 ① 동명사 (-ing)</b><div class="gr"><b>동사원형 + -ing: ~하는 것, ~하기</b><br>동사를 명사처럼 쓰고 싶을 때 써요.</div><p>· 주어로: <b>Painting a wall is hard work.</b> 벽을 칠하는 것은 힘든 일이다.<br>&nbsp; 동명사 하나가 주어면 it으로 바꿀 수 있어서 is를 써요. (지난 일은 was)</p><p>· enjoy, finish, mind, give up 뒤에: <b>He enjoyed counting the fish.</b> ○ &nbsp; He enjoyed to count ✕<br>· start, like 뒤에는 동명사와 to + 동사원형을 둘 다 쓸 수 있어요. &nbsp; started painting = started to paint<br>· want, hope, plan 뒤에는 to + 동사원형을 써요. &nbsp; I want to paint.</p><p>· 전치사(after, at, for 등) 뒤에: <b>After painting</b> 칠하고 난 뒤에 &nbsp; <b>good at swimming</b> 수영을 잘하는<br>· look forward to의 to도 전치사라서 뒤에 동명사를 써요. &nbsp; <b>I’m looking forward to seeing it.</b></p><p>· 만드는 법: 대부분 -ing (painting) / e로 끝나면 보통 e를 빼고 -ing (ride → riding, 하지만 see → seeing) / 짧은 모음 하나 + 자음 하나로 끝나는 짧은 동사는 보통 자음을 한 번 더 (swim → swimming)</p><p>구별하기: be동사 뒤의 -ing는 두 가지 뜻이 있어요.<br>She <b>is cooking</b> now. 요리하고 있다 (진행형) &nbsp; Her hobby is <b>cooking</b>. 요리하는 것 (동명사)</p></div>
 <div class="card"><b>핵심문법 ② be going to + 동사원형</b><div class="gr"><b>~할 것이다: 미리 정해 둔 계획이나 앞으로의 일</b><br>I am &nbsp; · &nbsp; you, we, they are &nbsp; · &nbsp; he, she, it is &nbsp; + going to + 동사원형</div><p><b>We are going to paint the wall.</b> 우리는 벽을 칠할 것이다.<br><b>Tomorrow is going to be a special day.</b> 내일은 특별한 날이 될 것이다.</p><p>· 부정문: be동사 + not + going to &nbsp; <b>My aunt isn’t going to help us.</b><br>· 의문문: be동사 + 주어 + going to ~? &nbsp; <b>Are they going to come?</b> – Yes, they are. / No, they aren’t.<br>· 무엇을 할지 물을 때: <b>What are you going to do?</b></p><p>구별하기: going to 뒤에 장소가 오면 ‘~에 가고 있다’, ‘(곧) ~에 갈 것이다’예요.<br><b>I’m going to the library.</b> 나는 도서관에 가고 있다. &nbsp; <b>I’m going to visit the library.</b> 나는 도서관을 방문할 것이다.</p><p>to 뒤의 모양도 달라요.<br>I’m going to <b>see</b> it. (동사원형) &nbsp; I’m looking forward to <b>seeing</b> it. (동명사)</p></div>`;
/* 음원: 단어 w00~, 대화 d0-0~, 본문 s00~ (차례대로) */
const AUDIO={};const no=i=>String(i).padStart(2,'0');
ALL.forEach((w,i)=>AUDIO[w.en]='w'+no(i));D.forEach((d,i)=>d.l.forEach((x,k)=>AUDIO[x[1]]=`d${i}-${k}`));S.forEach((x,i)=>AUDIO[x[0]]='s'+no(i));
return { W, D, S, Qs, PICK, BLANK, HBLANK, FIX, GRAM, SYN, LV, total, groups, AUDIO, audioBase: 'naesin-audio/m1-donga4/' };
} });
