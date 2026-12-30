/* 심쿵에듀 내신대비 단원 자료: 능률(오선영) 고1 공통영어1 3과
   우리 워크북 「고1 능률(오선영) 3과」의 단어와, 같은 주제·문법으로 새로 쓴 지문(The Stream Under the Parking Lot)·대화문·문제예요. 교과서 원문은 넣지 않아요.
   화면은 naesin-study.js 가 그려요. */
'use strict';
window.NS_PACKS = window.NS_PACKS || [];
NS_PACKS.push({ id: 'neung-h1-3', book: '능률(오선영)', grade: '고1', lesson: '3과', title: '동의 구하기·이유 말하기 · 자연과 우리', passage: 'The Stream Under the Parking Lot · 주차장 아래의 시냇물',
  book_parts: { 어휘: [2, 3, 4, 5], 대화문: [6, 7, 8, 9], 문법: [10, 11], 본문: [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29] }, make(E) {
const { shuf, mc, ox, ty, or, wr, vList, memo, pairs, quiz, talk, read, blank, gram, pick, fix } = E;
const W = [
['본문 어휘 ①',2,`appreciate|고마워하다|appreciation 감사
oxygen|산소|get enough oxygen 충분한 산소를 얻다
produce|만들어 내다, 생산하다|production 생산
notice|알아차리다|notice that ~라는 것을 알아차리다
nest|둥지|make a nest 둥지를 틀다
branch|나뭇가지|= part of a tree
urban|도시의|↔ rural 시골의
strategy|전략|an urban forest strategy 도시숲 전략
response|대응, 반응|a response to ~에 대한 대응
drought|가뭄|↔ flood 홍수
last|계속되다|last for two years 2년 동안 계속되다
decline|나빠지다, 줄어들다|declining health 나빠지는 건강
shade|그늘|provide shade 그늘을 만들어 주다
loss|줄어듦, 상실|lose 잃다
threat|위협|threaten 위협하다
raise|(기온·가격 등을) 올리다|raise는 목적어가 있고, rise는 없다
temperature|기온, 온도|high temperatures 높은 기온
resident|주민, 거주자|reside 거주하다
the risk of|~의 위험|increase the risk of ~의 위험을 높이다
lead to|~로 이어지다, ~한 결과를 낳다|= result in
speed up|~의 속도를 높이다|↔ slow down
consumption|소비|consume 소비하다
emission|배출(물)|greenhouse gas emissions 온실가스 배출`],
['본문 어휘 ②',3,`announce|발표하다|announcement 발표
ambitious|야심 찬|ambition 야망
interactive|대화형의|interact 상호작용하다
location|위치|locate 위치를 알아내다
indicate|(정보·위치를) 나타내다, 가리키다|= show
species|(생물의) 종|단수와 복수의 모양이 같다
specific|특정한|↔ general 일반적인
council|(시·군의) 의회|council workers 의회 직원
damage|손상시키다; 손상|be damaged 손상되다
unexpected|예상 밖의|expect 예상하다
express|(생각·감정을) 표현하다|expression 표현
phenomenon|현상|복수형 phenomena
spread|퍼지다|spread – spread – spread
all the way from|멀리 ~에서|all the way 쭉, 내내
popularity|인기|popular 인기 있는
remind|일깨우다, 생각나게 하다|remind A that ~ A에게 ~라는 것을 일깨우다
sustainable|지속 가능한|sustain 지속하다
collective|집단의, 공동의|collect 모으다
generation|세대|future generations 미래 세대
measure|재다, 측정하다|measurement 측정
remain|계속 ~이다|remain + 형용사 / 명사 / 전치사구
be predicted to|~할 것으로 예상되다|predict 예측하다
interact with|~와 교감하다, 상호작용하다|interaction 상호작용`],
['대화문 표현','6~9',`insect|곤충|곤충 한 마리는 an insect
crop|농작물|grow crops 농작물을 기르다
effective|효과적인|effect 효과
release|내보내다, 배출하다|be released 배출되다
waste|쓰레기; 낭비하다|household waste 가정 쓰레기
contribute to|~에 기여하다, 힘을 보태다|contribution 기여
participate in|~에 참여하다|= take part in
pollution|오염|light pollution 빛 공해
suffer from|~로 고통받다|suffer from floods 홍수로 고통받다
due to|~ 때문에|= because of / 뒤에 명사(구)
melt|녹다|↔ freeze 얼다
coast|해안|near the coast 해안 가까이에
affect|~에 영향을 미치다|= influence
deal with|~에 대처하다, 해결하다|deal – dealt – dealt
destroy|파괴하다|be destroyed 파괴되다
effort|노력|make an effort 노력하다
dense|빽빽한|a dense forest 빽빽한 숲
wildlife|야생 동물|셀 수 없는 명사`]
].map(([t,p,s])=>({t,p,w:s.split('\n').map(l=>{const [en,ko,n]=l.split('|');return {en,ko,n};})}));
const ALL = W.flatMap(g=>g.w);

const D = [
{t:'소라의 제안',f:'동의 구하기 · 이유 설명하기',l:[
 ['Sora','This bin is already full. I think we waste too much food at lunch. Don’t you agree?','이 통은 벌써 가득 찼네. 우리는 점심에 음식을 너무 많이 낭비하는 것 같아. 그렇게 생각하지 않니?'],
 ['Ethan','Yes, I do. But does a little leftover food really matter?','응, 그렇게 생각해. 그런데 음식이 조금 남는 게 정말 문제가 될까?'],
 ['Sora','It does. This is because food waste releases harmful gases when it breaks down.','문제가 돼. 음식 쓰레기가 썩을 때 해로운 가스를 내보내기 때문이야.'],
 ['Ethan','Really? I had no idea. How can we deal with this problem?','정말? 전혀 몰랐어. 우리는 이 문제를 어떻게 해결할 수 있을까?'],
 ['Sora','How about having a “clean plate day” every Wednesday? Small efforts can make a big difference.','수요일마다 ‘잔반 없는 날’을 하는 게 어때? 작은 노력이 큰 차이를 만들 수 있어.'],
 ['Ethan','That sounds effective. Can other classes participate in it, too?','효과적일 것 같아. 다른 반도 참여할 수 있어?'],
 ['Sora','Of course! Let’s make a poster and put it up in front of the cafeteria.','물론이지! 포스터를 만들어서 급식실 앞에 붙이자.'],
 ['Ethan','Great. I’ll draw the pictures, and you can write the message.','좋아. 그림은 내가 그릴 테니까 너는 문구를 써 줘.']]},
{t:'반딧불이가 사는 곳',f:'동의 구하기 · 이유 설명하기',l:[
 ['Grace','The stars look so bright out here in the countryside. Don’t you think so?','여기 시골에서는 별이 정말 밝아 보여. 그렇게 생각하지 않니?'],
 ['Minjun','They really do. Oh, look! Fireflies are flying near that dense forest.','정말 그래. 어, 저기 봐! 저 빽빽한 숲 근처에 반딧불이가 날고 있어.'],
 ['Grace','Wow! These insects are hard to find in cities. Do you know why?','와! 이 곤충들은 도시에서 찾기 어려워. 왜 그런지 알아?'],
 ['Minjun','This is because city lights are too bright. Fireflies use their own light to find each other.','도시의 불빛이 너무 밝기 때문이야. 반딧불이는 서로를 찾으려고 자기 빛을 쓰거든.'],
 ['Grace','I see. So they suffer from light pollution.','그렇구나. 그래서 반딧불이가 빛 공해로 고통받는 거네.'],
 ['Minjun','Right. It affects other wildlife, too. For example, baby sea turtles can get lost on the coast.','맞아. 그것은 다른 야생 동물에게도 영향을 미쳐. 예를 들면 새끼 바다거북이 해안에서 길을 잃을 수 있어.'],
 ['Grace','That’s sad. What can we do to help them?','안타깝다. 우리가 그 동물들을 도우려면 무엇을 할 수 있을까?'],
 ['Minjun','We can turn off the lights we don’t need. It’s simple, but it really works.','우리는 필요 없는 불을 끌 수 있어. 간단하지만 정말 효과가 있어.']]}];

const S = [
['Every morning, Dain crossed a wide parking lot, which was the hottest place in her town.','매일 아침 다인이는 넓은 주차장을 가로질러 갔는데, 그곳은 마을에서 가장 더운 곳이었다.',', which ~: 앞의 a wide parking lot을 덧붙여 설명하는 관계대명사. 콤마 뒤에는 that을 쓰지 않는다'],
['One day after heavy rain, she noticed that water was running somewhere under her feet.','비가 많이 온 뒤 어느 날, 그녀는 발밑 어딘가에서 물이 흐르고 있다는 것을 알아차렸다.','notice + that절 ~라는 것을 알아차리다. that 뒤에 완전한 문장이 온다',2],
['Curious about the sound, she went to the library and found an old map of the area.','그 소리가 궁금해서, 그녀는 도서관에 가서 그 지역의 옛 지도를 찾아냈다.','Curious 앞에 Being이 생략된 모양. 형용사로 시작해 주어 she의 상태를 말한다'],
['From the map, it was clear that a stream had once flowed through the middle of the town.','지도를 보니, 한때 시냇물이 마을 한가운데로 흘렀다는 것이 분명했다.','it은 가주어, that절이 진짜 주어 / had flowed 과거완료 (더 먼저 있었던 일)',2],
['The owner of an old shop told her that children had often swum there on hot days.','오래된 가게의 주인은 더운 날이면 아이들이 그곳에서 자주 헤엄쳤다고 그녀에게 말해 주었다.','tell + 사람 + that절 ~에게 …라고 말하다 / swim – swam – swum',2],
['“Without that stream, our summers would have been unbearable,” he said with a gentle smile.','“그 시냇물이 없었다면 우리의 여름은 견딜 수 없었을 거야.”라고 그가 온화하게 웃으며 말했다.','Without ~, 주어 + would have + p.p. (과거의 반대) / = If it had not been for that stream',1],
['Sadly, the stream had been covered with concrete to make more space for cars.','안타깝게도, 차를 위한 공간을 더 만들려고 시냇물은 콘크리트로 덮여 있었다.','had been covered: 과거완료 수동태 / to make ~하기 위해 (목적)'],
['When Dain’s science club measured the temperature, the parking lot was eight degrees hotter than the park with a pond.','다인이의 과학 동아리가 온도를 쟀을 때, 주차장은 연못이 있는 공원보다 8도 더 더웠다.','차이를 나타내는 말(eight degrees) + 비교급 + than ~보다 …만큼 더'],
['The fact that water and trees could make such a big difference gave them an idea.','물과 나무가 그렇게 큰 차이를 만들 수 있다는 사실은 그들에게 아이디어를 주었다.','The fact와 that절은 동격 (~라는 사실) / 주어는 The fact, 동사는 gave / such a + 형용사 + 명사',2],
['They wrote a report and asked the town council to uncover the buried stream.','그들은 보고서를 써서 마을 의회에 묻혀 있는 시냇물을 다시 열어 달라고 부탁했다.','ask + 목적어 + to부정사 ~에게 …해 달라고 부탁하다 / buried 묻힌 (과거분사)'],
['At first, many residents were against the plan because they were worried about losing parking spaces.','처음에는 많은 주민이 주차 자리를 잃는 것을 걱정해서 그 계획에 반대했다.','be against ~에 반대하다 / because + 주어 + 동사 / about 뒤에는 동명사 losing'],
['Instead of arguing, the students invited them to walk along the old path of the stream together.','말다툼하는 대신, 학생들은 시냇물이 흐르던 옛길을 함께 걷자고 그들을 초대했다.','instead of + 동명사 ~하는 대신 / invite + 목적어 + to부정사'],
['During the walk, people began to share their childhood memories, and the mood slowly changed.','걷는 동안 사람들은 어린 시절의 추억을 나누기 시작했고, 분위기는 천천히 바뀌었다.','during + 명사 ~ 동안 / begin + to부정사, 동명사 둘 다 가능'],
['Without those stories, the plan would have remained just a dream on paper.','그 이야기들이 없었다면, 그 계획은 그저 종이 위의 꿈으로 남았을 것이다.','Without ~, 주어 + would have + p.p. (과거의 반대). 실제로는 꿈으로 남지 않았다',1],
['Two years later, the council opened part of the stream, and unexpected guests such as dragonflies and ducks soon arrived.','2년 뒤 의회는 시냇물의 일부를 열었고, 잠자리와 오리 같은 뜻밖의 손님들이 곧 찾아왔다.','such as ~와 같은 / unexpected 예상 밖의'],
['Without this narrow stream, they would have no home in the town center.','이 좁은 시냇물이 없다면, 그들은 마을 중심에 보금자리가 없을 것이다.','Without ~, 주어 + would + 동사원형 (지금의 반대). 여기서 have는 ‘가지다’라는 뜻의 동사원형',1],
['“Without its cool breeze, our walk home would be much harder,” Dain’s friends often say in summer.','“시냇물의 시원한 바람이 없다면 집까지 걸어가는 길이 훨씬 더 힘들 거야.”라고 다인이의 친구들은 여름에 자주 말한다.','Without ~, 주어 + would + 동사원형 (지금의 반대) / much + 비교급 훨씬 더',1],
['The sound of the water reminds everyone that nature never left the town; it was only waiting for someone to listen.','물소리는 자연이 마을을 떠난 적이 없으며, 그저 누군가 귀 기울여 주기를 기다리고 있었을 뿐이라는 것을 모두에게 일깨워 준다.','remind + 사람 + that절 ~에게 …라는 것을 일깨우다 / wait for + 사람 + to부정사',2]];

const word=en=>ALL.find(w=>w.en===en);
/* 첫 글자나 글자 수 힌트에 맞는 다른 낱말도 정답으로 받아요 */
const SAME={notice:['detect'],branch:['bough'],response:['reaction'],decline:['decrease','diminish','dwindle','deteriorate','drop'],shade:['shadow'],threat:['menace'],raise:['boost'],resident:['occupant'],emission:['emissions'],location:['position'],unexpected:['unforeseen','unpredicted','unanticipated','surprising'],collective:['communal','common','collaborative'],'be predicted to':['be projected to'],crop:['crops'],'participate in':['partake in'],melt:['thaw'],coast:['coastline','shore'],affect:['impact'],'deal with':['cope with'],destroy:['demolish','devastate'],effort:['endeavor','endeavour'],dense:['thick']};
const more=(q,w)=>({...q,a:[].concat(q.a,SAME[w.en]||[])}), wk=w=>more(wr(w.ko,w.en),w);
/* 말 조각을 이어 인정하는 답을 모두 만들어요 */
const all=(...p)=>p.reduce((r,b)=>r.flatMap(x=>b.map(y=>(x+' '+y).trim())),['']);
/* Without ~은 문장 앞에도 뒤에도 올 수 있어요 */
const wo=(w,...m)=>m.flatMap(x=>[`${w}, ${x}.`,`${x} ${w}.`]);
const Qs = {
 write:()=>'appreciate|notice|urban|strategy|drought|threat|resident|lead to|consumption|emission|ambitious|location|specific|unexpected|phenomenon|sustainable|generation|be predicted to|effective|contribute to|deal with'.split('|').map(e=>wk(word(e))),
 fill:()=>{const g=(L,box)=>L.map(([q,a])=>mc(q,a,shuf(box.filter(b=>b!==a)).slice(0,3),'','빈칸에 알맞은 낱말은?'));
  return g([['She could not hide her surprise at the ____ visit from her old friend.','unexpected'],['The opposite of rural life is ____ life.','urban'],['The ____ young man wants to build the tallest tower in the world.','ambitious'],['Solar power is ____ because we can keep using it without harming the earth.','sustainable'],['The science museum has ____ screens that answer when visitors touch them.','interactive']],['unexpected','urban','ambitious','sustainable','interactive'])
  .concat(g([['It has not rained for months, and the ____ is killing the plants.','drought'],['Let’s sit in the ____ of that big tree. It’s too hot in the sun.','shade'],['The app uses GPS to show the exact ____ of your lost phone.','location'],['The singer’s ____ grew quickly after the TV show, and all her concerts sold out.','popularity'],['We should leave a clean planet to the next ____.','generation'],['Plastic bags are a serious ____ to sea animals that eat them by mistake.','threat']],['drought','shade','location','popularity','generation','threat']),
  g([['to make news or a decision known to many people','announce'],['to use a tool to learn how long, heavy, or hot something is','measure'],['to help someone remember something they should not forget','remind'],['to feel thankful for what someone has done','appreciate'],['to slowly get worse or become less','decline'],['to change from ice into water','melt'],['to break something so badly that it cannot be used again','destroy'],['to reach more and more places or people','spread']],['announce','measure','remind','appreciate','decline','melt','destroy','spread']).map(q=>({...q,sub:'영어 풀이에 맞는 낱말은?'})));},
 vtest:()=>{const L=shuf(ALL).slice(0,20);return L.map((w,i)=>i%2?wk(w):mc(w.en,w.ko,shuf(ALL.filter(x=>x.ko!==w.ko)).slice(0,3).map(x=>x.ko),w.n,'알맞은 뜻은?'));},
 dexp:()=>[
  mc('내 생각을 말한 뒤, 상대도 그렇게 생각하는지 물을 때','Don’t you agree?',['What do you mean?','Are you all right?','Can I join you?'],'Don’t you agree? 그렇게 생각하지 않니?','알맞은 말은?'),
  mc('앞에서 말한 일의 까닭이 밝은 불빛이라고 설명할 때','This is because the lights are too bright.',['This is why the lights are too bright.','This is how the lights are too bright.','This is where the lights are too bright.'],'This is because + 주어 + 동사 이는 ~하기 때문이다. why 뒤에는 까닭이 아니라 결과가 와요.','알맞은 말은?'),
  mc('Don’t you agree? 와 뜻이 가장 가까운 것은?','Don’t you think so?',['Do you know why?','What are you thinking about?','Why don’t you try it?'],'둘 다 상대의 동의를 구하는 말이에요.','바꿔 쓸 수 있는 말은?'),
  mc('It’s because he was tired. 와 뜻이 가장 가까운 것은?','The reason is that he was tired.',['The result is that he was tired.','That’s why he was tired.','The question is whether he was tired.'],'The reason is that ~ 까닭은 ~라는 것이다','바꿔 쓸 수 있는 말은?')],
 dfill:()=>[
  ty('I think we waste too much food at lunch. Don’t you ____?',['agree','think so'],'Don’t you agree? 그렇게 생각하지 않니?','우리는 점심에 음식을 너무 많이 낭비하는 것 같아. 그렇게 생각하지 않니?','a _'),
  ty('It does. This is ____ food waste releases harmful gases when it breaks down.','because','This is because + 주어 + 동사 이는 ~하기 때문이다','문제가 돼. 음식 쓰레기가 썩을 때 해로운 가스를 내보내기 때문이야.','b _'),
  ty('How can we ____ with this problem?',['deal','cope'],'deal with ~에 대처하다, 해결하다','우리는 이 문제를 어떻게 해결할 수 있을까?','d _'),
  ty('Small ____ can make a big difference.',['efforts','endeavors','endeavours'],'effort 노력','작은 노력이 큰 차이를 만들 수 있어.','e _'),
  ty('That sounds ____.','effective','effective 효과적인','효과적일 것 같아.','e _'),
  ty('These ____ are hard to find in cities.',['insects','bugs'],'insect 곤충','이 곤충들은 도시에서 찾기 어려워.','i _'),
  ty('So they ____ from light pollution.','suffer','suffer from ~로 고통받다','그래서 반딧불이가 빛 공해로 고통받는 거네.','s _'),
  ty('It ____ other wildlife, too.',['affects','influences','impacts'],'affect ~에 영향을 미치다. It이 주어라서 -s를 붙여요.','그것은 다른 야생 동물에게도 영향을 미쳐.','a _')],
 dorder:()=>D.map(d=>({k:'or',col:1,q:d.t,sub:'대화가 자연스럽게 이어지도록 순서대로 눌러요',a:d.l.map(x=>x[0]+': '+x[1]).join('\n'),t:d.l.map(x=>x[0]+': '+x[1]),n:''})),
 dtest:()=>[
  mc('A: This song makes me want to dance. Don’t you agree?\nB: ____','Absolutely! I can’t sit still.',['Yes, I bought it yesterday.','No, it starts at seven.','Sure, you can borrow it.'],'동의를 구하는 말에 그렇다고 맞장구쳐요.','알맞은 대답은?'),
  mc('A: Why do you always take the stairs?\nB: ____','It’s because I want to save electricity.',['It’s between the first and second floors.','That’s why the elevator is broken.','You can take them one at a time.'],'까닭을 묻는 말이에요.','알맞은 대답은?'),
  mc('A: I think school should start later. Don’t you agree?\nB: ____ We need more sleep.','I couldn’t agree more.',['I don’t think so.','I’m sorry to hear that.','I have no idea.'],'I couldn’t agree more. 전적으로 동의해. 뒤에 찬성하는 까닭이 이어져요.','알맞은 말은?'),
  mc('A: Many trees by the road are dying. ____ there has been no rain for two months.\nB: That’s terrible.','This is because',['This is why','This is how','This is where'],'비가 오지 않은 것이 나무가 죽어 가는 까닭이에요.','알맞은 말은?'),
  mc('소라가 문제라고 생각한 것은?','점심때 버려지는 음식',['복도에 떨어진 휴지','고장 난 교실 문','너무 짧은 점심시간'],'we waste too much food at lunch','대화 「소라의 제안」'),
  mc('두 사람이 포스터를 붙이려는 곳은?','급식실 앞',['교문 앞','교실 뒤','체육관 앞'],'in front of the cafeteria','대화 「소라의 제안」'),
  mc('도시에서 반딧불이를 보기 어려운 까닭은?','불빛이 너무 밝아서',['차 소리가 시끄러워서','공기가 너무 차가워서','먹이가 너무 많아서'],'city lights are too bright','대화 「반딧불이가 사는 곳」'),
  mc('반딧불이가 자기 빛을 쓰는 까닭은?','서로를 찾으려고',['몸을 따뜻하게 하려고','사람을 쫓아내려고','꽃을 피우려고'],'use their own light to find each other','대화 「반딧불이가 사는 곳」'),
  mc('두 대화가 함께 다루는 것은?','환경을 위해 우리가 할 수 있는 일',['환경 단체에 가입하는 방법','도시와 시골의 음식 차이','포스터를 잘 그리는 방법'],'두 대화 모두 문제의 까닭을 알아보고 할 일을 찾아요.','두 대화를 떠올려 보세요'),
  mc('The reason is ____ fish need clean water.','that',['what','of','to'],'The reason is that + 주어 + 동사','알맞은 말은?')],
 flow:()=>[
  mc('비가 많이 온 뒤, 다인이는 주차장에서 무엇을 알아차렸나요?','발밑에서 물이 흐르고 있다는 것',['주차장이 물에 잠겼다는 것','가게가 문을 닫았다는 것','지도가 없어졌다는 것'],'she noticed that water was running somewhere under her feet','글의 흐름 ①'),
  mc('시냇물은 왜 콘크리트로 덮였나요?','차를 위한 공간을 늘리려고',['홍수를 막으려고','놀이터를 만들려고','물이 더러워져서'],'to make more space for cars','글의 흐름 ②'),
  mc('계획에 대한 주민들의 태도는 어떻게 바뀌었나요?','걱정하며 반대함 → 마음을 엶',['기대하며 찬성함 → 실망함','관심이 없음 → 화를 냄','크게 기뻐함 → 후회함'],'were against the plan → the mood slowly changed','글의 흐름 ③'),
  mc('이 글의 주제로 가장 알맞은 것은?','묻혀 있던 시냇물을 되살린 사람들의 노력',['주차장을 넓히는 좋은 방법','오리를 기를 때 주의할 점','옛 지도를 보관하는 방법'],'처음부터 끝까지 시냇물을 찾고 다시 여는 이야기예요.','글 전체 보기'),
  mc('이 글의 교훈과 가장 가까운 말은?','관심을 갖고 함께하면 자연을 되찾을 수 있다',['오래된 것은 빨리 새것으로 바꿔야 한다','의견이 다르면 혼자 하는 것이 낫다','편리함이 자연보다 먼저다'],'학생들이 관심을 갖고 주민들과 함께해 시냇물을 되찾았어요.','글 전체 보기'),
  ty('Dain found an old ____ that showed a hidden stream.','map','found an old map of the area','한 문단으로 요약하기','m _'),
  ty('Her club learned that the parking lot was much ____ than the park.',['hotter','warmer'],'eight degrees hotter than the park','한 문단으로 요약하기','h _'),
  ty('At first, many ____ did not like the plan to uncover the stream.',['residents','people'],'resident 주민','한 문단으로 요약하기','r _'),
  ty('After they walked and shared their ____ together, the stream finally came back.',['memories','stories'],'share their childhood memories','한 문단으로 요약하기','m _')],
 chunk:()=>[['One day after heavy rain, / she noticed / that water was running / somewhere under her feet.','비가 많이 온 뒤 어느 날/그녀는 알아차렸다/물이 흐르고 있다는 것을/발밑 어딘가에서'],['The owner of an old shop / told her / that children had often swum there / on hot days.','오래된 가게의 주인은/그녀에게 말해 주었다/아이들이 그곳에서 자주 헤엄쳤다고/더운 날에'],['When Dain’s science club measured the temperature, / the parking lot was eight degrees hotter / than the park with a pond.','다인이의 과학 동아리가 온도를 쟀을 때/주차장은 8도 더 더웠다/연못이 있는 공원보다'],['The fact / that water and trees could make such a big difference / gave them an idea.','사실은/물과 나무가 그렇게 큰 차이를 만들 수 있다는/그들에게 아이디어를 주었다'],['Without those stories, / the plan would have remained / just a dream on paper.','그 이야기들이 없었다면/그 계획은 남았을 것이다/그저 종이 위의 꿈으로'],['The sound of the water / reminds everyone / that nature never left the town; / it was only waiting / for someone to listen.','물소리는/모두에게 일깨워 준다/자연이 마을을 떠난 적이 없다는 것을/그저 기다리고 있었다는 것을/누군가 귀 기울여 주기를']].map(([q,a])=>({k:'or',q,a:a.split('/').join(' '),t:a.split('/'),n:a.split('/').join(' / '),sub:'영어 순서대로 우리말을 눌러요'})),
 check:()=>[ox('다인이가 아침마다 지나는 주차장은 마을에서 가장 시원한 곳이었다.','✕','the hottest place in her town'),ox('다인이는 도서관에서 옛 지도를 찾았다.','○','went to the library and found an old map'),ox('예전에 아이들은 더운 날 시냇물에서 자주 헤엄쳤다.','○','children had often swum there on hot days'),ox('과학 동아리가 쟀을 때 주차장과 공원의 온도는 같았다.','✕','eight degrees hotter than the park with a pond'),ox('주민들은 처음부터 모두 계획에 찬성했다.','✕','many residents were against the plan'),ox('학생들은 주민들과 함께 시냇물이 흐르던 옛길을 걸었다.','○','invited them to walk along the old path of the stream together'),ox('의회는 시냇물 전체를 한꺼번에 열었다.','✕','the council opened part of the stream'),ox('시냇물이 열린 뒤 잠자리와 오리가 찾아왔다.','○','unexpected guests ~ soon arrived'),
  mc('children had often swum there 에서 there는?','in the stream',['in the pond','at the old shop','in the parking lot'],'앞 문장의 a stream','가리키는 말 찾기'),
  mc('gave them an idea 에서 them은?','Dain’s science club',['the town council','the shop owner','water and trees'],'앞 문장의 Dain’s science club','가리키는 말 찾기'),
  mc('the students invited them to walk 에서 them은?','the residents',['the cars','the council workers','Dain’s teachers'],'앞 문장의 many residents','가리키는 말 찾기'),
  mc('they would have no home in the town center 에서 they는?','dragonflies and ducks',['the students','the shop owners','parking spaces'],'앞 문장의 뜻밖의 손님들','가리키는 말 찾기'),
  mc('Without its cool breeze 에서 its는?','the stream’s',['the park’s','the parking lot’s','the school’s'],'앞 문장의 this narrow stream','가리키는 말 찾기')],
 pwrite:()=>[
  ty('Where did Dain find an old map of the area?',(()=>{const at=['at the library.','in the library.','at a library.','in a library.'];return ['She found it at the library.',...all(['','Curious about the sound,'],['she','Dain'],['went to the library and found'],['it.','the map.','an old map.','the old map.','an old map of the area.']),...all(['She','Dain'],['found it','found the map','found an old map','found the old map','found an old map of the area','found the old map of the area','found the map of the area'],at),...at.map(x=>x[0].toUpperCase()+x.slice(1))];})(),'At the library.도 정답이에요.','질문에 영어로 답하세요'),
  or('낯선 사람들이 서로 돕는다는 것은 놀랍다.','It is amazing that strangers help each other.',['It','is amazing','that','strangers','help','each other'],'It은 가주어, that절이 진짜 주어예요.'),
  ty('Why were many residents against the plan at first?',['Because they were worried about losing parking spaces.',...all(['','They were against it','They were against the plan','They were against the plan at first','Many residents were against the plan','Many residents were against the plan at first','Many residents were against it','At first, they were against the plan','At first, many residents were against the plan','It was','It’s','It is'],['because they'],['were worried about losing parking spaces.','were worried about losing their parking spaces.','worried about losing parking spaces.','were afraid of losing parking spaces.','did not want to lose parking spaces.','didn’t want to lose parking spaces.','were worried that they would lose parking spaces.']),...all(['They','Many residents'],['were worried about losing parking spaces.','worried about losing parking spaces.','did not want to lose parking spaces.','didn’t want to lose parking spaces.'])],'because + 주어 + 동사','질문에 영어로 답하세요'),
  ty('이 지도가 없다면 우리는 길을 잃을 것이다. (without, this map, get lost)',wo('Without this map','we would get lost','we’d get lost'),'Without ~, 주어 + would + 동사원형 (지금의 반대)','우리말에 맞게 쓰세요')],
 key:()=>[[5,'would have been',[]],[13,'would have remained',['would have stayed']],[15,'would have',[]],[16,'would be',[]],[1,'noticed that',['realized that','realised that']],[3,'it was clear that',['it was obvious that']],[4,'told her that',['told Dain that']],[8,'fact that',[]]].map(([i,x,m],k)=>ty(S[i][0].replace(x,x.split(' ').map(()=>'____').join(' ')),[x,...m],k<2?'Without ~, 주어 + would have + p.p. ~이 없었다면 …했을 것이다':k<4?'Without ~, 주어 + would + 동사원형 ~이 없다면 …할 것이다':'that + 주어 + 동사 ~라는 것, ~라고',S[i][1],x.split(' ').map(y=>y[0]+' _').join('  '))),
 gwrite:()=>[
  ty('But for video calls, we could not see our friends abroad so easily. → Without으로 시작',['Without video calls, we could not see our friends abroad so easily.','Without video calls, we couldn’t see our friends abroad so easily.'],'But for = Without ~이 없다면','뜻이 같도록 바꿔 쓰세요'),
  ty('That she won the race is surprising. → It으로 시작 (that 사용)',['It is surprising that she won the race.','It’s surprising that she won the race.'],'긴 that절은 뒤로 보내고 주어 자리에 It을 써요','뜻이 같도록 바꿔 쓰세요'),
  ty('너의 도움이 없었다면 나는 실패했을 것이다. (without, help, fail)',wo('Without your help','I would have failed','I’d have failed','I would’ve failed'),'과거의 반대 → would have + p.p.','우리말에 맞게 쓰세요'),
  ty('우리는 그 소식이 사실이라고 믿는다. (believe, that, the news, true)','We believe that the news is true.','believe + that절 / news는 단수로 보고 is를 써요','우리말에 맞게 쓰세요')]
};
const CORE='oxygen,produce,notice,nest,branch,drought,shade,temperature,resident,lead to,announce,location,species,damage,unexpected,express,spread,remind,generation,measure,insect,crop,effective,waste,participate in,pollution,melt,coast,effort,deal with'.split(',');
const core=()=>ALL.filter(w=>CORE.includes(w.en));
const groups=()=>E.lv()!=='lo'?W:W.map(g=>({...g,w:g.w.filter(w=>CORE.includes(w.en))}));
const say3=(w)=>({...mc(w.en,w.ko,shuf(core().filter(x=>x.ko!==w.ko)).slice(0,2).map(x=>x.ko),w.n,'알맞은 뜻은?'),en:w.en});
const len=e=>e.replace(/[A-Za-z]/g,'_ ').trim();
const wl=w=>more(ty(w.ko,w.en,w.n,'영어로 써요','글자 수  '+len(w.en)),w);
const dl=()=>D.flatMap(d=>d.l).map(x=>[x[1],x[2]]);
const mean=(L,i,k)=>({...mc(L[i][0],L[i][1],shuf(L.filter(p=>p[1]!==L[i][1])).slice(0,2).map(p=>p[1]),'',k),en:L[i][0]});
const noh=q=>({...q,h:''});
/* 우리말 뜻만 보고 쓸 때 문장에 넣어도 맞는 말 */
const ALSO={unexpected:['unforeseen','unanticipated'],urban:'city',location:'position',threat:'menace',decline:['dwindle','decrease'],melt:'thaw',announce:'proclaim',destroy:'shatter',spread:['expand','extend']};
Object.assign(Qs,{
 lmean:()=>shuf(core()).map((w,i)=>i<15?say3(w):mc(w.ko,w.en,shuf(core().filter(x=>x.ko!==w.ko)).slice(0,2).map(x=>x.en),w.n,'알맞은 영어는?')),
 ltest:()=>shuf(core()).slice(0,15).map(say3),
 ldmean:()=>[0,2,3,4,8,9,11,13].map(i=>mean(dl(),i,'무슨 뜻일까요?')),
 ldcheck:()=>[
  mc('“I think we waste too much food at lunch.”\n소라가 걱정하는 것은?','점심때 음식을 너무 많이 버리는 것',['점심을 너무 빨리 먹는 것','점심시간이 너무 짧은 것'],'waste 낭비하다','대화 「소라의 제안」'),
  mc('“Food waste releases harmful gases when it breaks down.”\n음식 쓰레기가 썩으면 어떻게 되나요?','해로운 가스가 나온다',['물이 깨끗해진다','땅이 차가워진다'],'release 내보내다 / harmful 해로운','대화 「소라의 제안」'),
  mc('“Can other classes participate in it, too?”\n이든이 묻는 것은?','다른 반도 함께할 수 있는지',['다른 날에 할 수 있는지','다른 음식을 먹을 수 있는지'],'participate in ~에 참여하다','대화 「소라의 제안」'),
  mc('“These insects are hard to find in cities.”\n반딧불이에 대한 설명으로 맞는 것은?','도시에서는 찾기 어렵다',['도시에서 쉽게 볼 수 있다','도시에서만 산다'],'hard to find 찾기 어려운','대화 「반딧불이가 사는 곳」'),
  mc('“Fireflies use their own light to find each other.”\n반딧불이는 왜 빛을 내나요?','서로를 찾으려고',['몸을 따뜻하게 하려고','별을 따라 하려고'],'each other 서로','대화 「반딧불이가 사는 곳」'),
  mc('“We can turn off the lights we don’t need.”\n민준이가 하자고 한 일은?','필요 없는 불 끄기',['밝은 불로 바꾸기','밤에 숲에 가기'],'turn off 끄다','대화 「반딧불이가 사는 곳」')],
 /* 뒤 네 문제의 답이 비치는 대사는 보기에서 빼요 */
 ldtest:()=>{const L=dl(),ok=[0,1,2,3,5,6,8,10,11,12,14,15];return [5,6,12,15].map(i=>mean([L[i],...ok.filter(k=>k!==i).map(k=>L[k])],0,'무슨 뜻일까요?')).concat([
  mc('‘잔반 없는 날’은 언제 하자고 했나요?','수요일마다',['월요일마다','금요일마다'],'every Wednesday','내용 알기'),
  mc('포스터에 그림을 그리겠다고 한 사람은?','이든',['소라','민준'],'I’ll draw the pictures','누구일까요?'),
  mc('반딧불이를 먼저 본 사람은?','민준',['그레이스','이든'],'Oh, look! Fireflies are flying near that dense forest.','누구일까요?'),
  mc('해안에서 길을 잃을 수 있다고 한 동물은?','새끼 바다거북',['반딧불이','오리'],'baby sea turtles can get lost on the coast','내용 알기')]);},
 lflow:()=>[
  mc('다인이의 마을에서 가장 더운 곳은 어디였나요?','넓은 주차장',['오래된 가게','연못이 있는 공원'],'a wide parking lot, which was the hottest place','글의 흐름'),
  mc('주차장 아래에는 무엇이 숨어 있었나요?','시냇물',['오래된 기차','보물 상자'],'a stream had once flowed through the middle of the town','글의 흐름'),
  mc('과학 동아리가 잰 것은 무엇인가요?','온도',['물의 깊이','나무의 키'],'measured the temperature 온도를 쟀다','글의 흐름'),
  mc('함께 걸으면서 사람들은 무엇을 나누었나요?','어린 시절의 추억',['집에서 싸 온 음식','새로 만든 지도'],'share their childhood memories','글의 흐름'),
  mc('시냇물이 다시 열린 뒤 누가 찾아왔나요?','잠자리와 오리',['개구리와 뱀','벌과 나비'],'guests such as dragonflies and ducks','글의 흐름')],
 lsent:()=>[1,3,5,7,9,11,13,17].map(i=>mean(S,i,'무슨 뜻일까요?')),
 lcheck:()=>Qs.check().slice(0,8),
 lphr:()=>[['without water','물이 없다면',['물이 많다면','물을 마신다면'],'without ~ 없이, ~이 없다면'],['Without trees, cities would be hotter.','나무가 없다면 도시는 더 더울 것이다.',['나무가 많다면 도시는 더 더울 것이다.','도시가 없다면 나무는 더 더울 것이다.'],'Without ~, … would ~이 없다면 …할 것이다'],['Without friends, school would be boring.','친구가 없다면 학교는 지루할 것이다.',['친구가 있어서 학교는 지루하다.','학교가 없다면 친구는 지루할 것이다.'],'지금 친구가 있지만, 없는 때를 떠올려 하는 말이에요.'],['Without the map, we would have been late.','지도가 없었다면 우리는 늦었을 것이다.',['지도가 없어서 우리는 늦었다.','지도가 있어서 우리는 늦었다.'],'would have been ~했을 것이다. 실제로는 늦지 않았어요.'],['I know that she is honest.','나는 그녀가 정직하다는 것을 안다.',['그녀는 내가 정직하다는 것을 안다.','나는 그 정직한 사람을 모른다.'],'that + 누가 + 어떠하다: ~라는 것'],['She noticed that it was raining.','그녀는 비가 오고 있다는 것을 알아차렸다.',['그녀는 비가 오기를 바랐다.','그녀는 비가 그쳤다는 것을 알아차렸다.'],'noticed that ~라는 것을 알아차렸다'],['It is true that water is important.','물이 중요하다는 것은 사실이다.',['물이 중요하다는 것은 사실이 아니다.','그것은 중요한 물이다.'],'It은 뜻이 없고, that 뒤가 진짜 주어예요.'],['the fact that a stream was there','시냇물이 그곳에 있었다는 사실',['그곳에 있었던 시냇물','시냇물이 그곳에 없었다는 사실'],'the fact that ~라는 사실']].map(([q,a,w,n])=>mc(q,a,w,n,'무슨 뜻일까요?')),
 lorder:()=>[['나는 네가 옳다고 생각한다.',['I','think','that','you','are right'],'think that ~라고 생각하다'],['물이 없다면 우리는 살 수 없을 것이다.',['Without water,','we','could not','live'],'Without ~이 문장 맨 앞에 와요.'],['그가 돌아온 것은 놀랍다.',['It','is surprising','that','he','came back'],'It으로 시작하고, that 뒤에 진짜 하고 싶은 말을 써요.'],['음악이 없다면 세상은 조용할 것이다.',['Without music,','the world','would be','quiet'],'Without ~이 문장 맨 앞에 와요.'],['나는 그 가게가 닫혔다는 것을 알았다.',['I','knew','that','the shop','was closed'],'knew that ~라는 것을 알았다'],['너의 조언이 없었다면 나는 포기했을 것이다.',['Without your advice,','I','would have','given up'],'would have given up 포기했을 것이다']].map(([q,t,n])=>or(q,t.join(' '),t,n)),
 lright:()=>[
  mc('공기가 없다면 우리는 숨 쉴 수 없을 것이다.\n____ air, we could not breathe.','Without',['With'],'without ~이 없다면 / with ~과 함께, ~이 있으면','알맞은 말은?'),
  mc('(지금) 휴대전화가 없다면 나는 책을 더 읽을 것이다.\nWithout my phone, I ____ more books.','would read',['would have read'],'지금의 반대를 말하니까 would 뒤에 동사의 원래 모양을 써요.','알맞은 말은?'),
  mc('(어제) 우산이 없었다면 우리는 젖었을 것이다.\nWithout the umbrella, we ____ wet.','would have gotten',['would get'],'지난 일의 반대를 말하니까 would have + p.p.를 써요.','알맞은 말은?'),
  mc('나는 그녀가 바쁘다는 것을 안다.\nI know ____ she is busy.','that',['what'],'‘~라는 것’은 that이에요. 뒤에 빠진 것이 없는 문장이 와요.','알맞은 말은?'),
  mc('그 이야기가 사실이라는 것은 분명하다.\n____ is clear that the story is true.','It',['This'],'뒤에 있는 that절을 대신해 앞에 서는 말은 It이에요.','알맞은 말은?'),
  mc('우리가 이겼다는 소식은 나를 기쁘게 했다.\nThe news ____ we won made me happy.','that',['which'],'‘~라는 소식’은 the news that이에요.','알맞은 말은?')],
 hform:()=>[['announce 발표하다 → 발표 (명사)','announcement'],['consumption 소비 → 소비하다 (동사)','consume'],['appreciate 고마워하다 → 감사 (명사)','appreciation'],['ambitious 야심 찬 → 야망 (명사)','ambition'],['threat 위협 → 위협하다 (동사)','threaten'],['popularity 인기 → 인기 있는 (형용사)','popular']].map(([q,a])=>ty(q,a,'','형태를 바꿔 써요')),
 hword:()=>shuf(ALL).slice(0,40).map(wl),
 htest:()=>shuf(ALL).slice(0,30).map(wl),
 hfill:()=>Qs.fill().map((q,i)=>{const w=word(q.a),a=[q.a].concat(ALSO[q.a]||[]);return i<11?ty(q.q,a,w.n,'우리말 뜻: '+w.ko):ty(q.q,a,w.ko,'영어 풀이에 맞는 낱말을 써요','글자 수  '+len(q.a));}),
 hdfill:()=>Qs.dfill().map(noh),
 hdwrite:()=>[['우리는 점심에 음식을 너무 많이 낭비해. (waste, too much, at lunch)',['We waste too much food at lunch.','At lunch, we waste too much food.']],['이는 도시의 불빛이 너무 밝기 때문이야. (because, city lights, bright)',all(['This is','It is','It’s','That is','That’s'],['because'],['city lights','the city lights'],['are too bright.'])],['우리는 이 문제를 어떻게 해결할 수 있을까? (how, deal with)',['How can we deal with this problem?','How could we deal with this problem?','How are we able to deal with this problem?']],['다른 반도 참여할 수 있어? (other classes, participate)',[...all(['Can other classes','Could other classes','Can the other classes'],['participate','participate in it','participate in this'],['?','too?','as well?']),...all(['Can other classes also participate'],['?','in it?'])]],['이 곤충들은 도시에서 찾기 어려워. (insects, hard, find)',[...all(['These insects are hard to find'],['in cities.','in the city.','in a city.']),...all(['It is hard','It’s hard'],['to find these insects'],['in cities.','in the city.','in a city.']),...all(['Finding these insects'],['in cities','in the city','in a city'],['is hard.'])]],['우리는 필요 없는 불을 끌 수 있어. (turn off, the lights, need)',[...all(['We can turn off the lights'],['we','that we','which we'],['don’t need.']),...all(['We can turn the lights off'],['that we','which we'],['don’t need.']),...all(['We can turn off the lights'],['that','which'],['are not needed.','aren’t needed.'])]]].map(([q,a])=>ty(q,a,'','괄호 안의 말을 쓰되 필요하면 형태를 바꿔요')),
 hpwrite:()=>Qs.pwrite().concat([
  ty('For many years, the town had forgotten its stream. ____ the walk and the stories they shared, the students’ plan would have ____. (fail, without)','Without failed','Without + 명사 / would have + p.p. failed','요약문 빈칸 두 개에 들어갈 말을 차례로 쓰세요 (괄호 안의 말을 알맞은 형태로, 두 낱말)'),
  ty('What does the sound of the water remind everyone of?',(()=>{const n=all(['nature'],['never left','had never left','has never left','did not leave','didn’t leave'],['the town','their town']),c=n.flatMap(x=>[x,x+'; it was only waiting for someone to listen',x+' and it was only waiting for someone to listen',x+' it was only waiting for someone to listen',x+' and that it was only waiting for someone to listen',x+' and was only waiting for someone to listen']);return ['It reminds everyone that nature never left the town.',...all(['It reminds everyone','It reminds them','It reminds people','It reminds us','The sound reminds everyone','The sound of the water reminds everyone'],['that',''],c),...all(['It reminds everyone of the fact that'],c),...c.map(x=>'That '+x),...c];})(),'remind + 사람 + that절','질문에 영어로 답하세요'),
  ty('그 오래된 지도가 없었다면 그들은 시냇물을 찾지 못했을 것이다. (without, old map, they, find, stream)',[...wo('Without the old map','they would not have found the stream','they could not have found the stream'),...wo('Without that old map','they would not have found the stream','they could not have found the stream')],'과거의 반대 → would(could) not have + p.p.','줄임말 없이 열한 낱말로 쓰세요 (필요하면 형태를 바꿔요)'),
  ty('Without the students, the council would not has known what people wanted to see the stream again.',(()=>{const s='Without the students, ',m=['would not have known','wouldn’t have known','would not know','wouldn’t know'].flatMap(v=>['that ',''].map(t=>`the council ${v} ${t}people wanted to see the stream again`));return m.map(x=>s+x+'.');})(),'would not has known → would not have known, 뒤에 완전한 문장이 오므로 what → that','틀린 곳 두 군데를 고쳐 문장 전체를 다시 쓰세요')]),
 hkey:()=>Qs.key().map(noh),
 hgram:()=>[
  mc('어법상 틀린 문장은?','Without your call, I would miss the first train yesterday.',['It is strange that the shop is closed today.','But for this bridge, we would have to take a boat.','She told me that she would be late.'],'어제 이미 지난 일의 반대이므로 would miss → would have missed','심화'),
  mc('If it ____ for the heater last night, we ____ very cold.','had not been – would have been',['were not – would be','has not been – will be','had not been – will have been'],'지난밤 일의 반대이므로 If it had not been for ~, 주어 + would have + p.p.','빈칸에 차례로 알맞은 것은?'),
  mc('that의 쓰임이 나머지와 다른 것은?','This is the book that I bought yesterday.',['I know that you are right.','It is true that he moved away.','The problem is that we have no time.'],'the book을 꾸미는 관계대명사예요. 뒤에 bought의 목적어가 빠져 있어요. 나머지는 완전한 문장을 이끄는 접속사예요.','심화'),
  mc('I believe ____ he said, and I also believe ____ he will come back.','what – that',['that – what','what – what','that – that'],'said의 목적어가 없으니 what, 뒤에 완전한 문장이 오니 that','빈칸에 차례로 알맞은 것은?'),
  mc('ⓐ If it were not for smartphones, we would read more.\nⓑ Unless water, no animal could live.\nⓒ Without his warning, we would have fallen into the hole.\nⓓ The fact which she passed the test surprised us.','2개',['1개','3개','4개'],'맞는 문장은 ⓐ, ⓒ. ⓑ Unless → Without (뒤에 명사만 있음), ⓓ which → that (The fact와 동격)','어법상 맞는 문장은 모두 몇 개일까요?'),
  mc('that을 생략할 수 있는 문장은?','I hope that you like this gift.',['That he is alive is a miracle.','The rumor that he had quit was false.','The bag that was on the desk is mine.'],'동사 뒤 목적어 자리의 that은 생략할 수 있어요. 문장 맨 앞의 that, 동격의 that, 주어 역할을 하는 관계대명사 that은 보통 생략하지 않아요.','심화')],
 hgwrite:()=>Qs.gwrite().concat([
  ty('Without this river, many fish would die. → If it were로 시작',['If it were not for this river, many fish would die.','If it weren’t for this river, many fish would die.'],'지금의 반대 → If it were not for','뜻이 같도록 바꿔 쓰세요'),
  ty('Without the firefighters, the fire would have spread quickly. → If it had로 시작',all(['If it had not been for the firefighters,','If it hadn’t been for the firefighters,'],['the fire would have spread quickly.','the fire would’ve spread quickly.']),'과거의 반대 → If it had not been for','뜻이 같도록 바꿔 쓰세요'),
  ty('우리가 물을 낭비한다는 사실은 심각한 문제이다. (the fact, waste, a serious problem)','The fact that we waste water is a serious problem.','The fact와 that절은 동격 / 주어는 The fact이므로 is','that을 써서 열 낱말로 쓰세요'),
  ty('It is clear what we would been late without the taxi yesterday.',all(['It is clear','It’s clear'],['that',''],['we would have been late without the taxi yesterday.','we would’ve been late without the taxi yesterday.','we’d have been late without the taxi yesterday.']),'뒤에 완전한 문장이 오므로 what → that, 과거의 반대이므로 would been → would have been','틀린 곳 두 군데를 고쳐 문장 전체를 다시 쓰세요')])
});
const PICK=`# 땅 밑의 물소리
Every morning, Dain crossed a wide parking lot, [which*/that] was the hottest place in her town. One day after heavy rain, she noticed [what/that*] water was running somewhere under her feet. [Curious*/Curiously] about the sound, she went to the library and found an old map of the area. From the map, [this/it*] was clear that a stream had once flowed through the middle of the town. The owner of an old shop told her that children had often [swam/swum*] there on hot days. “Without that stream, our summers would [have been*/be] unbearable,” he said with a gentle smile. Sadly, the stream had been [covered*/covering] with concrete to make more space for cars. When Dain’s science club measured the temperature, the parking lot was eight degrees [hottest/hotter*] than the park with a pond. The fact [that*/which] water and trees could make such a big difference gave them an idea.
# 다시 열린 물길
They wrote a report and asked the town council [uncovering/to uncover*] the buried stream. At first, many residents were against the plan [because*/because of] they were worried about losing parking spaces. Instead of arguing, the students invited them to walk along the old path of the stream together. During the walk, people began to share their childhood memories, and the mood slowly changed. Without those stories, the plan would [remain/have remained*] just a dream on paper. Two years later, the council opened part of the stream, and unexpected guests such as dragonflies and ducks soon arrived. Without this narrow stream, they would [have*/having] no home in the town center. “Without its cool breeze, our walk home would be much [hard/harder*],” Dain’s friends often say in summer. The sound of the water reminds everyone that nature never left the town; it was only waiting for someone [to listen*/listened].`;
const BLANK=`# 땅 밑의 물소리
Every morning, Dain crossed a wide parking lot, which was the [hottest] place in her town. One day after heavy [rain], she [noticed] that water was running somewhere under her [feet]. Curious about the sound, she went to the [library] and found an old map of the area. From the map, it was clear that a stream had once flowed through the middle of the town. The [owner] of an old shop told her that children had often swum there on hot days. “Without that stream, our summers would have been unbearable,” he said with a gentle [smile]. Sadly, the stream had been covered with [concrete] to make more space for cars. When Dain’s science club measured the [temperature], the parking lot was eight degrees hotter than the park with a pond. The fact that water and trees could make such a big [difference] gave them an [idea].
# 다시 열린 물길
They wrote a [report] and asked the town council to uncover the buried stream. At first, many [residents] were against the plan because they were worried about losing parking spaces. Instead of arguing, the students [invited] them to walk along the old path of the stream together. During the walk, people began to share their childhood [memories], and the mood slowly [changed]. Without those stories, the plan would have remained just a [dream] on paper. Two years later, the council opened part of the stream, and unexpected [guests] such as dragonflies and ducks soon arrived. Without this narrow stream, they would have no home in the town center. “Without its cool [breeze], our walk home would be much harder,” Dain’s friends often say in summer. The sound of the water [reminds] everyone that nature never left the town; it was only waiting for someone to [listen].`;
const HBLANK=['the [middle] of|the middle of','that [children] had|that children had','a [gentle] |a gentle ','for [cars].|for cars.','eight [degrees] hotter|eight degrees hotter','a [pond].|a pond.','were [worried] about|were worried about','old [path] of|old path of','this [narrow] stream|this narrow stream','much [harder],|much harder,'].reduce((t,x)=>{const [a,b]=x.split('|');return t.replace(b,a);},BLANK);
const FIX=`# 지문 1 · 가게 주인은 시냇물이 있던 옛날을 떠올리며 말해요 · 어법상 틀린 곳 다섯 군데
Every morning, Dain crossed a wide parking lot, which was the hottest place in her town. One day after heavy rain, she noticed [what=that=뒤에 완전한 문장이 오므로 접속사 that] water was running somewhere under her feet. Curious about the sound, she went to the library and found an old map of the area. From the map, [this=it=뒤에 오는 that절을 대신하는 가주어] was clear that a stream had once flowed through the middle of the town. The owner of an old shop told her that children had often [swam=swum=had + 과거분사 (swim – swam – swum)] there on hot days. “Without that stream, our summers would [been=have been=과거의 반대이므로 would have + 과거분사] unbearable,” he said with a gentle smile. Sadly, the stream had been [covering=covered=시냇물이 덮인 것이므로 수동태] with concrete to make more space for cars. When Dain’s science club measured the temperature, the parking lot was eight degrees hotter than the park with a pond. The fact that water and trees could make such a big difference gave them an idea.
# 지문 2 · 어법상 틀린 곳 세 군데와 흐름에 맞지 않는 낱말 두 개
They wrote a report and asked the town council [uncovering=to uncover=ask + 목적어 + to부정사] the buried stream. At first, many residents were against the plan because they were worried about [lose=losing=전치사 about 뒤에는 동명사] parking spaces. [Because=Instead=다투지 않고 함께 걷자고 초대했다는 흐름] of arguing, the students invited them to walk along the old path of the stream together. During the walk, people began to share their childhood memories, and the mood slowly changed. Without those stories, the plan would have [remaining=remained/stayed/been=would have + 과거분사] just a dream on paper. Two years later, the council opened part of the stream, and unexpected guests such as dragonflies and ducks soon arrived. Without this narrow stream, they would have no home in the town center. “Without its cool breeze, our walk home would be much [easier=harder/hotter/tougher/worse=시원한 바람이 고맙다는 흐름],” Dain’s friends often say in summer. The sound of the water reminds everyone that nature never left the town; it was only waiting for someone to listen.`;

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
 ['핵심 표현','동의 구하기와 이유 말하기 · 4문제','새로 씀',()=>quiz('dexp')],
 ['대화 빈칸','첫 글자를 보고 써요 · 8문제','새로 씀',()=>quiz('dfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화문 시험','80점이면 통과 · 10문제','새로 씀',()=>quiz('dtest',80)]]},
{t:'본문',d:'The Stream Under the Parking Lot · 새로 쓴 지문',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['끊어 읽고 해석하기','빗금대로 끊어 읽고 우리말을 맞춰요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 4문제','새로 씀',()=>quiz('pwrite')],
 ['지문 빈칸 완성','첫 글자를 보고 21곳을 채워요','새로 씀',()=>blank()]]},
{t:'문법',d:'Without 가정법 · 명사절 접속사 that · 워크북 10~11쪽',s:[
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
{t:'본문',d:'The Stream Under the Parking Lot · 내용 파악 위주',s:[
 ['듣고 읽기','문장마다 해석을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','누가 무엇을 왜 했는지 · 5문제','새로 씀',()=>quiz('lflow')],
 ['끊어 읽고 해석하기','우리말 조각을 순서대로 눌러요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['문장 뜻 고르기','셋 가운데 알맞은 뜻을 골라요 · 8문제','새로 씀',()=>quiz('lsent')],
 ['내용 확인','○✕로 답해요 · 8문제','새로 씀',()=>quiz('lcheck')]]},
{t:'문법',d:'쓰지 않고 고르고 순서 맞추기',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','10~11쪽',()=>gram()],
 ['무슨 뜻일까','‘~이 없다면’과 ‘~라는 것’의 뜻을 골라요 · 8문제','10~11쪽 활용',()=>quiz('lphr')],
 ['순서 맞추기','낱말 조각을 눌러 문장을 만들어요 · 6문제','10~11쪽 활용',()=>quiz('lorder')],
 ['맞는 말 고르기','둘 가운데 하나를 골라요 · 6문제','10~11쪽 활용',()=>quiz('lright')]]}];
/* 상: 첫 글자 힌트 없이, 문장 쓰기와 심화 문제를 더함 */
const HI=[
{t:'어휘',d:'64개 전부 · 첫 글자 힌트 없음',s:[
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2·3·6~9쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','2~3쪽',()=>pairs(SYN)],
 ['형태 바꾸기','명사, 동사, 형용사로 바꿔 써요 · 6문제','2~3쪽',()=>quiz('hform')],
 ['뜻 보고 쓰기','글자 수만 보고 써요 · 40문제','2~9쪽',()=>quiz('hword')],
 ['문장·영어 풀이 쓰기','보기 없이 직접 써요 · 19문제','4~5쪽',()=>quiz('hfill')],
 ['어휘 시험','쓰기 30문제 · 90점이면 통과','전체',()=>quiz('htest',90)]]},
{t:'대화문',d:'대화 2개 · 문장 쓰기까지',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['대화 빈칸','힌트 없이 써요 · 8문제','새로 씀',()=>quiz('hdfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화 영작','우리말을 보고 문장을 써요 · 6문제','새로 씀',()=>quiz('hdwrite')],
 ['대화문 시험','10문제 · 90점이면 통과','새로 씀',()=>quiz('dtest',90)]]},
{t:'본문',d:'The Stream Under the Parking Lot · 서술형 강화',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 8문제','새로 씀',()=>quiz('hpwrite')],
 ['지문 빈칸 완성','힌트 없이 31곳을 채워요','새로 씀',()=>blank(true)]]},
{t:'문법',d:'Without 가정법 · 명사절 접속사 that · 심화',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','10~11쪽',()=>gram()],
 ['지문 속 핵심문법','힌트 없이 완성해요 · 8문제','새로 씀',()=>quiz('hkey')],
 ['어법 고르기','지문을 읽으며 15곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['심화 문제','시험에 나오는 어려운 유형 · 6문제','새로 씀',()=>quiz('hgram')],
 ['문법 서술형','문장 바꿔 쓰기와 영작 · 8문제','새로 씀',()=>quiz('hgwrite')]]}];
const LV={lo:{n:'🌱 하 · 기초',st:LO,m:'단어 30개 · 영어 쓰기 없음 · 통과 70점'},mid:{n:'🌿 중 · 기본',st:MID,m:'단어 64개 · 첫 글자 힌트를 보고 쓰기 · 통과 80점'},hi:{n:'🌳 상 · 심화',st:HI,m:'단어 64개 · 힌트 줄이고 문장 쓰기 추가 · 통과 90점'}};
const total=l=>LV[l].st.flatMap(x=>x.s).reduce((n,y)=>{const f=y[3].toString(),m=f.match(/quiz\('(\w+)'/);return n+(m?Qs[m[1]]().length:/blank\(true/.test(f)?31:/blank/.test(f)?21:/pick/.test(f)?15:/fix/.test(f)?10:/pairs\(\[/.test(f)?15:/pairs/.test(f)?10:0);},0);
const SYN=[['뜻이 같은 말',[['response','reaction'],['indicate','show'],['lead to','result in'],['due to','because of'],['affect','influence']]],['뜻이 반대인 말',[['urban','rural'],['drought','flood'],['specific','general'],['speed up','slow down'],['melt','freeze']]]];
const GRAM=`<div class="card"><b>핵심문법 ① Without 가정법</b><div class="gr"><b>Without + 명사, 주어 + would / could + 동사원형</b> ~이 없다면 …할 것이다 (지금의 반대)<br><b>Without + 명사, 주어 + would / could + have + p.p.</b> ~이 없었다면 …했을 것이다 (과거의 반대)</div><p><b>Without this stream, ducks would have no home here.</b> 이 시냇물이 없다면 오리들은 여기에 보금자리가 없을 것이다.<br><b>Without the map, we would have gotten lost.</b> 지도가 없었다면 우리는 길을 잃었을 것이다.</p><p>Without 자체에는 시제가 없어요. 지금 일인지 지난 일인지는 뒤에 오는 동사 모양으로 알 수 있어요.</p><p>바꿔 쓰기<br>· 지금의 반대: <b>If it were not for</b> this stream, ducks would have no home here.<br>· 과거의 반대: <b>If it had not been for</b> the map, we would have gotten lost.<br>· <b>But for</b>는 두 경우에 모두 쓸 수 있어요.</p><p>구별하기: Without 뒤에는 명사가, <b>unless</b>(~하지 않으면) 뒤에는 주어 + 동사가 와요.<br>○ <b>Without water, we could not live.</b><br>✕ Unless water, we could not live.</p></div>
 <div class="card"><b>핵심문법 ② 명사절을 이끄는 접속사 that</b><div class="gr"><b>that + 주어 + 동사</b> ~라는 것, ~라고<br>that 뒤에는 빠진 것이 없는 완전한 문장이 와요.</div><p>· 목적어: <b>She noticed (that) water was running.</b> 동사 뒤의 that은 생략할 수 있어요.<br>· 주어: <b>It is clear that the stream was here.</b> 긴 that절은 뒤로 보내고 앞에 It을 써요. This나 That은 쓰지 않아요.<br>· 보어: <b>The problem is that we have no time.</b><br>· 동격: <b>the fact that he won</b> 그가 이겼다는 사실. fact, news, idea 뒤에서 내용을 풀어 줘요. 이때 which를 쓰지 않고, that도 보통 생략하지 않아요.</p><p>that과 what: what 뒤에는 주어나 목적어가 빠진 문장이 와요.<br><b>I know that she is honest.</b> 나는 그녀가 정직하다는 것을 안다.<br><b>I know what she likes.</b> 나는 그녀가 좋아하는 것을 안다. (likes의 목적어가 없음)</p><p>구별하기: <b>the map that she found</b>(그녀가 찾은 지도)의 that은 앞의 명사를 꾸미는 관계대명사예요. 뒤에 found의 목적어가 빠져 있어요. 주어 역할을 하는 관계대명사 that은 생략할 수 없어요.</p></div>`;
/* 음원: 단어 w00~, 대화 d0-0~, 본문 s00~ (차례대로) */
const AUDIO={};const no=i=>String(i).padStart(2,'0');
ALL.forEach((w,i)=>AUDIO[w.en]='w'+no(i));D.forEach((d,i)=>d.l.forEach((x,k)=>AUDIO[x[1]]=`d${i}-${k}`));S.forEach((x,i)=>AUDIO[x[0]]='s'+no(i));
return { W, D, S, Qs, PICK, BLANK, HBLANK, FIX, GRAM, SYN, LV, total, groups, AUDIO, audioBase: 'naesin-audio/h1-neung3/' };
} });
