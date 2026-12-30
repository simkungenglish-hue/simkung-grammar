/* 심쿵에듀 내신대비 단원 자료: 천재(조수경) 고1 공통영어1 4과
   우리 워크북 「고1 천재(조수경) 4과」의 단어와, 같은 주제·문법으로 새로 쓴 지문(What the Wetland Told Us)·대화문·문제예요. 교과서 원문은 넣지 않아요.
   화면은 naesin-study.js 가 그려요. */
'use strict';
window.NS_PACKS = window.NS_PACKS || [];
NS_PACKS.push({ id: 'chun-h1-4', book: '천재(조수경)', grade: '고1', lesson: '4과', title: '짐작해서 말하기·해야 할 일 말하기 · 위기에 처한 생태계 살리기', passage: 'What the Wetland Told Us · 습지가 들려준 이야기',
  book_parts: { 어휘: [2, 3, 4, 5], 대화문: [6, 7], 문법: [8, 9], 본문: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30] }, make(E) {
const { shuf, mc, ox, ty, or, wr, vList, memo, pairs, quiz, talk, read, blank, gram, pick, fix } = E;
const W = [
['본문 어휘 ①',2,`a variety of|다양한|= various / 뒤에 복수 명사
marine|해양의, 바다의|marine animals 해양 동물
coral|산호|a coral reef 산호초
over the course of|~에 걸쳐서|course 과정
form|형성하다; 형태|formation 형성
structure|구조물, 구조|a large structure 큰 구조물
landscape|풍경|a beautiful landscape 아름다운 풍경
valuable|가치 있는, 귀중한|value 가치
crucial|아주 중요한|= very important
ecosystem|생태계|a healthy ecosystem 건강한 생태계
shelter|은신처, 피난처|provide shelter 은신처를 제공하다
diversity|다양성|diverse 다양한
depend on|~에 의존하다|= rely on
survival|생존|survive 살아남다
predator|포식자|↔ prey 먹이
reproduce|번식하다|reproduction 번식
raise|기르다; 들어 올리다|raise – raised – raised
generate|발생시키다|generate power 전기를 일으키다
barrier|장벽|a natural barrier 자연적인 장벽
reduce|줄이다|reduction 감소
consequently|결과적으로|= as a result
organism|유기체, 생물|= living thing
treat|치료하다; 대하다|treatment 치료
threat|위협|threaten 위협하다`],
['본문 어휘 ②',3,`endangered|멸종 위기에 처한|danger 위험
disappear|사라지다|↔ appear / 수동태로 쓰지 않는다
swift|빠른, 신속한|swiftly 신속하게
estimate|추정하다|estimation 추정
destructive|파괴적인|destroy 파괴하다
careless|부주의한|↔ careful
due to|~ 때문에|= because of / 뒤에 명사
rise|상승; 오르다|rise – rose – risen
dump|(쓰레기를 마구) 버리다|dump trash 쓰레기를 버리다
inhabitant|서식 동물, 주민|inhabit 서식하다
advanced|첨단의, 고급의|advance 발전하다
restore|복원하다|restoration 복원
efficient|효율적인|efficiency 효율성
delicate|연약한, 섬세한|= easily broken
encounter|마주치다|= meet by chance
toxic|독성의|= poisonous
eliminate|제거하다|= remove
propose|제안하다|proposal 제안
artificial|인공적인|↔ natural
take steps|조치를 취하다|= take action
avoid|피하다|avoid + 동명사 ~하는 것을 피하다
chemical|화학 물질; 화학의|chemistry 화학
maintain|유지하다|maintenance 유지
spread the word|말을 퍼뜨리다, 널리 알리다|spread – spread – spread`],
['대화문 표현','6~7',`it seems that|~인 것 같다|= I think that / 뒤에 주어 + 동사
What’s wrong?|무슨 일이야?|걱정스러워 보이는 사람에게 묻는 말
should|~해야 한다|should + 동사원형
turn off|(불·전원을) 끄다|↔ turn on 켜다
forget to|~하는 것을 잊다|forget – forgot – forgotten
waste|낭비하다; 쓰레기|What a waste! 정말 낭비야!
leaf|잎|복수형 leaves
look worried|걱정스러워 보이다|look + 형용사 ~해 보이다
once a week|일주일에 한 번|twice a week 일주일에 두 번
sunlight|햇빛|셀 수 없는 명사
water|(식물에) 물을 주다; 물|water a plant 화분에 물을 주다
own|자신의|my own cup 나만의 컵
free|무료의; 자유로운|a free drink 무료 음료
recycle|재활용하다|recycling 재활용
handkerchief|손수건|use a handkerchief 손수건을 쓰다
agree|동의하다|↔ disagree`]
].map(([t,p,s])=>({t,p,w:s.split('\n').map(l=>{const [en,ko,n]=l.split('|');return {en,ko,n};})}));
const ALL = W.flatMap(g=>g.w);

const D = [
{t:'비 오는 날의 고민',f:'짐작해서 말하기 · 해야 할 일 말하기',l:[
 ['Haeun','Noah, is the student council still looking for ideas to cut down on trash?','노아야, 학생회에서 쓰레기를 줄일 아이디어를 아직 찾고 있어?'],
 ['Noah','Yes, we’re talking about umbrella bags this week. Our school used over two thousand of them last month.','응, 이번 주에는 우산 비닐 이야기를 하고 있어. 우리 학교가 지난달에 그걸 2천 장 넘게 썼거든.'],
 ['Haeun','That many? It is likely that most of them were used for only a few minutes.','그렇게 많이? 그 대부분은 겨우 몇 분 동안만 쓰였을 것 같아.'],
 ['Noah','Exactly. What a waste! One member wants to buy an umbrella dryer, but it’s too expensive.','바로 그거야. 정말 낭비야! 한 학생이 우산 건조기를 사고 싶어 하는데, 그건 너무 비싸.'],
 ['Haeun','My cousin’s school has a big mat by the door. Students shake the water off their umbrellas on it.','내 사촌의 학교에는 문 옆에 큰 매트가 있어. 학생들이 그 위에서 우산의 물을 털어.'],
 ['Noah','That’s clever! It seems that a mat is cheaper and easier to use.','기발하다! 매트가 더 싸고 쓰기도 더 쉬운 것 같아.'],
 ['Haeun','You should share that idea at your next meeting. I have some photos of the mat.','너는 다음 회의에서 그 아이디어를 말해야 해. 나한테 그 매트 사진이 몇 장 있어.'],
 ['Noah','Thanks! The meeting is on Thursday, so please send me the photos by Wednesday.','고마워! 회의가 목요일이니까 수요일까지 그 사진들을 나에게 보내 줘.']]},
{t:'개울가의 오리',f:'짐작해서 말하기 · 해야 할 일 말하기',l:[
 ['Yeji','Adam, why did you stop? We’re going to be late for the movie.','애덤, 왜 멈췄어? 우리 영화 시간에 늦겠어.'],
 ['Adam','Look at those ducks by the stream. It seems that something is wrong with the small one.','개울가에 있는 저 오리들 좀 봐. 작은 오리에게 무슨 문제가 있는 것 같아.'],
 ['Yeji','Oh, no. There is a fishing line around its leg. Someone was really careless.','이런. 다리에 낚싯줄이 감겨 있어. 누군가 정말 부주의했네.'],
 ['Adam','Poor thing! Can we take it off ourselves?','불쌍해라! 우리가 직접 풀어 줄 수 있을까?'],
 ['Yeji','No, we shouldn’t touch the duck. Wild animals get scared easily, and it could hurt itself.','아니, 오리를 만지면 안 돼. 야생 동물은 쉽게 겁을 먹어서 스스로 다칠 수도 있어.'],
 ['Adam','You’re right, but I don’t want to just leave it here.','네 말이 맞지만, 그냥 여기 두고 가고 싶지는 않아.'],
 ['Yeji','We should call the wildlife center. The people there know how to help.','야생 동물 센터에 전화해야 해. 그곳 사람들은 어떻게 도와야 하는지 알아.'],
 ['Adam','OK, I’ll call them right away. Please watch the ducks. The movie can wait.','알겠어, 내가 바로 전화할게. 너는 오리들을 지켜봐 줘. 영화는 나중에 봐도 돼.']]}];

const S = [
['On summer nights, the wetland near Nari’s village used to be as noisy as a busy market.','여름밤이면 나리네 마을 근처의 습지는 붐비는 시장만큼 시끄러웠다.','used to + 동사원형 (예전에는) ~했다 / as + 형용사 + as …만큼 ~한 / wetland 습지'],
['Hundreds of frogs sang there, so her grandfather jokingly called the place “the village radio.”','수백 마리의 개구리가 그곳에서 울어서, 그녀의 할아버지는 농담으로 그곳을 ‘마을 라디오’라고 불렀다.','hundreds of 수백의 / call A B A를 B라고 부르다'],
['Last summer, however, the wetland was strangely silent, and no one could explain the reason why the frogs had disappeared.','그런데 지난여름에는 습지가 이상하게 조용했고, 아무도 개구리들이 사라진 이유를 설명할 수 없었다.','the reason why + 주어 + 동사 / disappear는 수동태로 쓰지 않는다. had disappeared 과거완료',1],
['Curious about the silence, Nari and her science club decided to examine the water and the soil.','그 고요함이 궁금해서, 나리와 과학 동아리는 물과 흙을 조사하기로 결심했다.','Curious about ~ 앞에 Being이 생략된 분사구문 / decide + to부정사 ~하기로 결심하다'],
['“Bottles, old tires, and even a refrigerator have been thrown into the reeds,” Nari wrote in her notebook that evening.','“병과 낡은 타이어, 심지어 냉장고까지 갈대밭에 버려져 있다.”라고 나리는 그날 저녁 공책에 적었다.','have been + 과거분사: 주어가 여럿(Bottles, tires, a refrigerator)이라 have / throw – threw – thrown / reed 갈대',2],
['“Toxic chemicals from nearby farms have also been carried here by the rain.”','“근처 농장에서 나온 독성 화학 물질도 비에 실려 이곳으로 흘러왔다.”','주어는 farms가 아니라 chemicals / have와 been 사이에 also가 들어갔다 / by the rain 비에 의해',2],
['Their teacher, Ms. Oh, reminded them that a wetland is far more than a muddy field full of insects.','그들의 선생님인 오 선생님은 습지가 벌레로 가득한 진흙땅에 그치지 않는다는 것을 일깨워 주셨다.','remind + 사람 + that ~에게 …을 일깨우다 / far + 비교급 훨씬 더'],
['It absorbs heavy rain like a giant sponge, and that is the reason why the village rarely floods.','습지는 거대한 스펀지처럼 많은 비를 빨아들이는데, 그것이 마을에 홍수가 거의 나지 않는 이유이다.','that is the reason why + 결과 / rarely 거의 ~하지 않는 / absorb 흡수하다',1],
['“If this ecosystem breaks down, animals will lose their home, and we will lose our barrier against floods,” she warned.','“이 생태계가 무너지면 동물들은 집을 잃고, 우리는 홍수를 막아 주는 장벽을 잃게 될 거야.”라고 선생님이 경고하셨다.','if절에서는 미래의 일도 현재시제(breaks)로 쓴다 / break down 무너지다'],
['Determined to take steps before it was too late, the students invited every neighbor to a village meeting.','너무 늦기 전에 조치를 취하기로 굳게 마음먹고, 학생들은 모든 이웃을 마을 회의에 초대했다.','Determined to ~ ~하기로 굳게 마음먹고 (분사구문) / every + 단수 명사'],
['At first, some farmers were against the cleanup plan because they depended on the chemicals to protect their crops.','처음에 몇몇 농부들은 농작물을 지키려고 그 화학 물질에 의존하고 있었기 때문에 습지를 깨끗이 하자는 계획에 반대했다.','against ~에 반대하는 ↔ for ~에 찬성하는 / because + 주어 + 동사'],
['That was why Nari did not blame anyone; instead, she asked the farmers to share their knowledge.','그것이 나리가 아무도 탓하지 않은 이유였다. 대신 그녀는 농부들에게 그들의 지식을 나눠 달라고 부탁했다.','That was why ~ = That was the reason why ~ (the reason 생략) / ask + 사람 + to부정사 ~에게 …해 달라고 부탁하다',1],
['One of them suggested raising ducks, which eat the insects and weeds in the rice fields.','그들 중 한 명이 논에 있는 벌레와 잡초를 먹는 오리를 기르자고 제안했다.','suggest + 동명사 ~하자고 제안하다 / , which: 앞의 ducks를 덧붙여 설명하는 관계대명사 / weed 잡초'],
['One year has passed since then, and the wetland has been restored little by little.','그 뒤로 1년이 지났고, 습지는 조금씩 복원되어 왔다.','has passed는 능동, has been restored는 수동 (습지는 복원되는 쪽) / little by little 조금씩',2],
['Most of the trash has been removed, and a wooden path has been built to protect the delicate plants.','쓰레기의 대부분이 치워졌고, 연약한 식물을 보호하기 위해 나무 길이 만들어졌다.','most of + 명사: 동사는 뒤의 명사(the trash)에 맞춘다 → has / to protect ~하기 위해',2],
['Best of all, the frogs have come back, and the “village radio” is playing louder than ever.','무엇보다도 개구리들이 돌아왔고, ‘마을 라디오’는 그 어느 때보다 더 크게 울리고 있다.','come은 수동태로 쓰지 않는다 → have come / 비교급 + than ever 그 어느 때보다 더 ~하게'],
['When visitors complain about the noise, Nari smiles and tells them the reason why she loves it.','방문객들이 그 소음에 대해 불평하면, 나리는 웃으며 자기가 그것을 아주 좋아하는 이유를 말해 준다.','tell + 사람 + the reason why ~에게 …하는 이유를 말하다 / complain about ~에 대해 불평하다',1],
['“A silent wetland is a warning,” she says, “but a noisy one is proof that we can change.”','“조용한 습지는 경고예요. 하지만 시끄러운 습지는 우리가 변할 수 있다는 증거예요.”라고 그녀는 말한다.','one = wetland / proof that ~ ~라는 증거 (that은 proof의 내용을 설명한다)']];

const word=en=>ALL.find(w=>w.en===en);
/* 첫 글자나 글자 수 힌트에 맞는 다른 낱말도 정답으로 받아요 */
const SAME={marine:['maritime'],structure:['framework'],valuable:['precious'],crucial:['critical','pivotal'],ecosystem:['eco system'],shelter:['sanctuary','hideout','retreat'],'depend on':['depend upon'],reproduce:['propagate'],raise:['rear','breed'],barrier:['barricade'],reduce:['lessen','shrink'],organism:['creature'],threat:['menace'],endangered:['threatened'],swift:['speedy','quick','rapid','brisk'],destructive:['devastating'],careless:['reckless','heedless'],dump:['discard','ditch','toss'],restore:['rebuild','recover','reconstruct'],eliminate:['eradicate','erase','exterminate'],propose:['suggest'],avoid:['evade','dodge','elude','avert'],maintain:['preserve'],'spread the word':['spread the news'],'it seems that':['it looks like','it seems like'],'What’s wrong?':['What is wrong?'],'turn off':['shut off'],'look worried':['look anxious','seem worried','seem anxious'],sunlight:['sunshine'],handkerchief:['hankie','hanky']};
const more=(q,w)=>({...q,a:[].concat(q.a,SAME[w.en]||[])}), wk=w=>more(wr(w.ko,w.en),w);
/* 말 조각을 이어 인정하는 답을 모두 만들어요 */
const all=(...p)=>p.reduce((r,b)=>r.flatMap(x=>b.map(y=>(x+' '+y).trim())),['']);
const WHY=['why','the reason why','the reason','the reason that'];
const Qs = {
 write:()=>'structure|landscape|valuable|crucial|ecosystem|shelter|diversity|survival|predator|barrier|threat|endangered|estimate|careless|restore|efficient|artificial|chemical|maintain|take steps|recycle'.split('|').map(e=>wk(word(e))),
 fill:()=>{const g=(L,box)=>L.map(([q,a])=>mc(q,a,shuf(box.filter(b=>b!==a)).slice(0,3),'','빈칸에 알맞은 낱말은?'));
  return g([['The old vase is so ____ that it can break at the slightest touch.','delicate'],['These mushrooms are ____. One bite can make you very sick.','toxic'],['The ____ driver did not see the red light.','careless'],['These flowers look real, but they are ____. They are made of paper.','artificial'],['Fewer than a hundred of these birds are left in the world. They are ____.','endangered']],['delicate','toxic','careless','artificial','endangered'])
  .concat(g([['Plants, animals, and soil are all connected in one ____.','ecosystem'],['We found a ____ where we could stay dry until the rain stopped.','shelter'],['The lion is a ____ that hunts zebras and deer.','predator'],['The police put up a ____ to keep people off the broken bridge.','barrier'],['Food and water are necessary for ____. No one can live without them for long.','survival'],['The long dry season was a serious ____ to the lives of wild animals.','threat']],['ecosystem','shelter','predator','barrier','survival','threat']),
  g([['to bring something back to its original condition','restore'],['to keep something in the same good condition','maintain'],['to use more of something than you need','waste'],['to bring the amount or size of something down','reduce'],['to offer a plan or an idea for others to consider','propose'],['to guess a number by using the information you have','estimate'],['to turn used things into something that can be used again','recycle'],['to go out of sight or stop existing','disappear']],['restore','maintain','waste','reduce','propose','estimate','recycle','disappear']).map(q=>({...q,sub:'영어 풀이에 맞는 낱말은?'})));},
 vtest:()=>{const L=shuf(ALL).slice(0,20);return L.map((w,i)=>i%2?wk(w):mc(w.en,w.ko,shuf(ALL.filter(x=>x.ko!==w.ko)).slice(0,3).map(x=>x.ko),w.n,'알맞은 뜻은?'));},
 dexp:()=>[
  mc('누군가 안내판을 치운 것 같다고 짐작해서 말할 때','It seems that someone took the sign away.',['I hope someone takes the sign away.','Someone should take the sign away.','I asked someone to take the sign away.'],'It seems that + 주어 + 동사 ~인 것 같아. 확실하지 않은 일을 짐작해서 말해요.','알맞은 말은?'),
  mc('친구에게 우산을 가져가야 한다고 말할 때','You should take an umbrella.',['You seem to have an umbrella.','You don’t need to take an umbrella.','You already took an umbrella.'],'You should + 동사원형 너는 ~해야 해.','알맞은 말은?'),
  mc('It seems that he is busy. 와 뜻이 가장 가까운 것은?','I think that he is busy.',['I hope that he is busy.','I’m sure that he isn’t busy.','I know why he is busy.'],'I think that ~도 확실하지 않은 일을 말할 때 써요.','바꿔 쓸 수 있는 말은?'),
  mc('You should apologize to her. 와 뜻이 가장 가까운 것은?','You need to apologize to her.',['You used to apologize to her.','You want to apologize to her.','You happened to apologize to her.'],'You need to ~, You must ~도 해야 할 일을 말할 때 써요.','바꿔 쓸 수 있는 말은?')],
 dfill:()=>[
  ty('Noah, is the student council still looking for ideas to cut down on ____?',['trash','garbage','waste','rubbish','litter'],'cut down on ~을 줄이다','노아야, 학생회에서 쓰레기를 줄일 아이디어를 아직 찾고 있어?','t _'),
  ty('It is ____ that most of them were used for only a few minutes.',['likely','probable'],'it is likely that ~일 가능성이 높다, ~일 것 같다','그 대부분은 겨우 몇 분 동안만 쓰였을 것 같아.','l _'),
  ty('Exactly. What a ____!','waste','What a waste! 정말 낭비야!','바로 그거야. 정말 낭비야!','w _'),
  ty('It ____ that a mat is cheaper and easier to use.',['seems','appears'],'It seems that ~인 것 같다','매트가 더 싸고 쓰기도 더 쉬운 것 같아.','s _'),
  ty('Oh, no. There is a fishing ____ around its leg.',['line','string'],'a fishing line 낚싯줄','이런. 다리에 낚싯줄이 감겨 있어.','l _'),
  ty('Someone was really ____.',['careless','reckless','heedless','thoughtless','negligent','inattentive'],'careless 부주의한','누군가 정말 부주의했네.','c _'),
  ty('Wild animals get ____ easily, and it could hurt itself.',['scared','frightened','afraid','startled'],'get scared 겁을 먹다','야생 동물은 쉽게 겁을 먹어서 스스로 다칠 수도 있어.','s _'),
  ty('We ____ call the wildlife center.',['should','must','have to','need to','ought to'],'should + 동사원형 ~해야 한다','야생 동물 센터에 전화해야 해.','s _')],
 dorder:()=>D.map(d=>({k:'or',col:1,q:d.t,sub:'대화가 자연스럽게 이어지도록 순서대로 눌러요',a:d.l.map(x=>x[0]+': '+x[1]).join('\n'),t:d.l.map(x=>x[0]+': '+x[1]),n:''})),
 dtest:()=>[
  mc('A: The classroom windows are open, and it’s raining hard.\nB: ____','We should close them right away.',['The windows are made of glass.','I went there last weekend.','It seems that the rain has stopped.'],'비가 들이치니까 해야 할 일을 말해요.','알맞은 대답은?'),
  mc('A: Minho isn’t answering his phone. Do you know why?\nB: ____','It seems that he is still sleeping.',['He answered every question on the test.','You should write down my phone number.','I bought this phone last month.'],'까닭을 짐작해서 말해요.','알맞은 대답은?'),
  mc('A: I have a terrible headache.\nB: ____','You should get some rest.',['I’m glad to hear that.','You should turn up the music.','It seems that you feel great.'],'아픈 친구에게 해야 할 일을 알려 줘요.','알맞은 대답은?'),
  mc('A: ____\nB: You should talk to her and say sorry first.','I had a fight with my best friend. What should I do?',['Where should I meet my best friend tonight?','What does your best friend look like?','How long have you known your best friend?'],'먼저 사과하라고 했으니 다툰 일을 말해야 해요.','알맞은 말은?'),
  mc('학생회가 이번 주에 이야기하고 있는 것은?','우산 비닐',['잃어버린 우산','젖은 운동장','지붕에서 새는 물'],'we’re talking about umbrella bags this week','대화 「비 오는 날의 고민」'),
  mc('우산 건조기를 사기 어려운 까닭은?','값이 너무 비싸서',['소리가 너무 커서','놓을 자리가 없어서','금방 고장 나서'],'it’s too expensive','대화 「비 오는 날의 고민」'),
  mc('작은 오리에게 생긴 문제는?','다리에 낚싯줄이 감겼다',['날개가 부러졌다','먹이를 찾지 못했다','무리에서 떨어졌다'],'There is a fishing line around its leg.','대화 「개울가의 오리」'),
  mc('예지가 오리를 만지면 안 된다고 한 까닭은?','오리가 겁을 먹고 다칠 수 있어서',['오리가 병을 옮길 수 있어서','오리가 잠을 자고 있어서','오리에게 주인이 있어서'],'Wild animals get scared easily, and it could hurt itself.','대화 「개울가의 오리」'),
  mc('두 대화에 모두 나오는 말은?','It seems that ~.',['It is likely that ~.','What a waste!','Poor thing!'],'노아와 애덤이 모두 짐작해서 말해요.','두 대화를 떠올려 보세요'),
  mc('It seems that she ____ the answer.','knows',['know','knowing','to know'],'that 뒤에는 주어 + 동사가 와요. 주어가 she라서 knows예요.','알맞은 말은?')],
 flow:()=>[
  mc('예전에 습지가 여름밤마다 시끄러웠던 까닭은?','개구리들이 울어서',['시장이 열려서','라디오를 틀어 놓아서','홍수가 자주 나서'],'Hundreds of frogs sang there','글의 흐름 ①'),
  mc('농부들이 계획에 반대한 까닭을 알고 나리는 어떻게 했나요?','지식을 나눠 달라고 부탁했다',['농장을 옮기라고 했다','동아리를 그만두었다','경찰에 신고했다'],'she asked the farmers to share their knowledge','글의 흐름 ②'),
  mc('습지는 어떻게 바뀌었나요?','시끄러움 → 조용함 → 다시 시끄러움',['조용함 → 시끄러움 → 다시 조용함','더러움 → 깨끗함 → 다시 더러움','깨끗함 → 시끄러움 → 사라짐'],'noisy → strangely silent → louder than ever','글의 흐름 ③'),
  mc('이 글의 주제로 가장 알맞은 것은?','마을 사람들이 함께 되살린 습지',['개구리를 집에서 기르는 방법','시골 마을의 소음 문제','농작물 값이 오른 까닭'],'학생과 농부가 힘을 모아 습지를 복원한 이야기예요.','글 전체 보기'),
  mc('이 글의 교훈과 가장 가까운 말은?','탓하기보다 함께 방법을 찾으면 바꿀 수 있다',['자연은 가만히 두면 저절로 회복된다','문제를 일으킨 사람부터 벌을 주어야 한다','시끄러운 곳은 피하는 것이 좋다'],'Nari did not blame anyone; instead, …','글 전체 보기'),
  ty('The frogs left because the wetland was full of trash and toxic ____.','chemicals','toxic chemicals 독성 화학 물질','한 문단으로 요약하기','c _'),
  ty('Nari’s club invited the neighbors to a village ____.','meeting','a village meeting 마을 회의','한 문단으로 요약하기','m _'),
  ty('One farmer had a good idea: raising ____ in the rice fields.','ducks','raise 기르다','한 문단으로 요약하기','d _'),
  ty('Now the wetland is noisy again, and Nari loves the ____.',['sound','sounds','song','songs','singing'],'the reason why she loves it의 it은 개구리들이 내는 소리예요.','한 문단으로 요약하기','s _')],
 chunk:()=>[['No one could explain / the reason / why the frogs had disappeared.','아무도 설명할 수 없었다/이유를/개구리들이 사라진'],['Toxic chemicals / from nearby farms / have also been carried here / by the rain.','독성 화학 물질도/근처 농장에서 나온/이곳으로 실려 왔다/비에 의해'],['It absorbs heavy rain / like a giant sponge, / and that is the reason / why the village rarely floods.','그것은 많은 비를 빨아들인다/거대한 스펀지처럼/그리고 그것이 이유이다/마을에 홍수가 거의 나지 않는'],['Determined to take steps / before it was too late, / the students invited every neighbor / to a village meeting.','조치를 취하기로 굳게 마음먹고/너무 늦기 전에/학생들은 모든 이웃을 초대했다/마을 회의에'],['One of them / suggested raising ducks, / which eat the insects and weeds / in the rice fields.','그들 중 한 명이/오리를 기르자고 제안했다/그 오리는 벌레와 잡초를 먹는다/논에 있는'],['A wooden path / has been built / to protect / the delicate plants.','나무 길이/만들어졌다/보호하기 위해/연약한 식물을']].map(([q,a])=>({k:'or',q,a:a.split('/').join(' '),t:a.split('/'),n:a.split('/').join(' / '),sub:'영어 순서대로 우리말을 눌러요'})),
 check:()=>[ox('나리의 할아버지는 습지를 ‘마을 라디오’라고 불렀다.','○','her grandfather jokingly called the place “the village radio.”'),ox('마을 사람들은 개구리가 사라진 이유를 바로 알아냈다.','✕','no one could explain the reason'),ox('습지에는 냉장고까지 버려져 있었다.','○','even a refrigerator have been thrown into the reeds'),ox('습지가 있어서 마을에 홍수가 자주 난다.','✕','that is the reason why the village rarely floods'),ox('모든 농부가 처음부터 계획에 찬성했다.','✕','At first, … were against the cleanup plan'),ox('나리는 화학 물질을 쓴 농부들을 탓했다.','✕','Nari did not blame anyone'),ox('식물을 보호하려고 나무 길을 만들었다.','○','a wooden path has been built to protect the delicate plants'),ox('개구리들이 습지로 돌아왔다.','○','the frogs have come back'),
  mc('Hundreds of frogs sang there 에서 there는?','in the wetland',['at the market','in the rice fields','on the farms'],'앞 문장의 the wetland near Nari’s village','가리키는 말 찾기'),
  mc('It absorbs heavy rain like a giant sponge 에서 It은?','a wetland',['the village','a flood','the science club'],'앞 문장의 a wetland','가리키는 말 찾기'),
  mc('because they depended on the chemicals 에서 they는?','some farmers',['the students','the frogs','their crops'],'같은 문장 앞쪽의 some farmers','가리키는 말 찾기'),
  mc('the reason why she loves it 에서 it은?','the noise',['the wooden path','the meeting','the silence'],'같은 문장 앞쪽의 the noise','가리키는 말 찾기'),
  mc('a noisy one is proof that we can change 에서 one은?','wetland',['warning','visitor','radio'],'앞에 나온 A silent wetland와 짝을 이뤄요.','가리키는 말 찾기')],
 pwrite:()=>[
  ty('What did Nari’s grandfather call the wetland?',[...all(['He','Her grandfather','Nari’s grandfather'],['called','jokingly called'],['it','the wetland','the place'],['“the village radio.”','“village radio.”','a village radio.']),'“The village radio.”','“Village radio.”'],'call A B A를 B라고 부르다. The village radio.도 정답이에요.','질문에 영어로 답하세요'),
  or('이것이 내가 밤에 산책하는 것을 좋아하는 이유이다.','This is the reason why I like walking at night.',['This is','the reason','why','I like','walking','at night'],'the reason + why + 주어 + 동사'),
  ty('What did one of the farmers suggest?',(()=>{const w=['He','She','One of them','One of the farmers','One farmer','The farmer'],d=['raising ducks','raising some ducks'],p=['','in the rice fields','in their rice fields',...all(['to eat','which eat','that eat'],['the insects and weeds','insects and weeds'],['','in the rice fields','in their rice fields'])];return ['One of them suggested raising ducks.',...all(w,['suggested'],d,p),...all(d,p),...all(w,['suggested that they','suggested they'],['raise ducks','should raise ducks'],['','in the rice fields']),...all(['To raise ducks'],p)];})(),'suggest + 동명사. Raising ducks.도 정답이에요.','질문에 영어로 답하세요'),
  ty('내 방이 청소되었다. (my room, clean)','My room has been cleaned.','has been + 과거분사. my room은 it으로 바꿀 수 있어서 has예요.','현재완료 수동태로 쓰세요')],
 key:()=>[
  ...[[2,'reason why',['reason that','reasons why'],'the reason을 관계부사 why가 이끄는 절이 꾸며요.'],[7,'reason why',['reason that'],'that is the reason why + 결과'],[11,'was why',['is why'],'That was (the reason) why ~ 그것이 ~한 이유였다'],[16,'reason why',['reason that','reasons why'],'the reason why + 주어 + 동사']].map(([i,a,x,n])=>ty(S[i][0].replace(a,'____ ____'),[a,...x],n,S[i][1],a.split(' ').map(y=>y[0]+' _').join('  '))),
  ...[[S[4][0].replace('have been thrown','____ ____ ____'),['have been thrown','have been dumped','have been tossed'],'주어가 여럿이라 have / throw – threw – thrown',S[4][1]],[S[5][0].replace('have also been carried','____ also ____ ____'),['have been carried','have been brought','have been washed','have been swept','have been moved'],'주어는 chemicals라서 have / carry – carried – carried',S[5][1]],['The wetland ____ ____ ____ little by little.',['has been restored','has been recovered','has been repaired'],'습지는 복원되는 쪽이라 수동태를 써요.','습지는 조금씩 복원되어 왔다.'],['A wooden path ____ ____ ____ to protect the delicate plants.',['has been built','has been made','has been constructed','has been created'],'build – built – built','연약한 식물을 보호하기 위해 나무 길이 만들어졌다.']].map(([q,a,n,ko])=>ty(q,a,n,ko+' (현재완료로)',a[0].split(' ').map(y=>y[0]+' _').join('  ')))],
 gwrite:()=>[
  ty('They have closed the library for a month. → The library로 시작',['The library has been closed for a month.','The library has been closed for a month by them.','The library has been closed by them for a month.'],'has been + 과거분사. The library는 it으로 바꿀 수 있어서 has예요.','뜻이 같도록 바꿔 쓰세요'),
  ty('I stayed home because I had a cold. = I had a cold. ____',all(['This is'],WHY,['I stayed home.']),'앞 문장이 원인이고 집에 있은 것은 결과라서 This is why ~를 써요.','빈칸에 들어갈 문장을 This is로 시작해 쓰세요'),
  ty('그녀가 웃은 이유를 나에게 말해 줘. (tell, the reason why, laugh)',[...all(['','Please'],['Tell me the reason why she laughed.','Tell me the reason why she was laughing.','Tell me the reason why she did laugh.']),'Tell me the reason why she laughed, please.'],'the reason why + 주어 + 동사. 의문문처럼 did를 앞에 쓰지 않아요.','우리말에 맞게 쓰세요'),
  ty('이 다리는 1990년부터 사용되어 왔다. (this bridge, use, since)',['This bridge has been used since 1990.','Since 1990, this bridge has been used.','This bridge has been in use since 1990.'],'has been used 사용되어 왔다 / since ~부터','우리말에 맞게 쓰세요')]
};
const CORE='a variety of,valuable,crucial,ecosystem,shelter,depend on,survival,barrier,reduce,threat,endangered,disappear,careless,due to,restore,delicate,toxic,take steps,avoid,maintain,it seems that,What’s wrong?,should,waste,turn off,forget to,look worried,sunlight,recycle,agree'.split(',');
const core=()=>ALL.filter(w=>CORE.includes(w.en));
const groups=()=>E.lv()!=='lo'?W:W.map(g=>({...g,w:g.w.filter(w=>CORE.includes(w.en))}));
const say3=(w)=>({...mc(w.en,w.ko,shuf(core().filter(x=>x.ko!==w.ko)).slice(0,2).map(x=>x.ko),w.n,'알맞은 뜻은?'),en:w.en});
const len=e=>e.replace(/[A-Za-z]/g,'_ ').trim();
const wl=w=>more(ty(w.ko,w.en,w.n,'영어로 써요','글자 수  '+len(w.en)),w);
const dl=()=>D.flatMap(d=>d.l).map(x=>[x[1],x[2]]);
const mean=(L,i,k,no=[])=>({...mc(L[i][0],L[i][1],shuf(L.filter((p,j)=>p[1]!==L[i][1]&&!no.includes(j))).slice(0,2).map(p=>p[1]),'',k),en:L[i][0]});
const noh=q=>({...q,h:''});
/* 우리말 뜻이나 영어 풀이만 보고 쓸 때 문장에 넣어도 맞는 말 */
const ALSO={delicate:['fragile'],toxic:['poisonous'],ecosystem:['eco system'],careless:['reckless','heedless','negligent','inattentive'],artificial:['fake','man-made'],endangered:['threatened','in danger','in danger of extinction'],shelter:['refuge','hideout'],barrier:['barricade','fence'],threat:['menace','danger'],restore:['recover','rebuild'],maintain:['preserve'],reduce:['lessen','shrink'],propose:['suggest','present']};
Object.assign(Qs,{
 lmean:()=>shuf(core()).map((w,i)=>i<15?say3(w):mc(w.ko,w.en,shuf(core().filter(x=>x.ko!==w.ko)).slice(0,2).map(x=>x.en),w.n,'알맞은 영어는?')),
 ltest:()=>shuf(core()).slice(0,15).map(say3),
 ldmean:()=>[1,3,4,5,8,9,12,14].map(i=>mean(dl(),i,'무슨 뜻일까요?')),
 ldcheck:()=>[
  mc('“Our school used over two thousand of them last month.”\n학교에서 지난달에 우산 비닐을 얼마나 썼다고 하나요?','2천 장 넘게',['2백 장쯤','스무 장보다 적게'],'over ~이 넘는 / thousand 천','대화 「비 오는 날의 고민」'),
  mc('“One member wants to buy an umbrella dryer, but it’s too expensive.”\n건조기는 무엇이 문제인가요?','너무 비싸다',['너무 무겁다','너무 작다'],'expensive 비싼','대화 「비 오는 날의 고민」'),
  mc('“You should share that idea at your next meeting.”\n하은이는 노아에게 무엇을 하라고 하나요?','회의에서 아이디어 말하기',['비닐을 새로 사기','회의를 미루기'],'should ~해야 한다 / share 함께 나누다, 말하다','대화 「비 오는 날의 고민」'),
  mc('“Someone was really careless.”\n예지가 하고 싶은 말은?','누군가 조심하지 않았다',['누군가 오리를 도와주었다','누군가 길을 잃었다'],'careless 부주의한','대화 「개울가의 오리」'),
  mc('“We shouldn’t touch the duck.”\n예지는 무엇을 하면 안 된다고 하나요?','오리를 만지는 것',['오리를 지켜보는 것','전화를 거는 것'],'shouldn’t ~하면 안 된다','대화 「개울가의 오리」'),
  mc('“Please watch the ducks. The movie can wait.”\n애덤은 예지에게 무엇을 부탁하나요?','오리들을 지켜보기',['영화 표를 사기','먼저 영화관에 가기'],'watch 지켜보다 / can wait 나중에 해도 된다','대화 「개울가의 오리」')],
 ldtest:()=>[2,3,10,12].map(i=>mean(dl(),i,'무슨 뜻일까요?',[0,1,4,5,6,7,9,15])).concat([
  mc('학생회에서 활동하는 사람은?','노아',['하은','애덤'],'we’re talking about umbrella bags this week','누구일까요?'),
  mc('야생 동물 센터에 전화하겠다고 한 사람은?','애덤',['예지','노아'],'OK, I’ll call them right away.','누구일까요?'),
  mc('하은이 사촌의 학교에서 문 옆에 둔 것은?','큰 매트',['새 쓰레기통','종이 상자'],'My cousin’s school has a big mat by the door.','내용 알기'),
  mc('애덤이 문제가 있는 것 같다고 말한 오리는?','작은 오리',['가장 큰 오리','모든 오리'],'something is wrong with the small one','내용 알기')]),
 lflow:()=>[
  mc('지난여름 습지에 어떤 일이 생겼나요?','개구리들이 사라졌다',['큰불이 났다','오리들이 떠났다'],'the frogs had disappeared','글의 흐름'),
  mc('나리와 동아리 친구들이 조사한 것은?','물과 흙',['나무와 새','바람과 구름'],'decided to examine the water and the soil','글의 흐름'),
  mc('습지가 마을에 좋은 까닭은?','많은 비를 빨아들여 홍수를 막아 준다',['시끄러운 소리를 막아 준다','농작물을 사 준다'],'It absorbs heavy rain like a giant sponge','글의 흐름'),
  mc('학생들은 이웃들을 어디에 초대했나요?','마을 회의',['학교 축제','오리 농장'],'invited every neighbor to a village meeting','글의 흐름'),
  mc('1년 뒤 습지는 어떻게 되었나요?','쓰레기가 치워지고 개구리가 돌아왔다',['논으로 바뀌었다','아무도 갈 수 없게 되었다'],'Most of the trash has been removed / the frogs have come back','글의 흐름')],
 lsent:()=>[0,2,4,7,10,11,13,16].map(i=>mean(S,i,'무슨 뜻일까요?')),
 lcheck:()=>Qs.check().slice(0,8),
 lphr:()=>[['the reason why the frogs left','개구리들이 떠난 이유',['개구리들이 떠난 장소','개구리들이 떠난 시간'],'the reason why ~한 이유'],['the reason why I like summer','내가 여름을 좋아하는 이유',['내가 여름에 하는 일','내가 좋아하는 여름 옷'],'the reason why ~하는 이유'],['This is why she smiled.','이것이 그녀가 웃은 이유이다.',['그녀는 이것을 보고 왜 웃었니?','이것은 그녀가 웃었기 때문이다.'],'This is why 뒤에는 결과가 와요.'],['This is because I was tired.','이것은 내가 피곤했기 때문이다.',['이것이 내가 피곤했던 이유이다.','나는 이것 때문에 피곤했다.'],'This is because 뒤에는 원인이 와요.'],['The box has been opened.','상자가 열렸다.',['상자를 열어야 한다.','상자가 더 커졌다.'],'has been + 과거분사 ~되었다'],['The door has been painted.','문이 칠해졌다.',['문을 칠하는 중이다.','문을 칠할 것이다.'],'칠하는 일이 이미 끝났어요.'],['This song has been sung for a long time.','이 노래는 오랫동안 불려 왔다.',['이 노래는 오랜 뒤에 불릴 것이다.','이 노래는 더 이상 불리지 않는다.'],'has been sung 불려 왔다'],['The letters have not been sent.','편지들이 보내지지 않았다.',['편지들을 보내지 마라.','편지들이 이미 보내졌다.'],'not이 have와 been 사이에 들어가요.']].map(([q,a,w,n])=>mc(q,a,w,n,'무슨 뜻일까요?')),
 lorder:()=>[['이것이 내가 겨울을 좋아하는 이유이다.',['This is','why','I','like winter'],'This is why + 누가 + 하다'],['나는 그가 떠난 이유를 안다.',['I know','the reason','why','he left'],'the reason why ~한 이유'],['그 창문은 고쳐졌다.',['The window','has','been','fixed'],'has been + 과거분사'],['그녀가 늦은 이유를 말해 줘.',['Tell me','the reason','why','she was late'],'the reason why + 누가 + 하다'],['그 다리는 백 년 동안 사용되어 왔다.',['The bridge','has been','used','for','a hundred years'],'has been used 사용되어 왔다'],['그 표들은 아직 팔리지 않았다.',['The tickets','have','not','been sold yet'],'not은 have와 been 사이에 와요.']].map(([q,t,n])=>or(q,t.join(' '),t,n)),
 lright:()=>[
  mc('나는 그가 화난 이유를 안다.\nI know the reason ____ he is angry.','why',['which'],'‘~한 이유’는 the reason why로 말해요.','알맞은 말은?'),
  mc('나는 늦게 잤다. 이것이 내가 졸린 이유이다.\nI went to bed late. This is ____ I am sleepy.','why',['because'],'졸린 것은 결과예요. 결과 앞에는 This is why를 써요.','알맞은 말은?'),
  mc('나는 배가 고프다. 이것은 내가 아침을 안 먹었기 때문이다.\nI am hungry. This is ____ I didn’t eat breakfast.','because',['why'],'아침을 안 먹은 것은 원인이에요. 원인 앞에는 This is because를 써요.','알맞은 말은?'),
  mc('그 방은 청소되었다.\nThe room has been ____.','cleaned',['cleaning'],'has been 뒤에 과거분사를 쓰면 ‘~되었다’라는 뜻이에요.','알맞은 말은?'),
  mc('그 사진들은 벽에 걸렸다.\nThe pictures ____ been put on the wall.','have',['has'],'The pictures는 they로 바꿀 수 있어서 have예요.','알맞은 말은?'),
  mc('그 가게는 문이 닫혔다.\nThe store ____ been closed.','has',['have'],'The store는 it으로 바꿀 수 있어서 has예요.','알맞은 말은?')],
 hform:()=>[['survive 살아남다 → 생존 (명사)','survival'],['destroy 파괴하다 → 파괴적인 (형용사)','destructive'],['restore 복원하다 → 복원 (명사)','restoration'],['propose 제안하다 → 제안 (명사)',['proposal','proposition']],['efficient 효율적인 → 효율성 (명사)','efficiency'],['threat 위협 → 위협하다 (동사)','threaten']].map(([q,a])=>ty(q,a,'','형태를 바꿔 써요')),
 hword:()=>shuf(ALL).slice(0,40).map(wl),
 htest:()=>shuf(ALL).slice(0,30).map(wl),
 hfill:()=>Qs.fill().map((q,i)=>{const w=word(q.a),a=[q.a].concat(ALSO[q.a]||[]);return i<11?ty(q.q,a,w.n,'우리말 뜻: '+w.ko):ty(q.q,a,w.ko,'영어 풀이에 맞는 낱말을 써요','글자 수  '+len(q.a));}),
 hdfill:()=>Qs.dfill().map(noh),
 hdwrite:()=>[['매트가 더 싸고 쓰기도 더 쉬운 것 같아. (seem, that, a mat, cheap, easy, use)',['It seems that a mat is cheaper and easier to use.','It seems that a mat is cheaper and is easier to use.','It seems that a mat is easier to use and cheaper.','It seems that a mat is easier to use and is cheaper.']],['너는 다음 회의에서 그 아이디어를 말해야 해. (should, share, that idea, your next meeting)',['You should share that idea at your next meeting.','You should share that idea in your next meeting.','You should share that idea during your next meeting.','At your next meeting, you should share that idea.','In your next meeting, you should share that idea.']],['수요일까지 그 사진들을 나에게 보내 줘. (please, send, the photos, by)',['Please send me the photos by Wednesday.','Please send the photos to me by Wednesday.','Send me the photos by Wednesday, please.','Send the photos to me by Wednesday, please.','By Wednesday, please send me the photos.','By Wednesday, please send the photos to me.','Please send me the photos by this Wednesday.']],['야생 동물은 쉽게 겁을 먹어. (wild animals, get, scared, easily)',['Wild animals get scared easily.','Wild animals easily get scared.','Wild animals get easily scared.']],['작은 오리에게 무슨 문제가 있는 것 같아. (seem, that, something, wrong, the small duck)',all(['It seems that'],['something is wrong','there is something wrong','there’s something wrong','something’s wrong'],['with the small duck.'])],['우리는 그 오리를 만지면 안 돼. (should, touch, the duck)',['We should not touch the duck.','We shouldn’t touch the duck.']]].map(([q,a])=>ty(q,a,'','괄호 안의 말을 쓰되 필요하면 형태를 바꿔요')),
 hpwrite:()=>Qs.pwrite().concat([
  ty('At last, Nari learned the reason ____ the frogs had left. Since then, the wetland has been ____ by the villagers. (restore)',['why, restored','why restored','that restored','that, restored'],'the reason을 꾸미는 why / has been + 과거분사 restored','요약문 빈칸 두 개에 들어갈 말을 차례로 쓰세요 (두 번째는 괄호 안의 말을 알맞은 형태로)'),
  ty('Why does Nari’s village rarely flood?',(()=>{const r=all(['the wetland','a wetland','it','the wetland near the village','its wetland'],['absorbs'],['heavy rain','the heavy rain','rain','the rain','a lot of rain'],['','like a giant sponge','like a sponge']);return ['It rarely floods because the wetland absorbs heavy rain like a giant sponge.','Because the wetland absorbs heavy rain like a giant sponge.','It absorbs heavy rain like a giant sponge, and that is the reason why the village rarely floods.',...all(['Because','It is because','It’s because','That is because','That’s because','This is because','It rarely floods because','The village rarely floods because','Nari’s village rarely floods because'],r),...r];})(),'It absorbs heavy rain like a giant sponge, and that is the reason …','질문에 영어로 답하세요'),
  ty('많은 나무가 그 습지 근처에 심어졌다. (many trees, plant, near, the wetland)','Many trees have been planted near the wetland.','Many trees는 they로 바꿀 수 있어서 have / have been + 과거분사','현재완료를 써서 여덟 낱말로 쓰세요 (필요하면 형태를 바꿔요)'),
  ty('The ground is soft and wet. This is because a wooden path has been build above it.',all(['This is'],WHY,['a wooden path has been built above it.']),'땅이 젖은 것이 원인, 길을 만든 것이 결과 → because를 why로 / build → built','둘째 문장에서 틀린 곳 두 군데를 고쳐 그 문장 전체를 다시 쓰세요')]),
 hkey:()=>Qs.key().map(noh),
 hgram:()=>[
  mc('어법상 틀린 문장은?','The reason why she keeps these letters are a secret.',['This is why the shop is always crowded.','Tell me the reason you changed your mind.','That was the reason why we left early.'],'주어는 letters가 아니라 The reason이므로 are → is. the reason 뒤의 why는 뺄 수 있어요.','심화'),
  mc('ⓐ I stayed up late. This is ____ I’m tired.\nⓑ I’m tired. This is ____ I stayed up late.','why – because',['because – why','why – why','because – because'],'ⓐ 피곤한 것은 결과 → why / ⓑ 늦게까지 깨어 있던 것은 원인 → because','빈칸에 차례로 알맞은 것은?'),
  mc('어법상 틀린 문장은?','A strange thing has been happened in our town.',['Two houses have been sold this week.','The old bridge has disappeared.','Has the meeting been moved to Friday?'],'happen은 수동태로 쓰지 않아요 → has happened','심화'),
  mc('The documents ____ by the lawyer yet.','have not been checked',['has not been checked','have been not checked','have not checked'],'주어가 The documents → have / not은 have와 been 사이 / 서류는 확인받는 쪽 → been checked','빈칸에 알맞은 것은?'),
  mc('ⓐ The cake has been eaten by my brother.\nⓑ Some of the money have been lost.\nⓒ This is the reason which the train stopped.\nⓓ Nobody knows why the lights went out.','2개',['1개','3개','4개'],'맞는 문장은 ⓐ, ⓓ. ⓑ have → has (the money에 맞춤), ⓒ which → why','어법상 맞는 문장은 모두 몇 개일까요?'),
  mc('The musician has ____ many songs, and some of them have ____ in movies.','written – been used',['been written – used','written – used','been written – been used'],'음악가는 곡을 쓰는 쪽이라 능동, 곡은 쓰이는 쪽이라 수동이에요.','빈칸에 차례로 알맞은 것은?')],
 hgwrite:()=>Qs.gwrite().concat([
  ty('Volunteers have painted these walls. → These walls로 시작',['These walls have been painted by volunteers.','These walls have been painted by the volunteers.'],'주어가 These walls로 바뀌어 have been painted','뜻이 같도록 바꿔 쓰세요'),
  ty('이것이 그 호수가 아직 깨끗한 이유이다. (this, the reason, the lake, still, clean)',['This is the reason why the lake is still clean.','This is the reason why the lake still is clean.'],'the reason + why + 주어 + 동사','why를 넣어 열 낱말로 쓰세요'),
  ty('그 편지들은 아직 보내지지 않았다. (the letters, send, yet)',['The letters have not been sent yet.','The letters haven’t been sent yet.','The letters have not yet been sent.','The letters haven’t yet been sent.'],'have not been + 과거분사 / send – sent – sent','현재완료 수동태로 쓰세요'),
  ty('The reason which the old school have been closed is simple.',['The reason why the old school has been closed is simple.','The reason for which the old school has been closed is simple.','The reason that the old school has been closed is simple.','The reason the old school has been closed is simple.'],'which → why, the old school은 it으로 바꿀 수 있어서 have → has','틀린 곳 두 군데를 고쳐 문장 전체를 다시 쓰세요')])
});
const PICK=`# 조용해진 습지
On summer nights, the wetland near Nari’s village used to be as noisy as a busy market. Hundreds of frogs sang there, so her grandfather jokingly called the place “the village radio.” Last summer, however, the wetland was strangely silent, and no one could explain the reason [which/why*] the frogs [had disappeared*/had been disappeared]. Curious about the silence, Nari and her science club decided [examining/to examine*] the water and the soil. “Bottles, old tires, and even a refrigerator have been [throwing/thrown*] into the reeds,” Nari wrote in her notebook that evening. “Toxic chemicals from nearby farms [has/have*] also been carried here by the rain.” Their teacher, Ms. Oh, reminded them that a wetland is far more than a muddy field full of insects. It absorbs heavy rain like a giant sponge, and that is the reason [why*/which] the village rarely floods. “If this ecosystem [breaks*/will break] down, animals will lose their home, and we will lose our barrier against floods,” she warned.
# 다시 켜진 라디오
Determined to take steps before it was too late, the students invited [all/every*] neighbor to a village meeting. At first, some farmers were against the cleanup plan [because*/because of] they depended on the chemicals to protect their crops. That was [because/why*] Nari did not blame anyone; instead, she asked the farmers [to share*/share] their knowledge. One of them suggested raising ducks, [that/which*] eat the insects and weeds in the rice fields. One year has passed since then, and the wetland has been [restored*/restoring] little by little. Most of the trash [have/has*] been removed, and a wooden path has been built to protect the delicate plants. Best of all, the frogs have [been come/come*] back, and the “village radio” is playing louder than ever. When visitors complain about the noise, Nari smiles and tells them the reason why she loves it. “A silent wetland is a warning,” she says, “but a noisy one is proof that we can change.”`;
const BLANK=`# 조용해진 습지
On summer nights, the wetland near Nari’s village used to be as noisy as a busy [market]. Hundreds of frogs sang there, so her grandfather jokingly called the place “the village radio.” Last summer, however, the wetland was strangely silent, and no one could [explain] the reason why the frogs had disappeared. Curious about the silence, Nari and her science club decided to examine the water and the [soil]. “Bottles, old tires, and even a refrigerator have been thrown into the reeds,” Nari wrote in her [notebook] that evening. “[Toxic] chemicals from nearby farms have also been carried here by the rain.” Their teacher, Ms. Oh, [reminded] them that a wetland is far more than a muddy field full of insects. It absorbs heavy rain like a giant [sponge], and that is the reason why the village rarely floods. “If this ecosystem breaks down, animals will lose their home, and we will lose our [barrier] against floods,” she [warned].
# 다시 켜진 라디오
Determined to take steps before it was too [late], the students invited every neighbor to a village [meeting]. At first, some farmers were against the cleanup plan because they depended on the chemicals to protect their [crops]. That was why Nari did not [blame] anyone; instead, she asked the farmers to share their [knowledge]. One of them [suggested] raising ducks, which eat the insects and weeds in the rice fields. One year has passed since then, and the wetland has been [restored] little by little. Most of the trash has been removed, and a wooden path has been built to protect the [delicate] plants. Best of all, the frogs have come back, and the “village radio” is playing louder than ever. When visitors [complain] about the [noise], Nari smiles and tells them the reason why she loves it. “A silent wetland is a [warning],” she says, “but a noisy one is [proof] that we can change.”`;
const HBLANK=`# 조용해진 습지
On summer nights, the wetland near Nari’s village used to be as noisy as a busy [market]. [Hundreds] of frogs sang there, so her grandfather jokingly called the place “the village radio.” Last summer, however, the wetland was strangely silent, and no one could [explain] the reason why the frogs had disappeared. [Curious] about the silence, Nari and her science club decided to examine the water and the [soil]. “Bottles, old [tires], and even a refrigerator have been thrown into the reeds,” Nari wrote in her [notebook] that evening. “[Toxic] chemicals from [nearby] farms have also been carried here by the rain.” Their teacher, Ms. Oh, [reminded] them that a wetland is far more than a muddy field full of insects. It [absorbs] heavy rain like a giant [sponge], and that is the reason why the village rarely floods. “If this ecosystem breaks down, animals will lose their home, and we will lose our [barrier] against floods,” she [warned].
# 다시 켜진 라디오
Determined to take steps before it was too [late], the students [invited] every neighbor to a village [meeting]. At first, some farmers were against the cleanup plan because they [depended] on the chemicals to protect their [crops]. That was why Nari did not [blame] anyone; instead, she asked the farmers to share their [knowledge]. One of them [suggested] raising ducks, which eat the insects and [weeds] in the rice fields. One year has passed since then, and the wetland has been [restored] little by little. Most of the trash has been removed, and a [wooden] path has been built to protect the [delicate] plants. Best of all, the frogs have come back, and the “village radio” is playing louder than [ever]. When visitors [complain] about the [noise], Nari smiles and tells them the reason why she loves it. “A silent wetland is a [warning],” she says, “but a noisy one is [proof] that we can change.”`;
const FIX=`# 지문 1 · 지난여름에 있었던 일이에요 · 어법상 틀린 곳 다섯 군데
On summer nights, the wetland near Nari’s village used to be as noisy as a busy market. Hundreds of frogs sang there, so her grandfather jokingly called the place “the village radio.” Last summer, however, the wetland was strangely silent, and no one could explain the reason [which=why/that/for which=뒤에 빠진 것이 없는 완전한 문장이 오므로 관계부사] the frogs had disappeared. Curious about the silence, Nari and her science club decided [examining=to examine=decide 뒤에는 to부정사] the water and the soil. “Bottles, old tires, and even a refrigerator have been [throwing=thrown=버려지는 쪽이므로 have been + 과거분사] into the reeds,” Nari wrote in her notebook that evening. “Toxic chemicals from nearby farms [has=have=주어는 farms가 아니라 chemicals] also been carried here by the rain.” Their teacher, Ms. Oh, reminded them that a wetland is far more than a muddy field full of insects. It absorbs heavy rain like a giant sponge, and that is the reason why the village rarely [flood=floods=주어 the village는 it으로 바꿀 수 있어서 floods]. “If this ecosystem breaks down, animals will lose their home, and we will lose our barrier against floods,” she warned.
# 지문 2 · 어법상 틀린 곳 세 군데와 흐름에 맞지 않는 낱말 두 개
Determined to take steps before it was too late, the students invited every neighbor to a village meeting. At first, some farmers were [for=against/opposed to/not for=화학 물질에 의존했으므로 계획에 반대했다는 흐름] the cleanup plan because they depended on the chemicals to protect their crops. That was why Nari did not blame anyone; instead, she asked the farmers [sharing=to share=ask + 사람 + to부정사] their knowledge. One of them suggested raising ducks, which eat the insects and weeds in the rice fields. One year has passed since then, and the wetland has been restored little by little. Most of the trash [have=has=most of 뒤의 명사 the trash에 맞춘다] been removed, and a wooden path has been [building=built=길은 만들어지는 쪽이므로 has been + 과거분사] to protect the delicate plants. Best of all, the frogs have come back, and the “village radio” is playing [softer=louder/noisier/more loudly/stronger=개구리들이 돌아와서 더 시끄러워졌다는 흐름] than ever. When visitors complain about the noise, Nari smiles and tells them the reason why she loves it. “A silent wetland is a warning,” she says, “but a noisy one is proof that we can change.”`;

/* ===== 단계 ===== */
const MID=[
{t:'어휘',d:'워크북 2~7쪽 · 64개',s:[
 ['단어 보기','발음을 듣고 뜻을 가려 봐요','2·3·6·7쪽',()=>vList()],
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2·3·6·7쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','2~3쪽',()=>pairs(SYN)],
 ['뜻 보고 쓰기','첫 글자를 보고 영어로 써요 · 21문제','4~5쪽',()=>quiz('write')],
 ['문장·영어 풀이','문장과 영영풀이에 맞는 낱말을 골라요 · 19문제','4~5쪽',()=>quiz('fill')],
 ['어휘 시험','80점이면 통과 · 20문제','전체',()=>quiz('vtest',80)]]},
{t:'대화문',d:'새로 쓴 대화 2개',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['핵심 표현','짐작해서 말하기와 해야 할 일 말하기 · 4문제','새로 씀',()=>quiz('dexp')],
 ['대화 빈칸','첫 글자를 보고 써요 · 8문제','새로 씀',()=>quiz('dfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화문 시험','80점이면 통과 · 10문제','새로 씀',()=>quiz('dtest',80)]]},
{t:'본문',d:'What the Wetland Told Us · 새로 쓴 지문',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['끊어 읽고 해석하기','빗금대로 끊어 읽고 우리말을 맞춰요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 4문제','새로 씀',()=>quiz('pwrite')],
 ['지문 빈칸 완성','첫 글자를 보고 21곳을 채워요','새로 씀',()=>blank()]]},
{t:'문법',d:'the reason why · 현재완료 수동태 · 워크북 8~9쪽',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','8~9쪽',()=>gram()],
 ['지문 속 핵심문법','지문에서 찾아 완성해요 · 8문제','새로 씀',()=>quiz('key')],
 ['어법 고르기','지문을 읽으며 15곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['문법 서술형','문장 바꿔 쓰기와 영작 · 4문제','새로 씀',()=>quiz('gwrite')]]}];
/* 하: 쓰기 없이 고르고 누르기만. 뜻과 내용 파악 위주 */
const LO=[
{t:'어휘',d:'꼭 필요한 단어 30개 · 한글 뜻 위주',s:[
 ['단어 보기','소리를 듣고 뜻을 봐요','2·3·6·7쪽',()=>vList()],
 ['외우기 카드','한 묶음에 10개씩 넘겨요','2·3·6·7쪽',()=>memo()],
 ['뜻 짝짓기','영어와 우리말 뜻을 짝지어요','2·3·6·7쪽',()=>{const c=shuf(core());pairs([0,1,2].map(k=>['단어와 뜻',c.slice(k*5,k*5+5).map(w=>[w.en,w.ko])]));}],
 ['뜻 고르기','셋 가운데 알맞은 것을 골라요 · 30문제','2·3·6·7쪽',()=>quiz('lmean')],
 ['어휘 시험','한글 뜻 고르기 · 15문제 · 70점이면 통과','2·3·6·7쪽',()=>quiz('ltest',70)]]},
{t:'대화문',d:'대화 2개 · 무슨 말인지 알기',s:[
 ['대화 듣기','우리말과 함께 듣고 읽어요','새로 씀',()=>talk()],
 ['말뜻 고르기','영어 문장의 뜻을 골라요 · 8문제','새로 씀',()=>quiz('ldmean')],
 ['내용 알기','누가 무엇을 하는지 찾아요 · 6문제','새로 씀',()=>quiz('ldcheck')],
 ['대화문 시험','8문제 · 70점이면 통과','새로 씀',()=>quiz('ldtest',70)]]},
{t:'본문',d:'What the Wetland Told Us · 내용 파악 위주',s:[
 ['듣고 읽기','문장마다 해석을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','누가 무엇을 왜 했는지 · 5문제','새로 씀',()=>quiz('lflow')],
 ['끊어 읽고 해석하기','우리말 조각을 순서대로 눌러요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['문장 뜻 고르기','셋 가운데 알맞은 뜻을 골라요 · 8문제','새로 씀',()=>quiz('lsent')],
 ['내용 확인','○✕로 답해요 · 8문제','새로 씀',()=>quiz('lcheck')]]},
{t:'문법',d:'쓰지 않고 고르고 순서 맞추기',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','8~9쪽',()=>gram()],
 ['무슨 뜻일까','‘~한 이유’와 ‘~되었다’의 뜻을 골라요 · 8문제','8~9쪽 활용',()=>quiz('lphr')],
 ['순서 맞추기','낱말 조각을 눌러 문장을 만들어요 · 6문제','8~9쪽 활용',()=>quiz('lorder')],
 ['맞는 말 고르기','둘 가운데 하나를 골라요 · 6문제','8~9쪽 활용',()=>quiz('lright')]]}];
/* 상: 첫 글자 힌트 없이, 문장 쓰기와 심화 문제를 더함 */
const HI=[
{t:'어휘',d:'64개 전부 · 첫 글자 힌트 없음',s:[
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2·3·6·7쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','2~3쪽',()=>pairs(SYN)],
 ['형태 바꾸기','다른 품사로 바꿔 써요 · 6문제','2~3쪽',()=>quiz('hform')],
 ['뜻 보고 쓰기','글자 수만 보고 써요 · 40문제','2~7쪽',()=>quiz('hword')],
 ['문장·영어 풀이 쓰기','보기 없이 직접 써요 · 19문제','4~5쪽',()=>quiz('hfill')],
 ['어휘 시험','쓰기 30문제 · 90점이면 통과','전체',()=>quiz('htest',90)]]},
{t:'대화문',d:'대화 2개 · 문장 쓰기까지',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['대화 빈칸','힌트 없이 써요 · 8문제','새로 씀',()=>quiz('hdfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화 영작','우리말을 보고 문장을 써요 · 6문제','새로 씀',()=>quiz('hdwrite')],
 ['대화문 시험','10문제 · 90점이면 통과','새로 씀',()=>quiz('dtest',90)]]},
{t:'본문',d:'What the Wetland Told Us · 서술형 강화',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 8문제','새로 씀',()=>quiz('hpwrite')],
 ['지문 빈칸 완성','힌트 없이 31곳을 채워요','새로 씀',()=>blank(true)]]},
{t:'문법',d:'the reason why · 현재완료 수동태 · 심화',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','8~9쪽',()=>gram()],
 ['지문 속 핵심문법','힌트 없이 완성해요 · 8문제','새로 씀',()=>quiz('hkey')],
 ['어법 고르기','지문을 읽으며 15곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['심화 문제','시험에 나오는 어려운 유형 · 6문제','새로 씀',()=>quiz('hgram')],
 ['문법 서술형','문장 바꿔 쓰기와 영작 · 8문제','새로 씀',()=>quiz('hgwrite')]]}];
const LV={lo:{n:'🌱 하 · 기초',st:LO,m:'단어 30개 · 영어 쓰기 없음 · 통과 70점'},mid:{n:'🌿 중 · 기본',st:MID,m:'단어 64개 · 첫 글자 힌트를 보고 쓰기 · 통과 80점'},hi:{n:'🌳 상 · 심화',st:HI,m:'단어 64개 · 힌트 줄이고 문장 쓰기 추가 · 통과 90점'}};
const total=l=>LV[l].st.flatMap(x=>x.s).reduce((n,y)=>{const f=y[3].toString(),m=f.match(/quiz\('(\w+)'/);return n+(m?Qs[m[1]]().length:/blank\(true/.test(f)?31:/blank/.test(f)?21:/pick/.test(f)?15:/fix/.test(f)?10:/pairs\(\[/.test(f)?15:/pairs/.test(f)?10:0);},0);
const SYN=[['뜻이 같은 말',[['consequently','as a result'],['eliminate','remove'],['depend on','rely on'],['toxic','poisonous'],['due to','because of']]],['뜻이 반대인 말',[['artificial','natural'],['careless','careful'],['disappear','appear'],['predator','prey'],['turn off','turn on']]]];
const GRAM=`<div class="card"><b>핵심문법 ① 관계부사 why</b><div class="gr"><b>the reason why + 주어 + 동사</b> ~하는 이유<br>why가 이끄는 말이 앞의 the reason을 꾸며요. why 뒤에는 빠진 것이 없는 완전한 문장이 와요.</div><p><b>No one knew the reason why the frogs had disappeared.</b> 아무도 개구리들이 사라진 이유를 몰랐다.</p><p>the reason과 why 가운데 하나는 뺄 수 있어요. why 대신 that을 쓰기도 해요.<br>○ <b>Tell me the reason you left.</b> / <b>Tell me why you left.</b><br>✕ Tell me the reason which you left. (for which라면 맞아요.)<br>✕ Tell me the reason why did you leave. (why + 주어 + 동사)</p><p>구별하기: 뒤에 오는 말이 결과인지 원인인지 봐요.<br><b>This is why + 결과</b> I missed the bus. This is why I was late. 이것이 내가 늦은 이유이다.<br><b>This is because + 원인</b> I was late. This is because I missed the bus. 이것은 내가 버스를 놓쳤기 때문이다.</p><p>· The reason why ~가 주어이면 동사는 The reason에 맞춰 단수로 써요.<br><b>The reason why I like these songs is simple.</b></p></div>
 <div class="card"><b>핵심문법 ② 현재완료 수동태</b><div class="gr"><b>have / has been + 과거분사(p.p.)</b> ~되었다, ~되어 왔다<br>과거에 시작된 일이 지금까지 이어지거나 지금과 관련이 있고, 주어가 그 일을 당하는 쪽일 때 써요.</div><p><b>The trash has been removed.</b> 쓰레기가 치워졌다.<br><b>Old tires have been thrown here.</b> 낡은 타이어들이 이곳에 버려졌다.</p><p>· he / she / it으로 바꿀 수 있는 주어는 has, they로 바꿀 수 있는 주어는 have<br>· most of / some of + 명사: 뒤의 명사에 맞춰요. &nbsp; <b>Most of the trash has been removed.</b><br>· 부정: have / has not been + 과거분사 &nbsp; <b>The roof has not been repaired yet.</b><br>· 질문: Have / Has + 주어 + been + 과거분사 ~? &nbsp; <b>Has the roof been repaired?</b></p><p>구별하기: 주어가 직접 하면 have / has + 과거분사(능동)예요.<br><b>She has written a book.</b> 그녀는 책을 썼다.<br><b>The book has been written in English.</b> 그 책은 영어로 쓰였다.</p><p>disappear, happen, rise, come처럼 ‘~을’이 필요 없는 동사는 수동태로 쓰지 않아요.<br>○ <b>The frogs have disappeared.</b> &nbsp; ✕ The frogs have been disappeared.</p></div>`;
/* 음원: 단어 w00~, 대화 d0-0~, 본문 s00~ (차례대로) */
const AUDIO={};const no=i=>String(i).padStart(2,'0');
ALL.forEach((w,i)=>AUDIO[w.en]='w'+no(i));D.forEach((d,i)=>d.l.forEach((x,k)=>AUDIO[x[1]]=`d${i}-${k}`));S.forEach((x,i)=>AUDIO[x[0]]='s'+no(i));
return { W, D, S, Qs, PICK, BLANK, HBLANK, FIX, GRAM, SYN, LV, total, groups, AUDIO, audioBase: 'naesin-audio/h1-chun4/' };
} });
