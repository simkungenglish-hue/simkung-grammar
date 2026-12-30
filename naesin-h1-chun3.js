/* 심쿵에듀 내신대비 단원 자료: 천재(조수경) 고1 공통영어1 3과
   우리 워크북 「고1 천재(조수경) 3과」의 단어와, 같은 주제·문법으로 새로 쓴 지문(The Blue Fridge)·대화문·문제예요. 교과서 원문은 넣지 않아요.
   화면은 naesin-study.js 가 그려요. */
'use strict';
window.NS_PACKS = window.NS_PACKS || [];
NS_PACKS.push({ id: 'chun-h1-3', book: '천재(조수경)', grade: '고1', lesson: '3과', title: '도움 제안하기·의도 말하기 · 나눔과 공헌', passage: 'The Blue Fridge · 시장 옆 파란 냉장고',
  book_parts: { 어휘: [2, 3, 4, 5], 대화문: [6, 7], 문법: [8, 9], 본문: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30] }, make(E) {
const { shuf, mc, ox, ty, or, wr, vList, memo, pairs, quiz, talk, read, blank, gram, pick, fix } = E;
const W = [
['본문 어휘 ①',2,`chief|추장, 우두머리|형용사로 쓰면 ‘주된’
tribe|부족|tribal 부족의
contribution|공헌, 기여|make a contribution to ~에 공헌하다
agriculture|농업|agricultural 농업의
economy|경제|economic 경제의
specialize in|~을 전공하다, 전문으로 하다|specialist 전문가
in need|어려움에 처한|people in need 어려운 사람들
opportunity|기회|= chance
seed|씨앗|a bag of seeds 씨앗 한 봉지
destroy|파괴하다|destruction 파괴
starve|굶주리다|starvation 굶주림
rescue|구하다, 구조하다|rescue people from danger 사람들을 위험에서 구하다
persuade|설득하다|persuade + 목적어 + to부정사
staple food|주식, 주된 먹거리|staple 주된
disease|질병|heart disease 심장병
yield|(농작물을) 내다; 수확량|high yields 높은 수확량
variety|품종; 다양성|a new variety 새 품종
available|이용할 수 있는|명사 뒤에서도 꾸민다
rarely|거의 ~ 않는|= seldom
to make matters worse|설상가상으로|matter 문제
resistant to|~에 강한, 저항력이 있는|resist 저항하다
succeed in|~에 성공하다|succeed in -ing`],
['본문 어휘 ②',3,`local|현지의, 지역의|local farmers 현지 농부들
survive|살아남다, 견뎌 내다|survival 생존
obstacle|장애물|= barrier
distribute|나누어 주다, 보급하다|distribution 분배, 보급
for free|무료로|= for nothing
superiority|우수성|superior 우수한
colleague|동료|= coworker
insist|주장하다|insist that ~라고 주장하다
realize|깨닫다|realization 깨달음
cultivate|재배하다, 경작하다|cultivation 재배
thanks to|~ 덕분에|뒤에 명사를 쓴다
remaining|남은, 남아 있는|remain 남다
eventually|결국, 마침내|= in the end
amount|양|a large amount of 많은 양의
honor|(명예를) 주다, 기리다|honor him as a hero 그를 영웅으로 기리다
in addition to|~ 이외에도, ~에 더하여|= besides
including|~을 포함하여|↔ excluding
continent|대륙|the African continent 아프리카 대륙
faith|믿음|have faith in ~을 믿다
benefit|~에 도움이 되다; 이익|beneficial 유익한
humanity|인류|human 인간
sacrifice|희생하다; 희생|sacrifice oneself 자신을 희생하다`],
['대화문 표현','6~7',`be going to|~할 것이다|be going to + 동사원형
be planning to|~할 계획이다|= plan to
give a hand|도와주다, 거들다|give + 사람 + a hand
be full of|~로 가득 차 있다|= be filled with
volunteer|자원봉사하다; 자원봉사자|volunteer at ~에서 봉사하다
animal shelter|동물 보호소|shelter 보호소, 쉼터
pick up|줍다, 집어 들다|pick up a coin 동전을 줍다
plant|심다; 식물|plant flowers 꽃을 심다
trash|쓰레기|= garbage
member|회원, 구성원|a club member 동아리 회원
school gate|교문|gate 문, 정문
next door|옆집에|live next door 옆집에 살다
carry|나르다, 들고 가다|carry – carried – carried
join|함께하다, 가입하다|join a club 동아리에 가입하다
twice|두 번|twice a month 한 달에 두 번
wash the dishes|설거지하다|= do the dishes
bring|가져오다|bring – brought – brought
next time|다음번에|this time 이번에
wipe|(천으로) 닦아 내다|wipe the windows 창문을 닦다
worry|걱정하다|worry about ~에 대해 걱정하다`]
].map(([t,p,s])=>({t,p,w:s.split('\n').map(l=>{const [en,ko,n]=l.split('|');return {en,ko,n};})}));
const ALL = W.flatMap(g=>g.w);

const D = [
{t:'학교 텃밭의 토마토',f:'도움 제안하기 · 의도 말하기',l:[
 ['Emma','Jiho, are you planting all these seeds by yourself?','지호야, 이 씨앗을 전부 혼자 심고 있는 거야?'],
 ['Jiho','Yes. My partner is sick today, so I’m working alone.','응. 짝이 오늘 아파서 나 혼자 하고 있어.'],
 ['Emma','Let me help you with the watering. I have an hour before class.','물 주는 것을 도와줄게. 수업 전까지 한 시간이 있어.'],
 ['Jiho','Thanks, Emma! This is a new variety of tomato. It’s resistant to many diseases.','고마워, 에마! 이건 새로운 품종의 토마토야. 여러 질병에 강해.'],
 ['Emma','That’s good news. Last year, half of our tomatoes got sick.','좋은 소식이네. 작년에는 우리 토마토의 절반이 병에 걸렸잖아.'],
 ['Jiho','Right. This year, I’m going to keep a record of every plant.','맞아. 올해는 모든 식물의 기록을 남길 거야.'],
 ['Emma','A record will help a lot. I’m going to make name tags for the plants.','기록이 있으면 큰 도움이 될 거야. 나는 식물들에 달 이름표를 만들게.'],
 ['Jiho','Great! If we succeed in growing a lot, we can give some to local families in need.','좋아! 많이 기르는 데 성공하면, 어려움에 처한 지역 가정에 좀 나누어 줄 수 있어.']]},
{t:'연설 연습',f:'도움 제안하기 · 의도 말하기',l:[
 ['Sora','Minjun, my speech is tomorrow, but I still can’t remember the ending.','민준아, 내 연설이 내일인데 아직도 끝부분이 기억나지 않아.'],
 ['Minjun','Shall I give you a hand? I can listen while you practice.','내가 도와줄까? 네가 연습하는 동안 들어 줄 수 있어.'],
 ['Sora','That would be great! My topic is how to end hunger.','그러면 정말 좋겠다! 내 주제는 굶주림을 끝내는 방법이야.'],
 ['Minjun','That’s a big topic. What are you going to say first?','큰 주제구나. 무엇을 먼저 말할 거야?'],
 ['Sora','I’m going to start with a true story about a farmer who shared his land.','자기 땅을 나눈 한 농부의 실제 이야기로 시작할 거야.'],
 ['Minjun','Good choice. Stories help people realize how serious the problem is.','잘 골랐네. 이야기는 사람들이 그 문제가 얼마나 심각한지 깨닫도록 도와주거든.'],
 ['Sora','Then I’m planning to ask everyone to stop wasting food.','그다음에는 모두에게 음식 낭비를 멈추자고 부탁할 계획이야.'],
 ['Minjun','Perfect. Let me help you record your speech on my phone. You can watch it tonight.','완벽해. 내 휴대 전화로 네 연설을 녹화하는 것을 도와줄게. 오늘 밤에 그걸 보면 돼.']]}];

const S = [
['Dain lived near Sunny Market, one of the oldest markets in her city.','다인이는 그 도시에서 가장 오래된 시장 중 하나인 서니 시장 근처에 살았다.','one of the + 최상급 + 복수 명사 / 쉼표 뒤의 말이 Sunny Market을 덧붙여 설명한다 (동격)',2],
['Every evening after school, she passed boxes filled with oddly shaped vegetables behind the stores.','매일 저녁 학교가 끝나면 그녀는 가게 뒤에서 모양이 이상한 채소로 가득 찬 상자들을 지나쳤다.','boxes filled with ~: 과거분사가 뒤에서 boxes를 꾸민다 / oddly는 shaped를 꾸미는 부사',1],
['The vegetables thrown away by the sellers were still fresh, but nobody wanted to buy them.','상인들이 버린 채소는 아직 신선했지만, 아무도 그것을 사고 싶어 하지 않았다.','thrown ~ sellers가 The vegetables를 꾸민다. 문장의 동사는 were / throw – threw – thrown',1],
['At the same time, some elderly people living alone nearby often skipped dinner to save money.','동시에, 근처에 혼자 사는 몇몇 어르신은 돈을 아끼려고 자주 저녁을 걸렀다.','living: 사람들이 직접 사는 것이므로 현재분사 / to save ~하기 위해 (목적)'],
['“One of the most serious problems in our town is hunger, yet we waste food every day,” she thought.','“우리 동네의 가장 심각한 문제 중 하나는 굶주림인데, 우리는 매일 음식을 낭비하고 있어.”라고 그녀는 생각했다.','주어는 One이므로 단수 is. 바로 앞의 problems나 town에 속지 않는다 / yet 그런데도',2],
['One night, she read an article about a public fridge shared by everyone in a small village.','어느 날 밤, 그녀는 작은 마을에서 모두가 함께 쓰는 공용 냉장고에 관한 기사를 읽었다.','a public fridge shared by ~: 냉장고가 함께 쓰이는 것이므로 과거분사',1],
['The idea seemed so simple that she decided to start the same project with two friends.','그 생각은 아주 간단해 보여서 그녀는 친구 두 명과 같은 프로젝트를 시작하기로 결심했다.','so + 형용사 + that ~ 아주 …해서 ~하다 / seem + 형용사 ~해 보이다'],
['Dain persuaded the owner of a closed bakery to give them an old fridge for free.','다인이는 문을 닫은 빵집의 주인을 설득해 자기들에게 낡은 냉장고를 무료로 주게 했다.','persuade + 목적어 + to부정사 ~가 …하도록 설득하다'],
['They painted it blue, put it beside the market gate, and filled it with food donated by local sellers.','그들은 그것을 파랗게 칠하고, 시장 문 옆에 놓고, 지역 상인들이 기부한 음식으로 채웠다.','painted, put, filled 동사 세 개가 나란히 이어진다 / food donated by ~: 기부된 음식',1],
['To their surprise, however, hardly anyone opened the blue door during the first week.','하지만 놀랍게도 첫 주 동안 그 파란 문을 여는 사람은 거의 없었다.','to one’s surprise 놀랍게도 / hardly 거의 ~ 않다. 이미 부정의 뜻이 있어 not을 쓰지 않는다'],
['Her friends wanted to give up, but Dain visited the homes of her elderly neighbors to find the reason.','친구들은 포기하고 싶어 했지만, 다인이는 그 까닭을 알아내려고 이웃 어르신들의 집을 찾아갔다.','give up 포기하다 / to find ~하기 위해 (목적)'],
['Talking with them, she realized that pride was one of the biggest obstacles to accepting help.','그들과 이야기하면서, 그녀는 자존심이 도움을 받아들이는 데 가장 큰 장애물 중 하나라는 것을 깨달았다.','Talking ~: 분사구문 ~하면서 / obstacle to + 명사·동명사 ~하는 데 장애물. 여기서 to는 전치사',2],
['So the students hung a sign saying, “Take what you need, and leave what you can.”','그래서 학생들은 “필요한 것은 가져가고, 나눌 수 있는 것은 두고 가세요.”라고 적힌 안내판을 걸었다.','what ~하는 것 (선행사를 포함한 관계대명사) / hang(걸다) – hung – hung'],
['Soon, the neighbors who once felt embarrassed began to share homemade kimchi and herbs grown on their balconies.','곧, 한때 창피해하던 이웃들이 집에서 담근 김치와 발코니에서 기른 허브를 나누기 시작했다.','herbs grown on ~: 길러진 허브 / who ~ embarrassed가 the neighbors를 꾸민다',1],
['Within a year, the amount of food wasted at the market had fallen by half.','1년 안에, 시장에서 버려지는 음식의 양은 절반으로 줄어 있었다.','food wasted at ~: 낭비된 음식 / the amount of + 셀 수 없는 명사 / fall by half 절반이 줄다',1],
['The market gate also became one of the warmest places in town, where strangers stopped to chat.','시장 문은 또한 동네에서 가장 따뜻한 장소 중 하나가 되었고, 그곳에서 낯선 사람들이 멈춰 서서 이야기를 나누었다.','where: 앞의 장소를 덧붙여 설명하는 관계부사 / stop to + 동사원형 ~하려고 멈추다',2],
['The blue fridge taught Dain one of the most valuable lessons of her life: sharing benefits everyone, including the giver.','파란 냉장고는 다인이에게 인생에서 가장 값진 교훈 중 하나를 가르쳐 주었다. 나눔은 주는 사람을 포함해 모두에게 도움이 된다는 것이다.','teach + 사람 + 가르치는 내용 / sharing 나누는 것 (동명사 주어), 동사는 benefits',2]];

const word=en=>ALL.find(w=>w.en===en);
/* 첫 글자나 글자 수 힌트에 맞는 다른 낱말도 정답으로 받아요 */
const SAME={contribution:['contributions'],agriculture:['farming'],'specialize in':['specialise in','major in'],seed:['seeds'],destroy:['demolish'],rescue:['save'],persuade:['convince'],disease:['illness','ailment'],variety:['diversity'],available:['accessible'],rarely:['seldom','hardly','barely','scarcely'],'to make matters worse':['to make things worse'],'resistant to':['resilient to'],survive:['stay alive'],obstacle:['obstruction','barrier'],distribute:['give out','hand out'],'for free':['for nothing','free of charge'],colleague:['coworker','co-worker','companion'],twice:['two times'],insist:['assert'],realize:['realise','recognize','recognise'],cultivate:['farm'],eventually:['ultimately','in the end'],amount:['volume','quantity'],honor:['honour'],'in addition to':['besides'],faith:['trust','belief'],humanity:['humankind','mankind'],'be planning to':['plan to'],'give a hand':['lend a hand'],'be full of':['be filled with'],trash:['waste','garbage'],'wash the dishes':['do the dishes'],bring:['fetch'],worry:['be worried']};
/* 뜻이 비슷해서 한 문제의 보기에 함께 넣지 않는 낱말 */
const NEAR=[['be going to','be planning to'],['give a hand','rescue','benefit'],['seed','plant']];
const far=w=>x=>x.ko!==w.ko&&!NEAR.some(g=>g.includes(w.en)&&g.includes(x.en));
const more=(q,w)=>({...q,a:[].concat(q.a,SAME[w.en]||[])}), wk=w=>more(wr(w.ko,w.en),w);
/* 말 조각을 이어 인정하는 답을 모두 만들어요 */
const all=(...p)=>p.reduce((r,b)=>r.flatMap(x=>b.map(y=>(x+' '+y).trim())),['']);
const IM=['I’m','I am'];
const Qs = {
 write:()=>'contribution|agriculture|economy|opportunity|destroy|starve|persuade|disease|available|rarely|succeed in|obstacle|distribute|for free|insist|eventually|amount|faith|sacrifice|volunteer|be full of'.split('|').map(e=>wk(word(e))),
 fill:()=>{const g=(L,box)=>L.map(([q,a])=>mc(q,a,shuf(box.filter(b=>b!==a)).slice(0,3),'','빈칸에 알맞은 낱말은?'));
  return g([['It took me a week to ____ my parents to let me keep a cat.','persuade'],['Farmers in this area ____ rice in wet fields.','cultivate'],['The volunteers will ____ lunch boxes to every child in the gym.','distribute'],['Young apple trees ____ little fruit in their first few years.','yield'],['Please ____ the wet table with this dry towel.','wipe']],['persuade','cultivate','distribute','yield','wipe'])
  .concat(g([['Asia is the largest ____ in the world.','continent'],['Washing your hands often protects you from ____.','disease'],['Lack of sleep was the biggest ____ to her success on the test.','obstacle'],['The recipe needs only a small ____ of salt.','amount'],['The exchange program gave me a great ____ to study in Canada.','opportunity'],['Her winning goal was a great ____ to the team’s victory.','contribution']],['continent','disease','obstacle','amount','opportunity','contribution']),
  g([['to become very weak or die from not eating enough','starve'],['to break something completely so that nothing useful is left','destroy'],['to continue to live after a dangerous event','survive'],['to let go of something valuable for the good of others','sacrifice'],['to keep saying firmly that something is so','insist'],['to show public respect to someone for what they have done','honor'],['to come to know something that you did not notice before','realize'],['to get someone out of danger','rescue']],['starve','destroy','survive','sacrifice','insist','honor','realize','rescue']).map(q=>({...q,sub:'영어 풀이에 맞는 낱말은?'})));},
 vtest:()=>{const L=shuf(ALL).slice(0,20);return L.map((w,i)=>i%2?wk(w):mc(w.en,w.ko,shuf(ALL.filter(far(w))).slice(0,3).map(x=>x.ko),w.n,'알맞은 뜻은?'));},
 dexp:()=>[
  mc('친구가 물 주는 것을 도와주겠다고 말할 때','Let me help you with the watering.',['Can you help me with the watering?','Thank you for helping me with the watering.','Let me tell you about the watering.'],'Let me help you + 동사원형 / with + 명사  내가 도와줄게.','알맞은 말은?'),
  mc('모든 식물의 기록을 남기겠다고 말할 때','I’m going to keep a record of every plant.',['I kept a record of every plant last year.','I don’t want to keep a record of every plant.','I forgot to keep a record of every plant.'],'I’m going to + 동사원형 나는 ~할 거야.','알맞은 말은?'),
  mc('상대에게 무엇을 먼저 말할 계획인지 물을 때','What are you going to say first?',['What did you say first?','Why did you say that first?','Who is going to speak first?'],'What are you going to ~? 너는 무엇을 ~할 거야?','알맞은 말은?'),
  mc('Let me help you. 와 뜻이 가장 가까운 것은?','Shall I give you a hand?',['Can you give me a hand?','Can I ask you for help?','Will you shake my hand?'],'give you a hand 너를 도와주다. 돕는 사람이 I(나)인지 you(너)인지 살펴봐요.','바꿔 쓸 수 있는 말은?')],
 dfill:()=>[
  ty('____ me help you with the watering.','Let','Let me help you 내가 도와줄게','물 주는 것을 도와줄게.','L _'),
  ty('This is a new ____ of tomato.',['variety','kind','type','breed','sort'],'variety 품종','이건 새로운 품종의 토마토야.','v _'),
  ty('It’s ____ to many diseases.',['resistant','resilient'],'resistant to ~에 강한','여러 질병에 강해.','r _'),
  ty('We can give some to local families in ____.','need','in need 어려움에 처한','어려움에 처한 지역 가정에 좀 나누어 줄 수 있어.','n _'),
  ty('Shall I give you a ____?','hand','give + 사람 + a hand ~을 도와주다','내가 도와줄까?','h _'),
  ty('My topic is how to end ____.',['hunger','starvation'],'hunger 굶주림','내 주제는 굶주림을 끝내는 방법이야.','h _'),
  ty('Stories help people ____ how serious the problem is.',['realize','realise','recognize','recognise','understand','see','to realize','to realise'],'realize 깨닫다','이야기는 사람들이 그 문제가 얼마나 심각한지 깨닫도록 도와주거든.','r _'),
  ty('Then I’m ____ to ask everyone to stop wasting food.',['planning','going'],'be planning to ~할 계획이다','그다음에는 모두에게 음식 낭비를 멈추자고 부탁할 계획이야.','p _')],
 dorder:()=>D.map(d=>({k:'or',col:1,q:d.t,sub:'대화가 자연스럽게 이어지도록 순서대로 눌러요',a:d.l.map(x=>x[0]+': '+x[1]).join('\n'),t:d.l.map(x=>x[0]+': '+x[1]),n:''})),
 dtest:()=>[
  mc('She is going to ____ a book club next month.','start',['starts','started','starting'],'be going to 뒤에는 동사원형이 와요.','알맞은 말은?'),
  mc('A: I have to move all these chairs to the gym.\nB: ____','Let me help you with that.',['You’re welcome. Anytime.','I’m going to buy a new chair.','No, I’ve never been there.'],'할 일이 많은 친구에게 도움을 제안해요.','알맞은 대답은?'),
  mc('A: What are your plans for this weekend?\nB: ____','I’m going to help out at the library.',['I went hiking with my dad.','It was a lot of fun.','Yes, I go there every weekend.'],'앞으로 할 일을 묻는 말이에요.','알맞은 대답은?'),
  mc('A: Shall I give you a hand?\nB: ____','Yes, please. This bag is really heavy.',['Sure. I’ll help you right now.','You did a great job yesterday.','I’m sorry, but I can’t help you.'],'도와주겠다는 말을 들은 사람의 대답이에요.','알맞은 대답은?'),
  mc('A: ____\nB: Thanks, but I’m almost done.','Do you need any help?',['What are you planning to do next?','When did you finish it?','Can you help me with this?'],'고맙지만 거의 끝났다고 했으니 도움을 제안하는 말이 와야 해요.','알맞은 말은?'),
  mc('에마가 지호를 도와 하려는 일은?','물 주기',['토마토 따기','잡초 뽑기','씨앗 사 오기'],'에마가 물 주는 것을 도와주겠다고 했어요.','대화 「학교 텃밭의 토마토」'),
  mc('지호가 심는 토마토의 특징은?','여러 질병에 강하다',['물이 필요 없다','크기가 아주 작다','값이 비싸다'],'resistant to many diseases','대화 「학교 텃밭의 토마토」'),
  mc('소라가 연설에서 맨 먼저 할 것은?','한 농부의 실제 이야기 들려주기',['음식을 낭비하지 말자고 부탁하기','굶주린 아이의 사진 보여 주기','민준이에게 고맙다고 말하기'],'I’m going to start with a true story about a farmer','대화 「연설 연습」'),
  mc('민준이가 휴대 전화로 도와주려는 것은?','연설 녹화하기',['자료 찾기','시간 재기','초대 문자 보내기'],'민준이가 연설을 녹화하는 것을 도와주겠다고 했어요.','대화 「연설 연습」'),
  mc('두 대화에 모두 나오는 말은?','Let me help you ~.',['Shall I give you a hand?','That’s good news.','I’m planning to ~.'],'에마와 민준이가 모두 도움을 제안해요.','두 대화를 떠올려 보세요')],
 flow:()=>[
  mc('다인이가 저녁마다 시장 가게 뒤에서 본 것은?','모양이 이상한 채소가 담긴 상자',['고장 난 냉장고','길을 잃은 어르신','새로 문을 연 빵집'],'boxes filled with oddly shaped vegetables','글의 흐름 ①'),
  mc('첫 주에 냉장고를 여는 사람이 거의 없었던 까닭으로 알맞은 것은?','도움을 받는 것이 자존심 상해서',['냉장고가 너무 멀리 있어서','음식이 상해 있어서','냉장고 문이 잠겨 있어서'],'다인이가 이웃 어르신들과 이야기하면서 알게 된 까닭이에요.','글의 흐름 ②'),
  mc('학생들은 이 문제를 어떻게 풀었나요?','받기만 하지 않고 나눌 수도 있다고 알렸다',['음식을 싼값에 팔기 시작했다','냉장고를 학교로 옮겼다','어르신들의 집으로 음식을 배달했다'],'안내판에 필요한 것은 가져가고, 나눌 수 있는 것은 두고 가라고 적었어요.','글의 흐름 ③'),
  mc('이 글의 주제로 가장 알맞은 것은?','함께 쓰는 냉장고가 동네에 가져온 변화',['낡은 냉장고를 고쳐 쓰는 방법','신선한 채소를 고르는 방법','오래된 시장이 사라지는 까닭'],'냉장고를 놓은 뒤 버려지는 음식이 줄고 사람들이 가까워졌어요.','글 전체 보기'),
  mc('이 글의 교훈과 가장 가까운 말은?','나누면 주는 사람도 얻는 것이 있다',['남의 일에는 나서지 않는 것이 좋다','도움은 거절하는 것이 예의이다','좋은 일은 혼자 할 때 더 빛난다'],'나눔은 주는 사람을 포함해 모두에게 도움이 된다고 했어요.','글 전체 보기'),
  ty('Dain was sad to see good food being thrown ____.',['away','out'],'throw away 버리다','한 문단으로 요약하기','a _'),
  ty('She and her friends set up a fridge so that neighbors could ____ food with each other.',['share','swap'],'share 나누다, 함께 쓰다','한 문단으로 요약하기','s _'),
  ty('At first, few people used it because taking help hurt their ____.',['pride','self-esteem'],'pride 자존심','한 문단으로 요약하기','p _'),
  ty('Now people both give and ____, and less food ends up in the trash.',['take','receive','get'],'give and take 주고받다','한 문단으로 요약하기','t _')],
 chunk:()=>[['The vegetables / thrown away by the sellers / were still fresh, / but nobody wanted to buy them.','채소는/상인들이 버린/아직 신선했다/하지만 아무도 그것을 사고 싶어 하지 않았다'],['One night, / she read an article / about a public fridge / shared by everyone / in a small village.','어느 날 밤/그녀는 기사를 읽었다/공용 냉장고에 관한/모두가 함께 쓰는/작은 마을에서'],['Dain persuaded / the owner of a closed bakery / to give them an old fridge / for free.','다인이는 설득했다/문을 닫은 빵집의 주인을/자기들에게 낡은 냉장고를 주도록/무료로'],['Talking with them, / she realized / that pride was one of the biggest obstacles / to accepting help.','그들과 이야기하면서/그녀는 깨달았다/자존심이 가장 큰 장애물 중 하나라는 것을/도움을 받아들이는 데'],['Within a year, / the amount of food / wasted at the market / had fallen by half.','1년 안에/음식의 양은/시장에서 버려지는/절반으로 줄어 있었다'],['The blue fridge taught Dain / one of the most valuable lessons / of her life: / sharing benefits everyone, / including the giver.','파란 냉장고는 다인이에게 가르쳐 주었다/가장 값진 교훈 중 하나를/그녀의 인생에서/나눔은 모두에게 도움이 된다/주는 사람을 포함하여']].map(([q,a])=>({k:'or',q,a:a.split('/').join(' '),t:a.split('/'),n:a.split('/').join(' / '),sub:'영어 순서대로 우리말을 눌러요'})),
 check:()=>[ox('서니 시장은 얼마 전에 새로 생긴 시장이다.','✕','one of the oldest markets in her city'),ox('상인들이 버린 채소는 모두 상해 있었다.','✕','were still fresh'),ox('혼자 사는 몇몇 어르신은 돈을 아끼려고 저녁을 걸렀다.','○','often skipped dinner to save money'),ox('다인이는 돈을 주고 냉장고를 샀다.','✕','give them an old fridge for free'),ox('첫 주부터 많은 사람이 냉장고를 이용했다.','✕','hardly anyone opened the blue door'),ox('다인이의 친구들은 포기하고 싶어 했다.','○','Her friends wanted to give up'),ox('이웃들은 집에서 담근 김치를 나누기 시작했다.','○','began to share homemade kimchi'),ox('1년 안에 시장에서 버려지는 음식이 절반으로 줄었다.','○','had fallen by half'),
  mc('but nobody wanted to buy them 에서 them은?','the vegetables',['the sellers','the stores','the boxes'],'같은 문장 앞쪽의 The vegetables','가리키는 말 찾기'),
  mc('They painted it blue 에서 They는?','Dain and her two friends',['the local sellers','the elderly neighbors','the bakery workers'],'앞 문장의 them과 같은 사람들이에요.','가리키는 말 찾기'),
  mc('put it beside the market gate 에서 it은?','the old fridge',['the bakery','the blue door','the food'],'앞 문장의 an old fridge','가리키는 말 찾기'),
  mc('Talking with them 에서 them은?','her elderly neighbors',['her two friends','the local sellers','the students'],'앞 문장에서 다인이가 찾아간 사람들이에요.','가리키는 말 찾기'),
  mc('herbs grown on their balconies 에서 their가 가리키는 사람들은?','the neighbors',['the students','the sellers','the strangers'],'같은 문장의 the neighbors who once felt embarrassed','가리키는 말 찾기')],
 pwrite:()=>[
  ty('What color did the students paint the fridge?',[...all(['They','The students','Dain and her friends','Dain and her two friends'],['painted it','painted the fridge','painted the old fridge'],['blue.']),'Blue.','It was blue.','They chose blue.','It was painted blue.','The fridge was painted blue.','They painted it blue, put it beside the market gate, and filled it with food donated by local sellers.'],'Blue.도 정답이에요.','질문에 영어로 답하세요'),
  or('이것은 우리 할머니가 쓰신 편지이다.','This is a letter written by my grandmother.',['This','is','a letter','written','by my grandmother'],'편지가 쓰인 것 → a letter written by ~'),
  ty('Where did the students put the fridge?',[...all(['They','The students','Dain and her friends','Dain and her two friends'],['put it','put the fridge','placed it','placed the fridge'],['beside','next to','by','near'],['the market gate.','the gate of the market.','the gate of Sunny Market.','the Sunny Market gate.','the gate.','the market.']),...all(['','It was'],['beside','next to','by','near'],['the market gate.','the gate of the market.','the gate of Sunny Market.','the Sunny Market gate.','the gate.','the market.']),'They painted it blue, put it beside the market gate, and filled it with food donated by local sellers.'],'beside the market gate 시장 문 옆에','질문에 영어로 답하세요'),
  ty('런던은 세계에서 가장 바쁜 도시 중 하나이다. (one, busy, city, in the world)',['London is one of the busiest cities in the world.','One of the busiest cities in the world is London.'],'one of the + 최상급 + 복수 명사 / busy → busiest, city → cities','우리말에 맞게 쓰세요 (필요하면 형태를 바꿔요)')],
 key:()=>[[1,['filled','packed']],[2,['thrown','tossed']],[5,['shared','used']],[13,['grown','raised']]].map(([i,x])=>{const a=[].concat(x)[0];return ty(S[i][0].replace(a,'____'),x,'명사 + 과거분사 ~된, ~한',S[i][1],a[0]+' _');}).concat([[0,['oldest markets']],[4,['serious problems','serious issues']],[11,['biggest obstacles','greatest obstacles','largest obstacles','biggest barriers','biggest hurdles','greatest barriers','largest barriers']],[16,['valuable lessons','precious lessons','important lessons']]].map(([i,x])=>ty(S[i][0].replace(x[0],'____ ____'),x,'one of the + 최상급 + 복수 명사 가장 ~한 것들 중 하나',S[i][1],x[0].split(' ').map(y=>y[0]+' _').join('  ')))),
 gwrite:()=>[
  ty('The bridge that was built by the villagers is still strong. → The bridge built로 시작','The bridge built by the villagers is still strong.','that was를 빼면 과거분사 built가 바로 The bridge를 꾸며요.','뜻이 같도록 바꿔 쓰세요'),
  ty('My uncle has a dog. It is called Max. → 한 문장으로','My uncle has a dog called Max.','a dog called Max 맥스라고 불리는 개','called를 써서 일곱 낱말로 이어 쓰세요'),
  ty('영어는 가장 유용한 언어 중 하나이다. (one, useful, language)',['English is one of the most useful languages.','One of the most useful languages is English.'],'useful → most useful, language → languages','우리말에 맞게 쓰세요 (필요하면 형태를 바꿔요)'),
  ty('이 도시에서 가장 오래된 건물 중 하나는 도서관이다. (old, building, in this city, a library)',['One of the oldest buildings in this city is a library.','One of the oldest buildings in this city is the library.'],'주어는 buildings가 아니라 One → 단수 is','One으로 시작하는 문장을 쓰세요 (필요하면 형태를 바꿔요)')]
};
const CORE='tribe,contribution,agriculture,in need,opportunity,seed,destroy,starve,persuade,disease,local,survive,obstacle,for free,realize,thanks to,remaining,amount,including,benefit,be going to,give a hand,be full of,volunteer,plant,member,carry,join,twice,worry'.split(',');
const core=()=>ALL.filter(w=>CORE.includes(w.en));
const groups=()=>E.lv()!=='lo'?W:W.map(g=>({...g,w:g.w.filter(w=>CORE.includes(w.en))}));
const say3=(w)=>({...mc(w.en,w.ko,shuf(core().filter(far(w))).slice(0,2).map(x=>x.ko),w.n,'알맞은 뜻은?'),en:w.en});
const len=e=>e.replace(/[A-Za-z]/g,'_ ').trim();
const wl=w=>more(ty(w.ko,w.en,w.n,'영어로 써요','글자 수  '+len(w.en)),w);
const dl=()=>D.flatMap(d=>d.l).map(x=>[x[1],x[2]]);
const mean=(L,i,k,no=[])=>({...mc(L[i][0],L[i][1],shuf(L.filter((p,j)=>p[1]!==L[i][1]&&!no.includes(j))).slice(0,2).map(p=>p[1]),'',k),en:L[i][0]});
const noh=q=>({...q,h:''});
/* 우리말 뜻만 보고 쓸 때 문장에 넣어도 맞는 말 */
const ALSO={wipe:['clean','wipe down','wipe off'],destroy:['shatter'],persuade:['convince'],cultivate:['grow','farm','raise'],distribute:['give out','hand out','pass out','give','deliver'],yield:['produce','bear'],disease:['illness','diseases','illnesses','sickness'],obstacle:['barrier','hurdle','obstruction'],amount:['quantity'],opportunity:['chance'],insist:['assert'],honor:['honour'],realize:['realise'],rescue:['save']};
Object.assign(Qs,{
 lmean:()=>shuf(core()).map((w,i)=>i<15?say3(w):mc(w.ko,w.en,shuf(core().filter(far(w))).slice(0,2).map(x=>x.en),w.n,'알맞은 영어는?')),
 ltest:()=>shuf(core()).slice(0,15).map(say3),
 ldmean:()=>[0,2,3,7,8,10,13,14].map(i=>mean(dl(),i,'무슨 뜻일까요?')),
 ldcheck:()=>[
  mc('“My partner is sick today, so I’m working alone.”\n지호가 혼자 일하는 까닭은?','짝이 아파서',['짝과 다투어서','혼자 하는 것이 편해서'],'sick 아픈 / alone 혼자','대화 「학교 텃밭의 토마토」'),
  mc('“I have an hour before class.”\n에마가 도울 수 있는 시간은?','수업 전 한 시간',['수업이 끝난 뒤 한 시간','하루 종일'],'before class 수업 전에','대화 「학교 텃밭의 토마토」'),
  mc('“We can give some to local families in need.”\n지호는 토마토를 누구에게 나누어 주려고 하나요?','어려움에 처한 지역 가정',['농장에서 일하는 사람들','같은 반 친구들'],'local 지역의 / in need 어려움에 처한','대화 「학교 텃밭의 토마토」'),
  mc('“I still can’t remember the ending.”\n소라의 고민은?','연설의 끝부분이 기억나지 않는다',['연설 주제를 정하지 못했다','목소리가 너무 작다'],'remember 기억하다 / ending 끝부분','대화 「연설 연습」'),
  mc('“Shall I give you a hand?”\n민준이가 하고 싶은 말은?','내가 도와줄까?',['나를 도와줄래?','손을 보여 줄래?'],'give you a hand 너를 도와주다','대화 「연설 연습」'),
  mc('“I’m planning to ask everyone to stop wasting food.”\n소라가 모두에게 부탁할 것은?','음식을 낭비하지 않기',['음식을 많이 사기','음식을 직접 만들기'],'waste 낭비하다','대화 「연설 연습」')],
 ldtest:()=>[1,5,9,12].map(i=>mean(dl(),i,'무슨 뜻일까요?',[3,4,6,8,10,15])).concat([
  mc('지호가 심고 있는 것은?','토마토',['당근','감자'],'This is a new variety of tomato.','내용 알기'),
  mc('에마가 만들겠다고 한 것은?','이름표',['물통','화분'],'I’m going to make name tags for the plants.','내용 알기'),
  mc('연설을 하루 앞둔 사람은?','소라',['에마','민준'],'my speech is tomorrow','누구일까요?'),
  mc('소라의 연설 주제는?','굶주림을 끝내는 방법',['건강하게 먹는 방법','친구를 사귀는 방법'],'My topic is how to end hunger.','내용 알기')]),
 lflow:()=>[
  mc('시장 가게 뒤의 상자에는 무엇이 들어 있었나요?','모양이 이상한 채소',['갓 구운 빵','헌책'],'boxes filled with oddly shaped vegetables','글의 흐름'),
  mc('다인이와 친구들이 시장 문 옆에 놓은 것은?','파란 냉장고',['큰 식탁','꽃 화분'],'They painted it blue, put it beside the market gate','글의 흐름'),
  mc('친구들이 포기하고 싶어 할 때 다인이는 무엇을 했나요?','이웃 어르신들의 집을 찾아갔다',['냉장고를 치웠다','새 친구들을 구했다'],'visited the homes of her elderly neighbors','글의 흐름'),
  mc('안내판에는 뭐라고 적혀 있었나요?','필요한 것은 가져가고 나눌 것은 두고 가세요',['한 사람이 하나만 가져가세요','돈을 내고 가져가세요'],'Take what you need, and leave what you can.','글의 흐름'),
  mc('1년 안에 시장에서 버려지는 음식은 어떻게 되었나요?','절반으로 줄었다',['두 배로 늘었다','그대로였다'],'had fallen by half','글의 흐름')],
 lsent:()=>[0,2,3,5,7,9,11,13].map(i=>mean(S,i,'무슨 뜻일까요?')),
 lcheck:()=>Qs.check().slice(0,8),
 lphr:()=>[['a cake made by my mom','엄마가 만든 케이크',['케이크를 만드는 엄마','엄마를 위해 만든 케이크'],'made by ~가 만든'],['food donated by sellers','상인들이 기부한 음식',['음식을 기부받은 상인들','상인들이 파는 음식'],'donated by ~가 기부한'],['boxes filled with vegetables','채소로 가득 찬 상자들',['상자에서 꺼낸 채소들','채소가 없는 상자들'],'filled with ~로 가득 찬'],['herbs grown on the balcony','발코니에서 기른 허브',['허브를 기르는 발코니','발코니에 버린 허브'],'grown 길러진'],['one of the oldest markets','가장 오래된 시장 중 하나',['오래된 시장 전부','가장 새로 생긴 시장'],'one of ~ 중 하나 / oldest 가장 오래된'],['one of my best friends','나의 가장 친한 친구 중 한 명',['나의 모든 친구','나의 하나뿐인 친구'],'one of ~ 중 한 명'],['one of the biggest problems','가장 큰 문제 중 하나',['가장 작은 문제 중 하나','큰 문제 전부'],'biggest 가장 큰'],['She is one of the fastest runners.','그녀는 가장 빠른 달리기 선수 중 한 명이다.',['그녀는 빠른 달리기 선수가 아니다.','그녀는 달리기 선수들을 가르친다.'],'fastest 가장 빠른']].map(([q,a,w,n])=>mc(q,a,w,n,'무슨 뜻일까요?')),
 lorder:()=>[['나는 삼촌이 만든 의자를 샀다.',['I bought','a chair','made','by my uncle'],'a chair made by ~가 만든 의자'],['서울은 가장 큰 도시 중 하나이다.',['Seoul','is','one of','the biggest','cities'],'one of + the 가장 ~한 + 여럿을 나타내는 말'],['그것은 모두가 사랑하는 노래이다.',['It is','a song','loved','by everyone'],'a song loved by ~가 사랑하는 노래'],['이것은 가장 웃긴 책 중 하나이다.',['This is','one of','the funniest','books'],'one of + the 가장 ~한 + 여럿을 나타내는 말'],['그들은 눈으로 덮인 산을 보았다.',['They saw','a mountain','covered','with snow'],'covered with ~로 덮인'],['그는 가장 친절한 의사 중 한 명이다.',['He is','one of','the kindest','doctors'],'one of + the 가장 ~한 + 여럿을 나타내는 말']].map(([q,t,n])=>or(q,t.join(' ')+'.',t,n)),
 lright:()=>[
  mc('영어로 쓰인 편지\na letter ____ in English','written',['writing'],'편지가 ‘쓰인’ 것이니까 written이에요.','알맞은 말은?'),
  mc('공을 차고 있는 소년\nthe boy ____ a ball','kicking',['kicked'],'소년이 직접 차고 있으니까 -ing를 붙여요.','알맞은 말은?'),
  mc('농부들이 기른 사과\napples ____ by farmers','grown',['growing'],'사과가 ‘길러진’ 것이니까 grown이에요.','알맞은 말은?'),
  mc('나는 가장 인기 있는 가수 중 한 명을 만났다.\nI met one of the most popular ____.','singers',['singer'],'여럿 가운데 한 명이라서 뒤에는 여럿을 나타내는 singers를 써요.','알맞은 말은?'),
  mc('가장 높은 산 중 하나\none of the ____ mountains','highest',['higher'],'‘가장 높은’은 highest예요. higher는 ‘더 높은’이에요.','알맞은 말은?'),
  mc('내 친구 중 한 명은 캐나다 사람이다.\nOne of my friends ____ Canadian.','is',['are'],'주어는 friends가 아니라 One(한 명)이에요. he나 she로 바꿀 수 있어서 is를 써요.','알맞은 말은?')],
 hform:()=>[['destroy 파괴하다 → 파괴 (명사)','destruction'],['starve 굶주리다 → 굶주림 (명사)','starvation'],['distribute 나누어 주다 → 분배, 보급 (명사)','distribution'],['survive 살아남다 → 생존 (명사)','survival'],['cultivate 재배하다 → 재배 (명사)','cultivation'],['benefit 이익 → 유익한 (형용사)','beneficial']].map(([q,a])=>ty(q,a,'','형태를 바꿔 써요')),
 hword:()=>shuf(ALL).slice(0,40).map(wl),
 htest:()=>shuf(ALL).slice(0,30).map(wl),
 hfill:()=>Qs.fill().map((q,i)=>{const w=word(q.a),a=[q.a].concat(ALSO[q.a]||[]);return i<11?ty(q.q,a,w.n,'우리말 뜻: '+w.ko):ty(q.q,a,w.ko,'영어 풀이에 맞는 낱말을 써요','글자 수  '+len(q.a));}),
 hdfill:()=>Qs.dfill().map(noh),
 hdwrite:()=>[['물 주는 것을 도와줄게. (let, help, with the watering)',['Let me help you with the watering.','Let me help with the watering.']],['나는 모든 식물의 기록을 남길 거야. (go, keep a record of, plant)',all(IM,['going to keep a record of'],['every plant.','each plant.','all the plants.','all plants.','all of the plants.'])],['너는 무엇을 먼저 말할 거야? (go, say, first)',['What are you going to say first?','First, what are you going to say?']],['내 휴대 전화로 네 연설을 녹화하는 것을 도와줄게. (let, help, record, on my phone)',all(['Let me help you record','Let me help you to record','Let me help record'],['your speech on my phone.'])],['이야기는 사람들이 그 문제가 얼마나 심각한지 깨닫도록 도와준다. (stories, help, realize, how serious)',all(['Stories help people','The stories help people'],['realize','to realize','realise','to realise'],['how serious the problem is.','how serious that problem is.','how serious the issue is.','how serious that issue is.'])],['나는 모두에게 음식 낭비를 멈추자고 부탁할 계획이야. (plan, ask, stop, waste)',all(['I’m planning to ask','I am planning to ask','I plan to ask','I’m planning on asking','I am planning on asking'],['everyone','everybody'],['to stop wasting food.','to stop wasting the food.'])]].map(([q,a])=>ty(q,a,'','괄호 안의 말을 쓰되 필요하면 형태를 바꿔요')),
 hpwrite:()=>Qs.pwrite().concat([
  ty('Dain put a fridge ____ with donated food near the market, and sharing became one of the greatest ____ in her town. (joy, fill)',['filled joys','filled and joys'],'a fridge filled with ~로 채워진 냉장고 / one of the greatest + 복수 명사 joys','요약문 빈칸 두 개에 들어갈 말을 차례로 쓰세요 (괄호 안의 말을 알맞은 형태로, 두 낱말)'),
  ty('What did the students’ sign say?',[...all(['','It said','The sign said','It says','The sign says','Their sign said','The students’ sign said','The students hung a sign saying','So the students hung a sign saying','They hung a sign saying'],['Take what you need, and leave what you can.','Take what you need, leave what you can.']),...all(['It told','The sign told','It asked','The sign asked'],['people to take what they needed','people to take what they need'],['and leave what they could.','and leave what they can.','and to leave what they could.']),...all(['It said','The sign said','It says','The sign says','Their sign said','The students’ sign said'],['to take what you need and leave what you can.'])],'what you need 필요한 것 / what you can 나눌 수 있는 것','질문에 영어로 답하세요'),
  ty('이것들은 지역 농부들이 기른 채소이다. (vegetable, grow, local farmer)',['These are vegetables grown by local farmers.'],'채소가 길러진 것 → vegetables grown by ~','과거분사를 써서, These로 시작하는 일곱 낱말로 쓰세요 (필요하면 형태를 바꿔요)'),
  ty('Pride was one of the biggest obstacle to accept help.','Pride was one of the biggest obstacles to accepting help.','one of the + 최상급 + 복수 명사 → obstacles / obstacle to의 to는 전치사 → accepting','틀린 곳 두 군데를 고쳐 문장 전체를 다시 쓰세요')]),
 hkey:()=>Qs.key().map(noh),
 hgram:()=>[
  mc('어법상 틀린 문장은?','One of the most popular songs on these albums were written by a teenager.',['The bag lying on the bench is mine.','We stayed at a hotel run by a young couple.','This is one of the best cafés in town.'],'주어는 songs나 albums가 아니라 One이므로 were → was','심화'),
  mc('The language ____ in Brazil ____ Portuguese.','spoken – is',['speaking – is','spoken – are','speaking – are'],'언어는 말해지는 것이므로 spoken, 문장의 주어는 The language이므로 is를 써요.','빈칸에 차례로 알맞은 것은?'),
  mc('과거분사가 앞의 명사를 꾸미지 않는 문장은?','The letter was sent from France.',['I opened a letter sent from France.','The shoes made in Italy are expensive.','She bought a lamp designed by an artist.'],'was sent는 ‘보내졌다’는 뜻의 수동태로, 문장의 동사예요.','심화'),
  mc('The girl ____ the guitar on stage is my cousin.','playing',['played','plays','is playing'],'소녀가 직접 연주하므로 현재분사를 써요. 문장의 동사 is가 이미 있어서 plays나 is playing은 올 수 없어요.','빈칸에 알맞은 것은?'),
  mc('ⓐ The wallet stolen on the train was mine.\nⓑ He is one of the kindest person I know.\nⓒ The man wearing a blue cap is a coach.\nⓓ I live in a house painting white.','2개',['1개','3개','4개'],'맞는 문장은 ⓐ, ⓒ. ⓑ person → people, ⓓ painting → painted','어법상 맞는 문장은 모두 몇 개일까요?'),
  mc('빈칸에 are가 들어가는 것은?','Some of the students ____ absent today.',['One of my shoes ____ missing.','One of the windows ____ open.','One of the cheapest tickets ____ sold out.'],'some of the + 복수 명사는 복수로 보아 are를 써요. 나머지는 주어가 One이라 is를 써요.','is와 are 가운데 골라 보세요')],
 hgwrite:()=>Qs.gwrite().concat([
  ty('그녀는 독일에서 만들어진 차를 운전한다. (drive, a car, make, Germany)','She drives a car made in Germany.','차가 만들어진 것 → a car made in ~','일곱 낱말로 쓰세요 (필요하면 형태를 바꿔요)'),
  ty('그 영화에 사용된 음악은 유명해졌다. (the music, use, in the movie, become, famous)','The music used in the movie became famous.','used in the movie가 The music을 꾸며요. 문장의 동사는 became','여덟 낱말로 쓰세요 (필요하면 형태를 바꿔요)'),
  ty('One of the most interesting book in the library were about space.',['One of the most interesting books in the library was about space.','One of the most interesting books in the library is about space.'],'one of the + 최상급 + 복수 명사 → books / 주어는 One → was','틀린 곳 두 군데를 고쳐 문장 전체를 다시 쓰세요'),
  ty('The cookies baking by my sister was delicious.',['The cookies baked by my sister were delicious.','The cookies baked by my sister are delicious.','The cookie baked by my sister was delicious.'],'쿠키가 구워진 것 → baked / 주어는 The cookies → were','틀린 곳 두 군데를 고쳐 문장 전체를 다시 쓰세요')])
});
const PICK=`# 버려지는 채소
Dain lived near Sunny Market, one of the oldest [markets*/market] in her city. Every evening after school, she passed boxes [were filled/filled*] with oddly shaped vegetables behind the stores. The vegetables thrown away by the sellers [was/were*] still fresh, but nobody wanted to buy them. At the same time, some elderly people [living*/lived] alone nearby often skipped dinner to save money. “One of the most serious problems in our town [is*/are] hunger, yet we waste food every day,” she thought. One night, she read an article about a public fridge [sharing/shared*] by everyone in a small village. The idea seemed [so*/such] simple that she decided to start the same project with two friends. Dain persuaded the owner of a closed bakery [give/to give*] them an old fridge for free. They painted it blue, put it beside the market gate, and filled it with food [donated*/donating] by local sellers.
# 파란 문이 열리기까지
To their surprise, however, [hard/hardly*] anyone opened the blue door during the first week. Her friends wanted to give up, but Dain visited the homes of her elderly neighbors to find the reason. [Talking*/Talked] with them, she realized that pride was one of the biggest obstacles to [accept/accepting*] help. So the students hung a sign saying, “Take [that/what*] you need, and leave what you can.” Soon, the neighbors who once felt embarrassed began to share homemade kimchi and herbs grown on their balconies. Within a year, the amount of food [wasted*/wasting] at the market had fallen by half. The market gate also became one of the warmest places in town, [which/where*] strangers stopped to chat. The blue fridge taught Dain one of the most valuable lessons of her life: sharing benefits everyone, including the giver.`;
const BLANK=`# 버려지는 채소
Dain lived near Sunny Market, one of the oldest markets in her city. Every evening after school, she passed boxes filled with oddly shaped vegetables behind the stores. The vegetables thrown away by the sellers were still [fresh], but nobody wanted to buy them. At the same time, some elderly people living alone nearby often [skipped] dinner to save [money]. “One of the most [serious] problems in our town is [hunger], yet we waste food every day,” she thought. One night, she read an article about a public fridge shared by everyone in a small village. The idea seemed so [simple] that she [decided] to start the same project with two friends. Dain [persuaded] the owner of a closed bakery to give them an old fridge for [free]. They painted it blue, put it beside the market gate, and filled it with food donated by [local] sellers.
# 파란 문이 열리기까지
To their [surprise], however, hardly anyone opened the blue door during the first week. Her friends wanted to give up, but Dain visited the homes of her elderly neighbors to find the [reason]. Talking with them, she realized that [pride] was one of the biggest [obstacles] to accepting help. So the students hung a [sign] saying, “Take what you need, and leave what you can.” Soon, the neighbors who once felt [embarrassed] began to share homemade kimchi and herbs grown on their balconies. Within a year, the [amount] of food wasted at the market had fallen by [half]. The market gate also became one of the warmest places in town, where [strangers] stopped to chat. The blue fridge taught Dain one of the most [valuable] lessons of her life: sharing benefits everyone, including the [giver].`;
const HBLANK=['Every [evening] after|Every evening after','vegetables [thrown] away|vegetables thrown away','living [alone] nearby|living alone nearby','an [article] about|an article about','small [village].|small village.','closed [bakery] to|closed bakery to','food [donated] by|food donated by','first [week].|first week.','accepting [help].|accepting help.','the [warmest] places|the warmest places'].reduce((t,x)=>{const [a,b]=x.split('|');return t.replace(b,a);},BLANK);
const FIX=`# 지문 1 · 지난해에 있었던 일이에요 · 어법상 틀린 곳 다섯 군데
Dain lived near Sunny Market, one of the oldest [market=markets=one of the + 최상급 + 복수 명사] in her city. Every evening after school, she passed boxes filled with oddly shaped vegetables behind the stores. The vegetables [throwing=thrown=채소가 버려진 것이므로 과거분사] away by the sellers were still fresh, but nobody wanted to buy them. At the same time, some elderly people living alone nearby often skipped dinner to save money. “One of the most serious problems in our town [are=is=주어는 problems가 아니라 One이므로 단수] hunger, yet we waste food every day,” she thought. One night, she read an article about a public fridge shared by everyone in a small village. The idea seemed [such=so=so + 형용사 + that 아주 …해서 ~하다] simple that she decided to start the same project with two friends. Dain persuaded the owner of a closed bakery [giving=to give=persuade + 목적어 + to부정사] them an old fridge for free. They painted it blue, put it beside the market gate, and filled it with food donated by local sellers.
# 지문 2 · 어법상 틀린 곳 세 군데와 흐름에 맞지 않는 낱말 두 개
To their surprise, however, [hard=hardly/scarcely/barely=거의 ~ 않다는 뜻의 부사는 hardly] anyone opened the blue door during the first week. Her friends wanted to give up, but Dain visited the homes of her elderly neighbors to find the reason. Talking with them, she realized that pride was one of the biggest [benefits=obstacles/barriers/hurdles/obstructions/hindrances=자존심 때문에 도움을 받기 어려웠다는 흐름] to accepting help. So the students hung a sign saying, “Take [that=what/whatever=앞에 꾸밀 명사가 없으므로 선행사를 포함한 what] you need, and leave what you can.” Soon, the neighbors who once felt embarrassed began to share homemade kimchi and herbs grown on their balconies. Within a year, the amount of food [wasting=wasted/discarded=음식이 버려진 것이므로 과거분사] at the market had fallen by half. The market gate also became one of the warmest places in town, where strangers stopped to chat. The blue fridge taught Dain one of the most valuable lessons of her life: sharing [harms=benefits/helps=나눔이 모두에게 좋다는 흐름] everyone, including the giver.`;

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
 ['핵심 표현','도움 제안하기와 의도 말하기 · 4문제','새로 씀',()=>quiz('dexp')],
 ['대화 빈칸','첫 글자를 보고 써요 · 8문제','새로 씀',()=>quiz('dfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화문 시험','80점이면 통과 · 10문제','새로 씀',()=>quiz('dtest',80)]]},
{t:'본문',d:'The Blue Fridge · 새로 쓴 지문',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['끊어 읽고 해석하기','빗금대로 끊어 읽고 우리말을 맞춰요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 4문제','새로 씀',()=>quiz('pwrite')],
 ['지문 빈칸 완성','첫 글자를 보고 21곳을 채워요','새로 씀',()=>blank()]]},
{t:'문법',d:'명사 + 과거분사 · one of the + 최상급 + 복수 명사 · 워크북 8~9쪽',s:[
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
{t:'본문',d:'The Blue Fridge · 내용 파악 위주',s:[
 ['듣고 읽기','문장마다 해석을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','누가 무엇을 왜 했는지 · 5문제','새로 씀',()=>quiz('lflow')],
 ['끊어 읽고 해석하기','우리말 조각을 순서대로 눌러요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['문장 뜻 고르기','셋 가운데 알맞은 뜻을 골라요 · 8문제','새로 씀',()=>quiz('lsent')],
 ['내용 확인','○✕로 답해요 · 8문제','새로 씀',()=>quiz('lcheck')]]},
{t:'문법',d:'쓰지 않고 고르고 순서 맞추기',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','8~9쪽',()=>gram()],
 ['무슨 뜻일까','‘~된, ~한’과 ‘가장 ~한 것 중 하나’의 뜻을 골라요 · 8문제','8~9쪽 활용',()=>quiz('lphr')],
 ['순서 맞추기','낱말 조각을 눌러 문장을 만들어요 · 6문제','8~9쪽 활용',()=>quiz('lorder')],
 ['맞는 말 고르기','둘 가운데 하나를 골라요 · 6문제','8~9쪽 활용',()=>quiz('lright')]]}];
/* 상: 첫 글자 힌트 없이, 문장 쓰기와 심화 문제를 더함 */
const HI=[
{t:'어휘',d:'64개 전부 · 첫 글자 힌트 없음',s:[
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2·3·6·7쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','2~3쪽',()=>pairs(SYN)],
 ['형태 바꾸기','명사나 형용사로 바꿔 써요 · 6문제','2~3쪽',()=>quiz('hform')],
 ['뜻 보고 쓰기','글자 수만 보고 써요 · 40문제','2~7쪽',()=>quiz('hword')],
 ['문장·영어 풀이 쓰기','보기 없이 직접 써요 · 19문제','4~5쪽',()=>quiz('hfill')],
 ['어휘 시험','쓰기 30문제 · 90점이면 통과','전체',()=>quiz('htest',90)]]},
{t:'대화문',d:'대화 2개 · 문장 쓰기까지',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['대화 빈칸','힌트 없이 써요 · 8문제','새로 씀',()=>quiz('hdfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화 영작','우리말을 보고 문장을 써요 · 6문제','새로 씀',()=>quiz('hdwrite')],
 ['대화문 시험','10문제 · 90점이면 통과','새로 씀',()=>quiz('dtest',90)]]},
{t:'본문',d:'The Blue Fridge · 서술형 강화',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 8문제','새로 씀',()=>quiz('hpwrite')],
 ['지문 빈칸 완성','힌트 없이 31곳을 채워요','새로 씀',()=>blank(true)]]},
{t:'문법',d:'명사 + 과거분사 · one of the + 최상급 + 복수 명사 · 심화',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','8~9쪽',()=>gram()],
 ['지문 속 핵심문법','힌트 없이 완성해요 · 8문제','새로 씀',()=>quiz('hkey')],
 ['어법 고르기','지문을 읽으며 15곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['심화 문제','시험에 나오는 어려운 유형 · 6문제','새로 씀',()=>quiz('hgram')],
 ['문법 서술형','문장 바꿔 쓰기와 영작 · 8문제','새로 씀',()=>quiz('hgwrite')]]}];
const LV={lo:{n:'🌱 하 · 기초',st:LO,m:'단어 30개 · 영어 쓰기 없음 · 통과 70점'},mid:{n:'🌿 중 · 기본',st:MID,m:'단어 64개 · 첫 글자 힌트를 보고 쓰기 · 통과 80점'},hi:{n:'🌳 상 · 심화',st:HI,m:'단어 64개 · 힌트 줄이고 문장 쓰기 추가 · 통과 90점'}};
const total=l=>LV[l].st.flatMap(x=>x.s).reduce((n,y)=>{const f=y[3].toString(),m=f.match(/quiz\('(\w+)'/);return n+(m?Qs[m[1]]().length:/blank\(true/.test(f)?31:/blank/.test(f)?21:/pick/.test(f)?15:/fix/.test(f)?10:/pairs\(\[/.test(f)?15:/pairs/.test(f)?10:0);},0);
const SYN=[['뜻이 같은 말',[['opportunity','chance'],['obstacle','barrier'],['rarely','seldom'],['colleague','coworker'],['in addition to','besides']]],['뜻이 반대인 말',[['including','excluding'],['superiority','inferiority'],['destroy','build'],['succeed','fail'],['heavy','light']]]];
const GRAM=`<div class="card"><b>핵심문법 ① 명사 뒤에서 꾸미는 과거분사</b><div class="gr"><b>명사 + 과거분사(p.p.) ~</b> ~된, ~한 (명사)<br>과거분사에 딸린 말이 있으면 명사 뒤에 써요. 명사가 동작을 ‘받는’ 쪽이에요.</div><p><b>We ate food donated by sellers.</b> 우리는 상인들이 기부한 음식을 먹었다.<br>= food <b>that was</b> donated by sellers (관계대명사 + be동사가 빠졌다고 봐도 돼요)</p><p>· 명사가 동작을 ‘직접 하는’ 쪽이면 현재분사(-ing) &nbsp; <b>the woman selling fruit</b> 과일을 파는 여자<br>· 분사 한 낱말로 꾸밀 때는 보통 명사 앞 &nbsp; <b>a closed bakery</b> 문을 닫은 빵집</p><p>꾸미는 말이 길어도 문장의 동사는 앞의 명사에 맞춰요.<br>○ <b>The boxes filled with fruit are heavy.</b> 과일로 가득 찬 상자들은 무겁다.<br>✕ The boxes filled with fruit is heavy.</p><p>구별하기: <b>The food was donated.</b>(음식이 기부되었다)처럼 be동사와 함께 쓴 과거분사는 명사를 꾸미는 말이 아니라 문장의 동사(수동태)예요.</p></div>
 <div class="card"><b>핵심문법 ② one of the + 최상급 + 복수 명사</b><div class="gr"><b>one of the + 최상급 + 복수 명사</b> 가장 ~한 것들 중 하나<br>여럿 가운데 하나를 말하므로 뒤의 명사는 복수로 써요.</div><p>○ <b>It is one of the coldest cities in Korea.</b> 그곳은 한국에서 가장 추운 도시 중 하나이다.<br>✕ It is one of the coldest city in Korea.</p><p>주어로 쓰면 one에 맞춰 단수 동사를 써요.<br><b>One of the coldest cities is near the sea.</b> 가장 추운 도시 중 하나가 바다 근처에 있다.</p><p>· 최상급: old → oldest, big → biggest, busy → busiest, serious → most serious, good → best<br>· the 자리에 my, our 등을 쓰기도 해요 &nbsp; <b>one of my best friends</b></p><p>구별하기: <b>some of the + 복수 명사</b>(~ 중 몇몇)는 복수로 봐요.<br><b>Some of the stores are closed.</b> 가게 중 몇 군데는 문을 닫았다.</p></div>`;
/* 음원: 단어 w00~, 대화 d0-0~, 본문 s00~ (차례대로) */
const AUDIO={};const no=i=>String(i).padStart(2,'0');
ALL.forEach((w,i)=>AUDIO[w.en]='w'+no(i));D.forEach((d,i)=>d.l.forEach((x,k)=>AUDIO[x[1]]=`d${i}-${k}`));S.forEach((x,i)=>AUDIO[x[0]]='s'+no(i));
return { W, D, S, Qs, PICK, BLANK, HBLANK, FIX, GRAM, SYN, LV, total, groups, AUDIO, audioBase: 'naesin-audio/h1-chun3/' };
} });
