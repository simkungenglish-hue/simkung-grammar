/* 심쿵에듀 내신대비 단원 자료: 천재(조수경) 고1 공통영어1 1과
   우리 워크북 「고1 천재(조수경) 1과」의 단어와, 같은 주제·문법으로 새로 쓴 지문(Why Did I Do So?)·대화문·문제예요. 교과서 원문은 넣지 않아요.
   화면은 naesin-study.js 가 그려요. */
'use strict';
window.NS_PACKS = window.NS_PACKS || [];
NS_PACKS.push({ id: 'chun-h1-1', book: '천재(조수경)', grade: '고1', lesson: '1과', title: '제안하기·기대 표현하기 · 내 행동 속에 숨은 마음', passage: 'Why Did I Do So? · 나는 왜 그렇게 했을까',
  book_parts: { 어휘: [2, 3, 4, 5], 대화문: [6, 7], 문법: [8, 9], 본문: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30] }, make(E) {
const { shuf, mc, ox, ty, or, wr, vList, memo, pairs, quiz, talk, read, blank, gram, pick, fix } = E;
const W = [
['본문 어휘 ①',2,`situation|상황|in this situation 이 상황에서
wonder|궁금해하다|wonder why 왜 ~인지 궁금해하다
particular|특별한, 특정한|in particular 특히
preference|선호, 더 좋아함|prefer 더 좋아하다
submit|제출하다|= hand in
application|지원서, 신청서|an application form 지원서 양식
apply for|~에 지원하다|apply to ~에 적용되다
sign up for|~에 등록하다, 신청하다|= register for
regret|후회하다; 후회|regret + 동명사 ~한 것을 후회하다
psychologist|심리학자|psychology 심리학
tend to|~하는 경향이 있다|tend to + 동사원형
engage in|~에 참여하다, ~을 하다|engage in + 명사 / 동명사
exclude|제외하다, 따돌리다|↔ include 포함하다
peer|또래, 동료|peer pressure 또래 압박
factor|요인|a key factor 핵심 요인
follow the crowd|군중을 따르다|crowd 군중
rather than|~보다는, ~ 대신에|B보다는 A: A rather than B
on one’s own|스스로, 혼자|= by oneself
phenomenon|현상|복수형 phenomena
negative|부정적인|↔ positive 긍정적인
consequence|(어떤 일에 뒤따르는) 결과|as a consequence 그 결과
as long as|~하는 한|as long as + 주어 + 동사`],
['본문 어휘 ②',3,`struggle with|~로 힘들어하다, 애먹다|struggle 애쓰다
thorough|철저한, 빈틈없는|through(~을 통해)와 구별
concentrate on|~에 집중하다|= focus on
distract|주의를 흩뜨리다, 방해하다|A가 B에 집중하지 못하게 하다: distract A from B
frustrated|좌절한, 답답한|frustration 좌절
accomplish|이루어 내다, 완수하다|accomplishment 성취
confidence|자신감|confident 자신 있는
perform|(과제를) 해내다; 공연하다, 연주하다|performance 수행, 공연
obstacle|장애물|an obstacle to ~을 막는 장애물
self-handicapping|자기불구화|잘 못할 때를 대비해 스스로 핑곗거리를 만드는 것
enable|할 수 있게 하다|enable + 목적어 + to부정사
make an excuse|변명하다|excuse 변명
self-esteem|자존감|build self-esteem 자존감을 키우다
failure|실패|fail 실패하다
outcome|(마지막에 나온) 결과|a good outcome 좋은 결과
ease|덜어 주다, 편하게 하다|easy 쉬운
pressure|부담, 압박|press 누르다
eventually|결국, 마침내|= in the end
unusual|드문, 흔하지 않은|↔ usual 흔한
go through|(어려움을) 겪다|go – went – gone
figure out|알아내다|= find out
overcome|극복하다|overcome – overcame – overcome`],
['대화문 표현','6·7',`look forward to|~을 기대하다|to 뒤에 명사나 동명사
Why don’t you|~하는 게 어때?|Why don’t you + 동사원형 ~?
again and again|몇 번이고 계속|= over and over
blank|(종이·화면이) 비어 있는|go blank (머릿속이) 하얘지다
expect|(어떤 일이 있을 거라고) 예상하다|as I expected 내가 예상한 대로
alone|혼자인; 혼자서|lonely 외로운
on one’s mind|마음에 걸리는|mind 마음, 정신
secret|비밀|keep a secret 비밀을 지키다
take part in|~에 참가하다|take – took – taken
practice|연습하다|practice + 동명사 ~하는 것을 연습하다
be good at|~을 잘하다|at 뒤에 명사나 동명사
decide|결정하다|decision 결정
sports day|체육 대회|sports에 -s를 붙인다
cheering team|응원단|cheer 응원하다
counselor|상담 교사, 상담사|counsel 상담하다
homeroom teacher|담임 교사|homeroom 학급 교실
introduce|소개하다|introduction 소개
indoor|실내의|↔ outdoor 야외의
forget|잊다|forget – forgot – forgotten
sure|확신하는|I’m sure ~ 분명 ~일 거야`]
].map(([t,p,s])=>({t,p,w:s.split('\n').map(l=>{const [en,ko,n]=l.split('|');return {en,ko,n};})}));
const ALL = W.flatMap(g=>g.w);

const D = [
{t:'연극 대사 연습',f:'Why don’t you ~? · look forward to',l:[
 ['Nayeon','Minsu, you look worried. Is something on your mind?','민수야, 걱정이 있어 보여. 마음에 걸리는 일이 있어?'],
 ['Minsu','I’m in the English play, but I go blank every time I stand on stage.','나 영어 연극에 나가는데, 무대에 설 때마다 머릿속이 하얘져.'],
 ['Nayeon','Has anyone watched you practice?','네가 연습하는 걸 누가 본 적 있어?'],
 ['Minsu','No, I’m too shy. I always practice alone in my room.','아니, 너무 부끄러워서. 늘 방에서 혼자 연습해.'],
 ['Nayeon','Why don’t you practice in front of a few friends? You’ll get used to being watched.','친구 몇 명 앞에서 연습하는 게 어때? 누가 보고 있는 것에 익숙해질 거야.'],
 ['Minsu','But what if they laugh at me?','그런데 친구들이 나를 보고 웃으면 어떡해?'],
 ['Nayeon','They won’t. My sister is good at acting, so I’ll ask her to give you some tips.','안 웃을 거야. 우리 언니가 연기를 잘하니까 너에게 조언을 좀 해 달라고 부탁할게.'],
 ['Minsu','That would help a lot. Now I’m looking forward to standing on stage!','그러면 큰 도움이 될 거야. 이제 무대에 서는 게 정말 기대돼!']]},
{t:'학교 방송부',f:'How about ~? · can’t wait to',l:[
 ['Sua','Jihun, the school radio team needs one more member. Are you interested?','지훈아, 학교 방송부에 부원이 한 명 더 필요해. 관심 있어?'],
 ['Jihun','I’m not sure. I’m good at choosing music, but I’m shy.','잘 모르겠어. 나는 음악은 잘 고르는데 수줍음이 많아.'],
 ['Sua','Then how about choosing the songs for the lunch show? You don’t have to speak.','그럼 점심 방송에 쓸 노래를 고르는 게 어때? 말은 안 해도 돼.'],
 ['Jihun','I like that. Do I have to decide today?','그거 좋다. 오늘 결정해야 해?'],
 ['Sua','No, you can submit your application by Thursday. Our homeroom teacher has the form.','아니, 목요일까지 지원서를 내면 돼. 담임 선생님이 지원서 양식을 가지고 계셔.'],
 ['Jihun','Okay. Will many students apply for it?','알겠어. 많은 학생이 지원할까?'],
 ['Sua','Maybe, but don’t follow the crowd. Just think about what you like.','아마도. 하지만 남들을 따라가지는 마. 네가 무엇을 좋아하는지만 생각해 봐.'],
 ['Jihun','You’re right. I can’t wait to play my favorite songs for everyone!','네 말이 맞아. 모두에게 내가 가장 좋아하는 노래를 틀어 줄 생각을 하니 정말 기대돼!']]}];

const S = [
['At the school festival last fall, two booths were selling exactly the same rice cakes at the same price.','지난가을 학교 축제에서 두 부스가 똑같은 떡을 같은 가격에 팔고 있었다.','were selling 과거진행 ~하고 있었다 / the same + 명사 같은 ~'],
['Doyun noticed that almost everyone was waiting at one booth, while the other had no customers at all.','도윤이는 거의 모든 사람이 한 부스에서 기다리고 있는 반면, 다른 부스에는 손님이 전혀 없다는 것을 알아차렸다.','one ~, the other … (둘 가운데) 하나는 ~, 나머지 하나는 … / while ~인 반면에 / everyone은 단수로 본다'],
['When he asked a boy why he had joined the long line, the boy said, “I did so after seeing my friends here.”','그가 한 남학생에게 왜 긴 줄에 섰는지 묻자, 그 남학생은 “친구들이 여기 있는 걸 보고 그렇게 했어.”라고 말했다.','did so = joined the long line / why + 주어 + 동사: 간접의문문의 어순 / had joined 과거완료',1],
['This answer made Doyun curious, so he decided to find out how easily people follow the crowd.','이 대답은 도윤이를 궁금하게 만들었고, 그래서 그는 사람들이 얼마나 쉽게 군중을 따르는지 알아보기로 했다.','make + 목적어 + 형용사 ~을 …하게 만들다 / how easily + 주어 + 동사 얼마나 쉽게 ~하는지'],
['On the second day, he asked five classmates to stand in front of the quiet booth, and they gladly did so.','둘째 날, 그는 반 친구 다섯 명에게 조용한 부스 앞에 서 달라고 부탁했고, 그들은 기꺼이 그렇게 했다.','did so = stood in front of the quiet booth / ask + 목적어 + to부정사 ~에게 …해 달라고 부탁하다',1],
['Within ten minutes, more than twenty students lined up behind them without asking what the booth sold.','10분도 안 되어, 스무 명이 넘는 학생이 그 부스에서 무엇을 파는지 묻지도 않고 그들 뒤에 줄을 섰다.','without + 동명사 ~하지 않고 / what + 주어 + 동사 무엇을 ~하는지'],
['Ms. Seo, the school psychologist, explained that people tend to feel safe when they act like their peers.','학교 심리학자인 서 선생님은 사람들이 또래처럼 행동할 때 안전하다고 느끼는 경향이 있다고 설명했다.','Ms. Seo = the school psychologist (동격) / tend to + 동사원형 / like ~처럼 (전치사)'],
['“Copying others sometimes enables us to decide quickly, but by doing so, we may forget our own preferences,” she said.','“남을 따라 하는 것은 때때로 우리가 빨리 결정할 수 있게 해 주지만, 그렇게 함으로써 우리는 자신이 무엇을 더 좋아하는지 잊을 수도 있단다.”라고 그녀가 말했다.','핵심문법 두 가지가 모두 들어 있는 문장 / 전치사 by 뒤라서 doing so (= copying others)',3],
['Her words led Doyun to look back on his own behavior, particularly the excuses he made before every piano contest.','그녀의 말은 도윤이가 자신의 행동을, 특히 피아노 대회를 앞둘 때마다 했던 변명을 돌아보게 했다.','lead + 목적어 + to부정사 ~가 …하게 이끌다 / the excuses (that) he made 목적격 관계대명사 생략'],
['A week before each contest, he always told his friends, “I’ve been too busy to practice, so don’t expect much.”','대회 일주일 전이면 그는 늘 친구들에게 “너무 바빠서 연습을 못 했으니까 많이 기대하지 마.”라고 말했다.','too + 형용사 + to부정사 너무 ~해서 …할 수 없는'],
['If he performed badly, this excuse enabled him to protect his self-esteem because he could blame his busy schedule.','연주를 잘 못하면, 바쁜 일정을 탓할 수 있었기 때문에 이 변명은 그가 자존감을 지킬 수 있게 해 주었다.','enable + 목적어 + to부정사 ~가 …할 수 있게 하다 / badly: 동사 performed를 꾸미는 부사',2],
['Ms. Seo called this self-handicapping and advised him to keep a notebook about how he spent each afternoon.','서 선생님은 이것을 자기불구화라고 부르며, 그에게 오후를 어떻게 보냈는지 공책에 적어 보라고 조언했다.','call A B A를 B라고 부르다 / advise + 목적어 + to부정사 / how + 주어 + 동사 어떻게 ~하는지'],
['The notebook soon enabled him to see a surprising fact: he had two free hours almost every day.','그 공책은 곧 그가 놀라운 사실을 볼 수 있게 해 주었다. 그에게는 거의 매일 자유 시간이 두 시간 있었던 것이다.','enable + 목적어 + to부정사 / surprising 놀라움을 주는 (surprised 놀란)',2],
['He could have practiced during those hours, but he had not done so because he was afraid of failure.','그는 그 시간에 연습할 수도 있었지만, 실패가 두려워서 그렇게 하지 않았던 것이다.','done so = practiced during those hours. had 뒤라서 과거분사 done / could have p.p. ~할 수도 있었다',1],
['After that, he promised to practice for thirty minutes a day, and he did so even on busy days.','그 후 그는 하루에 30분씩 연습하기로 약속했고, 바쁜 날에도 그렇게 했다.','did so = practiced for thirty minutes / promise + to부정사 ~하기로 약속하다 / a day 하루에',1],
['At the next contest, he did not win a prize, but for the first time, he made no excuses.','다음 대회에서 그는 상을 받지 못했지만, 처음으로 아무 변명도 하지 않았다.','make an excuse 변명하다 / for the first time 처음으로'],
['“Knowing why I act this way enables me to choose for myself,” he wrote on the last page of the notebook.','“내가 왜 이렇게 행동하는지 아는 것은 내가 스스로 선택할 수 있게 해 준다.”라고 그는 공책의 마지막 쪽에 적었다.','주어는 Knowing(동명사) → 단수 enables / enable + 목적어 + to부정사 / for myself 스스로',2]];

const word=en=>ALL.find(w=>w.en===en);
/* 첫 글자나 글자 수 힌트에 맞는 다른 낱말도 정답으로 받아요 */
const SAME={submit:['send in'],regret:['repent'],peer:['mate'],'as long as':['so long as'],thorough:['rigorous','complete'],distract:['disturb','divert','disrupt'],accomplish:['achieve','attain'],obstacle:['obstruction'],enable:['empower'],'make an excuse':['make excuses'],'self-esteem':['self-respect','self-worth'],eventually:['ultimately'],unusual:['uncommon'],'figure out':['find out'],overcome:['surmount'],blank:['empty','bare'],practice:['practise','rehearse'],decide:['determine'],counselor:['counsellor','consultant'],'cheering team':['cheering squad','cheer team'],indoor:['inside'],'be good at':['do well in','do well at','be great at']};
const more=(q,w)=>({...q,a:[].concat(q.a,SAME[w.en]||[])}), wk=w=>more(wr(w.ko,w.en),w);
/* 뜻이 비슷해서 한 문제의 보기에 함께 넣지 않는 낱말 */
const NEAR=[['consequence','outcome'],['engage in','take part in'],['alone','on one’s own'],['apply for','sign up for'],['expect','look forward to'],['perform','accomplish'],['struggle with','go through']],far=(w,x)=>x.ko!==w.ko&&!NEAR.some(g=>g.includes(w.en)&&g.includes(x.en));
/* 말 조각을 이어 인정하는 답을 모두 만들어요 */
const all=(...p)=>p.reduce((r,b)=>r.flatMap(x=>b.map(y=>(x+' '+y).trim())),['']);
const Qs = {
 write:()=>'look forward to|blank|expect|secret|take part in|practice|homeroom teacher|preference|submit|sign up for|regret|exclude|peer|follow the crowd|concentrate on|distract|confidence|make an excuse|self-esteem|figure out|overcome'.split('|').map(e=>wk(word(e))),
 fill:()=>{const g=(L,box)=>L.map(([q,a])=>mc(q,a,shuf(box.filter(b=>b!==a)).slice(0,3),'','빈칸에 알맞은 낱말은?'));
  return g([['He turned to a ____ page and began to write a new story.','blank'],['Snow in May is very ____ here. I have seen it only once.','unusual'],['She was ____ with the old computer because it kept stopping.','frustrated'],['The doctor gave me a ____ checkup and found even a very small problem.','thorough'],['On rainy days, we play ____ sports such as table tennis and bowling.','indoor']],['blank','unusual','frustrated','thorough','indoor'])
  .concat(g([['Please keep this a ____. Don’t tell anyone about it.','secret'],['To get the job, fill out the ____ and hand it in by Friday.','application'],['A ____ studies how people think and behave.','psychologist'],['Do you have a ____ for tea or coffee? I can make either one.','preference'],['A fallen tree was an ____ on the road, so no cars could pass.','obstacle'],['My first cake was a ____. It was flat, black, and too salty.','failure']],['secret','application','psychologist','preference','obstacle','failure']),
  g([['to hand in a report or a form','submit'],['to wish that you had not done something','regret'],['to think about something because you want to know more','wonder'],['to make pain or worry smaller','ease'],['to win against a fear or a difficulty','overcome'],['to give someone the power to do something','enable'],['to keep someone or something out of a group','exclude'],['to pull someone’s attention away from something','distract']],['submit','regret','wonder','ease','overcome','enable','exclude','distract']).map(q=>({...q,sub:'영어 풀이에 맞는 낱말은?'})));},
 vtest:()=>{const L=shuf(ALL).slice(0,20);return L.map((w,i)=>i%2?wk(w):mc(w.en,w.ko,shuf(ALL.filter(x=>far(w,x))).slice(0,3).map(x=>x.ko),w.n,'알맞은 뜻은?'));},
 dexp:()=>[
  mc('친구들 앞에서 연습하라고 제안할 때','Why don’t you practice in front of your friends?',['Why didn’t you practice with your friends?','When do you practice with your friends?','Do you practice in front of your friends?'],'Why don’t you + 동사원형 ~? ~하는 게 어때?','알맞은 말은?'),
  mc('함께 연습하는 것이 기대된다고 말할 때','I’m looking forward to practicing with you.',['I’m looking for someone to practice with.','I’m tired of practicing with you.','I’m used to practicing with you.'],'I’m looking forward to + 명사 / 동명사 ~이 정말 기대돼.','알맞은 말은?'),
  mc('How about choosing the songs? 와 뜻이 가장 가까운 것은?','Why don’t you choose the songs?',['How did you choose the songs?','Why did you choose the songs?','Did you choose the songs?'],'How about + 동명사 ~? = Why don’t you + 동사원형 ~?','바꿔 쓸 수 있는 말은?'),
  mc('I can’t wait to play my songs. 와 뜻이 가장 가까운 것은?','I’m looking forward to playing my songs.',['I don’t have time to play my songs.','I’m afraid of playing my songs.','I forgot to play my songs.'],'can’t wait to + 동사원형 = look forward to + 동명사. ‘기다릴 수 없을 만큼 기대된다’는 뜻이에요.','바꿔 쓸 수 있는 말은?')],
 dfill:()=>[
  ty('Minsu, you look worried. Is something on your ____?','mind','on one’s mind 마음에 걸리는','민수야, 걱정이 있어 보여. 마음에 걸리는 일이 있어?','m _'),
  ty('I always practice ____ in my room.',['alone','by myself','on my own'],'alone 혼자서','늘 방에서 혼자 연습해.','a _'),
  ty('____ don’t you practice in front of a few friends?','Why','Why don’t you ~? ~하는 게 어때?','친구 몇 명 앞에서 연습하는 게 어때?','W _'),
  ty('My sister is good ____ acting.','at','be good at ~을 잘하다','우리 언니는 연기를 잘해.','a _'),
  ty('Now I’m looking ____ to standing on stage!','forward','look forward to ~을 기대하다','이제 무대에 서는 게 정말 기대돼!','f _'),
  ty('You can ____ your application by Thursday.',['submit','send','send in','hand in','turn in'],'submit 제출하다','목요일까지 지원서를 내면 돼.','s _'),
  ty('Maybe, but don’t follow the ____.',['crowd','others'],'follow the crowd 군중을 따르다','아마도. 하지만 남들을 따라가지는 마.','c _'),
  ty('I can’t ____ to play my favorite songs for everyone!','wait','can’t wait to + 동사원형 ~하는 것이 정말 기대되다','모두에게 내가 가장 좋아하는 노래를 틀어 줄 생각을 하니 정말 기대돼!','w _')],
 dorder:()=>D.map(d=>({k:'or',col:1,q:d.t,sub:'대화가 자연스럽게 이어지도록 순서대로 눌러요',a:d.l.map(x=>x[0]+': '+x[1]).join('\n'),t:d.l.map(x=>x[0]+': '+x[1]),n:''})),
 dtest:()=>[
  mc('A: I keep forgetting my homework.\nB: ____','Why don’t you write it down in a notebook?',['I can’t wait to do my homework.','The notebook is under the desk.','Math is my favorite subject.'],'자꾸 잊는 친구에게 해결 방법을 제안해요.','알맞은 대답은?'),
  mc('A: We’re going camping this weekend.\nB: ____','That sounds fun! Are you looking forward to it?',['I’m sorry, but I forgot your name.','Why didn’t you come last weekend?','It was very cold last winter.'],'앞으로 할 일이 기대되는지 물어요.','알맞은 대답은?'),
  mc('A: Why don’t you join our band? We need a drummer.\nB: ____','I’d love to. When do you practice?',['Because I was late for school.','I’m looking for my shoes.','The band played well yesterday.'],'제안을 받아들이는 말이 와야 해요.','알맞은 대답은?'),
  mc('A: ____\nB: That’s a good idea. I’ll visit her office after class.','Why don’t you talk with the school counselor?',['When did you talk with the school counselor?','Is she the new school counselor?','Where is the school counselor from?'],'That’s a good idea.로 답하니까 제안하는 말이 앞에 와야 해요.','알맞은 말은?'),
  mc('민수가 걱정하는 것은?','무대에 서면 머릿속이 하얘지는 것',['대사가 너무 적은 것','연극에 뽑히지 못한 것','친구들과 다툰 것'],'I go blank every time I stand on stage','대화 「연극 대사 연습」'),
  mc('나연이가 제안한 연습 방법은?','친구들 앞에서 연습하기',['방에서 혼자 연습하기','거울을 보며 연습하기','대사를 종이에 쓰기'],'Why don’t you practice in front of a few friends?','대화 「연극 대사 연습」'),
  mc('수아가 지훈이에게 권한 일은?','방송에 쓸 노래 고르기',['마이크 앞에서 말하기','방송 원고 쓰기','포스터 만들기'],'how about choosing the songs for the lunch show?','대화 「학교 방송부」'),
  mc('지훈이는 언제까지 지원서를 내면 되나요?','목요일',['오늘','금요일','다음 주 월요일'],'you can submit your application by Thursday','대화 「학교 방송부」'),
  mc('두 대화에 모두 나오는 말은?','be good at ~',['Why don’t you ~?','How about ~?','look forward to ~'],'My sister is good at acting / I’m good at choosing music','두 대화를 떠올려 보세요'),
  mc('I’m looking forward to ____ the movie with you.','watching',['watch','watched','to watch'],'look forward to의 to는 전치사라서 뒤에 명사나 동명사가 와요.','알맞은 말은?')],
 flow:()=>[
  mc('축제 첫날, 두 부스의 다른 점은 무엇이었나요?','손님의 수',['떡의 종류','떡의 가격','부스가 있는 학교'],'almost everyone was waiting at one booth, while the other had no customers','글의 흐름 ①'),
  mc('둘째 날, 조용하던 부스 앞에 줄이 길어진 까닭은 무엇인가요?','먼저 서 있는 학생들을 보고 따라 서서',['떡값을 내려서','선생님이 줄을 서라고 해서','떡의 종류가 늘어서'],'lined up behind them without asking what the booth sold','글의 흐름 ②'),
  mc('도윤이가 대회 전마다 바쁘다고 말한 진짜 까닭은 무엇인가요?','잘 못했을 때 자존감을 지키려고',['연습할 시간이 정말 하나도 없어서','친구들을 웃게 하려고','피아노를 그만두고 싶어서'],'this excuse enabled him to protect his self-esteem','글의 흐름 ③'),
  mc('이 글의 주제로 가장 알맞은 것은?','내 행동의 까닭을 알고 스스로 선택하기',['축제에서 물건을 많이 파는 방법','피아노를 빨리 배우는 방법','친구와 사이좋게 지내는 방법'],'마지막 문장에 글쓴이가 하고 싶은 말이 담겨 있어요.','글 전체 보기'),
  mc('도윤이의 행동은 어떻게 바뀌었나요?','미리 변명하기 → 날마다 연습하기',['혼자 연습하기 → 연습을 그만두기','날마다 연습하기 → 미리 변명하기','대회에 나가기 → 대회를 피하기'],'he promised to practice ~ and he did so even on busy days','글 전체 보기'),
  ty('At the festival, most people waited in one long ____.',['line','lineup'],'join a line 줄에 서다','한 문단으로 요약하기','l _'),
  ty('People feel safe when they act like their ____.',['peers','peer group'],'peer 또래','한 문단으로 요약하기','p _'),
  ty('Before each contest, Doyun made an ____ to protect himself.','excuse','make an excuse 변명하다','한 문단으로 요약하기','e _'),
  ty('In the end, he stopped blaming his schedule and practiced every ____.','day','every + 단수 명사 ~마다','한 문단으로 요약하기','d _')],
 chunk:()=>[['Doyun noticed / that almost everyone was waiting / at one booth, / while the other had no customers / at all.','도윤이는 알아차렸다/거의 모든 사람이 기다리고 있다는 것을/한 부스에서/반면에 다른 부스에는 손님이 없었다/전혀'],['On the second day, / he asked five classmates / to stand in front of the quiet booth, / and they gladly did so.','둘째 날/그는 반 친구 다섯 명에게 부탁했다/조용한 부스 앞에 서 달라고/그리고 그들은 기꺼이 그렇게 했다'],['Within ten minutes, / more than twenty students / lined up behind them / without asking / what the booth sold.','10분도 안 되어/스무 명이 넘는 학생이/그들 뒤에 줄을 섰다/묻지도 않고/그 부스가 무엇을 파는지'],['This excuse enabled him / to protect his self-esteem / because he could blame / his busy schedule.','이 변명은 그가 ~할 수 있게 해 주었다/자존감을 지키게/그는 탓할 수 있었기 때문에/자신의 바쁜 일정을'],['He could have practiced / during those hours, / but he had not done so / because he was afraid of failure.','그는 연습할 수도 있었다/그 시간 동안/하지만 그는 그렇게 하지 않았다/실패가 두려웠기 때문에'],['Knowing why I act this way / enables me / to choose for myself.','내가 왜 이렇게 행동하는지 아는 것은/내가 ~할 수 있게 해 준다/스스로 선택하게']].map(([q,a])=>({k:'or',q,a:a.split('/').join(' '),t:a.split('/'),n:a.split('/').join(' / '),sub:'영어 순서대로 우리말을 눌러요'})),
 check:()=>[ox('두 부스는 서로 다른 떡을 팔았다.','✕','exactly the same rice cakes at the same price'),ox('도윤이가 말을 건 남학생은 친구들을 따라 줄을 섰다.','○','I did so after seeing my friends here.'),ox('나중에 온 학생들은 무엇을 파는지 묻지 않고 줄을 섰다.','○','without asking what the booth sold'),ox('도윤이의 반 친구들은 부스 앞에 서 달라는 부탁을 거절했다.','✕','they gladly did so'),ox('도윤이는 대회 전에 친구들에게 연습을 많이 했다고 말했다.','✕','I’ve been too busy to practice'),ox('공책을 쓴 뒤 도윤이는 자유 시간이 있다는 것을 알게 되었다.','○','he had two free hours almost every day'),ox('도윤이는 바쁜 날에는 연습을 하지 않았다.','✕','he did so even on busy days'),ox('도윤이는 다음 대회에서 상을 받지 못했다.','○','he did not win a prize'),
  mc('he asked a boy why he had joined the long line 에서 두 번째 he는?','the boy',['Doyun','Ms. Seo','the seller'],'긴 줄에 선 사람은 도윤이가 말을 건 남학생이에요.','가리키는 말 찾기'),
  mc('more than twenty students lined up behind them 에서 them은?','the five classmates',['the two booths','the rice cakes','the customers of the other booth'],'앞 문장에서 부스 앞에 선 다섯 친구','가리키는 말 찾기'),
  mc('This answer made Doyun curious 에서 This answer는?','친구들을 따라 줄을 섰다는 말',['떡이 맛있다는 말','떡이 다 팔렸다는 말','줄이 곧 줄어든다는 말'],'앞 문장에서 남학생이 한 대답','가리키는 말 찾기'),
  mc('Ms. Seo called this self-handicapping 에서 this는?','못할 때를 대비해 미리 변명하는 것',['남을 따라 줄을 서는 것','날마다 피아노를 연습하는 것','공책에 하루를 적는 것'],'앞 문장의 this excuse ~','가리키는 말 찾기'),
  mc('he had not done so because he was afraid of failure 에서 done so는?','practiced during those hours',['kept a notebook','blamed his schedule','won a prize'],'같은 문장 앞쪽의 practiced during those hours','가리키는 말 찾기')],
 pwrite:()=>[
  ty('What did Doyun ask five classmates to do?',['He asked them to stand in front of the quiet booth.',...all(['He asked them','He asked five classmates','He asked his classmates','Doyun asked them','Doyun asked five classmates','Doyun asked his classmates','On the second day, he asked five classmates',''],['to stand in front of','to line up in front of','to stand at'],['the quiet booth.','the booth.','the other booth.','the empty booth.','a quiet booth.']),'Stand in front of the quiet booth.','Stand in front of the booth.'],'To stand in front of the quiet booth.도 정답이에요.','질문에 영어로 답하세요'),
  or('새 다리는 사람들이 강을 건널 수 있게 해 준다.','The new bridge enables people to cross the river.',['The new bridge','enables','people','to cross','the river'],'enable + 목적어 + to부정사 ~가 …할 수 있게 하다'),
  ty('How long did Doyun promise to practice each day?',['He promised to practice for thirty minutes a day.','After that, he promised to practice for thirty minutes a day.','He promised to practice for thirty minutes a day, and he did so even on busy days.',...all(['He promised to practice','Doyun promised to practice','He promised to practice the piano','Doyun promised to practice the piano','He practiced','Doyun practiced',''],['for thirty minutes','thirty minutes','for 30 minutes','30 minutes','for half an hour','half an hour'],['','a day.','each day.','every day.','per day.'])],'For thirty minutes.도 정답이에요.','질문에 영어로 답하세요'),
  ty('나는 창문을 열었고, 내 여동생도 그렇게 했다. (open the window, do so, too)',[...all(['I opened the window, and'],['my sister','my younger sister','my little sister'],['did so, too.'])],'앞이 과거 opened라서 did so','우리말에 맞게 쓰세요')],
 key:()=>[
  [4,'On the second day, he asked five classmates to stand in front of the quiet booth, and they gladly ____ ____.','did so'],
  [7,'“Copying others may save time, but by ____ ____, we may forget our own preferences.”','doing so','“남을 따라 하는 것은 시간을 아껴 줄지 모르지만, 그렇게 함으로써 우리는 자신이 무엇을 더 좋아하는지 잊을 수도 있다.”'],
  [13,'He could have practiced during those hours, but he had not ____ ____ because he was afraid of failure.','done so'],
  [14,'After that, he promised to practice for thirty minutes a day, and he ____ ____ even on busy days.','did so']].map(([i,q,a,ko])=>ty(q,a,'do so 그렇게 하다. 앞뒤 말에 맞춰 doing so, did so, done so로 바꿔요.',(ko||S[i][1])+' (do so를 알맞은 꼴로)',a.split(' ').map(y=>y[0]+' _').join('  '))).concat([
  [7,'“Copying others sometimes ____ ____ ____ decide quickly.”',['enables us to'],'“남을 따라 하는 것은 때때로 우리가 빨리 결정할 수 있게 해 준다.”'],
  [10,'This excuse ____ ____ ____ protect his self-esteem because he could blame his busy schedule.',['enabled him to','enabled Doyun to'],'바쁜 일정을 탓할 수 있었기 때문에 이 변명은 그가 자존감을 지킬 수 있게 해 주었다.'],
  [12,'The notebook soon ____ ____ ____ see a surprising fact.',['enabled him to','enabled Doyun to'],'그 공책은 곧 그가 놀라운 사실을 볼 수 있게 해 주었다.'],
  [16,'“Knowing why I act this way ____ ____ ____ choose for myself.”',['enables me to'],'“내가 왜 이렇게 행동하는지 아는 것은 내가 스스로 선택할 수 있게 해 준다.”']].map(([i,q,a,ko])=>ty(q,a,'enable + 목적어 + to부정사 ~가 …할 수 있게 하다',ko+' (enable을 알맞은 꼴로)',a[0].split(' ').map(y=>y[0]+' _').join('  ')))),
 gwrite:()=>[
  ty('Thanks to the map, we could find the museum. → The map enabled로 시작','The map enabled us to find the museum.','enabled + us + to find','뜻이 같도록 바꿔 쓰세요'),
  ty('Yuri planted a tree, and her father planted a tree, too. → Yuri planted a tree, and her father로 시작 (so 사용)',['Yuri planted a tree, and her father did so, too.','Yuri planted a tree, and her father did so.','Yuri planted a tree, and her father also did so.','Yuri planted a tree, and her father did so as well.'],'planted a tree를 되풀이하지 않고 did so로 써요.','뜻이 같도록 바꿔 쓰세요'),
  ty('문을 닫고 싶다면, 그렇게 해도 된다. (if, you, want, close the door, may, do so)',['If you want to close the door, you may do so.','You may do so if you want to close the door.'],'조동사 may 뒤에는 do so를 그대로 써요.','우리말에 맞게 쓰세요'),
  ty('내 안경은 내가 칠판을 볼 수 있게 해 준다. (my glasses, enable, see, the board)','My glasses enable me to see the board.','주어 My glasses는 they로 바꿀 수 있어서 enable','우리말에 맞게 쓰세요')]
};
const CORE='situation,wonder,preference,submit,sign up for,regret,tend to,peer,follow the crowd,negative,concentrate on,confidence,perform,enable,make an excuse,self-esteem,failure,pressure,unusual,overcome,look forward to,Why don’t you,again and again,expect,alone,practice,be good at,decide,homeroom teacher,forget'.split(',');
const core=()=>ALL.filter(w=>CORE.includes(w.en));
const groups=()=>E.lv()!=='lo'?W:W.map(g=>({...g,w:g.w.filter(w=>CORE.includes(w.en))}));
const say3=(w)=>({...mc(w.en,w.ko,shuf(core().filter(x=>far(w,x))).slice(0,2).map(x=>x.ko),w.n,'알맞은 뜻은?'),en:w.en});
const len=e=>e.replace(/[A-Za-z]/g,'_ ').trim();
const wl=w=>more(ty(w.ko,w.en,w.n,'영어로 써요','글자 수  '+len(w.en)),w);
const dl=()=>D.flatMap(d=>d.l).map(x=>[x[1],x[2]]);
const mean=(L,i,k,no=[])=>({...mc(L[i][0],L[i][1],shuf(L.filter((p,j)=>p[1]!==L[i][1]&&!no.includes(j))).slice(0,2).map(p=>p[1]),'',k),en:L[i][0]});
const noh=q=>({...q,h:''});
/* 우리말 뜻만 보고 쓸 때 문장에 넣어도 맞는 말 */
const ALSO={blank:['empty','clean'],unusual:['uncommon','rare'],thorough:['complete','careful','rigorous','full'],application:['application form','form'],obstacle:['obstruction']};
Object.assign(Qs,{
 lmean:()=>shuf(core()).map((w,i)=>i<15?say3(w):mc(w.ko,w.en,shuf(core().filter(x=>far(w,x))).slice(0,2).map(x=>x.en),w.n,'알맞은 영어는?')),
 ltest:()=>shuf(core()).slice(0,15).map(say3),
 ldmean:()=>[0,1,3,4,8,9,12,15].map(i=>mean(dl(),i,'무슨 뜻일까요?')),
 ldcheck:()=>[
  mc('“Is something on your mind?”\n나연이가 묻는 것은?','걱정되는 일이 있는지',['숙제를 다 했는지','어디로 가는지'],'on one’s mind 마음에 걸리는','대화 「연극 대사 연습」'),
  mc('“I go blank every time I stand on stage.”\n민수는 무대에 서면 어떻게 되나요?','아무 생각도 나지 않는다',['춤을 추고 싶어진다','목소리가 커진다'],'go blank 머릿속이 하얘지다','대화 「연극 대사 연습」'),
  mc('“I always practice alone in my room.”\n민수는 어떻게 연습하나요?','방에서 혼자 연습한다',['친구들과 함께 연습한다','선생님 앞에서 연습한다'],'alone 혼자서','대화 「연극 대사 연습」'),
  mc('“I’m good at choosing music, but I’m shy.”\n지훈이는 어떤 학생인가요?','음악은 잘 고르지만 수줍음이 많다',['음악을 싫어하지만 말이 많다','노래를 잘하고 무대를 좋아한다'],'shy 수줍음이 많은','대화 「학교 방송부」'),
  mc('“You can submit your application by Thursday.”\n지훈이가 하면 되는 일은?','목요일까지 지원서 내기',['목요일에 노래 부르기','목요일까지 방송 듣기'],'submit 제출하다 / application 지원서','대화 「학교 방송부」'),
  mc('“Don’t follow the crowd.”\n수아가 하고 싶은 말은?','남들을 그냥 따라 하지 마',['사람이 많은 곳에 가지 마','친구들과 꼭 함께 가'],'follow the crowd 군중을 따르다','대화 「학교 방송부」')],
 /* 뒤 문제의 답이 보이는 대사는 틀린 보기에서 빼요 */
 ldtest:()=>[2,5,11,13].map(i=>mean(dl(),i,'무슨 뜻일까요?',[1,6,7,9,12])).concat([
  mc('연기를 잘하는 사람은?','나연이의 언니',['민수','수아'],'My sister is good at acting','누구일까요?'),
  mc('음악을 잘 고르는 사람은?','지훈',['민수','수아'],'I’m good at choosing music','누구일까요?'),
  mc('민수가 나가는 것은?','영어 연극',['노래 대회','체육 대회'],'I’m in the English play','내용 알기'),
  mc('지원서 양식을 가지고 있는 사람은?','담임 선생님',['방송부 선배','나연'],'Our homeroom teacher has the form.','내용 알기')]),
 lflow:()=>[
  mc('두 부스는 무엇을 팔고 있었나요?','똑같은 떡',['서로 다른 빵','공책과 연필'],'exactly the same rice cakes','글의 흐름'),
  mc('한 남학생이 긴 줄에 선 까닭은?','친구들이 거기 있는 것을 보아서',['떡이 더 싸서','비가 와서'],'I did so after seeing my friends here.','글의 흐름'),
  mc('친구 다섯 명이 부스 앞에 서자 어떻게 되었나요?','다른 학생들이 뒤에 줄을 섰다',['다른 학생들이 모두 떠났다','부스가 문을 닫았다'],'more than twenty students lined up behind them','글의 흐름'),
  mc('도윤이는 대회 전에 친구들에게 뭐라고 했나요?','바빠서 연습을 못 했다고',['꼭 상을 받겠다고','대회에 안 나가겠다고'],'I’ve been too busy to practice','글의 흐름'),
  mc('도윤이는 마지막에 어떻게 달라졌나요?','변명하지 않고 날마다 연습했다',['피아노를 그만두었다','친구들만 따라 했다'],'he did so even on busy days / he made no excuses','글의 흐름')],
 lsent:()=>[0,1,3,5,8,10,13,15].map(i=>mean(S,i,'무슨 뜻일까요?')),
 lcheck:()=>Qs.check().slice(0,8),
 lphr:()=>[['They gladly did so.','그들은 기꺼이 그렇게 했다.',['그들은 기꺼이 그것을 샀다.','그들은 그래서 아주 기뻤다.'],'do so 그렇게 하다'],['by doing so','그렇게 함으로써',['그렇게 하지 않고','그렇게 하기 전에'],'by + 동명사 ~함으로써'],['I did so after seeing my friends.','나는 친구들을 본 뒤에 그렇게 했다.',['나는 친구들을 보기 전에 그렇게 했다.','친구들이 나를 본 뒤에 그렇게 했다.'],'did so 그렇게 했다'],['He had not done so.','그는 그렇게 하지 않았다.',['그는 그렇게 할 것이다.','그는 벌써 그렇게 했다.'],'done so도 do so의 모양이 바뀐 거예요.'],['The notebook enabled him to see a fact.','그 공책은 그가 어떤 사실을 볼 수 있게 했다.',['그 공책은 그가 어떤 사실을 못 보게 했다.','그는 공책에서 어떤 사실을 지웠다.'],'enable + 누구 + to ~ ‘~가 …할 수 있게 하다’'],['It enables us to decide quickly.','그것은 우리가 빨리 결정할 수 있게 해 준다.',['우리는 그것을 빨리 결정했다.','그것은 우리가 결정하지 못하게 한다.'],'결정하는 사람은 us(우리)예요.'],['He asked them to stand there.','그는 그들에게 거기 서 달라고 부탁했다.',['그들은 그에게 거기 서 달라고 부탁했다.','그는 그들이 왜 거기 서 있는지 물었다.'],'서는 사람은 them(그들)이에요.'],['She advised him to keep a notebook.','그녀는 그에게 공책을 쓰라고 조언했다.',['그는 그녀에게 공책을 쓰라고 조언했다.','그녀는 그에게 공책을 사 주었다.'],'advise + 누구 + to ~ ‘~에게 …하라고 조언하다’']].map(([q,a,w,n])=>mc(q,a,w,n,'무슨 뜻일까요?')),
 lorder:()=>[['그 앱은 우리가 함께 공부할 수 있게 해 준다.',['The app','enables','us','to study','together'],'enables + 누구 + to ~'],['너는 그렇게 해도 된다.',['You','may','do so'],'may 뒤에는 do so를 그대로 써요.'],['그녀는 나에게 기다려 달라고 부탁했다.',['She','asked','me','to wait'],'asked + 누구 + to ~'],['내 남동생도 그렇게 했다.',['My brother','did so,','too'],'did so 그렇게 했다'],['그 지도는 그가 길을 찾을 수 있게 했다.',['The map','enabled','him','to find','the way'],'enabled + 누구 + to ~'],['그렇게 함으로써 우리는 배운다.',['By','doing so,','we','learn'],'by doing so 그렇게 함으로써']].map(([q,t,n])=>or(q,t.join(' '),t,n)),
 lright:()=>[
  mc('남동생이 창문을 닫았고, 나도 그렇게 했다.\nMy brother closed the window, and I ____, too.','did so',['do so'],'앞의 closed처럼 지난 일이라서 did so예요.','알맞은 말은?'),
  mc('앉고 싶으면 그렇게 해도 돼.\nIf you want to sit down, you can ____.','do so',['did so'],'can 뒤에는 동사의 원래 모양을 써요.','알맞은 말은?'),
  mc('나는 매일 걷는다. 그렇게 함으로써 건강을 지킨다.\nI walk every day. I stay healthy by ____.','doing so',['do so'],'by 뒤에는 동사에 -ing를 붙여요.','알맞은 말은?'),
  mc('그 책은 내가 많은 것을 배울 수 있게 했다.\nThe book enabled me ____ a lot.','to learn',['learn'],'enable + 누구 + to + 동사의 원래 모양','알맞은 말은?'),
  mc('아빠는 나에게 일찍 자라고 말씀하셨다.\nDad told me ____ to bed early.','to go',['going'],'tell + 누구 + to + 동사의 원래 모양','알맞은 말은?'),
  mc('그 노래는 아기를 웃게 했다.\nThe song made the baby ____.','smile',['to smile'],'make + 누구 뒤에는 to를 쓰지 않아요.','알맞은 말은?')],
 hform:()=>[['apply 지원하다 → 지원서, 신청서 (명사)','application'],['prefer 더 좋아하다 → 선호 (명사)','preference'],['fail 실패하다 → 실패 (명사)','failure'],['confident 자신 있는 → 자신감 (명사)','confidence'],['psychology 심리학 → 심리학자 (명사)','psychologist'],['accomplish 이루어 내다 → 성취 (명사)','accomplishment']].map(([q,a])=>ty(q,a,'','형태를 바꿔 써요')),
 hword:()=>shuf(ALL).slice(0,40).map(wl),
 htest:()=>shuf(ALL).slice(0,30).map(wl),
 hfill:()=>Qs.fill().map((q,i)=>{const w=word(q.a);return i<11?ty(q.q,[q.a].concat(ALSO[q.a]||[]),w.n,'우리말 뜻: '+w.ko):more(ty(q.q,q.a,w.ko,'영어 풀이에 맞는 낱말을 써요','글자 수  '+len(q.a)),w);}),
 hdfill:()=>Qs.dfill().map(noh),
 hdwrite:()=>[['친구 몇 명 앞에서 연습하는 게 어때? (why, practice, in front of, a few friends)',['Why don’t you practice in front of a few friends?','Why do you not practice in front of a few friends?','Why not practice in front of a few friends?','Why don’t we practice in front of a few friends?','Why don’t you practice in front of a few of your friends?']],['이제 무대에 서는 것이 정말 기대돼. (now, look forward to, stand on stage)',[...all(['Now I’m','Now I am','Now I’m really','Now I am really','I’m now','I am now','I’m really','I am really'],['looking forward to standing on stage.','looking forward to standing on the stage.']).filter(x=>/now/i.test(x)),...all(['I’m','I am','I’m really','I am really'],['looking forward to standing on stage now.','looking forward to standing on the stage now.']),...all(['Now I look forward','Now I really look forward'],['to standing on stage.','to standing on the stage.']),...all(['I look forward','I really look forward'],['to standing on stage now.','to standing on the stage now.'])]],['우리 언니는 연기를 잘해. (be good at, act)',all(['My sister','My older sister','My big sister','My elder sister'],['is good at acting.'])],['점심 방송에 쓸 노래를 고르는 게 어때? (how about, choose, the songs, the lunch show)',['How about choosing the songs for the lunch show?','How about you choose the songs for the lunch show?']],['내가 오늘 결정해야 하니? (have to, decide)',['Do I have to decide today?','Do I have to decide it today?','Do I have to decide on it today?']],['내가 가장 좋아하는 노래들을 트는 것이 정말 기대돼. (can’t wait, play, my favorite songs)',['I can’t wait to play my favorite songs.','I cannot wait to play my favorite songs.','I can not wait to play my favorite songs.','I really can’t wait to play my favorite songs.']]].map(([q,a])=>ty(q,a,'','괄호 안의 말을 쓰되 필요하면 형태를 바꿔요')),
 hpwrite:()=>Qs.pwrite().concat([
  ty('With the help of the notebook, Doyun began to ____ his excuses, and by ____ so, he learned to choose for himself. (do, notice)','notice doing','began to 뒤에는 동사원형 notice / 전치사 by 뒤에는 동명사 doing','요약문 빈칸 두 개에 들어갈 말을 차례로 쓰세요 (괄호 안의 말을 알맞은 형태로, 두 낱말)'),
  ty('Why had Doyun not practiced during his free hours?',['Because he was afraid of failure.',...all(['','He had not practiced','He hadn’t practiced','He had not practiced during his free hours','He hadn’t practiced during his free hours','He had not practiced during those hours','He hadn’t practiced during those hours','Doyun had not practiced','Doyun hadn’t practiced','He had not done so','He hadn’t done so','He did not practice','He didn’t practice','He did not do so','He didn’t do so','It was'],['because he was','because Doyun was'],['afraid of failure.','afraid of failing.','afraid to fail.','scared of failure.','scared of failing.']),...all(['He was','Doyun was'],['afraid of failure.','afraid of failing.','afraid to fail.','scared of failure.','scared of failing.']),'He feared failure.','Because he feared failure.','He could have practiced during those hours, but he had not done so because he was afraid of failure.'],'he had not done so because he was afraid of failure','질문에 영어로 답하세요'),
  ty('그 공책은 그가 놀라운 사실을 볼 수 있게 했다. (the notebook, enable, see, a surprising fact)','The notebook enabled him to see a surprising fact.','enabled + him + to see','아홉 낱말로 쓰세요 (필요하면 형태를 바꿔요)'),
  ty('Copying others often enable us decide quickly.',['Copying others often enables us to decide quickly.'],'주어가 Copying(동명사)이므로 enable → enables, 목적어 뒤에는 decide → to decide','틀린 곳 두 군데를 고쳐 문장 전체를 다시 쓰세요')]),
 hkey:()=>Qs.key().map(noh),
 hgram:()=>[
  mc('어법상 틀린 문장은?','The coach let us to go home early.',['Nobody expected him to win.','My parents encouraged me to travel.','Ms. Kim had us write a short story.'],'let + 목적어 + 동사원형이므로 to go → go','심화'),
  mc('This new app ____ blind people ____ text messages.','enables – to read',['enables – read','enable – to read','enable – reading'],'주어 This new app은 it으로 바꿀 수 있어서 enables, 목적어 뒤에는 to부정사','빈칸에 차례로 알맞은 것은?'),
  mc('Eric wanted to learn how to swim, and last summer he finally did so.\n여기서 did so가 대신하는 말은?','learned how to swim',['wanted to swim','taught someone to swim','swam last summer'],'앞에 나온 learn how to swim을 대신해요. 과거라서 did so예요.','심화'),
  mc('Jisu is very kind, and her sister ____, too.','is',['does so','did so','do so'],'앞의 동사가 be동사(is)일 때는 do so로 받지 않고 be동사를 써요.','빈칸에 알맞은 것은?'),
  mc('ⓐ You can use my room, but please ask me before doing so.\nⓑ My uncle runs every morning, and my dad do so, too.\nⓒ She asked me not to tell anyone.\nⓓ The heavy snow caused the trains stopping.','2개',['1개','3개','4개'],'맞는 문장은 ⓐ, ⓒ. ⓑ do so → does so, ⓓ stopping → to stop','어법상 맞는 문장은 모두 몇 개일까요?'),
  mc('so의 쓰임이 나머지와 다른 것은?','It was so cold that we stayed home.',['He told me to wait, and I did so.','If you want to leave, please do so now.','Mina promised to call, and she will do so tonight.'],'여기서 so는 cold를 꾸미는 ‘너무’라는 뜻이에요. 나머지는 do so ‘그렇게 하다’예요.','심화')],
 hgwrite:()=>Qs.gwrite().concat([
  ty('The doctor said to me, “You should drink more water.” → The doctor advised로 시작 (to부정사 사용)','The doctor advised me to drink more water.','advise + 목적어 + to부정사','뜻이 같도록 바꿔 쓰세요'),
  ty('그 휠체어는 그가 스스로 학교에 갈 수 있게 했다. (the wheelchair, enable, go to school, on one’s own)',['The wheelchair enabled him to go to school on his own.'],'enabled + him + to go / one’s는 him에 맞춰 his','우리말에 맞게 쓰세요 (필요하면 형태를 바꿔요)'),
  ty('그녀는 매일 일기를 쓰고, 그렇게 함으로써 자신을 더 잘 이해한다. (keep a diary, by, do so, understand herself, better)',[...all(['She keeps a diary every day, and','Every day she keeps a diary, and'],['by doing so, she understands herself better.','by doing so understands herself better.','by doing so, she better understands herself.','she understands herself better by doing so.','understands herself better by doing so.'])],'주어가 She라서 keeps, understands / 전치사 by 뒤라서 doing so','우리말에 맞게 쓰세요 (필요하면 형태를 바꿔요)'),
  ty('He told me sign up for the race, and I do so last Monday.',['He told me to sign up for the race, and I did so last Monday.'],'tell + 목적어 + to부정사 → to sign, last Monday는 과거 → did so','틀린 곳 두 군데를 고쳐 문장 전체를 다시 쓰세요')])
});
const PICK=`# 길어진 줄
At the school festival last fall, two booths were selling exactly the same rice cakes at the same price. Doyun noticed that almost everyone [was*/were] waiting at one booth, while the other had no customers at all. When he asked a boy why [he had*/had he] joined the long line, the boy said, “I did so after seeing my friends here.” This answer made Doyun [curiously/curious*], so he decided to find out how easily people follow the crowd. On the second day, he asked five classmates [stand/to stand*] in front of the quiet booth, and they gladly [did so*/do so]. Within ten minutes, more than twenty students lined up behind them without [ask/asking*] what the booth sold. Ms. Seo, the school psychologist, explained [that*/what] people tend to feel safe when they act like their peers. “Copying others sometimes enables us [decide/to decide*] quickly, but by [doing so*/do so], we may forget our own preferences,” she said.
# 공책이 알려 준 것
Her words led Doyun [look/to look*] back on his own behavior, particularly the excuses he made before every piano contest. A week before each contest, he always told his friends, “I’ve been too busy to practice, so don’t expect much.” If he performed [badly*/bad], this excuse enabled him to protect his self-esteem because he could blame his busy schedule. Ms. Seo called this self-handicapping and advised him [keeping/to keep*] a notebook about how he spent each afternoon. The notebook soon enabled him to see a [surprising*/surprised] fact: he had two free hours almost every day. He could have practiced during those hours, but he had not [done so*/did so] because he was afraid of failure. After that, he promised to practice for thirty minutes a day, and he did so even on busy days. At the next contest, he did not win a prize, but for the first time, he made no excuses. “Knowing why I act this way [enable/enables*] me to choose for myself,” he wrote on the last page of the notebook.`;
const BLANK=`# 길어진 줄
At the school [festival] last fall, two booths were selling exactly the same rice cakes at the same [price]. Doyun noticed that almost everyone was waiting at one booth, while the other had no [customers] at all. When he asked a boy why he had joined the long [line], the boy said, “I did so after seeing my friends here.” This answer made Doyun curious, so he decided to find out how easily people follow the [crowd]. On the second day, he asked five [classmates] to stand in front of the quiet booth, and they gladly did so. Within ten minutes, more than twenty students lined up [behind] them without asking what the booth sold. Ms. Seo, the school psychologist, explained that people tend to feel safe when they act like their [peers]. “Copying others sometimes enables us to decide [quickly], but by doing so, we may forget our own [preferences],” she said.
# 공책이 알려 준 것
Her words led Doyun to look back on his own [behavior], particularly the excuses he made before every [piano] contest. A week before each contest, he always told his friends, “I’ve been too busy to practice, so don’t [expect] much.” If he performed badly, this excuse enabled him to protect his self-esteem because he could blame his busy [schedule]. Ms. Seo called this self-handicapping and advised him to keep a notebook about how he spent each [afternoon]. The notebook soon enabled him to see a surprising [fact]: he had two free hours almost every day. He could have practiced during those hours, but he had not done so because he was afraid of [failure]. After that, he [promised] to practice for thirty minutes a day, and he did so even on busy days. At the next contest, he did not win a [prize], but for the first time, he made no excuses. “Knowing why I act this way enables me to choose for [myself],” he wrote on the last [page] of the notebook.`;
const HBLANK=['selling [exactly] the|selling exactly the','Doyun [noticed] that|Doyun noticed that','had [joined] the|had joined the','they [gladly] did|they gladly did','feel [safe] when|feel safe when','others [sometimes] enables|others sometimes enables','he [performed] badly|he performed badly','his [self-esteem] because|his self-esteem because','could [blame] his|could blame his','a [surprising] [fact]|a surprising [fact]'].reduce((t,x)=>{const [a,b]=x.split('|');return t.replace(b,a);},BLANK);
const FIX=`# 지문 1 · 지난가을에 있었던 일이에요 · 어법상 틀린 곳 다섯 군데
At the school festival last fall, two booths were selling exactly the same rice cakes at the same price. Doyun noticed that almost everyone was waiting at one booth, [during=while/whereas/but/and/though/although=뒤에 주어와 동사가 오므로 접속사] the other had no customers at all. When he asked a boy why he had joined the long line, the boy said, “I [was=did=일반동사 joined를 대신하므로 did so] so after seeing my friends here.” This answer made Doyun curious, so he decided to find out how easily people follow the crowd. On the second day, he asked five classmates [stood=to stand=ask + 목적어 + to부정사] in front of the quiet booth, and they gladly did so. Within ten minutes, more than twenty students lined up behind them without asking what the booth sold. Ms. Seo, the school psychologist, explained that people tend to feel safe when they act like their peers. “Copying others sometimes enables us [decide=to decide=enable + 목적어 + to부정사] quickly, but by [do=doing=전치사 by 뒤에는 동명사] so, we may forget our own preferences,” she said.
# 지문 2 · 어법상 틀린 곳 세 군데와 흐름에 맞지 않는 낱말 두 개
Her words led Doyun to look back on his own behavior, particularly the excuses he made before every piano contest. A week before each contest, he always told his friends, “I’ve been too busy to practice, so don’t expect much.” If he performed badly, this excuse enabled him to [hurt=protect/keep/save/defend/maintain/preserve=변명 덕분에 자존감을 지킬 수 있었다는 흐름] his self-esteem because he could blame his busy schedule. Ms. Seo called this self-handicapping and advised him [keeping=to keep=advise + 목적어 + to부정사] a notebook about how he spent each afternoon. The notebook soon enabled him to see a surprising fact: he had two free hours almost every day. He could have practiced during those hours, but he had not [did=done=had 뒤에는 과거분사] so because he was afraid of [success=failure/failing/losing=못할까 봐 두려워 연습을 피했다는 흐름]. After that, he promised to practice for thirty minutes a day, and he did so even on busy days. At the next contest, he did not win a prize, but for the first time, he made no excuses. “Knowing why I act this way [enable=enables=주어가 Knowing이므로 단수] me to choose for myself,” he wrote on the last page of the notebook.`;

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
 ['핵심 표현','제안하기와 기대 표현하기 · 4문제','새로 씀',()=>quiz('dexp')],
 ['대화 빈칸','첫 글자를 보고 써요 · 8문제','새로 씀',()=>quiz('dfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화문 시험','80점이면 통과 · 10문제','새로 씀',()=>quiz('dtest',80)]]},
{t:'본문',d:'Why Did I Do So? · 새로 쓴 지문',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['끊어 읽고 해석하기','빗금대로 끊어 읽고 우리말을 맞춰요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 4문제','새로 씀',()=>quiz('pwrite')],
 ['지문 빈칸 완성','첫 글자를 보고 21곳을 채워요','새로 씀',()=>blank()]]},
{t:'문법',d:'do so · enable + 목적어 + to부정사 · 워크북 8~9쪽',s:[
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
{t:'본문',d:'Why Did I Do So? · 내용 파악 위주',s:[
 ['듣고 읽기','문장마다 해석을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','누가 무엇을 왜 했는지 · 5문제','새로 씀',()=>quiz('lflow')],
 ['끊어 읽고 해석하기','우리말 조각을 순서대로 눌러요 · 6문제','새로 씀',()=>quiz('chunk')],
 ['문장 뜻 고르기','셋 가운데 알맞은 뜻을 골라요 · 8문제','새로 씀',()=>quiz('lsent')],
 ['내용 확인','○✕로 답해요 · 8문제','새로 씀',()=>quiz('lcheck')]]},
{t:'문법',d:'쓰지 않고 고르고 순서 맞추기',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','8~9쪽',()=>gram()],
 ['무슨 뜻일까','‘그렇게 하다’와 ‘~할 수 있게 하다’의 뜻을 골라요 · 8문제','8~9쪽 활용',()=>quiz('lphr')],
 ['순서 맞추기','낱말 조각을 눌러 문장을 만들어요 · 6문제','8~9쪽 활용',()=>quiz('lorder')],
 ['맞는 말 고르기','둘 가운데 하나를 골라요 · 6문제','8~9쪽 활용',()=>quiz('lright')]]}];
/* 상: 첫 글자 힌트 없이, 문장 쓰기와 심화 문제를 더함 */
const HI=[
{t:'어휘',d:'64개 전부 · 첫 글자 힌트 없음',s:[
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2·3·6·7쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','2~3쪽',()=>pairs(SYN)],
 ['형태 바꾸기','명사로 바꿔 써요 · 6문제','2~3쪽',()=>quiz('hform')],
 ['뜻 보고 쓰기','글자 수만 보고 써요 · 40문제','2~7쪽',()=>quiz('hword')],
 ['문장·영어 풀이 쓰기','보기 없이 직접 써요 · 19문제','4~5쪽',()=>quiz('hfill')],
 ['어휘 시험','쓰기 30문제 · 90점이면 통과','전체',()=>quiz('htest',90)]]},
{t:'대화문',d:'대화 2개 · 문장 쓰기까지',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['대화 빈칸','힌트 없이 써요 · 8문제','새로 씀',()=>quiz('hdfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화 영작','우리말을 보고 문장을 써요 · 6문제','새로 씀',()=>quiz('hdwrite')],
 ['대화문 시험','10문제 · 90점이면 통과','새로 씀',()=>quiz('dtest',90)]]},
{t:'본문',d:'Why Did I Do So? · 서술형 강화',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','새로 씀',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','새로 씀',()=>quiz('flow')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','새로 씀',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 8문제','새로 씀',()=>quiz('hpwrite')],
 ['지문 빈칸 완성','힌트 없이 31곳을 채워요','새로 씀',()=>blank(true)]]},
{t:'문법',d:'do so · enable + 목적어 + to부정사 · 심화',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','8~9쪽',()=>gram()],
 ['지문 속 핵심문법','힌트 없이 완성해요 · 8문제','새로 씀',()=>quiz('hkey')],
 ['어법 고르기','지문을 읽으며 15곳을 골라요','새로 씀',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','새로 씀',()=>fix()],
 ['심화 문제','시험에 나오는 어려운 유형 · 6문제','새로 씀',()=>quiz('hgram')],
 ['문법 서술형','문장 바꿔 쓰기와 영작 · 8문제','새로 씀',()=>quiz('hgwrite')]]}];
const LV={lo:{n:'🌱 하 · 기초',st:LO,m:'단어 30개 · 영어 쓰기 없음 · 통과 70점'},mid:{n:'🌿 중 · 기본',st:MID,m:'단어 64개 · 첫 글자 힌트를 보고 쓰기 · 통과 80점'},hi:{n:'🌳 상 · 심화',st:HI,m:'단어 64개 · 힌트 줄이고 문장 쓰기 추가 · 통과 90점'}};
const total=l=>LV[l].st.flatMap(x=>x.s).reduce((n,y)=>{const f=y[3].toString(),m=f.match(/quiz\('(\w+)'/);return n+(m?Qs[m[1]]().length:/blank\(true/.test(f)?31:/blank/.test(f)?21:/pick/.test(f)?15:/fix/.test(f)?10:/pairs\(\[/.test(f)?15:/pairs/.test(f)?10:0);},0);
const SYN=[['뜻이 같은 말',[['submit','hand in'],['sign up for','register for'],['concentrate on','focus on'],['figure out','find out'],['eventually','in the end']]],['뜻이 반대인 말',[['negative','positive'],['indoor','outdoor'],['exclude','include'],['failure','success'],['unusual','usual']]]];
const GRAM=`<div class="card"><b>핵심문법 ① do so</b><div class="gr"><b>do so</b> 그렇게 하다<br>앞에 나온 ‘동사 + 뒤의 말’을 되풀이하지 않으려고 대신 쓰는 말이에요.</div><p><b>He asked them to stand there, and they did so.</b> 그는 그들에게 거기 서 달라고 부탁했고, 그들은 그렇게 했다.<br>did so = stood there</p><p>자리에 맞춰 do의 모양을 바꿔요.<br>· 조동사나 to 뒤 → <b>do so</b> &nbsp; You may do so.<br>· 현재이고 주어가 I, you이거나 we/they로 바꿀 수 있을 때, 그리고 명령문 → <b>do so</b><br>· 현재이고 주어를 he/she/it으로 바꿀 수 있을 때 → <b>does so</b><br>· 과거의 일 → <b>did so</b><br>· 전치사 뒤 → <b>doing so</b> &nbsp; by doing so 그렇게 함으로써<br>· have / has / had 뒤 → <b>done so</b></p><p>구별하기: 앞의 동사가 be동사이면 do so로 받지 않고 be동사를 써요.<br>○ <b>Mina is busy, and her brother is, too.</b><br>✕ Mina is busy, and her brother does so, too.</p><p>so + 형용사 + that ~(너무 …해서 ~하다)의 so는 ‘너무’라는 뜻이라 do so와 달라요.</p></div>
 <div class="card"><b>핵심문법 ② enable + 목적어 + to부정사</b><div class="gr"><b>enable + 목적어 + to + 동사원형</b> ~가 …할 수 있게 하다<br>to부정사의 동작은 목적어(사람이나 사물)가 해요.</div><p>○ <b>The notebook enabled him to see the fact.</b> 그 공책은 그가 그 사실을 볼 수 있게 했다.<br>✕ The notebook enabled him see the fact.</p><p>· 같은 꼴로 쓰는 동사: tell, ask, want, allow, lead, expect, advise, cause, encourage, persuade<br>· ‘~하지 말라고’는 to 바로 앞에 not &nbsp; <b>He told me not to worry.</b></p><p>구별하기: make / have / let은 목적어 뒤에 to 없이 동사원형을 써요.<br><b>The song made me smile.</b> 그 노래는 나를 웃게 했다.</p><p>현재이고 주어가 동명사이면 하나로 보고 enables를 써요.<br><b>Reading books enables us to learn more.</b> 책을 읽는 것은 우리가 더 많이 배울 수 있게 해 준다.</p></div>`;
/* 음원: 단어 w00~, 대화 d0-0~, 본문 s00~ (차례대로) */
const AUDIO={};const no=i=>String(i).padStart(2,'0');
ALL.forEach((w,i)=>AUDIO[w.en]='w'+no(i));D.forEach((d,i)=>d.l.forEach((x,k)=>AUDIO[x[1]]=`d${i}-${k}`));S.forEach((x,i)=>AUDIO[x[0]]='s'+no(i));
return { W, D, S, Qs, PICK, BLANK, HBLANK, FIX, GRAM, SYN, LV, total, groups, AUDIO, audioBase: 'naesin-audio/h1-chun1/' };
} });
