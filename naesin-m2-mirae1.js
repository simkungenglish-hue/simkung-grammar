/* 심쿵에듀 내신대비 단원 자료: 미래엔(문영인) 중2 1과
   우리 워크북 「중2 미래엔 본문학습 1과」의 단어·새로 쓴 지문(The Worry Box)·문제와, 새로 쓴 대화문이에요. 교과서 원문은 넣지 않아요.
   화면은 naesin-study.js 가 그려요. */
'use strict';
window.NS_PACKS = window.NS_PACKS || [];
NS_PACKS.push({ id: 'mirae-m2-1', book: '미래엔(문영인)', grade: '중2', lesson: '1과', title: '고민을 나누고 조언하기', passage: 'The Worry Box · 고민 상자',
  book_dir: 'naesin-book/m2-mirae1/', book_parts: { 어휘: [3, 4, 5, 7], 대화문: [2, 6], 문법: [17, 18, 19], 본문: [8, 9, 10, 11, 12, 13, 14, 15, 16, 20] }, make(E) {
const { shuf, mc, ox, ty, or, first, wr, vList, memo, pairs, quiz, talk, read, blank, gram, pick, fix } = E;
const W = [
['대화문 어휘',2,`look worried|걱정스러워 보이다|look + 형용사
scratch|긁다, 할퀴다|scratch oneself 자기 몸을 긁다
serious|심각한, 진지한|seriously 심각하게
take A to the vet|A를 수의사에게 데려가다|vet = veterinarian 수의사
as soon as possible|가능한 한 빨리|줄여서 ASAP
practice|연습하다, 연습|practice + 동명사(-ing)
tryout|입단 시험, 선발 시험|have a tryout 선발 시험을 보다
nervous|긴장한, 불안한|↔ relaxed 느긋한
do well on|(시험 등을) 잘 보다|do well on the test
lose|잃어버리다|lose – lost – lost
locker|개인 사물함|check one’s locker 사물함을 확인하다
lost and found|분실물 보관소|go to the lost and found
floor|층, 바닥|on the second floor 2층에
next to|~ 옆에|= by, beside
get some rest|휴식을 취하다|rest 휴식
recover|회복하다, 되찾다|recover your energy 기운을 되찾다
take care of|~을 돌보다|= look after
have a cold|감기에 걸리다|have a headache 머리가 아프다
take a deep breath|심호흡하다|breath 숨 / breathe 숨 쉬다
calm|차분한, 침착한|calm down 진정하다`],
['본문 어휘 ①',3,`advice|충고, 조언|셀 수 없는 명사 / advise 조언하다 (동사)
allow|허락하다|allow A to B A가 B하도록 허락하다
choose|선택하다, 고르다|choose – chose – chosen
decide on|~을 결정하다|decision 결정
create|창작하다, 만들다|creator 창작자
curly|곱슬곱슬한|curly hair 곱슬머리
bark|(개가) 짖다|bark at ~을 보고 짖다
feed|먹이를 주다|feed – fed – fed
follow|따르다, 따라가다|follow one’s dream 꿈을 따르다
imagine|상상하다|imagination 상상력
moment|순간|at that moment 그 순간에
memory|기억, 추억|복수형 memories
responsible|책임이 있는|be responsible for ~에 책임이 있다
responsibility|책임, 책임감|responsible의 명사형
run into|~와 우연히 마주치다|= bump into
open up|마음을 터놓다|open up to ~에게 마음을 열다
clean up after|~의 뒤처리를 하다|clean up after a dog
on one’s own|혼자 힘으로|= by oneself`],
['본문 어휘 ②',4,`worry|걱정, 걱정하다|복수형 worries
stand|서 있다|stand – stood – stood
next to|~ 옆에|= by
helper|도와주는 사람|help 돕다 + -er
answer|답, 답하다|write an answer 답장을 쓰다
sleep|잠, 자다|sleep – slept – slept
until late at night|밤늦게까지|until ~까지
make A laugh|A를 웃게 하다|make + 목적어 + 동사원형
wake up|잠에서 깨다|wake – woke – woken
be late for|~에 늦다|be late for school 학교에 늦다
leave|두다, 남겨 두다|leave – left – left / ‘떠나다’라는 뜻도 있다
living room|거실|bedroom 침실
in bed|침대에서, 잠자리에서|the를 쓰지 않는다
make friends|친구를 사귀다|friends는 복수형으로 쓴다
get nervous|긴장하게 되다|get + 형용사 ~하게 되다
funny|재미있는, 웃긴|fun 즐거운, 재미
special|특별한|something special (형용사가 뒤에)
carefully|주의 깊게|careful 조심스러운 + -ly
thank-you letter|감사 편지|letter 편지, 글자`]
].map(([t,p,s])=>({t,p,w:s.split('\n').map(l=>{const [en,ko,n]=l.split('|');return {en,ko,n};})}));
const ALL = W.flatMap(g=>g.w).filter((w,i,a)=>a.findIndex(x=>x.en===w.en)===i);

const D = [
{t:'말하기 시험 전날',f:'조언 구하기 · 잘되기를 바라기',l:[
['Mina','Juno, you look worried. Is something wrong?','준오야, 너 걱정스러워 보여. 무슨 일 있어?'],
['Juno','I have a speaking test tomorrow, and I’m so nervous. What should I do?','내일 말하기 시험이 있는데 너무 긴장돼. 어떻게 해야 할까?'],
['Mina','You should take a deep breath before the test. It will help you stay calm.','시험 전에 심호흡을 해 봐. 차분해지는 데 도움이 될 거야.'],
['Juno','Okay, I’ll try that. Thanks for your advice.','알겠어, 그렇게 해 볼게. 조언 고마워.'],
['Mina','No problem. I hope you do well on the test.','별말을. 시험 잘 보기를 바라.']]},
{t:'감기에 걸린 날',f:'조언하기 · 회복을 빌기',l:[
['Sora','Hi, Minho. You don’t look well. Are you okay?','안녕, 민호야. 몸이 안 좋아 보여. 괜찮니?'],
['Minho','I have a cold and a headache. What should I do?','감기에 걸렸고 머리도 아파. 어떻게 해야 할까?'],
['Sora','You should go home early and get some rest.','집에 일찍 가서 쉬는 게 좋겠어.'],
['Minho','But I have soccer practice after school.','그런데 방과 후에 축구 연습이 있어.'],
['Sora','Your health comes first. Why don’t you talk to your coach?','건강이 먼저야. 코치님께 말씀드려 보는 게 어때?'],
['Minho','You’re right. I’ll do it as soon as possible.','네 말이 맞아. 가능한 한 빨리 그렇게 할게.'],
['Sora','Good. I hope you recover soon.','좋아. 빨리 회복하기를 바라.']]}];

const S = [
['Our school has a worry box which stands next to the library.','우리 학교에는 도서관 옆에 서 있는 고민 상자가 있다.','which가 앞의 a worry box를 꾸민다. 선행사가 단수 → stands',1],
['Students who have worries write letters and put them in the box.','고민이 있는 학생들은 편지를 써서 상자에 넣는다.','사람 → who/that. 선행사가 복수 → have. 문장의 동사는 write와 put',1],
['Then student helpers read the letters and write answers.','그러면 학생 도우미들이 편지를 읽고 답을 쓴다.','read and write: and로 연결된 두 동사'],
['Last week, Yuna wrote a letter about her sleep.','지난주에 유나는 자신의 잠에 대한 편지를 썼다.','wrote: write의 과거형 (Last week)'],
['“I always watch videos that make me laugh until late at night.','“저는 밤늦게까지 저를 웃게 만드는 영상을 늘 봐요.','that이 앞의 videos를 꾸민다. 복수 → make / make + 목적어 + 동사원형',1],
['In the morning, I can’t wake up, and I’m often late for school.”','아침에는 일어나지 못해서 학교에 자주 늦어요.”','be late for ~에 늦다'],
['A helper who had the same problem answered her.','같은 문제를 겪었던 도우미가 그녀에게 답했다.','who had the same problem이 A helper를 꾸민다. 문장의 동사는 answered',1],
['“Leave your phone in the living room and read something easy in bed.”','“휴대 전화는 거실에 두고 침대에서 쉬운 것을 읽어 보세요.”','something + 형용사 / 명령문이므로 Leave, read는 동사원형',2],
['The next letter came from Doyun, a boy who moved here last month.','다음 편지는 지난달에 이곳으로 이사 온 소년 도윤에게서 왔다.','Doyun = a boy who ~ (동격) / come from ~에게서 오다',1],
['“I want to make friends, but I get nervous when I talk to new people.','“친구를 사귀고 싶지만 새로운 사람과 이야기할 때 긴장돼요.','want to + 동사원형 / get + 형용사 ~해지다'],
['Should I say something funny?”','재미있는 말을 해야 할까요?”','something funny 재미있는 것',2],
['“You don’t have to say anything special,” the helper wrote.','“특별한 말을 할 필요는 없어요.”라고 도우미가 썼다.','don’t have to ~할 필요가 없다 / 부정문에서는 주로 anything',2],
['“Just ask a question which starts with ‘What do you like?’','“그냥 ‘무엇을 좋아하니?’로 시작하는 질문을 해 보세요.','which가 a question을 꾸민다. 단수 → starts',1],
['Most people like friends who listen carefully.”','대부분의 사람은 주의 깊게 들어 주는 친구를 좋아해요.”','carefully: 동사 listen을 꾸미는 부사',1],
['A week later, two thank-you letters were in the box.','일주일 뒤 상자에는 감사 편지 두 통이 있었다.','주어 two thank-you letters가 복수 → were']];

const Qs = {
 write:()=>[['회복하다, 되찾다','recover'],['입단 시험, 선발 시험','tryout'],['차분한, 침착한','calm'],['걱정스러워 보이다','look worried'],['심각한, 진지한','serious'],['~을 돌보다','take care of'],['가능한 한 빨리','as soon as possible'],['분실물 보관소','lost and found'],['휴식을 취하다','get some rest'],['충고, 조언','advice'],['주의 깊게','carefully'],['먹이를 주다','feed'],['따르다, 따라가다','follow'],['잠에서 깨다','wake up'],['(개가) 짖다','bark'],['마음을 터놓다','open up'],['도와주는 사람','helper'],['~와 우연히 마주치다','run into'],['책임, 책임감','responsibility'],['친구를 사귀다','make friends'],['허락하다','allow']].map(x=>wr(...x)),
 fill:()=>{const g=(L,box)=>L.map(([q,a])=>mc(q,a,shuf(box.filter(b=>b!==a&&!(a==='imagine'&&b==='choose'))).slice(0,3),'','빈칸에 알맞은 낱말은?'));
  return g([['Cats sometimes ____ the sofa.','scratch'],['I put my books in my ____ at school.','locker'],['She was ____ before her first speech.','nervous'],['My classroom is on the third ____.','floor'],['Don’t ____ your ticket. You need it to get in.','lose']],['scratch','locker','nervous','floor','lose'])
  .concat(g([['You can ____ between pizza and pasta.','choose'],['He is ____ for cleaning the classroom today.','responsible'],['I have a happy ____ of my first trip.','memory'],['The story was so ____ that we all laughed.','funny'],['Let’s watch TV in the ____.','living room'],['Can you ____ life without phones?','imagine']],['choose','responsible','memory','funny','living room','imagine']),
  g([['to give food to a person or an animal','feed'],['to pick one thing from many','choose'],['to make a picture in your mind','imagine'],['a very short period of time','moment'],['to stop sleeping','wake up'],['a feeling of fear about what might happen','worry'],['in a way that shows great attention','carefully'],['different from what is usual','special']],['feed','choose','imagine','moment','wake up','worry','carefully','special']).map(q=>({...q,sub:'영어 풀이에 맞는 낱말은?'})));},
 vtest:()=>{const L=shuf(ALL).slice(0,20);return L.map((w,i)=>i%2?wr(w.ko,w.en):mc(w.en,w.ko,shuf(ALL.filter(x=>x.ko!==w.ko)).slice(0,3).map(x=>x.ko),w.n,'알맞은 뜻은?'));},
 dexp:()=>[
  mc('무엇을 해야 할지 조언을 구할 때','What should I do?',['What did you do?','What do you do?','What are you doing?'],'should는 ‘~해야 할까’ 하고 의견을 물을 때 써요.','알맞은 말은?'),
  mc('상대에게 쉬라고 조언할 때','You should get some rest.',['You got some rest.','Did you get some rest?','You can’t get any rest.'],'You should + 동사원형 ~하는 게 좋겠어.','알맞은 말은?'),
  mc('부드럽게 권할 때: 코치님께 말씀드려 보는 게 어때?','Why don’t you talk to your coach?',['Why did you talk to your coach?','Why didn’t you talk to your coach?','Why do you talk to your coach?'],'Why don’t you ~?는 이유를 묻는 말이 아니라 ‘~하는 게 어때?’라는 제안이에요.','알맞은 말은?'),
  mc('상대가 시험을 잘 보기를 바랄 때','I hope you do well on the test.',['I think you did well on the test.','I know you do well on the test.','Did you do well on the test?'],'I hope + 주어 + 동사 ~하기를 바라.','알맞은 말은?')],
 dfill:()=>[
  ty('Juno, you look ____. Is something wrong?','worried','look + 형용사','준오야, 너 걱정스러워 보여. 무슨 일 있어?','w _'),
  ty('What ____ I do?',['should','shall'],'조언을 구하는 말','어떻게 해야 할까?','s _'),
  ty('You should take a deep ____ before the test.','breath','breath 숨 / breathe 숨 쉬다','시험 전에 심호흡을 해 봐.','b _'),
  ty('I ____ you do well on the test.','hope','I hope + 주어 + 동사','시험 잘 보기를 바라.','h _'),
  ty('You should go home early and get some ____.','rest','get some rest 휴식을 취하다','집에 일찍 가서 쉬는 게 좋겠어.','r _'),
  ty('Why ____ you talk to your coach?',['don’t','do not'],'Why don’t you ~? ~하는 게 어때?','코치님께 말씀드려 보는 게 어때?','d _'),
  ty('I’ll do it as soon as ____.','possible','as soon as possible 가능한 한 빨리','가능한 한 빨리 그렇게 할게.','p _'),
  ty('I hope you ____ soon.','recover','recover 회복하다','빨리 회복하기를 바라.','r _')],
 dorder:()=>D.map(d=>({k:'or',col:1,q:d.t,sub:'대화가 자연스럽게 이어지도록 순서대로 눌러요',a:d.l.map(x=>x[0]+': '+x[1]).join('\n'),t:d.l.map(x=>x[0]+': '+x[1]),n:''})),
 dtest:()=>[
  mc('A: You look worried. Is something wrong?\nB: ____','I have a big test tomorrow.',['I hope you do well.','You should take a rest.','No problem.'],'걱정하는 까닭을 말해야 해요.','알맞은 대답은?'),
  mc('A: I lost my umbrella. What should I do?\nB: ____','You should go to the lost and found.',['I hope you like it.','You should lose it again.','It’s sunny today.'],'잃어버린 물건은 분실물 보관소에서 찾아요.','알맞은 대답은?'),
  mc('A: ____\nB: You should take a deep breath.','I’m so nervous. What should I do?',['I hope you recover soon.','Where is your locker?','Thanks for your advice.'],'조언을 구하는 말이 앞에 와야 해요.','알맞은 말은?'),
  mc('A: I have a tryout this Friday.\nB: ____','Good luck! I hope you do well.',['I hope you recover soon.','You should go to the vet.','Did you find it?'],'시험을 앞둔 사람에게는 행운을 빌어요.','알맞은 대답은?'),
  mc('준오가 긴장한 까닭은?','내일 말하기 시험이 있어서',['감기에 걸려서','축구 연습이 있어서','친구와 다투어서'],'I have a speaking test tomorrow, and I’m so nervous.','대화 「말하기 시험 전날」'),
  mc('미나가 준오에게 한 조언은?','시험 전에 심호흡하기',['일찍 잠자기','선생님께 말하기','친구와 연습하기'],'You should take a deep breath before the test.','대화 「말하기 시험 전날」'),
  mc('민호의 방과 후 일정은?','축구 연습',['말하기 시험','병원 진료','동아리 회의'],'But I have soccer practice after school.','대화 「감기에 걸린 날」'),
  mc('민호가 가능한 한 빨리 하려는 일은?','코치님께 말씀드리기',['약국에 가기','축구 연습하기','소라에게 전화하기'],'Why don’t you talk to your coach? – I’ll do it as soon as possible.','대화 「감기에 걸린 날」'),
  mc('두 대화에 모두 나오는 말은?','What should I do?',['Thanks for your advice.','Are you okay?','No problem.'],'두 사람 모두 조언을 구하고 있어요.','두 대화를 떠올려 보세요'),
  mc('밑줄에 알맞은 말은? I hope you ____ soon.','recover',['recovering','to recover','recovery'],'I hope 뒤에는 주어 + 동사가 와요.','어법에 맞는 것은?')],
 flow:()=>[
  mc('고민 상자는 어디에 있나요?','도서관 옆',['교무실 앞','체육관 안','급식실 옆'],'next to the library','글의 흐름 ①'),
  mc('유나는 밤늦게까지 무엇을 하나요?','영상을 본다',['편지를 쓴다','책을 읽는다','숙제를 한다'],'I always watch videos ~ until late at night.','글의 흐름 ②'),
  mc('도윤은 새로운 사람과 이야기할 때 어떤가요?','긴장한다',['즐겁다','졸리다','화가 난다'],'I get nervous when I talk to new people.','글의 흐름 ③'),
  mc('유나에게 한 조언은?','Leave your phone in the living room.',['Just ask a question.','Say something special.','Write a thank-you letter.'],'','고민과 조언'),
  mc('도윤에게 한 조언은?','Just ask a question.',['Leave your phone in the living room.','Read something easy in bed.','Wake up early.'],'','고민과 조언'),
  ty('Student ____ read letters and write answers.','helpers','','한 문단으로 요약하기','h _'),
  ty('Yuna watches ____ until late at night.','videos','','한 문단으로 요약하기','v _'),
  ty('Doyun gets ____ when he talks to new people.','nervous','','한 문단으로 요약하기','n _'),
  ty('The helpers give ____ to them.',['advice','answers'],'answers도 정답이에요.','한 문단으로 요약하기','a _')],
 chunk:()=>[['Students who have worries / write letters / and put them in the box.','고민이 있는 학생들은/편지를 쓴다/그리고 그것을 상자에 넣는다'],['“I always watch videos / that make me laugh / until late at night.','저는 늘 영상을 봐요/저를 웃게 만드는/밤늦게까지'],['“Leave your phone / in the living room / and read something easy / in bed.”','휴대 전화를 두세요/거실에/그리고 쉬운 것을 읽으세요/침대에서'],['Should I say / something funny?”','제가 말해야 할까요/재미있는 것을?'],['Just ask a question / which starts with / ‘What do you like?’','그냥 질문을 하세요/~로 시작하는/무엇을 좋아하니?'],['Most people like friends / who listen carefully.','대부분의 사람은 친구를 좋아해요/주의 깊게 들어 주는']].map(([q,a])=>({k:'or',q,a:a.split('/').join(' '),t:a.split('/'),n:a.split('/').join(' / '),sub:'영어 순서대로 우리말을 눌러요'})),
 check:()=>[ox('선생님들이 편지에 답을 쓴다.','✕','student helpers read the letters and write answers'),ox('고민 상자는 도서관 옆에 있다.','○','next to the library'),ox('유나에게 답한 도우미도 같은 문제를 겪었다.','○','A helper who had the same problem'),ox('유나는 아침에 일찍 일어난다.','✕','I can’t wake up'),ox('도윤은 지난달에 이사 왔다.','○','who moved here last month'),ox('도윤은 새로운 사람과 이야기할 때 편안하다.','✕','I get nervous'),ox('도우미는 특별한 말을 꼭 하라고 했다.','✕','You don’t have to say anything special'),ox('일주일 뒤 감사 편지가 두 통 있었다.','○','two thank-you letters'),
  mc('Students who have worries write letters and put them in the box. 에서 them은?','letters',['students','worries','helpers'],'편지들','가리키는 말 찾기'),
  mc('“I always watch videos that make me laugh ~ 에서 me는?','Yuna',['Doyun','a helper','a student helper’s friend'],'편지를 쓴 사람','가리키는 말 찾기'),
  mc('A helper who had the same problem answered her. 에서 her는?','Yuna',['a helper','a teacher','Doyun’s sister'],'','가리키는 말 찾기'),
  mc('The next letter came from Doyun, a boy who ~ 에서 a boy는?','Doyun',['a helper','Yuna','a new student helper'],'같은 사람을 가리키는 말','가리키는 말 찾기'),
  mc('“You don’t have to say anything special,” 에서 You는?','Doyun',['Yuna','the helper','most people'],'편지를 쓴 사람','가리키는 말 찾기')],
 pwrite:()=>[
  ty('What did Yuna write about last week?',['She wrote about her sleep.','Yuna wrote about her sleep.','She wrote a letter about her sleep.','Yuna wrote a letter about her sleep.','Last week, she wrote a letter about her sleep.','Last week, Yuna wrote a letter about her sleep.','She wrote about her sleep last week.','Yuna wrote about her sleep last week.'],'','질문에 완전한 영어 문장으로 답하세요'),
  or('나는 재미있는 것을 보고 싶다.','I want to watch something funny.',['I','want','to','watch','something','funny'],'something + 형용사'),
  ty('How does Doyun feel when he talks to new people?',['He feels nervous.','He gets nervous.','Doyun feels nervous.','Doyun gets nervous.','He is nervous.','Doyun is nervous.','He feels nervous when he talks to new people.','He gets nervous when he talks to new people.','Doyun feels nervous when he talks to new people.','Doyun gets nervous when he talks to new people.'],'He gets nervous.도 정답이에요.','질문에 완전한 영어 문장으로 답하세요'),
  ty('너는 일찍 올 필요가 없다. (have to, come, early)','You don’t have to come early.','mustn’t는 ‘~하면 안 된다’라서 뜻이 달라요.','우리말에 맞게 쓰세요')],
 key:()=>{const L=[[0,'which','that'],[1,'who','that'],[6,'who','that'],[8,'who','that'],[13,'who','that']].map(([i,a,b])=>ty(S[i][0].replace(' '+a+' ',' ____ '),[a,b],S[i][2],S[i][1]));
  return L.concat([[7,'something easy'],[10,'something funny'],[11,'anything special']].map(([i,a])=>ty(S[i][0].replace(a,'____ ____'),a,'-thing으로 끝나는 말은 형용사가 뒤에서 꾸며요.',S[i][1],a.split(' ').map(x=>x[0]+' _').join('  '))));},
 gwrite:()=>[
  ty('I have a friend. She likes music. (who)',['I have a friend who likes music.'],'She를 빼고 who를 써요. who가 단수를 받으므로 likes예요.','관계대명사로 두 문장을 연결하세요'),
  ty('I read a book. It has many pictures. (which)',['I read a book which has many pictures.'],'It을 빼고 which를 써요.','관계대명사로 두 문장을 연결하세요'),
  ty('나는 노래를 잘하는 친구가 있다. (a friend, who, sing, well)',['I have a friend who sings well.','I have a friend who can sing well.'],'선행사가 단수라서 sings예요.','우리말에 맞게 쓰세요'),
  ty('나는 따뜻한 것을 마시고 싶다. (something, warm)','I want to drink something warm.','warm something은 틀린 말이에요.','우리말에 맞게 쓰세요')]
};
const CORE='look worried,serious,practice,nervous,lose,next to,get some rest,have a cold,take a deep breath,calm,advice,allow,choose,create,feed,imagine,memory,responsible,run into,on one’s own,worry,helper,sleep,wake up,be late for,leave,make friends,funny,special,carefully'.split(',');
const core=()=>ALL.filter(w=>CORE.includes(w.en));
const groups=()=>{if(E.lv()!=='lo')return W;const used=new Set();return W.map(g=>({...g,w:g.w.filter(w=>CORE.includes(w.en)&&!used.has(w.en)&&used.add(w.en))}));};
const say3=(w)=>({...mc(w.en,w.ko,shuf(core().filter(x=>x.ko!==w.ko)).slice(0,2).map(x=>x.ko),w.n,'알맞은 뜻은?'),en:w.en});
const len=e=>e.replace(/[A-Za-z]/g,'_ ').trim();
const wl=w=>ty(w.ko,w.en,w.n,'영어로 써요','글자 수  '+len(w.en));
const dl=()=>D.flatMap(d=>d.l);
const mean=(L,pool,i,k)=>{const x=L;return {...mc(x[0],x[1],shuf(pool.filter(p=>p[1]!==x[1])).slice(0,2).map(p=>p[1]),'',k),en:x[0]};};
const noh=q=>({...q,h:''});
Object.assign(Qs,{
 lmean:()=>shuf(core()).map((w,i)=>i<15?say3(w):mc(w.ko,w.en,shuf(core().filter(x=>x.ko!==w.ko)).slice(0,2).map(x=>x.en),w.n,'알맞은 영어는?')),
 ltest:()=>shuf(core()).slice(0,15).map(say3),
 ldmean:()=>{const P2=dl().map(x=>[x[1],x[2]]);return [0,1,2,4,6,7,9,11].map(i=>mean(P2[i],P2,i,'무슨 뜻일까요?'));},
 ldcheck:()=>[
  mc('“I have a speaking test tomorrow.”\n준오에게 내일 무슨 일이 있나요?','말하기 시험',['축구 시합','생일 파티'],'speaking test 말하기 시험','대화 「말하기 시험 전날」'),
  mc('“You should take a deep breath.”\n미나는 무엇을 하라고 했나요?','심호흡하기',['일찍 자기','물 마시기'],'take a deep breath 심호흡하다','대화 「말하기 시험 전날」'),
  mc('“I hope you do well on the test.”\n미나는 무엇을 바라나요?','준오가 시험을 잘 보기',['준오가 빨리 낫기','준오가 집에 가기'],'do well on ~을 잘 보다','대화 「말하기 시험 전날」'),
  mc('“I have a cold and a headache.”\n민호는 어떤 상태인가요?','감기에 걸리고 머리가 아프다',['배가 고프고 졸리다','다리를 다쳤다'],'have a cold 감기에 걸리다','대화 「감기에 걸린 날」'),
  mc('“You should go home early and get some rest.”\n소라는 무엇을 하라고 했나요?','집에 일찍 가서 쉬기',['축구 연습하기','숙제하기'],'get some rest 휴식을 취하다','대화 「감기에 걸린 날」'),
  mc('“Why don’t you talk to your coach?”\n누구에게 말해 보라고 했나요?','코치님',['부모님','친구'],'Why don’t you ~? ~하는 게 어때?','대화 「감기에 걸린 날」')],
 ldtest:()=>{const P2=dl().map(x=>[x[1],x[2]]);return [3,5,8,10].map(i=>mean(P2[i],P2,i,'무슨 뜻일까요?')).concat([
  mc('시험 때문에 긴장한 사람은?','준오',['소라','민호'],'I have a speaking test tomorrow, and I’m so nervous.','누구일까요?'),
  mc('감기에 걸린 사람은?','민호',['미나','준오'],'I have a cold and a headache.','누구일까요?'),
  mc('민호는 방과 후에 무엇이 있나요?','축구 연습',['말하기 시험','피아노 수업'],'I have soccer practice after school.','내용 알기'),
  mc('두 친구가 똑같이 물어본 말은?\n“What should I do?”','어떻게 해야 할까?',['무엇을 하고 있니?','어디로 가야 하니?'],'조언을 구하는 말이에요.','내용 알기')]);},
 lflow:()=>[
  mc('고민 상자는 어디에 있나요?','도서관 옆',['교무실 앞','체육관 안'],'next to the library','글의 흐름'),
  mc('유나의 고민은 무엇인가요?','밤늦게까지 영상을 보고 학교에 늦는다',['친구를 사귀기 어렵다','숙제가 너무 많다'],'I’m often late for school.','글의 흐름'),
  mc('도우미는 유나에게 뭐라고 했나요?','휴대 전화를 거실에 두세요',['친구에게 전화하세요','운동을 하세요'],'Leave your phone in the living room.','글의 흐름'),
  mc('도윤의 고민은 무엇인가요?','새로운 사람과 이야기할 때 긴장한다',['밤에 잠이 오지 않는다','휴대 전화를 잃어버렸다'],'I get nervous when I talk to new people.','글의 흐름'),
  mc('도우미는 도윤에게 뭐라고 했나요?','그냥 질문을 해 보세요',['특별한 말을 꼭 하세요','편지를 많이 쓰세요'],'Just ask a question.','글의 흐름')],
 lsent:()=>{const P2=S.map(s=>[s[0],s[1]].map(x=>x.replace(/[“”]/g,'')));return [0,1,3,5,6,9,13,14].map(i=>mean(P2[i],P2,i,'무슨 뜻일까요?'));},
 lcheck:()=>Qs.check().slice(0,8),
 lwho:()=>[['a friend ____ likes music','who','음악을 좋아하는 친구','friend는 사람이에요.'],['a box ____ is very big','which','아주 큰 상자','box는 사물이에요.'],['students ____ have worries','who','고민이 있는 학생들','students는 사람이에요.'],['a book ____ has many pictures','which','그림이 많은 책','book은 사물이에요.'],['a boy ____ moved here last month','who','지난달에 이곳으로 이사 온 소년','boy는 사람이에요.'],['a dog ____ runs fast','which','빨리 달리는 개','동물에는 which를 써요.'],['a helper ____ answered her','who','그녀에게 답한 도우미','helper는 사람이에요.'],['a question ____ starts with “What”','which','What으로 시작하는 질문','question은 사물이에요.']].map(([q,a,k,n])=>({...mc(q,a,[],n,k),c:['who','which']})),
 lorder:()=>[['쉬운 것',['something','easy'],'something이 먼저, 꾸미는 말은 뒤에 와요.'],['재미있는 것',['something','funny'],'something이 먼저 와요.'],['음악을 좋아하는 친구',['a friend','who','likes music'],'사람 + who + 하는 일'],['그림이 많은 책',['a book','which','has many pictures'],'사물 + which + 설명'],['나는 재미있는 것을 보고 싶다.',['I want to watch','something','funny'],'something funny 재미있는 것'],['나는 노래를 잘하는 친구가 있다.',['I have','a friend','who','sings well'],'a friend를 who sings well이 꾸며요.']].map(([q,t,n])=>or(q,t.join(' '),t,n)),
 lright:()=>[
  mc('침대에서 쉬운 것을 읽어 보세요.\nRead ____ in bed.','something easy',['easy something'],'something 뒤에 꾸미는 말이 와요.','알맞은 말은?'),
  mc('특별한 말을 할 필요는 없어요.\nYou don’t have to say ____.','anything special',['special anything'],'anything도 꾸미는 말이 뒤에 와요.','알맞은 말은?'),
  mc('도서관 옆에 서 있는 고민 상자\na worry box ____ stands next to the library','which',['who'],'box는 사물이에요.','알맞은 말은?'),
  mc('같은 문제를 겪었던 도우미\na helper ____ had the same problem','who',['which'],'helper는 사람이에요.','알맞은 말은?'),
  mc('고민이 있는 학생들\nstudents who ____ worries','have',['has'],'students는 여러 명이라 have예요.','알맞은 말은?'),
  mc('노래를 잘하는 친구 (한 명)\na friend who ____ well','sings',['sing'],'a friend는 한 명이라 sings예요.','알맞은 말은?')],
 hform:()=>[['imagine 상상하다 → 상상력 (명사)','imagination'],['decide 결정하다 → 결정 (명사)','decision'],['responsible 책임 있는 → 책임 (명사)','responsibility'],['careful 조심스러운 → 주의 깊게 (부사)','carefully'],['create 창작하다 → 창작자 (사람)','creator'],['help 돕다 → 도움이 되는 (형용사)','helpful']].map(([q,a])=>ty(q,a,'','형태를 바꿔 써요')),
 hword:()=>shuf(ALL).slice(0,40).map(wl),
 htest:()=>shuf(ALL).slice(0,30).map(wl),
 hfill:()=>Qs.fill().map((q,i)=>{const w=ALL.find(x=>x.en===q.a);return i<11?ty(q.q,q.a,w.n,'우리말 뜻: '+w.ko):ty(q.q,q.a,w.ko,'영어 풀이에 맞는 낱말을 써요','글자 수  '+len(q.a));}),
 hdfill:()=>Qs.dfill().map(noh),
 hdwrite:()=>[['너 걱정스러워 보여. (look)','You look worried.'],['나는 어떻게 해야 할까? (what, should)','What should I do?'],['너는 시험 전에 심호흡을 하는 게 좋겠어. (should, before the test)','You should take a deep breath before the test.'],['코치님께 말씀드려 보는 게 어때? (why, talk to your coach)','Why don’t you talk to your coach?'],['나는 네가 빨리 회복하기를 바라. (hope, soon)',['I hope you recover soon.','I hope that you recover soon.']],['나는 네가 시험을 잘 보기를 바라. (hope, do well)',['I hope you do well on the test.','I hope that you do well on the test.']]].map(([q,a])=>ty(q,a,'','괄호 안의 말을 써서 문장을 완성해요')),
 hpwrite:()=>Qs.pwrite().concat([
  ty('When did Doyun move here?',['He moved here last month.','Doyun moved here last month.'],'a boy who moved here last month','질문에 완전한 영어 문장으로 답하세요'),
  ty('Where is the worry box?',['It is next to the library.','It’s next to the library.','It stands next to the library.','The worry box is next to the library.','The worry box stands next to the library.'],'a worry box which stands next to the library','질문에 완전한 영어 문장으로 답하세요'),
  ty('고민이 있는 학생들은 편지를 쓴다. (students, who, worries)',['Students who have worries write letters.'],'선행사가 복수라서 have예요.','우리말에 맞게 쓰세요'),
  ty('대부분의 사람은 주의 깊게 들어 주는 친구를 좋아한다. (most, friends, who, carefully)',['Most people like friends who listen carefully.','Most people like friends who carefully listen.'],'동사 listen을 꾸미는 부사 carefully를 써요.','우리말에 맞게 쓰세요')]),
 hkey:()=>Qs.key().map(noh),
 hgram:()=>[
  mc('어법상 틀린 문장은?','The girl who are singing is my sister.',['I know a boy who plays chess.','Look at the cat which is on the roof.','I didn’t find anything new.'],'선행사 The girl이 단수라서 who is singing이에요.','심화'),
  mc('who의 쓰임이 나머지와 다른 것은?','Do you know who broke the window?',['He thanked the man who fixed his bike.','People who exercise sleep well.','She has a cousin who lives in Busan.'],'앞에 꾸밈을 받는 말이 없고 ‘누가’라는 뜻의 의문사예요.','심화'),
  mc('나는 차가운 마실 것이 필요하다.','I need something cold to drink.',['I need cold something to drink.','I need something to drink cold.','I need to drink something coldly.'],'something + 형용사 + to부정사 순서예요.','바르게 옮긴 것은?'),
  mc('The boy who ____ the letters every week ____ kind.','writes – is',['write – is','writes – are','write – are'],'선행사 The boy가 단수라서 writes, 문장의 주어도 The boy라서 is예요.','빈칸에 차례로 알맞은 것은?'),
  mc('밑줄 친 말을 that으로 바꿀 수 없는 것은?','[Who] is your best friend?',['I like people [who] smile a lot.','This is a robot [which] cooks.','She is the girl [who] helped me.'],'의문사 Who는 that으로 바꿀 수 없어요.','대괄호 [ ]가 밑줄 친 말이에요'),
  mc('Nothing ____ happened yesterday.','special',['specially','specialty','to special'],'-thing으로 끝나는 말은 형용사가 뒤에서 꾸며요.','빈칸에 알맞은 것은?')],
 hgwrite:()=>Qs.gwrite().concat([
  ty('We helped the woman. She lost her bag. (who)','We helped the woman who lost her bag.','She를 빼고 who를 써요.','관계대명사로 두 문장을 연결하세요'),
  ty('This is a shop. It sells old books. (which)','This is a shop which sells old books.','It을 빼고 which를 써요. 선행사가 단수라서 sells예요.','관계대명사로 두 문장을 연결하세요'),
  ty('나는 나를 웃게 만드는 친구가 있다. (have, a friend, who, make, laugh)','I have a friend who makes me laugh.','선행사가 단수라서 makes, make + 목적어 + 동사원형이라서 laugh예요.','우리말에 맞게 쓰세요'),
  ty('너는 새로운 것을 배우고 싶니? (want, learn, something)','Do you want to learn something new?','want to + 동사원형, something + 형용사','우리말에 맞게 쓰세요')])
});
const PICK=`# 고민 상자와 유나의 편지
Our school has a worry box [which*/who] stands next to the library. Students who [have*/has] worries write letters and put them in the box. Then student helpers read the letters and write answers. Last week, Yuna [writes/wrote*] a letter about her sleep. “I always watch videos that make me [laugh*/to laugh] until late at night. In the morning, I can’t wake up, and I’m often late [from/for*] school.” A helper [who*/which] had the same problem answered her. “Leave your phone in the living room and read [easy something/something easy*] in bed.”
# 도윤의 편지
The next letter came from Doyun, a boy who [moves/moved*] here last month. “I want to make friends, but I get [nervous*/nervously] when I talk to new people. Should I [say*/to say] something funny?” “You don’t have to [saying/say*] anything special,” the helper wrote. “Just ask a question which [starts*/start] with ‘What do you like?’ Most people like friends who listen [careful/carefully*].” A week later, two thank-you letters [were*/was] in the box.`;
const BLANK=`# 고민 상자와 유나의 편지
Our school has a worry box which stands next to the [library]. Students who have worries write [letters] and put them in the box. Then student [helpers] read the letters and write [answers]. Last week, Yuna wrote a letter about her [sleep]. “I always watch [videos] that make me laugh until late at night. In the morning, I can’t wake up, and I’m often [late] for school.” A helper who had the [same] problem answered her. “Leave your [phone] in the living room and read something easy in bed.”
# 도윤의 편지
The [next] letter came from Doyun, a boy who moved here last [month]. “I want to make [friends], but I get nervous when I talk to new [people]. Should I say something funny?” “You don’t have to say anything [special],” the helper wrote. “Just ask a [question] which starts with ‘What do you like?’ Most people like friends who [listen] carefully.” A week [later], two thank-you letters were in the box.`;
const HBLANK=['worry box [which] stands|worry box which stands','Students who [have] worries|Students who have worries','Yuna [wrote] a letter|Yuna wrote a letter','that [make] me laugh|that make me laugh','can’t [wake] up|can’t wake up','[Leave] your|Leave your','read something [easy]|read something easy','a boy who [moved] here|a boy who moved here','get [nervous] when|get nervous when','[question] which [starts] with|[question] which starts with','friends who [listen] [carefully]|friends who [listen] carefully'].reduce((t,x)=>{const [a,b]=x.split('|');return t.replace(b,a);},BLANK);
const FIX=`# 지문 1 · 어법상 틀린 곳 네 군데
Our school has a worry box which [stand=stands=선행사 a worry box가 단수] next to the library. Students [which=who/that=사람을 꾸민다] have worries write letters and put them in the box. Then student helpers read the letters and write answers. Last week, Yuna wrote a letter about her sleep. “I always watch videos that [makes=make=선행사 videos가 복수] me laugh until late at night. In the morning, I can’t wake up, and I’m often late for school.” A helper who had the same problem [answering=answered=문장의 동사가 필요하다] her. “Leave your phone in the living room and read something easy in bed.”
# 지문 2 · 어법상 틀린 곳 세 군데와 내용이 맞지 않는 낱말 세 개
The next letter came from Doyun, a boy [which=who/that=사람을 꾸민다] moved here last [year=month=지난달에 이사 왔다]. “I want [making=to make=want + to부정사] friends, but I get nervous when I talk to [old=new=새로운 사람]  people. Should I say something funny?” “You don’t have to say anything special,” the helper wrote. “Just ask a question which starts with ‘What do you like?’ Most people [likes=like=Most people은 복수] friends who listen carefully.” A week later, two [worry=thank-you=감사 편지] letters were in the box.`;

/* ===== 단계 ===== */
const MID=[
{t:'어휘',i:'①',d:'워크북 2~7쪽 · 57개',s:[
 ['단어 보기','발음을 듣고 뜻을 가려 봐요','2~4쪽',()=>vList()],
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~4쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','5쪽',()=>pairs(SYN)],
 ['뜻 보고 쓰기','첫 글자를 보고 영어로 써요 · 21문제','6~7쪽',()=>quiz('write')],
 ['문장·영어 풀이','문장과 영영풀이에 맞는 낱말을 골라요 · 19문제','3~7쪽',()=>quiz('fill')],
 ['어휘 시험','80점이면 통과 · 20문제','전체',()=>quiz('vtest',80)]]},
{t:'대화문',i:'②',d:'새로 쓴 대화 2개',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['핵심 표현','조언을 구하고, 잘되기를 바라는 말','새로 씀',()=>quiz('dexp')],
 ['대화 빈칸','들은 말을 써요 · 8문제','새로 씀',()=>quiz('dfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화문 시험','80점이면 통과 · 10문제','새로 씀',()=>quiz('dtest',80)]]},
{t:'본문',i:'③',d:'The Worry Box · 워크북 12~16·20쪽',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','13·15쪽',()=>read()],
 ['흐름 잡기','글의 흐름과 요약','12쪽',()=>quiz('flow')],
 ['끊어 읽고 해석하기','빗금대로 끊어 읽고 우리말을 맞춰요','14·16쪽',()=>quiz('chunk')],
 ['내용 확인','○✕와 가리키는 말 찾기','14·16쪽',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요','14·16쪽',()=>quiz('pwrite')],
 ['지문 빈칸 완성','첫 글자를 보고 17곳을 채워요','20쪽',()=>blank()]]},
{t:'문법',i:'④',d:'관계대명사 · something + 형용사 · 워크북 17~19쪽',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','13·15·18쪽',()=>gram()],
 ['지문 속 핵심문법','지문에서 찾아 완성해요','18쪽',()=>quiz('key')],
 ['어법 고르기','지문을 읽으며 14곳을 골라요','17쪽',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','19쪽',()=>fix()],
 ['문법 서술형','문장 연결하기와 영작','14·16·18쪽',()=>quiz('gwrite')]]}];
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
{t:'본문',d:'The Worry Box · 내용 파악 위주',s:[
 ['듣고 읽기','문장마다 해석을 봐요','13·15쪽',()=>read()],
 ['흐름 잡기','누구의 고민이고 어떤 조언인지 · 5문제','12쪽',()=>quiz('lflow')],
 ['끊어 읽고 해석하기','우리말 조각을 순서대로 눌러요 · 6문제','14·16쪽',()=>quiz('chunk')],
 ['문장 뜻 고르기','셋 가운데 알맞은 뜻을 골라요 · 8문제','13·15쪽',()=>quiz('lsent')],
 ['내용 확인','○✕로 답해요 · 8문제','14·16쪽',()=>quiz('lcheck')]]},
{t:'문법',d:'쓰지 않고 고르고 순서 맞추기',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','13·15·18쪽',()=>gram()],
 ['who일까, which일까','사람인지 사물인지 보고 골라요 · 8문제','새로 씀',()=>quiz('lwho')],
 ['순서 맞추기','낱말 조각을 눌러 말을 만들어요 · 6문제','18쪽 활용',()=>quiz('lorder')],
 ['맞는 말 고르기','둘 가운데 하나를 골라요 · 6문제','17쪽',()=>quiz('lright')]]}];
/* 상: 첫 글자 힌트 없이, 문장 쓰기와 심화 문제를 더함 */
const HI=[
{t:'어휘',d:'57개 전부 · 첫 글자 힌트 없음',s:[
 ['외우기 카드','묶음 세 개를 한 장씩 넘겨요','2~4쪽',()=>memo()],
 ['낱말 넓히기','뜻이 같은 말과 반대인 말을 짝지어요','5쪽',()=>pairs(SYN)],
 ['형태 바꾸기','명사형·부사형으로 바꿔 써요 · 6문제','5쪽',()=>quiz('hform')],
 ['뜻 보고 쓰기','글자 수만 보고 써요 · 40문제','2~7쪽',()=>quiz('hword')],
 ['문장·영어 풀이 쓰기','보기 없이 직접 써요 · 19문제','3~7쪽',()=>quiz('hfill')],
 ['어휘 시험','쓰기 30문제 · 90점이면 통과','전체',()=>quiz('htest',90)]]},
{t:'대화문',d:'대화 2개 · 문장 쓰기까지',s:[
 ['대화 듣기','두 사람의 대화를 듣고 읽어요','새로 씀',()=>talk()],
 ['대화 빈칸','힌트 없이 써요 · 8문제','새로 씀',()=>quiz('hdfill')],
 ['대화 순서','대화를 순서대로 맞춰요','새로 씀',()=>quiz('dorder')],
 ['대화 영작','우리말을 보고 문장을 써요 · 6문제','새로 씀',()=>quiz('hdwrite')],
 ['대화문 시험','10문제 · 90점이면 통과','새로 씀',()=>quiz('dtest',90)]]},
{t:'본문',d:'The Worry Box · 서술형 강화',s:[
 ['듣고 읽기','문장마다 해석과 어법을 봐요','13·15쪽',()=>read()],
 ['흐름 잡기','글의 흐름과 요약 · 9문제','12쪽',()=>quiz('flow')],
 ['내용 확인','○✕와 가리키는 말 찾기 · 13문제','14·16쪽',()=>quiz('check')],
 ['서술형 연습','조건에 맞게 써요 · 8문제','14·16쪽+새로 씀',()=>quiz('hpwrite')],
 ['지문 빈칸 완성','힌트 없이 28곳을 채워요','20쪽 확장',()=>blank(true)]]},
{t:'문법',d:'관계대명사 · something + 형용사 · 심화',s:[
 ['핵심문법 보기','이 과의 문법 두 가지','13·15·18쪽',()=>gram()],
 ['지문 속 핵심문법','힌트 없이 완성해요 · 8문제','18쪽',()=>quiz('hkey')],
 ['어법 고르기','지문을 읽으며 14곳을 골라요','17쪽',()=>pick()],
 ['틀린 곳 고치기','틀린 말을 눌러 고쳐요 · 10곳','19쪽',()=>fix()],
 ['심화 문제','시험에 나오는 어려운 유형 · 6문제','새로 씀',()=>quiz('hgram')],
 ['문법 서술형','문장 연결하기와 영작 · 8문제','14·16·18쪽+새로 씀',()=>quiz('hgwrite')]]}];
const LV={lo:{n:'🌱 하 · 기초',st:LO,m:'단어 30개 · 영어 쓰기 없음 · 통과 70점'},mid:{n:'🌿 중 · 기본',st:MID,m:'단어 57개 · 첫 글자 힌트를 보고 쓰기 · 통과 80점'},hi:{n:'🌳 상 · 심화',st:HI,m:'단어 57개 · 힌트 줄이고 문장 쓰기 추가 · 통과 90점'}};
const cnt={write:21,fill:19,vtest:20,dexp:4,dfill:8,dorder:2,dtest:10,flow:9,chunk:6,check:13,pwrite:4,key:8,gwrite:4,lmean:30,ltest:15,ldmean:8,ldcheck:6,ldtest:8,lflow:5,lsent:8,lcheck:8,lwho:8,lorder:6,lright:6,hform:6,hword:40,hfill:19,htest:30,hdfill:8,hdwrite:6,hpwrite:8,hkey:8,hgram:6,hgwrite:8};
const total=l=>LV[l].st.reduce((a,x)=>a+x.s.reduce((b,y)=>{const f=y[3].toString(),m=f.match(/quiz\('(\w+)'/);return b+(m?cnt[m[1]]:/blank\(true/.test(f)?28:/blank/.test(f)?17:/pick/.test(f)?14:/fix/.test(f)?10:/pairs\(\[/.test(f)?15:/pairs/.test(f)?10:0);},0),0);
const SYN=[['뜻이 같은 말',[['run into','bump into'],['on one’s own','by oneself'],['take care of','look after'],['vet','veterinarian'],['look for','search for']]],['뜻이 반대인 말',[['nervous','relaxed'],['lose','find'],['special','ordinary'],['late','early'],['laugh','cry']]]];
const GRAM=`<div class="card"><b>핵심문법 ① 주격 관계대명사 who / which / that</b><div class="gr"><b>명사 + who/which/that + 동사</b><br>관계대명사가 뒤 문장의 주어 역할을 해요. 동사는 앞 명사(선행사)의 수에 맞춰요.</div><p>· 사람: who / that<br><b>students who have worries</b> 고민이 있는 학생들</p><p>· 사물·동물: which / that<br><b>a worry box which stands next to the library</b> 도서관 옆에 서 있는 고민 상자</p></div>
 <div class="card"><b>핵심문법 ② something + 형용사</b><div class="gr"><b>something / anything / nothing + 형용사</b><br>-thing으로 끝나는 말은 형용사가 뒤에서 꾸며요.</div><p>○ <b>something easy</b> 쉬운 것 &nbsp; ✕ easy something</p><p>부정문에서는 주로 anything을 써요.<br><b>You don’t have to say anything special.</b> 특별한 말을 할 필요는 없어요.</p><p>일반 명사는 형용사가 앞에 와요: <b>a special word</b></p></div>`;
const AUDIO={"look worried":"w00","scratch":"w01","serious":"w02","take A to the vet":"w03","as soon as possible":"w04","practice":"w05","tryout":"w06","nervous":"w07","do well on":"w08","lose":"w09","locker":"w10","lost and found":"w11","floor":"w12","next to":"w13","get some rest":"w14","recover":"w15","take care of":"w16","have a cold":"w17","take a deep breath":"w18","calm":"w19","advice":"w20","allow":"w21","choose":"w22","decide on":"w23","create":"w24","curly":"w25","bark":"w26","feed":"w27","follow":"w28","imagine":"w29","moment":"w30","memory":"w31","responsible":"w32","responsibility":"w33","run into":"w34","open up":"w35","clean up after":"w36","on one’s own":"w37","worry":"w38","stand":"w39","helper":"w40","answer":"w41","sleep":"w42","until late at night":"w43","make A laugh":"w44","wake up":"w45","be late for":"w46","leave":"w47","living room":"w48","in bed":"w49","make friends":"w50","get nervous":"w51","funny":"w52","special":"w53","carefully":"w54","thank-you letter":"w55","Juno, you look worried. Is something wrong?":"d0-0","I have a speaking test tomorrow, and I’m so nervous. What should I do?":"d0-1","You should take a deep breath before the test. It will help you stay calm.":"d0-2","Okay, I’ll try that. Thanks for your advice.":"d0-3","No problem. I hope you do well on the test.":"d0-4","Hi, Minho. You don’t look well. Are you okay?":"d1-0","I have a cold and a headache. What should I do?":"d1-1","You should go home early and get some rest.":"d1-2","But I have soccer practice after school.":"d1-3","Your health comes first. Why don’t you talk to your coach?":"d1-4","You’re right. I’ll do it as soon as possible.":"d1-5","Good. I hope you recover soon.":"d1-6","Our school has a worry box which stands next to the library.":"s00","Students who have worries write letters and put them in the box.":"s01","Then student helpers read the letters and write answers.":"s02","Last week, Yuna wrote a letter about her sleep.":"s03","“I always watch videos that make me laugh until late at night.":"s04","In the morning, I can’t wake up, and I’m often late for school.”":"s05","A helper who had the same problem answered her.":"s06","“Leave your phone in the living room and read something easy in bed.”":"s07","The next letter came from Doyun, a boy who moved here last month.":"s08","“I want to make friends, but I get nervous when I talk to new people.":"s09","Should I say something funny?”":"s10","“You don’t have to say anything special,” the helper wrote.":"s11","“Just ask a question which starts with ‘What do you like?’":"s12","Most people like friends who listen carefully.”":"s13","A week later, two thank-you letters were in the box.":"s14"};
return { W, D, S, Qs, PICK, BLANK, HBLANK, FIX, GRAM, SYN, LV, total, groups, AUDIO, audioBase: 'naesin-audio/m2-mirae1/' };
} });
