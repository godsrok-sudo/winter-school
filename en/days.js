/* en/days.js  (담당: Antigravity)
 * 겨울 계절학교 영어 영역 1~2일차 자료 (2026-12-14 전체 구성 · 교차 검수 반영).
 * 하루 한 이야기(레오와 눈송이): 칠판 함께하기(아침) -> 학생 B(이어지는 아침) -> 학생 A(같은 날 오후/수업) -> 나누기.
 * 학생 C·D 교사 카드 4장은 그대로 유지. prompt 는 존댓말, frame 은 화면 글 전용.
 * 순수 영어 문장·문단은 { text, lang: 'en-US' }, 한·영 섞인 질문은 say 배열.
 * 학생 실명·학교명 금지, 일정 묻는 문장 금지, 시각 전용 안내 금지.
 */
(self.WS_DAYS = self.WS_DAYS || {}).en = {
  /* ==================== 1일차: 만나서 반가워 ==================== */
  1: {
    title: '만나서 반가워',
    words: [],
    board: {
      pose: 'hello',
      open: [
        '안녕! 나는 하늘 구름 마을에서 내려온 눈송이야.',
        '오늘은 새 학교 첫날에 친구 레오와 함께 보낸 하루를 영어로 들려줄게.'
      ],
      story: [],
      together: [
        {
          title: '아침 교문 앞 대화와 오늘 할 일',
          lines: [
            '오늘은 눈송이가 아침 교문에서 친구 레오를 만난 뒤, 교실에서 오후까지 함께 보낸 하루를 영어로 배워요.',
            { text: 'Leo: Good morning! Welcome to our school. I am Leo.', lang: 'en-US' },
            { text: 'Snow: Hi, Leo! I am excited to meet friends, but a little shy on my first day.', lang: 'en-US' },
            { text: 'Leo: Let us walk to our classroom together. I will show you your seat!', lang: 'en-US' },
            '먼저 아침 교문 대화로 함께 문제를 풀고 문장 만드는 법을 익힌 뒤, 이어지는 아침 교실과 오후 교실 대화를 각자 풀어 볼 거예요.'
          ]
        },
        {
          title: '함께 풀기 1 · 두 기분 짝짓기와 문맥 낱말 추론',
          paras: [
            { text: 'Snow: I am excited to meet friends, but a little shy on my first day.', lang: 'en-US' }
          ],
          q: '이 문장에서 눈송이의 두 기분과 까닭을 바르게 짝지은 것은 무엇인가요?',
          choices: [
            '친구를 만나 들뜨고 첫날이라 수줍어요.',
            '첫날이라 들뜨고 친구를 만나 수줍어요.',
            '친구를 만나 들뜨고 길이 멀어 수줍어요.'
          ],
          steps: [
            '먼저 문장 앞쪽의 기분과 까닭, 뒤쪽의 기분과 까닭을 나누어 들어 보세요.',
            '낯선 낱말은 뜻을 외워 맞추지 말고 앞뒤 단서로 추론해요. 처음 만나는 친구 앞이라 조심스럽다는 단서와 반대 마음을 잇는 but을 생각하면, shy는 신나기보다 수줍은 마음이라는 뜻으로 연결돼요.',
            '앞쪽은 친구를 만나 들뜸, 뒤쪽은 첫날이라 수줍음이므로 둘 다 맞는 보기를 찾아요.'
          ],
          answer: '친구를 만나 들뜨고 첫날이라 수줍어요.',
          why: '기분과 까닭이 둘씩 나올 때는 짝을 나누어 확인하고, 모르는 낱말은 앞뒤 단서로 뜻을 추론해요.',
          pair: 'A1·A2·A5·A9, B1·B2·B5·B7'
        },
        {
          title: '함께 풀기 2 · 알맞은 대답 고르기',
          paras: [
            { text: 'Leo: Good morning! How are you today?', lang: 'en-US' }
          ],
          q: '아침 교문에서 레오가 안부를 물었을 때 눈송이의 대답으로 알맞은 것은 무엇인가요?',
          choices: [
            { text: 'I am great, thank you!', lang: 'en-US' },
            { text: 'Good night, Leo!', lang: 'en-US' },
            { text: 'See you tomorrow!', lang: 'en-US' }
          ],
          steps: [
            '레오가 아침 인사를 한 뒤 안부를 물었는지 먼저 확인해 보세요.',
            '대화가 시작되는 상황인지 끝나는 상황인지 따져, 안부에 답하는 표현을 골라요.'
          ],
          answer: { text: 'I am great, thank you!', lang: 'en-US' },
          why: '앞사람이 묻는 말과 대화 상황을 파악하면 빈칸이나 이어질 대답을 정확히 고를 수 있어요.',
          pair: 'A3·A6·A10·A11, B3·B8·B9'
        },
        {
          title: '함께 풀기 3 · 사건 순서 배열하기',
          paras: [
            { text: 'Leo: Good morning! Welcome to our school. I am Leo.', lang: 'en-US' },
            { text: 'Leo: Let us walk to our classroom together. I will show you your seat!', lang: 'en-US' }
          ],
          q: '아침 교문 대화에서 레오가 한 말을 순서대로 바르게 배열한 것은 무엇인가요?',
          choices: [
            '인사, 이름 말하기, 교실로 가자고 제안하기',
            '이름 말하기, 인사, 교실로 가자고 제안하기',
            '교실로 가자고 제안하기, 인사, 이름 말하기'
          ],
          steps: [
            '레오가 먼저 인사하고, 자기 이름을 말한 뒤, 교실로 함께 가자고 했어요. 들은 순서대로 세 행동을 짧게 붙여 말해 보세요.',
            '첫째는 인사, 둘째는 이름 말하기, 셋째는 교실로 가자고 제안하기예요. 제안한 일은 실제로 한 일과 구별해 적어요.'
          ],
          answer: '인사, 이름 말하기, 교실로 가자고 제안하기',
          why: '대화 순서를 맞힐 때는 처음부터 끝까지 나온 행동을 짧게 묶어 차례로 세워야 헷갈리지 않아요.',
          pair: 'A4, B4·B10'
        },
        {
          title: '함께 풀기 4 · 기분 문장 만들기와 맥락 쓰기',
          paras: [
            '오늘 만드는 기분 문장은 주어, be동사, 기분, 덧붙이는 말 순서로 놓아요.'
          ],
          q: '「나는 친구들을 만나서 기뻐요.」를 영어로 바르게 만든 문장은 무엇인가요?',
          choices: [
            { text: 'I am happy to meet friends.', lang: 'en-US' },
            { text: 'I happy am to meet friends.', lang: 'en-US' },
            { text: 'I am to meet friends happy.', lang: 'en-US' }
          ],
          steps: [
            '기분 문장에서는 주어 바로 뒤에 be동사를 놓고, 그다음 기분을 나타내는 낱말을 이어 놓아요.',
            '덧붙이는 말은 기분 뒤에 놓아요. 글 속 답을 자판으로 칠 때도 앞뒤 문맥을 먼저 확인해요.'
          ],
          answer: { text: 'I am happy to meet friends.', lang: 'en-US' },
          why: '기분 문장에서는 주어 뒤에 be동사와 상태를 먼저 세우면 헷갈리는 자리도 바르게 조립할 수 있어요.',
          pair: 'A7·A8, B6'
        },
        {
          title: '행동 문장 만들기 시범',
          lines: [
            '기분이 아니라 행동을 말할 때는 be동사 대신 행동 낱말을 바로 놓아요.',
            { text: 'We read together today.', lang: 'en-US' },
            '주어 we 뒤에 read처럼 행동 낱말을 놓고, together와 today로 함께하는 모습과 때를 차례로 덧붙여요.',
            '이제 아침 교문에서 만난 레오와 눈송이의 이어지는 교실 이야기를 각자 풀어 볼 거예요.'
          ],
          pair: 'A12'
        }
      ],
      share: '오늘 푼 영어 문제나 만든 문장을 친구들에게 들려줄래요?',
      close: [
        '오늘 같이 영어 인사해 줘서 고마워. 내일 또 만나!',
        { text: 'Bye, bye!', lang: 'en-US' }
      ],
      draw: '눈송이가 새 학교에서 친구 레오와 인사하는 장면을 그려 줄래요?'
    },
    texts: [
      {
        title: '오후 교실 · 레오와의 작별 약속',
        kind: '대화',
        paras: [
          { text: 'Leo: Good afternoon, Snow! You did great on your first day. How do you feel now?', lang: 'en-US' },
          { text: 'Snow: I am still tired from my long trip, but I feel glad because you and everyone are kind.', lang: 'en-US' },
          { text: "Leo: Oh, it is five o'clock now! I have to go home before dark. Snow: Already? Thank you for helping me today. Let us talk again tomorrow!", lang: 'en-US' }
        ]
      },
      {
        title: '아침 교실 · 레오의 자리 안내',
        kind: '대화',
        paras: [
          { text: 'Leo: Welcome to our classroom, Snow! Please sit next to me. Where are you from?', lang: 'en-US' },
          { text: 'Snow: Thanks, Leo! I came from a winter cloud far away. I am nervous on my first day, and tired from the long trip.', lang: 'en-US' },
          { text: 'Leo: Do not worry! Let us read a fun story together before class. Snow: Thank you, Leo! Now I feel calm and cheerful.', lang: 'en-US' }
        ]
      }
    ],
    teacher: [
      {
        kind: 'step',
        title: 'Knock, knock! 문 두드리기',
        min: 4,
        goal: '교실 문을 두드리면 문이 열리고 레오가 영어로 인사하는 원인과 결과를 경험해요.',
        effect: '첫째는 똑똑 문 두드리는 소리와 Knock, knock, 둘째는 문 열리는 소리와 Hello, 셋째는 종소리와 함께 레오가 나와 Hello! I am Leo.라고 인사해요.',
        talkC: '학생 C, 레오네 교실 문이에요. 책상이나 칸을 두드리며 Hello 라고 해야지.',
        talkD: '학생 D, 문 두드리는 소리 뒤에 문이 열리고 레오 인사가 들려요. 따라 해 보세요. Hello.',
        expectC: '책상이나 칸을 두드리고 문이 열릴 때 반응하거나 Hello를 말해요.',
        expectD: '똑똑 소리 뒤 문 열림 소리와 Hello 인사를 기다려 듣고 따라 말해요.',
        other: '다른 학생은 결과를 함께 들어요. 원하면 손을 흔들어도 돼요.',
        easy: '교사가 1·2단계를 누르고 마지막 3단계만 학생과 함께 눌러 레오 인사를 들어요.',
        more: '한 번 두드린 뒤 소리가 끝나기를 기다렸다가 다음 단계를 눌러요. 학생 C와 학생 D가 번갈아 2~3판 천천히 하면 약 4~5분이에요. 원하지 않으면 되풀이하지 않아요.',
        none: '5초 기다린 뒤 교사가 먼저 문을 두드려 들려주고, 학생이 받아들일 때만 손을 잡아 함께 한 번 짚어요.',
        model: '레오네 교실 문 앞에 왔어요. 문을 두드려 봐요.',
        prompt: '따라 해 보세요. Hello.',
        pad: '문 두드리기',
        art: { shape: 'door', state: 0 },
        steps: [
          { sfx: 'knock', art: { shape: 'hand', n: 1 }, say: { text: 'Knock, knock!', lang: 'en-US' } },
          { sfx: 'open', art: { shape: 'door', state: 1 }, say: { text: 'Hello!', lang: 'en-US' } },
          { sfx: 'chime', art: { shape: 'leo' }, say: { text: 'Hello! I am Leo.', lang: 'en-US' } }
        ]
      },
      {
        kind: 'step',
        title: '레오와 책 한 쪽씩 넘기기',
        min: 5,
        rest: true,
        goal: '레오와 교실에서 책을 한 쪽씩 넘기며 차례 주고받기와 이야기 완성을 경험해요.',
        effect: '첫째와 둘째는 책장 넘기는 소리와 펼친 책 그림, 셋째는 종소리와 레오의 Good job, friend! 말이 나와요.',
        talkC: '학생 C, 레오와 책을 넘겨요. Book 이라고 해야지.',
        talkD: '학생 D, 책장 넘기는 소리가 두 번 난 뒤 레오가 칭찬해요. 따라 해 보세요. Book.',
        expectC: '책장 소리에 맞춰 두드리거나 Book, Good job을 따라 말해요.',
        expectD: '책장 넘기는 소리를 순서대로 듣고 세 번째 종소리를 예상하며 따라 말해요.',
        other: '다른 학생은 결과를 함께 들어요. 원하면 손을 흔들어도 돼요.',
        easy: '책 펼치는 첫째 소리만 듣고 차례를 주고받아요.',
        more: '학생 C와 학생 D가 번갈아 2~3판 천천히 하면 약 4~5분이에요. 원하지 않으면 되풀이하지 않아요.',
        none: '교사가 천천히 한 쪽씩 넘기며 책장 소리를 들려주고, 원치 않으면 듣기만으로 마쳐요.',
        model: '교실에 들어왔어요. 레오와 책을 한 쪽씩 넘겨요.',
        prompt: '따라 해 보세요. Book.',
        pad: '책 한 쪽 넘기기',
        art: { shape: 'book', state: 0 },
        steps: [
          { sfx: 'page', art: { shape: 'book', state: 1 }, say: { text: 'Open the book!', lang: 'en-US' } },
          { sfx: 'page', art: { shape: 'book', state: 1 }, say: { text: 'One page! Let\'s read.', lang: 'en-US' } },
          { sfx: 'chime', art: { shape: 'leo' }, say: { text: 'Good job, friend!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'choose',
        title: 'Hello와 Bye 고르기',
        min: 4,
        goal: '만날 때 인사 Hello와 헤어질 때 인사 Bye 중 듣고 싶은 쪽을 스스로 골라요.',
        effect: '왼쪽 Hello를 누르면 문 열리는 소리와 아침 인사가, 오른쪽 Bye를 누르면 맑은 종소리와 작별 인사가 나와요.',
        talkC: '학생 C, 만나는 Hello와 헤어지는 Bye가 있어요. 고르고 싶은 쪽을 짚거나 Bye, bye 라고 해야지.',
        talkD: '학생 D, 첫째는 만날 때 Hello, 둘째는 헤어질 때 Bye예요. 듣고 싶은 인사를 말하거나 손짓으로 알려 주세요.',
        expectC: '두 칸 중 원하는 쪽을 짚거나 Hello, Bye 중 하나를 말해요.',
        expectD: '두 인사를 차례로 듣고 원하는 쪽을 말하거나 고개·손짓으로 골라요.',
        other: '다른 학생은 결과를 함께 들어요. 원하면 손을 흔들어도 돼요.',
        easy: '두 인사를 한 번씩 들어 보고 먼저 반응한 쪽을 한 번 더 들려줘요.',
        more: '학생이 고른 인사에 맞춰 아침이면 반갑게 손 들기, 헤어짐이면 손 흔들기를 함께해요.',
        none: '두 말을 차례로 들려주고 기다려요. 말이나 평소 신호로 선택을 확인하지 못하면 시범으로 들려줘요. 학생이 골랐다고 기록하지 않아요.',
        model: '아침에 만나는 Hello와 집에 가는 Bye가 있어요. 하나를 골라요.',
        prompt: 'Hello, bye. 하나를 말해 보세요.',
        art: { shape: 'leo' },
        options: [
          { pad: 'Hello 인사 듣기', sfx: 'open', art: { shape: 'sun' }, say: { text: 'Hello! Good morning!', lang: 'en-US' } },
          { pad: 'Bye 인사 듣기', sfx: 'chime', art: { shape: 'door', state: 0 }, say: { text: 'Bye, bye! See you!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'step',
        title: '손 흔들어 Bye, 더·그만',
        min: 4,
        goal: '레오와 헤어지며 손을 더 흔들지 그만할지 스스로 결정해 표현해요.',
        effect: '더 칸을 누를 때마다 첫째와 둘째는 반짝 소리와 Bye, Leo, Bye, bye, friend가 나오고, 셋째는 종소리와 See you tomorrow가 나와요. 그 뒤에는 마지막 인사를 다시 듣고, 그만 칸을 누르면 활동을 마쳐요.',
        talkC: '학생 C, 손을 흔들며 Bye 라고 해야지. 더 하고 싶으면 더, 멈추고 싶으면 그만이라고 해야지.',
        talkD: '학생 D, 손을 한 번 더 흔들거나 그만할 수 있어요. 따라 해 보세요. Bye.',
        expectC: '손을 흔들며 더 칸을 누르거나, 멈추고 싶을 때 그만을 짚거나 말해요.',
        expectD: '소리를 듣고 Bye를 따라 말하고, 쉬고 싶을 때 그만이나 고개 젓기로 표현해요.',
        other: '다른 학생은 결과를 함께 들어요. 원하면 손을 흔들어도 돼요.',
        easy: '한 번만 손을 흔들고 바로 그만 칸을 눌러 편안하게 마쳐요.',
        more: 'Bye, ... 하고 2초 기다려 학생이 Leo나 bye 끝말을 채운 뒤 스스로 그만을 고르게 해요.',
        none: '반응의 뜻을 확인하지 못하면 교사가 멈춰요. 그만·쉬기 신호가 분명했을 때만 쉬고 싶어 함으로 기록해요.',
        model: '오후가 되어 레오와 헤어져요. 손을 더 흔들거나 그만할 수 있어요.',
        prompt: '따라 해 보세요. Bye.',
        pad: '손 한 번 더 흔들기',
        art: { shape: 'door', state: 1 },
        steps: [
          { sfx: 'sparkle', art: { shape: 'hand', n: 1 }, say: { text: 'Bye, Leo!', lang: 'en-US' } },
          { sfx: 'sparkle', art: { shape: 'hand', n: 2 }, say: { text: 'Bye, bye, friend!', lang: 'en-US' } },
          { sfx: 'chime', art: { shape: 'leo' }, say: { text: 'See you tomorrow!', lang: 'en-US' } }
        ],
        stop: { pad: '그만', say: '그만할게요. 오늘 영어 활동이 끝났어요.' }
      }
    ],
    A: [
      { type: 'read', text: 0 },
      {
        type: 'choice',
        text: 0,
        para: 0,
        q: '아침 교문에서 레오를 만난 뒤, 두 친구가 교실에서 다시 이야기를 나눈 때는 언제인가요?',
        choices: [
          '이른 아침이에요.',
          '오후예요.',
          '한밤중이에요.',
          '새벽이에요.'
        ],
        answer: '오후예요.',
        hint: [
          '첫째 문단에서 레오가 건넨 첫인사를 확인해 보세요.',
          '첫인사와 셋째 문단의 시각을 함께 살펴보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 1,
        q: '둘째 문단에서 눈송이가 기쁘다고 말한 까닭은 무엇인가요?',
        choices: [
          '레오와 모두가 친절하게 대해 주어서',
          '구름 마을로 곧 돌아가게 되어서',
          '오늘 수업이 일찍 끝나서',
          '긴 여행이 아직 끝나지 않아서'
        ],
        answer: '레오와 모두가 친절하게 대해 주어서',
        hint: [
          '둘째 문단에서 기쁘다는 말 바로 뒤를 읽어 보세요.',
          '까닭을 이어 주는 말 뒤에 어떤 내용이 나오는지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '셋째 문단의 대화 끝에 레오가 이어서 할 대답으로 가장 알맞은 것은 무엇인가요?',
        choices: [
          { text: 'Sure! See you tomorrow, Snow!', lang: 'en-US' },
          { text: 'Good morning, Snow!', lang: 'en-US' },
          { text: 'Are you new here?', lang: 'en-US' },
          { text: 'My name is Leo.', lang: 'en-US' }
        ],
        answer: { text: 'Sure! See you tomorrow, Snow!', lang: 'en-US' },
        hint: [
          '셋째 문단 마지막에 눈송이가 무엇을 제안했는지 보세요.',
          '대화가 시작되는 상황인지 끝나는 상황인지, 마지막 문장을 근거로 판단해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '오후 교실 대화에서 일어난 일을 차례대로 바르게 적은 것은 무엇인가요?',
        choices: [
          '오후 인사, 하루 기분, 귀가 약속',
          '귀가 약속, 오후 인사, 하루 기분',
          '하루 기분, 귀가 약속, 오후 인사',
          '오후 인사, 귀가 약속, 하루 기분'
        ],
        answer: '오후 인사, 하루 기분, 귀가 약속',
        hint: [
          '세 문단의 내용을 처음부터 끝까지 차례로 떠올려 보세요.',
          '레오가 다섯 시라고 말한 장면이 어느 문단에 있는지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 1,
        q: '둘째 문단의 "kind"는 문맥상 어떤 뜻으로 쓰였나요?',
        say: [
          '둘째 문단의',
          { text: 'kind', lang: 'en-US' },
          '는 문맥상 어떤 뜻으로 쓰였나요?'
        ],
        choices: [
          '다정하고 친절한',
          '재미있고 유쾌한',
          '똑똑하고 부지런한',
          '씩씩하고 용감한'
        ],
        answer: '다정하고 친절한',
        hint: [
          '아침부터 교실 자리를 안내하고 도와준 레오의 태도와 연결해 보세요.',
          '남을 배려하고 따뜻하게 대하는 마음을 뜻하는 보기를 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '다음 날 레오가 우산을 빌려주었을 때 "Thank you for (빈칸) me."의 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '다음 날 레오가 우산을 빌려주었을 때',
          { text: 'Thank you for', lang: 'en-US' },
          '빈칸',
          { text: 'me.', lang: 'en-US' },
          '의 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'helping', lang: 'en-US' },
          { text: 'calling', lang: 'en-US' },
          { text: 'drawing', lang: 'en-US' },
          { text: 'finding', lang: 'en-US' }
        ],
        answer: { text: 'helping', lang: 'en-US' },
        hint: [
          '셋째 문단에서 눈송이가 레오에게 고마움을 전할 때 쓴 표현을 떠올려 보세요.',
          '우산을 빌려주어 도움을 준 상황에 어울리는 영어 낱말을 고르세요.'
        ]
      },
      {
        type: 'build',
        text: 0,
        para: 1,
        q: '대화 내용을 바탕으로 「레오와 모두가 눈송이에게 친절해요.」 뜻의 문장을 만들어 보세요.',
        blocks: [
          { text: 'leo and everyone', lang: 'en-US' },
          { text: 'are', lang: 'en-US' },
          { text: 'kind', lang: 'en-US' },
          { text: 'to snow', lang: 'en-US' }
        ],
        fullText: 'Leo and everyone are kind to Snow.',
        fullSay: { text: 'Leo and everyone are kind to Snow.', lang: 'en-US' },
        hint: [
          '함께하기에서 배운 대로 주어를 맨 앞에 두고 동사를 이어 보세요.',
          '누구에게 그런지 나타내는 말을 문장 끝에 놓아 보세요.'
        ]
      },
      {
        type: 'type',
        text: 0,
        para: 2,
        q: '셋째 문단에서 레오가 어두워지기 전에 돌아가야 할 곳을 영문 네 글자로 쳐 보세요.',
        say: '셋째 문단에서 레오가 어두워지기 전에 돌아가야 할 곳을 영문 네 글자로 쳐 보세요.',
        answer: 'home',
        answerSay: { text: 'Home', lang: 'en-US' },
        spell: '에이치, 오, 엠, 이. 네 글자예요.',
        first: { text: 'h', lang: 'en-US' },
        hint: [
          '셋째 문단에서 레오가 다섯 시가 되어 가야 한다는 곳을 찾아보세요.',
          '찾은 낱말을 입력하고, 철자가 어려우면 한 글자씩 듣기를 써 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 1,
        q: '둘째 문단에서 눈송이의 두 기분과 까닭을 모두 바르게 짝지은 것은 무엇인가요?',
        choices: [
          '긴 여행으로 피곤하지만 친절해서 기뻐요.',
          '친절해서 피곤하지만 긴 여행으로 기뻐요.',
          '긴 여행으로 피곤하지만 집에 가서 기뻐요.',
          '수업이 길어 피곤하지만 친절해서 기뻐요.'
        ],
        answer: '긴 여행으로 피곤하지만 친절해서 기뻐요.',
        hint: [
          '둘째 문단에서 서로 다른 두 기분과 까닭을 나누어 보세요.',
          '두 기분과 각각의 까닭이 모두 글과 일치하는 보기를 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '셋째 문단에서 눈송이가 "Already?"라고 말한 까닭과 이어진 행동은 무엇인가요?',
        say: [
          '셋째 문단에서 눈송이가',
          { text: 'Already?', lang: 'en-US' },
          '라고 말한 까닭과 이어진 행동은 무엇인가요?'
        ],
        choices: [
          '시간이 빨리 지나 아쉬워 내일을 약속해요.',
          '집에 가고 싶어서 레오를 먼저 보내요.',
          '시간을 잘못 알아서 교실에 혼자 남아요.',
          '레오가 늦게 와서 오늘 인사를 미뤄요.'
        ],
        answer: '시간이 빨리 지나 아쉬워 내일을 약속해요.',
        hint: [
          '셋째 문단의 시각, 감사 인사, 마지막 제안을 함께 살펴보세요.',
          '바로 앞에서 레오가 한 말과 눈송이의 마지막 제안을 연결해 보세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 0,
        para: 2,
        q: '다음 날 방과 후에 레오와 헤어지며 "See you (빈칸), Leo!"라고 말할 때 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '다음 날 방과 후에 레오와 헤어지며',
          { text: 'See you', lang: 'en-US' },
          '빈칸',
          { text: 'Leo!', lang: 'en-US' },
          '라고 말할 때 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'tomorrow', lang: 'en-US' },
          { text: 'yesterday', lang: 'en-US' },
          { text: 'classroom', lang: 'en-US' },
          { text: 'morning', lang: 'en-US' }
        ],
        answer: { text: 'tomorrow', lang: 'en-US' },
        hint: [
          '셋째 문단 끝에서 눈송이가 언제 다시 이야기하자고 했는지 떠올려 보세요.',
          '헤어지면서 다음 날을 기약할 때 쓰는 영어 낱말을 골라 보세요.'
        ]
      },
      {
        type: 'build',
        extra: true,
        text: 0,
        para: 2,
        q: '대화 끝 약속을 담아 「우리는 내일 다시 이야기해요.」 문장을 만들어 보세요.',
        blocks: [
          { text: 'we', lang: 'en-US' },
          { text: 'talk', lang: 'en-US' },
          { text: 'again', lang: 'en-US' },
          { text: 'tomorrow', lang: 'en-US' }
        ],
        fullText: 'We talk again tomorrow.',
        fullSay: { text: 'We talk again tomorrow.', lang: 'en-US' },
        hint: [
          '주어와 행동하는 말을 문장 앞쪽에 차례로 놓아 보세요.',
          '때를 나타내는 낱말을 문장 맨 끝에 두어 보세요.'
        ]
      }
    ],
    B: [
      { type: 'read', text: 1 },
      {
        type: 'choice',
        text: 1,
        para: 0,
        q: '아까 교문에서 만난 레오가 교실에 도착해 눈송이에게 한 일은 무엇인가요?',
        choices: [
          '옆자리를 안내하고 어디서 왔는지 물었어요.',
          '집에 갈 시간이라며 먼저 헤어지자고 했어요.',
          '교실 밖으로 나가자고 손을 흔들었어요.'
        ],
        answer: '옆자리를 안내하고 어디서 왔는지 물었어요.',
        hint: [
          '첫째 문단에서 레오가 어디에 앉으라고 했는지 들어 보세요.',
          '자리를 안내한 뒤 레오가 무엇을 물었는지 함께 떠올려 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '둘째 문단에서 눈송이가 긴장한 까닭은 무엇인가요?',
        choices: [
          '새 학교에서 맞는 첫날이어서',
          '레오의 이름을 아직 몰라서',
          '책을 챙겨 오지 못해서'
        ],
        answer: '새 학교에서 맞는 첫날이어서',
        hint: [
          '둘째 문단에서 긴장한다는 말 뒤에 이어지는 까닭을 들어 보세요.',
          '눈송이가 오늘을 어떤 날이라고 했는지 떠올려 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 0,
        q: '레오가 "Where are you from?" 하고 물었을 때 눈송이의 대답으로 알맞은 것은 무엇인가요?',
        say: [
          '레오가',
          { text: 'Where are you from?', lang: 'en-US' },
          '하고 물었을 때 눈송이의 대답으로 알맞은 것은 무엇인가요?'
        ],
        choices: [
          { text: 'From a winter cloud.', lang: 'en-US' },
          { text: 'In the morning.', lang: 'en-US' },
          { text: 'With a fun story.', lang: 'en-US' }
        ],
        answer: { text: 'From a winter cloud.', lang: 'en-US' },
        hint: [
          '레오가 어디에서 왔는지 물었다는 점을 떠올려 보세요.',
          '둘째 문단에서 눈송이가 출발한 곳을 말한 표현을 찾아보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        q: '아침 교실 대화에서 나온 말의 순서로 알맞은 것은 무엇인가요?',
        choices: [
          '자리 안내, 긴장 고백, 함께 읽자는 제안',
          '함께 읽자는 제안, 자리 안내, 긴장 고백',
          '긴장 고백, 함께 읽자는 제안, 자리 안내'
        ],
        answer: '자리 안내, 긴장 고백, 함께 읽자는 제안',
        hint: [
          '세 문단에서 나온 말을 처음부터 차례로 떠올려 보세요.',
          '레오가 수업 전에 함께 이야기를 읽자고 제안한 문단이 몇째인지 생각해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 2,
        q: '셋째 문단에서 눈송이가 말한 "calm"은 어떤 기분인가요?',
        say: [
          '셋째 문단에서 눈송이가 말한',
          { text: 'calm', lang: 'en-US' },
          '은 어떤 기분인가요?'
        ],
        choices: [
          '차분하고 편안한',
          '긴장되고 떨리는',
          '들뜨고 신나는'
        ],
        answer: '차분하고 편안한',
        hint: [
          '둘째 문단의 긴장된 기분과 셋째 문단의 기분이 어떻게 달라졌는지 들어 보세요.',
          '레오가 함께 이야기를 읽자고 한 뒤 가라앉은 마음을 골라 보세요.'
        ]
      },
      {
        type: 'type',
        text: 1,
        para: 0,
        q: '첫째 문단에서 교문에서 걸어온 레오가 눈송이를 환영하며 맞이한 곳은 어디인가요? 한글 두 글자로 쳐 보세요.',
        say: '첫째 문단에서 교문에서 걸어온 레오가 눈송이를 환영하며 맞이한 곳은 어디인가요? 한글 두 글자로 쳐 보세요.',
        answer: '교실',
        spell: '기역, 요. 시옷, 이, 리을. 교, 실.',
        first: '교',
        hint: [
          '첫째 문단에서 레오가 우리 어디에 온 것을 환영한다고 했는지 다시 들어 보세요.',
          '두 글자 낱말이에요. 어려우면 한 글자씩 듣기나 첫 글자 힌트를 써 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '둘째 문단에서 눈송이의 두 기분과 까닭을 바르게 연결한 것은 무엇인가요?',
        choices: [
          '여행으로 피곤하고 첫날이라 긴장해요.',
          '첫날이라 피곤하고 여행으로 긴장해요.',
          '여행으로 피곤하고 친구 없어 긴장해요.'
        ],
        answer: '여행으로 피곤하고 첫날이라 긴장해요.',
        hint: [
          '둘째 문단에서 기분을 말한 두 부분을 나누어 들어 보세요.',
          '각 기분 바로 뒤의 까닭을 차례대로 짝지어 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 2,
        q: '셋째 문단에서 레오의 제안과 그 뒤 눈송이의 마음 변화를 바르게 이은 것은 무엇인가요?',
        choices: [
          '함께 이야기를 읽자고 해 마음이 편해졌어요.',
          '혼자 쉬라고 해서 마음이 더 긴장됐어요.',
          '교실 밖으로 나가자고 해 피곤해졌어요.'
        ],
        answer: '함께 이야기를 읽자고 해 마음이 편해졌어요.',
        hint: [
          '셋째 문단에서 레오가 수업 전에 함께 하자고 한 일을 먼저 들어 보세요.',
          '그 말을 들은 뒤 눈송이의 마음이 어떻게 달라졌는지 연결해 보세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 1,
        para: 2,
        q: '다음 날 긴장한 새 친구를 달랠 때 "Do not (빈칸)!"의 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '다음 날 긴장한 새 친구를 달랠 때',
          { text: 'Do not', lang: 'en-US' },
          '빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'worry', lang: 'en-US' },
          { text: 'hurry', lang: 'en-US' },
          { text: 'sleep', lang: 'en-US' }
        ],
        answer: { text: 'worry', lang: 'en-US' },
        hint: [
          '셋째 문단 맨 처음에 레오가 긴장한 눈송이에게 한 말을 들어 보세요.',
          '불안한 친구를 안심시킬 때 쓰는 영어 낱말을 찾아보세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 1,
        q: '아침 교실 대화 전체의 내용으로 가장 알맞은 것은 무엇인가요?',
        choices: [
          '긴장한 눈송이를 레오가 자리로 안내해 안심시켜요.',
          '레오가 긴 여행을 마치고 구름 마을에 도착해요.',
          '눈송이가 레오와 헤어지며 오후에 만나자고 해요.'
        ],
        answer: '긴장한 눈송이를 레오가 자리로 안내해 안심시켜요.',
        hint: [
          '세 문단에서 두 친구의 대화가 어떻게 시작해 끝났는지 떠올려 보세요.',
          '처음의 긴장이 마지막에 어떻게 바뀌었는지 담은 보기를 고르세요.'
        ]
      }
    ]
  },

  /* ==================== 2일차: 눈이 와요 ==================== */
  2: {
    title: '눈이 와요',
    words: [],
    board: {
      pose: 'happy',
      open: [
        '안녕! 여행하는 눈송이가 오늘도 찾아왔어. 반가워!',
        '눈이 펑펑 내리는 오늘, 친구 레오와 함께한 겨울 학교 하루를 들려줄게.'
      ],
      story: [],
      together: [
        {
          title: '눈 오는 아침 준비와 오늘 할 일',
          lines: [
            '오늘은 눈송이가 아침에 레오와 겨울 준비를 한 뒤, 아침 도서관 방송과 과학 수업·점심 전 바깥 놀이를 함께하는 하루예요.',
            { text: 'Leo: On the desk, two mittens are ready. Both mittens are soft, but their colors are different.', lang: 'en-US' },
            { text: 'Snow: Outside it is snowy and icy. What should we wear?', lang: 'en-US' },
            { text: 'Leo: Put on warm boots for the snow and ice! Inside the hall it is bright and warm.', lang: 'en-US' },
            '먼저 아침 준비 이야기로 함께 문제를 풀고 문장 만드는 법을 익힌 뒤, 이어지는 도서관 방송과 과학 시간 이야기를 각자 풀어 볼 거예요.'
          ]
        },
        {
          title: '함께 풀기 1 · 두 대상 비교와 문맥 낱말 추론',
          paras: [
            { text: 'Both mittens are soft, but their colors are different.', lang: 'en-US' }
          ],
          q: '이 문장에서 책상 위 두 손모아장갑을 바르게 비교한 것은 무엇인가요?',
          choices: [
            '부드러운 점은 같고 색깔은 달라요.',
            '부드러운 점은 다르고 색깔은 같아요.',
            '부드러운 점과 색깔이 모두 같아요.'
          ],
          steps: [
            '먼저 둘 다 해당하는 말과 달라지는 말을 나누어 들어 보세요.',
            '낯선 낱말은 뜻을 외워 맞추지 말고 문장 속 두 정보를 나누어 추론해요. soft를 모르면 뒤쪽이 색깔 이야기라는 단서를 보고, 앞쪽 soft는 색이 아니라 장갑을 만지는 부드러운 느낌이라는 뜻으로 연결해요.',
            '같은 점은 부드러움이고 다른 점은 색깔이므로 두 조건이 모두 맞는 보기를 찾아요.'
          ],
          answer: '부드러운 점은 같고 색깔은 달라요.',
          why: '비교 문제에서는 같은 점과 다른 점을 나누어 확인하고, 모르는 낱말은 문장 속 단서로 뜻을 추론해요.',
          pair: 'A1·A2·A5·A10, B1·B2·B5'
        },
        {
          title: '함께 풀기 2 · 날씨 조건에 맞는 준비물',
          paras: [
            { text: 'Outside it is snowy and icy. Inside the hall it is bright and warm.', lang: 'en-US' }
          ],
          q: '눈과 얼음이 있는 바깥 조건에 모두 어울리는 준비물은 무엇인가요?',
          choices: [
            { text: 'warm boots for snow and ice', lang: 'en-US' },
            { text: 'thin sandals for hot sun', lang: 'en-US' },
            { text: 'light cap for warm hall', lang: 'en-US' }
          ],
          steps: [
            '먼저 바깥 조건 두 가지인 눈과 얼음, 그리고 실내 조건을 나누어 확인해요.',
            '보기마다 바깥의 두 조건에 모두 맞는지 따져 보아야 정확한 준비물을 고를 수 있어요.'
          ],
          answer: { text: 'warm boots for snow and ice', lang: 'en-US' },
          why: '준비물 문제에서는 날씨 조건을 하나씩 확인하고, 그 조건에 모두 맞는 표현을 골라야 해요.',
          pair: 'A3·A6·A11, B3·B7·B8·B9'
        },
        {
          title: '함께 풀기 3 · 사건 순서 배열하기',
          paras: [
            { text: 'Leo: On the desk, two mittens are ready. Both mittens are soft, but their colors are different.', lang: 'en-US' },
            { text: 'Snow: Outside it is snowy and icy. What should we wear?', lang: 'en-US' },
            { text: 'Leo: Put on warm boots for the snow and ice! Inside the hall it is bright and warm.', lang: 'en-US' }
          ],
          q: '눈 오는 아침 준비 장면에서 일어난 일을 순서대로 바르게 배열한 것은 무엇인가요?',
          choices: [
            '장갑 확인, 바깥 날씨 묻기, 장화 권하기',
            '바깥 날씨 묻기, 장갑 확인, 장화 권하기',
            '장갑 확인, 장화 권하기, 바깥 날씨 묻기'
          ],
          steps: [
            '먼저 장갑을 확인하고, 다음으로 바깥 날씨를 물은 뒤, 장화를 권했어요. 들은 순서대로 세 장면을 짧게 묶어 말해 보세요.',
            '첫째는 책상 위 장갑 확인, 둘째는 바깥 날씨 묻기, 셋째는 장화 권하기예요. 앞뒤 차례가 바뀌지 않은 보기를 골라요.'
          ],
          answer: '장갑 확인, 바깥 날씨 묻기, 장화 권하기',
          why: '활동 순서를 배열할 때는 문단마다 핵심 행동을 한 줄씩 뽑아 시간 차례로 세워야 정확해요.',
          pair: 'A4·A9, B4·B10'
        },
        {
          title: '함께 풀기 4 · 두 상태 잇는 문장 만들기',
          paras: [
            '두 상태를 이어 말할 때는 주어, be동사, 첫째 상태, and와 둘째 상태 순서로 놓아요.'
          ],
          q: '「복도는 밝고 따뜻해요.」를 영어로 바르게 만든 문장은 무엇인가요?',
          choices: [
            { text: 'The hall is bright and warm.', lang: 'en-US' },
            { text: 'The hall bright is and warm.', lang: 'en-US' },
            { text: 'The hall is and bright warm.', lang: 'en-US' }
          ],
          steps: [
            '주어 바로 뒤에 be동사를 놓아야 문장이 바르게 서요.',
            '두 상태를 잇는 and는 두 낱말 사이에 놓아요. 끝 문제에서는 글 속 안내를 새 상황에 적용해 판단해요.'
          ],
          answer: { text: 'The hall is bright and warm.', lang: 'en-US' },
          why: '동사의 자리와 두 상태를 잇는 말의 자리를 알면 헷갈리는 순서도 쉽게 맞힐 수 있어요.',
          pair: 'A7·A8, B6'
        },
        {
          title: '반대 내용을 잇는 대비 문장 시범',
          lines: [
            '서로 반대되는 두 내용을 한 문장으로 이을 때는 가운데에 but을 놓아요.',
            { text: 'The snow is cold, but the hall is warm.', lang: 'en-US' },
            '앞쪽에는 추운 눈 이야기를 놓고, but 뒤에 따뜻한 복도 이야기를 이어 붙여 대비를 드러내요.',
            '이제 아침 준비를 마친 레오와 눈송이의 도서관 가는 길과 과학 시간 이야기를 각자 풀어 볼 거예요.'
          ],
          pair: 'A12'
        }
      ],
      share: '오늘 읽은 눈 결정 이야기와 겨울 날씨 영어 표현을 친구들에게 들려줄래요?',
      close: [
        '하얀 눈 이야기를 함께 해서 즐거웠어. 내일 또 만나!',
        { text: 'Bye, bye!', lang: 'en-US' }
      ],
      draw: '가지가 여섯 개인 눈 결정과 눈 내리는 겨울 하늘을 그려 줄래요?'
    },
    texts: [
      {
        title: '과학 시간 눈 결정과 점심 전 바깥 놀이',
        kind: '설명글',
        paras: [
          { text: 'In science class, Leo and Snow study two snow crystals. Both crystals have six arms, but their shapes look different.', lang: 'en-US' },
          { text: 'Before lunch, Leo checks the weather outside. Outside it is cold and windy, so we put on warm coats and gloves.', lang: 'en-US' },
          { text: 'Inside the classroom it is warm and dry. After playing outside for ten minutes, Leo and Snow come back inside to rest.', lang: 'en-US' }
        ]
      },
      {
        title: '아침 날씨 방송과 레오와 도서관 가는 길',
        kind: '설명글',
        paras: [
          { text: 'Teacher: Good morning, students! Heavy snow is falling today, and the winter wind is very strong.', lang: 'en-US' },
          { text: 'Leo: Snow, the path to the library is icy and slippery. Let us walk slowly and wear warm gloves.', lang: 'en-US' },
          { text: 'Snow: Inside the library it is warm and quiet. Let us shake the snow off our coats and read a book, Leo.', lang: 'en-US' }
        ]
      }
    ],
    teacher: [
      {
        kind: 'step',
        title: '눈 내리기',
        min: 4,
        goal: '칸을 두드릴 때마다 눈 장면을 알리는 약속 소리가 나고 하얀 눈이 점점 쌓이는 변화를 경험해요.',
        effect: '눈 장면을 알리는 약속 소리 두 번 뒤 반짝 소리와 It is snowing이 나와요. 누를 때마다 눈송이 그림이 하나씩 늘어요.',
        talkC: '학생 C, 어제 배운 Hello, Leo! 오늘은 눈이 와요. 두드리며 Snow 라고 해야지.',
        talkD: '학생 D, 눈 장면을 알리는 약속 소리 두 번 뒤 반짝 소리와 It is snowing이 나와요. 따라 해 보세요. Snow.',
        expectC: '창문 칸을 두드리며 늘어나는 하얀 눈송이에 주목하거나 Snow를 말해요.',
        expectD: '눈 장면을 알리는 약속 소리 두 번 뒤 반짝 소리와 It is snowing을 기다려 듣고 따라 말해요.',
        other: '다른 학생은 결과를 함께 들어요. 원하면 손을 흔들어도 돼요.',
        easy: '교사가 1·2단계를 누르고 마지막 3단계만 학생과 함께 눌러 완성 소리를 들어요.',
        more: '소리가 끝난 뒤 다음 두드림을 이어 가며 White snow까지 말해 봐요. 학생 C와 학생 D가 번갈아 2~3판 천천히 하면 약 4~5분이에요. 원하지 않으면 되풀이하지 않아요.',
        none: '5초 기다린 뒤 교사가 한 번 눌러 눈 장면을 알리는 약속 소리를 들려주고, 받아들일 때만 손을 잡아 함께 짚어요.',
        model: 'Hello, Leo! 오늘은 눈이 와요. 하늘에서 눈이 내리게 해 봐요.',
        prompt: '따라 해 보세요. Snow.',
        pad: '눈 내리기',
        art: { shape: 'window' },
        steps: [
          { sfx: 'snow', art: { shape: 'snow', n: 1 }, say: { text: 'Snow!', lang: 'en-US' } },
          { sfx: 'snow', art: { shape: 'snow', n: 2 }, say: { text: 'White snow!', lang: 'en-US' } },
          { sfx: 'sparkle', art: { shape: 'snow', n: 3 }, say: { text: 'It is snowing!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'step',
        title: '장갑 한 짝씩 끼기',
        min: 5,
        rest: true,
        goal: '손모아장갑을 한 짝씩 끼어 두 손이 따뜻해지는 차례와 Warm 표현을 경험해요.',
        effect: '첫째는 부드러운 천 소리와 One mitten, 둘째는 두 짝을 다 끼며 Two mittens, 셋째는 반짝 소리와 함께 레오가 Warm! So warm!이라고 말해요.',
        talkC: '학생 C, 손모아장갑을 한 짝씩 껴요. 두 손이 따뜻해요, Warm 이라고 해야지.',
        talkD: '학생 D, 천 소리가 두 번 난 뒤 따뜻한 반짝 소리와 Warm이 들려요. 따라 해 보세요. Warm.',
        expectC: '장갑이 한 짝에서 두 짝으로 채워지는 변화를 보며 두드리거나 Warm을 말해요.',
        expectD: '천 소리 두 번 뒤 반짝 소리를 기다리고 두 손을 모아 보며 Warm을 따라 말해요.',
        other: '다른 학생은 결과를 함께 들어요. 원하면 두 손을 가볍게 모아도 돼요.',
        easy: '한 짝만 끼고 두 손을 모아 보며 Warm 한 낱말만 주고받아요.',
        more: '학생 C와 학생 D가 번갈아 2~3판 천천히 하면 약 4~5분이에요. 원하지 않으면 되풀이하지 않아요.',
        none: '강제로 손을 잡지 않고 교사가 소리를 들려주며 자기 손을 모아 따뜻한 동작을 시범 보여요.',
        model: '밖은 추워요. 레오처럼 손모아장갑을 한 짝씩 껴요.',
        prompt: '따라 해 보세요. Warm.',
        pad: '장갑 한 짝 끼기',
        art: { shape: 'hand', n: 2 },
        steps: [
          { sfx: 'cloth', art: { shape: 'mitten', n: 1 }, say: { text: 'One mitten!', lang: 'en-US' } },
          { sfx: 'cloth', art: { shape: 'mitten', n: 2 }, say: { text: 'Two mittens!', lang: 'en-US' } },
          { sfx: 'sparkle', art: { shape: 'leo' }, say: { text: 'Warm! So warm!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'choose',
        title: 'Mittens와 Hat 고르기',
        min: 4,
        goal: '눈 오는 날 쓰는 겨울 준비물 Mittens와 Hat 중 원하는 것을 스스로 골라요.',
        effect: '왼쪽 Mittens를 누르면 부드러운 천 소리와 Warm mittens가, 오른쪽 Hat을 누르면 반짝 소리와 Warm hat이 들려요.',
        talkC: '학생 C, 장갑 Mittens와 모자 Hat이 있어요. 고르고 싶은 쪽을 짚거나 Hat 이라고 해야지.',
        talkD: '학생 D, 첫째는 장갑 Mittens, 둘째는 모자 Hat이에요. 듣고 싶은 쪽을 말하거나 손짓으로 알려 주세요.',
        expectC: '두 준비물 칸 중 원하는 쪽을 짚거나 Mittens, Hat을 말해요.',
        expectD: '두 소리를 듣고 원하는 준비물 이름을 말하거나 고개·손짓으로 골라요.',
        other: '다른 학생은 결과를 함께 들어요. 원하면 손을 흔들어도 돼요.',
        easy: '두 칸을 한 번씩 눌러 탐색하고 먼저 웃거나 반응한 쪽을 한 번 더 들어요.',
        more: '학생 C가 고른 뒤 학생 D도 원하는 준비물을 골라요. 같은 것을 골라도 받아요.',
        none: '두 말을 차례로 들려주고 기다려요. 말이나 평소 신호로 선택을 확인하지 못하면 시범으로 들려줘요. 학생이 골랐다고 기록하지 않아요.',
        model: '눈 오는 날 쓰는 Mittens와 Hat이 있어요. 하나를 골라요.',
        prompt: 'Mittens, hat. 하나를 말해 보세요.',
        art: { shape: 'snow', n: 1 },
        options: [
          { pad: 'Mittens 고르기', sfx: 'cloth', art: { shape: 'mitten', n: 2 }, say: { text: 'Warm mittens!', lang: 'en-US' } },
          { pad: 'Hat 고르기', sfx: 'sparkle', art: { shape: 'hat' }, say: { text: 'Warm hat!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'step',
        title: 'Walk slowly, 도서관으로',
        min: 4,
        goal: '눈길을 천천히 한 걸음씩 걸어 도서관에 닿고, 더 걷기와 그만 쉬기를 스스로 정해요.',
        effect: '더 칸을 누를 때마다 천천히 눈 밟는 소리와 Walk slowly가 나오고, 세 번 걸으면 종소리와 함께 따뜻한 도서관에 도착해요. 도서관에 닿은 뒤에는 도착 말을 다시 들어요. 그만 칸을 누르면 활동을 마쳐요.',
        talkC: '학생 C, 눈길을 천천히 한 번 톡! Walk slowly 라고 해야지. 멈추고 싶으면 그만이라고 해야지.',
        talkD: '학생 D, 천천히 눈 밟는 소리 뒤에 따뜻한 도서관에 닿아요. 한 걸음 더 걷거나 그만할 수 있어요.',
        expectC: '느린 박자에 맞춰 더 칸을 누르거나 무릎을 천천히 두드리고, 원할 때 그만을 골라요.',
        expectD: '발걸음 소리를 듣고 Walk slowly를 따라 말하며, 쉬고 싶을 때 그만을 표현해요.',
        other: '다른 학생은 결과를 함께 들어요. 원하면 천천히 박자를 맞춰도 돼요.',
        easy: '한 걸음만 천천히 듣고 바로 그만 칸을 눌러 편안하게 마무리해요.',
        more: '세 걸음을 천천히 채워 도서관 도착 종소리를 들은 뒤, 스스로 그만을 눌러 끝내요.',
        none: '반응의 뜻을 확인하지 못하면 교사가 멈춰요. 그만·쉬기 신호가 분명했을 때만 쉬고 싶어 함으로 기록해요.',
        model: '레오와 눈길을 천천히 걸어 도서관에 가요. 한 걸음 더 걷거나 그만할 수 있어요.',
        prompt: '따라 해 보세요. Walk slowly.',
        pad: '한 걸음 더 걷기',
        art: { shape: 'path', state: 0 },
        steps: [
          { sfx: 'step', art: { shape: 'path', state: 1 }, say: { text: 'Walk slowly.', lang: 'en-US' } },
          { sfx: 'step', art: { shape: 'path', state: 3 }, say: { text: 'Walk slowly. Good job!', lang: 'en-US' } },
          { sfx: 'chime', art: { shape: 'library' }, say: { text: 'Warm library! We are here.', lang: 'en-US' } }
        ],
        stop: { pad: '그만', say: '그만할게요. 오늘 영어 활동이 끝났어요.' }
      }
    ],
    A: [
      { type: 'read', text: 0 },
      {
        type: 'choice',
        text: 0,
        para: 0,
        q: '아침 준비를 마친 뒤 과학 시간에 레오와 눈송이가 살펴본 두 눈 결정을 바르게 비교한 것은 무엇인가요?',
        choices: [
          '가지 수는 같고 모양은 달라요.',
          '가지 수는 다르고 모양은 같아요.',
          '가지 수와 모양이 모두 같아요.',
          '가지 수와 모양이 모두 달라요.'
        ],
        answer: '가지 수는 같고 모양은 달라요.',
        hint: [
          '가지 수와 모양에 관한 말을 따로 확인해 보세요.',
          '같은 점과 다른 점을 하나씩 정리한 뒤 보기와 비교해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 1,
        q: '글에서 바깥 날씨와 교실 안을 바르게 설명한 것은 무엇인가요?',
        choices: [
          '밖은 춥고 바람 불고, 안은 보송해요.',
          '밖은 춥고 바람 없고, 안은 보송해요.',
          '밖은 춥고 바람 불고, 안은 축축해요.',
          '밖은 춥고 바람 없고, 안은 축축해요.'
        ],
        answer: '밖은 춥고 바람 불고, 안은 보송해요.',
        hint: [
          '둘째 문단의 바깥 날씨와 셋째 문단의 교실 안을 나누어 보세요.',
          '보기마다 바람 유무와 교실 안 상태가 모두 맞는지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 1,
        q: '둘째 문단에서 점심 전에 나가기 위해 레오와 눈송이가 챙긴 두 준비물은 무엇인가요?',
        choices: [
          { text: 'warm coats and gloves', lang: 'en-US' },
          { text: 'warm hats and scarves', lang: 'en-US' },
          { text: 'warm coats and hats', lang: 'en-US' },
          { text: 'warm boots and gloves', lang: 'en-US' }
        ],
        answer: { text: 'warm coats and gloves', lang: 'en-US' },
        hint: [
          '둘째 문단에서 바깥이 춥고 바람 분다는 말 뒤를 읽어 보세요.',
          '준비물 두 가지가 모두 글과 일치하는 보기를 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '글에서 레오와 눈송이가 한 활동을 시간 순서대로 바르게 적은 것은 무엇인가요?',
        choices: [
          '눈 결정 관찰, 날씨 확인, 바깥 놀이',
          '바깥 놀이, 눈 결정 관찰, 날씨 확인',
          '날씨 확인, 눈 결정 관찰, 바깥 놀이',
          '눈 결정 관찰, 바깥 놀이, 날씨 확인'
        ],
        answer: '눈 결정 관찰, 날씨 확인, 바깥 놀이',
        hint: [
          '세 문단에서 과학 시간, 점심 전, 놀이 뒤 순서를 떠올려 보세요.',
          '레오가 바깥 날씨를 확인한 때가 몇째 문단인지 살펴보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '셋째 문단의 "rest"는 문맥상 어떤 뜻으로 쓰였나요?',
        say: [
          '셋째 문단의',
          { text: 'rest', lang: 'en-US' },
          '는 문맥상 어떤 뜻으로 쓰였나요?'
        ],
        choices: [
          '쉬다',
          '달리다',
          '그리다',
          '청소하다'
        ],
        answer: '쉬다',
        hint: [
          '밖에서 십 분 동안 놀고 난 뒤 교실로 돌아온 이유를 생각해 보세요.',
          '추운 밖에서 놀다 따뜻한 교실로 들어와 무엇을 할지 떠올려 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 1,
        q: '내일도 날씨가 추울 때 레오에게 "(빈칸) your warm coat."라고 권하려 해요. 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '내일도 날씨가 추울 때 레오에게',
          '빈칸',
          { text: 'your warm coat.', lang: 'en-US' },
          '라고 권하려 해요. 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'Put on', lang: 'en-US' },
          { text: 'Take off', lang: 'en-US' },
          { text: 'Look for', lang: 'en-US' },
          { text: 'Wake up', lang: 'en-US' }
        ],
        answer: { text: 'Put on', lang: 'en-US' },
        hint: [
          '둘째 문단에서 외투와 장갑을 챙길 때 쓴 두 낱말 표현을 떠올려 보세요.',
          '추운 날 옷을 입으라고 권하는 영어 표현을 골라 보세요.'
        ]
      },
      {
        type: 'build',
        text: 0,
        para: 1,
        q: '글 내용을 바탕으로 「바깥 날씨는 춥고 바람이 불어요.」 뜻의 문장을 만들어 보세요.',
        blocks: [
          { text: 'the weather', lang: 'en-US' },
          { text: 'is', lang: 'en-US' },
          { text: 'cold', lang: 'en-US' },
          { text: 'and windy', lang: 'en-US' }
        ],
        fullText: 'The weather is cold and windy.',
        fullSay: { text: 'The weather is cold and windy.', lang: 'en-US' },
        hint: [
          '주어와 동사를 문장 앞쪽에 차례로 놓아 보세요.',
          '두 가지 날씨 상태를 이어 주는 말이 뒤쪽에 와요.'
        ]
      },
      {
        type: 'type',
        text: 0,
        para: 2,
        q: '셋째 문단에서 "cold"와 반대 뜻으로 교실 안을 설명한 영어 낱말을 네 글자로 쳐 보세요.',
        say: [
          '셋째 문단에서',
          { text: 'cold', lang: 'en-US' },
          '와 반대 뜻으로 교실 안을 설명한 영어 낱말을 네 글자로 쳐 보세요.'
        ],
        answer: 'warm',
        answerSay: { text: 'Warm', lang: 'en-US' },
        spell: '더블유, 에이, 알, 엠. 네 글자예요.',
        first: { text: 'w', lang: 'en-US' },
        hint: [
          '셋째 문단 첫 문장에서 교실 안의 온도를 나타내는 말을 찾아보세요.',
          '찾은 낱말을 입력하고, 철자가 어려우면 한 글자씩 듣기를 써 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '셋째 문단에서 바깥 놀이 시간과 그 뒤의 행동을 바르게 짝지은 것은 무엇인가요?',
        choices: [
          '십 분 동안 놀고 교실로 돌아와 쉬어요.',
          '오 분 동안 놀고 교실로 돌아와 쉬어요.',
          '십 분 동안 놀고 과학실로 이동해요.',
          '이십 분 동안 놀고 도서관에 가요.'
        ],
        answer: '십 분 동안 놀고 교실로 돌아와 쉬어요.',
        hint: [
          '셋째 문단 둘째 문장에서 숫자와 돌아가는 장소를 함께 찾아보세요.',
          '놀이 시간과 돌아온 뒤 행동이 모두 글과 맞는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '글 전체의 내용과 모두 일치하는 설명은 어느 것인가요?',
        choices: [
          '두 결정은 가지가 여섯이고 밖은 추워요.',
          '두 결정은 모양이 같고 밖은 바람 없어요.',
          '두 결정은 가지가 여섯이고 안은 축축해요.',
          '두 결정은 모양이 다르고 안이 더 추워요.'
        ],
        answer: '두 결정은 가지가 여섯이고 밖은 추워요.',
        hint: [
          '첫째 문단의 눈 결정 특징과 둘째·셋째 문단 날씨를 함께 떠올려 보세요.',
          '앞뒤 두 사실이 모두 글과 맞는 보기 하나를 가려 보세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 0,
        para: 1,
        q: '점심 전에 바깥으로 나가려는 친구에게 해 줄 영어 말로 알맞은 것은 무엇인가요?',
        choices: [
          { text: 'Put on your warm coat and gloves.', lang: 'en-US' },
          { text: 'Take off your coat before lunch.', lang: 'en-US' },
          { text: 'Open the window for fresh wind.', lang: 'en-US' },
          { text: 'Stay outside for one hour.', lang: 'en-US' }
        ],
        answer: { text: 'Put on your warm coat and gloves.', lang: 'en-US' },
        hint: [
          '둘째 문단에서 레오와 눈송이가 나가기 전에 챙긴 두 물건을 찾아보세요.',
          '바깥 날씨 조건과 두 준비물이 함께 담긴 말을 골라 보세요.'
        ]
      },
      {
        type: 'build',
        extra: true,
        text: 0,
        q: '글 내용을 바탕으로 「바깥 날씨는 춥지만 교실 안은 따뜻해요.」 뜻의 대비 문장을 만들어 보세요.',
        blocks: [
          { text: 'the weather is cold', lang: 'en-US' },
          { text: 'but', lang: 'en-US' },
          { text: 'the classroom is', lang: 'en-US' },
          { text: 'warm', lang: 'en-US' }
        ],
        fullText: 'The weather is cold, but the classroom is warm.',
        fullSay: { text: 'The weather is cold, but the classroom is warm.', lang: 'en-US' },
        hint: [
          '바깥 날씨를 말한 뒤 반대 내용을 잇는 낱말을 가운데에 놓아 보세요.',
          '교실 안이 어떤지 나타내는 두 블록을 문장 뒤쪽에 차례로 놓아 보세요.'
        ]
      }
    ],
    B: [
      { type: 'read', text: 1 },
      {
        type: 'choice',
        text: 1,
        para: 0,
        q: '아침에 레오와 겨울 준비를 한 뒤 들은 학교 날씨 방송과 맞는 설명은 어느 것인가요?',
        choices: [
          '눈이 많이 내리고, 바람이 세게 불어요.',
          '눈이 많이 내리고, 바람이 거의 없어요.',
          '눈이 그쳤고, 바람이 세게 불어요.'
        ],
        answer: '눈이 많이 내리고, 바람이 세게 불어요.',
        hint: [
          '첫째 문단에서 눈과 바람의 상태를 나누어 들어 보세요.',
          '보기마다 눈과 바람이 모두 방송과 맞는지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '둘째 문단에서 레오가 천천히 걷자고 한 까닭은 무엇인가요?',
        choices: [
          '길이 얼어서 미끄럽기 때문이에요.',
          '길에 사람과 차가 너무 많기 때문이에요.',
          '눈이 녹아 물웅덩이가 깊기 때문이에요.'
        ],
        answer: '길이 얼어서 미끄럽기 때문이에요.',
        hint: [
          '둘째 문단에서 천천히 걷자는 말 앞의 길 상태를 들어 보세요.',
          '길 상태를 말한 두 영어 표현을 함께 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '둘째 문단에서 레오가 바깥에 나갈 때 끼자고 한 준비물은 무엇인가요?',
        choices: [
          { text: 'warm gloves', lang: 'en-US' },
          { text: 'warm scarf', lang: 'en-US' },
          { text: 'warm boots', lang: 'en-US' }
        ],
        answer: { text: 'warm gloves', lang: 'en-US' },
        hint: [
          '둘째 문단 끝부분에서 챙기자고 한 물건 이름을 들어 보세요.',
          '준비하자는 물건 이름을 다시 듣고 보기와 비교해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 2,
        q: '셋째 문단에서 눈송이가 레오에게 제안한 일의 순서는 무엇인가요?',
        choices: [
          '외투의 눈을 털고 책을 읽어요.',
          '책을 다 읽고 외투의 눈을 털어요.',
          '장갑을 끼고 다시 밖으로 나가요.'
        ],
        answer: '외투의 눈을 털고 책을 읽어요.',
        hint: [
          '셋째 문단 둘째 문장에서 도착한 뒤의 두 행동을 들어 보세요.',
          '먼저 할 일과 나중에 할 일이 차례대로 적힌 보기를 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 2,
        q: '셋째 문단의 "quiet"은 문맥상 어떤 뜻인가요?',
        say: [
          '셋째 문단의',
          { text: 'quiet', lang: 'en-US' },
          '은 문맥상 어떤 뜻인가요?'
        ],
        choices: [
          '조용한',
          '따뜻한',
          '환한'
        ],
        answer: '조용한',
        hint: [
          '셋째 문단에서 실내 온도와 함께 쓰여 책 읽기 좋은 분위기를 말한 낱말이에요.',
          '온도나 밝기가 아니라 소리와 관련된 뜻을 골라 보세요.'
        ]
      },
      {
        type: 'type',
        text: 1,
        para: 1,
        q: '둘째 문단에서 레오와 눈송이가 천천히 걸어가는 목적지는 어디인가요? 한글 세 글자로 쳐 보세요.',
        say: '둘째 문단에서 레오와 눈송이가 천천히 걸어가는 목적지는 어디인가요? 한글 세 글자로 쳐 보세요.',
        answer: '도서관',
        spell: '디귿, 오. 시옷, 어. 기역, 와, 니은. 도, 서, 관.',
        first: '도',
        hint: [
          '둘째 문단과 셋째 문단에서 책을 읽으러 가는 곳을 들어 보세요.',
          '세 글자 낱말이에요. 어려우면 한 글자씩 듣기나 첫 글자 힌트를 써 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '레오가 길이 미끄럽다고 했는데 눈송이가 모자만 쓰고 뛰어가자고 했어요. 글의 안내대로 고쳐 줄 말은 무엇인가요?',
        choices: [
          '따뜻한 장갑을 끼고 천천히 걸어요.',
          '따뜻한 목도리를 매고 천천히 걸어요.',
          '따뜻한 장갑을 끼고 빨리 뛰어가요.'
        ],
        answer: '따뜻한 장갑을 끼고 천천히 걸어요.',
        hint: [
          '둘째 문단에서 레오가 미끄러운 길을 어떻게 가고 무엇을 끼자고 했는지 들어 보세요.',
          '안전하게 걷는 방법과 챙길 물건이 모두 글과 맞는 보기를 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 2,
        q: '도서관에 도착한 뒤에도 밖에서처럼 행동하려는 친구에게, 글에 맞게 해 줄 말은 무엇인가요?',
        choices: [
          '외투의 눈을 털고 조용히 책을 읽어요.',
          '장갑을 말리며 조용히 그림을 그려요.',
          '외투의 눈을 털고 크게 이야기해요.'
        ],
        answer: '외투의 눈을 털고 조용히 책을 읽어요.',
        hint: [
          '셋째 문단에서 도서관 안의 분위기와 눈송이가 하자고 한 두 일을 들어 보세요.',
          '도서관 안 분위기와 눈송이의 제안이 모두 담긴 보기를 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 1,
        para: 1,
        q: '다음 날 길이 얼었을 때 레오가 "The path is icy. Walk (빈칸)."라고 조언할 때 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '다음 날 길이 얼었을 때 레오가',
          { text: 'The path is icy. Walk', lang: 'en-US' },
          '빈칸이라고 조언할 때 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'slowly', lang: 'en-US' },
          { text: 'fast', lang: 'en-US' },
          { text: 'loudly', lang: 'en-US' }
        ],
        answer: { text: 'slowly', lang: 'en-US' },
        hint: [
          '둘째 문단에서 미끄러운 길을 걸을 때 어떻게 걷자고 했는지 들어 보세요.',
          '미끄러운 길에서 안전하게 걷는 빠르기를 뜻하는 말을 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 1,
        q: '레오와 눈송이가 오늘 아침 날씨에 맞게 끝까지 잘 행동한 모습은 어느 것인가요?',
        choices: [
          '장갑을 끼고 천천히 가서 눈을 털고 읽어요.',
          '장갑을 벗고 빨리 뛰어가서 책을 읽어요.',
          '장갑을 끼고 천천히 가서 밖에서 책을 읽어요.'
        ],
        answer: '장갑을 끼고 천천히 가서 눈을 털고 읽어요.',
        hint: [
          '둘째 문단의 이동 방법과 셋째 문단의 도착 뒤 행동을 합쳐 보세요.',
          '준비물, 걷기, 도착 뒤 행동이 모두 글과 맞는 보기를 고르세요.'
        ]
      }
    ]
  },

  /* ==================== 3일차: 눈사람 대회 ==================== */
  3: {
    title: '눈사람 대회',
    words: [],
    board: {
      pose: 'happy',
      open: [
        '안녕! 눈송이가 오늘도 찾아왔어.',
        '오늘은 운동장에서 레오와 함께한 눈사람 대회를 영어로 들려줄게.'
      ],
      story: [],
      together: [
        {
          title: '운동장 눈사람 계획과 오늘 할 일',
          lines: [
            '오늘은 레오와 눈송이가 운동장에서 눈사람을 만들고 대회에 참여하는 하루를 영어로 배워요.',
            { text: "Leo: Let's make a big snowman for the contest!", lang: 'en-US' },
            { text: 'Snow: Good idea! This bottom ball is bigger and heavier than that top ball.', lang: 'en-US' },
            { text: 'Leo: Great! Our snowman will be taller than the bench.', lang: 'en-US' },
            '먼저 운동장 계획 대화로 비교 표현과 제안 표현을 함께 익힌 뒤, 눈사람 만들기와 대회 이야기를 각자 풀어 볼 거예요.'
          ]
        },
        {
          title: '함께 풀기 1 · 크기 비교와 문맥 낱말 추론',
          paras: [
            { text: 'Snow: This bottom ball is bigger and heavier than that top ball.', lang: 'en-US' }
          ],
          q: '이 문장에서 아래쪽 눈덩이의 특징으로 바른 것은 무엇인가요?',
          choices: [
            '위쪽 공보다 더 크고 더 무거워요.',
            '위쪽 공보다 더 작고 더 가벼워요.',
            '위쪽 공과 크기와 무게가 같아요.'
          ],
          steps: [
            'bigger than은 더 크다는 뜻이고, heavier는 아래쪽 큰 공을 설명하는 단서로 더 무겁다는 뜻이에요.',
            '아래쪽 공이 위쪽 공보다 더 크고 무겁다는 보기를 골라요.'
          ],
          answer: '위쪽 공보다 더 크고 더 무거워요.',
          why: '비교 표현과 앞뒤 단서를 함께 보면 두 대상의 차이와 낯선 낱말 뜻을 알 수 있어요.',
          pair: 'A1·A2·A5·A9, B1·B2·B5·B8'
        },
        {
          title: '함께 풀기 2 · 제안에 알맞은 대답 고르기',
          paras: [
            { text: "Leo: Let's make a big snowman for the contest!", lang: 'en-US' }
          ],
          q: '레오가 함께 눈사람을 만들자고 제안했을 때 알맞은 대답은 무엇인가요?',
          choices: [
            { text: "Good idea! Let's start now!", lang: 'en-US' },
            { text: 'Good night, Leo!', lang: 'en-US' },
            { text: 'I am from a winter cloud.', lang: 'en-US' }
          ],
          steps: [
            "Let's는 함께 하자고 제안하는 말이에요.",
            '제안에 동의하고 시작하자는 뜻을 담은 대답을 골라요.'
          ],
          answer: { text: "Good idea! Let's start now!", lang: 'en-US' },
          why: '제안하는 말에는 찬성하거나 이어서 할 행동을 말하는 대답이 어울려요.',
          pair: 'A3·A6·A11, B3·B7·B9'
        },
        {
          title: '함께 풀기 3 · 활동 순서 배열하기',
          paras: [
            { text: "Leo: Let's make a big snowman for the contest!", lang: 'en-US' },
            { text: 'Snow: Good idea! This bottom ball is bigger and heavier than that top ball.', lang: 'en-US' },
            { text: 'Leo: Great! Our snowman will be taller than the bench.', lang: 'en-US' }
          ],
          q: '운동장 대화에서 나온 말의 순서로 바른 것은 무엇인가요?',
          choices: [
            '만들기 제안, 눈덩이 비교, 키 예상',
            '눈덩이 비교, 만들기 제안, 키 예상',
            '키 예상, 만들기 제안, 눈덩이 비교'
          ],
          steps: [
            '먼저 대회를 위해 만들자고 제안하고, 다음으로 두 눈덩이를 비교했어요.',
            '마지막에 벤치보다 키가 클 거라고 예상했어요.'
          ],
          answer: '만들기 제안, 눈덩이 비교, 키 예상',
          why: '대화마다 핵심 내용을 한 줄씩 묶어 차례로 세우면 순서를 정확히 맞혀요.',
          pair: 'A4·A10, B4·B10'
        },
        {
          title: '함께 풀기 4 · 비교 문장 만들기와 맥락 쓰기',
          paras: [
            '비교 문장은 주어, be동사, 비교 낱말, than과 비교 대상 순서로 놓아요.'
          ],
          q: '「이 공은 저 공보다 더 커요.」를 영어로 바르게 만든 문장은 무엇인가요?',
          choices: [
            { text: 'This ball is bigger than that one.', lang: 'en-US' },
            { text: 'This ball bigger is than that one.', lang: 'en-US' },
            { text: 'This ball is than bigger that one.', lang: 'en-US' }
          ],
          steps: [
            '주어 뒤에 be동사 is를 놓고, 바로 뒤에 bigger와 than을 이어 놓아요.',
            '상대 팀의 것은 theirs처럼 한 낱말로 대신할 수 있고, 글 속 답을 자판으로 칠 때는 문맥 단서를 먼저 확인해요.'
          ],
          answer: { text: 'This ball is bigger than that one.', lang: 'en-US' },
          why: 'be동사와 비교 말, than의 차례를 지키면 비교 문장을 바르게 만들 수 있어요.',
          pair: 'A7·A8, B6'
        },
        {
          title: '제안 문장 만들기 시범',
          lines: [
            "함께 하자고 제안할 때는 맨 앞에 Let's를 놓고 행동 낱말을 바로 이어 놓아요.",
            { text: "Let's build a tall snowman together.", lang: 'en-US' },
            '이제 운동장에서 눈사람을 만들고 대회에 나간 레오와 눈송이 이야기를 각자 풀어 볼 거예요.'
          ],
          pair: 'A12'
        }
      ],
      share: '오늘 비교한 눈사람 이야기와 만든 영어 문장을 친구들에게 들려줄래요?',
      close: [
        '눈사람 대회를 함께해서 즐거웠어. 내일 또 만나!',
        { text: 'Bye, bye!', lang: 'en-US' }
      ],
      draw: '레오와 눈송이가 만든 크고 멋진 눈사람을 그려 줄래요?'
    },
    texts: [
      {
        title: '눈사람 대회 · 두 눈사람 비교하기',
        kind: '대화',
        paras: [
          { text: "Leo: Look at the two snowmen in the contest! Our snowman is taller than the blue team's snowman.", lang: 'en-US' },
          { text: 'Snow: Yes, but their snowman has a bigger hat than ours. Both snowmen look warm and friendly!', lang: 'en-US' },
          { text: "Leo: Everyone worked hard today. Let's smile and take a picture together!", lang: 'en-US' }
        ]
      },
      {
        title: '운동장 · 눈덩이 굴려 눈사람 만들기',
        kind: '대화',
        paras: [
          { text: "Leo: Let's roll a bigger snowball for the bottom! Snow: Okay! This big ball is heavy, so let's keep it on the ground.", lang: 'en-US' },
          { text: 'Leo: Now this smaller ball goes on top for the head. It is lighter and easier to lift.', lang: 'en-US' },
          { text: "Snow: Let's put a red scarf around its neck. Now our snowman looks great!", lang: 'en-US' }
        ]
      }
    ],
    teacher: [
      {
        kind: 'step',
        title: 'One, two, three! 눈덩이 모으기',
        min: 4,
        goal: '칸을 두드릴 때마다 눈덩이가 하나, 둘, 셋으로 늘어나는 수량 변화를 경험해요.',
        effect: '첫째와 둘째는 눈 약속 소리와 눈덩이 하나·둘, 셋째는 반짝 소리와 눈덩이 세 개 말이 나와요.',
        talkC: '학생 C, 어제 눈길을 걸었어요. 오늘은 눈덩이를 모아요. Snowball 이라고 해야지.',
        talkD: '학생 D, 눈 약속 소리가 두 번 난 뒤 반짝 소리와 눈덩이 세 개 말이 들려요. 따라 해 보세요. Snowball.',
        expectC: '칸이나 무릎을 두드리며 눈덩이가 늘어나는 장면에 반응하거나 Snowball을 말해요.',
        expectD: '눈 약속 소리 두 번 뒤 반짝 소리를 기다리고 Snowball을 따라 말해요.',
        other: '다른 학생은 결과를 함께 들어요. 다음 판에는 먼저 하는 학생을 바꿔요. 번갈아 2~3판 천천히 하면 약 4분이에요.',
        easy: '교사가 두 개를 모으고 마지막 세 번째만 학생이 맡아요.',
        more: '소리가 끝나기를 기다렸다가 다음 눈덩이를 모아요.',
        none: '10초 기다린 뒤 교사가 한 번 시범으로 눌러 소리를 들려줘요.',
        model: 'Walk slowly, 눈길을 걸었어요. 오늘은 눈덩이를 하나씩 모아요.',
        prompt: '따라 해 보세요. Snowball.',
        pad: '눈덩이 모으기',
        art: { shape: 'snowball', n: 0 },
        steps: [
          { sfx: 'snow', art: { shape: 'snowball', n: 1 }, say: { text: 'One snowball!', lang: 'en-US' } },
          { sfx: 'snow', art: { shape: 'snowball', n: 2 }, say: { text: 'Two snowballs!', lang: 'en-US' } },
          { sfx: 'sparkle', art: { shape: 'snowball', n: 3 }, say: { text: 'Three snowballs!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'step',
        title: '눈사람 차례로 쌓기',
        min: 5,
        rest: true,
        goal: '몸통, 머리, 모자 차례로 눈사람을 완성하며 차례 주고받기를 경험해요.',
        effect: '첫째와 둘째는 놓는 소리와 눈사람 몸·머리·얼굴 그림, 셋째는 종소리와 완성된 눈사람 말이 나와요.',
        talkC: '학생 C, 눈사람을 차례로 쌓아요. Snowman 이라고 해야지.',
        talkD: '학생 D, 놓는 소리 두 번 뒤 종소리와 완성 인사가 들려요. 따라 해 보세요. Snowman.',
        expectC: '두드림이나 말로 눈사람 단계를 넘기며 완성 그림에 주목해요.',
        expectD: '놓는 소리 두 번 뒤 종소리를 예상하며 Snowman을 따라 말해요.',
        other: '한 학생이 쌓는 동안 다른 학생은 소리를 함께 듣고 다음 판에 역할을 바꿔요. 번갈아 2~3판 천천히 하면 약 5분이에요.',
        easy: '교사가 몸과 머리를 놓고 마지막 완성만 학생과 함께해요.',
        more: '학생 C와 학생 D가 한 단계씩 번갈아 눈사람을 완성해요.',
        none: '10초 기다린 뒤 교사가 한 단계 시범으로 들려주고 쉬는 마디로 가요.',
        model: '눈덩이를 모았어요. 이제 차례대로 눈사람을 쌓아요.',
        prompt: '따라 해 보세요. Snowman.',
        pad: '눈사람 쌓기',
        art: { shape: 'snowman', state: 0 },
        steps: [
          { sfx: 'place', art: { shape: 'snowman', state: 1 }, say: { text: 'One, head on top!', lang: 'en-US' } },
          { sfx: 'place', art: { shape: 'snowman', state: 2 }, say: { text: 'Two, eyes and nose!', lang: 'en-US' } },
          { sfx: 'chime', art: { shape: 'snowman', state: 3 }, say: { text: 'Hello, snowman!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'choose',
        title: 'Big과 Small 고르기',
        min: 4,
        goal: '큰 눈사람 Big과 작은 눈덩이 Small 중 듣고 싶은 쪽을 스스로 골라요.',
        effect: '왼쪽 Big은 반짝 소리와 완성 눈사람, 오른쪽 Small은 눈 약속 소리와 작은 눈덩이가 나와요.',
        talkC: '학생 C, 큰 눈사람 Big과 작은 눈덩이 Small이 있어요. 고르고 싶은 쪽을 짚거나 Big 이라고 해야지.',
        talkD: '학생 D, Big, Small이 있어요. 하나를 말해 보세요.',
        expectC: '원하는 색 칸을 짚거나 Big, Small을 말해요.',
        expectD: '두 낱말을 차례로 듣고 원하는 쪽을 말하거나 손짓으로 알려요.',
        other: '상대가 고른 결과를 함께 듣고 다음 차례에 자기 것을 골라요.',
        easy: '두 칸을 한 번씩 들려준 뒤 반응한 쪽을 한 번 더 들어요.',
        more: '다음 판에는 들려주는 순서를 바꿔 다시 골라 봐요.',
        none: '선택 신호를 확인하지 못하면 시범으로 하나만 들려주고 선택으로 기록하지 않아요.',
        model: '큰 눈사람 Big과 작은 눈덩이 Small이 있어요. 하나를 골라요.',
        prompt: 'Big, small. 하나를 말해 보세요.',
        art: { shape: 'snowball', n: 1 },
        options: [
          { pad: 'Big 눈사람 듣기', sfx: 'sparkle', art: { shape: 'snowman', state: 3 }, say: { text: 'Big snowman!', lang: 'en-US' } },
          { pad: 'Small 눈덩이 듣기', sfx: 'snow', art: { shape: 'snowball', n: 1 }, say: { text: 'Small snowball!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'step',
        title: '눈사람 꾸미기, 더·그만',
        min: 4,
        goal: '눈사람을 더 꾸밀지 그만할지 스스로 결정해 표현해요.',
        effect: '더 칸을 누를 때마다 모자, 목도리, 완성 눈사람이 차례로 나오고, 그만 칸을 누르면 활동을 마쳐요.',
        talkC: '학생 C, 더 꾸미려면 더, 멈추려면 그만 이라고 해야지.',
        talkD: '학생 D, 더 꾸미거나 그만할 수 있어요. 따라 해 보세요. 더. 그만.',
        expectC: '더를 누르거나 두드리고, 멈추고 싶을 때 그만을 짚거나 손을 거둬요.',
        expectD: '더 또는 그만을 말하거나 평소 몸짓으로 뜻을 알려요.',
        other: '상대가 정한 꾸미기 결과를 함께 들어요.',
        easy: '한 번만 꾸미고 바로 그만 칸을 눌러 마쳐요.',
        more: '세 단계를 채워 완성 소리를 들은 뒤 스스로 그만을 고르게 해요.',
        none: '뜻을 확인하지 못하면 교사가 멈춰요. 분명한 거절·쉬기 신호일 때만 쉬고 싶어 함으로 기록해요.',
        model: '눈사람을 꾸며요. 더 꾸미려면 더, 끝내려면 그만, 하고 말해요.',
        prompt: '더, 그만. 하나를 말해 보세요.',
        pad: '하나 더 꾸미기',
        art: { shape: 'snowman', state: 2 },
        steps: [
          { sfx: 'cloth', art: { shape: 'hat' }, say: { text: 'Put on a hat!', lang: 'en-US' } },
          { sfx: 'cloth', art: { shape: 'scarf' }, say: { text: 'Put on a scarf!', lang: 'en-US' } },
          { sfx: 'sparkle', art: { shape: 'snowman', state: 3 }, say: { text: 'Great snowman!', lang: 'en-US' } }
        ],
        stop: { pad: '그만', say: '그만할게요. 오늘 영어 활동이 끝났어요.' }
      }
    ],
    A: [
      { type: 'read', text: 0 },
      {
        type: 'choice',
        text: 0,
        para: 0,
        q: '대회에서 레오와 눈송이 팀 눈사람의 키는 파란 팀과 견주어 어떠한가요?',
        choices: [
          '파란 팀 눈사람보다 더 커요.',
          '파란 팀 눈사람보다 더 작아요.',
          '파란 팀 눈사람과 키가 같아요.',
          '벤치보다 키가 훨씬 작아요.'
        ],
        answer: '파란 팀 눈사람보다 더 커요.',
        hint: [
          '첫째 문단에서 두 눈사람의 키를 비교한 문장을 읽어 보세요.',
          'taller than 뒤에 어느 팀이 나오는지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 1,
        q: '둘째 문단에서 모자가 더 큰 눈사람은 어느 팀 것인가요?',
        choices: [
          '파란 팀 눈사람이에요.',
          '레오와 눈송이 팀 눈사람이에요.',
          '두 눈사람 모두 모자가 없어요.',
          '두 눈사람의 모자 크기가 같아요.'
        ],
        answer: '파란 팀 눈사람이에요.',
        hint: [
          '둘째 문단에서 눈송이가 누구의 모자가 더 크다고 했는지 보세요.',
          'their snowman이 가리키는 팀을 첫째 문단과 이어 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '셋째 문단에서 레오가 "Let\'s smile and take a picture together!"라고 했을 때 알맞은 대답은 무엇인가요?',
        say: [
          '셋째 문단에서 레오가',
          { text: "Let's smile and take a picture together!", lang: 'en-US' },
          '라고 했을 때 알맞은 대답은 무엇인가요?'
        ],
        choices: [
          { text: "Sure! Let's stand by the snowmen!", lang: 'en-US' },
          { text: 'Good morning, everyone!', lang: 'en-US' },
          { text: 'My name is Snow.', lang: 'en-US' },
          { text: 'Where is the library?', lang: 'en-US' }
        ],
        answer: { text: "Sure! Let's stand by the snowmen!", lang: 'en-US' },
        hint: [
          '레오가 마지막에 무엇을 함께 하자고 제안했는지 확인해 보세요.',
          '사진을 함께 찍자는 제안에 어울리는 호응을 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '눈사람 대회 대화에서 일어난 일을 차례대로 바르게 적은 것은 무엇인가요?',
        choices: [
          '키 비교, 모자 비교, 사진 찍기 제안',
          '사진 찍기 제안, 키 비교, 모자 비교',
          '모자 비교, 사진 찍기 제안, 키 비교',
          '키 비교, 사진 찍기 제안, 모자 비교'
        ],
        answer: '키 비교, 모자 비교, 사진 찍기 제안',
        hint: [
          '첫째, 둘째, 셋째 문단에서 나눈 이야기를 순서대로 떠올려 보세요.',
          '사진을 찍자고 제안한 문단이 몇째인지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 1,
        q: '둘째 문단의 "friendly"는 문맥상 어떤 뜻으로 쓰였나요?',
        say: [
          '둘째 문단의',
          { text: 'friendly', lang: 'en-US' },
          '는 문맥상 어떤 뜻으로 쓰였나요?'
        ],
        choices: [
          '다정하고 친근한',
          '차갑고 무서운',
          '느리고 졸린',
          '어둡고 좁은'
        ],
        answer: '다정하고 친근한',
        hint: [
          'warm과 함께 두 눈사람의 좋은 느낌을 말한 낱말이에요.',
          'friend에서 나온 낱말이 어떤 느낌을 전하는지 생각해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '내일 친구에게 눈사람을 같이 만들자고 "Let\'s (빈칸) a snowman."이라고 할 때 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '내일 친구에게 눈사람을 같이 만들자고',
          { text: "Let's", lang: 'en-US' },
          '빈칸',
          { text: 'a snowman.', lang: 'en-US' },
          '이라고 할 때 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'make', lang: 'en-US' },
          { text: 'sleep', lang: 'en-US' },
          { text: 'drink', lang: 'en-US' },
          { text: 'close', lang: 'en-US' }
        ],
        answer: { text: 'make', lang: 'en-US' },
        hint: [
          '함께하기 첫 대화에서 눈사람을 만들 때 쓴 행동 낱말을 떠올려 보세요.',
          '무언가를 만들어 낸다는 뜻의 동사를 고르세요.'
        ]
      },
      {
        type: 'build',
        text: 0,
        para: 0,
        q: '대화 내용을 바탕으로 「우리 눈사람은 파란 팀 것(그들의 것)보다 키가 더 커요.」 문장을 만들어 보세요.',
        blocks: [
          { text: 'our snowman', lang: 'en-US' },
          { text: 'is', lang: 'en-US' },
          { text: 'taller', lang: 'en-US' },
          { text: 'than theirs', lang: 'en-US' }
        ],
        fullText: 'Our snowman is taller than theirs.',
        fullSay: { text: 'Our snowman is taller than theirs.', lang: 'en-US' },
        hint: [
          '주어와 be동사를 문장 앞쪽에 차례로 놓아 보세요.',
          '비교하는 낱말 뒤에 than으로 대상을 이어 보세요.'
        ]
      },
      {
        type: 'type',
        text: 0,
        para: 1,
        q: '둘째 문단에서 파란 팀 눈사람이 쓰고 있는 더 큰 물건을 영문 세 글자로 쳐 보세요.',
        say: '둘째 문단에서 파란 팀 눈사람이 쓰고 있는 더 큰 물건을 영문 세 글자로 쳐 보세요.',
        answer: 'hat',
        answerSay: { text: 'Hat', lang: 'en-US' },
        spell: '에이치, 에이, 티. 세 글자예요.',
        first: { text: 'h', lang: 'en-US' },
        hint: [
          '둘째 문단에서 bigger 바로 뒤에 나오는 물건 이름을 찾아보세요.',
          '철자가 어려우면 한 글자씩 듣기를 써 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 1,
        q: '두 팀 눈사람의 키와 모자 크기를 모두 바르게 짝지은 것은 무엇인가요?',
        choices: [
          '우리 팀은 키가 더 크고, 파란 팀은 모자가 더 커요.',
          '우리 팀은 모자가 더 크고, 파란 팀은 키가 더 커요.',
          '우리 팀이 키와 모자 모두 파란 팀보다 커요.',
          '파란 팀이 키와 모자 모두 우리 팀보다 커요.'
        ],
        answer: '우리 팀은 키가 더 크고, 파란 팀은 모자가 더 커요.',
        hint: [
          '첫째 문단의 키 비교와 둘째 문단의 모자 비교를 나누어 확인해 보세요.',
          '두 사실이 모두 글과 일치하는 보기를 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '둘째와 셋째 문단에서 레오와 눈송이가 보여 준 대회 태도로 알맞은 것은 무엇인가요?',
        choices: [
          '서로의 눈사람을 칭찬하고 함께 기념해요.',
          '우리 팀이 이겼다고 자랑하며 자리를 떠나요.',
          '모자가 작아서 속상해하며 다시 만들어요.',
          '다른 팀 눈사람을 보지 않고 교실로 들어가요.'
        ],
        answer: '서로의 눈사람을 칭찬하고 함께 기념해요.',
        hint: [
          '둘째 문단의 두 눈사람 평가와 셋째 문단의 제안을 함께 살펴보세요.',
          '모두 열심히 했다는 말 뒤에 이어진 행동을 연결해 보세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 0,
        para: 0,
        q: '더 큰 눈덩이를 고를 때 "This ball is (빈칸) than that one."의 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '더 큰 눈덩이를 고를 때',
          { text: 'This ball is', lang: 'en-US' },
          '빈칸',
          { text: 'than that one.', lang: 'en-US' },
          '의 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'bigger', lang: 'en-US' },
          { text: 'big', lang: 'en-US' },
          { text: 'quiet', lang: 'en-US' },
          { text: 'warm', lang: 'en-US' }
        ],
        answer: { text: 'bigger', lang: 'en-US' },
        hint: [
          '뒤에 than이 있을 때 쓰는 비교 형태를 떠올려 보세요.',
          '더 크다는 뜻을 나타내는 비교급 낱말을 골라 보세요.'
        ]
      },
      {
        type: 'build',
        extra: true,
        text: 0,
        para: 2,
        q: '셋째 문단의 제안을 담아 「함께 사진을 찍자.」 문장을 만들어 보세요.',
        blocks: [
          { text: "let's", lang: 'en-US' },
          { text: 'take', lang: 'en-US' },
          { text: 'a picture', lang: 'en-US' },
          { text: 'together', lang: 'en-US' }
        ],
        fullText: "Let's take a picture together.",
        fullSay: { text: "Let's take a picture together.", lang: 'en-US' },
        hint: [
          "함께 제안하는 말 Let's를 맨 앞에 놓아 보세요.",
          '사진을 찍다는 말 뒤에 함께라는 말을 이어 놓아 보세요.'
        ]
      }
    ],
    B: [
      { type: 'read', text: 1 },
      {
        type: 'choice',
        text: 1,
        para: 0,
        q: '첫째 문단에서 큰 눈덩이를 땅 위 아래쪽에 두기로 한 까닭은 무엇인가요?',
        choices: [
          '크고 무거워서 바닥에 두어야 해서',
          '작고 가벼워서 바람에 날아가서',
          '눈이 모자라서 하나만 만들려고'
        ],
        answer: '크고 무거워서 바닥에 두어야 해서',
        hint: [
          '첫째 문단에서 눈송이가 큰 공을 어떻게 설명했는지 들어 보세요.',
          'heavy라는 말 뒤에 이어진 행동을 연결해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '둘째 문단에서 머리로 올린 눈덩이의 특징은 무엇인가요?',
        choices: [
          '더 작고 가벼워서 들기 쉬워요.',
          '더 크고 무거워서 들기 어려워요.',
          '아래 공과 크기와 무게가 같아요.'
        ],
        answer: '더 작고 가벼워서 들기 쉬워요.',
        hint: [
          '둘째 문단에서 위쪽 공을 설명한 두 비교 말을 들어 보세요.',
          'smaller와 lighter가 어떤 뜻인지 함께 떠올려 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 0,
        q: '레오가 "Let\'s roll a bigger snowball!"이라고 제안했을 때 알맞은 대답은 무엇인가요?',
        say: [
          '레오가',
          { text: "Let's roll a bigger snowball!", lang: 'en-US' },
          '라고 제안했을 때 알맞은 대답은 무엇인가요?'
        ],
        choices: [
          { text: "Good idea! Let's roll it!", lang: 'en-US' },
          { text: 'Good night, Leo!', lang: 'en-US' },
          { text: 'See you tomorrow!', lang: 'en-US' }
        ],
        answer: { text: "Good idea! Let's roll it!", lang: 'en-US' },
        hint: [
          '레오가 함께 눈덩이를 굴리자고 제안한 상황이에요.',
          '제안에 찬성하며 함께하자는 대답을 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        q: '운동장에서 눈사람을 만든 순서로 알맞은 것은 무엇인가요?',
        choices: [
          '큰 공 굴리기, 작은 공 올리기, 목도리 두르기',
          '목도리 두르기, 큰 공 굴리기, 작은 공 올리기',
          '작은 공 올리기, 목도리 두르기, 큰 공 굴리기'
        ],
        answer: '큰 공 굴리기, 작은 공 올리기, 목도리 두르기',
        hint: [
          '첫째, 둘째, 셋째 문단에서 한 일을 차례로 떠올려 보세요.',
          '빨간 목도리를 두른 장면이 몇째 문단인지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 0,
        q: '첫째 문단의 "heavy"는 문맥상 어떤 뜻인가요?',
        say: [
          '첫째 문단의',
          { text: 'heavy', lang: 'en-US' },
          '는 문맥상 어떤 뜻인가요?'
        ],
        choices: [
          '무거운',
          '가벼운',
          '따뜻한'
        ],
        answer: '무거운',
        hint: [
          '큰 눈덩이를 들어 올리지 않고 바닥에 두기로 한 까닭을 떠올려 보세요.',
          '둘째 문단의 가벼워서 들기 쉽다는 말과 반대 뜻이에요.'
        ]
      },
      {
        type: 'type',
        text: 1,
        para: 2,
        q: '셋째 문단에서 레오와 눈송이가 눈사람 목에 둘러 준 겨울 물건은 무엇인가요? 한글 세 글자로 쳐 보세요.',
        say: '셋째 문단에서 레오와 눈송이가 눈사람 목에 둘러 준 겨울 물건은 무엇인가요? 한글 세 글자로 쳐 보세요.',
        answer: '목도리',
        spell: '미음, 오, 기역. 디귿, 오. 리을, 이. 목, 도, 리.',
        first: '목',
        hint: [
          '셋째 문단에서 눈송이가 눈사람 목에 두르자고 한 물건을 들어 보세요.',
          '세 글자 낱말이에요. 어려우면 한 글자씩 듣기를 써 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '무겁고 큰 공을 머리 위에 올리려는 친구에게 글 내용대로 고쳐 줄 말은 무엇인가요?',
        choices: [
          '큰 공은 아래에 두고 작은 공을 위에 올려요.',
          '큰 공과 작은 공을 모두 바닥에 늘어놓아요.',
          '작은 공은 아래에 두고 큰 공을 위에 올려요.'
        ],
        answer: '큰 공은 아래에 두고 작은 공을 위에 올려요.',
        hint: [
          '첫째 문단과 둘째 문단에서 두 공을 어디에 두었는지 합쳐 보세요.',
          '무거운 공과 가벼운 공의 자리가 모두 글과 맞는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        q: '두 눈덩이 배치와 마지막 꾸미기를 모두 바르게 이은 것은 무엇인가요?',
        choices: [
          '큰 공 위에 작은 공을 올리고 목도리를 둘러요.',
          '작은 공 위에 큰 공을 올리고 모자를 씌워요.',
          '큰 공 위에 작은 공을 올리고 장갑을 껴요.'
        ],
        answer: '큰 공 위에 작은 공을 올리고 목도리를 둘러요.',
        hint: [
          '둘째 문단의 눈덩이 위치와 셋째 문단의 꾸밈 물건을 함께 떠올려 보세요.',
          '위치와 물건이 모두 글과 일치하는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 1,
        para: 0,
        q: '내일 친구에게 함께 만들자고 "Let\'s (빈칸) a snowman."이라고 할 때 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '내일 친구에게 함께 만들자고',
          { text: "Let's", lang: 'en-US' },
          '빈칸',
          { text: 'a snowman.', lang: 'en-US' },
          '이라고 할 때 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'make', lang: 'en-US' },
          { text: 'sleep', lang: 'en-US' },
          { text: 'close', lang: 'en-US' }
        ],
        answer: { text: 'make', lang: 'en-US' },
        hint: [
          '함께하기 대화에서 눈사람을 만들자고 할 때 쓴 말을 떠올려 보세요.',
          '눈사람을 만들어 낸다는 뜻의 낱말을 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 1,
        q: '운동장 대화 전체의 내용으로 가장 알맞은 것은 무엇인가요?',
        choices: [
          '레오와 눈송이가 알맞은 크기로 눈사람을 완성해요.',
          '레오와 눈송이가 눈이 녹아 눈사람을 못 만들어요.',
          '레오와 눈송이가 목도리를 잃어버려 교실로 가요.'
        ],
        answer: '레오와 눈송이가 알맞은 크기로 눈사람을 완성해요.',
        hint: [
          '세 문단에서 두 친구가 무엇을 시작해 어떻게 마쳤는지 떠올려 보세요.',
          '글 전체의 흐름을 가장 잘 담은 보기를 고르세요.'
        ]
      }
    ]
  },

  /* ==================== 4일차: 잃어버린 장갑 ==================== */
  4: {
    title: '잃어버린 장갑',
    words: [],
    board: {
      pose: 'wonder',
      open: [
        '안녕! 오늘도 눈송이가 찾아왔어.',
        '오늘은 복도에서 잃어버린 장갑과 겨울옷의 주인을 찾는 하루를 영어로 들려줄게.'
      ],
      story: [],
      together: [
        {
          title: '복도 벤치 앞 대화와 오늘 할 일',
          lines: [
            '오늘은 레오와 눈송이가 잃어버린 겨울옷 주인을 찾고 서로 물건을 빌려주는 하루를 영어로 배워요.',
            { text: "Snow: Whose yellow hat is this on the bench? Is it yours, Leo?", lang: 'en-US' },
            { text: "Leo: No, it's not mine. My hat is blue. It's Sam's hat!", lang: 'en-US' },
            { text: "Snow: Oh, my neck is cold. Can I borrow your spare scarf? Leo: Of course! You can use it.", lang: 'en-US' },
            '먼저 벤치 앞 대화로 주인 묻기와 빌리기 표현을 함께 익힌 뒤, 분실물 찾기와 교실 대화를 각자 풀어 볼 거예요.'
          ]
        },
        {
          title: '함께 풀기 1 · 주인 추론과 문맥 낱말 추론',
          paras: [
            { text: "Snow: Whose yellow hat is this? Leo: It's not mine. My hat is blue. It's Sam's hat!", lang: 'en-US' }
          ],
          q: '노란 모자가 레오의 것이 아닌 까닭은 무엇인가요?',
          choices: [
            '레오의 모자는 파란색이라서',
            '레오는 오늘 모자를 안 가져와서',
            '레오가 샘에게 모자를 주어서'
          ],
          steps: [
            "Whose는 누구의 것인지 묻는 말이고, mine은 내 것이라는 뜻이에요.",
            '레오가 자기 모자는 파란색이라고 말한 단서를 찾아 까닭을 확인해요.'
          ],
          answer: '레오의 모자는 파란색이라서',
          why: '주인을 찾을 때는 색깔이나 크기 같은 단서 문장을 근거로 삼아요.',
          pair: 'A1·A2·A5·A9, B1·B2·B5·B8'
        },
        {
          title: '함께 풀기 2 · 빌리기 요청에 알맞은 대답',
          paras: [
            { text: 'Snow: My neck is cold. Can I borrow your spare scarf?', lang: 'en-US' }
          ],
          q: '눈송이가 여분 목도리를 빌려 달라고 했을 때 레오의 알맞은 대답은 무엇인가요?',
          choices: [
            { text: 'Of course! You can use it.', lang: 'en-US' },
            { text: 'It is sunny today.', lang: 'en-US' },
            { text: 'Good afternoon, Sam!', lang: 'en-US' }
          ],
          steps: [
            'Can I borrow는 빌려도 될지 정중히 묻는 표현이고, spare는 여분이라는 뜻이에요.',
            '기꺼이 허락하며 쓰라고 권하는 대답을 골라요.'
          ],
          answer: { text: 'Of course! You can use it.', lang: 'en-US' },
          why: '요청하는 말을 들으면 허락하며 빌려주는 표현이 자연스럽게 이어져요.',
          pair: 'A3·A6·A11, B3·B7·B9'
        },
        {
          title: '함께 풀기 3 · 대화 순서 배열하기',
          paras: [
            { text: 'Snow: Whose yellow hat is this on the bench?', lang: 'en-US' },
            { text: "Leo: No, it's not mine. It's Sam's hat!", lang: 'en-US' },
            { text: 'Snow: Can I borrow your spare scarf? Leo: Of course! You can use it.', lang: 'en-US' }
          ],
          q: '복도 벤치 대화에서 일어난 일을 순서대로 바르게 배열한 것은 무엇인가요?',
          choices: [
            '모자 주인 묻기, 샘의 모자 확인, 목도리 빌리기',
            '목도리 빌리기, 모자 주인 묻기, 샘의 모자 확인',
            '샘의 모자 확인, 목도리 빌리기, 모자 주인 묻기'
          ],
          steps: [
            '먼저 벤치 위 모자 주인을 묻고, 레오가 샘의 모자임을 알려 주었어요.',
            '마지막에 눈송이가 여분 목도리를 빌렸어요.'
          ],
          answer: '모자 주인 묻기, 샘의 모자 확인, 목도리 빌리기',
          why: '대화 흐름을 처음부터 끝까지 세 장면으로 나누어 세워요.',
          pair: 'A4·A10, B4·B10'
        },
        {
          title: '함께 풀기 4 · 주인 묻는 문장 만들기와 맥락 쓰기',
          paras: [
            '누구의 물건인지 물을 때는 Whose, 물건 이름, be동사, this 순서로 놓아요.'
          ],
          q: '「이것은 누구의 노란 모자예요?」를 영어로 바르게 만든 문장은 무엇인가요?',
          choices: [
            { text: 'Whose yellow hat is this?', lang: 'en-US' },
            { text: 'Whose is yellow hat this?', lang: 'en-US' },
            { text: 'Yellow hat whose is this?', lang: 'en-US' }
          ],
          steps: [
            'Whose 바로 뒤에 묻고 싶은 물건 이름 yellow hat을 붙여 놓아요.',
            '하나면 is this, 장갑 한 쌍처럼 여럿이면 are these로 마무리해요.'
          ],
          answer: { text: 'Whose yellow hat is this?', lang: 'en-US' },
          why: 'Whose 뒤에 물건 이름을 바로 이어 놓아야 자연스러운 질문이 돼요.',
          pair: 'A7·A8, B6'
        },
        {
          title: '소유 대답 문장 시범',
          lines: [
            '물건 주인을 답할 때는 주어 뒤에 be동사와 소유 말을 차례로 놓아요.',
            { text: 'This blue hat is mine.', lang: 'en-US' },
            '이제 잃어버린 장갑과 겨울옷을 찾아 돌려주는 레오와 눈송이 이야기를 각자 풀어 볼 거예요.'
          ],
          pair: 'A12'
        }
      ],
      share: '오늘 주인을 찾은 겨울옷 이야기와 만든 영어 질문을 친구들에게 들려줄래요?',
      close: [
        '잃어버린 물건을 함께 찾아 줘서 고마워. 내일 또 만나!',
        { text: 'Bye, bye!', lang: 'en-US' }
      ],
      draw: '주인을 찾은 따뜻한 장갑과 목도리를 그려 줄래요?'
    },
    texts: [
      {
        title: '교실 · 장갑과 외투 돌려주기',
        kind: '대화',
        paras: [
          { text: "Snow: Leo, whose blue mittens are these on the desk? Leo: Oh, they're mine! Thank you for finding them.", lang: 'en-US' },
          { text: "Snow: And whose warm coat is this by the chair? Leo: It's Sam's coat. Let's put it on his desk.", lang: 'en-US' },
          { text: "Leo: Oh no, I forgot my scarf. Can I borrow your scarf for the walk home? Snow: Sure! Please bring it back tomorrow.", lang: 'en-US' }
        ]
      },
      {
        title: '복도 문 앞 · 빨간 장갑 주인 찾기',
        kind: '대화',
        paras: [
          { text: "Snow: Look by the door! Whose red mitten is this? Is it yours, Leo?", lang: 'en-US' },
          { text: "Leo: No, it's not mine. My mittens are blue. It's Sam's red mitten!", lang: 'en-US' },
          { text: "Snow: My hands are cold outside. Can I borrow a spare mitten, Leo? Leo: Sure, here you are!", lang: 'en-US' }
        ]
      }
    ],
    teacher: [
      {
        kind: 'step',
        title: 'Whose hat? 모자 찾기',
        min: 4,
        goal: '모자 주인을 묻고 답하며 Whose와 Leo\'s 표현을 차례로 경험해요.',
        effect: '첫째는 놓는 소리와 주인 묻기, 둘째는 천 소리와 내 것이 아니라는 말, 셋째는 반짝 소리와 레오 모자라는 말이 나와요.',
        talkC: '학생 C, 어제 Big snowman을 만들었어요. 오늘은 모자 주인을 찾아요. Hat 이라고 해야지.',
        talkD: '학생 D, 소리가 차례로 난 뒤 레오 모자를 찾아요. 따라 해 보세요. Hat.',
        expectC: '칸을 두드리며 모자 그림에 반응하거나 Hat을 말해요.',
        expectD: '놓는 소리, 천 소리 뒤 반짝 소리를 기다리고 Hat을 따라 말해요.',
        other: '상대가 누르는 동안 소리를 함께 듣고 다음 판에 역할을 바꿔요. 번갈아 2~3판 천천히 하면 약 4분이에요.',
        easy: '교사가 앞 두 단계를 누르고 마지막 찾은 장면만 학생과 함께해요.',
        more: '학생이 Hat을 먼저 말하면 교사가 다음 단계를 눌러요.',
        none: '10초 기다린 뒤 교사가 한 번 시범으로 들려줘요.',
        model: 'Big snowman을 만들었어요. 오늘은 주운 파란 모자의 주인을 찾아요.',
        prompt: '따라 해 보세요. Hat.',
        pad: '모자 주인 찾기',
        art: { shape: 'hat' },
        steps: [
          { sfx: 'place', art: { shape: 'hat' }, say: { text: 'Whose hat is this?', lang: 'en-US' } },
          { sfx: 'cloth', art: { shape: 'hat' }, say: { text: "It's not mine.", lang: 'en-US' } },
          { sfx: 'sparkle', art: { shape: 'leo' }, say: { text: "It's Leo's hat!", lang: 'en-US' } }
        ]
      },
      {
        kind: 'step',
        title: '목도리 두 번 감기',
        min: 5,
        rest: true,
        goal: '여분 목도리를 두 번 감아 따뜻해지는 차례와 감사 표현을 경험해요.',
        effect: '첫째와 둘째는 부드러운 천 소리와 목도리 그림, 셋째는 종소리와 고맙다는 말이 나와요.',
        talkC: '학생 C, 목도리를 감아요. Scarf 이라고 해야지.',
        talkD: '학생 D, 천 소리 두 번 뒤 종소리와 감사 인사가 들려요. 따라 해 보세요. Scarf.',
        expectC: '두드림이나 Scarf 발화로 목도리 감기에 참여해요.',
        expectD: '천 소리 두 번 뒤 종소리를 기다리며 Scarf를 따라 말해요.',
        other: '한 학생이 감는 동안 다른 학생은 결과를 듣고 다음 판에 역할을 바꿔요. 번갈아 2~3판 천천히 하면 약 5분이에요.',
        easy: '교사가 한 번 감고 두 번째와 완성만 함께해요.',
        more: '두 학생이 번갈아 한 번씩 감아 목도리를 완성해요.',
        none: '10초 기다린 뒤 교사가 한 번 시범을 보이고 쉬는 마디로 가요.',
        model: '밖이 추워요. 빌린 목도리를 따뜻하게 감아요.',
        prompt: '따라 해 보세요. Scarf.',
        pad: '목도리 감기',
        art: { shape: 'scarf' },
        steps: [
          { sfx: 'cloth', art: { shape: 'scarf' }, say: { text: 'Warm scarf, one!', lang: 'en-US' } },
          { sfx: 'cloth', art: { shape: 'scarf' }, say: { text: 'Warm scarf, two!', lang: 'en-US' } },
          { sfx: 'chime', art: { shape: 'leo' }, say: { text: 'Warm! Thank you, Leo!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'choose',
        title: 'Coat와 Scarf 고르기',
        min: 4,
        goal: '외투 Coat와 목도리 Scarf 중 입고 싶은 겨울옷을 스스로 골라요.',
        effect: '왼쪽 Coat는 천 소리와 따뜻한 외투, 오른쪽 Scarf는 반짝 소리와 부드러운 목도리가 나와요.',
        talkC: '학생 C, 외투 Coat와 목도리 Scarf가 있어요. 원하는 쪽을 짚거나 Coat 이라고 해야지.',
        talkD: '학생 D, Coat, Scarf가 있어요. 하나를 말해 보세요.',
        expectC: '한쪽 색 칸을 짚거나 Coat, Scarf를 말해요.',
        expectD: '두 이름을 차례로 듣고 원하는 옷을 말하거나 몸짓으로 골라요.',
        other: '상대가 고른 결과를 함께 듣고 다음 차례에 자기 옷을 골라요.',
        easy: '두 칸을 한 번씩 들려준 뒤 반응한 쪽을 한 번 더 들어요.',
        more: '다음 판에는 두 이름을 반대로 말해 선호를 다시 확인해요.',
        none: '선택 신호가 분명하지 않으면 시범으로 들려주고 선택으로 기록하지 않아요.',
        model: '따뜻한 Coat와 Scarf가 있어요. 하나를 골라요.',
        prompt: 'Coat, scarf. 하나를 말해 보세요.',
        art: { shape: 'coat' },
        options: [
          { pad: 'Coat 고르기', sfx: 'cloth', art: { shape: 'coat' }, say: { text: 'Warm coat!', lang: 'en-US' } },
          { pad: 'Scarf 고르기', sfx: 'sparkle', art: { shape: 'scarf' }, say: { text: 'Soft scarf!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'step',
        title: '장갑 건네기, 더·그만',
        min: 4,
        goal: '여분 장갑을 더 건넬지 그만할지 스스로 결정해 표현해요.',
        effect: '더 칸을 누를 때마다 장갑 한 짝, 두 짝, 고마워하는 레오가 나오고, 그만 칸을 누르면 활동을 마쳐요.',
        talkC: '학생 C, 더 건네려면 더, 멈추려면 그만 이라고 해야지.',
        talkD: '학생 D, 장갑을 더 건네거나 그만할 수 있어요. 따라 해 보세요. 더. 그만.',
        expectC: '더를 누르거나 두드리고, 멈추고 싶을 때 그만을 골라요.',
        expectD: '더 또는 그만을 말하거나 평소 신호로 의사를 전해요.',
        other: '상대가 건네는 소리와 인사를 함께 들어요.',
        easy: '한 짝만 건네고 바로 그만 칸을 눌러 마쳐요.',
        more: 'Here you are를 들은 뒤 스스로 그만을 고를 때까지 기다려요.',
        none: '뜻을 확인하지 못하면 교사가 멈춰요. 분명한 거절 신호일 때만 쉬고 싶어 함으로 기록해요.',
        model: '친구에게 장갑을 건네요. 더 하려면 더, 끝내려면 그만, 하고 말해요.',
        prompt: '더, 그만. 하나를 말해 보세요.',
        pad: '장갑 하나 더 건네기',
        art: { shape: 'mitten', n: 1 },
        steps: [
          { sfx: 'place', art: { shape: 'mitten', n: 1 }, say: { text: 'Here you are!', lang: 'en-US' } },
          { sfx: 'place', art: { shape: 'mitten', n: 2 }, say: { text: 'Two mittens! Thank you!', lang: 'en-US' } },
          { sfx: 'chime', art: { shape: 'leo' }, say: { text: 'Warm hands! Thanks!', lang: 'en-US' } }
        ],
        stop: { pad: '그만', say: '그만할게요. 오늘 영어 활동이 끝났어요.' }
      }
    ],
    A: [
      { type: 'read', text: 0 },
      {
        type: 'choice',
        text: 0,
        para: 0,
        q: '책상 위에 있던 파란 손모아장갑의 주인은 누구인가요?',
        choices: [
          '레오예요.',
          '눈송이예요.',
          '샘이에요.',
          '선생님이에요.'
        ],
        answer: '레오예요.',
        hint: [
          '첫째 문단에서 눈송이의 질문에 레오가 어떻게 답했는지 보세요.',
          'mine이라고 답한 인물이 누구인지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 1,
        q: '둘째 문단에서 의자 옆 따뜻한 외투의 주인과 두 친구가 할 일은 무엇인가요?',
        choices: [
          '샘의 외투이고 샘 책상 위에 놓아 두어요.',
          '레오의 외투이고 레오가 바로 입어요.',
          '눈송이 외투이고 복도 벤치에 두어요.',
          '샘의 외투이고 도서관에 가져다주어요.'
        ],
        answer: '샘의 외투이고 샘 책상 위에 놓아 두어요.',
        hint: [
          '둘째 문단에서 외투 주인과 Let\'s 뒤의 행동을 함께 확인해 보세요.',
          '주인과 놓아 둘 장소가 모두 맞는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '셋째 문단에서 레오가 "Can I borrow your scarf?"라고 물었을 때 알맞은 대답은 무엇인가요?',
        say: [
          '셋째 문단에서 레오가',
          { text: 'Can I borrow your scarf?', lang: 'en-US' },
          '라고 물었을 때 알맞은 대답은 무엇인가요?'
        ],
        choices: [
          { text: 'Sure, here you are!', lang: 'en-US' },
          { text: 'It is mine, not yours.', lang: 'en-US' },
          { text: 'Whose scarf is this?', lang: 'en-US' },
          { text: 'Good morning, Leo!', lang: 'en-US' }
        ],
        answer: { text: 'Sure, here you are!', lang: 'en-US' },
        hint: [
          '레오가 목도리를 빌려도 될지 정중히 부탁한 상황이에요.',
          '흔쾌히 빌려주며 건네는 표현을 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '교실 대화에서 일어난 일을 차례대로 바르게 적은 것은 무엇인가요?',
        choices: [
          '파란 장갑 주인 확인, 외투 주인 확인, 목도리 빌리기',
          '목도리 빌리기, 파란 장갑 주인 확인, 외투 주인 확인',
          '외투 주인 확인, 목도리 빌리기, 파란 장갑 주인 확인',
          '파란 장갑 주인 확인, 목도리 빌리기, 외투 주인 확인'
        ],
        answer: '파란 장갑 주인 확인, 외투 주인 확인, 목도리 빌리기',
        hint: [
          '세 문단에 나온 물건 세 가지의 순서를 차례로 떠올려 보세요.',
          '목도리를 빌린 장면이 몇째 문단인지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '셋째 문단의 "bring it back"은 문맥상 어떤 뜻으로 쓰였나요?',
        say: [
          '셋째 문단의',
          { text: 'bring it back', lang: 'en-US' },
          '은 문맥상 어떤 뜻으로 쓰였나요?'
        ],
        choices: [
          '다시 돌려주다',
          '새로 사 오다',
          '교실에 숨기다',
          '물에 빨아 두다'
        ],
        answer: '다시 돌려주다',
        hint: [
          '목도리를 빌려준 눈송이가 내일 무엇을 해 달라고 했는지 생각해 보세요.',
          '빌린 물건을 다음 날 주인에게 어떻게 해야 하는지 떠올려 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 0,
        q: '주인을 모르는 파란 모자를 보고 "(빈칸) blue hat is this?"라고 물을 때 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '주인을 모르는 파란 모자를 보고',
          '빈칸',
          { text: 'blue hat is this?', lang: 'en-US' },
          '라고 물을 때 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'Whose', lang: 'en-US' },
          { text: 'Where', lang: 'en-US' },
          { text: 'How', lang: 'en-US' },
          { text: 'Why', lang: 'en-US' }
        ],
        answer: { text: 'Whose', lang: 'en-US' },
        hint: [
          '물건의 주인이 누구인지 물을 때 맨 앞에 쓰는 낱말을 떠올려 보세요.',
          '첫째와 둘째 문단에서 주인을 물을 때 쓴 의문사를 찾으세요.'
        ]
      },
      {
        type: 'build',
        text: 0,
        para: 1,
        q: '대화 내용을 바탕으로 「이것은 누구의 따뜻한 외투예요?」 문장을 만들어 보세요.',
        blocks: [
          { text: 'whose', lang: 'en-US' },
          { text: 'warm coat', lang: 'en-US' },
          { text: 'is', lang: 'en-US' },
          { text: 'this', lang: 'en-US' }
        ],
        fullText: 'Whose warm coat is this?',
        fullSay: { text: 'Whose warm coat is this?', lang: 'en-US' },
        hint: [
          '주인을 묻는 말 뒤에 물건 이름을 바로 붙여 놓아 보세요.',
          '마지막에 is와 this를 차례로 놓아 보세요.'
        ]
      },
      {
        type: 'type',
        text: 0,
        para: 1,
        q: '둘째 문단에서 의자 옆에 있던 샘의 겨울옷을 영문 네 글자로 쳐 보세요.',
        say: '둘째 문단에서 의자 옆에 있던 샘의 겨울옷을 영문 네 글자로 쳐 보세요.',
        answer: 'coat',
        answerSay: { text: 'Coat', lang: 'en-US' },
        spell: '씨, 오, 에이, 티. 네 글자예요.',
        first: { text: 'c', lang: 'en-US' },
        hint: [
          '둘째 문단에서 warm 바로 뒤에 나오는 옷 이름을 찾아보세요.',
          '철자가 어려우면 한 글자씩 듣기를 써 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '글에 나온 세 물건의 주인을 모두 바르게 짝지은 것은 무엇인가요?',
        choices: [
          '장갑은 레오, 외투는 샘, 목도리는 눈송이예요.',
          '장갑은 샘, 외투는 레오, 목도리는 눈송이예요.',
          '장갑은 레오, 외투는 눈송이, 목도리는 샘이에요.',
          '장갑은 눈송이, 외투는 샘, 목도리는 레오예요.'
        ],
        answer: '장갑은 레오, 외투는 샘, 목도리는 눈송이예요.',
        hint: [
          '세 문단에서 각 물건의 주인을 하나씩 확인해 보세요.',
          '목도리를 빌려준 사람이 원래 주인임을 떠올려 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '셋째 문단에서 레오가 목도리를 빌린 까닭과 눈송이의 부탁을 바르게 이은 것은 무엇인가요?',
        choices: [
          '목도리를 깜빡해 빌렸고 내일 돌려달라 했어요.',
          '목도리가 젖어 빌렸고 오늘 돌려달라 했어요.',
          '목도리가 작아 빌렸고 샘에게 주라 했어요.',
          '목도리를 선물해 빌렸고 일주일 뒤 돌려달라 했어요.'
        ],
        answer: '목도리를 깜빡해 빌렸고 내일 돌려달라 했어요.',
        hint: [
          '셋째 문단에서 forgot과 tomorrow가 들어간 두 문장을 함께 보세요.',
          '까닭과 부탁 시점이 모두 글과 맞는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 0,
        para: 2,
        q: '친구에게 지우개를 빌리고 싶을 때 "Can I (빈칸) your eraser?"의 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '친구에게 지우개를 빌리고 싶을 때',
          { text: 'Can I', lang: 'en-US' },
          '빈칸',
          { text: 'your eraser?', lang: 'en-US' },
          '의 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'borrow', lang: 'en-US' },
          { text: 'forget', lang: 'en-US' },
          { text: 'walk', lang: 'en-US' },
          { text: 'smile', lang: 'en-US' }
        ],
        answer: { text: 'borrow', lang: 'en-US' },
        hint: [
          '셋째 문단에서 레오가 목도리를 빌릴 때 쓴 동사를 떠올려 보세요.',
          '잠시 빌린다는 뜻의 영어 낱말을 고르세요.'
        ]
      },
      {
        type: 'build',
        extra: true,
        text: 0,
        para: 0,
        q: '칠판에서 배운 주인 말하기를 떠올려 「이 파란 장갑은 네 것이야.」 문장을 만들어 보세요.',
        blocks: [
          { text: 'this', lang: 'en-US' },
          { text: 'blue mitten', lang: 'en-US' },
          { text: 'is', lang: 'en-US' },
          { text: 'yours', lang: 'en-US' }
        ],
        fullText: 'This blue mitten is yours.',
        fullSay: { text: 'This blue mitten is yours.', lang: 'en-US' },
        hint: [
          '이 파란 장갑을 문장 앞쪽에 차례로 놓아 보세요.',
          'be동사 뒤에 네 것이라는 낱말을 이어 보세요.'
        ]
      }
    ],
    B: [
      { type: 'read', text: 1 },
      {
        type: 'choice',
        text: 1,
        para: 0,
        q: '첫째 문단에서 눈송이가 문 앞에서 발견한 물건은 무엇인가요?',
        choices: [
          '빨간 손모아장갑 한 짝이에요.',
          '파란 손모아장갑 한 쌍이에요.',
          '노란 털모자 하나예요.'
        ],
        answer: '빨간 손모아장갑 한 짝이에요.',
        hint: [
          '첫째 문단에서 문 앞에서 본 물건의 색과 이름을 들어 보세요.',
          'red mitten이 무엇을 가리키는지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '둘째 문단에서 빨간 장갑이 레오의 것이 아닌 까닭은 무엇인가요?',
        choices: [
          '레오의 장갑은 파란색이라서',
          '레오는 장갑을 안 챙겨 와서',
          '레오가 이미 장갑을 끼고 있어서'
        ],
        answer: '레오의 장갑은 파란색이라서',
        hint: [
          '둘째 문단에서 레오가 자기 장갑 색을 무엇이라고 했는지 들어 보세요.',
          '발견한 장갑 색과 레오 장갑 색을 비교해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 2,
        q: '눈송이가 "Can I borrow a spare mitten?" 하고 물었을 때 레오의 알맞은 대답은 무엇인가요?',
        say: [
          '눈송이가',
          { text: 'Can I borrow a spare mitten?', lang: 'en-US' },
          '하고 물었을 때 레오의 알맞은 대답은 무엇인가요?'
        ],
        choices: [
          { text: 'Sure, here you are!', lang: 'en-US' },
          { text: 'Good night, Snow!', lang: 'en-US' },
          { text: 'From a winter cloud.', lang: 'en-US' }
        ],
        answer: { text: 'Sure, here you are!', lang: 'en-US' },
        hint: [
          '손이 시린 친구가 여분 장갑을 빌려 달라고 부탁한 상황이에요.',
          '빌려주며 건네는 영어 표현을 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        q: '복도 문 앞 대화에서 일어난 순서로 알맞은 것은 무엇인가요?',
        choices: [
          '장갑 발견, 주인 확인, 여분 장갑 빌리기',
          '여분 장갑 빌리기, 장갑 발견, 주인 확인',
          '주인 확인, 여분 장갑 빌리기, 장갑 발견'
        ],
        answer: '장갑 발견, 주인 확인, 여분 장갑 빌리기',
        hint: [
          '세 문단에서 일어난 일을 처음부터 차례로 떠올려 보세요.',
          '여분 장갑을 빌린 장면이 몇째 문단인지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 2,
        q: '셋째 문단의 "spare"는 문맥상 어떤 뜻인가요?',
        say: [
          '셋째 문단의',
          { text: 'spare', lang: 'en-US' },
          '는 문맥상 어떤 뜻인가요?'
        ],
        choices: [
          '여분의, 예비의',
          '젖은, 차가운',
          '잃어버린, 낡은'
        ],
        answer: '여분의, 예비의',
        hint: [
          '손이 시린 눈송이가 레오에게 추가로 챙겨 온 장갑을 빌리는 장면이에요.',
          '남에게 빌려줄 수 있게 따로 챙긴 물건을 뜻하는 보기를 고르세요.'
        ]
      },
      {
        type: 'type',
        text: 1,
        para: 0,
        q: '첫째 문단에서 눈송이가 문 앞에서 주인을 찾으려 집어 든 물건은 무엇인가요? 한글 두 글자로 쳐 보세요.',
        say: '첫째 문단에서 눈송이가 문 앞에서 주인을 찾으려 집어 든 물건은 무엇인가요? 한글 두 글자로 쳐 보세요.',
        answer: '장갑',
        spell: '지읒, 아, 이응. 기역, 아, 비읍. 장, 갑.',
        first: '장',
        hint: [
          '첫째 문단에서 손에 끼는 겨울 물건 이름을 들어 보세요.',
          '두 글자 낱말이에요. 어려우면 한 글자씩 듣기를 써 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '빨간 장갑이 레오 것이라며 바로 주려는 친구에게 글대로 고쳐 줄 말은 무엇인가요?',
        choices: [
          '레오 것은 파란색이고 빨간 장갑은 샘 것이에요.',
          '레오 것은 빨간색이고 파란 장갑은 샘 것이에요.',
          '빨간 장갑은 눈송이가 아침에 잃어버린 것이에요.'
        ],
        answer: '레오 것은 파란색이고 빨간 장갑은 샘 것이에요.',
        hint: [
          '둘째 문단에서 레오의 장갑 색과 빨간 장갑의 진짜 주인을 함께 확인해 보세요.',
          '두 정보가 모두 글과 맞는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        q: '빨간 장갑 주인과 눈송이가 빌린 물건을 모두 바르게 이은 것은 무엇인가요?',
        choices: [
          '빨간 장갑은 샘 것이고 레오에게 여분 장갑을 빌려요.',
          '빨간 장갑은 레오 것이고 샘에게 여분 장갑을 빌려요.',
          '빨간 장갑은 샘 것이고 레오에게 모자를 빌려요.'
        ],
        answer: '빨간 장갑은 샘 것이고 레오에게 여분 장갑을 빌려요.',
        hint: [
          '둘째 문단의 주인 확인과 셋째 문단의 빌리기 요청을 합쳐 보세요.',
          '주인과 빌린 물건이 모두 글과 맞는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 1,
        para: 0,
        q: '친구에게 네 것이라고 직접 말할 때 "It is not mine. It is (빈칸)."의 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '친구에게 네 것이라고 직접 말할 때',
          { text: 'It is not mine. It is', lang: 'en-US' },
          '빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'yours', lang: 'en-US' },
          { text: 'mine', lang: 'en-US' },
          { text: 'cold', lang: 'en-US' }
        ],
        answer: { text: 'yours', lang: 'en-US' },
        hint: [
          '내 것과 반대되는 네 것이라는 소유 대명사를 떠올려 보세요.',
          '첫째 문단에서 레오에게 네 것인지 물을 때 쓴 낱말을 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 1,
        q: '복도 문 앞 대화 전체의 내용으로 가장 알맞은 것은 무엇인가요?',
        choices: [
          '장갑 주인을 확인하고 손 시린 눈송이가 여분을 빌려요.',
          '레오가 파란 장갑을 잃어버려 하루 종일 찾아요.',
          '샘이 눈송이에게 빨간 목도리를 빌려주어요.'
        ],
        answer: '장갑 주인을 확인하고 손 시린 눈송이가 여분을 빌려요.',
        hint: [
          '세 문단에서 일어난 두 가지 핵심 사건을 함께 떠올려 보세요.',
          '주인 확인과 빌리기가 모두 담긴 보기를 고르세요.'
        ]
      }
    ]
  },

  /* ==================== 5일차: 간식 가게 ==================== */
  5: {
    title: '간식 가게',
    words: [],
    board: {
      pose: 'happy',
      open: [
        '안녕! 눈송이가 따뜻한 겨울 간식 소식을 가져왔어.',
        '오늘은 방과 후 레오와 함께 간식 가게에 들른 이야기를 영어로 들려줄게.'
      ],
      story: [],
      together: [
        {
          title: '겨울 간식 가게 대화와 오늘 할 일',
          lines: [
            '오늘은 레오와 눈송이가 겨울 간식 가게에서 정중히 주문하고 값을 묻는 하루를 영어로 배워요.',
            { text: 'Seller: Welcome! Would you like some warm tea?', lang: 'en-US' },
            { text: "Snow: Yes, please! How much is a fish-shaped pastry? Seller: It's two dollars.", lang: 'en-US' },
            { text: "Seller: Would you like some cold water? Leo: No, thanks. It's cold today.", lang: 'en-US' },
            '먼저 간식 가게 대화로 권유, 수락과 거절, 가격 묻기를 익힌 뒤 두 장면을 각자 풀어 볼 거예요.'
          ]
        },
        {
          title: '함께 풀기 1 · 정중한 권유 응답과 까닭 추론',
          paras: [
            { text: "Seller: Would you like some cold water? Leo: No, thanks. It's cold today.", lang: 'en-US' }
          ],
          q: '레오가 차가운 물을 거절한 까닭은 무엇인가요?',
          choices: [
            '오늘 날씨가 춥기 때문이에요.',
            '물이 너무 비싸기 때문이에요.',
            '이미 물을 마셨기 때문이에요.'
          ],
          steps: [
            'No, thanks는 정중히 거절하는 말이에요.',
            '바로 뒤에 나오는 It\'s cold today가 거절한 까닭이에요.'
          ],
          answer: '오늘 날씨가 춥기 때문이에요.',
          why: '수락이나 거절 뒤에는 그 까닭이나 원하는 대안이 이어져요.',
          pair: 'A1·A2·A5·A10, B1·B2·B5·B8'
        },
        {
          title: '함께 풀기 2 · 가격 묻기와 알맞은 대답',
          paras: [
            { text: 'Snow: How much is a fish-shaped pastry?', lang: 'en-US' }
          ],
          q: '눈송이가 붕어빵 값을 물었을 때 점원의 대답으로 알맞은 것은 무엇인가요?',
          choices: [
            { text: "It's two dollars.", lang: 'en-US' },
            { text: 'Yes, please.', lang: 'en-US' },
            { text: "It's Leo's hat.", lang: 'en-US' }
          ],
          steps: [
            'How much는 가격을 묻는 표현이에요.',
            '돈의 금액을 알려 주는 대답을 골라요.'
          ],
          answer: { text: "It's two dollars.", lang: 'en-US' },
          why: 'How much 질문에는 숫자와 돈 단위가 담긴 대답이 어울려요.',
          pair: 'A3·A6·A9·A11, B3·B7·B9'
        },
        {
          title: '함께 풀기 3 · 주문 순서 배열하기',
          paras: [
            { text: 'Seller: Would you like some warm tea? Snow: Yes, please!', lang: 'en-US' },
            { text: "Snow: How much is a fish-shaped pastry? Seller: It's two dollars.", lang: 'en-US' },
            { text: 'Seller: Would you like some cold water? Leo: No, thanks.', lang: 'en-US' }
          ],
          q: '간식 가게 대화에서 일어난 순서로 바른 것은 무엇인가요?',
          choices: [
            '따뜻한 차 수락, 붕어빵 값 묻기, 찬물 거절',
            '붕어빵 값 묻기, 찬물 거절, 따뜻한 차 수락',
            '찬물 거절, 따뜻한 차 수락, 붕어빵 값 묻기'
          ],
          steps: [
            '먼저 따뜻한 차를 수락하고, 다음으로 붕어빵 값을 물었어요.',
            '마지막에 차가운 물을 정중히 거절했어요.'
          ],
          answer: '따뜻한 차 수락, 붕어빵 값 묻기, 찬물 거절',
          why: '대화마다 주문하거나 물은 내용을 차례로 세워 확인해요.',
          pair: 'A4, B4·B10'
        },
        {
          title: '함께 풀기 4 · 권유 문장 만들기와 맥락 쓰기',
          paras: [
            '정중히 권할 때는 Would you, like, some, 음식 이름 순서로 놓아요.'
          ],
          q: '「따뜻한 우유 좀 드실래요?」를 영어로 바르게 만든 문장은 무엇인가요?',
          choices: [
            { text: 'Would you like some warm milk?', lang: 'en-US' },
            { text: 'Would like you some warm milk?', lang: 'en-US' },
            { text: 'You would some like warm milk?', lang: 'en-US' }
          ],
          steps: [
            '질문이므로 Would you를 맨 앞에 놓고 like some을 이어 놓아요.',
            '마지막에 권할 음식 이름 warm milk를 놓아요.'
          ],
          answer: { text: 'Would you like some warm milk?', lang: 'en-US' },
          why: 'Would you like some 틀을 익히면 어떤 음식도 정중히 권할 수 있어요.',
          pair: 'A7·A8, B6'
        },
        {
          title: '가격 묻는 문장 시범',
          lines: [
            '하나의 값을 물을 때는 How much is, 여러 개 값을 물을 때는 How much are 뒤에 이름을 놓아요.',
            { text: 'How much is this warm tea? How much are two pastries?', lang: 'en-US' },
            '이제 간식 가게에서 주문하고 친구 샘과 나누는 이야기를 각자 풀어 볼 거예요.'
          ],
          pair: 'A12'
        }
      ],
      share: '오늘 주문한 겨울 간식과 가격 영어 표현을 친구들에게 들려줄래요?',
      close: [
        '따뜻한 간식 이야기를 함께해서 즐거웠어. 내일 또 만나!',
        { text: 'Bye, bye!', lang: 'en-US' }
      ],
      draw: '김이 모락모락 나는 붕어빵과 따뜻한 차를 그려 줄래요?'
    },
    texts: [
      {
        title: '간식 가게 · 샘과 함께 나누기',
        kind: '대화',
        paras: [
          { text: "Snow: Sam, would you like some sweet cookies? Sam: No, thanks. I'm full, but I'd like some warm tea.", lang: 'en-US' },
          { text: 'Leo: Here is the menu. One fish-shaped pastry is two dollars, and one cup of warm tea is one dollar.', lang: 'en-US' },
          { text: 'Leo: How much are two pastries and one tea? Seller: Five dollars, please. Enjoy your warm snacks!', lang: 'en-US' }
        ]
      },
      {
        title: '방과 후 · 붕어빵 주문하기',
        kind: '대화',
        paras: [
          { text: 'Seller: Welcome! Would you like a sweet fish-shaped pastry? Snow: Yes, please! Two pastries, please.', lang: 'en-US' },
          { text: "Seller: Would you like some cold juice too? Leo: No, thanks. It's cold today.", lang: 'en-US' },
          { text: 'Snow: How much are they? Seller: Four dollars, please. Here are your warm pastries!', lang: 'en-US' }
        ]
      }
    ],
    teacher: [
      {
        kind: 'step',
        title: 'Warm pastry! 붕어빵 담기',
        min: 4,
        goal: '붕어빵을 하나씩 담으며 수량 증가와 감사 표현을 경험해요.',
        effect: '첫째와 둘째는 놓는 소리와 붕어빵 하나·둘, 셋째는 반짝 소리와 맛있는 간식 말이 나와요.',
        talkC: '학생 C, 어제 Warm scarf를 감았어요. 오늘은 붕어빵을 담아요. Yummy 이라고 해야지.',
        talkD: '학생 D, 놓는 소리 두 번 뒤 반짝 소리와 Yummy가 들려요. 따라 해 보세요. Yummy.',
        expectC: '칸을 두드리며 늘어나는 붕어빵을 보고 Yummy를 말해요.',
        expectD: '놓는 소리 두 번 뒤 반짝 소리를 기다리고 Yummy를 따라 말해요.',
        other: '상대가 담는 소리를 함께 듣고 다음 판에 역할을 바꿔요. 번갈아 2~3판 천천히 하면 약 4분이에요.',
        easy: '교사가 두 개 담고 마지막 세 번째만 학생이 맡아요.',
        more: '학생이 Yummy를 말하면 교사가 다음 단계를 눌러요.',
        none: '10초 기다린 뒤 교사가 한 개 시범으로 담아 들려줘요.',
        model: 'Warm scarf를 감았어요. 오늘은 따뜻한 붕어빵을 담아요.',
        prompt: '따라 해 보세요. Yummy.',
        pad: '붕어빵 하나 담기',
        art: { shape: 'fishbread', n: 0 },
        steps: [
          { sfx: 'place', art: { shape: 'fishbread', n: 1 }, say: { text: 'One warm pastry!', lang: 'en-US' } },
          { sfx: 'place', art: { shape: 'fishbread', n: 2 }, say: { text: 'Two warm pastries!', lang: 'en-US' } },
          { sfx: 'sparkle', art: { shape: 'fishbread', n: 3 }, say: { text: 'Yummy! Thank you!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'step',
        title: '동전 하나씩 내기',
        min: 5,
        rest: true,
        goal: '간식 값을 동전으로 하나씩 내며 차례 주고받기를 경험해요.',
        effect: '첫째와 둘째는 놓는 소리와 동전 하나·둘, 셋째는 종소리와 건네는 인사가 나와요.',
        talkC: '학생 C, 동전을 하나씩 내요. Coin 이라고 해야지.',
        talkD: '학생 D, 놓는 소리 두 번 뒤 종소리와 인사가 들려요. 따라 해 보세요. Here you are.',
        expectC: '두드림이나 말로 동전 내기에 참여해요.',
        expectD: '놓는 소리 뒤 종소리를 기다리며 인사를 따라 말해요.',
        other: '한 학생이 내는 동안 다른 학생은 소리를 듣고 다음 판에 바꿔요. 번갈아 2~3판 천천히 하면 약 5분이에요.',
        easy: '교사가 동전 두 개를 내고 마지막만 학생과 함께해요.',
        more: '두 학생이 번갈아 동전을 하나씩 내며 차례를 맞춰요.',
        none: '10초 기다린 뒤 교사가 한 번 시범을 보이고 쉬는 마디로 가요.',
        model: '간식 값을 내요. 동전을 하나씩 놓아요.',
        prompt: '따라 해 보세요. Here you are.',
        pad: '동전 하나 내기',
        art: { shape: 'coin', n: 1 },
        steps: [
          { sfx: 'place', art: { shape: 'coin', n: 1 }, say: { text: 'One coin!', lang: 'en-US' } },
          { sfx: 'place', art: { shape: 'coin', n: 2 }, say: { text: 'Two coins!', lang: 'en-US' } },
          { sfx: 'chime', art: { shape: 'coin', n: 3 }, say: { text: 'Here you are! Thanks!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'choose',
        title: 'Yes, please와 No, thanks 고르기',
        min: 4,
        goal: '간식을 받는 Yes, please와 사양하는 No, thanks 중 원하는 표현을 골라요.',
        effect: '왼쪽은 반짝 소리와 과자 수락, 오른쪽은 종소리와 차로 바꾸는 정중한 거절이 나와요.',
        talkC: '학생 C, 받을 때 Yes, please와 사양할 때 No, thanks가 있어요. 원하는 쪽을 짚거나 Yes, please 이라고 해야지.',
        talkD: '학생 D, Yes, please, No, thanks가 있어요. 하나를 말해 보세요.',
        expectC: '원하는 색 칸을 짚거나 두 표현 중 하나를 말해요.',
        expectD: '두 표현을 듣고 원하는 쪽을 말하거나 손짓으로 알려요.',
        other: '상대가 고른 표현을 함께 듣고 다음 차례에 자기 것을 골라요.',
        easy: '두 칸을 한 번씩 들려준 뒤 반응한 쪽을 한 번 더 들어요.',
        more: '다음 판에는 두 표현을 반대로 말해 다시 골라요.',
        none: '선택 신호를 확인하지 못하면 시범으로 들려주고 선택으로 기록하지 않아요.',
        model: 'Yes, please와 No, thanks가 있어요. 하나를 골라요.',
        prompt: 'Yes, please. No, thanks. 하나를 말해 보세요.',
        art: { shape: 'cookie' },
        options: [
          { pad: 'Yes, please 듣기', sfx: 'sparkle', art: { shape: 'cookie' }, say: { text: 'Yes, please! Sweet cookie!', lang: 'en-US' } },
          { pad: 'No, thanks 듣기', sfx: 'chime', art: { shape: 'cup' }, say: { text: 'No, thanks! Warm tea, please.', lang: 'en-US' } }
        ]
      },
      {
        kind: 'step',
        title: '간식 하나 더, 그만',
        min: 4,
        goal: '간식을 더 받을지 그만할지 스스로 결정해 표현해요.',
        effect: '더 칸을 누를 때마다 붕어빵, 귤, 과자가 차례로 나오고, 그만 칸을 누르면 활동을 마쳐요.',
        talkC: '학생 C, 더 받으려면 더, 멈추려면 그만 이라고 해야지.',
        talkD: '학생 D, 간식을 더 받거나 그만할 수 있어요. 따라 해 보세요. 더. 그만.',
        expectC: '더를 누르거나 두드리고, 멈추고 싶을 때 그만을 골라요.',
        expectD: '더 또는 그만을 말하거나 평소 신호로 의사를 알려요.',
        other: '상대가 고른 간식 소리를 함께 들어요.',
        easy: '한 번만 받고 바로 그만 칸을 눌러 마쳐요.',
        more: '세 가지 간식을 들은 뒤 스스로 그만을 누르게 기다려요.',
        none: '뜻을 확인하지 못하면 교사가 멈춰요. 분명한 거절 신호일 때만 쉬고 싶어 함으로 기록해요.',
        model: '따뜻한 간식이 있어요. 더 받으려면 더, 끝내려면 그만, 하고 말해요.',
        prompt: '더, 그만. 하나를 말해 보세요.',
        pad: '간식 하나 더 받기',
        art: { shape: 'fishbread', n: 1 },
        steps: [
          { sfx: 'place', art: { shape: 'fishbread', n: 1 }, say: { text: 'One more pastry!', lang: 'en-US' } },
          { sfx: 'place', art: { shape: 'tangerine', n: 1 }, say: { text: 'One sweet tangerine!', lang: 'en-US' } },
          { sfx: 'sparkle', art: { shape: 'cookie', n: 1 }, say: { text: 'One warm cookie! Yummy!', lang: 'en-US' } }
        ],
        stop: { pad: '그만', say: '그만할게요. 오늘 영어 활동이 끝났어요.' }
      }
    ],
    A: [
      { type: 'read', text: 0 },
      {
        type: 'choice',
        text: 0,
        para: 0,
        q: '첫째 문단에서 샘이 달콤한 과자를 거절한 까닭은 무엇인가요?',
        choices: [
          '이미 배가 부르기 때문이에요.',
          '과자가 너무 차갑기 때문이에요.',
          '과자 값이 너무 비싸기 때문이에요.',
          '집에 빨리 가야 하기 때문이에요.'
        ],
        answer: '이미 배가 부르기 때문이에요.',
        hint: [
          '첫째 문단에서 샘이 No, thanks 바로 뒤에 한 말을 보세요.',
          'I\'m full이 어떤 상태를 뜻하는지 생각해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 0,
        q: '첫째 문단에서 샘이 과자 대신 마시고 싶어 한 것은 무엇인가요?',
        choices: [
          { text: 'warm tea', lang: 'en-US' },
          { text: 'cold juice', lang: 'en-US' },
          { text: 'a warm pastry', lang: 'en-US' },
          { text: 'sweet cookies', lang: 'en-US' }
        ],
        answer: { text: 'warm tea', lang: 'en-US' },
        hint: [
          '첫째 문단에서 but 뒤에 샘이 원한다고 말한 것을 찾아보세요.',
          'I\'d like some 뒤에 나오는 음료를 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 0,
        q: '친구가 "Would you like some warm tea?"라고 권할 때 정중히 수락하는 대답은 무엇인가요?',
        say: [
          '친구가',
          { text: 'Would you like some warm tea?', lang: 'en-US' },
          '라고 권할 때 정중히 수락하는 대답은 무엇인가요?'
        ],
        choices: [
          { text: 'Yes, please!', lang: 'en-US' },
          { text: "It's five dollars.", lang: 'en-US' },
          { text: 'Whose tea is this?', lang: 'en-US' },
          { text: 'Walk slowly, please.', lang: 'en-US' }
        ],
        answer: { text: 'Yes, please!', lang: 'en-US' },
        hint: [
          '간식이나 음료를 권할 때 고맙게 받는 표현을 떠올려 보세요.',
          '가격이나 주인 질문이 아닌 수락 표현을 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '샘과 함께한 간식 가게 대화의 순서로 바른 것은 무엇인가요?',
        choices: [
          '과자 권유와 거절, 메뉴 가격 확인, 총액 묻기',
          '총액 묻기, 과자 권유와 거절, 메뉴 가격 확인',
          '메뉴 가격 확인, 총액 묻기, 과자 권유와 거절',
          '과자 권유와 거절, 총액 묻기, 메뉴 가격 확인'
        ],
        answer: '과자 권유와 거절, 메뉴 가격 확인, 총액 묻기',
        hint: [
          '세 문단에서 일어난 대화를 차례대로 떠올려 보세요.',
          '다섯 달러를 들은 장면이 몇째 문단인지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 0,
        q: '첫째 문단의 "full"은 문맥상 어떤 뜻으로 쓰였나요?',
        say: [
          '첫째 문단의',
          { text: 'full', lang: 'en-US' },
          '은 문맥상 어떤 뜻으로 쓰였나요?'
        ],
        choices: [
          '배가 부른',
          '배가 고픈',
          '목이 마른',
          '몹시 추운'
        ],
        answer: '배가 부른',
        hint: [
          '샘이 과자는 먹지 않겠다고 거절하며 든 이유를 생각해 보세요.',
          '음식을 더 먹기 어려운 상태를 뜻하는 보기를 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '가게에서 붕어빵 값을 물을 때 "(빈칸) much is this pastry?"의 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '가게에서 붕어빵 값을 물을 때',
          '빈칸',
          { text: 'much is this pastry?', lang: 'en-US' },
          '의 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'How', lang: 'en-US' },
          { text: 'Whose', lang: 'en-US' },
          { text: 'Where', lang: 'en-US' },
          { text: 'Who', lang: 'en-US' }
        ],
        answer: { text: 'How', lang: 'en-US' },
        hint: [
          '셋째 문단에서 레오가 가격을 물을 때 맨 앞에 쓴 낱말을 보세요.',
          'much와 함께 얼마인지 묻는 의문사를 고르세요.'
        ]
      },
      {
        type: 'build',
        text: 0,
        para: 0,
        q: '대화 내용을 바탕으로 「따뜻한 차 좀 드실래요?」 문장을 만들어 보세요.',
        blocks: [
          { text: 'would you', lang: 'en-US' },
          { text: 'like', lang: 'en-US' },
          { text: 'some', lang: 'en-US' },
          { text: 'warm tea', lang: 'en-US' }
        ],
        fullText: 'Would you like some warm tea?',
        fullSay: { text: 'Would you like some warm tea?', lang: 'en-US' },
        hint: [
          '정중하게 권하는 질문이 어떤 표현으로 시작하는지 떠올려 보세요.',
          '원하는지 묻는 동사 뒤에 수량 말과 음료 이름을 차례로 이어 보세요.'
        ]
      },
      {
        type: 'type',
        text: 0,
        para: 0,
        q: '첫째 문단에서 샘이 마시고 싶어 한 따뜻한 음료를 영문 세 글자로 쳐 보세요.',
        say: '첫째 문단에서 샘이 마시고 싶어 한 따뜻한 음료를 영문 세 글자로 쳐 보세요.',
        answer: 'tea',
        answerSay: { text: 'Tea', lang: 'en-US' },
        spell: '티, 이, 에이. 세 글자예요.',
        first: { text: 't', lang: 'en-US' },
        hint: [
          '첫째 문단 끝에서 warm 뒤에 나오는 음료 이름을 찾아보세요.',
          '철자가 어려우면 한 글자씩 듣기를 써 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '둘째와 셋째 문단에서 붕어빵 두 개와 차 한 잔 값이 다섯 달러인 까닭은 무엇인가요?',
        choices: [
          '붕어빵은 하나에 2달러, 차는 1달러라서',
          '붕어빵은 하나에 1달러, 차는 3달러라서',
          '붕어빵은 하나에 3달러, 차는 무료라서',
          '붕어빵과 차 모두 하나에 2달러라서'
        ],
        answer: '붕어빵은 하나에 2달러, 차는 1달러라서',
        hint: [
          '둘째 문단의 메뉴판에서 붕어빵과 차의 가격을 하나씩 확인해 보세요.',
          '메뉴에 적힌 두 단가가 각각 맞는지 확인한 뒤 전체 합계를 계산해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '글 전체에서 샘의 선택과 레오의 주문이 모두 맞는 설명은 어느 것인가요?',
        choices: [
          '샘은 차를 골랐고 레오는 붕어빵 둘과 차 하나를 물었어요.',
          '샘은 과자를 골랐고 레오는 과자 둘과 차 하나를 물었어요.',
          '샘은 붕어빵을 골랐고 레오는 총 네 달러를 물었어요.',
          '샘은 아무것도 안 골랐고 레오는 차 두 잔만 물었어요.'
        ],
        answer: '샘은 차를 골랐고 레오는 붕어빵 둘과 차 하나를 물었어요.',
        hint: [
          '첫째 문단의 샘 선택과 셋째 문단의 레오 주문을 합쳐 보세요.',
          '두 사실이 모두 글과 일치하는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 0,
        para: 0,
        q: '배가 불러 간식을 정중히 사양할 때 "No, (빈칸). I am full."의 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '배가 불러 간식을 정중히 사양할 때',
          { text: 'No,', lang: 'en-US' },
          '빈칸',
          { text: 'I am full.', lang: 'en-US' },
          '의 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'thanks', lang: 'en-US' },
          { text: 'please', lang: 'en-US' },
          { text: 'sorry', lang: 'en-US' },
          { text: 'hello', lang: 'en-US' }
        ],
        answer: { text: 'thanks', lang: 'en-US' },
        hint: [
          '첫째 문단에서 샘이 정중히 거절할 때 No 뒤에 붙인 말을 보세요.',
          '거절하면서도 고마움을 전하는 영어 낱말을 고르세요.'
        ]
      },
      {
        type: 'build',
        extra: true,
        text: 0,
        para: 1,
        q: '칠판에서 배운 가격 묻기를 떠올려 「이 달콤한 과자는 얼마예요?」 문장을 만들어 보세요.',
        blocks: [
          { text: 'how much', lang: 'en-US' },
          { text: 'is', lang: 'en-US' },
          { text: 'this', lang: 'en-US' },
          { text: 'sweet cookie', lang: 'en-US' }
        ],
        fullText: 'How much is this sweet cookie?',
        fullSay: { text: 'How much is this sweet cookie?', lang: 'en-US' },
        hint: [
          '얼마인지 묻는 덩어리 how much를 맨 앞에 놓아 보세요.',
          'is 뒤에 이 달콤한 과자를 차례로 이어 놓아 보세요.'
        ]
      }
    ],
    B: [
      { type: 'read', text: 1 },
      {
        type: 'choice',
        text: 1,
        para: 0,
        q: '첫째 문단에서 눈송이가 주문한 간식과 개수는 무엇인가요?',
        choices: [
          '달콤한 붕어빵 두 개예요.',
          '달콤한 붕어빵 네 개예요.',
          '따뜻한 과자 두 개예요.'
        ],
        answer: '달콤한 붕어빵 두 개예요.',
        hint: [
          '첫째 문단에서 점원이 권한 간식과 눈송이가 말한 숫자를 들어 보세요.',
          '간식 이름과 개수가 모두 맞는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '둘째 문단에서 레오가 차가운 주스를 거절한 까닭은 무엇인가요?',
        choices: [
          '오늘 날씨가 춥기 때문이에요.',
          '주스가 다 떨어졌기 때문이에요.',
          '돈이 모자라기 때문이에요.'
        ],
        answer: '오늘 날씨가 춥기 때문이에요.',
        hint: [
          '둘째 문단에서 레오가 No, thanks 바로 뒤에 한 말을 들어 보세요.',
          '날씨와 이어지는 까닭을 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 2,
        q: '눈송이가 "How much are they?" 하고 물었을 때 점원의 알맞은 대답은 무엇인가요?',
        say: [
          '눈송이가',
          { text: 'How much are they?', lang: 'en-US' },
          '하고 물었을 때 점원의 알맞은 대답은 무엇인가요?'
        ],
        choices: [
          { text: 'Four dollars, please.', lang: 'en-US' },
          { text: 'Yes, please.', lang: 'en-US' },
          { text: 'Nice to meet you.', lang: 'en-US' }
        ],
        answer: { text: 'Four dollars, please.', lang: 'en-US' },
        hint: [
          '셋째 문단에서 눈송이가 붕어빵 값을 물었을 때 점원이 말한 금액을 들어 보세요.',
          '가격을 알려 주는 영어 대답을 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        q: '방과 후 간식 가게에서 일어난 순서로 알맞은 것은 무엇인가요?',
        choices: [
          '붕어빵 주문, 주스 거절, 값 묻기',
          '값 묻기, 붕어빵 주문, 주스 거절',
          '주스 거절, 값 묻기, 붕어빵 주문'
        ],
        answer: '붕어빵 주문, 주스 거절, 값 묻기',
        hint: [
          '세 문단에서 일어난 일을 처음부터 차례로 떠올려 보세요.',
          '네 달러를 들은 장면이 몇째 문단인지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 0,
        q: '첫째 문단의 "sweet"은 문맥상 어떤 뜻인가요?',
        say: [
          '첫째 문단의',
          { text: 'sweet', lang: 'en-US' },
          '은 문맥상 어떤 뜻인가요?'
        ],
        choices: [
          '달콤한',
          '차가운',
          '무거운'
        ],
        answer: '달콤한',
        hint: [
          '겨울 간식인 붕어빵의 맛을 설명할 때 쓴 낱말이에요.',
          '온도나 무게가 아니라 맛을 뜻하는 보기를 고르세요.'
        ]
      },
      {
        type: 'type',
        text: 1,
        para: 0,
        q: '첫째 문단에서 눈송이가 두 개 주문한 겨울 간식은 무엇인가요? 한글 세 글자로 쳐 보세요.',
        say: '첫째 문단에서 눈송이가 두 개 주문한 겨울 간식은 무엇인가요? 한글 세 글자로 쳐 보세요.',
        answer: '붕어빵',
        spell: '비읍, 우, 이응. 이응, 어. 쌍비읍, 아, 이응. 붕, 어, 빵.',
        first: '붕',
        hint: [
          '첫째 문단과 셋째 문단에서 따뜻하게 받아 간 겨울 간식 이름을 들어 보세요.',
          '세 글자 낱말이에요. 어려우면 한 글자씩 듣기를 써 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '추운 날 점원이 차가운 주스를 권할 때 글처럼 정중히 거절하는 말은 무엇인가요?',
        choices: [
          '괜찮아요, 오늘은 추워서 안 마실게요.',
          '네, 차가운 주스 두 잔 주세요.',
          '이 주스는 누구 것인지 물어볼게요.'
        ],
        answer: '괜찮아요, 오늘은 추워서 안 마실게요.',
        hint: [
          '둘째 문단에서 레오가 거절하며 덧붙인 이유를 떠올려 보세요.',
          '정중한 거절과 추운 날씨 까닭이 모두 담긴 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        q: '두 친구가 고른 간식과 거절한 음료, 값이 모두 맞는 설명은 어느 것인가요?',
        choices: [
          '붕어빵 둘을 4달러에 사고 주스는 거절했어요.',
          '붕어빵 넷을 4달러에 사고 주스도 마셨어요.',
          '주스 둘을 4달러에 사고 붕어빵은 거절했어요.'
        ],
        answer: '붕어빵 둘을 4달러에 사고 주스는 거절했어요.',
        hint: [
          '세 문단의 주문, 거절, 금액 정보를 하나씩 맞춰 보세요.',
          '세 가지 사실이 모두 글과 일치하는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 1,
        para: 0,
        q: '친구에게 차를 권할 때 "Would you (빈칸) some tea?"의 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '친구에게 차를 권할 때',
          { text: 'Would you', lang: 'en-US' },
          '빈칸',
          { text: 'some tea?', lang: 'en-US' },
          '의 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'like', lang: 'en-US' },
          { text: 'walk', lang: 'en-US' },
          { text: 'open', lang: 'en-US' }
        ],
        answer: { text: 'like', lang: 'en-US' },
        hint: [
          '첫째 문단에서 점원이 간식을 권할 때 쓴 표현을 떠올려 보세요.',
          'Would you 뒤에 이어져 원하시는지 묻는 낱말을 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 1,
        q: '방과 후 간식 가게 대화 전체의 내용으로 가장 알맞은 것은 무엇인가요?',
        choices: [
          '레오와 눈송이가 주스는 거절하고 붕어빵 값을 물어 사요.',
          '레오와 눈송이가 돈이 부족해 붕어빵을 못 사요.',
          '레오와 눈송이가 붕어빵 대신 차가운 주스만 사요.'
        ],
        answer: '레오와 눈송이가 주스는 거절하고 붕어빵 값을 물어 사요.',
        hint: [
          '세 문단에서 두 친구가 무엇을 사고 무엇을 거절했는지 떠올려 보세요.',
          '글 전체의 흐름을 정확히 담은 보기를 고르세요.'
        ]
      }
    ]
  },

  /* ==================== 6일차: 겨울 소리 산책 ==================== */
  6: {
    title: '겨울 소리 산책',
    words: [],
    board: {
      pose: 'wonder',
      open: [
        '안녕! 귀를 기울여 보는 눈송이야.',
        '오늘은 레오와 겨울 소리를 찾아 산책한 이야기를 영어로 들려줄게.'
      ],
      story: [],
      together: [
        {
          title: '창가 겨울 소리 대화와 오늘 할 일',
          lines: [
            '오늘은 레오와 눈송이가 학교 안팎에서 여러 겨울 소리를 듣고 묘사하는 하루를 영어로 배워요.',
            { text: "Snow: Listen! What's that sound outside?", lang: 'en-US' },
            { text: 'Leo: I hear the winter wind. It sounds like a soft song.', lang: 'en-US' },
            { text: 'Snow: And snow is falling quietly on the ground.', lang: 'en-US' },
            '먼저 창가 대화로 소리 묻기와 진행형 표현을 익힌 뒤, 운동장 산책과 음악실 이야기를 각자 풀어 볼 거예요.'
          ]
        },
        {
          title: '함께 풀기 1 · 소리 묘사와 문맥 낱말 추론',
          paras: [
            { text: 'Leo: I hear the winter wind. It sounds like a soft song. Snow: Snow is falling quietly.', lang: 'en-US' }
          ],
          q: '이 대화에서 겨울바람과 눈이 내리는 모습의 설명으로 바른 것은 무엇인가요?',
          choices: [
            '바람은 부드러운 노래 같고 눈은 조용히 내려요.',
            '바람은 큰 종소리 같고 눈은 시끄럽게 내려요.',
            '바람이 멈추었고 눈 대신 비가 내려요.'
          ],
          steps: [
            'It sounds like는 무엇처럼 들린다는 뜻이고, quietly는 조용히라는 뜻이에요.',
            '바람의 비유와 눈이 내리는 방식이 모두 맞는 보기를 골라요.'
          ],
          answer: '바람은 부드러운 노래 같고 눈은 조용히 내려요.',
          why: '소리를 빗댄 말과 모양을 꾸미는 말을 함께 확인하면 장면이 또렷해져요.',
          pair: 'A1·A2·A5·A9·A10, B1·B2·B5·B8'
        },
        {
          title: '함께 풀기 2 · 소리 질문에 알맞은 대답과 진행형',
          paras: [
            { text: "Snow: What's that sound outside?", lang: 'en-US' }
          ],
          q: '무슨 소리인지 물었을 때 알맞은 대답은 무엇인가요?',
          choices: [
            { text: 'I hear the winter wind.', lang: 'en-US' },
            { text: "It's two dollars.", lang: 'en-US' },
            { text: 'Yes, please!', lang: 'en-US' }
          ],
          steps: [
            "What's that sound는 저 소리가 무엇인지 묻는 말이에요.",
            '무엇이 들리는지 I hear로 답하는 보기를 골라요. 지금 일어나는 일은 be동사와 -ing로 말해요.'
          ],
          answer: { text: 'I hear the winter wind.', lang: 'en-US' },
          why: '소리 질문에는 I hear나 It sounds like로 답하고, 지금 하는 행동은 진행형으로 나타내요.',
          pair: 'A3·A6·A11, B3·B7·B9'
        },
        {
          title: '함께 풀기 3 · 들은 소리 순서 배열하기',
          paras: [
            { text: "Snow: What's that sound? Leo: I hear the winter wind.", lang: 'en-US' },
            { text: 'Leo: It sounds like a soft song.', lang: 'en-US' },
            { text: 'Snow: Snow is falling quietly on the ground.', lang: 'en-US' }
          ],
          q: '창가 대화에서 나온 내용의 순서로 바른 것은 무엇인가요?',
          choices: [
            '바람 소리 듣기, 노래에 빗대기, 눈 내리는 모습',
            '눈 내리는 모습, 바람 소리 듣기, 노래에 빗대기',
            '노래에 빗대기, 눈 내리는 모습, 바람 소리 듣기'
          ],
          steps: [
            '먼저 바람 소리를 듣고, 다음으로 부드러운 노래에 빗대었어요.',
            '마지막에 눈이 조용히 내리는 모습을 말했어요.'
          ],
          answer: '바람 소리 듣기, 노래에 빗대기, 눈 내리는 모습',
          why: '들은 소리와 이어진 묘사를 차례대로 묶어 세워요.',
          pair: 'A4, B4·B10'
        },
        {
          title: '함께 풀기 4 · 진행형 문장 만들기와 맥락 쓰기',
          paras: [
            '지금 일어나는 일은 주어에 맞춰 am, is, are를 고르고 뒤에 -ing 낱말을 이어 놓아요.'
          ],
          q: '「작은 새가 부드럽게 노래하고 있어요.」를 영어로 바르게 만든 문장은 무엇인가요?',
          choices: [
            { text: 'A little bird is singing softly.', lang: 'en-US' },
            { text: 'A little bird singing is softly.', lang: 'en-US' },
            { text: 'Is singing a little bird softly.', lang: 'en-US' }
          ],
          steps: [
            '주어 A little bird는 하나이므로 be동사 is와 singing을 나란히 놓아요.',
            '어떻게 노래하는지 나타내는 softly를 문장 끝에 놓아요.'
          ],
          answer: { text: 'A little bird is singing softly.', lang: 'en-US' },
          why: '주어에 맞는 be동사(am, is, are) 뒤에 -ing 낱말을 세우면 지금 하는 행동을 나타낼 수 있어요.',
          pair: 'A7·A8, B6'
        },
        {
          title: '소리 비유 문장 시범',
          lines: [
            '무엇처럼 들린다고 말할 때는 It sounds like 뒤에 빗대는 대상을 놓아요.',
            { text: 'It sounds like a gentle song.', lang: 'en-US' },
            '이제 레오와 눈송이의 운동장 소리 산책과 음악실 이야기를 각자 풀어 볼 거예요.'
          ],
          pair: 'A12'
        }
      ],
      share: '오늘 들은 겨울 소리와 진행형 영어 문장을 친구들에게 들려줄래요?',
      close: [
        '겨울 소리를 함께 찾아서 즐거웠어. 내일 또 만나!',
        { text: 'Bye, bye!', lang: 'en-US' }
      ],
      draw: '종소리, 북소리, 눈 내리는 겨울 소리 장면을 그려 줄래요?'
    },
    texts: [
      {
        title: '오후 음악실과 눈길 · 실내와 실외 소리 비교',
        kind: '설명글',
        paras: [
          { text: "Inside the music room, Sam is playing a big drum. It sounds like loud thunder!", lang: 'en-US' },
          { text: 'Outside the window, the winter wind is blowing softly, and snow is falling quietly.', lang: 'en-US' },
          { text: 'The school yard feels very calm because soft snow holds sound and keeps the air quiet.', lang: 'en-US' }
        ]
      },
      {
        title: '운동장 산책 · 세 가지 겨울 소리',
        kind: '대화',
        paras: [
          { text: "Snow: Listen, Leo! What's that sound? Leo: I hear a school bell. It sounds clear and bright.", lang: 'en-US' },
          { text: 'Snow: Look up at the tree! A little bird is singing a happy song.', lang: 'en-US' },
          { text: 'Leo: Now listen to our boots. Our boots are crunching softly on the white snow.', lang: 'en-US' }
        ]
      }
    ],
    teacher: [
      {
        kind: 'step',
        title: 'Ding, dong! 종소리 듣기',
        min: 4,
        goal: '종을 울릴 때마다 맑은 종소리가 들리고 I hear a bell 표현을 경험해요.',
        effect: '첫째와 둘째는 종소리와 듣기 안내, 셋째는 맑은 여운 소리와 겨울 종소리 말이 나와요.',
        talkC: '학생 C, 어제 Yummy 간식을 먹었어요. 오늘은 종소리를 들어요. Bell 이라고 해야지.',
        talkD: '학생 D, 종소리가 두 번 난 뒤 맑은 종소리와 Bell이 들려요. 따라 해 보세요. Bell.',
        expectC: '칸을 두드리며 종 그림에 반응하거나 Bell을 말해요.',
        expectD: '종소리 두 번 뒤 여운 소리를 기다리며 Bell을 따라 말해요.',
        other: '상대가 울리는 소리를 함께 듣고 다음 판에 역할을 바꿔요. 번갈아 2~3판 천천히 하면 약 4분이에요.',
        easy: '교사가 두 번 울리고 마지막 세 번째만 학생이 맡아요.',
        more: '소리가 멈추기를 기다렸다가 다음 종을 울려요.',
        none: '10초 기다린 뒤 교사가 한 번 시범으로 울려 들려줘요.',
        model: 'Yummy 간식을 먹었어요. 오늘은 겨울 종소리를 들어요.',
        prompt: '따라 해 보세요. Bell.',
        pad: '종소리 듣기',
        art: { shape: 'bell' },
        steps: [
          { sfx: 'bell', art: { shape: 'bell' }, say: { text: 'Listen! Ding, dong!', lang: 'en-US' } },
          { sfx: 'bell', art: { shape: 'bell' }, say: { text: 'I hear a bell!', lang: 'en-US' } },
          { sfx: 'chime', art: { shape: 'bell' }, say: { text: 'Clear winter bell!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'step',
        title: '북소리 둥둥 맞추기',
        min: 5,
        rest: true,
        goal: '북을 한 번씩 두드려 둥둥 울리는 소리와 Drum 표현을 경험해요.',
        effect: '첫째와 둘째는 북소리와 북 그림, 셋째는 반짝 소리와 멋진 북소리 말이 나와요.',
        talkC: '학생 C, 북을 둥둥 두드려요. Drum 이라고 해야지.',
        talkD: '학생 D, 북소리 두 번 뒤 반짝 소리와 칭찬이 들려요. 따라 해 보세요. Drum.',
        expectC: '북소리에 맞춰 두드리거나 Drum을 말해요.',
        expectD: '북소리 두 번 뒤 반짝 소리를 예상하며 Drum을 따라 말해요.',
        other: '한 학생이 치는 동안 다른 학생은 소리를 듣고 다음 판에 바꿔요. 번갈아 2~3판 천천히 하면 약 5분이에요.',
        easy: '교사가 두 번 치고 마지막 완성만 학생과 함께해요.',
        more: '두 학생이 번갈아 한 번씩 북을 쳐 박자를 이어 가요.',
        none: '10초 기다린 뒤 교사가 한 번 시범을 보이고 쉬는 마디로 가요.',
        model: '음악실에 왔어요. 북을 천천히 두드려요.',
        prompt: '따라 해 보세요. Drum.',
        pad: '북 두드리기',
        art: { shape: 'drum' },
        steps: [
          { sfx: 'drum', art: { shape: 'drum', n: 1 }, say: { text: 'One drum!', lang: 'en-US' } },
          { sfx: 'drum', art: { shape: 'drum', n: 2 }, say: { text: 'Two drums!', lang: 'en-US' } },
          { sfx: 'sparkle', art: { shape: 'drum', n: 1 }, say: { text: 'It sounds great!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'choose',
        title: 'Wind와 Bell 고르기',
        min: 4,
        goal: '바람 소리 Wind와 종소리 Bell 중 듣고 싶은 겨울 소리를 스스로 골라요.',
        effect: '왼쪽 Wind는 부드러운 바람 소리, 오른쪽 Bell은 맑은 종소리와 함께 소리 말이 나와요.',
        talkC: '학생 C, 바람 Wind와 종 Bell이 있어요. 듣고 싶은 쪽을 짚거나 Wind 이라고 해야지.',
        talkD: '학생 D, Wind, Bell이 있어요. 하나를 말해 보세요.',
        expectC: '원하는 색 칸을 짚거나 Wind, Bell을 말해요.',
        expectD: '두 소리를 차례로 듣고 원하는 쪽을 말하거나 몸짓으로 골라요.',
        other: '상대가 고른 겨울 소리를 함께 듣고 다음 차례에 자기 소리를 골라요.',
        easy: '두 칸을 한 번씩 들려준 뒤 반응한 쪽을 한 번 더 들어요.',
        more: '다음 판에는 두 이름을 반대로 말해 다시 골라요.',
        none: '선택 신호를 확인하지 못하면 시범으로 들려주고 선택으로 기록하지 않아요.',
        model: '겨울바람 Wind와 종소리 Bell이 있어요. 하나를 골라요.',
        prompt: 'Wind, bell. 하나를 말해 보세요.',
        art: { shape: 'window' },
        options: [
          { pad: 'Wind 소리 듣기', sfx: 'wind', art: { shape: 'window' }, say: { text: 'I hear the wind!', lang: 'en-US' } },
          { pad: 'Bell 소리 듣기', sfx: 'bell', art: { shape: 'bell' }, say: { text: 'I hear the bell!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'step',
        title: '겨울 소리 더 듣기, 그만',
        min: 4,
        goal: '여러 겨울 소리를 더 들을지 그만할지 스스로 결정해 표현해요.',
        effect: '더 칸을 누를 때마다 종소리, 북소리, 새소리가 차례로 나오고, 그만 칸을 누르면 활동을 마쳐요.',
        talkC: '학생 C, 더 들으려면 더, 멈추려면 그만 이라고 해야지.',
        talkD: '학생 D, 소리를 더 듣거나 그만할 수 있어요. 따라 해 보세요. 더. 그만.',
        expectC: '더를 누르거나 두드리고, 멈추고 싶을 때 그만을 골라요.',
        expectD: '더 또는 그만을 말하거나 평소 신호로 의사를 전해요.',
        other: '상대가 고른 겨울 소리를 함께 들어요.',
        easy: '한 소리만 듣고 바로 그만 칸을 눌러 마쳐요.',
        more: '세 소리를 차례로 들은 뒤 스스로 그만을 고르게 기다려요.',
        none: '뜻을 확인하지 못하면 교사가 멈춰요. 분명한 거절 신호일 때만 쉬고 싶어 함으로 기록해요.',
        model: '겨울 소리가 있어요. 더 들으려면 더, 끝내려면 그만, 하고 말해요.',
        prompt: '더, 그만. 하나를 말해 보세요.',
        pad: '소리 하나 더 듣기',
        art: { shape: 'bell' },
        steps: [
          { sfx: 'bell', art: { shape: 'bell' }, say: { text: 'I hear a bell!', lang: 'en-US' } },
          { sfx: 'drum', art: { shape: 'drum' }, say: { text: 'I hear a drum!', lang: 'en-US' } },
          { sfx: 'bird', art: { shape: 'swallow' }, say: { text: 'I hear a bird!', lang: 'en-US' } }
        ],
        stop: { pad: '그만', say: '그만할게요. 오늘 영어 활동이 끝났어요.' }
      }
    ],
    A: [
      { type: 'read', text: 0 },
      {
        type: 'choice',
        text: 0,
        para: 0,
        q: '음악실 안에서 샘이 연주하는 악기는 무엇인가요?',
        choices: [
          '큰 북이에요.',
          '작은 종이에요.',
          '긴 피리예요.',
          '나무 피아노예요.'
        ],
        answer: '큰 북이에요.',
        hint: [
          '첫째 문단에서 샘이 연주하고 있는 악기 이름을 찾아보세요.',
          'a big drum이 어떤 악기인지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '셋째 문단에서 눈이 쌓인 운동장이 아주 조용한 까닭은 무엇인가요?',
        choices: [
          '부드러운 눈이 소리를 잡아 주어서',
          '운동장에 아무도 나오지 않아서',
          '겨울바람이 아주 세게 불어서',
          '음악실 문이 열려 있어서'
        ],
        answer: '부드러운 눈이 소리를 잡아 주어서',
        hint: [
          '셋째 문단에서 because 바로 뒤의 내용을 읽어 보세요.',
          'soft snow가 소리에 어떤 일을 하는지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 0,
        q: '음악실 앞에서 "What\'s that sound?" 하고 물었을 때 글 내용에 맞는 대답은 무엇인가요?',
        say: [
          '음악실 앞에서',
          { text: "What's that sound?", lang: 'en-US' },
          '하고 물었을 때 글 내용에 맞는 대답은 무엇인가요?'
        ],
        choices: [
          { text: 'I hear a big drum.', lang: 'en-US' },
          { text: "It's Sam's coat.", lang: 'en-US' },
          { text: 'No, thanks. I am full.', lang: 'en-US' },
          { text: 'Let us make a snowman.', lang: 'en-US' }
        ],
        answer: { text: 'I hear a big drum.', lang: 'en-US' },
        hint: [
          '무슨 소리인지 묻는 말에는 들리는 소리를 답해요.',
          '첫째 문단에서 음악실 안에서 들린 소리를 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '글에서 소개한 내용의 순서로 바른 것은 무엇인가요?',
        choices: [
          '음악실 북소리, 바깥 바람과 눈, 눈이 조용한 까닭',
          '눈이 조용한 까닭, 음악실 북소리, 바깥 바람과 눈',
          '바깥 바람과 눈, 눈이 조용한 까닭, 음악실 북소리',
          '음악실 북소리, 눈이 조용한 까닭, 바깥 바람과 눈'
        ],
        answer: '음악실 북소리, 바깥 바람과 눈, 눈이 조용한 까닭',
        hint: [
          '세 문단의 핵심 내용을 처음부터 차례로 떠올려 보세요.',
          '운동장이 조용한 까닭이 몇째 문단에 있는지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 0,
        q: '첫째 문단의 "thunder"는 문맥상 어떤 소리를 뜻하나요?',
        say: [
          '첫째 문단의',
          { text: 'thunder', lang: 'en-US' },
          '는 문맥상 어떤 소리를 뜻하나요?'
        ],
        choices: [
          '천둥소리',
          '새소리',
          '물방울 소리',
          '속삭이는 소리'
        ],
        answer: '천둥소리',
        hint: [
          '큰 북소리를 loud라는 말과 함께 빗댄 자연의 큰 소리예요.',
          '부드럽거나 작은 소리가 아니라 크고 웅장한 소리를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 1,
        q: '지금 겨울바람이 불고 있다고 "The wind is (빈칸) softly."라고 말할 때 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '지금 겨울바람이 불고 있다고',
          { text: 'The wind is', lang: 'en-US' },
          '빈칸',
          { text: 'softly.', lang: 'en-US' },
          '라고 말할 때 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'blowing', lang: 'en-US' },
          { text: 'eating', lang: 'en-US' },
          { text: 'reading', lang: 'en-US' },
          { text: 'buying', lang: 'en-US' }
        ],
        answer: { text: 'blowing', lang: 'en-US' },
        hint: [
          '둘째 문단에서 겨울바람이 부드럽게 부는 모습을 나타낸 진행형 낱말을 보세요.',
          '바람이 분다는 뜻에 -ing가 붙은 낱말을 고르세요.'
        ]
      },
      {
        type: 'build',
        text: 0,
        para: 0,
        q: '글 내용을 바탕으로 「샘이 큰 북을 치고 있어요.」 문장을 만들어 보세요.',
        blocks: [
          { text: 'sam', lang: 'en-US' },
          { text: 'is playing', lang: 'en-US' },
          { text: 'a big', lang: 'en-US' },
          { text: 'drum', lang: 'en-US' }
        ],
        fullText: 'Sam is playing a big drum.',
        fullSay: { text: 'Sam is playing a big drum.', lang: 'en-US' },
        hint: [
          '누가 연주하고 있는지 주어를 찾아 맨 앞에 놓아 보세요.',
          '지금 하고 있는 진행형 동사 뒤에 어떤 악기인지 이어 보세요.'
        ]
      },
      {
        type: 'type',
        text: 0,
        para: 1,
        q: '둘째 문단에서 창밖에서 부드럽게 불고 있는 것을 영문 네 글자로 쳐 보세요.',
        say: '둘째 문단에서 창밖에서 부드럽게 불고 있는 것을 영문 네 글자로 쳐 보세요.',
        answer: 'wind',
        answerSay: { text: 'Wind', lang: 'en-US' },
        spell: '더블유, 아이, 엔, 디. 네 글자예요.',
        first: { text: 'w', lang: 'en-US' },
        hint: [
          '둘째 문단에서 winter 바로 뒤에 나오는 날씨 낱말을 찾아보세요.',
          '철자가 어려우면 한 글자씩 듣기를 써 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '실내 음악실과 실외 운동장의 소리를 바르게 비교한 것은 무엇인가요?',
        choices: [
          '음악실 북은 천둥처럼 크고, 바깥은 부드럽고 조용해요.',
          '음악실 북은 조용하고, 바깥 바람은 천둥처럼 커요.',
          '음악실과 바깥 모두 큰 소리로 가득해요.',
          '음악실과 바깥 모두 아무 소리도 나지 않아요.'
        ],
        answer: '음악실 북은 천둥처럼 크고, 바깥은 부드럽고 조용해요.',
        hint: [
          '첫째 문단의 실내 소리와 둘째·셋째 문단의 실외 소리를 나누어 확인해 보세요.',
          '두 장소의 대비가 모두 글과 맞는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '글 전체에서 소리 묘사와 까닭이 모두 글과 일치하는 설명은 어느 것인가요?',
        choices: [
          '북소리는 천둥 같고, 부드러운 눈이 바깥을 조용하게 해요.',
          '바람은 천둥 같고, 단단한 얼음이 바깥을 시끄럽게 해요.',
          '북소리는 노래 같고, 눈이 녹아서 소리가 커져요.',
          '눈은 세게 떨어지고, 샘은 운동장에서 북을 쳐요.'
        ],
        answer: '북소리는 천둥 같고, 부드러운 눈이 바깥을 조용하게 해요.',
        hint: [
          '첫째 문단의 비유와 셋째 문단의 까닭을 합쳐 보세요.',
          '앞뒤 두 사실이 모두 글과 맞는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 0,
        para: 0,
        q: '바람이 노래처럼 들린다고 "It (빈칸) like a gentle song."이라고 할 때 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '바람이 노래처럼 들린다고',
          { text: 'It', lang: 'en-US' },
          '빈칸',
          { text: 'like a gentle song.', lang: 'en-US' },
          '이라고 할 때 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'sounds', lang: 'en-US' },
          { text: 'eats', lang: 'en-US' },
          { text: 'walks', lang: 'en-US' },
          { text: 'opens', lang: 'en-US' }
        ],
        answer: { text: 'sounds', lang: 'en-US' },
        hint: [
          '첫째 문단에서 북소리가 천둥처럼 들린다고 할 때 쓴 동사를 보세요.',
          'It 뒤에 붙어 어떻게 들린다는 뜻을 만드는 낱말을 고르세요.'
        ]
      },
      {
        type: 'build',
        extra: true,
        text: 0,
        para: 1,
        q: '둘째 문단 내용을 바탕으로 장소 말을 맨 끝에 두어 「바깥에 눈이 조용히 내리고 있어요.」 문장을 만들어 보세요.',
        blocks: [
          { text: 'snow', lang: 'en-US' },
          { text: 'is falling', lang: 'en-US' },
          { text: 'quietly', lang: 'en-US' },
          { text: 'outside', lang: 'en-US' }
        ],
        fullText: 'Snow is falling quietly outside.',
        fullSay: { text: 'Snow is falling quietly outside.', lang: 'en-US' },
        hint: [
          '무엇이 내리고 있는지 주어와 진행형 동사를 앞쪽에 놓아 보세요.',
          '어떻게 내리는지를 먼저 두고 장소 말을 맨 끝에 놓아 보세요.'
        ]
      }
    ],
    B: [
      { type: 'read', text: 1 },
      {
        type: 'choice',
        text: 1,
        para: 0,
        q: '첫째 문단에서 레오와 눈송이가 운동장에서 처음 들은 소리는 무엇인가요?',
        choices: [
          '맑고 밝은 학교 종소리예요.',
          '크고 무거운 북소리예요.',
          '거센 겨울바람 소리예요.'
        ],
        answer: '맑고 밝은 학교 종소리예요.',
        hint: [
          '첫째 문단에서 레오가 무엇이 들린다고 답했는지 들어 보세요.',
          'school bell과 clear, bright를 함께 떠올려 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '둘째 문단에서 나무 위에서 들린 소리는 무엇인가요?',
        choices: [
          '작은 새가 즐겁게 노래하는 소리예요.',
          '장화가 눈을 밟는 소리예요.',
          '교실 문이 열리는 소리예요.'
        ],
        answer: '작은 새가 즐겁게 노래하는 소리예요.',
        hint: [
          '둘째 문단에서 나무 위를 올려다보며 말한 동물을 들어 보세요.',
          'bird is singing이 무엇을 뜻하는지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 0,
        q: '눈송이가 "What\'s that sound?" 하고 물었을 때 알맞은 대답은 무엇인가요?',
        say: [
          '눈송이가',
          { text: "What's that sound?", lang: 'en-US' },
          '하고 물었을 때 알맞은 대답은 무엇인가요?'
        ],
        choices: [
          { text: 'I hear a school bell.', lang: 'en-US' },
          { text: "It's four dollars.", lang: 'en-US' },
          { text: 'Sure, here you are!', lang: 'en-US' }
        ],
        answer: { text: 'I hear a school bell.', lang: 'en-US' },
        hint: [
          '무슨 소리인지 묻는 질문에 들리는 것을 말하는 대답이에요.',
          '첫째 문단에서 레오가 한 대답을 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        q: '운동장 소리 산책에서 들은 소리의 순서로 알맞은 것은 무엇인가요?',
        choices: [
          '종소리, 새소리, 눈 밟는 소리',
          '눈 밟는 소리, 종소리, 새소리',
          '새소리, 눈 밟는 소리, 종소리'
        ],
        answer: '종소리, 새소리, 눈 밟는 소리',
        hint: [
          '첫째, 둘째, 셋째 문단에서 들은 소리를 차례로 떠올려 보세요.',
          '장화로 눈 밟는 소리가 몇째 문단에 나오는지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 0,
        q: '첫째 문단의 "clear"는 문맥상 어떤 뜻인가요?',
        say: [
          '첫째 문단의',
          { text: 'clear', lang: 'en-US' },
          '는 문맥상 어떤 뜻인가요?'
        ],
        choices: [
          '맑고 또렷한',
          '흐리고 무거운',
          '느리고 졸린'
        ],
        answer: '맑고 또렷한',
        hint: [
          '학교 종소리를 bright와 함께 설명한 낱말이에요.',
          '종소리가 깔끔하고 선명하게 울리는 느낌을 고르세요.'
        ]
      },
      {
        type: 'type',
        text: 1,
        para: 0,
        q: '첫째 문단에서 레오가 맑고 밝다고 들려준 학교 소리는 무엇인가요? 한글 세 글자로 쳐 보세요.',
        say: '첫째 문단에서 레오가 맑고 밝다고 들려준 학교 소리는 무엇인가요? 한글 세 글자로 쳐 보세요.',
        answer: '종소리',
        spell: '지읒, 오, 이응. 시옷, 오. 리을, 이. 종, 소, 리.',
        first: '종',
        hint: [
          '첫째 문단에서 school bell이 내는 소리를 세 글자로 떠올려 보세요.',
          '어려우면 한 글자씩 듣기나 첫 글자 힌트를 써 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '나무 위에서 북소리가 난다고 잘못 말한 친구에게 글 내용대로 알려 줄 말은 무엇인가요?',
        choices: [
          '나무 위에서는 작은 새가 노래하고 있어요.',
          '나무 위에서는 학교 종이 울리고 있어요.',
          '나무 위에서는 장화가 눈을 밟고 있어요.'
        ],
        answer: '나무 위에서는 작은 새가 노래하고 있어요.',
        hint: [
          '둘째 문단에서 나무 위를 보며 누가 무엇을 하고 있다고 했는지 들어 보세요.',
          '글에 나온 대상과 행동이 모두 맞는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        q: '운동장 산책에서 들은 두 소리와 모습이 모두 글과 맞는 설명은 어느 것인가요?',
        choices: [
          '새가 노래하고 장화로 눈을 밟자 사각거려요.',
          '새는 잠자고 장화는 얼음 위에서 크게 울려요.',
          '종은 조용하고 바람이 세게 불어 산책을 멈춰요.'
        ],
        answer: '새가 노래하고 장화로 눈을 밟자 사각거려요.',
        hint: [
          '둘째 문단의 새와 셋째 문단의 장화 소리를 합쳐 보세요.',
          '두 사실이 모두 글과 일치하는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 1,
        para: 0,
        q: '새소리가 들릴 때 "I (빈칸) a singing bird."의 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '새소리가 들릴 때',
          { text: 'I', lang: 'en-US' },
          '빈칸',
          { text: 'a singing bird.', lang: 'en-US' },
          '의 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'hear', lang: 'en-US' },
          { text: 'eat', lang: 'en-US' },
          { text: 'borrow', lang: 'en-US' }
        ],
        answer: { text: 'hear', lang: 'en-US' },
        hint: [
          '첫째 문단에서 종소리가 들린다고 할 때 쓴 동사를 떠올려 보세요.',
          '귀로 듣는다는 뜻의 영어 낱말을 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 1,
        q: '운동장 소리 산책 대화 전체의 내용으로 가장 알맞은 것은 무엇인가요?',
        choices: [
          '레오와 눈송이가 걸으며 종·새·눈 밟는 소리를 들어요.',
          '레오와 눈송이가 시끄러운 소리를 피해 실내로 들어가요.',
          '레오와 눈송이가 학교 종을 직접 치며 노래해요.'
        ],
        answer: '레오와 눈송이가 걸으며 종·새·눈 밟는 소리를 들어요.',
        hint: [
          '세 문단에서 두 친구가 차례로 귀 기울인 세 소리를 떠올려 보세요.',
          '전체 흐름을 알맞게 묶은 보기를 고르세요.'
        ]
      }
    ]
  },

  /* ==================== 7일차: 동물 이야기 ==================== */
  7: {
    title: '동물 이야기',
    words: [],
    board: {
      pose: 'happy',
      open: [
        '안녕! 겨울 동물 책을 읽은 눈송이야.',
        '오늘은 레오와 도서관에서 알아본 겨울 동물 이야기를 영어로 들려줄게.'
      ],
      story: [],
      together: [
        {
          title: '도서관 동물 책 대화와 오늘 할 일',
          lines: [
            '오늘은 레오와 눈송이가 곰, 제비, 펭귄, 겨울 토끼의 겨울나기를 영어로 배워요.',
            { text: 'Snow: Why does a bear sleep all winter?', lang: 'en-US' },
            { text: 'Leo: Because winter is very cold, and food is hard to find.', lang: 'en-US' },
            { text: 'Snow: A penguin swims in icy water and stays warm!', lang: 'en-US' },
            '먼저 도서관 대화로 Why와 Because, 3인칭 단수 -s를 익힌 뒤 동물 이야기 두 쪽을 각자 풀어 볼 거예요.'
          ]
        },
        {
          title: '함께 풀기 1 · Why와 Because 까닭 추론과 문맥 낱말',
          paras: [
            { text: 'Snow: Why does a bear sleep all winter? Leo: Because winter is very cold, and food is hard to find.', lang: 'en-US' }
          ],
          q: '곰이 겨울 내내 잠을 자는 두 가지 까닭은 무엇인가요?',
          choices: [
            '겨울이 몹시 춥고 먹이를 찾기 어려워서',
            '겨울이 따뜻하고 먹이가 너무 많아서',
            '동굴이 밝고 친구들이 많아서'
          ],
          steps: [
            'Why는 왜인지 묻고, Because는 그 까닭을 말해요.',
            'hard to find는 찾기 어렵다는 뜻이에요. 두 까닭이 모두 맞는 보기를 골라요.'
          ],
          answer: '겨울이 몹시 춥고 먹이를 찾기 어려워서',
          why: 'Why 질문 뒤에는 Because로 시작하는 까닭 문장을 찾아 확인해요.',
          pair: 'A1·A2·A5·A9·A10, B1·B2·B5·B8'
        },
        {
          title: '함께 풀기 2 · 3인칭 단수 -s 표현 고르기',
          paras: [
            { text: 'A penguin swims in icy water and stays warm!', lang: 'en-US' }
          ],
          q: '한 마리 동물의 습관을 바르게 말한 문장은 무엇인가요?',
          choices: [
            { text: 'A bear sleeps in winter.', lang: 'en-US' },
            { text: 'A bear sleep in winter.', lang: 'en-US' },
            { text: 'A bear sleeping in winter.', lang: 'en-US' }
          ],
          steps: [
            '현재 습관을 말하는 긍정문에서 he, she, it이나 동물 한 마리가 주어면 보통 동사에 -s를 붙여요.',
            'does 뒤에는 원래 동사를 쓰고, 여기서는 A bear 뒤이므로 sleeps가 바른 표현이에요.'
          ],
          answer: { text: 'A bear sleeps in winter.', lang: 'en-US' },
          why: '현재 습관 긍정문에서 동물 한 마리가 주어일 때는 동사 뒤에 -s를 붙여요.',
          pair: 'A3·A6·A11, B3·B7·B9'
        },
        {
          title: '함께 풀기 3 · 설명 순서 배열하기',
          paras: [
            { text: 'Snow: Why does a bear sleep all winter?', lang: 'en-US' },
            { text: 'Leo: Because winter is very cold, and food is hard to find.', lang: 'en-US' },
            { text: 'Snow: A penguin swims in icy water and stays warm!', lang: 'en-US' }
          ],
          q: '도서관 동물 대화에서 나온 순서로 바른 것은 무엇인가요?',
          choices: [
            '곰 질문, 겨울잠 까닭, 펭귄 수영 소개',
            '펭귄 수영 소개, 곰 질문, 겨울잠 까닭',
            '겨울잠 까닭, 펭귄 수영 소개, 곰 질문'
          ],
          steps: [
            '먼저 곰이 왜 자는지 묻고, 레오가 두 가지 까닭을 답했어요.',
            '마지막에 펭귄이 찬물에서 헤엄친다고 소개했어요.'
          ],
          answer: '곰 질문, 겨울잠 까닭, 펭귄 수영 소개',
          why: '질문과 대답, 다음 동물 소개 차례로 세워 확인해요.',
          pair: 'A4, B4·B10'
        },
        {
          title: '함께 풀기 4 · 동물 사실 문장 만들기와 맥락 쓰기',
          paras: [
            '동물 한 마리의 현재 습관은 주어, -s 붙은 동사, 장소 순서로 놓아요.'
          ],
          q: '「곰은 따뜻한 동굴에서 잠을 자요.」를 영어로 바르게 만든 문장은 무엇인가요?',
          choices: [
            { text: 'A bear sleeps in a warm cave.', lang: 'en-US' },
            { text: 'A bear sleep in a warm cave.', lang: 'en-US' },
            { text: 'Sleeps a bear in a warm cave.', lang: 'en-US' }
          ],
          steps: [
            '주어 A bear는 동물 한 마리이므로 -s가 붙은 동사 sleeps를 바로 뒤에 놓아요.',
            '어디에서 자는지 나타내는 in a warm cave를 뒤에 이어 놓아요.'
          ],
          answer: { text: 'A bear sleeps in a warm cave.', lang: 'en-US' },
          why: '동물 한 마리 주어 뒤에 -s 동사를 세우고 장소 말을 뒤에 이어요.',
          pair: 'A7·A8, B6'
        },
        {
          title: 'Because 까닭 문장 시범',
          lines: [
            '까닭을 붙여 말할 때는 앞 문장 뒤에 because와 까닭 문장을 이어 놓아요.',
            { text: 'A fox stays warm because it has thick fur.', lang: 'en-US' },
            '이제 동물 그림책의 첫째 쪽과 둘째 쪽 이야기를 각자 풀어 볼 거예요.'
          ],
          pair: 'A12'
        }
      ],
      share: '오늘 배운 겨울 동물들의 지혜와 영어 문장을 친구들에게 들려줄래요?',
      close: [
        '겨울 동물 이야기를 함께 읽어서 즐거웠어. 내일 또 만나!',
        { text: 'Bye, bye!', lang: 'en-US' }
      ],
      draw: '동굴의 곰과 얼음 위의 펭귄을 그려 줄래요?'
    },
    texts: [
      {
        title: '동물 그림책 2쪽 · 펭귄과 겨울 토끼',
        kind: '설명글',
        paras: [
          { text: 'A penguin has thick feathers, so it stays warm even in icy water.', lang: 'en-US' },
          { text: 'Why do penguins stand close together? Because the wind is very strong.', lang: 'en-US' },
          { text: 'A winter rabbit grows white fur in winter. White fur hides the rabbit safely in the white snow.', lang: 'en-US' }
        ]
      },
      {
        title: '동물 그림책 1쪽 · 곰과 제비의 겨울나기',
        kind: '설명글',
        paras: [
          { text: 'A bear eats a lot of food in fall. Then it sleeps in a warm cave all winter.', lang: 'en-US' },
          { text: 'Why does a swallow fly south in fall? Because the south stays warm during winter.', lang: 'en-US' },
          { text: 'Each winter animal has its own smart way to stay safe in the cold.', lang: 'en-US' }
        ]
      }
    ],
    teacher: [
      {
        kind: 'step',
        title: 'A bear sleeps! 곰 겨울잠',
        min: 4,
        goal: '겨울잠을 자는 곰을 돌보며 Bear와 Sleep 표현을 차례로 경험해요.',
        effect: '첫째와 둘째는 부드러운 천 소리와 동굴 준비, 셋째는 종소리와 곰이 푹 자는 말이 나와요.',
        talkC: '학생 C, 어제 종소리를 들었어요. 오늘은 곰이 자요. Bear 이라고 해야지.',
        talkD: '학생 D, 천 소리 두 번 뒤 종소리와 겨울잠 인사가 들려요. 따라 해 보세요. Bear.',
        expectC: '칸을 두드리며 곰 그림에 반응하거나 Bear를 말해요.',
        expectD: '천 소리 두 번 뒤 종소리를 기다리며 Bear를 따라 말해요.',
        other: '상대가 누르는 동안 함께 듣고 다음 판에 역할을 바꿔요. 번갈아 2~3판 천천히 하면 약 4분이에요.',
        easy: '교사가 두 번 누르고 마지막 잠드는 장면만 학생과 함께해요.',
        more: '학생이 Bear를 말하면 교사가 다음 단계를 눌러요.',
        none: '10초 기다린 뒤 교사가 한 번 시범으로 들려줘요.',
        model: 'Listen, 겨울 소리를 들었어요. 오늘은 곰의 겨울잠을 도와요.',
        prompt: '따라 해 보세요. Bear.',
        pad: '곰 재우기',
        art: { shape: 'bear' },
        steps: [
          { sfx: 'cloth', art: { shape: 'bear' }, say: { text: 'The bear eats a lot!', lang: 'en-US' } },
          { sfx: 'cloth', art: { shape: 'bear' }, say: { text: 'Warm, quiet cave!', lang: 'en-US' } },
          { sfx: 'chime', art: { shape: 'bear' }, say: { text: 'The bear sleeps well!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'step',
        title: '펭귄 뒤뚱뒤뚱',
        min: 5,
        rest: true,
        goal: '펭귄이 얼음을 걷고 물에 들어가는 차례와 Penguin 표현을 경험해요.',
        effect: '첫째와 둘째는 발걸음 소리와 펭귄 걷기, 셋째는 물결 소리와 펭귄 수영 말이 나와요.',
        talkC: '학생 C, 펭귄이 걸어가요. Penguin 이라고 해야지.',
        talkD: '학생 D, 발걸음 소리 두 번 뒤 물결 소리와 수영 말이 들려요. 따라 해 보세요. Penguin.',
        expectC: '발걸음 소리에 맞춰 두드리거나 Penguin을 말해요.',
        expectD: '발걸음 소리 뒤 물결 소리를 예상하며 Penguin을 따라 말해요.',
        other: '한 학생이 걷게 하는 동안 다른 학생은 소리를 듣고 다음 판에 바꿔요. 번갈아 2~3판 천천히 하면 약 5분이에요.',
        easy: '교사가 두 걸음 걷고 마지막 물에 들어가기만 학생과 함께해요.',
        more: '두 학생이 번갈아 한 걸음씩 펭귄을 움직여요.',
        none: '10초 기다린 뒤 교사가 한 번 시범을 보이고 쉬는 마디로 가요.',
        model: '얼음 위에 펭귄이 있어요. 한 걸음씩 물가로 가요.',
        prompt: '따라 해 보세요. Penguin.',
        pad: '펭귄 걷기',
        art: { shape: 'penguin' },
        steps: [
          { sfx: 'step', art: { shape: 'penguin', n: 1 }, say: { text: 'Walk, penguin!', lang: 'en-US' } },
          { sfx: 'step', art: { shape: 'penguin', n: 2 }, say: { text: 'Penguins stand together!', lang: 'en-US' } },
          { sfx: 'water', art: { shape: 'penguin', n: 1 }, say: { text: 'The penguin swims!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'choose',
        title: 'Bear와 Penguin 고르기',
        min: 4,
        goal: '겨울 동물 Bear와 Penguin 중 만나고 싶은 동물을 스스로 골라요.',
        effect: '왼쪽 Bear는 천 소리와 곰 겨울잠, 오른쪽 Penguin은 물결 소리와 펭귄 수영이 나와요.',
        talkC: '학생 C, 곰 Bear와 펭귄 Penguin이 있어요. 원하는 쪽을 짚거나 Bear 이라고 해야지.',
        talkD: '학생 D, Bear, Penguin이 있어요. 하나를 말해 보세요.',
        expectC: '원하는 색 칸을 짚거나 Bear, Penguin을 말해요.',
        expectD: '두 동물 이름을 듣고 원하는 쪽을 말하거나 몸짓으로 골라요.',
        other: '상대가 고른 동물 소리를 함께 듣고 다음 차례에 자기 동물을 골라요.',
        easy: '두 칸을 한 번씩 들려준 뒤 반응한 쪽을 한 번 더 들어요.',
        more: '다음 판에는 두 이름을 반대로 말해 다시 골라요.',
        none: '선택 신호를 확인하지 못하면 시범으로 들려주고 선택으로 기록하지 않아요.',
        model: '겨울 동물 Bear와 Penguin이 있어요. 하나를 골라요.',
        prompt: 'Bear, penguin. 하나를 말해 보세요.',
        art: { shape: 'bear' },
        options: [
          { pad: 'Bear 듣기', sfx: 'cloth', art: { shape: 'bear' }, say: { text: 'A bear sleeps!', lang: 'en-US' } },
          { pad: 'Penguin 듣기', sfx: 'water', art: { shape: 'penguin' }, say: { text: 'A penguin swims!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'step',
        title: '겨울 동물 돌보기, 더·그만',
        min: 4,
        goal: '겨울 동물을 더 돌볼지 그만할지 스스로 결정해 표현해요.',
        effect: '더 칸을 누를 때마다 먹이 그릇, 둥지 새, 곰이 차례로 나오고, 그만 칸을 누르면 활동을 마쳐요.',
        talkC: '학생 C, 더 돌보려면 더, 멈추려면 그만 이라고 해야지.',
        talkD: '학생 D, 동물을 더 돌보거나 그만할 수 있어요. 따라 해 보세요. 더. 그만.',
        expectC: '더를 누르거나 두드리고, 멈추고 싶을 때 그만을 골라요.',
        expectD: '더 또는 그만을 말하거나 평소 신호로 의사를 알려요.',
        other: '상대가 돌보는 동물 소리를 함께 들어요.',
        easy: '한 번만 돌보고 바로 그만 칸을 눌러 마쳐요.',
        more: '세 동물을 차례로 돌본 뒤 스스로 그만을 고르게 기다려요.',
        none: '뜻을 확인하지 못하면 교사가 멈춰요. 분명한 거절 신호일 때만 쉬고 싶어 함으로 기록해요.',
        model: '겨울 동물을 돌봐요. 더 하려면 더, 끝내려면 그만, 하고 말해요.',
        prompt: '더, 그만. 하나를 말해 보세요.',
        pad: '동물 하나 더 돌보기',
        art: { shape: 'bowl' },
        steps: [
          { sfx: 'place', art: { shape: 'bowl' }, say: { text: 'Warm food for winter!', lang: 'en-US' } },
          { sfx: 'bird', art: { shape: 'nest' }, say: { text: 'Safe nest for birds!', lang: 'en-US' } },
          { sfx: 'sparkle', art: { shape: 'bear' }, say: { text: 'Happy winter animals!', lang: 'en-US' } }
        ],
        stop: { pad: '그만', say: '그만할게요. 오늘 영어 활동이 끝났어요.' }
      }
    ],
    A: [
      { type: 'read', text: 0 },
      {
        type: 'choice',
        text: 0,
        para: 0,
        q: '첫째 문단에서 펭귄이 차가운 얼음물에서도 따뜻하게 지내는 까닭은 무엇인가요?',
        choices: [
          '두꺼운 깃털이 있기 때문이에요.',
          '따뜻한 동굴에서 살기 때문이에요.',
          '남쪽으로 날아가기 때문이에요.',
          '털이 하얗게 변하기 때문이에요.'
        ],
        answer: '두꺼운 깃털이 있기 때문이에요.',
        hint: [
          '첫째 문단에서 so 앞부분에 나온 펭귄의 특징을 찾아보세요.',
          'thick feathers가 무엇을 뜻하는지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '셋째 문단에서 겨울 토끼의 털이 하얗게 자라는 까닭은 무엇인가요?',
        choices: [
          '하얀 눈 속에서 몸을 안전하게 숨기려고',
          '차가운 얼음물에서 헤엄치려고',
          '겨울 내내 잠을 오래 자려고',
          '바람을 막아 주는 둥지를 지으려고'
        ],
        answer: '하얀 눈 속에서 몸을 안전하게 숨기려고',
        hint: [
          '셋째 문단 둘째 문장에서 하얀 털이 하는 일을 읽어 보세요.',
          'hides와 white snow를 연결해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 1,
        q: '둘째 문단의 질문 "Why do penguins stand close together?"에 알맞은 대답은 무엇인가요?',
        say: [
          '둘째 문단의 질문',
          { text: 'Why do penguins stand close together?', lang: 'en-US' },
          '에 알맞은 대답은 무엇인가요?'
        ],
        choices: [
          { text: 'Because the wind is very strong.', lang: 'en-US' },
          { text: 'Because they fly south in fall.', lang: 'en-US' },
          { text: 'Because they sleep in a cave.', lang: 'en-US' },
          { text: 'Because it is four dollars.', lang: 'en-US' }
        ],
        answer: { text: 'Because the wind is very strong.', lang: 'en-US' },
        hint: [
          '둘째 문단에서 질문 바로 뒤에 이어지는 Because 문장을 보세요.',
          '펭귄들이 모여 서는 날씨 까닭을 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '글에서 소개한 동물 내용의 순서로 바른 것은 무엇인가요?',
        choices: [
          '펭귄 깃털, 펭귄 모여 서기, 겨울 토끼 털',
          '겨울 토끼 털, 펭귄 깃털, 펭귄 모여 서기',
          '펭귄 모여 서기, 겨울 토끼 털, 펭귄 깃털',
          '펭귄 깃털, 겨울 토끼 털, 펭귄 모여 서기'
        ],
        answer: '펭귄 깃털, 펭귄 모여 서기, 겨울 토끼 털',
        hint: [
          '세 문단에서 어떤 동물 이야기를 차례로 했는지 떠올려 보세요.',
          '겨울 토끼가 몇째 문단에 나오는지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '셋째 문단의 "hides"는 문맥상 어떤 뜻으로 쓰였나요?',
        say: [
          '셋째 문단의',
          { text: 'hides', lang: 'en-US' },
          '는 문맥상 어떤 뜻으로 쓰였나요?'
        ],
        choices: [
          '숨겨 주다',
          '불러 모으다',
          '깨워 주다',
          '빌려주다'
        ],
        answer: '숨겨 주다',
        hint: [
          '하얀 눈 속에서 하얀 털이 토끼를 안전하게 지키는 방법을 생각해 보세요.',
          '눈과 색이 같아 눈에 띄지 않게 해 주는 뜻을 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 0,
        q: '펭귄 한 마리의 행동을 말할 때 "A penguin (빈칸) in icy water."의 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '펭귄 한 마리의 행동을 말할 때',
          { text: 'A penguin', lang: 'en-US' },
          '빈칸',
          { text: 'in icy water.', lang: 'en-US' },
          '의 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'swims', lang: 'en-US' },
          { text: 'swim', lang: 'en-US' },
          { text: 'sleeps', lang: 'en-US' },
          { text: 'flies', lang: 'en-US' }
        ],
        answer: { text: 'swims', lang: 'en-US' },
        hint: [
          '현재 습관 긍정문에서 동물 한 마리가 주어일 때 동사 모양을 떠올려 보세요.',
          '얼음물에서 헤엄친다는 뜻에 -s가 붙은 말을 고르세요.'
        ]
      },
      {
        type: 'build',
        text: 0,
        para: 2,
        q: '글 내용을 바탕으로 「겨울 토끼는 하얀 털을 길러요.」 문장을 만들어 보세요.',
        blocks: [
          { text: 'a winter rabbit', lang: 'en-US' },
          { text: 'grows', lang: 'en-US' },
          { text: 'white', lang: 'en-US' },
          { text: 'fur', lang: 'en-US' }
        ],
        fullText: 'A winter rabbit grows white fur.',
        fullSay: { text: 'A winter rabbit grows white fur.', lang: 'en-US' },
        hint: [
          '누가 하는 일인지 주어를 찾아 맨 앞에 놓아 보세요.',
          '한 마리의 습관을 말하는 동사 뒤에 색깔과 기르는 대상을 차례로 이어 보세요.'
        ]
      },
      {
        type: 'type',
        text: 0,
        para: 2,
        q: '셋째 문단에서 하얀 털을 가진 겨울 토끼가 몸을 숨기는 곳을 영문 네 글자로 쳐 보세요.',
        say: '셋째 문단에서 하얀 털을 가진 겨울 토끼가 몸을 숨기는 곳을 영문 네 글자로 쳐 보세요.',
        answer: 'snow',
        answerSay: { text: 'Snow', lang: 'en-US' },
        spell: '에스, 엔, 오, 더블유. 네 글자예요.',
        first: { text: 's', lang: 'en-US' },
        hint: [
          '셋째 문단 끝에서 in the white 뒤에 나오는 낱말을 찾아보세요.',
          '철자가 어려우면 한 글자씩 듣기를 써 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '펭귄과 겨울 토끼의 겨울나기 특징을 모두 바르게 짝지은 것은 무엇인가요?',
        choices: [
          '펭귄은 두꺼운 깃털과 모여 서기, 토끼는 하얀 털이에요.',
          '펭귄은 하얀 털, 토끼는 두꺼운 깃털과 모여 서기예요.',
          '펭귄은 동굴 겨울잠, 토끼는 남쪽 이동이에요.',
          '펭귄과 토끼 모두 가을에 남쪽으로 떠나요.'
        ],
        answer: '펭귄은 두꺼운 깃털과 모여 서기, 토끼는 하얀 털이에요.',
        hint: [
          '첫째·둘째 문단의 펭귄과 셋째 문단의 토끼를 나누어 확인해 보세요.',
          '두 동물의 특징이 모두 글과 맞는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '이 글에서 펭귄과 겨울 토끼의 공통점으로 가장 알맞은 것은 무엇인가요?',
        choices: [
          '몸의 특징을 살려 추운 겨울에 안전하게 지내요.',
          '추위를 피해 따뜻한 남쪽 나라로 함께 떠나요.',
          '겨울이 오면 먹이를 먹지 않고 동굴에서 자요.',
          '강한 바람이 불 때마다 얼음물 속으로 들어가요.'
        ],
        answer: '몸의 특징을 살려 추운 겨울에 안전하게 지내요.',
        hint: [
          '두꺼운 깃털과 하얀 털이 두 동물에게 어떤 도움을 주는지 생각해 보세요.',
          '두 동물 모두에게 해당하는 공통점을 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 0,
        para: 1,
        q: '까닭을 이어 말할 때 "It grows white fur (빈칸) the snow is white."의 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '까닭을 이어 말할 때',
          { text: 'It grows white fur', lang: 'en-US' },
          '빈칸',
          { text: 'the snow is white.', lang: 'en-US' },
          '의 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'because', lang: 'en-US' },
          { text: 'whose', lang: 'en-US' },
          { text: 'than', lang: 'en-US' },
          { text: 'please', lang: 'en-US' }
        ],
        answer: { text: 'because', lang: 'en-US' },
        hint: [
          '앞 문장의 까닭을 이어 줄 때 쓰는 접속사를 떠올려 보세요.',
          '왜냐하면이라는 뜻의 영어 낱말을 고르세요.'
        ]
      },
      {
        type: 'build',
        extra: true,
        text: 0,
        para: 0,
        q: '첫째 문단 내용을 바탕으로 계절 말을 맨 끝에 두어 「펭귄은 겨울에 따뜻하게 지내요.」 문장을 만들어 보세요.',
        blocks: [
          { text: 'a penguin', lang: 'en-US' },
          { text: 'stays', lang: 'en-US' },
          { text: 'warm', lang: 'en-US' },
          { text: 'in winter', lang: 'en-US' }
        ],
        fullText: 'A penguin stays warm in winter.',
        fullSay: { text: 'A penguin stays warm in winter.', lang: 'en-US' },
        hint: [
          '누구의 습관인지 주어를 맨 앞에 놓고 한 마리 동사를 이어 보세요.',
          '어떤 상태로 지내는지를 먼저 두고 계절 말을 맨 끝에 놓아 보세요.'
        ]
      }
    ],
    B: [
      { type: 'read', text: 1 },
      {
        type: 'choice',
        text: 1,
        para: 0,
        q: '첫째 문단에서 곰이 가을과 겨울에 하는 일은 무엇인가요?',
        choices: [
          '가을에 많이 먹고 겨울 내내 동굴에서 자요.',
          '가을에 남쪽으로 가고 겨울에 돌아와요.',
          '가을에 잠을 자고 겨울에 얼음물에서 헤엄쳐요.'
        ],
        answer: '가을에 많이 먹고 겨울 내내 동굴에서 자요.',
        hint: [
          '첫째 문단에서 in fall과 all winter에 곰이 하는 일을 들어 보세요.',
          '두 계절 행동이 모두 맞는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '둘째 문단에서 제비가 가을에 남쪽으로 날아가는 까닭은 무엇인가요?',
        choices: [
          '겨울 동안 남쪽이 따뜻하기 때문이에요.',
          '남쪽에 얼음물이 많기 때문이에요.',
          '동굴을 찾지 못했기 때문이에요.'
        ],
        answer: '겨울 동안 남쪽이 따뜻하기 때문이에요.',
        hint: [
          '둘째 문단에서 Because 바로 뒤에 이어지는 말을 들어 보세요.',
          '남쪽의 겨울 날씨를 설명한 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 0,
        q: '친구가 "Why does a bear sleep in a cave?" 하고 물었을 때 알맞은 대답은 무엇인가요?',
        say: [
          '친구가',
          { text: 'Why does a bear sleep in a cave?', lang: 'en-US' },
          '하고 물었을 때 알맞은 대답은 무엇인가요?'
        ],
        choices: [
          { text: 'Because winter is very cold.', lang: 'en-US' },
          { text: 'I hear a clear bell.', lang: 'en-US' },
          { text: "It's two dollars.", lang: 'en-US' }
        ],
        answer: { text: 'Because winter is very cold.', lang: 'en-US' },
        hint: [
          'Why로 묻는 질문에는 Because로 까닭을 답해요.',
          '겨울잠의 까닭이 담긴 보기를 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 0,
        q: '곰의 계절 행동 순서로 알맞은 것은 무엇인가요?',
        choices: [
          '가을에 먹이 많이 먹기, 겨울에 동굴에서 자기',
          '겨울에 동굴에서 자기, 가을에 먹이 많이 먹기',
          '겨울에 남쪽으로 가기, 가을에 동굴에서 자기'
        ],
        answer: '가을에 먹이 많이 먹기, 겨울에 동굴에서 자기',
        hint: [
          '첫째 문단에서 Then 앞의 일과 뒤의 일을 나누어 들어 보세요.',
          '가을 다음 겨울 순서로 적힌 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '둘째 문단의 "south"는 문맥상 어느 방향을 뜻하나요?',
        say: [
          '둘째 문단의',
          { text: 'south', lang: 'en-US' },
          '는 문맥상 어느 방향을 뜻하나요?'
        ],
        choices: [
          '남쪽',
          '북쪽',
          '실내'
        ],
        answer: '남쪽',
        hint: [
          '겨울에도 따뜻해서 제비가 날아가는 방향이에요.',
          '가을에 떠나는 제비가 추위를 피해 찾아가는 따뜻한 방향을 고르세요.'
        ]
      },
      {
        type: 'type',
        text: 1,
        para: 0,
        q: '첫째 문단에서 곰이 겨울 내내 따뜻하게 잠을 자는 곳은 어디인가요? 한글 두 글자로 쳐 보세요.',
        say: '첫째 문단에서 곰이 겨울 내내 따뜻하게 잠을 자는 곳은 어디인가요? 한글 두 글자로 쳐 보세요.',
        answer: '동굴',
        spell: '디귿, 오, 이응. 기역, 우, 리을. 동, 굴.',
        first: '동',
        hint: [
          '첫째 문단에서 warm cave가 우리말로 무엇인지 떠올려 보세요.',
          '두 글자 낱말이에요. 어려우면 한 글자씩 듣기를 써 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '제비가 가을에 추운 북쪽으로 날아간다고 잘못 말한 친구에게 고쳐 줄 말은 무엇인가요?',
        choices: [
          '제비는 가을에 따뜻한 남쪽으로 날아가요.',
          '제비는 겨울 내내 따뜻한 동굴에서 자요.',
          '제비는 차가운 얼음물 속에서 헤엄쳐요.'
        ],
        answer: '제비는 가을에 따뜻한 남쪽으로 날아가요.',
        hint: [
          '둘째 문단에서 제비가 어느 방향으로 왜 날아가는지 들어 보세요.',
          '방향과 까닭이 모두 글과 맞는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        q: '곰과 제비가 겨울을 나는 방법을 모두 바르게 짝지은 것은 무엇인가요?',
        choices: [
          '곰은 동굴에서 자고, 제비는 따뜻한 남쪽으로 날아가요.',
          '곰은 남쪽으로 날아가고, 제비는 동굴에서 자요.',
          '곰과 제비 모두 가을에 많이 먹고 동굴에서 자요.'
        ],
        answer: '곰은 동굴에서 자고, 제비는 따뜻한 남쪽으로 날아가요.',
        hint: [
          '첫째 문단의 곰과 둘째 문단의 제비를 나누어 확인해 보세요.',
          '두 동물의 방법이 모두 글과 일치하는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 1,
        para: 0,
        q: '곰 한 마리의 습관을 말할 때 "A bear (빈칸) in a warm cave."의 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '곰 한 마리의 습관을 말할 때',
          { text: 'A bear', lang: 'en-US' },
          '빈칸',
          { text: 'in a warm cave.', lang: 'en-US' },
          '의 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'sleeps', lang: 'en-US' },
          { text: 'sleep', lang: 'en-US' },
          { text: 'swims', lang: 'en-US' }
        ],
        answer: { text: 'sleeps', lang: 'en-US' },
        hint: [
          '현재 습관 긍정문에서 주어가 동물 한 마리일 때 동사 끝에 s 소리가 붙어요.',
          '끝에 에스(s)가 붙은 동굴 겨울잠 동사를 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 1,
        q: '동물 그림책 1쪽 전체의 내용으로 가장 알맞은 것은 무엇인가요?',
        choices: [
          '곰과 제비는 각자 지혜로운 방법으로 겨울을 나요.',
          '곰과 제비는 같은 동굴에서 겨울을 함께 보내요.',
          '곰과 제비는 겨울이 오기 전에 모두 떠나요.'
        ],
        answer: '곰과 제비는 각자 지혜로운 방법으로 겨울을 나요.',
        hint: [
          '셋째 문단에서 글 전체를 어떻게 정리했는지 들어 보세요.',
          '두 동물이 서로 다른 방법으로 안전하게 겨울을 난다는 보기를 고르세요.'
        ]
      }
    ]
  },

  /* ==================== 8일차: 썰매장 ==================== */
  8: {
    title: '썰매장',
    words: [],
    board: {
      pose: 'praise',
      open: [
        '안녕! 눈썰매를 타고 돌아온 눈송이야.',
        '오늘은 레오와 함께 다녀온 썰매장 이야기를 영어로 들려줄게.'
      ],
      story: [],
      together: [
        {
          title: '썰매장 안전 이야기와 오늘 할 일',
          lines: [
            '오늘은 레오와 눈송이가 썰매장에서 있었던 일을 과거형으로 말하고 서로 안전을 살피는 하루를 영어로 배워요.',
            { text: 'Snow: Yesterday we went to the sled hill, and I rode a red sled!', lang: 'en-US' },
            { text: 'Leo: Be careful! The hill is slippery. Then I fell in the soft snow.', lang: 'en-US' },
            { text: "Snow: Oh! Are you OK? Leo: Yes, I'm fine! I stood up and laughed.", lang: 'en-US' },
            '먼저 썰매장 대화로 과거형과 안전·안부 표현을 익힌 뒤, 언덕 놀이와 일기 이야기를 각자 풀어 볼 거예요.'
          ]
        },
        {
          title: '함께 풀기 1 · 과거형 파악과 문맥 낱말 추론',
          paras: [
            { text: 'Snow: Yesterday we went to the sled hill, and I rode a red sled! Leo: Then I fell in the soft snow.', lang: 'en-US' }
          ],
          q: '이 대화에서 이미 일어난 일을 바르게 정리한 것은 무엇인가요?',
          choices: [
            '썰매장에 가서 빨간 썰매를 탔고, 레오는 눈에 넘어졌어요.',
            '내일 썰매장에 갈 계획이고, 아직 썰매를 안 탔어요.',
            '도서관에 가서 썰매 책을 읽고 집으로 갔어요.'
          ],
          steps: [
            'went는 갔다, rode는 탔다, fell은 넘어졌다는 뜻의 과거형이에요.',
            '이미 다녀온 썰매장 일을 모두 바르게 담은 보기를 골라요.'
          ],
          answer: '썰매장에 가서 빨간 썰매를 탔고, 레오는 눈에 넘어졌어요.',
          why: 'went, rode, fell 같은 과거형 동사를 보면 이미 지난 일임을 알 수 있어요.',
          pair: 'A1·A2·A5·A9·A10, B1·B2·B5·B8'
        },
        {
          title: '함께 풀기 2 · 안전과 안부 질문에 알맞은 대답',
          paras: [
            { text: 'Leo: Be careful! Snow: Oh! Are you OK?', lang: 'en-US' }
          ],
          q: '넘어진 친구에게 "Are you OK?" 하고 물었을 때 괜찮다는 대답은 무엇인가요?',
          choices: [
            { text: "Yes, I'm fine, thanks!", lang: 'en-US' },
            { text: "It's five dollars.", lang: 'en-US' },
            { text: 'Whose sled is this?', lang: 'en-US' }
          ],
          steps: [
            'Are you OK는 괜찮은지 안부를 묻는 말이고, Be careful은 조심하라는 말이에요.',
            '다치지 않고 괜찮다고 고마워하는 대답을 골라요.'
          ],
          answer: { text: "Yes, I'm fine, thanks!", lang: 'en-US' },
          why: '걱정해 주는 안부 질문에는 괜찮다는 말과 감사를 함께 전해요.',
          pair: 'A3·A6·A11, B3·B7·B9'
        },
        {
          title: '함께 풀기 3 · 사건 순서 배열하기',
          paras: [
            { text: 'Snow: Yesterday we went to the sled hill, and I rode a red sled!', lang: 'en-US' },
            { text: 'Leo: Then I fell in the soft snow.', lang: 'en-US' },
            { text: 'Leo: I stood up and laughed.', lang: 'en-US' }
          ],
          q: '썰매장 이야기에서 일어난 순서로 바른 것은 무엇인가요?',
          choices: [
            '썰매장 도착과 타기, 눈에 넘어짐, 일어나 웃음',
            '일어나 웃음, 썰매장 도착과 타기, 눈에 넘어짐',
            '눈에 넘어짐, 일어나 웃음, 썰매장 도착과 타기'
          ],
          steps: [
            '먼저 썰매장에 가서 썰매를 탔고, 그다음 부드러운 눈에 넘어졌어요.',
            '마지막에 일어나서 웃었어요.'
          ],
          answer: '썰매장 도착과 타기, 눈에 넘어짐, 일어나 웃음',
          why: '과거형 행동들을 시간 차례대로 묶어 세워 확인해요.',
          pair: 'A4, B4·B10'
        },
        {
          title: '함께 풀기 4 · 과거형 문장 만들기와 맥락 쓰기',
          paras: [
            '지난 일을 말할 때는 주어, 과거형 동사, 장소나 대상 순서로 놓아요.'
          ],
          q: '「그들은 겨울 공원에 갔어요.」를 영어로 바르게 만든 문장은 무엇인가요?',
          choices: [
            { text: 'They went to the winter park.', lang: 'en-US' },
            { text: 'They to the winter park went.', lang: 'en-US' },
            { text: 'Went they to the winter park.', lang: 'en-US' }
          ],
          steps: [
            '주어 They 바로 뒤에 과거형 동사 went를 놓아요.',
            '장소를 나타내는 to the winter park를 뒤에 이어 놓아요.'
          ],
          answer: { text: 'They went to the winter park.', lang: 'en-US' },
          why: '주어 뒤에 과거형 동사를 바로 세우면 지난 일을 정확히 말할 수 있어요.',
          pair: 'A7·A8, B6'
        },
        {
          title: '과거형 행동 문장 시범',
          lines: [
            '누가 무엇을 탔는지 말할 때도 주어 뒤에 rode와 탈것을 차례로 놓아요.',
            { text: 'Leo rode the red sled carefully.', lang: 'en-US' },
            '이제 썰매장 언덕에서 일어난 일과 방과 후 일기를 각자 풀어 볼 거예요.'
          ],
          pair: 'A12'
        }
      ],
      share: '오늘 읽은 썰매장 이야기와 과거형 영어 문장을 친구들에게 들려줄래요?',
      close: [
        '안전하고 신나는 썰매장 이야기를 함께해서 즐거웠어. 내일 또 만나!',
        { text: 'Bye, bye!', lang: 'en-US' }
      ],
      draw: '눈 언덕에서 빨간 썰매를 타는 레오와 눈송이를 그려 줄래요?'
    },
    texts: [
      {
        title: '오후 일기 · 샘과 함께한 썰매장',
        kind: '이야기',
        paras: [
          { text: 'We went to the sled hill with Sam today. First we waited in line, and then we rode the sled together.', lang: 'en-US' },
          { text: 'Sam fell near the bottom, so I ran over and asked, "Are you OK?" Sam laughed and said, "Yes, I\'m fine! The snow was soft."', lang: 'en-US' },
          { text: 'After three fun rides, we drank warm tea and walked back to school safely. Diary by Snow.', lang: 'en-US' }
        ]
      },
      {
        title: '눈 언덕 · 썰매 타기와 안부 묻기',
        kind: '이야기',
        paras: [
          { text: 'Leo and Snow went to the snow hill. Leo rode the red sled down first.', lang: 'en-US' },
          { text: 'Next, Snow slipped and fell in the soft white snow!', lang: 'en-US' },
          { text: 'Leo ran over and asked, "Are you OK? Be careful!" Snow smiled and said, "I\'m fine, thanks!"', lang: 'en-US' }
        ]
      }
    ],
    teacher: [
      {
        kind: 'step',
        title: 'Ready, go! 썰매 출발',
        min: 4,
        goal: '썰매에 앉아 신호에 맞춰 출발하는 차례와 Go 표현을 경험해요.',
        effect: '첫째는 자리 앉기, 둘째는 씽 썰매 소리와 출발, 셋째는 반짝 소리와 신나는 썰매 말이 나와요.',
        talkC: '학생 C, 어제 곰이 잤어요. 오늘은 썰매를 타요. Go 이라고 해야지.',
        talkD: '학생 D, 앉기 소리 뒤 씽 썰매 소리와 출발 말이 들려요. 따라 해 보세요. Go.',
        expectC: '칸을 두드리며 썰매 그림에 반응하거나 Go를 말해요.',
        expectD: '씽 썰매 소리를 기다리고 Go를 따라 말해요.',
        other: '상대가 썰매를 타는 소리를 함께 듣고 다음 판에 역할을 바꿔요. 번갈아 2~3판 천천히 하면 약 4분이에요.',
        easy: '교사가 첫 두 단계를 누르고 마지막 완성만 학생과 함께해요.',
        more: '학생이 Go를 말하면 교사가 바로 씽 소리를 들려줘요.',
        none: '10초 기다린 뒤 교사가 한 번 시범으로 들려줘요.',
        model: 'A bear sleeps, 동물 이야기를 읽었어요. 오늘은 눈썰매를 타요.',
        prompt: '따라 해 보세요. Go.',
        pad: '썰매 출발하기',
        art: { shape: 'sled' },
        steps: [
          { sfx: 'place', art: { shape: 'sled' }, say: { text: 'Sit on the sled!', lang: 'en-US' } },
          { sfx: 'whoosh', art: { shape: 'sled' }, say: { text: 'Whoosh! Go, sled!', lang: 'en-US' } },
          { sfx: 'sparkle', art: { shape: 'sled' }, say: { text: 'Fun sled ride!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'step',
        title: '조심조심 안부 묻기',
        min: 5,
        rest: true,
        goal: '조심하라는 말과 괜찮은지 묻고 답하는 따뜻한 대화를 차례로 경험해요.',
        effect: '첫째는 눈 약속 소리와 조심 인사, 둘째는 종소리와 안부 묻기, 셋째는 반짝 소리와 괜찮다는 대답이 나와요.',
        talkC: '학생 C, 친구에게 괜찮은지 물어요. OK 이라고 해야지.',
        talkD: '학생 D, 소리가 차례로 난 뒤 괜찮다는 대답이 들려요. 따라 해 보세요. I am fine.',
        expectC: '두드림이나 OK 발화로 안부 주고받기에 참여해요.',
        expectD: '질문 뒤 괜찮다는 대답을 기다리고 따라 말해요.',
        other: '한 학생이 묻고 다른 학생이 답하는 차례로 2~3판 천천히 하면 약 5분이에요.',
        easy: '교사가 앞 두 단계를 들려주고 마지막 대답만 함께해요.',
        more: 'Are you OK 뒤에 학생이 Fine을 이어 말할 때까지 잠깐 기다려요.',
        none: '10초 기다린 뒤 교사가 한 번 시범을 보이고 쉬는 마디로 가요.',
        model: '눈 언덕에서 조심해요. 친구의 안부를 물어봐요.',
        prompt: '따라 해 보세요. I am fine.',
        pad: '안부 주고받기',
        art: { shape: 'snowball' },
        steps: [
          { sfx: 'snow', art: { shape: 'snowball' }, say: { text: 'Be careful!', lang: 'en-US' } },
          { sfx: 'chime', art: { shape: 'leo' }, say: { text: 'Are you OK?', lang: 'en-US' } },
          { sfx: 'sparkle', art: { shape: 'hand' }, say: { text: 'Yes, I am fine!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'choose',
        title: 'Go와 Stop 고르기',
        min: 4,
        goal: '썰매 출발 Go와 안전 멈춤 Stop 중 원하는 신호를 스스로 골라요.',
        effect: '왼쪽 Go는 씽 소리와 썰매 출발, 오른쪽 Stop은 종소리와 안전하게 멈추는 말이 나와요.',
        talkC: '학생 C, 출발 Go와 멈춤 Stop이 있어요. 원하는 쪽을 짚거나 Go 이라고 해야지.',
        talkD: '학생 D, Go, Stop이 있어요. 하나를 말해 보세요.',
        expectC: '원하는 색 칸을 짚거나 Go, Stop을 말해요.',
        expectD: '두 신호를 듣고 원하는 쪽을 말하거나 손짓으로 알려요.',
        other: '상대가 고른 신호를 함께 듣고 다음 차례에 자기 신호를 골라요.',
        easy: '두 칸을 한 번씩 들려준 뒤 반응한 쪽을 한 번 더 들어요.',
        more: '다음 판에는 두 신호를 반대로 말해 다시 골라요.',
        none: '선택 신호를 확인하지 못하면 시범으로 들려주고 선택으로 기록하지 않아요.',
        model: '썰매 신호 Go와 Stop이 있어요. 하나를 골라요.',
        prompt: 'Go, stop. 하나를 말해 보세요.',
        art: { shape: 'sled' },
        options: [
          { pad: 'Go 출발 듣기', sfx: 'whoosh', art: { shape: 'sled' }, say: { text: 'Go, go, sled!', lang: 'en-US' } },
          { pad: 'Stop 멈춤 듣기', sfx: 'chime', art: { shape: 'hand' }, say: { text: 'Stop safely!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'step',
        title: '썰매 한 번 더, 그만',
        min: 4,
        goal: '썰매를 한 번 더 탈지 그만할지 스스로 결정해 표현해요.',
        effect: '더 칸을 누르면 두 번은 씽 썰매 소리, 세 번째는 반짝 소리와 타기 말이 나오고, 그만 칸을 누르면 활동을 마쳐요.',
        talkC: '학생 C, 더 타려면 더, 멈추려면 그만 이라고 해야지.',
        talkD: '학생 D, 썰매를 더 타거나 그만할 수 있어요. 따라 해 보세요. 더. 그만.',
        expectC: '더를 누르거나 두드리고, 멈추고 싶을 때 그만을 골라요.',
        expectD: '더 또는 그만을 말하거나 평소 신호로 의사를 전해요.',
        other: '상대가 정한 썰매 소리를 함께 들어요.',
        easy: '한 번만 타고 바로 그만 칸을 눌러 마쳐요.',
        more: '세 번 탄 뒤 스스로 그만을 고를 때까지 기다려요.',
        none: '뜻을 확인하지 못하면 교사가 멈춰요. 분명한 거절 신호일 때만 쉬고 싶어 함으로 기록해요.',
        model: '눈썰매가 있어요. 더 타려면 더, 끝내려면 그만, 하고 말해요.',
        prompt: '더, 그만. 하나를 말해 보세요.',
        pad: '썰매 한 번 더 타기',
        art: { shape: 'sled' },
        steps: [
          { sfx: 'whoosh', art: { shape: 'sled' }, say: { text: 'One more ride!', lang: 'en-US' } },
          { sfx: 'whoosh', art: { shape: 'sled' }, say: { text: 'Whoosh! So fun!', lang: 'en-US' } },
          { sfx: 'sparkle', art: { shape: 'sled' }, say: { text: 'Great sled ride!', lang: 'en-US' } }
        ],
        stop: { pad: '그만', say: '그만할게요. 오늘 영어 활동이 끝났어요.' }
      }
    ],
    A: [
      { type: 'read', text: 0 },
      {
        type: 'choice',
        text: 0,
        para: 0,
        q: '첫째 문단에서 세 친구가 썰매를 타기 전에 먼저 한 일은 무엇인가요?',
        choices: [
          '줄을 서서 차례를 기다렸어요.',
          '따뜻한 차를 먼저 마셨어요.',
          '언덕 아래에서 눈사람을 만들었어요.',
          '모자를 벗고 먼저 뛰어내려갔어요.'
        ],
        answer: '줄을 서서 차례를 기다렸어요.',
        hint: [
          '첫째 문단에서 First 바로 뒤에 나오는 행동을 찾아보세요.',
          'waited in line이 무슨 뜻인지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 1,
        q: '둘째 문단에서 샘이 넘어지고도 괜찮다고 웃은 까닭은 무엇인가요?',
        choices: [
          '눈이 부드러웠기 때문이에요.',
          '썰매가 너무 느리게 내려와서',
          '집으로 바로 갈 수 있게 되어서',
          '친구가 차를 건네주어서'
        ],
        answer: '눈이 부드러웠기 때문이에요.',
        hint: [
          '둘째 문단에서 샘이 괜찮다고 말한 뒤 덧붙인 문장을 보세요.',
          '눈의 상태가 어떠했다고 했는지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 1,
        q: '둘째 문단에서 눈송이가 "Are you OK?" 하고 물었을 때 샘의 대답으로 알맞은 것은 무엇인가요?',
        say: [
          '둘째 문단에서 눈송이가',
          { text: 'Are you OK?', lang: 'en-US' },
          '하고 물었을 때 샘의 대답으로 알맞은 것은 무엇인가요?'
        ],
        choices: [
          { text: "Yes, I'm fine, thank you!", lang: 'en-US' },
          { text: 'Whose sled is this?', lang: 'en-US' },
          { text: 'Good morning, Snow!', lang: 'en-US' },
          { text: 'How much is the tea?', lang: 'en-US' }
        ],
        answer: { text: "Yes, I'm fine, thank you!", lang: 'en-US' },
        hint: [
          '넘어진 친구가 괜찮은지 걱정하며 물은 상황이에요.',
          '괜찮다고 답하며 고마움을 전하는 표현을 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '오후 썰매장 일기에서 일어난 일을 차례대로 바르게 적은 것은 무엇인가요?',
        choices: [
          '줄 서고 타기, 샘 넘어짐과 안부, 차 마시고 학교로 돌아오기',
          '차 마시고 학교로 돌아오기, 줄 서고 타기, 샘 넘어짐과 안부',
          '샘 넘어짐과 안부, 차 마시고 학교로 돌아오기, 줄 서고 타기',
          '줄 서고 타기, 차 마시고 학교로 돌아오기, 샘 넘어짐과 안부'
        ],
        answer: '줄 서고 타기, 샘 넘어짐과 안부, 차 마시고 학교로 돌아오기',
        hint: [
          '세 문단의 일을 처음부터 차례로 떠올려 보세요.',
          '따뜻한 차를 마신 장면이 몇째 문단인지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '셋째 문단의 "safely"는 문맥상 어떤 뜻으로 쓰였나요?',
        say: [
          '셋째 문단의',
          { text: 'safely', lang: 'en-US' },
          '는 문맥상 어떤 뜻으로 쓰였나요?'
        ],
        choices: [
          '안전하게',
          '시끄럽게',
          '무겁게',
          '갑자기'
        ],
        answer: '안전하게',
        hint: [
          '썰매 놀이를 마치고 학교로 걸어 돌아온 모습을 꾸미는 낱말이에요.',
          '다치지 않고 조심스럽게 돌아온 뜻을 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 0,
        q: '어제 레오가 빨간 썰매를 탔다고 "Yesterday Leo (빈칸) a red sled."라고 할 때 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '어제 레오가 빨간 썰매를 탔다고',
          { text: 'Yesterday Leo', lang: 'en-US' },
          '빈칸',
          { text: 'a red sled.', lang: 'en-US' },
          '라고 할 때 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'rode', lang: 'en-US' },
          { text: 'ride', lang: 'en-US' },
          { text: 'drank', lang: 'en-US' },
          { text: 'slept', lang: 'en-US' }
        ],
        answer: { text: 'rode', lang: 'en-US' },
        hint: [
          'Yesterday가 있으므로 이미 지난 일을 말하는 과거형이 필요해요.',
          '첫째 문단에서 썰매를 탔다고 할 때 쓴 과거형 동사를 고르세요.'
        ]
      },
      {
        type: 'build',
        text: 0,
        para: 0,
        q: '글 내용을 바탕으로 「우리는 썰매장 언덕에 갔어요.」 문장을 만들어 보세요.',
        blocks: [
          { text: 'we', lang: 'en-US' },
          { text: 'went', lang: 'en-US' },
          { text: 'to the', lang: 'en-US' },
          { text: 'sled hill', lang: 'en-US' }
        ],
        fullText: 'We went to the sled hill.',
        fullSay: { text: 'We went to the sled hill.', lang: 'en-US' },
        hint: [
          '누가 갔는지 주어를 먼저 찾아 맨 앞에 놓아 보세요.',
          '갔다는 과거형 동사 뒤에 어디로 갔는지 목적지를 차례로 이어 보세요.'
        ]
      },
      {
        type: 'type',
        text: 0,
        para: 0,
        q: '첫째 문단에서 친구들이 함께 탄 겨울 놀이 기구를 영문 네 글자로 쳐 보세요.',
        say: '첫째 문단에서 친구들이 함께 탄 겨울 놀이 기구를 영문 네 글자로 쳐 보세요.',
        answer: 'sled',
        answerSay: { text: 'Sled', lang: 'en-US' },
        spell: '에스, 엘, 이, 디. 네 글자예요.',
        first: { text: 's', lang: 'en-US' },
        hint: [
          '첫째 문단에서 rode the 뒤에 나오는 기구 이름을 찾아보세요.',
          '철자가 어려우면 한 글자씩 듣기를 써 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '셋째 문단에서 썰매를 탄 횟수와 마신 음료를 모두 바르게 짝지은 것은 무엇인가요?',
        choices: [
          '세 번 타고 따뜻한 차를 마셨어요.',
          '두 번 타고 차가운 주스를 마셨어요.',
          '세 번 타고 차가운 물을 마셨어요.',
          '네 번 타고 따뜻한 차를 마셨어요.'
        ],
        answer: '세 번 타고 따뜻한 차를 마셨어요.',
        hint: [
          '셋째 문단에서 숫자와 마신 음료 이름을 함께 확인해 보세요.',
          '횟수와 음료가 모두 글과 일치하는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '글 전체에서 세 친구가 안전하고 다정하게 행동한 모습으로 모두 맞는 것은 무엇인가요?',
        choices: [
          '줄 서서 타고, 넘어진 친구 안부를 묻고, 안전히 돌아왔어요.',
          '줄 서지 않고 먼저 타고, 넘어진 친구를 두고 돌아왔어요.',
          '줄 서서 탔지만 차를 마시지 않고 뛰어서 돌아왔어요.',
          '혼자만 썰매를 타고, 샘은 언덕 아래서 기다렸어요.'
        ],
        answer: '줄 서서 타고, 넘어진 친구 안부를 묻고, 안전히 돌아왔어요.',
        hint: [
          '세 문단에서 친구들이 지킨 차례, 배려, 학교로 돌아온 모습을 합쳐 보세요.',
          '세 가지 모습이 모두 글과 맞는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 0,
        para: 1,
        q: '샘이 부드러운 눈에 넘어졌다고 "Sam (빈칸) in the soft snow."라고 할 때 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '샘이 부드러운 눈에 넘어졌다고',
          { text: 'Sam', lang: 'en-US' },
          '빈칸',
          { text: 'in the soft snow.', lang: 'en-US' },
          '라고 할 때 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'fell', lang: 'en-US' },
          { text: 'went', lang: 'en-US' },
          { text: 'drank', lang: 'en-US' },
          { text: 'heard', lang: 'en-US' }
        ],
        answer: { text: 'fell', lang: 'en-US' },
        hint: [
          '둘째 문단에서 샘이 언덕 아래쪽에서 겪은 일을 나타낸 과거형을 보세요.',
          '넘어졌다는 뜻의 영어 과거형 낱말을 고르세요.'
        ]
      },
      {
        type: 'build',
        extra: true,
        text: 0,
        para: 0,
        q: '첫째 문단 내용을 바탕으로 「우리는 함께 썰매를 탔어요.」 문장을 만들어 보세요.',
        blocks: [
          { text: 'we', lang: 'en-US' },
          { text: 'rode', lang: 'en-US' },
          { text: 'the sled', lang: 'en-US' },
          { text: 'together', lang: 'en-US' }
        ],
        fullText: 'We rode the sled together.',
        fullSay: { text: 'We rode the sled together.', lang: 'en-US' },
        hint: [
          '주어 we 뒤에 과거형 동사 rode를 놓아 보세요.',
          '썰매와 함께라는 말을 문장 뒤쪽에 차례로 이어 보세요.'
        ]
      }
    ],
    B: [
      { type: 'read', text: 1 },
      {
        type: 'choice',
        text: 1,
        para: 0,
        q: '첫째 문단에서 눈 언덕에서 빨간 썰매를 먼저 타고 내려간 친구는 누구인가요?',
        choices: [
          '레오예요.',
          '눈송이예요.',
          '샘이에요.'
        ],
        answer: '레오예요.',
        hint: [
          '첫째 문단 둘째 문장에서 first로 먼저 썰매를 탄 이름을 들어 보세요.',
          'rode the red sled의 주어를 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 2,
        q: '셋째 문단에서 눈송이가 넘어진 뒤 레오가 달려와 한 말은 무엇인가요?',
        choices: [
          '괜찮은지 묻고 조심하라고 했어요.',
          '빨리 일어나서 다시 뛰자고 했어요.',
          '썰매 값을 얼마 냈는지 물었어요.'
        ],
        answer: '괜찮은지 묻고 조심하라고 했어요.',
        hint: [
          '셋째 문단에서 레오가 Are you OK 뒤에 덧붙인 말을 들어 보세요.',
          '안부 묻기와 안전 당부가 모두 담긴 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 2,
        q: '레오가 "Are you OK?" 하고 물었을 때 눈송이의 알맞은 대답은 무엇인가요?',
        say: [
          '레오가',
          { text: 'Are you OK?', lang: 'en-US' },
          '하고 물었을 때 눈송이의 알맞은 대답은 무엇인가요?'
        ],
        choices: [
          { text: "I'm fine, thanks!", lang: 'en-US' },
          { text: 'Good night, Leo!', lang: 'en-US' },
          { text: 'Yes, please!', lang: 'en-US' }
        ],
        answer: { text: "I'm fine, thanks!", lang: 'en-US' },
        hint: [
          '셋째 문단 끝에서 눈송이가 웃으며 한 대답을 들어 보세요.',
          '괜찮고 고맙다는 뜻의 영어 대답을 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        q: '눈 언덕에서 일어난 일의 순서로 알맞은 것은 무엇인가요?',
        choices: [
          '레오 먼저 탐, 눈송이 넘어짐, 레오 안부 물음',
          '레오 안부 물음, 레오 먼저 탐, 눈송이 넘어짐',
          '눈송이 넘어짐, 레오 안부 물음, 레오 먼저 탐'
        ],
        answer: '레오 먼저 탐, 눈송이 넘어짐, 레오 안부 물음',
        hint: [
          '세 문단에서 일어난 일을 처음부터 차례로 떠올려 보세요.',
          '레오가 달려와 안부를 물은 장면이 몇째 문단인지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '둘째 문단의 "slipped"는 문맥상 어떤 뜻인가요?',
        say: [
          '둘째 문단의',
          { text: 'slipped', lang: 'en-US' },
          '는 문맥상 어떤 뜻인가요?'
        ],
        choices: [
          '미끄러졌다',
          '노래했다',
          '잠들었다'
        ],
        answer: '미끄러졌다',
        hint: [
          '눈송이가 하얀 눈 속에 넘어지기 바로 전에 겪은 일이에요.',
          'fell과 이어져 미끄러운 눈길에서 생긴 일을 고르세요.'
        ]
      },
      {
        type: 'type',
        text: 1,
        para: 0,
        q: '첫째 문단에서 레오가 눈 언덕을 타고 내려온 겨울 놀이 기구는 무엇인가요? 한글 두 글자로 쳐 보세요.',
        say: '첫째 문단에서 레오가 눈 언덕을 타고 내려온 겨울 놀이 기구는 무엇인가요? 한글 두 글자로 쳐 보세요.',
        answer: '썰매',
        spell: '쌍시옷, 어, 리을. 미음, 애. 썰, 매.',
        first: '썰',
        hint: [
          '첫째 문단에서 red sled가 우리말로 무엇인지 떠올려 보세요.',
          '두 글자 낱말이에요. 어려우면 한 글자씩 듣기를 써 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 2,
        q: '눈밭에 넘어진 친구를 보고 그냥 지나가려는 아이에게 글처럼 해 줄 말은 무엇인가요?',
        choices: [
          '달려가서 괜찮은지 묻고 조심하라고 말해요.',
          '더 빨리 내려가라고 크게 소리쳐요.',
          '넘어진 것은 모른 척하고 혼자 썰매를 타요.'
        ],
        answer: '달려가서 괜찮은지 묻고 조심하라고 말해요.',
        hint: [
          '셋째 문단에서 레오가 넘어진 눈송이에게 한 행동을 떠올려 보세요.',
          '다정한 안부 묻기와 안전 당부가 담긴 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        q: '먼저 탄 친구와 넘어진 뒤 나눈 인사가 모두 글과 맞는 설명은 어느 것인가요?',
        choices: [
          '레오가 먼저 탔고, 눈송이는 괜찮다고 웃으며 답했어요.',
          '눈송이가 먼저 탔고, 레오는 다쳐서 집에 갔어요.',
          '레오가 먼저 탔고, 눈송이는 무서워 울며 돌아갔어요.'
        ],
        answer: '레오가 먼저 탔고, 눈송이는 괜찮다고 웃으며 답했어요.',
        hint: [
          '첫째 문단과 셋째 문단의 내용을 합쳐 확인해 보세요.',
          '먼저 탄 친구와 마지막 반응이 모두 맞는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 1,
        para: 2,
        q: '미끄러운 눈 언덕에서 조심하라고 "Be (빈칸)!"이라고 말할 때 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '미끄러운 눈 언덕에서 조심하라고',
          { text: 'Be', lang: 'en-US' },
          '빈칸이라고 말할 때 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'careful', lang: 'en-US' },
          { text: 'full', lang: 'en-US' },
          { text: 'heavy', lang: 'en-US' }
        ],
        answer: { text: 'careful', lang: 'en-US' },
        hint: [
          '셋째 문단에서 레오가 조심하라고 할 때 Be 뒤에 쓴 낱말을 들어 보세요.',
          '안전하게 조심한다는 뜻의 영어 낱말을 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 1,
        q: '눈 언덕 이야기 전체의 내용으로 가장 알맞은 것은 무엇인가요?',
        choices: [
          '눈 언덕에서 썰매를 타다 넘어졌지만 서로 보살펴요.',
          '눈이 너무 적어서 썰매를 못 타고 교실로 돌아와요.',
          '레오가 빨간 썰매를 잃어버려 친구들과 찾아요.'
        ],
        answer: '눈 언덕에서 썰매를 타다 넘어졌지만 서로 보살펴요.',
        hint: [
          '세 문단에서 일어난 놀이, 넘어짐, 안부 묻기를 하나로 묶어 보세요.',
          '글 전체의 따뜻한 흐름을 담은 보기를 고르세요.'
        ]
      }
    ]
  },

  /* ==================== 9일차: 새해 카드 ==================== */
  9: {
    title: '새해 카드',
    words: [],
    board: {
      pose: 'happy',
      open: [
        '안녕! 새해 인사를 전하러 온 눈송이야.',
        '오늘은 레오와 새해 카드를 쓰며 고마움과 다짐을 나누는 하루를 영어로 들려줄게.'
      ],
      story: [],
      together: [
        {
          title: '교실 새해 카드 대화와 오늘 할 일',
          lines: [
            '오늘은 레오와 눈송이가 새해 카드를 쓰며 감사와 올해의 다짐, 새해 바람을 영어로 배워요.',
            { text: 'Leo: Happy New Year, Snow! Thank you for being my winter friend.', lang: 'en-US' },
            { text: 'Snow: Happy New Year, Leo! This year, I will read more books.', lang: 'en-US' },
            { text: 'Leo: Great plan! I hope you stay healthy and happy all year.', lang: 'en-US' },
            '먼저 새해 카드 대화로 will, I hope, Thank you for 표현을 익힌 뒤 두 친구의 새해 카드를 각자 풀어 볼 거예요.'
          ]
        },
        {
          title: '함께 풀기 1 · 감사와 다짐 구별, 문맥 낱말 추론',
          paras: [
            { text: 'Snow: This year, I will read more books. Leo: I hope you stay healthy and happy all year.', lang: 'en-US' }
          ],
          q: '이 대화에서 눈송이의 올해 다짐과 레오의 새해 바람을 바르게 짝지은 것은 무엇인가요?',
          choices: [
            '눈송이는 책을 더 읽고, 레오는 건강과 행복을 빌어요.',
            '눈송이는 건강을 빌고, 레오는 책을 더 읽으려 해요.',
            '두 친구 모두 작년 겨울 일을 아쉬워하고 있어요.'
          ],
          steps: [
            'will은 앞으로 하겠다는 다짐이고, I hope는 바라거나 비는 마음이에요.',
            'healthy는 happy와 함께 쓰여 건강하다는 뜻이에요. 두 사람의 말이 모두 맞는 보기를 골라요.'
          ],
          answer: '눈송이는 책을 더 읽고, 레오는 건강과 행복을 빌어요.',
          why: '새해 카드에서 will은 앞으로의 다짐을, I hope는 상대나 우리가 함께 바라는 일을 나타내요.',
          pair: 'A1·A2·A5·A9·A10, B1·B2·B5·B7·B8'
        },
        {
          title: '함께 풀기 2 · 새해 인사에 알맞은 대답 고르기',
          paras: [
            { text: 'Leo: Happy New Year, Snow! Thank you for being my winter friend.', lang: 'en-US' }
          ],
          q: '레오가 새해 인사와 감사를 전했을 때 알맞은 대답은 무엇인가요?',
          choices: [
            { text: 'Happy New Year! Thank you, Leo!', lang: 'en-US' },
            { text: 'Whose card is this?', lang: 'en-US' },
            { text: 'It sounds like thunder.', lang: 'en-US' }
          ],
          steps: [
            '새해 인사와 감사를 받으면 나도 새해 인사와 고마움을 함께 전하는 말이 어울려요.',
            '축하와 감사가 담긴 보기를 골라요.'
          ],
          answer: { text: 'Happy New Year! Thank you, Leo!', lang: 'en-US' },
          why: '새해 인사와 감사에는 같은 축하와 고마운 마음으로 화답해요.',
          pair: 'A3·A6·A11, B3·B9'
        },
        {
          title: '함께 풀기 3 · 새해 카드 순서 배열하기',
          paras: [
            { text: 'Leo: Happy New Year, Snow! Thank you for being my winter friend.', lang: 'en-US' },
            { text: 'Snow: This year, I will read more books.', lang: 'en-US' },
            { text: 'Leo: I hope you stay healthy and happy all year.', lang: 'en-US' }
          ],
          q: '새해 카드 대화의 흐름을 순서대로 바르게 배열한 것은 무엇인가요?',
          choices: [
            '새해 인사와 감사, 올해 다짐, 새해 바람',
            '새해 바람, 새해 인사와 감사, 올해 다짐',
            '올해 다짐, 새해 바람, 새해 인사와 감사'
          ],
          steps: [
            '먼저 새해 인사와 감사를 전하고, 다음으로 올해의 다짐을 말했어요.',
            '마지막에 건강하고 행복하라는 새해 바람을 전했어요.'
          ],
          answer: '새해 인사와 감사, 올해 다짐, 새해 바람',
          why: '카드는 인사·감사, 다짐, 바람 차례로 정리하면 흐름이 잘 보여요.',
          pair: 'A4, B4·B10'
        },
        {
          title: '함께 풀기 4 · 미래 다짐 문장 만들기와 맥락 쓰기',
          paras: [
            '앞으로 할 다짐은 주어, will, 행동 낱말, 대상 순서로 놓아요.'
          ],
          q: '「나는 더 많은 책을 읽을 거예요.」를 영어로 바르게 만든 문장은 무엇인가요?',
          choices: [
            { text: 'I will read more books.', lang: 'en-US' },
            { text: 'I read will more books.', lang: 'en-US' },
            { text: 'Will I more books read.', lang: 'en-US' }
          ],
          steps: [
            '주어 I 바로 뒤에 미래 다짐을 뜻하는 will을 놓고 행동 낱말 read를 이어 놓아요.',
            '카드 맨 앞 Dear 뒤에는 받는 사람, 맨 끝에는 보낸 사람 이름이 와요.'
          ],
          answer: { text: 'I will read more books.', lang: 'en-US' },
          why: 'will은 행동 낱말 바로 앞에 두어 앞으로의 계획을 나타내요.',
          pair: 'A7·A8, B6'
        },
        {
          title: '새해 바람 문장 시범',
          lines: [
            '상대나 우리 모두에게 좋은 일을 빌 때는 I hope 뒤에 바라는 문장을 이어 놓아요.',
            { text: 'I hope you have a happy year.', lang: 'en-US' },
            '이제 레오와 눈송이가 서로에게 쓴 새해 카드를 각자 풀어 볼 거예요.'
          ],
          pair: 'A12'
        }
      ],
      share: '오늘 읽은 새해 카드와 올해 다짐 영어 문장을 친구들에게 들려줄래요?',
      close: [
        '따뜻한 새해 카드를 함께 읽어서 고마워. 내일 또 만나!',
        { text: 'Bye, bye!', lang: 'en-US' }
      ],
      draw: '별과 복주머니가 그려진 멋진 새해 카드를 그려 줄래요?'
    },
    texts: [
      {
        title: '눈송이의 새해 카드 · 레오에게',
        kind: '편지',
        paras: [
          { text: 'Dear Leo, Happy New Year! Thank you for showing me around school and helping me on the sled hill.', lang: 'en-US' },
          { text: 'This year, I will try new books and help new friends too.', lang: 'en-US' },
          { text: "I hope you have a bright and joyful year. Let's keep learning together! Your friend, Snow.", lang: 'en-US' }
        ]
      },
      {
        title: '레오의 새해 카드 · 눈송이에게',
        kind: '편지',
        paras: [
          { text: 'Dear Snow, Happy New Year! Thank you for being my kind friend this winter.', lang: 'en-US' },
          { text: 'This year, I will practice English every day and share warm snacks with you.', lang: 'en-US' },
          { text: 'I hope we play in the snow again soon. Your friend, Leo.', lang: 'en-US' }
        ]
      }
    ],
    teacher: [
      {
        kind: 'step',
        title: 'Happy New Year! 카드 열기',
        min: 4,
        goal: '새해 카드 봉투를 열어 Happy New Year 인사를 차례로 경험해요.',
        effect: '첫째는 종이 소리와 카드 도착, 둘째는 열리는 소리와 봉투 열기, 셋째는 종소리와 새해 인사가 나와요.',
        talkC: '학생 C, 어제 썰매를 탔어요. 오늘은 새해 카드를 열어요. Happy New Year 이라고 해야지.',
        talkD: '학생 D, 종이 소리와 열림 소리 뒤 종소리와 새해 인사가 들려요. 따라 해 보세요. Happy New Year.',
        expectC: '칸을 두드리며 봉투 그림에 반응하거나 새해 인사를 말해요.',
        expectD: '소리를 차례로 듣고 Happy New Year를 따라 말해요.',
        other: '상대가 카드를 여는 소리를 함께 듣고 다음 판에 역할을 바꿔요. 번갈아 2~3판 천천히 하면 약 4분이에요.',
        easy: '교사가 봉투를 열고 마지막 새해 인사만 학생과 함께해요.',
        more: '학생이 인사를 말하면 교사가 다음 단계를 눌러요.',
        none: '10초 기다린 뒤 교사가 한 번 시범으로 들려줘요.',
        model: 'Go, sled, 썰매를 탔어요. 오늘은 새해 카드를 열어요.',
        prompt: '따라 해 보세요. Happy New Year.',
        pad: '새해 카드 열기',
        art: { shape: 'envelope' },
        steps: [
          { sfx: 'page', art: { shape: 'envelope' }, say: { text: 'A New Year card!', lang: 'en-US' } },
          { sfx: 'open', art: { shape: 'envelope' }, say: { text: 'Open the card!', lang: 'en-US' } },
          { sfx: 'chime', art: { shape: 'leo' }, say: { text: 'Happy New Year!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'step',
        title: '복주머니에 바람 담기',
        min: 5,
        rest: true,
        goal: '복주머니에 좋은 바람을 하나씩 담으며 차례 주고받기와 축복 인사를 경험해요.',
        effect: '첫째와 둘째는 놓는 소리와 소원마다 복주머니가 하나·둘로 늘고, 셋째는 반짝 소리와 새해 축복 인사가 나와요.',
        talkC: '학생 C, 소원마다 복주머니를 하나씩 놓아요. Wish 이라고 해야지.',
        talkD: '학생 D, 놓는 소리 두 번 뒤 반짝 소리와 축복 인사가 들려요. 따라 해 보세요. Best wishes.',
        expectC: '두드림이나 Wish 발화로 복주머니 놓기에 참여해요.',
        expectD: '놓는 소리 두 번 뒤 반짝 소리를 기다리며 따라 말해요.',
        other: '한 학생이 놓는 동안 다른 학생은 소리를 듣고 다음 판에 바꿔요. 번갈아 2~3판 천천히 하면 약 5분이에요.',
        easy: '교사가 두 번 놓고 마지막 완성만 학생과 함께해요.',
        more: '두 학생이 번갈아 소원 복주머니를 하나씩 놓아요.',
        none: '10초 기다린 뒤 교사가 한 번 시범을 보이고 쉬는 마디로 가요.',
        model: '소원마다 복주머니를 하나씩 놓아요.',
        prompt: '따라 해 보세요. Best wishes.',
        pad: '복주머니 놓기',
        art: { shape: 'pouch', n: 0 },
        steps: [
          { sfx: 'place', art: { shape: 'pouch', n: 1 }, say: { text: 'One wish!', lang: 'en-US' } },
          { sfx: 'place', art: { shape: 'pouch', n: 2 }, say: { text: 'Two wishes!', lang: 'en-US' } },
          { sfx: 'sparkle', art: { shape: 'pouch', n: 2 }, say: { text: 'Best wishes to you!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'choose',
        title: 'Thank you와 Happy New Year 고르기',
        min: 4,
        goal: '감사 인사 Thank you와 새해 인사 Happy New Year 중 전하고 싶은 말을 골라요.',
        effect: '왼쪽은 반짝 소리와 레오에게 감사 인사, 오른쪽은 종소리와 복주머니 새해 인사가 나와요.',
        talkC: '학생 C, 고마워요 Thank you와 새해 인사 Happy New Year가 있어요. 원하는 쪽을 짚거나 Thank you 이라고 해야지.',
        talkD: '학생 D, Thank you, Happy New Year가 있어요. 하나를 말해 보세요.',
        expectC: '원하는 색 칸을 짚거나 두 인사 중 하나를 말해요.',
        expectD: '두 인사를 듣고 원하는 쪽을 말하거나 몸짓으로 골라요.',
        other: '상대가 고른 인사를 함께 듣고 다음 차례에 자기 인사를 골라요.',
        easy: '두 칸을 한 번씩 들려준 뒤 반응한 쪽을 한 번 더 들어요.',
        more: '다음 판에는 두 인사를 반대로 말해 다시 골라요.',
        none: '선택 신호를 확인하지 못하면 시범으로 들려주고 선택으로 기록하지 않아요.',
        model: 'Thank you와 Happy New Year가 있어요. 하나를 골라요.',
        prompt: 'Thank you, Happy New Year. 하나를 말해 보세요.',
        art: { shape: 'pouch' },
        options: [
          { pad: 'Thank you 듣기', sfx: 'sparkle', art: { shape: 'leo' }, say: { text: 'Thank you, Leo!', lang: 'en-US' } },
          { pad: 'Happy New Year 듣기', sfx: 'chime', art: { shape: 'pouch' }, say: { text: 'Happy New Year!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'step',
        title: '새해 인사 한 번 더, 그만',
        min: 4,
        goal: '새해 인사와 선물을 더 나눌지 그만할지 스스로 결정해 표현해요.',
        effect: '더 칸을 누를 때마다 선물, 별, 카드와 새해 인사가 차례로 나오고, 그만 칸을 누르면 활동을 마쳐요.',
        talkC: '학생 C, 더 나누려면 더, 멈추려면 그만 이라고 해야지.',
        talkD: '학생 D, 새해 인사를 더 하거나 그만할 수 있어요. 따라 해 보세요. 더. 그만.',
        expectC: '더를 누르거나 두드리고, 멈추고 싶을 때 그만을 골라요.',
        expectD: '더 또는 그만을 말하거나 평소 신호로 의사를 알려요.',
        other: '상대가 전하는 새해 인사를 함께 들어요.',
        easy: '한 번만 인사하고 바로 그만 칸을 눌러 마쳐요.',
        more: '세 인사를 차례로 들은 뒤 스스로 그만을 고르게 기다려요.',
        none: '뜻을 확인하지 못하면 교사가 멈춰요. 분명한 거절 신호일 때만 쉬고 싶어 함으로 기록해요.',
        model: '새해 인사를 나눠요. 더 하려면 더, 끝내려면 그만, 하고 말해요.',
        prompt: '더, 그만. 하나를 말해 보세요.',
        pad: '새해 인사 한 번 더',
        art: { shape: 'gift' },
        steps: [
          { sfx: 'open', art: { shape: 'gift' }, say: { text: 'A New Year gift!', lang: 'en-US' } },
          { sfx: 'sparkle', art: { shape: 'star' }, say: { text: 'Bright new year!', lang: 'en-US' } },
          { sfx: 'chime', art: { shape: 'envelope' }, say: { text: 'Happy New Year, friend!', lang: 'en-US' } }
        ],
        stop: { pad: '그만', say: '그만할게요. 오늘 영어 활동이 끝났어요.' }
      }
    ],
    A: [
      { type: 'read', text: 0 },
      {
        type: 'choice',
        text: 0,
        para: 0,
        q: '첫째 문단에서 눈송이가 레오에게 고마워한 두 가지 일은 무엇인가요?',
        choices: [
          '학교 안내와 썰매장에서 도와준 일이에요.',
          '붕어빵을 사 주고 모자를 빌려준 일이에요.',
          '눈사람을 만들고 노래를 부른 일이에요.',
          '동굴 그림을 그려 주고 책을 읽은 일이에요.'
        ],
        answer: '학교 안내와 썰매장에서 도와준 일이에요.',
        hint: [
          '첫째 문단에서 Thank you for 뒤에 이어진 두 가지 일을 찾아보세요.',
          'around school과 on the sled hill을 함께 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 1,
        q: '둘째 문단에서 눈송이가 올해 하겠다고 다짐한 두 가지 일은 무엇인가요?',
        choices: [
          '새 책에 도전하고 새 친구들도 도우려 해요.',
          '매일 썰매를 타고 겨울잠을 자려 해요.',
          '간식 가게를 열고 모자를 만들려 해요.',
          '구름 마을로 돌아가 혼자 공부하려 해요.'
        ],
        answer: '새 책에 도전하고 새 친구들도 도우려 해요.',
        hint: [
          '둘째 문단에서 I will 뒤에 나오는 두 가지 행동을 읽어 보세요.',
          '새로 도전할 일과 누구를 도울지가 모두 맞는 보기를 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 0,
        q: '새해 카드를 건네며 "Happy New Year, Snow!"라고 인사할 때 알맞은 대답은 무엇인가요?',
        say: [
          '새해 카드를 건네며',
          { text: 'Happy New Year, Snow!', lang: 'en-US' },
          '라고 인사할 때 알맞은 대답은 무엇인가요?'
        ],
        choices: [
          { text: 'Happy New Year! Best wishes to you!', lang: 'en-US' },
          { text: "It's Sam's blue coat.", lang: 'en-US' },
          { text: 'I hear a loud drum.', lang: 'en-US' },
          { text: 'No, thanks. I am full.', lang: 'en-US' }
        ],
        answer: { text: 'Happy New Year! Best wishes to you!', lang: 'en-US' },
        hint: [
          '새해 인사를 들으면 같은 새해 축하와 좋은 바람으로 답해요.',
          '축하 인사가 담긴 보기를 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '눈송이의 새해 카드 내용이 이어진 순서로 바른 것은 무엇인가요?',
        choices: [
          '감사한 일, 올해 다짐, 새해 바람',
          '새해 바람, 감사한 일, 올해 다짐',
          '올해 다짐, 새해 바람, 감사한 일',
          '감사한 일, 새해 바람, 올해 다짐'
        ],
        answer: '감사한 일, 올해 다짐, 새해 바람',
        hint: [
          '첫째, 둘째, 셋째 문단이 각각 어떤 마음을 전하고 있는지 차례로 살펴보세요.',
          '새해 바람을 전한 문단이 몇째에 오는지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '셋째 문단의 "joyful"은 문맥상 어떤 뜻으로 쓰였나요?',
        say: [
          '셋째 문단의',
          { text: 'joyful', lang: 'en-US' },
          '은 문맥상 어떤 뜻으로 쓰였나요?'
        ],
        choices: [
          '기쁘고 즐거운',
          '어둡고 쓸쓸한',
          '춥고 미끄러운',
          '피곤하고 졸린'
        ],
        answer: '기쁘고 즐거운',
        hint: [
          'bright와 함께 새해를 축복하며 쓴 긍정적인 낱말이에요.',
          '친구에게 빌어 주는 기분 좋은 한 해의 느낌을 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 1,
        q: '올해의 다짐을 말할 때 "This year, I (빈칸) help new friends."의 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '올해의 다짐을 말할 때',
          { text: 'This year, I', lang: 'en-US' },
          '빈칸',
          { text: 'help new friends.', lang: 'en-US' },
          '의 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'will', lang: 'en-US' },
          { text: 'went', lang: 'en-US' },
          { text: 'fell', lang: 'en-US' },
          { text: 'rode', lang: 'en-US' }
        ],
        answer: { text: 'will', lang: 'en-US' },
        hint: [
          '둘째 문단에서 앞으로의 다짐을 말할 때 쓴 조동사를 찾아보세요.',
          '미래 계획을 나타내는 영어 낱말을 고르세요.'
        ]
      },
      {
        type: 'build',
        text: 0,
        para: 1,
        q: '카드 내용을 바탕으로 「나는 새 책들에 도전할 거예요.」 문장을 만들어 보세요.',
        blocks: [
          { text: 'i', lang: 'en-US' },
          { text: 'will', lang: 'en-US' },
          { text: 'try', lang: 'en-US' },
          { text: 'new books', lang: 'en-US' }
        ],
        fullText: 'I will try new books.',
        fullSay: { text: 'I will try new books.', lang: 'en-US' },
        hint: [
          '누가 다짐하는지 주어를 맨 앞에 놓아 보세요.',
          '미래를 뜻하는 말 뒤에 행동 동사와 대상을 차례로 이어 보세요.'
        ]
      },
      {
        type: 'type',
        text: 0,
        para: 2,
        q: '셋째 문단에서 새해 바람을 전할 때 "I (빈칸) you have..."에 쓴 영어 낱말 네 글자를 쳐 보세요.',
        say: [
          '셋째 문단에서 새해 바람을 전할 때',
          { text: 'I', lang: 'en-US' },
          '빈칸',
          { text: 'you have', lang: 'en-US' },
          '에 쓴 영어 낱말 네 글자를 쳐 보세요.'
        ],
        answer: 'hope',
        answerSay: { text: 'Hope', lang: 'en-US' },
        spell: '에이치, 오, 피, 이. 네 글자예요.',
        first: { text: 'h', lang: 'en-US' },
        hint: [
          '셋째 문단 맨 앞에서 바라다, 빌다는 뜻으로 쓴 낱말을 찾아보세요.',
          '철자가 어려우면 한 글자씩 듣기를 써 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '눈송이 카드에서 감사한 일과 새해 바람을 모두 바르게 짝지은 것은 무엇인가요?',
        choices: [
          '학교·썰매 도움에 감사하고, 밝고 즐거운 한 해를 빌어요.',
          '간식 선물에 감사하고, 썰매를 더 타기를 빌어요.',
          '책 빌려줌에 감사하고, 혼자 쉬는 한 해를 빌어요.',
          '노래 불러 줌에 감사하고, 추운 겨울이 길기를 빌어요.'
        ],
        answer: '학교·썰매 도움에 감사하고, 밝고 즐거운 한 해를 빌어요.',
        hint: [
          '첫째 문단의 감사 내용과 셋째 문단의 새해 바람을 합쳐 확인해 보세요.',
          '두 내용이 모두 글과 맞는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '첫째와 둘째 문단을 함께 읽을 때 드러나는 눈송이의 성장으로 가장 알맞은 것은 무엇인가요?',
        choices: [
          '도움을 받던 눈송이가 이제 새 친구를 도우려 해요.',
          '도움을 주던 눈송이가 이제 혼자 지내려 해요.',
          '책을 싫어하던 눈송이가 이제 썰매만 타려 해요.',
          '학교를 떠나 구름 마을로 돌아가려 해요.'
        ],
        answer: '도움을 받던 눈송이가 이제 새 친구를 도우려 해요.',
        hint: [
          '첫째 문단에서 도움을 받은 경험과 둘째 문단의 다짐을 이어 보세요.',
          '예전 모습과 올해 새롭게 하려는 행동이 어떻게 달라졌는지 비교해 보세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 0,
        para: 0,
        q: '도와준 친구에게 감사할 때 "Thank you (빈칸) helping me."의 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '도와준 친구에게 감사할 때',
          { text: 'Thank you', lang: 'en-US' },
          '빈칸',
          { text: 'helping me.', lang: 'en-US' },
          '의 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'for', lang: 'en-US' },
          { text: 'than', lang: 'en-US' },
          { text: 'like', lang: 'en-US' },
          { text: 'under', lang: 'en-US' }
        ],
        answer: { text: 'for', lang: 'en-US' },
        hint: [
          '첫째 문단에서 감사한 이유를 이을 때 Thank you 뒤에 쓴 낱말을 보세요.',
          'Thank you와 함께 고마움의 까닭을 잇는 짧은 낱말을 고르세요.'
        ]
      },
      {
        type: 'build',
        extra: true,
        text: 0,
        para: 2,
        q: '칠판에서 배운 새해 바람 말하기를 떠올려 「네가 밝은 한 해를 보내길 바라.」 문장을 만들어 보세요.',
        blocks: [
          { text: 'i hope', lang: 'en-US' },
          { text: 'you', lang: 'en-US' },
          { text: 'have a', lang: 'en-US' },
          { text: 'bright year', lang: 'en-US' }
        ],
        fullText: 'I hope you have a bright year.',
        fullSay: { text: 'I hope you have a bright year.', lang: 'en-US' },
        hint: [
          '바라는 마음을 시작하는 표현을 맨 앞에 놓아 보세요.',
          '누구에게 어떤 한 해가 되기를 비는지 주어와 동사 순서로 이어 보세요.'
        ]
      }
    ],
    B: [
      { type: 'read', text: 1 },
      {
        type: 'choice',
        text: 1,
        para: 0,
        q: '이 새해 카드를 쓴 사람과 받는 사람은 각각 누구인가요?',
        choices: [
          '레오가 써서 눈송이에게 보내요.',
          '눈송이가 써서 레오에게 보내요.',
          '샘이 써서 눈송이에게 보내요.'
        ],
        answer: '레오가 써서 눈송이에게 보내요.',
        hint: [
          '첫째 문단의 Dear 뒤 이름과 셋째 문단 끝 이름을 함께 들어 보세요.',
          '받는 이와 보내는 이가 모두 맞는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '둘째 문단에서 레오가 올해 매일 연습하겠다고 다짐한 것은 무엇인가요?',
        choices: [
          '매일 영어 연습을 하려 해요.',
          '매일 눈사람을 만들려 해요.',
          '매일 북을 두드리려 해요.'
        ],
        answer: '매일 영어 연습을 하려 해요.',
        hint: [
          '둘째 문단에서 I will 바로 뒤에 나오는 말을 들어 보세요.',
          'every day와 함께 나온 공부 내용을 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 0,
        q: '레오가 "Happy New Year!" 하고 인사할 때 눈송이의 알맞은 대답은 무엇인가요?',
        say: [
          '레오가',
          { text: 'Happy New Year!', lang: 'en-US' },
          '하고 인사할 때 눈송이의 알맞은 대답은 무엇인가요?'
        ],
        choices: [
          { text: 'Happy New Year, Leo!', lang: 'en-US' },
          { text: 'Whose hat is this?', lang: 'en-US' },
          { text: "It's two dollars.", lang: 'en-US' }
        ],
        answer: { text: 'Happy New Year, Leo!', lang: 'en-US' },
        hint: [
          '새해 인사를 받으면 기쁘게 새해 인사로 화답해요.',
          '새해 축하가 담긴 영어 대답을 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        q: '레오의 새해 카드가 이어진 순서로 알맞은 것은 무엇인가요?',
        choices: [
          '새해 인사와 감사, 올해 다짐, 함께 놀자는 바람',
          '함께 놀자는 바람, 새해 인사와 감사, 올해 다짐',
          '올해 다짐, 함께 놀자는 바람, 새해 인사와 감사'
        ],
        answer: '새해 인사와 감사, 올해 다짐, 함께 놀자는 바람',
        hint: [
          '세 문단의 내용을 처음부터 차례로 떠올려 보세요.',
          '눈 속에서 또 놀자고 바란 문단이 몇째인지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '둘째 문단의 "practice"는 문맥상 어떤 뜻인가요?',
        say: [
          '둘째 문단의',
          { text: 'practice', lang: 'en-US' },
          '는 문맥상 어떤 뜻인가요?'
        ],
        choices: [
          '연습하다',
          '잊어버리다',
          '미끄러지다'
        ],
        answer: '연습하다',
        hint: [
          '레오가 올해 영어를 매일 어떻게 하겠다고 다짐했는지 떠올려 보세요.',
          '실력을 늘리려고 꾸준히 익히는 뜻을 고르세요.'
        ]
      },
      {
        type: 'type',
        text: 1,
        para: 1,
        q: '둘째 문단에서 레오가 눈송이와 따뜻하게 나누겠다고 약속한 것은 무엇인가요? 한글 두 글자로 쳐 보세요.',
        say: '둘째 문단에서 레오가 눈송이와 따뜻하게 나누겠다고 약속한 것은 무엇인가요? 한글 두 글자로 쳐 보세요.',
        answer: '간식',
        spell: '기역, 아, 이응. 시옷, 이, 기역. 간, 식.',
        first: '간',
        hint: [
          '둘째 문단 끝에서 warm snacks가 우리말로 무엇인지 떠올려 보세요.',
          '두 글자 낱말이에요. 어려우면 한 글자씩 듣기나 첫 글자 힌트를 써 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '레오의 카드 내용 가운데 앞으로 하겠다는 「올해 다짐」만 바르게 고른 것은 무엇인가요?',
        choices: [
          '매일 영어를 연습하고 따뜻한 간식을 나눠요.',
          '올겨울 다정한 친구가 되어 주어 고마워요.',
          '곧 눈 속에서 다시 함께 놀기를 바라요.'
        ],
        answer: '매일 영어를 연습하고 따뜻한 간식을 나눠요.',
        hint: [
          '둘째 문단에서 I will로 시작하는 다짐 내용을 찾아보세요.',
          '감사나 바람이 아니라 내가 할 약속을 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        q: '레오가 감사한 까닭과 새해 바람이 모두 글과 맞는 설명은 어느 것인가요?',
        choices: [
          '다정한 친구가 되어 주어 고맙고, 눈 속에서 또 놀길 바라요.',
          '책을 빌려주어 고맙고, 남쪽으로 여행 가길 바라요.',
          '썰매를 주어서 고맙고, 혼자 영어 공부하길 바라요.'
        ],
        answer: '다정한 친구가 되어 주어 고맙고, 눈 속에서 또 놀길 바라요.',
        hint: [
          '첫째 문단의 감사 내용과 셋째 문단의 바람을 합쳐 보세요.',
          '두 내용이 모두 글과 일치하는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 1,
        para: 2,
        q: '좋은 바람을 전할 때 "I (빈칸) we play again."의 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '좋은 바람을 전할 때',
          { text: 'I', lang: 'en-US' },
          '빈칸',
          { text: 'we play again.', lang: 'en-US' },
          '의 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'hope', lang: 'en-US' },
          { text: 'rode', lang: 'en-US' },
          { text: 'fell', lang: 'en-US' }
        ],
        answer: { text: 'hope', lang: 'en-US' },
        hint: [
          '셋째 문단에서 바라는 마음을 전할 때 쓴 낱말을 들어 보세요.',
          '희망하고 바란다는 뜻의 영어 낱말을 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 1,
        q: '레오의 새해 카드 전체의 내용으로 가장 알맞은 것은 무엇인가요?',
        choices: [
          '눈송이에게 고마움과 새해 다짐, 함께 놀 바람을 전해요.',
          '눈송이에게 잃어버린 장갑을 찾아 달라고 부탁해요.',
          '눈송이에게 붕어빵 가게 값을 알려 주어요.'
        ],
        answer: '눈송이에게 고마움과 새해 다짐, 함께 놀 바람을 전해요.',
        hint: [
          '세 문단의 핵심 세 가지를 하나로 묶어 떠올려 보세요.',
          '감사, 다짐, 바람이 모두 담긴 보기를 고르세요.'
        ]
      }
    ]
  },

  /* ==================== 10일차: 우리 발표회 ==================== */
  10: {
    title: '우리 발표회',
    words: [],
    board: {
      pose: 'praise',
      open: [
        '안녕! 열흘을 함께 보낸 눈송이야.',
        '오늘은 우리가 배운 영어를 모두 모아 발표회를 여는 멋진 날이야!'
      ],
      story: [],
      together: [
        {
          title: '겨울 발표회 무대 인사와 오늘 할 일',
          lines: [
            '오늘은 1일차부터 9일차까지 배운 영어 표현을 모두 모아 친구들의 겨울 발표회를 열어요.',
            { text: 'Leo: Welcome to our winter show! Thank you for coming today.', lang: 'en-US' },
            { text: 'Snow: I learned many English words and expressions this winter.', lang: 'en-US' },
            { text: 'Sam: My favorite memory is the snowman contest! That is my story. Thank you for listening!', lang: 'en-US' },
            '먼저 무대 진행 인사로 I learned와 My favorite 표현을 익힌 뒤, 레오와 눈송이의 개인 발표문을 각자 풀어 볼 거예요.'
          ]
        },
        {
          title: '함께 풀기 1 · 배운 것과 좋아하는 것 구별, 문맥 낱말 추론',
          paras: [
            { text: 'Snow: I learned many English words this winter. Sam: My favorite memory is the snowman contest!', lang: 'en-US' }
          ],
          q: '이 대화에서 눈송이와 샘이 발표한 내용을 바르게 짝지은 것은 무엇인가요?',
          choices: [
            '눈송이는 배운 영어, 샘은 가장 좋았던 눈사람 추억이에요.',
            '눈송이는 눈사람 추억, 샘은 새로 살 겨울옷이에요.',
            '두 친구 모두 발표를 다음 주로 미루자고 해요.'
          ],
          steps: [
            'I learned는 내가 배웠다는 뜻이고, My favorite memory는 가장 좋아하는 추억이라는 뜻이에요.',
            '두 친구가 각각 말한 내용이 모두 맞는 보기를 골라요.'
          ],
          answer: '눈송이는 배운 영어, 샘은 가장 좋았던 눈사람 추억이에요.',
          why: 'I learned로 배운 점을, My favorite으로 가장 좋았던 추억을 나누어 확인해요.',
          pair: 'A1·A2·A5·A9·A10, B1·B2·B5·B7·B8'
        },
        {
          title: '함께 풀기 2 · 발표 끝인사와 응원 대답 고르기',
          paras: [
            { text: 'Sam: That is my story. Thank you for listening!', lang: 'en-US' }
          ],
          q: '친구가 발표를 마치고 감사 인사를 했을 때 알맞은 응원 대답은 무엇인가요?',
          choices: [
            { text: 'Great job! Thank you for sharing!', lang: 'en-US' },
            { text: 'Whose coat is this?', lang: 'en-US' },
            { text: 'How much is the snow?', lang: 'en-US' }
          ],
          steps: [
            '발표를 잘 마치고 들어 주어 고맙다고 한 친구에게는 칭찬과 화답이 어울려요.',
            'Great job과 감사가 담긴 대답을 골라요.'
          ],
          answer: { text: 'Great job! Thank you for sharing!', lang: 'en-US' },
          why: '발표를 마친 친구에게는 칭찬과 감사의 말로 따뜻하게 응원해요.',
          pair: 'A3·A6·A11, B3·B9'
        },
        {
          title: '함께 풀기 3 · 발표문 순서 배열하기',
          paras: [
            { text: 'Leo: Welcome to our winter show!', lang: 'en-US' },
            { text: 'Snow: I learned many English words this winter.', lang: 'en-US' },
            { text: 'Sam: My favorite memory is the snowman contest!', lang: 'en-US' }
          ],
          q: '발표회 오프닝 대화가 이어진 순서로 바른 것은 무엇인가요?',
          choices: [
            '레오의 환영 인사, 눈송이의 배운 점, 샘의 좋았던 추억',
            '샘의 좋았던 추억, 레오의 환영 인사, 눈송이의 배운 점',
            '눈송이의 배운 점, 샘의 좋았던 추억, 레오의 환영 인사'
          ],
          steps: [
            '먼저 레오가 환영 인사를 하고, 다음으로 눈송이가 배운 점을 소개했어요.',
            '마지막에 샘이 가장 좋아한 눈사람 대회 추억을 들려주었어요.'
          ],
          answer: '레오의 환영 인사, 눈송이의 배운 점, 샘의 좋았던 추억',
          why: '누가 어떤 순서로 발표했는지 화자와 내용을 함께 묶어 정리해요.',
          pair: 'A4, B4·B10'
        },
        {
          title: '함께 풀기 4 · 배운 점 문장 만들기와 맥락 쓰기',
          paras: [
            '배운 점을 말할 때는 주어, learned, 배운 내용 순서로 놓아요.'
          ],
          q: '「나는 새로운 겨울 노래를 배웠어요.」를 영어로 바르게 만든 문장은 무엇인가요?',
          choices: [
            { text: 'I learned a new winter song.', lang: 'en-US' },
            { text: 'I a new learned winter song.', lang: 'en-US' },
            { text: 'Learned I a new winter song.', lang: 'en-US' }
          ],
          steps: [
            '주어 I 바로 뒤에 과거형 동사 learned를 놓아요.',
            '배운 대상 a new winter song을 뒤에 이어 놓아요.'
          ],
          answer: { text: 'I learned a new winter song.', lang: 'en-US' },
          why: '주어 뒤에 learned를 바로 세우면 배운 내용을 또렷하게 발표할 수 있어요.',
          pair: 'A7·A8, B6'
        },
        {
          title: '가장 좋아하는 추억 문장 시범',
          lines: [
            '가장 좋았던 활동을 말할 때는 My favorite 뒤에 추억이나 부분, is, 활동 이름을 놓아요.',
            { text: 'My favorite part is winter animals.', lang: 'en-US' },
            '이제 열흘을 마무리하는 레오와 눈송이의 발표문을 각자 풀어 볼 거예요.'
          ],
          pair: 'A12'
        }
      ],
      share: '열흘 동안 가장 기억에 남는 영어 표현 하나를 친구들에게 발표해 줄래요?',
      close: [
        '열흘 동안 함께 공부해 줘서 정말 고마워. 너희 모두 최고야!',
        { text: 'Bye, bye!', lang: 'en-US' }
      ],
      draw: '열흘 겨울 학교에서 가장 기억에 남는 장면을 발표회 그림으로 그려 줄래요?'
    },
    texts: [
      {
        title: '발표회 무대 · 눈송이의 열흘 발표문',
        kind: '발표문',
        paras: [
          { text: 'Good afternoon, everyone! On my first day, I was shy, but Leo was very kind to me.', lang: 'en-US' },
          { text: 'I learned to compare snowmen, ask "Whose hat is this?", and share warm snacks. My favorite part is learning about winter animals like penguins.', lang: 'en-US' },
          { text: 'I will remember our ten winter days. Thank you for being wonderful friends!', lang: 'en-US' }
        ]
      },
      {
        title: '발표회 무대 · 레오의 열흘 발표문',
        kind: '발표문',
        paras: [
          { text: 'Hello, everyone! Welcome to our winter show. I learned how to ask politely and talk about winter weather.', lang: 'en-US' },
          { text: 'My favorite memory is riding the red sled with Snow on the snowy hill.', lang: 'en-US' },
          { text: 'I hope we meet again next winter. Thank you for listening!', lang: 'en-US' }
        ]
      }
    ],
    teacher: [
      {
        kind: 'step',
        title: 'Welcome to our show! 무대 열기',
        min: 4,
        goal: '발표회 무대 문을 열고 환영 인사를 차례로 경험해요.',
        effect: '첫째는 똑똑 문 두드리기, 둘째는 무대 열림 소리, 셋째는 종소리와 발표회 환영 인사가 나와요.',
        talkC: '학생 C, 어제 새해 인사를 했어요. 오늘은 발표회 무대를 열어요. Welcome 이라고 해야지.',
        talkD: '학생 D, 문 두드리기와 열림 소리 뒤 종소리와 환영 인사가 들려요. 따라 해 보세요. Welcome.',
        expectC: '칸을 두드리며 무대 그림에 반응하거나 Welcome을 말해요.',
        expectD: '소리를 차례로 듣고 Welcome을 따라 말해요.',
        other: '상대가 무대를 여는 소리를 함께 듣고 다음 판에 역할을 바꿔요. 번갈아 2~3판 천천히 하면 약 4분이에요.',
        easy: '교사가 앞 두 단계를 누르고 마지막 환영 인사만 학생과 함께해요.',
        more: '학생이 Welcome을 말하면 교사가 다음 단계를 눌러요.',
        none: '10초 기다린 뒤 교사가 한 번 시범으로 들려줘요.',
        model: 'Happy New Year, 새해 인사를 했어요. 오늘은 우리 발표회 무대를 열어요.',
        prompt: '따라 해 보세요. Welcome.',
        pad: '발표회 무대 열기',
        art: { shape: 'stage' },
        steps: [
          { sfx: 'knock', art: { shape: 'door', state: 0 }, say: { text: 'Knock, knock!', lang: 'en-US' } },
          { sfx: 'open', art: { shape: 'stage' }, say: { text: 'Open the stage!', lang: 'en-US' } },
          { sfx: 'chime', art: { shape: 'stage' }, say: { text: 'Welcome to our show!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'step',
        title: '열흘 추억 돌아보기',
        min: 5,
        rest: true,
        goal: '열흘 동안 익힌 레오 인사, 눈사람, 썰매 추억을 차례로 다시 만나요.',
        effect: '첫째는 종소리와 레오 인사, 둘째는 눈 소리와 눈사람, 셋째는 씽 소리와 썰매 추억이 나와요.',
        talkC: '학생 C, 열흘 동안 만난 친구와 놀이를 다시 들어요. Good job 이라고 해야지.',
        talkD: '학생 D, 익숙한 세 소리가 차례로 나와요. 따라 해 보세요. Good job.',
        expectC: '익숙한 그림과 소리에 맞춰 두드리거나 Good job을 말해요.',
        expectD: '종소리, 눈 소리, 썰매 소리를 차례로 듣고 따라 말해요.',
        other: '한 학생이 넘기는 동안 다른 학생은 추억 소리를 듣고 다음 판에 바꿔요. 번갈아 2~3판 천천히 하면 약 5분이에요.',
        easy: '교사가 두 추억을 들려주고 마지막 완성만 학생과 함께해요.',
        more: '두 학생이 번갈아 추억 장면을 하나씩 열어 함께 들어요.',
        none: '10초 기다린 뒤 교사가 한 번 시범을 보이고 쉬는 마디로 가요.',
        model: '열흘 동안 함께한 추억을 하나씩 다시 들어요.',
        prompt: '따라 해 보세요. Good job.',
        pad: '추억 장면 듣기',
        art: { shape: 'leo' },
        steps: [
          { sfx: 'chime', art: { shape: 'leo' }, say: { text: 'Hello, Leo!', lang: 'en-US' } },
          { sfx: 'snow', art: { shape: 'snowman', state: 3 }, say: { text: 'Big snowman!', lang: 'en-US' } },
          { sfx: 'whoosh', art: { shape: 'sled' }, say: { text: 'Go, sled! Good job!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'choose',
        title: 'Hello와 Good job 고르기',
        min: 4,
        goal: '무대 인사 Hello와 축하 응원 Good job 중 발표하고 싶은 말을 스스로 골라요.',
        effect: '왼쪽은 열림 소리와 무대 인사, 오른쪽은 반짝 소리와 축하 응원이 나와요.',
        talkC: '학생 C, 인사 Hello와 칭찬 Good job이 있어요. 원하는 쪽을 짚거나 Good job 이라고 해야지.',
        talkD: '학생 D, Hello, Good job이 있어요. 하나를 말해 보세요.',
        expectC: '원하는 색 칸을 짚거나 Hello, Good job을 말해요.',
        expectD: '두 인사를 듣고 원하는 쪽을 말하거나 손짓으로 골라요.',
        other: '상대가 고른 발표 말을 함께 듣고 박수해요.',
        easy: '두 칸을 한 번씩 들려준 뒤 반응한 쪽을 한 번 더 들어요.',
        more: '다음 판에는 두 말을 반대로 말해 다시 골라요.',
        none: '선택 신호를 확인하지 못하면 시범으로 들려주고 선택으로 기록하지 않아요.',
        model: '무대 인사 Hello와 축하 말 Good job이 있어요. 하나를 골라요.',
        prompt: 'Hello, Good job. 하나를 말해 보세요.',
        art: { shape: 'stage' },
        options: [
          { pad: 'Hello 인사 듣기', sfx: 'open', art: { shape: 'stage' }, say: { text: 'Hello, everyone!', lang: 'en-US' } },
          { pad: 'Good job 응원 듣기', sfx: 'sparkle', art: { shape: 'star' }, say: { text: 'Good job, friend!', lang: 'en-US' } }
        ]
      },
      {
        kind: 'step',
        title: '축하 인사와 작별, 더·그만',
        min: 4,
        goal: '열흘 발표회를 축하하며 인사를 더 들을지 그만할지 스스로 결정해 표현해요.',
        effect: '더 칸을 누를 때마다 선물, 별, 손 흔들기와 축하 작별 인사가 나오고, 그만 칸을 누르면 활동을 마쳐요.',
        talkC: '학생 C, 더 축하하려면 더, 멈추려면 그만 이라고 해야지.',
        talkD: '학생 D, 축하 인사를 더 듣거나 그만할 수 있어요. 따라 해 보세요. 더. 그만.',
        expectC: '더를 누르거나 두드리고, 멈추고 싶을 때 그만을 골라요.',
        expectD: '더 또는 그만을 말하거나 평소 신호로 의사를 알려요.',
        other: '상대가 고른 축하 인사를 들으며 함께 손을 흔들어요.',
        easy: '한 번만 축하하고 바로 그만 칸을 눌러 마쳐요.',
        more: '마지막 작별 인사까지 들은 뒤 스스로 그만을 고르게 기다려요.',
        none: '뜻을 확인하지 못하면 교사가 멈춰요. 분명한 거절 신호일 때만 쉬고 싶어 함으로 기록해요.',
        model: '발표회가 멋졌어요. 더 축하하려면 더, 끝내려면 그만, 하고 말해요.',
        prompt: '더, 그만. 하나를 말해 보세요.',
        pad: '축하 인사 한 번 더',
        art: { shape: 'gift' },
        steps: [
          { sfx: 'sparkle', art: { shape: 'gift' }, say: { text: 'Thank you, everyone!', lang: 'en-US' } },
          { sfx: 'chime', art: { shape: 'star' }, say: { text: 'Great winter show!', lang: 'en-US' } },
          { sfx: 'sparkle', art: { shape: 'hand' }, say: { text: 'Bye, bye, friend!', lang: 'en-US' } }
        ],
        stop: { pad: '그만', say: '그만할게요. 오늘 영어 활동이 끝났어요.' }
      }
    ],
    A: [
      { type: 'read', text: 0 },
      {
        type: 'choice',
        text: 0,
        para: 0,
        q: '첫째 문단에서 눈송이의 첫날 마음과 레오의 태도를 바르게 짝지은 것은 무엇인가요?',
        choices: [
          '눈송이는 수줍었지만 레오가 아주 친절했어요.',
          '눈송이는 화가 났지만 레오가 모른 척했어요.',
          '눈송이는 신났지만 레오가 무척 수줍었어요.',
          '두 친구 모두 첫날에는 말을 하지 않았어요.'
        ],
        answer: '눈송이는 수줍었지만 레오가 아주 친절했어요.',
        hint: [
          '첫째 문단에서 shy와 kind가 각각 누구를 설명하는지 보세요.',
          '두 인물의 모습이 모두 글과 맞는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 1,
        q: '둘째 문단에서 눈송이가 가장 좋아한 활동은 무엇인가요?',
        choices: [
          '펭귄 같은 겨울 동물에 대해 배우기예요.',
          '간식 가게에서 붕어빵 값 계산하기예요.',
          '복도에서 잃어버린 모자 주인 찾기예요.',
          '운동장에서 큰 눈사람 키 재기예요.'
        ],
        answer: '펭귄 같은 겨울 동물에 대해 배우기예요.',
        hint: [
          '둘째 문단에서 My favorite part is 뒤에 이어지는 내용을 보세요.',
          '가장 좋아하는 활동이라고 소개한 문장의 끝부분을 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '눈송이가 "Thank you for being wonderful friends!"라고 발표를 마쳤을 때 알맞은 응원 대답은 무엇인가요?',
        say: [
          '눈송이가',
          { text: 'Thank you for being wonderful friends!', lang: 'en-US' },
          '라고 발표를 마쳤을 때 알맞은 응원 대답은 무엇인가요?'
        ],
        choices: [
          { text: 'Great job, Snow! Thank you too!', lang: 'en-US' },
          { text: 'Whose scarf is this?', lang: 'en-US' },
          { text: 'Are you from a cloud?', lang: 'en-US' },
          { text: 'No, thanks. I am full.', lang: 'en-US' }
        ],
        answer: { text: 'Great job, Snow! Thank you too!', lang: 'en-US' },
        hint: [
          '발표를 멋지게 끝낸 친구에게 박수와 칭찬을 보내는 상황이에요.',
          '칭찬과 화답이 담긴 표현을 골라 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '눈송이의 발표문이 이어진 순서로 바른 것은 무엇인가요?',
        choices: [
          '첫날 회상, 배운 표현과 좋아한 활동, 기억과 감사',
          '기억과 감사, 첫날 회상, 배운 표현과 좋아한 활동',
          '배운 표현과 좋아한 활동, 기억과 감사, 첫날 회상',
          '첫날 회상, 기억과 감사, 배운 표현과 좋아한 활동'
        ],
        answer: '첫날 회상, 배운 표현과 좋아한 활동, 기억과 감사',
        hint: [
          '세 문단의 내용을 처음부터 차례로 떠올려 보세요.',
          '열흘을 기억하겠다고 말한 문단이 몇째인지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 2,
        q: '셋째 문단의 "remember"는 문맥상 어떤 뜻으로 쓰였나요?',
        say: [
          '셋째 문단의',
          { text: 'remember', lang: 'en-US' },
          '는 문맥상 어떤 뜻으로 쓰였나요?'
        ],
        choices: [
          '기억하다',
          '잊어버리다',
          '빌려주다',
          '비교하다'
        ],
        answer: '기억하다',
        hint: [
          '열흘 동안의 멋진 겨울날을 앞으로 어떻게 간직하겠다는 뜻인지 생각해 보세요.',
          '소중한 추억을 마음속에 오래 담아 두는 뜻을 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 1,
        q: '가장 좋아하는 부분을 말할 때 "My (빈칸) part is winter animals."의 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '가장 좋아하는 부분을 말할 때',
          { text: 'My', lang: 'en-US' },
          '빈칸',
          { text: 'part is winter animals.', lang: 'en-US' },
          '의 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'favorite', lang: 'en-US' },
          { text: 'heavy', lang: 'en-US' },
          { text: 'quiet', lang: 'en-US' },
          { text: 'careful', lang: 'en-US' }
        ],
        answer: { text: 'favorite', lang: 'en-US' },
        hint: [
          '둘째 문단에서 가장 좋아하는이라는 뜻으로 쓴 낱말을 찾아보세요.',
          'My와 part 사이에 들어가는 낱말을 고르세요.'
        ]
      },
      {
        type: 'build',
        text: 0,
        para: 1,
        q: '발표회 내용을 바탕으로 「나는 많은 영어 낱말을 배웠어요.」 문장을 만들어 보세요.',
        blocks: [
          { text: 'i', lang: 'en-US' },
          { text: 'learned', lang: 'en-US' },
          { text: 'many', lang: 'en-US' },
          { text: 'english words', lang: 'en-US' }
        ],
        fullText: 'I learned many English words.',
        fullSay: { text: 'I learned many English words.', lang: 'en-US' },
        hint: [
          '누가 배웠는지 주어를 맨 앞에 놓아 보세요.',
          '배웠다는 과거형 동사 뒤에 배운 대상을 차례로 이어 보세요.'
        ]
      },
      {
        type: 'type',
        text: 0,
        para: 2,
        q: '셋째 문단에서 눈송이가 기억하겠다고 한 겨울 학교 날수를 영문 세 글자로 쳐 보세요.',
        say: '셋째 문단에서 눈송이가 기억하겠다고 한 겨울 학교 날수를 영문 세 글자로 쳐 보세요.',
        answer: 'ten',
        answerSay: { text: 'Ten', lang: 'en-US' },
        spell: '티, 이, 엔. 세 글자예요.',
        first: { text: 't', lang: 'en-US' },
        hint: [
          '셋째 문단에서 winter days 앞에 나오는 숫자 낱말을 찾아보세요.',
          '철자가 어려우면 한 글자씩 듣기를 써 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        para: 1,
        q: '둘째 문단에서 눈송이가 배운 표현 세 가지로 모두 맞는 것은 무엇인가요?',
        choices: [
          '눈사람 비교, 주인 묻기, 따뜻한 간식 나누기예요.',
          '눈사람 비교, 북소리 내기, 썰매 타기예요.',
          '주인 묻기, 겨울잠 자기, 새해 카드 쓰기예요.',
          '날씨 묻기, 도서관 걷기, 사진 찍기예요.'
        ],
        answer: '눈사람 비교, 주인 묻기, 따뜻한 간식 나누기예요.',
        hint: [
          '둘째 문단 첫 문장에서 I learned to 뒤에 나열된 세 가지를 확인해 보세요.',
          '세 가지가 모두 글과 일치하는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 0,
        q: '눈송이의 발표문 전체에서 드러나는 변화와 마음으로 가장 알맞은 것은 무엇인가요?',
        choices: [
          '첫날 수줍었지만 열흘간 배워 친구들에게 감사해요.',
          '첫날부터 자신 있었고 혼자서만 공부하길 원해요.',
          '영어가 너무 어려워 발표를 끝까지 못 마쳤어요.',
          '겨울 동물이 무서워 다른 활동만 기억해요.'
        ],
        answer: '첫날 수줍었지만 열흘간 배워 친구들에게 감사해요.',
        hint: [
          '첫째 문단의 첫날 모습과 둘째·셋째 문단의 배움과 감사를 이어 보세요.',
          '눈송이의 성장과 고마운 마음이 담긴 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 0,
        para: 1,
        q: '간식 나누는 법을 배웠다고 "I (빈칸) how to share snacks."라고 할 때 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '간식 나누는 법을 배웠다고',
          { text: 'I', lang: 'en-US' },
          '빈칸',
          { text: 'how to share snacks.', lang: 'en-US' },
          '라고 할 때 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'learned', lang: 'en-US' },
          { text: 'fell', lang: 'en-US' },
          { text: 'slept', lang: 'en-US' },
          { text: 'heard', lang: 'en-US' }
        ],
        answer: { text: 'learned', lang: 'en-US' },
        hint: [
          '둘째 문단에서 배웠다는 뜻으로 쓴 과거형 동사를 찾아보세요.',
          '발표회에서 배운 점을 말할 때 쓰는 낱말을 고르세요.'
        ]
      },
      {
        type: 'build',
        extra: true,
        text: 0,
        para: 1,
        q: '칠판에서 배운 좋아하는 것 말하기를 떠올려 「내가 가장 좋아하는 추억은 썰매 타기예요.」 문장을 만들어 보세요.',
        blocks: [
          { text: 'my favorite', lang: 'en-US' },
          { text: 'memory', lang: 'en-US' },
          { text: 'is', lang: 'en-US' },
          { text: 'sledding', lang: 'en-US' }
        ],
        fullText: 'My favorite memory is sledding.',
        fullSay: { text: 'My favorite memory is sledding.', lang: 'en-US' },
        hint: [
          '가장 좋아하는 것을 나타내는 두 낱말을 맨 앞에 놓아 보세요.',
          '추억이라는 주어 뒤에 be동사와 활동 이름을 차례로 이어 보세요.'
        ]
      }
    ],
    B: [
      { type: 'read', text: 1 },
      {
        type: 'choice',
        text: 1,
        para: 0,
        q: '첫째 문단에서 레오가 올겨울에 배웠다고 발표한 두 가지는 무엇인가요?',
        choices: [
          '정중히 묻는 법과 겨울 날씨 말하기예요.',
          '눈사람 만들기와 붕어빵 굽기예요.',
          '북 두드리기와 곰 겨울잠 설명하기예요.'
        ],
        answer: '정중히 묻는 법과 겨울 날씨 말하기예요.',
        hint: [
          '첫째 문단에서 I learned 뒤에 이어지는 두 가지를 들어 보세요.',
          '배웠다고 발표한 두 표현이 모두 들어 있는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '둘째 문단에서 레오가 가장 좋아한 추억은 무엇인가요?',
        choices: [
          '눈송이와 빨간 썰매를 탄 일이에요.',
          '도서관에서 동물 책을 읽은 일이에요.',
          '복도에서 노란 모자를 찾은 일이에요.'
        ],
        answer: '눈송이와 빨간 썰매를 탄 일이에요.',
        hint: [
          '둘째 문단에서 My favorite memory is 뒤를 들어 보세요.',
          '눈 언덕에서 누구와 무엇을 탔는지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 2,
        q: '레오가 "Thank you for listening!" 하고 발표를 마쳤을 때 관객의 알맞은 대답은 무엇인가요?',
        say: [
          '레오가',
          { text: 'Thank you for listening!', lang: 'en-US' },
          '하고 발표를 마쳤을 때 관객의 알맞은 대답은 무엇인가요?'
        ],
        choices: [
          { text: 'Great job, Leo!', lang: 'en-US' },
          { text: 'Whose sled is this?', lang: 'en-US' },
          { text: 'Be careful, Leo!', lang: 'en-US' }
        ],
        answer: { text: 'Great job, Leo!', lang: 'en-US' },
        hint: [
          '발표를 잘 끝낸 레오에게 박수와 함께 건네는 칭찬이에요.',
          '잘했다는 뜻의 영어 응원 표현을 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        q: '레오의 발표문이 이어진 순서로 알맞은 것은 무엇인가요?',
        choices: [
          '환영과 배운 점, 가장 좋았던 추억, 다음 겨울 바람과 감사',
          '다음 겨울 바람과 감사, 환영과 배운 점, 가장 좋았던 추억',
          '가장 좋았던 추억, 다음 겨울 바람과 감사, 환영과 배운 점'
        ],
        answer: '환영과 배운 점, 가장 좋았던 추억, 다음 겨울 바람과 감사',
        hint: [
          '세 문단의 내용을 처음부터 차례로 떠올려 보세요.',
          '다음 겨울에 다시 만나길 바란 문단이 몇째인지 확인해 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        para: 1,
        q: '둘째 문단의 "memory"는 문맥상 어떤 뜻인가요?',
        say: [
          '둘째 문단의',
          { text: 'memory', lang: 'en-US' },
          '는 문맥상 어떤 뜻인가요?'
        ],
        choices: [
          '추억, 기억',
          '선물, 상자',
          '날씨, 바람'
        ],
        answer: '추억, 기억',
        hint: [
          '눈송이와 빨간 썰매를 탔던 지난 즐거운 일을 가리키는 낱말이에요.',
          '마음에 남는 지난 기억을 뜻하는 보기를 고르세요.'
        ]
      },
      {
        type: 'type',
        text: 1,
        para: 2,
        q: '셋째 문단에서 레오가 다음에 다시 만나기를 바란 계절은 언제인가요? 한글 두 글자로 쳐 보세요.',
        say: '셋째 문단에서 레오가 다음에 다시 만나기를 바란 계절은 언제인가요? 한글 두 글자로 쳐 보세요.',
        answer: '겨울',
        spell: '기역, 여. 이응, 우, 리을. 겨, 울.',
        first: '겨',
        hint: [
          '셋째 문단에서 next 뒤에 나오는 계절 이름을 떠올려 보세요.',
          '두 글자 낱말이에요. 어려우면 한 글자씩 듣기나 첫 글자 힌트를 써 보세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        q: '레오가 정중히 묻기를 가장 좋아하는 추억이라고 잘못 말한 친구에게 고쳐 줄 말은 무엇인가요?',
        choices: [
          '정중히 묻기는 배운 점이고, 가장 좋아한 추억은 썰매예요.',
          '썰매 타기가 배운 점이고, 가장 좋아한 추억은 모자예요.',
          '레오는 겨울 날씨만 배웠고 썰매는 타지 않았어요.'
        ],
        answer: '정중히 묻기는 배운 점이고, 가장 좋아한 추억은 썰매예요.',
        hint: [
          '첫째 문단의 배운 점과 둘째 문단의 가장 좋아하는 추억을 나누어 들어 보세요.',
          '두 항목이 제자리에 바르게 짝지어진 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        text: 1,
        q: '레오가 가장 좋아한 추억과 마지막 바람이 모두 글과 맞는 설명은 어느 것인가요?',
        choices: [
          '썰매 탄 추억을 꼽았고, 다음 겨울에 다시 만나길 바라요.',
          '붕어빵 먹은 추억을 꼽았고, 내일 바로 떠나길 바라요.',
          '눈사람 만든 추억을 꼽았고, 겨울이 빨리 끝나길 바라요.'
        ],
        answer: '썰매 탄 추억을 꼽았고, 다음 겨울에 다시 만나길 바라요.',
        hint: [
          '둘째 문단의 추억과 셋째 문단의 I hope 내용을 합쳐 보세요.',
          '추억과 바람이 모두 글과 일치하는 보기를 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 1,
        para: 1,
        q: '가장 좋아하는 추억을 말할 때 "My (빈칸) memory is sledding."의 빈칸에 알맞은 말은 무엇인가요?',
        say: [
          '가장 좋아하는 추억을 말할 때',
          { text: 'My', lang: 'en-US' },
          '빈칸',
          { text: 'memory is sledding.', lang: 'en-US' },
          '의 빈칸에 알맞은 말은 무엇인가요?'
        ],
        choices: [
          { text: 'favorite', lang: 'en-US' },
          { text: 'heavy', lang: 'en-US' },
          { text: 'cold', lang: 'en-US' }
        ],
        answer: { text: 'favorite', lang: 'en-US' },
        hint: [
          '둘째 문단에서 가장 좋아하는이라는 뜻으로 쓴 낱말을 들어 보세요.',
          'My와 memory 사이에 들어가는 낱말을 고르세요.'
        ]
      },
      {
        type: 'choice',
        extra: true,
        text: 1,
        q: '레오의 발표문 전체의 내용으로 가장 알맞은 것은 무엇인가요?',
        choices: [
          '올겨울 배운 점과 썰매 추억을 나누며 다음 겨울을 기약해요.',
          '올겨울 잃어버린 물건들을 찾으며 친구들에게 물어봐요.',
          '겨울 동물이 잠자는 동굴 이야기를 길게 설명해요.'
        ],
        answer: '올겨울 배운 점과 썰매 추억을 나누며 다음 겨울을 기약해요.',
        hint: [
          '세 문단의 배운 점, 추억, 다음 겨울 바람을 하나로 묶어 보세요.',
          '발표문 전체의 내용을 가장 잘 담은 보기를 고르세요.'
        ]
      }
    ]
  }
};
