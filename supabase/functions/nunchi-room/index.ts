
const catalog = {};
// A row holds the card title, the details shown beneath it, and an optional introduction.
function topic(name, rows, groups) {
  const words = rows.trim().split('\n').map(line=>line.split('|'));
  const pairs = new Set();
  for(const group of groups.trim().split(/\s*;\s*/)) {
    const indexes = group.trim().split(/\s+/).map(Number);
    for(const a of indexes) for(const b of indexes) if(a<b) pairs.add(a+','+b);
  }
  catalog[name] = {words, pairs:[...pairs].map(key=>key.split(',').map(n=>Number(n)-1))};
}
topic('축구선수', `
손흥민|대한민국 · 토트넘 / 레버쿠젠
박지성|대한민국 · 맨체스터 유나이티드 / PSV
차범근|대한민국 · 프랑크푸르트 / 레버쿠젠
안정환|대한민국 · 부산 / 페루자
홍명보|대한민국 · 포항 스틸러스
이강인|대한민국 · 파리 생제르맹 / 마요르카
김민재|대한민국 · 바이에른 뮌헨 / 나폴리
황희찬|대한민국 · 울버햄프턴 / 잘츠부르크
조규성|대한민국 · 전북 현대 / 미트윌란
이천수|대한민국 · 울산 현대 / 레알 소시에다드
이영표|대한민국 · 토트넘 / PSV
기성용|대한민국 · FC 서울 / 스완지 시티
이동국|대한민국 · 전북 현대 / 포항
이운재|대한민국 · 수원 삼성
차두리|대한민국 · 셀틱 / FC 서울
리오넬 메시|아르헨티나 · 바르셀로나
크리스티아누 호날두|포르투갈 · 레알 마드리드 / 맨체스터 유나이티드
네이마르|브라질 · 바르셀로나 / 파리 생제르맹
킬리안 음바페|프랑스 · 파리 생제르맹 / 레알 마드리드
엘링 홀란드|노르웨이 · 맨체스터 시티 / 도르트문트
데이비드 베컴|잉글랜드 · 맨체스터 유나이티드 / 레알 마드리드
지네딘 지단|프랑스 · 레알 마드리드 / 유벤투스
호나우지뉴|브라질 · 바르셀로나 / AC 밀란
호나우두|브라질 · 레알 마드리드 / 인터 밀란
카카|브라질 · AC 밀란 / 레알 마드리드
펠레|브라질 · 산투스
디에고 마라도나|아르헨티나 · 나폴리 / 보카 주니어스
티에리 앙리|프랑스 · 아스널 / 바르셀로나
웨인 루니|잉글랜드 · 맨체스터 유나이티드 / 에버턴
디디에 드로그바|코트디부아르 · 첼시 / 마르세유
해리 케인|잉글랜드 · 토트넘 / 바이에른 뮌헨
모하메드 살라|이집트 · 리버풀 / AS 로마
케빈 더브라위너|벨기에 · 맨체스터 시티 / 볼프스부르크
루카 모드리치|크로아티아 · 레알 마드리드 / 토트넘
가레스 베일|웨일스 · 레알 마드리드 / 토트넘
즐라탄 이브라히모비치|스웨덴 · AC 밀란 / 파리 생제르맹
루이스 수아레스|우루과이 · 바르셀로나 / 리버풀
페르난도 토레스|스페인 · 리버풀 / 아틀레티코 마드리드
다비드 비야|스페인 · 발렌시아 / 바르셀로나
사비 에르난데스|스페인 · 바르셀로나
안드레스 이니에스타|스페인 · 바르셀로나
세르히오 부스케츠|스페인 · 바르셀로나
스티븐 제라드|잉글랜드 · 리버풀
프랭크 램파드|잉글랜드 · 첼시
폴 스콜스|잉글랜드 · 맨체스터 유나이티드
파트리스 에브라|프랑스 · 맨체스터 유나이티드 / 유벤투스
카림 벤제마|프랑스 · 레알 마드리드 / 리옹
잔루이지 부폰|이탈리아 · 유벤투스 / 파르마
이케르 카시야스|스페인 · 레알 마드리드 / 포르투
마누엘 노이어|독일 · 바이에른 뮌헨 / 샬케 04
세르히오 라모스|스페인 · 레알 마드리드 / 세비야
데니스 베르캄프|네덜란드 · 아스널 / 아약스
`,`1 2 3 8 11;4 5 10 14 15;1 6 7 8 9;2 11 12 13 15;16 17 18 19 20;21 22 24 25 17;18 23 24 25 26;16 23 26 27 28;28 29 30 31 52;1 31 34 35 11;20 31 32 36 37;33 34 43 44 45;37 38 39 30 47;39 40 41 42 16;2 21 29 45 46;14 48 49 50;49 50 51 7 5;48 51 22 24 17`);
topic('음료(주류포함)',`
물|담백한 음료 · 갈증이 날 때 가장 먼저 찾아요.
탄산수|탄산음료 · 단맛 없이 톡 쏴요.
콜라|탄산음료 · 짙은 갈색에 달고 톡 쏴요.
사이다|탄산음료 · 맑고 달달한 탄산이에요.
환타|탄산음료 · 과일 향과 선명한 색이 특징이에요.
밀키스|탄산음료 · 우유 맛이 나면서 톡 쏴요.
게토레이|스포츠음료 · 운동할 때 마셔요.
핫식스|에너지 음료 · 졸릴 때 찾는 캔 음료예요.
레드불|에너지 음료 · 작은 캔과 황소 로고가 떠올라요.
솔의 눈|캔 음료 · 솔잎 향이 나고 뒷맛이 시원해요.
데자와|밀크티 · 차와 우유를 섞은 맛이에요.
우유|유제품 · 하얗고 고소해요.
요구르트|발효유 · 새콤달콤하고 작은 병이 떠올라요.
오렌지주스|과일 음료 · 주황색이고 새콤달콤해요.
토마토주스|채소 음료 · 붉고 도톰한 질감이에요.
갈아만든 배|과일 음료 · 배의 단맛이 나요.
아메리카노|커피 · 에스프레소에 물을 더해요.
바닐라라떼|커피 · 우유와 바닐라 향이 들어가요.
카라멜마끼아또|커피 · 우유와 달콤한 캐러멜 맛이 어울려요.
믹스커피|커피 · 스틱 한 봉을 뜨거운 물에 타요.
복숭아 아이스티|차 음료 · 차갑고 향긋하며 달아요.
레몬에이드|카페 음료 · 새콤한 레몬이 들어가요.
흑당 버블티|카페 음료 · 검은 펄을 굵은 빨대로 먹어요.
밀크셰이크|카페 음료 · 우유와 아이스크림을 갈아요.
녹차|차 · 푸른 찻잎을 우려 마셔요.
홍차|차 · 붉은빛이 돌고 향이 진해요.
옥수수수염차|차 · 구수하고 은은한 맛이에요.
유자차|차 · 유자청을 풀어 향긋하게 마셔요.
율무차|차 · 고소하고 걸쭉한 곡물 맛이에요.
식혜|전통 음료 · 달고 밥알이 떠 있어요.
수정과|전통 음료 · 계피 향이 나고 곶감을 띄우기도 해요.
미숫가루|곡물 음료 · 볶은 곡물 가루를 타 마셔요.
두유|콩 음료 · 고소한 콩 맛이 나요.
아침햇살|곡물 음료 · 쌀로 만든 고소한 음료예요.
쌍화탕|전통 탕제 · 여러 약재를 달인 진한 향이 나요.
소주|주류 · 작은 잔에 따르는 맑은 술이에요.
맥주|주류 · 차갑게 따를 때 거품이 생겨요.
막걸리|주류 · 쌀로 빚은 탁한 술이에요.
와인|주류 · 포도를 발효해 만들어요.
하이볼|주류 · 위스키 등에 탄산을 섞어요.
위스키|주류 · 곡물로 빚어 증류하고 숙성해요.
꼬냑(브랜디)|주류 · 프랑스 코냐크 지역의 포도 브랜디예요.
사케|주류 · 쌀로 빚는 일본 술이에요.
`,`1 2 7 25 27;2 3 4 5 6;3 7 8 10 17;9 3 7 17 21;11 18 19 20 23;12 13 23 24 33;5 14 15 16 22;21 22 25 26 28;10 25 26 27 35;29 30 32 33 34;28 29 30 31 35;36 38 39 41 43;37 39 40 41 42;3 24 37 40 4`);
topic('동물',`
강아지|사람과 살며 꼬리로 기분을 표현해요.
고양이|발톱을 숨길 수 있고 가볍게 뛰어올라요.
햄스터|볼주머니에 먹이를 담는 작은 설치류예요.
토끼|긴 귀와 힘센 뒷다리가 있어요.
앵무새|굽은 부리가 있고 소리를 잘 흉내 내요.
소|풀을 되새김질하는 큰 가축이에요.
돼지|납작한 코로 땅을 헤집어요.
양|복슬복슬한 털이 자라고 무리를 지어요.
말|발굽이 있고 빠르게 달려요.
닭|볏이 있고 알을 낳는 새예요.
곰|두꺼운 털과 큰 발을 가졌어요.
늑대|무리를 지어 살고 길게 울어요.
여우|뾰족한 주둥이와 풍성한 꼬리가 있어요.
사슴|숲에 살며 가지처럼 뻗은 뿔이 떠올라요.
다람쥐|나무를 타고 도토리를 모아요.
사자|수컷의 갈기와 큰 울음으로 유명해요.
호랑이|주황빛 털에 검은 줄무늬가 있어요.
코끼리|긴 코와 큰 귀가 눈에 띄어요.
기린|긴 목으로 높은 나뭇잎을 먹어요.
얼룩말|검고 흰 줄무늬를 가진 초식동물이에요.
코뿔소|코 위에 뿔이 솟은 커다란 동물이에요.
하마|덩치가 크고 물속에서 많은 시간을 보내요.
고릴라|긴 팔과 넓은 가슴을 가진 유인원이에요.
캥거루|뒷다리로 뛰고 새끼를 주머니에서 키워요.
낙타|등에 혹이 있고 건조한 곳에서 살아요.
원숭이|손을 잘 쓰고 나무를 잘 타요.
판다|흑백 털에 대나무를 즐겨 먹어요.
코알라|나무 위에서 유칼립투스 잎을 먹어요.
나무늘보|가지에 매달려 아주 천천히 움직여요.
고슴도치|등에 가시가 있고 몸을 둥글게 말아요.
펭귄|날개로 날기보다 물속을 헤엄쳐요.
타조|날지 못하지만 긴 다리로 빨리 달려요.
부엉이|큰 눈이 있고 주로 밤에 활동해요.
공작새|수컷이 화려한 깃을 부채처럼 펼쳐요.
독수리|넓은 날개로 활공하는 큰 새예요.
카피바라|물가에서 지내고 헤엄을 잘 치는 큰 설치류예요.
비버|큰 앞니로 나무를 갉아 댐을 만들어요.
악어|단단한 비늘과 길고 강한 턱이 있어요.
거북이|등딱지가 있고 알을 낳아요.
개구리|뒷다리로 뛰고 물가에 살아요.
고래|수면 위로 올라와 숨 쉬는 바다 포유류예요.
돌고래|물 밖으로 뛰어오르고 무리 지어 다녀요.
상어|지느러미와 날카로운 이빨이 떠올라요.
물개|지느러미 모양의 발로 헤엄쳐요.
문어|팔이 여덟 개이고 빨판이 있어요.
뱀|다리 없이 몸을 굽혀 이동해요.
카멜레온|긴 혀와 색이 변하는 피부가 특징이에요.
박쥐|날개가 있고 거꾸로 매달려 쉬어요.
거미|다리가 여덟 개이고 줄을 만들어요.
달팽이|등에 껍데기를 지고 천천히 기어요.
`,`1 2 3 4 30;3 4 15 30 37;6 7 8 9 10;1 11 12 13 17;6 9 14 19 20;16 17 11 12 13;18 19 20 21 22 25;4 24 32 40 9;23 26 27 28 29;5 10 31 32 34;5 33 34 35 48;22 36 37 38 40;31 41 42 43 44;38 39 40 46 47;39 45 47 49 50;15 26 28 29 48`);
topic('영화',`
극한직업|대한민국 · 2019년 · 코미디|형사들이 잠복근무를 위해 치킨집을 열어요.
기생충|대한민국 · 2019년 · 드라마|두 가족의 삶이 언덕 위 저택에서 얽혀요.
부산행|대한민국 · 첫 편 2016년 · 스릴러|감염이 퍼진 열차에서 살아남아야 해요.
범죄도시|대한민국 · 첫 편 2017년 · 범죄|주먹이 강한 형사가 범죄 조직을 추적해요.
명량·한산·노량|대한민국 · 첫 편 2014년 · 사극|이순신 장군의 해전을 그린 세 편의 영화예요.
해운대|대한민국 · 2009년 · 재난|부산 해변으로 거대한 쓰나미가 다가와요.
괴물|대한민국 · 2006년 · 재난|한강에 나타난 생명체가 한 가족의 삶을 뒤흔들어요.
도둑들|대한민국 · 2012년 · 범죄|도둑들이 보석을 훔치기 위해 팀을 꾸려요.
베테랑|대한민국 · 첫 편 2015년 · 범죄|끈질긴 형사가 사건의 진실을 좇아요.
신과함께|대한민국 · 첫 편 2017년 · 판타지|저승에서 망자가 차례로 재판을 받아요.
7번방의 선물|대한민국 · 2013년 · 드라마|교도소에 있는 아버지와 어린 딸이 만나요.
국가대표|대한민국 · 첫 편 2009년 · 스포츠|스키점프 대표팀이 도전에 나서요.
과속스캔들|대한민국 · 2008년 · 코미디|라디오 DJ 앞에 딸과 손자가 나타나요.
써니|대한민국 · 2011년 · 드라마|학창 시절 친구들이 어른이 되어 다시 만나요.
엽기적인 그녀|대한민국 · 첫 편 2001년 · 로맨틱 코미디|견우가 지하철에서 뜻밖의 인연을 만나요.
광해, 왕이 된 남자|대한민국 · 2012년 · 사극|왕과 닮은 남자가 대신 왕좌에 앉아요.
왕의 남자|대한민국 · 2005년 · 사극|광대들이 궁에 들어가 왕 앞에서 공연해요.
태극기 휘날리며|대한민국 · 2004년 · 전쟁|전쟁에 휘말린 두 형제의 이야기예요.
국제시장|대한민국 · 2014년 · 드라마|한 가족의 삶에 한국 현대사가 담겨 있어요.
택시운전사|대한민국 · 2017년 · 드라마|택시 기사가 외국 기자를 태우고 광주로 가요.
서울의 봄|대한민국 · 2023년 · 시대극|군사 반란을 둘러싼 긴박한 밤을 그려요.
타짜|대한민국 · 첫 편 2006년 · 범죄|승부사들이 도박판에서 속임수와 실력을 겨뤄요.
아저씨|대한민국 · 2010년 · 액션|은둔하던 남자가 한 아이를 구하러 나서요.
살인의 추억|대한민국 · 2003년 · 범죄|형사들이 연쇄 사건의 범인을 쫓아요.
올드보이|대한민국 · 2003년 · 스릴러|오랜 감금 끝에 풀려난 남자가 이유를 찾아요.
타이타닉|미국 · 1997년 · 로맨스|거대한 여객선에서 두 사람이 사랑에 빠져요.
아바타|미국·영국 · 첫 편 2009년 · SF|판도라에서 인간과 나비족이 만나요.
해리포터|영국·미국 · 첫 편 2001년 · 판타지|마법학교에 입학한 소년과 친구들의 이야기예요.
어벤져스|미국 · 첫 편 2012년 · 히어로|여러 슈퍼히어로가 한 팀으로 싸워요.
겨울왕국|미국 · 첫 편 2013년 · 애니메이션|얼음 마법을 가진 언니와 동생의 이야기예요.
나 홀로 집에|미국 · 첫 편 1990년 · 코미디|집에 홀로 남은 아이가 도둑들에게 맞서요.
쥬라기 공원|미국 · 첫 편 1993년 · 모험|되살아난 공룡들이 있는 섬에서 사건이 벌어져요.
미션 임파서블|미국 · 첫 편 1996년 · 첩보|비밀 요원이 팀과 불가능한 임무에 도전해요.
아이언맨|미국 · 첫 편 2008년 · 히어로|발명가가 첨단 슈트를 입고 싸워요.
인터스텔라|미국·영국 · 2014년 · SF|인류가 살 곳을 찾기 위해 우주로 떠나요.
인셉션|미국·영국 · 2010년 · SF|다른 사람의 꿈속으로 들어가 임무를 수행해요.
매트릭스|미국·호주 · 첫 편 1999년 · SF|해커가 자신이 살던 세계의 비밀을 알게 돼요.
트랜스포머|미국 · 실사 첫 편 2007년 · SF|자동차로 변신하는 로봇들이 싸워요.
터미네이터|미국·영국 · 첫 편 1984년 · SF|미래에서 온 기계가 사람을 추적해요.
쿵푸팬더|미국 · 첫 편 2008년 · 애니메이션|먹보 판다가 무술을 배워요.
슈렉|미국 · 첫 편 2001년 · 애니메이션|늪에 사는 초록색 오거가 모험을 떠나요.
라이온 킹|미국 · 첫 편 1994년 · 애니메이션|어린 사자가 성장해 고향으로 돌아가요.
토이 스토리|미국 · 첫 편 1995년 · 애니메이션|사람이 보지 않을 때 장난감들이 움직여요.
센과 치히로의 행방불명|일본 · 2001년 · 애니메이션|소녀가 신들의 온천장에서 일하게 돼요.
이웃집 토토로|일본 · 1988년 · 애니메이션|시골로 이사한 자매가 숲속 친구를 만나요.
반지의 제왕|뉴질랜드·미국 · 첫 편 2001년 · 판타지|원정대가 반지를 없애기 위해 여행을 떠나요.
캐리비안의 해적|미국 · 첫 편 2003년 · 모험|괴짜 선장이 바다에서 모험을 벌여요.
스파이더맨|미국 · 실사 대표작 첫 편 2002년 · 히어로|거미의 힘을 얻은 청년이 도시를 지켜요.
트루먼 쇼|미국 · 1998년 · 드라마|평범한 남자의 일상이 방송되고 있어요.
악마는 프라다를 입는다|미국 · 첫 편 2006년 · 코미디|신입 비서가 패션 잡지 편집장과 일해요.
`,`1 4 8 9 24;2 11 13 19 49;3 6 7 26 32;5 16 17 18 21;10 28 41 44 46;12 14 19 20 21;13 14 15 31 50;8 22 23 24 25;27 29 34 37 38 39 48;33 36 37 39 8;27 32 35 36 46;30 40 41 42 43 44 45;5 26 32 46 47`);
topic('한국음식',`
비빔밥|밥에 여러 나물과 고추장을 넣고 비벼요.
김치볶음밥|김치와 밥을 함께 볶아요.
콩나물밥|콩나물을 얹어 지은 밥에 양념장을 넣어요.
전복죽|잘게 썬 전복과 쌀을 부드럽게 끓여요.
누룽지|솥 바닥에 눌어붙은 고소한 밥이에요.
미역국|미역을 넣어 끓이고 생일에 찾는 국이에요.
떡국|얇게 썬 흰떡을 넣고 끓여 설에 먹어요.
삼계탕|닭 안에 찹쌀과 인삼을 넣고 푹 끓여요.
갈비탕|갈비를 푹 고아 맑은 국물을 내요.
감자탕|돼지 등뼈와 우거지를 푹 끓여요.
김치찌개|익은 김치로 칼칼하게 끓여요.
된장찌개|된장과 채소를 넣고 구수하게 끓여요.
순두부찌개|부드러운 순두부를 떠먹는 찌개예요.
부대찌개|햄과 소시지를 넣어 얼큰하게 끓여요.
곱창전골|곱창과 채소를 냄비에서 함께 끓여요.
물냉면|차가운 육수에 면을 말아요.
비빔국수|국수에 새콤달콤한 양념을 비벼요.
잔치국수|따뜻한 국물에 가느다란 면을 말아요.
칼국수|칼로 썬 넓적한 면을 국물에 끓여요.
잡채|당면을 여러 채소와 함께 볶아요.
삼겹살|지방과 살코기 층이 있는 돼지고기를 구워요.
불고기|얇게 썬 고기를 달짝지근하게 양념해요.
제육볶음|돼지고기를 매콤하게 양념해 볶아요.
보쌈|삶은 돼지고기를 채소에 싸 먹어요.
족발|돼지 다리를 푹 삶아 썰어 먹어요.
닭갈비|닭과 양배추를 매콤한 양념에 볶아요.
찜닭|닭과 감자, 당면을 간장 양념에 익혀요.
닭볶음탕|닭과 감자를 매콤한 국물에 끓여요.
갈비찜|갈비를 양념에 부드럽게 쪄요.
떡갈비|고기를 다져 도톰하게 빚어 구워요.
간장게장|게를 간장에 담가 숙성해요.
산낙지|낙지를 잘게 썰어 참기름과 먹기도 해요.
고등어구이|고등어를 노릇하게 구워요.
갈치조림|갈치와 무를 매콤한 양념에 조려요.
해물파전|파와 해물을 넣은 반죽을 지져요.
떡볶이|쫀득한 떡을 양념에 익혀요.
김밥|김으로 밥과 속재료를 말아 썰어요.
순대|당면 등을 채워 쪄낸 뒤 둥글게 썰어요.
어묵꼬치|꼬치에 꽂은 어묵을 뜨거운 국물에 담가요.
쫄면|질긴 면발에 채소와 양념을 비벼요.
배추김치|배추에 양념을 버무려 익혀요.
깍두기|무를 네모나게 썰어 양념한 김치예요.
계란찜|계란을 부드럽고 촉촉하게 익혀요.
계란말이|얇은 계란을 말아 먹기 좋게 썰어요.
장조림|고기나 달걀을 간장에 조려요.
송편|쌀 반죽에 소를 넣고 반달 모양으로 빚어요.
인절미|쫀득한 찹쌀떡에 고물을 묻혀요.
약과|반죽을 기름에 익혀 달콤한 조청 등을 입혀요.
호떡|달콤한 소가 든 반죽을 납작하게 구워요.
붕어빵|물고기 모양 틀에 반죽과 소를 넣어 구워요.
`,`1 2 3 4 5;6 7 8 9 10;11 12 13 14 15;16 17 18 19 40;1 17 20 27 40;21 22 23 24 25;26 27 28 29 30;31 32 33 34 35;36 37 38 39 40;41 42 43 44 45;46 47 48 49 50;7 36 46 47 5;22 29 30 45 27;37 44;2 26;6 7`);
topic('직업',`
의사|병원에서 환자를 진찰하고 치료해요.
간호사|환자의 상태를 살피고 치료 과정을 도와요.
약사|약국 등에서 약을 조제하고 복용법을 설명해요.
치과의사|치아와 잇몸을 진찰하고 치료해요.
수의사|동물의 건강을 살피고 치료해요.
경찰관|사건을 수사하고 시민의 안전을 지켜요.
소방관|화재를 진압하고 위급한 사람을 구조해요.
군인|부대에서 훈련하며 국방을 맡아요.
판사|법정에서 증거와 주장을 검토하고 판결해요.
변호사|법률 문제를 상담하고 의뢰인을 대리해요.
초중고 교사|학교에서 학생들에게 과목을 가르쳐요.
유치원 교사|유치원에서 어린이의 배움과 생활을 도와요.
교수|대학에서 연구하고 학생들을 가르쳐요.
축구선수|경기장에서 팀 동료와 공을 차요.
헬스 트레이너|체육관에서 운동 자세와 훈련을 지도해요.
요리사|주방에서 재료를 다듬고 음식을 만들어요.
제빵사|반죽을 발효하고 오븐에서 빵을 구워요.
바리스타|카페에서 원두를 갈고 커피를 내려요.
정육사|고기를 부위별로 손질해요.
배달기사|주문받은 음식이나 물건을 목적지로 가져가요.
버스기사|정해진 노선을 따라 승객을 실어 날라요.
택시기사|승객이 원하는 목적지까지 운전해요.
기차 기관사|열차 운전실에서 신호를 보며 운전해요.
파일럿|조종석에서 항공기를 운항해요.
여객기 승무원|기내에서 승객을 안내하고 안전을 살펴요.
배우|무대나 카메라 앞에서 역할을 연기해요.
가수|무대와 녹음실에서 노래해요.
코미디언|공연과 방송에서 사람들을 웃겨요.
아나운서|방송에서 뉴스나 프로그램을 진행해요.
마술사|눈앞에서 신기한 기술을 보여줘요.
웹툰 작가|그림과 대사로 연재 만화를 만들어요.
소설가|글로 인물과 사건을 만들어 이야기를 써요.
사진작가|카메라로 인물이나 풍경을 기록해요.
기자|현장을 취재하고 기사를 작성해요.
유튜버|동영상을 만들고 채널에 올려요.
프로그래머|코드를 작성해 프로그램을 만들어요.
건축가|건물을 설계하고 공간을 계획해요.
목수|나무를 자르고 다듬어 구조물이나 가구를 만들어요.
자동차 정비사|자동차의 고장을 찾아 수리해요.
전기기사|전기 설비를 설치하거나 점검해요.
미용사|머리카락을 자르고 스타일을 다듬어요.
택배기사|여러 집을 돌며 소포를 전달해요.
우체부|편지와 우편물을 배달해요.
도서관 사서|자료를 정리하고 이용자의 책 찾기를 도와요.
경비원|건물 출입과 주변 안전을 살펴요.
농부|밭이나 논에서 작물을 길러요.
어부|바다나 강에서 물고기를 잡아요.
사육사|동물원 등에서 동물을 먹이고 돌봐요.
해녀|바닷속에 잠수해 해산물을 채취해요.
고고학자|유적을 발굴하고 옛사람의 흔적을 연구해요.
`,`1 2 3 4 5;6 7 8 9 10;11 12 13 14 15;16 17 18 19 20;21 22 23 24 25;26 27 28 29 30;31 32 33 34 35;36 37 38 39 40;20 21 22 42 43;13 31 32 44 50;6 7 8 25 45;46 47 48 49 50;17 19 38 39 41;5 48;18 3`);



const MODES = ['일반 라이어','바보 라이어','나는 누구?'];
const topics = Object.keys(catalog);
function check(ok,message){if(!ok)throw Error(message)}
function sample(items){return items[Math.floor(Math.random()*items.length)]}
function shuffle(items){const out=items.slice();for(let i=out.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}
function newId(){return Array.from(crypto.getRandomValues(new Uint32Array(3)),x=>x.toString(36)).join('')}
function newCode(){return sample('ABCDEFGHIJKLMNOPQRSTUVWXYZ')+String(Math.floor(Math.random()*1000)).padStart(3,'0')}
function nickname(value){const n=String(value||'').trim();check(n.length>=1&&Array.from(n).length<=12,'닉네임은 1~12자로 입력해 주세요.');return n}
function room(code,invite,name){const id=newId();return {code,invite,host:id,players:[{id,name:nickname(name),score:0}],mode:MODES[0],topic:'랜덤',number:0,history:{},r:null,version:0}}

function assignColorSlots(s){
 const guests=s.players.filter(p=>p.id!==s.host);
 const used=new Set(guests.map(p=>p.colorSlot).filter(Number.isInteger));
 let next=0;
 for(const p of guests){
  if(Number.isInteger(p.colorSlot))continue;
  while(used.has(next))next++;
  p.colorSlot=next;used.add(next++);
 }
}
function join(s,name){name=nickname(name);check(s.players.length<24,'방 정원은 24명이에요.');check(!s.players.some(p=>p.name===name),'이미 사용 중인 닉네임이에요.');const p={id:newId(),name,score:0};s.players.push(p);assignColorSlots(s);s.version++;return p.id}
function deal(s,topic,mode,count){
 const {words,pairs}=catalog[topic], h=s.history[topic]||={used:{},duos:{}};
 const age=i=>h.used[i]||0, stamp=s.number;
 const order=shuffle(words.map((_,i)=>i)).sort((a,b)=>age(a)-age(b));
 let cards=order.slice(0,mode===MODES[2]?count:1);
 if(mode===MODES[1]){
  const rank=p=>{const [a,b]=p;return [Number(Boolean(h.duos[p])),h.duos[p]||0,Number(!!age(a))+Number(!!age(b)),Math.max(age(a),age(b)),Math.min(age(a),age(b))]};
  const compare=(p,q)=>{const x=rank(p),y=rank(q);for(let i=0;i<x.length;i++)if(x[i]!==y[i])return x[i]-y[i];return 0};
  const best=shuffle(pairs).sort(compare)[0];h.duos[best]=stamp;cards=shuffle(best);
 }
 cards.forEach(i=>h.used[i]=stamp);return cards
}
function begin(s){
 const ids=s.players.map(p=>p.id);check(ids.length>=3,'3명부터 시작할 수 있어요.');
 const category=s.topic==='랜덤'?sample(topics):s.topic;s.number++;
 const cards=deal(s,category,s.mode,ids.length);
 const r={stage:'talk',ids,mode:s.mode,topic:category,first:sample(ids),dir:sample(['시계 방향','반시계 방향']),ready:[],cards:{},rank:[],logs:[],votes:{},pool:ids.slice(),gains:{},answer:cards[0],liar:null,judge:null,marked:null,outcome:''};s.r=r;
 if(s.mode===MODES[2])shuffle(ids).forEach((id,i)=>r.cards[id]=cards[i]);
 else {r.liar=sample(ids);r.judge=r.liar===s.host?sample(ids.filter(id=>id!==r.liar)):s.host;ids.forEach(id=>r.cards[id]=id===r.liar?(cards[1]??null):cards[0])}
}
function end(s,outcome,gains){const r=s.r;r.outcome=outcome;r.gains=gains;r.stage='result';for(const p of s.players)p.score+=gains[p.id]||0}
function advanceCount(s){const r=s.r,tally={};for(const [,to] of r.logs.at(-1))tally[to]=(tally[to]||0)+1;
 const high=Math.max(...Object.values(tally)),leaders=Object.keys(tally).filter(k=>tally[k]===high);
 if(leaders.length>1&&r.logs.length===1){r.pool=leaders;r.votes={};r.stage='vote';return}
 if(leaders.length>1){end(s,'재투표 동점 · 라이어 생존',{[r.liar]:5});return}
 r.marked=leaders[0];if(r.marked!==r.liar){end(s,'라이어가 살아남았어요',{[r.liar]:5});return}r.stage='guess'
}
function act(s,id,a,data={}){
 check(s.players.some(p=>p.id===id),'참가 정보를 찾을 수 없어요.');
 const host=id===s.host,r=s.r;
 if(a==='setup'){check(host&&!r,'대기실에서 방장만 변경할 수 있어요.');check(MODES.includes(data.mode)&&['랜덤',...topics].includes(data.topic),'선택을 확인해 주세요.');s.mode=data.mode;s.topic=data.topic}
 else if(a==='remove'){check(host&&!r&&data.to!==s.host&&s.players.some(p=>p.id===data.to),'대기실에서 다른 참가자만 제외할 수 있어요.');assignColorSlots(s);s.players=s.players.filter(p=>p.id!==data.to)}
 else if(a==='start'){check(host&&!r,'이미 시작했거나 방장이 아니에요.');begin(s)}
 else if(a==='lobby'){check(host&&r?.stage==='result','방장만 다음 판을 열 수 있어요.');s.r=null}
 else if(a==='cancel'){check(host&&r&&r.stage!=='result','이 판을 종료할 수 없어요.');end(s,'라운드 종료 · 점수 미반영',{})}
 else {check(r&&r.ids.includes(id),'다음 판부터 참여할 수 있어요.');
 if(a==='ready'){check(r.stage==='talk','확인 시간이 끝났어요.');if(!r.ready.includes(id))r.ready.push(id)}
 else if(a==='voteStart'){check(host&&r.mode!==MODES[2]&&r.stage==='talk','투표를 열 수 없어요.');check(r.ready.length===r.ids.length,'모두 카드를 확인하면 투표를 열 수 있어요.');r.stage='vote'}
 else if(a==='vote'){check(r.stage==='vote'&&r.pool.includes(data.to)&&id!==data.to&&!r.votes[id],'투표할 수 없는 선택이에요.');r.votes[id]=data.to;
 if(Object.keys(r.votes).length===r.ids.length){r.logs.push(shuffle(Object.entries(r.votes)));r.stage='count';r.opened=Date.now()}}
 else if(a==='countEnd'){check(r.stage==='count'&&Date.now()-r.opened>=revealTime(r.ids.length),'개표 중이에요.');advanceCount(s)}
 else if(a==='judge'){check(r.stage==='guess'&&id===r.judge&&typeof data.correct==='boolean','판정할 수 없어요.');
 end(s,data.correct?'라이어가 정답을 맞혔어요':'일반 참가자 승리',data.correct?{[r.liar]:3}:Object.fromEntries(r.ids.filter(x=>x!==r.liar).map(x=>[x,3])))}
 else if(a==='solved'){const target=data.to;check(r.mode===MODES[2]&&r.stage==='talk'&&target!==id&&r.ids.includes(target)&&!r.rank.includes(target),'이미 확인했거나 대상이 잘못됐어요.');r.rank.push(target);
 if(r.rank.length===r.ids.length-1){r.rank.push(r.ids.find(x=>!r.rank.includes(x)));end(s,'모두의 순위가 정해졌어요',Object.fromEntries(r.rank.map((v,i)=>[v,r.ids.length-i+(i===0?1:0)])))}}
 else throw Error('알 수 없는 요청이에요.')}
 s.version++
}
function revealStep(n){return n>10?520:n>6?720:1000}
function revealTime(n){return 1200+n*revealStep(n)+900}
function project(s,id){
 const base={code:s.code,invite:s.invite,host:s.host,players:s.players,mode:s.mode,topic:s.topic,number:s.number,version:s.version,me:id,r:null};
 const r=s.r;if(!r)return base;const {stage,mode,topic,ids,first,dir,ready,rank,pool,opened}=r;
 const v={stage,mode,topic,ids,first,dir,ready,rank,pool,opened,round:s.number,ballot:r.logs.length+(stage==='vote'?1:0),cast:Object.keys(r.votes),cards:{}};base.r=v;
 if(ids.includes(id)){const who=mode===MODES[2];for(const pid of ids){if(who?pid!==id||rank.includes(pid)||stage==='result':pid===id){const idx=r.cards[pid];v.cards[pid]=idx==null?null:catalog[topic].words[idx]}}}
 if(stage==='talk'&&mode===MODES[1]&&ids.includes(id))v.liarWord=catalog[topic].words[r.cards[r.liar]][0];
 if(stage==='count')v.current=r.logs.at(-1);
 if(stage==='guess'||stage==='result'){v.liar=r.liar;v.judge=r.judge;v.marked=r.marked}
 if(stage==='result'){Object.assign(v,{logs:r.logs,gains:r.gains,outcome:r.outcome});if(mode!==MODES[2]){v.answer=catalog[topic].words[r.answer][0];if(mode===MODES[1])v.alternate=catalog[topic].words[r.cards[r.liar]][0]}}
 return base
}


// The game engine is included above. This endpoint keeps full game state server-side.
const tableUrl = Deno.env.get('SUPABASE_URL') + '/rest/v1/nunchi_rooms_v1';
const secretSet = JSON.parse(Deno.env.get('SUPABASE_SECRET_KEYS') || '{}');
const serverKey = secretSet.default || Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'content-type, x-room-session, apikey',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Cache-Control': 'no-store'
};
function json(data,status=200){return new Response(JSON.stringify(data),{status,headers:{...cors,'Content-Type':'application/json; charset=utf-8'}})}
async function db(method,params,body){
 const headers = {apikey:serverKey,Prefer:'return=representation'};
 if(!serverKey.startsWith('sb_secret_')) headers.Authorization='Bearer '+serverKey;
 if(body)headers['Content-Type']='application/json';
 const query=new URLSearchParams(params);
 const res=await fetch(tableUrl+'?'+query,{method,headers,body:body?JSON.stringify(body):undefined});
 if(method==='POST'&&res.status===409)return [];
 if(!res.ok){console.error('Room datastore HTTP',res.status);throw Error('방 저장소에 연결하지 못했어요. 잠시 후 다시 시도해 주세요.')}
 return res.json()
}
async function digest(token){
 const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token));
 return Array.from(new Uint8Array(bytes),b=>b.toString(16).padStart(2,'0')).join('')
}
function session(code){return code+'.'+crypto.randomUUID()}
function output(game,seat,token){return json({view:project(game,seat),now:Date.now(),...(token?{token}:{})})}
async function dispatch(req){
 if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors});
 if(req.method!=='POST')return json({error:'POST 요청이 필요해요.'},405);
 try{
  const raw=await req.text();if(raw.length>4096)return json({error:'요청이 너무 커요.'},413);
  const {route,body={}}=JSON.parse(raw);
  const expiry=new Date(Date.now()-48*3600000).toISOString();
  if(route==='create'){
   const name=nickname(body.name);
   await db('DELETE',{touched_at:'lt.'+expiry,select:'code'});
   for(let i=0;i<6;i++){
    const code=newCode(),token=session(code),game=room(code,crypto.randomUUID().replaceAll('-','').slice(0,14),name);
    const seats={[await digest(token)]:game.host};
    const inserted=await db('POST',{select:'code'},{code,game,seats});
    if(inserted.length)return output(game,game.host,token)
   }
   return json({error:'방 코드를 다시 발급해 주세요.'},503)
  }
  if(!['join','state','act','close'].includes(route))return json({error:'지원하지 않는 요청이에요.'},404);
  const joining=route==='join';
  const token=req.headers.get('x-room-session')||'';
  if(!joining&&!/^[A-Z]\d{3}\.[0-9a-f-]{36}$/.test(token))return json({error:'다시 입장해 주세요.'},401);
  const code=(joining?String(body.code||''):token.split('.')[0]).toUpperCase();
  if(!/^[A-Z]\d{3}$/.test(code))return json({error:'방 코드를 확인해 주세요.'},400);
  const seatKey=await digest(token);
  for(let attempt=0;attempt<8;attempt++){
   const [record]=await db('GET',{code:'eq.'+code,touched_at:'gte.'+expiry,select:'game,seats,revision'});
   if(!record)return json({error:'이 방이 종료됐거나 코드가 달라요.'},joining?404:401);
   const game=record.game,seats=record.seats,where={code:'eq.'+code,revision:'eq.'+record.revision,'game->>invite':'eq.'+game.invite,select:'code'};
   let seat=seats[seatKey],newToken;
   if(joining){
    if(body.invite&&game.invite!==body.invite)return json({error:'만료된 초대 주소예요.'},404);
    seat=join(game,body.name);newToken=session(code);seats[await digest(newToken)]=seat
   }else{
    if(!seat||!game.players.some(p=>p.id===seat))return json({error:'이 방에 다시 입장해 주세요.'},401);
    if(route==='state')return output(game,seat);
    if(route==='close'){
     if(game.host!==seat)return json({error:'방장만 종료할 수 있어요.'},403);
     if((await db('DELETE',where)).length)return json({closed:true});
     continue
    }
    if(body.versionRound!==game.number)return json({error:'라운드가 바뀌었어요.'},409);
    act(game,seat,body.action,body.data||{})
   }
   const updated=await db('PATCH',where,{game,seats,revision:record.revision+1,touched_at:new Date().toISOString()});
   if(updated.length)return output(game,seat,newToken);
   await new Promise(resolve=>setTimeout(resolve,15+Math.random()*45))
  }
  return json({error:'다른 참가자가 동시에 입력했어요. 한 번 더 눌러주세요.'},409)
 }catch(e){return json({error:e instanceof SyntaxError?'요청 형식을 확인해 주세요.':String(e.message||'요청을 처리하지 못했어요.')},400)}
}
Deno.serve(dispatch);
