/* 심쿵에듀 내신대비 단원 자료: 천재(조수경) 고1 공통영어1 2과
   우리 워크북 「고1 천재(조수경) 2과」의 단어와, 같은 주제·문법으로 새로 쓴 지문(The Hat with the Wrong Name)·대화문·문제예요. 교과서 원문은 넣지 않아요.
   화면은 naesin-study.js 가 그려요. */
'use strict';
window.NS_PACKS = window.NS_PACKS || [];
NS_PACKS.push({ id: 'chun-h1-2', book: '천재(조수경)', grade: '고1', lesson: '2과', title: '허락 구하기·관심 말하기 · 패션 아이템의 이름에 담긴 이야기', passage: 'The Hat with the Wrong Name · 이름이 잘못 붙은 모자',
  book_parts: { 어휘: [2, 3, 4, 5], 대화문: [6, 7], 문법: [8, 9], 본문: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30] }, make(E) {
const { shuf, mc, ox, ty, or, wr, vList, memo, pairs, quiz, talk, read, blank, gram, pick, fix } = E;
const W = [
['본문 어휘 ①',2,`cover|덮다, 가리다|a cover 덮개
put on|입다, 신다|↔ take off
take off|벗다|비행기가 ‘이륙하다’도 take off
indicate|나타내다, 가리키다|indication 표시
transform|바꾸다, 변형하다|turn A into B와 비슷한 뜻
functional|기능적인, 실용적인|function 기능
luxurious|고급스러운|luxury 사치, 고급품
own|가지고 있다, 소유하다|owner 주인
athletic|운동의, 운동용의|athlete 운동선수
specifically|특별히, 구체적으로|specific 특정한
be derived from|~에서 유래하다|= come from
term|용어, 말|‘학기, 기간’이라는 뜻도 있다
due to|~ 때문에|due to + 명사 / due to the fact that + 절
sole|밑창|같은 소리 soul 영혼
rubber|고무|rubber gloves 고무장갑
allow|할 수 있게 하다, 허락하다|allow + 목적어 + to부정사
leather|가죽|a leather belt 가죽 허리띠
traditional|전통적인|tradition 전통
loose|헐렁한, 느슨한|lose(잃다)와 구별
at least|적어도|↔ at most 많아야
tough|질긴, 튼튼한|‘힘든’이라는 뜻도 있다
cotton|면, 목화|cotton candy 솜사탕`],
['본문 어휘 ②',3,`trade|무역; 거래하다|trader 상인
merchant|상인|= trader
goods|상품, 물건|항상 복수형으로 쓴다
throughout|~의 전역에, 곳곳에|throughout the year 일 년 내내
be suited to|~에 적합하다|= be suitable for
be known as|~라고 알려지다|be known for ~로 유명하다
formal|격식 있는|↔ informal 격식 없는
dress code|복장 규정|code 규정, 암호
require|요구하다, 필요로 하다|requirement 요구 사항
community|지역 사회, 주택 단지|a gated community 출입 통제 주택지
occasion|행사, 경우, 때|on formal occasions 격식 있는 자리에서
show up|나타나다|= appear
fascinated|매료된|fascinating 매력적인
tailor|재단사, 양복장이|tailor-made 맞춤의
consider|여기다, 생각하다|be considered ~로 여겨지다
replace|대신하다, 대체하다|replacement 교체, 대체품
ironic|역설적인, 모순적인|irony 역설
originally|원래, 처음에는|original 원래의
ancient|고대의, 아주 오래된|↔ modern 현대의
shortened|줄인, 짧아진|short – shorten – shortened
origin|기원, 유래|name origin 이름의 유래
various|다양한|variety 다양성`],
['대화문 표현','6~7',`be interested in|~에 관심이 있다|= have an interest in / in 뒤에 명사나 동명사
mind|꺼리다, 싫어하다|Do you mind if I ~? 내가 ~해도 될까?
try on|입어 보다, 신어 보다|try it on 그것을 입어 보다
fitting room|탈의실|옷 가게에서 옷을 입어 보는 곳
fit|(크기가) 맞다|fit me well 나에게 잘 맞다
size|크기, 치수|a larger size 더 큰 치수
be made of|~로 만들어지다|be made of paper 종이로 만들어지다
fishing net|(고기 잡는) 그물|fishing 낚시, 고기잡이
recycled|재활용된|recycle 재활용하다
eco-friendly|친환경적인|eco- 환경의
throw away|버리다|throw – threw – thrown
fix|고치다|= repair
flea market|벼룩시장|flea 벼룩
collect|모으다|collection 수집품
return|돌려주다|‘돌아오다’라는 뜻도 있다
take pictures|사진을 찍다|= take photos
next to|~의 옆에|= beside
floor|(건물의) 층|‘바닥’이라는 뜻도 있다
after school|방과 후에|before school 학교 가기 전에
over there|저쪽에, 저기에|over here 이쪽에`]
].map(([t,p,s])=>({t,p,w:s.split('\n').map(l=>{const [en,ko,n]=l.split('|');return {en,ko,n};})}));
const ALL = W.flatMap(g=>g.w);

const D = [
{t:'연극 의상 빌리기',f:'허락 구하기 · 관심 말하기',l:[
 ['Junho','Emma, is it okay if I borrow this hat for our class play?','엠마, 우리 반 연극에 쓸 이 모자를 빌려도 될까?'],
 ['Emma','Sure, but it’s made of paper, so please be careful. What’s your role?','그럼. 그런데 종이로 만든 거니까 조심해 줘. 네 역할은 뭐야?'],
 ['Junho','I’m a merchant who sells goods all over the world.','나는 전 세계에서 물건을 파는 상인이야.'],
 ['Emma','Then you should try on this long coat, too. I made it from two old jackets.','그러면 이 긴 코트도 입어 보는 게 좋겠어. 내가 낡은 재킷 두 벌로 만든 거야.'],
 ['Junho','Really? It looks brand new! Do you often make costumes like this?','정말? 완전히 새것 같아! 이런 의상을 자주 만들어?'],
 ['Emma','Yes, I do. I’m interested in turning old clothes into something new.','응, 자주 만들어. 나는 헌 옷을 새로운 것으로 바꾸는 데 관심이 있어.'],
 ['Junho','What a cool hobby! When should I return the coat?','정말 멋진 취미다! 코트는 언제 돌려주면 돼?'],
 ['Emma','Next Monday is fine. Just don’t throw away the buttons if they come off.','다음 주 월요일이면 돼. 단추가 떨어지면 버리지만 말아 줘.']]},
{t:'구두 공방에서',f:'허락 구하고 답하기 · 관심 말하기',l:[
 ['Mia','Hi, Mr. Cole. Do you mind if I take pictures of your workshop?','안녕하세요, 콜 아저씨. 아저씨 작업실 사진을 찍어도 될까요?'],
 ['Mr. Cole','Not at all. Are you working on a school project?','그럼, 괜찮아. 학교 과제를 하고 있니?'],
 ['Mia','Yes, I am. I’m interested in how leather shoes are made.','네, 맞아요. 저는 가죽 신발이 어떻게 만들어지는지에 관심이 있어요.'],
 ['Mr. Cole','Good timing! This pair belongs to a tailor, and I’m replacing the soles now.','마침 잘 왔구나! 이 신발은 어느 재단사의 것인데, 지금 밑창을 바꾸고 있어.'],
 ['Mia','The owner must love these shoes. Most people just buy new ones.','주인이 이 신발을 정말 좋아하나 봐요. 대부분은 그냥 새것을 사잖아요.'],
 ['Mr. Cole','That’s true. With new soles, they’ll last at least five more years.','맞아. 밑창을 새로 달면 적어도 5년은 더 신을 수 있어.'],
 ['Mia','Amazing! Is it okay if I touch the leather?','놀라워요! 가죽을 만져 봐도 될까요?'],
 ['Mr. Cole','Of course. It feels tough, but it gets softer over time.','물론이지. 질긴 느낌이 들지만, 시간이 지나면 더 부드러워진단다.']]}];

const S = [
['At a flea market last spring, Seoyun bought a white straw hat, which fit her perfectly.','지난봄 벼룩시장에서 서연은 하얀 밀짚모자를 하나 샀는데, 그것은 그녀에게 꼭 맞았다.',', which가 앞의 a white straw hat을 덧붙여 설명한다 / fit은 과거형도 fit',2],
['The seller called it a Panama hat, but the label inside said, “Made in Ecuador.”','파는 사람은 그것을 파나마모자라고 불렀지만, 안쪽 라벨에는 ‘에콰도르에서 만듦’이라고 적혀 있었다.','call A B A를 B라고 부르다 / label 상표, 라벨'],
['The fact that the name and the label did not match made her curious.','이름과 라벨이 서로 맞지 않는다는 사실은 그녀를 궁금하게 했다.','that절이 The fact의 내용을 설명한다. 문장의 동사는 made / make + 목적어 + 형용사',1],
['That night, she searched for the origin of the name and found a surprising story.','그날 밤 그녀는 그 이름의 유래를 찾아보았고, 놀라운 이야기를 발견했다.','search for ~을 찾다 / surprising 놀라게 하는, 놀라운'],
['In Ecuador, people have woven these hats by hand for hundreds of years, using the thin leaves of a local plant.','에콰도르에서는 사람들이 그 지역 식물의 얇은 잎을 써서 수백 년 동안 이 모자를 손으로 짜 왔다.','have woven 지금까지 짜 왔다 (weave – wove – woven) / using ~을 쓰면서: 분사구문'],
['In the 19th century, merchants sent the hats to Panama, which many travelers crossed on their way to California.','19세기에 상인들은 그 모자를 파나마로 보냈는데, 그곳은 많은 여행자가 캘리포니아로 가는 길에 지나는 곳이었다.',', which가 Panama를 덧붙여 설명한다. crossed의 목적어 역할 / on one’s way to ~로 가는 길에',2],
['Due to the fact that many buyers first saw the hats there, they began to call them Panama hats.','많은 구매자가 그 모자를 그곳에서 처음 보았다는 사실 때문에, 그들은 그것을 파나마모자라고 부르기 시작했다.','due to the fact that + 주어 + 동사 ~라는 사실 때문에 / there = in Panama',1],
['It is ironic that one of Ecuador’s most famous products carries the name of another country.','에콰도르의 가장 유명한 물건 중 하나가 다른 나라의 이름을 달고 있다는 것은 역설적이다.','It은 가주어, that ~이 진짜 주어 / one of + 최상급 + 복수 명사가 주어 → 단수 동사 carries'],
['Fascinated by the story, Seoyun then studied the cardigan, which is a sweater that opens down the front.','그 이야기에 매료된 서연은 이어서 카디건을 조사했는데, 카디건은 앞이 열리는 스웨터이다.','Fascinated by ~에 매료되어: 분사구문 / , which는 the cardigan을 덧붙여 설명한다',2],
['The word comes from the Earl of Cardigan, who was a British army officer in the 1850s.','그 낱말은 카디건 백작에게서 왔는데, 그는 1850년대에 영국의 육군 장교였다.','사람을 덧붙여 설명할 때는 , who를 쓴다 / earl 백작',2],
['People say that he wore a knitted wool jacket during a war, which made the style popular in Britain.','사람들은 그가 전쟁 중에 털실로 짠 재킷을 입었고, 그것이 영국에서 그 스타일을 인기 있게 만들었다고 말한다.',', which가 앞의 내용 전체(he wore ~ a war)를 받는다 / say 뒤의 that은 ‘~라고’',2],
['Seoyun loved the idea that everyday clothes could hold pieces of history.','서연은 일상의 옷이 역사의 조각들을 담고 있을 수 있다는 생각이 아주 마음에 들었다.','that절이 the idea의 내용을 설명한다 / hold 담다',1],
['However, she was disappointed by the fact that few of her classmates knew these stories.','하지만 그녀는 반 친구 중에 이런 이야기를 아는 사람이 거의 없다는 사실에 실망했다.','that절이 the fact의 내용을 설명한다 / few 거의 없는 (셀 수 있는 명사)',1],
['So she planned a small exhibition called “Names We Wear,” which opened in the school library in May.','그래서 그녀는 ‘우리가 입는 이름들’이라는 작은 전시회를 계획했고, 그것은 5월에 학교 도서관에서 열렸다.','called ~라고 불리는 / , which가 a small exhibition을 덧붙여 설명한다 / exhibition 전시회',2],
['Next to each item, she placed a card that explained where its name had come from.','물건마다 그 옆에, 그녀는 그 이름이 어디에서 왔는지 설명하는 카드를 놓았다.','that 주격 관계대명사 / where + 주어 + 동사: 간접의문문의 어순'],
['The news that a student had prepared the whole exhibition by herself surprised even the teachers.','한 학생이 전시회 전체를 혼자서 준비했다는 소식은 선생님들까지도 놀라게 했다.','that절이 The news의 내용을 설명한다. 문장의 동사는 surprised / had prepared 과거완료',1],
['Seoyun still wears the hat, which reminds her of the fact that even ordinary names have stories to tell.','서연은 여전히 그 모자를 쓰는데, 그것은 그녀에게 평범한 이름에도 들려줄 이야기가 있다는 사실을 떠올리게 한다.','핵심문법 두 가지가 모두 들어 있는 문장 / remind A of B A에게 B를 떠올리게 하다',3]];

const word=en=>ALL.find(w=>w.en===en);
/* 첫 글자나 글자 수 힌트에 맞는 다른 낱말도 정답으로 받아요 */
const SAME={cover:['conceal'],athletic:['sporting'],throughout:['everywhere'],specifically:['specially','particularly'],term:['word'],loose:['baggy','slack'],tough:['solid','hardy'],goods:['items','stuff'],'be suited to':['be suitable to'],'show up':['turn up'],fascinated:['captivated'],ironic:['ironical'],ancient:['antique','archaic'],origin:['source'],various:['varied','diverse'],mind:['hate'],'eco-friendly':['environmentally friendly','environment-friendly'],'take pictures':['take photos','take photographs','take a picture','take a photo'],floor:['story','storey','level']};
const more=(q,w)=>({...q,a:[].concat(q.a,SAME[w.en]||[])}), wk=w=>more(wr(w.ko,w.en),w);
/* 말 조각을 이어 인정하는 답을 모두 만들어요 */
const all=(...p)=>p.reduce((r,b)=>r.flatMap(x=>b.map(y=>(x+' '+y).trim())),['']);
const IM=['I’m','I am'];
const Qs = {
 write:()=>'transform|functional|luxurious|own|specifically|be derived from|due to|allow|traditional|at least|merchant|throughout|formal|require|occasion|show up|fascinated|replace|ironic|origin|various'.split('|').map(e=>wk(word(e))),
 fill:()=>{const g=(L,box)=>L.map(([q,a])=>mc(q,a,shuf(box.filter(b=>b!==a)).slice(0,3),'','빈칸에 알맞은 낱말은?'));
  return g([['I lost some weight, so these pants are too ____ for me now.','loose'],['On Seollal, many families play yutnori, a ____ Korean game that is hundreds of years old.','traditional'],['We use ____ language when we write to a principal, not the casual words we use with friends.','formal'],['It is ____ that the fire station burned down.','ironic'],['This bag is not pretty, but it is very ____. It has ten pockets and never gets wet inside.','functional']],['loose','traditional','formal','ironic','functional'])
  .concat(g([['The ____ traveled from town to town, selling spices and silk.','merchant'],['Nobody knows the ____ of this old song. It may have come from Ireland.','origin'],['She wears this dress only on a special ____, such as a wedding.','occasion'],['Everyone in our ____ came out to clean the river near our homes.','community'],['This belt is made of ____ that comes from cows.','leather'],['Car tires are made of ____, so they do not slip easily on the road.','rubber']],['merchant','origin','occasion','community','leather','rubber']),
  g([['to take the place of another person or thing','replace'],['to need something or make it necessary','require'],['to let someone do something','allow'],['to change the form of something completely','transform'],['to be the right size and shape for someone','fit'],['to gather many things of the same kind as a hobby','collect'],['to give something back to its owner','return'],['to get rid of something that you do not want','throw away']],['replace','require','allow','transform','fit','collect','return','throw away']).map(q=>({...q,sub:'영어 풀이에 맞는 낱말은?'})));},
 vtest:()=>{const L=shuf(ALL).slice(0,20);return L.map((w,i)=>i%2?wk(w):mc(w.en,w.ko,shuf(ALL.filter(x=>x.ko!==w.ko)).slice(0,3).map(x=>x.ko),w.n,'알맞은 뜻은?'));},
 dexp:()=>[
  mc('모자를 빌려도 되는지 물을 때','Is it okay if I borrow this hat?',['Did I borrow this hat from you?','Why don’t you borrow this hat?','Are you going to borrow this hat?'],'Is it okay if I + 동사 ~? 내가 ~해도 될까?','알맞은 말은?'),
  mc('의상 만들기에 관심이 있다고 말할 때','I’m interested in making costumes.',['I’m good at making costumes.','I’m tired of making costumes.','I’m afraid of making costumes.'],'I’m interested in + 명사 / 동명사 나는 ~에 관심이 있어.','알맞은 말은?'),
  mc('“Do you mind if I sit next to you?”에 그러라고 허락할 때','Not at all. Go ahead.',['Yes, I do. Please don’t.','Sorry, but this seat is taken.','No, you can’t sit here.'],'mind는 ‘꺼리다’예요. Not at all은 ‘전혀 꺼리지 않는다’, 곧 ‘괜찮다’는 뜻이에요.','알맞은 말은?'),
  mc('Is it okay if I join your team? 과 바꿔 쓸 수 있는 것은?','Can I join your team?',['Can you join my team?','Did I join your team?','When did you join the team?'],'Can I ~? / Do you mind if I ~?도 허락을 구하는 말이에요.','바꿔 쓸 수 있는 말은?')],
 dfill:()=>[
  ty('Emma, is it ____ if I borrow this hat for our class play?',['okay','OK','alright','all right','fine'],'Is it okay if I ~? 내가 ~해도 될까?','엠마, 우리 반 연극에 쓸 이 모자를 빌려도 될까?','o _'),
  ty('It’s ____ of paper, so please be careful.','made','be made of ~로 만들어지다','종이로 만든 거니까 조심해 줘.','m _'),
  ty('You should ____ on this long coat, too.','try','try on 입어 보다','이 긴 코트도 입어 보는 게 좋겠어.','t _'),
  ty('I’m interested in ____ old clothes into something new.',['turning','transforming','changing','converting','making'],'be interested in + 동명사 / turn A into B A를 B로 바꾸다','나는 헌 옷을 새로운 것으로 바꾸는 데 관심이 있어.','t _'),
  ty('When should I ____ the coat?','return','return 돌려주다','코트는 언제 돌려주면 돼?','r _'),
  ty('Do you ____ if I take pictures of your workshop?','mind','Do you mind if I ~? 내가 ~해도 될까요?','아저씨 작업실 사진을 찍어도 될까요?','m _'),
  ty('I’m ____ the soles now.',['replacing','changing'],'replace 바꾸다, 대신하다','지금 밑창을 바꾸고 있어.','r _'),
  ty('With new soles, they’ll last at ____ five more years.','least','at least 적어도','밑창을 새로 달면 적어도 5년은 더 신을 수 있어.','l _')],
 dorder:()=>D.map(d=>({k:'or',col:1,q:d.t,sub:'대화가 자연스럽게 이어지도록 순서대로 눌러요',a:d.l.map(x=>x[0]+': '+x[1]).join('\n'),t:d.l.map(x=>x[0]+': '+x[1]),n:''})),
 dtest:()=>[
  mc('A: Is it okay if I open the window?\nB: ____','Sure, go ahead. It’s hot in here.',['I’m interested in windows.','The window is made of glass.','Yes, I opened it yesterday.'],'허락을 구하는 말에 답해요.','알맞은 대답은?'),
  mc('A: Do you mind if I use your pen?\nB: ____','Not at all. Here you are.',['Yes, I do. Here you are.','Not at all. You can’t use it.','I’m sorry. Go ahead.'],'Not at all은 괜찮다는 뜻이니 펜을 건네주는 말이 이어져요.','알맞은 대답은?'),
  mc('A: I’d like to make bags by hand, but I don’t know how to start.\nB: ____','Why don’t you take a craft class?',['I’m glad you bought a new bag.','You should return the bag today.','That’s why I don’t like bags.'],'하고 싶은 일을 어떻게 시작할지 알려 주는 말이 와야 해요.','알맞은 대답은?'),
  mc('A: ____\nB: No, you can’t. Food is not allowed in the library.','Is it okay if I eat here?',['Are you a good cook?','What did you eat for lunch?','Where is the library?'],'안 된다고 답했으니 허락을 구하는 말이어야 해요.','알맞은 말은?'),
  mc('준호가 연극에서 맡은 역할은?','상인',['재단사','군인','왕'],'I’m a merchant','대화 「연극 의상 빌리기」'),
  mc('엠마가 관심 있는 것은?','헌 옷을 새로운 것으로 바꾸기',['오래된 모자 모으기','연극에서 연기하기','단추 그리기'],'I’m interested in turning old clothes into something new.','대화 「연극 의상 빌리기」'),
  mc('미아가 콜 아저씨에게 가장 먼저 허락을 구한 일은?','작업실 사진 찍기',['구두 신어 보기','가죽 만져 보기','신발 빌리기'],'Do you mind if I take pictures of your workshop?','대화 「구두 공방에서」'),
  mc('콜 아저씨는 밑창을 새로 달면 신발을 얼마나 더 신을 수 있다고 하나요?','적어도 5년',['많아야 5년','적어도 5개월','1년쯤'],'at least five more years','대화 「구두 공방에서」'),
  mc('두 대화에 모두 나오는 말은?','Is it okay if I ~?',['Do you mind if I ~?','Not at all.','Good timing!'],'준호는 모자를 빌려도 되는지, 미아는 가죽을 만져도 되는지 물어요.','두 대화를 떠올려 보세요'),
  mc('I’m interested in ____ old stamps.','collecting',['collect','collected','to collect'],'전치사 in 뒤에는 명사나 동명사가 와요.','알맞은 말은?')],
 flow:()=>[
  mc('서연이 모자를 궁금해한 까닭은 무엇인가요?','이름과 라벨에 적힌 나라가 달라서',['값이 너무 비싸서','크기가 맞지 않아서','안쪽에 라벨이 없어서'],'The fact that the name and the label did not match made her curious.','글의 흐름 ①'),
  mc('파나마모자라는 이름이 생긴 까닭은 무엇인가요?','많은 구매자가 그 모자를 파나마에서 처음 봐서',['파나마 사람들이 그 모자를 처음 만들어서','파나마라는 상인이 그 모자를 팔아서','파나마의 식물로 그 모자를 만들어서'],'모자를 산 사람들이 파나마에서 처음 보고 그렇게 부르기 시작했어요.','글의 흐름 ②'),
  mc('글의 내용이 이어지는 순서로 알맞은 것은?','모자의 이름 → 카디건의 이름 → 전시회',['카디건의 이름 → 모자의 이름 → 전시회','전시회 → 모자의 이름 → 카디건의 이름','모자의 이름 → 전시회 → 카디건의 이름'],'모자 이야기에 매료되어 카디건을 조사하고, 그 뒤에 전시회를 열었어요.','글의 흐름 ③'),
  mc('이 글의 주제로 가장 알맞은 것은?','옷의 이름에 담긴 이야기와 그것을 나눈 학생',['좋은 밀짚모자를 고르는 방법','에콰도르와 파나마가 무역을 시작한 까닭','학교 도서관을 꾸미는 방법'],'서연은 이름의 유래를 찾아보고 전시회로 친구들에게 알렸어요.','글 전체 보기'),
  mc('글쓴이가 하고 싶은 말과 가장 가까운 것은?','평범한 이름에도 이야기가 담겨 있다',['이름은 짧을수록 기억하기 쉽다','오래된 옷일수록 값이 비싸다','옷은 유행에 맞게 입어야 한다'],'even ordinary names have stories to tell','글 전체 보기'),
  ty('Panama hats were first ____ in Ecuador, not in Panama.',['made','manufactured'],'라벨에 적힌 말을 떠올려 보세요.','한 문단으로 요약하기','m _'),
  ty('However, they were named after the place where many ____ first saw them.',['buyers'],'be named after ~의 이름을 따서 이름 지어지다','한 문단으로 요약하기','b _'),
  ty('The name of the cardigan came from a British army ____.','officer','the Earl of Cardigan','한 문단으로 요약하기','o _'),
  ty('Seoyun shared these stories at an ____ in the school library.',['exhibition','exhibit','event'],'exhibition 전시회','한 문단으로 요약하기','e _')],
 chunk:()=>[['The fact / that the name and the label did not match / made her curious.','사실은/이름과 라벨이 서로 맞지 않는다는/그녀를 궁금하게 했다'],['In Ecuador, / people have woven these hats by hand / for hundreds of years, / using the thin leaves of a local plant.','에콰도르에서는/사람들이 이 모자를 손으로 짜 왔다/수백 년 동안/그 지역 식물의 얇은 잎을 써서'],['In the 19th century, / merchants sent the hats to Panama, / which many travelers crossed / on their way to California.','19세기에/상인들은 그 모자를 파나마로 보냈다/그런데 그곳을 많은 여행자가 지나갔다/캘리포니아로 가는 길에'],['Due to the fact / that many buyers first saw the hats there, / they began to call them Panama hats.','사실 때문에/많은 구매자가 그 모자를 그곳에서 처음 보았다는/그들은 그것을 파나마모자라고 부르기 시작했다'],['The word comes / from the Earl of Cardigan, / who was a British army officer / in the 1850s.','그 낱말은 왔다/카디건 백작에게서/그런데 그는 영국의 육군 장교였다/1850년대에'],['Seoyun still wears the hat, / which reminds her of the fact / that even ordinary names / have stories to tell.','서연은 여전히 그 모자를 쓴다/그런데 그것은 그녀에게 사실을 떠올리게 한다/평범한 이름에도/들려줄 이야기가 있다는']].map(([q,a])=>({k:'or',q,a:a.split('/').join(' '),t:a.split('/'),n:a.split('/').join(' / '),sub:'영어 순서대로 우리말을 눌러요'})),
 check:()=>[ox('서연이 산 모자는 서연에게 꼭 맞았다.','○','which fit her perfectly'),ox('모자 안쪽 라벨에는 ‘파나마에서 만듦’이라고 적혀 있었다.','✕','the label inside said, “Made in Ecuador.”'),ox('에콰도르 사람들은 오랫동안 이 모자를 기계로 짜 왔다.','✕','have woven these hats by hand'),ox('19세기에 많은 여행자가 캘리포니아로 가는 길에 파나마를 지나갔다.','○','which many travelers crossed on their way to California'),ox('카디건은 앞이 열리는 스웨터이다.','○','a sweater that opens down the front'),ox('카디건이라는 이름은 영국의 한 가수에게서 왔다.','✕','the Earl of Cardigan, who was a British army officer'),ox('서연의 반 친구들은 대부분 이런 이야기를 알고 있었다.','✕','few of her classmates knew these stories'),ox('서연의 전시회는 5월에 학교 도서관에서 열렸다.','○','opened in the school library in May'),
  mc('The seller called it a Panama hat 에서 it은?','a white straw hat',['the label','the flea market','last spring'],'앞 문장의 a white straw hat','가리키는 말 찾기'),
  mc('many buyers first saw the hats there 에서 there는?','in Panama',['in Ecuador','in California','at a flea market'],'앞 문장의 Panama','가리키는 말 찾기'),
  mc('they began to call them Panama hats 에서 they는?','many buyers',['the hats','the leaves','the names'],'같은 문장 앞쪽의 many buyers','가리키는 말 찾기'),
  mc('which made the style popular in Britain 에서 which가 받는 내용은?','그가 전쟁 중에 털실로 짠 재킷을 입은 것',['영국이 전쟁에서 이긴 것','서연이 카디건을 조사한 것','사람들이 백작의 이름을 바꾼 것'],'앞의 he wore a knitted wool jacket during a war 전체를 받아요.','가리키는 말 찾기'),
  mc('where its name had come from 에서 its가 가리키는 것은?','each item',['the card','the library','the school'],'같은 문장 맨 앞의 each item','가리키는 말 찾기')],
 pwrite:()=>[
  ty('What did the label inside the hat say?',['It said, “Made in Ecuador.”',...all(['It said','The label said','The label inside said','The label inside the hat said','It says',''],['Made in Ecuador.']),...all(['It said','The label said','The label inside the hat said'],['that',''],['the hat was','it was'],['made in Ecuador.'])],'Made in Ecuador.도 정답이에요.','질문에 영어로 답하세요'),
  or('그녀가 우리 반이라는 소식은 나를 기쁘게 했다.','The news that she is in our class made me happy.',['The news','that she','is in our class','made','me','happy'],'that she is in our class가 The news의 내용을 설명해요.'),
  ty('When did Seoyun’s exhibition open?',[...all(['It','The exhibition','Her exhibition','Seoyun’s exhibition'],['opened'],['in May.','in the school library in May.','in May in the school library.','at the school library in May.','in May at the school library.']),'In May.','It was in May.','It was opened in May.'],'In May.도 정답이에요.','질문에 영어로 답하세요'),
  ty('나는 이 모자를 좋아하는데, 그것은 면으로 만들어졌다. (like, this hat, which, make, of cotton)',['I like this hat, which is made of cotton.','I like this hat, which was made of cotton.'],'쉼표를 찍고 which로 덧붙여 설명해요. this hat은 it으로 바꿀 수 있어서 is','우리말에 맞게 쓰세요')],
 key:()=>[[2,['fact that']],[6,['fact that']],[11,['idea that','thought that']],[15,['news that']]].map(([i,x])=>ty(S[i][0].replace(x[0],'____ ____'),x,'명사 + that + 주어 + 동사: that절이 앞 명사의 내용을 설명해요.',S[i][1],x[0].split(' ').map(y=>y[0]+' _').join('  '))).concat([[0,['which fit','which fitted']],[8,['which is']],[9,['who was']],[10,['which made']]].map(([i,x])=>ty(S[i][0].replace(x[0],'____ ____'),x,'쉼표 뒤에서 덧붙여 설명: 사람이면 who, 사물이나 앞의 내용 전체면 which',S[i][1],x[0].split(' ').map(y=>y[0]+' _').join('  ')))),
 gwrite:()=>[
  ty('Because my phone was broken, I could not call you. → Due to the fact로 시작',all(['Due to the fact that my phone was broken, I'],['could not','couldn’t'],['call you.']),'due to the fact that + 주어 + 동사 ~라는 사실 때문에','뜻이 같도록 바꿔 쓰세요'),
  ty('I bought a scarf. It was too long for me. → I bought a scarf로 시작 (which 사용)','I bought a scarf, which was too long for me.','쉼표 + which가 It을 대신하므로 it은 다시 쓰지 않아요.','한 문장으로 바꿔 쓰세요'),
  ty('그가 우리 학교에 다녔다는 사실은 나를 놀라게 했다. (the fact, go to, our school, surprise)',all(['The fact that he'],['went to','had gone to','used to go to'],['our school surprised me.']),'that he went to our school이 The fact를 설명하고, 문장의 동사는 surprised','우리말에 맞게 쓰세요'),
  ty('우리 삼촌은 부산에 사시는데, 재단사이다. (my uncle, who, live, a tailor)',['My uncle, who lives in Busan, is a tailor.','My uncle, who is a tailor, lives in Busan.'],'사람을 덧붙여 설명할 때는 who / My uncle은 he로 바꿀 수 있어서 lives','우리말에 맞게 쓰세요')]
};
const CORE='cover,put on,take off,own,be derived from,due to,allow,leather,traditional,at least,trade,goods,formal,require,show up,fascinated,replace,ironic,origin,various,be interested in,try on,fit,be made of,eco-friendly,throw away,fix,collect,return,take pictures'.split(',');
const core=()=>ALL.filter(w=>CORE.includes(w.en));
const groups=()=>E.lv()!=='lo'?W:W.map(g=>({...g,w:g.w.filter(w=>CORE.includes(w.en))}));
const say3=(w)=>({...mc(w.en,w.ko,shuf(core().filter(x=>x.ko!==w.ko)).slice(0,2).map(x=>x.ko),w.n,'알맞은 뜻은?'),en:w.en});
const len=e=>e.replace(/[A-Za-z]/g,'_ ').trim();
const wl=w=>more(ty(w.ko,w.en,w.n,'영어로 써요','글자 수  '+len(w.en)),w);
const dl=()=>D.flatMap(d=>d.l).map(x=>[x[1],x[2]]);
/* no: 틀린 보기로 쓰지 않을 자리 (뒤 문제의 답이 비치는 대사) */
const mean=(L,i,k,no=[])=>({...mc(L[i][0],L[i][1],shuf(L.filter((p,j)=>j!==i&&!no.includes(j))).slice(0,2).map(p=>p[1]),'',k),en:L[i][0]});
const noh=q=>({...q,h:''});
/* 우리말 뜻만 보고 쓸 때 문장에 넣어도 맞는 말 */
const ALSO={loose:'baggy',functional:'practical',merchant:'trader',origin:'source',ironic:'ironical',community:'neighborhood'};
Object.assign(Qs,{
 lmean:()=>shuf(core()).map((w,i)=>i<15?say3(w):mc(w.ko,w.en,shuf(core().filter(x=>x.ko!==w.ko)).slice(0,2).map(x=>x.en),w.n,'알맞은 영어는?')),
 ltest:()=>shuf(core()).slice(0,15).map(say3),
 ldmean:()=>[0,1,3,4,8,9,11,14].map(i=>mean(dl(),i,'무슨 뜻일까요?')),
 ldcheck:()=>[
  mc('“Is it okay if I borrow this hat?”\n준호가 엠마에게 물은 것은?','모자를 빌려도 되는지',['모자를 만들 수 있는지','모자를 버려도 되는지'],'Is it okay if I ~? 내가 ~해도 될까?','대화 「연극 의상 빌리기」'),
  mc('“It’s made of paper, so please be careful.”\n모자를 조심히 다뤄야 하는 까닭은?','종이로 만들어서',['가죽으로 만들어서','값이 아주 비싸서'],'be made of ~로 만들어지다','대화 「연극 의상 빌리기」'),
  mc('“Just don’t throw away the buttons if they come off.”\n단추가 떨어지면 어떻게 해야 하나요?','버리지 않는다',['바로 버린다','새 단추를 산다'],'throw away 버리다','대화 「연극 의상 빌리기」'),
  mc('“Do you mind if I take pictures?” “Not at all.”\n콜 아저씨의 대답은 무슨 뜻인가요?','사진을 찍어도 된다',['사진을 찍으면 안 된다','사진이 하나도 없다'],'mind 꺼리다 → Not at all. 전혀 꺼리지 않아.','대화 「구두 공방에서」'),
  mc('“I’m replacing the soles now.”\n콜 아저씨는 지금 무엇을 하고 있나요?','밑창을 바꾸고 있다',['가죽을 자르고 있다','신발을 팔고 있다'],'sole 밑창','대화 「구두 공방에서」'),
  mc('“It feels tough, but it gets softer over time.”\n가죽은 시간이 지나면 어떻게 되나요?','더 부드러워진다',['더 질겨진다','색이 없어진다'],'get softer 더 부드러워지다','대화 「구두 공방에서」')],
 ldtest:()=>[0,6,12,14].map(i=>mean(dl(),i,'무슨 뜻일까요?',[1,3,5,7,10,11,13])).concat([
  mc('헌 옷을 새로운 것으로 바꾸는 데 관심이 있는 사람은?','엠마',['준호','미아'],'I’m interested in turning old clothes into something new.','누구일까요?'),
  mc('가죽 신발이 어떻게 만들어지는지 관심이 있는 사람은?','미아',['엠마','준호'],'I’m interested in how leather shoes are made.','누구일까요?'),
  mc('준호가 빌리려는 모자는 무엇으로 만들었나요?','종이',['가죽','면'],'it’s made of paper','내용 알기'),
  mc('밑창을 새로 단 신발은 얼마나 더 신을 수 있나요?','적어도 5년',['많아야 5년','적어도 5개월'],'at least five more years','내용 알기')]),
 lflow:()=>[
  mc('서연은 모자를 어디에서 샀나요?','벼룩시장',['백화점','학교 도서관'],'At a flea market','글의 흐름'),
  mc('모자 안쪽 라벨에 적힌 나라는?','에콰도르',['파나마','영국'],'Made in Ecuador','글의 흐름'),
  mc('왜 파나마모자라고 부르게 되었나요?','많은 구매자가 파나마에서 처음 봐서',['파나마에서 처음 만들어서','파나마 사람만 쓸 수 있어서'],'many buyers first saw the hats there','글의 흐름'),
  mc('카디건은 누구에게서 온 이름인가요?','영국의 육군 장교',['에콰도르의 상인','미국의 디자이너'],'the Earl of Cardigan, who was a British army officer','글의 흐름'),
  mc('서연은 이야기를 알리려고 무엇을 열었나요?','작은 전시회',['모자 가게','벼룩시장'],'she planned a small exhibition','글의 흐름')],
 lsent:()=>[0,1,2,4,7,8,12,13].map(i=>mean(S,i,'무슨 뜻일까요?')),
 lcheck:()=>Qs.check().slice(0,8),
 lphr:()=>[['the fact that he is my brother','그가 내 동생이라는 사실',['내 동생이 아는 사실','그와 내 동생이 만난 사실'],'the fact that ~ ~라는 사실'],['the news that school starts late','학교가 늦게 시작한다는 소식',['학교에 늦게 도착한 소식','학교를 일찍 마친다는 소식'],'the news that ~ ~라는 소식'],['the idea that clothes have stories','옷에 이야기가 있다는 생각',['옷을 만들고 싶다는 생각','이야기를 쓰고 싶다는 생각'],'the idea that ~ ~라는 생각'],['due to the fact that I was late','내가 늦었다는 사실 때문에',['내가 늦었는데도','내가 늦지 않으려고'],'due to ~ 때문에'],['I have a hat, which is old.','나는 모자가 하나 있는데, 그것은 낡았다.',['나는 모자가 없는데, 그것이 필요하다.','나는 낡은 모자를 버렸다.'],', which 그런데 그것은'],['I met Mina, who is a singer.','나는 미나를 만났는데, 미나는 가수이다.',['나는 미나와 가수 한 명을 만났다.','가수인 나는 미나를 만났다.'],', who 그런데 그 사람은'],['She bought a bag, which was cheap.','그녀는 가방을 샀는데, 그것은 값이 쌌다.',['그녀는 가방을 팔았는데, 그것은 값이 쌌다.','그녀는 값이 비싸서 가방을 사지 않았다.'],'cheap 값이 싼'],['He smiled, which made me happy.','그가 웃었는데, 그것이 나를 행복하게 했다.',['내가 웃었는데, 그것이 그를 행복하게 했다.','그는 행복해서 나에게 웃어 주었다.'],'which는 ‘그가 웃은 것’이에요.']].map(([q,a,w,n])=>mc(q,a,w,n,'무슨 뜻일까요?')),
 lorder:()=>[['나는 그가 정직하다는 사실을 안다.',['I know','the fact','that','he is honest'],'the fact that ~ ~라는 사실'],['나는 모자가 하나 있는데, 그것은 낡았다.',['I have','a hat,','which','is old'],', which 그런데 그것은'],['그녀가 온다는 소식은 나를 기쁘게 했다.',['The news','that she is coming','made','me happy'],'the news that ~ ~라는 소식'],['나는 톰을 아는데, 그는 요리사이다.',['I know','Tom,','who','is a cook'],', who 그런데 그 사람은'],['옷에 이야기가 있다는 생각은 재미있다.',['The idea','that','clothes have stories','is interesting'],'the idea that ~ ~라는 생각'],['그녀는 신발을 샀는데, 그것은 가벼웠다.',['She bought','shoes,','which','were light'],', which 그런데 그것은']].map(([q,t,n])=>or(q,t.join(' '),t,n)),
 lright:()=>[
  mc('그가 이겼다는 소식은 사실이다.\nThe news ____ he won is true.','that',['which'],'소식의 내용이 뒤에 다 나와 있으면 that을 써요.','알맞은 말은?'),
  mc('나는 가방을 샀는데, 그것은 너무 컸다.\nI bought a bag, ____ was too big.','which',['that'],'쉼표 뒤에서 덧붙여 설명할 때는 that을 쓰지 않아요.','알맞은 말은?'),
  mc('우리 이모는 바닷가에 사시는데, 의사이다.\nMy aunt, ____ lives by the sea, is a doctor.','who',['which'],'사람을 덧붙여 설명할 때는 who를 써요.','알맞은 말은?'),
  mc('비가 왔다는 사실 때문에 경기가 취소되었다.\n____ the fact that it rained, the game was canceled.','Due to',['Because'],'the fact 앞에는 Due to를 써요. Because 뒤에는 바로 주어와 동사가 와요.','알맞은 말은?'),
  mc('우리가 친구라는 사실은 변하지 않는다.\nThe fact that we are friends ____ not change.','does',['do'],'주어는 The fact예요. it으로 바꿀 수 있어서 does를 써요.','알맞은 말은?'),
  mc('나는 고양이 두 마리를 키우는데, 그 고양이들은 검은색이다.\nI have two cats, which ____ black.','are',['is'],'which가 two cats를 받아요. they로 바꿀 수 있어서 are를 써요.','알맞은 말은?')],
 hform:()=>[['indicate 나타내다 → 표시 (명사)','indication'],['luxury 사치 → 고급스러운 (형용사)','luxurious'],['require 요구하다 → 요구 사항 (명사)','requirement'],['replace 대신하다 → 교체, 대체품 (명사)','replacement'],['various 다양한 → 다양성 (명사)','variety'],['original 원래의 → 원래, 처음에는 (부사)','originally']].map(([q,a])=>ty(q,a,'','형태를 바꿔 써요')),
 hword:()=>shuf(ALL).slice(0,40).map(wl),
 htest:()=>shuf(ALL).slice(0,30).map(wl),
 hfill:()=>Qs.fill().map((q,i)=>{const w=word(q.a);return i<11?ty(q.q,[q.a].concat(ALSO[q.a]||[]),w.n,'우리말 뜻: '+w.ko):ty(q.q,q.a,w.ko,'영어 풀이에 맞는 낱말을 써요','글자 수  '+len(q.a));}),
 hdfill:()=>Qs.dfill().map(noh),
 hdwrite:()=>[['이 모자를 빌려도 될까? (okay, borrow, this hat)',['Is it okay if I borrow this hat?',...all(['Is it','Would it be'],['okay','OK'],['if I borrow this hat?','to borrow this hat?','for me to borrow this hat?','if I borrowed this hat?','with you if I borrow this hat?'])]],['나는 헌 옷을 새로운 것으로 바꾸는 데 관심이 있어. (interested, turn, old clothes, something new)',all(IM,['interested in turning old clothes into something new.'])],['아저씨 작업실 사진을 찍어도 될까요? (mind, take pictures of, workshop)',['Do you mind if I take pictures of your workshop?','Do you mind if I take some pictures of your workshop?','Would you mind if I took pictures of your workshop?','Would you mind if I take pictures of your workshop?','Do you mind me taking pictures of your workshop?','Do you mind my taking pictures of your workshop?','Would you mind me taking pictures of your workshop?','Would you mind my taking pictures of your workshop?']],['저는 가죽 신발이 어떻게 만들어지는지에 관심이 있어요. (interested, how, leather shoes, make)',all(IM,['interested in how leather shoes are made.'])],['너는 이 코트를 입어 보는 게 좋겠어. (should, try on, this coat)',all(['You should','I think you should'],['try on this coat.','try this coat on.'])],['이 신발은 적어도 5년은 더 갈 거야. (these shoes, last, at least, five more years)',all(['These shoes'],['will','are going to'],['last at least five more years.','last for at least five more years.','last five more years at least.','last at least for five more years.','last for five more years at least.'])]].map(([q,a])=>ty(q,a,'','괄호 안의 말을 쓰되 필요하면 형태를 바꿔요')),
 hpwrite:()=>Qs.pwrite().concat([
  ty('Many travelers crossed Panama, ____ was on the way to California. Due to the fact ____ buyers first saw the hats there, the hats got the name of the wrong country.','which that','쉼표 뒤에서 Panama를 덧붙여 설명하는 which / the fact의 내용을 설명하는 that','요약문 빈칸 두 개에 들어갈 말을 차례로 쓰세요 (어법에 맞게, 한 칸에 한 낱말)'),
  ty('What did Seoyun place next to each item?',(()=>{const r=all(['She placed','She put','Seoyun placed','Seoyun put',''],['a card','cards'],['','next to each item','next to it'],['','that explained where its name had come from','that explained where its name came from','that explained where the name had come from','that explained where the name came from','that explained the origin of its name','that explained its name','which explained where its name had come from','which explained where its name came from','explaining where its name had come from','explaining where its name came from','explaining the origin of its name']);return ['She placed a card that explained where its name had come from.',...r,...r.filter(x=>/^(She|Seoyun) (placed|put) /.test(x)&&!/ next to /.test(x)).map(x=>'Next to each item, '+x)];})(),'that explained ~이 a card를 꾸며요. She placed a card.도 정답이에요.','질문에 영어로 답하세요'),
  ty('아무도 그 이야기를 몰랐다는 사실은 그녀를 슬프게 했다. (the fact, no one, the story, make, sad)','The fact that no one knew the story made her sad.','The fact + that + 주어(no one) + 동사(knew) / 문장의 동사는 made','열한 낱말로 쓰세요 (필요하면 형태를 바꿔요)'),
  ty('The fact which the hat was from Ecuador were surprising.',['The fact that the hat was from Ecuador was surprising.','The fact that the hat was from Ecuador is surprising.'],'뒤가 빠진 말 없는 절이므로 which → that, 주어가 The fact이므로 were → was','틀린 곳 두 군데를 고쳐 문장 전체를 다시 쓰세요')]),
 hkey:()=>Qs.key().map(noh),
 hgram:()=>[
  mc('어법상 틀린 문장은?','The fact that he has many friends make him proud.',['The hope that we will meet again keeps me going.','The rumor that the shop will move is false.','Her belief that everyone is equal never changes.'],'주어는 friends가 아니라 The fact이므로 make → makes','심화'),
  mc('that의 쓰임이 나머지와 다른 것은?','The news that he told me was true.',['The news that he moved to Busan was true.','I like the idea that we can share our clothes.','There is no hope that the bakery will open again.'],'told의 목적어(무엇을)가 빠져 있으므로 관계대명사예요. 나머지는 뒤에 빠진 말이 없고 앞 명사의 내용을 설명해요.','심화'),
  mc('I visited Mr. Yun, ____ runs a hat shop. He showed me a straw hat, ____ was made by hand.','who – which',['which – that','who – that','that – which'],'Mr. Yun은 사람이라 who, a straw hat은 사물이라 which. 쉼표 뒤에는 that을 쓰지 않아요.','빈칸에 차례로 알맞은 것은?'),
  mc('Minsu finished his homework early, which surprised his mother.\n이 문장에서 which가 받는 것은?','민수가 숙제를 일찍 끝낸 것',['민수의 숙제','민수의 어머니','어머니가 놀란 것'],'which는 앞에 나온 내용 전체를 받을 수도 있어요.','심화'),
  mc('ⓐ The belief that hard work pays off is common.\nⓑ I have three caps, which is all blue.\nⓒ Because of the fact that it rained, the picnic was canceled.\nⓓ I read a book, what was about old hats.','2개',['1개','3개','4개'],'맞는 문장은 ⓐ, ⓒ. ⓑ is → are, ⓓ what → which','어법상 맞는 문장은 모두 몇 개일까요?'),
  mc('____ the fact that the coat was too expensive for her, she bought it anyway.','Despite',['Although','Because','Due to'],'비싼데도 샀다는 흐름이에요. Although와 Because는 the fact 앞에 쓸 수 없어요.','빈칸에 알맞은 것은?')],
 hgwrite:()=>Qs.gwrite().concat([
  ty('He lost his watch. It was a gift from his aunt. → He lost his watch로 시작 (which 사용)','He lost his watch, which was a gift from his aunt.','쉼표 + which가 It을 대신해요.','한 문장으로 바꿔 쓰세요'),
  ty('지구가 둥글다는 생각은 새로운 것이 아니었다. (the idea, the earth, round, new)',all(['The idea that'],['the earth','Earth'],['is round','was round'],['was not','wasn’t'],['new.','a new one.','something new.','a new idea.']).concat(all(['The idea that'],['the earth','Earth'],['is round','was round'],['was nothing new.'])),'that절이 The idea의 내용을 설명하고, 문장의 동사는 was','우리말에 맞게 쓰세요'),
  ty('그녀는 상을 받았는데, 그것이 그녀의 부모님을 자랑스럽게 했다. (win a prize, which, make, proud)','She won a prize, which made her parents proud.','which는 앞의 내용 전체를 받아요 / make + 목적어 + 형용사','아홉 낱말로 쓰세요 (필요하면 형태를 바꿔요)'),
  ty('My sister, which lives in Canada, sent me two hats, that were made of wool.',['My sister, who lives in Canada, sent me two hats, which were made of wool.'],'사람을 덧붙여 설명하므로 which → who, 쉼표 뒤에는 that을 쓰지 않으므로 that → which','틀린 곳 두 군데를 고쳐 문장 전체를 다시 쓰세요 (쉼표는 그대로 두세요)')])
});
const PICK=`# 이름이 이상한 모자
At a flea market last spring, Seoyun bought a white straw hat, [which*/that] fit her perfectly. The seller called it a Panama hat, but the label inside said, “Made in Ecuador.” The fact [which/that*] the name and the label did not match [making/made*] her curious. That night, she searched for the origin of the name and found a [surprising*/surprised] story. In Ecuador, people [have woven*/were woven] these hats by hand for hundreds of years, [used/using*] the thin leaves of a local plant. In the 19th century, merchants sent the hats to Panama, [it/which*] many travelers crossed on their way to California. [Due to*/Because] the fact that many buyers first saw the hats there, they began to call them Panama hats. It is ironic that one of Ecuador’s most famous products [carry/carries*] the name of another country.
# 입는 이름들의 전시회
[Fascinated*/Fascinating] by the story, Seoyun then studied the cardigan, which is a sweater that opens down the front. The word comes from the Earl of Cardigan, [which/who*] was a British army officer in the 1850s. People say that he wore a knitted wool jacket during a war, [which*/what] made the style popular in Britain. Seoyun loved the idea that everyday clothes could hold pieces of history. However, she was disappointed by the fact that [few*/little] of her classmates knew these stories. So she planned a small exhibition called “Names We Wear,” which opened in the school library in May. Next to each item, she placed a card that explained where [had its name/its name had*] come from. The news that a student had prepared the whole exhibition by herself surprised even the teachers. Seoyun still wears the hat, which [reminds*/remind] her of the fact that even ordinary names have stories to tell.`;
const BLANK=`# 이름이 이상한 모자
At a flea market last spring, Seoyun bought a white straw hat, which fit her [perfectly]. The [seller] called it a Panama hat, but the label inside said, “Made in Ecuador.” The fact that the name and the label did not [match] made her [curious]. That night, she searched for the [origin] of the name and found a surprising story. In Ecuador, people have woven these hats by [hand] for hundreds of years, using the thin leaves of a [local] plant. In the 19th century, [merchants] sent the hats to Panama, which many [travelers] crossed on their way to California. [Due] to the fact that many buyers first saw the hats there, they began to call them Panama hats. It is [ironic] that one of Ecuador’s most famous products carries the name of another [country].
# 입는 이름들의 전시회
[Fascinated] by the story, Seoyun then studied the cardigan, which is a sweater that opens down the front. The word comes from the Earl of Cardigan, who was a British army officer in the 1850s. People say that he wore a knitted wool jacket during a war, which made the style [popular] in Britain. Seoyun loved the idea that everyday clothes could hold pieces of [history]. However, she was [disappointed] by the fact that few of her classmates knew these stories. So she planned a small exhibition called “Names We Wear,” which opened in the school [library] in May. Next to each item, she placed a card that [explained] where its name had come from. The news that a student had prepared the whole exhibition by herself [surprised] even the teachers. Seoyun still wears the hat, which [reminds] her of the fact that even [ordinary] names have stories to tell.`;
const HBLANK=['a [surprising] story|a surprising story','thin [leaves] of|thin leaves of','19th [century],|19th century,','famous [products] carries|famous products carries','the [front].|the front.','British [army] officer|British army officer','hold [pieces] of|hold pieces of','she [planned] a|she planned a','she [placed] a|she placed a','the [teachers].|the teachers.'].reduce((t,x)=>{const [a,b]=x.split('|');return t.replace(b,a);},BLANK);
const FIX=`# 지문 1 · 어법상 틀린 곳 다섯 군데
At a flea market last spring, Seoyun bought a white straw hat, [that=which/and it=쉼표 뒤에서 덧붙여 설명할 때는 that을 쓰지 않음] fit her perfectly. The seller called it a Panama hat, but the label inside said, “Made in Ecuador.” The fact [what=that=The fact의 내용을 설명하는 절이므로 that] the name and the label did not match made her curious. That night, she searched for the origin of the name and found a [surprised=surprising=놀라게 하는 이야기이므로 surprising] story. In Ecuador, people have [weaving=woven/been weaving=수백 년 동안 짜 왔다는 뜻이므로 have + 과거분사] these hats by hand for hundreds of years, using the thin leaves of a local plant. In the 19th century, merchants sent the hats to Panama, which many travelers crossed on their way to California. Due to the fact that many buyers first saw the hats there, they began to call them Panama hats. It is ironic that one of Ecuador’s most famous [product=products=one of + 최상급 + 복수 명사] carries the name of another country.
# 지문 2 · 어법상 틀린 곳 세 군데와 흐름에 맞지 않는 낱말 두 개
[Fascinating=Fascinated=서연이 매료된 것이므로 과거분사] by the story, Seoyun then studied the cardigan, which is a sweater that opens down the front. The word comes from the Earl of Cardigan, [which=who/and he=앞에 나온 말이 사람이므로 who] was a British army officer in the 1850s. People say that he wore a knitted wool jacket during a war, which made the style [unpopular=popular/fashionable/famous/common/trendy/well-known=백작의 이름이 옷 이름이 될 만큼 퍼졌다는 흐름] in Britain. Seoyun loved the idea that everyday clothes could hold pieces of history. However, she was [pleased=disappointed/saddened/upset/troubled/bothered/discouraged/shocked/surprised/frustrated=However가 있고 이야기를 아는 친구가 거의 없었다는 흐름] by the fact that few of her classmates knew these stories. So she planned a small exhibition called “Names We Wear,” which opened in the school library in May. Next to each item, she placed a card that explained where its name had come from. The news that a student had prepared the whole exhibition by herself surprised even the teachers. Seoyun still wears the hat, which [remind=reminds=which가 the hat을 받고, the hat은 it으로 바꿀 수 있으므로 reminds] her of the fact that even ordinary names have stories to tell.`;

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
 ['핵심 표현','허락 구하기와 관심 말하기 · 4문제','새로 씀',()=>quiz('dexp')],
 ['대화 빈칸','첫 글자를 보고 써요 · 8문제','새로 씀',()=>quiz('dfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화문 시험','80점이면 통과 · 10문제','새로 씀',()=>quiz('dtest',80)]]},
{t:'본문',d:'The Hat with the Wrong Name · 새로 쓴 지문',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['끊어 읽고 해석하기','빗금대로 끊어 읽고 우리말을 맞춰요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 4문제','새로 씀',()=>quiz('pwrite')],
 ['지문 빈칸 완성','첫 글자를 보고 21곳을 채워요','새로 씀',()=>blank()]]},
{t:'문법',d:'the fact that · 쉼표 + which · 워크북 8~9쪽',s:[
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
{t:'본문',d:'The Hat with the Wrong Name · 내용 파악 위주',s:[
 ['듣고 읽기','문장마다 해석을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','누가 무엇을 왜 했는지 · 5문제','새로 씀',()=>quiz('lflow')],
 ['끊어 읽고 해석하기','우리말 조각을 순서대로 눌러요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['문장 뜻 고르기','셋 가운데 알맞은 뜻을 골라요 · 8문제','새로 씀',()=>quiz('lsent')],
 ['내용 확인','○✕로 답해요 · 8문제','새로 씀',()=>quiz('lcheck')]]},
{t:'문법',d:'쓰지 않고 고르고 순서 맞추기',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','8~9쪽',()=>gram()],
 ['무슨 뜻일까','‘~라는 사실’과 ‘그런데 그것은’의 뜻을 골라요 · 8문제','8~9쪽 활용',()=>quiz('lphr')],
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
{t:'본문',d:'The Hat with the Wrong Name · 서술형 강화',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 8문제','새로 씀',()=>quiz('hpwrite')],
 ['지문 빈칸 완성','힌트 없이 31곳을 채워요','새로 씀',()=>blank(true)]]},
{t:'문법',d:'the fact that · 쉼표 + which · 심화',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','8~9쪽',()=>gram()],
 ['지문 속 핵심문법','힌트 없이 완성해요 · 8문제','새로 씀',()=>quiz('hkey')],
 ['어법 고르기','지문을 읽으며 15곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['심화 문제','시험에 나오는 어려운 유형 · 6문제','새로 씀',()=>quiz('hgram')],
 ['문법 서술형','문장 바꿔 쓰기와 영작 · 8문제','새로 씀',()=>quiz('hgwrite')]]}];
const LV={lo:{n:'🌱 하 · 기초',st:LO,m:'단어 30개 · 영어 쓰기 없음 · 통과 70점'},mid:{n:'🌿 중 · 기본',st:MID,m:'단어 64개 · 첫 글자 힌트를 보고 쓰기 · 통과 80점'},hi:{n:'🌳 상 · 심화',st:HI,m:'단어 64개 · 힌트 줄이고 문장 쓰기 추가 · 통과 90점'}};
const total=l=>LV[l].st.flatMap(x=>x.s).reduce((n,y)=>{const f=y[3].toString(),m=f.match(/quiz\('(\w+)'/);return n+(m?Qs[m[1]]().length:/blank\(true/.test(f)?31:/blank/.test(f)?21:/pick/.test(f)?15:/fix/.test(f)?10:/pairs\(\[/.test(f)?15:/pairs/.test(f)?10:0);},0);
const SYN=[['뜻이 같은 말',[['be derived from','come from'],['merchant','trader'],['show up','appear'],['fix','repair'],['be suited to','be suitable for']]],['뜻이 반대인 말',[['put on','take off'],['formal','informal'],['ancient','modern'],['loose','tight'],['at least','at most']]]];
const GRAM=`<div class="card"><b>핵심문법 ① 명사 + that + 주어 + 동사 (동격의 that)</b><div class="gr"><b>the fact that ~</b> ~라는 사실<br>that절이 앞에 있는 명사의 내용을 설명해요. that 뒤에는 빠진 말이 없는 완전한 문장이 와요.</div><p><b>The fact that the name did not match made her curious.</b> 이름이 맞지 않는다는 사실은 그녀를 궁금하게 했다.</p><p>· 함께 쓰는 명사: fact 사실, news 소식, idea 생각, belief 믿음, hope 희망, rumor 소문<br>· 이런 that 자리에는 which나 what을 쓰지 않아요.</p><p>that절이 길어도 주어는 앞의 명사예요. 동사를 The fact에 맞춰요.<br>○ <b>The fact that he has two jobs surprises me.</b><br>✕ The fact that he has two jobs surprise me.</p><p>· <b>due to(= because of) the fact that ~</b> ~라는 사실 때문에 (= because ~)<br>· <b>despite the fact that ~</b> ~라는 사실에도 불구하고 (= although ~)<br>because와 although 뒤에는 the fact 없이 바로 주어와 동사가 와요.</p><p>구별하기: <b>the story that he wrote</b>(그가 쓴 이야기)처럼 that 뒤에 빠진 말(wrote의 목적어)이 있으면 관계대명사예요.</p></div>
 <div class="card"><b>핵심문법 ② 쉼표 + which / who (계속적 용법)</b><div class="gr"><b>~, which …</b> 그런데 그것은 …<br>쉼표 뒤에서 앞에 나온 말을 덧붙여 설명해요. 앞에서부터 차례로 해석해요.</div><p><b>She bought a hat, which fit her perfectly.</b> 그녀는 모자를 샀는데, 그것은 그녀에게 꼭 맞았다.</p><p>· 사람을 덧붙여 설명할 때는 who &nbsp; <b>I met Mr. Kim, who is a tailor.</b><br>· 앞에 나온 내용 전체를 받을 때도 which &nbsp; <b>It snowed a lot, which made us happy.</b> 눈이 많이 왔는데, 그것이 우리를 행복하게 했다.</p><p>쉼표 뒤에서 덧붙여 설명할 때는 that이나 what을 쓰지 않아요.<br>✕ She bought a hat, that fit her perfectly.</p><p>· which가 it의 자리를 대신하므로 it을 또 쓰지 않아요. &nbsp; ✕ She bought a hat, which it fit her.<br>· which 뒤의 동사는 which가 받는 말에 맞춰요. &nbsp; <b>I have two hats, which are both white.</b></p></div>`;
/* 음원: 단어 w00~, 대화 d0-0~, 본문 s00~ (차례대로) */
const AUDIO={};const no=i=>String(i).padStart(2,'0');
ALL.forEach((w,i)=>AUDIO[w.en]='w'+no(i));D.forEach((d,i)=>d.l.forEach((x,k)=>AUDIO[x[1]]=`d${i}-${k}`));S.forEach((x,i)=>AUDIO[x[0]]='s'+no(i));
return { W, D, S, Qs, PICK, BLANK, HBLANK, FIX, GRAM, SYN, LV, total, groups, AUDIO, audioBase: 'naesin-audio/h1-chun2/' };
} });
