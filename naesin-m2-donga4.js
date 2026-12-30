/* 심쿵에듀 내신대비 단원 자료: 동아(윤정미) 중2 4과
   우리 워크북 「중2 동아 본문학습 4과」의 단어와, 새로 쓴 지문(Our Key Ring Shop)·대화문·문제예요. 교과서 원문은 넣지 않아요.
   화면은 naesin-study.js 가 그려요. */
'use strict';
window.NS_PACKS = window.NS_PACKS || [];
NS_PACKS.push({ id: 'donga-m2-4', book: '동아(윤정미)', grade: '중2', lesson: '4과', title: '물건 사고팔기 · 현명한 소비', passage: 'Our Key Ring Shop · 우리 열쇠고리 가게',
  book_parts: { 어휘: [3, 4, 5, 7], 대화문: [2, 6], 문법: [20, 21, 22], 본문: [8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 23] }, make(E) {
const { shuf, mc, ox, ty, or, wr, vList, memo, pairs, quiz, talk, read, blank, gram, pick, fix } = E;
const W = [
['대화문 어휘',2,`look for|~을 찾다|look for a gift 선물을 찾다
souvenir|기념품|a souvenir shop 기념품 가게
key ring|열쇠고리|key 열쇠
perfect|완벽한, 딱 좋은|Perfect! 딱 좋아요!
I’ll take it.|그걸로 살게요.|take 사다, 고르다
gift|선물|= present
something else|다른 것|else 그 밖의
Can you show me ~?|~을 보여 주시겠어요?|show A B A에게 B를 보여 주다
hairpin|머리핀|복수형 hairpins
traditional|전통적인|tradition 전통
kind|종류|many kinds of ~ 많은 종류의 ~
have a sale|할인 판매를 하다|on sale 할인 중인
phone case|휴대폰 케이스|case 상자, 케이스
a few|몇몇의, 조금의|a few + 복수명사
fan|부채, 선풍기|‘팬, 애호가’라는 뜻도 있다
popular|인기 있는|popularity 인기
unique|독특한|a unique hat 독특한 모자
expensive|비싼|↔ cheap 싼
give a discount|할인해 주다|discount 할인
each|각각, 한 개에|2,000 won each 한 개에 2,000원`],
['본문 어휘 ①',3,`shopper|쇼핑하는 사람, 소비자|shop 물건을 사다
hold on|잠깐 기다리다|= wait
various|다양한|= different kinds of
marketing|마케팅|marketing strategies 마케팅 전략
strategy|전략|복수형 strategies
influence|영향을 주다|명사로는 ‘영향’
decision|결정|decide 결정하다
learn about|~에 대해 배우다|learn – learned
sale|할인 판매, 세일|sell 팔다
end|끝나다|↔ start 시작하다
in two hours|두 시간 후에|in + 시간 ~ 후에
at a higher price|더 비싼 가격에|price 가격
miss|(기회·버스 등을) 놓치다|‘그리워하다’라는 뜻도 있다
fall for|~에 속아 넘어가다|fall – fell – fallen
hunger|배고픔|hungry 배고픈
product|상품, 제품|produce 생산하다
limited|한정된, 제한된|limit 제한, 제한하다
similar|비슷한|be similar to ~와 비슷하다`],
['본문 어휘 ②',4,`social media|소셜 미디어, 누리 소통망|on social media 소셜 미디어에서
again and again|몇 번이고, 되풀이해서|= many times
viral|(인터넷으로) 급속히 퍼지는|virus 바이러스
information|정보|셀 수 없는 명사: a piece of information
spread|퍼지다, 확산되다|spread – spread – spread
quickly|빠르게|= fast
widely|널리|wide 넓은 + -ly
naturally|자연스럽게, 당연히|natural 자연스러운
remember|기억하다|↔ forget 잊다
right for|~에게 알맞은|right 맞는, 옳은
lipstick|립스틱|a red lipstick 빨간 립스틱
budget|예산|over budget 예산을 넘긴
salesperson|판매원|복수형 salespeople
example|예, 보기|for example 예를 들어
effect|효과, 영향|the anchoring effect 앵커링 효과
piece|조각, 하나|a piece of ~ 한 조각, 하나
anchor|닻, 닻을 내리다|배를 고정하는 도구
in your case|너의 경우에는|case 경우
rely on|~에 의지하다, ~을 믿다|= depend on`]
].map(([t,p,s])=>({t,p,w:s.split('\n').map(l=>{const [en,ko,n]=l.split('|');return {en,ko,n};})}));
const ALL = W.flatMap(g=>g.w);

const D = [
{t:'올리비아의 쇼핑',f:'찾는 물건 말하기 · 보여 달라고 하기',l:[
 ['Olivia','Excuse me. I’m looking for a souvenir from Korea.','실례합니다. 저는 한국 기념품을 찾고 있어요.'],
 ['Junseo','We have many kinds. How about this key ring?','여러 종류가 있어요. 이 열쇠고리는 어떠세요?'],
 ['Olivia','It’s cute, but I already have a few key rings.','귀엽지만, 저는 열쇠고리가 이미 몇 개 있어요.'],
 ['Junseo','Then what about this traditional fan? It’s very popular in summer.','그럼 이 전통 부채는 어떠세요? 여름에 아주 인기 있어요.'],
 ['Olivia','I like the color! Can you show me the blue one, too?','색이 마음에 들어요! 파란 것도 보여 주시겠어요?'],
 ['Junseo','Here it is. My uncle paints every fan, so each one is unique.','여기 있어요. 저희 삼촌이 모든 부채에 그림을 그리셔서 하나하나가 독특해요.'],
 ['Olivia','Perfect! I’ll take it.','딱 좋아요! 그걸로 살게요.']]},
{t:'사촌의 생일 선물',f:'값 묻기 · 할인해 주기',l:[
 ['Yebin','Hello. I need a birthday gift for my cousin. Can you show me that hairpin?','안녕하세요. 사촌에게 줄 생일 선물이 필요해요. 저 머리핀을 보여 주시겠어요?'],
 ['Dohun','Sure. It’s 15,000 won.','물론이죠. 15,000원이에요.'],
 ['Yebin','Hmm, that’s too expensive for me.','음, 저한테는 너무 비싸네요.'],
 ['Dohun','Then how about a phone case? We’re having a sale on these.','그럼 휴대폰 케이스는 어떠세요? 이건 할인 판매를 하고 있어요.'],
 ['Yebin','They’re pretty! How much are they?','예쁘네요! 얼마예요?'],
 ['Dohun','They’re 8,000 won each. If you buy two, I’ll give you a discount.','한 개에 8,000원이에요. 두 개 사시면 할인해 드릴게요.'],
 ['Yebin','Great! I’ll take two, one for her and one for me.','좋아요! 두 개 살게요. 하나는 사촌 것, 하나는 제 것으로요.'],
 ['Dohun','Thank you. That’s 14,000 won.','감사합니다. 14,000원이에요.']]}];

const S = [
['Last month, our school held a market for students who wanted to sell things.','지난달에 우리 학교는 물건을 팔고 싶은 학생들을 위해 장터를 열었다.','who: 주격 관계대명사. students(사람)를 꾸미고, 바로 뒤에 동사가 온다 / held: hold(열다)의 과거형',1],
['My friends and I made key rings which looked like small animals.','친구들과 나는 작은 동물처럼 생긴 열쇠고리를 만들었다.','which: 주격 관계대명사. key rings(사물)를 꾸민다. that으로 바꿔 쓸 수 있다 / look like + 명사 ~처럼 생기다',1],
['They were unique, but nobody stopped at our table at first.','그것들은 독특했지만, 처음에는 아무도 우리 탁자에 들르지 않았다.','They = the key rings / nobody 아무도 ~ 않다 / at first 처음에는'],
['The girl who sold cookies next to us had a long line.','우리 옆에서 쿠키를 판 여자아이 앞에는 줄이 길었다.','who ~ us가 The girl을 꾸민다. 문장의 동사는 had',1],
['Her sign said, “If you buy two, you will get one more for free.”','그 아이의 표지판에는 “두 개를 사면 하나를 공짜로 더 받아요.”라고 쓰여 있었다.','If + 주어 + 현재형 ~하면. If you will buy ✕ / for free 공짜로',2],
['That was her marketing strategy!','그것이 그 아이의 마케팅 전략이었다!','That은 앞 문장의 표지판에 적힌 내용을 가리킨다'],
['We quickly made a new sign: “If you come before lunch, we will give you a discount.”','우리는 빠르게 새 표지판을 만들었다. “점심 전에 오시면 할인해 드립니다.”','If + 주어 + 현재형, 주어 + will + 동사원형 / give A B A에게 B를 주다',2],
['The news spread, and soon all the key rings were gone.','소식이 퍼졌고, 곧 열쇠고리가 모두 없어졌다.','spread는 과거형도 spread / be gone 없어지다, 사라지다'],
['In the afternoon, I became a shopper, and my budget was 10,000 won.','오후에는 내가 손님이 되었고, 내 예산은 10,000원이었다.','became: become의 과거형'],
['I found a backpack that had a red tag on it.','나는 빨간 꼬리표가 달린 배낭을 발견했다.','that: 주격 관계대명사. a backpack(사물)을 꾸민다. which로 바꿔 쓸 수 있다 / found: find의 과거형',1],
['The tag said, “Limited product! Only two left!”','꼬리표에는 “한정 상품! 두 개만 남음!”이라고 쓰여 있었다.','limited 한정된 / left 남은: leave의 과거분사'],
['“If I wait, somebody else will take it,” I thought.','“내가 기다리면 다른 누군가가 그것을 가져갈 거야.”라고 나는 생각했다.','미래의 일이지만 if절에는 현재형 wait를 쓴다 / else 다른, 그 밖의',2],
['Then I remembered our own sign and laughed.','그때 나는 우리가 만든 표지판이 떠올라 웃었다.','동사 remembered와 laughed가 and로 이어진다'],
['Signs that say “limited” or “only today” can influence our decisions.','‘한정’이나 ‘오늘만’이라고 쓰인 표지판은 우리의 결정에 영향을 줄 수 있다.','that say ~ today가 Signs를 꾸민다. Signs(복수) → say / 문장의 동사는 can influence',1],
['I already had a backpack that was similar to it, so I walked away.','나는 그것과 비슷한 배낭이 이미 있어서 그냥 지나갔다.','that was ~ it이 a backpack을 꾸민다 / be similar to ~와 비슷하다',1],
['Now I always ask one question before I pay: “Do I really need this?”','이제 나는 돈을 내기 전에 항상 한 가지 질문을 한다. “나에게 이것이 정말 필요할까?”','always는 일반동사 앞에 쓴다 / before + 주어 + 동사 ~하기 전에'],
['If the answer is no, even a cheap product is too expensive.','답이 ‘아니요’라면 싼 상품조차도 너무 비싼 것이다.','if절은 문장 맨 뒤로 옮길 수도 있다 / even ~조차도',2]];

const word=en=>ALL.find(w=>w.en===en);
/* 뜻이 같아서 함께 맞는 말 */
const ALSO={'look for':['search for','hunt for'],souvenir:['keepsake'],'key ring':['keyring','key chain','keychain'],'I’ll take it.':['I will take it.','I’ll have it.','I will have it.','I’ll take that.','I will take that.'],gift:['present'],'Can you show me ~?':['Could you show me ~?','Will you show me ~?','Would you show me ~?'],hairpin:['hair pin','hair clip','hairclip'],kind:['type','sort'],'have a sale':['hold a sale'],'phone case':['phone cover'],unique:['unusual'],shopper:['consumer'],'hold on':['hang on'],various:['varied','diverse'],influence:['impact','affect'],'in two hours':['in 2 hours'],information:['info'],quickly:['fast','rapidly','swiftly'],remember:['recall'],salesperson:['salesman','saleswoman','salesclerk','sales clerk','sales person','seller'],effect:['impact'],piece:['slice'],'rely on':['depend on','lean on','count on','bank on'],expensive:['costly','pricey'],'fall for':['be fooled by'],limited:['restricted'],similar:['alike']};
const more=(q,w)=>ALSO[w.en]?{...q,a:[].concat(q.a,ALSO[w.en])}:q, wk=w=>{const q=more(wr(w.ko,w.en),w);return {...q,h:(q.h||'').replace('~? _','~?').replace('~ _','~')};};
/* 뜻이 비슷한 말끼리는 서로 틀린 보기로 나오지 않게 해요 */
const NEAR=[['sale','have a sale'],['have a sale','give a discount'],['sale','give a discount'],['influence','effect'],['viral','spread'],['viral','widely'],['spread','widely'],['souvenir','gift']];
const far=(w,x)=>x.ko!==w.ko&&!NEAR.some(p=>p.includes(w.en)&&p.includes(x.en));
/* 바꿔 쓸 수 있는 부분을 이어 붙여 인정답을 만들어요 */
const mix=(...p)=>p.reduce((a,b)=>a.flatMap(x=>[].concat(b).map(y=>x+y)),['']);
const Qs = {
 write:()=>'gift|souvenir|hairpin|traditional|kind|unique|each|perfect|shopper|strategy|influence|decision|limited|hold on|end|spread|quickly|remember|piece|again and again|rely on'.split('|').map(e=>wk(word(e))),
 fill:()=>[['This watch costs too much. It’s very ____.','expensive',['cheap','hungry','similar']],['On the last day of our trip, I bought a ____ at the airport.','souvenir',['budget','decision','strategy']],['What ____ of bread do you want? We have milk bread and corn bread.','kind',['gift','sale','fan']],['I can only spend 20,000 won today. That’s my ____.','budget',['anchor','example','hunger']],['I can’t ____ her name. What is it?','remember',['spread','influence','end']],['Wash your hands, or your cold will ____ to others.','spread',['remember','miss','hold on']],
  ['Choosing a school club was a hard ____ for me.','decision',['souvenir','product','piece']],['No one else has a hat like this. It’s ____!','unique',['similar','popular','hungry']],['Walk ____! We only have two minutes.','quickly',['widely','slowly','naturally']],['The seats are ____. Only twenty people can come in.','limited',['viral','similar','unique']],['These two bags look ____. Both are small and black.','similar',['different','limited','hungry']]].map(([q,a,w])=>mc(q,a,w,'','빈칸에 알맞은 낱말은?')).concat(
  [['a person who buys things in a store','shopper',['salesperson','anchor','souvenir']],['a thing that people give you on your birthday','gift',['strategy','effect','decision']],['following the old ways of a country','traditional',['limited','viral','similar']],['a small thing that holds your hair in place','hairpin',['phone case','fan','lipstick']],['something that you use to make cool air','fan',['key ring','lipstick','hairpin']],['to stop or be over','end',['influence','remember','spread']],['a heavy metal thing that keeps a ship in one place','anchor',['product','fan','lipstick']],['what you feel when you need food','hunger',['effect','budget','example']]].map(([q,a,w])=>mc(q,a,w,word(a).ko,'영어 풀이에 맞는 낱말은?'))),
 vtest:()=>{const L=shuf(ALL).slice(0,20);return L.map((w,i)=>i%2?wk(w):mc(w.en,w.ko,shuf(ALL.filter(x=>far(w,x))).slice(0,3).map(x=>x.ko),w.n,'알맞은 뜻은?'));},
 dexp:()=>[
  mc('가게에서 기념품을 찾고 있다고 말할 때','I’m looking for a souvenir.',['I already have a souvenir.','I don’t need a souvenir.','I made a souvenir.'],'look for ~을 찾다','알맞은 말은?'),
  mc('파란 부채를 보여 달라고 부탁할 때','Can you show me the blue fan?',['Did you buy the blue fan?','Do you like the blue fan?','Where did you find the blue fan?'],'Can you show me ~? ~을 보여 주시겠어요?','알맞은 말은?'),
  mc('마음에 드는 물건을 사겠다고 말할 때','I’ll take it.',['I’ll think about it.','I’ll look for it.','I’ll show it to you.'],'여기서 take는 ‘사다, 고르다’라는 뜻이에요.','알맞은 말은?'),
  mc('물건 하나의 값이 8,000원이라고 알려 줄 때','They’re 8,000 won each.',['I have 8,000 won left.','I need 8,000 won more.','I found 8,000 won here.'],'each 한 개에','알맞은 말은?')],
 dfill:()=>[
  ty('I’m ____ for a souvenir from Korea.',['looking','searching','hunting'],'look for ~을 찾다','저는 한국 기념품을 찾고 있어요.','l _'),
  ty('It’s cute, but I already have a ____ key rings.','few','a few + 복수명사 몇 개의 ~','귀엽지만, 저는 열쇠고리가 이미 몇 개 있어요.','f _'),
  ty('Can you ____ me the blue one, too?','show','show A B A에게 B를 보여 주다','파란 것도 보여 주시겠어요?','s _'),
  ty('My uncle paints every fan, so each one is ____.',['unique','unusual','special'],'unique 독특한','저희 삼촌이 모든 부채에 그림을 그리셔서 하나하나가 독특해요.','u _'),
  ty('Hmm, that’s too ____ for me.',['expensive','costly','pricey','much'],'expensive ↔ cheap','음, 저한테는 너무 비싸네요.','e _'),
  ty('We’re having a ____ on these.','sale','have a sale 할인 판매를 하다','이건 할인 판매를 하고 있어요.','s _'),
  ty('They’re 8,000 won ____.',['each','apiece'],'each 한 개에','한 개에 8,000원이에요.','e _'),
  ty('If you buy two, I’ll give you a ____.','discount','give a discount 할인해 주다','두 개 사시면 할인해 드릴게요.','d _')],
 dorder:()=>D.map(d=>({k:'or',col:1,q:d.t,sub:'대화가 자연스럽게 이어지도록 순서대로 눌러요',a:d.l.map(x=>x[0]+': '+x[1]).join('\n'),t:d.l.map(x=>x[0]+': '+x[1]),n:''})),
 dtest:()=>[
  mc('A: May I help you?\nB: ____','Yes, please. I’m looking for a cap.',['Yes, please. It’s 9,000 won.','No, thanks. I made it for you.','You’re welcome. Come again.'],'가게에서 찾는 물건을 말해요.','알맞은 대답은?'),
  mc('A: This scarf is only 5,000 won today.\nB: ____','Great. I’ll take it.',['Great. She’s my sister.','It’s on the second floor.','I’m full. Thank you.'],'물건을 사겠다고 말해요.','알맞은 대답은?'),
  mc('A: Do you have this shirt in red?\nB: ____','Yes. Here it is.',['Yes. It’s sunny today.','No. I like shopping.','No. She has red shoes.'],'물건을 건네면서 하는 말이에요.','알맞은 대답은?'),
  mc('A: ____\nB: They’re 3,000 won each.','How much are these pens?',['What color are these pens?','Where are these pens from?','Whose pens are these?'],'값을 답했으니 How much로 물어야 해요.','알맞은 말은?'),
  mc('준서가 올리비아에게 가장 먼저 권한 물건은?','열쇠고리',['부채','머리핀','휴대폰 케이스'],'How about this key ring?','대화 「올리비아의 쇼핑」'),
  mc('부채가 하나하나 다른 까닭은?','삼촌이 모든 부채에 그림을 그려서',['여러 나라에서 만들어서','손님이 색을 칠해서','오래된 부채라서'],'My uncle paints every fan','대화 「올리비아의 쇼핑」'),
  mc('예빈이가 머리핀을 사지 않은 까닭은?','너무 비싸서',['색이 어두워서','너무 작아서','이미 가지고 있어서'],'that’s too expensive for me','대화 「사촌의 생일 선물」'),
  mc('예빈이가 낼 돈은 모두 얼마인가요?','14,000원',['8,000원','15,000원','16,000원'],'두 개를 사서 할인을 받았어요. That’s 14,000 won.','대화 「사촌의 생일 선물」'),
  mc('두 대화에 모두 나오는 말은?','Can you show me ~?',['How much are they?','I’m looking for ~.','I’ll give you a discount.'],'Can you show me the blue one, too? / Can you show me that hairpin?','두 대화를 떠올려 보세요'),
  mc('If you ____ early, you can get a free drink.','come',['will come','came','coming'],'if 뒤에는 앞으로의 일도 현재형으로 써요.','알맞은 말은?')],
 flow:()=>[
  mc('학교 장터에서 글쓴이와 친구들이 판 것은?','열쇠고리',['쿠키','배낭','부채'],'My friends and I made key rings','글의 흐름 ①'),
  mc('쿠키를 판 여자아이의 전략은 무엇이었나요?','두 개를 사면 하나를 더 주기',['점심 전에 온 손님에게 할인해 주기','남은 개수를 적어 두기','쿠키를 먼저 맛보게 하기'],'If you buy two, you will get one more for free.','글의 흐름 ②'),
  mc('글쓴이가 배낭을 사지 않고 지나간 까닭은?','비슷한 배낭이 이미 있어서',['예산보다 비싸서','다른 사람이 먼저 사서','색이 마음에 들지 않아서'],'I already had a backpack that was similar to it','글의 흐름 ③'),
  mc('A lot of people waited at her table.','the girl who sold cookies',['the writer’s teacher','the writer’s sister','a friend who made key rings'],'The girl who sold cookies next to us had a long line.','누구에 대한 설명일까요?'),
  mc('It made the writer want to buy the backpack quickly.','the words on the tag',['the color of the cookies','the long line','the shape of the key rings'],'Limited product! Only two left!','무엇에 대한 설명일까요?'),
  ty('We made a new sign, and the news ____.','spread','spread의 과거형은 spread','한 문단으로 요약하기','s _'),
  ty('In the afternoon, the writer became a ____.','shopper','','한 문단으로 요약하기','s _'),
  ty('Some signs can influence our ____.',['decisions','decision'],'','한 문단으로 요약하기','d _'),
  ty('The writer always asks, “Do I really ____ this?”','need','','한 문단으로 요약하기','n _')],
 chunk:()=>[['My friends and I / made key rings / which looked like small animals.','친구들과 나는/열쇠고리를 만들었다/작은 동물처럼 생긴'],['The girl / who sold cookies next to us / had a long line.','그 여자아이는/우리 옆에서 쿠키를 판/줄이 길었다'],['If you come before lunch, / we will give you / a discount.','점심 전에 오시면/우리가 드리겠습니다/할인을'],['I found / a backpack / that had a red tag on it.','나는 발견했다/배낭을/빨간 꼬리표가 달린'],['If I wait, / somebody else / will take it.','내가 기다리면/다른 누군가가/그것을 가져갈 것이다'],['If the answer is no, / even a cheap product / is too expensive.','답이 ‘아니요’라면/싼 상품조차도/너무 비싸다']].map(([q,a])=>({k:'or',q,a:a.split('/').join(' '),t:a.split('/'),n:a.split('/').join(' / '),sub:'영어 순서대로 우리말을 눌러요'})),
 check:()=>[ox('학교 장터는 지난달에 열렸다.','○','Last month, our school held a market'),ox('글쓴이의 탁자에는 처음부터 손님이 많았다.','✕','nobody stopped at our table at first'),ox('열쇠고리는 작은 동물처럼 생겼다.','○','key rings which looked like small animals'),ox('글쓴이와 친구들은 점심 뒤에 오는 손님에게 할인해 준다고 했다.','✕','If you come before lunch'),ox('열쇠고리는 하나도 남지 않았다.','○','all the key rings were gone'),ox('글쓴이의 예산은 20,000원이었다.','✕','my budget was 10,000 won'),ox('글쓴이는 빨간 꼬리표가 달린 배낭을 샀다.','✕','I walked away'),ox('글쓴이는 이제 돈을 내기 전에 정말 필요한지 생각한다.','○','Do I really need this?'),
  mc('They were unique, but nobody stopped at our table at first. 에서 They는?','the key rings',['the students','the cookies','my friends'],'동물처럼 생긴 열쇠고리','가리키는 말 찾기'),
  mc('Her sign said, “If you buy two, you will get one more for free.” 에서 Her는?','쿠키를 판 여자아이의',['글쓴이의','선생님의','글쓴이 친구의'],'The girl who sold cookies','가리키는 말 찾기'),
  mc('“If you come before lunch, we will give you a discount.” 에서 we는?','글쓴이와 친구들',['학교 선생님들','쿠키를 산 손님들','배낭을 판 학생들'],'열쇠고리를 판 사람들이에요.','가리키는 말 찾기'),
  mc('“If I wait, somebody else will take it,” I thought. 에서 it은?','the backpack',['the red tag','the new sign','the key ring'],'한정 상품이라고 적힌 배낭','가리키는 말 찾기'),
  mc('If the answer is no, even a cheap product is too expensive. 에서 the answer는 어떤 질문의 답인가요?','Do I really need this?',['Is this really cheap?','How many are left?','Can I get a discount?'],'이것이 정말 필요한지 묻는 질문이에요.','가리키는 말 찾기')],
 pwrite:()=>[
  ty('Why did the writer walk away from the backpack?',mix(['Because ','','It was because ','The writer walked away because ','He walked away because ','She walked away because '],['the writer ','he ','she ','I '],['already had ','had '],['a similar backpack','a similar one','a backpack that was similar to it','a backpack which was similar to it','a backpack similar to it','one that was similar to it','one which was similar to it','a backpack that was similar','a backpack like it'],['.',' already.']).filter(x=>!/already had.*already\./.test(x)).concat('I already had a backpack that was similar to it, so I walked away.'),'the writer 대신 he나 she로 써도 정답이에요.','질문에 영어로 답하세요'),
  or('톰은 축구를 잘하는 친구가 있다.','Tom has a friend who plays soccer well.',['Tom','has','a friend','who','plays','soccer well'],'a friend를 who plays soccer well이 꾸며요.'),
  ty('What was the writer’s budget?',mix(['It was ','The budget was ','The writer’s budget was ','His budget was ','Her budget was ','My budget was ',''],['10,000 won.','ten thousand won.']),'','질문에 영어로 답하세요'),
  ty('네가 일찍 오면, 우리는 함께 점심을 먹을 수 있다. (if, come, early, can, have lunch)',mix(['If you come early, we can have lunch together.','We can have lunch together if you come early.','If you come early, we can have lunch with each other.']),'if 뒤에는 현재형 come을 써요.','우리말에 맞게 쓰세요')],
 key:()=>[[0,['who wanted','that wanted'],'사람 + who/that + 동사'],[1,['which looked','that looked'],'사물 + which/that + 동사'],[3,['who sold','that sold'],'사람 + who/that + 동사'],[9,['that had','which had'],'사물 + which/that + 동사'],[4,'If you buy','If + 주어 + 현재형 ~하면'],[6,'If you come','if 뒤에는 앞으로의 일도 현재형으로 써요.'],[11,'If I wait','if 뒤에는 앞으로의 일도 현재형으로 써요.'],[16,['If the answer is','If your answer is','If my answer is'],'the answer는 it으로 바꿀 수 있어서 is']].map(([i,x,n])=>{const a=[].concat(x)[0];return ty(S[i][0].replace(a,a.split(' ').map(()=>'____').join(' ')),x,n,S[i][1],a.split(' ').map(x=>x[0]+' _').join('  '));}),
 gwrite:()=>[
  ty('I have a cousin. She lives in Busan. (who)','I have a cousin who lives in Busan.','She를 빼고 who를 써요.','관계대명사로 두 문장을 연결하세요'),
  ty('He bought a robot. It can dance. (which)','He bought a robot which can dance.','It을 빼고 which를 써요.','관계대명사로 두 문장을 연결하세요'),
  ty('내일 비가 오면, 나는 집에 있을 것이다. (if, rain, will, stay home)',mix(['If it rains tomorrow, ','If tomorrow it rains, ','If it’s raining tomorrow, ','If it is raining tomorrow, '],['I will ','I’ll '],['stay home.','stay at home.']).concat(mix(['I will ','I’ll '],['stay home ','stay at home '],['if it rains tomorrow.','if it’s raining tomorrow.','if it is raining tomorrow.'])),'날씨를 말할 때 주어는 it. if 뒤에는 will을 쓰지 않아요.','우리말에 맞게 쓰세요'),
  ty('우리를 도와준 그 남자는 친절했다. (the man, who, help, kind)','The man who helped us was kind.','who helped us가 The man을 꾸미고, 문장의 동사는 was예요.','우리말에 맞게 쓰세요')]
};
const CORE='look for,souvenir,perfect,gift,traditional,kind,fan,popular,unique,expensive,shopper,various,strategy,influence,decision,sale,miss,product,limited,similar,information,spread,quickly,remember,budget,salesperson,example,effect,piece,rely on'.split(',');
const core=()=>ALL.filter(w=>CORE.includes(w.en));
const groups=()=>E.lv()!=='lo'?W:W.map(g=>({...g,w:g.w.filter(w=>CORE.includes(w.en))}));
const say3=(w)=>({...mc(w.en,w.ko,shuf(core().filter(x=>far(w,x))).slice(0,2).map(x=>x.ko),w.n,'알맞은 뜻은?'),en:w.en});
const len=e=>e.replace(/[A-Za-z]/g,'_ ').trim();
const wl=w=>more(ty(w.ko,w.en,w.n,'영어로 써요','글자 수  '+len(w.en)),w);
const dl=()=>D.flatMap(d=>d.l).map(x=>[x[1],x[2]]);
/* 넷째 자리: 뒤 문제의 답이 비쳐서 틀린 보기로 쓰지 않는 문장 번호 */
const mean=(L,i,k,no=[])=>({...mc(L[i][0],L[i][1],shuf(L.filter((p,j)=>p[1]!==L[i][1]&&!no.includes(j))).slice(0,2).map(p=>p[1]),'',k),en:L[i][0]});
const noh=q=>({...q,h:''});
/* 문장 빈칸에서만 더 맞는 말 (문제 차례대로) */
const FILL={6:['choice'],7:['special']};
Object.assign(Qs,{
 lmean:()=>shuf(core()).map((w,i)=>i<15?say3(w):mc(w.ko,w.en,shuf(core().filter(x=>far(w,x))).slice(0,2).map(x=>x.en),w.n,'알맞은 영어는?')),
 ltest:()=>shuf(core()).slice(0,15).map(say3),
 ldmean:()=>[0,2,3,5,7,8,9,12].map(i=>mean(dl(),i,'무슨 뜻일까요?')),
 ldcheck:()=>[
  mc('“I’m looking for a souvenir from Korea.”\n올리비아는 무엇을 찾고 있나요?','한국 기념품',['한국 음식','한국 지도'],'look for ~을 찾다 / souvenir 기념품','대화 「올리비아의 쇼핑」'),
  mc('“It’s very popular in summer.”\n준서는 전통 부채가 어떻다고 하나요?','여름에 인기 있다',['여름에 더 비싸다','겨울에 잘 팔린다'],'popular 인기 있는','대화 「올리비아의 쇼핑」'),
  mc('“Perfect! I’ll take it.”\n올리비아는 무엇을 하려고 하나요?','부채를 산다',['가게를 나간다','부채를 돌려준다'],'I’ll take it. 그걸로 살게요.','대화 「올리비아의 쇼핑」'),
  mc('“That’s too expensive for me.”\n예빈이는 머리핀이 어떻다고 하나요?','너무 비싸다',['너무 작다','너무 무겁다'],'expensive 비싼','대화 「사촌의 생일 선물」'),
  mc('“We’re having a sale on these.”\n휴대폰 케이스는 지금 어떤가요?','할인 판매 중이다',['모두 팔렸다','아직 팔지 않는다'],'have a sale 할인 판매를 하다','대화 「사촌의 생일 선물」'),
  mc('“They’re 8,000 won each.”\n무슨 뜻인가요?','한 개에 8,000원이다',['두 개에 8,000원이다','8,000원을 깎아 준다'],'each 한 개에','대화 「사촌의 생일 선물」')],
 ldtest:()=>[1,4,6,11].map(i=>mean(dl(),i,'무슨 뜻일까요?',[5,7,10,12,13])).concat([
  mc('사촌에게 줄 선물이 필요한 사람은?','예빈',['올리비아','준서'],'I need a birthday gift for my cousin.','누구일까요?'),
  mc('부채에 그림을 그리는 사람은?','준서의 삼촌',['올리비아의 사촌','도훈이의 누나'],'My uncle paints every fan','누구일까요?'),
  mc('열쇠고리를 이미 몇 개 가지고 있는 사람은?','올리비아',['예빈','도훈'],'I already have a few key rings.','누구일까요?'),
  mc('예빈이가 사기로 한 것은?','휴대폰 케이스 두 개',['머리핀 한 개','전통 부채 두 개'],'I’ll take two, one for her and one for me.','내용 알기')]),
 lflow:()=>[
  mc('글쓴이와 친구들은 장터에서 무엇을 팔았나요?','열쇠고리',['쿠키','배낭'],'My friends and I made key rings','글의 흐름'),
  mc('쿠키를 판 여자아이의 표지판에는 뭐라고 쓰여 있었나요?','두 개를 사면 하나를 더 준다',['점심 전에 오면 깎아 준다','오늘만 판다'],'If you buy two, you will get one more for free.','글의 흐름'),
  mc('새 표지판을 만든 뒤 어떻게 되었나요?','열쇠고리가 다 없어졌다',['아무도 오지 않았다','선생님이 표지판을 치우셨다'],'soon all the key rings were gone','글의 흐름'),
  mc('배낭의 빨간 꼬리표에는 뭐라고 쓰여 있었나요?','한정 상품, 두 개만 남음',['새 상품, 많이 남음','모든 상품 공짜'],'Limited product! Only two left!','글의 흐름'),
  mc('글쓴이는 왜 배낭을 사지 않았나요?','비슷한 배낭이 이미 있어서',['돈을 잃어버려서','친구가 먼저 사서'],'I already had a backpack that was similar to it','글의 흐름')],
 lsent:()=>[0,1,2,3,7,8,9,11].map(i=>mean(S,i,'무슨 뜻일까요?')),
 lcheck:()=>Qs.check().slice(0,8),
 lphr:()=>[['a friend who sings well','노래를 잘하는 친구',['친구가 잘하는 노래','친구와 노래하는 사람'],'who 뒤의 ‘노래를 잘하는’이 친구를 꾸며요.'],['the girl who sold cookies','쿠키를 판 여자아이',['쿠키를 산 여자아이','여자아이가 판 쿠키'],'who 뒤의 ‘쿠키를 판’이 여자아이를 꾸며요.'],['key rings which looked like animals','동물처럼 생긴 열쇠고리',['열쇠고리를 든 동물','동물이 만든 열쇠고리'],'which 뒤의 ‘동물처럼 생긴’이 열쇠고리를 꾸며요.'],['a backpack that had a red tag','빨간 꼬리표가 달린 배낭',['배낭에서 떼어 낸 빨간 꼬리표','빨간 꼬리표가 없는 배낭'],'앞에 있는 a backpack이 꾸밈을 받아요.'],['if you buy two','네가 두 개를 사면',['네가 두 개를 사서','네가 두 개를 샀지만'],'if ~하면, 만약 ~한다면'],['if I wait','내가 기다리면',['내가 기다리기 전에','내가 기다리기 때문에'],'if ~하면, 만약 ~한다면'],['if it rains tomorrow','내일 비가 오면',['내일 비가 오지만','내일 비가 올 때까지'],'if ~하면, 만약 ~한다면'],['if you don’t hurry','네가 서두르지 않으면',['네가 서두르면','네가 서두르지 않아서'],'if ~ don’t ~하지 않으면']].map(([q,a,w,n])=>mc(q,a,w,n,'무슨 뜻일까요?')),
 lorder:()=>[['쿠키를 판 여자아이',['the girl','who','sold cookies'],'꾸밈을 받는 말이 먼저, who 뒤에 ‘하다’가 바로 와요.'],['동물처럼 생긴 열쇠고리',['key rings','which','looked like','animals'],'사물 + which + 하다'],['나는 노래를 잘하는 친구가 있다.',['I have','a friend','who','sings well.'],'a friend를 who sings well이 꾸며요.'],['네가 두 개를 사면',['if','you','buy two'],'if + 누가 + 하다'],['내일 비가 오면',['if','it','rains','tomorrow'],'날씨를 말할 때는 it을 주어로 써요.'],['네가 일찍 오면, 우리는 놀 수 있다.',['If you','come early,','we','can play.'],'If + 누가 + 하다, 누가 + 할 수 있다']].map(([q,t,n])=>or(q,t.join(' '),t,n)),
 lright:()=>[
  mc('쿠키를 판 여자아이\nthe girl ____ sold cookies','who',['which'],'여자아이는 사람이에요. which는 사물이나 동물에게 써요.','알맞은 말은?'),
  mc('동물처럼 생긴 열쇠고리\nkey rings ____ looked like animals','which',['who'],'열쇠고리는 사물이에요. who는 사람에게 써요.','알맞은 말은?'),
  mc('부산에 사는 친구\na friend who ____ in Busan','lives',['live'],'a friend는 he나 she로 바꿀 수 있어서 lives예요.','알맞은 말은?'),
  mc('‘한정’이라고 쓰인 표지판들\nsigns that ____ “limited”','say',['says'],'signs는 they로 바꿀 수 있어서 say예요.','알맞은 말은?'),
  mc('내일 비가 오면, 나는 집에 있을 것이다.\nIf it ____ tomorrow, I will stay home.','rains',['will rain'],'if 뒤에는 앞으로의 일도 현재형으로 써요.','알맞은 말은?'),
  mc('내가 기다리면, 그가 그것을 가져갈 것이다.\nIf I wait, he ____ it.','will take',['took'],'앞으로 일어날 일이라서 will + 동사원형을 써요.','알맞은 말은?')],
 hform:()=>[['decide 결정하다 → 결정 (명사)','decision'],['hungry 배고픈 → 배고픔 (명사)','hunger'],['wide 넓은 → 널리 (부사)','widely'],['natural 자연스러운 → 자연스럽게 (부사)','naturally'],['tradition 전통 → 전통적인 (형용사)','traditional'],['limit 제한하다 → 제한된 (형용사)','limited']].map(([q,a])=>ty(q,a,'','형태를 바꿔 써요')),
 hword:()=>shuf(ALL).slice(0,40).map(wl),
 htest:()=>shuf(ALL).slice(0,30).map(wl),
 hfill:()=>Qs.fill().map((q,i)=>{const w=word(q.a),z=i<11?ty(q.q,q.a,w.n,'우리말 뜻: '+w.ko):ty(q.q,q.a,w.ko,'영어 풀이에 맞는 낱말을 써요','글자 수  '+len(q.a)),m=more(z,w);return {...m,a:m.a.concat(FILL[i]||[])};}),
 hdfill:()=>Qs.dfill().map(noh),
 hdwrite:()=>[['저는 한국 기념품을 찾고 있어요. (look for, a souvenir, from)',mix(['I’m ','I am '],'looking for a souvenir from Korea.')],['저는 열쇠고리가 이미 몇 개 있어요. (already, a few)',mix(['I already have a few ','I’ve already got a few ','I have already got a few ','I have a few '],['key rings','keyrings','key chains','keychains'],['.',' already.']).filter(x=>(x.match(/already/g)||[]).length===1)],['파란 것도 보여 주시겠어요? (can, show, the blue one)',['Can you show me the blue one, too?','Can you show me the blue one as well?','Can you show me the blue one also?','Can you also show me the blue one?','Can you show the blue one to me, too?','Can you show the blue one to me as well?','Can you also show the blue one to me?','Can you please show me the blue one, too?','Can you show me the blue one, too, please?']],['그걸로 살게요. (take)',['I’ll take it.','I will take it.','I’ll take that.','I will take that.','I’ll take that one.','I will take that one.']],['그것들은 한 개에 8,000원이에요. (they, won, each)',mix(['They’re ','They are '],['8,000 won each.','eight thousand won each.','each 8,000 won.','each eight thousand won.']).concat('They each are 8,000 won.','They cost 8,000 won each.','They each cost 8,000 won.')],['두 개 사시면 할인해 드릴게요. (if, buy, two, give, a discount)',mix(['If you buy two, ','If you buy two of them, '],['I’ll ','I will ','we’ll ','we will ','I’m going to ','I am going to ','we’re going to ','we are going to '],['give you a discount.','give a discount to you.','give a discount.']).concat(mix(['I’ll ','I will ','We’ll ','We will ','I’m going to ','I am going to ','We’re going to ','We are going to '],['give you a discount ','give a discount to you ','give a discount '],['if you buy two.','if you buy two of them.']))]].map(([q,a])=>ty(q,a,'','괄호 안의 말을 써서 문장을 완성해요 (모양을 바꿔야 할 수도 있어요)')),
 hpwrite:()=>Qs.pwrite().concat([
  ty('What did the key rings look like?',mix(['They looked like ','The key rings looked like ','Like ',''],['small animals.','little animals.','animals.']),'look like + 명사 ~처럼 생기다','질문에 영어로 답하세요'),
  ty('What question does the writer always ask before paying?',mix(['','It is ','It’s ','The question is ','The writer asks, ','The writer always asks, ','He asks, ','She asks, ','He always asks, ','She always asks, ','I ask, ','I always ask, '],'“Do I really need this?”').concat(mix(['The writer asks, ','The writer always asks, ','He asks, ','She asks, ','He always asks, ','She always asks, '],'“Do I really need this?” ',['before paying.','before I pay.','before he pays.','before she pays.','before the writer pays.']),'I always ask one question before I pay: “Do I really need this?”','Now I always ask one question before I pay: “Do I really need this?”'),'','질문에 영어로 답하세요'),
  ty('우리 옆에서 쿠키를 판 여자아이는 줄이 길었다. (the girl, who, next to, a long line)',['The girl who sold cookies next to us had a long line.','The girl who was selling cookies next to us had a long line.','The girl who sold the cookies next to us had a long line.','The girl next to us who sold cookies had a long line.'],'who sold cookies next to us가 The girl을 꾸미고, 문장의 동사는 had예요.','우리말에 맞게 쓰세요'),
  ty('답이 ‘아니요’라면 싼 상품조차도 너무 비싸다. (if, the answer, even, a cheap product)',['If the answer is no, even a cheap product is too expensive.','Even a cheap product is too expensive if the answer is no.'],'if절은 앞에도 뒤에도 올 수 있어요. 앞에 올 때는 쉼표를 써요.','우리말에 맞게 쓰세요')]),
 hkey:()=>Qs.key().map(noh),
 hgram:()=>[
  mc('어법상 틀린 문장은?','The boy who live next door is kind.',['I know a man who speaks Chinese.','She has a cat that likes fish.','These are the buses which go to the park.'],'The boy는 he로 바꿀 수 있어서 who 뒤에 lives를 써야 해요.','심화'),
  mc('who의 쓰임이 나머지와 다른 것은?','Do you know who that man is?',['I met a boy who likes robots.','The girl who won the race is Yuna.','He has an aunt who teaches art.'],'‘누구’라는 뜻의 의문사예요. 나머지는 앞의 사람을 꾸미는 관계대명사예요.','심화'),
  mc('if의 뜻이 나머지와 다른 것은?','I don’t know if she is at home.',['If you are tired, go to bed.','You can use my pen if you need it.','If ice gets warm, it becomes water.'],'‘~인지’라는 뜻이에요. 나머지는 ‘~하면’이에요.','심화'),
  mc('If it ____ tomorrow, we ____ the game.','rains – will cancel',['will rain – will cancel','will rain – cancel','rained – will cancel'],'if 뒤에는 앞으로의 일도 현재형으로, 쉼표 뒤에는 will + 동사원형을 써요.','빈칸에 차례로 알맞은 것은?'),
  mc('The people who ____ in this town ____ friendly.','live – are',['lives – are','live – is','lives – is'],'The people은 they로 바꿀 수 있어서 live와 are를 써요.','빈칸에 차례로 알맞은 것은?'),
  mc('I have a friend ____ has a dog ____ can swim.','who – which',['which – who','who – who','which – which'],'a friend는 사람, a dog는 동물이에요.','빈칸에 차례로 알맞은 것은?')],
 hgwrite:()=>Qs.gwrite().concat([
  ty('The bag is mine. It is on the chair. (that)',['The bag that is on the chair is mine.','The bag that’s on the chair is mine.'],'The bag 바로 뒤에 that is on the chair를 넣어요.','관계대명사로 두 문장을 연결하세요'),
  ty('Take a taxi, or you will be late. (If ~ don’t)',mix(['If you don’t take a taxi, '],['you will be late.','you’ll be late.']),'명령문, or ~ …해라, 그렇지 않으면 ~','If로 시작하는 문장으로 바꾸세요'),
  ty('나는 그림이 많은 책을 좋아한다. (books, which, have, many pictures)',['I like books which have many pictures.','I like the books which have many pictures.'],'books는 they로 바꿀 수 있어서 which 뒤에 have를 써요.','우리말에 맞게 쓰세요'),
  ty('네가 서두르지 않으면, 너는 기차를 놓칠 것이다. (if, hurry, miss, the train)',mix(['If you don’t hurry, ','If you don’t hurry up, '],['you will miss the train.','you’ll miss the train.','you are going to miss the train.','you’re going to miss the train.']).concat(mix(['You will miss the train ','You’ll miss the train ','You are going to miss the train ','You’re going to miss the train '],['if you don’t hurry.','if you don’t hurry up.'])),'if 뒤에는 will not이 아니라 don’t를 써요.','우리말에 맞게 쓰세요')])
});
const PICK=`# 우리 열쇠고리 가게
Last month, our school [held*/holds] a market for students [which/who*] wanted to sell things. My friends and I made key rings which [looked*/looking] like small animals. They were unique, but nobody stopped at our table at first. The girl who sold cookies next to us [having/had*] a long line. Her sign said, “If you [buy*/will buy] two, you will get one more for free.” That was her marketing strategy! We quickly made a new sign: “If you come before lunch, we will [gave/give*] you a discount.” The news spread, and soon all the key rings [was/were*] gone.
# 이번에는 내가 손님
In the afternoon, I [became*/become] a shopper, and my budget was 10,000 won. I found a backpack [who/that*] had a red tag on it. The tag said, “Limited product! Only two left!” “If I [wait*/will wait], somebody else will [take*/takes] it,” I thought. Then I remembered our own sign and [laugh/laughed*]. Signs that [says/say*] “limited” or “only today” can [influence*/influences] our decisions. I already had a backpack that was similar [to*/with] it, so I walked away. Now I always ask one question before I pay: “Do I really need this?” If the answer is no, even a cheap product [are/is*] too expensive.`;
const BLANK=`# 우리 열쇠고리 가게
Last month, our [school] held a market for [students] who wanted to sell things. My friends and I made key rings which looked like [small] animals. They were [unique], but nobody [stopped] at our table at first. The girl who sold [cookies] next to us had a long [line]. Her sign said, “If you buy two, you will get one more for [free].” That was her marketing [strategy]! We quickly made a new sign: “If you come before [lunch], we will give you a [discount].” The news [spread], and soon all the key rings were gone.
# 이번에는 내가 손님
In the [afternoon], I became a [shopper], and my [budget] was 10,000 won. I found a backpack that had a [red] tag on it. The tag said, “Limited product! Only two left!” “If I wait, somebody [else] will take it,” I thought. Then I [remembered] our own sign and laughed. Signs that say “limited” or “only today” can [influence] our decisions. I already had a backpack that was [similar] to it, so I walked away. Now I always ask one question before I pay: “Do I really need this?” If the answer is no, even a [cheap] product is too expensive.`;
const HBLANK=['[held] a market|held a market','key rings [which] looked|key rings which looked','who [sold] |who sold ','We [quickly] made|We quickly made','were [gone].|were gone.','If I [wait],|If I wait,','our [decisions].|our decisions.','before I [pay]:|before I pay:','really [need] this|really need this','too [expensive].|too expensive.'].reduce((t,x)=>{const [a,b]=x.split('|');return t.replace(b,a);},BLANK);
const FIX=`# 지문 1 · 지난달에 있었던 일이에요 · 어법상 틀린 곳 다섯 군데
Last month, our school held a market for students [which=who/that=사람을 꾸민다] wanted to sell things. My friends and I made key rings which [looks=looked/look=key rings는 they로 바꿀 수 있고, 지난달의 일이다] like small animals. They were unique, but nobody stopped at our table at first. The girl who sold cookies next to us [having=had=문장의 동사가 필요하다] a long line. Her sign said, “If you [bought=buy=뒤에 will이 있는 앞으로의 일이라서 if 뒤에 현재형을 쓴다] two, you will get one more for free.” That was her marketing strategy! We quickly made a new sign: “If you come before lunch, we will give you a discount.” The news spread, and soon all the key rings [was=were=the key rings는 they로 바꿀 수 있다] gone.
# 지문 2 · 어법상 틀린 곳 세 군데와 내용이 맞지 않는 낱말 두 개
In the afternoon, I became a [salesperson=shopper/customer/buyer/consumer=이번에는 물건을 사는 사람이 되었다], and my budget was 10,000 won. I found a backpack [who=that/which=사물을 꾸민다] had a red tag on it. The tag said, “Limited product! Only two left!” “If I wait, somebody else will take it,” I thought. Then I remembered our own sign and laughed. Signs that [says=say=Signs는 they로 바꿀 수 있다] “limited” or “only today” can influence our decisions. I already had a backpack that was [different=similar=비슷한 배낭이 이미 있어서 사지 않았다] to it, so I walked away. Now I always ask one question before I pay: “Do I really need this?” If the answer is no, even a cheap product [are=is=a cheap product는 it으로 바꿀 수 있다] too expensive.`;

/* ===== 단계 ===== */
const MID=[
{t:'어휘',d:'워크북 2~7쪽 · 57개',s:[
 ['단어 보기','발음을 듣고 뜻을 가려 봐요','2~4쪽',()=>vList()],
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~4쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','5쪽',()=>pairs(SYN)],
 ['뜻 보고 쓰기','첫 글자를 보고 영어로 써요 · 21문제','6~7쪽',()=>quiz('write')],
 ['문장·영어 풀이','문장과 영영풀이에 맞는 낱말을 골라요 · 19문제','3~7쪽',()=>quiz('fill')],
 ['어휘 시험','80점이면 통과 · 20문제','전체',()=>quiz('vtest',80)]]},
{t:'대화문',d:'새로 쓴 대화 2개',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['핵심 표현','찾는 물건을 말하고, 사겠다고 하는 말 · 4문제','새로 씀',()=>quiz('dexp')],
 ['대화 빈칸','들은 말을 써요 · 8문제','새로 씀',()=>quiz('dfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화문 시험','80점이면 통과 · 10문제','새로 씀',()=>quiz('dtest',80)]]},
{t:'본문',d:'Our Key Ring Shop · 새로 쓴 지문',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['끊어 읽고 해석하기','빗금대로 끊어 읽고 우리말을 맞춰요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 4문제','새로 씀',()=>quiz('pwrite')],
 ['지문 빈칸 완성','첫 글자를 보고 21곳을 채워요','새로 씀',()=>blank()]]},
{t:'문법',d:'주격 관계대명사 · 접속사 if · 워크북 20~22쪽',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','9·12·15·21쪽',()=>gram()],
 ['지문 속 핵심문법','지문에서 찾아 완성해요 · 8문제','새로 씀',()=>quiz('key')],
 ['어법 고르기','지문을 읽으며 16곳을 골라요','새로 씀',()=>pick()],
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
{t:'본문',d:'Our Key Ring Shop · 내용 파악 위주',s:[
 ['듣고 읽기','문장마다 해석을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','누가 무엇을 왜 했는지 · 5문제','새로 씀',()=>quiz('lflow')],
 ['끊어 읽고 해석하기','우리말 조각을 순서대로 눌러요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['문장 뜻 고르기','셋 가운데 알맞은 뜻을 골라요 · 8문제','새로 씀',()=>quiz('lsent')],
 ['내용 확인','○✕로 답해요 · 8문제','새로 씀',()=>quiz('lcheck')]]},
{t:'문법',d:'쓰지 않고 고르고 순서 맞추기',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','9·12·15·21쪽',()=>gram()],
 ['무슨 뜻일까','꾸미는 말과 ‘~하면’의 뜻을 골라요 · 8문제','새로 씀',()=>quiz('lphr')],
 ['순서 맞추기','낱말 조각을 눌러 말을 만들어요 · 6문제','새로 씀',()=>quiz('lorder')],
 ['맞는 말 고르기','둘 가운데 하나를 골라요 · 6문제','새로 씀',()=>quiz('lright')]]}];
/* 상: 첫 글자 힌트 없이, 문장 쓰기와 심화 문제를 더함 */
const HI=[
{t:'어휘',d:'57개 전부 · 첫 글자 힌트 없음',s:[
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~4쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','5쪽',()=>pairs(SYN)],
 ['형태 바꾸기','명사·부사·형용사로 바꿔 써요 · 6문제','5쪽',()=>quiz('hform')],
 ['뜻 보고 쓰기','글자 수만 보고 써요 · 40문제','2~7쪽',()=>quiz('hword')],
 ['문장·영어 풀이 쓰기','보기 없이 직접 써요 · 19문제','3~7쪽',()=>quiz('hfill')],
 ['어휘 시험','쓰기 30문제 · 90점이면 통과','전체',()=>quiz('htest',90)]]},
{t:'대화문',d:'대화 2개 · 문장 쓰기까지',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['대화 빈칸','힌트 없이 써요 · 8문제','새로 씀',()=>quiz('hdfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화 영작','우리말을 보고 문장을 써요 · 6문제','새로 씀',()=>quiz('hdwrite')],
 ['대화문 시험','10문제 · 90점이면 통과','새로 씀',()=>quiz('dtest',90)]]},
{t:'본문',d:'Our Key Ring Shop · 서술형 강화',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 8문제','새로 씀',()=>quiz('hpwrite')],
 ['지문 빈칸 완성','힌트 없이 31곳을 채워요','새로 씀',()=>blank(true)]]},
{t:'문법',d:'주격 관계대명사 · 접속사 if · 심화',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','9·12·15·21쪽',()=>gram()],
 ['지문 속 핵심문법','힌트 없이 완성해요 · 8문제','새로 씀',()=>quiz('hkey')],
 ['어법 고르기','지문을 읽으며 16곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['심화 문제','시험에 나오는 어려운 유형 · 6문제','새로 씀',()=>quiz('hgram')],
 ['문법 서술형','문장 연결·바꾸기와 영작 · 8문제','새로 씀',()=>quiz('hgwrite')]]}];
const LV={lo:{n:'🌱 하 · 기초',st:LO,m:'단어 30개 · 영어 쓰기 없음 · 통과 70점'},mid:{n:'🌿 중 · 기본',st:MID,m:'단어 57개 · 첫 글자 힌트를 보고 쓰기 · 통과 80점'},hi:{n:'🌳 상 · 심화',st:HI,m:'단어 57개 · 힌트 줄이고 문장 쓰기 추가 · 통과 90점'}};
const total=l=>LV[l].st.flatMap(x=>x.s).reduce((n,y)=>{const f=y[3].toString(),m=f.match(/quiz\('(\w+)'/);return n+(m?Qs[m[1]]().length:/blank\(true/.test(f)?31:/blank/.test(f)?21:/pick/.test(f)?16:/fix/.test(f)?10:/pairs\(\[/.test(f)?15:/pairs/.test(f)?10:0);},0);
const SYN=[['뜻이 같은 말',[['hold on','wait'],['rely on','depend on'],['gift','present'],['again and again','many times'],['various','different kinds of']]],['뜻이 반대인 말',[['expensive','cheap'],['buy','sell'],['remember','forget'],['end','start'],['first','last']]]];
const GRAM=`<div class="card"><b>핵심문법 ① 주격 관계대명사 who / which / that</b><div class="gr"><b>명사 + who/which/that + 동사</b><br>관계대명사가 뒤 문장의 주어 역할을 해요. 그래서 바로 뒤에 동사가 와요.</div><p>○ <b>the girl who sold cookies</b> 쿠키를 판 여자아이<br>✕ the girl who she sold cookies</p><p>· 사람: who / that &nbsp; · 사물·동물: which / that</p><p>관계대명사 뒤의 동사는 앞에 있는 명사에 맞춰요.<br><b>a friend who lives in Busan</b> 부산에 사는 친구 (a friend → he/she)<br><b>signs that say “limited”</b> ‘한정’이라고 쓰인 표지판들 (signs → they)</p><p>꾸미는 말이 길어도 문장의 동사는 따로 있어요.<br><b>The girl who sold cookies had a long line.</b> 쿠키를 판 여자아이는 줄이 길었다.</p><p>구별하기: <b>I don’t know who she is.</b>의 who는 ‘누구’라는 뜻의 의문사예요. 앞에 꾸밈을 받는 명사가 없어요.</p></div>
 <div class="card"><b>핵심문법 ② 접속사 if</b><div class="gr"><b>If + 주어 + 현재형, 주어 + will/can + 동사원형</b><br>만약 ~한다면, ~하면<br>앞으로의 일이라도 ‘~하면’의 if 뒤에는 will을 쓰지 않아요.</div><p>○ <b>If it rains tomorrow, I will stay home.</b> 내일 비가 오면, 나는 집에 있을 것이다.<br>✕ If it will rain tomorrow, I will stay home.</p><p>· 늘 그런 일이나 사실을 말할 때는 쉼표 뒤에도 현재형을 써요.<br><b>If ice gets warm, it becomes water.</b> 얼음은 따뜻해지면 물이 된다.</p><p>· if가 있는 부분은 뒤로 보낼 수 있어요. 그때는 보통 쉼표를 쓰지 않아요.<br><b>I will stay home if it rains tomorrow.</b></p><p>· ‘~하지 않으면’은 if ~ don’t / doesn’t예요. ‘명령문, or ~’와 뜻이 같아요.<br><b>If you don’t hurry, you will be late.</b> = <b>Hurry, or you will be late.</b> 서두르지 않으면 늦을 거야.</p><p>구별하기: <b>I wonder if he likes me.</b>의 if는 ‘~인지’라는 뜻이에요. 그가 나를 좋아하는지 궁금하다.</p></div>`;
/* 음원: 단어 w00~, 대화 d0-0~, 본문 s00~ (차례대로) */
const AUDIO={};const no=i=>String(i).padStart(2,'0');
ALL.forEach((w,i)=>AUDIO[w.en]='w'+no(i));D.forEach((d,i)=>d.l.forEach((x,k)=>AUDIO[x[1]]=`d${i}-${k}`));S.forEach((x,i)=>AUDIO[x[0]]='s'+no(i));
return { W, D, S, Qs, PICK, BLANK, HBLANK, FIX, GRAM, SYN, LV, total, groups, AUDIO, audioBase: 'naesin-audio/m2-donga4/' };
} });
