/* 심쿵에듀 내신대비 단원 자료: 미래엔(문영인) 중2 2과
   우리 워크북 「중2 미래엔 본문학습 2과」의 단어·새로 쓴 지문(World Food Day)·문제와, 새로 쓴 대화문이에요. 교과서 원문은 넣지 않아요.
   화면은 naesin-study.js 가 그려요. */
'use strict';
window.NS_PACKS = window.NS_PACKS || [];
NS_PACKS.push({ id: 'mirae-m2-2', book: '미래엔(문영인)', grade: '중2', lesson: '2과', title: '들은 말 전하기 · 세계의 음식', passage: 'World Food Day · 세계 음식의 날',
  book_parts: { 어휘: [3, 4, 5, 7], 대화문: [2, 6], 문법: [15, 16, 17], 본문: [8, 9, 10, 11, 12, 13, 14, 18] }, make(E) {
const { shuf, mc, ox, ty, or, wr, vList, memo, pairs, quiz, talk, read, blank, gram, pick, fix } = E;
const W = [
['대화문 어휘',2,`hungry|배고픈|↔ full 배부른
have breakfast|아침을 먹다|have = eat
already|이미, 벌써|yet 아직 (부정문)
I heard|~라고 들었어|hear – heard – heard
Is that true?|그게 사실이니?|true 사실인 ↔ false 거짓의
disappointed|실망한|disappointing 실망스러운
come with|~와 함께 나오다|come with a drink 음료가 딸려 나오다
go on a trip|여행을 가다|go – went – gone
capital|수도|the capital of Korea 한국의 수도
I’m afraid that’s not right.|미안하지만 그건 맞지 않아.|틀린 정보를 부드럽게 고쳐 줄 때
popular|인기 있는|popularity 인기
wait for|~을 기다리다|wait for a friend 친구를 기다리다
hear of|~에 대해 듣다|I’ve heard of it. 들어 본 적 있어.
shrimp|새우|fried shrimp 새우튀김
sour|(맛이) 신|sweet 단 / salty 짠
confusing|혼란스러운, 헷갈리는|confuse 혼란스럽게 하다
mean|의미하다|What do you mean? 무슨 뜻이야?
laptop|노트북 컴퓨터|notebook 공책
suitcase|여행 가방|pack a suitcase 짐을 싸다
be good at|~을 잘하다|at 뒤에 명사나 동명사`],
['본문 어휘 ①',3,`traditional|전통의, 전통적인|tradition 전통
festival|축제|a spring festival 봄 축제
hold|개최하다, 열다|hold – held – held
celebrate|기념하다, 축하하다|celebration 축하, 기념
holiday|휴일, 명절|during the holiday 명절 동안
gather|모이다|= come together
maple syrup|메이플 시럽|maple 단풍나무
sap|수액|나무에서 나오는 물
boil|끓이다, 끓다|boil water 물을 끓이다
pour A onto B|A를 B 위에 붓다|pour 붓다
stick|막대|on a stick 막대에 (꽂은)
wrap|싸다, 감다|wrap – wrapped / w는 소리 나지 않는다
smell|냄새를 맡다, 냄새가 나다|smell + 형용사
by itself|그 자체로, 혼자서|= alone
pass away|돌아가시다, 사망하다|die의 공손한 표현
grave|무덤|= tomb
skull|해골(머리뼈), 두개골|skeleton 뼈대, 골격
decoration|장식|decorate 장식하다
colorful|색이 다채로운|color 색 + -ful
bring A together|A를 한데 모으다|bring – brought – brought`],
['본문 어휘 ②',4,`last Friday|지난 금요일|last 지난 / next 다음
dish|음식, 요리|‘접시’라는 뜻도 있다
share|함께 나누다|share A with B A를 B와 나누다
take A on a picnic|소풍에 A를 가져가다|go on a picnic 소풍을 가다
prepare|준비하다|preparation 준비
vegetable|채소|복수형 vegetables
keep A fresh|A를 신선하게 유지하다|keep + 목적어 + 형용사
come back|돌아오다|come – came – come
exchange student|교환 학생|exchange 교환하다
thin|얇은|↔ thick 두꺼운
flat|납작한, 평평한|a flat bread 납작한 빵
corn|옥수수|corn bread 옥수수빵
kitchen|부엌|in her kitchen
fill A with B|A를 B로 채우다|be filled with ~로 가득 차다
bean|콩|beans and meat 콩과 고기
sauce|소스|hot sauce 매운 소스
spicy|매운|= hot
cool|식히다|형용사로는 ‘시원한, 멋진’
different|다른, 여러 가지의|difference 차이
ingredient|(음식) 재료|복수형 ingredients`]
].map(([t,p,s])=>({t,p,w:s.split('\n').map(l=>{const [en,ko,n]=l.split('|');return {en,ko,n};})}));
const ALL = W.flatMap(g=>g.w);

const D = [
{t:'새로 생긴 식당',f:'들은 말 전하기 · 사실인지 묻기',l:[
 ['Hana','Leo, I’m so hungry. I didn’t have breakfast today.','레오야, 나 너무 배고파. 오늘 아침을 못 먹었어.'],
 ['Leo','Let’s go to the new Thai restaurant. I heard the fried shrimp is very popular.','새로 생긴 태국 음식점에 가자. 새우튀김이 아주 인기 있다고 들었어.'],
 ['Hana','Is that true? I love shrimp.','그게 사실이야? 나 새우 정말 좋아해.'],
 ['Leo','Yes, and it comes with a drink. But we may have to wait for an hour.','응, 그리고 음료도 함께 나와. 그런데 한 시간 동안 기다려야 할지도 몰라.'],
 ['Hana','That’s okay. Let’s go now!','괜찮아. 지금 가자!']]},
{t:'여행 가방 싸기',f:'잘못 안 것 바로잡기 · 뜻 확인하기',l:[
 ['Nari','Jiho, I heard you’re going on a trip to Australia.','지호야, 네가 호주로 여행을 간다고 들었어.'],
 ['Jiho','Yes, I’m leaving tomorrow. I want to visit Sydney, the capital of Australia.','응, 내일 떠나. 호주의 수도인 시드니에 가 보고 싶어.'],
 ['Nari','I’m afraid that’s not right. The capital is Canberra.','미안하지만 그건 맞지 않아. 수도는 캔버라야.'],
 ['Jiho','Really? That’s confusing. I’m not good at geography.','정말? 헷갈린다. 나는 지리를 잘 못해.'],
 ['Nari','That’s okay. What did you put in your suitcase?','괜찮아. 여행 가방에는 무엇을 넣었어?'],
 ['Jiho','My clothes and my notebook. I’ll use the notebook to send e-mails.','옷이랑 ‘notebook’을 넣었어. 이메일을 보내려고 그 notebook을 쓸 거야.'],
 ['Nari','Do you mean your laptop? In English, a notebook is usually for writing.','네 노트북 컴퓨터를 말하는 거야? 영어로 notebook은 보통 글씨를 쓰는 공책이야.'],
 ['Jiho','You’re right! I mean my laptop.','네 말이 맞아! 내 노트북 컴퓨터를 말한 거야.']]}];

const S = [
['Last Friday, our class held a World Food Day.','지난 금요일에 우리 반은 세계 음식의 날을 열었다.','held: hold(열다)의 과거형'],
['Each group brought a dish that they wanted to share.','각 모둠은 나누고 싶은 음식을 가져왔다.','that: 목적격 관계대명사. share의 목적어 역할 / Each + 단수 명사',1],
['Our group made gimbap, a dish which Koreans often take on picnics.','우리 모둠은 한국인이 소풍에 자주 가져가는 음식인 김밥을 만들었다.','which Koreans often take가 a dish를 꾸민다. take 뒤에 it을 또 쓰지 않는다',1],
['We got up early to prepare the rice and vegetables.','우리는 밥과 채소를 준비하기 위해 일찍 일어났다.','to prepare ‘준비하기 위해’ (목적)',2],
['To keep the rolls fresh, we put them in a cool box.','김밥을 신선하게 유지하기 위해 우리는 그것을 아이스박스에 넣었다.','To keep ‘유지하기 위해’ (목적) / keep + 목적어 + 형용사 / put은 과거형도 put',2],
['The gimbap that we made was not perfect, but everyone liked it.','우리가 만든 김밥은 완벽하지 않았지만 모두 좋아했다.','that we made가 The gimbap을 꾸민다. 문장의 동사는 was',1],
['Some friends came back to get more.','몇몇 친구는 더 가져가려고 다시 왔다.','to get ‘가져가기 위해’ (목적)',2],
['Carlos, an exchange student from Mexico, brought tortillas.','멕시코에서 온 교환 학생 카를로스는 토르티야를 가져왔다.','쉼표(,): Carlos = an exchange student (동격)'],
['Tortillas are a thin, flat bread that many people in Mexico eat every day.','토르티야는 멕시코의 많은 사람이 매일 먹는 얇고 납작한 빵이다.','that ~ eat: 목적격 관계대명사절 / 주어 many people(복수) → eat',1],
['“My grandmother uses corn to make them,” he said.','“우리 할머니는 그것을 만들기 위해 옥수수를 쓰셔.”라고 그가 말했다.','use A to + 동사원형 ~하기 위해 A를 쓰다',2],
['He showed us a picture which he took in her kitchen.','그는 할머니의 부엌에서 찍은 사진을 우리에게 보여 주었다.','which he took이 a picture를 꾸민다 / show + 사람 + 사물 ~에게 …을 보여 주다',1],
['We filled the tortillas with beans, meat, and vegetables.','우리는 토르티야를 콩, 고기, 채소로 채웠다.','fill A with B A를 B로 채우다'],
['The sauce that Carlos made was very spicy, so I drank milk to cool my mouth.','카를로스가 만든 소스는 아주 매워서 나는 입을 식히려고 우유를 마셨다.','핵심문법 두 가지가 모두 들어 있는 문장 / drank: drink의 과거형',3],
['We used different ingredients, but we all enjoyed the food together.','우리는 서로 다른 재료를 썼지만 모두 함께 음식을 즐겼다.','different + 복수 명사 서로 다른 ~들'],
['Next year, I’ll bring a dish that my father often cooks.','내년에 나는 아버지가 자주 요리하시는 음식을 가져올 것이다.','that my father often cooks가 a dish를 꾸민다. 주어 my father → cooks',1]];

const word=en=>ALL.find(w=>w.en===en);
/* hold 자리에 host를 써도 맞아요 */
const more=(q,w)=>w.en==='hold'?{...q,a:[].concat(q.a,'host')}:q, wk=w=>more(wr(w.ko,w.en),w);
const Qs = {
 write:()=>'have breakfast|laptop|mean|already|shrimp|hear of|capital|popular|I’m afraid that’s not right.|Is that true?|gather|different|maple syrup|share|pass away|hold|boil|cool|skull|traditional|wrap'.split('|').map(e=>{const w=word(e);return wk(w);}),
 fill:()=>{const g=(L,box)=>L.map(([q,a])=>mc(q,a,shuf(a==='spicy'&&box.includes('thin')?['thin','hungry','confusing']:box.filter(b=>b!==a)).slice(0,3),'','빈칸에 알맞은 낱말은?'));
  return g([['I didn’t eat lunch, so I am very ____.','hungry'],['He was ____ because his team lost the game.','disappointed'],['Lemons taste ____.','sour'],['I put my clothes in a ____ for the trip.','suitcase'],['The two words look the same. It’s ____.','confusing']],['hungry','disappointed','sour','suitcase','confusing'])
  .concat(g([['A carrot is an orange ____.','vegetable'],['We watched fireworks at the summer ____.','festival'],['Mom is cooking soup in the ____.','kitchen'],['Be careful. This curry is very ____.','spicy'],['Let’s ____ your birthday with a big cake.','celebrate'],['The ice is too ____. Don’t walk on it.','thin']],['vegetable','festival','kitchen','spicy','celebrate','thin']),
  g([['to do something special for an important day','celebrate'],['to heat water until it becomes very hot','boil'],['to cover something with paper or cloth','wrap'],['something that makes a place look pretty','decoration'],['one of the things you use to make a dish','ingredient'],['to use or have something with other people','share'],['to make something ready','prepare'],['having a strong, hot taste','spicy']],['celebrate','boil','wrap','decoration','ingredient','share','prepare','spicy']).map(q=>({...q,sub:'영어 풀이에 맞는 낱말은?'})));},
 vtest:()=>{const L=shuf(ALL).slice(0,20);return L.map((w,i)=>i%2?wk(w):mc(w.en,w.ko,shuf(ALL.filter(x=>x.ko!==w.ko)).slice(0,3).map(x=>x.ko),w.n,'알맞은 뜻은?'));},
 dexp:()=>[
  mc('새우튀김이 인기 있다고 들은 것을 전할 때','I heard the fried shrimp is popular.',['I think the fried shrimp is sour.','I hope the fried shrimp is good.','I ate the fried shrimp yesterday.'],'I heard + 주어 + 동사 ~라고 들었어.','알맞은 말은?'),
  mc('들은 말이 정말인지 물을 때','Is that true?',['What is that?','Is that yours?','Where is that?'],'true는 ‘사실인’이라는 뜻이에요.','알맞은 말은?'),
  mc('상대가 잘못 알고 있는 것을 부드럽게 바로잡을 때','I’m afraid that’s not right.',['I’m afraid of dogs.','I think you’re right.','I heard that, too.'],'여기서 I’m afraid는 ‘무섭다’가 아니라 ‘미안하지만’이라는 뜻이에요.','알맞은 말은?'),
  mc('상대가 한 말의 뜻을 확인할 때: 네 노트북 컴퓨터를 말하는 거야?','Do you mean your laptop?',['Do you need your laptop?','Do you like your laptop?','Did you lose your laptop?'],'Do you mean ~? ~을 말하는 거야?','알맞은 말은?')],
 dfill:()=>[
  ty('Leo, I’m so ____. I didn’t have breakfast today.','hungry','hungry ↔ full','레오야, 나 너무 배고파. 오늘 아침을 못 먹었어.','h _'),
  ty('I ____ the fried shrimp is very popular.','heard','hear – heard – heard','새우튀김이 아주 인기 있다고 들었어.','h _'),
  ty('Is that ____? I love shrimp.','true','true 사실인','그게 사실이야? 나 새우 정말 좋아해.','t _'),
  ty('Yes, and it ____ with a drink.','comes','come with ~와 함께 나오다. 주어가 it이라 comes','응, 그리고 음료도 함께 나와.','c _'),
  ty('I’m ____ that’s not right.','afraid','I’m afraid 미안하지만','미안하지만 그건 맞지 않아.','a _'),
  ty('I’m not ____ at geography.','good','be good at ~을 잘하다','나는 지리를 잘 못해.','g _'),
  ty('What did you put in your ____?','suitcase','suitcase 여행 가방','여행 가방에는 무엇을 넣었어?','s _'),
  ty('Do you ____ your laptop?','mean','Do you mean ~? ~을 말하는 거야?','네 노트북 컴퓨터를 말하는 거야?','m _')],
 dorder:()=>D.map(d=>({k:'or',col:1,q:d.t,sub:'대화가 자연스럽게 이어지도록 순서대로 눌러요',a:d.l.map(x=>x[0]+': '+x[1]).join('\n'),t:d.l.map(x=>x[0]+': '+x[1]),n:''})),
 dtest:()=>[
  mc('A: I heard our school will have a food festival.\nB: ____','Is that true? That sounds fun!',['It’s in my suitcase.','I’m afraid of spiders.','It comes with a drink.'],'들은 소식이 사실인지 되물어요.','알맞은 대답은?'),
  mc('A: Busan is the capital of Korea.\nB: ____','I’m afraid that’s not right. It’s Seoul.',['That’s right. It’s Busan.','I’m not good at cooking.','Let’s wait for an hour.'],'잘못 안 것을 부드럽게 바로잡아요.','알맞은 대답은?'),
  mc('A: I’ll use my notebook to watch videos online.\nB: ____','Do you mean your laptop?',['Do you mean your suitcase?','I heard it tastes sour.','Let’s have breakfast.'],'notebook은 ‘공책’, laptop은 ‘노트북 컴퓨터’예요.','알맞은 대답은?'),
  mc('A: ____\nB: Yes. It opened last week.','I heard there is a new bakery near here. Is that true?',['What is the capital of Thailand?','What did you put in your suitcase?','I didn’t have breakfast. I’m hungry.'],'새로 문을 연 곳에 대해 묻는 말이 앞에 와야 해요.','알맞은 말은?'),
  mc('레오가 새 음식점에 대해 들은 것은?','새우튀김이 아주 인기 있다',['음식이 너무 맵다','아침에는 문을 닫는다','음료를 팔지 않는다'],'I heard the fried shrimp is very popular.','대화 「새로 생긴 식당」'),
  mc('하나가 배고픈 까닭은?','아침을 먹지 않아서',['운동을 오래 해서','점심을 적게 먹어서','한 시간을 기다려서'],'I didn’t have breakfast today.','대화 「새로 생긴 식당」'),
  mc('나리가 알려 준 호주의 수도는?','캔버라',['시드니','멜버른','브리즈번'],'The capital is Canberra.','대화 「여행 가방 싸기」'),
  mc('지호가 이메일을 보내려고 가져가는 물건은?','노트북 컴퓨터',['공책','휴대 전화','카메라'],'I mean my laptop.','대화 「여행 가방 싸기」'),
  mc('두 대화에 모두 나오는 말은?','I heard ~.',['Is that true?','Do you mean ~?','I’m afraid ~.'],'두 대화 모두 들은 말을 전하고 있어요.','두 대화를 떠올려 보세요'),
  mc('I heard the movie ____ fun.','is',['be','being','to be'],'I heard 뒤에는 주어 + 동사가 와요.','알맞은 말은?')],
 flow:()=>[
  mc('세계 음식의 날은 언제 열렸나요?','지난 금요일',['지난 월요일','어제','지난달'],'Last Friday','글의 흐름 ①'),
  mc('글쓴이의 모둠이 만든 음식은 무엇인가요?','김밥',['비빔밥','샌드위치','토르티야'],'Our group made gimbap','글의 흐름 ②'),
  mc('카를로스는 어느 나라에서 왔나요?','멕시코',['스페인','브라질','캐나다'],'an exchange student from Mexico','글의 흐름 ③'),
  mc('Koreans often take it on picnics.','gimbap',['tortillas','sauce','milk'],'a dish which Koreans often take on picnics','설명에 맞는 음식은?'),
  mc('It is a thin, flat bread.','tortillas',['gimbap','corn','beans'],'Tortillas are a thin, flat bread','설명에 맞는 음식은?'),
  ty('Our class ____ a World Food Day.','held','hold의 과거형','한 문단으로 요약하기','h _'),
  ty('Carlos, an exchange ____, brought tortillas.','student','','한 문단으로 요약하기','s _'),
  ty('We ____ them with beans, meat, and vegetables.','filled','fill A with B','한 문단으로 요약하기','f _'),
  ty('We all enjoyed the food ____.','together','','한 문단으로 요약하기','t _')],
 chunk:()=>[['Each group / brought a dish / that they wanted to share.','각 모둠은/음식을 가져왔다/그들이 나누고 싶은'],['Our group made gimbap, / a dish which Koreans often take / on picnics.','우리 모둠은 김밥을 만들었다/한국인이 자주 가져가는 음식인/소풍에'],['Some friends / came back / to get more.','몇몇 친구가/다시 왔다/더 가져가기 위해'],['He showed us a picture / which he took / in her kitchen.','그는 우리에게 사진을 보여 주었다/그가 찍은/할머니의 부엌에서'],['The sauce that Carlos made / was very spicy, / so I drank milk / to cool my mouth.','카를로스가 만든 소스는/아주 매웠다/그래서 나는 우유를 마셨다/입을 식히기 위해'],['We used different ingredients, / but we all enjoyed the food / together.','우리는 서로 다른 재료를 썼다/하지만 모두 음식을 즐겼다/함께']].map(([q,a])=>({k:'or',q,a:a.split('/').join(' '),t:a.split('/'),n:a.split('/').join(' / '),sub:'영어 순서대로 우리말을 눌러요'})),
 check:()=>[ox('모든 모둠이 같은 음식을 가져왔다.','✕','Our group made gimbap / Carlos brought tortillas'),ox('세계 음식의 날은 지난 금요일에 열렸다.','○','Last Friday'),ox('김밥은 인기가 없었다.','✕','everyone liked it'),ox('김밥을 신선하게 유지하려고 아이스박스에 넣었다.','○','we put them in a cool box'),ox('카를로스는 멕시코에서 온 교환 학생이다.','○','an exchange student from Mexico'),ox('토르티야는 두꺼운 빵이다.','✕','a thin, flat bread'),ox('카를로스가 만든 소스는 맵지 않았다.','✕','was very spicy'),ox('글쓴이는 내년에도 음식을 가져올 생각이다.','○','Next year, I’ll bring a dish'),
  mc('Each group brought a dish that they wanted to share. 에서 they는?','각 모둠의 학생들',['반 선생님들','카를로스의 가족','다른 반 친구들'],'Each group을 가리켜요.','가리키는 말 찾기'),
  mc('To keep the rolls fresh, we put them in a cool box. 에서 them은?','the rolls',['the vegetables','the friends','the picnics'],'김밥','가리키는 말 찾기'),
  mc('The gimbap that we made was not perfect, but everyone liked it. 에서 it은?','the gimbap',['the rice','the picnic','the cool box'],'우리가 만든 김밥','가리키는 말 찾기'),
  mc('“My grandmother uses corn to make them,” 에서 them은?','tortillas',['beans','vegetables','pictures'],'토르티야','가리키는 말 찾기'),
  mc('He showed us a picture which he took in her kitchen. 에서 her는?','Carlos’s grandmother',['the writer','the teacher','Carlos’s friend'],'카를로스의 할머니','가리키는 말 찾기')],
 pwrite:()=>[
  ty('Why did the writer’s group get up early?',['They got up early to prepare the rice and vegetables.','To prepare the rice and vegetables.','They got up early to prepare rice and vegetables.','To prepare rice and vegetables.','They got up early in order to prepare the rice and vegetables.','They got up to prepare the rice and vegetables.','The writer’s group got up early to prepare the rice and vegetables.','Because they had to prepare the rice and vegetables.','Because they wanted to prepare the rice and vegetables.'],'To prepare the rice and vegetables.도 정답이에요.','질문에 영어로 답하세요'),
  or('그는 빵을 사기 위해 가게에 갔다.','He went to the store to buy bread.',['He','went to','the store','to','buy','bread'],'to buy ‘사기 위해’ (목적)'),
  ty('What does Carlos’s grandmother use to make tortillas?',['She uses corn.','She uses corn to make tortillas.','She uses corn to make them.','Carlos’s grandmother uses corn.','Carlos’s grandmother uses corn to make tortillas.','Carlos’s grandmother uses corn to make them.','His grandmother uses corn.','His grandmother uses corn to make tortillas.','His grandmother uses corn to make them.','Corn.'],'','질문에 영어로 답하세요'),
  ty('나는 입을 식히기 위해 물을 마셨다. (water, cool, my mouth)',['I drank water to cool my mouth.','To cool my mouth, I drank water.','I drank water in order to cool my mouth.','In order to cool my mouth, I drank water.','I drank some water to cool my mouth.'],'drink의 과거형은 drank예요.','우리말에 맞게 쓰세요')],
 key:()=>[2,5,10,14].map(i=>ty(S[i][0].replace(/ (which|that) /,' ____ '),/ which /.test(S[i][0])?['which','that']:['that','which'],S[i][2],S[i][1])).concat([[3,'to prepare'],[4,'To keep'],[6,['to get','to take']],[9,'to make']].map(([i,x])=>{const a=[].concat(x)[0];return ty(S[i][0].replace(a,'____ ____'),x,'to + 동사원형 ~하기 위해',S[i][1],a.split(' ').map(x=>x[0]+' _').join('  '));})),
 gwrite:()=>[
  ty('This is the cake. I made it. (that)','This is the cake that I made.','it을 빼고 that을 써요.','관계대명사로 두 문장을 연결하세요'),
  ty('I like the song. She sang it. (which)','I like the song which she sang.','it을 빼고 which를 써요.','관계대명사로 두 문장을 연결하세요'),
  ty('이것은 내가 어제 산 책이다. (the book, that, buy)','This is the book that I bought yesterday.','buy의 과거형은 bought. 뒤에 it을 또 쓰지 않아요.','우리말에 맞게 쓰세요'),
  ty('그녀는 친구를 만나기 위해 공원에 갔다. (the park, meet, her friend)',['She went to the park to meet her friend.','To meet her friend, she went to the park.','She went to the park in order to meet her friend.','In order to meet her friend, she went to the park.'],'to meet ‘만나기 위해’ (목적)','우리말에 맞게 쓰세요')]
};
const CORE='hungry,already,disappointed,go on a trip,capital,popular,wait for,shrimp,mean,laptop,traditional,festival,hold,celebrate,holiday,gather,boil,wrap,smell,decoration,dish,share,prepare,vegetable,come back,exchange student,thin,kitchen,spicy,different'.split(',');
const core=()=>ALL.filter(w=>CORE.includes(w.en));
const groups=()=>E.lv()!=='lo'?W:W.map(g=>({...g,w:g.w.filter(w=>CORE.includes(w.en))}));
const say3=(w)=>({...mc(w.en,w.ko,shuf(core().filter(x=>x.ko!==w.ko)).slice(0,2).map(x=>x.ko),w.n,'알맞은 뜻은?'),en:w.en});
const len=e=>e.replace(/[A-Za-z]/g,'_ ').trim();
const wl=w=>more(ty(w.ko,w.en==='dish'?['dish','food']:w.en,w.n,'영어로 써요','글자 수  '+len(w.en)),w);
const dl=()=>D.flatMap(d=>d.l).map(x=>[x[1],x[2]]);
const mean=(L,i,k)=>({...mc(L[i][0],L[i][1],shuf(L.filter(p=>p[1]!==L[i][1])).slice(0,2).map(p=>p[1]),'',k),en:L[i][0]});
const noh=q=>({...q,h:''});
Object.assign(Qs,{
 lmean:()=>shuf(core()).map((w,i)=>i<15?say3(w):mc(w.ko,w.en,shuf(core().filter(x=>x.ko!==w.ko)).slice(0,2).map(x=>x.en),w.n,'알맞은 영어는?')),
 ltest:()=>shuf(core()).slice(0,15).map(say3),
 ldmean:()=>[0,1,2,3,5,7,9,11].map(i=>mean(dl(),i,'무슨 뜻일까요?')),
 ldcheck:()=>[
  mc('“I’m so hungry. I didn’t have breakfast today.”\n하나는 어떤 상태인가요?','아침을 안 먹어서 배고프다',['배가 불러서 졸리다','머리가 아파서 쉬고 싶다'],'hungry 배고픈','대화 「새로 생긴 식당」'),
  mc('“I heard the fried shrimp is very popular.”\n레오는 무엇을 들었나요?','새우튀김이 인기 있다는 것',['새우튀김이 맵다는 것','음식점이 문을 닫았다는 것'],'popular 인기 있는','대화 「새로 생긴 식당」'),
  mc('“We may have to wait for an hour.”\n얼마 동안 기다려야 할지도 모르나요?','한 시간',['십 분','하루'],'an hour 한 시간','대화 「새로 생긴 식당」'),
  mc('“I’m afraid that’s not right.”\n나리는 지호에게 무엇을 알려 주나요?','지호가 잘못 알고 있다는 것',['지호의 말이 맞다는 것','지호가 늦었다는 것'],'not right 맞지 않은','대화 「여행 가방 싸기」'),
  mc('“What did you put in your suitcase?”\n나리가 궁금해하는 것은?','여행 가방에 넣은 것',['여행을 가는 날','여행을 가는 나라'],'suitcase 여행 가방','대화 「여행 가방 싸기」'),
  mc('“Do you mean your laptop?”\n나리가 말하는 물건은?','노트북 컴퓨터',['공책','여행 가방'],'laptop 노트북 컴퓨터 / notebook 공책','대화 「여행 가방 싸기」')],
 ldtest:()=>[4,6,8,12].map(i=>mean(dl(),i,'무슨 뜻일까요?')).concat([
  mc('새우를 정말 좋아하는 사람은?','하나',['나리','지호'],'I love shrimp.','누구일까요?'),
  mc('내일 여행을 떠나는 사람은?','지호',['하나','레오'],'Yes, I’m leaving tomorrow.','누구일까요?'),
  mc('새우튀김과 함께 나오는 것은?','음료',['빵','과일'],'it comes with a drink','내용 알기'),
  mc('호주의 수도는 어디인가요?','캔버라',['시드니','멜버른'],'The capital is Canberra.','내용 알기')]),
 lflow:()=>[
  mc('세계 음식의 날에 각 모둠은 무엇을 했나요?','음식을 가져와 함께 나누었다',['식당에 가서 밥을 먹었다','요리책을 만들었다'],'Each group brought a dish that they wanted to share.','글의 흐름'),
  mc('글쓴이의 모둠은 왜 일찍 일어났나요?','밥과 채소를 준비하려고',['소풍을 가려고','빵을 사려고'],'to prepare the rice and vegetables','글의 흐름'),
  mc('친구들은 김밥을 어떻게 생각했나요?','모두 좋아했다',['너무 맵다고 했다','아무도 먹지 않았다'],'everyone liked it','글의 흐름'),
  mc('카를로스는 무엇을 가져왔나요?','토르티야',['김밥','샌드위치'],'Carlos brought tortillas.','글의 흐름'),
  mc('글쓴이는 왜 우유를 마셨나요?','매워서 입을 식히려고',['배가 고파서','잠을 잘 자려고'],'to cool my mouth','글의 흐름')],
 lsent:()=>[0,1,3,5,7,8,10,12].map(i=>mean(S,i,'무슨 뜻일까요?')),
 lcheck:()=>Qs.check().slice(0,8),
 lphr:()=>[['the gimbap that we made','우리가 만든 김밥',['우리가 산 김밥','김밥을 만든 친구'],'that 뒤의 ‘우리가 만든’이 김밥을 꾸며요.'],['a picture which he took','그가 찍은 사진',['그를 찍은 사진','사진을 찍은 그 사람'],'he가 took의 주어라서 ‘그가 찍은’이에요.'],['the sauce that Carlos made','카를로스가 만든 소스',['카를로스가 산 소스','소스를 만든 카를로스'],'that 뒤의 ‘카를로스가 만든’이 소스를 꾸며요.'],['a dish that my father often cooks','아버지가 자주 요리하시는 음식',['아버지가 자주 사시는 음식','음식을 자주 요리하시는 아버지'],'앞에 있는 a dish가 꾸밈을 받아요.'],['to get more','더 가져가기 위해',['더 가져간 뒤에','더 가져가지 않고'],'to + 동사원형 ~하기 위해'],['to prepare the rice','밥을 준비하기 위해',['밥을 준비한 뒤에','밥을 준비하지 않고'],'to + 동사원형 ~하기 위해'],['to cool my mouth','입을 식히기 위해',['입을 식힌 뒤에','입을 식히지 않고'],'to + 동사원형 ~하기 위해'],['to make tortillas','토르티야를 만들기 위해',['토르티야를 만든 뒤에','토르티야를 만들지 않고'],'to + 동사원형 ~하기 위해']].map(([q,a,w,n])=>mc(q,a,w,n,'무슨 뜻일까요?')),
 lorder:()=>[['우리가 만든 김밥',['the gimbap','that','we made'],'꾸밈을 받는 말이 먼저, that 뒤에 ‘누가 + 하다’가 와요.'],['그가 찍은 사진',['a picture','which','he took'],'사물 + which + 누가 + 하다'],['입을 식히기 위해',['to','cool','my mouth'],'to + 동사원형 ~하기 위해'],['그녀가 부른 노래',['the song','that','she sang'],'사물 + that + 누가 + 하다'],['이것은 내가 만든 케이크이다.',['This is','the cake','that','I made'],'the cake를 that I made가 꾸며요.'],['나는 빵을 사기 위해 가게에 갔다.',['I','went to the store','to buy','bread'],'to buy bread 빵을 사기 위해']].map(([q,t,n])=>or(q,t.join(' '),t,n)),
 lright:()=>[
  mc('우리가 만든 김밥\nthe gimbap ____ we made','that',['who'],'김밥은 사물이에요. who는 사람에게 써요.','알맞은 말은?'),
  mc('그가 찍은 사진\na picture which ____','he took',['he took it'],'which가 사진을 대신하니까 it을 또 쓰지 않아요.','알맞은 말은?'),
  mc('아버지가 자주 요리하시는 음식\na dish that my father often ____','cooks',['cook'],'my father는 he로 바꿀 수 있어서 cooks예요.','알맞은 말은?'),
  mc('우리는 밥을 준비하기 위해 일찍 일어났다.\nWe got up early ____ the rice.','to prepare',['prepared'],'to + 동사원형 ~하기 위해','알맞은 말은?'),
  mc('몇몇 친구는 더 가져가려고 다시 왔다.\nSome friends came back ____ more.','to get',['to got'],'to 뒤에는 동사의 원래 모양을 써요.','알맞은 말은?'),
  mc('김밥을 신선하게 유지하기 위해\n____ the rolls fresh','To keep',['Kept'],'To + 동사원형은 문장 맨 앞에도 올 수 있어요.','알맞은 말은?')],
 hform:()=>[['celebrate 기념하다 → 기념, 축하 (명사)','celebration'],['decorate 장식하다 → 장식 (명사)','decoration'],['tradition 전통 → 전통적인 (형용사)','traditional'],['color 색 → 색이 다채로운 (형용사)',['colorful','colourful']],['popular 인기 있는 → 인기 (명사)','popularity'],['different 다른 → 차이 (명사)','difference']].map(([q,a])=>ty(q,a,'','형태를 바꿔 써요')),
 hword:()=>shuf(ALL).slice(0,40).map(wl),
 htest:()=>shuf(ALL).slice(0,30).map(wl),
 hfill:()=>Qs.fill().map((q,i)=>{const w=word(q.a);return i<11?ty(q.q,q.a==='spicy'?['spicy','hot']:q.a,w.n,'우리말 뜻: '+w.ko):ty(q.q,q.a,w.ko,'영어 풀이에 맞는 낱말을 써요','글자 수  '+len(q.a));}),
 hdfill:()=>Qs.dfill().map(noh),
 hdwrite:()=>[['나는 그 새우튀김이 아주 인기 있다고 들었어. (heard, the fried shrimp)',['I heard the fried shrimp is very popular.','I heard that the fried shrimp is very popular.','I heard the fried shrimp was very popular.','I heard that the fried shrimp was very popular.']],['그것은 음료와 함께 나와. (come with, a drink)','It comes with a drink.'],['우리는 한 시간 동안 기다려야 할지도 몰라. (may, have to)',['We may have to wait for an hour.','We may have to wait an hour.','We may have to wait for one hour.','We may have to wait one hour.']],['미안하지만 그건 맞지 않아. (afraid, that, right)',['I’m afraid that’s not right.','I am afraid that is not right.','I’m afraid that is not right.','I am afraid that’s not right.','I’m afraid that isn’t right.','I am afraid that isn’t right.','I’m afraid that it’s not right.','I’m afraid that it is not right.','I am afraid that it is not right.','I am afraid that it’s not right.','I’m afraid that it isn’t right.','I am afraid that it isn’t right.']],['나는 지리를 잘 못해. (good, geography)',['I’m not good at geography.','I am not good at geography.']],['네 노트북 컴퓨터를 말하는 거야? (mean)','Do you mean your laptop?']].map(([q,a])=>ty(q,a,'','괄호 안의 말을 써서 문장을 완성해요')),
 hpwrite:()=>Qs.pwrite().concat([
  ty('Where is Carlos from?',['He is from Mexico.','He’s from Mexico.','Carlos is from Mexico.','From Mexico.','Mexico.'],'Carlos, an exchange student from Mexico, brought tortillas.','질문에 영어로 답하세요'),
  ty('Where did Carlos take the picture?',['He took it in his grandmother’s kitchen.','He took the picture in his grandmother’s kitchen.','Carlos took it in his grandmother’s kitchen.','Carlos took the picture in his grandmother’s kitchen.','In his grandmother’s kitchen.','In Carlos’s grandmother’s kitchen.'],'a picture which he took in her kitchen','질문에 영어로 답하세요'),
  ty('카를로스가 만든 소스는 아주 매웠다. (the sauce, that, very)',['The sauce that Carlos made was very spicy.','The sauce that Carlos made was very hot.'],'that Carlos made가 The sauce를 꾸미고, 문장의 동사는 was예요.','우리말에 맞게 쓰세요'),
  ty('내년에 나는 아버지가 자주 요리하시는 음식을 가져올 것이다. (next year, a dish, that, my father)',['Next year, I’ll bring a dish that my father often cooks.','Next year, I will bring a dish that my father often cooks.','I’ll bring a dish that my father often cooks next year.','I will bring a dish that my father often cooks next year.','Next year, I’m going to bring a dish that my father often cooks.','Next year, I am going to bring a dish that my father often cooks.','Next year, I’ll bring a dish that my father cooks often.','Next year, I will bring a dish that my father cooks often.'],'주어가 my father라서 cooks예요.','우리말에 맞게 쓰세요')]),
 hkey:()=>Qs.key().map(noh),
 hgram:()=>[
  mc('어법상 틀린 문장은?','This is the watch which I lost it last week.',['The movie that we watched was sad.','I know the girl that he met.','She likes the hat which I made.'],'which가 the watch를 대신하므로 lost 뒤의 it을 빼야 해요.','심화'),
  mc('that의 쓰임이 나머지와 다른 것은?','I know that she likes music.',['I like the bag that she bought.','The cake that we ate was sweet.','This is the letter that he wrote.'],'앞에 꾸밈을 받는 명사가 없고, ‘~라는 것’이라는 뜻의 접속사예요.','심화'),
  mc('to부정사의 쓰임이 나머지와 다른 것은?','I want to visit Mexico.',['She studied hard to pass the test.','He ran fast to catch the bus.','They went out to see the stars.'],'want의 목적어로 ‘방문하는 것’이라는 뜻이에요. 나머지는 ‘~하기 위해’예요.','심화'),
  mc('The cookies that my sister ____ every week ____ delicious.','bakes – are',['bake – are','bakes – is','bake – is'],'bakes의 주어는 my sister(단수), 문장의 주어는 The cookies(복수)예요.','빈칸에 차례로 알맞은 것은?'),
  mc('which를 생략할 수 없는 것은?','I know a shop which sells old books.',['I lost the pen which you gave me.','The photo which he took was funny.','These are the shoes which I want.'],'which 바로 뒤에 동사가 오는 주격 관계대명사는 생략할 수 없어요.','심화'),
  mc('To keep the milk ____, I put it in a cool box.','fresh',['freshly','freshness','to fresh'],'keep + 목적어 + 형용사 ~을 …하게 유지하다','빈칸에 알맞은 것은?')],
 hgwrite:()=>Qs.gwrite().concat([
  ty('I found the key. You lost it. (which)','I found the key which you lost.','it을 빼고 which를 써요.','관계대명사로 두 문장을 연결하세요'),
  ty('The bag is heavy. She is carrying it. (that)',['The bag that she is carrying is heavy.','The bag that she’s carrying is heavy.'],'The bag 바로 뒤에 that she is carrying을 넣어요.','관계대명사로 두 문장을 연결하세요'),
  ty('네가 요리한 음식은 맛있었다. (the food, that, cook, delicious)','The food that you cooked was delicious.','that you cooked가 The food를 꾸미고, 문장의 동사는 was예요.','우리말에 맞게 쓰세요'),
  ty('나는 엄마를 돕기 위해 일찍 일어났다. (get up, help, my mom)',['I got up early to help my mom.','To help my mom, I got up early.','I got up early in order to help my mom.','In order to help my mom, I got up early.'],'to help ‘돕기 위해’ (목적)','우리말에 맞게 쓰세요')])
});
const PICK=`# 우리 모둠의 김밥
Last Friday, our class [holds/held*] a World Food Day. Each [group*/groups] brought a dish that they wanted to share. Our group made gimbap, a dish [who/which*] Koreans often take on picnics. We got up early [to prepare*/prepared] the rice and vegetables. To keep the rolls [fresh*/freshly], we put them in a cool box. The gimbap that we made [were/was*] not perfect, but everyone liked it. Some friends came back [to get*/got] more.
# 카를로스의 토르티야
Carlos, an exchange student from Mexico, [brings/brought*] tortillas. Tortillas are a thin, flat bread that many people in Mexico [eats/eat*] every day. “My grandmother [uses*/use] corn to make them,” he said. He showed [to us/us*] a picture which he took in her kitchen. We filled the tortillas [of/with*] beans, meat, and vegetables. The sauce that Carlos made was very spicy, so I drank milk [to cool*/cooled] my mouth. We used [different*/difference] ingredients, but we all enjoyed the food together. Next year, I’ll [brought/bring*] a dish that my father often cooks.`;
const BLANK=`# 우리 모둠의 김밥
Last Friday, our [class] held a World Food Day. Each group brought a dish that they [wanted] to [share]. Our group made gimbap, a dish which [Koreans] often take on [picnics]. We got up [early] to prepare the [rice] and vegetables. To keep the [rolls] fresh, we put them in a cool [box]. The gimbap that we made was not [perfect], but everyone liked it. Some friends came [back] to get more.
# 카를로스의 토르티야
Carlos, an exchange [student] from Mexico, brought tortillas. Tortillas are a [thin], flat [bread] that many people in Mexico eat every day. “My grandmother uses [corn] to make them,” he said. He showed us a picture which he took in her [kitchen]. We filled the tortillas with [beans], meat, and vegetables. The sauce that Carlos made was very [spicy], so I drank milk to cool my [mouth]. We used different [ingredients], but we all enjoyed the food together. Next year, I’ll bring a dish that my [father] often cooks.`;
const HBLANK=['[held] a World|held a World','a dish [which] [|a dish which [','to [prepare] the|to prepare the','[rolls] [fresh], we|[rolls] fresh, we','a picture [which] he took|a picture which he took','He [showed] us|He showed us','We [filled] the|We filled the','I [drank] milk|I drank milk','all [enjoyed] the|all enjoyed the','often [cooks].|often cooks.'].reduce((t,x)=>{const [a,b]=x.split('|');return t.replace(b,a);},BLANK);
const FIX=`# 지문 1 · 지난 금요일에 있었던 일이에요 · 어법상 틀린 곳 네 군데
Last Friday, our class held a World Food Day. Each group brought a dish that they [wants=wanted/want=지난 금요일의 일이므로 과거형 wanted가 가장 자연스럽다] to share. Our group made gimbap, a dish which Koreans often [take it=take=which가 있으므로 목적어를 또 쓰지 않는다] on picnics. We [get=got=다음 문장도 과거의 일] up early to prepare the rice and vegetables. To keep the rolls fresh, we put them in a cool box. The gimbap that we made was not perfect, but everyone [likes=liked=과거의 일] it. Some friends came back to get more.
# 지문 2 · 어법상 틀린 곳 세 군데와 내용이 맞지 않는 낱말 세 개
Carlos, an exchange student from Mexico, brought tortillas. Tortillas are a [thick=thin=얇은 빵], flat bread that many people in Mexico eat every day. “My grandmother uses [rice=corn=옥수수] [make=to make=목적의 to부정사] them,” he said. He showed us a picture which he took in her kitchen. We [filling=filled=문장의 동사가 필요하다] the tortillas with beans, meat, and vegetables. The sauce [who=that/which=사물을 꾸민다] Carlos made was very [sweet=spicy=매운 소스], so I drank milk to cool my mouth. We used different ingredients, but we all enjoyed the food together. Next year, I’ll bring a dish that my father often cooks.`;

/* ===== 단계 ===== */
const MID=[
{t:'어휘',d:'워크북 2~7쪽 · 60개',s:[
 ['단어 보기','발음을 듣고 뜻을 가려 봐요','2~4쪽',()=>vList()],
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~4쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','5쪽',()=>pairs(SYN)],
 ['뜻 보고 쓰기','첫 글자를 보고 영어로 써요 · 21문제','6~7쪽',()=>quiz('write')],
 ['문장·영어 풀이','문장과 영영풀이에 맞는 낱말을 골라요 · 19문제','3~7쪽',()=>quiz('fill')],
 ['어휘 시험','80점이면 통과 · 20문제','전체',()=>quiz('vtest',80)]]},
{t:'대화문',d:'새로 쓴 대화 2개',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['핵심 표현','들은 말을 전하고, 잘못 안 것을 바로잡는 말 · 4문제','새로 씀',()=>quiz('dexp')],
 ['대화 빈칸','들은 말을 써요 · 8문제','새로 씀',()=>quiz('dfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화문 시험','80점이면 통과 · 10문제','새로 씀',()=>quiz('dtest',80)]]},
{t:'본문',d:'World Food Day · 워크북 10~14·18쪽',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','11·13쪽',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','10쪽',()=>quiz('flow')],
 ['끊어 읽고 해석하기','빗금대로 끊어 읽고 우리말을 맞춰요 · 6문제','12·14쪽',()=>quiz('chunk')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','12·14쪽',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 4문제','12·14쪽',()=>quiz('pwrite')],
 ['지문 빈칸 완성','첫 글자를 보고 21곳을 채워요','18쪽',()=>blank()]]},
{t:'문법',d:'목적격 관계대명사 · 목적의 to부정사 · 워크북 15~17쪽',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','11·13·16쪽',()=>gram()],
 ['지문 속 핵심문법','지문에서 찾아 완성해요 · 8문제','16쪽',()=>quiz('key')],
 ['어법 고르기','지문을 읽으며 15곳을 골라요','15쪽',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','17쪽',()=>fix()],
 ['문법 서술형','문장 연결하기와 영작 · 4문제','12·14·16쪽',()=>quiz('gwrite')]]}];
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
{t:'본문',d:'World Food Day · 내용 파악 위주',s:[
 ['듣고 읽기','문장마다 해석을 봐요','11·13쪽',()=>read()],
 ['흐름 잡기','누가 무엇을 왜 했는지 · 5문제','10쪽',()=>quiz('lflow')],
 ['끊어 읽고 해석하기','우리말 조각을 순서대로 눌러요 · 6문제','12·14쪽',()=>quiz('chunk')],
 ['문장 뜻 고르기','셋 가운데 알맞은 뜻을 골라요 · 8문제','11·13쪽',()=>quiz('lsent')],
 ['내용 확인','○✕로 답해요 · 8문제','12·14쪽',()=>quiz('lcheck')]]},
{t:'문법',d:'쓰지 않고 고르고 순서 맞추기',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','11·13·16쪽',()=>gram()],
 ['무슨 뜻일까','꾸미는 말과 ‘~하기 위해’의 뜻을 골라요 · 8문제','16쪽 활용',()=>quiz('lphr')],
 ['순서 맞추기','낱말 조각을 눌러 말을 만들어요 · 6문제','16쪽 활용',()=>quiz('lorder')],
 ['맞는 말 고르기','둘 가운데 하나를 골라요 · 6문제','15쪽',()=>quiz('lright')]]}];
/* 상: 첫 글자 힌트 없이, 문장 쓰기와 심화 문제를 더함 */
const HI=[
{t:'어휘',d:'60개 전부 · 첫 글자 힌트 없음',s:[
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~4쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','5쪽',()=>pairs(SYN)],
 ['형태 바꾸기','명사형·형용사형으로 바꿔 써요 · 6문제','5쪽',()=>quiz('hform')],
 ['뜻 보고 쓰기','글자 수만 보고 써요 · 40문제','2~7쪽',()=>quiz('hword')],
 ['문장·영어 풀이 쓰기','보기 없이 직접 써요 · 19문제','3~7쪽',()=>quiz('hfill')],
 ['어휘 시험','쓰기 30문제 · 90점이면 통과','전체',()=>quiz('htest',90)]]},
{t:'대화문',d:'대화 2개 · 문장 쓰기까지',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['대화 빈칸','힌트 없이 써요 · 8문제','새로 씀',()=>quiz('hdfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화 영작','우리말을 보고 문장을 써요 · 6문제','새로 씀',()=>quiz('hdwrite')],
 ['대화문 시험','10문제 · 90점이면 통과','새로 씀',()=>quiz('dtest',90)]]},
{t:'본문',d:'World Food Day · 서술형 강화',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','11·13쪽',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','10쪽',()=>quiz('flow')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','12·14쪽',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 8문제','12·14쪽+새로 씀',()=>quiz('hpwrite')],
 ['지문 빈칸 완성','힌트 없이 31곳을 채워요','18쪽 확장',()=>blank(true)]]},
{t:'문법',d:'목적격 관계대명사 · 목적의 to부정사 · 심화',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','11·13·16쪽',()=>gram()],
 ['지문 속 핵심문법','힌트 없이 완성해요 · 8문제','16쪽',()=>quiz('hkey')],
 ['어법 고르기','지문을 읽으며 15곳을 골라요','15쪽',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','17쪽',()=>fix()],
 ['심화 문제','시험에 나오는 어려운 유형 · 6문제','새로 씀',()=>quiz('hgram')],
 ['문법 서술형','문장 연결하기와 영작 · 8문제','12·14·16쪽+새로 씀',()=>quiz('hgwrite')]]}];
const LV={lo:{n:'🌱 하 · 기초',st:LO,m:'단어 30개 · 영어 쓰기 없음 · 통과 70점'},mid:{n:'🌿 중 · 기본',st:MID,m:'단어 60개 · 첫 글자 힌트를 보고 쓰기 · 통과 80점'},hi:{n:'🌳 상 · 심화',st:HI,m:'단어 60개 · 힌트 줄이고 문장 쓰기 추가 · 통과 90점'}};
const total=l=>LV[l].st.flatMap(x=>x.s).reduce((n,y)=>{const f=y[3].toString(),m=f.match(/quiz\('(\w+)'/);return n+(m?Qs[m[1]]().length:/blank\(true/.test(f)?31:/blank/.test(f)?21:/pick/.test(f)?15:/fix/.test(f)?10:/pairs\(\[/.test(f)?15:/pairs/.test(f)?10:0);},0);
const SYN=[['뜻이 같은 말',[['gather','come together'],['spicy','hot'],['grave','tomb'],['pass away','die'],['be famous for','be well-known for']]],['뜻이 반대인 말',[['hungry','full'],['thin','thick'],['true','false'],['remember','forget'],['beginning','end']]]];
const GRAM=`<div class="card"><b>핵심문법 ① 목적격 관계대명사 which / that</b><div class="gr"><b>명사 + which/that + 주어 + 동사</b><br>관계대명사가 뒤 문장의 목적어 역할을 해요. 그래서 뒤에 목적어를 또 쓰지 않아요.</div><p>○ <b>the gimbap that we made</b> 우리가 만든 김밥<br>✕ the gimbap that we made it</p><p>· 사물·동물: which / that &nbsp; · 사람: who(m) / that</p><p>목적격 관계대명사는 생략할 수 있어요.<br><b>The song (that) she sang was good.</b> 그녀가 부른 노래는 좋았다.</p><p>which/that 바로 뒤에 동사가 오면 주격이라서 생략할 수 없어요.<br><b>a dish that looks good</b> 맛있어 보이는 음식</p></div>
 <div class="card"><b>핵심문법 ② 목적을 나타내는 to부정사</b><div class="gr"><b>to + 동사원형</b> ~하기 위해, ~하려고<br>문장 앞이나 뒤에 올 수 있어요. in order to로 바꿀 수 있어요.</div><p><b>We got up early to prepare the rice.</b> 우리는 밥을 준비하기 위해 일찍 일어났다.</p><p><b>To keep the rolls fresh, we put them in a cool box.</b> 김밥을 신선하게 유지하기 위해 우리는 그것을 아이스박스에 넣었다.</p><p>구별하기: <b>They wanted to share a dish.</b>의 to share는 ‘나누는 것을’이라는 뜻이라 목적이 아니에요.</p></div>`;
/* 음원: 단어 w00~, 대화 d0-0~, 본문 s00~ (차례대로) */
const AUDIO={};const no=i=>String(i).padStart(2,'0');
ALL.forEach((w,i)=>AUDIO[w.en]='w'+no(i));D.forEach((d,i)=>d.l.forEach((x,k)=>AUDIO[x[1]]=`d${i}-${k}`));S.forEach((x,i)=>AUDIO[x[0]]='s'+no(i));
return { W, D, S, Qs, PICK, BLANK, HBLANK, FIX, GRAM, SYN, LV, total, groups, AUDIO, audioBase: 'naesin-audio/m2-mirae2/' };
} });
