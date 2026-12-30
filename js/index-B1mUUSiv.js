var ce=Object.defineProperty,e=(e,t)=>{let n=Object.setPrototypeOf({},null);for(var r in e)ce(n,r,{get:e[r],enumerable:!0});return t&1||ce(n,Symbol.toStringTag,{value:`Module`}),t&2?n:Object.preventExtensions(n)},ui=[{n:`녹슨 식칼`,k:0,p:10,s:`…누구냐. 백 년 잤는데 5분만 더.`},{n:`녹을 벗긴 식칼`,k:1,p:16,s:`오, 때 밀었더니 시원하다. 등도 좀.`},{n:`잘 드는 식칼`,k:1,p:24,s:`파 썰 때 왜 네가 우냐. 맞은 건 파인데.`},{n:`무쇠 식칼`,k:2,p:40,s:`나 방금 좀 무거워졌다. 살 아니고 근육이다.`},{n:`백 번 두드린 무쇠칼`,k:2,p:58,s:`백 대 맞았다. 신고는 안 했다.`},{n:`파도를 벤 회칼`,k:3,p:105,s:`바다가 보인다. 아, 수족관이네.`},{n:`심해의 회칼`,k:3,p:150,s:`나 심해 출신이다. 수영은 못 한다.`},{n:`만년빙 칼`,k:4,p:270,s:`나 지금 영하 40도. 혀 대지 마라. 진짜 대지 마라.`},{n:`눈보라 칼`,k:4,p:380,s:`눈 덮인 산장에서 국을 끓였지. 그날 누가 울었는데, 양파였다.`},{n:`화염 중식도`,k:5,p:700,s:`불이다! 나 뜨거운 거 못 만지는데 내가 뜨겁다!`},{n:`화룡 중식도`,k:5,p:980,s:`생각났다. 나는 한 사람만 섬겼다. 달빛식당 주인. 월급은 없었다.`},{n:`벼락 칼`,k:6,p:1850,s:`번쩍. 방금 썰었다. 못 봤으면 네 손해다.`},{n:`천둥의 칼`,k:6,p:2600,s:`휴대폰은 나한테 꽂지 마라. 전에 한 대 해 먹었다.`},{n:`달의 칼`,k:7,p:4900,s:`달빛… 맞다, 가게 이름이 나한테서 따온 거였다. 사용료 받아야지.`},{n:`은하수 칼`,k:7,p:6800,s:`별로 국수 말아 봤다. 맛은… 별로.`},{n:`운석 칼`,k:8,p:13e3,s:`하늘에서 떨어졌는데 아무도 안 잡아 주더라.`},{n:`불타는 유성`,k:8,p:18e3,s:`그 사람은 나를 버린 게 아니야. 맡긴 거지. 영수증은 없지만.`},{n:`봉황도`,k:9,p:35e3,s:`봉황은 재에서 다시 난다. 나는 네 돈으로 다시 난다.`},{n:`불멸의 봉황도`,k:9,p:49e3,s:`구름 위에 식당이 있다. 배달은 안 된다더라.`},{n:`청룡도`,k:10,p:1e5,s:`이제 하나 남았다. 떨리냐? 나는 칼이라 원래 떤다.`},{n:`달빛 언월도`,k:11,p:24e4,s:`이게 내 진짜 이름이다. 달빛. 닭빛 아니다. 반갑다, 셰프.`}],Cl=[[`달빛 언월도`],[`보름달 방천극`,`방천극으로 파를 썬다. 여포가 보면 운다.`],[`핏빛 구환도`,`고리가 아홉 개다. 열쇠는 하나도 없다.`],[`푸른 사모`,`장비 창을 닮았다고? 그쪽은 양파 못 썬다.`],[`황금 용봉도`,`용도 봉황도 붙였다. 값은 네가 내라.`],[`검은 월식검`,`나를 들면 앞이 안 보인다. 손 조심해라.`],[`이름 없는 빛`,`이름이 없다. 그래서 간판에도 못 쓴다.`]],i=[`다들 여기가 끝이라던데. 너는 왜 안 멈추냐.`,`이 위로는 나도 처음이다. 무섭다. 너 말고 높이가.`,`설명서에 이 번호는 없다. 지금부터는 네가 쓴다.`,`깨지면 네 탓, 붙으면 내 덕이다.`,`숫자가 계속 있네. 누가 만들었냐, 이거.`];for(let e=21;e<=300;e++){let t=Math.min(Cl.length-1,Math.floor(e/5)-4);ui.push({n:Cl[t][0],k:11+t,p:24e4*1.6**(e-20),s:e===20+t*5?Cl[t][1]:i[e%5]})}var a=[`막내 셰프`,`정식 셰프`,`무쇠의 셰프`,`바다의 셰프`,`얼음의 셰프`,`불의 셰프`,`벼락의 셰프`,`달의 셰프`,`유성의 셰프`,`봉황의 셰프`,`청룡의 셰프`,`전설의 셰프`,`보름달의 셰프`,`핏빛의 셰프`,`푸른 달의 셰프`,`황금의 셰프`,`월식의 셰프`,`이름 없는 셰프`],o=[[100,0,0,0],[95,10,0,0],[90,10,0,0],[80,10,0,0],[70,10,0,0],[60,6,0,0],[52,6,10,5],[46,5,12,7],[40,4,14,9],[34,3,14,11],[28,0,0,0],[24,0,14,13],[21,0,14,16],[18,0,14,19],[15,0,14,22],[12,0,0,0],[10,0,14,22],[8,0,14,25],[6,0,14,28],[4,0,14,32]];for(let e=20;e<300;e++)o.push([Math.max(.5,Math.round(30*.93**(e-20))/10),0,...e%5?[14,Math.min(50,13+e)]:[0,0]]);for(var s=[9,7.5,6.5,5.5,5,3.2,2.9,2.6,2.3,2],c=o.map(([e,...t],n)=>[n<10?e:n<20?s[n-10]:Math.max(.5,Math.round(12*.96**(n-20))/10),...n>20&&n%5?[t[0],10,Math.min(50,n-3)]:t]),l=[2,5,9,18,70,170,420,700,1500,2600,4200,9e3,12e3,15e3,26e3,4e4,45e3,5e4,55e3,6e4];l.length<300;)l.push(65e3);for(var u=(e=>e>0?Math.floor((e-1)/5)*5:0),d=[{n:`노말`,c:`#cfd6de`,w:.1},{n:`레어`,c:`#4db2ff`,w:.25},{n:`에픽`,c:`#c878ff`,w:.6},{n:`레전드`,c:`#ffbe3c`,w:1.5}],f=.05,p=[[70,25,5,0],[45,38,14,3],[20,43,29,8],[5,35,42,18],[0,15,50,35]],m=[1,1.25,1.55,1.9,2.4],h={cook:{n:`라면스프 반 봉지`,b:`요리 값`,t:`요리 값 +#%`,w:1.2,v:[10,22,45,100]},big:{n:`엄마 손맛`,b:`에픽 요리`,t:`에픽 요리가 나올 확률 +#%`,w:1.3,v:[1,2,3,5]},twin:{n:`손이 두 개였다`,b:`한 그릇 더`,t:`#% 확률로 한 그릇 더 나온다`,w:1.1,v:[6,10,16,26],m:80},luck:{n:`오늘의 운세 맑음`,b:`강화 성공`,t:`강화 성공 확률이 #% 늘어난다`,w:1.6,v:[4,6,10,16],m:50},safe:{n:`깨지기 싫은 마음`,b:`안 깨짐`,t:`깨질 때 #% 확률로 버틴다`,w:1.5,v:[6,9,14,20],m:50},guest:{n:`동네 맛집 소문`,b:`재료 손님`,t:`재료 손님이 #접시 빨리 온다`,w:.7,v:[1,1,2,2],m:5,flat:1},duel:{n:`말싸움 전승`,b:`대결 힘`,t:`대결 때 요리력 +#%`,w:.8,v:[10,18,30,60]},staff:{n:`사장님이 보고 있다`,b:`직원 속도`,t:`직원 속도 +#%`,w:.9,v:[10,20,35,70]}},g={iron:{n:`쇳조각`,c:`#c9d0d8`},shark:{n:`상어 이빨`,c:`#8fd0ff`},ice:{n:`만년빙`,c:`#a8ecff`},lava:{n:`화산석`,c:`#ff8a3c`},wood:{n:`벼락 맞은 대추나무`,c:`#b98cff`},moon:{n:`달 조각`,c:`#dfe6ff`},star:{n:`별똥별`,c:`#ff9d5c`},plume:{n:`봉황 깃털`,c:`#ff7a4a`},scale:{n:`용의 비늘`,c:`#4be0c0`},shard:{n:`칼 조각`,c:`#e8ecf2`},charm:{n:`보호 부적`,c:`#ffd76a`},hold:{n:`버팀쇠`,c:`#8fd0ff`},luck:{n:`행운 숫돌`,c:`#9df0a0`},more:{n:`추가 망치`,c:`#ffb27a`},glue:{n:`되살리기 아교`,c:`#ffc23a`}},_={charm:{sh:25,t:`칼이 깨질 때 한 번 막는다`,w:`대결 승리, 손님, 칼 녹이기`},hold:{sh:15,t:`단계가 내려갈 때 한 번 막는다`,w:`손님, 칼 녹이기`},luck:{sh:8,t:`이번 성공 확률이 20% 늘어난다`,w:`에픽·레전드 요리, 칼 녹이기`},more:{sh:12,t:`망치 하나가 모자랄 때 한 번 더 친다`,w:`대결 승리, 레전드 요리, 칼 녹이기`},glue:{sh:40,t:`깨진 칼을 깨지기 전으로 돌린다`,w:`+15부터 칼 녹이기`,x:1}},v=[{},{},{iron:1},{iron:2},{iron:2,shark:1},{iron:3,shark:1},{iron:3,ice:1},{iron:4,ice:1},{iron:4,lava:1},{iron:5,lava:1},{wood:2,lava:2},{wood:3,shark:2},{moon:3,wood:2},{moon:3,ice:3},{star:3,moon:2,lava:2},{star:3,wood:2,shark:2},{plume:3,star:2,ice:2},{plume:3,moon:2,lava:2},{scale:3,plume:2,star:2},{scale:3,plume:2,moon:2}];v.length<300;)v.push([{scale:4,plume:3,star:2},{scale:4,plume:3,moon:3}][v.length%2]);var y=[{id:`sea`,n:`원양 어부`,m:`shark`,at:3,o:`석 달 만에 뭍이오. 배에서 라면만 삼백 개 먹었소.`,y:`크으. 상어랑 팔씨름해서 딴 이빨이오. 치과비는 내가 냈소.`,x:`라면이 나았소.`},{id:`ice`,n:`설산 등반가`,m:`ice`,at:5,o:`정상에서 이 집 냄새를 맡았어요. 진짜라니까요.`,y:`몸이 녹네요! 만 년 된 얼음 드릴게요. 유통 기한은 몰라요.`,x:`아직 추워요. 손 말고 마음이요.`},{id:`lava`,n:`화산 연구원`,m:`lava`,at:7,o:`분화구 옆에서 라면 끓여 봤습니까? 전 매일 합니다. 눈썹은 없습니다.`,y:`이 불맛은 진짜네요! 방금 식은 화산석입니다. 아직 만지지는 마세요.`,x:`불이 약해요. 저는 눈썹이 다 타야 만족해서.`},{id:`wood`,n:`산신령`,m:`wood`,at:9,o:`삼백 년 만에 내려왔느니라. 버스 카드가 안 찍히더라.`,y:`허허, 산이 다 조용해지는 맛이로다. 벼락 맞은 대추나무를 주마. 나도 같이 맞았다.`,x:`삼백 년 뒤에 다시 오마. 그땐 잘하자.`},{id:`moon`,n:`달에서 온 손님`,m:`moon`,at:11,o:`달에는 떡밖에 없어요. 토끼가 맨날 떡만 쳐요.`,y:`달까지 포장해 주세요! 대신 달을 조금 떼어 드릴게요. 티 안 나요.`,x:`떡이 나을지도 모르겠어요. 토끼야, 미안.`},{id:`star`,n:`밤하늘 관측자`,m:`star`,at:13,o:`오늘 밤 이 지붕 위로 별이 떨어진다는 계산이 나왔소. 보험은 들었소?`,y:`계산이 맞았군. 별은 이 접시에 떨어졌소. 이건 진짜 별똥별이오. 똥은 아니오.`,x:`계산이 틀렸나. 더하기를 뺐군.`},{id:`plume`,n:`은둔한 왕`,m:`plume`,at:15,o:`왕관을 내려놓은 날부터 아무 맛도 못 느꼈다. 코가 막힌 걸 수도 있다.`,y:`…다시 살고 싶어지는 맛이다. 봉황 깃털을 받아라. 봉황은 지금 대머리다.`,x:`아직은 재 맛이구나. 아, 코가 막혔다.`},{id:`scale`,n:`용궁의 사신`,m:`scale`,at:17,o:`용왕께서 입맛을 잃으셨소. 토끼 간은 토끼가 안 준다 하오.`,y:`용왕께서 일어나셨소! 비늘 한 장 드리겠소. 떼면서 좀 우셨소.`,x:`이걸로는 용궁에 못 돌아가오. 물도 무섭고.`}],b=`0 어묵탕 mu|1 떡볶이 pa|2 파전 pa|3 잔치국수 hobak|26 라면 baechu|25 김밥 oi|22 계란말이 carrot|20 순대 gogi|23 닭꼬치 gogi|21 튀김 모둠 goguma|24 호떡 goguma|27 붕어빵 mu
4 김치찌개 baechu|7 된장찌개 hobak|5 제육볶음 gogi|6 칼국수 hobak|32 만두 baechu|31 짜장면 onion|34 김치볶음밥 baechu|29 비빔밥 carrot|28 돈가스 gogi|33 순두부찌개 onion|30 고등어구이 mu|35 삼겹살 gogi
8 갈비찜 carrot|10 전복구이 salmon|11 궁중 냉면 oi|38 잡채 onion|43 약과 peach|40 떡갈비 steak|36 삼계탕 pa|42 연잎밥 mu|39 육회 steak|9 신선로 hobak|37 구절판 oi|41 간장게장 lob
12 한우 스테이크 steak|46 파스타 lob|47 연어 스테이크 salmon|14 트러플 비빔밥 truf|49 송로버섯 수프 truf|44 모둠 초밥 salmon|45 오리 통구이 steak|51 초콜릿 케이크 berry|50 양갈비 steak|13 랍스터 구이 lob|48 킹크랩 찜 lob|15 캐비아 어란 salmon
16 별빛 국수 star|17 구름 만두 baechu|52 무지개 초밥 salmon|18 달 떡국 pa|55 은하수 빙수 star|56 번개 꼬치 steak|58 천도복숭아 peach|57 불꽃 전골 drag|59 달빛 케이크 berry|53 용의 알찜 drag|54 봉황 통구이 steak|19 천상의 한 상 lob`.split(`
`).map(e=>e.split(`|`).map(e=>{let t=e.match(/^(\d+) (.+) (\w+)$/);return{id:+t[1],n:t[2],ing:t[3]}})),x=[{n:`노말`,x:1,c:`#e9e4d8`},{n:`레어`,x:3,c:`#4db2ff`},{n:`에픽`,x:10,c:`#c878ff`},{n:`레전드`,x:50,c:`#ffbe3c`}],S=[{n:`포장마차`,x:1,rival:{id:`r1`,n:`강철수`,t:`골목을 삼킨 프랜차이즈 사장`,p:105,a:`포장마차? 여긴 내일부터 내 가게 주차장이야. 차는 아직 없어.`,w:`무슨 칼이 저래… 좋아, 골목 자리는 네가 써. 주차장은 취소야.`,l:`연습이나 더 하고 와. 나는 점심 먹고 올게.`}},{n:`골목 식당`,x:2.2,rival:{id:`r2`,n:`백사부`,t:`칼 하나로 오십 년`,p:640,a:`그 칼… 자네가 왜 들고 있나. 중고로 샀나?`,w:`달빛이 주인을 골랐구먼. 한옥 열쇠를 주겠네. 문은 원래 안 잠겨 있네.`,l:`칼이 아깝군. 내 무릎도 아프고.`}},{n:`달빛 한옥`,x:5,rival:{id:`r3`,n:`서리안`,t:`별 세 개를 거절한 셰프`,p:4600,a:`감으로 하는 요리는 질색이에요. 저는 소금도 알갱이로 세요.`,w:`계산할 수 없는 맛이네요. 계산기를 먹어 버렸어요. 제 주방을 쓰세요.`,l:`예상 범위 안이에요. 소수점까지요.`}},{n:`호텔 최상층`,x:12,rival:{id:`r4`,n:`미식 황제`,t:`한 번도 맛있다고 한 적 없는 남자`,p:33e3,a:`맛있는 음식은 세상에 없다. 덜 맛없는 음식이 있을 뿐.`,w:`…맛있다. 아니, 혀가 실수했다. …한 그릇 더. 구름 위로 가라. 그 사람이 기다린다.`,l:`맛없다. 다 먹긴 했다.`}},{n:`구름 위 달빛식당`,x:28,rival:{id:`r5`,n:`가면 셰프`,t:`아무도 얼굴을 모른다`,p:21e4,a:`그 칼, 많이도 깨 먹었구나. 어디 솜씨 좀 보자. 가면 때문에 앞은 잘 안 보인다만.`,w:``,l:`아직이다. 천천히 오너라. 밥은 먹고 다니고.`}}],C=[[1,`막내`],[5,`설거지 요정`],[10,`파 썰기 반장`],[18,`간 보는 사람`],[28,`국자 든 실세`],[40,`명장(자칭)`],[55,`명장(진짜)`],[75,`전설`]],w={start:[[``,`할머니가 사라진 밤, 달빛식당의 불이 꺼졌다.`],[``,`남은 것은 포장마차 한 대와 녹슨 식칼 한 자루, 그리고 전기 요금 고지서.`],[`kn`,`…야. 그렇게 쥐면 손 베인다.`],[`me`,`칼이… 말을 해?`],[`kn`,`너도 하잖아.`],[`kn`,`나도 한때는 이름 있는 칼이었다. 두 글자였나, 열두 글자였나.`],[`kn`,`나를 갈아라. 기억이 돌아오면 네 할머니가 어디로 갔는지도 떠오를 거다. 아마도.`]],s1:[[`kn`,`골목이라. 기름 냄새가 배어 있군. 좋은 자리다.`],[`me`,`백사부라는 분이 너를 알아보는 눈치던데.`],[`kn`,`…내가 돈을 빌렸나? 기억이 안 난다. 더 갈아 봐라.`]],s2:[[`me`,`이 한옥, 어릴 때 와 본 것 같아.`],[`kn`,`여기가 진짜 달빛식당이었으니까. 네 할머니는 저 장독대 앞에서 웃었지. 된장은 상했었고.`]],s3:[[`kn`,`높군. 여기서는 온 도시가 상차림처럼 보여.`],[`me`,`할머니도 여기 왔었을까?`],[`kn`,`왔었다. 황제가 그 앞에서 딱 한 번, 숟가락을 두 번 들었지. 한 번은 떨어뜨려서.`]],s4:[[`me`,`구름 위에 진짜 식당이 있었어…`],[`kn`,`달이 가깝다. 마지막으로 한 번만 더, 끝까지 갈아 다오.`]],end:[[`r5`,`…칼 쥐는 법이 나를 똑 닮았구나.`],[`me`,`할머니? 가면은 왜 썼어요?`],[`r5`,`구름 위는 햇볕이 세더라.`],[`r5`,`세상에서 제일 맛있는 걸 찾아 나왔는데, 아무리 해도 모자라더라. 이제 알겠다. 네가 해 준 밥이 없었던 거야.`],[`kn`,`그래서 내가 데려왔지. 길을 잃은 건 아니다. 구경한 거다.`],[``,`그날 밤, 달빛식당에 다시 불이 켜졌다.`]]},T={keep:[`방금은 연습이었다.`,`바람이 불었다.`,`망치가 먼저 쳤다.`,`네 손이 미끄러웠다. 나는 봤다.`,`괜찮다. 돈은 또 벌면 된다. 네가.`,`나 졸고 있었다.`,`옆집이 시끄러워서 집중이 안 됐다.`,`그래도 사진은 잘 나왔다.`,`방금 거 못 본 걸로 하자.`,`나 오늘 생일인데.`,`이건 실패가 아니라 예고편이다.`,`돈이 사라진 게 아니다. 추억이 됐다.`,`이 요일에는 원래 안 된다.`,`엄마한테는 비밀로 하자.`,`소리만 들으면 성공이었는데.`,`와이파이가 약했다.`,`한 번만 더 하면 될 것 같지? 나도.`],down:[`한 걸음 물러난 거다. 멋있게 뛰려고.`,`엘리베이터를 잘못 눌렀다.`,`올라올 때 본 풍경, 한 번 더 보자.`,`떨어진 게 아니라 마중 나온 거다.`,`아래층에 두고 온 게 있었다.`,`중력 탓이다.`],brk:[`나는 괜찮다. 열두 조각일 뿐이다.`,`지금 말하는 건 손잡이다.`,`퍼즐 좋아하냐?`,`이제 나는 세트 상품이다.`,`바닥 조심해라. 거기 나다.`],save:[`휴. 나 방금 유서 쓰고 있었다.`,`봤냐? 나 안 죽었다.`,`심장 떨어질 뻔. 심장은 없지만.`],up:[`봤냐? 봤냐고.`,`방금 거 녹화했지?`,`나 지금 좀 잘생겼다.`,`거울 좀 가져와라.`,`박수 안 치냐?`,`이 맛에 맞는다.`,`실력이다. 운이라고 하지 마라.`,`한 번 더? 나 지금 느낌 왔다.`,`옆집 칼한테 자랑하고 온다.`,`소름. 나 피부도 없는데.`],hit:[`아야.`,`시원하다.`,`거기 말고 옆에.`,`오, 거기.`,`살살 좀.`,`더 세게.`,`마사지냐?`,`간지럽다.`,`크으.`],miss:[`빗나갔다.`,`모루를 쳤다.`,`모기 잡았냐?`,`눈 감고 치냐?`,`허공이 아프대.`,`방금 뭐 했냐.`],almost:[`하나! 하나 모자랐다!`,`거의 됐는데. 거의는 안 된 거다.`,`아까 그 한 번만 맞았어도.`],big:[`세 번 다 맞았다! 나 지금 소름 돋았다. 피부는 없다.`,`두 계단 뛰었다. 무릎은 괜찮다. 없으니까.`,`너 혹시 전생에 망치였냐?`],poor:[`돈이 없다고? 나를 팔 생각은 하지 마라.`,`지갑이 가볍네. 나처럼.`,`외상은 안 된다. 망치가 싫어한다.`],idle:[`지금 쉬는 거 아니지?`,`나는 칼집 세우는 중이다. 누웠다고 하지 마라.`,`재료가 시들겠다.`,`너 방금 다른 게임 하고 왔지.`,`손님보다 내가 더 배고프다.`,`심심한데 나 좀 갈아라.`]},E=[[5,`맛있어서 화가 남`],[1,`너무 빨리 없어짐. 제가 먹긴 했는데`],[5,`할머니 맛이에요. 저희 할머니는 요리 못 하세요`],[5,`먹고 키가 컸어요. 신발 바꿈`],[1,`화장실 물어봤는데 칼이 대답함`],[5,`칼이 저보고 편식하지 말래요`],[5,`다이어트는 내일부터. 어제도 그랬음`],[1,`맛집이라 해서 왔는데 진짜 맛집이라 당황`],[5,`엄마 미안. 여기가 더 맛있어`],[5,`강아지도 맛있대요. 저희 집은 고양이인데`],[2,`소문나면 자리 없을까 봐 별 두 개만`],[5,`숟가락까지 먹을 뻔`],[5,`시험 망했는데 국물이 위로해 줌`],[1,`입맛만 높아졌어요. 책임지세요`],[5,`뭘 시켰는지 기억 안 남. 맛있었던 것만 기억남`],[4,`별 하나는 제 마음속에`],[5,`후기 쓰려고 또 왔습니다. 네 번째`],[3,`친구가 한 입만 해서 별 뺌`],[5,`맛에 눈물이. 아니 양파였네요`],[5,`사장님 번창하지 마세요. 저만 알고 싶음`],[1,`주차하다 긁음. 음식은 맛있음`],[5,`울면서 먹었는데 더 달라는 줄 아심`],[5,`젓가락이 저절로 움직였습니다. 무서웠어요`],[1,`제가 만든 것보다 맛있어서 기분 나쁨`],[5,`한 그릇 먹고 두 그릇 후회함. 안 시킨 두 그릇`],[4,`요리사님 눈에서 빛이 나요. 진짜로 나요`],[5,`여기서 프러포즈했어요. 국밥한테`],[3,`배부른데 왜 또 시켰는지 모르겠음`],[5,`아빠가 맛있다고 함. 창사 이래 처음`],[1,`칼이 저한테 반말함. 근데 맛있음`]],D=[`옆 건물 3층에서 박수가 터졌다`,`할아버지가 벌떡 일어났다. 원래 서 계셨다`,`손님이 전생을 봤다. 전생에도 단골이었다`,`접시가 고맙다고 인사했다`,`지나가던 비둘기가 줄을 섰다`,`냄새만 맡은 사람이 계산하고 갔다`,`UFO가 포장 주문을 넣었다`,`감자가 자기도 썰어 달라고 한다`,`손님이 그릇에 절했다. 그릇도 절했다`,`손님 셋이 동시에 개명했다`],O={p:.025,x:7,c:`#ff7ac8`,L:[[60,`공기밥`,`공기만 들어 있다. 남기는 사람이 없다`],[61,`진짜 칼국수`,`칼이 들어 있다. 꺼내 달라고 한다`],[62,`진짜 붕어빵`,`붕어가 억울한 표정이다`],[63,`곰탕`,`곰이 목욕 중이다. 문 닫아 달라고 한다`],[64,`벽돌 스테이크`,`굽기는 어떻게 해 드릴까요. 바싹이요`],[65,`민트초코 떡볶이`,`가족이 둘로 갈라졌다`],[66,`고등어 케이크`,`생일인 사람이 울었다. 기뻐서는 아니다`],[67,`계란 찜질방`,`식혜 한 잔 추가요`]].map(e=>({id:e[0],n:e[1],t:e[2]}))},k={cook:[`간이 딱 맞는`,`감칠맛 도는`,`침 고이는`,`혀가 기절하는`],big:[`운 좋은`,`대박 냄새 나는`,`줄 세우는`,`건물주 만드는`],twin:[`손 빠른`,`눈보다 빠른`,`잔상이 남는`,`분신술 쓰는`],luck:[`느낌 좋은`,`조상님이 돕는`,`별자리가 밀어주는`,`우주가 편드는`],safe:[`고집 센`,`맷집 좋은`,`안 죽는`,`죽었다 깨어난`],guest:[`소문난`,`사진 찍히는`,`전국구`,`외계인도 아는`],duel:[`말싸움 좀 하는`,`눈싸움 이기는`,`아무도 못 말리는`,`이름만 들어도 우는`],staff:[`잔소리하는`,`사장님 같은`,`월급 주는`,`칼퇴시켜 주는`]},A=[`녹슨 식칼`,`식칼`,`무쇠칼`,`회칼`,`얼음 칼`,`중식도`,`벼락 칼`,`달의 칼`,`운석 칼`,`봉황도`,`청룡도`,`언월도`,`방천극`,`구환도`,`사모`,`용봉도`,`월식검`,`이름 없는 빛`],j=[{id:`jan`,n:`골목 어르신`,at:0,w:10,p:24,x:1,d:`느긋하게 기다린다`,in:[`천천히 해. 나도 천천히 왔어.`,`늘 먹던 거. 처음 왔지만.`,`무릎이 비 온대.`],ok:[`내가 젊었을 땐 이 맛이 없었지. 다행이야.`,`잘 먹었네. 숟가락은 내가 가져가네.`,`쇳조각 하나 주웠는데 자네 쓰게.`],no:[`허허, 다음 생에 보세.`],st:[`사실 이 골목 이름이 어르신 별명이다. "꺾이는 길."`,`어르신은 바둑을 둔다. 상대는 비둘기다. 전적은 비밀이다.`,`비둘기가 가게 앞에 줄을 섰다. 어르신이 소문을 냈다.`,`젊을 때 달빛식당에서 설거지를 했다고 한다. 접시 값은 아직 갚는 중이다.`,`어르신이 접시 값을 다 갚았다. 새 접시로 축하했다. 하나 깨뜨렸다.`]},{id:`stu`,n:`수험생`,at:0,w:9,p:17,x:1,d:`공부하느라 조용하다`,in:[`단어 하나만 더 외우고요. apple.`,`문제: 배고프다. 답: 네.`,`엄마가 여기서 공부하래요.`],ok:[`맛있음을 외웠어요.`,`이거 시험에 나오나요?`,`국물까지가 시험 범위죠.`],no:[`시간이 다 됐어요. 시험도 이래요.`],st:[`3년째 고3이라고 한다. 본인은 "장기 프로젝트"라고 부른다.`,`필통에서 젓가락이 나왔다. 샤프는 냉장고에 있다.`,`모의고사 날에도 왔다. 시험은 어떡했냐고 묻자 국물을 마셨다.`,`합격했다. 운전면허 필기다.`,`요리사가 되겠다고 한다. 칼이 "나부터 이겨 봐라"라고 했다.`]},{id:`kim`,n:`김대리`,at:6,w:6,p:6.5,x:3,tag:`급함 ×3`,d:`금방 나가지만 값을 <b>세 배</b> 준다`,in:[`점심시간 7분 남았습니다!`,`회의 중입니다. 저만 여기 있습니다.`,`부장님보다 먼저요!`],ok:[`3분 만에 먹기, 신기록입니다.`,`넥타이까지 먹을 뻔했습니다.`,`이 영수증은 회의비입니다.`],no:[`회의가 저를 부릅니다…`,`편의점으로 후퇴합니다.`],st:[`명함을 받았다. 앞면은 김대리, 뒷면은 김치찌개 맛집 지도다.`,`오늘은 넥타이를 안 맸다. 부장님이 휴가다.`,`김대리가 부장님을 데려왔다. 부장님은 "제가 김부장인데요"라고 했다. 형제였다.`,`승진했다. 김과장이 아니라 김대리대리다.`,`퇴사했다. 다음 날 똑같은 시간에 왔다. 습관이라고 한다.`]},{id:`kio`,n:`키오스크`,at:14,w:4,p:13,x:3,tag:`세 그릇`,d:`포장 <b>세 그릇</b>을 한 번에 시킨다`,in:[`주문하시겠습니까? 아, 제가 손님입니다.`,`포장. 포장. 포장.`,`화면을 눌러 주세요. 거기 말고요.`],ok:[`영수증은 제 얼굴에서 나옵니다.`,`맛있음이 정상 처리되었습니다.`,`포인트 적립은 마음에 하겠습니다.`],no:[`시간이 초과되어 처음으로 돌아갑니다.`],st:[`햄버거 가게에서 일한다. 점심은 여기서 먹는다.`,`세 그릇을 어디로 먹는지 아무도 모른다. 카드 넣는 데라는 말이 있다.`,`어르신이 주문을 못 해서 키오스크가 대신 해 줬다. 자기한테 했다.`,`재부팅하러 왔다가 단골이 되었다. 어제 기억은 없지만 입맛은 남았다.`,`화면에 처음으로 웃는 얼굴이 떴다. 고장이 아니라고 한다.`]},{id:`ath`,n:`운동부`,at:26,w:2.4,p:13,x:1,tag:`단체`,d:`빈자리를 모두 채우고 <b>같은 요리</b>를 시킨다`,in:[`하나! 둘! 배고프다!`,`주장이 사는 겁니다!`,`줄넘기하고 왔습니다!`],ok:[`잘 먹겠습니다! 이미 다 먹었습니다!`,`그릇 들고 스쿼트해도 됩니까!`,`셋! 넷! 한 그릇 더!`],no:[`뛰어서 다른 데 가겠습니다!`],st:[`무슨 운동부냐고 물었다. 아직 안 정했다고 한다.`,`숟가락 들기 대회에서 준우승했다. 우승은 어르신이다.`,`코치가 식단을 짜 왔다. 여섯 끼 모두 이 가게다.`,`첫 경기에서 졌다. 상대 팀이 밥을 샀다. 이긴 기분이라고 한다.`,`전국 대회에 나간다. 종목은 "다 같이 먹기"다.`]},{id:`wav`,n:`결정 못 하는 손님`,at:40,w:4,p:20,x:2,tag:`자꾸 바꿈 ×2`,d:`주문이 자꾸 바뀐다. 다른 손님과 <b>같아질 때</b> 노려라`,in:[`이걸로 할게요. 아니다.`,`짬뽕이요. 아, 여기 없죠.`,`저 결정했어요. 거의요.`],ok:[`사실 다른 거 먹고 싶었는데 이게 더 맛있네요.`,`맞아요, 이거였어요. 아마도.`,`다음엔 저걸로… 아니 이걸로.`],no:[`나갈까요, 말까요. 나갈게요. 잠깐만요.`],st:[`이름을 물었더니 두 개를 말했다. 고르는 중이다.`,`머리 색을 못 골라서 다 했다.`,`동전을 던져 정하기로 했다. 동전 고르는 데 20분 걸렸다.`,`소개팅 상대도 여기로 데려왔다. 상대도 못 고르는 사람이었다. 아직 앉아 있다.`,`둘이 결혼한다. 날짜는 못 정했다.`]},{id:`muk`,n:`먹방러`,at:60,w:1.7,p:12,x:1,tag:`소문냄`,d:`먹고 나면 소문이 나서 잠깐 모든 값이 <b>두 배</b>`,in:[`여러분, 여기 진짜예요. 광고 아니에요.`,`한 입만. 한 입이 커요.`,`화면 밖에서도 배고파요.`],ok:[`구독자님들 지금 달려오고 계세요!`,`이 소리 들리세요? 바삭.`,`오늘 조회 수는 사장님 거예요.`],no:[`방송 사고입니다, 여러분.`],st:[`구독자가 열한 명이다. 열 명은 본인 계정이다.`,`바삭 소리를 녹음해 갔다. 자장가로 쓴다고 한다.`,`한 입만 먹겠다더니 냄비째 갔다. 한 입은 맞았다.`,`구독자 백만을 찍었다. 구독 단추를 고양이가 눌렀다고 한다.`,`마지막 방송이라고 울었다. 다음 날 2부가 올라왔다.`]},{id:`thf`,n:`먹튀`,at:85,w:2.4,p:15,x:0,tag:`수상함`,d:`먹고 도망간다. <b>눌러서 잡으면</b> 값을 여섯 배 받는다`,in:[`저 지갑 있어요. 안 물어보셨지만.`,`출입문이 어느 쪽이죠? 그냥요.`,`신발 끈은 묶고 먹겠습니다.`],ok:[`잡혔네. 달리기엔 배가 불렀어.`,`계산하려고 뛴 겁니다!`,`다음엔 덜 먹고 뛰겠습니다.`],no:[`오늘은 몸이 무겁네.`],st:[`도망가다 지갑을 떨어뜨렸다. 안에는 우리 가게 쿠폰이 있었다.`,`이번엔 돈을 놓고 도망갔다. 습관이라고 한다.`,`잡고 보니 육상 선수였다. 등번호는 "외상"이다.`,`운동부가 스카우트하러 왔다. 도망갔다.`,`이제는 계산하고 도망간다. 안 뛰면 소화가 안 된다고 한다.`]},{id:`cri`,n:`별점 평가원`,at:120,w:2,p:16,x:12,tag:`레어면 ×12`,d:`<b>레어</b> 이상이 나오면 열두 배, 아니면 한 푼도 안 준다`,in:[`저는 혀에 보험을 들었습니다.`,`물 온도가 4도군요. 합격.`,`평범하면 계산하지 않습니다.`],ok:[`…별 다섯. 여섯 개째는 제가 그렸습니다.`,`혀가 기립 박수를 치는군요.`,`수첩에 침이 떨어졌습니다.`],no:[`평범하군요. 평범한 건 집에도 있습니다.`,`제 시간도 요리입니다.`],st:[`수첩을 몰래 봤다. 온통 "배고프다"라고 적혀 있었다.`,`별을 아끼는 이유를 물었다. 별 스티커를 자기 돈으로 산다고 한다.`,`어머니 음식에 별 세 개를 줬다가 일주일을 굶었다고 한다.`,`별 다섯을 주고 울었다. 스티커가 다 떨어졌다.`,`평가원을 그만두고 매일 온다. 이제는 그냥 맛있다고만 한다.`]},{id:`own`,n:`건물주`,at:170,w:.9,p:8,x:8,tag:`큰손 ×8`,d:`드물게 오지만 값을 <b>여덟 배</b> 준다`,in:[`이 건물도 내 거였나? 맞네.`,`메뉴판 말고 가게를 주시오.`,`잔돈은 됐소. 큰돈도 됐소.`],ok:[`월세를 깎아 주고 싶어지는 맛이군. 싶기만 하오.`,`맛있군. 이 그릇도 사겠소.`,`엘리베이터를 하나 놔 드리지.`],no:[`바쁘오. 월세 받는 날이라.`],st:[`옆 건물, 뒤 건물, 앞 건물이 모두 이 사람 것이다. 집은 월세다.`,`금니인 줄 알았는데 몸이 다 금이었다.`,`선글라스를 벗었다. 안에 선글라스가 또 있었다.`,`이 가게를 사겠다고 했다. 칼이 "나는 별매다"라고 했다.`,`처음으로 설거지를 해 봤다고 한다. 접시를 샀다.`]},{id:`aln`,n:`외계인`,at:240,w:1.8,p:15,x:1,tag:`등급 한 칸 위`,d:`함께 나가는 요리의 등급을 <b>한 칸</b> 올려 준다`,in:[`지구의 국물을 내놓아라. 부탁이다.`,`우리 별에는 젓가락이 하나다.`,`주차는 구름에 했다.`],ok:[`침략을 미루기로 했다.`,`이 맛을 본부에 보고했다. 본부가 온다. 줄 서러.`,`더듬이가 저절로 춤을 춘다.`],no:[`3분에 200광년을 간다. 여기는 느리다.`],st:[`지구를 조사하러 왔다. 지금까지 국밥만 조사했다.`,`비행접시를 물려 왔다. 설거지해 달라는 뜻이었다.`,`고향 별에 분점을 내자고 한다. 배달 거리 200광년.`,`대장이 화가 나서 왔다. 두 그릇 먹고 갔다.`,`지구 침략 계획서를 두고 갔다. 뒷면에 요리법을 적어 달라고 한다.`]},{id:`rea`,n:`저승사자`,at:320,w:1.2,p:18,x:2,top:6,gap:1800,tag:`부적 줌`,d:`만족하면 <b>보호 부적</b>을 주고 간다`,in:[`명부에 이 집이 있더군. 맛집 명부.`,`데리러 온 것 아니오. 먹으러 왔소.`,`갓은 벗지 않겠소. 머리가 눌렸소.`],ok:[`그 칼, 아직 갈 때가 아니라고 적어 두지.`,`저승에는 배달이 안 되어서.`,`열 살은 더 살겠군. 나는 이미 죽었지만.`],no:[`…다음에 데리러 오지. 농담이오.`],st:[`검은 옷이 다섯 벌이다. 국물이 튀어도 안 보여서라고 한다.`,`명부를 두고 갔다. 식당 이름만 천 개 적혀 있었다.`,`휴가를 냈다고 한다. 그날은 아무도 안 죽었다.`,`염라대왕이 포장을 부탁했다. 보냉 가방을 들고 왔다.`,`깨진 칼을 보더니 "이건 내 담당이 아니오"라며 부적을 붙였다.`]}],ee=[5,20,60,150,400],M=[1,1.5,2.5,4],te=[{id:`feat`,n:`오늘의 특선`,t:`# 값 네 배`,feat:4},{id:`pay`,n:`월급날`,t:`모든 손님이 값을 1.5배로 낸다`,tip:1.5},{id:`rain`,n:`소나기`,t:`비를 피하려고 손님이 두 배로 빨리 온다`,gap:.5},{id:`camp`,n:`전지훈련`,t:`운동부가 자꾸 단체로 온다`,w:{ath:6},at:26},{id:`tv`,n:`방송 촬영`,t:`레어 이상이 나올 확률 두 배`,lk:2},{id:`lazy`,n:`느긋한 일요일`,t:`손님이 두 배로 오래 기다린다`,pat:2},{id:`rich`,n:`건물주 모임`,t:`건물주가 자주 온다`,w:{own:9},at:170},{id:`run`,n:`먹튀 주의보`,t:`먹튀가 자주 온다. 잡으면 열두 배`,w:{thf:5},run:12,at:85},{id:`junk`,n:`고물상 오는 날`,t:`쇳조각이 세 배로 나온다`,iron:3,low:10},{id:`mart`,n:`재료 장날`,t:`강화 재료를 가진 손님이 빨리 온다`,sp:.6,top:3},{id:`join`,n:`합석 환영`,t:`같은 주문을 모아 내면 두 배 더`,set:2},{id:`fame`,n:`먹방 대회`,t:`먹방러가 자주 와서 소문을 낸다`,w:{muk:5},at:60}],ne=[{n:`예리함`,f:e=>`요리 값 +${e}%`,y:`한칼형`,d:`단칼에 끝낸다`,c:`#ffe9b0`},{n:`손속도`,f:e=>`한 그릇 더 나올 확률 ${Math.round(e*.4)}%`,y:`속사형`,d:`눈보다 빠르다`,c:`#8fe6ff`},{n:`행운`,f:e=>`레어 이상 확률 +${e}%`,y:`대박형`,d:`썰면 뭔가 터진다`,c:`#ffd34d`},{n:`매력`,f:e=>`손님이 값을 ${Math.round(e*.5)}% 더 낸다`,y:`인기형`,d:`칼을 보러 온다`,c:`#ff9ac6`},{n:`단단함`,f:e=>`깨질 때 ${Math.round(e*.25)}% 버틴다`,y:`통뼈형`,d:`도마가 먼저 쪼개진다`,c:`#b9d0e6`},{n:`승부욕`,f:e=>`대결 요리력 +${e}%`,y:`싸움꾼형`,d:`채소와도 싸운다`,c:`#ff7a5c`}],N=[{n:`F`,q:0,x:.8,c:`#9aa0aa`},{n:`E`,q:13,x:1,c:`#c79a6a`},{n:`D`,q:22,x:1.2,c:`#8fb98a`},{n:`C`,q:32,x:1.5,c:`#58c87c`},{n:`B`,q:42,x:2.2,c:`#4db2ff`},{n:`A`,q:54,x:3.5,c:`#c878ff`},{n:`S`,q:66,x:6,c:`#ffb72e`},{n:`SS`,q:78,x:15,c:`#ff6a3c`},{n:`SSS`,q:95,x:100,c:`#ff5ad2`}],re=[{n:`보통`,p:60,u:-2/3,x:1,c:`#b7a88e`},{n:`쑥쑥`,p:25,u:1/3,x:2,c:`#8fe08a`},{n:`폭풍`,p:11,u:.7/3,x:4,c:`#4db2ff`},{n:`떡상`,p:4,u:.1,x:20,c:`#ff5ad2`}],ie=[1,2,3,4],ae=[`등급? 그런 건 썰면서 정하는 거다.`,`벌써 두 번 썰었다. 못 봤지?`,`오늘 운세 봤다. 대박이래.`,`사진은 왼쪽에서 찍어 줘.`,`떨어뜨려 봐라. 바닥이 다친다.`,`옆 가게 칼 나오라 그래.`],oe=[`봤냐? 이게 원래 나다.`,`나도 내가 이럴 줄 몰랐다.`,`그때 팔았으면 울었다.`,`지금 나 사려면 늦었다.`],se=[[`나 이래 봬도 칼이다.`,`못 썬다. 대신 말은 잘한다.`],[`꽝은 아니다. 거의 꽝이다.`,`쓰다 보면 정든다.`],[`무난하다. 라면 물 같은 칼이다.`,`반에서 중간은 한다.`],[`꽤 괜찮은데? 나 말이다.`,`엄마 친구 아들 정도는 된다.`],[`오, 손잡이부터 다르다.`,`이웃집에서 빌리러 오겠다.`],[`나를 팔 생각이면 두 번 생각해라.`,`도마가 긴장하고 있다.`],[`눈부시지? 선글라스 껴라.`,`파가 스스로 누웠다.`],[`박물관에서 전화가 왔다.`,`숨 쉬었는데 무가 썰렸다.`],[`…세상이 조용해졌다. 내가 나왔다.`,`백 년에 한 번이다. 오늘이다.`]],t=e({CHOPS:()=>5,DUEL:()=>Cr,FULL:()=>15,G0:()=>5,GAP:()=>le,GR:()=>_e,GUEST_EVERY:()=>7,HEAT:()=>4,HEATX:()=>400,IRMAT:()=>100,IRSH:()=>20,LUCKT:()=>240,MAX:()=>tn,MELT_AT:()=>10,MORET:()=>900,NEWFOOD:()=>8,REROLL:()=>3,SCAP:()=>rr,SELL_AT:()=>5,SLOTS:()=>5,STARM:()=>30,STARUP:()=>20,STONE:()=>20,SWAP:()=>5,SX:()=>be,auto:()=>Ct,away:()=>ti,base:()=>en,best:()=>dt,bonds:()=>he,born:()=>ye,buyTool:()=>En,canForge:()=>cn,canMore:()=>dn,canSwap:()=>xn,chance:()=>on,chefLv:()=>pe,cook:()=>hr,cost:()=>rn,daily:()=>oi,dailyRival:()=>si,dailyWin:()=>ci,dish:()=>gr,duelOdds:()=>Er,duelPow:()=>Tr,duelWin:()=>ei,fill:()=>wn,fillN:()=>Cn,finish:()=>pn,fix:()=>nt,food:()=>_t,foodAt:()=>yt,forge:()=>hn,fresh:()=>de,give:()=>Tn,gold:()=>ri,grow:()=>we,guardN:()=>mn,guest:()=>vr,guestDue:()=>_r,guestN:()=>xr,happy:()=>br,hasKnife:()=>mt,heat:()=>an,ironSh:()=>vn,ironSwap:()=>bn,ironToSh:()=>yn,knives:()=>pt,known:()=>gt,lacks:()=>sn,log:()=>ht,luck:()=>wt,luckP:()=>Ce,melt:()=>mr,meltOf:()=>pr,menuX:()=>xt,more:()=>fn,nick:()=>ft,opt:()=>ot,optRange:()=>ct,optX:()=>st,ovr:()=>et,pages:()=>vt,pass:()=>fe,power:()=>ge,price:()=>St,raw:()=>Te,record:()=>or,regs:()=>bt,reroll:()=>sr,rival:()=>wr,rollOpt:()=>lt,sell:()=>fr,sellMat:()=>dr,sellPrice:()=>ar,sellSh:()=>lr,serve:()=>Sr,slotP:()=>P,slotsAt:()=>rt,soulOf:()=>nr,spare:()=>_n,st:()=>Ee,starOf:()=>ir,starPct:()=>Se,starX:()=>xe,start:()=>ln,stats:()=>F,style:()=>tt,sumHits:()=>un,swap:()=>gn,takeOpt:()=>cr,taste:()=>yr,tierOf:()=>I,title:()=>me,today:()=>ai,tough:()=>Et,twice:()=>Tt,up3:()=>ue,upCost:()=>nn,val:()=>it,wantN:()=>Sn,won:()=>ii,worth:()=>at}),le=e=>e.top<6?15:e.top<11?30:50,ue=e=>{if(!e.s3){e.s3=1,e.star=(e.star||0)*3;for(let t of[e.best,e.bw])t&&(t.star=(t.star||0)*3);for(let t of e.case||[])t[1]*=3}return e},de=()=>({v:1,s3:1,g:0,l:0,top:0,mat:{},warm:0,br:0,menu:0,staff:0,sign:0,exp:0,shop:0,dish:0,tryN:0,vis:{},gi:4,won:0,use:{charm:1,hold:1,luck:0},job:null,duelDay:``,star:0,soul:0,sold:0,case:[],opt:[],best:null,bw:null,sd:[0,0,0,0,0],cur:0,bk:{},kb:{},od:{},t:0,seen:{},gt:99,lt:0,mt:0,gr:null,srv:0,day:1,mod:``,feat:0,mn:null,dy:{g:0,ok:0,no:0,top:0},rg:{},fs:{},rt:0}),fe=(e,t)=>{e.gt=(e.gt||0)+t,e.lt=(e.lt||0)+t,e.mt=(e.mt||0)+t},pe=e=>1+Math.floor(Math.sqrt(e.exp/6)),me=e=>C.filter(t=>t[0]<=pe(e)).pop()[1],he=e=>Object.values(e.vis).reduce((e,t)=>e+t,0),ge=(e,t=e.l)=>ui[t].p*(1+.02*(pe(e)-1))*(1+.03*e.br)*(1+.01*he(e))*(1+.01*(e.soul||0))*xe(e.star),_e=.77,ve=e=>{let t=[0,0,0,0,0,0].map(()=>.45+1.2*e()*e()+.25*e()),n=t.reduce((e,t)=>e+t)/6;return t.map(e=>e/n)};function ye(e,t=Math.random){return e.tal=ve(t),e.gr=[e.tal.map(e=>e*5)],0}var be=2**(1/3),xe=e=>be**(e||0),Se=e=>20*Math.min(30,e.star||0),Ce=(e,t=Math.min(30,e.star||0))=>{let n=re.map(e=>Math.round((e.p+e.u*t)*10)/10);return n[0]=Math.round((100-n[1]-n[2]-n[3])*10)/10,n},P=(e,t,n=Math.min(30,e.star||0))=>{let r=n/3,i=p[t],a=Math.min(80,Math.round(i[3]*(1+.05*r)+(i[3]<5?.2*r:0))),o=Math.min(100-a,Math.round(i[2]*(1+.04*r))),s=Math.min(100-a-o,i[1]);return[100-a-o-s,s,o,a]};function we(e,t=Math.random,n){let r=e.tal.reduce((e,t)=>e+t)/6,i=t()*100,a=0;if(n===void 0){let t=Ce(e);for(;a<3&&(i-=t[a])>=0;)a++}else a=n;let o=Math.floor(t()*6),s=e.tal.map(e=>e/r*(.7+.6*t())),c=s.reduce((e,t)=>e+t)/6,l=s.map((e,t)=>(.75*e/c+(t===o?1.5:0))*_e*re[a].x);for(e.gr.length=Math.min(e.gr.length,e.l);e.gr.length<e.l;)e.gr.push(e.tal.map(e=>e/r*_e));return e.gr.push(l),a}var Te=(e,t,n=e.l)=>{let r=0;if(e.gr)for(let i=0;i<=n&&i<e.gr.length;i++)r+=e.gr[i][t];return r},Ee=(e,t,n)=>Math.min(99,Math.round(Te(e,t,n))),F=(e,t)=>[0,1,2,3,4,5].map(n=>Ee(e,n,t)),et=(e,t=e.l)=>Math.min(99,Math.round(F(e,t).reduce((e,t)=>e+t)/6+e.opt.slice(0,rt(t)).reduce((e,t)=>e+ie[t[1]],0))),I=(e,t)=>{let n=et(e,t),r=0;for(;r<8&&n>=N[r+1].q;)r++;return r},tt=e=>{let t=0;for(let n=1;n<6;n++)Te(e,n)>Te(e,t)&&(t=n);return t},nt=e=>{if(!e.gr){ye(e);let t=e.l;for(e.l=1;e.l<=t;e.l++)we(e);e.l=t}return e},rt=e=>Math.min(5,Math.floor(e/4)),it=(e,t,n)=>h[e[0]].flat?e[2]:(e=>e<10?Math.round(e*10)/10:Math.round(e))(e[2]*(1+f*Math.max(0,n-(t*4+4)))),at=(e,t,n)=>d[e[1]].w*h[e[0]].w*it(e,t,n)/h[e[0]].v[e[1]],ot=(e,t)=>Math.min(h[t].m||1e9,(e.opt||[]).reduce((n,r,i)=>n+(r[0]===t?it(r,i,e.l):0),0)),st=(e,t=e.l)=>1+(e.opt||[]).reduce((e,n,r)=>e+at(n,r,t),0),ct=(e,t,n)=>{let r=h[e],i=r.flat?1:m[n],a=e=>r.flat?e:e<6?Math.round(e*10)/10:Math.round(e);return[a(r.v[t]*i*(r.flat?1:.85)),a(r.v[t]*i*(r.flat?1:1.2))]};function lt(e,t=Math.random,n=e.opt.length,r){let i=P(e,n),a=t()*100,o=0;for(;o<3&&!(a<i[o]);o++)a-=i[o];let s=e.opt.filter((e,t)=>!r||t!==n).map(e=>e[0]),c=Object.keys(h).filter(e=>!s.includes(e)),l=c[Math.floor(t()*c.length)],[u,d]=ct(l,o,n),f=u+(d-u)*t();return[l,o,d<6&&!h[l].flat?Math.round(f*10)/10:Math.round(f)]}var ut=Object.keys(k),dt=e=>e.reduce((e,t)=>!e||t[1]>=e[1]?t:e,null),ft=e=>{let t=dt(e);return t?k[t[0]][t[1]]:``},pt=e=>Object.values(e.kb).reduce((e,t)=>{for(t>>>=0;t;t&=t-1)e++;return e},0),mt=(e,t,n,r)=>(e.kb[t]||0)>>>ut.indexOf(n)*4+r&1,ht=e=>{let t=dt(e.opt);if(!t||e.l<4)return 0;let n=ui[e.l].k;return mt(e,n,t[0],t[1])?0:(e.kb[n]=((e.kb[n]||0)|1<<ut.indexOf(t[0])*4+t[1])>>>0,1)},gt=(e,t=e.shop)=>Math.min(12,4+Math.floor((e.sd[t]||0)/8)),_t=e=>b[e.shop][Math.min(e.cur,11)],vt=e=>Object.values(e.bk).reduce((e,t)=>e+(t&1)+(t>>1&1)+(t>>2&1)+(t>>3&1),0)+Object.keys(e.od||{}).length,yt=(e,t)=>b[e.shop][Math.min(t,11)],bt=e=>Object.values(e.rg).reduce((e,t)=>e+ee.filter(e=>t>=e).length,0),xt=e=>1.16**e.menu,St=e=>ge(e)*(1+ot(e,`cook`)/100)*(1+Ee(e,0)/100)*(1+.01*bt(e))*(1+.005*vt(e))*S[e.shop].x*xt(e),Ct=e=>.3*e.staff*(1+ot(e,`staff`)/100),wt=e=>{let t=1+Ee(e,2)/100;return{good:(.15+.004*e.sign)*t,big:(.03+.002*e.sign)*t+ot(e,`big`)/100,myth:(.003+4e-4*e.sign)*t}},Tt=e=>Math.min(90,ot(e,`twin`)+Math.round(Ee(e,1)*.4)),Et=e=>Math.min(60,ot(e,`safe`)+Math.round(Ee(e,4)*.25)),en=e=>{e=Math.min(20,e);let t=Math.min(19,Math.floor(e)),n=e-t;return ui[t].p*(ui[t+1].p/ui[t].p)**+n*S[(e=>e<4.5?0:e<8.5?1:e<12.5?2:e<16.5?3:4)(e)].x*1.16**(1.25*e)},tn={menu:60,staff:30,sign:20},nn={menu:e=>(3+e.menu*2)*en(e.menu/1.4),staff:e=>(6+e.staff*2.2)*en(e.staff/1.25+.6),sign:e=>(10+e.sign*3)*en(e.sign+1)},rn=(e,t=0)=>l[e]*en(e)*1.6**Math.max(0,e-20)*xe(t),an=(e,t=e.l)=>Math.min(400,(e.pt||{})[t]||0),on=e=>{let[t,n,r,i]=e.star&&e.l<5?[100,0,0,0]:c[e.l],a=t+Math.min(100-t,t*(an(e)+Se(e)+Math.min(100,e.br)+ot(e,`luck`)+(e.use.luck&&e.mat.luck>0?20:0))/100),o=t<100?(100-a)/(100-t):0,s=n,l=r*o,u=i*o;return{all:a,big:s,up:a-s,down:l,brk:u,keep:Math.max(0,100-a-l-u),need:e.l<11?2:3,more:e.l<11?Math.round(a*1.1+12):Math.round(a*10)/10}},sn=e=>Object.entries(v[e.l]||{}).filter(([t,n])=>(e.mat[t]||0)<n).map(([t,n])=>[t,n-(e.mat[t]||0)]),cn=e=>e.l<300&&e.g>=rn(e.l,e.star)&&!sn(e).length;function ln(e,t=Math.random){if(!cn(e)||e.job)return null;delete e.rv;let n=on(e),r=e.l;e.use.luck&&e.mat.luck>0&&e.l&&n.all<100&&e.mat.luck--,e.g-=rn(r,e.star),e.tryN++;for(let[t,n]of Object.entries(v[r]))e.mat[t]-=n;let i=t()*100,a=`keep`;for(let e of[`big`,`up`,`brk`,`down`]){if(i<n[e]){a=e;break}i-=n[e]}let o=(e.tl||={})[r]||=[0,0,0,0,0,0,0],s=a===`up`||a===`big`;o[0]++,o[1]+=n.all/100,o[2]+=s,o[3]+=n.down/100,o[4]+=a===`down`,o[5]+=n.brk/100,o[6]+=a===`brk`,(e.hs||=[]).push([r,Math.round(n.all*100)/100,a]),e.hs.length>20&&e.hs.shift();let c=r<11?{big:3,up:2,keep:1,down:0}[a]:{up:3,keep:2,down:1,brk:0}[a],l=[0,1,2].map(e=>+(e<c));for(let e=2;e>0;e--){let n=Math.floor(t()*(e+1));[l[e],l[n]]=[l[n],l[e]]}return e.job={l:r,w:a,hits:l,more:n.more}}var un=e=>e.hits.reduce((e,t)=>e+t,0),dn=e=>e.job&&e.job.hits.length===3&&e.job.w===`keep`;function fn(e,t=Math.random){if(!dn(e)||!(e.mat.more>0))return null;e.mat.more--;let n=+(t()*100<e.job.more);return e.job.hits.push(n),n&&(e.job.w=`up`),n}function pn(e,t=Math.random,n){let r=e.job;if(!r)return null;e.job=null;let i=r.l,a=un(r),o=r.w,s=ui[i].k;if(o===`up`||o===`big`){e.pt&&delete e.pt[i];let r=F(e),c=I(e),l=et(e),u=0;for(let r=0;r<(o===`big`?2:1)&&e.l<300;r++){e.l++;let r=Ce(e),i=we(e,t,n);if(n===void 0){let t=e.gl||={n:[0,0,0,0],e:[0,0,0,0]};t.n[i]++,r.forEach((e,n)=>t.e[n]+=e/100)}u=Math.max(u,i)}e.warm=0;let d=e.l>e.top;e.top=Math.max(e.top,e.l);let f=[];for(;e.opt.length<rt(e.l);){let n=lt(e,t);e.opt.push(n),f.push(n)}let p=ht(e);return or(e),{r:`up`,nu:p,big:o===`big`,l:e.l,n:a,first:d,opt:f,S0:r,t0:c,v0:l,luck:u,evo:ui[e.l].k!==s}}(e.pt||={})[i]=Math.min(400,an(e,i)+4);let c=i>=4?1+(i>10)+(i>15):0,l=o===`keep`;if(e.mat.shard=(e.mat.shard||0)+c,o===`brk`){let n=mn(i);return e.use.charm&&e.mat.charm>=n?(e.mat.charm-=n,{r:`save`,m:`charm`,sh:c,n:a}):t()*100<Et(e)?{r:`save`,m:`safe`,sh:c,n:a}:(e.rv={l:i,o:e.opt.map(e=>[...e]),w:0},e.l=u(i),e.opt.length=Math.min(e.opt.length,rt(e.l)),e.br++,e.warm=0,e.mat.shard+=4,{r:`brk`,sh:c+4,l:e.l,n:a})}if(o===`down`&&i>u(i)){let t=mn(i);return e.use.hold&&e.mat.hold>=t?(e.mat.hold-=t,{r:`save`,m:`hold`,sh:c,n:a}):(e.l--,{r:`down`,sh:c,l:e.l,n:a})}return{r:`keep`,sh:c,n:a,near:l}}var mn=e=>e<11?1:e<21?2:e<31?3:e<41?4:5,hn=(e,t=Math.random)=>ln(e,t)&&pn(e,t),gn=(e,t,n=1)=>(e.mat.shard||0)<5*n?0:(e.mat.shard-=5*n,e.mat[t]=(e.mat[t]||0)+n,n),_n=e=>Math.max(0,(e.mat.iron||0)-(v[e.l]?.iron||0)),vn=e=>Math.floor(_n(e)/20),yn=e=>{let t=vn(e);return t&&(e.mat.iron-=t*20,Tn(e,`shard`,t)),t},bn=(e,t,n=1)=>_n(e)<100*n?0:(e.mat.iron-=100*n,Tn(e,t,n),n),xn=(e,t)=>t!==`iron`&&((e.mat.shard||0)>=5||_n(e)>=100),Sn=(e,t,n,r)=>Math.max(1,Math.min((sn(e).find(e=>e[0]===t)||[0,1])[1],Math.floor(n/r))),Cn=e=>sn(e).filter(e=>e[0]!==`iron`).reduce((e,t)=>e+t[1],0),wn=e=>{let t=sn(e).filter(e=>e[0]!==`iron`),n=Cn(e);if(!n||(e.mat.shard||0)<n*5)return 0;e.mat.shard-=n*5;for(let[n,r]of t)Tn(e,n,r);return n},Tn=(e,t,n=1)=>{e.mat[t]=(e.mat[t]||0)+n},En=(e,t)=>(e.mat.shard||0)<_[t].sh?0:(e.mat.shard-=_[t].sh,Tn(e,t),1),er=[],tr=[0];for(let e=0;e<300;e++){let[t,,n,r]=o[e],i=e>=10,a=rn(e);e>u(e)&&(a+=n*.006*er[e-1]);for(let t=u(e);t<e;t++)a+=r*.004*er[t];er.push(a/(t*(i?1.3:1)/100)),tr.push(tr[e]+er[e])}var nr=e=>e<5?0:e<10?1:e<15?3:e<20?6:10*(Math.floor(e/5)-3),rr=[[10,1,3],[15,3,9]],ir=(e,t=0)=>e>=20?3*(Math.floor(e/5)-3):rr.reduce((n,[r,i,a])=>e>=r?Math.max(0,Math.min(i,a-t)):n,0),ar=(e,t=e.l)=>tr[t]*1.2*(1+.01*pt(e))*st(e,t)*N[I(e,t)].x*xe(e.star),or=e=>{let t=ge(e);if(e.l&&t>(e.bw?e.bw.p:0)){let n=dt(e.opt);e.bw={p:t,q:I(e),l:e.l,star:e.star,n:n&&[n[0],n[1]]}}let n=ar(e);return e.l>=5&&n>(e.best?e.best.p:0)?(e.best={p:n,q:I(e),l:e.l,star:e.star,opt:e.opt.map(e=>[...e]),nk:ft(e.opt)},1):0};function sr(e,t,n=Math.random){return(e.mat.shard||0)<3||!e.opt[t]?null:(e.mat.shard-=3,lt(e,n,t,1))}var cr=(e,t,n)=>{delete e.rv,e.opt[t]=n;let r=ht(e);return or(e),r},lr=e=>e<10?0:e<15?3:e<20?5:2*Math.floor(e/5),ur={shark:4,ice:6,lava:8,wood:10,moon:12,star:14,plume:16,scale:18},dr=e=>{let t={},n=Math.max(0,Math.floor(e/5)-4);for(let[r,i]of Object.entries(ur))e>i&&(t[r]=1+Math.floor((Math.min(e,20)-i)/6)+n);return t};function fr(e,t=Math.random){if(e.l<5)return null;delete e.rv;let n=e.l,r=ar(e),i=ir(n,e.star),a=lr(n),o=dr(n);e.g+=r;for(let[t,n]of Object.entries(o))Tn(e,t,n);return a&&Tn(e,`shard`,a),e.soul+=nr(n),e.star+=i,e.sold++,e.case=[...e.case||[],[n,e.star-i,Math.max(-1,...e.opt.map(e=>e[1])),I(e)]].slice(-24),e.l=0,e.opt=[],e.warm=0,{t:ye(e,t),g:r,star:i,sh:a,mat:o,soul:nr(n),l:n}}var pr=e=>{let t=e.l,n=Math.max(0,...e.opt.map(e=>e[1])),r={shard:6+(t-10)*2+n*4,charm:1+(t>=13)+(t>=15)+(t>=17)+(n>1),hold:1+(t>=12)+(t>=16),luck:1+(t>=14)+n,more:1+(t>=13)+(t>=17)};for(let[e,n]of Object.entries({...v[Math.min(19,t-1)]}))e!==`iron`&&(r[e]=(r[e]||0)+n*2);for(let[e,n]of Object.entries(dr(t)))r[e]=Math.max(r[e]||0,n*2);return t>=15&&(r.glue=1),r};function mr(e){if(e.l<10||e.l>=20)return null;delete e.rv;let t=pr(e),n=e.l;for(let[n,r]of Object.entries(t))Tn(e,n,r);return e.soul+=nr(n),e.sold++,e.l=0,e.warm=0,e.opt=[],ye(e),t}function hr(e,t=Math.random,{f:n=e.cur,n:r=1,x:i=()=>1,up:a=0,lk:o=1,iron:s=1}={}){let c=wt(e),l=t()/o,u=yt(e,n),d=l<c.myth?3:l<c.myth+c.big?2:+(l<c.myth+c.big+c.good);d=Math.min(3,d+a);let f=t()*100<Tt(e)?2:1,p=gt(e);e.dish+=r,e.exp+=r,e.gi-=r,e.sd[e.shop]+=r;let m=gt(e),h=m>p?b[e.shop][m-1]:null;if(e.dish>=12&&t()<O.p){let n=O.L[Math.floor(t()*O.L.length)],r=St(e)*O.x*f,a=r*i(1),o=!e.od[n.id];return e.od[n.id]=(e.od[n.id]||0)+1,e.g+=a,{q:0,odd:n,g:a,unit:r,two:f,iron:0,luck:0,f:u,fresh:o,learn:h}}let g=St(e)*x[d].x*f,_=g*i(d);e.g+=_;let v=!((e.bk[u.id]||0)>>d&1);e.bk[u.id]=(e.bk[u.id]||0)|1<<d;let y=e.top>=5&&e.lt>=240&&(d===3||d===2&&t()<.12)?d===3?2:1:0;y&&(Tn(e,`luck`,y),e.lt=0),d===3&&e.top>=5&&e.mt>=900&&(Tn(e,`more`),e.mt=0);let S=0;return e.top>=1&&e.l<10&&t()<[.22,.5,1,1][d]*((e.mat.iron||0)<15?1:.25)&&(S=(d>1?3:1)*s,Tn(e,`iron`,S)),{q:d,g:_,unit:g,two:f,iron:S,luck:y,f:u,fresh:v,learn:h}}var gr=(e,t=Math.random)=>hr(e,t,{f:e.mn?e.mn[Math.floor(t()*3)]:0}),_r=(e,t=1)=>e.gi<=0&&e.top>=3&&e.gt>=le(e)*t;function vr(e,t=Math.random){let n=y.filter(t=>t.at<=e.top),r=sn(e).map(e=>e[0]),i=n.filter(e=>r.includes(e.m)),a=i.length&&t()<.8?i:n;return a[Math.floor(t()*a.length)]}var yr=e=>ui[Math.min(20,e.at+1)].p*.95,br=(e,t)=>Math.min(.95,.55*(ge(e)/yr(t))**.7),xr=e=>e.top>=20?4:e.top>=15?2:1;function Sr(e,t,n=Math.random){let r=n()<br(e,t);if(e.gi=7-ot(e,`guest`),e.gt=ot(e,`guest`)*3,!r)return{ok:r};let i=(n()<.25?2:1)*xr(e),a=+(e.top>=10&&n()<.015);e.mat[t.m]=(e.mat[t.m]||0)+i,a&&Tn(e,`charm`);let o=e.top>=6&&n()<.05;o&&Tn(e,`hold`),e.vis[t.id]=(e.vis[t.id]||0)+1;let s=St(e)*5;return e.g+=s,{ok:r,n:i,g:s,ch:a,hd:o}}var Cr={t:12,rate:3.4},wr=e=>S[e.shop].rival,Tr=e=>ge(e)*(1+(ot(e,`duel`)+Ee(e,5))/100),Er=(e,t=4.5)=>Tr(e)*t/(wr(e).p*Cr.rate);function ei(e){let t=St(e)*40;e.g+=t,Tn(e,`charm`),Tn(e,`hold`),Tn(e,`more`),e.won=Math.max(e.won,e.shop+1);let n=e.shop===4;return n||(e.shop++,e.cur=0,e.mn=null),{g:t,end:n}}var ti=(e,t)=>Math.floor(Ct(e)/5*St(e)*.5*Math.min(t,28800)),ni=[``,`만`,`억`,`조`,`경`,`해`,`자`,`양`,`구`,`간`,`정`,`재`,`극`,`항하사`,`아승기`,`나유타`,`불가사의`,`무량대수`],ri=e=>{let t=ii(e);return t+(/\d$/.test(t)?``:` `)+`골드`},ii=e=>{e=Math.floor(e);let t=0,n=e;for(;n>=1e4&&t<17;)n/=1e4,t++;return n>=1e4?`10^`+Math.floor(Math.log10(e)):t?(n<10?n.toFixed(2):n<100?n.toFixed(1):String(Math.floor(n))).replace(/\.0+$|(\.\d*[1-9])0+$/,`$1`)+ni[t]:e.toLocaleString()},ai=()=>{let e=new Date;return e.getFullYear()+`-`+(e.getMonth()+1)+`-`+e.getDate()},oi=e=>e.won>0&&e.duelDay!==ai(),si=e=>{let t=S[Math.min(e.won,5)-1].rival;return{...t,p:Math.max(t.p,ge(e)*.9)}};function ci(e){e.duelDay=ai(),Tn(e,`charm`),Tn(e,`more`);let t=St(e)*30;return e.g+=t,t}var li=e=>e+((e.charCodeAt(e.length-1)-44032)%28?`을`:`를`),n=[[`h_kim`,`손님을 누른다`,`요리가 나가고 돈이 들어온다. 같은 요리를 시킨 손님은 한꺼번에 나가고 값도 더 받는다.`,`요리는 내가 한다. 너는 손가락만 써라.`],[`i_ham1`,`돈이 모이면 칼을 강화한다`,`한 번 누르면 망치가 세 번 친다. 성공하면 요리 값과 칼값이 같이 오른다.`,`맞는 건 나다. 왜 네가 땀을 흘리냐.`],[`i_charm`,`+6부터는 깨질 수 있다`,`+13에서 깨지면 +10부터 다시 한다. 보호 부적이 있으면 대신 막아 준다. 실패할수록 그 단계의 성공 확률은 조금씩 오른다.`,`확률은 화면에 쓴 그대로다. 나도 억울하다.`],[`k5`,`새 칼은 모두 F다`,`강화하다 좋은 능력치가 붙으면 등급이 오르고, SSS까지 간다. 등급이 높을수록 칼값이 뛴다.`,`시작이 F인 게 뭐 어때서. 너도 처음엔 못 걸었다.`],[`i_star`,`+10부터는 팔고 다시 키운다`,`팔면 돈과 ★, 다음 칼에 쓸 강화 재료를 받는다. 높은 칼일수록 귀한 재료다. ★이 있으면 다음 칼은 더 잘 붙고 더 비싸다. <u>한 자루로 버티면 두 배 넘게 느리다.</u> 돈 대신 재료 두 배와 도구가 필요하면 <u>녹이기</u>를 고른다. 그때는 ★이 없다.`,`나를 판다고? …얼마 준대?`],[`k11`,`+20부터는 큰 무기를 휘두른다`,`재료를 통째로 벤다. 다섯 단계마다 무기도 요리사도 새로 바뀐다.`,`배추 한 포기에 이럴 일이냐고? 이럴 일이다.`],[`i_cash`,`숫자 단위는 끝없이 커진다`,`만, 억, 조, 경 다음은 <u>해, 자, 양, 구, 간, 정, 재, 극</u>이다. 그 위에 항하사, 아승기, 나유타, 불가사의, 무량대수가 있다. 전부 진짜 있는 단위다.`,`나도 세다가 졸았다.`]],di={shark:`치과비는 손님이 냈다더라.`,ice:`만 년 된 얼음이다. 유통 기한은 묻지 마라.`,lava:`방금 식었다. 만지지 마라. 나는 말했다.`,wood:`나무가 벼락을 맞았다. 산신령도 같이 맞았다.`,moon:`달이 조금 작아졌다면 네 탓이다.`,star:`똥은 아니다. 확인했다.`,plume:`봉황은 지금 대머리다.`,scale:`용왕이 떼면서 좀 울었다.`},fi={charm:`종이 한 장이 나보다 튼튼하다. 자존심 상한다.`,hold:`떨어지기 싫을 때 잡는 손잡이다.`,luck:`돌에 빌어 봤자 돌이다. 그런데 된다.`,more:`세 번 맞고 한 번 더. 고맙다, 정말.`,glue:`붙이면 티 안 난다. 조금 난다.`},pi=[[`하는 법`,`녹슨 식칼을 <b>세상에서 제일 비싼 칼</b>로 키우는 게임이다`,n.map(([e,t,n,r],i)=>[e,`${i+1}. ${t}`,n,r])],[`재료`,`+2부터는 <b>재료</b>도 든다. 대부분 손님이 두고 간다`,[[`i_iron`,`쇳조각`,`요리하면 가끔 나온다. +2부터 +9까지 강화할 때 든다. 남으면 재료 칸을 눌러 바꾼다. 20개가 칼 조각 1개, 100개가 모자란 재료 1개다.`,`국에서 나왔다고 말하지 마라.`],...y.map(e=>[`i_`+e.m,g[e.m].n,`<u>${li(e.n)}</u> 만족시키면 두고 간다. 칼 +${e.at}부터 찾아온다.`,di[e.m]]),[`i_shard`,`칼 조각`,`강화에 실패하거나 +10부터 칼을 팔면 모인다. 5개를 모으면 모자란 재료 1개로 바꿀 수 있다. 쇳조각만 빼고.`,`내 살이다. 아껴 써라.`]]],[`도구`,`강화가 무서울 때 쓰는 것들이다. <b>안 써도 된다</b>`,Object.entries(_).map(([e,t])=>[`i_`+e,g[e].n,`${t.t}.<br>얻는 곳: ${t.w}`,fi[e]])]],mi=(e,t=0)=>`<h2>칼이 쓴 게임 설명</h2><div class="tabs">${pi.map((e,n)=>`<button data-h="${n}" class="${n===t?`on`:``}">${e[0]}</button>`).join(``)}</div><p class="hwg">${pi[t][1]}</p><div class="scroll hw">${pi[t][2].map(([t,n,r,i])=>`<div><img src="${e(t)}"><span><b>${n}</b>${r}<i>“${i}”</i></span></div>`).join(``)}</div><button class="btn" data-t="1" style="margin-top:10px">직접 눌러 보며 배우기</button>`,hi=[`나만 두고 가면 녹슨다.`,`지금 가면 손님은 누가 받냐.`,`한 번만 더 두들기면 될 것 같은데.`,`불은 끄고 가라. 내 마음의 불 말고.`,`칼 갈고 있을 테니 얼른 와라.`],gi=Object.fromEntries(j.map(e=>[e.id,e])),_i=e=>e.day<2?14:40,vi=e=>te.find(t=>t.id===e.mod)||{},yi=(e,t)=>ee.filter(n=>(e.rg[t]||0)>=n).length,bi=e=>{let t=vi(e);return t.t?t.t.replace(`#`,yt(e,e.feat).n):``};function xi(e,t=Math.random){let n=gt(e),r=[...Array(n).keys()],i=t=>{let r=e.bk[yt(e,t).id]||0,i=1;for(let e=0;e<3;e++)r>>e&1||i++;return i+(e.sd[e.shop]<40&&t===n-1?9:0)};for(e.mn=[];e.mn.length<3;){let n=t()*r.reduce((e,t)=>e+i(t),0),a=0;for(;a<r.length-1&&(n-=i(r[a]))>0;)a++;e.mn.push(r.splice(a,1)[0])}return e.mod===`feat`&&(e.feat=e.mn[Math.floor(t()*3)]),e.mn}var Si=[`baechu`,`steak`],Ci=[`gogi`,`lob`,`drag`,`salmon`,`truf`,`goguma`,`onion`,`berry`];function wi(e){let t=[...Array(gt(e)).keys()],n=t=>yt(e,t).ing,r=e=>{let r=e.map(e=>t.filter(t=>n(t)===e)),i=[];for(let e=0;e<12;e++)for(let t of r)t[e]!==void 0&&i.push(t[e]);return i},i=r(Si),a=[...i,...r(Ci)];for(let e of t)a.includes(e)||a.push(e);return e.mn=a.slice(0,3),e.mod===`feat`&&!e.mn.includes(e.feat)&&(e.mn[2]=e.feat),e.bn=Math.max(1,e.mn.filter(e=>i.includes(e)).length)}var Ti=(e,t)=>e.bn?wi(e):xi(e,t);function Ei(e,t=Math.random){let n=te.filter(t=>t.id!==e.mod&&(t.at||0)<=e.srv&&(t.top||0)<=e.top&&(!t.low||e.l<t.low)),r=[];for(;r.length<3;)r.push(n.splice(Math.floor(t()*n.length),1)[0]);return r}var ea=e=>{let t=e.dy.ok+e.dy.no;return t?Math.max(1,5-4*(e.dy.no+.5*(e.dy.late||0))/t):5},ta=e=>Math.floor(e.dy.g*(ea(e)>=4.7?.2:ea(e)>=4?.1:0));function na(e,t,n=Math.random){e.g+=ta(e),e.day++,e.mod=t,e.dy={g:0,ok:0,no:0,top:0},Ti(e,n)}var ra=class{constructor(e,t=Math.random){this.s=e,this.r=t,this.a=[0,1,2,3].map(e=>({w:.3+e*.5})),this.fever=0,this.shop=e.shop,(!e.mn||e.mn.some(t=>t>=gt(e)))&&Ti(e,t)}get n(){return this.s.shop?4:3}pick(){let e=this.s,t=vi(e),n=j.filter(t=>t.at<=e.srv&&(t.top||0)<=e.top&&(!t.gap||e.rt>=t.gap)),r=n.find(t=>!e.fs[t.id]);if(r)return r;let i=e=>e.w*(t.w?.[e.id]||1),a=this.r()*n.reduce((e,t)=>e+i(t),0);for(let e of n)if((a-=i(e))<0)return e;return n[0]}seat(e,t,n){let r=this.s,i=vi(r),a=t.p*(i.pat||1)*(1+Ee(r,3)/200)*(r.srv<6?3:1);return this.a[e]={g:t.id,f:n??r.mn[Math.floor(this.r()*(r.bn||3))],p:a,P:a,c:2.6}}step(e,t=!0){let n=this.s,r=vi(n),i=[];this.fever>0&&(this.fever-=e,this.fever<=0&&i.push({k:`cool`})),n.rt=(n.rt||0)+e;for(let a=0;a<this.n;a++){let o=this.a[a];if(o.g){if(!t||o.sp||o.lock)continue;if(o.g===`wav`&&!n.bn&&(o.c-=e)<0){o.c=2.6;let e=n.mn.indexOf(o.f);o.f=n.mn[(e+1+Math.floor(this.r()*2))%3],i.push({k:`swap`,i:a})}if(o.p-=e,o.p<=0){this.empty(a);let e=n.staff>0;e?(i.push({k:`help`,i:a,g:o.g,o:hr(n,this.r,{f:o.f})}),n.dy.ok++,n.dy.late=(n.dy.late||0)+1):n.dy.no++,e||i.push({k:`out`,i:a,g:o.g})}}else if((o.w-=e*(this.fever>0?3:1))<=0){if(_r(n,r.sp)&&!this.a.some(e=>e.sp)){let e=vr(n,this.r);this.a[a]={g:e.id,sp:e,f:-1,p:1,P:1},i.push({k:`in`,i:a,sp:e});continue}let e=this.pick(),t=!n.fs[e.id];n.fs[e.id]=1;let o=this.seat(a,e);if(e.id===`rea`&&(n.rt=0),i.push({k:`in`,i:a,f:e,first:t}),e.id===`ath`)for(let t=0;t<this.n;t++)this.a[t].g||(this.seat(t,e,o.f),i.push({k:`in`,i:t,f:e,mute:1}))}}return i}debut(){let e=wi(this.s),t=0;for(let n=0;n<this.n;n++){let r=this.a[n];r.g&&!r.sp&&!r.lock&&(r.f=this.s.mn[t++%e])}}empty(e){let t=vi(this.s);this.a[e]={w:(1.6+this.r()*2.6)*(t.gap||1)*(this.s.srv<40?.4:1)}}group(e){let t=this.a[e];return t?.g?t.sp?[e]:[e,...[0,1,2,3].filter(n=>n!==e&&n<this.n&&this.a[n].g&&!this.a[n].sp&&this.a[n].f===t.f)]:[]}setX(e){return M[e-1]*(e>1&&vi(this.s).set||1)}urgent(){let e=-1;for(let t=0;t<this.n;t++)this.a[t].g&&(e<0||this.a[t].p<this.a[e].p)&&(e=t);return e}serve(e){let t=this.s,n=vi(t),r=this.group(e);if(!r.length)return null;let i=this.a[e];if(i.sp){let n=Sr(t,i.sp,this.r);return this.empty(e),{sp:i.sp,G:r,o:n}}t.bn=0;let a=r.map(e=>({i:e,f:gi[this.a[e].g]})),o=this.setX(r.length),s=this.fever>0?2:1,c=t.mod===`feat`&&t.feat===i.f?n.feat:1,l=(n.tip||1)*(1+Ee(t,3)/200),u=(e,n)=>(e.id===`cri`?n>0?e.x:0:e.x)*(1+.2*yi(t,e.id)),d=o*s*c*l,f=hr(t,this.r,{f:i.f,n:r.length,x:e=>d*a.reduce((t,n)=>t+u(n.f,e),0),up:+!!a.some(e=>e.f.id===`aln`),lk:n.lk||1,iron:n.iron||1}),p=[];for(let e of a){let r=e.f.id,i=r===`cri`&&!f.q&&!f.odd;if(e.sad=i,e.g=f.unit*d*u(e.f,f.odd?1:f.q),t.srv++,t.dy.ok++,r===`thf`){e.run=f.unit*d*(n.run||6);continue}if(i)continue;let a=yi(t,r);t.rg[r]=(t.rg[r]||0)+1;let o=yi(t,r);o>a&&(Tn(t,`shard`,1+o),p.push({f:e.f,lv:o})),r===`muk`&&(this.fever=12),r===`rea`&&(Tn(t,`charm`),e.gift=`charm`),r===`jan`&&t.l<10&&t.top>0&&this.r()<.12&&(Tn(t,`iron`,2),e.gift=`iron`)}t.dy.g+=f.g,t.dy.top=Math.max(t.dy.top,f.g);for(let e of r)this.empty(e);return{G:r,L:a,X:o,fx:s,ft:c,o:f,R:p,f:i.f}}caught(e){let t=this.s,n=yi(t,`thf`);t.g+=e.run,t.dy.g+=e.run,t.rg.thf=(t.rg.thf||0)+1;let r=yi(t,`thf`);if(r>n)return Tn(t,`shard`,1+r),{f:gi.thf,lv:r}}get over(){return this.s.dy.ok+this.s.dy.no>=_i(this.s)}},ia=`attached`,aa=1e3,oa=1001,sa=1002,ca=1003,la=1004,ua=1005,da=1006,fa=1007,pa=1008,ma=1009,ha=1010,ga=1011,_a=1012,va=1013,ya=1014,ba=1015,xa=1016,Sa=1017,Ca=1018,wa=1020,Ta=35902,Ea=35899,eo=1021,to=1022,no=1023,ro=1026,io=1027,ao=1028,oo=1029,so=1030,co=1031,lo=1033,uo=33776,fo=33777,po=33778,mo=33779,ho=35840,go=35841,_o=35842,vo=35843,yo=36196,bo=37492,xo=37496,So=37488,Co=37489,wo=37490,To=37491,Eo=37808,es=37809,ts=37810,ns=37811,rs=37812,is=37813,as=37814,os=37815,ss=37816,cs=37817,ls=37818,us=37819,ds=37820,fs=37821,ps=36492,ms=36494,hs=36495,gs=36283,_s=36284,vs=36285,ys=36286,bs=2300,xs=2301,Ss=2302,Cs=2303,ws=2400,Ts=2401,Es=2402,ec=2500,tc=3200,nc=`srgb`,rc=`srgb-linear`,ic=`linear`,ac=`srgb`,oc=7680,sc=35044,cc=2e3;function lc(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var uc={};function dc(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function fc(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function L(...e){e=fc(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function pc(...e){e=fc(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function mc(...e){let t=e.join(` `);t in uc||(uc[t]=!0,L(...e))}var hc={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},gc=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},_c=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),vc=1234567,yc=Math.PI/180,bc=180/Math.PI;function xc(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(_c[e&255]+_c[e>>8&255]+_c[e>>16&255]+_c[e>>24&255]+`-`+_c[t&255]+_c[t>>8&255]+`-`+_c[t>>16&15|64]+_c[t>>24&255]+`-`+_c[n&63|128]+_c[n>>8&255]+`-`+_c[n>>16&255]+_c[n>>24&255]+_c[r&255]+_c[r>>8&255]+_c[r>>16&255]+_c[r>>24&255]).toLowerCase()}function Sc(e,t,n){return Math.max(t,Math.min(n,e))}function Cc(e,t){return(e%t+t)%t}function wc(e,t,n){return(1-n)*e+n*t}function Tc(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function Ec(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var el={DEG2RAD:yc,RAD2DEG:bc,generateUUID:xc,clamp:Sc,euclideanModulo:Cc,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:wc,damp:function(e,t,n,r){return wc(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(Cc(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(vc=e);let t=vc+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*yc},radToDeg:function(e){return e*bc},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:function(e){return 2**Math.floor(Math.log(e)/Math.LN2)},setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:L(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:Ec,denormalize:Tc},R=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Sc(this.x,e.x,t.x),this.y=Sc(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Sc(this.x,e,t),this.y=Sc(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Sc(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Sc(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},tl=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:L(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Sc(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Sc(this.x,e.x,t.x),this.y=Sc(this.y,e.y,t.y),this.z=Sc(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Sc(this.x,e,t),this.y=Sc(this.y,e,t),this.z=Sc(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Sc(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return nl.copy(this).projectOnVector(e),this.sub(nl)}reflect(e){return this.sub(nl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Sc(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},nl=new z,rl=new tl,il=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return mc(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(al.makeScale(e,t)),this}rotate(e){return mc(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(al.makeRotation(-e)),this}translate(e,t){return mc(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(al.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},al=new il,ol=new il().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sl=new il().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),cl=function(){let e={enabled:!0,workingColorSpace:rc,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=ll(e.r),e.g=ll(e.g),e.b=ll(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=ul(e.r),e.g=ul(e.g),e.b=ul(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ic:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return mc(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return mc(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[rc]:{primaries:t,whitePoint:r,transfer:ic,toXYZ:ol,fromXYZ:sl,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:nc},outputColorSpaceConfig:{drawingBufferColorSpace:nc}},[nc]:{primaries:t,whitePoint:r,transfer:ac,toXYZ:ol,fromXYZ:sl,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:nc}}}),e}();function ll(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function ul(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var dl,fl=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{dl===void 0&&(dl=lc(`canvas`)),dl.width=e.width,dl.height=e.height;let t=dl.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=dl}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=lc(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=ll(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ll(t[e]/255)*255):t[e]=ll(t[e]);return{data:t,width:e.width,height:e.height}}return L(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},pl=0,ml=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pl++}),this.uuid=xc(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(hl(r[t].image)):e.push(hl(r[t]))}else e=hl(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function hl(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?fl.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(L(`Texture: Unable to serialize Texture.`),{})}var gl=0,_l=new z,vl=class e extends gc{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=oa,i=oa,a=da,o=pa,s=no,c=ma,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gl++}),this.uuid=xc(),this.name=``,this.source=new ml(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new il,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(_l).x}get height(){return this.source.getSize(_l).y}get depth(){return this.source.getSize(_l).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){L(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case aa:e.x-=Math.floor(e.x);break;case oa:e.x=e.x<0?0:1;break;case sa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case aa:e.y-=Math.floor(e.y);break;case oa:e.y=e.y<0?0:1;break;case sa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vl.DEFAULT_IMAGE=null,vl.DEFAULT_MAPPING=300,vl.DEFAULT_ANISOTROPY=1;var yl=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Sc(this.x,e.x,t.x),this.y=Sc(this.y,e.y,t.y),this.z=Sc(this.z,e.z,t.z),this.w=Sc(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Sc(this.x,e,t),this.y=Sc(this.y,e,t),this.z=Sc(this.z,e,t),this.w=Sc(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Sc(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},bl=class extends gc{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:da,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new yl(0,0,e,t),this.scissorTest=!1,this.viewport=new yl(0,0,e,t),this.textures=[];let r=new vl({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:da,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ml(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},xl=class extends bl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sl=class extends vl{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ca,this.minFilter=ca,this.wrapR=oa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},r=class extends vl{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ca,this.minFilter=ca,this.wrapR=oa,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},wl=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Tl.setFromMatrixColumn(e,0).length(),i=1/Tl.setFromMatrixColumn(e,1).length(),a=1/Tl.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(eu,e,tu)}lookAt(e,t,n){let r=this.elements;return iu.subVectors(e,t),iu.lengthSq()===0&&(iu.z=1),iu.normalize(),nu.crossVectors(n,iu),nu.lengthSq()===0&&(Math.abs(n.z)===1?iu.x+=1e-4:iu.z+=1e-4,iu.normalize(),nu.crossVectors(n,iu)),nu.normalize(),ru.crossVectors(iu,nu),r[0]=nu.x,r[4]=ru.x,r[8]=iu.x,r[1]=nu.y,r[5]=ru.y,r[9]=iu.y,r[2]=nu.z,r[6]=ru.z,r[10]=iu.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*N,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*N,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*N,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Tl.set(r[0],r[1],r[2]).length(),o=Tl.set(r[4],r[5],r[6]).length(),s=Tl.set(r[8],r[9],r[10]).length();i<0&&(a=-a),El.copy(this);let c=1/a,l=1/o,u=1/s;return El.elements[0]*=c,El.elements[1]*=c,El.elements[2]*=c,El.elements[4]*=l,El.elements[5]*=l,El.elements[6]*=l,El.elements[8]*=u,El.elements[9]*=u,El.elements[10]*=u,t.setFromRotationMatrix(El),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=cc,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=cc,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Tl=new z,El=new wl,eu=new z(0,0,0),tu=new z(1,1,1),nu=new z,ru=new z,iu=new z,au=new wl,ou=new tl,su=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(Sc(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-Sc(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(Sc(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-Sc(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(Sc(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-Sc(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:L(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return au.makeRotationFromQuaternion(e),this.setFromRotationMatrix(au,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ou.setFromEuler(this),this.setFromQuaternion(ou,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};su.DEFAULT_ORDER=`XYZ`;var cu=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},lu=0,uu=new z,du=new tl,fu=new wl,pu=new z,mu=new z,hu=new z,gu=new tl,_u=new z(1,0,0),vu=new z(0,1,0),yu=new z(0,0,1),bu={type:`added`},xu={type:`removed`},Su={type:`childadded`,child:null},Cu={type:`childremoved`,child:null},wu=class e extends gc{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lu++}),this.uuid=xc(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new su,r=new tl,i=new z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new wl},normalMatrix:{value:new il}}),this.matrix=new wl,this.matrixWorld=new wl,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return du.setFromAxisAngle(e,t),this.quaternion.multiply(du),this}rotateOnWorldAxis(e,t){return du.setFromAxisAngle(e,t),this.quaternion.premultiply(du),this}rotateX(e){return this.rotateOnAxis(_u,e)}rotateY(e){return this.rotateOnAxis(vu,e)}rotateZ(e){return this.rotateOnAxis(yu,e)}translateOnAxis(e,t){return uu.copy(e).applyQuaternion(this.quaternion),this.position.add(uu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_u,e)}translateY(e){return this.translateOnAxis(vu,e)}translateZ(e){return this.translateOnAxis(yu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fu.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pu.copy(e):pu.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),mu.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fu.lookAt(mu,pu,this.up):fu.lookAt(pu,mu,this.up),this.quaternion.setFromRotationMatrix(fu),r&&(fu.extractRotation(r.matrixWorld),du.setFromRotationMatrix(fu),this.quaternion.premultiply(du.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?pc(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bu),Su.child=e,this.dispatchEvent(Su),Su.child=null):pc(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xu),Cu.child=e,this.dispatchEvent(Cu),Cu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fu.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fu.multiply(e.parent.matrixWorld)),e.applyMatrix4(fu),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bu),Su.child=e,this.dispatchEvent(Su),Su.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mu,e,hu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mu,gu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};wu.DEFAULT_UP=new z(0,1,0),wu.DEFAULT_MATRIX_AUTO_UPDATE=!0,wu.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tu=class extends wu{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Eu={type:`move`},ed=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tu,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tu,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tu,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Eu)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tu;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},td={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},nd={h:0,s:0,l:0},rd={h:0,s:0,l:0};function id(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var B=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=nc){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,cl.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=cl.workingColorSpace){return this.r=e,this.g=t,this.b=n,cl.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=cl.workingColorSpace){if(e=Cc(e,1),t=Sc(t,0,1),n=Sc(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=id(i,r,e+1/3),this.g=id(i,r,e),this.b=id(i,r,e-1/3)}return cl.colorSpaceToWorking(this,r),this}setStyle(e,t=nc){function n(t){t!==void 0&&parseFloat(t)<1&&L(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:L(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);L(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=nc){let n=td[e.toLowerCase()];return n===void 0?L(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ll(e.r),this.g=ll(e.g),this.b=ll(e.b),this}copyLinearToSRGB(e){return this.r=ul(e.r),this.g=ul(e.g),this.b=ul(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=nc){return cl.workingToColorSpace(ad.copy(this),e),Math.round(Sc(ad.r*255,0,255))*65536+Math.round(Sc(ad.g*255,0,255))*256+Math.round(Sc(ad.b*255,0,255))}getHexString(e=nc){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=cl.workingColorSpace){cl.workingToColorSpace(ad.copy(this),t);let n=ad.r,r=ad.g,i=ad.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=cl.workingColorSpace){return cl.workingToColorSpace(ad.copy(this),t),e.r=ad.r,e.g=ad.g,e.b=ad.b,e}getStyle(e=nc){cl.workingToColorSpace(ad.copy(this),e);let t=ad.r,n=ad.g,r=ad.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(nd),this.setHSL(nd.h+e,nd.s+t,nd.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(nd),e.getHSL(rd);let n=wc(nd.h,rd.h,t),r=wc(nd.s,rd.s,t),i=wc(nd.l,rd.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ad=new B;B.NAMES=td;var od=class extends wu{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new su,this.environmentIntensity=1,this.environmentRotation=new su,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},sd=new z,cd=new z,ld=new z,ud=new z,dd=new z,fd=new z,pd=new z,md=new z,hd=new z,gd=new z,_d=new yl,vd=new yl,yd=new yl,bd=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),sd.subVectors(e,t),r.cross(sd);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){sd.subVectors(r,t),cd.subVectors(n,t),ld.subVectors(e,t);let a=sd.dot(sd),o=sd.dot(cd),s=sd.dot(ld),c=cd.dot(cd),l=cd.dot(ld),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ud)!==null&&ud.x>=0&&ud.y>=0&&ud.x+ud.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ud)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ud.x),s.addScaledVector(a,ud.y),s.addScaledVector(o,ud.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return _d.setScalar(0),vd.setScalar(0),yd.setScalar(0),_d.fromBufferAttribute(e,t),vd.fromBufferAttribute(e,n),yd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(_d,i.x),a.addScaledVector(vd,i.y),a.addScaledVector(yd,i.z),a}static isFrontFacing(e,t,n,r){return sd.subVectors(n,t),cd.subVectors(e,t),sd.cross(cd).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return sd.subVectors(this.c,this.b),cd.subVectors(this.a,this.b),sd.cross(cd).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;dd.subVectors(r,n),fd.subVectors(i,n),md.subVectors(e,n);let s=dd.dot(md),c=fd.dot(md);if(s<=0&&c<=0)return t.copy(n);hd.subVectors(e,r);let l=dd.dot(hd),u=fd.dot(hd);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(dd,a);gd.subVectors(e,i);let f=dd.dot(gd),p=fd.dot(gd);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(fd,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return pd.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(pd,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(dd,a).addScaledVector(fd,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xd=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Cd.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Cd.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Cd.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Cd):Cd.fromBufferAttribute(r,t),Cd.applyMatrix4(e.matrixWorld),this.expandByPoint(Cd);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),wd.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),wd.copy(e.boundingBox)),wd.applyMatrix4(e.matrixWorld),this.union(wd)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Cd),Cd.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(af),of.subVectors(this.max,af),Td.subVectors(e.a,af),Ed.subVectors(e.b,af),ef.subVectors(e.c,af),tf.subVectors(Ed,Td),nf.subVectors(ef,Ed),rf.subVectors(Td,ef);let t=[0,-tf.z,tf.y,0,-nf.z,nf.y,0,-rf.z,rf.y,tf.z,0,-tf.x,nf.z,0,-nf.x,rf.z,0,-rf.x,-tf.y,tf.x,0,-nf.y,nf.x,0,-rf.y,rf.x,0];return!lf(t,Td,Ed,ef,of)||(t=[1,0,0,0,1,0,0,0,1],!lf(t,Td,Ed,ef,of))?!1:(sf.crossVectors(tf,nf),t=[sf.x,sf.y,sf.z],lf(t,Td,Ed,ef,of))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Cd).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Cd).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Sd[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Sd[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Sd[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Sd[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Sd[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Sd[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Sd[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Sd[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Sd)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Sd=[new z,new z,new z,new z,new z,new z,new z,new z],Cd=new z,wd=new xd,Td=new z,Ed=new z,ef=new z,tf=new z,nf=new z,rf=new z,af=new z,of=new z,sf=new z,cf=new z;function lf(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){cf.fromArray(e,a);let o=i.x*Math.abs(cf.x)+i.y*Math.abs(cf.y)+i.z*Math.abs(cf.z),s=t.dot(cf),c=n.dot(cf),l=r.dot(cf);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var uf=new z,df=new R,ff=0,pf=class extends gc{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ff++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=sc,this.updateRanges=[],this.gpuType=ba,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)df.fromBufferAttribute(this,t),df.applyMatrix3(e),this.setXY(t,df.x,df.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)uf.fromBufferAttribute(this,t),uf.applyMatrix3(e),this.setXYZ(t,uf.x,uf.y,uf.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)uf.fromBufferAttribute(this,t),uf.applyMatrix4(e),this.setXYZ(t,uf.x,uf.y,uf.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)uf.fromBufferAttribute(this,t),uf.applyNormalMatrix(e),this.setXYZ(t,uf.x,uf.y,uf.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)uf.fromBufferAttribute(this,t),uf.transformDirection(e),this.setXYZ(t,uf.x,uf.y,uf.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Tc(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ec(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Tc(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ec(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Tc(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ec(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Tc(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ec(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Tc(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ec(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ec(t,this.array),n=Ec(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ec(t,this.array),n=Ec(n,this.array),r=Ec(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=Ec(t,this.array),n=Ec(n,this.array),r=Ec(r,this.array),i=Ec(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},mf=class extends pf{constructor(e,t,n){super(new Uint16Array(e),t,n)}},hf=class extends pf{constructor(e,t,n){super(new Uint32Array(e),t,n)}},gf=class extends pf{constructor(e,t,n){super(new Float32Array(e),t,n)}},_f=new xd,vf=new z,yf=new z,bf=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?_f.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vf.subVectors(e,this.center);let t=vf.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(vf,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vf.copy(e.center).add(yf)),this.expandByPoint(vf.copy(e.center).sub(yf)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},xf=0,Sf=new wl,Cf=new wu,wf=new z,Tf=new xd,Ef=new xd,ep=new z,tp=class e extends gc{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=xc(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?hf:mf)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new il().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sf.makeRotationFromQuaternion(e),this.applyMatrix4(Sf),this}rotateX(e){return Sf.makeRotationX(e),this.applyMatrix4(Sf),this}rotateY(e){return Sf.makeRotationY(e),this.applyMatrix4(Sf),this}rotateZ(e){return Sf.makeRotationZ(e),this.applyMatrix4(Sf),this}translate(e,t,n){return Sf.makeTranslation(e,t,n),this.applyMatrix4(Sf),this}scale(e,t,n){return Sf.makeScale(e,t,n),this.applyMatrix4(Sf),this}lookAt(e){return Cf.lookAt(e),Cf.updateMatrix(),this.applyMatrix4(Cf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wf).negate(),this.translate(wf.x,wf.y,wf.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new gf(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&L(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xd);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)pc(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Tf.setFromBufferAttribute(n),this.morphTargetsRelative?(ep.addVectors(this.boundingBox.min,Tf.min),this.boundingBox.expandByPoint(ep),ep.addVectors(this.boundingBox.max,Tf.max),this.boundingBox.expandByPoint(ep)):(this.boundingBox.expandByPoint(Tf.min),this.boundingBox.expandByPoint(Tf.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pc(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new bf);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)pc(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(Tf.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Ef.setFromBufferAttribute(n),this.morphTargetsRelative?(ep.addVectors(Tf.min,Ef.min),Tf.expandByPoint(ep),ep.addVectors(Tf.max,Ef.max),Tf.expandByPoint(ep)):(Tf.expandByPoint(Ef.min),Tf.expandByPoint(Ef.max))}Tf.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)ep.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(ep));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)ep.fromBufferAttribute(a,t),o&&(wf.fromBufferAttribute(e,t),ep.add(wf)),r=Math.max(r,n.distanceToSquared(ep))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&pc(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){pc(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new pf(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let c=new z,l=new z,u=new z,d=new R,f=new R,p=new R,m=new z,h=new z;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new z,y=new z,b=new z,x=new z;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new pf(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ep.fromBufferAttribute(e,t),ep.normalize(),e.setXYZ(t,ep.x,ep.y,ep.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new pf(a,r,i)}if(this.index===null)return L(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},np=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=sc,this.updateRanges=[],this.version=0,this.uuid=xc()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xc()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xc()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},rp=new z,ip=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rp.fromBufferAttribute(this,t),rp.applyMatrix4(e),this.setXYZ(t,rp.x,rp.y,rp.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rp.fromBufferAttribute(this,t),rp.applyNormalMatrix(e),this.setXYZ(t,rp.x,rp.y,rp.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rp.fromBufferAttribute(this,t),rp.transformDirection(e),this.setXYZ(t,rp.x,rp.y,rp.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Tc(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ec(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ec(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ec(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ec(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ec(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Tc(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Tc(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Tc(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Tc(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ec(t,this.array),n=Ec(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ec(t,this.array),n=Ec(n,this.array),r=Ec(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ec(t,this.array),n=Ec(n,this.array),r=Ec(r,this.array),i=Ec(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){dc(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new pf(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){dc(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ap=new z,op=new z,sp=new il,cp=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ap.subVectors(n,t).cross(op.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ap),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sp.getNormalMatrix(e),r=this.coplanarPoint(ap).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},lp=0,up=class extends gc{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=xc(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new B(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oc,this.stencilZFail=oc,this.stencilZPass=oc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){L(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?L(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new B().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new cp().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},dp=new z,fp=new z,pp=new z,mp=new z,hp=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dp)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dp.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dp.copy(this.origin).addScaledVector(this.direction,t),dp.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){fp.copy(e).add(t).multiplyScalar(.5),pp.copy(t).sub(e).normalize(),mp.copy(this.origin).sub(fp);let i=e.distanceTo(t)*.5,a=-this.direction.dot(pp),o=mp.dot(this.direction),s=-mp.dot(pp),c=mp.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(fp).addScaledVector(pp,d),f}intersectSphere(e,t){if(e.radius<0)return null;dp.subVectors(e.center,this.origin);let n=dp.dot(this.direction),r=dp.dot(dp)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,dp)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,N=1/w,re=T-te*D,ie=E-ne*D,ae=O-te*A,oe=k-ne*A,se=j-te*M,ce=ee-ne*M,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=N*(le*D+ue*A+de*M);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gp=class extends up{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new B(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new su,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_p=new wl,vp=new hp,yp=new bf,bp=new z,xp=new z,Sp=new z,Cp=new z,wp=new z,Tp=new z,Ep=new z,em=new z,tm=class extends wu{constructor(e=new tp,t=new gp){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Tp.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(wp.fromBufferAttribute(s,e),a?Tp.addScaledVector(wp,r):Tp.addScaledVector(wp.sub(t),r))}t.add(Tp)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),yp.copy(n.boundingSphere),yp.applyMatrix4(i),vp.copy(e.ray).recast(e.near),yp.containsPoint(vp.origin)===!1&&(vp.intersectSphere(yp,bp)===null||vp.origin.distanceToSquared(bp)>(e.far-e.near)**2)||(_p.copy(i).invert(),vp.copy(e.ray).applyMatrix4(_p),(n.boundingBox===null||vp.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,vp)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=nm(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=nm(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=nm(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=nm(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function nm(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,xp),e.getVertexPosition(c,Sp),e.getVertexPosition(l,Cp);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;em.copy(s),em.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(em);return c<n.near||c>n.far?null:{distance:c,point:em.clone(),object:e}}(e,t,n,r,xp,Sp,Cp,Ep);if(u){let e=new z;bd.getBarycoord(Ep,xp,Sp,Cp,e),i&&(u.uv=bd.getInterpolatedAttribute(i,s,c,l,e,new R)),a&&(u.uv1=bd.getInterpolatedAttribute(a,s,c,l,e,new R)),o&&(u.normal=bd.getInterpolatedAttribute(o,s,c,l,e,new z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new z,materialIndex:0};bd.getNormal(xp,Sp,Cp,t.normal),u.face=t,u.barycoord=e}return u}var rm=new yl,im=new yl,am=new yl,om=new yl,sm=new wl,cm=new z,lm=new bf,um=new wl,dm=new hp,fm=class extends tm{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=ia,this.bindMatrix=new wl,this.bindMatrixInverse=new wl,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new xd),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,cm),this.boundingBox.expandByPoint(cm)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new bf),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,cm),this.boundingSphere.expandByPoint(cm)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lm.copy(this.boundingSphere),lm.applyMatrix4(r),e.ray.intersectsSphere(lm)!==!1&&(um.copy(r).invert(),dm.copy(e.ray).applyMatrix4(um),this.boundingBox===null||dm.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,dm))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new yl,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():L(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;im.fromBufferAttribute(r.attributes.skinIndex,e),am.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(rm.copy(t),t.set(0,0,0,0)):(rm.set(...t,1),t.set(0,0,0)),rm.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=am.getComponent(e);if(r!==0){let i=im.getComponent(e);sm.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(om.copy(rm).applyMatrix4(sm),r)}}return t.isVector4&&(t.w=rm.w),t.applyMatrix4(this.bindMatrixInverse)}},pm=class extends wu{constructor(){super(),this.isBone=!0,this.type=`Bone`}},mm=class extends vl{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ca,l=ca,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},hm=new wl,gm=new wl,_m=class e{constructor(e=[],t=[]){this.uuid=xc(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){L(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new wl)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new wl;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:gm;hm.multiplyMatrices(i,t[r]),hm.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new mm(t,e,e,no,ba);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(L(`Skeleton: No bone found with UUID:`,r),i=new pm),this.bones.push(i),this.boneInverses.push(new wl().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},vm=class extends pf{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ym=new wl,bm=new wl,xm=[],Sm=new xd,Cm=new wl,wm=new tm,Tm=new bf,Em=class extends tm{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vm(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Cm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xd),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ym),Sm.copy(e.boundingBox).applyMatrix4(ym),this.boundingBox.union(Sm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new bf),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ym),Tm.copy(e.boundingSphere).applyMatrix4(ym),this.boundingSphere.union(Tm)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(wm.geometry=this.geometry,wm.material=this.material,wm.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tm.copy(this.boundingSphere),Tm.applyMatrix4(n),e.ray.intersectsSphere(Tm)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,ym),bm.multiplyMatrices(n,ym),wm.matrixWorld=bm,wm.raycast(e,xm);for(let e=0,n=xm.length;e<n;e++){let n=xm[e];n.instanceId=i,n.object=this,t.push(n)}xm.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vm(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new mm(new Float32Array(r*this.count),r,this.count,ao,ba));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},eh=new bf,th=new R(.5,.5),nh=new z,rh=class{constructor(e=new cp,t=new cp,n=new cp,r=new cp,i=new cp,a=new cp){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=cc,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),eh.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),eh.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(eh)}intersectsSprite(e){return eh.center.set(0,0,0),eh.radius=.7071067811865476+th.distanceTo(e.center),eh.applyMatrix4(e.matrixWorld),this.intersectsSphere(eh)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(nh.x=r.normal.x>0?e.max.x:e.min.x,nh.y=r.normal.y>0?e.max.y:e.min.y,nh.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(nh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ih=class extends up{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new B(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ah=new z,oh=new z,sh=new wl,ch=new hp,lh=new bf,uh=new z,dh=new z,fh=class extends wu{constructor(e=new tp,t=new ih){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ah.fromBufferAttribute(t,e-1),oh.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ah.distanceTo(oh);e.setAttribute(`lineDistance`,new gf(n,1))}else L(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lh.copy(n.boundingSphere),lh.applyMatrix4(r),lh.radius+=i,e.ray.intersectsSphere(lh)===!1)return;sh.copy(r).invert(),ch.copy(e.ray).applyMatrix4(sh);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=ph(this,e,ch,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=ph(this,e,ch,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=ph(this,e,ch,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=ph(this,e,ch,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ph(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ah.fromBufferAttribute(s,i),oh.fromBufferAttribute(s,a),n.distanceSqToSegment(ah,oh,uh,dh)>r)return;uh.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(uh);if(!(c<t.near||c>t.far))return{distance:c,point:dh.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var mh=new z,hh=new z,gh=class extends fh{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)mh.fromBufferAttribute(t,e),hh.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+mh.distanceTo(hh);e.setAttribute(`lineDistance`,new gf(n,1))}else L(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},_h=class extends fh{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},vh=class extends up{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new B(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yh=new wl,bh=new hp,xh=new bf,Sh=new z,Ch=class extends wu{constructor(e=new tp,t=new vh){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xh.copy(n.boundingSphere),xh.applyMatrix4(r),xh.radius+=i,e.ray.intersectsSphere(xh)===!1)return;yh.copy(r).invert(),bh.copy(e.ray).applyMatrix4(yh);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Sh.fromBufferAttribute(l,n),wh(Sh,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Sh.fromBufferAttribute(l,a),wh(Sh,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wh(e,t,n,r,i,a,o){let s=bh.distanceSqToPoint(e);if(s<n){let n=new z;bh.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Th=class extends vl{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Eh=class extends vl{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},eg=class extends vl{constructor(e,t,n=ya,r,i,a,o=ca,s=ca,c,l=ro,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ml(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tg=class extends eg{constructor(e,t=ya,n=301,r,i,a=ca,o=ca,s,c=ro){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ng=class extends vl{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rg=class e extends tp{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new gf(c,3)),this.setAttribute(`normal`,new gf(l,3)),this.setAttribute(`uv`,new gf(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ig=class e extends tp{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new gf(u,3)),this.setAttribute(`normal`,new gf(d,3)),this.setAttribute(`uv`,new gf(f,2));function _(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ag=class e extends tp{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new z,t=new z,n=new z,r=new z,o=new R,s=new R,c=new R;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new gf(i,3)),this.setAttribute(`normal`,new gf(i.slice(),3)),this.setAttribute(`uv`,new gf(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},og=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){L(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new R:new z);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new wl;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(Sc(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(Sc(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},sg=class extends og{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new R){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cg=class extends sg{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function lg(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ug=new z,dg=new z,fg=new lg,pg=new lg,mg=new lg,hg=class extends og{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(dg.subVectors(n[0],n[1]).add(n[0]),s=dg);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(ug.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=ug),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),fg.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),pg.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),mg.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(fg.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),pg.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),mg.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(fg.calc(o),pg.calc(o),mg.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gg(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function _g(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function vg(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var yg=class extends og{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(vg(e,n.x,r.x,i.x,a.x),vg(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bg=class extends og{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(vg(e,n.x,r.x,i.x,a.x),vg(e,n.y,r.y,i.y,a.y),vg(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xg=class extends og{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new R){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sg=class extends og{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new z){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cg=class extends og{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=this.v0,r=this.v1,i=this.v2;return t.set(_g(e,n.x,r.x,i.x),_g(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wg=class extends og{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=this.v0,r=this.v1,i=this.v2;return t.set(_g(e,n.x,r.x,i.x),_g(e,n.y,r.y,i.y),_g(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tg=class extends og{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new R){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(gg(a,o.x,s.x,c.x,l.x),gg(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this}},Eg=Object.freeze({__proto__:null,ArcCurve:cg,CatmullRomCurve3:hg,CubicBezierCurve:yg,CubicBezierCurve3:bg,EllipseCurve:sg,LineCurve:xg,LineCurve3:Sg,QuadraticBezierCurve:Cg,QuadraticBezierCurve3:wg,SplineCurve:Tg}),e_=class extends og{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Eg[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Eg[n.type]().fromJSON(n))}return this}},t_=class extends e_{constructor(e){super(),this.type=`Path`,this.currentPoint=new R,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xg(this.currentPoint.clone(),new R(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Cg(this.currentPoint.clone(),new R(e,t),new R(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new yg(this.currentPoint.clone(),new R(e,t),new R(n,r),new R(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Tg([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new sg(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},n_=class extends t_{constructor(e){super(e),this.uuid=xc(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new t_().fromJSON(n))}return this}};function r_(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=i_(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=i_(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(h_(o))}i.sort(d_);for(let e=0;e<i.length;e++)n=f_(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return o_(a,o,n,s,c,l,0),o}function i_(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=E_(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=E_(i/r|0,e[i],e[i+1],a);return a&&b_(a,a.next)&&(e1(a),a=a.next),a}function a_(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(b_(n,n.next)||y_(n.prev,n,n.next)===0)){if(e1(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function o_(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=m_(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?c_(e,r,i,a):s_(e))t.push(c.i,e.i,l.i),e1(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=l_(a_(e),t),o_(e,t,n,r,i,a,2)):o===2&&u_(e,t,n,r,i,a):o_(a_(e),t,n,r,i,a,1);break}}}function s_(e){let t=e.prev,n=e.next;if(y_(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&__(r,o,i,s,a,c,p.x,p.y)&&y_(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function c_(e,t,n,r){let i=e.prev,a=e.next;if(y_(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=m_(f,p,t,n,r),_=m_(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&__(o,l,s,u,c,d,v.x,v.y)&&y_(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&__(o,l,s,u,c,d,y.x,y.y)&&y_(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&__(o,l,s,u,c,d,v.x,v.y)&&y_(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&__(o,l,s,u,c,d,y.x,y.y)&&y_(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function l_(e,t){let n=e;do{let r=n.prev,i=n.next.next;!b_(r,i)&&x_(r,n,n.next,i)&&w_(r,i)&&w_(i,r)&&(t.push(r.i,n.i,i.i),e1(n),e1(n.next),n=e=i),n=n.next}while(n!==e);return a_(n)}function u_(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&v_(o,e)){let s=T_(o,e);o=a_(o,o.next),s=a_(s,s.next),o_(o,t,n,r,i,a,0),o_(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function d_(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function f_(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(b_(e,n))return n;do{if(b_(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&g_(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);w_(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&p_(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=T_(n,e);return a_(r,r.next),a_(n,n.next)}function p_(e,t){return y_(e.prev,e,t.prev)<0&&y_(t.next,e,e.next)<0}function m_(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function h_(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function g_(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function __(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&g_(e,t,n,r,i,a,o,s)}function v_(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&x_(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(w_(e,t)&&w_(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(y_(e.prev,e,t.prev)||y_(e,t.prev,t))||b_(e,t)&&y_(e.prev,e,e.next)>0&&y_(t.prev,t,t.next)>0)}function y_(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function b_(e,t){return e.x===t.x&&e.y===t.y}function x_(e,t,n,r){let i=C_(y_(e,t,n)),a=C_(y_(e,t,r)),o=C_(y_(n,r,e)),s=C_(y_(n,r,t));return!!(i!==a&&o!==s||i===0&&S_(e,n,t)||a===0&&S_(e,r,t)||o===0&&S_(n,e,r)||s===0&&S_(n,t,r))}function S_(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function C_(e){return e>0?1:e<0?-1:0}function w_(e,t){return y_(e.prev,e,e.next)<0?y_(e,t,e.next)>=0&&y_(e,e.prev,t)>=0:y_(e,t,e.prev)<0||y_(e,e.next,t)<0}function T_(e,t){let n=t1(e.i,e.x,e.y),r=t1(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function E_(e,t,n,r){let i=t1(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function e1(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function t1(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var n1=class{static triangulate(e,t,n=2){return r_(e,t,n)}},r1=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];i1(e),a1(n,e);let a=e.length;t.forEach(i1);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,a1(n,t[e]);let o=n1.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function i1(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function a1(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var o1=class e extends tp{constructor(e=new n_([new R(.5,.5),new R(-.5,.5),new R(-.5,-.5),new R(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new gf(r,3)),this.setAttribute(`uv`,new gf(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?s1:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new z,b=new z,x=new z}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!r1.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];r1.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||pc(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new R(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new R(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let ne;if(p===0)ne=r1.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=r1.triangulateShape(e,t)}let N=ne.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<N;e++){let n=ne[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<N;e++){let n=ne[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<N;e++){let t=ne[e];oe(t[2],t[1],t[0])}for(let e=0;e<N;e++){let t=ne[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){ce(e),ce(t),ce(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function se(e,t,i,a){ce(e),ce(t),ce(a),ce(t),ce(i),ce(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function ce(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Eg[i.type]().fromJSON(i)),new e(r,t.options)}},s1={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new R(a,o),new R(s,c),new R(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new R(o,1-c),new R(l,1-d),new R(f,1-m),new R(h,1-_)]:[new R(s,1-c),new R(u,1-d),new R(p,1-m),new R(g,1-_)]}},c1=class e extends ag{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},l1=class e extends tp{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new gf(p,3)),this.setAttribute(`normal`,new gf(m,3)),this.setAttribute(`uv`,new gf(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},u1=class e extends tp{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new gf(p,3)),this.setAttribute(`normal`,new gf(m,3)),this.setAttribute(`uv`,new gf(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},d1=class e extends tp{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new gf(c,3)),this.setAttribute(`normal`,new gf(l,3)),this.setAttribute(`uv`,new gf(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function f1(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(m1(i))i.isRenderTargetTexture?(L(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(m1(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function p1(e){let t={};for(let n=0;n<e.length;n++){let r=f1(e[n]);for(let e in r)t[e]=r[e]}return t}function m1(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function h1(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:cl.workingColorSpace}var g1={clone:f1,merge:p1},_1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,y1=class extends up{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_1,this.fragmentShader=v1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=f1(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new B().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new yl().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new il().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new wl().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},b1=class extends y1{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},x1=class extends up{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new B(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new su,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},S1=class extends x1{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new R(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Sc(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new B(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new B(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new B(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},C1=class extends up{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new B(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new su,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},w1=class extends up{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=tc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},T1=class extends up{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function E1(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function e0(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function t0(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function n0(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var r0=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},i0=class extends r0{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ws,endingEnd:ws}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ts:i=e,o=2*t-n;break;case Es:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ts:a=e,s=2*n-t;break;case Es:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},a0=class extends r0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},o0=class extends r0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},s0=class extends r0{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=u0(n,t,g,y,r);i[p]=c0(x,o,_,b,m)}return i}};function c0(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function l0(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function u0(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=c0(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=l0(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var d0=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=E1(t,this.TimeBufferType),this.values=E1(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:E1(e.times,Array),values:E1(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),e0(e.settings)&&(n.settings={inTangents:E1(e.settings.inTangents,Array),outTangents:E1(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new o0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new a0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new i0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new s0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case bs:t=this.InterpolantFactoryMethodDiscrete;break;case xs:t=this.InterpolantFactoryMethodLinear;break;case Ss:t=this.InterpolantFactoryMethodSmooth;break;case Cs:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return L(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return bs;case this.InterpolantFactoryMethodLinear:return xs;case this.InterpolantFactoryMethodSmooth:return Ss;case this.InterpolantFactoryMethodBezier:return Cs}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;e0(this.settings)&&(f0(this.settings.inTangents,e),f0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(pc(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(pc(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){pc(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){pc(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){pc(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ss,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,e0(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function f0(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}d0.prototype.ValueTypeName=``,d0.prototype.TimeBufferType=Float32Array,d0.prototype.ValueBufferType=Float32Array,d0.prototype.DefaultInterpolation=xs;var p0=class extends d0{constructor(e,t,n){super(e,t,n)}};p0.prototype.ValueTypeName=`bool`,p0.prototype.ValueBufferType=Array,p0.prototype.DefaultInterpolation=bs,p0.prototype.InterpolantFactoryMethodLinear=void 0,p0.prototype.InterpolantFactoryMethodSmooth=void 0;var m0=class extends d0{constructor(e,t,n,r){super(e,t,n,r)}};m0.prototype.ValueTypeName=`color`;var h0=class extends d0{constructor(e,t,n,r){super(e,t,n,r)}};h0.prototype.ValueTypeName=`number`;var g0=class extends r0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)tl.slerpFlat(i,0,a,c-o,a,c,s);return i}},_0=class extends d0{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new g0(this.times,this.values,this.getValueSize(),e)}};_0.prototype.ValueTypeName=`quaternion`,_0.prototype.InterpolantFactoryMethodSmooth=void 0;var v0=class extends d0{constructor(e,t,n){super(e,t,n)}};v0.prototype.ValueTypeName=`string`,v0.prototype.ValueBufferType=Array,v0.prototype.DefaultInterpolation=bs,v0.prototype.InterpolantFactoryMethodLinear=void 0,v0.prototype.InterpolantFactoryMethodSmooth=void 0;var y0=class extends d0{constructor(e,t,n,r){super(e,t,n,r)}};y0.prototype.ValueTypeName=`vector`;var b0=class{constructor(e=``,t=-1,n=[],r=ec){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=xc(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(x0(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(d0.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=t0(o);o=n0(o,1,c),s=n0(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new h0(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function x0(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return h0;case`vector`:case`vector2`:case`vector3`:case`vector4`:return y0;case`color`:return m0;case`quaternion`:return _0;case`bool`:case`boolean`:return p0;case`string`:return v0}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),e0(e.settings)&&(n.settings={inTangents:E1(e.settings.inTangents,Float32Array),outTangents:E1(e.settings.outTangents,Float32Array)}),n}var S0={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(C0(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!C0(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function C0(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var w0=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},T0=class{constructor(e){this.manager=e===void 0?w0:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};T0.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var E0={},ev=class extends Error{constructor(e,t){super(e),this.response=t}},tv=class extends T0{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=S0.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(E0[e]!==void 0){E0[e].push({onLoad:t,onProgress:n,onError:r});return}E0[e]=[],E0[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&L(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=E0[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new ev(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{S0.add(`file:${e}`,t);let n=E0[e];delete E0[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=E0[e];if(n===void 0)throw this.manager.itemError(e),t;delete E0[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},nv=new WeakMap,rv=class extends T0{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=S0.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=nv.get(a);e===void 0&&(e=[],nv.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=lc(`img`);function s(){l(),t&&t(this);let n=nv.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}nv.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),S0.remove(`image:${e}`);let n=nv.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}nv.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),S0.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},iv=class extends T0{constructor(e){super(e)}load(e,t,n,r){let i=new vl,a=new rv(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},av=class extends wu{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new B(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ov=new wl,sv=new z,cv=new z,lv=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=ma,this.map=null,this.mapPass=null,this.matrix=new wl,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rh,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new yl(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;sv.setFromMatrixPosition(e.matrixWorld),t.position.copy(sv),cv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(cv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){ov.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(ov,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(ov)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},uv=new z,dv=new tl,fv=new z,pv=class extends wu{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new wl,this.projectionMatrix=new wl,this.projectionMatrixInverse=new wl,this.coordinateSystem=cc,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(uv,dv,fv),fv.x===1&&fv.y===1&&fv.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uv,dv,fv.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(uv,dv,fv),fv.x===1&&fv.y===1&&fv.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(uv,dv,fv.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},mv=new z,hv=new R,gv=new R,_v=class extends pv{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bc*2*Math.atan(Math.tan(yc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){mv.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mv.x,mv.y).multiplyScalar(-e/mv.z),mv.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mv.x,mv.y).multiplyScalar(-e/mv.z)}getViewSize(e,t){return this.getViewBounds(e,hv,gv),t.subVectors(gv,hv)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yc*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},vv=class extends lv{constructor(){super(new _v(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=bc*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},yv=class extends av{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(wu.DEFAULT_UP),this.updateMatrix(),this.target=new wu,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new vv}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},bv=class extends lv{constructor(){super(new _v(90,1,.5,500)),this.isPointLightShadow=!0}},xv=class extends av{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new bv}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Sv=class extends pv{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cv=class extends lv{constructor(){super(new Sv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wv=class extends av{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(wu.DEFAULT_UP),this.updateMatrix(),this.target=new wu,this.shadow=new Cv}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Tv=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ev=new WeakMap,ey=class extends T0{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&L(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&L(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=S0.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{Ev.has(a)===!0?(r&&r(Ev.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin===`anonymous`?`same-origin`:`include`,o.headers=this.requestHeader,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return S0.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),Ev.set(s,t),S0.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});S0.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ty=-90,ny=1,ry=class extends wu{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _v(ty,ny,e,t);r.layers=this.layers,this.add(r);let i=new _v(ty,ny,e,t);i.layers=this.layers,this.add(i);let a=new _v(ty,ny,e,t);a.layers=this.layers,this.add(a);let o=new _v(ty,ny,e,t);o.layers=this.layers,this.add(o);let s=new _v(ty,ny,e,t);s.layers=this.layers,this.add(s);let c=new _v(ty,ny,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},iy=class extends _v{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},ay=RegExp(`[\\[\\]\\.:\\/]`,`g`),oy=`[^\\[\\]\\.:\\/]`,sy=`((?:WC+[\\/:])*)`.replace(`WC`,oy),cy=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,oy),ly=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,oy),uy=RegExp(`^`+sy+`([^\\[\\]:\\/]+)?`+cy+ly+`$`),dy=[`material`,`materials`,`bones`,`map`],fy=class{constructor(e,t,n){let r=n||py.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},py=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ay,``)}static parseTrackName(e){let t=uy.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);dy.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){L(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){pc(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){pc(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){pc(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){pc(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){pc(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){pc(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){pc(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){pc(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){pc(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){pc(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function my(e,t,n,r){let i=function(e){switch(e){case ma:case ha:return{byteLength:1,components:1};case _a:case ga:case xa:return{byteLength:2,components:1};case Sa:case Ca:return{byteLength:2,components:4};case ya:case va:case ba:return{byteLength:4,components:1};case Ta:case Ea:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case eo:return e*t;case ao:case oo:return e*t/i.components*i.byteLength;case so:case co:return e*t*2/i.components*i.byteLength;case to:return e*t*3/i.components*i.byteLength;case no:case lo:return e*t*4/i.components*i.byteLength;case uo:case fo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case go:case vo:return Math.max(e,16)*Math.max(t,8)/4;case ho:case _o:return Math.max(e,8)*Math.max(t,8)/2;case yo:case bo:case So:case Co:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case xo:case wo:case To:case Eo:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case es:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ts:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ns:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case rs:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case is:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case as:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case os:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ss:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case cs:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ls:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case us:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case ds:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case fs:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ps:case ms:case hs:return Math.ceil(e/4)*Math.ceil(t/4)*16;case gs:case _s:return Math.ceil(e/4)*Math.ceil(t/4)*8;case vs:case ys:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}py.Composite=fy,py.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},py.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},py.prototype.GetterByBindingType=[py.prototype._getValue_direct,py.prototype._getValue_array,py.prototype._getValue_arrayElement,py.prototype._getValue_toArray],py.prototype.SetterByBindingTypeAndVersioning=[[py.prototype._setValue_direct,py.prototype._setValue_direct_setNeedsUpdate,py.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[py.prototype._setValue_array,py.prototype._setValue_array_setNeedsUpdate,py.prototype._setValue_array_setMatrixWorldNeedsUpdate],[py.prototype._setValue_arrayElement,py.prototype._setValue_arrayElement_setNeedsUpdate,py.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[py.prototype._setValue_fromArray,py.prototype._setValue_fromArray_setNeedsUpdate,py.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?L(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function hy(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gy(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var _y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},V={common:{diffuse:{value:new B(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new il},alphaMap:{value:null},alphaMapTransform:{value:new il},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new il}},envmap:{envMap:{value:null},envMapRotation:{value:new il},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new il}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new il}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new il},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new il},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new il},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new il}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new il}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new il}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new B(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new z},probesMax:{value:new z},probesResolution:{value:new z}},points:{diffuse:{value:new B(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new il},alphaTest:{value:0},uvTransform:{value:new il}},sprite:{diffuse:{value:new B(0xffffff)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new il},alphaMap:{value:null},alphaMapTransform:{value:new il},alphaTest:{value:0}}},vy={basic:{uniforms:p1([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:_y.meshbasic_vert,fragmentShader:_y.meshbasic_frag},lambert:{uniforms:p1([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new B(0)},envMapIntensity:{value:1}}]),vertexShader:_y.meshlambert_vert,fragmentShader:_y.meshlambert_frag},phong:{uniforms:p1([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new B(0)},specular:{value:new B(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_y.meshphong_vert,fragmentShader:_y.meshphong_frag},standard:{uniforms:p1([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new B(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_y.meshphysical_vert,fragmentShader:_y.meshphysical_frag},toon:{uniforms:p1([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new B(0)}}]),vertexShader:_y.meshtoon_vert,fragmentShader:_y.meshtoon_frag},matcap:{uniforms:p1([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:_y.meshmatcap_vert,fragmentShader:_y.meshmatcap_frag},points:{uniforms:p1([V.points,V.fog]),vertexShader:_y.points_vert,fragmentShader:_y.points_frag},dashed:{uniforms:p1([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_y.linedashed_vert,fragmentShader:_y.linedashed_frag},depth:{uniforms:p1([V.common,V.displacementmap]),vertexShader:_y.depth_vert,fragmentShader:_y.depth_frag},normal:{uniforms:p1([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:_y.meshnormal_vert,fragmentShader:_y.meshnormal_frag},sprite:{uniforms:p1([V.sprite,V.fog]),vertexShader:_y.sprite_vert,fragmentShader:_y.sprite_frag},background:{uniforms:{uvTransform:{value:new il},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_y.background_vert,fragmentShader:_y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new il}},vertexShader:_y.backgroundCube_vert,fragmentShader:_y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_y.cube_vert,fragmentShader:_y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_y.equirect_vert,fragmentShader:_y.equirect_frag},distance:{uniforms:p1([V.common,V.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_y.distance_vert,fragmentShader:_y.distance_frag},shadow:{uniforms:p1([V.lights,V.fog,{color:{value:new B(0)},opacity:{value:1}}]),vertexShader:_y.shadow_vert,fragmentShader:_y.shadow_frag}};vy.physical={uniforms:p1([vy.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new il},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new il},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new il},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new il},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new il},sheen:{value:0},sheenColor:{value:new B(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new il},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new il},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new il},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new il},attenuationDistance:{value:0},attenuationColor:{value:new B(0)},specularColor:{value:new B(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new il},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new il},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new il}}]),vertexShader:_y.meshphysical_vert,fragmentShader:_y.meshphysical_frag};var yy={r:0,b:0,g:0},by=new wl,xy=new il;xy.set(-1,0,0,0,1,0,0,0,1);function Sy(e,t,n,r,i,a){let o=new B(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(yy,h1(e)),n.buffers.color.setClear(yy.r,yy.g,yy.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new tm(new rg(1,1,1),new y1({name:`BackgroundCubeMaterial`,uniforms:f1(vy.backgroundCube.uniforms),vertexShader:vy.backgroundCube.vertexShader,fragmentShader:vy.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(by.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(xy),l.material.toneMapped=cl.getTransfer(i.colorSpace)!==ac,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new tm(new l1(2,2),new y1({name:`BackgroundMaterial`,uniforms:f1(vy.background.uniforms),vertexShader:vy.background.vertexShader,fragmentShader:vy.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=cl.getTransfer(i.colorSpace)!==ac,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function Cy(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function wy(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ty(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(L(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&l===!1&&L(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function Ey(e){let t=this,n=null,r=0,i=!1,a=!1,o=new cp,s=new il,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var e2=4,t2=6,n2=20,r2=256,i2=new Sv,a2=new B,o2=null,s2=0,c2=0,l2=!1,u2=new z,d2=new z,f2=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=u2}=i;o2=this._renderer.getRenderTarget(),s2=this._renderer.getActiveCubeFace(),c2=this._renderer.getActiveMipmapLevel(),l2=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=g2(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=h2(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(o2,s2,c2),this._renderer.xr.enabled=l2,e.scissorTest=!1,m2(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),o2=this._renderer.getRenderTarget(),s2=this._renderer.getActiveCubeFace(),c2=this._renderer.getActiveMipmapLevel(),l2=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:da,minFilter:da,generateMipmaps:!1,type:xa,format:no,colorSpace:rc,depthBuffer:!1},r=p2(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=p2(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=function(e){let t=[],n=[],r=e,i=e-e2+1+t2;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?d2.set(1,r,n):e===1?d2.set(-n,1,-r):e===2?d2.set(-n,r,1):e===3?d2.set(-1,r,-n):e===4?d2.set(-n,-1,r):d2.set(n,r,-1),d2.toArray(l,(e*6+t)*3)}}let u=new tp;u.setAttribute(`position`,new pf(c,3)),u.setAttribute(`outputDirection`,new pf(l,3)),n.push(new tm(u,null)),r>e2&&r--}return{lodMeshes:n,sizeLods:t}}(r)),this._blurMaterial=function(e,t,n){return new y1({name:`SphericalGaussianBlur`,defines:{SAMPLES:n2,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:_2(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t),this._ggxMaterial=function(e,t,n){return new y1({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:r2,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:_2(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new tm(new tp,e);this._renderer.compile(t,i2)}_sceneToCubeUV(e,t,n,r,i){let a=new _v(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(a2),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new tm(new rg,new gp({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(a2),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;m2(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=g2()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=h2());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;m2(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,i2)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-e2?n-d+e2:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,m2(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,i2),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,m2(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,i2)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];m2(t,3*l*(r>this._lodMax-e2?r-this._lodMax+e2:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,i2)}};function p2(e,t,n){let r=new xl(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function m2(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function h2(){return new y1({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:_2(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function g2(){return new y1({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_2(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function _2(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var v2=class extends xl{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Th(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new rg(5,5,5),i=new y1({name:`CubemapFromEquirect`,uniforms:f1(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new tm(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=da),new ry(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function y2(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new f2(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new f2(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new v2(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function b2(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&mc(`WebGLRenderer: `+e+` extension not supported.`),t}}}function x2(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?hf:mf)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function S2(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function C2(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:pc(`WebGLInfo: Unknown draw mode:`,r)}}}}function w2(e,t,n){let r=new WeakMap,i=new yl;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Sl(h,p,m,u);g.type=ba,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new R(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function T2(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var E2={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function e4(e,t,n,r,i,a){let o=new xl(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new tp;l.setAttribute(`position`,new gf([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new gf([0,2,0,0,2,0],2));let u=new b1({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new tm(l,u),f=new Sv(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,_=null,v=[],y=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<v.length;n++){let r=v[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){v=e,y=v.length>0&&v[0].isRenderPass===!0;let t=o.width,n=o.height;v.length>0&&s===null&&(s=new xl(t,n,{type:xa,depthBuffer:!1,stencilBuffer:!1}),c=new xl(t,n,{type:xa,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<v.length;e++){let r=v[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&v.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return y===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<v.length;i++){let a=v[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},cl.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=E2[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(d,f),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var t4=new vl,n4=new eg(1,1),r4=new Sl,i4=new r,a4=new Th,o4=[],s4=[],c4=new Float32Array(16),l4=new Float32Array(9),u4=new Float32Array(4);function d4(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=o4[i];if(a===void 0&&(a=new Float32Array(i),o4[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function f4(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function p4(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function m4(e,t){let n=s4[t];n===void 0&&(n=new Int32Array(t),s4[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function h4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function g4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f4(n,t))return;e.uniform2fv(this.addr,t),p4(n,t)}}function _4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(f4(n,t))return;e.uniform3fv(this.addr,t),p4(n,t)}}function v4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f4(n,t))return;e.uniform4fv(this.addr,t),p4(n,t)}}function y4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f4(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),p4(n,t)}else{if(f4(n,r))return;u4.set(r),e.uniformMatrix2fv(this.addr,!1,u4),p4(n,r)}}function b4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f4(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),p4(n,t)}else{if(f4(n,r))return;l4.set(r),e.uniformMatrix3fv(this.addr,!1,l4),p4(n,r)}}function x4(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f4(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),p4(n,t)}else{if(f4(n,r))return;c4.set(r),e.uniformMatrix4fv(this.addr,!1,c4),p4(n,r)}}function S4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function C4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f4(n,t))return;e.uniform2iv(this.addr,t),p4(n,t)}}function w4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(f4(n,t))return;e.uniform3iv(this.addr,t),p4(n,t)}}function T4(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f4(n,t))return;e.uniform4iv(this.addr,t),p4(n,t)}}function E4(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function e3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f4(n,t))return;e.uniform2uiv(this.addr,t),p4(n,t)}}function t3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(f4(n,t))return;e.uniform3uiv(this.addr,t),p4(n,t)}}function n3(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f4(n,t))return;e.uniform4uiv(this.addr,t),p4(n,t)}}function r3(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(n4.compareFunction=n.isReversedDepthBuffer()?518:515,a=n4):a=t4,n.setTexture2D(t||a,i)}function i3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||i4,i)}function a3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||a4,i)}function o3(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||r4,i)}function s3(e,t){e.uniform1fv(this.addr,t)}function c3(e,t){let n=d4(t,this.size,2);e.uniform2fv(this.addr,n)}function l3(e,t){let n=d4(t,this.size,3);e.uniform3fv(this.addr,n)}function u3(e,t){let n=d4(t,this.size,4);e.uniform4fv(this.addr,n)}function d3(e,t){let n=d4(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function f3(e,t){let n=d4(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function p3(e,t){let n=d4(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function m3(e,t){e.uniform1iv(this.addr,t)}function h3(e,t){e.uniform2iv(this.addr,t)}function g3(e,t){e.uniform3iv(this.addr,t)}function _3(e,t){e.uniform4iv(this.addr,t)}function v3(e,t){e.uniform1uiv(this.addr,t)}function y3(e,t){e.uniform2uiv(this.addr,t)}function b3(e,t){e.uniform3uiv(this.addr,t)}function x3(e,t){e.uniform4uiv(this.addr,t)}function S3(e,t,n){let r=this.cache,i=t.length,a=m4(n,i),o;f4(r,a)||(e.uniform1iv(this.addr,a),p4(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?n4:t4;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function C3(e,t,n){let r=this.cache,i=t.length,a=m4(n,i);f4(r,a)||(e.uniform1iv(this.addr,a),p4(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||i4,a[e])}function w3(e,t,n){let r=this.cache,i=t.length,a=m4(n,i);f4(r,a)||(e.uniform1iv(this.addr,a),p4(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||a4,a[e])}function T3(e,t,n){let r=this.cache,i=t.length,a=m4(n,i);f4(r,a)||(e.uniform1iv(this.addr,a),p4(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||r4,a[e])}var E3=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return h4;case 35664:return g4;case 35665:return _4;case 35666:return v4;case 35674:return y4;case 35675:return b4;case 35676:return x4;case 5124:case 35670:return S4;case 35667:case 35671:return C4;case 35668:case 35672:return w4;case 35669:case 35673:return T4;case 5125:return E4;case 36294:return e3;case 36295:return t3;case 36296:return n3;case 35678:case 36198:case 36298:case 36306:case 35682:return r3;case 35679:case 36299:case 36307:return i3;case 35680:case 36300:case 36308:case 36293:return a3;case 36289:case 36303:case 36311:case 36292:return o3}}(t.type)}},e6=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return s3;case 35664:return c3;case 35665:return l3;case 35666:return u3;case 35674:return d3;case 35675:return f3;case 35676:return p3;case 5124:case 35670:return m3;case 35667:case 35671:return h3;case 35668:case 35672:return g3;case 35669:case 35673:return _3;case 5125:return v3;case 36294:return y3;case 36295:return b3;case 36296:return x3;case 35678:case 36198:case 36298:case 36306:case 35682:return S3;case 35679:case 36299:case 36307:return C3;case 35680:case 36300:case 36308:case 36293:return w3;case 36289:case 36303:case 36311:case 36292:return T3}}(t.type)}},t6=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},n6=/(\w+)(\])?(\[|\.)?/g;function r6(e,t){e.seq.push(t),e.map[t.id]=t}function i6(e,t,n){let r=e.name,i=r.length;for(n6.lastIndex=0;;){let a=n6.exec(r),o=n6.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){r6(n,l===void 0?new E3(s,e,t):new e6(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new t6(s),r6(n,e)),n=e}}}var a6=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);i6(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function o6(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var s6=37297,c6=0,l6=new il;function u6(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var d6={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},f6=new z;function p6(e){return e!==``}function m6(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function h6(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var g6=/^[ \t]*#include +<([\w\d./]+)>/gm;function _6(e){return e.replace(g6,y6)}var v6=new Map;function y6(e,t){let n=_y[t];if(n===void 0){let e=v6.get(t);if(e!==void 0)n=_y[e],L(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return _6(n)}var b6=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x6(e){return e.replace(b6,S6)}function S6(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function C6(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var w6={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},T6={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`},E6={302:`ENVMAP_MODE_REFRACTION`},eb={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function tb(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return w6[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMap===!1?`ENVMAP_TYPE_CUBE`:T6[n.envMapMode]||`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:E6[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:eb[n.combine]||`ENVMAP_BLENDING_NONE`,f=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(p6).join(`
`),m=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(p6).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(p6).join(`
`)).length>0&&(_+=`
`)):(g=[C6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(p6).join(`
`),_=[C6(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:_y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=d6[t];return n===void 0?(L(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,_y.colorspace_pars_fragment,function(e,t){let n=function(e){cl._getMatrix(l6,cl.workingColorSpace,e);let t=`mat3( ${l6.elements.map(e=>e.toFixed(4))} )`;switch(cl.getTransfer(e)){case ic:return[t,`LinearTransferOETF`];case ac:return[t,`sRGBTransferOETF`];default:return L(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(cl.getLuminanceCoefficients(f6),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${f6.x.toFixed(4)}, ${f6.y.toFixed(4)}, ${f6.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(p6).join(`
`)),o=_6(o),o=m6(o,n),o=h6(o,n),s=_6(s),s=m6(s,n),s=h6(s,n),o=x6(o),s=x6(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=o6(i,i.VERTEX_SHADER,y),S=o6(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=u6(i,x,`vertex`),n=u6(i,S,`fragment`);pc(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):L(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new a6(i,h),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,s6)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=c6++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var nb=0,rb=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ib(e),t.set(e,n)),n}},ib=class{constructor(e){this.id=nb++,this.code=e,this.usedTimes=0}};function ab(e,t,n,r,i,a){let o=new cu,s=new rb,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision))!==i.precision&&L(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=vy[w];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,j=t.id}let ee=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),te=h.isInstancedMesh===!0,ne=h.isBatchedMesh===!0,N=!!i.map,re=!!i.matcap,ie=!!S,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,le=!!i.displacementMap,ue=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=pe&&!!i.anisotropyMap,xe=me&&!!i.clearcoatMap,Se=me&&!!i.clearcoatNormalMap,Ce=me&&!!i.clearcoatRoughnessMap,P=_e&&!!i.iridescenceMap,we=_e&&!!i.iridescenceThicknessMap,Te=ve&&!!i.sheenColorMap,Ee=ve&&!!i.sheenRoughnessMap,F=!!i.specularMap,et=!!i.specularColorMap,I=!!i.specularIntensityMap,tt=ye&&!!i.transmissionMap,nt=ye&&!!i.thicknessMap,rt=!!i.gradientMap,it=!!i.alphaMap,at=i.alphaTest>0,ot=!!i.alphaHash,st=!!i.extensions,ct=0;i.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(ct=e.toneMapping);let lt={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:ne,batchingColor:ne&&h._colorsTexture!==null,instancing:te,instancingColor:te&&h.instanceColor!==null,instancingMorph:te&&h.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:cl.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:N,matcap:re,envMap:ie,envMapMode:ie&&S.mapping,envMapCubeUVHeight:C,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:ue,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:be,clearcoat:me,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:P,iridescenceThicknessMap:we,sheen:ve,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:F,specularColorMap:et,specularIntensityMap:I,transmission:ye,transmissionMap:tt,thicknessMap:nt,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:it,alphaTest:at,alphaHash:ot,combine:i.combine,mapUv:N&&m(i.map.channel),aoMapUv:ae&&m(i.aoMap.channel),lightMapUv:oe&&m(i.lightMap.channel),bumpMapUv:se&&m(i.bumpMap.channel),normalMapUv:ce&&m(i.normalMap.channel),displacementMapUv:le&&m(i.displacementMap.channel),emissiveMapUv:ue&&m(i.emissiveMap.channel),metalnessMapUv:de&&m(i.metalnessMap.channel),roughnessMapUv:fe&&m(i.roughnessMap.channel),anisotropyMapUv:be&&m(i.anisotropyMap.channel),clearcoatMapUv:xe&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:P&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&m(i.sheenRoughnessMap.channel),specularMapUv:F&&m(i.specularMap.channel),specularColorMapUv:et&&m(i.specularColorMap.channel),specularIntensityMapUv:I&&m(i.specularIntensityMap.channel),transmissionMapUv:tt&&m(i.transmissionMap.channel),thicknessMapUv:nt&&m(i.thicknessMap.channel),alphaMapUv:it&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ce||pe),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(N||it),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:N&&i.map.isVideoTexture===!0&&cl.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&i.emissiveMap.isVideoTexture===!0&&cl.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||ne)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=vy[t];n=g1.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new tb(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function ob(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function sb(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cb(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lb(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||sb),r.length>1&&r.sort(t||cb),i.length>1&&i.sort(t||cb)}}}function ub(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new lb,e.set(t,[i])):n>=r.length?(i=new lb,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function db(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new B};break;case`SpotLight`:n={position:new z,direction:new z,color:new B,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new B,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new B,groundColor:new B};break;case`RectAreaLight`:n={color:new B,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}var fb=0;function pb(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function mb(e){let t=new db,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new z);let i=new z,a=new wl,o=new wl;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(pb);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=V.LTC_FLOAT_1,r.rectAreaLTC2=V.LTC_FLOAT_2):(r.rectAreaLTC1=V.LTC_HALF_1,r.rectAreaLTC2=V.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=fb++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function hb(e){let t=new mb(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)},pushLightProbeGrid:function(e){i.push(e)}}}function gb(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new hb(e),t.set(n,[a])):r>=i.length?(a=new hb(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _b=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yb=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],bb=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],xb=new wl,Sb=new z,Cb=new z;function wb(e,t,n){let r=new rh,i=new R,a=new R,o=new yl,s=new w1,c=new T1,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new y1({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:_b,fragmentShader:vb}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new tp;m.setAttribute(`position`,new pf(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new tm(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(L(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){L(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){L(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new xl(i.x,i.y,{format:so,type:xa,minFilter:da,magFilter:da,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new eg(i.x,i.y,ba),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ro,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ca,d.map.depthTexture.magFilter=ca}else l.isPointLight?(d.map=new v2(i.x),d.map.depthTexture=new tg(i.x,ya)):(d.map=new xl(i.x,i.y),d.map.depthTexture=new eg(i.x,i.y,ya)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ro,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=da,d.map.depthTexture.magFilter=da):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ca,d.map.depthTexture.magFilter=ca);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Sb.setFromMatrixPosition(l.matrixWorld),e.position.copy(Sb),Cb.copy(e.position),Cb.add(yb[t]),e.up.copy(bb[t]),e.lookAt(Cb),e.updateMatrixWorld(),n.makeTranslation(-Sb.x,-Sb.y,-Sb.z),xb.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(xb,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new xl(i.x,i.y,{format:so,type:xa}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Tb(e,t){let n=new function(){let t=!1,n=new yl,r=null,i=new yl(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=hc[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new B(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),N=e.getParameter(e.VIEWPORT),re=new yl().fromArray(ne),ie=new yl().fromArray(N);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),se(e.CULL_FACE),de(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:pc(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:pc(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:pc(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:pc(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){pc(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){pc(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){pc(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){pc(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){pc(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){pc(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){pc(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){pc(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){pc(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){pc(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new B(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Eb(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new R,u=new WeakMap,d=new Set,f,p=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function h(e,t){return m?new OffscreenCanvas(e,t):lc(`canvas`)}function g(e,t,n){let r=1,i=ue(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=h(n,a));let o=t?h(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),L(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&L(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function _(e){return e.generateMipmaps}function v(t){e.generateMipmap(t)}function y(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function b(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];L(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||L(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ic:cl.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function x(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,L(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function S(e,t){return _(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function C(e){let t=e.target;t.removeEventListener(`dispose`,C),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&T(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(t),t.isVideoTexture&&u.delete(t),t.isHTMLTexture&&d.delete(t)}function w(t){let n=t.target;n.removeEventListener(`dispose`,w),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function T(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let E=0;function D(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)L(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)L(`WebGLRenderer: Texture marked for update but image is incomplete`);else{te(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let O={[aa]:e.REPEAT,[oa]:e.CLAMP_TO_EDGE,[sa]:e.MIRRORED_REPEAT},k={[ca]:e.NEAREST,[la]:e.NEAREST_MIPMAP_NEAREST,[ua]:e.NEAREST_MIPMAP_LINEAR,[da]:e.LINEAR,[fa]:e.LINEAR_MIPMAP_NEAREST,[pa]:e.LINEAR_MIPMAP_LINEAR},A={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function j(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&L(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,O[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,O[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,O[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,k[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,k[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,A[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ee(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,C));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&T(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function M(e,t,n){return Math.floor(Math.floor(e/n)/t)}function te(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ee(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=cl.getPrimaries(cl.workingColorSpace),r=o.colorSpace===``?null:cl.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=g(o.image,!1,i.maxTextureSize);t=le(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=b(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);j(c,o);let h,y=o.mipmaps,C=o.isVideoTexture!==!0,w=f.__version===void 0||l===!0,T=u.dataReady,E=S(o,t);if(o.isDepthTexture)m=x(o.format===io,o.type),w&&(C?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(y.length>0){C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else C?(w&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=M(n.start,r.width,4),c=M(t.start,r.width,4);n.start<=i+1&&a===c&&M(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){C&&w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,y[0].width,y[0].height,t.depth);for(let i=0,a=y.length;i<a;i++)if(h=y[i],o.format!==1023){if(r!==null){if(C){if(T){if(o.layerUpdates.size>0){let t=my(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else C?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{C&&w&&n.texStorage2D(e.TEXTURE_2D,E,m,y[0].width,y[0].height);for(let t=0,i=y.length;t<i;t++)h=y[t],o.format===1023?C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):C?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(C){if(w&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=my(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)C?(w&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(w){if(C)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(y.length>0){if(C&&w){let t=ue(y[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=y.length;t<i;t++)h=y[t],C?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(C){if(w){let r=ue(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);_(o)&&v(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ne(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=b(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function N(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=x(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=b(o.internalFormat,c,l,o.normalized,o.colorSpace);ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function re(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,C)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),j(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else D(i.depthTexture,0);let u=l.__webglTexture,d=se(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ie(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)re(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?re(i.__webglFramebuffer[0],t,0):re(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),N(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),N(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ae=[],oe=[];function se(e){return Math.min(i.maxSamples,e.samples)}function ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function le(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(cl.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&L(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):pc(`WebGLTextures: Unsupported texture color space:`,n)),t}function ue(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=E;return e>=i.maxTextures&&L(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),E+=1,e},this.resetTextureUnits=function(){E=0},this.getTextureUnits=function(){return E},this.setTextureUnits=function(e){E=e},this.setTexture2D=D,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?te(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?te(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,o){let s=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ee(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=cl.getPrimaries(cl.workingColorSpace),r=o.colorSpace===``?null:cl.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=g(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=le(o,m[e]);let h=m[0],y=a.convert(o.format,o.colorSpace),x=a.convert(o.type),C=b(o.internalFormat,y,x,o.normalized,o.colorSpace),w=o.isVideoTexture!==!0,T=u.__version===void 0||c===!0,E=l.dataReady,D=S(o,h),O;if(j(e.TEXTURE_CUBE_MAP,o),f){w&&T&&n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,h.width,h.height);for(let t=0;t<6;t++){O=m[t].mipmaps;for(let r=0;r<O.length;r++){let i=O[r];o.format===1023?w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,y,x,i.data):y===null?L(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):w?E&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,y,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,C,i.width,i.height,0,i.data)}}}else{if(O=o.mipmaps,w&&T){O.length>0&&D++;let t=ue(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,D,C,t.width,t.height)}for(let t=0;t<6;t++)if(p){w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,y,x,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,m[t].width,m[t].height,0,y,x,m[t].data);for(let r=0;r<O.length;r++){let i=O[r].image[t].image;w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,y,x,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,i.width,i.height,0,y,x,i.data)}}else{w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,y,x,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,C,y,x,m[t]);for(let r=0;r<O.length;r++){let i=O[r];w?E&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,y,x,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,C,y,x,i.image[t])}}}_(o)&&v(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ne(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ie(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,w);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=b(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),N(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),j(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ne(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ne(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(i)&&v(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),j(c,a),ne(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),_(a)&&v(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),j(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ne(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ne(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);_(i)&&v(r),n.unbindTexture()}t.depthBuffer&&ie(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(_(a)){let t=y(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),v(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ae.length=0,oe.length=0,ae.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(ae.push(l),oe.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,oe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ae))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=ce,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function e8(e,t){return{convert:function(n,r=``){let i,a=cl.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var t8=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n8=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,r8=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ng(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new y1({vertexShader:t8,fragmentShader:n8,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tm(new l1(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},i8=class extends gc{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new r8,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new R,C=null,w=null,T=new _v;T.viewport=new yl;let E=new _v;E.viewport=new yl;let D=[T,E],O=new iy,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ed,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ed,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ed,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&L(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?io:ro,a=_.stencil?wa:ya);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new xl(d.textureWidth,d.textureHeight,{format:no,type:ma,depthTexture:new eg(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new xl(f.framebufferWidth,f.framebufferHeight,{format:no,type:ma,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}let te=new z,ne=new z;function N(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;N(O,i);for(let e=0;e<a.length;e++)N(a[e],i);a.length===2?function(e,t,n){te.setFromMatrixPosition(t.matrixWorld),ne.setFromMatrixPosition(n.matrixWorld);let r=te.distanceTo(ne),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(O,T,E):O.projectionMatrix.copy(T.projectionMatrix),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=bc*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new hy;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new _v,o.layers.enable(n),o.viewport=new yl,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new ng,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},a8=new wl,o8=new il;o8.set(-1,0,0,0,1,0,0,0,1);function s8(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(a8.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(o8),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,h1(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function c8(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=u(i);l(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else l(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function l(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function u(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?L(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):L(`WebGLRenderer: Unsupported uniform value type.`,e),t}function d(t){let n=t.target;n.removeEventListener(`dispose`,d);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,l){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=u(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return pc(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,d));let p=l.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)c(t[n],e,n,a);else c(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var l8=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),u8=null,d8=class{constructor(e={}){let{canvas:t=function(){let e=lc(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ma}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([lo,co,oo]),g=new Set([ma,ya,_a,wa,Sa,Ca]),_=new Uint32Array(4),v=new Int32Array(4),y=new z,b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=nc;let j=0,ee=0,M=null,te=-1,ne=null,N=new yl,re=new yl,ie=null,ae=new B(0),oe=0,se=t.width,ce=t.height,le=1,ue=null,de=null,fe=new yl(0,0,se,ce),pe=new yl(0,0,se,ce),me=!1,he=new rh,ge=!1,_e=!1,ve=new wl,ye=new z,be=new yl,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return M===null?le:1}let P=n;function we(e,n){return t.getContext(e,n)}let Te,Ee,F,et,I,tt,nt,rt,it,at,ot,st,ct,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,xt,!1),t.addEventListener(`webglcontextrestored`,St,!1),t.addEventListener(`webglcontextcreationerror`,Ct,!1),P===null){let t=`webgl2`;if((P=we(t,e))===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}yt()}catch(e){throw t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,Ct,!1),pc(`WebGLRenderer: `+e.message),e}function yt(){Te=new b2(P),Te.init(),gt=new e8(P,Te),Ee=new Ty(P,Te,e,gt),F=new Tb(P,Te),Ee.reversedDepthBuffer&&d&&F.buffers.depth.setReversed(!0),O=P.createFramebuffer(),k=P.createFramebuffer(),A=P.createFramebuffer(),et=new C2(P),I=new ob,tt=new Eb(P,Te,F,I,Ee,gt,et),nt=new y2(T),rt=new gy(P),_t=new Cy(P,rt),it=new x2(P,rt,et,_t),at=new T2(P,it,rt,_t,et),pt=new w2(P,Ee,tt),ut=new Ey(I),ot=new ab(T,nt,Te,Ee,_t,ut),st=new s8(T,I),ct=new ub,lt=new gb(Te),ft=new Sy(T,nt,F,at,p,s),dt=new wb(T,at,Ee),vt=new c8(P,et,Ee,F),mt=new wy(P,Te,et),ht=new S2(P,Te,et),et.programs=ot.programs,T.capabilities=Ee,T.extensions=Te,T.properties=I,T.renderLists=ct,T.shadowMap=dt,T.state=F,T.info=et}m!==1009&&(w=new e4(m,t.width,t.height,o,r,i));let bt=new i8(T,P);function xt(e){e.preventDefault(),dc(`WebGLRenderer: Context Lost.`),E=!0}function St(){dc(`WebGLRenderer: Context Restored.`),E=!1;let e=et.autoReset,t=dt.enabled,n=dt.autoUpdate,r=dt.needsUpdate,i=dt.type;yt(),et.autoReset=e,dt.enabled=t,dt.autoUpdate=n,dt.needsUpdate=r,dt.type=i}function Ct(e){pc(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function wt(e){let t=e.target;t.removeEventListener(`dispose`,wt),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){ot.releaseProgram(e)}),e.isShaderMaterial&&ot.releaseShaderCache(e))})(e),I.remove(e)}(t)}function Tt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ge===!0&&ut.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ln(e,t,r),e.side=0,e.needsUpdate=!0,ln(e,t,r),e.side=2):ln(e,t,r)}this.xr=bt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&(le=e,this.setSize(se,ce,!1))},this.getSize=function(e){return e.set(se,ce)},this.setSize=function(e,n,r=!0){bt.isPresenting?L(`WebGLRenderer: Can't change size while VR device is presenting.`):(se=e,ce=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(se*le,ce*le).floor()},this.setDrawingBufferSize=function(e,n,r){se=e,ce=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)pc(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){L(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(N)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),F.viewport(N.copy(fe).multiplyScalar(le).round())},this.getScissor=function(e){return e.copy(pe)},this.setScissor=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),F.scissor(re.copy(pe).multiplyScalar(le).round())},this.getScissorTest=function(){return me},this.setScissorTest=function(e){F.setScissorTest(me=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=ft.getClearColor(),r=ft.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,P.clearBufferuiv(P.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,P.clearBufferiv(P.COLOR,0,v))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,xt,!1),t.removeEventListener(`webglcontextrestored`,St,!1),t.removeEventListener(`webglcontextcreationerror`,Ct,!1),ft.dispose(),ct.dispose(),lt.dispose(),I.dispose(),nt.dispose(),at.dispose(),_t.dispose(),vt.dispose(),ot.dispose(),bt.dispose(),bt.removeEventListener(`sessionstart`,en),bt.removeEventListener(`sessionend`,tn),nn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=xe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=xe),tt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:cl.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=nt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),b=x.state.lights;if(ge===!0&&(_e===!0||e!==ne)){let t=e===ne&&r.id===te;ut.setState(r,e,t)}let S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version?S=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==ut.numPlanes||v.numIntersection!==ut.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=x.state.lightProbeGridArray.length>0&&(S=!0):S=!0:S=!0:S=!0:(S=!0,v.__version=r.version);let C=v.currentProgram;S===!0&&(C=ln(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,C,v));let w=!1,E=!1,O=!1,k=C.getUniforms(),A=v.uniforms;if(F.useProgram(C.program)&&(O=E=w=!0),r.id!==te&&(te=r.id,E=!0),v.needsLights){let e=function(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];y.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(y))return n}return null}(x.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,E=!0)}if(w||ne!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(P,`projectionMatrix`,e.projectionMatrix),k.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(P,ye.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&k.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,O=E=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&k.setValue(P,`sunShadowMap`,b.state.sunShadowMap,tt),b.state.directionalShadowMap.length>0&&k.setValue(P,`directionalShadowMap`,b.state.directionalShadowMap,tt),b.state.spotShadowMap.length>0&&k.setValue(P,`spotShadowMap`,b.state.spotShadowMap,tt),b.state.pointShadowMap.length>0&&k.setValue(P,`pointShadowMap`,b.state.pointShadowMap,tt)),i.isSkinnedMesh){k.setOptional(P,i,`bindMatrix`),k.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(P,`boneTexture`,e.boneTexture,tt))}i.isBatchedMesh&&(k.setOptional(P,i,`batchingTexture`),k.setValue(P,`batchingTexture`,i._matricesTexture,tt),k.setOptional(P,i,`batchingIdTexture`),k.setValue(P,`batchingIdTexture`,i._indirectTexture,tt),k.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(P,`batchingColorTexture`,i._colorsTexture,tt));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&pt.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(u8===null&&(u8=new mm(l8,16,16,so,xa),u8.name=`DFG_LUT`,u8.minFilter=da,u8.magFilter=da,u8.wrapS=oa,u8.wrapT=oa,u8.generateMipmaps=!1,u8.needsUpdate=!0),u8)),E){if(k.setValue(P,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,O),a&&r.fog===!0&&st.refreshFogUniforms(A,a),st.refreshMaterialUniforms(A,r,le,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;A.probesSH.value=e.texture,A.probesMin.value.copy(e.boundingBox.min),A.probesMax.value.copy(e.boundingBox.max),A.probesResolution.value.copy(e.resolution)}a6.upload(P,un(v),A,tt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(a6.upload(P,un(v),A,tt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(P,`center`,i.center),k.setValue(P,`modelViewMatrix`,i.modelViewMatrix),k.setValue(P,`normalMatrix`,i.normalMatrix),k.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];vt.update(n,C),vt.bind(n,C)}}return C}(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=it.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;_t.setup(i,r,s,n,c);let h,g=mt;if(c!==null&&(h=rt.get(c),(g=ht).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*Ce()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*Ce()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Te.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?rt.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=lt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),_e=this.localClippingEnabled,(ge=ut.init(this.clippingPlanes,_e))===!0&&ut.setGlobalState(this.clippingPlanes,t),D!==null&&dt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];Tt(o,n,t,e),r.add(o)}else Tt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Te.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let Et=null;function en(){nn.stop()}function tn(){nn.start()}let nn=new hy;function rn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)x.pushLightProbeGrid(e);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(he)){r&&be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ve);let i=at.update(e),a=e.material;a.visible&&b.push(e,i,a,n,be.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(he))){let i=at.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),be.copy(e.boundingSphere.center)),be.applyMatrix4(e.matrixWorld).applyMatrix4(ve)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,be.z,s,t)}}else a.visible&&b.push(e,i,a,n,be.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)rn(i[e],t,n,r)}function an(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ge===!0&&ut.setGlobalState(T.clippingPlanes,n),r&&F.viewport(N.copy(r)),i.length>0&&sn(i,t,n),a.length>0&&sn(a,t,n),o.length>0&&sn(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function on(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Te.has(`EXT_color_buffer_half_float`)||Te.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new xl(1,1,{generateMipmaps:!0,type:e?xa:ma,minFilter:pa,samples:Math.max(4,Ee.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:cl.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||N;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ae),(oe=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Se&&ft.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ge===!0&&ut.setGlobalState(T.clippingPlanes,r),sn(e,n,r),tt.updateMultisampleRenderTarget(a),tt.updateRenderTargetMipmap(a),Te.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,cn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(tt.updateMultisampleRenderTarget(a),tt.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ae,oe),d!==void 0&&(r.viewport=d),T.toneMapping=u}function sn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&cn(o,t,n,s,l,c)}}function cn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function ln(e,t,n){t.isScene!==!0&&(t=xe);let r=I.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ot.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ot.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=nt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,wt),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return dn(e,s),d}else s.uniforms=ot.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ot.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=ut.uniform),dn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=x.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function un(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=a6.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function dn(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function fn(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ee.textureFormatReadable(e.format),t.__typeReadable=Ee.textureTypeReadable(e.type)),t}nn.setAnimationLoop(function(e){Et&&Et(e)}),typeof self<`u`&&nn.setContext(self),this.setAnimationLoop=function(e){Et=e,bt.setAnimationLoop(e),e===null?nn.stop():nn.start()},bt.addEventListener(`sessionstart`,en),bt.addEventListener(`sessionend`,tn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){pc(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=bt.enabled===!0&&bt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),bt.enabled===!0&&bt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(bt.cameraAutoUpdate===!0&&bt.updateCamera(t),t=bt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=lt.get(e,C.length),x.init(t),x.state.textureUnits=tt.getTextureUnits(),C.push(x),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),he.setFromProjectionMatrix(ve,cc,t.reversedDepth),_e=this.localClippingEnabled,ge=ut.init(this.clippingPlanes,_e),b=ct.get(e,S.length),b.init(),S.push(b),bt.enabled===!0&&bt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&rn(e,t,-1/0,T.sortObjects)}rn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),(Se=bt.enabled===!1||bt.isPresenting===!1||bt.hasDepthSensing()===!1)&&ft.addToRenderList(b,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ge===!0&&ut.beginShadows();let i=x.state.shadowsArray;if(dt.render(i,e,t),ge===!0&&ut.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)on(n,r,e,i[t]);Se&&ft.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];an(b,e,n,n.viewport)}}else r.length>0&&on(n,r,e,t),Se&&ft.render(e),an(b,e,t)}M!==null&&ee===0&&(tt.updateMultisampleRenderTarget(M),tt.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),_t.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],tt.setTextureUnits(x.state.textureUnits),ge===!0&&ut.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest,F.viewport(N),F.scissor(re),F.setScissorTest(ie),te=-1;return}if(o.__webglFramebuffer===void 0)tt.setupRenderTarget(e);else if(o.__hasExternalTextures)tt.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);tt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&tt.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,N.copy(e.viewport),re.copy(e.scissor),ie=e.scissorTest}else N.copy(fe).multiplyScalar(le).floor(),re.copy(pe).multiplyScalar(le).floor(),ie=me;if(n!==0&&(r=O),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(N),F.scissor(re),F.setScissorTest(ie),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=I.get(e.textures[r]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}te=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){pc(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=fn(o);if(u.__formatReadable===!1){pc(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){pc(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,gt.convert(c),gt.convert(l),a)}finally{let e=M===null?null:I.get(M).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=fn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,gt.convert(l),gt.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=M===null?null:I.get(M).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;tt.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=gt.convert(t.format),_=gt.convert(t.type),v;t.isData3DTexture?(tt.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(tt.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(tt.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,o,s,f,p,o,s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,k),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,o,s,f,p,o,s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&tt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?tt.setTextureCube(e,0):e.isData3DTexture?tt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?tt.setTexture2DArray(e,0):tt.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,F.reset(),_t.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return cc}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=cl._getDrawingBufferColorSpace(e),t.unpackColorSpace=cl._getUnpackColorSpace()}},f8={},p8=new iv,m8={mu:`#eef6da`,pa:`#cfe8a0`,hobak:`#dcecb0`,oi:`#cfe8a4`,carrot:`#ff9a3c`,onion:`#f4f4dc`,goguma:`#ffd77c`,baechu:`#e6f0b0`,gogi:`#ffb0a0`,steak:`#ff9a88`,salmon:`#ff9a68`,truf:`#c8a888`,lob:`#fff0e6`,berry:`#ff5a5a`,star:`#ffe06a`,drag:`#ffffff`,peach:`#ffcf80`},h8=(e,t,n)=>new Promise(r=>p8.load(e,e=>{e.flipY=n,e.anisotropy=4,t&&(e.colorSpace=nc),e.generateMipmaps=!0,r(e)},void 0,()=>r(null))),g8,_8=e=>f8[e]?.ok;function v8(e){if(f8[e])return f8[e].p;let t=f8[e]={c:new Map};return t.p=Promise.all([fetch(`m/i_${e}.json`).then(e=>e.json()),h8(`m/i_${e}_c.webp`,1,!1),h8(`m/i_${e}_n.webp`,0,!1),h8(`m/i_${e}_s.webp`,1,!0)]).then(async([n,r,i,a])=>{let o=t.h=n.h,s=Uint8Array.from(atob(n.d),e=>e.charCodeAt(0)).buffer,c=(o.nu+1)*(o.nv+1),l=c+o.nd,u=0,d=((e,t)=>{let n=new e(s,u,t);return u+=n.byteLength,u+=-u&3,n})(Int16Array,l*3),f=new Int8Array(s,u,l*3);u+=l*3;let p=new Uint8Array(s,u,o.nd*3);u+=o.nd*3,u+=-u&3;let m=new Uint16Array(s,u,o.ni),h=(e,t,n,r)=>{let i=new Float32Array(e.length*(6+n)),a=0;for(let t of e){for(let e=0;e<3;e++)i[a++]=d[t*3+e]/32767*o.sc;for(let e=0;e<3;e++)i[a++]=f[t*3+e]/127;r(t,i,a),a+=n}return{v:i,s:6+n}},g=[];for(let e=0;e<o.nu;e++)for(let t=0;t<o.nv;t++){let n=e*(o.nv+1)+t,r=n+o.nv+1;g.push(n,r,r+1,n,r+1,n+1)}t.b=h(g,0,2,(e,t,n)=>{t[n]=Math.floor(e/(o.nv+1))/o.nu,t[n+1]=e%(o.nv+1)/o.nv});let _=new Uint32Array(o.ni);for(let e=0;e<o.ni;e++)_[e]=m[e]+c;let v=new B;t.d=o.ni?h(_,0,3,(e,t,n)=>{let r=(e-c)*3;v.setRGB(p[r]/255,p[r+1]/255,p[r+2]/255,nc),t[n]=v.r,t[n+1]=v.g,t[n+2]=v.b}):null;let y=o.glow?{emissive:`#ffffff`,emissiveMap:r,emissiveIntensity:o.glow}:{};return t.m=[new S1({map:r,normalMap:i,roughness:o.rough,clearcoat:o.coat,clearcoatRoughness:o.crough,clearcoatNormalMap:i,...y}),new S1({vertexColors:!0,roughness:.42,clearcoat:.35,clearcoatRoughness:.35,side:2}),new S1({map:a,roughness:.38,clearcoat:.45,clearcoatRoughness:.22,emissive:`#ffffff`,emissiveMap:a,emissiveIntensity:.2})],t.ok=1,await g8?.(t,e),t}).catch(()=>{delete f8[e]})}var y8=e=>f8[e].h;function b8({v:e,s:t},n,r,i){let a=new Float32Array(65536),o=0,s=e=>{if(o+t>a.length){let e=new Float32Array(a.length*2);e.set(a),a=e}a.set(e,o),o+=t},c=(e,n,r,i)=>{let a=[];for(let o=0;o<e.length;o++){let s=e[o],c=e[(o+1)%e.length],l=(s[0]-n)*r,u=(c[0]-n)*r;if(l>=0&&a.push(s),l>=0!=u>=0){let e=l/(l-u),n=new Float32Array(t);for(let r=0;r<t;r++)n[r]=s[r]+(c[r]-s[r])*e;a.push(n),i?.push([n[1],n[2]])}}return a};for(let a=0;a<e.length;a+=3*t){let o=e[a],l=e[a+t],u=e[a+2*t],d=Math.min(o,l,u),f=Math.max(o,l,u);if(f<n||d>r)continue;if(d>=n&&f<=r){for(let n=0;n<3;n++)s(e.subarray(a+n*t,a+(n+1)*t));continue}let p=[e.subarray(a,a+t),e.subarray(a+t,a+2*t),e.subarray(a+2*t,a+3*t)];d<n&&(p=c(p,n,1,i?.[0])),p.length&&f>r&&(p=c(p,r,-1,i?.[1]));for(let e=1;e+1<p.length;e++)s(p[0]),s(p[e]),s(p[e+1])}return a.slice(0,o)}function x8(e,t,n){let r=new tp,i=new np(e,t);return r.setAttribute(`position`,new ip(i,3,0)),r.setAttribute(`normal`,new ip(i,3,3)),n?r.setAttribute(`uv`,new ip(i,2,6)):r.setAttribute(`color`,new ip(i,3,6)),r}function S8(e,t,n,r,i){if(e.length<6)return;let a=9,o=-9,s=9,c=-9,l=0;for(let[t,n]of e)a=Math.min(a,t),o=Math.max(o,t),s=Math.min(s,n),c=Math.max(c,n),l=Math.max(l,Math.hypot(t,n));let u=r===2,d=u?0:(a+o)/2,f=u?0:(s+c)/2,p=(o-a)/2,m=(c-s)/2,h=e.map(([e,t])=>[e,t,Math.atan2((e-d)/p,(t-f)/m)]).sort((e,t)=>e[2]-t[2]),g=e=>u?[e[1]/l,e[0]/l]:r?[Math.cos(e[2])*.985,Math.sin(e[2])*.985]:[(e[1]-f)/m*.985,(e[0]-d)/p*.985],_=(e,r,a)=>i.push(t,e,r,n,0,0,.5+a[0]/2,.5+a[1]/2);for(let e=0;e<h.length;e++){let t=h[e],r=h[(e+1)%h.length];n>0&&([t,r]=[r,t]),_(d,f,[0,0]),_(t[0],t[1],g(t)),_(r[0],r[1],g(r))}}function C8(e,t,n){let r=f8[e],i=t.toFixed(3)+`|`+n.toFixed(3),a=r.c.get(i);if(!a){let e=[[],[]],o=[],s=b8(r.b,t,n,e);S8(e[0],t,-1,r.h.rnd,o),S8(e[1],n,1,r.h.rnd,o);let c=r.d?b8(r.d,t,n):[];a=[s.length?x8(s,8,1):null,c.length?x8(c,9):null,o.length?x8(new Float32Array(o),8,1):null],r.c.set(i,a)}let o=new Tu;return a.forEach((e,t)=>e&&o.add(new tm(e,r.m[t]))),o}function w8(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function T8(e){let t=new Map,n=new Map,r=e.clone();return E8(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function E8(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)E8(e.children[r],t.children[r],n)}var ex=class extends T0{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new sx(e)}),this.register(function(e){return new cx(e)}),this.register(function(e){return new _x(e)}),this.register(function(e){return new vx(e)}),this.register(function(e){return new yx(e)}),this.register(function(e){return new ux(e)}),this.register(function(e){return new dx(e)}),this.register(function(e){return new fx(e)}),this.register(function(e){return new px(e)}),this.register(function(e){return new ox(e)}),this.register(function(e){return new mx(e)}),this.register(function(e){return new lx(e)}),this.register(function(e){return new gx(e)}),this.register(function(e){return new hx(e)}),this.register(function(e){return new ix(e)}),this.register(function(e){return new bx(e,rx.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new bx(e,rx.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new xx(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=Tv.extractUrlBase(e);a=Tv.resolveURL(t,this.path)}else a=Tv.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new tv(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Sx){try{a[rx.KHR_BINARY_GLTF]=new Tx(e)}catch(e){r&&r(e);return}i=JSON.parse(a[rx.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new S5(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case rx.KHR_MATERIALS_UNLIT:a[t]=new ax;break;case rx.KHR_DRACO_MESH_COMPRESSION:a[t]=new Ex(i,this.dracoLoader);break;case rx.KHR_TEXTURE_TRANSFORM:a[t]=new e5;break;case rx.KHR_MESH_QUANTIZATION:a[t]=new t5;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function tx(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function nx(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var rx={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},ix=class{constructor(e){this.parser=e,this.name=rx.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new B(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],rc);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new wv(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new xv(s),o.distance=c;break;case`spot`:o=new yv(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),g5(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},ax=class{constructor(){this.name=rx.KHR_MATERIALS_UNLIT}getMaterialType(){return gp}extendParams(e,t,n){let r=[];e.color=new B(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],rc),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,nc))}return Promise.all(r)}},ox=class{constructor(e){this.parser=e,this.name=rx.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=nx(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},sx=class{constructor(e){this.parser=e,this.name=rx.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return nx(this.parser,e,this.name)===null?null:S1}extendMaterialParams(e,t){let n=nx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new R(e,e)}return Promise.all(r)}},cx=class{constructor(e){this.parser=e,this.name=rx.KHR_MATERIALS_DISPERSION}getMaterialType(e){return nx(this.parser,e,this.name)===null?null:S1}extendMaterialParams(e,t){let n=nx(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},lx=class{constructor(e){this.parser=e,this.name=rx.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return nx(this.parser,e,this.name)===null?null:S1}extendMaterialParams(e,t){let n=nx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},ux=class{constructor(e){this.parser=e,this.name=rx.KHR_MATERIALS_SHEEN}getMaterialType(e){return nx(this.parser,e,this.name)===null?null:S1}extendMaterialParams(e,t){let n=nx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new B(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],rc)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,nc)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},dx=class{constructor(e){this.parser=e,this.name=rx.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return nx(this.parser,e,this.name)===null?null:S1}extendMaterialParams(e,t){let n=nx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},fx=class{constructor(e){this.parser=e,this.name=rx.KHR_MATERIALS_VOLUME}getMaterialType(e){return nx(this.parser,e,this.name)===null?null:S1}extendMaterialParams(e,t){let n=nx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new B().setRGB(i[0],i[1],i[2],rc),Promise.all(r)}},px=class{constructor(e){this.parser=e,this.name=rx.KHR_MATERIALS_IOR}getMaterialType(e){return nx(this.parser,e,this.name)===null?null:S1}extendMaterialParams(e,t){let n=nx(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},mx=class{constructor(e){this.parser=e,this.name=rx.KHR_MATERIALS_SPECULAR}getMaterialType(e){return nx(this.parser,e,this.name)===null?null:S1}extendMaterialParams(e,t){let n=nx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new B().setRGB(i[0],i[1],i[2],rc),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,nc)),Promise.all(r)}},hx=class{constructor(e){this.parser=e,this.name=rx.EXT_MATERIALS_BUMP}getMaterialType(e){return nx(this.parser,e,this.name)===null?null:S1}extendMaterialParams(e,t){let n=nx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},gx=class{constructor(e){this.parser=e,this.name=rx.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return nx(this.parser,e,this.name)===null?null:S1}extendMaterialParams(e,t){let n=nx(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},_x=class{constructor(e){this.parser=e,this.name=rx.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},vx=class{constructor(e){this.parser=e,this.name=rx.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},yx=class{constructor(e){this.parser=e,this.name=rx.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},bx=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},xx=class{constructor(e){this.name=rx.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==a5.TRIANGLES&&e.mode!==a5.TRIANGLE_STRIP&&e.mode!==a5.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new wl,n=new z,a=new tl,s=new z(1,1,1),c=new Em(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new vm(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new tp,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new vm(t.array,t.itemSize,t.normalized))}wu.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Sx=`glTF`,Cx=12,wx={JSON:0x4e4f534a,BIN:5130562},Tx=class{constructor(e){this.name=rx.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Cx),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Sx)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-Cx,i=new DataView(e,Cx),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===wx.JSON){let r=new Uint8Array(e,Cx+a,t);this.content=n.decode(r)}else if(r===wx.BIN){let n=Cx+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},Ex=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=rx.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=u5[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=u5[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=o5[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,rc,n)})})}},e5=class{constructor(){this.name=rx.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},t5=class{constructor(){this.name=rx.KHR_MESH_QUANTIZATION}},n5=class extends r0{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},r5=new tl,i5=class extends n5{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return r5.fromArray(i).normalize().toArray(i),i}},a5={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},o5={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},s5={9728:ca,9729:da,9984:la,9985:fa,9986:ua,9987:pa},c5={33071:oa,33648:sa,10497:aa},l5={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},u5={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},d5={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},f5={CUBICSPLINE:void 0,LINEAR:xs,STEP:bs},p5={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function m5(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new x1({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function h5(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function g5(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function _5(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function v5(e){let t,n=e.extensions&&e.extensions[rx.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+y5(n.attributes):e.indices+`:`+y5(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+y5(e.targets[n]);return t}function y5(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function b5(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var x5=new wl,S5=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new tx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new iv(this.options.manager):new ey(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new tv(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return h5(i,a,r),g5(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[rx.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(Tv.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=l5[r.type],t=o5[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new pf(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=l5[r.type],o=o5[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new np(f,u/s),t.cache.add(n,c)),p=new ip(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new pf(f,a,d);if(r.sparse!==void 0){let t=l5.SCALAR,n=o5[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new pf(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=s5[n.magFilter]||1006,t.minFilter=s5[n.minFilter]||1008,t.wrapS=c5[n.wrapS]||1e3,t.wrapT=c5[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new vl(e);t.needsUpdate=!0,n(t)}),t.load(Tv.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){var t;return c===!0&&o.revokeObjectURL(s),g5(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[rx.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[rx.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[rx.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new vh,up.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ih,up.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return x1}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[rx.KHR_MATERIALS_UNLIT]){let e=r[rx.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new B(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],rc),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,nc)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||p5.OPAQUE;if(l===p5.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===p5.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==gp&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new R(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==gp&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==gp){let e=i.emissiveFactor;o.emissive=new B().setRGB(e[0],e[1],e[2],rc)}return i.emissiveTexture!==void 0&&a!==gp&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,nc)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),g5(n,i),t.associations.set(n,{materials:e}),i.extensions&&h5(r,n,i),n})}createUniqueName(e){let t=py.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[rx.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return C5(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=v5(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[rx.KHR_DRACO_MESH_COMPRESSION]?i(o):C5(new tp,o,t),o.mode===a5.TRIANGLE_STRIP?e=e.then(e=>w8(e,1)):o.mode===a5.TRIANGLE_FAN&&(e=e.then(e=>w8(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?m5(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===a5.TRIANGLES||u.mode===a5.TRIANGLE_STRIP||u.mode===a5.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new fm(l,f):new tm(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===a5.LINES)d=new gh(l,f);else if(u.mode===a5.LINE_STRIP)d=new fh(l,f);else if(u.mode===a5.LINE_LOOP)d=new _h(l,f);else if(u.mode===a5.POINTS)d=new Ch(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&_5(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),g5(d,i),u.extensions&&h5(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&h5(r,c[0],i),c[0];let l=new Tu;i.extensions&&h5(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new _v(el.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Sv(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),g5(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new wl;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new _m(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new b0(i,void 0,l);return g5(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,x5)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new z().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new pm:t.length>1?new Tu:t.length===1?t[0]:new wu)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),g5(o,i),i.extensions&&h5(n,o,i),i.matrix!==void 0){let e=new wl;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new Tu;n.name&&(i.name=r.createUniqueName(n.name)),g5(i,n),n.extensions&&h5(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(T8(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof up||e instanceof vl)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(d5[i.path]===d5.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),d5[i.path]){case d5.weights:c=h0;break;case d5.rotation:c=_0;break;case d5.translation:case d5.scale:c=y0;break;default:c=n.itemSize===1?h0:y0}let u=r.interpolation===void 0?xs:f5[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+d5[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=b5(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof _0?i5:n5)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function C5(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=u5[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return cl.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${cl.workingColorSpace}" not supported.`),g5(e,t),function(e,t,n){let r=t.attributes,i=new xd;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new z(t[0],t[1],t[2]),new z(a[0],a[1],a[2])),e.normalized){let t=b5(o5[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new z,t=new z;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=b5(o5[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new bf;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var w5=new z;function T5(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;w5.copy(t),w5[r]=0,w5.normalize();let l=.5*o/(o+s),u=1-w5.angleTo(e)/c;return Math.sign(w5[n])===1?u*l:s/(o+s)+l+l*(1-u)}var E5=class e extends rg{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new z,c=new z,l=new z(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new z,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=T5(m,c,`z`,`y`,i,n),f[a+1]=1-T5(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-T5(m,c,`z`,`y`,i,n),f[a+1]=1-T5(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-T5(m,c,`x`,`z`,i,e),f[a+1]=T5(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-T5(m,c,`x`,`z`,i,e),f[a+1]=1-T5(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-T5(m,c,`x`,`y`,i,e),f[a+1]=1-T5(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=T5(m,c,`x`,`y`,i,e),f[a+1]=1-T5(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},e7=(e,t=0)=>e<10?0:e<=20?.14+.86*((e-10)/10)**1.25+Math.min(.3,t*.01):Math.min(2.6,1+(e-20)*.11)+Math.min(.3,t*.01);function t7(){let e=new y1({transparent:!0,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,blendEquation:100,uniforms:{t:{value:0},p:{value:0},g:{value:1},i:{value:.3},a:{value:new B(`#fff`)},b:{value:new B(`#ffc060`)}},vertexShader:`varying vec2 v;void main(){v=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`precision highp float;varying vec2 v;uniform float t,p,g,i;uniform vec3 a,b;
float h(float n){return fract(sin(n*127.1)*43758.5453);}
float ns(float x,float w){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(h(mod(i,w)),h(mod(i+1.,w)),f);}
float rg(float d,float r,float w){float q=(d-r)/w;return exp(-q*q);}
vec3 hue(float x){return .5+.5*cos(6.2832*(x+vec3(0.,.33,.67)));}
void main(){
 float d=length(v),A=atan(v.y,v.x)/6.2832+.5,q=min(p,1.),e=max(0.,p-1.),fade=smoothstep(1.,.55,d);
 float core=exp(-d*d*(17.-7.*q))*(.30+.55*q)+exp(-d*d*4.2)*(.10+.30*q);core*=1.-.72*smoothstep(0.,.45,e);
 float R1=ns(A*22.+t*.22,22.),R2=ns(A*46.-t*.35,46.),R3=ns(A*14.-t*.12,14.);
 float ray=pow(R1,2.6)*.8+pow(R2,3.2)*.55*q+pow(R3,2.)*.5*q;ray*=smoothstep(.06,.24,d)*exp(-d*(3.6-1.5*q-.35*e))*(.35+1.15*q+.4*e);
 float br=1.+.06*sin(t*1.7),c=0.;
 c+=rg(d,.47*br,.012+.006*q)*smoothstep(.22,.5,p)*.8;
 c+=rg(d,.53*br,.005)*smoothstep(.4,.65,p)*.7;
 float an=A*6.2832,s=smoothstep(.62,.9,p);
 float pet=.575+.075*pow(abs(cos(an*6.+t*.12)),.7);c+=rg(d,pet*br,.007)*s*.85+smoothstep(.012,0.,d-pet*br)*smoothstep(.53,.6,d)*s*.10;
 float sp=pow(max(0.,cos(an*16.-t*.18)),24.);c+=sp*smoothstep(.655,.665,d)*smoothstep(.76+.05*q,.67,d)*smoothstep(.85,1.05,p);
 c+=rg(d,.80,.006)*smoothstep(1.1,1.4,p)*.7+pow(max(0.,cos(an*24.+t*.25)),40.)*rg(d,.80,.026)*smoothstep(1.1,1.4,p);
 c+=rg(d,.36+.02*sin(an*8.-t*.6),.006)*smoothstep(1.5,1.9,p)*.8;
 float tw=0.;for(int i=0;i<9;i++){float k=float(i),sa=k*.698+t*(.10+.03*h(k)),sr=.42+.40*h(k+3.);vec2 z=v-vec2(cos(sa),sin(sa))*sr;float w=.5+.5*sin(t*(2.+h(k)*2.)+k*2.);tw+=w*(exp(-abs(z.x)*70.-abs(z.y)*360.)+exp(-abs(z.y)*70.-abs(z.x)*360.)+exp(-dot(z,z)*5000.));}
 tw*=smoothstep(.5,1.,p);
 vec3 irid=mix(b,b*.45+hue(d*1.4-t*.08+A)*.85,clamp(e*.75,0.,i));
 vec3 o=mix(b,a,clamp(core*1.2,0.,1.))*core+irid*ray+mix(irid,a,.45)*c+a*tw*.9;o*=fade*g*br;o=1.-exp(-o*1.35);
 float dk=.82*smoothstep(0.,.45,e)*exp(-pow(d*1.75,4.))*fade*g;gl_FragColor=vec4(o,max(dk,max(o.r,max(o.g,o.b))));}`}),t=new tm(new l1(2,2),e);return t.renderOrder=-9,t.visible=!1,t.frustumCulled=!1,t}var n7=class extends od{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new rg;e.deleteAttribute(`uv`);let t=new x1({side:1}),n=new x1,r=new xv(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new tm(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new Em(e,n,6),o=new wu;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new tm(e,r7(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new tm(e,r7(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new tm(e,r7(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new tm(e,r7(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new tm(e,r7(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new tm(e,r7(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function r7(e){return new C1({color:0,emissive:0xffffff,emissiveIntensity:e})}var i7=(e,t,n)=>new z(e,n,-t),a7=Math.random,o7=(e,t)=>e+(t-e)*a7(),s7=[[3.1,-.86],[3.15,-.86],[3.2,-.98],[4.3,-.5],[3.6,-.87],[3.25,-1.2],[4,-.92],[3.9,-.82],[3.7,-1.14],[3.9,-.87],[3.8,-1.1],[4,-1.324],[4.5,-.88],[4.3,-1.539],[4.7,-.931],[4.2,-1.5],[4.7,-.18],[5,-1.534]],c7=[-.2,-.95],l7=[.86,.5],u7=(e,t=128)=>{let n=document.createElement(`canvas`);n.width=n.height=t,e(n.getContext(`2d`),t);let r=new Eh(n);return r.colorSpace=nc,r.anisotropy=4,r},d7=class{constructor(e){let t=this.r=new d8({canvas:e,alpha:!0,antialias:!0,powerPreference:`high-performance`});t.toneMapping=4,t.toneMappingExposure=1.05,t.setClearColor(0,0);let n=new f2(t);this.envA=n.fromScene(new n7,.04).texture,this.envB=n.fromScene(this.studio(),.02).texture,(e=>g8=e)((e,t)=>this.warm(e,t));let r=this.cook=new od;r.environment=this.envA,r.environmentIntensity=1.15;let i=new wv(`#fff0dc`,4.2);i.position.set(-4,9,4),r.add(i);let a=new wv(`#a8c0ff`,.8);a.position.set(5,4,-3),r.add(a),this.cam=new _v(58,1080/2340,.5,60),this.cam.position.copy(i7(0,-11.2,8.9)),this.cam.lookAt(i7(0,3.2,2.75)),this.log=new Tu,this.log.position.copy(i7(c7[0],c7[1],.26)),this.log.rotation.y=Math.atan2(l7[1],l7[0]),r.add(this.log),this.bits=[],this.nc=0,this.slide=0,this.shadow=this.blob(),this.shadow.position.copy(i7(c7[0]+.9,c7[1]+.52,.268)),this.shadow.rotation.set(-Math.PI/2,0,this.log.rotation.y),this.shadow.scale.set(3.4,1.7,1),r.add(this.shadow);let o=this.forge=new od;o.environment=this.envB,o.environmentIntensity=1.5,this.fcam=new _v(32,.5,.1,80),this.key=new wv(`#ffe0b8`,2.2),this.key.position.set(-3,5,6),o.add(this.key),this.rim=new xv(`#ffffff`,40,0,1.6),this.rim.position.set(3.5,2.4,-2.5),o.add(this.rim),this.hot=new xv(`#ffb050`,0,0,1.8),this.hot.position.set(0,-.6,1.2),o.add(this.hot),this.rig=new Tu,o.add(this.rig),this.K=new Tu,this.rig.add(this.K),this.stone=this.mkAnvil(),this.rig.add(this.stone),this.ham=this.mkHammer(),this.rig.add(this.ham),this.swing=1,this.room=[.43,.42],this.up=0,this.kn={},this.gl=new ex,this.tl=new iv,this.mode=`cook`,this.hp=0,this.hs=0,this.hf=t7(),this.rig.add(this.hf),this.hf.position.z=-4,this.hc=t7(),this.hc.position.copy(i7(c7[0]+.55,c7[1]+1.5,-.3)),this.hc.scale.setScalar(3.1),this.hc.lookAt(this.cam.position),r.add(this.hc),this.ft=0,this.spin=0,this.lift=0,this.stroke=0,this.heat=0,this.mx=0}studio(){let e=new od;e.background=new B(`#1a1b22`);let t=(t,n,r,i,a,o,s)=>{let c=new tm(new l1(t,n),new gp({color:new B(o).multiplyScalar(s),side:2}));c.position.set(r,i,a),c.lookAt(0,0,0),e.add(c)};return t(7,1.6,0,6,3,`#fff0dc`,9),t(1.4,7,-7,1,2,`#ffd0a0`,5),t(1.2,7,7,1,1,`#a0c4ff`,6),t(9,.7,0,-4,6,`#ffb070`,2.4),t(5,2,0,2,-8,`#5a78c8`,2),t(6,3.4,-3.4,2.2,8,`#fff2e0`,.8),t(5,1.2,4,-1,8,`#c8d8ff`,1.1),e}blob(){let e=u7((e,t)=>{let n=e.createRadialGradient(t/2,t/2,0,t/2,t/2,t/2);n.addColorStop(0,`rgba(20,8,2,.62)`),n.addColorStop(.6,`rgba(20,8,2,.3)`),n.addColorStop(1,`rgba(20,8,2,0)`),e.fillStyle=n,e.fillRect(0,0,t,t)});return new tm(new l1(1,1),new gp({map:e,transparent:!0,depthWrite:!1}))}mkAnvil(){let e=new Tu,t=u7((e,t)=>{e.fillStyle=`#4a4e56`,e.fillRect(0,0,t,t);for(let n=0;n<1400;n++)e.fillStyle=a7()<.5?`#ffffff14`:`#00000026`,e.fillRect(o7(0,t),o7(0,t),o7(1,9),o7(1,3))},256);t.wrapS=t.wrapT=aa,t.repeat.set(.4,.4);let n=new S1({map:t,color:`#b8c4d8`,metalness:.4,roughness:.42}),r=new S1({map:t,color:`#e6e9ee`,metalness:.95,roughness:.2}),i=new n_;i.moveTo(-1.35,0),i.lineTo(1.75,0),i.lineTo(1.75,-.34),i.quadraticCurveTo(.75,-.42,.62,-.95),i.quadraticCurveTo(.66,-1.25,1.3,-1.42),i.lineTo(1.3,-1.72),i.lineTo(-1.3,-1.72),i.lineTo(-1.3,-1.42),i.quadraticCurveTo(-.66,-1.25,-.62,-.95),i.quadraticCurveTo(-.7,-.5,-1.35,-.42),i.closePath();let a=new o1(i,{depth:1.25,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3,curveSegments:18});a.translate(0,-.05,-.625),e.add(new tm(a,n));let o=new tm(new E5(3.15,.07,1.29,2,.03),r);o.position.set(.2,0,0),e.add(o);let s=new tm(new ig(.06,.34,1.35,28),r);s.rotation.z=Math.PI/2,s.scale.z=1.5,s.position.set(-1.98,-.22,0),e.add(s);let c=new tm(new ig(1.75,1.9,1.7,40),new S1({map:u7((e,t)=>{e.fillStyle=`#6a4022`,e.fillRect(0,0,t,t);for(let n=0;n<160;n++)e.fillStyle=a7()<.6?`#2a140a55`:`#b8783a33`,e.fillRect(o7(0,t),0,o7(1,5),t)},256),roughness:.75}));return c.position.y=-2.6,e.add(c),e.rotation.x=.3,e.visible=!1,e}setHam(e=0){(this.hi||0)!==e&&(this.hi=e,this.rig.remove(this.ham),this.ham.traverse(e=>e.geometry?.dispose()),this.ham=e?this.mkHam(e):this.mkHammer(),this.rig.add(this.ham))}mkHam(e){let t=new Tu,n=new Tu,r=(e,t,n,r={})=>new S1({color:e,metalness:t,roughness:n,...r}),i=(e,t,r,i,a=0,o=0)=>{let s=new tm(e,t);return s.position.set(r,i,a),s.rotation.z=o,n.add(s),s},a=(e,t,n,r,a,o)=>i(new ig(e,t,n,24),r,a,o,0,Math.PI/2);if(e===1){let e=r(`#e5281c`,0,.28,{clearcoat:1}),t=r(`#ffd02e`,0,.3,{clearcoat:1});for(let n=0;n<7;n++)i(new d1(.42,.1,12,36),n%2?t:e,0,.22+n*.15).rotation.x=Math.PI/2;i(new ig(.42,.42,1,32),e,0,.67);for(let e of[.04,1.3])i(new ig(.55,.55,.16,36),t,0,e);a(.14,.17,4.2,t,2.2,.67),a(.21,.21,1.1,e,3.6,.67)}if(e===2){let e=r(`#e6ebf2`,.9,.3,{emissive:`#4a5260`,emissiveIntensity:.35}),t=r(`#22252c`,.1,.4,{clearcoat:.5}),o=new n_;o.moveTo(-.85,-.62),o.lineTo(.6,-.72),o.lineTo(.6,.72),o.lineTo(-.85,.62),o.quadraticCurveTo(-.98,0,-.85,-.62);for(let e of[-.36,0,.36]){let t=new t_;t.moveTo(-.55,e-.07),t.lineTo(.3,e-.07),t.lineTo(.3,e+.07),t.lineTo(-.55,e+.07),t.closePath(),o.holes.push(t)}let s=new o1(o,{depth:.07,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02,bevelSegments:2});s.rotateX(-Math.PI/2),i(s,e,-.1,.04);let c=a(.07,.09,1.5,e,1.15,.3);c.rotation.z=Math.PI/2+.38,a(.15,.19,2.3,t,2.95,.72).rotation.z=Math.PI/2+.16,n.rotation.x=.55}if(e===3){let e=r(`#ffc22e`,1,.3,{emissive:`#8a5200`,emissiveIntensity:.45}),t=r(`#8a1420`,.2,.3,{clearcoat:1}),n=r(`#ffe07a`,1,.26,{emissive:`#a87410`,emissiveIntensity:.5}),o=r(`#e01f3c`,0,.05,{clearcoat:1,emissive:`#a00820`,emissiveIntensity:.6});i(new E5(1.02,1,.94,4,.14),e,0,.64);for(let e of[.06,1.24])i(new E5(1.14,.24,1.04,4,.09),n,0,e);for(let e of[-.5,.5])i(new c1(.24,0),o,0,.64,e).scale.set(1,1,.5);a(.14,.18,4.2,t,2.3,.64);for(let t of[.62,1.5,3.2,4.1])a(.22,.22,.16,e,t,.64);i(new u1(.26,24,16),e,4.35,.64)}return n.position.x=-3.6,t.add(n),t.visible=!1,t}mkHammer(){let e=new Tu,t=new S1({color:`#c8ccd4`,metalness:.95,roughness:.28}),n=new S1({color:`#5a5e68`,metalness:.9,roughness:.4}),r=new S1({color:`#8a5228`,roughness:.45,clearcoat:.4}),i=new Tu,a=new tm(new E5(.86,1.1,.8,4,.1),n);a.position.y=.62,i.add(a);for(let e of[.08,1.2]){let n=new tm(new E5(.92,.2,.86,4,.07),t);n.position.y=e,i.add(n)}let o=new tm(new ig(.13,.17,4.4,20),r);o.rotation.z=Math.PI/2,o.position.set(2.2,.64,0),i.add(o);let s=new tm(new ig(.2,.2,.34,20),t);return s.rotation.z=Math.PI/2,s.position.set(.52,.64,0),i.add(s),i.position.x=-3.6,e.add(i),e.visible=!1,e}size(e,t){this.w=e,this.h=t,this.r.setPixelRatio(Math.min(this.dpr||1.75,devicePixelRatio||1)),this.r.setSize(e,t,!1),this.cam.aspect=e/t,this.cam.updateProjectionMatrix(),this.fcam.aspect=e/t,this.fcam.fov=32,this.fcam.position.set(0,0,16),this.fcam.lookAt(0,0,0),this.vh=32*Math.tan(16*Math.PI/180),this.fcam.updateProjectionMatrix()}at(e,t,n){let r=i7(e,t,n).project(this.cam);return[(r.x+1)/2*this.w,(1-r.y)/2*this.h]}cutAt(){return this.at(c7[0],c7[1],.5)}async setIng(e){this.want=e,_8(e)||await v8(e),this.want===e&&_8(e)&&(this.ing!==e&&(this.ing=e,this.recent=[e,...(this.recent||[]).filter(t=>t!==e)].slice(0,5),function(e){for(let t in f8)if(f8[t].ok&&!e.includes(t)){for(let e of f8[t].c.values())for(let t of e)t?.dispose();f8[t].c.clear()}}(this.recent)),this.lay(0),this.slide=2.4)}async warm(e,t){for(let t of e.m)for(let e of[t.map,t.normalMap])e&&this.r.initTexture(e);let n=C8(t,0,9);n.position.y=-50,this.cook.add(n),this.r.toneMapping=7;try{await Promise.race([this.r.compileAsync(this.cook,this.cam),new Promise(e=>setTimeout(e,500))])}catch{}this.cook.remove(n)}need(e){return v8(e)}lay(e){let t=y8(this.ing),n=t.hi[0]-t.lo[0],r=Math.min(2.7/n,1.24/(t.hi[1]-t.lo[1])),i=n*.13;this.cut=e,this.log.clear();let a=e?t.lo[0]+n*.06+i*e:-9,o=C8(this.ing,a,9);o.scale.setScalar(r),o.position.set(-(e?a:t.lo[0])*r,-t.lo[1]*r,0),this.log.add(o),this.bd={h:t,L:n,S:r,d:i}}chop(){if(!this.bd||!this.log.visible)return;let{h:e,L:t,S:n,d:r}=this.bd,i=this.cut,a=i?e.lo[0]+t*.06+r*i:-9,o=e.lo[0]+t*.06+r*(i+1),s=C8(this.ing,i?o-r*.8:a,o),c=(e.hi[1]-e.lo[1])/2*n,l=(i?r*.8:t*.06+r)*n,u=new Tu;s.scale.setScalar(n),s.position.set(-o*n+l/2,-(e.hi[1]+e.lo[1])/2*n,0),u.add(s),u.position.copy(this.log.position).add(new z(0,c,0)),u.rotation.y=this.log.rotation.y,this.cook.add(u);let d=this.log.rotation.y;for(this.bits.push({g:u,h:c,th:l,vx:-Math.cos(d)*o7(1.5,2.3)+o7(-.2,.2),vz:Math.sin(d)*o7(1.2,2)+o7(.1,.8),vy:o7(2.4,3.6),rx:0,tip:0,t:0,z:0,n:++this.nc}),i>=5?(this.lay(0),this.slide=2.6):(this.lay(i+1),this.slide+=(o-(i?a:e.lo[0]))*n);this.bits.length>14;)this.cook.remove(this.bits.shift().g)}hero(e,t){if(this.H&&=(this.cook.remove(this.H.r),null),!this.bd)return;let n=y8(this.ing),r=n.hi[0]-n.lo[0],i=Math.min(1.5,3.9/(n.ahi[0]-n.alo[0]),1.95/Math.max(n.hi[1]-n.lo[1],n.hi[2]-n.lo[2])),a=(n.ahi[0]+n.alo[0])/2*.6+(n.hi[0]+n.lo[0])/2*.4,o=(n.hi[1]+n.lo[1])/2,s=t=>n.lo[0]+r*(.5+(t-(e+1)/2)*(e>1?.92:1)/(e+1)),c=new Tu,l=[];for(let t=0;t<=e;t++){let r=t?s(t):-9,u=t<e?s(t+1):9,d=((t?r:n.lo[0])+(t<e?u:n.hi[0]))/2,f=C8(this.ing,r,u),p=new Tu;f.position.set(-d,-o,0),p.add(f),c.add(p);let m=d-a;p.position.x=m,l.push({g:p,x0:m,x:m,y:0,ry:0,d:t<e/2?-1:t>e/2?1:.35,s:i})}let u=new z(0,-.02,.5).unproject(this.cam).sub(this.cam.position).normalize(),d=new z(0,0,-1).applyQuaternion(this.cam.quaternion);c.scale.setScalar(i),this.cook.add(c),this.H={r:c,P:l,n:e,X:e=>s(e+1)-a,cut:0,t:0,open:0,at:this.cam.position.clone().addScaledVector(u,9/u.dot(d)),q:this.cam.quaternion.clone(),z:Math.PI/2-t},this.log.visible=this.shadow.visible=!1,this.stepHero(0)}heroCut(e){let t=this.H;if(!t)return[this.w/2,this.h/2];t.cut=e+1;let n=new z(t.X(e),0,0).applyQuaternion(t.r.quaternion).multiplyScalar(t.r.scale.x).add(t.at).project(this.cam);return[(n.x+1)/2*this.w,(1-n.y)/2*this.h]}heroOpen(){this.H&&(this.H.open=1)}juice(){return(e=>m8[e]||`#ffffff`)(this.ing)}stepHero(e){let t=this.H;t.t+=e;let n=Math.min(1,t.t/.17),r=1+2.2*(n-1)**3+1.2*(n-1)**2;t.r.position.copy(t.at),t.r.position.y+=(r-1)*4.2-(t.open,0),t.r.quaternion.copy(t.q).multiply(new tl().setFromAxisAngle(new z(0,0,1),t.z-(1-n)*1.9)),t.P.forEach((n,r)=>{let i=n.x0;for(let e=0;e<t.cut;e++)i+=(r>e?1:-1)*(t.open?.17/Math.sqrt(t.n)+.1:.035)*1.6/n.s;let a=1-Math.exp(-e*(t.open?17:40));n.x+=(i-n.x)*a,n.y+=((t.open?-n.d*.16/n.s:0)-n.y)*a,n.ry+=((t.open?n.d*1.02:0)-n.ry)*a,n.g.position.set(n.x,n.y,0),n.g.rotation.y=n.ry})}sweep(e){if(this.H){for(let e of this.H.P)this.cook.attach(e.g),e.go=.22,(this.flying||=[]).push(e);this.cook.remove(this.H.r),this.H=null,this.log.visible=this.shadow.visible=!0,this.lay(0),this.slide=2.4}let t=this.bits;this.bits=[];for(let e of t)e.go=.22,this.flying=(this.flying||[]).concat(e);e?.()}stepCook(e){this.H&&this.stepHero(e),this.slide*=Math.exp(-e*16),this.log.children.forEach(()=>0),this.log.position.copy(i7(c7[0],c7[1],.26));let t=this.log.rotation.y;this.log.position.x+=Math.cos(t)*this.slide,this.log.position.z-=Math.sin(t)*this.slide,this.shadow.material.opacity=+!!this.bd;for(let t of this.bits){t.t+=e;let n=t.g;if(t.done)continue;t.vy-=26*e,n.position.x+=t.vx*e,n.position.y+=t.vy*e,n.position.z+=t.vz*e;let r=Math.min(1,t.t*4.6);n.rotation.z=-r*(Math.PI/2-.06)*-1;let i=.26+(t.h*Math.cos(r*Math.PI/2)+t.th/2*Math.sin(r*Math.PI/2))+t.n%3*.05;n.position.y<i&&(n.position.y=i,t.vy<-3?(t.vy*=-.22,t.vx*=.5,t.vz*=.5):(t.vy=0,t.vx*=Math.exp(-e*12),t.vz*=Math.exp(-e*12),r>=1&&Math.abs(t.vx)<.05&&(t.done=1)))}if(this.flying){for(let t of this.flying){t.go-=e;let n=1-Math.max(0,t.go/.22);t.g.position.lerp(i7(0,.6,1.7),n*.35),t.g.scale.setScalar(Math.max(.01,1-n)*(t.s||1)),t.go<=0&&this.cook.remove(t.g)}this.flying=this.flying.filter(e=>e.go>0)}}tex(e,t){return new Promise(n=>this.tl.load(e,e=>{e.flipY=!1,e.anisotropy=8,e.wrapS=e.wrapT=aa,t&&(e.colorSpace=nc),n(e)},void 0,()=>n(null)))}load(e){let t=`m/`+(e<11?`k`:e===12||e===14||e===17?`v`:`s`)+e;return this.kn[e]||=Promise.all([this.gl.loadAsync(t+`.glb`),this.tex(t+`c.webp`,1),this.tex(t+`o.webp`),this.tex(t+`n.webp`),e>3?this.tex(t+`e.webp`,1):null]).then(([t,n,r,i,a])=>{let o={wood:[`#4a2c1a`,.5,0],dark:[`#17171a`,.45,.2],metal:[`#c9ccd2`,.22,1],cloth:[`#8b2a22`,.85,0],white:[`#e9e7e0`,.4,0],ice:[`#9fdcff`,.1,0],ice2:[`#e6f8ff`,.2,0],red:[`#b1261c`,.4,0],red2:[`#7d120e`,.4,0],gold:[`#e0a63a`,.2,1],navy:[`#16254a`,.4,0],silver:[`#dfe5ee`,.16,1],rock:[`#2a211e`,.8,0],jade:[`#1f9d78`,.25,0],pink:[`#f2a7b8`,.5,0],wood2:[`#7a4a28`,.5,0],sapph:[`#1450c8`,.12,.2],obsid:[`#1d1533`,.16,.6],violet:[`#4b2499`,.18,.6]},s={gla:`#ff7ad0`,glb:`#5fd8ff`,glc:`#ffdc70`,glv:`#8a35ff`,glr:`#ff2a3a`},c=[`#ffc27a`,`#cfe6ff`,`#ff7a1e`,`#4fe6e0`,`#a8e8ff`,`#ffb52e`,`#8fb4ff`,`#dfe9ff`,`#ff5a1e`,`#ffe08a`,`#9dffcf`,`#fff0b8`,`#ffe2a0`,`#ff5a5a`,`#8fe6ff`,`#ffd060`,`#c79bff`,`#ffffff`],l=new Tu,u=new S1({map:n,roughnessMap:r,metalnessMap:r,metalness:1,roughness:1,normalMap:i,normalScale:new R(.8,.8),clearcoat:.35,clearcoatRoughness:.12,...a?{emissive:`#ffffff`,emissiveMap:a,emissiveIntensity:1.6}:{}});l.userData.blade=u,t.scene.traverse(t=>{if(!t.isMesh)return;let n=t.material.name.split(`.`)[0];if(n===`blade`)t.material=u;else if(n===`glow`||s[n]){let r=s[n]||c[e];t.material=new x1({color:r,emissive:r,emissiveIntensity:s[n]?1.1:1.6})}else{let e=o[n]||[`#888888`,.5,0];t.material=new S1({color:e[0],roughness:e[1],metalness:e[2],clearcoat:e[2]?0:.3})}e>10&&t.material.envMapIntensity&&(t.material.envMapIntensity=e>16?.95:.85)}),l.add(t.scene),t.scene.updateMatrixWorld(!0);let d=new xd().setFromObject(t.scene),f=d.getSize(new z),p=d.getCenter(new z);return l.userData.T=f.x*(e>11?.84:e>10?.92:1),l.userData.B=f.y*(e>11?.6:e>10?.8:1),l.userData.off=[-p.x,-p.y],t.scene.position.set(-p.x,-p.y,0),l})}async setKnife(e){this.wantK=e;let t=await this.load(e);if(this.wantK!==e)return;this.K.clear(),this.K.add(t),this.kk=e;let n=new B([`#ffb070`,`#cfe0ff`,`#ff8a3a`,`#4fd8ff`,`#8fd8ff`,`#ff7a1e`,`#8a7aff`,`#aab8ff`,`#ff5a1e`,`#ffae3a`,`#3affa0`,`#ffe08a`,`#ffd080`,`#ff4a4a`,`#6ad0ff`,`#ffb83a`,`#a86aff`,`#ffe6c0`][e]);this.rim.color.copy(n),this.next=null}stepForge(e){this.ft+=e;let t=this.ft,n=this.stroke,r=(e=>e*e*(3-2*e))(Math.min(1,this.lift));this.on=(this.on||0)+(+!!n-(this.on||0))*Math.min(1,e*13);let i=this.on;this.up+=((n||this.lift>.01?1:0)-this.up)*Math.min(1,e*9);let a=this.K.children[0]?.userData||{},o=a.T||5,s=a.B||1.4,c=this.vh*this.w/this.h,[l,u]=this.room,d=(e,t,n)=>Math.min(c*t/(o*Math.cos(e)+s*.7*Math.sin(e)),n/(o*Math.sin(e)+s*.85*Math.cos(e))),f=d(.5,.97,u*this.vh*.97),p=d(.74,1.04,this.vh*.56),m=c/4.7,h=this.up,g=f+(p-f)*h;this.rig.scale.setScalar(g+(m-g)*i),this.rig.position.y=(.5-(l+(.47-l)*h))*this.vh+Math.sin(t*1.3)*.05*(1-h),this.jolt=(this.jolt||0)*Math.exp(-e*11),this.K.position.set(-.75*i,(.02-this.jolt*.5)*i+Math.abs(Math.sin(t*40))*this.jolt*.12*i,.3*i),this.K.rotation.set(-1.12*i-.08*(1-i)+(this.shiver||0)*Math.sin(t*90)*.02,.16*Math.sin(t*.7)*(1-r)*(1-i)+this.spin,(.5+.24*r)*(1-i)+this.jolt*.06*Math.sin(t*50)*i),this.stone.visible=this.ham.visible=i>.02,this.stone.position.y=-.12-(1-i)*6-this.jolt*.12,this.ham.position.set(3.75,.16+(1-i)*4,.42),this.ham.rotation.z=-this.swing*.95,this.hot.position.set(0,this.rig.position.y+.5,1.6),this.hot.intensity=this.heat*46+this.jolt*160;let _=a.blade;_&&(_.emissiveMap?_.emissiveIntensity=(this.kk===17?.95:this.kk>10?1.1:1.5)+(this.kk===17?.12:.35)*Math.sin(t*2.4)+this.heat*1.4:(_.emissive.set(`#ff4a12`),_.emissiveIntensity=this.heat*.75))}tint(e,t,n=.3){for(let r of[this.hf,this.hc])r.material.uniforms.i.value=n,r.material.uniforms.a.value.set(e).convertLinearToSRGB(),r.material.uniforms.b.value.set(t).convertLinearToSRGB()}bigHalo(e){e?(this.hc.position.copy(i7(0,3.4,5)),this.hc.scale.setScalar(5.4)):(this.hc.position.copy(i7(c7[0]+.55,c7[1]+1.5,-.3)),this.hc.scale.setScalar(3.1)),this.hc.lookAt(this.cam.position)}stepHalo(e){this.hs+=(this.hp-this.hs)*Math.min(1,e*2.6),this.ht=(this.ht||0)+e;let t=this.mode===`forge`,n=t?this.hf:this.hc,r=n.material.uniforms;n.visible=this.hs>.02&&(t?this.K.visible:!this.noHalo),n.visible&&(r.t.value=this.ht,r.p.value=this.hs,r.g.value=t?(1-.82*(this.on||0))*(1+(this.on>.3?0:this.heat*1.1)):.62,t&&n.scale.setScalar((this.K.children[0]?.userData.T||5)*(.9+.05*Math.min(1.5,this.hs))))}bladeLine(){let e=s7[this.kk??0][0],[t,n]=this.K.children[0]?.userData.off||[-.6,.22],r=[[.15,-.25],[e*.92,-.12]].map(([e,r])=>{let i=new z(t+e,n+r,0);return this.K.localToWorld(i),i.project(this.fcam),[(i.x+1)/2*this.w,(1-i.y)/2*this.h]});return[...r[0],...r[1]]}hitAt(){let e=new z(.15,.12,.5);return this.rig.localToWorld(e),e.project(this.fcam),[(e.x+1)/2*this.w,(1-e.y)/2*this.h]}frame(e){this.stepHalo(e),this.mode===`forge`?(this.stepForge(e),this.K.updateMatrixWorld(),this.r.toneMapping=4,this.r.toneMappingExposure=1.05,this.r.render(this.forge,this.fcam)):(this.r.toneMapping=7,this.r.toneMappingExposure=this.H?.56:.66,this.stepCook(e),this.r.render(this.cook,this.cam))}},f7=[[`#8f86d8`,.34,.16],[`#fff6e0`,.1,.1],[`#ffb27a`,.46,.22],[`#7fe0ee`,.44,.2],[`#9fd4ff`,.42,.22],[`#ff9a5c`,.5,.26],[`#a89cff`,.5,.24],[`#a4b6ff`,.44,.2],[`#d0a4e8`,.42,.2],[`#ffc27a`,.34,.2],[`#b8f0dc`,.3,.16],[`#fff0d0`,.18,.16],[`#ffe2a8`,.3,.18],[`#ff9a90`,.46,.24],[`#9fd0ff`,.44,.22],[`#ffd08a`,.36,.22],[`#b48cff`,.52,.26],[`#fff4e4`,.12,.18]],p7=e=>new Promise((t,n)=>{let r=new Image;r.onload=()=>t(r),r.onerror=n,r.src=e}),m7=1080,h7=2340,g7=1560,_7=1522;async function v7(e,t,n){let[r,i]=await Promise.all([p7(e),p7(t)]),a=()=>{let e=document.createElement(`canvas`);return e.width=m7,e.height=h7,e},o=a(),s=o.getContext(`2d`),c=a(),l=c.getContext(`2d`),[u,d,f]=f7[n];l.drawImage(i,0,0,m7,h7),l.globalCompositeOperation=`source-atop`,l.globalAlpha=f,l.save(),l.beginPath(),l.rect(0,_7,m7,h7),l.clip(),l.globalCompositeOperation=`overlay`,l.translate(0,_7*2-40),l.scale(1,-1),l.drawImage(r,0,0,m7,g7),l.restore(),l.globalCompositeOperation=`multiply`,l.globalAlpha=d,l.fillStyle=u,l.fillRect(0,0,m7,h7),l.globalAlpha=1,l.globalCompositeOperation=`destination-in`,l.drawImage(i,0,0,m7,h7),s.drawImage(r,0,0,m7,g7),s.drawImage(c,0,0),c.width=c.height=1;let p=await new Promise(e=>o.toBlob(e,`image/webp`,.9));return o.width=o.height=1,URL.createObjectURL(p)}var H=(e,t)=>e+Math.random()*(t-e),U=Math.random,W=(e,t)=>e+(t-e)*U(),y7=Math.PI*2,b7=[[`#ffe2b8`,`#e8893a`,`#7a3a14`],[`#ffffff`,`#bcd4f0`,`#4a6a90`],[`#fff0b8`,`#ff8a2a`,`#a82a06`],[`#eaffff`,`#4fd8e8`,`#0f6a9a`],[`#ffffff`,`#a8e6ff`,`#3a8ad8`],[`#fff3b0`,`#ff9a1e`,`#e02a0a`],[`#ffffff`,`#a8a0ff`,`#4a2aff`],[`#ffffff`,`#cdd8ff`,`#5a6ad8`],[`#fff0a0`,`#ff6a1e`,`#b01a04`],[`#fff6c0`,`#ffae2e`,`#ff3a1a`],[`#f0fff0`,`#5af0b0`,`#0f9a70`],[`#ffffff`,`#ffe08a`,`#e8a020`],[`#fffbe8`,`#ffd98a`,`#c98a1e`],[`#ffe0d8`,`#ff3a3a`,`#8a0a14`],[`#f0fcff`,`#5fc8ff`,`#1450c8`],[`#fff8d0`,`#ffc02e`,`#d0341a`],[`#f0e4ff`,`#a05aff`,`#3a148a`],[`#ffffff`,`#ffe6a0`,`#ff9ad0`]],x7=e=>e<12?e:[7,8,3,10,6,11][e-12],S7={};function C7(e){if(S7[e])return S7[e];let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`),r=n.createRadialGradient(32,32,0,32,32,32);return r.addColorStop(0,e),r.addColorStop(.22,e+`cc`),r.addColorStop(.55,e+`38`),r.addColorStop(1,e+`00`),n.fillStyle=r,n.fillRect(0,0,64,64),S7[e]=t}var w7=class{constructor(e){this.cv=e,this.x=e.getContext(`2d`),this.p=[],this.s=[],this.k=1,this.shake=0,this.dcool=0,this.max=420}size(e,t){this.w=e,this.h=t;let n=Math.min(1.5,devicePixelRatio||1);this.d=n,this.cv.width=e*n,this.cv.height=t*n,this.k=e/400}add(e){this.p.length<this.max&&this.p.push(Object.assign({x:0,y:0,vx:0,vy:0,g:0,t:0,l:.6,s:6,d:`dot`,c:`#ffffff`,r:0,vr:0,f:0},e))}burst(e,t,n,r){for(let i=0;i<e;i++)this.add({x:t,y:n,...r(i/e)})}slash(e,t,n,r,i,a=9,o=.2){this.s.push({k:`slash`,x:e,y:t,a:n,len:r,c:i,w:a,t:0,l:o})}ring(e,t,n,r,i=8,a=.5,o=1){this.s.push({k:`ring`,x:e,y:t,r:n,c:r,w:i,t:0,l:a,sq:o})}flash(e=`#ffffff`,t=.8,n=.35){this.s.push({k:`flash`,c:e,a:t,t:0,l:n})}bolt(e,t,n,r,i,a=3,o=.22){let s=[[e,t]];for(let i=1;i<9;i++){let a=i/9;s.push([e+(n-e)*a+W(-22,22)*this.k,t+(r-t)*a+W(-12,12)*this.k])}s.push([n,r]),this.s.push({k:`bolt`,P:s,c:i,w:a,t:0,l:o})}sweep(e,t,n,r,i,a=40,o=.36){this.s.push({k:`swp`,x:e,y:t,r:n,side:r,c:i,w:a,t:0,l:o})}cres(e,t,n,r,i,a=.5){e?.complete&&e.naturalWidth&&this.s.push({k:`crs`,im:e,x:t,y:n,r,a:i,t:0,l:a})}cutline(e,t,n,r,i,a=.2){this.s.push({k:`cl`,x:e,y:t,a:n,len:r,w:i,t:0,l:a})}rays(e,t,n,r,i=.9,a=14){this.s.push({k:`rays`,x:e,y:t,r:n,c:r,t:0,l:i,n:a,a:U()*6})}dragon(e,t,n,r=1.5,i=b7[10]){this.s.push({k:`dragon`,x:e,y:t,r:n,c:i,t:0,l:r,a:U()*6})}meteor(e,t,n,r=1){let i=this.k,a=e+W(110,200)*i,o=t-W(330,460)*i;this.s.push({k:`met`,x0:a,y0:o,x:e,y:t,c:n,t:0,l:.28,big:r})}wave(e,t,n,r,i=.45){this.s.push({k:`wave`,x:e,y:t,r:n,c:r,t:0,l:i})}phoenix(e,t,n,r=1.1){this.s.push({k:`phx`,x:e,y:t,r:n,t:0,l:r})}moonarc(e,t,n,r,i,a=.4){this.s.push({k:`moon`,x:e,y:t,r:n,a:r,c:i,t:0,l:a})}chop(e,t,n,r=1){let[i,a,o]=b7[e],s=this.k,c=e;e=x7(e),c>11&&(this.rays(t,n,(110+16*(c-11))*s*r,a,.45,10),this.ring(t,n,(70+8*(c-11))*s*r,i,5*s,.35,.55),c===17&&(this.dcool<=0||r>1.4)&&(this.dcool=1.6,this.dragon(t+10*s,n-95*s,140*s,1.5,b7[c]),this.phoenix(t-30*s,n-60*s,120*s))),e===0&&(this.slash(t,n,-.95,95*s,a,4*s,.14),this.burst(6*r,t,n,()=>({vx:W(-120,60)*s,vy:W(-160,-30)*s,g:500*s,s:W(2,5)*s,c:a,l:W(.3,.55),d:`dust`}))),e===1&&(this.slash(t,n,-.95,150*s,i,6*s),this.burst(7*r,t,n,()=>({vx:W(-220,120)*s,vy:W(-240,-20)*s,g:420*s,s:W(2,3.5)*s,c:i,d:`line`,l:W(.2,.4)})),this.add({x:t+24*s,y:n-30*s,d:`star`,s:26*s,c:i,l:.28,vr:3})),e===2&&(this.slash(t,n,-.95,165*s,a,8*s),this.burst(16*r,t,n,()=>({vx:W(-260,160)*s,vy:W(-330,-30)*s,g:640*s,s:W(2,4)*s,c:U()<.5?i:a,d:`line`,l:W(.3,.65)}))),e===3&&(this.slash(t,n,-.95,185*s,a,9*s),this.wave(t,n,95*s*r,a),this.burst(18*r,t,n,()=>({vx:W(-240,200)*s,vy:W(-380,-60)*s,g:900*s,s:W(4,9)*s,c:U()<.4?i:a,d:`drop`,l:W(.4,.75)}))),e===4&&(this.slash(t,n,-.95,190*s,i,8*s),this.burst(11*r,t,n,()=>({vx:W(-230,190)*s,vy:W(-260,10)*s,g:420*s,s:W(6,15)*s,c:U()<.4?i:a,d:`shard`,vr:W(-8,8),r:U()*6,l:W(.4,.8)})),this.burst(5,t,n,()=>({vx:W(-60,60)*s,vy:W(-50,-10)*s,s:W(40,70)*s,c:a,d:`mist`,l:W(.5,.8)}))),e===5&&(this.slash(t,n,-.95,200*s,a,12*s),this.fire(t,n,16*r,1.15),this.burst(8,t,n,()=>({vx:W(-240,200)*s,vy:W(-380,-60)*s,g:500*s,s:W(2,4)*s,c:i,d:`line`,l:W(.3,.6)}))),e===6&&(this.slash(t,n,-.95,200*s,i,8*s,.16),this.bolt(t+W(-60,90)*s,-10,t,n,a,4*s*r),this.bolt(t,n,t+W(-130,-60)*s,n+W(-60,30)*s,a,2*s),this.bolt(t,n,t+W(60,140)*s,n+W(-50,40)*s,a,2*s),this.add({x:t,y:n,d:`dot`,s:90*s,c:a,l:.16}),this.burst(8,t,n,()=>({vx:W(-260,260)*s,vy:W(-300,20)*s,s:W(2,3.5)*s,c:i,d:`line`,l:W(.15,.35)}))),e===7&&(this.moonarc(t,n,92*s*r,-.7,i),this.burst(12*r,t,n,()=>({vx:W(-170,170)*s,vy:W(-230,10)*s,g:60*s,s:W(5,13)*s,c:U()<.5?i:a,d:`star`,vr:W(-3,3),l:W(.5,1)}))),e===8&&(this.meteor(t,n,a,r),r>1&&this.meteor(t+W(-90,-30)*s,n+20*s,a,.7),this.slash(t,n,-.95,180*s,a,9*s)),e===9&&(this.slash(t,n,-.95,220*s,a,13*s),this.fire(t,n,11*r,1.1),this.feather(t,n,8*r),this.dcool<=0||r>1.4)&&(this.dcool=1.5,this.phoenix(t+10*s,n-60*s,130*s*r)),e===10&&(this.slash(t,n,-.95,220*s,a,11*s),this.burst(12*r,t,n,()=>({vx:W(-230,200)*s,vy:W(-300,0)*s,g:300*s,s:W(5,10)*s,c:U()<.3?`#ffe08a`:a,d:`scale`,vr:W(-7,7),r:U()*6,l:W(.5,.9)})),this.dcool<=0||r>1.4)&&(this.dcool=1.7,this.dragon(t+10*s,n-95*s,125*s*Math.min(1.35,r),1.5,b7[c])),e===11&&(this.slash(t,n,-.95,280*s,a,15*s,.26),this.slash(t,n,.75,200*s,i,6*s,.2),this.rays(t,n,170*s*r,a,.5,12),this.burst(12*r,t,n,()=>({vx:W(-190,190)*s,vy:W(-300,-20)*s,g:130*s,s:W(6,12)*s,c:U()<.5?`#ffd0dc`:a,d:`petal`,vr:W(-5,5),r:U()*6,l:W(.7,1.3)})),this.ring(t,n,90*s*r,a,5*s,.35,.55))}fire(e,t,n,r=1){let i=this.k;for(let a=0;a<n;a++)this.add({x:e+W(-26,26)*i*r,y:t+W(-6,10)*i,vx:W(-40,40)*i,vy:W(-260,-90)*i*r,s:W(16,34)*i*r,d:`flame`,l:W(.3,.62),r:U()*6})}feather(e,t,n){let r=this.k;for(let i=0;i<n;i++)this.add({x:e,y:t,vx:W(-190,170)*r,vy:W(-330,-80)*r,g:260*r,f:2,s:W(9,17)*r,c:[`#ffcf5a`,`#ff7a2a`,`#ff4a2a`][i%3],d:`petal`,r:U()*6,vr:W(-4,4),l:W(.8,1.4)})}aura(e,t,n,r,i,a,o=1){let[s,c,l]=b7[e],u=this.k*o,d=e=>U()<e*a,f=()=>{let e=U();return{x:t+(r-t)*e+W(-8,8)*u,y:n+(i-n)*e+W(-8,8)*u}},p=e;if(e=x7(e),p>11&&d(4+(p-11))&&this.add({...f(),vx:W(-40,40)*u,vy:W(-90,-20)*u,s:W(5,14)*u,c:[s,c,l][U()*3|0],d:`star`,vr:W(-2,2),l:W(.8,1.6)}),e===0&&d(5)&&this.add({...f(),vy:W(10,30)*u,g:60*u,s:W(1.5,3)*u,c,d:`dust`,l:1}),e===1&&d(1.6)&&this.add({...f(),d:`star`,s:W(12,22)*u,c:s,l:.5,vr:1.5}),e===2&&d(16)&&this.add({...f(),vx:W(-14,14)*u,vy:W(-70,-25)*u,s:W(3,6)*u,c,l:W(.6,1.2)}),e===3&&d(15)&&this.add({...f(),vx:W(-20,20)*u,vy:W(-50,0)*u,g:160*u,s:W(3,6)*u,c:U()<.4?s:c,d:`drop`,l:W(.5,.9)}),e===4&&(d(9)&&this.add({...f(),vx:W(-12,12)*u,vy:W(8,34)*u,s:W(3,6)*u,c:s,d:`star`,vr:1,l:W(.8,1.5)}),d(5)&&this.add({...f(),vy:W(4,16)*u,s:W(26,44)*u,c,d:`mist`,l:1.1})),e===5&&d(34)&&this.add({...f(),vx:W(-14,14)*u,vy:W(-120,-50)*u,s:W(13,26)*u,d:`flame`,l:W(.35,.6),r:U()*6}),e===6){if(d(7)){let e=f(),t=f();this.bolt(e.x,e.y,t.x+W(-30,30)*u,t.y+W(-26,26)*u,c,1.8*u,.13)}d(6)&&this.add({...f(),s:W(20,40)*u,c,l:.15})}e===7&&(d(13)&&this.add({...f(),vx:W(-16,16)*u,vy:W(-30,4)*u,s:W(4,11)*u,c:U()<.5?s:c,d:`star`,vr:W(-1,1),l:W(.8,1.6)}),d(3)&&this.add({...f(),s:W(30,50)*u,c:p>11?`#a8761e`:`#5a6ad8`,l:1})),e===8&&(d(18)&&this.add({...f(),vx:W(-16,16)*u,vy:W(-80,-20)*u,s:W(3,6)*u,c,l:W(.6,1.2)}),d(5)&&this.add({...f(),vy:W(-40,-14)*u,s:W(18,32)*u,c:`#3a2a28`,d:`smoke`,l:1.2})),e===9&&(d(24)&&this.add({...f(),vx:W(-12,12)*u,vy:W(-110,-50)*u,s:W(12,22)*u,d:`flame`,l:W(.35,.6),r:U()*6}),d(3)&&this.add({...f(),vx:W(-40,40)*u,vy:W(-60,-20)*u,g:50*u,s:W(7,13)*u,c:`#ffb03a`,d:`petal`,r:U()*6,vr:W(-3,3),l:1.4})),e===10&&(d(13)&&this.add({...f(),vx:W(-20,20)*u,vy:W(-50,-10)*u,s:W(4,8)*u,c:U()<.3?`#ffe08a`:c,d:`scale`,r:U()*6,vr:W(-4,4),l:W(.7,1.3)}),d(5)&&this.add({...f(),s:W(26,44)*u,c:p>11?`#8a4a10`:l,l:.9})),e===11&&(d(18)&&this.add({...f(),vx:W(-20,20)*u,vy:W(-60,-10)*u,s:W(4,12)*u,c:U()<.5?s:c,d:`star`,vr:W(-1.5,1.5),l:W(.7,1.5)}),d(4)&&this.add({...f(),vx:W(-30,30)*u,vy:W(-20,20)*u,g:20*u,s:W(6,11)*u,c:`#ffd0dc`,d:`petal`,r:U()*6,vr:W(-2,2),l:1.8}))}sparks(e,t,n=26,r=1){let[i,a]=b7[Math.max(1,r)],o=this.k;this.burst(n,e,t,()=>{let e=W(-.5,.35),t=W(180,620)*o;return{vx:Math.cos(e)*t,vy:Math.sin(e)*t-60*o,g:620*o,s:W(1.8,4)*o,c:U()<.5?i:a,d:`line`,l:W(.25,.7)}}),this.add({x:e,y:t,s:70*o,c:a,l:.14})}gather(e,t,n,r,i=1){let[a,o]=b7[n],s=this.k;if(U()<60*r*i){let n=U()*y7,r=W(120,230)*s,i=W(.35,.6);this.add({x:e+Math.cos(n)*r,y:t+Math.sin(n)*r,vx:-Math.cos(n)*r/i,vy:-Math.sin(n)*r/i,s:W(4,9)*s,c:U()<.5?a:o,l:i})}}success(e,t,n,r){let[i,a,o]=b7[e],s=this.k,c=e;if(e=x7(e),this.flash(`#ffffff`,r?1:.75,r?.6:.32),this.ring(t,n,(r?340:240)*s,a,14*s,.6),this.ring(t,n,(r?230:150)*s,i,6*s,.45),this.rays(t,n,(r?420:280)*s,a,r?2.2:1.1,r?18:12),this.shake=r?14:7,this.burst(r?70:34,t,n,()=>{let e=U()*y7,t=W(80,r?560:400)*s;return{vx:Math.cos(e)*t,vy:Math.sin(e)*t,f:1.6,g:120*s,s:W(3,9)*s,c:U()<.5?i:a,d:U()<.4?`line`:U()<.5?`star`:`dot`,vr:3,l:W(.6,1.4)}}),e===2&&this.burst(40,t,n,()=>({vx:W(-300,300)*s,vy:W(-560,-60)*s,g:700*s,s:W(2,5)*s,c:a,d:`line`,l:W(.6,1.1)})),e===3&&(this.wave(t,n+40*s,220*s,a,.8),this.burst(40,t,n,()=>({vx:W(-320,320)*s,vy:W(-620,-80)*s,g:1e3*s,s:W(5,12)*s,c:a,d:`drop`,l:W(.6,1.1)}))),e===4&&this.burst(26,t,n,()=>({vx:W(-340,340)*s,vy:W(-420,60)*s,g:420*s,s:W(10,24)*s,c:U()<.5?i:a,d:`shard`,r:U()*6,vr:W(-7,7),l:W(.7,1.3)})),e===5&&this.fire(t,n+40*s,60,2.4),e===6)for(let e=0;e<6;e++)setTimeout(()=>{this.bolt(t+W(-190,190)*s,-10,t+W(-60,60)*s,n,a,5*s,.26),this.flash(`#c8c0ff`,.3,.1)},e*90);if(e===7&&(this.moonarc(t,n,190*s,-.7,i,.9),this.burst(30,t,n,()=>({vx:W(-220,220)*s,vy:W(-280,180)*s,f:1,s:W(7,18)*s,c:i,d:`star`,vr:2,l:W(1,2)}))),e===8)for(let e=0;e<6;e++)setTimeout(()=>this.meteor(t+W(-130,130)*s,n+W(-40,90)*s,a,1.4),e*110);e===9&&(this.fire(t,n+40*s,44,2.2),this.feather(t,n,26),this.phoenix(t,n-30*s,250*s,1.9)),c>11&&(this.rays(t,n,(520+40*(c-11))*s,a,3,24),this.ring(t,n,460*s,a,20*s,1),this.burst(36,t,n-120*s,()=>({vx:W(-280,280)*s,vy:W(-160,60)*s,g:60*s,s:W(8,16)*s,c:[i,a,o][U()*3|0],d:U()<.5?`petal`:`star`,r:U()*6,vr:W(-3,3),l:W(1.4,2.8)}))),c===17&&(this.dragon(t,n,190*s,3,b7[c]),this.phoenix(t,n-30*s,230*s,1.9)),e===10&&(this.dragon(t,n,175*s,3,b7[c]),this.burst(26,t,n,()=>({vx:W(-280,280)*s,vy:W(-380,60)*s,g:260*s,s:W(7,14)*s,c:U()<.3?`#ffe08a`:a,d:`scale`,r:U()*6,vr:W(-6,6),l:W(.8,1.6)}))),e===11&&(this.rays(t,n,620*s,i,3,26),this.ring(t,n,460*s,`#ffe08a`,20*s,1),this.burst(46,t,n-160*s,()=>({vx:W(-260,260)*s,vy:W(-120,60)*s,g:60*s,s:W(8,15)*s,c:U()<.5?`#ffd0dc`:`#ffe08a`,d:`petal`,r:U()*6,vr:W(-3,3),l:W(1.6,3)})))}fail(e,t){let n=this.k;this.shake=4,this.burst(9,e,t,()=>({vx:W(-60,60)*n,vy:W(-90,-30)*n,s:W(30,60)*n,c:`#5a5a66`,d:`smoke`,l:W(.7,1.2)})),this.burst(10,e,t,()=>({vx:W(-160,160)*n,vy:W(-120,20)*n,g:700*n,s:W(2,4)*n,c:`#8a94a4`,d:`line`,l:W(.25,.5)}))}shatter(e,t){let n=this.k;this.shake=20,this.flash(`#ff4a3a`,.55,.4),this.ring(e,t,260*n,`#ff6a5a`,10*n,.5),this.burst(44,e,t,()=>{let r=U()*y7,i=W(120,620)*n;return{x:e+W(-120,120)*n,y:t+W(-50,50)*n,vx:Math.cos(r)*i,vy:Math.sin(r)*i-120*n,g:900*n,s:W(8,26)*n,c:U()<.5?`#eef4ff`:`#9aa8bc`,d:`shard`,r:U()*6,vr:W(-10,10),l:W(.8,1.5)}})}tick(e){let t=this.x;if(this.dcool-=e,t.setTransform(this.d,0,0,this.d,0,0),t.clearRect(0,0,this.w,this.h),this.shake=Math.max(0,this.shake-e*40),this.p.length||this.s.length){t.globalCompositeOperation=`lighter`;for(let n of this.s)n.t+=e,n.t<n.l&&this[n.k+`_`](t,n,n.t/n.l,e);this.s=this.s.filter(e=>e.t<e.l);for(let n of this.p){if(n.t+=e,n.t>=n.l)continue;let r=n.t/n.l;if(n.vy+=n.g*e,n.f){let t=Math.exp(-n.f*e);n.vx*=t,n.vy*=t}n.x+=n.vx*e,n.y+=n.vy*e,n.r+=n.vr*e;let i=r<.12?r/.12:1-(r-.12)/.88;if(n.d===`dot`)t.globalAlpha=i,t.drawImage(C7(n.c),n.x-n.s,n.y-n.s,n.s*2,n.s*2);else if(n.d===`bub`){t.globalAlpha=Math.min(1,i*1.6)*.55;let e=n.s,r=n.x+Math.sin(n.t*3+e)*e*.5;t.strokeStyle=n.c,t.lineWidth=Math.max(1,e*.13),t.beginPath(),t.arc(r,n.y,e,0,y7),t.stroke(),t.fillStyle=`#ffffff`,t.beginPath(),t.arc(r-e*.35,n.y-e*.35,e*.2,0,y7),t.fill()}else if(n.d===`mist`){t.globalAlpha=i*.34;let e=n.s*(1+r);t.drawImage(C7(n.c),n.x-e,n.y-e,e*2,e*2)}else if(n.d===`flame`){let e=n.s*(1.15-r*.8),a=r<.22?`#fff2a0`:r<.5?`#ffb02a`:r<.78?`#ff5a14`:`#a01a08`;t.globalAlpha=Math.min(1,i*1.3)*.8,t.drawImage(C7(a),n.x-e*.8,n.y-e*1.25,e*1.6,e*2.5)}else if(n.d===`line`){t.globalAlpha=i;let e=Math.hypot(n.vx,n.vy)||1,a=Math.min(26*this.k,e*.045);t.strokeStyle=n.c,t.lineWidth=n.s*(1-r*.6),t.lineCap=`round`,t.beginPath(),t.moveTo(n.x,n.y),t.lineTo(n.x-n.vx/e*a,n.y-n.vy/e*a),t.stroke()}else if(n.d===`star`){t.globalAlpha=Math.sin(Math.PI*r);let e=n.s;t.save(),t.translate(n.x,n.y),t.rotate(n.r),t.fillStyle=n.c,t.beginPath();for(let n=0;n<8;n++){let r=n%2?e*.16:e,i=n*y7/8;t.lineTo(Math.cos(i)*r,Math.sin(i)*r)}t.fill(),t.restore(),t.globalAlpha*=.5,t.drawImage(C7(n.c),n.x-e*.8,n.y-e*.8,e*1.6,e*1.6)}else{let e=n.d===`smoke`||n.d===`dust`||n.d===`petal`||n.d===`scale`||n.d===`shard`||n.d===`drop`;if(e&&(t.globalCompositeOperation=`source-over`),t.globalAlpha=n.d===`smoke`?i*.5:Math.min(1,i*1.8),n.d===`smoke`){let e=n.s*(1+r*1.2);t.drawImage(C7(n.c),n.x-e,n.y-e,e*2,e*2)}else{if(t.save(),t.translate(n.x,n.y),t.fillStyle=n.c,n.d===`dust`)t.rotate(n.r),t.fillRect(-n.s/2,-n.s/2,n.s,n.s);else if(n.d===`drop`)t.rotate(Math.atan2(n.vy,n.vx)),t.globalAlpha*=.8,t.beginPath(),t.ellipse(0,0,n.s*.85,n.s*.42,0,0,y7),t.fill(),t.fillStyle=`#ffffff`,t.globalAlpha*=.8,t.beginPath(),t.arc(n.s*.3,-n.s*.1,n.s*.16,0,y7),t.fill();else if(n.d===`shard`){t.rotate(n.r);let e=n.s;t.beginPath(),t.moveTo(-e*.5,e*.18),t.lineTo(e*.1,-e*.32),t.lineTo(e*.62,-e*.04),t.lineTo(e*.05,e*.3),t.fill(),t.fillStyle=`rgba(255,255,255,.7)`,t.beginPath(),t.moveTo(-e*.5,e*.18),t.lineTo(e*.1,-e*.32),t.lineTo(e*.12,0),t.fill()}else n.d===`scale`?(t.rotate(n.r),t.scale(1,.55+.45*Math.sin(n.t*9)),t.beginPath(),t.moveTo(0,-n.s*.8),t.quadraticCurveTo(n.s*.8,-n.s*.3,0,n.s*.8),t.quadraticCurveTo(-n.s*.8,-n.s*.3,0,-n.s*.8)):(t.rotate(n.r),t.scale(1,.4+.6*Math.abs(Math.sin(n.t*5+n.s))),t.beginPath(),t.moveTo(-n.s,0),t.quadraticCurveTo(0,-n.s*.62,n.s,0),t.quadraticCurveTo(0,n.s*.62,-n.s,0)),t.fill();t.restore()}e&&(t.globalCompositeOperation=`lighter`)}}this.p=this.p.filter(e=>e.t<e.l),t.globalAlpha=1}}slash_(e,t,n){let r=1-n,i=Math.min(1,n*5),a=t.len;e.save(),e.translate(t.x,t.y),e.rotate(t.a),e.globalAlpha=r;for(let[r,o]of[[t.w*2.4,t.c+`55`],[t.w,t.c],[t.w*.35,`#ffffff`]])e.fillStyle=o,e.beginPath(),e.moveTo(a*(.5-i),0),e.quadraticCurveTo(0,-r*(1-n*.5),a*.55,0),e.quadraticCurveTo(0,r*.5*(1-n*.5),a*(.5-i),0),e.fill();e.restore()}crs_(e,t){let n=1-(1-Math.min(1,t.t/.085))**2,r=Math.max(0,(t.t-.1)/(t.l-.1)),i=Math.PI/180,a=t.r*(1+.05*t.t/t.l),o=(192-204*n)*i,s=200*i,c=(1-r)**1.4;if(e.save(),e.translate(t.x,t.y),e.rotate(t.a),e.scale(1,.56),e.translate(0,-a*.72),e.beginPath(),e.moveTo(0,0),e.arc(0,0,a*1.5,o,s),e.closePath(),e.clip(),e.globalCompositeOperation=`source-over`,e.globalAlpha=c,e.drawImage(t.im,-a,-a,a*2,a*2),e.globalCompositeOperation=`lighter`,e.globalAlpha=c*.6,e.drawImage(t.im,-a,-a,a*2,a*2),e.restore(),n<.98){let n=Math.cos(t.a),r=Math.sin(t.a),i=Math.cos(o)*a*.9,s=(Math.sin(o)*a*.9-a*.72)*.56,c=a*.34;e.globalAlpha=.9,e.drawImage(C7(`#ffffff`),t.x+i*n-s*r-c/2,t.y+i*r+s*n-c/2,c,c)}}cl_(e,t,n){let r=t.w*(1-n)**1.5,i=t.len/2*(.8+.2*n);e.save(),e.translate(t.x,t.y),e.rotate(t.a),e.globalAlpha=1;for(let[t,n]of[[3,`#ffffff40`],[1,`#ffffff`]])e.fillStyle=n,e.beginPath(),e.moveTo(-i,0),e.lineTo(0,-r*t),e.lineTo(i,0),e.lineTo(0,r*t),e.fill();e.restore()}swp_(e,t,n){let r=1-(1-Math.min(1,n*2.6))**3,i=Math.max(0,(n-.22)/.78)**1.6,a=Math.PI*1.22,o=a+(-.32-a)*r,s=a+(-.32-a)*i;e.save(),e.translate(t.x,t.y),t.side<0&&e.scale(-1,1),e.rotate(-.16),e.scale(1,.46);for(let[r,i,a]of[[1.8,t.c,.16],[1,t.c,.7],[.26,`#ffffff`,.9]]){e.globalAlpha=a*(1-n*n),e.fillStyle=i,e.beginPath();for(let n=0;n<=26;n++){let r=s+(o-s)*n/26;e.lineTo(Math.cos(r)*t.r,Math.sin(r)*t.r)}for(let n=26;n>=0;n--){let i=n/26,a=s+(o-s)*i,c=t.r-t.w*r*1.5*Math.max(0,Math.sin(Math.PI*i**1.7))**.8;e.lineTo(Math.cos(a)*c,Math.sin(a)*c)}e.fill()}e.restore()}ring_(e,t,n){let r=1-(1-n)**3;e.globalAlpha=1-n,e.strokeStyle=t.c;for(let[i,a]of[[2.6,.3],[1,1]])e.globalAlpha=(1-n)*a,e.lineWidth=t.w*i*(1-n),e.beginPath(),e.ellipse(t.x,t.y,t.r*r,t.r*r*t.sq,0,0,y7),e.stroke()}flash_(e,t,n){e.globalAlpha=t.a*(1-n)*(1-n),e.fillStyle=t.c,e.fillRect(0,0,this.w,this.h)}bolt_(e,t,n){e.lineJoin=`round`;for(let[r,i,a]of[[5,t.c,.28],[2,t.c,.8],[.8,`#ffffff`,1]])e.globalAlpha=a*(1-n*n),e.strokeStyle=i,e.lineWidth=t.w*r,e.beginPath(),t.P.forEach((t,n)=>n?e.lineTo(t[0],t[1]):e.moveTo(t[0],t[1])),e.stroke()}rays_(e,t,n){let r=1-(1-Math.min(1,n*3))**3;e.save(),e.translate(t.x,t.y),e.rotate(t.a+n*.9);let i=e.createRadialGradient(0,0,0,0,0,t.r*r+1);i.addColorStop(0,t.c+`99`),i.addColorStop(1,t.c+`00`),e.fillStyle=i,e.globalAlpha=Math.min(1,(1-n)*1.6)*.75;for(let n=0;n<t.n;n++){let i=n/t.n*y7,a=n%2?.05:.1;e.beginPath(),e.moveTo(0,0),e.lineTo(Math.cos(i-a)*t.r*r,Math.sin(i-a)*t.r*r),e.lineTo(Math.cos(i+a)*t.r*r,Math.sin(i+a)*t.r*r),e.fill()}e.restore()}met_(e,t,n){let r=n*n,i=t.x0+(t.x-t.x0)*r,a=t.y0+(t.y-t.y0)*r,o=this.k*t.big,s=Math.atan2(t.y-t.y0,t.x-t.x0),c=e.createLinearGradient(i,a,i-Math.cos(s)*150*o,a-Math.sin(s)*150*o);if(c.addColorStop(0,`#fff0a0`),c.addColorStop(.25,t.c),c.addColorStop(1,t.c+`00`),e.globalAlpha=1,e.strokeStyle=c,e.lineWidth=17*o,e.lineCap=`round`,e.beginPath(),e.moveTo(i,a),e.lineTo(i-Math.cos(s)*150*o,a-Math.sin(s)*150*o),e.stroke(),e.drawImage(C7(`#ffd070`),i-30*o,a-30*o,60*o,60*o),n>.82&&!t.done){t.done=1;let e=this.k;this.shake=Math.max(this.shake,4*t.big),this.ring(t.x,t.y,80*o,t.c,7*o,.35,.5),this.add({x:t.x,y:t.y,s:100*o,c:`#ff8a2a`,l:.22}),this.burst(16*t.big,t.x,t.y,()=>({vx:W(-300,300)*e,vy:W(-420,-40)*e,g:800*e,s:W(2,5)*e,c:U()<.5?`#ffe08a`:`#ff6a1e`,d:`line`,l:W(.3,.7)})),this.fire(t.x,t.y,7,1)}}wave_(e,t,n){let r=1-(1-n)*(1-n);for(let[i,a]of[[1,1],[.72,.6]]){e.globalAlpha=(1-n)*.8*a,e.strokeStyle=t.c,e.lineWidth=10*this.k*(1-n)*a,e.beginPath();for(let a=0;a<=30;a++){let o=Math.PI+a/30*Math.PI,s=t.r*r*i*(1+.09*Math.sin(a*1.7+n*9));e.lineTo(t.x+Math.cos(o)*s,t.y+Math.sin(o)*s*.72)}e.stroke()}}moon_(e,t,n){let r=Math.min(1,n*4),i=t.r;e.save(),e.translate(t.x,t.y),e.rotate(t.a+n*.4),e.globalAlpha=1-n*n;for(let[n,a]of[[1.25,t.c+`44`],[1,t.c]])e.fillStyle=a,e.beginPath(),e.arc(0,0,i*n,-Math.PI*.5*r,Math.PI*.5*r),e.arc(-i*.42,0,i*.98*Math.sqrt(n),Math.PI*.4*r,-Math.PI*.4*r,!0),e.fill();e.restore()}phx_(e,t,n){let r=Math.sin(Math.PI*Math.min(1,n*1.08)),i=Math.sin(n*11)*.32,a=t.r,o=t.y-n*a*.55;e.save(),e.translate(t.x,o),e.globalAlpha=Math.max(0,r)*.85;for(let t of[-1,1])for(let n=0;n<9;n++){let r=-.15-n*.17-i,o=a*(1-n*.035)*(n<2?.85:1);e.strokeStyle=[`#ffe89a`,`#ffb03a`,`#ff6a1e`][n%3],e.lineWidth=a*.075*(1-n*.05),e.lineCap=`round`,e.beginPath(),e.moveTo(0,a*.05),e.quadraticCurveTo(t*o*.45,-a*.42-n*a*.03,t*Math.cos(r)*o,Math.sin(r)*o),e.stroke()}for(let t=-2;t<3;t++)e.strokeStyle=t%2?`#ffb03a`:`#ff6a1e`,e.lineWidth=a*.05,e.beginPath(),e.moveTo(0,a*.1),e.quadraticCurveTo(t*a*.1,a*.5,t*a*.2+Math.sin(n*8+t)*a*.06,a*.85),e.stroke();e.fillStyle=`#fff0b0`,e.beginPath(),e.ellipse(0,0,a*.1,a*.22,0,0,y7),e.fill(),e.beginPath(),e.arc(0,-a*.27,a*.08,0,y7),e.fill(),e.drawImage(C7(`#ffb03a`),-a*.6,-a*.6,a*1.2,a*1.2),e.restore()}dragon_(e,t,n,r){let i=Math.min(1,n*6)*Math.min(1,(1-n)*4),a=e=>{let n=t.a+e*6.4,r=t.r*(1.02-.22*Math.sin(e*2.1));return[t.x+Math.cos(n)*r,t.y+Math.sin(n)*r*.58-(e-.9)*t.r*.32]},o=n*2.3,s=[];for(let e=0;e<34;e++)s.push(a(o-e*.024));e.globalCompositeOperation=`source-over`,e.lineCap=`round`;let c=e=>t.r*.155*Math.sin(Math.PI*Math.min(1,.28+(1-e/34)*.52))*(1-e/34*.75);for(let t=32;t>=1;t--){let[n,r]=s[t],[a,o]=s[t-1],l=c(t),u=Math.atan2(o-r,a-n);e.globalAlpha=i,e.strokeStyle=`#0b5a44`,e.lineWidth=l*1.25,e.beginPath(),e.moveTo(n,r),e.lineTo(a,o),e.stroke(),e.strokeStyle=t%2?`#35d69a`:`#1fae80`,e.lineWidth=l*.92,e.beginPath(),e.moveTo(n,r),e.lineTo(a,o),e.stroke(),e.strokeStyle=`#ffe08a`,e.lineWidth=l*.2,e.beginPath(),e.moveTo(n+Math.sin(u)*l*.3,r-Math.cos(u)*l*.3+l*.5),e.lineTo(a,o+l*.4),e.stroke(),t%2==0&&(e.fillStyle=`#ffd35a`,e.beginPath(),e.moveTo(n-Math.sin(u)*-l*.5,r-l*.5),e.lineTo(n-Math.cos(u)*l*.7,r-l*1.25),e.lineTo(n-Math.cos(u)*l*.5,r-l*.4),e.fill())}let[l,u]=s[0],[d,f]=s[2],p=Math.atan2(u-f,l-d),m=t.r*.155;e.save(),e.translate(l,u),e.rotate(p),Math.abs(p)>Math.PI/2&&e.scale(1,-1),e.globalAlpha=i,e.strokeStyle=`#ffd35a`,e.lineWidth=m*.2;for(let t of[0,1])e.beginPath(),e.moveTo(-m*.2,-m*.5),e.quadraticCurveTo(-m*.8,-m*(1.3+t*.2),-m*(1.9-t*.4),-m*(1.5+t*.5)),e.stroke();e.fillStyle=`#1fae80`,e.beginPath(),e.moveTo(-m,-m*.55),e.quadraticCurveTo(m*.2,-m*.95,+m,-m*.32),e.lineTo(m*1.75,-m*.22),e.quadraticCurveTo(m*1.9,m*.1,m*1.4,m*.16),e.lineTo(m*.7,m*.2),e.lineTo(m*1.3,m*.5),e.quadraticCurveTo(m*.4,m*.85,-m,m*.5),e.fill(),e.fillStyle=`#fff6c0`,e.beginPath(),e.ellipse(m*.55,-m*.36,m*.17,m*.12,-.2,0,y7),e.fill(),e.strokeStyle=`#ffe08a`,e.lineWidth=m*.1,e.beginPath(),e.moveTo(m*1.6,0),e.quadraticCurveTo(m*1.9,m*.9,m*.9,m*(1.1+.3*Math.sin(n*20))),e.stroke(),e.restore(),e.globalCompositeOperation=`lighter`,e.globalAlpha=i*.55,e.drawImage(C7(`#5af0b0`),l-m*2.4,u-m*2.4,m*4.8,m*4.8),U()<30*r&&this.add({x:l,y:u,vx:W(-30,30),vy:W(-30,30),s:W(4,9)*this.k,c:`#8affc9`,l:.7})}},T7=`chop1 chop2 chop3 sl1 sl2 coin coins bell clang dull ice dish hit win epic legend gong good boom fire zap moon flame btn page nope hm1 hm2 hm3 hm4 hmx hmd up up2 evo jack sss fail down brk2 sad pyo pan`.split(` `),E7=class{constructor(){this.b={},this.on=!0,this.mus=!0,this.want=null,this.dip=1}unlock(){if(this.c){this.c.state!==`running`&&this.c.resume?.();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.c=new e,this.g=this.c.createGain();let t=this.c.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=5,t.attack.value=.002,t.release.value=.16,this.g.connect(t).connect(this.c.destination),this.mg=this.c.createGain(),this.mg.connect(this.c.destination),this.apply();for(let e of T7)this.get(e);this.want&&this.music(this.want)}file(e){return fetch(`snd/${e}.mp3`).then(e=>{if(!e.ok)throw 0;return e.arrayBuffer()}).then(e=>this.c.decodeAudioData(e))}get(e){return this.b[e]||=this.file(e).then(t=>this.b[`=`+e]=t).catch(()=>(delete this.b[e],null))}apply(){this.c&&(this.g.gain.value=this.on&&!this.hush?.8:0,this.mg.gain.setTargetAtTime(this.mus&&!this.hush?(this.duck?.17:.3)*this.dip:0,this.c.currentTime,.15))}low(e){this.dip=.22,this.apply(),clearTimeout(this.dt),this.dt=setTimeout(()=>{this.dip=1,this.apply()},e)}p(e,t=1,n=1,r){let i=this.b[`=`+e];if(!i||!this.on||this.c.state!==`running`)return;let a=this.c.createBufferSource(),o=this.c.createGain(),s=this.c.currentTime;a.buffer=i,a.playbackRate.value=n,o.gain.value=t,r&&(o.gain.setValueAtTime(t,s+r*.6),o.gain.linearRampToValueAtTime(0,s+r)),a.connect(o).connect(this.g),a.start(),r&&a.stop(s+r)}async music(e){if(this.want=e,!this.c||this.cur===e)return;let t;try{t=await this.file(e)}catch{this.want===e&&!this.cur&&(clearTimeout(this.rt),this.rt=setTimeout(()=>this.want===e&&this.music(e),4e3));return}if(this.want!==e||this.cur===e)return;let n=this.c.currentTime,r=this.src,i=this.c.createGain(),a=this.c.createBufferSource();r&&(r.G.gain.cancelScheduledValues(n),r.G.gain.setValueAtTime(r.G.gain.value,n),r.G.gain.linearRampToValueAtTime(0,n+1.1),r.stop(n+1.2)),this.cur=e,a.buffer=t,a.loop=!0,a.loopStart=e9[e]?.[0]??.05,a.loopEnd=e9[e]?.[1]??t.duration-.05,i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(1,n+(r?1.1:.4)),a.G=i,a.connect(i).connect(this.mg),a.start(0,a.loopStart),this.src=a}},e9={duel:[.05,.05+7680/145]},t9={key:`AIzaSyDZLEuhe4g8uYDCokHVSApik_MwJLfAric`,project:`kalmat-08d553`},n9=/^(localhost|127\.)/.test(location.hostname)&&new URLSearchParams(location.search).get(`emu`),r9=n9?{key:`demo`,project:`demo-kalmat`}:t9,i9=`kalmatnet`,a9=!!r9.key,o9=n9?`http://127.0.0.1:9099/`:`https://`,s9=(n9?`http://127.0.0.1:8085`:`https://firestore.googleapis.com`)+`/v1/projects/${r9.project}/databases/(default)/documents`,c9=e=>`projects/${r9.project}/databases/(default)/documents/${e}`,G={};try{G=JSON.parse(localStorage.getItem(i9))||{}}catch{}var l9=()=>{try{localStorage.setItem(i9,JSON.stringify(G))}catch{}},u9=()=>G,d9=()=>G.p?(G.p+G.k).match(/.{4}/g).join(`-`):``,f9=`ABCDEFGHJKLMNPQRSTUVWXYZ23456789`,p9=()=>Array.from(crypto.getRandomValues(new Uint8Array(8)),e=>f9[e%32]).join(``),m9=class extends Error{constructor(e){super(e),this.c=e}};async function h9(e,t,n,r={}){let i=new AbortController,a=setTimeout(()=>i.abort(),9e3),o;try{o=await fetch(e,{method:t?`POST`:`GET`,headers:{"content-type":`application/json`,...n?{authorization:`Bearer `+n}:{}},body:t&&JSON.stringify(t),signal:i.signal,keepalive:!!r.last})}catch{throw new m9(`off`)}finally{clearTimeout(a)}let s=await o.json().catch(()=>({}));if(o.ok)return s;throw new m9(o.status===403?`denied`:o.status===404?`none`:o.status===429?`full`:o.status===400||o.status===401?`bad`:`off`)}var g9=null,_9=0,v9=null;function y9(){return g9&&Date.now()<_9?Promise.resolve(g9):v9||=(async()=>{try{if(G.rt)try{let e=await h9(`${o9}securetoken.googleapis.com/v1/token?key=${r9.key}`,{grant_type:`refresh_token`,refresh_token:G.rt});return g9=e.id_token,G.rt=e.refresh_token,_9=Date.now()+(e.expires_in-120)*1e3,l9(),g9}catch(e){if(e.c!==`bad`)throw e}let e=await h9(`${o9}identitytoolkit.googleapis.com/v1/accounts:signUp?key=${r9.key}`,{returnSecureToken:!0});return g9=e.idToken,G.rt=e.refreshToken,G.u=e.localId,_9=Date.now()+(e.expiresIn-120)*1e3,l9(),g9}finally{v9=null}})()}var b9=e=>({integerValue:String(e)}),x9=e=>({doubleValue:e}),S9=e=>({stringValue:e}),C9=e=>Object.fromEntries(Object.entries(e||{}).map(([e,t])=>[e,t.integerValue==null?t.doubleValue==null?t.timestampValue?Date.parse(t.timestampValue):t.stringValue:+t.doubleValue:+t.integerValue])),w9=(e,t)=>({update:{name:c9(e),fields:t},updateTransforms:[{fieldPath:`t`,setToServerValue:`REQUEST_TIME`}]}),T9=async e=>C9((await h9(s9+`/`+e,null,await y9())).fields),E9=e=>`n/x`+[...new TextEncoder().encode(e.normalize(`NFC`).toLowerCase().replace(/\s/g,``))].map(e=>e.toString(16).padStart(2,`0`)).join(``),eS=async e=>{try{return(await T9(E9(e))).p}catch(e){if(e.c===`none`)return``;throw e}};async function tS(e){if(!a9)return!0;try{let t=await Promise.race([eS(e),new Promise((e,t)=>setTimeout(t,4e3,new m9(`off`)))]);return!t||t===G.p}catch{return!0}}async function nS(e){if(G.nx===e)return null;let t=await eS(e);if(t&&t!==G.p)return G.nx=e,l9(),null;let n=t?[]:[{update:{name:c9(E9(e)),fields:{p:{stringValue:G.p}}},updateTransforms:[{fieldPath:`t`,setToServerValue:`REQUEST_TIME`}]}];return G.no&&E9(G.no)!==E9(e)&&n.push({delete:c9(E9(G.no))}),n}var rS=(e,t)=>10**(e>25?13+.4*e:4.5+.74*e)*2**t*.999,iS=(e,t)=>10**(5+.21*e)*2**t*.999,aS=e=>Number.isFinite(e)?e:1e300,oS=null;async function sS(e,t,n){if(!a9||!G.n||G.moved)return!1;let r=G.n,i=await y9(),a=await nS(r);if(!G.last&&!G.fresh)try{let e=await T9(`r/`+G.p);G.last=e}catch(e){if(e.c!==`none`)throw e}let o=G.last,s=o?Math.max(0,(Date.now()-o.t)/1e3-12):0,c=Math.max(o?o.l:0,Math.min(t.l,300,o?o.l+4+Math.floor(s):80)),l=Math.max(o?o.st:0,Math.min(t.st,700,o?o.st+10+Math.floor(s/5):60)),{pr:u,kp:d,pw:f,kw:p}=t;u=Math.min(aS(u),rS(c,l)),f=Math.min(aS(f),iS(c,l)),o&&o.pr>=u&&(u=o.pr,d=o.kp),o&&o.pw>=f&&(f=o.pw,p=o.kw);let m=[w9(`s/`+G.p,{u:S9(G.u),k:S9(G.k),d:S9(JSON.stringify(e)),lv:b9(t.l),c:b9(G.c||0)}),w9(`r/`+G.p,{n:S9(r),l:b9(c),st:b9(l),pr:x9(u),kp:S9(d),pw:x9(f),kw:S9(p)})];try{await h9(s9+`:commit`,{writes:a?[...m,...a]:m},i,n)}catch(e){if(e.c===`denied`){let e=!1;try{e=(await T9(`s/`+G.p)).u===G.u}catch(e){if(e.c===`off`)throw e}if(!e&&o)throw G.moved=1,l9(),new m9(`moved`);delete G.last,l9()}throw e}return G.last={l:c,st:l,pr:u,kp:d,pw:f,kw:p,t:Date.now()},G.at=Date.now(),a&&(G.no=G.nx=r),delete G.fresh,l9(),!0}function cS(e){G.p||(G.p=p9(),G.k=p9(),G.fresh=1),G.n=e,l9()}var lS=e=>({...e,me:e.p===G.p});async function uS(e){return(await h9(s9+`:runQuery`,{structuredQuery:{from:[{collectionId:`r`}],orderBy:[{field:{fieldPath:e},direction:`DESCENDING`}],limit:50}},await y9())).filter(e=>e.document).map(e=>lS({p:e.document.name.split(`/`).pop(),...C9(e.document.fields)}))}async function dS(e,t){return+(await h9(s9+`:runAggregationQuery`,{structuredAggregationQuery:{structuredQuery:{from:[{collectionId:`r`}],where:{fieldFilter:{field:{fieldPath:e},op:`GREATER_THAN`,value:x9(t)}},limit:1e3},aggregations:[{alias:`n`,count:{}}]}},await y9()))[0].result.aggregateFields.n.integerValue+1}async function fS(e){if(e=e.toUpperCase().replace(/[^A-Z0-9]/g,``),!/^[A-HJ-NP-Z2-9]{16}$/.test(e))throw new m9(`code`);let t=e.slice(0,8),n=e.slice(8),r=await y9();try{await h9(s9+`:commit`,{writes:[{update:{name:c9(`s/`+t),fields:{u:S9(G.u),k:S9(n)}},updateMask:{fieldPaths:[`u`,`k`]},updateTransforms:[{fieldPath:`c`,increment:{integerValue:`1`}},{fieldPath:`t`,setToServerValue:`REQUEST_TIME`}],currentDocument:{exists:!0}}]},r)}catch(e){throw e.c===`denied`||e.c===`none`||e.c===`bad`?new m9(`code`):e}let i=await T9(`s/`+t),a=null;try{a=await T9(`r/`+t)}catch(e){if(e.c!==`none`)throw e}return G={rt:G.rt,u:G.u,p:t,k:n,c:i.c,n:a?a.n:G.n||`요리사`,last:a||void 0},l9(),JSON.parse(i.d)}async function pS(){if(G.p){if(!G.moved)try{await h9(s9+`:commit`,{writes:[{delete:c9(`r/`+G.p)},{delete:c9(`s/`+G.p)},...G.no?[{delete:c9(E9(G.no))}]:[]]},await y9())}catch(e){if(e.c===`off`)throw e}G={rt:G.rt,u:G.u},l9()}}var mS=e=>String(e).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),hS=e=>document.querySelector(e),gS=/씨발|시발|ㅅㅂ|병신|ㅂㅅ|개새|좆|존나|섹스|보지|자지|창녀|느금|니애미|니미|fuck|shit|bitch|nigg|cunt|sex|porn|운영자|관리자|admin/i,_S={off:`인터넷 연결을 확인하세요`,full:`지금 접속이 많다. 잠시 뒤에 다시 열어 보자`,code:`맞는 코드가 아니다`,moved:`다른 기기로 옮긴 기록이다`},vS=e=>_S[e.c]||`잠시 뒤에 다시 해 보자`,yS=e=>e?[e.l,e.q||0,Math.min(999,e.star||0),e.n?.[0]||``,e.n?e.n[1]:``].join(`.`):`0.0.0..`,bS=e=>{let[t,n,r,i,a]=String(e).split(`.`),o=Math.min(300,Math.max(0,+t||0));return{l:o,q:Math.min(8,+n||0),st:+r||0,nk:k[i]?.[+a]||``,gc:d[+a]?.c,k:ui[o]}},xS=e=>{let t=e.best,n=t&&dt(t.opt);return{l:e.top,st:e.star||0,pr:t?t.p:0,kp:yS(t&&{...t,n:n&&[n[0],n[1]]}),pw:e.bw?e.bw.p:0,kw:yS(e.bw)}},SS=e=>{let t=e>=1||e<.005?1:2;return+e.toFixed(t)+`%`},CS=(e,t=``)=>`<b class="${e>0?t:`z0`}">${e>0?SS(e):`·`}</b>`,wS=(...e)=>`<div class="or_ oh">${e.map(e=>`<span>${e}</span>`).join(``)}</div>`,TS=navigator.userAgent,ES=/iPhone|iPad|iPod/.test(TS)||/Macintosh/.test(TS)&&navigator.maxTouchPoints>1,eC=/Android/.test(TS),tC=/KAKAOTALK|Instagram|FBAN|FBAV|NAVER\(|Line\//i.test(TS),nC=`kalmat-inst`,rC=`https://slayersnaya.github.io/kalmat/`,iC=matchMedia(`(display-mode: fullscreen)`).matches&&!document.fullscreenElement||matchMedia(`(display-mode: standalone)`).matches||navigator.standalone===!0,aC=e({ADS:()=>aw,CALL:()=>60,CASH:()=>vC,GIFT:()=>10,GIFTC:()=>1,GOODS:()=>pC,HAM:()=>yC,MONEY:()=>dC,PASS:()=>_C,RVCAP:()=>5,STUFF:()=>mC,W:()=>oC,adLeft:()=>ow,adMat:()=>cw,adUse:()=>sw,buyCash:()=>TC,buyHam:()=>ew,can:()=>bC,cash:()=>wC,claims:()=>iw,fill:()=>CC,gift:()=>nw,giftLeft:()=>tw,glueN:()=>lw,grant:()=>xC,hasHam:()=>EC,keep:()=>pw,lackN:()=>mw,more:()=>fC,revive:()=>fw,rv:()=>uw,rvAsk:()=>dw,spend:()=>uC,swap:()=>SC,unit:()=>hC,use:()=>lC,used:()=>cC,worth:()=>gC}),oC=e=>e.pay||={y:0,m:{},own:{},pg:0,pass:0,d:``,n:{},ham:0,tok:[],no:0},sC=e=>{let t=oC(e),n=ai();return t.d!==n&&(t.d=n,t.n={}),t},cC=(e,t)=>sC(e).n[t]||0,lC=(e,t)=>{let n=sC(e);n.n[t]=(n.n[t]||0)+1},uC=(e,t)=>{let n=oC(e);return n.y<t?0:(n.y-=t,1)},dC={y1:{n:`엽전 100`,y:100,p:1500},y2:{n:`엽전 550`,y:550,p:7500},y3:{n:`엽전 1,200`,y:1200,p:15e3},y4:{n:`엽전 3,200`,y:3200,p:36e3},y5:{n:`엽전 7,000`,y:7e3,p:69e3},y6:{n:`엽전 13,000`,y:13e3,p:119e3},first:{n:`첫 망치 꾸러미`,p:1200,once:1,g:{charm:5,hold:3,luck:5,more:3,glue:1}},b10:{n:`+10 돌파 꾸러미`,p:7900,once:1,at:10,y:450,g:{charm:10,hold:5,glue:2}},b15:{n:`+15 돌파 꾸러미`,p:17e3,once:1,at:15,y:1100,g:{charm:18,hold:10,glue:4}},b20:{n:`+20 돌파 꾸러미`,p:29e3,once:1,at:20,y:2e3,g:{charm:30,hold:15,glue:6}},b25:{n:`+25 돌파 꾸러미`,p:5e4,once:1,at:25,y:4e3,g:{charm:45,hold:30,glue:10}},b30:{n:`+30 돌파 꾸러미`,p:109e3,once:1,at:30,y:9e3,g:{charm:90,hold:55,glue:35}},pass:{n:`단골증`,p:7900},noad:{n:`광고 간판 떼기`,p:9900,once:1}},fC=e=>{let t=dC[e],n=dC.y1;return Math.round(t.y/t.p/(n.y/n.p)*100-100)},pC={charm:[[1,30],[10,270]],hold:[[1,20],[10,180]],luck:[[1,15],[10,130]],more:[[1,20],[10,180]],glue:[[1,60],[5,270]]},mC={iron:2,shark:4,ice:5,lava:6,wood:7,moon:8,star:10,plume:12,scale:14},hC=e=>mC[e]||pC[e][0][1],gC=e=>Object.entries(e).reduce((e,[t,n])=>e+hC(t)*n,0),_C={days:30,y:40,charm:1},vC={y:80,h:8,cap:3},yC=[{n:`쇠망치`,y:0,t:`처음부터 들고 있던 것`},{n:`뿅망치`,y:300,t:`때리면 뿅 소리가 난다`},{n:`뒤집개`,y:500,t:`전 부치다 말고 들고 왔다`},{n:`황금 망치`,y:900,t:`소리부터 비싸다`}],bC=(e,t)=>{let n=dC[t],r=oC(e);return!(n.once&&r.own[t])&&e.top>=(n.at||0)};function xC(e,t,n,r){let i=dC[t],a=oC(e);if(!i||n&&a.tok.includes(n)||i.once&&a.own[t]&&!r)return 0;n&&(a.tok=[...a.tok,n].slice(-60)),i.once&&(a.own[t]=1),t===`pass`&&(a.pass+=_C.days),a.y+=i.y||0;for(let[t,n]of Object.entries(i.g||{}))Tn(e,t,n);return 1}function SC(e,t,n){let[r,i]=pC[t][n];return uC(e,i)?(Tn(e,t,r),r):0}function CC(e,t,n){return uC(e,hC(t)*n)?(Tn(e,t,n),n):0}var wC=e=>ti(e,vC.h*3600),TC=e=>{let t=wC(e);return!t||cC(e,`cash`)>=vC.cap||!uC(e,vC.y)?0:(lC(e,`cash`),e.g+=t,t)},EC=(e,t)=>!t||!!oC(e).own[`h`+t],ew=(e,t)=>EC(e,t)||!uC(e,yC[t].y)?0:(oC(e).own[`h`+t]=1,oC(e).ham=t,1),tw=e=>!cC(e,`gift`),nw=e=>{if(!tw(e))return null;let t=oC(e),n={y:10,charm:1};return lC(e,`gift`),t.pass>0&&(t.pass--,n.y+=_C.y,n.charm+=_C.charm),Tn(e,`charm`,n.charm),t.y+=n.y,n},rw=[[5,20],[10,40],[15,60],[20,100]];function iw(e){let t=oC(e),n=[],r=[...rw];for(let t=25;t<=e.top;t+=5)r.push([t,100]);for(let[i,a]of r)e.top>=i&&!t.m[i]&&(t.m[i]=1,t.y+=a,n.push([`+${i} 첫 달성`,a]));let i=Math.floor(vt(e)/10);if(i>t.pg){let e=(i-t.pg)*10;t.pg=i,t.y+=e,n.push([`요리 도감 ${i*10}장`,e])}return n}var aw={away:{cap:4},day:{cap:3},mat:{cap:5,top:4},charm:{cap:2,top:6},rv:{cap:1,top:6},call:{cap:3,top:8}},ow=(e,t)=>e.top>=(aw[t].top||0)?Math.max(0,aw[t].cap-cC(e,`a_`+t)):0,sw=(e,t)=>lC(e,`a_`+t),cw=e=>e===`iron`?5:1,lw=e=>e<11?1:e<16?2:e<21?3:5,uw=e=>e.rv&&cC(e,`rv`)<5?{l:e.rv.l,n:lw(e.rv.l),have:e.mat.glue||0,ad:e.rv.l<=15?ow(e,`rv`):0}:null,dw=e=>{let t=uw(e);return!!t&&oC(e).no<3&&(t.l>10||t.l-e.l>1)&&(t.l>10||t.ad>0||t.have>=t.n||oC(e).y>=(t.n-t.have)*hC(`glue`))};function fw(e,t){let n=uw(e);if(!n)return 0;if(t){if(!n.ad)return 0;sw(e,`rv`)}else{if(n.have<n.n)return 0;e.mat.glue-=n.n}let r=e.rv;return delete e.rv,lC(e,`rv`),oC(e).no=0,e.l=r.l,e.opt=r.o,e.warm=r.w,e.br=Math.max(0,e.br-1),1}var pw=e=>e.pay?{...de(),pay:e.pay}:null,mw=(e,t)=>Math.max(1,(v[e.l]?.[t]||0)-(e.mat[t]||0)),hw=e=>e.toLocaleString(`ko-KR`)+`원`,gw=window.NativeMoney,_w={prices:{}},vw=()=>gw?.privacy(),yw=(e,t)=>{let n=document.createElement(`section`);return n.className=`pay `+t,n.innerHTML=e,document.querySelector(`#app`).append(n),n},bw=e=>document.querySelector(e),xw=ri,Sw=e=>e.toLocaleString(`ko-KR`),Cw=`<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9l5 3-5 3z"/></svg>`,ww=!0,Tw={f4_c0:[0,.0483,1,.8094],f3_c0:[0,.0932,1,.7662],f2_c0:[0,.0722,1,.7902],f1_c0:[0,.0872,1,.7679],f0_c0:[0,.1645,1,.6991],f5_c0:[0,.003,1,.8769],f2_c1:[0,.0722,1,.8158],f3_c1:[0,.0932,1,.8077],f4_c1:[0,.0483,1,.8603],f1_c1:[0,.0872,1,.8013],f5_c1:[0,.003,1,.9004],f0_c1:[0,.1645,1,.7355],f1_c2:[0,.0872,1,.8265],f3_c2:[0,.0932,1,.8487],f2_c2:[0,.0722,1,.8402],f5_c2:[0,.003,1,.9278],f4_c2:[0,.0483,1,.8833],f0_c2:[0,.1645,1,.7457],f7_c0:[0,0,1,.8748],f6_c0:[0,.0056,1,.8752],f9_c0:[0,.0316,1,.8474],f11_w0:[0,0,1,.9615],f10_c0:[0,0,1,.8889],f8_c0:[0,.0726,1,.7906],f7_c1:[0,0,1,.8979],f9_c1:[0,.0316,1,.8778],f11_w1:[0,0,1,.8799],f6_c1:[0,.0056,1,.9056],f10_c1:[0,0,1,.9171],f8_c1:[0,.0726,1,.8141],f7_c2:[0,0,1,.9064],f9_c2:[0,.0316,1,.9278],f6_c2:[0,.0056,1,.944],f11_w2:[0,0,1,1],f10_c2:[0,0,1,.9568],f8_c2:[0,.0726,1,.8432],f12_w0:[0,0,1,.9603],f13_w0:[0,0,1,.938],f14_w0:[0,0,1,.9573],f15_w0:[0,0,1,.9534],f16_w0:[0,0,1,.9496],f11_w3:[0,0,1,.8577],f12_w1:[0,0,1,.8675],f13_w1:[0,0,1,.8774],f17_w0:[0,0,1,.9684],f14_w1:[0,0,1,.8752],f15_w1:[0,0,1,.8833],f16_w1:[0,0,1,.8726],f12_w2:[0,0,1,1],f13_w2:[0,0,1,.9662],f17_w1:[0,0,1,.8974],f14_w2:[0,0,1,.9205],f16_w2:[0,0,1,1],f15_w2:[0,0,1,1],f12_w3:[0,0,1,.8581],f13_w3:[0,0,1,.8577],f17_w2:[0,0,1,.9632],f14_w3:[0,0,1,.8577],f16_w3:[0,0,1,.8577],f15_w3:[0,0,1,.8675],f17_w3:[0,0,1,.8581]},K=e=>document.querySelector(e),Ew=e=>[...document.querySelectorAll(e)],eT=ii,tT=ri,q=Math.random,nT=`kalmat1`,J=e=>new Promise(t=>setTimeout(t,e)),Y=de();try{let e=JSON.parse(localStorage.getItem(nT));e?.v===1&&(Y=Object.assign(Y,ue(e)))}catch{}nt(Y),or(Y),Y.job&&pn(Y);var rT=0;if(Y.t&&Y.staff){let e=(Date.now()-Y.t)/1e3;e>120&&(rT=ti(Y,e))}var iT=()=>{Y.t=Date.now();try{localStorage.setItem(nT,JSON.stringify(Y))}catch{}},X=new E7,Z=new w7(K(`#fx`)),Q=new d7(K(`#gl`));Y.mute&&(X.on=!1),Y.nomus&&(X.mus=!1);var aT={},oT={},sT=e=>oT[e]??=(async()=>{for(let t=0;;t++)try{let t=await fetch(`pk/${e}${window.__pk?.[e]?`.`+__pk[e]:``}.json`);if(!t.ok)throw 0;let n=await t.json();for(let e in n){let t=Uint8Array.from(atob(n[e]),e=>e.charCodeAt(0));aT[e]=URL.createObjectURL(new Blob([t],{type:`image/webp`}))}return}catch{if(t>3){delete oT[e];return}await J(600*(t+1))}})(),$=e=>aT[e]||`img/${e}.webp`,cT=(e,t)=>$(`d${e}_${t}`),lT=()=>ui[Y.l].k,uT=e=>new Promise(t=>{let n=new Image;n.onload=n.onerror=t,n.src=e}),dT=0,fT=0,pT=0,mT=0,hT=0,gT=0;function _T(){setTimeout(()=>tE===`forge`&&Tk(),50);let e=K(`#app`).getBoundingClientRect();dT=e.width,fT=e.height;let t=fT<700?78:100,n=Math.max(dT/1080,fT/2340);n=Math.max(n*.84,Math.min(n,(fT-t-150)/1322)),pT=1080*n,mT=2340*n;let r=K(`#world`),i=Math.min(fT<700?60:104,fT-mT*.735-t);hT=(dT-pT)/2,gT=fT-mT-i,r.style.cssText=`width:${pT}px;height:${mT}px;left:${hT}px;bottom:${i}px;--sx:${Math.max(1,dT/pT*1.004)}`,K(`#pop`).style.transform=`translateY(${-i}px)`,Z.size(dT,fT),vT(),xT()}function vT(){let e=Q.mode===`forge`;Q.size(e?dT:pT,e?fT:mT)}var yT=e=>e>=11,bT=e=>yT(e)?[`w0`,`w1`,`w2`,`w3`]:[`c0`,`c1`,`c2`];function xT(){let e=K(`#chef`).dataset.k;e!==void 0&&Ew(`#chef img`).forEach((t,n)=>{let r=Tw[`f${e}_${bT(+e)[n]}`];r&&(t.style.cssText=`left:${r[0]*100}%;top:${r[1]*100}%;width:${r[2]*100}%;height:${r[3]*100}%`)})}async function ST(e){TT(e),await sT(`c`+e);let t=bT(e);await Promise.all(t.map(t=>uT($(`f${e}_${t}`))));let n=K(`#chef`);for(n.dataset.k=e;n.children.length<t.length;)n.append(new Image);for(;n.children.length>t.length;)n.lastChild.remove();Q.bigHalo(yT(e)),yT(e)&&(Z.ws=new Image,Z.ws.src=$(`f${e}_ws`),Z.ws.decode().catch(()=>{})),Ew(`#chef img`).forEach((n,r)=>{n.src=$(`f${e}_${t[r]}`),n.className=r===1?`on`:``,n.decode?.().catch(()=>{})}),xT()}var CT=``,wT=e=>e<12?e:[7,8,3,9,6,11][e-12];async function TT(e=lT()){X.music(`m`+wT(e));let t=e+`_`+Y.shop;if(CT===t)return;let n=$(`wd`+e),r;if(CT.split(`_`)[0]!==``+e){let t=K(`#fbg`),r=document.createElement(`i`);r.className=`w`+e,r.style.backgroundImage=`url(${n})`,uT(n).then(()=>{t.append(r),setTimeout(()=>{for(;t.firstChild!==r&&t.contains(r);)t.firstChild.remove()},1e3)})}CT=t;try{r=await v7(n,$(`fs`+(Y.shop+1)),e)}catch{CT===t&&(CT=``);return}if(CT!==t)return URL.revokeObjectURL(r);let i=K(`#bg`),a=i.src;if(await uT(r),a.startsWith(`blob`)){let e=i.cloneNode();e.id=``,e.className=`bgo`,i.after(e),setTimeout(()=>e.classList.add(`go`),30),setTimeout(()=>{e.remove(),URL.revokeObjectURL(a)},1100)}i.src=r}var ET=e=>Ew(`#chef img`).forEach((t,n)=>{n!==e&&t.classList.contains(`on`)&&yT(lT())&&e>1&&t.animate([{visibility:`visible`,opacity:.5},{visibility:`visible`,opacity:0}],150),t.classList.toggle(`on`,e===n)}),eE=0,tE=`cook`,nE=!1,rE=0,iE=[],aE=0;function oE(){let e=Q.cutAt();return[e[0]+hT,e[1]+gT]}var sE=[null,`sl1`,`clang`,null,`ice`,`fire`,`zap`,`moon`,`boom`,`fire`,`moon`,`bell`],cE=[[2,160],[7,58],[3,120],[3,120],[2,185],[4,95]],lE=[[1,0,110],[4,78,85],[2,125,95],[2,125,95],[1,0,145],[3,100,90]],uE=.7,dE=0,fE=0,pE=1,mE=0,hE=0,gE=([e,t])=>{let n=hT+pT/2,r=gT+mT*.8,i=1+mE;return[n+(e+hT-n)*i,r+(t+gT-r)*i]},_E=[[`star`,`#ffffff`,`#cfe0ff`],[`star`,`#ffd98a`,`#fff3d0`],[`shard`,`#ff2a2a`,`#7a0a14`],[`drop`,`#4fc4ff`,`#ffffff`],[`scale`,`#ffc02e`,`#fff0a0`],[`shard`,`#7a2aff`,`#1a0a30`],[`star`,`#fff2c0`,`#ffb0e0`]];function vE(e,t){let n=Z.k,r=lT(),i=e%2,[a,o]=gE(Q.heroCut(e)),s=uE+(i?Math.PI:0)+(t>2?(e-1)*.07:0),c=I(Y),l=(t>2?.78:1)*(1+Math.min(.16,c*.02)),[u,d,f]=_E[r-11],p=Q.juice(),m=Math.cos(s),h=Math.sin(s);return aE++,ET(i?3:2),fE=i?-1:1,Z.cres(Z.ws,a,o,dT*.64*l,s,.4),Z.shake=Math.max(Z.shake,5),navigator.vibrate?.(12),Z.burst(9,a,o,()=>{let e=160+q()*460,t=(q()-.5)*.7;return{vx:(m*Math.cos(t)-h*Math.sin(t))*e*n,vy:(h*Math.cos(t)+m*Math.sin(t))*e*n-60*n,g:900*n,s:(3+q()*6)*n,c:p,d:`drop`,l:.35+q()*.3}}),Z.burst(5,a,o,()=>{let e=240+q()*420,t=(q()-.5)*.5;return{vx:(m*Math.cos(t)-h*Math.sin(t))*e*n,vy:(h*Math.cos(t)+m*Math.sin(t))*e*n,g:200*n,s:(6+q()*9)*n,c:q()<.5?d:f,d:u,vr:(q()-.5)*9,l:.4+q()*.3}}),X.p(`sl2`,.85,.74+e%3*.08),t>1&&X.p([`chop1`,`chop2`,`chop3`][aE%3],.4,.8),[a,o,s]}var yE=0,bE=e=>{clearTimeout(yE),e?(K(`#world`).classList.add(`air`),Q.noHalo=1):yE=setTimeout(()=>{K(`#world`).classList.remove(`air`),Q.noHalo=0},260)};async function xE(){iE.forEach(clearTimeout),iE=[];let e=tt(Y),[t,n,r]=lE[e],i=K(`#app`),a=lT(),o=Z.k,s;try{ET(0),fE=-.6,Q.hero(t,uE),bE(1),i.classList.add(`cut`),hE=.055,X.p(`sl1`,.4,.62),await J(200);for(let e=0;e<t;e++)s=vE(e,t),e<t-1&&await J(n);await J(75);let[c,l,u]=s;Z.cutline(c,l,u,dT*1.5,5*o*(e===4||!e?1.5:1)),pE=.07,await J(r),pE=1,Q.heroOpen(),hE=.02,Z.shake=e===4?17:11,navigator.vibrate?.(26),X.p(`chop2`,.9,.62),X.p(`hit`,.55,.72),sE[Math.min(a,11)]&&X.p(sE[Math.min(a,11)],.25,.9,.5),e===4&&X.p(`boom`,.3,1.2);let d=Q.juice();Z.burst(16,c,l,()=>{let e=90+q()*380,t=q()*6.3;return{vx:Math.cos(t)*e*o,vy:Math.sin(t)*e*o-130*o,g:950*o,s:(3+q()*7)*o,c:d,d:`drop`,l:.4+q()*.35}}),e===3&&Z.feather(c,l,7),await J(250)}finally{pE=1,hE=0,i.classList.remove(`cut`),iE.push(setTimeout(()=>ET(1),120))}}function SE(e,t){if(yT(lT())){let e=performance.now();if(e-dE<1700)return;dE=e,iE.forEach(clearTimeout),ET(0),fE=-.25,iE=[setTimeout(()=>{let[e,t]=oE(),n=Z.k;aE++,ET(2),fE=.45,Z.cres(Z.ws,e,t-14*n,dT*.36,1.02,.34),Q.chop(),X.p(`sl2`,.2,.84),X.p([`chop1`,`chop2`,`chop3`][aE%3],.3,.8)},130),setTimeout(()=>Q.chop(),190),setTimeout(()=>ET(1),440)];return}iE.forEach(clearTimeout),ET(2),iE=[setTimeout(()=>ET(0),e?45:75),setTimeout(()=>ET(1),190)];let[n,r]=oE(),i=lT(),a=Z.k;Q.chop(),aE++;let o=tt(Y),s=I(Y),c=ne[o].c;if(!e)return i<4?Z.chop(i,n,r,.5):Z.slash(n,r,-.95,150*a,b7[i][1],7*a,.14),X.p([`chop1`,`chop2`,`chop3`][aE%3],.22,.94+q()*.14);let l=(.62+s*.075+(Y.star||0)*.1)*(o===1?.55:o===0||o===4?1.15:.85);(o!==1||aE%2||t)&&Z.chop(i,n,r,l),X.p([`chop1`,`chop2`,`chop3`][aE%3],.8,(o===4?.72:o===1?1.2:.94)+q()*.14),o===0&&t&&(Z.slash(n,r-10*a,-.75,620*a,c,13*a,.3),Z.slash(n,r-10*a,-.75,460*a,`#ffffff`,5*a,.22),X.p(`sl2`,.7,.8)),o===1&&(Z.slash(n+(q()-.5)*60*a,r-q()*40*a,-.95+(q()-.5)*1.3,210*a,c,5*a,.16),X.p(`sl1`,.3,1.2+q()*.3)),o===2&&Z.burst(7,n,r,()=>({vx:(q()-.5)*420*a,vy:-(120+q()*380)*a,g:560*a,s:(5+q()*9)*a,c:q()<.5?c:`#fff3b0`,d:`star`,vr:4,l:.5+q()*.5})),o===3&&Z.burst(7,n,r-10*a,()=>({vx:(q()-.5)*300*a,vy:-(60+q()*260)*a,g:-40*a,f:1.2,s:(7+q()*9)*a,c:q()<.6?c:`#ffd6e6`,d:`petal`,vr:3,l:.8+q()*.7})),o===4&&(Z.ring(n,r+6*a,150*a,c,12*a,.4,.42),Z.shake=9,X.p(`hit`,.6,.7)),o===5&&(Z.fire(n,r,6,.9),Z.burst(8,n,r,()=>({vx:(q()-.5)*620*a,vy:-q()*420*a,s:(2+q()*3)*a,c,d:`line`,l:.2+q()*.25})),X.p(`fire`,.22,1.3)),s>5&&Z.rays(n,r,(120+s*16)*a,N[s].c,.4,10),sE[i]&&t&&X.p(sE[i],.2,1+q()*.3,.5),Z.shake=Math.max(Z.shake,2.2+s*.3),navigator.vibrate?.(8)}function CE(e){e.iron&&oO(`iron`,e.iron),e.luck&&oO(`luck`,e.luck),e.fresh&&!e.odd&&e.q&&sO(`<img src="${cT(e.f.id,e.q)}"><span>도감 등록 <b class="q${e.q}c">${x[e.q].n} ${e.f.n}</b><br>모든 요리 값 +0.5%</span>`),e.learn&&setTimeout(()=>{sO(`<img src="${cT(e.learn.id,0)}"><span>새 요리를 배웠다<br><b>${e.learn.n}</b></span>`),X.p(`good`,.4)},500)}var wE=new ra(Y),TE=!1,EE=-1,eD=performance.now(),tD=0,nD=[`#ff8a4a`,`#4db2ff`,`#7fd66a`],rD=e=>e[Math.floor(q()*e.length)],iD=e=>K(`#seats`).children[e],aD=()=>!TE&&!nE&&tE===`cook`;function oD(){let e=K(`#seats`);e.className=`n`+wE.n,e.innerHTML=Array.from({length:wE.n},(e,t)=>`<div class="seat" data-i="${t}"></div>`).join(``);for(let e=0;e<wE.n;e++)sD(e)}function sD(e){let t=wE.a[e],n=iD(e);if(!n)return;if(!t.g)return n.className=`seat`,n.innerHTML=``,cD();let r=gi[t.g];n.className=`seat on`+(t.sp?` sp`:``),n.innerHTML=`<img class="hd" src="${$(`h_`+t.g)}"><span class="or"><img src="${t.sp?$(`i_`+t.sp.m):cT(yt(Y,t.f).id,0)}"></span>${t.sp?`<em>재료 ${Math.round(br(Y,t.sp)*100)}%</em>`:r.tag?`<em class="t">${r.tag}</em>`:``}${t.sp?``:`<u><i></i></u>`}<b class="x"></b>`,cD()}function cD(){for(let e=0;e<wE.n;e++){let t=wE.a[e],n=iD(e),r=n?.querySelector(`.x`);if(!t.g||!r)continue;let i=wE.group(e).length;n.classList.toggle(`set`,i>1),n.style.setProperty(`--m`,t.sp?`#ffd76a`:nD[Math.max(0,Y.mn.indexOf(t.f))]),r.textContent=i>1?`×`+wE.setX(i):``}}var lD=()=>Ew(`.sayb`).forEach(e=>e.hidden=!0);function uD(e,t,n=0){setTimeout(()=>{if(uO===`tap`||uO===`set`)return;K(`#say${e}`)?.remove();let n=document.createElement(`div`);n.id=`say`+e,n.className=`sayb`,n.textContent=t;let r=(e+.5)/wE.n;n.style.cssText=r<.34?`left:10px`:r>.66?`right:10px`:`left:${r*100}%;translate:-50% 0`,n.style.setProperty(`--a`,r<.34?r*dT-18+`px`:r>.66?`calc(100% - ${(1-r)*dT-2}px)`:`calc(50% - 8px)`),lD(),K(`#rev`).hidden=!0,K(`#hud`).append(n),setTimeout(()=>n.remove(),2600)},n)}function dD(e,t,n,r){let i=iD(e),a=document.createElement(`div`);a.className=`bye `+n,a.style.cssText=`left:${i.offsetLeft}px;width:${i.offsetWidth}px`,a.innerHTML=`<img src="${r||$(`h_`+t.id)}">`,K(`#counter`).append(a),setTimeout(()=>a.remove(),800)}function fD(e,t,n){let r=document.createElement(`div`);r.className=`fw`,r.style.left=(e+.5)/wE.n*100+`%`,n&&(r.style.color=n),r.textContent=`+`+eT(t),K(`#counter`).append(r),setTimeout(()=>r.remove(),1100)}async function pD(e){if(X.unlock(),eD=performance.now(),tE!==`cook`||nE||e<0)return;if(TE){EE=e;return}let t=wE.a[e];if(!t?.g||t.lock)return;TE=!0,(uO===`tap`||uO===`set`)&&fO();let n=wE.group(e);for(let e of n)wE.a[e].lock=1,iD(e).classList.add(`go`);if(t.sp||await Promise.race([Q.setIng(yt(Y,t.f).ing),J(900)]),yT(lT()))await xE(),dE=performance.now(),bE(0);else{let[e,t]=cE[tt(Y)];for(let n=0;n<e;n++)SE(!0,n===e-1),await J(t)}Q.sweep(),await J(60);let r=wE.serve(e),[i,a]=oE();r.sp?mD(e,r):function(e){let{o:t,L:n,G:r,X:i,R:a}=e,[o,s]=oE(),c=cT(t.odd?t.odd.id:t.f.id,t.q),l=n.reduce((e,t)=>e+(t.run?0:t.g),0),u=[];t.q&&u.push(`<b class="q${t.q}c">${x[t.q].n} ×${x[t.q].x}</b>`),i>1&&u.push(`<b style="color:#ffe08a">${n.length}명 한꺼번에 ×${i}</b>`),t.two>1&&u.push(`<b style="color:${ne[1].c}">손속도! 한 그릇 더 ×2</b>`),e.fx>1&&u.push(`<b style="color:#ff9ac6">소문 ×2</b>`),e.ft>1&&u.push(`<b style="color:#8fe08a">오늘의 특선 ×${e.ft}</b>`),n.forEach((e,t)=>{(function(e,t,n){let[r,i]=oE(),a=iD(t).getBoundingClientRect(),o=K(`#app`).getBoundingClientRect(),s=document.createElement(`img`);s.src=e,s.className=`fly`,K(`#app`).append(s);let c=a.left-o.left+a.width/2,l=a.top-o.top+a.height*.45;s.animate([{transform:`translate(${r-45}px,${i-40}px) scale(.5)`},{transform:`translate(${(r+c)/2-45}px,${Math.min(i,l)-110}px) scale(1.25)`,offset:.45},{transform:`translate(${c-45}px,${l-40}px) scale(.7)`}],{duration:330,delay:n,easing:`ease-in`,fill:`both`}).onfinish=()=>s.remove()})(c,e.i,t*55),setTimeout(()=>{e.run?vD(e):(dD(e.i,e.f,e.sad?`no`:`ok`),e.g&&fD(e.i,e.g,e.g>St(Y)*6?`#ffd34d`:``)),e.gift&&(oO(e.gift,e.gift===`iron`?2:1),e.gift===`charm`&&sO(`<img src="${$(`i_charm`)}"><span>저승사자가 <b>보호 부적</b>을 주고 갔다</span>`))},330+t*55)}),r.forEach(sD);let d=n.find(e=>e.sad)||n.find(e=>!e.run&&e.f.tag)||n.find(e=>!e.run);d&&!a.length&&(d.sad||d.f.tag?q()<.6:q()<.22)&&uD(d.i,rD(d.sad?d.f.no:d.f.ok),420),t.odd?CD(t,0,l,u):(aO({q:t.q,g:l,f:t.f,fresh:t.fresh,tag:u.join(`<br>`)}),X.p(`dish`,.5),X.p(t.q>1||i>2?`coins`:`coin`,.4+t.q*.1,1+q()*.1)),CE(t),tD++,i>1&&(Y.seen.set=1,X.p(`good`,.3+i*.08,.9+i*.1),gD(o,s-60*Z.k,(90+i*40)*Z.k,`#ffe08a`,8*Z.k,.45),i>=4&&(hD(7,o,s-80*Z.k),X.p(`epic`,.5))),t.q===1&&(gD(o,s-60*Z.k,120*Z.k,`#4db2ff`,6*Z.k,.4),X.p(`good`,.32)),t.q===2&&(hD(7,o,s-80*Z.k),X.p(`epic`,.6)),t.q===3?(hD(11,o,s-90*Z.k,1),X.p(`legend`,.8),X.p(`gong`,.5),setTimeout(()=>ED($(`p`+lT()),`이 맛은…!`,D[Math.floor(q()*D.length)],`#ffbe3c`),900),TD(4500)):a.length||iO(),n.some(e=>e.f.id===`muk`&&!e.sad)&&(K(`#app`).classList.add(`fev`),X.p(`legend`,.5,1.2),sO(`<b>소문났다!</b> 잠깐 동안 모든 값이 두 배`,300)),a.forEach((e,t)=>_D(e,900+t*3600))}(r),iT(),lO(),await J(120);let o=wE.urgent();if(o>=0&&wE.a[o].f>=0&&Q.setIng(yt(Y,wE.a[o].f).ing),TE=!1,EE>=0){let e=EE;EE=-1,wE.a[e].g&&pD(e)}}function mD(e,{sp:t,o:n}){let[r,i]=oE();dD(e,t,n.ok?`ok`:`no`),sD(e),uD(e,n.ok?t.y:t.x,150),n.ok?(hD(lT(),r,i-60*Z.k),X.p(`win`,.7),oO(t.m,n.n),fD(e,n.g),sO(`<img src="${$(`i_`+t.m)}"><span><b>${g[t.m].n} ${n.n}개</b>${n.ch?` · 보호 부적 1개`:``}${n.hd?` · 버팀쇠 1개`:``}<br>요리력 +1%</span>`)):(Z.fail(r,i),X.p(`fail`,.5),sO(`만족시키지 못했다. <b>칼이 강할수록</b> 잘 만족한다`))}var hD=(e,t,n,r)=>{if(!yT(lT()))return Z.success(e,t,n,r);let i=Z.k;Z.burst(r?26:14,t,n,()=>({vx:(q()-.5)*460*i,vy:-(120+q()*420)*i,g:620*i,s:(6+q()*10)*i,c:q()<.5?`#ffd76a`:`#fff3c8`,d:`star`,vr:4,l:.6+q()*.5}))},gD=(...e)=>yT(lT())||Z.ring(...e);function _D(e,t){TD(t+4e3),setTimeout(()=>{ED($(`h_`+e.f.id),`단골 ${e.lv}단계`,e.f.st[e.lv-1],`#ffd76a`,0,1,`${e.f.n} 값 +${e.lv*20}% · 칼 조각 ${1+e.lv}개`),X.p(`win`,.5)},t)}function vD(e){let t=document.createElement(`button`);t.className=`run`,t.innerHTML=`<img src="${$(`h_thf`)}"><b>잡아라!</b>`,K(`#app`).append(t),X.p(`nope`,.5,1.3);let n=q()<.5;t.animate([{transform:`translateX(${n?-130:dT+20}px)`},{transform:`translateX(${dT*.42}px) translateY(-26px)`,offset:.5},{transform:`translateX(${n?dT+20:-130}px)`}],{duration:2300,fill:`both`});let r=0;t.onpointerdown=n=>{if(n.stopPropagation(),n.preventDefault(),r)return;r=1,eD=performance.now();let i=t.getBoundingClientRect(),a=K(`#app`).getBoundingClientRect(),o=i.left-a.left+55,s=i.top-a.top+60;Z.success(2,o,s),X.p(`hit`,.9),X.p(`coins`,.7);let c=wE.caught(e);aO({q:1,g:e.run,f:yt(Y,0),big:`잡았다!`}),tO(`먹튀`,5,rD(gi.thf.ok)),t.remove(),c&&_D(c,900),lO()},setTimeout(()=>{r||(r=1,t.remove(),tO(`먹튀`,1,`냠. 다음에 또 올게.`),X.p(`dull`,.5))},2300)}var yD=!1;function bD(){let e={...Y.dy},t=ea(Y),n=ta(Y),r=Ei(Y),i=Y.day;yD=!0,X.p(`gong`,.6),X.p(`coins`,.5),CO(`<div class="mid"><h2 style="margin:0">${i}일째 장사 끝</h2><div class="big">+${tT(e.g+n)}</div><div class="ds"><span>별점<b style="color:#ffc64a">★ ${t.toFixed(1)}</b></span><span>손님<b>${e.ok}명</b></span><span>최고 한 판<b>${eT(e.top)}</b></span></div><p style="margin:2px 0 8px">${e.no||e.late?[e.no?`<b>${e.no}명</b>이 기다리다 갔다`:``,e.late?`<b>${e.late}명</b>은 늦어서 보조가 대신 냈다`:``].filter(Boolean).join(`<br>`):`모든 손님을 제때 받았다`}<br>${n?`별점이 좋아 <b>${tT(n)}</b>를 더 벌었다`:`손님을 제때 받으면 별점이 올라 돈을 더 번다`}</p></div>${e.g>0?lj.adBtn(`day`,`${tT(e.g)} 한 번 더 받기`):``}<div class="hd" style="justify-content:center;margin-top:6px">내일의 행운을 고르세요</div>${r.map(e=>`<button class="li lk" data-k="${e.id}"><i>${SD[e.id]}</i><span><b>${e.n}</b>${e.t.replace(`#`,`내일의 특선 요리`)}</span></button>`).join(``)}`,t=>{t.querySelector(`.x`).remove(),t.onclick=async t=>{let n=t.target.closest(`.ad`);if(n){if(n.disabled)return;n.disabled=!0,await lj.watch(`day`)?(Y.g+=e.g,iT(),lO(),X.p(`coins`,.9),n.outerHTML=`<p class="nt" style="color:#ffd98a;text-align:center;font-size:15px">+${tT(e.g)}를 한 번 더 받았다</p>`):n.disabled=!1;return}let r=t.target.closest(`.lk`)?.dataset.k;r&&(yD=!1,na(Y,r),iT(),wO(),oD(),X.p(`good`,.6),eD=performance.now(),sO(`<b>${Y.day}일째 · ${vi(Y).n}</b><br>${bi(Y)}`),lO())}})}var xD=e=>`<svg viewBox="0 0 24 24"><path d="${e}"/></svg>`,SD={feat:xD(`M4 13a8 8 0 0 1 16 0zM3 17h18M12 5V3`),pay:xD(`M3 7h18v11H3zM12 10a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5M6 10v0M18 15v0`),rain:xD(`M7 15a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1A4.500 4.500 0 0 1 17 15M8 18l-1 3M12 18l-1 3M16 18l-1 3`),camp:xD(`M4 9v6M7 7v10M17 7v10M20 9v6M7 12h10`),tv:xD(`M4 8h16v11H4zM8 3l4 5 4-5`),lazy:xD(`M12 3a9 9 0 1 0 9 9M12 7v5l3 2M16 4h5l-5 5h5`),rich:xD(`M5 21V5h9v16M14 10h5v11M8 9h3M8 13h3M8 17h3M3 21h18`),run:xD(`M14 5v0M8 11l4-3 3 3 3 1M12 8l-2 6 4 3v4M10 14l-2 4H4`),junk:xD(`M12 3l7 4v9l-7 5-7-5V7zM12 12l7-5M12 12v9M12 12L5 7`),mart:xD(`M4 9h16l-2 11H6zM8 9l3-6M16 9l-3-6`),join:xD(`M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6M3 20c0-4 2-6 5-6s5 2 5 6M13 15c4-2 8 0 8 5`),fame:xD(`M4 10v4h4l7 5V5l-7 5zM18 9a4 4 0 0 1 0 6`)};function CD(e,t,n=e.g,r=[]){let i={id:e.odd.id},[a,o]=oE();(!t||e.fresh)&&(aO({q:2,odd:1,g:n,f:i,tag:[`<b style="color:${O.c}">괴식 ×${O.x}</b>`,...r].join(`<br>`)}),Z.success(3,a,o-80*Z.k),X.p(`nope`,.4,.7),X.p(`good`,.5,.7),e.fresh?(ED($(`d${e.odd.id}_0`),e.odd.n,e.odd.t,O.c,1),TD(2300)):tO(e.odd.n,5,e.odd.t),lO())}var wD=0,TD=e=>{wD=performance.now()+e};function ED(e,t,n,r,i,a,o){let s=document.createElement(`div`);for(let e of Ew(`.react`))e.remove();if(s.className=`react`+(i?` st`:``)+(a?` lg`:``),s.style.setProperty(`--c`,r),s.innerHTML=`<div class="ln"></div><img src="${e}"><div class="tx"><h3>${t}</h3><p>${n}</p>${o?`<small>${o}</small>`:``}</div>`,K(`#app`).append(s),a)for(let e of[...K(`#toast`).children])sO(e.innerHTML),e.remove();setTimeout(()=>s.remove(),a?4200:2300)}var eO=0;function tO(e,t,n){lD();let r=K(`#rev`);r.innerHTML=`<b>${`★`.repeat(t)}<i>${`★`.repeat(5-t)}</i></b><span>${n}</span>`,r.hidden=!1,r.style.animation=`none`,r.offsetWidth,r.style.animation=``,clearTimeout(eO),eO=setTimeout(()=>r.hidden=!0,3400)}var nO=5,rO=[],iO=()=>{if(--nO>0||performance.now()<wD||!K(`#hint`).hidden)return;nO=9+Math.floor(q()*5),rO.length||(rO=E.map((e,t)=>t).sort(()=>q()-.5));let e=E[rO.pop()];tO(``,e[0],e[1])};function aO(e){let t=K(`#pop`);for(;t.children.length>7;)t.firstChild.remove();let n=document.createElement(`div`);n.className=`dish q`+e.q,e.big&&(n.style.visibility=`hidden`),n.innerHTML=`<img src="${cT(e.f.id,e.odd?0:e.q)}">${e.fresh&&!e.q&&!e.odd?`<em>새 요리</em>`:``}`;let r=document.createElement(`div`);r.className=`won q`+e.q,r.innerHTML=(e.big||e.tag?`<small>${e.big||e.tag}</small>`:``)+`+`+eT(e.g),t.append(n,r),setTimeout(()=>{n.remove(),r.remove()},[1e3,1e3,1750,2650][e.q]);let i=K(`.money`);i.classList.remove(`hit`),i.offsetWidth,i.classList.add(`hit`)}function oO(e,t=1){for(let n=0;n<Math.min(4,t);n++){let t=document.createElement(`img`);t.className=`it`,t.src=$(`i_`+e),t.style.cssText=`left:${44+q()*8}%;top:66%;--x:${(q()-.5)*120}px;animation-delay:${n*80}ms`,K(`#pop`).append(t),setTimeout(()=>t.remove(),1e3+n*80)}}var sO=(e,t=0)=>setTimeout(()=>{if(K(`.react.lg`))return sO(e,400);let t=K(`#toast`),n=document.createElement(`div`);for(n.innerHTML=e[1]===`i`||e.startsWith(`<span`)?e:`<span>${e}</span>`;t.children.length>1;)t.firstChild.remove();t.append(n),setTimeout(()=>n.remove(),2600)},t),cO=0;function lO(){K(`#where b`).textContent=S[Y.shop].n,K(`#where span`).textContent=`${Y.day}일째 · ${me(Y)}`,K(`#where u`).style.width=Math.min(100,(Y.dy.ok+Y.dy.no)/_i(Y)*100)+`%`,K(`#where em`).textContent=Y.mod?bi(Y):``;let e=I(Y),t=K(`#tb`);t.textContent=N[e].n,t.style.setProperty(`--c`,N[e].c);let n=K(`#nForge`),r=sn(Y),i=rn(Y.l,Y.star),a=cn(Y);n.querySelector(`img`).src=$(`k`+lT()),n.querySelector(`b`).textContent=`강화 +${Y.l}`,n.querySelector(`small`).textContent=a||Y.g<i?tT(i):`${g[r[0][0]].n} ${r[0][1]}개 더`;{let e=n.querySelector(`small`),t=e.textContent.length;e.style.fontSize=t>9?`10.5px`:t>7?`12px`:``}n.className=a?`ready`:`no`,K(`#nShop i`).hidden=![`menu`,`staff`,`sign`].some(e=>Y[e]<tn[e]&&Y.g>=nn[e](Y))||Y.dish<6;let o=Y.won<5&&Er(Y)>.8;o&&K(`#duel`).hidden&&(K(`#duel img`).src=$(`r_`+wr(Y).id),X.p(`gong`,.5),Y.seen.duel||(Y.seen.duel=1,sO(`<b>${wr(Y).n}</b>에게 도전할 수 있다. 이기면 가게가 커진다`,300))),K(`#duel`).hidden=!o||nE,lj.pill(),K(`#call`).hidden=!ww||!lj.left(`call`)||wE.fever>0||nE||!xj}var uO=``,dO=0;function fO(e,t,n){let r=K(`#hint`);(e!==`shop`||e!==uO)&&(clearTimeout(dO),e===`shop`&&(dO=setTimeout(()=>{r.hidden=!0},4500)),uO=e||``,r.hidden=!e,e&&(n===`tap`&&lD(),r.textContent=t,r.className=n===`up`?`up`:``,r.style.bottom=n===`tap`?`calc(var(--b) + 256px)`:``))}function pO(){if(mO||nE||tE!==`cook`)return fO();if(Y.srv<2&&!TE)return fO(`tap`,`손님을 누르면 요리가 나가요`,`tap`);if(!Y.seen.set&&Y.srv>3&&wE.a.some((e,t)=>e.g&&wE.group(t).length>1))return fO(`set`,`같은 요리는 한꺼번에 나가요. 모을수록 비싸요`,`tap`);if(Y.tryN<1&&Y.srv>2&&cn(Y))return fO(`forge`,`돈이 모였다. 칼을 강화해요`);!Y.menu&&Y.tryN>=2&&Y.g>=nn.menu(Y)&&!cn(Y)?fO(`shop`,`가게를 키우면 요리 값이 올라요`):uO&&fO()}var mO=!1,hO=function(e,t,n){let r=document.createElement(`div`);r.id=`coach`,r.hidden=!0,r.innerHTML=`<i class="hole"></i><i class="ptr"></i><div class="cb"><img alt=""><div><b></b><div class="mo"></div><q></q></div><small></small></div><button class="sk">건너뛰기</button>`,e.append(r);let i=e=>r.querySelector(e),a=i(`.hole`),o=i(`.ptr`),s=i(`.cb`),c={on:!1},l=t=>{let n=t?.();if(!n||!(n=[n].flat().filter(Boolean)).length)return null;let r=e.getBoundingClientRect(),i=n.map(e=>e.getBoundingClientRect()),a=Math.min(...i.map(e=>e.left)),o=Math.min(...i.map(e=>e.top)),s=Math.max(...i.map(e=>e.right)),c=Math.max(...i.map(e=>e.bottom));return s-a<2?null:{x:a-r.left-7,y:o-r.top-7,w:s-a+14,h:c-o+14,W:r.width,H:r.height}};return c.ask=(u,d,f,{h:p=``,tap:m=0}={})=>new Promise(h=>{c.on=!0,r.hidden=!1,r.classList.remove(`no`),i(`.cb b`).innerHTML=d,i(`.cb q`).textContent=f,i(`.mo`).innerHTML=p,i(`.cb img`).src=t(),i(`.cb small`).textContent=m||!u?`화면을 누르면 계속`:`밝은 곳을 누르세요`,s.style.animation=`none`,s.offsetWidth,s.style.animation=``,n.p(`page`,.35);let g,_=null,v=performance.now(),y=()=>{g=requestAnimationFrame(y),_=l(u),a.hidden=!_,o.hidden=!_||!!m,r.classList.toggle(`dark`,!_);let e=s.offsetHeight;if(_){a.style.cssText=`left:${_.x}px;top:${_.y}px;width:${_.w}px;height:${_.h}px`,o.style.cssText=`left:${_.x+_.w/2}px;top:${_.y+_.h/2}px`;let t=_.y>_.H-_.y-_.h;s.style.top=Math.max(12,Math.min(_.H-e-12,t?_.y-e-18:_.y+_.h+18))+`px`}else s.style.top=`calc(50% - ${e/2}px)`};y();let b=e=>{cancelAnimationFrame(g),r.onclick=null,r.hidden=!0,c.on=!1,h(e)};r.onclick=t=>{if(t.stopPropagation(),t.target.closest(`.sk`))return b(`skip`);if(performance.now()-v<350)return;if(m||!_)return b(`hit`);let i=e.getBoundingClientRect(),a=t.clientX-i.left,o=t.clientY-i.top;if(a>=_.x&&a<=_.x+_.w&&o>=_.y&&o<=_.y+_.h)return b(`hit`);r.classList.remove(`no`),r.offsetWidth,r.classList.add(`no`),n.p(`nope`,.3)}}),c}(K(`#app`),()=>$(`k`+lT()),X),gO=async e=>{for(let t=0;t<400&&!e();t++)await J(60)},_O=e=>[iD(e),iD(e).querySelector(`.or`)],vO=()=>[...Array(wE.n).keys()].filter(e=>wE.a[e].g&&!wE.a[e].sp&&!wE.a[e].lock);async function yO(e){if(nE||mO)return;mO=!0,fO();let t=async(...e)=>{if(await hO.ask(...e)===`skip`)throw 0},n={tap:1};e||(Y.seen.up=Y.seen.set=1);try{await gO(()=>aD()&&vO().length),await J(450);let r=vO()[0];if(await t(()=>_O(r),`<u>손님</u>을 누르면 요리가 나가고 돈을 벌어요`,`요리는 내가 한다. 너는 손가락만 써라.`,e&&n),e||(await pD(r),await J(900)),!e){await gO(()=>aD()&&vO().length===wE.n),await gO(()=>aD()),await J(350);let e=vO();for(let t of e)wE.a[t].f=wE.a[e[0]].f,sD(t);r=e[0],await Q.setIng(yt(Y,wE.a[r].f).ing)}if(await t(()=>e?_O(vO()[0]??0):vO().flatMap(_O),e?`<u>같은 요리</u>를 시킨 손님은 한꺼번에 나가요`:`셋이 <u>같은 요리</u>를 시켰어요. 한 명만 누르면 다 같이 나가요`,`모을수록 비싸게 받는다. 나는 한 번만 썰면 되고.`,e&&n),!e){await pD(r),await J(1300);let e=rn(0,0);Y.g<e&&(Y.g=e,lO())}await t(()=>K(`#nForge`),`번 돈으로 <u>칼을 강화</u>해요`,`드디어 나를 봐 주는군.`),await ak(),await J(350),await t(()=>ik.querySelector(`.odds`),`<u>성공할 확률</u>이에요. 여기 쓴 그대로 뽑아요`,Y.l?`속임수는 없다. 그래서 더 억울하다.`:`지금은 100%다. 이런 날이 오래갈 것 같냐.`,n),await t(()=>K(`#up`),`<u>강화</u>를 누르면 망치가 세 번 쳐요. 세 번 다 맞으면 성공이에요`,`맞는 건 나다. 왜 네가 땀을 흘리냐.`,e&&n),e||(await uA(),await gO(()=>!nE),await J(600)),e&&await t(()=>K(`#sell`),`+10부터는 <u>팔고 다시 키워요</u>. ★을 받아 더 빨리 강해져요`,`날만 팔린다. 나는 남는다.`,{tap:1,h:bO()}),await t(()=>ik.querySelector(`.x`),e?`닫고 다시 장사하러 가요`:`칼이 세지면 <u>요리 값</u>도 올라요. 닫고 다시 장사하러 가요`,`나는 두들겨 맞고 바로 출근이다.`),ok(),fO(),await J(300),e||await t(null,`장사하고, 강화하고, 더 비싸게 팔아요. 이게 전부예요`,`+10이 되면 중요한 걸 하나 알려 주마. 그때까지 안 부러지고 버텨 봐라.`)}catch(e){e&&console.error(e)}mO=!1,Y.seen.tut=1,iT(),pO()}var bO=()=>`<p><span>안 팔면</span><s style="width:100%">+20까지 두 배 넘게 걸린다</s></p><p class="g"><span>팔고 키우면</span><s style="width:43%">빠르다</s></p>`;async function xO(){if(nE||mO||tE!==`forge`||Y.l<10||Y.sold||Y.star||Y.seen.sell)return 0;if(Y.seen.sell=1,iT(),mO=!0,await J(300),await hO.ask(null,`여기서부터는 <u>팔고 다시 키우는 쪽</u>이 훨씬 빨라요`,`나를 팔아라. 날만 팔리고 나는 남는다. 새 날에 붙으면 그만이다.`,{h:bO()})!==`skip`&&tE===`forge`){let e=await hO.ask(()=>K(`#sell`),`팔면 돈과 <u>★</u>, 강화 재료를 받아요. ★이 있으면 다음 칼은 더 잘 붙고 더 비싸요`,`섭섭하지 않냐고? 얼마 준대?`);mO=!1,e===`hit`&&vA()}return mO=!1,1}var SO=null;function CO(e,t,n){let r=K(`#sheet`);r.innerHTML=`<div><button class="x" aria-label="닫기"></button>${e}</div>`,r.hidden=!1,SO=n,r.querySelector(`.x`).onclick=()=>wO(),t?.(r.firstChild),X.p(`page`,.4)}function wO(e){if(yD)return;K(`#sheet`).hidden=!0;let t=SO;SO=null,e||t?.()}K(`#sheet`).onclick=e=>{e.target.id===`sheet`&&wO()};function TO(){let e=[[`menu`,`메뉴 연구`,()=>`요리 값 ×1.16 <br>지금 ×${xt(Y)>=100?eT(xt(Y)):xt(Y).toFixed(1)}`,`d`+yt(Y,Y.mn[0]).id+`_0`],[`staff`,`보조 요리사`,()=>`포장 주문을 알아서 판다<br>1분에 ${Math.round(Ct(Y)/5*60)}그릇 · 꺼 둔 동안에도`,`i_iron`],[`sign`,`간판`,()=>{let e=wt(Y);return`레어 ${(e.good*100).toFixed(0)}% · 에픽 ${(e.big*100).toFixed(1)}%<br>레전드 ${(e.myth*100).toFixed(1)}%`},`i_charm`]],t=wr(Y),n=Er(Y),r={staff:`i_staff`,sign:`i_sign`};CO(`<h2>${S[Y.shop].n}</h2><div class="scroll">${e.map(([e,t,n,i])=>{let a=Y[e]>=tn[e],o=a?0:nn[e](Y);return`<div class="li"><img src="${$(e===`menu`?i:r[e])}"><span><b>${t} ${Y[e]}</b>${n()}</span><button data-u="${e}" class="${a||Y.g<o?`off`:``}">${a?`최고`:tT(o)}</button></div>`}).join(``)}${Y.won<5?`<div class="hd">${Y.shop<4?`다음은 ${S[Y.shop+1].n}`:`마지막 대결`}</div><div class="li"><img class="face" src="${$(`r_`+t.id)}"><span><b>${t.n}</b>${t.t}<br>${n>1.15?`해볼 만하다`:n>.95?`막상막하`:n>.7?`조금 벅차다`:`아직 어렵다`}</span><button data-d="1">대결</button></div>`:``}${Y.won?`<div class="hd">오늘의 재대결</div><div class="li"><img class="face" src="${$(`r_`+si(Y).id)}"><span><b>${si(Y).n}</b>하루 한 번 · 이기면 보호 부적</span><button data-d="2" class="${oi(Y)?``:`off`}">${oi(Y)?`대결`:`내일`}</button></div>`:``}</div>`,e=>e.onclick=t=>{let n=t.target.closest(`button`);if(!n)return;if(n.dataset.d)return n.dataset.d===`2`&&!oi(Y)?void 0:(wO(),TA(n.dataset.d===`2`));let r=n.dataset.u;if(!r||Y[r]>=tn[r])return;let i=nn[r](Y);if(Y.g<i)return X.p(`nope`,.4);Y.g-=i,Y[r]++,X.p(`coins`,.6),X.p(`good`,.25),iT(),lO();let a=e.querySelector(`.scroll`).scrollTop;TO(),K(`#sheet>div`).style.animation=K(`#sheet`).style.animation=`none`,K(`#sheet .scroll`).scrollTop=a})}var EO=0;function ek(){let e=[`요리`,`칼`,`손님`,`기록`],t=vt(Y);CO(`<h2>도감</h2><div class="tabs">${e.map((e,t)=>`<button data-t="${t}" class="${t===EO?`on`:``}">${e}</button>`).join(``)}</div><div class="scroll">${[()=>`<div class="hd">모은 요리 ${t} / 248<span>요리 값 +${(t*.5).toFixed(1)}%</span></div>`+b.map((e,t)=>t>Y.shop&&!e.some(e=>Y.bk[e.id])?`<div class="hd">${S[t].n}<span>아직 모르는 요리 12가지</span></div>`:`<div class="hd">${S[t].n}<span>${e.reduce((e,t)=>e+[0,1,2,3].filter(e=>(Y.bk[t.id]||0)>>e&1).length,0)} / 48</span></div><div class="grid">${e.map(e=>{let t=Y.bk[e.id]||0,n=t&8?3:t&4?2:t&2?1:0;return`<div class="food"><img loading="lazy" class="${t?``:`no`}" src="${cT(e.id,n)}">${t?e.n:`?`}<i>${x.map((e,n)=>`<u style="${t>>n&1?`background:`+e.c:``}"></u>`).join(``)}</i></div>`}).join(``)}</div>`).join(``)+`<div class="hd" style="color:${O.c}">괴식<span>가끔 이유 없이 나온다</span></div><div class="grid">${O.L.map(e=>{let t=Y.od[e.id]||0;return`<div class="food"><img loading="lazy" class="${t?``:`no`}" src="${cT(e.id,0)}">${t?e.n:`?`}</div>`}).join(``)}</div>`,()=>{let e=pt(Y);return`<div class="hd">모은 칼 ${e} / ${(A.length-2)*32}<span>칼값 +${e}%</span></div>`+A.map((e,t)=>{let n=Object.keys(k),r=ui.findIndex(e=>e.k===t),i=n.reduce((e,n)=>e+[0,1,2,3].filter(e=>mt(Y,t,n,e)).length,0);return t<2?``:`<details class="kd" ${Y.l&&lT()===t?`open`:``}><summary class="knife ${r>Y.top?`no`:``}"><img loading="lazy" src="${$(`k`+t)}"><span><b>${r>Y.top?`?`:e}</b>${r>Y.top?`+${r}부터`:`${i} / 32`}</span></summary><div class="nk">${[3,2,1,0].map(e=>n.map(n=>mt(Y,t,n,e)?`<i style="color:${d[e].c}">${k[n][e]}</i>`:`<i class="no" style="border-color:${d[e].c}44">?</i>`).join(``)).join(``)}</div></details>`}).join(``)},()=>`<div class="hd">단골 손님<span>요리 값 +${bt(Y)}%</span></div>`+j.map(e=>{let t=Y.fs[e.id],n=Y.rg[e.id]||0,r=yi(Y,e.id),i=ee[r];return`<details class="kd fk"><summary class="li"><img class="face" style="${t?``:`filter:brightness(0)`}" src="${$(`h_`+e.id)}"><span><b>${t?e.n:`?`}${r?` <i>단골 ${r}단계</i>`:``}</b>${t?e.d:e.at>Y.srv?`손님 ${e.at}명을 받으면 찾아온다 (지금 ${Y.srv}명)`:`곧 찾아온다`}${t&&i?`<u class="rb"><i style="width:${n/i*100}%"></i></u>${n} / ${i}번`:``}</span></summary>${r?e.st.slice(0,r).map(e=>`<p>${e}</p>`).join(``):t?`<p>자주 만족시키면 이야기가 열린다</p>`:``}</details>`}).join(``)+`<div class="hd">재료 손님</div>`+y.map(e=>{let t=Y.vis[e.id]||0;return`<div class="li"><img class="face" style="${t?``:`filter:brightness(0)`}" src="${$(`g_`+e.id)}"><span><b>${t?e.n:`?`}</b>${t?`${t}번 만족 · 요리력 +${t}%`:e.at>Y.top?`칼 +${e.at}부터 찾아온다`:`아직 만족시키지 못했다`}</span><img src="${$(`i_`+e.m)}" style="${t?``:`filter:brightness(0) opacity(.4)`}"></div>`}).join(``),()=>{let e=Y.best;return`<div class="mid"><p style="margin-bottom:0">가장 비쌌던 칼</p>${e?`<img src="${$(`k`+ui[e.l].k)}" style="width:62%"><div class="star">${_A(e.star)}</div><div class="big">${tT(e.p)}</div><p>${e.nk?e.nk+` `:``}${ui[e.l].n} +${e.l}${e.q===void 0?``:` · <b style="color:${N[e.q].c}">${N[e.q].n}급</b>`}<br>${e.opt.map(e=>`<b style="color:${d[e[1]].c}">${d[e[1]].n} ${h[e[0]].n}</b>`).join(` · `)||`붙은 특기 없음`}</p>`:`<p>+5부터 칼에 값이 매겨진다</p>`}</div><div class="hd">판 칼 ${Y.sold}자루<span>영구 요리력 +${Y.soul}%</span></div>${(Y.case||[]).slice().reverse().map(e=>`<div class="knife"><img src="${$(`k`+ui[e[0]].k)}"><span><b>${e[3]===void 0?``:`<i style="font-style:normal;color:${N[e[3]].c}">${N[e[3]].n}</i> `}${ui[e[0]].n} +${e[0]}</b>${e[1]?_A(e[1])+` `:``}${e[2]>=0?`<b style="display:inline;font-size:13px;color:${d[e[2]].c}">${d[e[2]].n}</b>`:``}</span></div>`).join(``)}<div class="hd">칼이 깨진 횟수 ${Y.br}<span>요리력 +${Y.br*3}%</span></div><div class="hd">만든 요리 ${eT(Y.dish)}접시<span>강화 ${eT(Y.tryN)}번</span></div>`}][EO]()}</div>`,e=>e.querySelector(`.tabs`).onclick=e=>{let t=e.target.dataset.t;t!==void 0&&(EO=+t,ek(),K(`#sheet>div`).style.animation=K(`#sheet`).style.animation=`none`)})}var tk=()=>{rE=performance.now(),aD()&&pD(wE.urgent())},nk={},rk=e=>{let t=T[e],n;do n=Math.floor(q()*t.length);while(n===nk[e]);return nk[e]=n,t[n]},ik=K(`#forge`);async function ak(){if(nE)return;fO(),tE=`forge`,Q.mode=`forge`,X.duck=1,X.apply(),Q.lift=0,Q.spin=0,Q.heat=0,Q.stroke=0,Q.setHam(ww?oC(Y).ham:0),K(`#hud`).hidden=!0,ik.hidden=!1,K(`#pop`).innerHTML=``,setTimeout(()=>tE===`forge`&&wk(),60);let e=K(`#gl`);K(`#app`).insertBefore(e,K(`#fx`)),e.style.cssText=`position:absolute;inset:0;width:100%;height:100%;z-index:21`,K(`#fbg`).hidden=!1,vT(),Ck(),await Q.setKnife(lT()),xO()}function ok(){tE=`cook`,Q.mode=`cook`,X.duck=0,X.apply(),ik.hidden=!0,K(`#fbg`).hidden=!0,K(`#hud`).hidden=!1;let e=K(`#gl`);e.style.cssText=``,K(`#world`).insertBefore(e,K(`#chef`)),Z.p=[],Z.s=[],vT(),lO(),pO(),iT()}var sk=(e,t=Y.opt.indexOf(e))=>h[e[0]].t.replace(`#`,it(e,t,Y.l)),ck=(e,t)=>(/^(깨질|#)/.test(h[e[0]].t)?``:`+`)+it(e,t,Y.l)+(h[e[0]].flat?`접시`:`%`),lk=e=>(Math.abs(e-Math.round(e))<.05?Math.round(e):e.toFixed(1))+`%`,uk=e=>`--c:${N[e].c}`,dk=(e=Y.l)=>et(Y,e),fk=()=>{let e=I(Y);return e>7?`최고 등급`:`${N[e+1].n}까지 ${N[e+1].q-dk()}`},pk=e=>{for(Y.gr.length=1,Y.l=1;Y.l<=e;Y.l++)we(Y);Y.l=e},mk=()=>{let e=I(Y),t=F(Y),n=tt(Y);return`<div class="kc t${e}" style="${uk(e)}"><div class="kt"><b>${N[e].n}</b><span>${dk()}</span></div><div class="ky"><b>${ne[n].y}</b>${ne[n].d}</div><img src="${$(`k`+lT())}"><h3>${Y.opt.length?ft(Y.opt)+` `:``}${ui[Y.l].n} +${Y.l}</h3><div class="ks">${t.map((e,t)=>`<span class="${t===n?`b`:``}"><b>${e}</b>${ne[t].n}</span>`).join(``)}</div></div>`},hk=()=>{if(Y.star>=30)return``;let e=Math.min(30,Y.star),t=Ce(Y,e),n=Ce(Y,Math.min(30,e+ir(Y.l,Y.star)));return`<br><em style="font-style:normal;font-weight:700;color:${re[3].c}">떡상 ${t[3]}% ▸ ${n[3]}%</em>`},gk=()=>`<div class="hd">강화가 성공할 때마다 자라는 크기${Y.star?`<span>★ ${Y.star} 덕분에 좋아짐</span>`:``}</div><div class="lo">${re.map((e,t)=>`<span style="--c:${e.c}">${e.n}<b>${Ce(Y)[t]}%</b><i>×${e.x}</i></span>`).join(``)}</div>`,_k=()=>`<div class="hd">종합이 이만큼이면 등급이 바뀐다</div><div class="tl">${N.map((e,t)=>`<span class="${t===I(Y)?`on`:``}" style="--c:${e.c}">${e.n}<b>${e.q}</b><i>×${e.x}</i></span>`).join(``)}</div>`;function vk(){let e=I(Y),t=F(Y);CO(`<h2>칼 카드</h2><div class="scroll">${mk()}<div class="fx">${t.map((e,t)=>`<div><b>${ne[t].n}</b><span>${ne[t].f(e)}</span></div>`).join(``)}</div>${Y.opt.length?`<div class="hd">특기</div>${Y.opt.map((e,t)=>`<div class="fx1"><b style="color:${d[e[1]].c}">${d[e[1]].n}</b><span>${sk(e,t)}</span></div>`).join(``)}`:``}<div class="hd">칼값 ${tT(ar(Y))}<span>${N[e].n}급이라 ×${N[e].x}</span></div>${gk()}${_k()}<p class="nt" style="margin-top:9px">종합 = 능력치 평균 + 특기 점수(노말 ${ie[0]}, 레어 ${ie[1]}, 에픽 ${ie[2]}, 레전드 ${ie[3]}). 아래 숫자는 칼값 배수다. 새 칼은 모두 F에서 시작하고, 깨지면 잃은 단계만큼 종합도 내려간다</p></div>`)}async function yk(){let e=document.createElement(`section`);e.className=`oc`,e.style.cssText=`--c:${ne[tt(Y)].c}`,e.innerHTML=`<p class="hm">새 칼은 <b style="color:${ne[tt(Y)].c}">${ne[tt(Y)].y}</b></p><div class="flip"><div class="bk"><b>칼</b></div>${mk()}</div><q></q><small></small>`,await uT($(`k0`)),K(`#app`).append(e),X.p(`moon`,.6,.8),await J(500);let t=!1;e.onclick=()=>t=!0;for(let n=0;n<23&&!t;n++)e.querySelector(`.flip`).style.transform=`rotate(${(q()-.5)*(2+n*.3)}deg) scale(${1+n*.004})`,n%5==0&&X.p(`hit`,.2+n*.015,.8+n*.03),await J(55);e.querySelector(`.flip`).style.transform=``,e.classList.add(`op`),await J(170),Z.success(2,dT/2,fT*.42,!1),X.p(`good`,.8),e.querySelector(`q`).textContent=`“${ae[tt(Y)]}”`,e.querySelector(`small`).textContent=`눌러서 계속`,await J(350),t=!1,await new Promise(t=>{e.onclick=t}),e.remove()}async function bk(e,t){let n=document.createElement(`section`),r=dk(),i=e=>{let t=0;for(;t<8&&e>=N[t+1].q;)t++;return t},a=i(e.v0);n.className=`rs`,n.innerHTML=`<h3>${e.luck===3?`떡상`:`설마`}</h3><b>${N[a].n}</b><span>${e.v0}</span><q>${rD(oe)}</q>`;let o=n.querySelector(`b`),s=n.querySelector(`span`);n.style.setProperty(`--c`,N[a].c),K(`#app`).append(n),X.low(6e3),X.p(`jack`,.95),Z.success(11,dT/2,fT*.42,1),Z.shake=14,navigator.vibrate?.([30,30,30,30,160]),await J(420);for(let t=e.v0+1;t<=r;t++)s.textContent=t,X.p(`coin`,.22,.8+(t-e.v0)*.04),i(t)!==a&&(a=i(t),o.textContent=N[a].n,n.style.setProperty(`--c`,N[a].c),o.style.animation=`none`,o.offsetWidth,o.style.animation=``,Z.ring(dT/2,fT*.42,260*Z.k,N[a].c,16*Z.k,.6),Z.shake=10,X.p(`hit`,1,.7+a*.08),X.p(`epic`,.5),await J(260)),await J(eA?12:55);if(a>7&&e.t0<8){n.classList.add(`top`),X.p(`sss`,1),n.querySelector(`h3`).textContent=`최고 등급`,n.querySelector(`q`).innerHTML=`칼값 ${tT(t)}<br><big>${tT(ar(Y))}</big>`;for(let e=0;e<4;e++)Z.success([11,9,10,11][e],dT/2,fT*.42,1),X.p(`coins`,.5),Z.shake=12,await J(380);await J(1600)}a<8&&X.p(`up2`,.7),Z.success(9,dT/2,fT*.42,1),await J(eA?500:1300),n.remove()}async function xk(e,t,n){let r=ik.querySelector(`.gain`),i=F(Y),a=i.map((t,n)=>t-e.S0[n]),o=a.indexOf(Math.max(...a)),s=I(Y),c=s>e.t0,l=re[e.luck],u=e.luck>1,f=c||u||e.opt.length||e.evo;r.innerHTML=`<div class="gh"><i style="${uk(s)}">${N[s].n}</i><div><b>${e.luck===3?`떡상!`:e.luck===2?`폭풍 성장!`:c?`등급이 올랐다!`:e.luck?`쑥쑥 자랐다`:`능력치가 올랐다`}</b><span>종합 ${e.v0} ▸ ${dk()} · ${c?`<em style="color:${N[e.t0].c}">${N[e.t0].n}</em> ▸ <em style="color:${N[s].c}">${N[s].n}</em>`:fk()}</span></div><u class="lk${e.luck}" style="--c:${l.c}">${l.n}<b>×${l.x}</b></u></div>${i.map((t,n)=>`<div class="gr ${n===o?`m`:``}" style="--c:${ne[n].c};--d:${n*60}ms"><b>${ne[n].n}</b><u><i style="width:${t}%"></i><s style="width:${e.S0[n]}%"></s></u><em>${t}</em><strong>+${a[n]}</strong><span>${ne[n].f(t)}</span></div>`).join(``)}${e.opt.map(e=>`<div class="gt" style="--c:${d[e[1]].c}"><b>새 특기 · ${d[e[1]].n}</b><span>${sk(e)}</span></div>`).join(``)}<div class="gp"><span>요리 한 그릇 <b>${eT(Sk)} ▸ ${tT(St(Y))}</b></span>${Y.l>=5?`<span>칼값 <b>${eT(n)} ▸ ${tT(ar(Y))}</b></span>`:``}</div><p>눌러서 계속</p>`,r.hidden=!1,X.p(`page`,.5),a.forEach((e,t)=>setTimeout(()=>!r.hidden&&X.p(`coin`,.16+(t===o?.2:0),.9+t*.1),120+t*60)),(u||c)&&(Z.success(c?7:5,dT/2,fT*.3),X.p(`epic`,.6));let p=!1,m=performance.now();await J(260),r.onclick=e=>{e.stopPropagation(),p=!0};let h=f?3e4:4200;for(;!p&&performance.now()-m<h;)await J(30);r.hidden=!0,r.onclick=null}var Sk=0;function Ck(e){let t=ui[Y.l],n=Y.opt.length?Math.max(...Y.opt.map(e=>e[1])):-1;ik.querySelector(`.star`).innerHTML=_A(Y.star),K(`#shB img`).src=$(`i_shard`),K(`#shB b`).textContent=eT(Y.mat.shard||0),K(`#shB`).classList.toggle(`on`,sn(Y).some(([e])=>xn(Y,e))),ik.querySelector(`h2`).innerHTML=`${n>=0?`<small style="color:${d[n].c}">${ft(Y.opt)}</small>`:``}${t.n} <em>+${Y.l}</em>`,wk(),ik.querySelector(`.pw`).innerHTML=`요리력 <b>${eT(ge(Y))}</b> <i>▸ ${eT(ge(Y,Y.l+1))}</i>`,ik.querySelector(`.say`).textContent=e??`“${t.s}”`,ik.querySelector(`.opts`).innerHTML=[0,1,2,3,4].map(e=>{let t=Y.opt[e];return t?`<button data-o="${e}" class="g${t[1]}" style="--c:${d[t[1]].c}">${h[t[0]].b}<b>${ck(t,e)}</b><i>칼값 +${Math.round(at(t,e,Y.l)*100)}%</i></button>`:`<div>특기<b>+${e*4+4}</b></div>`}).join(``);let r=I(Y),i=tt(Y);K(`#ovr`).innerHTML=`<b>${N[r].n}</b><span>${dk()}</span><small>${fk()}</small>`,K(`#ovr`).className=`t`+r,K(`#ovr`).style.cssText=uk(r),ik.querySelector(`.stat`).innerHTML=F(Y).map((e,t)=>`<span class="${t===i?`b`:``}" style="--c:${ne[t].c}">${ne[t].n}<b>${e}</b></span>`).join(``)+`<small>성공하면 ${re.map((e,t)=>`<i style="color:${e.c}">${e.n} ${Ce(Y)[t]}%</i>`).join(``)}</small>`;let a=ik.querySelector(`.odds`),o=ik.querySelector(`.need`),s=K(`#up`),c=K(`#sell`);{let e=on(Y),t=[[`g`,`대성공`,e.big],[`u`,`성공`,e.up],[`k`,`그대로`,e.keep],[`d`,`1단계 내려감`,e.down],[`z`,`깨짐 ▸ +${u(Y.l)}`,e.brk]].filter(e=>e[2]>.05);a.innerHTML=`<u>${t.map(e=>`<s class="${e[0]}" style="width:${e[2]}%"></s>`).join(``)}</u>`+t.map(e=>`<i class="${e[0]}">${e[1]}<b>${lk(e[2])}</b></i>`).join(``)+(e.all<100&&an(Y)>0?`<em class="pt">실패해서 오른 확률<q><s style="width:${an(Y)/400*100}%"></s></q>×${(1+an(Y)/100).toFixed(2)}</em>`:``);let n=Object.entries(v[Y.l]);o.innerHTML=n.length?n.map(([e,t])=>{let n=Y.mat[e]||0;return`<button class="m ${n<t?`no`:``}" data-m="${e}"><img src="${$(`i_`+e)}"><span>${g[e].n}<b>${n} / ${t}</b></span>${n<t&&xn(Y,e)?`<em>바꾸기</em>`:``}</button>`}).join(``):`<p>돈만 있으면 된다</p>`,ik.querySelector(`.tools`).innerHTML=Object.keys(_).filter(e=>!_[e].x).filter(t=>t===`luck`?e.all<100:t===`charm`?e.brk:t===`hold`?e.down:1).filter(()=>Y.l>=4).map(e=>{let t=Y.mat[e]||0,n=e===`charm`||e===`hold`?mn(Y.l):1,r=t>=n&&(e===`more`||Y.use[e]);return`<button class="${r?`on`:``} ${t?``:`zero`}" data-c="${e}"><img src="${$(`i_`+e)}"><span>${n>1?`${e===`charm`?`부적`:g[e].n} ${n}개씩`:g[e].n}<b>${t?(e===`more`?``:r?`사용 `:`끔 `)+t+(e===`more`?`개`:``):`얻기`}</b></span></button>`}).join(``);let r=lj.rv(),i=K(`#rvb`);i.hidden=!r,r&&(i.innerHTML=`<img src="${$(`i_glue`)}"><span>깨진 칼 되살리기 <b>+${Y.l} ▸ +${r.l}</b></span>`),s.className=cn(Y)?``:`off`,s.innerHTML=`<span>강화 <em>${lk(e.all)}</em></span><b>${tT(rn(Y.l,Y.star))}</b>`,ir(Y.l,Y.star)&&(o.innerHTML+=`<p class="sn">팔면 ★ +${ir(Y.l,Y.star)} · 다음 칼부터 강화 성공이 잘 된다</p>`)}c.className=Y.l<5?`off`:Y.l<20&&ir(Y.l,Y.star)?`glow`:``,c.innerHTML=`<span>${ir(Y.l,Y.star)?`팔고 ★ +${ir(Y.l,Y.star)}`:`칼 팔기`}</span><b>${Y.l<5?`+5부터`:tT(ar(Y))}</b>`,Tk(),setTimeout(Tk,320)}var wk=()=>{let e=ik.querySelector(`h2`);if(!e.offsetWidth)return;e.style.fontSize=``;let t=document.createRange();t.selectNodeContents(e);let n=t.getBoundingClientRect().width,r=e.offsetWidth;n>r&&(e.style.fontSize=Math.max(19,Math.floor(parseFloat(getComputedStyle(e).fontSize)*r/n))+`px`)},Tk=()=>{let e=K(`#app`).getBoundingClientRect(),t=ik.querySelector(`.say`),n=(t.offsetHeight?t:ik.querySelector(`.pw`)).getBoundingClientRect(),r=ik.querySelector(`.panel`).getBoundingClientRect(),i=n.bottom-e.top,a=r.top-e.top;!ik.classList.contains(`busy`)&&a>i&&(Q.room=[(i+a)/2/fT,(a-i)/fT])},Ek=(e,t=``,n=`#ffe9b0`)=>ik.querySelector(`.call`).innerHTML=e?`<h3 style="color:${n}">${e}</h3><p>${t}</p>`:``,eA=!1,tA=0,nA=async e=>{let t=performance.now();for(;performance.now()-t<e&&!eA;)await J(16)},rA=()=>{let e=window.T?.force;if(!e)return q;let t=on(Y),n=0;for(let r of[`big`,`up`,`brk`,`down`,`keep`]){if(r===e)break;n+=t[r]}let r=0;return()=>r++?q():(n+.001)/100},iA=(e,t,n=3)=>{let r=ik.querySelector(`.marks`);r.hidden=!e,e&&(r.innerHTML=`<p>${t===3?`세 번 다 맞아야 성공`:`두 번 맞으면 성공`}</p><div>${Array.from({length:Math.max(n,e.length)},(t,n)=>`<i class="${e[n]===void 0?``:e[n]?`o`:`mi`}${n===e.length-1?` nw`:``}"></i>`).join(``)}</div>`)},aA=e=>{let t=ik.querySelector(`.bubble`);t.textContent=e,t.hidden=!e,t.style.animation=`none`,t.offsetWidth,t.style.animation=``,t.style.setProperty(`--r`,(q()-.5)*9+`deg`)},oA=(e,t)=>{let n=ww?oC(Y).ham:0;if(n===1)return X.p(`pyo`,1,.92+t*.1);if(n===2)return X.p(`pan`,1,.94+t*.07),X.p(`hmx`,.2,1.3+t*.1);X.p(e?`hmx`:`hm`+(1+(t+(q()<.5))%4),1,.97+t*.05),e||X.p(`hmx`,.34,1.16+t*.13),n===3&&(X.p(`bell`,.5,1.3+t*.16),X.p(`coins`,.25,1.2))};async function sA(e,t,n){let r=e=>e*e*(3-2*e),i=async(e,t,n,i=r)=>{let a=performance.now();for(;;){let r=Math.min(1,(performance.now()-a)/n);if(Q.swing=e+(t-e)*i(r),r>=1)break;await J(8)}};t&&X.p(`moon`,.35,.7),await i(Q.swing,1,eA?60:t?620:150),t&&!eA&&(Q.shiver=1,await J(220),Q.shiver=0),await i(1,e?0:.06,eA?40:75,e=>e*e*e);let[a,o]=Q.hitAt(),s=Q.kk;e?(Q.jolt=1.1,Q.heat=Math.min(1,Q.heat+.28),Z.shake=7+n*3,Z.sparks(a,o,26+n*10,s),Z.sparks(a,o,14,2),Z.burst(16+n*6,a,o,()=>({vx:-(60+q()*420)*Z.k,vy:-q()*420*Z.k,g:700*Z.k,s:(2+q()*2.5)*Z.k,c:q()<.5?`#ffd98a`:b7[s][1],d:`line`,l:.25+q()*.4})),Z.ring(a,o,(70+n*34)*Z.k,b7[s][1],7*Z.k,.35,.5),Z.add({x:a,y:o,d:`dot`,s:120*Z.k,c:`#ffd9a0`,l:.16}),oA(t,n),X.p(`hit`,.3,.8),navigator.vibrate?.(25)):(Q.jolt=.35,navigator.vibrate?.(8),Z.shake=2,Z.burst(7,a,o,()=>({vx:(q()-.5)*160*Z.k,vy:-q()*60*Z.k,s:(20+q()*30)*Z.k,c:`#8a8f98`,d:`mist`,l:.5})),X.p(`hmd`,.9),navigator.vibrate?.(8)),aA(rk(e?`hit`:`miss`)),i(e?0:.06,.34,130)}var cA=()=>new Promise(e=>{let t=ik.querySelector(`.ask`),n=Y.mat.more;t.innerHTML=`<p>하나 모자랐다</p><div class="two"><button class="btn" data-n="1">그만두기</button><button class="btn r">한 번 더 치기<small>성공 ${Y.job.more}% · 추가 망치 ${n}개</small></button></div>`,t.hidden=!1,X.p(`good`,.4,.8),t.onclick=n=>{n.stopPropagation();let r=n.target.closest(`button`);r&&(t.hidden=!0,e(!r.dataset.n))}}),lA=()=>{sO(`<img src="${$(`k`+lT())}" style="width:70px"><span>칼 도감 등록<br><b style="color:${d[dt(Y.opt)[1]].c}">${ft(Y.opt)} ${A[lT()]}</b></span>`,250),X.p(`page`,.5)};async function uA(){if(nE)return;if(!cn(Y)){X.p(`nope`,.5);let e=sn(Y)[0];return e?xA(e[0]):(ik.querySelector(`.say`).textContent=`“${rk(`poor`)}”`,sO(`돈이 <b>${tT(rn(Y.l,Y.star)-Y.g)}</b> 모자라다`))}nE=!0,eA=!1,tA=performance.now(),ik.classList.add(`busy`),Ek(``),K(`#toast`).innerHTML=``;let e=lT(),t=Y.l,n=ar(Y);Sk=St(Y);let r=on(Y).need,i=ln(Y,rA());iT();let a=dT/2,o=fT*.47,s=[];Q.swing=.8,Q.stroke=1,Q.heat=.25,iA(s,r),X.p(`fire`,.4),await nA(330);let c=async e=>{let t=s.filter(Boolean).length;await sA(e,t===r-1&&s.length>=2,t+e),s.push(e),iA(s,r),await nA(e?210:260)};for(let e of i.hits)await c(e);if(dn(Y)&&Y.mat.more>0&&(await J(200),await cA())){eA=!1;let e=fn(Y,window.T?.force?()=>0:q);iT(),await c(e)}let l=pn(Y,q,window.T?.luck);iT();let u=lT();if(l.evo&&Q.load(u),await nA(180),aA(``),iA(null),Q.stroke=0,l.r===`up`){let r=performance.now(),i=l.evo?520:260;for(X.p(`moon`,.4);!eA;){let n=(performance.now()-r)/i;if(n>=1)break;Q.lift=Math.min(1,n*1.3),Q.shiver=n*n*1.6,Z.gather(a,o,e,.016,1.2+t/10),await J(16)}Q.lift=1,Q.shiver=0,l.evo&&await Q.setKnife(u),Z.success(u,a,o,l.evo||l.big),X.low(l.evo?3200:l.big?2400:1500),X.p(l.evo?`evo`:l.big?`up2`:`up`,.95),l.evo&&(X.p(`boom`,.5),ST(u)),navigator.vibrate?.(l.evo?[30,40,80]:30);let s=l.evo;Ek(l.big?`대성공`:s?ui[Y.l].n:`+${Y.l} 성공`,l.big?`<b style="font-size:24px">+${t} ▸ +${Y.l}</b>`:``,l.big?`#ffd76a`:b7[u][1]);let c=performance.now(),d=l.evo?1600:l.big?1200:700;for(;performance.now()-c<d;){let e=(performance.now()-c)/d;if(Q.spin=(1-(1-e)**3)*Math.PI*2*(l.evo?2:1),Q.heat=1-e,eA&&e>.35)break;await J(16)}Q.spin=0,l.evo&&Ek(``);for(let e of l.opt)await dA(e);l.evo&&await fA(u),Ek(``),(l.luck===3||I(Y)>7&&l.t0<8)&&await bk(l,n),await xk(l,t,n)}else if(l.r===`brk`)Z.shatter(a,o),X.low(5200),X.p(`brk2`,1),X.p(`boom`,.6),setTimeout(()=>X.p(`sad`,.8),700),ik.classList.add(`sad`),Q.K.visible=!1,navigator.vibrate?.([80,40,120]),Ek(`깨졌다`,`<q>${rk(`brk`)}</q>칼 조각 ${l.sh}개를 주웠다`,`#ff7a60`),await J(1700),lj.canAsk()&&await lj.reviveAsk(1)?(await yA(e),l.evo=1):(await Q.setKnife(u),ST(u),Q.K.visible=!0,Z.ring(a,o,200*Z.k,`#ffd76a`,8*Z.k,.7),ik.classList.remove(`sad`),X.p(`good`,.4,.8),Ek(`${ui[Y.l].n} +${Y.l}`,`금으로 이어 붙였다<br><b>요리력 +3%</b> · 성공 확률도 조금 오른다`,`#ffd76a`),await J(1900));else if(l.r===`save`){let e={charm:[`부적이 막았다`,`#ffd76a`],hold:[`버팀쇠가 버텼다`,`#8fd0ff`],safe:[`깨지기 싫어서 버텼다`,`#c8ffb0`]}[l.m];Z.ring(a,o,230*Z.k,e[1],14*Z.k,.7),Z.burst(24,a,o,()=>({vx:(q()-.5)*400*Z.k,vy:-q()*400*Z.k,g:500*Z.k,s:8*Z.k,c:e[1],d:`petal`,vr:4,l:1})),X.low(1600),X.p(`bell`,.8,1.2),X.p(`hm2`,.6,1.2),Ek(e[0],`<q>${rk(`save`)}</q>칼은 그대로다`,e[1]),await J(1400)}else{let t=rk(l.near?`almost`:l.r);Z.fail(a,o),X.low(l.r===`down`?2200:1500),X.p(l.r===`down`?`down`:`fail`,.85),l.r===`down`&&u!==e&&(await Q.setKnife(u),ST(u)),Ek(l.r===`down`?`+${Y.l}로 내려갔다`:`실패`,`<q>${t}</q>`+(l.sh?`칼 조각 ${l.sh}개 · `:``)+`다음 성공 확률 ${lk(on(Y).all)}`,`#c8ccd6`),await J(eA?600:1050)}Q.lift=0,Q.heat=0,Q.spin=0,Ek(``),ik.classList.remove(`busy`),nE=!1,Ck(l.evo?void 0:`“${l.r===`up`&&I(Y)>l.t0?rD(se[I(Y)]):l.r===`up`?rk(l.big?`big`:`up`):T[l.near?`almost`:l.r][nk[l.near?`almost`:l.r]]}”`),iT(),l.r===`up`&&!Y.seen.up&&(Y.seen.up=1,sO(`칼이 강해지면 <b>요리 값</b>도 오른다`)),l.nu&&lA(),cj.on&&l.r===`up`&&(cj.auto(),!cj.named()&&Y.l>=8&&!Y.seen.rk&&(Y.seen.rk=1,sO(`이 칼은 몇 등일까? 위쪽 <b>컵</b>을 누르면 랭킹에 올라간다`,900))),t<6&&Y.l>=6&&l.first&&sO(`여기서부터 칼이 <b>깨질 수 있다</b>. 보호 부적이 막아 준다`,300),t<5&&Y.l>=5&&l.first&&sO(`이제 칼을 <b>팔 수 있다</b>. +10부터 팔면 ★도 받는다`,300),await xO()||function(e,t){let n=ir(t,Y.star),r=ir(Y.l,Y.star);e.r===`up`&&e.first&&r>n&&Y.l>10?sO(`지금 팔면 <b>★ +${r}</b>. 다음 칼은 더 세게 시작한다`,400):e.r===`brk`&&n>r&&(Y.seen.brs||0)<5&&(Y.seen.brs=(Y.seen.brs||0)+1,sO(`깨지기 전에 팔았으면 <b>★ +${n}</b>이었다`,400))}(l,t)}async function dA(e){let t=d[e[1]],n=dT/2,r=fT*.45;e[1]===3?(Z.success(11,n,r,1),X.p(`legend`,.9),X.p(`gong`,.7)):e[1]===2?(Z.success(7,n,r),X.p(`epic`,.8)):(Z.ring(n,r,180*Z.k,t.c,8*Z.k),X.p(`good`,.6)),Ek(`${t.n} 특기`,`<b style="font-size:23px;color:${t.c}">${sk(e)}</b><br>“${h[e[0]].n}”`,t.c),await J([900,1100,1600,2400][e[1]]),Ek(``)}async function fA(e){await sT(`c`+e);let t=document.createElement(`section`);t.style.cssText=`z-index:46;background:linear-gradient(#0c090766,#0c090700 30%,#0c0907 66%),url(${$(`wd`+e)}) 50% 0/cover,#0c0907;text-align:center;animation:fade .3s`,t.innerHTML=`<img src="${$(`p`+e)}" style="position:absolute;left:-16%;width:132%;bottom:15%;-webkit-mask:linear-gradient(#0000,#000 9%,#000 78%,#0000 97%);mask:linear-gradient(#0000,#000 9%,#000 78%,#0000 97%);animation:rise .7s cubic-bezier(.2,.9,.3,1)"><div style="position:absolute;left:0;right:0;bottom:0;padding:70px 20px calc(var(--b) + 34px);background:linear-gradient(#0c090700,#0c0907 45%)"><h2 style="font-size:36px;color:${b7[e][1]}">${a[e]}</h2><p class="hm" style="font-size:17px;margin-top:8px;color:#e8dcc0">“${ui[Y.l].s}”</p></div>`,await uT($(`p`+e)),K(`#app`).append(t),X.p(`gong`,.7,.9),pA=e,await J(600),await new Promise(e=>{t.onclick=e,setTimeout(e,4500)}),pA=-1,t.remove()}var pA=-1,mA=(e,t)=>{let n=[...e?[[`shard`,e]]:[],...Object.entries(t)];return n.length?`<div class="back">${n.map(([e,t])=>`<span><img src="${$(`i_`+e)}" alt="${g[e].n}">${t}</span>`).join(``)}</div>`:``},hA=[`#ffc64a`,`#ff6a3a`,`#b98cff`,`#6fdcff`,`#ff8ad8`,``],gA=[`#ff6aa8`,`#ffd34d`,`#7dff9a`,`#5fd4ff`,`#c79bff`],_A=e=>{if(!e)return``;let t=Math.min(5,Math.ceil(e/5)-1),n=Math.min(5,e-t*5);return`<span class="sr">${Array.from({length:t?5:n},(e,r)=>((e,t)=>`<i style="color:${hA[e]||gA[t]}"${hA[e]?``:` class="rbw"`}>★</i>`)(r<n?t:t-1,r)).join(``)}${t?`<b>${e}</b>`:``}</span>`};function vA(){if(Y.l<5)return X.p(`nope`,.4);let e=ir(Y.l,Y.star),t=ar(Y);CO(`<div class="mid"><h2 style="margin:0">${Y.l>=20?`전설을 넘기다`:`칼을 팔까?`}</h2>${mk()}<div class="big">${tT(t)}</div><p><b style="color:${N[I(Y)].c}">${N[I(Y)].n}급</b>이라 값이 ×${N[I(Y)].x} · 새 칼은 +0, F급에서 시작한다<br>${e?`<b class="q3c">★ ${Y.star} ▸ ${Y.star+e}</b><br>강화 성공 확률 <b class="g">+${20*Math.min(30,Y.star+e)}%</b><br>요리력·칼값 ×${xe(e).toFixed(2)} · +5까지 무조건 성공${hk()}`:`영구 요리력 +${nr(Y.l)}%<br>${Y.l<10&&Y.star<3?`+10`:Y.star<9?`+15`:`+20`}부터 팔면 ★을 준다`}</p><small class="bk_">다음 칼에 쓸 강화 재료도 받는다</small>${mA(lr(Y.l),dr(Y.l))}</div><div class="two"><button class="btn" data-n="1">${Y.l>=10&&Y.l<20?`녹이기<small>돈 대신 재료 두 배</small>`:(Y.l,`그만두기`)}</button><button class="btn r">팔기</button></div>`,e=>{e.querySelector(`[data-n]`).onclick=()=>{wO(),Y.l>=10&&Y.l<20&&function(){let e=pr(Y);CO(`<div class="mid"><h2 style="margin:0">칼을 녹여 바친다</h2><p>돈은 받지 못한다. 칼은 +0으로 돌아가고<br>영구 요리력 +${nr(Y.l)}%</p></div><div class="gifts">${Object.entries(e).map(([e,t])=>`<div><img src="${$(`i_`+e)}">${g[e].n}<b>${t}</b></div>`).join(``)}</div><div class="two" style="margin-top:14px"><button class="btn" data-n="1">그만두기</button><button class="btn r">녹이기</button></div>`,e=>{e.querySelector(`[data-n]`).onclick=()=>wO(),e.querySelector(`.r`).onclick=async()=>{wO(1),nE=!0,ik.classList.add(`busy`),mr(Y),iT(),Q.lift=1;for(let e=0;e<45;e++)Q.heat=e/12,Z.fire(dT/2+(q()-.5)*200*Z.k,fT*.5,2,1.6),e%12==0&&X.p(`fire`,.4,1,1),await J(22);Z.success(5,dT/2,fT*.45,1),X.p(`gong`,.8),X.p(`epic`,.6),Q.lift=Q.heat=0,await Promise.all([Q.setKnife(0),ST(0)]),Ek(`재로 돌아갔다`,`재료와 도구를 받았다`,`#ffb05a`),await J(1500),Ek(``),await yk(),ik.classList.remove(`busy`),nE=!1,Ck(`“뜨거웠다. 하지만 나는 남았다.”`),lO()}})}()},e.querySelector(`.r`).onclick=async()=>{wO(1),nE=!0,ik.classList.add(`busy`);let e=I(Y),t=fr(Y);iT();let n=document.createElement(`div`);n.className=`stamp`,n.style.cssText=uk(e),n.innerHTML=`<b>${N[e].n}</b><span>감정 결과</span>`,K(`#app`).append(n),X.p(`hit`,1,.7),await J(260),setTimeout(()=>n.remove(),t.star?2900:1900),Z.success(t.star?11:e>5?9:7,dT/2,fT*.45,t.star||e>5),X.p(`coins`,.9),X.p(t.star?`legend`:`epic`,.8),Ek(`+`+tT(t.g),(t.star?`<b class="q3c">★ ${Y.star}</b>`:`영구 요리력 +${t.soul}%`)+mA(t.sh,t.mat),`#ffd76a`),await J(t.star?2600:1700),Ek(``),await Promise.all([Q.setKnife(0),ST(0)]),await yk(),ik.classList.remove(`busy`),nE=!1,Ck(`“날이야 또 갈면 된다. 나는 여기 있다.”`),lO(),t.star&&!Y.seen.sold&&(Y.seen.sold=1,iT(),await hO.ask(()=>K(`#up`),`★ ${Y.star}개를 얻었어요. 이제 +5까지는 <u>무조건 성공</u>해요`,`봐라, 나는 멀쩡하다. 다시 두드려라. 이번엔 더 빨리 간다.`,{tap:1}))}})}async function yA(e){Ek(``);let t=dT/2,n=fT*.47;await Q.setKnife(e),Q.K.visible=!1,X.low(2600),X.p(`moon`,.6);for(let e=0;e<40;e++)Z.gather(t,n,9,.016,2),e===26&&(Q.K.visible=!0),Q.lift=e/40,Q.shiver=e/30,await J(16);Q.K.visible=!0,Q.shiver=0,ik.classList.remove(`sad`),ST(e),Z.success(9,t,n,1),Z.shake=10,X.p(`up2`,.9),X.p(`gong`,.5),navigator.vibrate?.([30,40,80]),Ek(`되살아났다`,`+${Y.l} 그대로 돌아왔다`,`#ffd76a`);for(let e=0;e<50;e++)Q.spin=(1-(1-e/49)**3)*Math.PI*2,await J(16);Q.spin=0,await J(700)}var bA={iron:`요리하면 가끔 나온다. 등급이 높은 요리일수록 많이 나오고, 쌓아 두면 덜 나온다<br>칼을 <b>+2부터 +9까지</b> 강화할 때 든다`};function xA(e){let t=y.find(t=>t.m===e),n=Y.mat.shard||0,r=Y.mat.iron||0,i=vn(Y),a=e===`iron`,o=Sn(Y,e,n,5),s=Sn(Y,e,_n(Y),100),c=sn(Y).filter(e=>e[0]!==`iron`),l=Cn(Y),u=a?`<button class="btn ${i?``:`off`}" data-w="sh">${i?`남는 쇳조각을 칼 조각 ${i}개로 바꾸기`:`칼 조각으로 바꾸기`}<small>쇳조각 20개가 칼 조각 1개 · 지금 쇳조각 ${eT(r)}개</small></button>`:`<button class="btn ${n<5?`off`:``}" data-w="c">칼 조각 ${5*o}개로 ${o}개 받기<small>칼 조각 ${eT(n)}개 · 실패하거나 칼을 팔면 모인다</small></button>${!a&&c.length>1&&c.some(t=>t[0]===e)&&n>=l*5?`<button class="btn" data-w="all" style="margin-top:9px;background:#3f6a34">모자란 재료 모두 채우기<small>${c.map(([e,t])=>`${g[e].n} ${t}`).join(` · `)} (칼 조각 ${l*5}개)</small></button>`:``}<button class="btn ${_n(Y)<100?`off`:``}" data-w="i" style="margin-top:9px">쇳조각 ${100*s}개로 ${s}개 받기<small>쇳조각 ${eT(r)}개 · 요리하면 나온다</small></button>`;CO(`<div class="mid"><img src="${$(`i_`+e)}" style="width:110px"><h2 style="margin:0">${g[e].n}</h2><p>${bA[e]||(t.at>Y.top?`칼 +${t.at}부터 찾아오는 손님이 두고 간다`:`<b>${li(t.n)}</b> 만족시키면 두고 간다`)}</p></div>${u}${a&&!sn(Y).some(t=>t[0]===e)?``:lj.matBtns(e)}`,t=>{lj.onMat(t,e,()=>xA(e)),t.querySelectorAll(`[data-w]`).forEach(t=>t.onclick=()=>{let n=t.dataset.w,r=n===`sh`?yn(Y):n===`c`?gn(Y,e,o):n===`all`?wn(Y):bn(Y,e,s);if(!r)return X.p(`nope`,.4);X.p(`good`,.5),iT();let i=n===`sh`?`shard`:e;sO(n===`all`?`<b>모자란 재료를 다 채웠다</b>`:`<img src="${$(`i_`+i)}"><span><b>${g[i].n} ${r}개</b>를 얻었다</span>`),wO(),Ck()})})}function SA(){let e=Y.mat.shard||0,t=vn(Y),n=Y.mat.iron||0,r=(e,t,n,r)=>`<div class="li"><img src="${$(`i_`+e)}" alt=""><span><b>${t}</b>${n}</span>${r}</div>`,i=(t,n,r)=>`<button class="${e<n?`off`:``}" data-z="${t}"><img src="${$(`i_shard`)}" alt="">${n}<small>${r}</small></button>`,a=sn(Y).filter(e=>e[0]!==`iron`),o=Cn(Y);CO(`<h2>칼 조각 <span class="big_">${eT(e)}개</span></h2><p class="nt">강화에 실패하거나, 칼이 깨지거나, 칼을 팔면 모인다</p>${a.length>1?`<button class="btn ${e<o*5?`off`:`fl`}" data-z="all">모자란 재료 모두 채우기<small>칼 조각 ${o*5}개${e<o*5?` · ${o*5-e}개 모자라다`:``}</small></button>`:``}<div class="scroll shl">${a.map(([t,n])=>{let a=Sn(Y,t,e,5);return r(t,`모자란 ${g[t].n}`,`${n}개 더 있어야 강화한다`,i(`m:`+t,5*a,`${a}개 받기`))}).join(``)}${Object.entries(_).filter(([,e])=>!e.x||Y.top>=15).map(([e,t])=>r(e,`${g[e].n} <i>${Y.mat[e]||0}개</i>`,t.t,i(`t:`+e,t.sh,`1개 받기`))).join(``)}${Y.opt.length?`<p class="nt">칼에 붙은 <b>특기</b>를 누르면 칼 조각 3개로 다시 뽑을 수 있다</p>`:``}${n?r(`iron`,`쇳조각 <i>${eT(n)}개</i>`,`20개가 칼 조각 1개가 된다`,`<button class="${t?``:`off`}" data-z="i">${t?`+`+t:`모자람`}<small>모두 바꾸기</small></button>`):``}</div>`,t=>t.onclick=n=>{let r=n.target.closest(`[data-z]`)?.dataset.z;if(!r)return;let[i,a]=r.split(`:`),o=i===`i`?yn(Y):i===`all`?wn(Y):i===`m`?gn(Y,a,Sn(Y,a,e,5)):En(Y,a);if(!o)return X.p(`nope`,.4);X.p(`good`,.5),iT(),Ck();let s=t.querySelector(`.scroll`).scrollTop;SA();let c=K(`#sheet>div`);c.style.animation=K(`#sheet`).style.animation=`none`,c.querySelector(`.scroll`).scrollTop=s;let l=i===`i`?`shard`:a;sO(i===`all`?`<b>모자란 재료를 다 채웠다</b>`:`<img src="${$(`i_`+l)}"><span><b>${g[l].n} ${o}개</b>를 얻었다</span>`)})}function CA(e){let t=_[e],n=Y.mat.shard||0;CO(`<div class="mid"><img src="${$(`i_`+e)}" style="width:110px"><h2 style="margin:0">${g[e].n}</h2><p>${t.t}${e===`charm`||e===`hold`?`<br>칼이 세질수록 한 번에 더 든다 (지금 ${mn(Y.l)}개)`:``}<br><span style="color:#b7a88e;font-size:14px">얻는 곳: ${t.w}</span><br><span style="font-size:14px">지금 ${Y.mat[e]||0}개 있다</span></p></div><button class="btn ${n<t.sh?`off`:`r`}">칼 조각 ${t.sh}개로 바꾸기<small>칼 조각 ${n}개</small></button>${lj.toolBtns(e)}`,t=>{lj.onTool(t,e,()=>CA(e)),t.querySelector(`.btn`).onclick=()=>{En(Y,e)?(X.p(`good`,.5),iT(),CA(e)):X.p(`nope`,.4)}},()=>tE===`forge`&&Ck())}var wA=null;async function TA(e){if(nE||!e&&Y.won>=5)return;let t=e?si(Y):wr(Y),n=e?Math.min(Y.won,5)-1:Y.shop;nE=!0,fO(),lO(),await nj([[t.id,e?`오늘은 봐주지 않는다.`:t.a]]);let r=K(`#duelS`);r.style.setProperty(`--ca`,b7[lT()][2]),r.style.setProperty(`--cb`,[`#7a3a10`,`#5a1418`,`#24508a`,`#4a1a5e`,`#3a0a18`][n]),r.querySelector(`.a img`).src=$(`p`+lT()),r.querySelector(`.b img`).src=$(`r_`+t.id),r.querySelector(`.a b`).textContent=a[lT()],r.querySelector(`.b b`).textContent=t.n,r.hidden=!1,K(`#hud`).hidden=!0,X.music(`duel`),wA=null,EA(.5,0,0);let i=r.querySelector(`.clock`);r.querySelector(`.go`).textContent=`빠르게 두드려라`;for(let e of[`3`,`2`,`1`])i.textContent=e,X.p(`hit`,.7),await J(620);i.textContent=`시작`,X.p(`gong`,1),wA={me:0,rv:0,t:Cr.t,r:t,n:0,by:0},await new Promise(e=>wA.ok=e);let o=wA,s=o.me>o.rv;if(wA=null,i.textContent=s?`승리`:`패배`,r.querySelector(`.go`).textContent=``,X.p(s?`legend`:`down`,1),s&&(Z.success(lT(),dT/2,fT*.47,1),X.p(`gong`,.7)),await J(1700),r.hidden=!0,X.music(`m`+wT(lT())),K(`#hud`).hidden=!1,!s){await nj([[t.id,t.l],[`kn`,`괜찮다. 더 갈고 다시 오자.`]]),nE=!1,lO(),pO();return}if(e){let e=ci(Y);ww&&(oC(Y).y+=10),iT(),sO(`<img src="${$(`i_charm`)}"><span>재대결 승리 <b>${tT(e)}</b><br>보호 부적 1개 · 추가 망치 1개${ww?` · 엽전 10개`:``}</span>`),nE=!1,lO();return}let c=ei(Y);iT(),t.w&&await nj([[t.id,t.w]]),c.end?(await nj(w.end),Y.seen.end=1,iT(),sO(`<b>이야기 끝</b> 하지만 칼은 아직 더 갈 수 있다`,400)):(await tj(),await nj(w[`s`+Y.shop]||[])),sO(`<img src="${$(`i_charm`)}"><span>대결 상금 <b>${tT(c.g)}</b><br>보호 부적 1개 · 추가 망치 1개 · 버팀쇠 1개</span>`,200),nE=!1,lO(),pO()}function EA(e,t,n){let r=K(`#duelS`);r.querySelector(`.tug i`).style.width=e*100+`%`,r.querySelector(`.tug b`).textContent=eT(t),r.querySelector(`.tug em`).textContent=eT(n)}function ej(){if(!wA)return;let e=performance.now();if(e-rE<45)return;rE=e;let t=Tr(Y),n=q()<.12;wA.me+=t*(n?2:1),wA.n++;let r=dT*(.52+q()*.26),i=fT*(.27+q()*.14);Z.chop(lT(),r,i,n?1.5:.85),X.p([`chop1`,`sl1`,`chop2`,`sl2`][wA.n%4],.7,1+q()*.15),n&&(X.p(`hit`,.7),Z.shake=9);let a=K(`#duelS .b img`);a.style.transform=`scaleX(-1) translate(${(q()-.5)*14}px,${(q()-.5)*10}px)`,navigator.vibrate?.(6)}async function tj(){let e=document.createElement(`div`);e.style.cssText=`position:absolute;inset:0;z-index:58;background:#0c0907;opacity:0;transition:opacity .5s;display:grid;place-items:center;text-align:center`,e.innerHTML=`<div><p style="color:#eebd62">가게를 옮겼다</p><h1 style="font-size:40px;margin-top:6px">${S[Y.shop].n}</h1><p style="margin-top:10px;color:#d8c8a8">요리 값 ×${(S[Y.shop].x/S[Y.shop-1].x).toFixed(1)} · 새 요리 12가지</p></div>`,K(`#app`).append(e),await J(30),e.style.opacity=1,X.p(`win`,.7),await Promise.all([J(2100),sT(`s`+Y.shop),TT()]),wE=new ra(Y),oD(),Q.setIng(yt(Y,Y.mn[0]).ing),lO(),sO(Y.shop===1?`자리가 <b>네 개</b>로 늘었다`:`새 가게에서 다시 시작한다`,700),e.style.opacity=0,await J(500),e.remove()}async function nj(e){let t=K(`#story`),n=t.querySelector(`img`),r={me:`나`,kn:Y.l>=20||Y.seen.end?`달빛`:`말하는 칼`};t.hidden=!1;let i=!1;for(let[a,o]of e){a===`r5`&&e===w.end&&(i=!0);let s=i&&a===`r5`&&o!==e[0][1];if(t.className=a?``:`nar`,a){let e=$(a===`me`?`p`+lT():a===`kn`?`k`+lT():s?`g_gm`:`r_`+a);await uT(e),n.className=a===`kn`?`kn`:``,n.src=e}t.querySelector(`b`).textContent=r[a]||(s?`할머니`:S.find(e=>e.rival.id===a)?.rival.n||``);let c=t.querySelector(`p`);c.textContent=``,X.p(`page`,.3);let l=0,u=!1;for(t.onclick=(()=>u=!0),await J(60);l<o.length&&!u;)l++,c.textContent=o.slice(0,l),await J(26);for(c.textContent=o,u=!1;!u;)await J(30)}t.hidden=!0,t.onclick=null}function rj(e=0){CO(mi($,e),e=>{e.querySelector(`[data-t]`).onclick=()=>{wO(),yO(1)},e.querySelectorAll(`[data-h]`).forEach(e=>e.onclick=()=>{rj(+e.dataset.h),K(`#sheet>div`).style.animation=K(`#sheet`).style.animation=`none`})})}function ij(){CO(`<h2>설정</h2><div class="two"><button class="btn" data-a="s">효과음 ${X.on?`켜짐`:`꺼짐`}</button><button class="btn" data-a="m">배경음 ${X.mus?`켜짐`:`꺼짐`}</button></div><button class="btn" data-a="i" style="margin-top:9px">앱으로 받기</button>${cj.on?`<button class="btn" data-a="v" style="margin-top:9px">기록 옮기기</button>`:``}<div class="two" style="margin-top:9px"><button class="btn" data-a="h">게임 설명</button><button class="btn" data-a="o">확률표</button></div><button class="btn" data-a="r" style="margin-top:9px;background:none;box-shadow:none;color:#b7a88e;font-size:14px;height:44px">처음부터 다시 하기</button><p style="font-size:11.5px;color:#8f8069;text-align:center;margin-top:10px">음악 cynicmusic, nene, Umplix, Emma_MA, Joth, Tsorthan Grove, yd, Tozan · Winning the Race (모두 CC0)<br>효과음 Kenney (CC0) · 인물 바탕 MakeHuman (CC0)</p>`,e=>e.onclick=e=>{let t=e.target.dataset.a;if(t===`s`)X.on=!X.on,Y.mute=+!X.on;else if(t===`m`)X.mus=!X.mus,Y.nomus=+!X.mus;else if(t===`i`)return sj.install();else if(t===`v`)return cj.move();else if(t===`o`)return oj.open();else if(t===`h`)return rj();else if(t===`p`)return window.open(`https://slayersnaya.github.io/kalmat/privacy.html`,`_blank`);else if(t===`c`)return lj.privacy()?.();else if(t===`r`)return CO(`<div class="mid"><h2 style="margin:0">정말 처음부터?</h2><p>칼과 가게, 도감이 모두 사라진다${ww?`.<br>엽전과 장터에서 산 것은 남는다`:``}${cj.on&&cj.named()?`.<br>랭킹에서도 지워진다`:``}</p></div><div class="two"><button class="btn" data-n="1">그만두기</button><button class="btn r">처음부터</button></div>`,e=>{e.querySelector(`[data-n]`).onclick=()=>wO(),e.querySelector(`.r`).onclick=async()=>{try{await cj.wipe()}catch{return sO(`인터넷 연결을 확인하세요`)}let e=ww&&pw(Y);e?localStorage.setItem(nT,JSON.stringify(e)):localStorage.removeItem(nT),aj=!0,location.reload()}});else return;X.apply(),iT(),ij(),K(`#sheet>div`).style.animation=K(`#sheet`).style.animation=`none`})}var aj=!1,oj=function({S:e,sheet:t,snd:n}){let r=0,i=e=>{let t=on(e),n=e.l,r=e.star&&n<5?100:c[n][0],i=[[`★ ${Math.min(30,e.star)}개`,Se(e)],[`실패해서 오른 몫`,an(e)],[`깨진 횟수`,Math.min(100,e.br)],[`칼에 붙은 특기`,ot(e,`luck`)],[`행운 숫돌`,e.use.luck&&e.mat.luck>0?20:0]].filter(e=>e[1]>0),a=i.reduce((e,t)=>e+t[1],0),o=Math.max(45,n+3);return`<div class="now"><small>지금 내 칼 +${n}</small><p>기본 <b>${SS(r)}</b>${a&&r<100?` × ${(1+a/100).toFixed(2)} = <b class="g">${SS(t.all)}</b>`:``}</p>${r<100?i.map(e=>`<span>${e[0]} <i>+${Math.round(e[1]*10)/10}%</i></span>`).join(``):``}<div>${[[`성공`,t.all,`g`],[`그대로`,t.keep],[`내려감`,t.down,`d`],[`깨짐`,t.brk,`r`]].map(e=>`<em>${e[0]}${CS(e[1],e[2])}</em>`).join(``)}</div></div>
    ${wS(`단계`,`성공`,`대성공`,`그대로`,`내려감`,`깨짐`)}${Array.from({length:o+1},(t,r)=>{let[i,a,o,s]=e.star&&r<5?[100,0,0,0]:c[r];return`<div class="or_ ${r===n?`me`:``}"><span>+${r} ▸ ${r+1}</span>${CS(i,`g`)}${CS(a)}${CS(100-i-o-s)}${CS(o,`d`)}${CS(s,`r`)}</div>`}).join(``)}
    <p class="nt"><b>★ 하나마다 성공 확률이 20%씩 늘어난다</b>(★30까지). ★은 +10부터 칼을 팔면 받는다. 위 표는 ★이 없을 때의 값이다.<br><b>실패할 때마다</b> 그 단계의 성공 확률이 4%씩 늘어 최대 5배까지 간다. 깨지거나 팔아도 남고, 그 단계를 넘으면 0으로 돌아간다<br>대성공은 성공 안에 들어 있고 두 단계가 오른다. +${o} 위로도 성공은 0.5% 밑으로 내려가지 않는다. 도우미로 성공이 오르면 나머지가 같은 비율로 줄어든다.<br>결과는 <b>강화 단추를 누르는 순간</b> 이 확률로 한 번에 정해진다. 망치 세 번은 그 결과를 보여 주는 연출이다${t.keep>0?`.<br>한 번 모자랐을 때 쓰는 추가 망치는 지금 ${t.more}% 확률로 성공한다`:``}<br>산 도구나 얻은 도구나 똑같이 듣는다. 돈을 냈다고 확률이 바뀌지 않는다</p>`},a=e=>{let t=Math.min(30,e.star);return`<p class="nt">강화가 성공할 때마다 능력치가 자란다. 크게 자랄 확률은 ★이 많을수록 오른다</p>${wS(`★`,...re.map(e=>`<i style="color:${e.c}">${e.n} ×${e.x}</i>`))}${[...new Set([0,3,6,9,12,15,20,25,30,t])].sort((e,t)=>e-t).map(n=>`<div class="or_ c5 ${n===t?`me`:``}"><span>${n}${n===30?`개부터`:`개`}</span>${Ce(e,n).map(e=>CS(e)).join(``)}</div>`).join(``)}<div class="hd">종합이 이만큼이면 등급이 바뀐다</div><div class="tl">${N.map((t,n)=>`<span class="${n===I(e)?`on`:``}" style="--c:${t.c}">${t.n}<b>${t.q}</b><i>×${t.x}</i></span>`).join(``)}</div>`},o=(e,t)=>wS(`자리`,...d.map(e=>`<i style="color:${e.c}">${e.n}</i>`))+p.map((n,r)=>`<div class="or_ c5"><span>+${r*4+4}</span>${P(e,r,t).map(e=>CS(e)).join(``)}</div>`).join(``),s=e=>{let t=Math.min(30,e.star);return h[Object.keys(h)[0]],`<div class="hd">특기 등급<span>지금 ★ ${t}</span></div>${o(e,t)}${t<30?`<div class="hd">★ 30일 때</div>${o(e,30)}`:``}<p class="nt">종류는 아직 안 붙은 것 가운데 <b>똑같은 확률</b>로 하나가 나온다. 다시 뽑을 때도 같은 표를 쓴다</p><div class="hd">붙는 숫자<span>첫 자리 기준</span></div>${wS(`특기`,...d.map(e=>`<i style="color:${e.c}">${e.n}</i>`))}${Object.keys(h).map(e=>`<div class="or_ c5 sm"><span>${h[e].b}</span>${d.map((t,n)=>{let[r,i]=ct(e,n,0);return`<b>${r===i?r:r+`~`+i}</b>`}).join(``)}</div>`).join(``)}<p class="nt">뒤쪽 자리일수록 숫자가 커진다: ${m.map((e,t)=>`+${t*4+4} ×${e}`).join(` · `)}</p>`},l=e=>{let t=wt(e),n=vi(e),r=n.lk||1,i=Math.min(1,t.myth*r),a=Math.min(1-i,t.big*r),o=Math.min(1-i-a,t.good*r),s=[1-i-a-o,o,a,i],c=(e,t,n=``)=>`<div class="fx1"><span>${e}</span><b style="color:${n}">${SS(t)}</b></div>`;return`<div class="hd">요리 등급<span>${r>1?`오늘은 ${n.n} · ${r}배`:`지금 내 가게`}</span></div>${x.map((e,t)=>c(`<b style="color:${e.c}">${e.n}</b> 값 ×${e.x}`,s[t]*100,e.c)).join(``)}<p class="nt">칼의 능력치와 특기, 가게 간판이 좋을수록 오른다. ${j.find(e=>e.id===`aln`).n} 손님에게 내면 한 등급이 오른다</p><div class="hd">그 밖에</div>${c(`한 그릇 더 나온다`,Tt(e))}${c(`괴식이 나온다 (12접시부터)`,O.p*100,O.c)}${c(`깨질 때 스스로 버틴다`,Et(e))}<div class="hd">쇳조각이 나올 확률 (+9까지)</div>${[.22,.5,1,1].map((e,t)=>c(x[t].n+` 요리`,e*100,x[t].c)).join(``)}<div class="hd">재료 손님이 만족하면</div>${c(`재료를 두 개 준다`,25)}${c(`버팀쇠를 덤으로 준다 (+6부터)`,5)}${c(`보호 부적을 덤으로 준다 (+10부터)`,1.5)}`},u={big:[`대성공`,`#ffd76a`],up:[`성공`,`#7fdc8a`],keep:[`그대로`,`#b7a88e`],down:[`내려감`,`#f0a84a`],brk:[`깨짐`,`#ff7a60`]};function f(e,t=1e4){let n=JSON.parse(JSON.stringify(e)),r=on(e),i={big:0,up:0,keep:0,down:0,brk:0},a={...e.mat};for(let t in v[e.l])a[t]=Math.max(a[t]||0,99);n.tl={};for(let e=0;e<t;e++)n.job=null,n.g=1e300,n.hs=[],Object.assign(n.mat,a),i[ln(n).w]++;return Object.keys(u).filter(e=>r[e]>.001||i[e]).map(e=>[...u[e],r[e],i[e]/t*100,i[e]])}let g=[[`강화`,i],[`성장`,a],[`특기`,s],[`요리`,l],[`내 결과`,e=>{let t=Object.values(e.tl||{}).reduce((e,t)=>e.map((e,n)=>e+(t[n]||0)),[0,0,0,0,0,0,0]),n=t[0],r=e.gl||{n:[0,0,0,0],e:[0,0,0,0]},i=r.n.reduce((e,t)=>e+t),a=(e,t,n,r)=>`<div class="vs_"><span>${e}</span><b>${t<100?Math.round(t*10)/10:Math.round(t)}번</b><b style="color:${r}">${n}번</b></div>`;return`<div class="hd">표시된 확률과 실제로 나온 횟수</div>${n?`<div class="vs_ oh"><span>강화 ${n}번</span><b>확률대로면</b><b>실제</b></div>${a(`성공`,t[1],t[2],u.up[1])}${a(`내려감`,t[3],t[4],u.down[1])}${a(`깨짐`,t[5],t[6],u.brk[1])}${i?`<div class="vs_ oh"><span>성장 ${i}번</span><b>확률대로면</b><b>실제</b></div>${re.map((e,t)=>a(e.n,r.e[t],r.n[t],e.c)).join(``)}`:``}<p class="nt">횟수가 적을 때는 차이가 날 수 있고, 많이 할수록 가까워진다. 부적이 막아 준 것도 깨짐으로 센다</p>`:`<p class="nt">이제부터 강화할 때마다 여기에 쌓인다</p>`}
    <button class="btn r simb">지금 확률로 1만 번 돌려 보기<small>내 칼과 돈은 그대로다</small></button><div class="sim"></div>${(e.hs||[]).length?`<div class="hd">최근 강화</div>${e.hs.slice().reverse().map(e=>`<div class="fx1"><span>+${e[0]} ▸ ${e[0]+1} <i class="mu">성공 확률 ${SS(e[1])}</i></span><b style="color:${u[e[2]][1]}">${u[e[2]][0]}</b></div>`).join(``)}`:``}`}]];function _(i=r,a){r=i;let o=e();t(`<h2>확률표</h2><p class="ot">보이는 숫자 그대로 뽑는다</p><div class="tabs ot5">${g.map((e,t)=>`<button data-t="${t}" class="${t===r?`on`:``}">${e[0]}</button>`).join(``)}</div><div class="scroll ol">${g[r][1](o)}</div>`,e=>{e.querySelector(`.tabs`).onclick=e=>{let t=e.target.dataset.t;t!==void 0&&_(+t,1)};let t=e.querySelector(`.simb`);t&&(t.onclick=()=>{let r=f(o);n.p(`coins`,.4),e.querySelector(`.sim`).innerHTML=`<div class="vs_ oh"><span>+${o.l} ▸ ${o.l+1} 1만 번</span><b>표시</b><b>나온 비율</b></div>${r.map(e=>`<div class="vs_"><span>${e[0]}</span><b>${SS(e[2])}</b><b style="color:${e[1]}">${e[3].toFixed(1)}%</b></div>`).join(``)}`,t.scrollIntoView({block:`center`,behavior:`smooth`})})}),a&&(document.querySelector(`#sheet>div`).style.animation=document.querySelector(`#sheet`).style.animation=`none`)}return{open:_,run:f}}({S:()=>Y,sheet:CO,snd:X});K(`#shB`).onclick=()=>{nE||(X.p(`btn`,.4),SA())},K(`#oddB`).onclick=K(`#forge .odds`).onclick=()=>{nE||oj.open(0)};var sj=function({sheet:e,close:t,toast:n}){let r=()=>{localStorage.setItem(nC,1),document.querySelector(`#inst`)?.remove(),n(`설치하고 있다. <b>홈 화면</b>을 확인하세요`)},i=(n,r=``)=>e(`<h2>앱으로 받기</h2><ol class="how">${n.map(e=>`<li>${e}</li>`).join(``)}</ol>${r}<button class="btn r ok">확인</button>`,e=>e.querySelector(`.ok`).onclick=()=>t()),a=eC?`<a class="btn apk" href="app/kalmat.apk" download>설치 파일로 받기<small>안드로이드용 apk</small></a>`:``;return addEventListener(`appinstalled`,r),`serviceWorker`in navigator&&(location.protocol===`https:`||/[?&]sw/.test(location.search))&&addEventListener(`load`,()=>navigator.serviceWorker.register(`./sw.js`).then(()=>navigator.serviceWorker.ready).then(e=>iC&&setTimeout(()=>e.active.postMessage(`fill`),6e3)).catch(()=>{})),iC&&document.body.classList.add(`app`),{install:async function(){if(/KAKAOTALK/i.test(TS))location.href=`kakaotalk://web/openExternal?url=`+encodeURIComponent(location.origin+location.pathname);else{if(tC)return i(ES?[`화면 구석의 메뉴(⋯)를 누르세요`,`<b>Safari로 열기</b>를 고르세요`,`열린 화면에서 <b>앱으로 받기</b>를 다시 누르세요`]:[`화면 구석의 메뉴(⋮)를 누르세요`,`<b>다른 브라우저로 열기</b>를 고르세요`,`열린 화면에서 <b>앱으로 받기</b>를 다시 누르세요`]);if(window.__ip){let e=window.__ip;e.prompt();let t=await e.userChoice;window.__ip=null,t.outcome===`accepted`&&r()}else i(ES?[`Safari의 <b>공유</b> 단추(네모에서 화살표가 올라가는 모양)를 누르세요. 안 보이면 <b>⋯</b> 안에 있어요`,`<b>홈 화면에 추가</b>를 고르세요`,`오른쪽 위 <b>추가</b>를 누르면 끝나요`]:[`브라우저 메뉴(⋮)를 누르세요`,`<b>홈 화면에 추가</b> 또는 <b>앱 설치</b>를 고르세요`,`<b>설치</b>를 누르면 끝나요`],a)}},share:async function(e){if(window.Native)return Native.share(e+`
https://slayersnaya.github.io/kalmat/`);let t=location.hostname.endsWith(`github.io`)?location.origin+location.pathname:rC;if(navigator.share)try{return await navigator.share({title:`칼맛`,text:e,url:t})}catch(e){if(e.name===`AbortError`)return}try{await navigator.clipboard.writeText(e+`
`+t),n(`자랑할 말을 복사했다. 친구에게 붙여 넣으세요`)}catch{n(t)}},fresh:async()=>!1,apk:a}}({sheet:CO,close:wO,toast:sO}),cj=function({S:e,sheet:t,close:n,toast:r,snd:i,load:a,img:o,share:s}){let c=t=>(or(e()),((e,t,n)=>oS||=sS(e,t,n).finally(()=>oS=null))(e(),xS(e()),t)),l=async e=>{let t=u9();if(!(!a9||!t.n||!e&&Date.now()-(t.at||0)<6e4))try{await c(e?{last:1}:{})}catch{}},u=[`불타는`,`배고픈`,`전설의`,`새벽의`,`고독한`,`졸린`,`떠도는`,`성난`,`말없는`,`수상한`],d=[`국자`,`도마`,`칼잡이`,`뒤집개`,`주방장`,`만두`,`냄비`,`숫돌`,`단무지`,`김밥`],f=e=>e[Math.random()*e.length|0];function p(e,r){let a=u9();t(`<h2 class="nmq">${r?`셰프님,<br>뭐라고 불러 드릴까요?`:`셰프님,<br>이제 뭐라고 불러 드릴까요?`}</h2><div class="idr"><input id="nk" maxlength="10" placeholder="10자까지" autocomplete="off" spellcheck="false" value="${mS(a.n||``)}"><button class="btn dc">추천</button></div><p class="er" id="nkE"></p><button class="btn r ok">그렇게 불러 줘</button>${r?`<button class="btn od">전에 왔던 셰프인데요</button>`:``}<p class="fine">이름과 칼은 랭킹에 보인다. 본명은 쓰지 말자.<br>게임 기록은 서버에도 저장된다</p>`,t=>{let o=t.querySelector(`#nk`),s=t.querySelector(`.ok`),l=e=>{let t=hS(`#nkE`);t&&(t.textContent=e)};r&&t.querySelector(`.x`).remove(),o.oninput=()=>l(``),o.onkeydown=e=>{e.stopPropagation(),e.key===`Enter`&&s.click()},t.querySelector(`.dc`).onclick=()=>{o.value=`${f(u)} ${f(d)}`,l(``),i.p(`btn`,.4)},r&&(t.querySelector(`.od`).onclick=()=>C(()=>p(e,r))),s.onclick=async()=>{let e=[...o.value.replace(/\s+/g,` `).trim()].slice(0,10).join(``).slice(0,10).trim();if(!e)return l(`아직 못 들었습니다, 셰프님`);if(gS.test(e.replace(/[\s._-]/g,``)))return l(`그렇게는 못 부르겠습니다, 셰프님`);if(s.disabled=!0,s.classList.add(`off`),e!==a.n&&!await tS(e))return s.disabled=!1,s.classList.remove(`off`),l(`그 이름은 다른 셰프님이 쓰고 계십니다`);if(o.isConnected){if(cS(e),delete u9().at,!r)return y();n(1),c().catch(()=>{}),r()}}},e)}let m=()=>new Promise(e=>a9&&!u9().n?p(null,e):e()),h=e=>`<small><i style="color:${N[e.q].c}">${N[e.q].n}</i> +${e.l}${e.st?` ★${e.st}`:``} ${e.nk?`<u style="color:${e.gc}">${e.nk}</u> `:``}${e.k.n}</small>`,g=e=>`<img src="${o(`k`+e.k.k)}">`,_=`pr`,v=0;async function y(n=_,r){_=n;let a=++v;if(!u9().n)return p();let o=n===`pr`?`kp`:`kw`,s=e=>(n===`pr`?ri:ii)(e[n]);t(`<h2>랭킹</h2><div class="tabs two">${[[`pr`,`가장 비싼 칼`],[`pw`,`요리력`]].map(e=>`<button data-k="${e[0]}" class="${e[0]===n?`on`:``}">${e[1]}</button>`).join(``)}</div><div class="scroll rkl"><p class="ld">불러오는 중</p></div><div class="rkm"></div><div class="two"><button class="btn mv">기록 옮기기</button><button class="btn r sh">친구에게 자랑하기</button></div>`,e=>{e.querySelector(`.tabs`).onclick=e=>{let t=e.target.dataset.k;t&&t!==_&&y(t,1)},e.querySelector(`.mv`).onclick=()=>C(),e.querySelector(`.sh`).onclick=()=>b(n)}),r&&(hS(`#sheet>div`).style.animation=hS(`#sheet`).style.animation=`none`);let l=hS(`#sheet .rkl`),u=hS(`#sheet .rkm`),d=()=>a===v&&l.isConnected;try{let t=null;try{await c()}catch(e){if(e.c===`moved`){d()&&x();return}t=e}let r=(await uS(n)).filter(e=>e[n]>0);if(!d())return;let a=0,f=null,m=r.map((e,t)=>(e[n]!==f&&(a=t+1,f=e[n]),a)),_=(e,t)=>{let n=bS(e[o]);return`<div class="rkr ${e.me?`me`:``} n${t<4?t:0}"><b>${t>1e3?`1000+`:t}</b>${g(n)}<span>${mS(e.n)}${h(n)}</span><em>${s(e)}</em></div>`};l.innerHTML=r.length?(e=>{let t=bS(e[o]);return`<div class="rkh ${e.me?`me`:``}" style="--c:${N[t.q].c}"><i></i>${g(t)}<b>1</b><span>${mS(e.n)}</span>${h(t)}<em>${s(e)}</em></div>`})(r[0])+r.slice(1).map((e,t)=>_(e,m[t+1])).join(``):`<p class="ld">아직 아무도 없다.<br>${n===`pr`?`칼을 +5까지 올리면`:`칼을 한 번만 강화해도`} 첫 번째로 이름을 올린다</p>`;let v=u9(),b={me:1,n:v.n,...v.last||xS(e())},S=r.findIndex(e=>e.me),C=S<0?0:m[S];if(!C&&b[n]>0&&!t&&(C=await dS(n,b[n])),!d())return;let w=(v.seen||={})[n],T=C&&w?w-C:0;C&&(v.seen[n]=C,cS(v.n)),u.innerHTML=C?`<p>내 순위${T>0?` <u>▲ ${T}</u>`:``}<button class="nm">이름 바꾸기</button></p>${_(b,C)}`:`<p>${t?vS(t):n===`pr`?`칼을 +5까지 올리면 순위에 올라간다`:`칼을 강화하면 순위에 올라간다`}</p>`;let E=u.querySelector(`.nm`);E&&(E.onclick=()=>p(()=>y(n))),T>0&&i.p(`good`,.6)}catch(e){d()&&(l.innerHTML=`<p class="ld">${vS(e)}</p>`)}}let b=t=>{let n=xS(e()),i=bS(t===`pr`?n.kp:n.kw),a=n[t];if(!a)return r(t===`pr`?`먼저 칼을 <b>+5</b>까지 올려야 한다`:`먼저 칼을 강화해야 한다`);s(`칼맛에서 ${t===`pr`?`${ri(a)}짜리 칼을 만들었다`:`요리력 ${ii(a)}을 찍었다`}.
${N[i.q].n}급 ${i.nk?i.nk+` `:``}${i.k.n} +${i.l}. 이길 수 있어?`)},x=()=>t(`<div class="mid"><h2 style="margin:0">다른 기기로 옮긴 기록</h2><p>여기서 다시 이어 하면<br>다른 기기에서 한 데까지 가져온다</p></div><button class="btn r ok">여기서 이어하기</button>`,e=>e.querySelector(`.ok`).onclick=()=>S(d9()));async function S(e){try{a(await fS(e))}catch(e){return r(vS(e)),!1}}function C(e){let n=d9();t(`<h2>기록 옮기기</h2>${n?`<p class="fine" style="margin:0 0 6px">내 코드. 새 휴대폰이나 앱에서 이 코드를 넣으면 이어서 한다.<br>다른 사람에게는 알려 주지 말자</p><button class="cde">${n}</button>`:``}<p class="fine" style="margin:16px 0 6px">다른 기기에서 가져오기</p><input id="cin" maxlength="24" placeholder="코드 16자리" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="btn r ok" style="width:100%;margin-top:10px">가져오기</button>`,i=>{let a=i.querySelector(`.cde`);a&&(a.onclick=async()=>{try{window.Native?Native.copy(n):await navigator.clipboard.writeText(n),r(`코드를 복사했다`)}catch{r(n)}});let o=i.querySelector(`#cin`);o.onkeydown=e=>e.stopPropagation(),i.querySelector(`.ok`).onclick=()=>{let i=o.value;if(i.replace(/[^a-z0-9]/gi,``).length!==16)return r(_S.code);if(i.toUpperCase().replace(/[^A-Z0-9]/g,``)===n.replace(/-/g,``))return r(`지금 쓰는 기록이다`);t(`<div class="mid"><h2 style="margin:0">기록을 바꿀까?</h2><p>이 기기의 기록은 지워지고<br>코드의 기록으로 바뀐다</p></div><div class="two"><button class="btn no">그만두기</button><button class="btn r ok">가져오기</button></div>`,t=>{t.querySelector(`.no`).onclick=()=>C(e),t.querySelector(`.ok`).onclick=async t=>{t.target.disabled=!0,t.target.classList.add(`off`),await S(i)===!1&&C(e)}},e)}},e)}return{on:a9,first:m,open:y,auto:l,move:C,wipe:pS,named:()=>!!u9().n}}({S:()=>Y,sheet:CO,close:wO,toast:sO,snd:X,img:$,share:sj.share,load:e=>{aj=!0,localStorage.setItem(nT,JSON.stringify(e)),location.reload()}}),lj=function({S:e,save:t,sheet:n,close:r,toast:i,snd:a,img:o,hud:s,redraw:c,fever:l}){let u=e=>`<i class="yn"><img src="${o(`i_yen`)}">${Sw(e)}</i>`,d=()=>bw(`#sheet>div`).style.animation=bw(`#sheet`).style.animation=`none`,f=()=>!!oC(e()).own.noad,p=(e,n)=>{t(),s(),a.p(`coins`,.7),a.p(`good`,.5),i(`<img src="${o(n)}"><span>${e}</span>`)},m=0;function h({src:t,n:i,t:s=``,y:c,run:l,msg:u,mk:d},f,m=f){let h=oC(e());if(h.y<c)return n(`<div class="mid"><img src="${o(`i_yen`)}" style="width:104px"><h2 style="margin:0">엽전이 ${Sw(c-h.y)}개 모자라다</h2><p>${i}에는 엽전 ${Sw(c)}개가 든다.<br>지금 ${Sw(h.y)}개 있다</p></div><div class="two"><button class="btn" data-n="1">그만두기</button><button class="btn r">엽전 보러 가기</button></div>`,e=>{e.querySelector(`[data-n]`).onclick=()=>r(),e.querySelector(`.r`).onclick=()=>{r(1),D(3,d?E:f)}},f);n(`<div class="mid"><img src="${o(t)}" style="width:104px"><h2 style="margin:0">${i}</h2><p>${s?s+`<br>`:``}엽전 <b>${Sw(c)}개</b>와 바꿀까?<br><span style="color:#b7a88e;font-size:14px">엽전 ${Sw(h.y)} ▸ ${Sw(h.y-c)}</span></p></div><div class="two"><button class="btn" data-n="1">그만두기</button><button class="btn r">바꾸기</button></div>`,e=>{e.querySelector(`[data-n]`).onclick=()=>r(),e.querySelector(`.r`).onclick=()=>{let e=l();if(!e)return a.p(`nope`,.4);r(1),p(u?u(e):`<b>${i}</b><br>받았다`,t),m?.()}},f)}async function _(n){let r=dC[n];if(!bC(e(),n))return;let s=await function(e,t,n){return new Promise(e=>{let r=yw(`<div class="pb"><small>아직 살 수 없다</small><img src="${n}"><h3>${t.n}</h3><b>${hw(t.p)}</b><p>구글 플레이에 나오면 열린다.<br>엽전은 지금도 게임을 하면서 모을 수 있다</p><div class="two"><button class="btn r">알겠다</button></div></div>`,`buy`);r.querySelector(`.two`).style.gridTemplateColumns=`1fr`,r.onclick=t=>{let n=t.target.closest(`button`);(n||t.target===r)&&(r.remove(),e((n&&n.dataset.n,{})))}})}(n,r,o(`i_`+n));if(s.why)return i({off:`스토어에 연결하지 못했다.<br>잠시 뒤에 다시 눌러 보세요`,wait:`입금이 끝나면 <b>저절로</b> 들어온다`}[s.why]);s.ok&&function(n,r,i){let o=dC[n];o&&xC(e(),n,r,i)&&(t(),p(`<b>${o.n}</b><br>${n===`noad`?`이제 광고 없이 바로 받는다`:n===`pass`?`날마다 엽전과 부적이 들어온다`:`고맙다. 잘 쓰겠다`}`,`i_`+n),a.p(`epic`,.5),O())}(n,s.tok)}let v=()=>void 0,y=t=>ww?ow(e(),t):0,b=(e,t,n=``)=>y(e)?`<button class="btn ad" data-ad="${e}">${f()?``:Cw}<span>${f()?``:`광고 보고 `}${t}<small>${n?n+` · `:``}오늘 ${y(e)}번 남음</small></span></button>`:``;async function x(n){if(!y(n))return!1;if(!f()){a.hush=1,a.apply();let e=await new Promise(e=>{let t=5,n=0,r=yw(`<button class="skip">그만 보기</button><div class="ab"><small>광고</small><h3>광고가 나올 자리</h3><p>진짜 광고는 구글 플레이 판에서 나온다</p><u><i></i></u></div><b class="sec">${t}</b>`,`adv`),i=r.querySelector(`.skip`),a=t=>{n||(n=1,clearInterval(o),r.remove(),e(t))},o=setInterval(()=>{t--,r.querySelector(`.sec`).textContent=t>0?t:``,t<=0&&(clearInterval(o),i.textContent=`받고 닫기`,i.classList.add(`ok`))},1e3);i.onclick=()=>a(t<=0),window.__adEnd=()=>{t=0,a(!0)}});if(a.hush=document.hidden,a.apply(),e===`none`&&i(`지금은 볼 광고가 없다.<br>잠시 뒤에 다시 눌러 보세요`),e!==!0)return!1}return n!==`rv`&&sw(e(),n),t(),!0}let S=(e,t,n,r,i=``)=>`<div class="li ${i}"><img src="${o(e)}"><span><b>${t}</b>${n}</span>${r}</div>`,C=e=>`<button data-p="${e}">${((e,t)=>hw(t.p))(e,dC[e])}</button>`,w=[`꾸러미`,`도구`,`망치`,`엽전`],T=[()=>{let t=e(),n=oC(t),r=tw(t),i=[`first`,`b10`,`b15`,`b20`,`b25`,`b30`].filter(e=>!n.own[e]),a=i.find(e=>!bC(t,e)),o=y(`charm`);return S(`i_yen`,`오늘의 선물`,n.pass>0?`엽전 ${10+_C.y} · 보호 부적 ${1+_C.charm}개<br>단골증 ${n.pass}번 남음`:`날마다 엽전 10개 · 보호 부적 1개`,`<button data-g="1" class="${r?``:`off`}">${r?`받기`:`내일`}</button>`)+(t.top>=aw.charm.top?S(`i_charm`,`부적 상자`,f()?`보호 부적 1개`:`광고를 보면 보호 부적 1개`,`<button data-a="charm" class="${o?`ad`:`off`}">${o?(f()?`받기`:Cw+`보기`)+` ${o}`:`내일`}</button>`):``)+(i.length?`<div class="hd">꾸러미<span>하나씩만 판다</span></div>`:``)+i.filter(e=>bC(t,e)).sort((e,t)=>(dC[t].at||99)-(dC[e].at||99)).map(e=>{let t=dC[e];return S(`i_`+e,t.n,`${t.y?`엽전 ${Sw(t.y)} · `:``}${(e=>Object.entries(e).map(([e,t])=>`${g[e].n} ${t}`).join(` · `))(t.g)}<br><em>따로 사면 엽전 ${Sw(gC(t.g)+(t.y||0))}개어치</em>`,C(e),`pk`)}).join(``)+(a?`<p class="nt">+${dC[a].at}을 처음 찍으면 다음 꾸러미가 들어온다</p>`:``)+`<div class="hd">오래 할 사람에게</div>`+S(`i_pass`,`단골증`,`엽전 ${_C.y}과 보호 부적 1을 <b class="in">${_C.days}번</b><br>하루에 한 번. 빠진 날은 그대로 남는다`,C(`pass`))+S(`i_noad`,`광고 간판 떼기`,`광고 없이 바로 받는다. 횟수는 같다<br>한 번 사면 계속`,n.own.noad?`<button class="off">떼었다</button>`:C(`noad`))},()=>{let t=e(),n=wC(t),r=vC.cap-cC(t,`cash`),i={charm:`칼이 깨질 때 막는다`,hold:`단계가 내려갈 때 막는다`,luck:`이번 성공 확률이 20% 늘어난다`,more:`하나 모자랄 때 한 번 더 친다`,glue:`깨진 칼을 깨지기 전으로 돌린다`};return Object.entries(pC).map(([e,n])=>S(`i_`+e,`${g[e].n} <s>${t.mat[e]||0}</s>`,i[e],n.map(([t,n],r)=>`<button data-m="${e}" data-i="${r}" class="yb"><small>${t}개</small>${u(n)}</button>`).join(``),`tw`)).join(``)+S(`i_cash`,`급전`,t.staff?`보조 요리사가 ${vC.h}시간 동안 벌 돈<br><b class="in">${xw(n)}</b>`:`보조 요리사를 두면 열린다`,`<button data-c="1" class="yb ${n&&r>0?``:`off`}"><small>${r>0?`오늘 ${r}번`:`내일`}</small>${u(vC.y)}</button>`)+`<p class="nt">강화 재료는 강화 화면에서 그 재료를 누르면 채울 수 있다</p>`},()=>{let t=e(),n=oC(t);return yC.map((e,r)=>S(`i_ham`+r,e.n,e.t,EC(t,r)?`<button data-w="${r}" class="${n.ham===r?`off`:``}">${n.ham===r?`드는 중`:`들기`}</button>`:`<button data-h="${r}" class="yb">${u(e.y)}</button>`)).join(``)+`<p class="nt">모양과 소리만 바뀐다. 성공 확률은 어느 망치나 같다</p>`},()=>[`y1`,`y2`,`y3`,`y4`,`y5`,`y6`].map(e=>S(`i_`+e,dC[e].n,fC(e)?`<em>${fC(e)}% 더 들어 있다</em>`:``,C(e),`yp`)).join(``)+`<div class="hd">그냥 모으는 길</div><p class="nt" style="text-align:left">날마다 10 · 재대결 승리 10 · 요리 도감 열 장마다 10<br>처음 +5 20, +10 40, +15 60, +20 100. 그 뒤로 다섯 단계마다 100</p>`],E=null;function D(r=m,i=null){m=r,E=i;let s=oC(e()).y;n(`<h2>장터<i class="yn big_"><img src="${o(`i_yen`)}">${Sw(s)}</i></h2><div class="tabs">${w.map((e,t)=>`<button data-t="${t}" class="${t===m?`on`:``}">${e}</button>`).join(``)}</div><div class="scroll mk">${T[m]()}<p class="nt">산 것과 얻은 것은 똑같다. 강화 확률은 누구나 확률표 그대로다</p></div>`,n=>n.onclick=async n=>{let r=n.target.closest(`button`);if(!r||r.classList.contains(`x`))return;let o=r.dataset,s=e(),c=()=>{D(m,i),d()};if(o.t!==void 0)return a.p(`btn`,.4),D(+o.t,i),d();if(r.classList.contains(`off`))return a.p(`nope`,.3);if(o.g){let e=nw(s);return e&&p(`엽전 <b>${e.y}</b>${e.charm?` · 보호 부적 <b>${e.charm}</b>`:``}<br>받았다`,`i_yen`),c()}if(o.a)return await x(`charm`)&&(Tn(s,`charm`),p(`<b>보호 부적 1개</b><br>받았다`,`i_charm`)),c();if(o.p)return _(o.p);if(o.m){let e=+o.i,[t,n]=pC[o.m][e];return h({mk:1,src:`i_`+o.m,n:`${g[o.m].n} ${t}개`,y:n,run:()=>SC(s,o.m,e)},()=>D(1,i))}if(o.c)return h({mk:1,src:`i_cash`,n:`급전`,t:`<b>${xw(wC(s))}</b>를 바로 받는다.`,y:vC.y,run:()=>TC(s),msg:e=>`<b>+${xw(e)}</b><br>급전을 당겨 받았다`},()=>D(1,i));if(o.h)return h({mk:1,src:`i_ham`+o.h,n:yC[o.h].n,t:`모양과 소리만 바뀐다.`,y:yC[o.h].y,run:()=>ew(s,+o.h),msg:()=>`<b>${yC[o.h].n}</b><br>이제 이걸로 두드린다`},()=>D(2,i));if(o.w)return oC(s).ham=+o.w,t(),a.p(`btn`,.5),c()},()=>{c(),i?.()})}let O=()=>{!bw(`#sheet`).hidden&&bw(`#sheet .mk`)&&(D(m,E),d())},k=t=>{let n=mw(e(),t);return{n,y:hC(t)*n}};return{on:ww,link:v,privacy:()=>_w.privacy?vw:null,open:D,pay:_,adBtn:b,watch:x,left:y,matBtns:e=>ww?b(`mat`,`${g[e].n} ${cw(e)}개 받기`)+`<button class="btn yb2" data-y="${e}">${g[e].n} ${k(e).n}개 채우기<small>${u(k(e).y)}</small></button>`:``,onMat:function(t,n,i){let a=e(),o=t.querySelector(`[data-ad]`),s=t.querySelector(`[data-y]`);o&&(o.onclick=async()=>{if(!await x(`mat`))return;let e=cw(n);Tn(a,n,e),p(`<b>${g[n].n} ${e}개</b><br>받았다`,`i_`+n),r(1),c()}),s&&(s.onclick=()=>{let e=k(n);h({src:`i_`+n,n:`${g[n].n} ${e.n}개`,y:e.y,run:()=>CC(a,n,e.n)},i,c)})},toolBtns:e=>ww?(e===`charm`?b(`charm`,`보호 부적 1개 받기`):``)+`<div class="two">${pC[e].map(([e,t],n)=>`<button class="btn yb2" data-i="${n}">${e}개<small>${u(t)}</small></button>`).join(``)}</div>`:``,onTool:function(t,n,r){let i=e(),a=t.querySelector(`[data-ad]`);a&&(a.onclick=async()=>{await x(`charm`)&&(Tn(i,`charm`),p(`<b>보호 부적 1개</b><br>받았다`,`i_charm`),r())});for(let e of t.querySelectorAll(`[data-i]`))e.onclick=()=>{let t=+e.dataset.i,[a,o]=pC[n][t];h({src:`i_`+n,n:`${g[n].n} ${a}개`,y:o,run:()=>SC(i,n,t)},r)}},reviveAsk:i=>new Promise(a=>{let s=e();if(!uw(s))return a(!1);let c=0,l=e=>{c||(c=1,a(e))},d=()=>{i&&!c&&(oC(s).no++,t()),l(!1)},f=()=>{let e=uw(s),i=Math.max(0,e.n-e.have);n(`<div class="mid"><img src="${o(`i_glue`)}" style="width:112px"><h2 style="margin:0">깨진 칼을 되살릴까?</h2><div class="rvl"><s>+${s.l}</s>▸<b>+${e.l}</b></div><p>특기와 능력치까지 깨지기 전 그대로 돌아온다<br><span style="color:#b7a88e;font-size:14px">다음 강화를 하면 되돌릴 수 없다</span></p></div>${e.ad?b(`rv`,`되살리기`):``}<button class="btn r gl">되살리기 아교 ${e.n}개 쓰기<small>${i?`${e.have}개 있다 · 모자란 ${i}개는 ${u(i*hC(`glue`))}`:`${e.have}개 있다`}</small></button><button class="btn pl">그냥 이어 붙이기</button>`,e=>{let n=e.querySelector(`[data-ad]`);n&&(n.onclick=async()=>{await x(`rv`)&&fw(s,1)&&(t(),r(1),l(!0))}),e.querySelector(`.pl`).onclick=()=>r(),e.querySelector(`.gl`).onclick=()=>{i?h({src:`i_glue`,n:`${g.glue.n} ${i}개`,y:i*hC(`glue`),run:()=>CC(s,`glue`,i)},f,f):fw(s)&&(t(),r(1),l(!0))}},d)};f()}),call:async()=>{await x(`call`)&&(l(60),s())},pill:function(){if(!ww)return;let n=e(),r=bw(`#yen`);r.querySelector(`b`).textContent=Sw(oC(n).y),r.querySelector(`i`).hidden=!tw(n);for(let[e,s]of iw(n))t(),a.p(`coins`,.4),i(`<img src="${o(`i_yen`)}"><span>${e}<br><b>엽전 ${s}개</b></span>`,300),r.querySelector(`b`).textContent=Sw(oC(n).y)},canAsk:()=>ww&&dw(e()),rv:()=>ww?uw(e()):null,noad:f}}({S:()=>Y,save:iT,sheet:CO,close:wO,toast:sO,snd:X,img:$,hud:lO,redraw:()=>{tE===`forge`?(Ck(),Q.setHam(oC(Y).ham)):lO()},fever:e=>{wE.fever=Math.max(wE.fever,0)+e,K(`#app`).classList.add(`fev`),X.p(`gong`,.8),X.p(`legend`,.5,1.2),sO(`<img src="${$(`i_call`)}"><span><b>손님 몰이</b><br>${e}초 동안 모든 값 두 배</span>`)}});ww&&(K(`#yen`).hidden=!1,K(`#yen`).onclick=()=>{X.unlock(),X.p(`btn`,.4),fO(),lj.open()},K(`#call`).onclick=()=>{X.unlock(),nE||lj.call()}),K(`#rvb`).onclick=async function(){if(!nE&&lj.rv()){if(!await lj.reviveAsk())return Ck();nE=!0,ik.classList.add(`busy`),await yA(lT()),Q.lift=0,Ek(``),ik.classList.remove(`busy`),nE=!1,Ck(`“어라. 나 방금 깨졌던 것 같은데.”`),lO(),iT()}},cj.on&&(K(`#rkB`).hidden=!1,K(`#rkB`).onclick=()=>{X.unlock(),X.p(`btn`,.4),fO(),cj.open()});var uj=function({app:e,face:t,snd:n,step:r,web:i,save:a}){let o=document.createElement(`div`);o.id=`bye`,o.hidden=!0,e.append(o);let s=Math.floor(Math.random()*hi.length),c=history.state?.kb||0,l=0,u=()=>{if(i&&!l)for(;c<6;)history.pushState({kb:++c},``)},d=()=>{o.hidden=!0,f.on=!1,l=0},f={on:!1,press(){return f.on?(d(),`did`):r()?`did`:(f.on=!0,o.innerHTML=`<div class="bb" role="dialog" aria-modal="true"><img src="${t()}" alt=""><h2>셰프님, 벌써 퇴근이에요?</h2><q>${hi[s++%hi.length]}</q><p>지금까지 한 건 다 저장돼 있어요</p><div class="two"><button class="btn" data-b="0">퇴근하기<small>게임 끄기</small></button><button class="btn r" data-b="1">더 썰기<small>계속하기</small></button></div></div>`,o.hidden=!1,n.p(`page`,.4),o.onclick=e=>{let r=e.target.closest(`[data-b]`);(r||e.target===o)&&(n.p(`btn`,.4),r?.dataset.b===`0`?function(){if(a(),window.Native?.exit)return d(),Native.exit();if(!i)return d();l=1;let e=()=>{history.back(),window.close(),setTimeout(()=>{l&&(o.querySelector(`.bb`).innerHTML=`<img src="${t()}" alt=""><h2>오늘도 고생하셨어요</h2><p>뒤로가기를 <b>한 번 더</b> 누르면 꺼져요</p><button class="btn r" data-b="1">더 썰기<small>계속하기</small></button>`)},500)};c?(l=e,history.go(-c)):e()}():(d(),u()))},`ask`)}};if(i){for(let e of[`pointerup`,`click`,`keydown`])addEventListener(e,u,!0);addEventListener(`popstate`,e=>{let t=e.state?.kb||0,n=t<c;if(c=t,typeof l==`function`){let e=l;return l=1,e()}n&&!l&&f.press()})}return window.__back=f.press,f}({app:K(`#app`),face:()=>$(`k`+lT()),snd:X,save:iT,web:!0,step:()=>document.body.classList.contains(`pre`)||!K(`#title`).hidden&&K(`#sheet`).hidden||hO.on||mO?!1:document.querySelector(`.pay`)?!0:K(`#sheet`).hidden?tE===`forge`&&!nE&&(ok(),!0):(wO(),K(`#sheet`).hidden)});K(`#world`).addEventListener(`pointerdown`,e=>{e.preventDefault(),tk()}),K(`#hud`).addEventListener(`pointerdown`,e=>{e.target.closest(`button,.seat`)||tk()}),K(`#seats`).addEventListener(`pointerdown`,e=>{let t=e.target.closest(`.seat`);t&&(e.preventDefault(),e.stopPropagation(),pD(+t.dataset.i))}),K(`#duelS`).addEventListener(`pointerdown`,e=>{e.preventDefault(),ej()});var dj=(e,t)=>K(e).addEventListener(`click`,()=>{X.unlock(),X.p(`btn`,.4),t()});dj(`#nForge`,ak),dj(`#nShop`,()=>{fO(),TO()}),dj(`#nBook`,ek),dj(`#set`,ij),dj(`#duel`,()=>TA()),K(`#up`).onclick=uA,K(`#sell`).onclick=vA,ik.querySelector(`.x`).onclick=()=>{nE||ok()},ik.addEventListener(`click`,e=>{if(nE){performance.now()-tA>400&&(eA=!0);return}if(e.target.closest(`#ovr,.stat`))return vk();let t=e.target.closest(`[data-o]`),n=e.target.closest(`[data-m]`),r=e.target.closest(`[data-c]`);if(t){let e=+t.dataset.o;{let t=Y.opt[e],n=Y.mat.shard||0;CO(`<div class="mid"><h2 style="margin:0;color:${d[t[1]].c}">${d[t[1]].n} 특기</h2><p><b style="font-size:18px">${sk(t)}</b><br>“${h[t[0]].n}”<br><b>칼값 +${Math.round(at(t,e,Y.l)*100)}%</b><br><span style="color:#b7a88e;font-size:14px">${h[t[0]].flat?``:`칼을 강화할 때마다 이 숫자와 칼값이 함께 오른다`}</span></p></div><button class="btn ${n<3?`off`:`r`}">다시 뽑기<small>칼 조각 3개 (지금 ${n}개)</small></button><p style="text-align:center;font-size:13px;color:#b7a88e;margin-top:10px">${d.map((t,n)=>P(Y,e)[n]?`<b style="color:${t.c}">${t.n}</b> ${P(Y,e)[n]}%`:``).filter(Boolean).join(` · `)}<br>뒤에 붙는 특기일수록 등급도 숫자도 좋다</p>`,n=>n.querySelector(`.btn`).onclick=()=>{let n=sr(Y,e);if(!n)return X.p(`nope`,.4);iT(),d[n[1]],X.p([`good`,`good`,`epic`,`legend`][n[1]],.7),n[1]>1&&Z.success(n[1]>2?11:7,dT/2,fT*.5,n[1]>2);let r=(t,n,r)=>`<button class="pick" data-k="${r}" style="--c:${d[t[1]].c}"><small>${n}</small><b>${d[t[1]].n}</b><span>${h[t[0]].n}<br>${sk(t,e)}<br>칼값 +${Math.round(at(t,e,Y.l)*100)}%</span></button>`;CO(`<h2>어느 쪽을 남길까?</h2><div class="two">${r(t,`지금`,0)}${r(n,`새로 뽑음`,1)}</div>`,t=>t.onclick=t=>{let r=t.target.closest(`.pick`)?.dataset.k;if(r===void 0)return;let i=r===`1`&&cr(Y,e,n);iT(),wO(),Ck(),i&&lA()})})}}else if(n)xA(n.dataset.m);else if(r){let e=r.dataset.c;Y.mat[e]?(Y.use[e]=+!Y.use[e],X.p(`btn`,.4),iT(),Ck()):CA(e)}}),addEventListener(`keydown`,e=>{e.repeat||hO.on||uj.on||e.code===`Space`&&(e.preventDefault(),wA?ej():tE===`cook`&&K(`#sheet`).hidden&&K(`#story`).hidden?tk():tE===`forge`&&K(`#sheet`).hidden?nE?eA=!0:uA():K(`#story`).click())}),addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`dblclick`,e=>e.preventDefault()),document.addEventListener(`gesturestart`,e=>e.preventDefault()),addEventListener(`resize`,_T),document.addEventListener(`visibilitychange`,()=>{if(X.hush=document.hidden,X.apply(),document.hidden)aj||(iT(),xj&&cj.auto(1));else{X.c?.resume?.();let e=(Date.now()-Y.t)/1e3;xj&&e>120&&Y.staff&&(rT=ti(Y,e))>0&&fj(),hj=performance.now()}}),addEventListener(`pagehide`,()=>{aj||iT()});function fj(){let e=rT;rT=0,Y.g+=e,iT(),CO(`<div class="mid"><h2 style="margin:0">자리를 비운 사이</h2><img src="${$(`i_staff`)}" style="width:130px"><p>보조 요리사들이 가게를 지켰다</p><div class="big" style="margin-bottom:16px">+${tT(e)}</div></div>${lj.adBtn(`away`,`두 배로 받기`)}<button class="btn r ok">받기</button>`,t=>{let n=t.querySelector(`.ad`);n&&(n.onclick=async()=>{await lj.watch(`away`)&&(Y.g+=e,iT(),X.p(`coins`,.9),X.p(`good`,.5),n.remove(),t.querySelector(`.big`).textContent=`+${tT(e*2)}`,lO())}),t.querySelector(`.ok`).onclick=()=>{X.p(`coins`,.8),wO(),lO()}})}var pj=0,mj=e=>{let t=K(`#ksay`);t.textContent=e,t.hidden=!1,t.style.animation=`none`,t.offsetWidth,t.style.animation=``,setTimeout(()=>t.hidden=!0,3600)},hj=performance.now(),gj=-1,_j=0,vj=0,yj=0,bj=0,xj=!1,Sj=0;function Cj(e){requestAnimationFrame(Cj);let t=Math.min(.05,(e-hj)/1e3);if(hj=e,document.hidden)return;if(yj++,vj+=t,yj===90&&(90/vj<42&&(Q.dpr||1.75)>1&&(Q.dpr=Math.max(1,(Q.dpr||1.75)-.4),vT()),yj=vj=0),xj&&tE===`cook`&&!nE&&!hO.on&&!uj.on&&K(`#story`).hidden){if((_j+=Ct(Y)*t)>=1){let t=Math.floor(_j);_j-=t,!TE&&e-Sj>420&&(Sj=e,SE(!1)),function(e){eE+=e;let t=0,n;for(;eE>=5;)eE-=5,n=gr(Y),t+=n.g,Y.dy.g+=n.g,CE(n),n.odd&&CD(n,1);if(t){let e=K(`#pack`);e.textContent=`포장 +${eT(t)}`,e.style.animation=`none`,e.offsetWidth,e.style.animation=``}}(t)}fe(Y,t);let n=K(`#sheet`).hidden&&e-eD<14e3;if(wE.shop!==Y.shop&&(wE=new ra(Y),oD()),!TE&&!!Y.big!==yT(lT())&&(Y.big=+!!yT(lT()),Y.bn=0,Y.big)){wE.debut(),oD();let e=wE.urgent();Q.setIng(yt(Y,e>=0&&wE.a[e].f>=0?wE.a[e].f:Y.mn[0]).ing)}{let e=wE.step(t,n);for(let t of e)t.k===`in`?(sD(t.i),t.sp?(X.p(`bell`,.5),uD(t.i,t.sp.o),Y.seen.guest||(Y.seen.guest=1,sO(`<b>재료 손님</b>이 왔다. 만족시키면 강화 재료를 준다`,200))):(t.first&&t.f.at&&(sO(`<img src="${$(`h_`+t.f.id)}"><span>새 손님 <b>${t.f.n}</b><br>${t.f.d}</span>`),X.p(`good`,.4)),t.mute||((t.first||t.f.tag?q()<.55||t.first:q()<.16)&&uD(t.i,rD(t.f.in)),(t.f.id===`own`||t.f.id===`rea`)&&X.p(`gong`,.3,1.3)))):t.k===`swap`?(sD(t.i),iD(t.i).querySelector(`.or`).classList.add(`sw`)):t.k===`help`?(dD(t.i,gi[t.g],`ok`),CE(t.o),fD(t.i,t.o.g),sD(t.i)):t.k===`out`?(dD(t.i,gi[t.g],`no`),uD(t.i,rD(gi[t.g].no)),X.p(`dull`,.3,1.2),sD(t.i)):t.k===`cool`&&K(`#app`).classList.remove(`fev`)}for(let e=0;e<wE.n;e++){let t=wE.a[e];if(!t.g||t.sp)continue;let n=iD(e),r=n.querySelector(`u i`),i=t.p/t.P;r&&(r.style.width=i*100+`%`,n.classList.toggle(`hot`,i<.33))}wE.fever>0&&(K(`#fev`).textContent=`소문 ×2 · ${Math.ceil(wE.fever)}초`),wE.over&&!TE&&K(`#sheet`).hidden&&e>wD&&!K(`.run`)&&bD(),(bj-=t)<0&&(bj=1,lO(),pO(),q()<.2&&iT(),e-eD>14e3&&e-pj>16e3&&K(`#sheet`).hidden&&(pj=e,mj(rk(`idle`))))}wA&&!uj.on&&function(e){wA.t-=e;let t=Cr.t-wA.t;if(wA.rv+=wA.r.p*Cr.rate*e*(.8+.4*q())*(1+.12*Math.sin(t*1.7)),(wA.by-=e)<0&&(wA.by=.28,Z.slash(dT*(.25+q()*.2),fT*(.6+q()*.1),1,170*Z.k,`#a8c8ff`,7*Z.k),K(`#duelS .a img`).style.transform=`translate(${(q()-.5)*8}px,${(q()-.5)*6}px)`),EA(Math.min(.94,Math.max(.06,(wA.me+1e-9+wA.r.p)/(wA.me+wA.rv+2*wA.r.p))),wA.me,wA.rv),K(`#duelS .clock`).textContent=Math.ceil(Math.max(0,wA.t)),wA.t<=0){let e=wA.ok;wA.ok=null,e?.()}}(t);let n=Y.g-cO;if(cO=Math.abs(n)<Math.max(1,Y.g*.002)?Y.g:cO+n*Math.min(1,t*12),K(`#g`).textContent=eT(cO),Q.frame(t*pE),pA>=0)Z.aura(pA,dT*.22,fT*.62,dT*.78,fT*.3,t,1.5);else if(tE===`forge`&&Q.K.visible&&Q.kk!==void 0)Z.aura(Q.kk,...Q.bladeLine(),t,1.15+Math.min(30,Y.star)*.05);else if(wA)Z.aura(lT(),dT*.1,fT*.66,dT*.45,fT*.5,t,1.2);else if(xj&&tE===`cook`){let[e,n]=oE();Z.aura(lT(),e-60*Z.k,n-26*Z.k,e+50*Z.k,n+46*Z.k,t*.7,.8),lT()>1&&Z.aura(lT(),dT*.22,fT*.47,dT*.78,fT*.42,t*.55,1)}Q.hp=e7(Y.l,Y.star),gj!==lT()&&(gj=lT(),Q.tint([`#ffffff`,`#ffffff`,`#fff0d0`,`#eaffff`,`#ffffff`,`#fff3c0`,`#ffffff`,`#ffffff`,`#fff0c0`,`#fff6d0`,`#f0fff0`,`#ffffff`,`#fff6d8`,`#ffe0d8`,`#e8faff`,`#fff3c0`,`#efe0ff`,`#fff4d0`][gj],[`#ffc27a`,`#bcd4f0`,`#ff9a3a`,`#4fd8e8`,`#8fdcff`,`#ff9a1e`,`#9a8cff`,`#b4c4ff`,`#ff8a3a`,`#ffb02e`,`#4af0a8`,`#ffc84a`,`#ffcf6a`,`#ff3a3a`,`#4fc0ff`,`#ffb020`,`#9a4aff`,`#ffb43a`][gj],gj>16?.34:.22)),(xj&&tE===`cook`||tE===`forge`)&&K(`#title`).hidden&&K(`#story`).hidden&&!wA&&function(e,t,n,r,i,a){t>11&&(t=[7,5,4,9,6,11][t-12]);let o=e.k,s=e=>Math.random()<e*n,c=()=>H(0,r),l=t=>{t.vy>0&&(t.l=Math.min(t.l,Math.max(.3,(a-t.y)/t.vy))),e.add(t)};if(t===1&&s(1.6)&&l({x:H(-.1,.8)*r,y:-10,vx:H(20,60)*o,vy:H(40,80)*o,s:H(5,9)*o,c:`#ffc4d8`,d:`petal`,r:H(0,6),vr:H(-2,2),l:H(4,6)}),(t===2||t===5)&&s(t===5?9:5)&&l({x:c(),y:a*H(.5,1),vx:H(-16,16)*o,vy:H(-120,-50)*o,s:H(2,4.5)*o,c:Math.random()<.5?`#ffb040`:`#ff6a1e`,l:H(1.4,2.8)}),t===3&&s(4)){let e=H(4,13)*o;l({x:c(),y:a,vx:H(-8,8)*o,vy:-H(50,110)*o,s:e,c:`#c8ffff`,d:`bub`,l:H(3,5)})}t===4&&s(9)&&l({x:c(),y:-8,vx:H(-22,10)*o,vy:H(40,95)*o,s:H(2,4.5)*o,c:`#e8f8ff`,l:H(3.5,5.5)}),t===6&&(s(26)&&l({x:c(),y:-20,vx:-60*o,vy:H(900,1200)*o,s:1.3*o,c:`#a8a4e8`,d:`line`,l:H(.35,.55)}),s(.16)&&(e.flash(`#b8acff`,.22,.16),e.bolt(c(),-10,c(),a*H(.3,.6),`#c8bcff`,3*o,.22))),t===7&&(s(1.2)&&l({x:c(),y:-10,vx:H(-30,30)*o,vy:H(30,60)*o,s:H(5,9)*o,c:`#f0dcff`,d:`petal`,r:H(0,6),vr:H(-2,2),l:H(4,7)}),s(1.4)&&l({x:c(),y:a*H(.5,1),vx:H(-16,16)*o,vy:H(-22,6)*o,s:H(3,5)*o,c:`#d8ff9a`,l:H(1.6,3)})),t===8&&(s(.28)&&e.meteor(H(.1,.9)*r,a*H(.35,.7),`#ff9a3a`,1),s(2)&&l({x:c(),y:H(0,a*.7),s:H(5,12)*o,c:`#ffffff`,d:`star`,l:H(.5,1.1)})),t===9&&s(4)&&l({x:c(),y:a*H(.4,1),vx:H(-26,26)*o,vy:H(-70,-20)*o,s:H(4,9)*o,c:Math.random()<.4?`#ffe08a`:`#ff8a2a`,d:Math.random()<.5?`petal`:`dot`,r:H(0,6),vr:H(-3,3),l:H(1.6,3)}),t===10&&s(1.8)&&l({x:c(),y:-10,vx:H(-20,50)*o,vy:H(40,80)*o,s:H(6,11)*o,c:Math.random()<.5?`#8ad05a`:`#c8f0a0`,d:`petal`,r:H(0,6),vr:H(-3,3),l:H(4,6)}),t===11&&(s(4)&&l({x:c(),y:H(0,a),vy:H(-26,-6)*o,s:H(5,14)*o,c:`#fff4c8`,d:`star`,vr:H(-1,1),l:H(.8,1.8)}),s(1)&&l({x:c(),y:-10,vx:H(-26,26)*o,vy:H(30,60)*o,s:H(6,10)*o,c:`#ffd76a`,d:`petal`,r:H(0,6),vr:H(-2,2),l:H(4,7)}))}(Z,lT(),t,dT,fT,fT*.6),Z.tick(t*pE);let r=Z.shake;mE+=(hE-mE)*Math.min(1,t*16),K(`#world`).style.transform=(r>.3?`translate(${(q()-.5)*r}px,${(q()-.5)*r}px)`:``)+(mE>.001?` scale(${1+mE})`:``),tE===`cook`&&(fE*=Math.exp(-t*9),K(`#chef`).style.transform=`${Math.abs(fE)>.01?`translateX(${fE*20}px) rotate(${fE*2.2}deg) `:``}scale(1,${1+.004*Math.sin(e/620)})`)}async function wj(){for(let e of[lT()+1,0,lT()+2])e<18&&await uT($(`wd`+e));let e=lT(),t=[e+1,e+2].filter(e=>e<18).map(e=>`c`+e);for(let e=0;e<5;e++)e<=Y.shop+1&&t.push(`s`+e);for(let n=0;n<Math.max(12,e+2)&&n<18;n++)t.push(`c`+n);for(let e=0;e<5;e++)t.push(`s`+e);for(let e of b[Y.shop])await Q.need(e.ing),await J(60);for(let e of t)await sT(e),await J(150)}var Tj=document.createElement(`style`);Tj.textContent=`@keyframes rise{from{transform:translateY(12%) scale(.92);opacity:0}}`,document.head.append(Tj),/^#test/.test(location.hash)&&(window.T={get hall(){return wE},serveSeat:pD,seat:sD,seats:oD,daySheet:bD,thief:vD,regUp:_D,cardSheet:vk,openCard:yk,FK:gi,get s(){return Y},async set(e){Object.assign(Y,e),e.l!==void 0&&pk(Y.l),iT(),await sT(`s`+Y.shop),ST(lT()),wE=new ra(Y),oD(),Q.setIng(yt(Y,Y.mn[0]).ing),cO=Y.g,lO(),tE===`forge`&&(Q.setKnife(lT()),Ck())},async cut(e=1,t=0,n){pE=1,Q.sweep(),await J(420),n&&await Q.setIng(n),TE=!0,ET(0),Q.hero(e,uE),bE(1),K(`#app`).classList.add(`cut`),hE=.055,await J(400);let r;for(let t=0;t<e;t++)r=vE(t,e);await J(95),r&&Z.cutline(...r,dT*1.5,5*Z.k),t&&(Q.heroOpen(),await J(260)),pE=0;let i=Q.H.at.clone().project(Q.cam);return{q:r,at:[(i.x+1)/2*Q.w,(1-i.y)/2*Q.h],OX:hT,OY:gT,BW:pT,BH:mT,W:dT,H:fT,zoom:mE}},tap:tk,duelTap:ej,view:Q,fx:Z,C:t,M:aC,mk:lj,doForge:uA,openForge:ak,closeForge:ok,reveal:fA,popDish:aO,story:nj,duel:TA,react:e=>ED($(e),`이 맛은…!`,D[1],`#ffbe3c`),odd_:e=>CD({odd:O.L.find(t=>t.id===e),g:5e6,fresh:1}),get busy(){return nE},rank:cj,sheet:CO,toast:sO}),requestAnimationFrame(Cj),async function(){_T();let e=K(`#title .kn`);Promise.all([uT(`img/cover2.webp`),uT(`img/coverk.webp`)]).then(()=>{K(`#title>img`).src=`img/cover2.webp`,e.querySelector(`img`).src=`img/coverk.webp`,K(`#title`).classList.add(`in`)}),await sT(`b`),K(`.coin`).src=$(`i_coin`),K(`#yen img`).src=$(`i_yen`),K(`#call img`).src=$(`i_call`);let t=lT(),n=K(`#title .bar i`),r=[TT(t),ST(t),Q.load(t),uT($(`k`+t)),uT($(`i_coin`)),document.fonts?.ready,sT(`s`+Y.shop)],i=0;r.forEach(e=>Promise.resolve(e).then(()=>n.style.width=++i/r.length*100+`%`)),await Promise.all(r),Q.setIng(yt(Y,Y.mn[0]).ing),oD(),Q.size(pT,mT),Q.frame(.016),K(`#title .bar`).hidden=!0,K(`#start`).hidden=!1,!iC&&!localStorage.getItem(nC)&&(K(`#start`).insertAdjacentHTML(`afterend`,`<button id="inst">앱으로 받기</button>`),K(`#inst`).onclick=()=>{X.unlock(),sj.install()}),sj.fresh().then(e=>{e&&(K(`#start`).insertAdjacentHTML(`afterend`,`<button id="inst">새 판이 나왔다. 받기</button>`),K(`#inst`).onclick=()=>open(rC+`app/kalmat.apk`,`_blank`))}),K(`#start`).onclick=async()=>{X.unlock(),X.music(`m`+wT(lT())),X.p(`hmx`,.8),document.body.classList.add(`pre`),await cj.first(),document.body.classList.remove(`pre`),K(`#title`).hidden=!0,K(`#hud`).hidden=!1,cO=Y.g,lO(),Y.seen.start||(await nj(w.start),Y.seen.start=1,iT()),xj=!0,rT>0&&fj(),location.hash!==`#test`&&!Y.seen.tut&&!Y.l&&!Y.tryN&&!Y.sold&&Y.srv<12?yO():pO(),wj(),lj.link()}}();