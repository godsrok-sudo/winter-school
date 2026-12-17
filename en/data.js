/* 겨울 계절학교 영어 영역 1~10일차 활동 데이터. 담당: Antigravity.
 * 모든 안내 문구는 ko-KR, 영어 낱말과 짧은 문장은 en-US 로 읽는다.
 * 학생 실명은 절대 넣지 않고 {name} 자리표시자를 쓴다(실행 시 WS.Names.call()로 치환).
 */
(function () {
  'use strict';

  var EN_COLORS = {
    yellow: { key: 'yellow', en: 'yellow', ko: '노란', bg: '#ffd400', fg: '#0b1a2e', border: '#ffffff' },
    white:  { key: 'white',  en: 'white',  ko: '하얀', bg: '#ffffff', fg: '#0b1a2e', border: '#ffd400' },
    blue:   { key: 'blue',   en: 'blue',   ko: '파란', bg: '#1565c0', fg: '#ffffff', border: '#ffffff' },
    red:    { key: 'red',    en: 'red',    ko: '빨간', bg: '#c62828', fg: '#ffffff', border: '#ffffff' },
    green:  { key: 'green',  en: 'green',  ko: '초록', bg: '#2e7d32', fg: '#ffffff', border: '#ffffff' },
    orange: { key: 'orange', en: 'orange', ko: '주황', bg: '#ffa726', fg: '#0b1a2e', border: '#ffffff' }
  };

  var EN_ACTIVITY_META = [
    { id: 'chant',  num: 1, title: '인사 챈트와 따라 말하기', minutes: 8 },
    { id: 'rhythm', num: 2, title: '리듬·색 칸 두드리기', minutes: 8 },
    { id: 'quiz',   num: 3, title: '듣고 고르기', minutes: 8 },
    { id: 'dialog', num: 4, title: '주고받기와 마무리 인사', minutes: 6 }
  ];

  var EN_DAYS = [
    /* ==================== 1일차 ==================== */
    {
      day: 1,
      theme: '만나서 반가워',
      subtheme: '인사·이름·내 몸',
      teacherTip: '준비물: 부드러운 인사 손인형, 노란 색지. 첫날이므로 소리가 빠르거나 크면 맨 위 교사 줄에서 바로 조절하세요.',
      words: [
        {
          id: 'hello', en: 'hello', display: 'Hello', ko: '안녕', firstLetter: 'H', color: 'yellow',
          introKo: '만나서 반가울 때 영어로,',
          chantPhrase: 'Hello, hello!',
          rhythmBeats: ['Hello!', 'Hello!', 'Hello, friend!'],
          soundCueKo: '반갑게 손뼉을 치며 세 번 눌러 볼까요?',
          colorCueKo: '노란 칸을 세 번 두드리며 따라 해 볼까요?',
          quizPromptKo: '만나서 반가울 때 하는 인사, 안녕은 영어로 무엇일까요?',
          routinePromptKo: '안녕은 영어로,'
        },
        {
          id: 'bye', en: 'bye', display: 'Bye', ko: '잘 가', firstLetter: 'B', color: 'blue',
          introKo: '헤어질 때 인사, 잘 가는 영어로,',
          chantPhrase: 'Bye, bye!',
          rhythmBeats: ['Bye!', 'Bye!', 'Bye, friend!'],
          soundCueKo: '손을 흔들며 세 번 눌러 볼까요?',
          colorCueKo: '파란 칸을 세 번 두드리며 따라 해 볼까요?',
          quizPromptKo: '헤어질 때 하는 인사, 잘 가는 영어로 무엇일까요?',
          routinePromptKo: '잘 가는 영어로,'
        },
        {
          id: 'hand', en: 'hand', display: 'Hand', ko: '손', firstLetter: 'H', color: 'green',
          introKo: '반갑게 잡는 우리 손은 영어로,',
          chantPhrase: 'Touch my hand!',
          rhythmBeats: ['Hand!', 'Hand!', 'Touch my hand!'],
          soundCueKo: '손바닥을 톡톡 치며 세 번 눌러 볼까요?',
          colorCueKo: '초록 칸을 세 번 두드리며 따라 해 볼까요?',
          quizPromptKo: '악수할 때 내미는 손은 영어로 무엇일까요?',
          routinePromptKo: '손은 영어로,'
        }
      ],
      phonicsA: [
        { word: 'hello', display: 'Hello', ko: '안녕', answer: 'H', choices: ['H', 'B', 'S'] },
        { word: 'bye', display: 'Bye', ko: '잘 가', answer: 'B', choices: ['B', 'H', 'W'] }
      ],
      dialogs: [
        {
          color: 'yellow',
          promptParts: [
            { text: 'Hello,', lang: 'en-US' },
            { text: '{name}!', lang: 'ko-KR' },
            { text: '반갑게 인사해 볼까요? 따라 해 봐요.', lang: 'ko-KR' },
            { text: 'Hello!', lang: 'en-US' }
          ],
          cardEn: 'Hello!',
          cardKo: '안녕!',
          praiseParts: [
            { text: 'Hello!', lang: 'en-US' },
            { text: '정말 멋지게 인사했어요, {name}!', lang: 'ko-KR' }
          ]
        },
        {
          color: 'green',
          promptParts: [
            { text: 'Show me your hand!', lang: 'en-US' },
            { text: '손을 흔들어 볼까요? 손은 영어로,', lang: 'ko-KR' },
            { text: 'Hand!', lang: 'en-US' }
          ],
          cardEn: 'My hand!',
          cardKo: '내 손!',
          praiseParts: [
            { text: 'Good job!', lang: 'en-US' },
            { text: '손을 아주 잘 흔들었어요!', lang: 'ko-KR' }
          ]
        },
        {
          color: 'blue',
          promptParts: [
            { text: 'Bye,', lang: 'en-US' },
            { text: '{name}!', lang: 'ko-KR' },
            { text: '헤어질 때 인사해 볼까요? 따라 해 봐요.', lang: 'ko-KR' },
            { text: 'Bye, bye!', lang: 'en-US' }
          ],
          cardEn: 'Bye, bye!',
          cardKo: '잘 가요!',
          praiseParts: [
            { text: 'Bye, bye!', lang: 'en-US' },
            { text: '오늘 첫 영어 시간, 정말 잘했어요!', lang: 'ko-KR' }
          ]
        }
      ]
    },

    /* ==================== 2일차 ==================== */
    {
      day: 2,
      theme: '눈이 와요',
      subtheme: '날씨·하양·하나둘',
      teacherTip: '준비물: 하얀 솜 뭉치, 차가운 물수건(또는 천으로 감싼 얼음팩). 솜을 만지며 snow와 white, 차가운 천을 만지며 cold를 연결해 주세요.',
      words: [
        {
          id: 'snow', en: 'snow', display: 'Snow', ko: '눈', firstLetter: 'S', color: 'yellow',
          introKo: '하늘에서 사뿐사뿐 내리는 눈은 영어로,',
          chantPhrase: 'Snow, snow, white snow!',
          rhythmBeats: ['Snow!', 'Snow!', 'White snow!'],
          soundCueKo: '눈이 사뿐사뿐 내려요. 세 번 눌러 볼까요?',
          colorCueKo: '노란 칸을 세 번 두드리며 눈을 말해 볼까요?',
          quizPromptKo: '겨울에 하늘에서 내리는 눈은 영어로 무엇일까요?',
          routinePromptKo: '눈은 영어로,'
        },
        {
          id: 'white', en: 'white', display: 'White', ko: '하양', firstLetter: 'W', color: 'white',
          introKo: '눈처럼 깨끗한 하얀색은 영어로,',
          chantPhrase: 'White, white, snow is white!',
          rhythmBeats: ['White!', 'White!', 'Snow is white!'],
          soundCueKo: '하얀 눈을 떠올리며 세 번 눌러 볼까요?',
          colorCueKo: '하얀 칸을 세 번 두드리며 하양을 말해 볼까요?',
          quizPromptKo: '눈의 색깔, 하얀색은 영어로 무엇일까요?',
          routinePromptKo: '하얀색은 영어로,'
        },
        {
          id: 'cold', en: 'cold', display: 'Cold', ko: '추워', firstLetter: 'C', color: 'blue',
          introKo: '겨울 바람이 불어 추울 때 영어로,',
          chantPhrase: 'Brr, it is cold!',
          rhythmBeats: ['Cold!', 'Cold!', 'It is cold!'],
          soundCueKo: '두 팔을 감싸며 세 번 눌러 볼까요?',
          colorCueKo: '파란 칸을 세 번 두드리며 추워를 말해 볼까요?',
          quizPromptKo: '겨울에 얼음처럼 차갑고 추울 때 영어로 무엇일까요?',
          routinePromptKo: '추워는 영어로,'
        }
      ],
      phonicsA: [
        { word: 'snow', display: 'Snow', ko: '눈', answer: 'S', choices: ['S', 'W', 'C'] },
        { word: 'cold', display: 'Cold', ko: '추워', answer: 'C', choices: ['C', 'S', 'H'] }
      ],
      dialogs: [
        {
          color: 'yellow',
          promptParts: [
            { text: 'Look! Snow!', lang: 'en-US' },
            { text: '하늘에서 눈이 와요. 따라 해 볼까요?', lang: 'ko-KR' },
            { text: 'Snow!', lang: 'en-US' }
          ],
          cardEn: 'Snow!',
          cardKo: '눈이 와요!',
          praiseParts: [
            { text: 'White snow!', lang: 'en-US' },
            { text: '아주 잘 따라 했어요, {name}!', lang: 'ko-KR' }
          ]
        },
        {
          color: 'white',
          promptParts: [
            { text: 'What color is snow?', lang: 'en-US' },
            { text: '눈은 무슨 색일까요? 하얀색은 영어로,', lang: 'ko-KR' },
            { text: 'White!', lang: 'en-US' }
          ],
          cardEn: 'White!',
          cardKo: '하얀색!',
          praiseParts: [
            { text: 'White!', lang: 'en-US' },
            { text: '맞아요, 하얀 눈이에요!', lang: 'ko-KR' }
          ]
        },
        {
          color: 'blue',
          promptParts: [
            { text: 'Brr, it is cold!', lang: 'en-US' },
            { text: '두 팔을 감싸며 따라 해 볼까요?', lang: 'ko-KR' },
            { text: 'Cold!', lang: 'en-US' }
          ],
          cardEn: 'It is cold!',
          cardKo: '추워요!',
          praiseParts: [
            { text: 'Good job,', lang: 'en-US' },
            { text: '{name}!', lang: 'ko-KR' },
            { text: '눈 오는 날 영어 놀이, 참 잘했어요!', lang: 'ko-KR' }
          ]
        }
      ]
    },

    /* ==================== 3일차 ==================== */
    {
      day: 3,
      theme: '눈사람 만들기',
      subtheme: '크다·작다·동그라미',
      teacherTip: '준비물: 큰 공과 작은 공. 두 손으로 크기 차이를 만져 보며 big, small, snowman을 연결해 주세요.',
      words: [
        {
          id: 'snowman', en: 'snowman', display: 'Snowman', ko: '눈사람', firstLetter: 'S', color: 'white',
          introKo: '동그란 눈을 굴려 만든 눈사람은 영어로,',
          chantPhrase: 'Hello, snowman!',
          rhythmBeats: ['Snow-', 'man!', 'Hello, snowman!'],
          soundCueKo: '눈을 굴리듯 세 번 눌러 볼까요?',
          colorCueKo: '하얀 칸을 세 번 두드리며 눈사람을 불러 볼까요?',
          quizPromptKo: '눈을 굴려 만든 눈사람은 영어로 무엇일까요?',
          routinePromptKo: '눈사람은 영어로,'
        },
        {
          id: 'big', en: 'big', display: 'Big', ko: '크다', firstLetter: 'B', color: 'blue',
          introKo: '팔을 활짝 벌릴 만큼 큰 것은 영어로,',
          chantPhrase: 'Big, big snowman!',
          rhythmBeats: ['Big!', 'Big!', 'Big snowman!'],
          soundCueKo: '팔을 크게 벌리며 세 번 눌러 볼까요?',
          colorCueKo: '파란 칸을 세 번 두드리며 크다를 말해 볼까요?',
          quizPromptKo: '아주 크다는 뜻은 영어로 무엇일까요?',
          routinePromptKo: '크다는 영어로,'
        },
        {
          id: 'small', en: 'small', display: 'Small', ko: '작다', firstLetter: 'S', color: 'yellow',
          introKo: '손안에 쏙 들어오는 작은 것은 영어로,',
          chantPhrase: 'Small, small snowball!',
          rhythmBeats: ['Small!', 'Small!', 'Small snowball!'],
          soundCueKo: '손을 작게 오므리며 세 번 눌러 볼까요?',
          colorCueKo: '노란 칸을 세 번 두드리며 작다를 말해 볼까요?',
          quizPromptKo: '조그맣고 작다는 뜻은 영어로 무엇일까요?',
          routinePromptKo: '작다는 영어로,'
        }
      ],
      phonicsA: [
        { word: 'big', display: 'Big', ko: '크다', answer: 'B', choices: ['B', 'S', 'C'] },
        { word: 'snowman', display: 'Snowman', ko: '눈사람', answer: 'S', choices: ['S', 'B', 'W'] }
      ],
      dialogs: [
        {
          color: 'blue',
          promptParts: [
            { text: 'Big snowman!', lang: 'en-US' },
            { text: '큰 눈사람이에요. 따라 해 볼까요?', lang: 'ko-KR' },
            { text: 'Big!', lang: 'en-US' }
          ],
          cardEn: 'Big!',
          cardKo: '커요!',
          praiseParts: [
            { text: 'Big!', lang: 'en-US' },
            { text: '큰 눈사람을 아주 잘 표현했어요!', lang: 'ko-KR' }
          ]
        },
        {
          color: 'yellow',
          promptParts: [
            { text: 'Small snowman!', lang: 'en-US' },
            { text: '작은 눈사람이에요. 따라 해 볼까요?', lang: 'ko-KR' },
            { text: 'Small!', lang: 'en-US' }
          ],
          cardEn: 'Small!',
          cardKo: '작아요!',
          praiseParts: [
            { text: 'Small!', lang: 'en-US' },
            { text: '작은 눈사람도 참 잘했어요!', lang: 'ko-KR' }
          ]
        },
        {
          color: 'white',
          promptParts: [
            { text: 'Bye, snowman!', lang: 'en-US' },
            { text: '눈사람에게 인사해 볼까요?', lang: 'ko-KR' },
            { text: 'Snowman!', lang: 'en-US' }
          ],
          cardEn: 'Bye, snowman!',
          cardKo: '눈사람 안녕!',
          praiseParts: [
            { text: 'Good job,', lang: 'en-US' },
            { text: '{name}!', lang: 'ko-KR' },
            { text: '눈사람 만들기 영어 시간 끝!', lang: 'ko-KR' }
          ]
        }
      ]
    },

    /* ==================== 4일차 ==================== */
    {
      day: 4,
      theme: '따뜻하게 입어요',
      subtheme: '옷·장갑·모자',
      teacherTip: '준비물: 빨간 털모자, 파란 털장갑, 따뜻한 물수건. 모자를 쓰고 장갑을 끼며 따라 말하면 좋아요.',
      words: [
        {
          id: 'hat', en: 'hat', display: 'Hat', ko: '모자', firstLetter: 'H', color: 'red',
          introKo: '머리에 쓰는 따뜻한 모자는 영어로,',
          chantPhrase: 'Put on my hat!',
          rhythmBeats: ['Put on', 'my', 'hat!'],
          soundCueKo: '머리를 톡톡 만지며 세 번 눌러 볼까요?',
          colorCueKo: '빨간 칸을 세 번 두드리며 모자를 말해 볼까요?',
          quizPromptKo: '겨울에 머리에 쓰는 모자는 영어로 무엇일까요?',
          routinePromptKo: '모자는 영어로,'
        },
        {
          id: 'gloves', en: 'gloves', display: 'Gloves', ko: '장갑', firstLetter: 'G', color: 'blue',
          introKo: '손에 끼는 따뜻한 장갑은 영어로,',
          chantPhrase: 'Put on my gloves!',
          rhythmBeats: ['Put on', 'my', 'gloves!'],
          soundCueKo: '두 손을 비비며 세 번 눌러 볼까요?',
          colorCueKo: '파란 칸을 세 번 두드리며 장갑을 말해 볼까요?',
          quizPromptKo: '손이 시릴 때 끼는 장갑은 영어로 무엇일까요?',
          routinePromptKo: '장갑은 영어로,'
        },
        {
          id: 'warm', en: 'warm', display: 'Warm', ko: '따뜻해', firstLetter: 'W', color: 'yellow',
          introKo: '포근하고 따뜻할 때 영어로,',
          chantPhrase: 'Warm, warm, I am warm!',
          rhythmBeats: ['Warm!', 'Warm!', 'I am warm!'],
          soundCueKo: '포근하게 가슴을 안으며 세 번 눌러 볼까요?',
          colorCueKo: '노란 칸을 세 번 두드리며 따뜻해를 말해 볼까요?',
          quizPromptKo: '포근하고 따뜻하다는 뜻은 영어로 무엇일까요?',
          routinePromptKo: '따뜻해는 영어로,'
        }
      ],
      phonicsA: [
        { word: 'hat', display: 'Hat', ko: '모자', answer: 'H', choices: ['H', 'G', 'W'] },
        { word: 'gloves', display: 'Gloves', ko: '장갑', answer: 'G', choices: ['G', 'H', 'S'] }
      ],
      dialogs: [
        {
          color: 'red',
          promptParts: [
            { text: 'Put on your hat!', lang: 'en-US' },
            { text: '모자를 써 볼까요? 모자는 영어로,', lang: 'ko-KR' },
            { text: 'Hat!', lang: 'en-US' }
          ],
          cardEn: 'My hat!',
          cardKo: '내 모자!',
          praiseParts: [
            { text: 'Nice hat!', lang: 'en-US' },
            { text: '모자가 아주 잘 어울려요, {name}!', lang: 'ko-KR' }
          ]
        },
        {
          color: 'blue',
          promptParts: [
            { text: 'Put on your gloves!', lang: 'en-US' },
            { text: '장갑을 껴 볼까요? 장갑은 영어로,', lang: 'ko-KR' },
            { text: 'Gloves!', lang: 'en-US' }
          ],
          cardEn: 'My gloves!',
          cardKo: '내 장갑!',
          praiseParts: [
            { text: 'Great!', lang: 'en-US' },
            { text: '손이 이제 안 시려요!', lang: 'ko-KR' }
          ]
        },
        {
          color: 'yellow',
          promptParts: [
            { text: 'Now I am warm!', lang: 'en-US' },
            { text: '이제 따뜻해요! 따라 해 볼까요?', lang: 'ko-KR' },
            { text: 'Warm!', lang: 'en-US' }
          ],
          cardEn: 'Warm!',
          cardKo: '따뜻해요!',
          praiseParts: [
            { text: 'Good job,', lang: 'en-US' },
            { text: '{name}!', lang: 'ko-KR' },
            { text: '따뜻하게 잘 입었어요!', lang: 'ko-KR' }
          ]
        }
      ]
    },

    /* ==================== 5일차 ==================== */
    {
      day: 5,
      theme: '겨울 간식',
      subtheme: '귤·붕어빵·군고구마',
      teacherTip: '준비물: 실제 귤 1~2개. 귤 껍질을 만지고 향기를 맡으며 orange, sweet, yummy를 익혀 보세요.',
      words: [
        {
          id: 'orange', en: 'orange', display: 'Orange', ko: '귤·주황', firstLetter: 'O', color: 'orange',
          introKo: '상큼한 주황색 귤은 영어로,',
          chantPhrase: 'Orange, orange, sweet orange!',
          rhythmBeats: ['Orange!', 'Orange!', 'Sweet orange!'],
          soundCueKo: '동그란 귤을 떠올리며 세 번 눌러 볼까요?',
          colorCueKo: '주황 칸을 세 번 두드리며 귤을 말해 볼까요?',
          quizPromptKo: '상큼한 겨울 과일 귤과 주황색은 영어로 무엇일까요?',
          routinePromptKo: '귤은 영어로,'
        },
        {
          id: 'sweet', en: 'sweet', display: 'Sweet', ko: '달콤해', firstLetter: 'S', color: 'yellow',
          introKo: '기분 좋게 달콤할 때 영어로,',
          chantPhrase: 'Sweet, sweet, so sweet!',
          rhythmBeats: ['Sweet!', 'Sweet!', 'So sweet!'],
          soundCueKo: '미소 지으며 세 번 눌러 볼까요?',
          colorCueKo: '노란 칸을 세 번 두드리며 달콤해를 말해 볼까요?',
          quizPromptKo: '달콤하다는 뜻은 영어로 무엇일까요?',
          routinePromptKo: '달콤해는 영어로,'
        },
        {
          id: 'yummy', en: 'yummy', display: 'Yummy', ko: '맛있어', firstLetter: 'Y', color: 'red',
          introKo: '간식이 정말 맛있을 때 영어로,',
          chantPhrase: 'Yummy, yummy, so yummy!',
          rhythmBeats: ['Yummy!', 'Yummy!', 'So yummy!'],
          soundCueKo: '배를 토닥이며 세 번 눌러 볼까요?',
          colorCueKo: '빨간 칸을 세 번 두드리며 맛있어를 말해 볼까요?',
          quizPromptKo: '간식이 아주 맛있을 때 영어로 무엇일까요?',
          routinePromptKo: '맛있어는 영어로,'
        }
      ],
      phonicsA: [
        { word: 'orange', display: 'Orange', ko: '귤', answer: 'O', choices: ['O', 'S', 'Y'] },
        { word: 'yummy', display: 'Yummy', ko: '맛있어', answer: 'Y', choices: ['Y', 'O', 'H'] }
      ],
      dialogs: [
        {
          color: 'orange',
          promptParts: [
            { text: 'Here is an orange!', lang: 'en-US' },
            { text: '맛있는 귤이에요. 따라 해 볼까요?', lang: 'ko-KR' },
            { text: 'Orange!', lang: 'en-US' }
          ],
          cardEn: 'Orange!',
          cardKo: '귤!',
          praiseParts: [
            { text: 'Orange!', lang: 'en-US' },
            { text: '향기가 참 좋지요!', lang: 'ko-KR' }
          ]
        },
        {
          color: 'yellow',
          promptParts: [
            { text: 'It is sweet!', lang: 'en-US' },
            { text: '달콤해요! 따라 해 볼까요?', lang: 'ko-KR' },
            { text: 'Sweet!', lang: 'en-US' }
          ],
          cardEn: 'Sweet!',
          cardKo: '달콤해요!',
          praiseParts: [
            { text: 'Sweet!', lang: 'en-US' },
            { text: '아주 잘 말했어요!', lang: 'ko-KR' }
          ]
        },
        {
          color: 'red',
          promptParts: [
            { text: 'Yummy, yummy!', lang: 'en-US' },
            { text: '맛있어요! 함께 외쳐 볼까요?', lang: 'ko-KR' },
            { text: 'Yummy!', lang: 'en-US' }
          ],
          cardEn: 'Yummy!',
          cardKo: '맛있어요!',
          praiseParts: [
            { text: 'Good job,', lang: 'en-US' },
            { text: '{name}!', lang: 'ko-KR' },
            { text: '즐거운 간식 영어 시간이었어요!', lang: 'ko-KR' }
          ]
        }
      ]
    },

    /* ==================== 6일차 ==================== */
    {
      day: 6,
      theme: '겨울 소리',
      subtheme: '바람·발자국·종',
      teacherTip: '준비물: 작은 손방울(종), 부채. 갑작스러운 큰 소리가 나지 않게 부드럽게 들려주며 소리 흉내를 즐겨요.',
      words: [
        {
          id: 'wind', en: 'wind', display: 'Wind', ko: '바람', firstLetter: 'W', color: 'blue',
          introKo: '휘잉 부는 겨울 바람은 영어로,',
          chantPhrase: 'Whoosh, whoosh, wind!',
          rhythmBeats: ['Whoosh!', 'Whoosh!', 'Wind!'],
          soundCueKo: '바람 소리 흉내를 내며 세 번 눌러 볼까요?',
          colorCueKo: '파란 칸을 세 번 두드리며 바람을 말해 볼까요?',
          quizPromptKo: '휘잉 소리를 내며 부는 바람은 영어로 무엇일까요?',
          routinePromptKo: '바람은 영어로,'
        },
        {
          id: 'bell', en: 'bell', display: 'Bell', ko: '종', firstLetter: 'B', color: 'yellow',
          introKo: '딩동 맑게 울리는 종은 영어로,',
          chantPhrase: 'Ding-dong, bell!',
          rhythmBeats: ['Ding!', 'Dong!', 'Bell!'],
          soundCueKo: '딩동 종소리를 흉내 내며 세 번 눌러 볼까요?',
          colorCueKo: '노란 칸을 세 번 두드리며 종을 말해 볼까요?',
          quizPromptKo: '딩동 소리가 나는 종은 영어로 무엇일까요?',
          routinePromptKo: '종은 영어로,'
        },
        {
          id: 'walk', en: 'walk', display: 'Walk', ko: '걷다', firstLetter: 'W', color: 'green',
          introKo: '눈 위를 또박또박 걷는 것은 영어로,',
          chantPhrase: 'Step, step, walk!',
          rhythmBeats: ['Step!', 'Step!', 'Walk!'],
          soundCueKo: '발걸음 박자에 맞춰 세 번 눌러 볼까요?',
          colorCueKo: '초록 칸을 세 번 두드리며 걷다를 말해 볼까요?',
          quizPromptKo: '또박또박 걸어가는 것은 영어로 무엇일까요?',
          routinePromptKo: '걷다는 영어로,'
        }
      ],
      phonicsA: [
        { word: 'bell', display: 'Bell', ko: '종', answer: 'B', choices: ['B', 'W', 'S'] },
        { word: 'wind', display: 'Wind', ko: '바람', answer: 'W', choices: ['W', 'B', 'H'] }
      ],
      dialogs: [
        {
          color: 'blue',
          promptParts: [
            { text: 'Whoosh! What is it?', lang: 'en-US' },
            { text: '휘잉, 무슨 소리일까요? 바람은 영어로,', lang: 'ko-KR' },
            { text: 'Wind!', lang: 'en-US' }
          ],
          cardEn: 'Wind!',
          cardKo: '바람!',
          praiseParts: [
            { text: 'Whoosh, wind!', lang: 'en-US' },
            { text: '소리를 아주 잘 들었어요!', lang: 'ko-KR' }
          ]
        },
        {
          color: 'yellow',
          promptParts: [
            { text: 'Ding-dong! What is it?', lang: 'en-US' },
            { text: '딩동, 무슨 소리일까요? 종은 영어로,', lang: 'ko-KR' },
            { text: 'Bell!', lang: 'en-US' }
          ],
          cardEn: 'Bell!',
          cardKo: '종!',
          praiseParts: [
            { text: 'Ding-dong, bell!', lang: 'en-US' },
            { text: '맑은 종소리, 정말 잘 맞혔어요!', lang: 'ko-KR' }
          ]
        },
        {
          color: 'green',
          promptParts: [
            { text: 'Step, step, walk!', lang: 'en-US' },
            { text: '함께 걸어 볼까요? 따라 해 봐요.', lang: 'ko-KR' },
            { text: 'Walk!', lang: 'en-US' }
          ],
          cardEn: 'Walk!',
          cardKo: '걸어요!',
          praiseParts: [
            { text: 'Good job,', lang: 'en-US' },
            { text: '{name}!', lang: 'ko-KR' },
            { text: '겨울 소리 놀이 정말 멋졌어요!', lang: 'ko-KR' }
          ]
        }
      ]
    },

    /* ==================== 7일차 ==================== */
    {
      day: 7,
      theme: '겨울 동물',
      subtheme: '곰·펭귄·겨울잠',
      teacherTip: '준비물: 곰 인형, 펭귄 인형(또는 부드러운 담요). 수업 뒤 관찰 기록을 정리해 8일차 교사에게 넘겨주세요.',
      words: [
        {
          id: 'bear', en: 'bear', display: 'Bear', ko: '곰', firstLetter: 'B', color: 'orange',
          introKo: '겨울잠을 자는 커다란 곰은 영어로,',
          chantPhrase: 'Big, big bear!',
          rhythmBeats: ['Big!', 'Big!', 'Bear!'],
          soundCueKo: '곰처럼 천천히 세 번 눌러 볼까요?',
          colorCueKo: '주황 칸을 세 번 두드리며 곰을 말해 볼까요?',
          quizPromptKo: '겨울잠을 자는 곰은 영어로 무엇일까요?',
          routinePromptKo: '곰은 영어로,'
        },
        {
          id: 'penguin', en: 'penguin', display: 'Penguin', ko: '펭귄', firstLetter: 'P', color: 'blue',
          introKo: '뒤뚱뒤뚱 걷는 귀여운 펭귄은 영어로,',
          chantPhrase: 'Waddle, waddle, penguin!',
          rhythmBeats: ['Waddle!', 'Waddle!', 'Penguin!'],
          soundCueKo: '뒤뚱뒤뚱 리듬에 맞춰 세 번 눌러 볼까요?',
          colorCueKo: '파란 칸을 세 번 두드리며 펭귄을 말해 볼까요?',
          quizPromptKo: '눈 위를 뒤뚱뒤뚱 걷는 펭귄은 영어로 무엇일까요?',
          routinePromptKo: '펭귄은 영어로,'
        },
        {
          id: 'sleep', en: 'sleep', display: 'Sleep', ko: '자다', firstLetter: 'S', color: 'white',
          introKo: '곰이 쿨쿨 잠을 자는 것은 영어로,',
          chantPhrase: 'Shh, shh, sleep!',
          rhythmBeats: ['Shh!', 'Shh!', 'Sleep!'],
          soundCueKo: '조용히 살살 세 번 눌러 볼까요?',
          colorCueKo: '하얀 칸을 세 번 두드리며 자다를 말해 볼까요?',
          quizPromptKo: '눈을 감고 쿨쿨 자는 것은 영어로 무엇일까요?',
          routinePromptKo: '자다는 영어로,'
        }
      ],
      phonicsA: [
        { word: 'penguin', display: 'Penguin', ko: '펭귄', answer: 'P', choices: ['P', 'B', 'S'] },
        { word: 'bear', display: 'Bear', ko: '곰', answer: 'B', choices: ['B', 'P', 'W'] }
      ],
      dialogs: [
        {
          color: 'orange',
          promptParts: [
            { text: 'Hello, big bear!', lang: 'en-US' },
            { text: '곰에게 인사해 볼까요? 곰은 영어로,', lang: 'ko-KR' },
            { text: 'Bear!', lang: 'en-US' }
          ],
          cardEn: 'Big bear!',
          cardKo: '큰 곰!',
          praiseParts: [
            { text: 'Big bear!', lang: 'en-US' },
            { text: '곰 인형이 반가워해요!', lang: 'ko-KR' }
          ]
        },
        {
          color: 'blue',
          promptParts: [
            { text: 'Waddle, penguin!', lang: 'en-US' },
            { text: '펭귄처럼 흔들어 볼까요? 펭귄은 영어로,', lang: 'ko-KR' },
            { text: 'Penguin!', lang: 'en-US' }
          ],
          cardEn: 'Penguin!',
          cardKo: '펭귄!',
          praiseParts: [
            { text: 'Cute penguin!', lang: 'en-US' },
            { text: '뒤뚱뒤뚱 정말 잘했어요!', lang: 'ko-KR' }
          ]
        },
        {
          color: 'white',
          promptParts: [
            { text: 'Good night, bear. Sleep!', lang: 'en-US' },
            { text: '곰이 잠들어요. 조용히 따라 해 볼까요?', lang: 'ko-KR' },
            { text: 'Sleep!', lang: 'en-US' }
          ],
          cardEn: 'Sleep!',
          cardKo: '잘 자요!',
          praiseParts: [
            { text: 'Good job,', lang: 'en-US' },
            { text: '{name}!', lang: 'ko-KR' },
            { text: '겨울 동물 친구들 안녕!', lang: 'ko-KR' }
          ]
        }
      ]
    },

    /* ==================== 8일차 ==================== */
    {
      day: 8,
      theme: '겨울 놀이',
      subtheme: '썰매·눈싸움',
      teacherTip: '준비물: 썰매 손잡이용 부드러운 긴 줄, 초록·빨강 색지. 초록은 go, 빨강은 stop 신호 놀이로 연결해 보세요.',
      words: [
        {
          id: 'sled', en: 'sled', display: 'Sled', ko: '썰매', firstLetter: 'S', color: 'blue',
          introKo: '눈 위를 씽씽 달리는 썰매는 영어로,',
          chantPhrase: 'Ride a sled!',
          rhythmBeats: ['Ride', 'a', 'sled!'],
          soundCueKo: '썰매를 타듯 세 번 눌러 볼까요?',
          colorCueKo: '파란 칸을 세 번 두드리며 썰매를 말해 볼까요?',
          quizPromptKo: '눈 위에서 타는 썰매는 영어로 무엇일까요?',
          routinePromptKo: '썰매는 영어로,'
        },
        {
          id: 'go', en: 'go', display: 'Go', ko: '출발', firstLetter: 'G', color: 'green',
          introKo: '초록 불에 출발할 때 영어로,',
          chantPhrase: 'Ready, go! Go, go, go!',
          rhythmBeats: ['Go!', 'Go!', 'Ready, go!'],
          soundCueKo: '신나게 출발하며 세 번 눌러 볼까요?',
          colorCueKo: '초록 칸을 세 번 두드리며 출발을 말해 볼까요?',
          quizPromptKo: '초록 불에 출발할 때 영어로 무엇일까요?',
          routinePromptKo: '출발은 영어로,'
        },
        {
          id: 'stop', en: 'stop', display: 'Stop', ko: '멈춰', firstLetter: 'S', color: 'red',
          introKo: '빨간 불에 잠깐 멈출 때 영어로,',
          chantPhrase: 'Stop, stop, freeze!',
          rhythmBeats: ['Stop!', 'Stop!', 'Stop right here!'],
          soundCueKo: '세 번 누르고 제자리에 멈춰 볼까요?',
          colorCueKo: '빨간 칸을 세 번 두드리며 멈춰를 말해 볼까요?',
          quizPromptKo: '빨간 불에 멈출 때 영어로 무엇일까요?',
          routinePromptKo: '멈춰는 영어로,'
        }
      ],
      phonicsA: [
        { word: 'go', display: 'Go', ko: '출발', answer: 'G', choices: ['G', 'S', 'B'] },
        { word: 'sled', display: 'Sled', ko: '썰매', answer: 'S', choices: ['S', 'G', 'H'] }
      ],
      dialogs: [
        {
          color: 'blue',
          promptParts: [
            { text: 'Ride a sled!', lang: 'en-US' },
            { text: '썰매에 타 볼까요? 썰매는 영어로,', lang: 'ko-KR' },
            { text: 'Sled!', lang: 'en-US' }
          ],
          cardEn: 'Sled!',
          cardKo: '썰매!',
          praiseParts: [
            { text: 'Ride a sled!', lang: 'en-US' },
            { text: '이제 출발할 준비 됐어요!', lang: 'ko-KR' }
          ]
        },
        {
          color: 'green',
          promptParts: [
            { text: 'Ready, set, go!', lang: 'en-US' },
            { text: '초록 불이에요! 출발은 영어로,', lang: 'ko-KR' },
            { text: 'Go!', lang: 'en-US' }
          ],
          cardEn: 'Go!',
          cardKo: '출발!',
          praiseParts: [
            { text: 'Go, go, go!', lang: 'en-US' },
            { text: '신나게 잘 출발했어요!', lang: 'ko-KR' }
          ]
        },
        {
          color: 'red',
          promptParts: [
            { text: 'Stop!', lang: 'en-US' },
            { text: '빨간 불이에요! 멈춰는 영어로,', lang: 'ko-KR' },
            { text: 'Stop!', lang: 'en-US' }
          ],
          cardEn: 'Stop!',
          cardKo: '멈춰!',
          praiseParts: [
            { text: 'Good job,', lang: 'en-US' },
            { text: '{name}!', lang: 'ko-KR' },
            { text: '출발과 멈춤을 아주 잘 지켰어요!', lang: 'ko-KR' }
          ]
        }
      ]
    },

    /* ==================== 9일차 ==================== */
    {
      day: 9,
      theme: '새해 인사',
      subtheme: '떡국·나이·인사말',
      teacherTip: '준비물: 복주머니 또는 고운 천. 복주머니를 두 손으로 주고받으며 Happy New Year와 Thank you를 인사해 보세요.',
      words: [
        {
          id: 'happy', en: 'happy', display: 'Happy', ko: '행복해', firstLetter: 'H', color: 'yellow',
          introKo: '웃음이 나고 행복할 때 영어로,',
          chantPhrase: 'Happy, happy, I am happy!',
          rhythmBeats: ['Happy!', 'Happy!', 'I am happy!'],
          soundCueKo: '환하게 웃으며 세 번 눌러 볼까요?',
          colorCueKo: '노란 칸을 세 번 두드리며 행복해를 말해 볼까요?',
          quizPromptKo: '기쁘고 행복하다는 뜻은 영어로 무엇일까요?',
          routinePromptKo: '행복해는 영어로,'
        },
        {
          id: 'newyear', en: 'New Year', display: 'New Year', ko: '새해', firstLetter: 'N', color: 'red',
          introKo: '새롭게 시작하는 새해는 영어로,',
          chantPhrase: 'Happy New Year!',
          rhythmBeats: ['Happy', 'New', 'Year!'],
          soundCueKo: '두 손을 모으고 세 번 눌러 볼까요?',
          colorCueKo: '빨간 칸을 세 번 두드리며 새해 인사를 해 볼까요?',
          quizPromptKo: '새해 복 많이 받으세요 할 때 새해는 영어로 무엇일까요?',
          routinePromptKo: '새해는 영어로,'
        },
        {
          id: 'thankyou', en: 'thank you', display: 'Thank you', ko: '고마워', firstLetter: 'T', color: 'green',
          introKo: '고마운 마음을 전할 때 영어로,',
          chantPhrase: 'Thank you, thank you!',
          rhythmBeats: ['Thank', 'you!', 'Thank you!'],
          soundCueKo: '고개를 꾸벅하며 세 번 눌러 볼까요?',
          colorCueKo: '초록 칸을 세 번 두드리며 고마워를 말해 볼까요?',
          quizPromptKo: '고마워요라는 인사는 영어로 무엇일까요?',
          routinePromptKo: '고마워는 영어로,'
        }
      ],
      phonicsA: [
        { word: 'happy', display: 'Happy', ko: '행복해', answer: 'H', choices: ['H', 'N', 'T'] },
        { word: 'thank you', display: 'Thank you', ko: '고마워', answer: 'T', choices: ['T', 'H', 'B'] }
      ],
      dialogs: [
        {
          color: 'red',
          promptParts: [
            { text: 'Happy New Year,', lang: 'en-US' },
            { text: '{name}!', lang: 'ko-KR' },
            { text: '새해 복 많이 받으세요! 따라 해 볼까요?', lang: 'ko-KR' },
            { text: 'Happy New Year!', lang: 'en-US' }
          ],
          cardEn: 'Happy New Year!',
          cardKo: '새해 복 많이 받으세요!',
          praiseParts: [
            { text: 'Happy New Year!', lang: 'en-US' },
            { text: '따뜻한 새해 인사, 정말 멋져요!', lang: 'ko-KR' }
          ]
        },
        {
          color: 'green',
          promptParts: [
            { text: 'Here is a gift for you!', lang: 'en-US' },
            { text: '복주머니 선물이에요. 고마워요는 영어로,', lang: 'ko-KR' },
            { text: 'Thank you!', lang: 'en-US' }
          ],
          cardEn: 'Thank you!',
          cardKo: '고마워요!',
          praiseParts: [
            { text: 'You are welcome!', lang: 'en-US' },
            { text: '고마워요를 아주 잘 말했어요!', lang: 'ko-KR' }
          ]
        },
        {
          color: 'yellow',
          promptParts: [
            { text: 'I am happy!', lang: 'en-US' },
            { text: '행복해요! 따라 해 볼까요?', lang: 'ko-KR' },
            { text: 'Happy!', lang: 'en-US' }
          ],
          cardEn: 'Happy!',
          cardKo: '행복해요!',
          praiseParts: [
            { text: 'Good job,', lang: 'en-US' },
            { text: '{name}!', lang: 'ko-KR' },
            { text: '행복한 새해 인사 시간이었어요!', lang: 'ko-KR' }
          ]
        }
      ]
    },

    /* ==================== 10일차 ==================== */
    {
      day: 10,
      theme: '우리 발표회',
      subtheme: '10일 돌아보기',
      teacherTip: '준비물: 그동안 쓴 구체물 바구니(손인형, 하얀 솜, 털모자, 복주머니). 한 사람씩 발표하고 모두가 Good job으로 칭찬해요.',
      words: [
        {
          id: 'hello', en: 'hello', display: 'Hello', ko: '안녕', firstLetter: 'H', color: 'yellow',
          introKo: '발표회 첫 인사, 안녕은 영어로,',
          chantPhrase: 'Hello, hello, hello!',
          rhythmBeats: ['Hello!', 'Hello!', 'Hello, everyone!'],
          soundCueKo: '신나게 인사하며 세 번 눌러 볼까요?',
          colorCueKo: '노란 칸을 세 번 두드리며 인사해 볼까요?',
          quizPromptKo: '반갑게 만날 때 하는 인사, 안녕은 영어로 무엇일까요?',
          routinePromptKo: '안녕은 영어로,'
        },
        {
          id: 'snow', en: 'snow', display: 'Snow', ko: '눈', firstLetter: 'S', color: 'white',
          introKo: '겨울에 내리는 하얀 눈은 영어로,',
          chantPhrase: 'White snow, cold snow!',
          rhythmBeats: ['Snow!', 'Snow!', 'White snow!'],
          soundCueKo: '눈이 내리듯 세 번 눌러 볼까요?',
          colorCueKo: '하얀 칸을 세 번 두드리며 눈을 말해 볼까요?',
          quizPromptKo: '하늘에서 내리는 하얀 눈은 영어로 무엇일까요?',
          routinePromptKo: '눈은 영어로,'
        },
        {
          id: 'hat', en: 'hat', display: 'Hat', ko: '모자', firstLetter: 'H', color: 'red',
          introKo: '따뜻하게 쓰는 모자는 영어로,',
          chantPhrase: 'Put on my warm hat!',
          rhythmBeats: ['Warm', 'hat!', 'Put on my hat!'],
          soundCueKo: '모자를 쓰며 세 번 눌러 볼까요?',
          colorCueKo: '빨간 칸을 세 번 두드리며 모자를 말해 볼까요?',
          quizPromptKo: '따뜻하게 머리에 쓰는 모자는 영어로 무엇일까요?',
          routinePromptKo: '모자는 영어로,'
        },
        {
          id: 'happy', en: 'happy', display: 'Happy', ko: '행복해', firstLetter: 'H', color: 'green',
          introKo: '10일 동안 함께해서 행복해요! 영어로,',
          chantPhrase: 'Happy, happy, good job!',
          rhythmBeats: ['Happy!', 'Happy!', 'Good job!'],
          soundCueKo: '박수 치며 세 번 눌러 볼까요?',
          colorCueKo: '초록 칸을 세 번 두드리며 행복해를 말해 볼까요?',
          quizPromptKo: '기쁘고 행복하다는 뜻은 영어로 무엇일까요?',
          routinePromptKo: '행복해는 영어로,'
        }
      ],
      phonicsA: [
        { word: 'snow', display: 'Snow', ko: '눈', answer: 'S', choices: ['S', 'H', 'G'] },
        { word: 'hat', display: 'Hat', ko: '모자', answer: 'H', choices: ['H', 'S', 'B'] }
      ],
      dialogs: [
        {
          color: 'yellow',
          promptParts: [
            { text: 'Hello,', lang: 'en-US' },
            { text: '{name}!', lang: 'ko-KR' },
            { text: '우리 발표회에 잘 왔어요! 인사해 볼까요?', lang: 'ko-KR' },
            { text: 'Hello!', lang: 'en-US' }
          ],
          cardEn: 'Hello!',
          cardKo: '안녕하세요!',
          praiseParts: [
            { text: 'Hello!', lang: 'en-US' },
            { text: '당당한 발표 시작이에요!', lang: 'ko-KR' }
          ]
        },
        {
          color: 'green',
          promptParts: [
            { text: 'Good job,', lang: 'en-US' },
            { text: '{name}!', lang: 'ko-KR' },
            { text: '10일 동안 정말 잘했어요! 함께 외쳐 볼까요?', lang: 'ko-KR' },
            { text: 'Good job!', lang: 'en-US' }
          ],
          cardEn: 'Good job!',
          cardKo: '잘했어요!',
          praiseParts: [
            { text: 'Good job!', lang: 'en-US' },
            { text: '우리 모두에게 큰 박수를 보내요!', lang: 'ko-KR' }
          ]
        },
        {
          color: 'blue',
          promptParts: [
            { text: 'Thank you! Bye,', lang: 'en-US' },
            { text: '{name}!', lang: 'ko-KR' },
            { text: '고마워요, 잘 가요! 마지막 인사를 해 볼까요?', lang: 'ko-KR' },
            { text: 'Bye, bye!', lang: 'en-US' }
          ],
          cardEn: 'Thank you! Bye!',
          cardKo: '고마워요! 안녕!',
          praiseParts: [
            { text: 'Bye, bye,', lang: 'en-US' },
            { text: '{name}!', lang: 'ko-KR' },
            { text: '겨울 계절학교 영어, 정말 멋지게 마쳤어요!', lang: 'ko-KR' }
          ]
        }
      ]
    }
  ];

  window.EN_COLORS = EN_COLORS;
  window.EN_ACTIVITY_META = EN_ACTIVITY_META;
  window.EN_DAYS = EN_DAYS;
})();
