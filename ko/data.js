/* 국어 날짜별 데이터. 담당: Claude.
 * 문항만 바꾸고 싶으면 이 파일만 고치면 된다. 엔진(engine.js)은 그대로 둔다.
 *
 * 하루 활동 순서: (자동) 인사·이름 부르기 → pick(낱말 듣고 고르기) → echo(흉내말·이야기 따라 말하기)
 *                 → tap(음절 톡톡) → read(낱말 읽기, 학생 A 중심)
 * 활동 종류
 *   pick : items [{word:'눈', em:'❄️'}] 낱말을 들려주고 칸에서 고른다. 학생 A는 4칸, B·C·D는 2칸.
 *   echo : lines [{say:'눈이 와요.', echo:'펑펑!'}] 문장을 듣고 흉내말·짧은 말을 따라 한다.
 *          sfx 를 주면 문장 앞에 부드러운 소리를 낸다('bell' 종, 'step' 발자국, 'wind' 바람, 'knock' 두드림).
 *   tap  : words ['눈사람'] 낱말을 음절 수만큼 톡톡 두드린다(학생 C 두드리기를 반응으로).
 *   read : words ['나무'] 받침 없는 낱말을 크게 보여 주고 읽는다. 학생 B·C·D는 듣고 따라 말하기로 바뀐다.
 */
window.KO_DAYS = {
  1: {
    theme: '만나서 반가워', focus: '인사·이름·내 몸',
    acts: [
      { type: 'pick', title: '내 몸 낱말 듣고 고르기', min: 8,
        items: [{ word: '손', em: '✋' }, { word: '눈', em: '👀' }, { word: '코', em: '👃' }, { word: '입', em: '👄' }] },
      { type: 'echo', title: '인사말 따라 하기', min: 7,
        lines: [
          { say: '친구를 만나면', echo: '안녕!' },
          { say: '선생님을 만나면', echo: '안녕하세요!' },
          { say: '손을 흔들어요.', echo: '흔들흔들!' },
          { say: '헤어질 때는', echo: '잘 가!' }
        ] },
      { type: 'tap', title: '내 몸 낱말 톡톡', min: 7, words: ['손', '머리', '어깨', '무릎'] },
      { type: 'read', title: '낱말 읽기', min: 6, words: ['나', '우리', '코', '머리'] }
    ]
  },
  2: {
    theme: '눈이 와요', focus: '날씨·하양·하나둘',
    acts: [
      { type: 'pick', title: '날씨 낱말 듣고 고르기', min: 8,
        items: [{ word: '눈', em: '❄️' }, { word: '비', em: '🌧️' }, { word: '해', em: '☀️' }, { word: '바람', em: '🌬️' }] },
      { type: 'echo', title: '눈 흉내말 따라 하기', min: 7,
        lines: [
          { say: '하얀 눈이 와요.', echo: '펑펑!' },
          { say: '눈이 쌓였어요.', echo: '소복소복!' },
          { say: '눈을 밟아요.', echo: '뽀드득!', sfx: 'step' },
          { say: '바람이 불어요.', echo: '쌩쌩!', sfx: 'wind' }
        ] },
      { type: 'tap', title: '눈 낱말 톡톡', min: 7, words: ['눈', '하양', '겨울', '눈송이'] },
      { type: 'read', title: '낱말 읽기', min: 6, words: ['비', '해', '하나', '나무'] }
    ]
  },
  3: {
    theme: '눈사람 만들기', focus: '크다·작다·동그라미',
    acts: [
      { type: 'pick', title: '눈사람 꾸미기 낱말 고르기', min: 8,
        items: [{ word: '모자', em: '🎩' }, { word: '당근', em: '🥕' }, { word: '단추', em: '⚪' }, { word: '목도리', em: '🧣' }] },
      { type: 'echo', title: '눈사람 이야기 따라 하기', min: 7,
        lines: [
          { say: '눈을 굴려요.', echo: '데굴데굴!' },
          { say: '크게 크게 굴려요.', echo: '크다!' },
          { say: '작게 작게 굴려요.', echo: '작다!' },
          { say: '눈사람이 웃어요.', echo: '하하!' }
        ] },
      { type: 'tap', title: '눈사람 낱말 톡톡', min: 7, words: ['눈사람', '모자', '당근', '단추'] },
      { type: 'read', title: '낱말 읽기', min: 6, words: ['모자', '코', '머리', '바구니'] }
    ]
  },
  4: {
    theme: '따뜻하게 입어요', focus: '옷·장갑·모자',
    acts: [
      { type: 'pick', title: '겨울옷 낱말 고르기', min: 8,
        items: [{ word: '모자', em: '🧢' }, { word: '장갑', em: '🧤' }, { word: '목도리', em: '🧣' }, { word: '양말', em: '🧦' }] },
      { type: 'echo', title: '옷 입기 노래 따라 하기', min: 7,
        lines: [
          { say: '모자를 써요.', echo: '쏙!' },
          { say: '장갑을 껴요.', echo: '쏙쏙!' },
          { say: '목도리를 둘러요.', echo: '빙글빙글!' },
          { say: '이제 따뜻해요.', echo: '따뜻해!' }
        ] },
      { type: 'tap', title: '옷 낱말 톡톡', min: 7, words: ['모자', '장갑', '양말', '목도리'] },
      { type: 'read', title: '낱말 읽기', min: 6, words: ['바지', '치마', '모자', '스웨터'] }
    ]
  },
  5: {
    theme: '겨울 간식', focus: '귤·붕어빵·군고구마',
    acts: [
      { type: 'pick', title: '겨울 간식 낱말 고르기', min: 8,
        items: [{ word: '귤', em: '🍊' }, { word: '붕어빵', em: '🐟' }, { word: '고구마', em: '🍠' }, { word: '우유', em: '🥛' }] },
      { type: 'echo', title: '맛 흉내말 따라 하기', min: 7,
        lines: [
          { say: '귤은 새콤해요.', echo: '새콤!' },
          { say: '고구마는 뜨거워요.', echo: '호호!' },
          { say: '붕어빵은 달콤해요.', echo: '냠냠!' },
          { say: '다 먹었어요.', echo: '맛있다!' }
        ] },
      { type: 'tap', title: '간식 낱말 톡톡', min: 7, words: ['귤', '우유', '고구마', '붕어빵'] },
      { type: 'read', title: '낱말 읽기', min: 6, words: ['고구마', '우유', '바나나', '포도'] }
    ]
  },
  6: {
    theme: '겨울 소리', focus: '바람·발자국·종',
    acts: [
      { type: 'pick', title: '무슨 소리? 듣고 고르기', min: 8, sound: true,
        items: [{ word: '종', em: '🔔', sfx: 'bell' }, { word: '바람', em: '🌬️', sfx: 'wind' }, { word: '발자국', em: '👣', sfx: 'step' }, { word: '문', em: '🚪', sfx: 'knock' }] },
      { type: 'echo', title: '소리 흉내말 따라 하기', min: 7,
        lines: [
          { say: '종이 울려요.', echo: '딸랑딸랑!', sfx: 'bell' },
          { say: '바람이 불어요.', echo: '휘잉!', sfx: 'wind' },
          { say: '눈을 밟아요.', echo: '뽀드득!', sfx: 'step' },
          { say: '문을 두드려요.', echo: '똑똑!', sfx: 'knock' }
        ] },
      { type: 'tap', title: '흉내말 톡톡', min: 7, words: ['똑똑', '휘잉', '뽀드득', '딸랑딸랑'] },
      { type: 'read', title: '낱말 읽기', min: 6, words: ['소리', '도레미', '비', '파도'] }
    ]
  },
  7: {
    theme: '겨울 동물', focus: '곰·펭귄·겨울잠',
    acts: [
      { type: 'pick', title: '겨울 동물 낱말 고르기', min: 8,
        items: [{ word: '곰', em: '🐻' }, { word: '펭귄', em: '🐧' }, { word: '토끼', em: '🐰' }, { word: '다람쥐', em: '🐿️' }] },
      { type: 'echo', title: '동물 흉내말 따라 하기', min: 7,
        lines: [
          { say: '곰은 겨울잠을 자요.', echo: '쿨쿨!' },
          { say: '펭귄이 걸어요.', echo: '뒤뚱뒤뚱!' },
          { say: '토끼가 뛰어요.', echo: '깡충깡충!' },
          { say: '다람쥐가 먹어요.', echo: '오물오물!' }
        ] },
      { type: 'tap', title: '동물 낱말 톡톡', min: 7, words: ['곰', '토끼', '펭귄', '다람쥐'] },
      { type: 'read', title: '낱말 읽기', min: 6, words: ['토끼', '오리', '하마', '사자'] }
    ]
  },
  8: {
    theme: '겨울 놀이', focus: '썰매·눈싸움',
    acts: [
      { type: 'pick', title: '겨울 놀이 낱말 고르기', min: 8,
        items: [{ word: '썰매', em: '🛷' }, { word: '눈사람', em: '⛄' }, { word: '스케이트', em: '⛸️' }, { word: '눈싸움', em: '❄️' }] },
      { type: 'echo', title: '놀이 흉내말 따라 하기', min: 7,
        lines: [
          { say: '썰매를 타요.', echo: '씽씽!' },
          { say: '눈을 살살 던져요.', echo: '휙!' },
          { say: '얼음이 미끄러워요.', echo: '쭈르륵!' },
          { say: '정말 재미있어요.', echo: '신난다!' }
        ] },
      { type: 'tap', title: '놀이 낱말 톡톡', min: 7, words: ['썰매', '씽씽', '눈싸움', '스케이트'] },
      { type: 'read', title: '낱말 읽기', min: 6, words: ['스키', '기차', '버스', '구두'] }
    ]
  },
  9: {
    theme: '새해 인사', focus: '떡국·나이·인사말',
    acts: [
      { type: 'pick', title: '새해 낱말 고르기', min: 8,
        items: [{ word: '떡국', em: '🍲' }, { word: '세배', em: '🙇' }, { word: '해돋이', em: '🌅' }, { word: '복주머니', em: '👛' }] },
      { type: 'echo', title: '새해 인사 따라 하기', min: 7,
        lines: [
          { say: '새해가 밝았어요.', echo: '새해 복 많이 받으세요!' },
          { say: '떡국을 먹어요.', echo: '후루룩!' },
          { say: '한 살 더 먹었어요.', echo: '한 살!' },
          { say: '세뱃돈을 받으면', echo: '고맙습니다!' }
        ] },
      { type: 'tap', title: '새해 낱말 톡톡', min: 7, words: ['새해', '떡국', '세배', '복주머니'] },
      { type: 'read', title: '낱말 읽기', min: 6, words: ['세배', '나이', '어머니', '아버지'] }
    ]
  },
  10: {
    theme: '우리 발표회', focus: '10일 돌아보기',
    acts: [
      { type: 'pick', title: '10일 낱말 다시 고르기', min: 8,
        items: [{ word: '눈사람', em: '⛄' }, { word: '장갑', em: '🧤' }, { word: '귤', em: '🍊' }, { word: '펭귄', em: '🐧' }] },
      { type: 'echo', title: '발표 문장 따라 하기', min: 8,
        lines: [
          { say: '나는 눈사람을 만들었어요.', echo: '눈사람!' },
          { say: '나는 장갑을 껴요.', echo: '장갑!' },
          { say: '나는 귤을 먹었어요.', echo: '귤!' },
          { say: '우리 모두 잘했어요.', echo: '짝짝짝!' }
        ] },
      { type: 'tap', title: '좋아하는 낱말 톡톡', min: 7, words: ['눈', '펭귄', '새해', '눈사람'] },
      { type: 'read', title: '낱말 읽기 발표', min: 6, words: ['모자', '고구마', '토끼', '세배'] }
    ]
  }
};
