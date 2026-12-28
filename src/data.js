/* 단원 자료. 교과서·지도서(초등 영어 6, 함순애)의 신출 어휘와 주요 표현을 바탕으로 합니다.
   words: 낱말=뜻=예시=예시 뜻
   sents: 문장=뜻=끊어 읽기(영어|뜻, 핵심 부분은 *)=도움말 번호(tips의 순서, 1부터) */
const UNITS = [
{ t:"What Grade Are You In?", k:"학년과 이름의 철자 묻고 답하기",
tips:["학년은 in the 뒤에 서수(first, second, third …)와 grade를 차례로 씁니다.","학년을 물을 때는 What grade로 시작하고 끝에 in을 씁니다.","방법을 물을 때는 How로 시작합니다. How do you spell ~?은 철자를 묻는 말입니다.","매일 하는 일은 I + 동작 + every day의 순서로 씁니다.","출신지는 from 뒤에, 이름은 My name is 뒤에 씁니다."],
words:`first=첫 번째의=the first grade=1학년
second=두 번째의=the second grade=2학년
third=세 번째의=the third grade=3학년
fourth=네 번째의=the fourth grade=4학년
fifth=다섯 번째의=the fifth grade=5학년
sixth=여섯 번째의=the sixth grade=6학년
grade=학년=What grade are you in?=너는 몇 학년이니?
spell=철자를 말하다=How do you spell your name?=이름의 철자가 어떻게 되니?
club=동아리=my school music club=우리 학교 음악 동아리
drum=드럼, 북=play the drum=드럼을 치다
guitar=기타=play the guitar=기타를 치다
hard=열심히=I practice hard.=나는 열심히 연습해.
luck=운, 행운=Good luck!=행운을 빌어!
show=공연, 쇼=play in your show=너의 공연에서 연주하다
ski=스키를 타다=I can ski.=나는 스키를 탈 수 있어.
song=노래=my favorite song=내가 가장 좋아하는 노래
wear=입다, 착용하다=wear a hat=모자를 쓰다`,
sents:`What grade are you in?=너는 몇 학년이니?=*What grade|몇 학년/are you in?|너는 ~에 있니=2
I'm in the sixth grade.=나는 6학년이야.=I'm|나는 ~이다/*in the sixth grade.|6학년에=1
I'm in the third grade.=나는 3학년이야.=I'm|나는 ~이다/*in the third grade.|3학년에=1
I'm in the first grade.=나는 1학년이야.=I'm|나는 ~이다/*in the first grade.|1학년에=1
How do you spell your name?=네 이름의 철자가 어떻게 되니?=How|어떻게/*do you spell|너는 철자를 말하니/your name?|너의 이름=3
I play the guitar every day.=나는 매일 기타를 쳐.=I|나는/*play the guitar|기타를 치다/every day.|매일=4
I read books every day.=나는 매일 책을 읽어.=I|나는/*read books|책을 읽다/every day.|매일=4
I listen to music every day.=나는 매일 음악을 들어.=I|나는/*listen to music|음악을 듣다/every day.|매일=4
I play basketball every day.=나는 매일 농구를 해.=I|나는/*play basketball|농구를 하다/every day.|매일=4
My favorite song is "Happy."=내가 가장 좋아하는 노래는 "Happy"야.=*My favorite song|내가 가장 좋아하는 노래/is "Happy."|"Happy"이다=5
I can sing and dance very well.=나는 노래와 춤을 아주 잘할 수 있어.=I can|나는 ~할 수 있다/*sing and dance|노래하고 춤추다/very well.|아주 잘=4
I practice hard with my friends.=나는 친구들과 함께 열심히 연습해.=I|나는/*practice hard|열심히 연습하다/with my friends.|내 친구들과 함께=4`},
{ t:"What Season Do You Like?", k:"좋아하는 계절 묻고 답하기",
tips:["좋아하는 계절을 물을 때는 What season으로 시작합니다.","할 수 있는 일은 can + 동작으로 씁니다. can 뒤의 동작은 모양이 바뀌지 않습니다.","계절 앞에는 in을 씁니다. in spring은 ‘봄에’라는 뜻입니다.","날씨나 계절의 특징은 It's 뒤에 느낌을 나타내는 말을 씁니다."],
words:`spring=봄=I like spring.=나는 봄을 좋아해.
fall=가을=I like fall.=나는 가을을 좋아해.
winter=겨울=I like winter.=나는 겨울을 좋아해.
season=계절=What season do you like?=너는 어떤 계절을 좋아하니?
warm=따뜻한=It's warm and bright.=따뜻하고 화창해.
bright=밝은, 화창한=It's warm and bright.=따뜻하고 화창해.
cold=추운=It's cold and snowy.=춥고 눈이 와.
clear=맑은=see clear skies=맑은 하늘을 보다
sky=하늘=the blue sky=파란 하늘
field=들판, 현장=a field trip=현장 체험 학습
trip=여행=go on a trip=여행을 가다
river=강=swim in the river=강에서 수영하다
card=카드=make a card=카드를 만들다
also=또한=I also like fall.=나는 가을도 좋아해.
little=작은=a little bird=작은 새`,
sents:`What season do you like?=너는 어떤 계절을 좋아하니?=*What season|어떤 계절/do you like?|너는 좋아하니=1
I can see beautiful flowers.=나는 아름다운 꽃을 볼 수 있어.=I can|나는 ~할 수 있다/*see beautiful flowers.|아름다운 꽃을 보다=2
I can swim in the sea.=나는 바다에서 수영할 수 있어.=I can|나는 ~할 수 있다/*swim|수영하다/in the sea.|바다에서=2
I can see colorful trees.=나는 알록달록한 나무를 볼 수 있어.=I can|나는 ~할 수 있다/*see colorful trees.|알록달록한 나무를 보다=2
I can make a snowman.=나는 눈사람을 만들 수 있어.=I can|나는 ~할 수 있다/*make a snowman.|눈사람을 만들다=2
I can go on field trips.=나는 현장 체험 학습을 갈 수 있어.=I can|나는 ~할 수 있다/*go on field trips.|현장 체험 학습을 가다=2
I can eat delicious food.=나는 맛있는 음식을 먹을 수 있어.=I can|나는 ~할 수 있다/*eat delicious food.|맛있는 음식을 먹다=2
I can see clear skies in fall.=나는 가을에 맑은 하늘을 볼 수 있어.=I can|나는 ~할 수 있다/*see clear skies|맑은 하늘을 보다/in fall.|가을에=3
I can make a snowman in winter.=나는 겨울에 눈사람을 만들 수 있어.=I can|나는 ~할 수 있다/make a snowman|눈사람을 만들다/*in winter.|겨울에=3
I can swim in the sea in summer.=나는 여름에 바다에서 수영할 수 있어.=I can swim|나는 수영할 수 있다/in the sea|바다에서/*in summer.|여름에=3
It's warm and bright.=따뜻하고 화창해.=It's|(날씨가) ~하다/*warm and bright.|따뜻하고 화창한=4
It's cold and snowy.=춥고 눈이 와.=It's|(날씨가) ~하다/*cold and snowy.|춥고 눈이 오는=4`},
{ t:"When Is Your Birthday?", k:"날짜 묻고 답하기",
tips:["날짜나 때를 물을 때는 When is로 시작합니다.","날짜 앞에는 on을 쓰고, 월 + 서수의 순서로 씁니다. 월의 첫 글자는 대문자입니다.","‘~하자’라고 할 때는 Let's + 동작으로 씁니다.","할 수 있는 일은 can + 동작으로 씁니다."],
words:`January=1월=January 21st=1월 21일
February=2월=in February=2월에
March=3월=March 22nd=3월 22일
April=4월=April 22nd=4월 22일
May=5월=May 7th=5월 7일
June=6월=in June=6월에
July=7월=July 21st=7월 21일
August=8월=in August=8월에
September=9월=in September=9월에
October=10월=October 10th=10월 10일
November=11월=November 6th=11월 6일
December=12월=in December=12월에
when=언제=When is your birthday?=네 생일은 언제니?
earth=지구=save the earth=지구를 구하다
world=세계=World Water Day=세계 물의 날
save=절약하다, 구하다=save water=물을 절약하다
paper=종이=reuse paper=종이를 다시 쓰다
poster=포스터=make a poster=포스터를 만들다
campaign=캠페인=an Earth Day campaign=지구의 날 캠페인
shirt=셔츠=a white shirt=흰 셔츠
turn off=~을 끄다, 잠그다=turn off the TV=텔레비전을 끄다
twenty-one=스물하나, 21=twenty-one students=학생 스물한 명
twenty-two=스물둘, 22=twenty-two books=책 스물두 권
twenty-three=스물셋, 23=twenty-three cups=컵 스물세 개`,
sents:`When is your birthday?=네 생일은 언제니?=*When is|~은 언제니/your birthday?|너의 생일=1
When is the field trip?=현장 체험 학습은 언제니?=*When is|~은 언제니/the field trip?|현장 체험 학습=1
When is the club festival?=동아리 축제는 언제니?=When is|~은 언제니/*the club festival?|동아리 축제=1
When is the school market?=학교 장터는 언제니?=When is|~은 언제니/*the school market?|학교 장터=1
It's on May 7th.=5월 7일이야.=It's|그것은 ~이다/*on May 7th.|5월 7일에=2
It's on April 22nd.=4월 22일이야.=It's|그것은 ~이다/*on April 22nd.|4월 22일에=2
It's on October 10th.=10월 10일이야.=It's|그것은 ~이다/*on October 10th.|10월 10일에=2
World Water Day is on March 22nd.=세계 물의 날은 3월 22일이야.=World Water Day|세계 물의 날/is|~이다/*on March 22nd.|3월 22일에=2
Let's turn off the water.=물을 잠그자.=Let's|~하자/*turn off|잠그다/the water.|물=3
Let's clean the parks.=공원을 청소하자.=Let's|~하자/*clean|청소하다/the parks.|공원들=3
We can save water.=우리는 물을 절약할 수 있어.=We can|우리는 ~할 수 있다/*save water.|물을 절약하다=4
We can save the Earth.=우리는 지구를 구할 수 있어.=We can|우리는 ~할 수 있다/*save the Earth.|지구를 구하다=4`},
{ t:"Why Are You Happy?", k:"감정이나 상태의 이유 묻고 답하기",
tips:["이유를 물을 때는 Why로 시작하고, 뒤에 are you + 감정을 나타내는 말을 씁니다.","이유를 답할 때는 Because로 시작합니다.","지난 일은 got, cleaned, broke, went처럼 모양이 바뀐 말을 씁니다.","하지 말라고 할 때는 Don't + 동작, ‘~할게’는 I'll + 동작으로 씁니다."],
words:`why=왜=Why are you happy?=너는 왜 행복하니?
because=~하기 때문에=Because I have a math test.=수학 시험이 있기 때문이야.
belt=띠, 벨트=a black belt=검은 띠
birdhouse=새집=make a birdhouse=새집을 만들다
break=부수다, 깨뜨리다=break a robot=로봇을 부수다
congratulation=축하=a word of congratulation=축하의 말
test=시험=a math test=수학 시험
worry=걱정하다=Don't worry.=걱정하지 마.
wrong=잘못된=What's wrong?=무슨 일이니?
worried=걱정하는=I'm worried.=나는 걱정돼.
sleepy=졸린=I'm sleepy.=나는 졸려.
tired=피곤한=I'm tired.=나는 피곤해.
angry=화난=I'm angry.=나는 화가 나.
sick=아픈=My dog is sick.=우리 개가 아파.`,
sents:`Why are you happy?=너는 왜 행복하니?=*Why|왜/are you happy?|너는 행복하니=1
Why are you worried?=너는 왜 걱정하니?=Why|왜/*are you worried?|너는 걱정하니=1
Why are you sleepy?=너는 왜 졸리니?=Why|왜/*are you sleepy?|너는 졸리니=1
Because I got a black belt.=검은 띠를 땄기 때문이야.=Because|~하기 때문에/*I got|나는 땄다/a black belt.|검은 띠=3
Because I have a math test.=수학 시험이 있기 때문이야.=*Because|~하기 때문에/I have|나는 가지고 있다/a math test.|수학 시험=2
Because my dog is sick.=우리 개가 아프기 때문이야.=*Because|~하기 때문에/my dog|나의 개/is sick.|아프다=2
Because I cleaned my house.=우리 집을 청소했기 때문이야.=Because|~하기 때문에/*I cleaned|나는 청소했다/my house.|나의 집=3
Because my brother broke my robot.=남동생이 내 로봇을 부쉈기 때문이야.=Because|~하기 때문에/my brother|나의 남동생/*broke my robot.|내 로봇을 부쉈다=3
Because I went to bed late.=늦게 잠자리에 들었기 때문이야.=Because|~하기 때문에/*I went to bed|나는 잠자리에 들었다/late.|늦게=3
Because I can't find my bike.=내 자전거를 찾을 수 없기 때문이야.=Because|~하기 때문에/*I can't find|나는 찾을 수 없다/my bike.|내 자전거=2
Don't worry. I'll help you.=걱정하지 마. 내가 도와줄게.=*Don't worry.|걱정하지 마/I'll help|내가 도울게/you.|너를=4
Let's meet at the park tomorrow.=내일 공원에서 만나자.=*Let's meet|만나자/at the park|공원에서/tomorrow.|내일=4`},
{ t:"Where Is ABC Library?", k:"길 묻고 답하기",
tips:["장소를 물을 때는 Where is + 장소로 씁니다.","길을 안내할 때는 Go, Turn처럼 동작을 나타내는 말로 시작합니다.","방향을 바꾸는 곳은 at the + 장소로 씁니다.","‘~ 옆에’는 next to, ‘~이 있다’는 There is로 씁니다."],
words:`bank=은행=next to the bank=은행 옆에
hospital=병원=turn left at the hospital=병원에서 왼쪽으로 돌다
restaurant=식당=Where is the restaurant?=식당은 어디에 있니?
restroom=화장실=Where is the restroom?=화장실은 어디에 있니?
library=도서관=go to the library=도서관에 가다
bus stop=버스 정류장=at the bus stop=버스 정류장에서
store=가게=the Ganada store=가나다 가게
town=마을=Hanok Town=한옥 마을
block=블록, 구역=go straight one block=한 블록 곧장 가다
straight=곧장, 똑바로=Go straight.=곧장 가세요.
left=왼쪽=turn left=왼쪽으로 돌다
right=오른쪽=turn right=오른쪽으로 돌다
stop=멈추다=Stop at the bank.=은행에서 멈추세요.
hungry=배고픈=I'm hungry.=나는 배고파.`,
sents:`Where is the library?=도서관은 어디에 있니?=*Where is|~은 어디에 있니/the library?|도서관=1
Where is the bus stop?=버스 정류장은 어디에 있니?=Where is|~은 어디에 있니/*the bus stop?|버스 정류장=1
Where is the restaurant?=식당은 어디에 있니?=Where is|~은 어디에 있니/*the restaurant?|식당=1
It's next to the bank.=그것은 은행 옆에 있어.=It's|그것은 있다/*next to|~ 옆에/the bank.|은행=4
It's next to the library.=그것은 도서관 옆에 있어.=It's|그것은 있다/*next to|~ 옆에/the library.|도서관=4
It's on your left.=그것은 네 왼쪽에 있어.=It's|그것은 있다/*on your left.|너의 왼쪽에=4
There is a small park in Hanok Town.=한옥 마을에 작은 공원이 있어.=*There is|~이 있다/a small park|작은 공원/in Hanok Town.|한옥 마을에=4
Go straight two blocks.=두 블록 곧장 가.=*Go straight|곧장 가/two blocks.|두 블록=2
Turn right at the hospital.=병원에서 오른쪽으로 돌아.=*Turn right|오른쪽으로 돌아/at the hospital.|병원에서=3
Turn left at the bank.=은행에서 왼쪽으로 돌아.=*Turn left|왼쪽으로 돌아/at the bank.|은행에서=3
Go straight one block and turn left.=한 블록 곧장 가서 왼쪽으로 돌아.=Go straight|곧장 가/one block|한 블록/*and turn left.|그리고 왼쪽으로 돌아=2
Start from the bus stop.=버스 정류장에서 출발해.=*Start from|~에서 출발해/the bus stop.|버스 정류장=2`},
{ t:"He Has Blue Eyes", k:"인물의 외모와 옷차림 묘사하기",
tips:["외모를 물을 때는 What does he / she look like?로 씁니다.","He, She 뒤에는 have 대신 has를 씁니다.","입고 있는 옷이나 쓰고 있는 안경은 is wearing으로 나타냅니다.","머리 모양은 길이 + 색 + hair의 순서로 씁니다.","사람을 소개할 때는 This is, 특징을 말할 때는 He is / She is로 씁니다."],
words:`eye=눈=a blue eye=파란 눈
hair=머리카락=long brown hair=긴 갈색 머리
long=긴=long hair=긴 머리
short=짧은=short gray hair=짧은 회색 머리
dress=드레스, 원피스=a yellow dress=노란 드레스
aunt=이모, 고모=my aunt=우리 이모
daughter=딸=her daughter=그녀의 딸
same=같은=look the same=똑같아 보이다
sand=모래=play in the sand=모래에서 놀다
of=~의, ~ 중의=all of me=나의 모든 것
glasses=안경=red glasses=빨간 안경
pants=바지=blue pants=파란 바지
gray=회색의=short gray hair=짧은 회색 머리`,
sents:`What does he look like?=그는 어떻게 생겼니?=What|무엇/*does he look like?|그는 ~처럼 보이니=1
What does she look like?=그녀는 어떻게 생겼니?=What|무엇/*does she look like?|그녀는 ~처럼 보이니=1
He has big blue eyes.=그는 크고 파란 눈을 가지고 있어.=*He has|그는 가지고 있다/big blue eyes.|크고 파란 눈=2
She has long brown hair.=그녀는 긴 갈색 머리야.=She has|그녀는 가지고 있다/*long brown hair.|긴 갈색 머리=4
She has short black hair.=그녀는 짧은 검은색 머리야.=She has|그녀는 가지고 있다/*short black hair.|짧은 검은색 머리=4
She has blue eyes and short gray hair.=그녀는 파란 눈과 짧은 회색 머리를 가지고 있어.=*She has|그녀는 가지고 있다/blue eyes|파란 눈/and short gray hair.|그리고 짧은 회색 머리=2
She is wearing a yellow dress.=그녀는 노란 드레스를 입고 있어.=*She is wearing|그녀는 입고 있다/a yellow dress.|노란 드레스=3
She is wearing red glasses.=그녀는 빨간 안경을 쓰고 있어.=*She is wearing|그녀는 쓰고 있다/red glasses.|빨간 안경=3
He is wearing a green shirt.=그는 초록색 셔츠를 입고 있어.=*He is wearing|그는 입고 있다/a green shirt.|초록색 셔츠=3
He is wearing a white shirt and blue pants.=그는 흰 셔츠와 파란 바지를 입고 있어.=He is wearing|그는 입고 있다/a white shirt|흰 셔츠/*and blue pants.|그리고 파란 바지=3
He is a good singer.=그는 훌륭한 가수야.=He is|그는 ~이다/*a good singer.|훌륭한 가수=5
She lives with my family.=그녀는 우리 가족과 함께 살아.=*She lives|그녀는 산다/with my family.|우리 가족과 함께=5`},
{ t:"Can You Come to the Movie Festival?", k:"초대하고 답하기",
tips:["초대할 때는 Can you come to + 행사로 씁니다.","오라고 할 때는 Come to + 장소 + at + 시각의 순서로 씁니다.","앞으로 있을 일은 will + 동작으로 씁니다.","행사 날짜 앞에는 on을 씁니다."],
words:`after=~ 후에=after school=방과 후에
biscuit=비스킷=eat a biscuit=비스킷을 먹다
of course=물론=Of course.=물론이지.
laser=레이저=a laser show=레이저 쇼
light=빛, 조명=a bright light=밝은 빛
number=숫자, 번호=a lucky number=행운의 숫자
soft drink=탄산음료, 청량음료=have a soft drink=탄산음료를 마시다
tell=말하다=tell stories=이야기를 들려주다
festival=축제=a book festival=책 축제
party=파티=a birthday party=생일 파티
movie=영화=a movie festival=영화 축제
kitchen=부엌, 조리실=the school kitchen=학교 조리실
bring=가져오다=bring this card=이 카드를 가져오다
sandwich=샌드위치=eat a sandwich=샌드위치를 먹다`,
sents:`Can you come to the movie festival?=영화 축제에 올 수 있니?=*Can you come|너는 올 수 있니/to the movie festival?|영화 축제에=1
Can you come to the laser show?=레이저 쇼에 올 수 있니?=*Can you come|너는 올 수 있니/to the laser show?|레이저 쇼에=1
Can you come to the book festival?=책 축제에 올 수 있니?=Can you come|너는 올 수 있니/*to the book festival?|책 축제에=1
Can you come to my birthday party?=내 생일 파티에 올 수 있니?=Can you come|너는 올 수 있니/*to my birthday party?|내 생일 파티에=1
Sorry, but I can't.=미안하지만 갈 수 없어.=Sorry,|미안해/*but I can't.|그렇지만 나는 할 수 없어=1
Come to the sports park at 10.=10시에 스포츠 공원으로 와.=Come|와/*to the sports park|스포츠 공원으로/at 10.|10시에=2
Please come to my house at 4.=4시에 우리 집으로 와 줘.=Please come|와 줘/*to my house|우리 집으로/at 4.|4시에=2
Come to the school kitchen at 11.=11시에 학교 조리실로 와.=Come|와/*to the school kitchen|학교 조리실로/at 11.|11시에=2
We will play some fun games.=우리는 재미있는 게임을 할 거야.=*We will play|우리는 할 것이다/some fun games.|재미있는 게임=3
We will have sandwiches and soft drinks.=우리는 샌드위치와 탄산음료를 먹을 거야.=*We will have|우리는 먹을 것이다/sandwiches|샌드위치/and soft drinks.|그리고 탄산음료=3
My birthday party is on October 21st.=내 생일 파티는 10월 21일이야.=My birthday party|내 생일 파티/is|~이다/*on October 21st.|10월 21일에=4
Please bring this card.=이 카드를 가져와 줘.=Please|부디/*bring|가져와/this card.|이 카드=2`},
{ t:"It's Taller Than the Tree", k:"두 대상 비교하기",
tips:["둘을 비교할 때는 -er than을 씁니다. than 뒤에 비교하는 대상이 옵니다.","big은 g를 한 번 더 써서 bigger, heavy는 y를 i로 바꾸어 heavier로 씁니다.","‘~을 잘하다’는 be good at으로 씁니다.","always는 동작을 나타내는 말 앞에 씁니다."],
words:`always=항상=We always play together.=우리는 항상 함께 놀아.
baby=아기=a little baby=작은 아기
catch=잡다=catch the ball=공을 잡다
clock=시계=a big clock=큰 시계
dribble=드리블하다=dribble the ball=공을 드리블하다
fast=빠른=a fast car=빠른 자동차
giraffe=기린=The giraffe is tall.=기린은 키가 커.
give=주다=Give me the ball.=나에게 공을 줘.
goal=골, 목표=make a goal=골을 넣다
heavy=무거운=a heavy bag=무거운 가방
race=경주=a car race=자동차 경주
side=옆, 쪽=the left side=왼쪽
strong=힘이 센=a strong elephant=힘이 센 코끼리
than=~보다=taller than the tree=나무보다 더 높은
tower=탑=a tall tower=높은 탑
win=이기다=win the race=경주에서 이기다`,
sents:`It's taller than the tree.=그것은 나무보다 더 높아.=It's|그것은 ~이다/*taller than|~보다 더 높은/the tree.|나무=1
My friend is taller than me.=내 친구는 나보다 키가 더 커.=My friend is|내 친구는 ~이다/*taller than|~보다 키가 더 큰/me.|나=1
I'm faster than my friend.=나는 내 친구보다 더 빨라.=I'm|나는 ~이다/*faster than|~보다 더 빠른/my friend.|내 친구=1
The train is faster than the car.=기차는 자동차보다 더 빨라.=The train is|기차는 ~이다/*faster than|~보다 더 빠른/the car.|자동차=1
The elephant is stronger than the pig.=코끼리는 돼지보다 힘이 더 세.=The elephant is|코끼리는 ~이다/*stronger than|~보다 힘이 더 센/the pig.|돼지=1
The giraffe is taller than the lion.=기린은 사자보다 키가 더 커.=The giraffe is|기린은 ~이다/*taller than|~보다 키가 더 큰/the lion.|사자=1
The elephant is bigger than the bear.=코끼리는 곰보다 더 커.=The elephant is|코끼리는 ~이다/*bigger than|~보다 더 큰/the bear.|곰=2
The watermelon is heavier than the apple.=수박은 사과보다 더 무거워.=The watermelon is|수박은 ~이다/*heavier than|~보다 더 무거운/the apple.|사과=2
Mimi is older than Didi.=Mimi는 Didi보다 나이가 더 많아.=Mimi is|Mimi는 ~이다/*older than|~보다 나이가 더 많은/Didi.|Didi=1
He is good at catching the ball.=그는 공을 잘 잡아.=He is|그는 ~이다/*good at|~을 잘하는/catching the ball.|공 잡기=3
We always play together.=우리는 항상 함께 놀아.=We|우리는/*always play|항상 놀다/together.|함께=4
We make a good basketball team.=우리는 좋은 농구팀이야.=We make|우리는 ~이 되다/*a good basketball team.|좋은 농구팀=4`},
{ t:"What Are You Going to Do?", k:"계획 묻고 답하기",
tips:["계획은 be going to + 동작으로 씁니다.","계획을 물을 때는 What are you going to do로 씁니다.","I 뒤에는 am, We 뒤에는 are, My grandpa 뒤에는 is를 씁니다.","때를 나타내는 this weekend, this Saturday는 문장 끝에 씁니다."],
words:`plan=계획=a weekend plan=주말 계획
stay=머무르다=stay home=집에 머무르다
room=방=clean my room=내 방을 청소하다
visit=방문하다=visit my grandparents=조부모님을 방문하다
camping=캠핑=go camping=캠핑하러 가다
weekend=주말=this weekend=이번 주말
tent=텐트=sleep in a tent=텐트에서 자다
forest=숲=hiking in the forest=숲에서 하이킹하기
hamburger=햄버거=cook a hamburger=햄버거를 요리하다
village=마을=a small village=작은 마을
zoo=동물원=go to the zoo=동물원에 가다
child=아이, 어린이=a little child=어린아이
program=프로그램=a TV program=텔레비전 프로그램
any=어떤, 조금의=Do you have any plans?=너는 어떤 계획이 있니?`,
sents:`What are you going to do this weekend?=너는 이번 주말에 무엇을 할 거니?=What|무엇/*are you going to do|너는 할 거니/this weekend?|이번 주말에=2
I'm going to stay home.=나는 집에 머무를 거야.=I'm going to|나는 ~할 것이다/*stay home.|집에 머무르다=1
I'm going to clean my room.=나는 내 방을 청소할 거야.=*I'm going to|나는 ~할 것이다/clean my room.|내 방을 청소하다=1
I'm going to study math.=나는 수학을 공부할 거야.=I'm going to|나는 ~할 것이다/*study math.|수학을 공부하다=1
I'm going to go camping.=나는 캠핑하러 갈 거야.=I'm going to|나는 ~할 것이다/*go camping.|캠핑하러 가다=1
I'm going to visit my grandparents.=나는 조부모님을 방문할 거야.=I'm going to|나는 ~할 것이다/*visit my grandparents.|조부모님을 방문하다=1
I'm going to watch a basketball game.=나는 농구 경기를 볼 거야.=I'm going to|나는 ~할 것이다/*watch a basketball game.|농구 경기를 보다=1
We're going to cook hamburgers.=우리는 햄버거를 요리할 거야.=*We're going to|우리는 ~할 것이다/cook hamburgers.|햄버거를 요리하다=3
We're going to sleep in a tent.=우리는 텐트에서 잘 거야.=We're going to|우리는 ~할 것이다/*sleep in a tent.|텐트에서 자다=3
My grandpa is going to visit us this Sunday.=할아버지가 이번 일요일에 우리를 방문하실 거야.=My grandpa|나의 할아버지/*is going to visit us|우리를 방문할 것이다/this Sunday.|이번 일요일에=3
We're going to go camping this Saturday.=우리는 이번 토요일에 캠핑하러 갈 거야.=We're going to|우리는 ~할 것이다/go camping|캠핑하러 가다/*this Saturday.|이번 토요일에=4
That's a good idea.=그거 좋은 생각이야.=That's|그것은 ~이다/*a good idea.|좋은 생각=1`},
{ t:"How Often Do You Eat Vegetables?", k:"빈도수 묻고 답하기",
tips:["얼마나 자주 하는지 물을 때는 How often do you + 동작으로 씁니다.","한 번은 once, 두 번은 twice, 세 번부터는 three times처럼 씁니다.","‘하루에’는 a day, ‘일주일에’는 a week로 쓰고 횟수 뒤에 둡니다.","권할 때는 should + 동작으로 씁니다."],
words:`often=자주=How often do you exercise?=너는 얼마나 자주 운동하니?
once=한 번=once a day=하루에 한 번
twice=두 번=twice a week=일주일에 두 번
exercise=운동하다=exercise every day=매일 운동하다
habit=습관=a good habit=좋은 습관
healthy=건강한=a healthy life=건강한 생활
life=생활, 삶=a healthy life=건강한 생활
enough=충분한=drink enough water=충분한 물을 마시다
should=~해야 한다=You should eat vegetables.=너는 채소를 먹어야 해.
tooth=이, 치아=a baby tooth=젖니
almost=거의=almost every day=거의 매일
die=죽다=Plants die without water.=식물은 물이 없으면 죽어.
lot=많음=a lot of water=많은 물
member=구성원, 회원=a club member=동아리 회원
nothing=아무것도 ~ 아니다=I have nothing.=나는 아무것도 없어.
vegetable=채소=eat a fresh vegetable=신선한 채소를 먹다`,
sents:`How often do you eat vegetables?=너는 얼마나 자주 채소를 먹니?=*How often|얼마나 자주/do you eat|너는 먹니/vegetables?|채소=1
How often do you exercise?=너는 얼마나 자주 운동하니?=*How often|얼마나 자주/do you exercise?|너는 운동하니=1
How often do you wash your hands?=너는 얼마나 자주 손을 씻니?=How often|얼마나 자주/*do you wash|너는 씻니/your hands?|너의 손=1
How often do you go to the library?=너는 얼마나 자주 도서관에 가니?=How often|얼마나 자주/*do you go|너는 가니/to the library?|도서관에=1
I exercise once a week.=나는 일주일에 한 번 운동해.=I exercise|나는 운동한다/*once|한 번/a week.|일주일에=2
I drink water twice a day.=나는 하루에 두 번 물을 마셔.=I drink water|나는 물을 마신다/*twice|두 번/a day.|하루에=2
I brush my teeth three times a day.=나는 하루에 세 번 이를 닦아.=I brush my teeth|나는 이를 닦는다/*three times|세 번/a day.|하루에=2
I exercise four times a week.=나는 일주일에 네 번 운동해.=I exercise|나는 운동한다/four times|네 번/*a week.|일주일에=3
I wash my hands five times a day.=나는 하루에 다섯 번 손을 씻어.=I wash my hands|나는 손을 씻는다/five times|다섯 번/*a day.|하루에=3
I eat fresh vegetables every day.=나는 매일 신선한 채소를 먹어.=I eat|나는 먹는다/*fresh vegetables|신선한 채소/every day.|매일=3
You should exercise more often.=너는 더 자주 운동해야 해.=*You should|너는 ~해야 한다/exercise|운동하다/more often.|더 자주=4
You should eat vegetables every day.=너는 매일 채소를 먹어야 해.=You should|너는 ~해야 한다/*eat vegetables|채소를 먹다/every day.|매일=4`},
{ t:"Do You Know Anything About Tuho?", k:"어떤 것에 대해 아는지 묻고 답하기",
tips:["아는 것이 있는지 물을 때는 Do you know anything about + 대상으로 씁니다.","하나를 소개할 때는 It's a / an을 씁니다.","여럿을 소개할 때는 They are를 쓰고, 이름 끝에 s나 es를 붙입니다.","모른다고 할 때는 I have no idea 또는 No, I don't로 씁니다."],
words:`air=공기, 공중=in the air=공중에
boomerang=부메랑=throw a boomerang=부메랑을 던지다
clever=영리한=a clever robot=영리한 로봇
hit=치다=hit the ball=공을 치다
into=~ 안으로=into the box=상자 안으로
sari=사리(인도 전통 의상)=wear a sari=사리를 입다
anything=어떤 것, 아무것=Do you know anything about Tuho?=투호에 대해 아는 것이 있니?
about=~에 대해=about helper robots=도우미 로봇에 대해
toy=장난감=an Australian toy=호주의 장난감
game=놀이, 게임=a Korean game=한국의 놀이
cookie=쿠키, 과자=a Korean cookie=한국의 과자
idea=생각=I have no idea.=나는 모르겠어.
helper=도우미=a helper robot=도우미 로봇
doctor=의사=help a doctor=의사를 돕다`,
sents:`Do you know anything about Tuho?=투호에 대해 아는 것이 있니?=Do you know|너는 아니/*anything|어떤 것/about Tuho?|투호에 대해=1
Do you know anything about yakgwa?=약과에 대해 아는 것이 있니?=*Do you know|너는 아니/anything|어떤 것/about yakgwa?|약과에 대해=1
Do you know anything about helper robots?=도우미 로봇에 대해 아는 것이 있니?=Do you know|너는 아니/anything|어떤 것/*about helper robots?|도우미 로봇에 대해=1
It's a Korean cookie.=그것은 한국의 과자야.=It's|그것은 ~이다/*a Korean cookie.|한국의 과자=2
It's a Vietnamese hat.=그것은 베트남의 모자야.=It's|그것은 ~이다/*a Vietnamese hat.|베트남의 모자=2
Yes, I do. It's a Korean game.=응, 알아. 그것은 한국의 놀이야.=Yes, I do.|응, 알아/It's|그것은 ~이다/*a Korean game.|한국의 놀이=2
They are African drums.=그것들은 아프리카의 북이야.=*They are|그것들은 ~이다/African drums.|아프리카의 북=3
They are Australian toys.=그것들은 호주의 장난감이야.=They are|그것들은 ~이다/*Australian toys.|호주의 장난감=3
They are Indian dresses.=그것들은 인도의 옷이야.=They are|그것들은 ~이다/*Indian dresses.|인도의 옷=3
I have no idea.=나는 모르겠어.=I have|나는 가지고 있다/*no idea.|아무 생각도 없는=4
They play games with children.=그것들은 아이들과 게임을 해.=*They play games|그것들은 게임을 한다/with children.|아이들과 함께=3
Helper robots help people at hospitals.=도우미 로봇은 병원에서 사람들을 도와.=Helper robots|도우미 로봇들/*help people|사람들을 돕는다/at hospitals.|병원에서=3`},
{ t:"We Made a Class Album", k:"과거에 한 일 묻고 답하기",
tips:["과거에 한 일을 물을 때는 Did you + 동작으로 씁니다. 이때 동작은 원래 모양 그대로 씁니다.","clean, paint, play는 끝에 ed를 붙이고, study는 y를 i로 바꾸어 studied로 씁니다.","win-won, make-made, take-took, write-wrote는 모양이 바뀝니다.","Did you로 물으면 Yes, I did 또는 No, I didn't로 답합니다."],
words:`boy=소년=a tall boy=키가 큰 소년
forget=잊다=can't forget=잊을 수 없다
quiz=퀴즈=win the quiz=퀴즈에서 이기다
street=거리=clean the street=거리를 청소하다
wall=벽=paint the wall=벽을 칠하다
wish=빌다, 바라다=wish good luck=행운을 빌다
won=이겼다=won the car race=자동차 경주에서 이겼다
made=만들었다=made a class album=학급 앨범을 만들었다
took=(사진을) 찍었다=took pictures=사진을 찍었다
wrote=썼다=wrote a book=책을 썼다
painted=칠했다=painted the wall=벽을 칠했다
cleaned=청소했다=cleaned the street=거리를 청소했다
studied=공부했다=studied together=함께 공부했다
album=앨범=a class album=학급 앨범`,
sents:`Did you paint the wall?=너는 벽을 칠했니?=*Did you paint|너는 칠했니/the wall?|벽=1
Did you clean the street?=너는 거리를 청소했니?=*Did you clean|너는 청소했니/the street?|거리=1
Did you take these pictures?=네가 이 사진들을 찍었니?=*Did you take|너는 찍었니/these pictures?|이 사진들=1
Did you win the quiz?=너는 퀴즈에서 이겼니?=*Did you win|너는 이겼니/the quiz?|퀴즈=1
No, I didn't. My brother cleaned the street.=아니, 안 했어. 우리 형이 거리를 청소했어.=*No, I didn't.|아니, 안 했어/My brother cleaned|우리 형이 청소했다/the street.|거리=4
Hana won the car race.=하나는 자동차 경주에서 이겼어.=*Hana won|하나는 이겼다/the car race.|자동차 경주=3
We made a class album.=우리는 학급 앨범을 만들었어.=*We made|우리는 만들었다/a class album.|학급 앨범=3
Amy made this nice birdhouse.=Amy가 이 멋진 새집을 만들었어.=Amy made|Amy가 만들었다/*this nice birdhouse.|이 멋진 새집=3
He wrote a book.=그는 책을 썼어.=*He wrote|그는 썼다/a book.|책=3
Uju cleaned the park.=우주는 공원을 청소했어.=*Uju cleaned|우주는 청소했다/the park.|공원=2
We studied together and played together.=우리는 함께 공부하고 함께 놀았어.=*We studied together|우리는 함께 공부했다/and played together.|그리고 함께 놀았다=2
We can't forget the beautiful times.=우리는 아름다운 시간들을 잊을 수 없어.=We|우리는/*can't forget|잊을 수 없다/the beautiful times.|아름다운 시간들=3`}
].map(u => ({...u,
  words: u.words.split('\n').map(l => { const [en,ko,ex,exko] = l.split('='); return {en,ko,ex,exko}; }),
  sents: u.sents.split('\n').map(l => { const [en,ko,c,tip] = l.split('=');
    return {en, ko, tip:+tip-1, ch:c.split('/').map(x => { const [e,k] = x.replace(/^\*/,'').split('|'); return {en:e, ko:k, key:x[0]==='*'}; })}; })
}));
