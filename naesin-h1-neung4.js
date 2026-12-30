/* 심쿵에듀 내신대비 단원 자료: 능률(오선영) 고1 공통영어1 4과
   우리 워크북 「고1 능률(오선영) 4과」의 단어와, 같은 주제·문법으로 새로 쓴 지문(Seven Umbrellas)·대화문·문제예요. 교과서 원문은 넣지 않아요.
   화면은 naesin-study.js 가 그려요. */
'use strict';
window.NS_PACKS = window.NS_PACKS || [];
NS_PACKS.push({ id: 'neung-h1-4', book: '능률(오선영)', grade: '고1', lesson: '4과', title: '뜻 설명하기 · 더 좋아하는 것 묻기 · 사진의 힘', passage: 'Seven Umbrellas · 우산 일곱 개',
  book_parts: { 어휘: [2, 3, 4, 5], 대화문: [6, 7, 8, 9], 문법: [10, 11], 본문: [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29] }, make(E) {
const { shuf, mc, ox, ty, or, wr, vList, memo, pairs, quiz, talk, read, blank, gram, pick, fix } = E;
const W = [
['본문 어휘 ①',2,`capture|포착하다, 담아내다|capture a scene 장면을 담다
scene|장면|a scene from a movie 영화의 한 장면
grab hold of|~을 사로잡다, 움켜잡다|grab – grabbed – grabbed
convey|전달하다|convey a message 메시지를 전하다
complex|복잡한|= complicated
in an instant|순식간에|= very quickly
spark|일으키다, 촉발하다|명사로는 ‘불꽃’
a great number of|아주 많은|뒤에 셀 수 있는 명사의 복수형
industry|산업|industrial 산업의
steady|안정적인, 꾸준한|a steady job 안정적인 일자리
waste|폐기물, 쓰레기|동사로는 ‘낭비하다’
polluted|오염된|pollution 오염
regard A as B|A를 B로 여기다|= think of A as B
economic|경제의|economy 경제
catch fire|불이 붙다|catch – caught – caught
beneath|~의 아래에|= under
record|기록하다|명사로는 ‘기록’
article|기사|publish an article 기사를 싣다
flame|불길, 불꽃|flames and smoke 불길과 연기
put out|(불을) 끄다|put – put – put
occur|일어나다, 발생하다|= happen
have an impact on|~에 영향을 주다|= have an effect on`],
['본문 어휘 ②',3,`attitude|태도, 마음가짐|an attitude toward ~에 대한 태도
be aware of|~을 알고 있다|awareness 의식, 관심
symbol|상징|symbolize 상징하다
standard|기준|safety standards 안전 기준
establish|수립하다, 세우다|= set up
dramatic|극적인|dramatically 극적으로
demand|수요, 요구|the demand for ~에 대한 수요
employ|고용하다|employment 고용
laborer|노동자|labor 노동
go on strike|파업하다|strike 파업
reveal|드러내다, 밝히다|↔ hide 숨기다
cruel|잔인한|cruelty 잔인함
quit|그만두다|quit – quit – quit
pretend to|~하는 척하다|pretend to + 동사원형
expose|폭로하다|expose the truth 진실을 폭로하다
take advantage of|~을 이용하다|take – took – taken
tragic|비극적인|tragedy 비극
cannot help but|~하지 않을 수 없다|뒤에 동사원형
exhibition|전시회|exhibit 전시하다
ban|금지하다|↔ allow 허락하다
illegal|불법적인|↔ legal 합법적인
worth|~의 가치가 있는|be worth + 명사 / 동명사`],
['대화문 표현','6~9',`be focused on|~에 중점을 두다|focus 초점, 집중하다
instrument|악기|play an instrument 악기를 연주하다
definitely|확실히, 꼭|definite 확실한
recommend|추천하다|recommend A to B A를 B에게 추천하다
be willing to|기꺼이 ~하다|뒤에 동사원형
consume|소비하다|consumer 소비자
generation|세대|the younger generation 젊은 세대
traditional|전통적인|tradition 전통
source|출처, 원천|a source of news 뉴스를 얻는 곳
transform|완전히 바꾸다|= change completely
accurate|정확한|↔ inaccurate 부정확한
misleading|오해를 부르는|mislead 오해하게 하다
spread|퍼지다|spread – spread – spread
convenient|편리한|↔ inconvenient 불편한
excessive|지나친, 과도한|excess 지나침, 초과
packaging|포장, 포장재|plastic packaging 플라스틱 포장
eco-friendly|친환경적인|an eco-friendly bag 친환경 가방
be satisfied with|~에 만족하다|satisfy 만족시키다
keep track of|~을 계속 기록하다|keep – kept – kept
function|기능|a useful function 유용한 기능`]
].map(([t,p,s])=>({t,p,w:s.split('\n').map(l=>{const [en,ko,n]=l.split('|');return {en,ko,n};})}));
const ALL = W.flatMap(g=>g.w);

const D = [
{t:'오래된 필름 카메라',f:'더 좋아하는 것 묻고 답하기 · 뜻 설명하기',l:[
 ['Yuri','Noah, is that a film camera? I haven’t seen one in years.','노아야, 그거 필름 카메라야? 정말 오랜만에 본다.'],
 ['Noah','Yes, it was my grandfather’s. I’ve started taking pictures with it on weekends.','응, 할아버지가 쓰시던 거야. 주말마다 이걸로 사진을 찍기 시작했어.'],
 ['Yuri','Cool! Which do you prefer, film cameras or phone cameras?','멋지다! 필름 카메라와 휴대전화 카메라 중에 어느 것을 더 좋아해?'],
 ['Noah','I prefer film cameras. I can take only thirty-six pictures, so I choose each scene carefully.','나는 필름 카메라를 더 좋아해. 서른여섯 장만 찍을 수 있어서 장면 하나하나를 신중하게 골라.'],
 ['Yuri','Hmm, I prefer my phone because it’s more convenient. I can share pictures in an instant.','음, 나는 휴대전화가 더 편리해서 더 좋아. 사진을 순식간에 나눌 수 있거든.'],
 ['Noah','That’s true, but waiting is part of the fun. I can’t see my pictures until they are printed.','맞아, 하지만 기다리는 것도 재미의 일부야. 사진이 인화될 때까지는 볼 수가 없거든.'],
 ['Yuri','Really? This means that every picture is a surprise!','정말? 이건 모든 사진이 깜짝 선물이라는 뜻이네!'],
 ['Noah','Exactly. I’ll lend you my camera if you are willing to try it.','바로 그거야. 네가 기꺼이 해 볼 마음이 있으면 내 카메라를 빌려줄게.']]},
{t:'샴푸 병의 초록색 표시',f:'뜻 묻고 설명하기 · 더 좋아하는 것 묻고 답하기',l:[
 ['Jia','Eric, look at this shampoo bottle. What does this green mark mean?','에릭, 이 샴푸 병 좀 봐. 이 초록색 표시는 무슨 뜻이야?'],
 ['Eric','It means that the packaging is made from recycled plastic.','포장이 재활용 플라스틱으로 만들어졌다는 뜻이야.'],
 ['Jia','Oh, so it’s an eco-friendly product. Do you often use this brand?','아, 그럼 친환경 제품이구나. 너는 이 상표를 자주 써?'],
 ['Eric','Yes, and I’m really satisfied with it. You can also refill your old bottles at this store.','응, 나는 정말 만족해. 이 가게에서는 쓰던 병을 다시 채울 수도 있어.'],
 ['Jia','That’s a great idea! Which do you prefer, buying a new bottle or refilling an old one?','정말 좋은 생각이다! 새 병을 사는 것과 헌 병을 다시 채우는 것 중에 어느 쪽을 더 좋아해?'],
 ['Eric','I prefer refilling. It’s cheaper, and it cuts down on waste.','나는 다시 채우는 게 더 좋아. 더 싸고 쓰레기도 줄여 주거든.'],
 ['Jia','I’ll definitely try it. Is the refill machine hard to use?','나도 꼭 해 볼게. 리필 기계는 쓰기 어려워?'],
 ['Eric','Not at all. It even has a function that weighs the bottle for you.','전혀. 병의 무게를 대신 재 주는 기능까지 있어.']]}];

const S = [
['Sora joined the photo club because she wanted to capture beautiful scenes, such as sunsets and flowers.','소라는 노을과 꽃 같은 아름다운 장면을 담고 싶어서 사진 동아리에 들어갔다.','want + to부정사 ~하고 싶어 하다 / such as ~와 같은'],
['Every morning, she passed Hill Street Bus Stop, which had neither a roof nor a bench.','매일 아침 그녀는 힐 스트리트 버스 정류장을 지나갔는데, 그곳에는 지붕도 벤치도 없었다.',', which: 앞의 버스 정류장을 덧붙여 설명한다 / neither A nor B A도 B도 아닌',2],
['Local people had written to the city about the problem several times, but nothing had changed.','주민들이 그 문제로 시에 여러 번 편지를 썼지만, 아무것도 달라지지 않았다.','had written, had changed: 소라가 사진을 찍기 전의 일이므로 과거완료(had + p.p.)'],
['One rainy day in June, Sora looked at a long line of people waiting there without any shelter.','6월의 어느 비 오는 날, 소라는 비를 피할 곳도 없이 그곳에서 기다리고 있는 긴 줄의 사람들을 바라보았다.','waiting ~이 앞의 people을 꾸민다 / shelter 비바람을 피할 곳',1],
['An old man holding a large umbrella was covering a little girl standing next to him.','큰 우산을 들고 있는 한 노인이 자기 옆에 서 있는 어린 소녀를 가려 주고 있었다.','holding은 An old man을, standing은 a little girl을 꾸민다. 문장의 동사는 was covering',1],
['His own shoulder, which was getting wet, did not seem to bother him.','그의 어깨는 젖어 가고 있었는데, 그는 그것을 신경 쓰지 않는 것 같았다.',', which was getting wet이 문장 가운데에 끼어 His own shoulder를 덧붙여 설명한다 / bother 신경 쓰이게 하다',2],
['Sora, who usually photographed only pretty things, could not help but take out her camera.','소라는 보통 예쁜 것만 사진에 담았는데, 카메라를 꺼내지 않을 수 없었다.',', who: 앞의 Sora를 덧붙여 설명한다 / cannot help but + 동사원형 ~하지 않을 수 없다',2],
['In an instant, she captured the tired faces looking down the road under seven umbrellas.','순식간에 그녀는 우산 일곱 개 아래에서 길 저쪽을 바라보는 지친 얼굴들을 담았다.','looking ~이 the tired faces를 꾸민다 / in an instant 순식간에',1],
['A month later, she showed the picture at the school exhibition, which was open to everyone in town.','한 달 뒤 그녀는 학교 전시회에서 그 사진을 보여 주었는데, 그 전시회는 동네 사람 누구나 볼 수 있었다.',', which: 앞의 the school exhibition을 덧붙여 설명한다 / be open to ~에게 열려 있다',2],
['Visitors passing through the hall stopped in front of it and stood there silently for a while.','복도를 지나가던 방문객들은 그 앞에 멈춰 서서 한동안 말없이 서 있었다.','passing ~이 Visitors를 꾸민다. 문장의 동사는 stopped와 stood',1],
['One of them was Ms. Oh, who worked for the local newspaper and knew the bus stop well.','그들 가운데 한 명은 오 기자였는데, 그녀는 지역 신문사에서 일했고 그 정류장을 잘 알고 있었다.',', who: 앞의 Ms. Oh를 덧붙여 설명한다. worked와 knew가 이어진다',2],
['She put the photo on the front page, which surprised Sora more than anyone else.','그녀는 그 사진을 신문 1면에 실었는데, 그것은 누구보다도 소라를 놀라게 했다.',', which: 앞 절 전체(사진을 1면에 실은 것)를 받는다 / the front page 신문 1면',2],
['Long letters had already conveyed the same problem, but they had never touched people’s hearts.','긴 편지들이 이미 같은 문제를 전했지만, 그 편지들은 한 번도 사람들의 마음을 움직이지 못했다.','convey 전달하다 / touch one’s heart 마음을 움직이다'],
['This single picture, however, revealed what waiting in the rain really felt like.','그러나 이 사진 한 장은 빗속에서 기다리는 것이 실제로 어떤 느낌인지를 드러냈다.','what ~ feel like ~이 어떤 느낌인지 / 여기서 waiting은 ‘기다리는 것’이라는 뜻의 동명사'],
['People living in other neighborhoods began to ask why the stop had been ignored for so long.','다른 동네에 사는 사람들이 왜 그 정류장이 그렇게 오랫동안 무시되어 왔는지 묻기 시작했다.','living ~이 People을 꾸민다 / why + 주어 + 동사: 간접의문문의 어순',1],
['By the end of autumn, the city had built a roof and a long wooden bench there.','가을이 끝날 무렵, 시는 그곳에 지붕과 긴 나무 벤치를 만들어 놓았다.','by ~까지 / had built: 가을이 끝나기 전에 이미 다 만들었다는 뜻의 과거완료'],
['Sora still enjoys beautiful sunsets, but now she also turns her camera toward people hoping for a change.','소라는 여전히 아름다운 노을을 좋아하지만, 이제는 변화를 바라는 사람들에게도 카메라를 돌린다.','hoping ~이 people을 꾸민다 / hope for ~을 바라다',1],
['A photo showing one rainy morning moved the whole town, which taught her the true power of a camera.','비 오는 어느 아침을 보여 주는 사진 한 장이 온 동네를 움직였는데, 그것은 그녀에게 카메라의 진정한 힘을 가르쳐 주었다.','핵심문법 두 가지가 모두 들어 있는 문장 / which는 앞 절 전체를 받는다',3]];

const word=en=>ALL.find(w=>w.en===en);
/* 첫 글자나 글자 수 힌트에 맞는 다른 낱말도 정답으로 받아요 */
const SAME={capture:['catch'],scene:['shot','sight'],'grab hold of':['get hold of','take hold of','catch hold of','grab'],convey:['communicate','deliver','carry','transmit'],complex:['complicated'],'in an instant':['in a moment','in a flash','in no time','in a second','instantly'],spark:['start','trigger','cause','stir','stir up','set off'],'a great number of':['a good number of','a large number of','a great many','a good many','a lot of','lots of'],steady:['stable','secure'],waste:['trash','garbage','rubbish'],polluted:['contaminated'],'regard A as B':['view A as B','see A as B','think of A as B','consider A as B','consider A B','look on A as B'],'catch fire':['catch on fire'],beneath:['below','under','underneath'],record:['write down','register','note down'],article:['report','story'],flame:['blaze','flames','fire','flare','spark'],'put out':['extinguish'],occur:['happen','arise','take place'],'have an impact on':['have an effect on','have an influence on','have impact on','affect','influence','impact'],attitude:['mindset'],'be aware of':['be conscious of','know of'],symbol:['sign','emblem'],standard:['criterion','criteria'],establish:['set up','found'],demand:['need','request'],employ:['hire'],laborer:['labourer','worker'],'go on strike':['go on a strike','be on strike','strike'],reveal:['expose','show','uncover','disclose','unveil'],expose:['reveal','uncover','disclose'],cruel:['brutal','harsh'],quit:['stop','give up'],'take advantage of':['make use of','exploit'],'cannot help but':['can’t help but','can not help but','cannot but','cannot choose but'],exhibition:['exhibit','exposition'],ban:['forbid','prohibit','bar'],illegal:['unlawful','illicit'],worth:['worthy of','worthy'],'be focused on':['focus on','be centered on','concentrate on'],instrument:['musical instrument'],definitely:['certainly','surely','absolutely','for sure'],recommend:['suggest'],'be willing to':['be happy to','be glad to','be ready to'],consume:['use','spend'],traditional:['conventional'],source:['origin'],transform:['change completely','completely change'],accurate:['exact','correct','precise'],misleading:['deceptive'],convenient:['handy'],excessive:['extreme','undue','extravagant'],packaging:['packing','package','wrapping'],'eco-friendly':['ecofriendly','environmentally friendly','environment-friendly','earth-friendly'],'be satisfied with':['be happy with','be pleased with','be content with'],'keep track of':['keep a record of','keep records of','keep a track of','keep recording'],function:['feature']};
const more=(q,w)=>({...q,a:[].concat(q.a,SAME[w.en]||[])}), wk=w=>more(wr(w.ko,w.en),w);
/* 말 조각을 이어 인정하는 답을 모두 만들어요 */
const all=(...p)=>p.reduce((r,b)=>r.flatMap(x=>b.map(y=>(x+' '+y).trim())),['']);
const IM=['I’m','I am'];
const Qs = {
 write:()=>'capture|convey|complex|steady|waste|polluted|article|flame|occur|attitude|symbol|standard|dramatic|reveal|cruel|tragic|exhibition|illegal|recommend|accurate|convenient'.split('|').map(e=>wk(word(e))),
 fill:()=>{const g=(L,box)=>L.map(([q,a])=>mc(q,a,shuf(box.filter(b=>b!==a)).slice(0,3),'','빈칸에 알맞은 낱말은?'));
  return g([['The map was not ____. It showed our school on the wrong street.','accurate'],['In some countries, riding a bike without a light is ____, and you may have to pay a fine.','illegal'],['The rules of the game were so ____ that nobody could understand them.','complex'],['The play has such a ____ ending that the audience always cries.','tragic'],['The new app is ____ because I can order lunch without standing in line.','convenient']],['accurate','illegal','complex','tragic','convenient'])
  .concat(g([['The museum is holding its yearly ____ of old toys this month.','exhibition'],['I read an interesting ____ about space in a science magazine.','article'],['Even after losing the final game, she kept a positive ____.','attitude'],['In many countries, people see the dove as the ____ of peace.','symbol'],['We can reduce food ____ by ordering only what we can eat.','waste'],['My new watch has a useful ____ that counts my steps.','function']],['exhibition','article','attitude','symbol','waste','function']),
  g([['to let people know something that was secret','reveal'],['to leave a job or stop doing something','quit'],['to make a rule that people must not do something','ban'],['to take place, often without being planned','occur'],['to write something down or store it so that you can check it again','record'],['to tell someone that something is good and worth trying','recommend'],['(of news or fire) to move over a larger and larger area','spread'],['to use something such as energy or fuel, or to eat or drink something','consume']],['reveal','quit','ban','occur','record','recommend','spread','consume']).map(q=>({...q,sub:'영어 풀이에 맞는 낱말은?'})));},
 vtest:()=>{const L=shuf(ALL).slice(0,20);return L.map((w,i)=>i%2?wk(w):mc(w.en,w.ko,shuf(ALL.filter(x=>x.ko!==w.ko&&!(SAME[w.en]||[]).includes(x.en)&&!(SAME[x.en]||[]).includes(w.en))).slice(0,3).map(x=>x.ko),w.n,'알맞은 뜻은?'));},
 dexp:()=>[
  mc('이 표시가 무슨 뜻인지 물을 때','What does this mark mean?',['What does this mark look like?','Who made this mark?','Where did you see this mark?'],'What does + 주어 + mean? ~은 무슨 뜻이야?','알맞은 말은?'),
  mc('방금 들은 말이 무슨 뜻인지 풀어서 말할 때','This means that we need more time.',['I hope that we need more time.','I doubt that we need more time.','I forgot that we need more time.'],'This means (that) + 주어 + 동사 이것은 ~라는 뜻이야.','알맞은 말은?'),
  mc('둘 가운데 어느 것을 더 좋아하는지 물을 때','Which do you prefer, tea or juice?',['Which did you order, tea or juice?','Why do you like tea and juice?','Where can I buy tea or juice?'],'Which do you prefer, A or B? A와 B 중에 어느 것을 더 좋아해?','알맞은 말은?'),
  mc('I prefer summer to winter. 와 뜻이 가장 가까운 것은?','I like summer better than winter.',['I like winter better than summer.','I like both summer and winter.','I like neither summer nor winter.'],'prefer A to B는 ‘B보다 A를 더 좋아하다’라는 뜻이에요. than이 아니라 to를 써요.','바꿔 쓸 수 있는 말은?')],
 dfill:()=>[
  ty('Which do you ____, film cameras or phone cameras?',['prefer','like better','like more'],'Which do you prefer, A or B? 어느 것을 더 좋아해?','필름 카메라와 휴대전화 카메라 중에 어느 것을 더 좋아해?','p _'),
  ty('… because it’s more ____.',['convenient','handy'],'convenient 편리한','(휴대전화가) 더 편리해서','c _'),
  ty('I can share pictures in an ____.','instant','in an instant 순식간에','사진을 순식간에 나눌 수 있거든.','i _'),
  ty('Really? This ____ that every picture is a surprise!','means','This means (that) ~ 이것은 ~라는 뜻이야','정말? 이건 모든 사진이 깜짝 선물이라는 뜻이네!','m _'),
  ty('I’ll lend you my camera if you are ____ to try it.',['willing','happy','glad','ready'],'be willing to 기꺼이 ~하다','네가 기꺼이 해 볼 마음이 있으면 내 카메라를 빌려줄게.','w _'),
  ty('Oh, so it’s an ____ product.',['eco-friendly','ecofriendly','environmentally friendly','environment-friendly','earth-friendly'],'eco-friendly 친환경적인','아, 그럼 친환경 제품이구나.','e _'),
  ty('Yes, and I’m really ____ with it.',['satisfied','happy','pleased','content'],'be satisfied with ~에 만족하다','응, 나는 정말 만족해.','s _'),
  ty('It’s cheaper, and it cuts down on ____.',['waste','trash','garbage','rubbish'],'cut down on ~을 줄이다 / waste 쓰레기','더 싸고 쓰레기도 줄여 주거든.','w _')],
 dorder:()=>D.map(d=>({k:'or',col:1,q:d.t,sub:'대화가 자연스럽게 이어지도록 순서대로 눌러요',a:d.l.map(x=>x[0]+': '+x[1]).join('\n'),t:d.l.map(x=>x[0]+': '+x[1]),n:''})),
 dtest:()=>[
  mc('A: What does this sign mean?\nB: ____','It means that you can’t take pictures here.',['It’s next to the front door.','I prefer the blue one.','I bought it last weekend.'],'뜻을 물었으니 It means that ~으로 답해요.','알맞은 대답은?'),
  mc('A: Which do you prefer, movies or plays?\nB: ____','I prefer plays. I enjoy seeing actors in person.',['Yes, I saw it last week.','The movie starts at seven.','It means that the show is over.'],'둘 가운데 더 좋아하는 것을 골라 답해요.','알맞은 대답은?'),
  mc('A: ____\nB: I’d rather walk. The weather is so nice today.','Which do you prefer, walking or taking the bus?',['When does the next bus come?','How long does the bus ride take?','Why did you miss the bus?'],'would rather ~하는 편이 더 좋다. 두 가지 가운데 더 좋은 것을 묻는 말이어야 해요.','알맞은 말은?'),
  mc('A: The light on my camera just turned red. What does that mean?\nB: ____','It means that the battery is low.',['It means that I bought it last month.','I’ll lend you my umbrella.','It was a birthday present.'],'빨간 불이 무슨 뜻인지 설명해야 해요.','알맞은 대답은?'),
  mc('유리가 휴대전화 카메라를 더 좋아하는 까닭은?','더 편리해서',['값이 더 싸서','사진이 더 예쁘게 나와서','선물로 받은 것이어서'],'I prefer my phone because it’s more convenient.','대화 「오래된 필름 카메라」'),
  mc('노아가 장면을 신중하게 고르는 까닭은?','찍을 수 있는 사진 수가 적어서',['카메라가 무거워서','인화하는 값이 비싸서','할아버지께 보여 드리려고'],'I can take only thirty-six pictures','대화 「오래된 필름 카메라」'),
  mc('샴푸 병의 초록색 표시는 무슨 뜻인가요?','포장을 재활용 플라스틱으로 만들었다',['샴푸를 식물로 만들었다','오늘만 값을 깎아 준다','한 사람이 하나만 살 수 있다'],'the packaging is made from recycled plastic','대화 「샴푸 병의 초록색 표시」'),
  mc('에릭이 병을 다시 채우는 쪽을 더 좋아하는 까닭은?','더 싸고 쓰레기가 줄어서',['새 병이 다 팔려서','병 모양이 마음에 들어서','가게가 집에서 가까워서'],'It’s cheaper, and it cuts down on waste.','대화 「샴푸 병의 초록색 표시」'),
  mc('두 대화에 모두 나오는 질문은?','Which do you prefer ~?',['What does ~ mean?','Is the refill machine hard to use?','Do you often use this brand?'],'유리와 지아가 모두 어느 것을 더 좋아하는지 물어요.','두 대화를 떠올려 보세요'),
  mc('I prefer apples ____ oranges.','to',['than','from','with'],'prefer A to B B보다 A를 더 좋아하다','알맞은 말은?')],
 flow:()=>[
  mc('소라가 사진 동아리에 들어간 까닭은?','아름다운 장면을 담고 싶어서',['신문 기자가 되고 싶어서','동네의 문제를 알리고 싶어서','새 카메라를 받고 싶어서'],'she wanted to capture beautiful scenes','글의 흐름 ①'),
  mc('주민들이 시에 편지를 쓴 뒤 정류장은 어떻게 되었나요?','달라진 것이 없었다',['다른 곳으로 옮겨졌다','버스가 더 자주 왔다','곧바로 새로 지어졌다'],'nothing had changed','글의 흐름 ②'),
  mc('소라의 사진이 사람들에게 알려진 차례는?','학교 전시회 → 신문',['신문 → 학교 전시회','시청 → 신문','학교 전시회 → 시청'],'at the school exhibition → on the front page','글의 흐름 ③'),
  mc('이 글의 주제로 가장 알맞은 것은?','한 장의 사진이 가져온 변화',['비 오는 날 사진을 잘 찍는 방법','버스를 자주 타야 하는 까닭','좋은 신문 기사를 쓰는 순서'],'마지막 문장에 글쓴이가 하고 싶은 말이 담겨 있어요.','글 전체 보기'),
  mc('이 글의 교훈과 가장 가까운 말은?','사진 한 장이 긴 글보다 마음을 더 크게 움직이기도 한다',['예쁜 것만 찍어야 좋은 사진이 된다','동네의 문제는 기다리면 저절로 풀린다','사진은 많이 찍을수록 좋다'],'Long letters ~ had never touched people’s hearts와 This single picture, however를 견주어 보세요.','글 전체 보기'),
  ty('Sora took a picture of people ____ for the bus in the rain.','waiting','people waiting for the bus 버스를 기다리고 있는 사람들','한 문단으로 요약하기','w _'),
  ty('Ms. Oh, who worked for a ____, saw it at the school exhibition.','newspaper','worked for the local newspaper','한 문단으로 요약하기','n _'),
  ty('The photo ____ people how hard it was to stand in the rain without a roof.','showed','revealed ~ → showed people ~','한 문단으로 요약하기','s _'),
  ty('In the end, one photo brought a big ____ to the town.','change','bring a change to ~에 변화를 가져오다','한 문단으로 요약하기','c _')],
 chunk:()=>[['One rainy day in June, / Sora looked at / a long line of people / waiting there / without any shelter.','6월의 어느 비 오는 날/소라는 바라보았다/긴 줄의 사람들을/그곳에서 기다리고 있는/비를 피할 곳도 없이'],['An old man / holding a large umbrella / was covering a little girl / standing next to him.','한 노인이/큰 우산을 들고 있는/어린 소녀를 가려 주고 있었다/자기 옆에 서 있는'],['A month later, / she showed the picture / at the school exhibition, / which was open / to everyone in town.','한 달 뒤/그녀는 그 사진을 보여 주었다/학교 전시회에서/그런데 그것은 열려 있었다/동네 사람 모두에게'],['She put the photo / on the front page, / which surprised Sora / more than anyone else.','그녀는 그 사진을 실었다/신문 1면에/그런데 그것은 소라를 놀라게 했다/다른 누구보다도'],['This single picture, however, / revealed / what waiting in the rain / really felt like.','그러나 이 사진 한 장은/드러냈다/빗속에서 기다리는 것이/실제로 어떤 느낌인지를'],['People / living in other neighborhoods / began to ask / why the stop had been ignored / for so long.','사람들이/다른 동네에 사는/묻기 시작했다/왜 그 정류장이 무시되어 왔는지/그렇게 오랫동안']].map(([q,a])=>({k:'or',q,a:a.split('/').join(' '),t:a.split('/'),n:a.split('/').join(' / '),sub:'영어 순서대로 우리말을 눌러요'})),
 check:()=>[ox('소라는 매일 아침 힐 스트리트 버스 정류장을 지나갔다.','○','Every morning, she passed Hill Street Bus Stop'),ox('주민들은 정류장 문제를 시에 알린 적이 없었다.','✕','Local people had written to the city about the problem several times'),ox('노인은 자기 어깨가 젖는 것을 몹시 싫어했다.','✕','did not seem to bother him'),ox('소라가 찍은 사진에는 우산 일곱 개가 담겼다.','○','the tired faces looking down the road under seven umbrellas'),ox('학교 전시회에는 그 학교 학생만 들어갈 수 있었다.','✕','which was open to everyone in town'),ox('오 기자는 그 버스 정류장을 이미 잘 알고 있었다.','○','knew the bus stop well'),ox('사진이 신문에 실린 뒤 다른 동네 사람들도 정류장에 관심을 보였다.','○','People living in other neighborhoods began to ask'),ox('소라는 이제 아름다운 노을을 좋아하지 않는다.','✕','Sora still enjoys beautiful sunsets'),
  mc('waiting there without any shelter 에서 there는?','Hill Street Bus Stop',['the school hall','the newspaper office','the photo club'],'앞에 나온 Hill Street Bus Stop','가리키는 말 찾기'),
  mc('stopped in front of it 에서 it은?','the picture',['the bus stop','the hall','the umbrella'],'앞 문장의 the picture','가리키는 말 찾기'),
  mc('One of them was Ms. Oh 에서 them은?','the visitors',['the club members','the letters','the umbrellas'],'앞 문장의 Visitors passing through the hall','가리키는 말 찾기'),
  mc('they had never touched people’s hearts 에서 they는?','long letters',['the photos','the readers','the newspapers'],'문장 맨 앞의 Long letters','가리키는 말 찾기'),
  mc('which taught her the true power of a camera 에서 which는?','사진 한 장이 온 동네를 움직인 것',['비 오는 어느 아침','온 동네','소라의 카메라'],'앞 절 전체를 받아요.','가리키는 말 찾기')],
 pwrite:()=>[
  ty('What did Hill Street Bus Stop not have?',[...all(['It','The bus stop','Hill Street Bus Stop'],['had neither a roof nor a bench.','had neither a bench nor a roof.','did not have a roof or a bench.','didn’t have a roof or a bench.','didn’t have a bench or a roof.','didn’t have a roof and a bench.','didn’t have a roof or bench.','didn’t have either a roof or a bench.','did not have a bench or a roof.','did not have a roof and a bench.','did not have a roof or bench.','did not have either a roof or a bench.','had no roof or bench.','had no roof and no bench.','had no roof or a bench.','had no roof and bench.']),'Every morning, she passed Hill Street Bus Stop, which had neither a roof nor a bench.','A roof and bench.','Neither a roof nor a bench.','A roof and a bench.','A roof or a bench.','A bench and a roof.','A bench or a roof.'],'neither A nor B A도 B도 아닌','질문에 영어로 답하세요'),
  or('저쪽에 서 있는 소년은 카메라를 가지고 있다.','The boy standing over there has a camera.',['The boy','standing','over there','has','a camera'],'standing over there가 The boy를 꾸며요. 문장의 동사는 has'),
  ty('Where did Sora show her picture?',[...all(['She showed','Sora showed'],['it','the picture','her picture','the photo','her photo'],['at the school exhibition.','at a school exhibition.','at her school exhibition.','at her school’s exhibition.','at the exhibition.','in the school exhibition.']),...['she','Sora'].flatMap(x=>['picture','photo'].flatMap(y=>{const X=x[0].toUpperCase()+x.slice(1),m=`showed the ${y} at the school exhibition`,o=', which was open to everyone in town.';return [`A month later, ${x} ${m}.`,`${X} ${m} a month later.`,`${X} ${m}${o}`,`A month later, ${x} ${m}${o}`];})),'At the school exhibition.','At a school exhibition.','At her school exhibition.','At the exhibition.','In the school exhibition.'],'At the school exhibition.도 정답이에요.','질문에 영어로 답하세요'),
  ty('그녀는 나에게 시계를 주었는데, 그것은 아주 오래되었다. (give, a watch, which, old)',['She gave me a watch, which is very old.','She gave me a watch, which was very old.','She gave me a watch, which is really old.','She gave me a watch, which was really old.','She gave me a watch, which is so old.','She gave me a watch, which was so old.','She gave a watch to me, which was very old.','She gave a watch to me, which is very old.'],'쉼표 뒤의 which가 a watch를 덧붙여 설명해요.','우리말에 맞게 쓰세요')],
 key:()=>[[3,['waiting','standing']],[4,['holding','carrying']],[7,['looking','staring','gazing']],[14,['living','residing']]].map(([i,x])=>ty(S[i][0].replace(x[0],'____'),x,'명사 + -ing ~ ~하고 있는 (명사)',S[i][1]+' (-ing가 붙은 한 낱말)',x[0][0]+' _')).concat([[1,['which had']],[10,['who worked']],[11,['which surprised','which shocked','which startled','which amazed','which astonished']],[17,['which taught']]].map(([i,x])=>ty(S[i][0].replace(x[0],'____ ____'),x,'쉼표 + which / who ~인데, 그것은 / 그 사람은',S[i][1]+' (관계대명사와 동사)',x[0].split(' ').map(y=>y[0]+' _').join('  ')))),
 gwrite:()=>[
  ty('The boy who is wearing a blue cap is my cousin. → The boy wearing으로 시작','The boy wearing a blue cap is my cousin.','명사와 -ing 사이의 who is를 뺀 모양이에요.','뜻이 같도록 바꿔 쓰세요'),
  ty('I visited my uncle, and he grows apples. → I visited로 시작하고 who를 쓸 것','I visited my uncle, who grows apples.','and he → 쉼표 뒤의 who','뜻이 같도록 바꿔 쓰세요'),
  ty('정원에서 일하고 있는 여자는 우리 할머니이시다. (the woman, work, in the garden, my grandmother)',['The woman working in the garden is my grandmother.','My grandmother is the woman working in the garden.'],'working in the garden이 The woman을 꾸며요. 문장의 동사는 is','-ing를 써서 아홉 낱말로 쓰세요'),
  ty('그는 자기 약속을 잊었는데, 그것이 나를 화나게 했다. (forget, his promise, which, make, angry)','He forgot his promise, which made me angry.','which가 앞 절 전체를 받아요.','우리말에 맞게 쓰세요')]
};
const CORE='capture,scene,convey,complex,in an instant,spark,waste,record,article,have an impact on,attitude,be aware of,symbol,reveal,quit,pretend to,cannot help but,exhibition,ban,worth,definitely,recommend,be willing to,traditional,accurate,spread,convenient,eco-friendly,be satisfied with,function'.split(',');
const core=()=>ALL.filter(w=>CORE.includes(w.en));
const groups=()=>E.lv()!=='lo'?W:W.map(g=>({...g,w:g.w.filter(w=>CORE.includes(w.en))}));
const say3=(w)=>({...mc(w.en,w.ko,shuf(core().filter(x=>x.ko!==w.ko)).slice(0,2).map(x=>x.ko),w.n,'알맞은 뜻은?'),en:w.en});
const len=e=>e.replace(/[A-Za-z]/g,'_ ').trim();
const wl=w=>more(ty(w.ko,w.en,w.n,'영어로 써요','글자 수  '+len(w.en)),w);
const dl=()=>D.flatMap(d=>d.l).map(x=>[x[1],x[2]]);
const mean=(L,i,k,no=[])=>({...mc(L[i][0],L[i][1],shuf(L.filter((p,j)=>p[1]!==L[i][1]&&!no.includes(j))).slice(0,2).map(p=>p[1]),'',k),en:L[i][0]});
const noh=q=>({...q,h:''});
/* 우리말 뜻만 보고 쓸 때 문장에 넣어도 맞는 말 */
const ALSO={accurate:['correct','exact','precise'],illegal:['unlawful'],complex:'complicated',tragic:'sad',convenient:'handy',exhibition:'exhibit',article:['report','story'],symbol:'sign',attitude:'mindset',function:'feature'};
Object.assign(Qs,{
 lmean:()=>shuf(core()).map((w,i)=>i<15?say3(w):mc(w.ko,w.en,shuf(core().filter(x=>x.ko!==w.ko)).slice(0,2).map(x=>x.en),w.n,'알맞은 영어는?')),
 ltest:()=>shuf(core()).slice(0,15).map(say3),
 ldmean:()=>[0,2,4,5,8,9,10,13].map(i=>mean(dl(),i,'무슨 뜻일까요?')),
 ldcheck:()=>[
  mc('“It was my grandfather’s.”\n노아의 카메라는 원래 누구의 것이었나요?','할아버지',['선생님','유리'],'my grandfather’s 우리 할아버지의 것','대화 「오래된 필름 카메라」'),
  mc('“I can’t see my pictures until they are printed.”\n노아는 언제 사진을 볼 수 있나요?','사진이 인화된 뒤에',['사진을 찍자마자','친구에게 보낸 뒤에'],'until ~할 때까지 / print 인화하다','대화 「오래된 필름 카메라」'),
  mc('“This means that every picture is a surprise!”\n유리는 왜 이렇게 말했나요?','어떤 사진이 나올지 미리 알 수 없어서',['사진이 모두 똑같이 나와서','사진을 잃어버려서'],'surprise 뜻밖의 일','대화 「오래된 필름 카메라」'),
  mc('“It’s an eco-friendly product.”\n지아는 이 샴푸를 어떤 제품이라고 하나요?','환경에 좋은 제품',['값이 비싼 제품','쓰기 어려운 제품'],'eco-friendly 친환경적인','대화 「샴푸 병의 초록색 표시」'),
  mc('“You can also refill your old bottles at this store.”\n이 가게에서 할 수 있는 일은?','쓰던 병을 다시 채우는 것',['쓰던 병을 파는 것','새 병을 만드는 것'],'refill 다시 채우다','대화 「샴푸 병의 초록색 표시」'),
  mc('“I’ll definitely try it.”\n지아의 마음은 어떤가요?','꼭 해 보고 싶다',['하고 싶지 않다','아직 잘 모르겠다'],'definitely 확실히, 꼭','대화 「샴푸 병의 초록색 표시」')],
 ldtest:()=>[6,11,12,14].map(i=>mean(dl(),i,'무슨 뜻일까요?',[0,1,3,7,8,15])).concat([
  mc('필름 카메라를 더 좋아하는 사람은?','노아',['유리','지아'],'I prefer film cameras.','누구일까요?'),
  mc('초록색 표시의 뜻을 물어본 사람은?','지아',['에릭','유리'],'What does this green mark mean?','누구일까요?'),
  mc('노아가 유리에게 빌려주겠다고 한 것은?','카메라',['휴대전화','사진'],'I’ll lend you my camera','내용 알기'),
  mc('에릭이 말한 기계의 기능은?','병의 무게를 재는 것',['병을 씻는 것','병에 그림을 그리는 것'],'a function that weighs the bottle for you','내용 알기')]),
 lflow:()=>[
  mc('힐 스트리트 버스 정류장에 없던 것은?','지붕과 벤치',['버스 번호와 지도','신호등과 가로등'],'neither a roof nor a bench','글의 흐름'),
  mc('비 오는 날 소라는 정류장에서 무엇을 보았나요?','줄을 서서 버스를 기다리는 사람들',['우산을 파는 사람들','길을 고치는 사람들'],'a long line of people waiting there','글의 흐름'),
  mc('노인은 누구에게 우산을 씌워 주고 있었나요?','옆에 서 있는 어린 소녀',['사진을 찍는 소라','신문을 든 기자'],'covering a little girl standing next to him','글의 흐름'),
  mc('오 기자는 소라의 사진을 어떻게 했나요?','신문 1면에 실었다',['소라에게 돌려주었다','시장에게 팔았다'],'She put the photo on the front page','글의 흐름'),
  mc('소라가 이 일로 배운 것은?','카메라가 가진 진정한 힘',['우산을 고치는 방법','버스를 빨리 타는 방법'],'taught her the true power of a camera','글의 흐름')],
 lsent:()=>[0,2,3,6,9,12,15,16].map(i=>mean(S,i,'무슨 뜻일까요?')),
 lcheck:()=>Qs.check().slice(0,8),
 lphr:()=>[['people waiting in the rain','빗속에서 기다리고 있는 사람들',['비가 오기를 기다리는 사람들','사람들은 비를 기다렸다.'],'waiting in the rain이 people을 꾸며요.'],['an old man holding an umbrella','우산을 들고 있는 노인',['노인이 들고 있는 우산','우산을 고치는 노인'],'holding an umbrella가 an old man을 꾸며요.'],['a girl standing next to him','그의 옆에 서 있는 소녀',['소녀의 옆에 서 있는 그','그의 옆에 앉아 있는 소녀'],'서 있는 사람은 a girl이에요.'],['a photo showing a rainy morning','비 오는 아침을 보여 주는 사진',['비 오는 아침에 잃어버린 사진','사진을 보여 준 비 오는 아침'],'showing a rainy morning이 a photo를 꾸며요.'],['She passed a bus stop, which had no roof.','그녀는 버스 정류장을 지나갔는데, 그곳에는 지붕이 없었다.',['그녀는 버스 정류장에 가서 지붕을 만들었다.','그녀는 지붕이 없어서 버스 정류장을 지나가지 못했다.'],', which ~인데, 그것은'],['I met Ms. Oh, who works for a newspaper.','나는 오 기자를 만났는데, 그녀는 신문사에서 일한다.',['나는 오 기자를 만나서 신문사에서 일하게 되었다.','오 기자는 신문사에서 일하는 나를 만났다.'],', who ~인데, 그 사람은'],['He was late, which made me angry.','그가 늦었는데, 그것이 나를 화나게 했다.',['내가 늦었는데, 그것이 그를 화나게 했다.','그는 화가 나서 늦게 왔다.'],'which는 ‘그가 늦은 것’을 받아요.'],['My bag, which is old, is still strong.','내 가방은 오래되었는데, 여전히 튼튼하다.',['내 가방은 튼튼하지 않아서 오래 못 쓴다.','내 오래된 가방은 이제 튼튼하지 않다.'],'쉼표 사이의 말이 My bag을 덧붙여 설명해요.']].map(([q,a,w,n])=>mc(q,a,w,n,'무슨 뜻일까요?')),
 lorder:()=>[['벤치에 앉아 있는 소년은 내 남동생이다.',['The boy','sitting','on the bench','is','my brother'],'명사 뒤에 -ing가 와서 꾸며요.'],['나는 피아노를 치고 있는 소녀를 안다.',['I know','the girl','playing','the piano'],'the girl 뒤에 playing the piano'],['우산을 들고 있는 남자를 봐.',['Look at','the man','holding','an umbrella'],'the man 뒤에 holding an umbrella'],['나는 새 가방이 있는데, 그것은 아주 가볍다.',['I have','a new bag,','which','is','very light'],'쉼표 뒤에 which ‘그것은’'],['그녀는 톰을 만났는데, 그는 옆집에 산다.',['She met','Tom,','who','lives','next door'],'쉼표 뒤에 who ‘그 사람은’'],['비가 왔는데, 그것이 우리를 슬프게 했다.',['It rained,','which','made','us','sad'],'which가 ‘비가 온 것’을 받아요.']].map(([q,t,n])=>or(q,t.join(' '),t,n)),
 lright:()=>[
  mc('나무 아래에서 자고 있는 개는 귀엽다.\nThe dog ____ under the tree is cute.','sleeping',['sleeps'],'‘자고 있는’은 -ing를 붙여 앞의 명사를 꾸며요. 문장의 동사는 is예요.','알맞은 말은?'),
  mc('나는 저쪽에서 뛰고 있는 소년에게 손을 흔들었다.\nI waved to the boy ____ over there.','running',['runs'],'‘뛰고 있는’은 -ing를 붙여요. 문장의 동사는 waved예요.','알맞은 말은?'),
  mc('영어로 쓰인 그 편지는 에마에게서 왔다.\nThe letter ____ in English is from Emma.','written',['writing'],'편지는 스스로 쓰는 것이 아니라 ‘쓰인’ 것이라서 written이에요.','알맞은 말은?'),
  mc('나는 고양이가 있는데, 그것은 눈이 파랗다.\nI have a cat, ____ has blue eyes.','which',['that'],'쉼표 뒤에는 that을 쓰지 않아요.','알맞은 말은?'),
  mc('이분은 우리 고모인데, 그분은 택시를 운전하신다.\nThis is my aunt, ____ drives a taxi.','who',['which'],'사람을 덧붙여 설명할 때는 who를 써요.','알맞은 말은?'),
  mc('그는 아침마다 노래하는데, 그것이 우리를 웃게 한다.\nHe sings every morning, which ____ us laugh.','makes',['make'],'앞 절 전체를 받는 which는 it으로 바꿀 수 있어서 makes예요.','알맞은 말은?')],
 hform:()=>[['pollute 오염시키다 → 오염 (명사)','pollution'],['employ 고용하다 → 고용 (명사)','employment'],['symbol 상징 → 상징하다 (동사)',['symbolize','symbolise']],['tragic 비극적인 → 비극 (명사)','tragedy'],['industry 산업 → 산업의 (형용사)','industrial'],['aware 알고 있는 → 의식, 관심 (명사)','awareness']].map(([q,a])=>ty(q,a,'','형태를 바꿔 써요')),
 hword:()=>shuf(ALL).slice(0,40).map(wl),
 htest:()=>shuf(ALL).slice(0,30).map(wl),
 hfill:()=>Qs.fill().map((q,i)=>{const w=word(q.a);return i<11?ty(q.q,[q.a].concat(ALSO[q.a]||[]),w.n,'우리말 뜻: '+w.ko):ty(q.q,[q.a].concat(SAME[q.a]||[]),w.ko,'영어 풀이에 맞는 낱말을 써요','글자 수  '+len(q.a));}),
 hdfill:()=>Qs.dfill().map(noh),
 hdwrite:()=>[['이 초록색 표시는 무슨 뜻이야? (what, green mark, mean)',['What does this green mark mean?','What does the green mark mean?']],['나는 필름 카메라를 더 좋아해. (prefer, film cameras)',['I prefer film cameras.']],['이것은 모든 사진이 깜짝 선물이라는 뜻이네! (mean, every picture, a surprise)',['This means that every picture is a surprise!','This means every picture is a surprise!','It means that every picture is a surprise!','It means every picture is a surprise!','That means that every picture is a surprise!','That means every picture is a surprise!']],['나는 그것에 정말 만족해. (really, satisfied)',['I’m really satisfied with it.','I am really satisfied with it.','I really am satisfied with it.','I’m really satisfied with that.','I am really satisfied with that.']],['새 병을 사는 것과 헌 병을 다시 채우는 것 중에 어느 쪽을 더 좋아해? (which, prefer, buy, refill)',(()=>{const r=['buying a new bottle or refilling an old one','buying a new bottle or refilling an old bottle','buying a new bottle or refilling the old one','buying a new one or refilling an old one','buying new bottles or refilling old ones','buying new bottles or refilling old bottles','to buy a new bottle or to refill an old one','to buy a new bottle or to refill an old bottle','to buy a new bottle or refill an old one','to buy a new bottle or refill an old bottle'];r.push('refilling an old bottle or buying a new one','refilling an old one or buying a new bottle','refilling an old bottle or buying a new bottle','refilling an old one or buying a new one');return [...r.map(x=>'Which do you prefer, '+x+'?'),...r.map(x=>'Which one do you prefer, '+x+'?')];})()],['나는 내 사진이 인화될 때까지 그것을 볼 수 없어. (see, my pictures, until, print)',[...['can’t','cannot','can not'].flatMap(c=>[...['they are printed','they’re printed','they get printed','they have been printed'].flatMap(u=>[`I ${c} see my pictures until ${u}.`,`Until ${u}, I ${c} see my pictures.`]),...['my pictures are printed','my pictures get printed','my pictures have been printed'].flatMap(u=>[`Until ${u}, I ${c} see them.`,`I ${c} see them until ${u}.`])])]]].map(([q,a])=>ty(q,a,'','괄호 안의 말을 쓰되 필요하면 형태를 바꿔요')),
 hpwrite:()=>Qs.pwrite().concat([
  ty('Sora photographed people ____ down the road in the rain. The picture, ____ later appeared in the newspaper, changed how the town saw the problem. (look)','looking which','people를 꾸미는 looking / 쉼표 뒤에서 The picture를 덧붙여 설명하는 which','요약문 빈칸 두 개에 들어갈 말을 차례로 쓰세요 (첫 칸은 괄호 안의 말을 알맞은 형태로, 둘째 칸은 관계대명사로)'),
  ty('Who put Sora’s photo on the front page?',[...all(['Ms. Oh'],['did.','put it on the front page.','put the photo on the front page.','put her photo on the front page.','put Sora’s photo on the front page.','put the picture on the front page.','put her picture on the front page.','put Sora’s picture on the front page.','put the photo on the front page, which surprised Sora more than anyone else.']),'Ms. Oh.','It was Ms. Oh.','Ms. Oh, who worked for the local newspaper.','Ms. Oh, who worked for the local newspaper, did.','Ms. Oh, who worked for the local newspaper, put it on the front page.'],'앞 문장의 Ms. Oh가 She예요.','질문에 영어로 답하세요'),
  ty('우산을 들고 있는 노인은 친절해 보였다. (the old man, hold, an umbrella, look, kind)','The old man holding an umbrella looked kind.','holding an umbrella가 The old man을 꾸미고, 문장의 동사는 looked예요.','여덟 낱말로 쓰세요 (필요하면 형태를 바꿔요)'),
  ty('The people waited for the bus had no shelter, that made Sora sad.',(()=>all(['The people'],['waiting','who were waiting','that were waiting','who waited','that waited'],['for the bus had no shelter,'],['which made Sora sad.','and it made Sora sad.','and that made Sora sad.','and this made Sora sad.']))(),'people를 꾸미는 말이므로 waited → waiting, 쉼표 뒤이므로 that → which','틀린 곳 두 군데를 고쳐 문장 전체를 다시 쓰세요')]),
 hkey:()=>Qs.key().map(noh),
 hgram:()=>[
  mc('어법상 틀린 문장은?','The students waiting in the hall was very quiet.',['I know the girl singing on the stage.','We met Mr. Park, who runs a small bakery.','The people sitting on the grass are eating lunch.'],'동사는 바로 앞의 hall이 아니라 The students에 맞추므로 was → were','심화'),
  mc('The dog ____ under the table belongs to Ms. Lee, ____ lives upstairs.','sleeping – who',['sleeps – who','sleeping – that','sleeps – that'],'The dog을 꾸미는 sleeping / 쉼표 뒤에서 사람을 덧붙여 설명하는 who','빈칸에 차례로 알맞은 것은?'),
  mc('-ing가 붙은 말의 쓰임이 나머지와 다른 것은?','Her hobby is collecting old coins.',['The man selling flowers is my uncle.','I took a picture of birds flying over the lake.','The baby crying in the next room is hungry.'],'‘모으는 것’이라는 뜻의 동명사예요. 나머지는 앞의 명사를 꾸미는 현재분사예요.','심화'),
  mc('The cookies ____ by my brother were delicious.','baked',['baking','bake','were baked'],'쿠키는 구워지는 것이므로 과거분사(p.p.)를 써요. 문장의 동사는 뒤의 were예요.','빈칸에 알맞은 것은?'),
  mc('ⓐ My bike, which is ten years old, still runs well.\nⓑ Lily won the race, which were a big surprise.\nⓒ The man drives that yellow bus is my neighbor.\nⓓ The children playing outside look happy.','2개',['1개','3개','4개'],'맞는 문장은 ⓐ, ⓓ. ⓑ were → was, ⓒ drives → driving','어법상 맞는 문장은 모두 몇 개일까요?'),
  mc('which가 앞 절 전체를 받는 것은?','The train came late, which made us nervous.',['She bought a lamp, which gives soft light.','We climbed Hallasan, which is on Jeju Island.','He wrote a song, which has a beautiful melody.'],'우리를 불안하게 한 것은 ‘기차가 늦게 온 것’이에요. 나머지는 바로 앞의 명사를 받아요.','심화')],
 hgwrite:()=>Qs.gwrite().concat([
  ty('Look at the puppies. They are sleeping on the sofa. → Look at으로 시작하고 -ing를 쓸 것',['Look at the puppies sleeping on the sofa.','Look at the puppies that are sleeping on the sofa.','Look at the puppies which are sleeping on the sofa.','Look at the puppies who are sleeping on the sofa.'],'the puppies 뒤에 sleeping on the sofa','한 문장으로 바꿔 쓰세요'),
  ty('Minho told the truth, and this surprised his parents. → Minho told로 시작하고 관계대명사를 쓸 것','Minho told the truth, which surprised his parents.','and this → 쉼표 뒤의 which. 앞 절 전체를 받아요.','뜻이 같도록 바꿔 쓰세요'),
  ty('나는 공원에서 노래하고 있는 한 소녀를 만났는데, 그 애는 겨우 열 살이었다. (meet, a girl, sing, in the park, only, ten years old)',['I met a girl singing in the park, who was only ten years old.','I met a girl, who was only ten years old, singing in the park.'],'a girl을 꾸미는 singing / 쉼표 뒤에서 덧붙여 설명하는 who','-ing와 관계대명사를 모두 써서 열네 낱말로 쓰세요'),
  ty('The paintings hanging on the wall is by Jisu, which is only fifteen.',['The paintings hanging on the wall are by Jisu, who is only fifteen.','The painting hanging on the wall is by Jisu, who is only fifteen.','The paintings hanging on the wall are by Jisu, and she is only fifteen.','The paintings hanging on the wall are by Jisu, and he is only fifteen.'],'주어가 The paintings이므로 is → are, Jisu는 사람이므로 which → who','틀린 곳 두 군데를 고쳐 문장 전체를 다시 쓰세요')])
});
const PICK=`# 비 오는 날의 정류장
Sora joined the photo club because she wanted [to capture*/capturing] beautiful scenes, such as sunsets and flowers. Every morning, she passed Hill Street Bus Stop, [that/which*] had neither a roof nor a bench. Local people had written to the city about the problem several times, but nothing had changed. One rainy day in June, Sora looked at a long line of people [waited/waiting*] there without any shelter. An old man [holding*/held] a large umbrella was covering a little girl standing next to him. His own shoulder, which was getting [wet*/wetly], did not seem to bother him. Sora, [which/who*] usually photographed only pretty things, could not help but [take*/taking] out her camera. In an instant, she captured the tired faces [looked/looking*] down the road under seven umbrellas.
# 사진 한 장이 한 일
A month later, she showed the picture at the school exhibition, which [was*/were] open to everyone in town. Visitors passing through the hall [stopping/stopped*] in front of it and stood there silently for a while. One of them was Ms. Oh, who worked for the local newspaper and knew the bus stop well. She put the photo on the front page, [which*/it] surprised Sora more than anyone else. Long letters had already conveyed the same problem, but they had never touched people’s hearts. This single picture, however, revealed [what*/that] waiting in the rain really felt like. People [living*/live] in other neighborhoods began to ask why the stop had [ignored/been ignored*] for so long. By the end of autumn, the city had built a roof and a long wooden bench there. Sora still enjoys beautiful sunsets, but now she also turns her camera toward people hoping for a change. A photo showing one rainy morning moved the whole town, which [teaching/taught*] her the true power of a camera.`;
const BLANK=`# 비 오는 날의 정류장
Sora joined the photo club because she wanted to capture beautiful [scenes], such as sunsets and flowers. Every morning, she [passed] Hill Street Bus Stop, which had neither a roof nor a bench. Local people had written to the city about the problem several [times], but [nothing] had changed. One rainy day in June, Sora looked at a long line of people waiting there without any [shelter]. An old man holding a large umbrella was [covering] a little girl standing next to him. His own [shoulder], which was getting wet, did not seem to [bother] him. Sora, who usually photographed only pretty things, could not help but take out her camera. In an [instant], she captured the tired faces looking down the [road] under seven umbrellas.
# 사진 한 장이 한 일
A month later, she showed the picture at the school [exhibition], which was open to everyone in town. Visitors passing through the hall stopped in front of it and stood there [silently] for a while. One of them was Ms. Oh, who worked for the local [newspaper] and knew the bus stop well. She put the photo on the front [page], which surprised Sora more than anyone else. Long [letters] had already conveyed the same problem, but they had never touched people’s [hearts]. This single picture, however, [revealed] what waiting in the rain really felt like. People living in other [neighborhoods] began to ask why the stop had been [ignored] for so long. By the end of autumn, the city had [built] a roof and a long wooden bench there. Sora still enjoys beautiful sunsets, but now she also turns her camera toward people hoping for a change. A photo showing one rainy morning moved the whole town, which taught her the true [power] of a camera.`;
const HBLANK=['and [flowers].|and flowers.','Sora [looked] at|Sora looked at','getting [wet], did|getting wet, did','only [pretty] things|only pretty things','the [tired] faces|the tired faces','A [month] later|A month later','was [open] to|was open to','which [surprised] Sora|which surprised Sora','long [wooden] bench|long wooden bench','which [taught] her|which taught her'].reduce((t,x)=>{const [a,b]=x.split('|');return t.replace(b,a);},BLANK);
const FIX=`# 지문 1 · 지난해에 있었던 일이에요 · 어법상 틀린 곳 다섯 군데
Sora joined the photo club because she wanted [capturing=to capture=want 뒤에는 to부정사] beautiful scenes, such as sunsets and flowers. Every morning, she passed Hill Street Bus Stop, [that=which/and it=쉼표 뒤에는 that을 쓰지 않음] had neither a roof nor a bench. Local people had written to the city about the problem several times, but nothing had changed. One rainy day in June, Sora looked at a long line of people [waited=waiting/who were waiting/that were waiting/who waited/that waited=앞의 people을 꾸미는 현재분사] there without any shelter. An old man holding a large umbrella was covering a little girl standing next to him. His own shoulder, which [were=was=which가 받는 shoulder는 it으로 바꿀 수 있으므로 단수] getting wet, did not seem to bother him. Sora, who usually photographed only pretty things, could not help but [taking=take=cannot help but 뒤에는 동사원형] out her camera. In an instant, she captured the tired faces looking down the road under seven umbrellas.
# 지문 2 · 어법상 틀린 곳 세 군데와 흐름에 맞지 않는 낱말 두 개
A month later, she showed the picture at the school exhibition, which was open to everyone in town. Visitors passing through the hall [stopping=stopped=passing은 꾸미는 말이고 문장의 동사가 필요함] in front of it and stood there silently for a while. One of them was Ms. Oh, who worked for the local newspaper and knew the bus stop well. She put the photo on the front page, which surprised Sora more than anyone else. Long letters had already conveyed the same problem, but they had never touched people’s hearts. This single picture, however, [hid=revealed/showed/exposed/conveyed=편지와 달리 사진은 느낌을 그대로 보여 주었다는 흐름] what waiting in the rain really felt like. People living in other neighborhoods began to ask why the stop had [ignored=been ignored=정류장은 무시되는 쪽이므로 수동태] for so long. By the end of autumn, the city had [removed=built/added/installed/made/placed/constructed/put=없던 지붕과 벤치가 생겼다는 흐름] a roof and a long wooden bench there. Sora still enjoys beautiful sunsets, but now she also turns her camera toward people hoping for a change. A photo [showed=showing/that showed/which showed/that shows/which shows=앞의 A photo를 꾸미는 현재분사. 문장의 동사는 moved] one rainy morning moved the whole town, which taught her the true power of a camera.`;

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
 ['핵심 표현','뜻 설명하기와 더 좋아하는 것 말하기 · 4문제','새로 씀',()=>quiz('dexp')],
 ['대화 빈칸','첫 글자를 보고 써요 · 8문제','새로 씀',()=>quiz('dfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화문 시험','80점이면 통과 · 10문제','새로 씀',()=>quiz('dtest',80)]]},
{t:'본문',d:'Seven Umbrellas · 새로 쓴 지문',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['끊어 읽고 해석하기','빗금대로 끊어 읽고 우리말을 맞춰요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 4문제','새로 씀',()=>quiz('pwrite')],
 ['지문 빈칸 완성','첫 글자를 보고 21곳을 채워요','새로 씀',()=>blank()]]},
{t:'문법',d:'명사를 꾸미는 현재분사 · 쉼표 뒤 which와 who · 워크북 10~11쪽',s:[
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
{t:'본문',d:'Seven Umbrellas · 내용 파악 위주',s:[
 ['듣고 읽기','문장마다 해석을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','누가 무엇을 왜 했는지 · 5문제','새로 씀',()=>quiz('lflow')],
 ['끊어 읽고 해석하기','우리말 조각을 순서대로 눌러요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['문장 뜻 고르기','셋 가운데 알맞은 뜻을 골라요 · 8문제','새로 씀',()=>quiz('lsent')],
 ['내용 확인','○✕로 답해요 · 8문제','새로 씀',()=>quiz('lcheck')]]},
{t:'문법',d:'쓰지 않고 고르고 순서 맞추기',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','10~11쪽',()=>gram()],
 ['무슨 뜻일까','‘~하고 있는’과 ‘~인데, 그것은’의 뜻을 골라요 · 8문제','10~11쪽 활용',()=>quiz('lphr')],
 ['순서 맞추기','낱말 조각을 눌러 문장을 만들어요 · 6문제','10~11쪽 활용',()=>quiz('lorder')],
 ['맞는 말 고르기','둘 가운데 하나를 골라요 · 6문제','10~11쪽 활용',()=>quiz('lright')]]}];
/* 상: 첫 글자 힌트 없이, 문장 쓰기와 심화 문제를 더함 */
const HI=[
{t:'어휘',d:'64개 전부 · 첫 글자 힌트 없음',s:[
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2·3·6~9쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','2~3쪽',()=>pairs(SYN)],
 ['형태 바꾸기','명사·동사·형용사로 바꿔 써요 · 6문제','2~3쪽',()=>quiz('hform')],
 ['뜻 보고 쓰기','글자 수만 보고 써요 · 40문제','2~9쪽',()=>quiz('hword')],
 ['문장·영어 풀이 쓰기','보기 없이 직접 써요 · 19문제','4~5쪽',()=>quiz('hfill')],
 ['어휘 시험','쓰기 30문제 · 90점이면 통과','전체',()=>quiz('htest',90)]]},
{t:'대화문',d:'대화 2개 · 문장 쓰기까지',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['대화 빈칸','힌트 없이 써요 · 8문제','새로 씀',()=>quiz('hdfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화 영작','우리말을 보고 문장을 써요 · 6문제','새로 씀',()=>quiz('hdwrite')],
 ['대화문 시험','10문제 · 90점이면 통과','새로 씀',()=>quiz('dtest',90)]]},
{t:'본문',d:'Seven Umbrellas · 서술형 강화',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 8문제','새로 씀',()=>quiz('hpwrite')],
 ['지문 빈칸 완성','힌트 없이 31곳을 채워요','새로 씀',()=>blank(true)]]},
{t:'문법',d:'명사를 꾸미는 현재분사 · 쉼표 뒤 which와 who · 심화',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','10~11쪽',()=>gram()],
 ['지문 속 핵심문법','힌트 없이 완성해요 · 8문제','새로 씀',()=>quiz('hkey')],
 ['어법 고르기','지문을 읽으며 15곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['심화 문제','시험에 나오는 어려운 유형 · 6문제','새로 씀',()=>quiz('hgram')],
 ['문법 서술형','문장 바꿔 쓰기와 영작 · 8문제','새로 씀',()=>quiz('hgwrite')]]}];
const LV={lo:{n:'🌱 하 · 기초',st:LO,m:'단어 30개 · 영어 쓰기 없음 · 통과 70점'},mid:{n:'🌿 중 · 기본',st:MID,m:'단어 64개 · 첫 글자 힌트를 보고 쓰기 · 통과 80점'},hi:{n:'🌳 상 · 심화',st:HI,m:'단어 64개 · 힌트 줄이고 문장 쓰기 추가 · 통과 90점'}};
const total=l=>LV[l].st.flatMap(x=>x.s).reduce((n,y)=>{const f=y[3].toString(),m=f.match(/quiz\('(\w+)'/);return n+(m?Qs[m[1]]().length:/blank\(true/.test(f)?31:/blank/.test(f)?21:/pick/.test(f)?15:/fix/.test(f)?10:/pairs\(\[/.test(f)?15:/pairs/.test(f)?10:0);},0);
const SYN=[['뜻이 같은 말',[['complex','complicated'],['occur','happen'],['beneath','under'],['establish','set up'],['in an instant','very quickly']]],['뜻이 반대인 말',[['reveal','hide'],['ban','allow'],['illegal','legal'],['accurate','inaccurate'],['convenient','inconvenient']]]];
const GRAM=`<div class="card"><b>핵심문법 ① 명사를 뒤에서 꾸미는 현재분사</b><div class="gr"><b>명사 + -ing ~</b> ~하는 (명사), ~하고 있는 (명사)<br>-ing에 딸린 말이 붙어 길어지면 명사 뒤에서 꾸며요.</div><p><b>I saw people waiting in the rain.</b> 나는 빗속에서 기다리고 있는 사람들을 보았다.</p><p>명사와 -ing 사이에 ‘who is / which is’ 같은 말이 빠졌다고 보면 쉬워요.<br><b>the man (who is) holding an umbrella</b> 우산을 들고 있는 남자</p><p>꾸미는 말과 문장의 동사를 구별하세요. 동사는 꾸미는 말을 뺀 진짜 주어에 맞춰요.<br>○ <b>The boys playing chess are my friends.</b> 체스를 두고 있는 소년들은 내 친구들이다.<br>✕ The boys play chess are my friends.<br>✕ The boys playing chess is my friends.</p><p>· 명사가 ‘당하는’ 쪽이면 과거분사(p.p.) &nbsp; <b>a letter written in English</b> 영어로 쓰인 편지<br>· -ing 한 낱말만 있으면 보통 명사 앞 &nbsp; <b>a sleeping cat</b> 자고 있는 고양이</p><p>구별하기: <b>My hobby is taking pictures.</b>(내 취미는 사진을 찍는 것이다.)의 taking은 ‘~하는 것’이라는 뜻의 동명사예요.</p></div>
 <div class="card"><b>핵심문법 ② 쉼표 뒤의 which와 who</b><div class="gr"><b>~, which / who + 동사</b> …인데, 그것은[그 사람은] ~<br>앞에 나온 말을 덧붙여 설명해요. (관계대명사의 계속적 용법)</div><p>· 사물이면 <b>, which</b> &nbsp; <b>I have an old camera, which works well.</b> 나는 오래된 카메라가 있는데, 그것은 잘 작동한다.<br>· 사람이면 <b>, who</b> &nbsp; <b>I met my cousin, who is a doctor.</b> 나는 사촌을 만났는데, 그 사람은 의사이다.</p><p>which는 앞 절 전체를 받을 수도 있어요. 이때는 it으로 바꿀 수 있어서 단수 동사를 써요.<br><b>My brother cooks every Sunday, which makes our parents happy.</b> 내 남동생은 일요일마다 요리하는데, 그것이 우리 부모님을 행복하게 한다.</p><p>쉼표 뒤에는 that을 쓰지 않고, which나 who를 뺄 수도 없어요.<br>✕ I have an old camera, that works well.<br>✕ I have an old camera, it works well.</p><p>‘접속사 + 대명사’로 바꿔 쓸 수 있어요.<br><b>I have an old camera, and it works well.</b></p><p>문장 가운데에 끼어들 때는 쉼표를 앞뒤로 써요.<br><b>My uncle, who lives in Jeju, grows oranges.</b> 우리 삼촌은 제주에 사시는데, 귤을 기르신다.</p></div>`;
/* 음원: 단어 w00~, 대화 d0-0~, 본문 s00~ (차례대로) */
const AUDIO={};const no=i=>String(i).padStart(2,'0');
ALL.forEach((w,i)=>AUDIO[w.en]='w'+no(i));D.forEach((d,i)=>d.l.forEach((x,k)=>AUDIO[x[1]]=`d${i}-${k}`));S.forEach((x,i)=>AUDIO[x[0]]='s'+no(i));
return { W, D, S, Qs, PICK, BLANK, HBLANK, FIX, GRAM, SYN, LV, total, groups, AUDIO, audioBase: 'naesin-audio/h1-neung4/' };
} });
