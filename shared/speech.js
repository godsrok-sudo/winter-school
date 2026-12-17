/* 소리로 나오는 문장 모으기. 담당: Claude(조정자).
 * 브라우저와 node(tools/speech.cjs) 양쪽에서 쓴다. 화면 엔진(shared/engine.js)이 말하는 문장은
 * 모두 여기 FIXED 목록이나 각 영역 days.js 안에 글자 그대로 있어야 한다(미리 만든 mp3 와 맞추기 위해).
 * 항목 모양: {text, lang:'ko-KR'|'en-US', role:'n'(안내)|'c'(아기 눈송이)}
 */
(function (root) {
  'use strict';

  /* 엔진이 쓰는 고정 문장 */
  var FIXED = {
    /* 2026-12-14 교사 지시: 안내 목소리는 모두 존댓말. 학생 C 친구 칭찬 모델(반말)은 녹음하지 않고 교사가 직접 말한다. */
    praise: ['잘했어요!', '아주 잘했어요!'],                  /* 교사 화면 칭찬 단추(번갈아) */
    praiseEn: ['아주 잘했어요. Good job!', { text: 'Good job!', lang: 'en-US' }],  /* 영어 시간 칭찬 */
    right: ['맞았어요!', '정말 잘했어요!'],                   /* 학생 A·B 정답 */
    think: '한 번 더 생각해 볼까요?',                         /* 첫 번째로 다를 때(실패음 대신) */
    more: '힌트를 하나 더 들려줄게요.',
    togetherThink: '잠깐 생각해 보세요.',                     /* 칠판 함께하기: 문제를 읽은 뒤 */                       /* 두 번째로 다를 때(두 단계 힌트, 근거 문단을 띄움) */
    answerIs: '정답은 이거예요.',                             /* 두 번째로 다를 때, 정답을 보여 주며 */
    copy: '정답을 듣고 그대로 쳐 봐요.',                      /* 받아쓰기 두 번째로 다를 때 */
    firstHint: '첫 글자를 넣어 줄게요.',
    allDone: '다 했어요! 선생님을 기다려요.',
    again: '한 번 더 해 볼까요?',
    drawDone: '멋진 그림이에요!',
    builtOk: '문장을 다 만들었어요!',
    nextBlock: '이 낱말이 다음이에요.',                       /* 문장 만들기 두 번째로 다를 때 */
    tryLater: '다음에 또 해 봐요.',                           /* 받아쓰기 따라 치기도 다를 때 */
    words: '오늘의 낱말이에요.',
    naming: ['나는 아직 이름이 없어.', '내 이름을 지어 줄래?', '와, 고마워! 정말 마음에 들어.'],  /* 1일차 이름 짓기(눈송이 목소리) */
    gift: ['나한테 선물을 그려 줄래?', '선물 고마워! 소중히 간직할게.']                       /* 그리기(눈송이 목소리) */
  };
  var CHAR_FIXED = ['naming', 'gift'];

  /* 한국어 문장의 수학 기호를 소리 내어 읽는 말로 바꾼다(화면 글은 기호 그대로). 미리 만든 mp3 의 열쇠도 이 말로 정한다.
   * 예: 「4 × 3 = 12개」 → 「4 곱하기 3은 12개」 */
  function spoken(text, lang) {
    var t = String(text).trim();
    if (lang && lang !== 'ko-KR') return t;
    if (!/[×÷=−+]|\d - \d/.test(t)) return t;
    return t
      .replace(/(곱하기|나누기) 기호 [×÷]를/g, '$1 기호를')
      .replace(/나누기 기호 ÷/g, '÷')
      .replace(/(\d) [−-] (?=\d)/g, '$1 빼기 ')
      .replace(/ \+ /g, ' 더하기 ')
      .replace(/× ?/g, '곱하기 ').replace(/÷ ?/g, '나누기 ')
      .replace(/(\d) = /g, function (m, d) { return d + ('013678'.indexOf(d) >= 0 ? '은 ' : '는 '); })
      .replace(/ +/g, ' ').trim();
  }
  function norm(x, role) {
    if (x == null) return null;
    if (typeof x === 'object') return x.text == null || !String(x.text).trim() ? null : { text: spoken(x.text, x.lang), lang: x.lang || 'ko-KR', role: x.role || role || 'n' };
    var t = spoken(x);
    return t ? { text: t, lang: 'ko-KR', role: role || 'n' } : null;
  }

  /* 한 영역 하루치 자료에서 소리 문장 모으기 */
  function fromDay(d) {
    var out = [];
    function add(x, role) { var n = norm(x, role); if (n) out.push(n); }
    function addAll(list, role) { (list || []).forEach(function (x) { add(x, role); }); }
    if (!d) return out;
    addAll(d.words);
    var b = d.board || {};
    addAll(b.open, 'c'); addAll(b.story, 'c'); add(b.share, 'c'); addAll(b.close, 'c'); add(b.draw, 'c');
    /* 학생 C 틀(frame)은 교사가 직접 말하므로 녹음하지 않는다(화면 글로만) */
    /* 칠판 함께하기(안내 목소리) */
    (b.together || []).forEach(function (t) { addAll(t.lines); addAll(t.paras); add(t.q); addAll(t.choices); addAll(t.steps); add(t.answer); add(t.why); });
    (d.teacher || []).forEach(function (t) {
      add(t.model); add(t.prompt);
      /* 학생 C·D 활동(5차): 단계·고르기·그만의 말. 교사용 글(goal, effect, talkC 등)은 모으지 않는다 */
      (t.steps || []).forEach(function (x) { add(x.say); });
      (t.options || []).forEach(function (x) { add(x.say); });
      if (t.stop) add(t.stop.say);
    });
    /* 학생 A·B 가 읽고 듣는 글(문단마다 한 파일) */
    (d.texts || []).forEach(function (tx) { addAll(tx && tx.paras); });
    ['A', 'B'].forEach(function (who) {
      (d[who] || []).forEach(function (it) {
        [].concat(it.say != null ? it.say : (it.q != null ? it.q : [])).forEach(function (x) { add(x); });
        add(it.fullSay);
        [].concat(it.hint || []).forEach(function (h) { add(h); });
        addAll(it.paras);   /* 문제에 딸린 짧은 지문 */
        (it.choices || []).forEach(function (c) { add(c); });
        (it.blocks || []).forEach(function (c) { add(c); });
        if (it.type === 'type') { add(it.spell); add(it.first); add(it.answerSay || it.answer); }
      });
    });
    return out;
  }
  function fixedList() {
    var out = [];
    Object.keys(FIXED).forEach(function (k) {
      var role = CHAR_FIXED.indexOf(k) >= 0 ? 'c' : 'n';
      [].concat(FIXED[k]).forEach(function (t) { var n = norm(t, role); if (n) out.push(n); });
    });
    return out;
  }
  function uniq(list) {
    var seen = {}, out = [];
    list.forEach(function (it) {
      var k = it.role + '|' + it.lang + '|' + it.text;
      if (!seen[k]) { seen[k] = true; out.push(it); }
    });
    return out;
  }
  /* days: {ko:{1:{…}}, math:{…}, en:{…}}, dayList: [1,2], subjects: ['ko','math','en'] */
  function collect(days, dayList, subjects) {
    var out = [];
    (subjects || Object.keys(days || {})).forEach(function (s) {
      (dayList || []).forEach(function (n) { out = out.concat(fromDay(days[s] && days[s][n])); });
    });
    return uniq(out);
  }

  root.WSSpeech = { FIXED: FIXED, fromDay: fromDay, fixedList: fixedList, collect: collect, uniq: uniq, norm: norm, spoken: spoken };
})(typeof self !== 'undefined' ? self : globalThis);
