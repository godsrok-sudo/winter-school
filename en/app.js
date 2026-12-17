/* 겨울 계절학교 영어 영역 활동 엔진. 담당: Antigravity.
 * shared/core.js(window.WS) 와 en/data.js(window.EN_DAYS) 를 사용한다.
 * 학생 A/B/C/D 모드에 맞춰 같은 날의 4개 활동을 자동으로 변형 실행한다.
 */
(function () {
  'use strict';

  var STUDENT_GUIDES = {
    A: '학생 A(저시력·확대 카드): 48px 이상 큰 글자와 첫소리 알파벳을 함께 보여 줍니다. 한 번 누르면 바로 선택됩니다.',
    B: '학생 B(전맹·소리 완결): 활동 1·2·4는 화면 전체를 하나의 칸으로 두고 따라 말한 뒤 아무 곳이나 눌러 진행합니다(다시 듣기는 교사 줄). 활동 3은 큰 칸을 한 번 누르면 읽어 주고, 같은 칸을 한 번 더 누르면 고릅니다.',
    C: '학생 C(색 구분·두드리기): 두드리기 반응을 활동에 끌어들입니다. 큰 색 칸을 박자에 맞춰 두드리면 챈트가 한 마디씩 이어집니다.',
    D: '학생 D(전맹·예측 루틴): 매 활동 똑같은 시작·끝 신호음과 같은 문장 틀을 반복합니다. 화면 전체를 눌러 반응하고, 반향어 따라 말하기를 칭찬합니다.'
  };

  var RATE_STEPS = [
    { v: 0.85, label: '말 빠르기: 보통' },
    { v: 0.7,  label: '말 빠르기: 천천히' },
    { v: 1.0,  label: '말 빠르기: 조금 빠르게' }
  ];

  var VOL_STEPS = [
    { v: 0.8, label: '소리: 보통' },
    { v: 1.0, label: '소리: 크게' },
    { v: 0.5, label: '소리: 작게' }
  ];

  /* 음성 순차 재생(새 음성이 시작되면 이전 시퀀스 즉시 중단) */
  var speechToken = 0;
  function cancelSpeech() {
    speechToken++;
    if (window.WS) WS.stopSpeaking();
  }

  function fillName(text) {
    var name = window.WS ? WS.Names.call() : '친구';
    return String(text || '').replace(/\{name\}/g, name);
  }

  function speakSeq(parts) {
    var myToken = ++speechToken;
    if (!window.WS || !parts || !parts.length) return Promise.resolve();
    WS.stopSpeaking();
    return parts.reduce(function (p, item) {
      return p.then(function () {
        if (myToken !== speechToken) return;
        if (item.wait) return WS.wait(item.wait);
        var text = fillName(typeof item === 'string' ? item : item.text);
        if (!text) return;
        var lang = (typeof item === 'object' && item.lang) ? item.lang : 'ko-KR';
        var rate = (typeof item === 'object' && item.rate) ? item.rate : (lang === 'en-US' ? 0.9 : 1);
        return WS.speak(text, { lang: lang, rate: rate, interrupt: false });
      });
    }, Promise.resolve());
  }

  function getDayData(dayNum) {
    var list = window.EN_DAYS || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].day === dayNum) return list[i];
    }
    return list[0];
  }

  function getActivityIndexFromUrl() {
    var raw = parseInt(new URLSearchParams(location.search).get('act'), 10);
    return (raw >= 0 && raw < 4) ? raw : 0;
  }

  function pickContrastColor(excludeKey) {
    var keys = ['yellow', 'blue', 'red', 'white', 'green', 'orange'];
    for (var i = 0; i < keys.length; i++) {
      if (keys[i] !== excludeKey) return window.EN_COLORS[keys[i]];
    }
    return window.EN_COLORS.blue;
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function renderHighlightedWord(display) {
    var span = el('span');
    var first = el('span', 'en-first-letter', display.charAt(0));
    var rest = document.createTextNode(display.slice(1));
    span.appendChild(first);
    span.appendChild(rest);
    return span;
  }

  /* ==================== 메인 엔진 ==================== */
  function initDayPage() {
    var dayNum = WS.dayFromUrl();
    var dayData = getDayData(dayNum);
    var activities = window.EN_ACTIVITY_META || [];
    var stage = document.getElementById('en-stage');
    var tipPanel = document.getElementById('en-tip-panel');
    var liveRegion = document.getElementById('en-live');

    document.title = dayData.day + '일차 영어: ' + dayData.theme;

    var state = {
      dayData: dayData,
      actIndex: getActivityIndexFromUrl(),
      stepIndex: 0,
      beatCount: 0,
      pickedId: null,
      locked: false,
      ready: false,
      guidingWrong: false,
      promptGen: 0,
      lastTapTime: 0,
      quizItems: [],
      quizChoices: [],
      started: false,
      completedActivity: false
    };

    function student() {
      return WS.Settings.get().student || 'A';
    }

    function announceLive(msg) {
      if (liveRegion) liveRegion.textContent = msg;
    }

    function updateTipPanel() {
      var st = student();
      tipPanel.innerHTML = '';
      var p1 = el('p');
      p1.innerHTML = '<strong>' + dayData.day + '일차 교사 안내:</strong> ';
      p1.appendChild(document.createTextNode(dayData.teacherTip));
      var p2 = el('p');
      p2.innerHTML = '<strong>현재 모드(학생 ' + st + '):</strong> ';
      p2.appendChild(document.createTextNode(STUDENT_GUIDES[st] || ''));
      tipPanel.appendChild(p1);
      tipPanel.appendChild(p2);
    }

    /* ---------- 교사 줄 구성 (shared/core.js teacherBar 활용) ---------- */
    var bar = WS.teacherBar({
      home: 'index.html',
      onRepeat: function () {
        if (!state.started) return;
        speakCurrentPrompt();
      },
      onNext: function () {
        if (!state.started) return;
        advanceStep(true);
      },
      onStudentChange: function (newStudent) {
        updateTipPanel();
        if (!state.started) return;
        state.pickedId = null;
        state.beatCount = 0;
        state.locked = false;
        state.ready = false;
        state.guidingWrong = false;
        if (activities[state.actIndex].id === 'quiz' && !state.completedActivity) {
          buildQuizItems();
          if (state.stepIndex >= state.quizItems.length) state.stepIndex = 0;
          prepareQuizChoices();
        }
        renderCurrent();
        if (state.completedActivity) {
          speakSeq([{ text: '학생 ' + newStudent + ' 모드로 바꿨어요.', lang: 'ko-KR' }]);
        } else {
          speakPrompt([
            { text: '학생 ' + newStudent + ' 모드로 바꿨어요.', lang: 'ko-KR' },
            { wait: 250 }
          ].concat(buildPromptParts()));
        }
      }
    });

    /* 활동 바로 가기 선택 */
    var actSelect = el('select');
    actSelect.setAttribute('aria-label', '영어 활동 선택');
    activities.forEach(function (act, idx) {
      var opt = el('option', null, '활동 ' + act.num + ': ' + act.title);
      opt.value = String(idx);
      actSelect.appendChild(opt);
    });
    actSelect.value = String(state.actIndex);
    actSelect.addEventListener('change', function () {
      WS.unlock();
      startActivity(parseInt(actSelect.value, 10));
    });
    bar.appendChild(actSelect);

    /* 말 빠르기 조절 버튼 */
    var rateBtn = el('button');
    rateBtn.type = 'button';
    function syncRateBtn() {
      var cur = WS.Settings.get().rate;
      var found = RATE_STEPS[0];
      for (var i = 0; i < RATE_STEPS.length; i++) {
        if (Math.abs(RATE_STEPS[i].v - cur) < 0.05) { found = RATE_STEPS[i]; break; }
      }
      rateBtn.textContent = found.label;
    }
    syncRateBtn();
    rateBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      WS.unlock();
      var cur = WS.Settings.get().rate;
      var nextIdx = 0;
      for (var i = 0; i < RATE_STEPS.length; i++) {
        if (Math.abs(RATE_STEPS[i].v - cur) < 0.05) { nextIdx = (i + 1) % RATE_STEPS.length; break; }
      }
      WS.Settings.set({ rate: RATE_STEPS[nextIdx].v });
      syncRateBtn();
      speakSeq([{ text: RATE_STEPS[nextIdx].label, lang: 'ko-KR' }]);
    });
    bar.appendChild(rateBtn);

    /* 소리 크기 조절 버튼 */
    var volBtn = el('button');
    volBtn.type = 'button';
    function syncVolBtn() {
      var cur = WS.Settings.get().volume;
      var found = VOL_STEPS[0];
      for (var i = 0; i < VOL_STEPS.length; i++) {
        if (Math.abs(VOL_STEPS[i].v - cur) < 0.05) { found = VOL_STEPS[i]; break; }
      }
      volBtn.textContent = found.label;
    }
    syncVolBtn();
    volBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      WS.unlock();
      var cur = WS.Settings.get().volume;
      var nextIdx = 0;
      for (var i = 0; i < VOL_STEPS.length; i++) {
        if (Math.abs(VOL_STEPS[i].v - cur) < 0.05) { nextIdx = (i + 1) % VOL_STEPS.length; break; }
      }
      WS.Settings.set({ volume: VOL_STEPS[nextIdx].v });
      syncVolBtn();
      WS.Sound.tap();
      speakSeq([{ text: VOL_STEPS[nextIdx].label, lang: 'ko-KR' }]);
    });
    bar.appendChild(volBtn);

    /* 교사 안내 토글 버튼 */
    var tipBtn = el('button', null, '교사 안내');
    tipBtn.type = 'button';
    tipBtn.setAttribute('aria-expanded', 'false');
    tipBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var opening = tipPanel.hidden;
      tipPanel.hidden = !opening;
      tipBtn.setAttribute('aria-expanded', opening ? 'true' : 'false');
      if (opening) updateTipPanel();
    });
    bar.appendChild(tipBtn);

    var badge = el('span', 'en-badge', dayData.day + '일차 · ' + dayData.theme);
    bar.appendChild(badge);

    updateTipPanel();

    /* ---------- 퀴즈 문항 생성 (학생별 변형 포함) ---------- */
    function buildQuizItems() {
      var st = student();
      var items = dayData.words.map(function (w) {
        return { kind: 'word', word: w };
      });
      if (st === 'A' && dayData.phonicsA && dayData.phonicsA.length) {
        dayData.phonicsA.forEach(function (ph) {
          items.push({ kind: 'phonics', phonics: ph });
        });
      }
      state.quizItems = items;
    }

    function prepareQuizChoices() {
      var item = state.quizItems[state.stepIndex];
      if (!item) { state.quizChoices = []; return; }
      var st = student();
      if (item.kind === 'phonics') {
        state.quizChoices = WS.shuffle(item.phonics.choices).map(function (ch) {
          return { id: ch, en: ch, display: ch, ko: '알파벳 ' + ch, color: null, isAnswer: ch === item.phonics.answer };
        });
        return;
      }
      var target = item.word;
      var others = dayData.words.filter(function (w) { return w.id !== target.id; });
      var wantCount = (st === 'C' || st === 'D') ? 2 : Math.min(3, dayData.words.length);
      var pickedOthers;
      if (st === 'C') {
        var diffColor = WS.shuffle(others.filter(function (w) { return w.color !== target.color; }));
        var sameColor = WS.shuffle(others.filter(function (w) { return w.color === target.color; }));
        pickedOthers = diffColor.concat(sameColor).slice(0, wantCount - 1);
      } else {
        pickedOthers = WS.shuffle(others).slice(0, wantCount - 1);
      }
      var raw = [target].concat(pickedOthers);

      /* 학생 C: 두 칸 색이 반드시 서로 다르게 보장 */
      var targetCol = window.EN_COLORS[target.color] || window.EN_COLORS.yellow;
      var list = WS.shuffle(raw).map(function (w) {
        var col = window.EN_COLORS[w.color] || window.EN_COLORS.blue;
        if (st === 'C' && w.id !== target.id && col.key === targetCol.key) {
          col = pickContrastColor(targetCol.key);
        }
        return {
          id: w.id,
          en: w.en,
          display: w.display,
          ko: w.ko,
          color: col,
          isAnswer: w.id === target.id
        };
      });
      state.quizChoices = list;
    }

    /* 안내 음성이 끝난 뒤에만 학생 터치(박자·넘어가기)를 받도록 게이트 관리 */
    function speakPrompt(parts) {
      state.ready = false;
      state.guidingWrong = false;
      var myGen = ++state.promptGen;
      return speakSeq(parts).then(function () {
        if (myGen === state.promptGen && !state.locked && !state.completedActivity) {
          state.ready = true;
        }
      });
    }

    /* ---------- 활동 시작 ---------- */
    function startActivity(idx) {
      cancelSpeech();
      state.actIndex = idx;
      state.stepIndex = 0;
      state.beatCount = 0;
      state.pickedId = null;
      state.locked = false;
      state.ready = false;
      state.guidingWrong = false;
      state.completedActivity = false;
      actSelect.value = String(idx);

      var act = activities[state.actIndex];
      if (act.id === 'quiz') {
        buildQuizItems();
        prepareQuizChoices();
      }

      WS.Sound.start();
      renderCurrent();

      var st = student();
      var intro;
      if (idx === 0) {
        intro = (st === 'D')
          ? [{ wait: 550 }, { text: '안녕, {name}! 영어 시간 시작해요.', lang: 'ko-KR' }, { wait: 300 }]
          : [{ wait: 550 }, { text: dayData.day + '일차 영어, ' + dayData.theme + '. 안녕, {name}! 활동 1, ' + act.title + ' 시작해요.', lang: 'ko-KR' }, { wait: 300 }];
      } else {
        intro = [{ wait: 550 }, { text: '활동 ' + act.num + ', ' + act.title + ' 시작해요.', lang: 'ko-KR' }, { wait: 300 }];
      }

      speakPrompt(intro.concat(buildPromptParts()));
    }

    function totalSteps() {
      var act = activities[state.actIndex];
      if (act.id === 'chant' || act.id === 'rhythm') return dayData.words.length;
      if (act.id === 'quiz') return state.quizItems.length;
      if (act.id === 'dialog') return dayData.dialogs.length;
      return 1;
    }

    function advanceStep(fromTeacher) {
      cancelSpeech();
      state.beatCount = 0;
      state.pickedId = null;
      state.locked = false;
      state.ready = false;
      state.guidingWrong = false;
      state.promptGen++;

      if (state.completedActivity) {
        if (state.actIndex + 1 < activities.length) {
          startActivity(state.actIndex + 1);
        } else {
          location.href = 'index.html';
        }
        return;
      }

      if (state.stepIndex + 1 < totalSteps()) {
        state.stepIndex++;
        if (activities[state.actIndex].id === 'quiz') {
          prepareQuizChoices();
        }
        renderCurrent();
        speakCurrentPrompt();
      } else {
        finishCurrentActivity(fromTeacher);
      }
    }

    function finishCurrentActivity() {
      cancelSpeech();
      state.completedActivity = true;
      state.locked = false;
      state.ready = false;
      state.guidingWrong = false;
      state.promptGen++;
      var act = activities[state.actIndex];
      WS.Sound.end();
      renderDoneScreen(act);
      var isLast = state.actIndex === activities.length - 1;
      var parts = isLast
        ? [
            { wait: 550 },
            { text: '오늘 영어 시간 끝! {name}, 정말 잘했어요!', lang: 'ko-KR' },
            { text: 'Good job! Bye, bye!', lang: 'en-US', rate: 0.88 }
          ]
        : [
            { wait: 550 },
            { text: '활동 ' + act.num + ', ' + act.title + ' 끝! 정말 잘했어요, {name}!', lang: 'ko-KR' },
            { text: 'Good job!', lang: 'en-US', rate: 0.88 }
          ];
      speakSeq(parts);
    }

    /* ---------- 현재 단계 안내 음성 조립 ---------- */
    function buildPromptParts() {
      var act = activities[state.actIndex];
      var st = student();

      if (act.id === 'chant') {
        var w = dayData.words[state.stepIndex];
        if (st === 'D') {
          return [
            { text: '오늘의 낱말.', lang: 'ko-KR' },
            { text: w.routinePromptKo, lang: 'ko-KR' },
            { text: w.en, lang: 'en-US', rate: 0.85 },
            { text: '따라 해 볼까?', lang: 'ko-KR' },
            { text: w.en, lang: 'en-US', rate: 0.85 }
          ];
        }
        if (st === 'C') {
          var colC = window.EN_COLORS[w.color] || window.EN_COLORS.yellow;
          return [
            { text: w.introKo, lang: 'ko-KR' },
            { text: w.en, lang: 'en-US', rate: 0.88 },
            { text: colC.ko + ' 칸을 세 번 두드려 볼까요? 따라 해 봐요.', lang: 'ko-KR' },
            { text: w.en, lang: 'en-US', rate: 0.88 }
          ];
        }
        return [
          { text: w.introKo, lang: 'ko-KR' },
          { text: w.en, lang: 'en-US', rate: 0.88 },
          { text: '따라 해 볼까?', lang: 'ko-KR' },
          { text: w.chantPhrase, lang: 'en-US', rate: 0.88 }
        ];
      }

      if (act.id === 'rhythm') {
        var rw = dayData.words[state.stepIndex];
        var rcol = window.EN_COLORS[rw.color] || window.EN_COLORS.yellow;
        if (st === 'D') {
          return [
            { text: rw.routinePromptKo, lang: 'ko-KR' },
            { text: rw.en, lang: 'en-US', rate: 0.85 },
            { text: '세 번 눌러 볼까요? 하나, 둘, 셋.', lang: 'ko-KR' },
            { text: rw.en, lang: 'en-US', rate: 0.85 }
          ];
        }
        if (st === 'B') {
          return [
            { text: rw.introKo, lang: 'ko-KR' },
            { text: rw.en, lang: 'en-US', rate: 0.88 },
            { text: rw.soundCueKo, lang: 'ko-KR' },
            { text: rw.en, lang: 'en-US', rate: 0.88 }
          ];
        }
        if (st === 'C') {
          return [
            { text: rcol.ko + '색은 영어로,', lang: 'ko-KR' },
            { text: rcol.en, lang: 'en-US', rate: 0.88 },
            { text: rw.colorCueKo, lang: 'ko-KR' },
            { text: rw.en, lang: 'en-US', rate: 0.88 }
          ];
        }
        return [
          { text: rcol.ko + '색,', lang: 'ko-KR' },
          { text: rcol.en, lang: 'en-US', rate: 0.88 },
          { text: rw.colorCueKo, lang: 'ko-KR' },
          { text: rw.chantPhrase, lang: 'en-US', rate: 0.88 }
        ];
      }

      if (act.id === 'quiz') {
        var q = state.quizItems[state.stepIndex];
        if (q.kind === 'phonics') {
          return [
            { text: '첫소리 알파벳 찾기.', lang: 'ko-KR' },
            { text: q.phonics.word, lang: 'en-US', rate: 0.85 },
            { text: '는 어떤 알파벳으로 시작할까요? 들어 봐요.', lang: 'ko-KR' },
            { text: q.phonics.word, lang: 'en-US', rate: 0.85 }
          ];
        }
        var qw = q.word;
        if (st === 'D') {
          return [
            { text: '찾아 볼까요?', lang: 'ko-KR' },
            { text: qw.routinePromptKo, lang: 'ko-KR' },
            { text: qw.en, lang: 'en-US', rate: 0.85 },
            { text: '한 번 눌러서 듣고, 한 번 더 눌러서 골라요.', lang: 'ko-KR' },
            { text: qw.en, lang: 'en-US', rate: 0.85 }
          ];
        }
        if (st === 'C') {
          var qcol = window.EN_COLORS[qw.color] || window.EN_COLORS.yellow;
          return [
            { text: qcol.ko + ' 칸을 찾아 볼까요?', lang: 'ko-KR' },
            { text: qw.routinePromptKo, lang: 'ko-KR' },
            { text: qw.en, lang: 'en-US', rate: 0.88 },
            { text: '눌러 봐요!', lang: 'ko-KR' },
            { text: qw.en, lang: 'en-US', rate: 0.88 }
          ];
        }
        if (st === 'B') {
          return [
            { text: qw.quizPromptKo, lang: 'ko-KR' },
            { text: qw.en, lang: 'en-US', rate: 0.88 },
            { text: '한 번 눌러서 듣고, 맞으면 한 번 더 눌러요.', lang: 'ko-KR' }
          ];
        }
        return [
          { text: qw.quizPromptKo, lang: 'ko-KR' },
          { text: qw.en, lang: 'en-US', rate: 0.88 }
        ];
      }

      if (act.id === 'dialog') {
        var d = dayData.dialogs[state.stepIndex];
        return d.promptParts;
      }

      return [];
    }

    function speakCurrentPrompt() {
      return speakPrompt(buildPromptParts());
    }

    /* ---------- 화면 그리기 분기 ---------- */
    function renderCurrent() {
      stage.innerHTML = '';
      stage.className = 'en-stage';
      var act = activities[state.actIndex];
      if (state.completedActivity) {
        renderDoneScreen(act);
        return;
      }
      if (act.id === 'chant') renderChant();
      else if (act.id === 'rhythm') renderRhythm();
      else if (act.id === 'quiz') renderQuiz();
      else if (act.id === 'dialog') renderDialog();
    }

    function appendHeader(titleText) {
      var head = el('div', 'en-header');
      head.appendChild(el('h1', 'en-title', titleText));
      head.appendChild(el('div', 'en-progress', (state.stepIndex + 1) + ' / ' + totalSteps()));
      stage.appendChild(head);
    }

    /* ========== 활동 1: 인사 챈트와 따라 말하기 ========== */
    function renderChant() {
      var w = dayData.words[state.stepIndex];
      var st = student();
      var col = window.EN_COLORS[w.color] || window.EN_COLORS.yellow;

      /* 학생 B · D (전맹): 화면 전체를 하나의 큰 반응 칸으로 단순화 (다시 듣기는 교사 줄) */
      if (WS.isAudioOnly(st)) {
        stage.classList.add('en-fullscreen-pad');
        var padAudio = el('button', 'en-big-pad');
        padAudio.type = 'button';
        padAudio.style.background = '#13294a';
        padAudio.style.color = '#ffffff';
        padAudio.setAttribute('aria-label', w.ko + ', 영어로 ' + w.en + '. 안내가 끝난 뒤 따라 말하고 누르면 다음으로 갑니다.');
        padAudio.appendChild(el('div', 'en-word-main', w.display));
        padAudio.appendChild(el('div', 'en-word-ko', w.ko));
        padAudio.appendChild(el('div', 'en-word-phrase', '따라 말하고 아무 곳이나 눌러요'));
        padAudio.addEventListener('click', function () {
          if (state.locked) return;
          if (!state.ready) {
            WS.Sound.tap();
            return;
          }
          state.locked = true;
          WS.Sound.good();
          speakSeq([
            { text: w.en, lang: 'en-US', rate: st === 'D' ? 0.85 : 0.88 },
            { text: st === 'D' ? '잘했어요, {name}!' : '잘 따라 했어요, {name}!', lang: 'ko-KR' },
            { wait: 500 }
          ]).then(function () { advanceStep(false); });
        });
        stage.appendChild(padAudio);
        announceLive('활동 1. ' + w.ko + ', 영어로 ' + w.en);
        return;
      }

      if (st === 'C') {
        appendHeader('활동 1: ' + col.ko + ' 칸 두드리며 따라 하기');
        var padC = el('button', 'en-big-pad');
        padC.type = 'button';
        padC.style.background = col.bg;
        padC.style.color = col.fg;
        padC.style.borderColor = col.border;
        padC.setAttribute('aria-label', col.ko + ' 칸. 안내가 끝난 뒤 세 번 두드리며 ' + w.en + ' 따라 하기. 현재 ' + state.beatCount + '번 두드림.');
        padC.appendChild(el('div', 'en-word-main', w.display));
        var koChantC = el('div', 'en-word-ko', w.ko);
        koChantC.style.color = col.fg;
        padC.appendChild(koChantC);

        var beatsWrap = el('div', 'en-beats');
        for (var i = 0; i < 3; i++) {
          var dot = el('span', 'en-beat-dot' + (i < state.beatCount ? ' filled' : ''), String(i + 1));
          beatsWrap.appendChild(dot);
        }
        padC.appendChild(beatsWrap);

        padC.addEventListener('click', function () {
          var now = Date.now();
          if (state.locked || now - state.lastTapTime < 260) return;
          state.lastTapTime = now;
          /* 안내 모델이 끝날 때까지는 작은 톡 소리만 내고 박자로 세지 않는다 */
          if (!state.ready) {
            WS.Sound.tap();
            return;
          }
          var idx = state.beatCount;
          state.beatCount++;
          WS.Sound.tap();
          var beatPhrase = w.rhythmBeats[idx] || w.en;
          if (state.beatCount >= 3) {
            state.locked = true;
            renderChant();
            WS.Sound.good();
            speakSeq([
              { text: beatPhrase, lang: 'en-US', rate: 0.88 },
              { text: '잘했어요, {name}!', lang: 'ko-KR' },
              { wait: 500 }
            ]).then(function () { advanceStep(false); });
          } else {
            renderChant();
            speakSeq([{ text: beatPhrase, lang: 'en-US', rate: 0.88 }]);
          }
        });
        stage.appendChild(padC);
        return;
      }

      /* 학생 A: 고대비 대형 카드 + 첫소리 알파벳 표시 */
      appendHeader('활동 1: 인사 챈트와 따라 말하기');
      var card = el('div', 'en-word-card');
      var mainWord = el('div', 'en-word-main');
      mainWord.appendChild(renderHighlightedWord(w.display));
      card.appendChild(mainWord);
      card.appendChild(el('div', 'en-word-ko', w.ko));
      card.appendChild(el('div', 'en-word-phrase', w.chantPhrase));
      card.appendChild(el('div', 'en-phonics-tag', '첫소리 알파벳: ' + w.firstLetter));
      stage.appendChild(card);

      var row = el('div', 'en-action-row');
      var btnRep = el('button', 'en-action-btn', '다시 듣기');
      btnRep.type = 'button';
      btnRep.addEventListener('click', function () { speakCurrentPrompt(); });

      var btnOk = el('button', 'en-action-btn primary', '따라 말했어요 (다음)');
      btnOk.type = 'button';
      btnOk.addEventListener('click', function () {
        if (state.locked) return;
        state.locked = true;
        WS.Sound.good();
        speakSeq([
          { text: w.chantPhrase, lang: 'en-US', rate: 0.9 },
          { text: '또렷하게 잘 읽었어요, {name}!', lang: 'ko-KR' },
          { wait: 400 }
        ]).then(function () { advanceStep(false); });
      });

      row.appendChild(btnRep);
      row.appendChild(btnOk);
      stage.appendChild(row);
    }

    /* ========== 활동 2: 리듬·색 칸 두드리기 ========== */
    function renderRhythm() {
      var w = dayData.words[state.stepIndex];
      var st = student();
      var col = window.EN_COLORS[w.color] || window.EN_COLORS.yellow;

      function handleBeatTap() {
        var now = Date.now();
        if (state.locked || now - state.lastTapTime < 260) return;
        state.lastTapTime = now;
        /* 안내 음성이 끝날 때까지는 작은 톡 소리만 내고 박자로 세지 않는다 */
        if (!state.ready) {
          WS.Sound.tap();
          return;
        }
        state.guidingWrong = false;
        var idx = state.beatCount;
        state.beatCount++;
        WS.Sound.tap();
        var beatPhrase = w.rhythmBeats[idx] || w.en;
        if (state.beatCount >= 3) {
          state.locked = true;
          renderRhythm();
          WS.Sound.good();
          speakSeq([
            { text: beatPhrase, lang: 'en-US', rate: 0.88 },
            { text: '리듬이 딱 맞아요! 잘했어요, {name}!', lang: 'ko-KR' },
            { wait: 500 }
          ]).then(function () { advanceStep(false); });
        } else {
          renderRhythm();
          speakSeq([{ text: beatPhrase, lang: 'en-US', rate: 0.88 }]);
        }
      }

      function makeDots() {
        var wrap = el('div', 'en-beats');
        for (var i = 0; i < 3; i++) {
          wrap.appendChild(el('span', 'en-beat-dot' + (i < state.beatCount ? ' filled' : ''), String(i + 1)));
        }
        return wrap;
      }

      /* 학생 C: 목표 색 칸 + 대비 색 칸 2개 제시 (오류 없는 색 칸 두드리기) */
      if (st === 'C') {
        appendHeader('활동 2: ' + col.ko + ' 칸 3번 두드리기');
        var otherCol = pickContrastColor(col.key);
        var pair = (state.stepIndex % 2 === 0) ? [col, otherCol] : [otherCol, col];
        var gridC = el('div', 'en-choices n2');

        pair.forEach(function (c) {
          var isTarget = c.key === col.key;
          var btn = el('button', 'en-choice-btn');
          btn.type = 'button';
          btn.style.background = c.bg;
          btn.style.color = c.fg;
          btn.style.borderColor = c.border;
          btn.setAttribute('aria-label', c.ko + '색 칸, ' + (isTarget ? w.en + ' 세 번 두드리기' : c.en));

          if (isTarget) {
            btn.appendChild(el('span', null, w.display));
            btn.appendChild(el('span', 'en-sub', c.ko + ' · ' + c.en));
            btn.appendChild(makeDots());
            if (state.pickedId === 'hint') btn.classList.add('en-hint');
            btn.addEventListener('click', handleBeatTap);
          } else {
            btn.appendChild(el('span', null, c.en));
            btn.appendChild(el('span', 'en-sub', c.ko + '색'));
            btn.addEventListener('click', function () {
              if (state.locked) return;
              /* 초기 안내나 재안내가 나오는 중이면 작은 톡 소리만 내고 안내를 다시 시작하지 않는다 */
              if (!state.ready || state.guidingWrong) {
                WS.Sound.tap();
                return;
              }
              state.guidingWrong = true;
              state.pickedId = 'hint';
              var myGen = state.promptGen;
              WS.Sound.again();
              renderRhythm();
              speakSeq([
                { text: '이건 ' + c.ko + '색,', lang: 'ko-KR' },
                { text: c.en, lang: 'en-US', rate: 0.88 },
                { text: '우리 ' + col.ko + '색 칸을 두드려 볼까요?', lang: 'ko-KR' },
                { text: w.en, lang: 'en-US', rate: 0.88 }
              ]).then(function () {
                if (myGen === state.promptGen) state.guidingWrong = false;
              });
            });
          }
          gridC.appendChild(btn);
        });
        stage.appendChild(gridC);
        return;
      }

      /* 학생 B · D (전맹): 화면 전체가 하나의 리듬 패드 (소리만으로 완결) */
      if (WS.isAudioOnly(st)) {
        stage.classList.add('en-fullscreen-pad');
        var padAudio = el('button', 'en-big-pad');
        padAudio.type = 'button';
        padAudio.style.background = '#13294a';
        padAudio.style.color = '#ffffff';
        padAudio.setAttribute('aria-label', w.ko + ', ' + w.en + ' 세 번 누르기. 현재 ' + state.beatCount + '번 누름.');
        padAudio.appendChild(el('div', 'en-word-main', w.display));
        padAudio.appendChild(el('div', 'en-word-phrase', w.rhythmBeats[Math.min(state.beatCount, 2)]));
        padAudio.appendChild(makeDots());
        padAudio.addEventListener('click', handleBeatTap);
        stage.appendChild(padAudio);
        return;
      }

      /* 학생 A: 색 낱말 + 영어 낱말 + 리듬 박자 버튼 */
      appendHeader('활동 2: 리듬·색 칸 두드리기');
      var padA = el('button', 'en-big-pad');
      padA.type = 'button';
      padA.style.background = col.bg;
      padA.style.color = col.fg;
      padA.style.borderColor = col.border;
      padA.setAttribute('aria-label', col.en + ' ' + w.en + ' 세 번 누르며 읽기');

      var topLine = el('div', 'en-word-phrase', col.en.toUpperCase() + ' (' + col.ko + '색)');
      topLine.style.color = col.fg;
      padA.appendChild(topLine);

      var nextBeatText = w.rhythmBeats[Math.min(state.beatCount, 2)];
      padA.appendChild(el('div', 'en-word-main', nextBeatText));

      var koLine = el('div', 'en-word-ko', w.display + ' · ' + w.ko);
      koLine.style.color = col.fg;
      padA.appendChild(koLine);
      padA.appendChild(makeDots());
      padA.addEventListener('click', handleBeatTap);
      stage.appendChild(padA);
    }

    /* ========== 활동 3: 듣고 고르기 (학생 A 알파벳 변형 포함) ========== */
    function renderQuiz() {
      var q = state.quizItems[state.stepIndex];
      var st = student();
      var audioOnly = WS.isAudioOnly(st);
      var headerTitle = (q.kind === 'phonics') ? '활동 3: 첫소리 알파벳 찾기' : '활동 3: 듣고 고르기';

      if (!audioOnly) {
        appendHeader(headerTitle);
        var promptBox = el('div', 'en-prompt-box');
        if (q.kind === 'phonics') {
          promptBox.textContent = '"' + q.phonics.display + '" (' + q.phonics.ko + ') 는 어떤 알파벳으로 시작할까요?';
        } else {
          promptBox.textContent = q.word.ko + ' : 영어로 맞는 카드를 골라 보세요';
        }
        stage.appendChild(promptBox);
      } else {
        stage.classList.add('en-fullscreen-pad');
      }

      var grid = el('div', 'en-choices ' + (state.quizChoices.length === 2 ? 'n2' : 'n3'));

      function handleSelect(choice, btn) {
        if (state.locked) return;

        /* 학생 B·C·D는 문제 모델이 끝날 때까지 작은 톡 소리만 내고 기다린다 */
        if (st !== 'A' && !state.ready) {
          WS.Sound.tap();
          return;
        }

        /* 학생 B·D: 1번 누르면 미리듣기, 2번 누르면 선택 확정 */
        if (audioOnly && state.pickedId !== choice.id) {
          state.pickedId = choice.id;
          state.guidingWrong = false;
          WS.Sound.tap();
          renderQuiz();
          speakSeq([
            { text: choice.en, lang: 'en-US', rate: 0.88 },
            { text: choice.ko + '. 한 번 더 누르면 골라요.', lang: 'ko-KR' }
          ]);
          return;
        }

        /* 정답 처리 */
        if (choice.isAnswer) {
          state.locked = true;
          state.guidingWrong = false;
          state.pickedId = choice.id;
          btn.classList.add('en-correct');
          WS.Sound.good();
          var targetSay = (q.kind === 'phonics') ? q.phonics.answer : q.word.en;
          var extraSay = (q.kind === 'phonics')
            ? [{ text: q.phonics.answer, lang: 'en-US', rate: 0.85 }, { text: q.phonics.word, lang: 'en-US', rate: 0.88 }, { text: '맞아요! 정말 잘 찾았어요, {name}!', lang: 'ko-KR' }]
            : [{ text: targetSay, lang: 'en-US', rate: 0.88 }, { text: '맞아요! 잘했어요, {name}!', lang: 'ko-KR' }];
          speakSeq(extraSay.concat([{ wait: 500 }])).then(function () { advanceStep(false); });
          return;
        }

        /* 학생 C가 오답 칸을 연속으로 두드릴 때 안내가 겹치지 않도록 보호 */
        if (st === 'C' && state.guidingWrong) {
          WS.Sound.tap();
          return;
        }

        /* 오류 없는 안내: 실패음·X표시 없이 부드럽게 정답 모델 재제시 + 힌트 강조 */
        state.guidingWrong = true;
        state.pickedId = 'show-hint';
        var myGen = state.promptGen;
        WS.Sound.again();
        renderQuiz();
        var guideParts = (q.kind === 'phonics')
          ? [
              { text: '그건 ' + choice.en + '예요. 우리가 찾는 건', lang: 'ko-KR' },
              { text: q.phonics.word, lang: 'en-US', rate: 0.85 },
              { text: '의 첫 글자,', lang: 'ko-KR' },
              { text: q.phonics.answer, lang: 'en-US', rate: 0.85 },
              { text: '다시 골라 볼까요?', lang: 'ko-KR' }
            ]
          : [
              { text: '그건', lang: 'ko-KR' },
              { text: choice.en, lang: 'en-US', rate: 0.88 },
              { text: choice.ko + '이에요. 우리가 찾는 건', lang: 'ko-KR' },
              { text: q.word.en, lang: 'en-US', rate: 0.88 },
              { text: '다시 들어 볼까?', lang: 'ko-KR' },
              { text: q.word.en, lang: 'en-US', rate: 0.88 }
            ];
        speakSeq(guideParts).then(function () {
          if (myGen === state.promptGen) state.guidingWrong = false;
        });
      }

      state.quizChoices.forEach(function (choice, idx) {
        var btn = el('button', 'en-choice-btn');
        btn.type = 'button';

        if (st === 'C' && choice.color) {
          btn.style.background = choice.color.bg;
          btn.style.color = choice.color.fg;
          btn.style.borderColor = choice.color.border;
        }

        if (state.pickedId === choice.id) {
          btn.classList.add('picked');
          btn.setAttribute('aria-pressed', 'true');
        } else {
          btn.setAttribute('aria-pressed', 'false');
        }
        if (state.pickedId === 'show-hint' && choice.isAnswer) {
          btn.classList.add('en-hint');
        }

        var posLabel = (state.quizChoices.length === 2)
          ? (idx === 0 ? '왼쪽, ' : '오른쪽, ')
          : ((idx + 1) + '번 칸, ');

        if (q.kind === 'phonics') {
          btn.appendChild(el('span', 'ws-big', choice.display));
          btn.setAttribute('aria-label', posLabel + '알파벳 ' + choice.display);
        } else if (st === 'A') {
          btn.appendChild(renderHighlightedWord(choice.display));
          btn.setAttribute('aria-label', posLabel + choice.display);
        } else {
          btn.appendChild(el('span', null, choice.display));
          btn.appendChild(el('span', 'en-sub', choice.ko));
          btn.setAttribute('aria-label', posLabel + choice.display + ', ' + choice.ko);
        }

        btn.addEventListener('click', function () { handleSelect(choice, btn); });
        grid.appendChild(btn);
      });

      stage.appendChild(grid);
    }

    /* ========== 활동 4: 주고받기와 마무리 인사 ========== */
    function renderDialog() {
      var d = dayData.dialogs[state.stepIndex];
      var st = student();
      var col = window.EN_COLORS[d.color] || window.EN_COLORS.yellow;

      function completeTurn() {
        if (state.locked) return;
        /* 안내 문장이 끝난 뒤의 터치만 반응 (학생 B·C·D) */
        if (st !== 'A' && !state.ready) {
          WS.Sound.tap();
          return;
        }
        state.locked = true;
        WS.Sound.good();
        speakSeq(d.praiseParts.concat([{ wait: 500 }])).then(function () {
          advanceStep(false);
        });
      }

      /* 학생 B · D (전맹): 화면 전체 1칸 반응 (다시 듣기는 교사 줄) */
      if (WS.isAudioOnly(st)) {
        stage.classList.add('en-fullscreen-pad');
        var padAudio = el('button', 'en-big-pad');
        padAudio.type = 'button';
        padAudio.style.background = '#13294a';
        padAudio.style.color = '#ffffff';
        padAudio.setAttribute('aria-label', d.cardEn + ', ' + d.cardKo + '. 안내가 끝난 뒤 대답하고 누르면 칭찬이 나옵니다.');
        padAudio.appendChild(el('div', 'en-word-main', d.cardEn));
        padAudio.appendChild(el('div', 'en-word-ko', d.cardKo));
        padAudio.appendChild(el('div', 'en-word-phrase', '대답하고 아무 곳이나 눌러요'));
        padAudio.addEventListener('click', completeTurn);
        stage.appendChild(padAudio);
        return;
      }

      if (st === 'C') {
        appendHeader('활동 4: 주고받기 인사');
        var padC = el('button', 'en-big-pad');
        padC.type = 'button';
        padC.style.background = col.bg;
        padC.style.color = col.fg;
        padC.style.borderColor = col.border;
        padC.setAttribute('aria-label', col.ko + ' 칸. 안내가 끝난 뒤 따라 말하고 누르세요. ' + d.cardEn);
        padC.appendChild(el('div', 'en-word-main', d.cardEn));
        var koC = el('div', 'en-word-ko', d.cardKo);
        koC.style.color = col.fg;
        padC.appendChild(koC);
        padC.addEventListener('click', completeTurn);
        stage.appendChild(padC);
        return;
      }

      /* 학생 A */
      appendHeader('활동 4: 주고받기와 마무리 인사');
      var card = el('div', 'en-word-card');
      card.appendChild(el('div', 'en-word-main', d.cardEn));
      card.appendChild(el('div', 'en-word-ko', d.cardKo));
      stage.appendChild(card);

      var row = el('div', 'en-action-row');
      var rep = el('button', 'en-action-btn', '다시 듣기');
      rep.type = 'button';
      rep.addEventListener('click', function () { speakCurrentPrompt(); });

      var ok = el('button', 'en-action-btn primary', '대답했어요 (다음)');
      ok.type = 'button';
      ok.addEventListener('click', completeTurn);

      row.appendChild(rep);
      row.appendChild(ok);
      stage.appendChild(row);
    }

    /* ========== 활동 완료 & 교사용 관찰 기록 ========== */
    function renderDoneScreen(act) {
      stage.innerHTML = '';
      stage.className = 'en-stage';

      var box = el('div', 'en-done-box');
      var banner = el('div', 'en-done-banner');
      var isLast = state.actIndex === activities.length - 1;
      banner.appendChild(el('h2', null, isLast ? '오늘 영어 시간 끝!' : '활동 ' + act.num + ' 끝!'));
      banner.appendChild(el('p', null, fillName('{name}, 정말 잘했어요! Good job!')));
      box.appendChild(banner);

      var chosen = {};
      var savedSet = false;
      var noteInput = el('input', 'en-log-note');
      noteInput.type = 'text';
      noteInput.placeholder = '짧은 관찰 메모(선택, 실명 입력 금지)';
      noteInput.setAttribute('aria-label', '관찰 메모');

      var statusText = el('p', 'en-log-status');
      statusText.setAttribute('aria-live', 'polite');

      function commitLogs() {
        if (savedSet) return 0;
        var ids = ['A', 'B', 'C', 'D'].filter(function (id) { return !!chosen[id]; });
        if (!ids.length) return 0;
        savedSet = true;
        var note = noteInput.value.trim();
        var summary = [];
        ids.forEach(function (id) {
          WS.Log.add('en', dayData.day, act.title, chosen[id], note, id);
          summary.push('학생 ' + id + '(' + chosen[id] + ')');
        });
        statusText.textContent = '기록 저장됨: ' + summary.join(', ');
        return ids.length;
      }

      var navRow = el('div', 'en-action-row');
      var replayBtn = el('button', 'en-action-btn', '이 활동 다시 하기');
      replayBtn.type = 'button';
      replayBtn.addEventListener('click', function () {
        commitLogs();
        startActivity(state.actIndex);
      });

      var nextBtn = el('button', 'en-action-btn primary', isLast ? '1~10일차 목록으로' : '다음 활동으로');
      nextBtn.type = 'button';
      nextBtn.addEventListener('click', function () {
        commitLogs();
        if (isLast) {
          cancelSpeech();
          location.href = 'index.html';
        } else {
          startActivity(state.actIndex + 1);
        }
      });
      navRow.appendChild(replayBtn);
      navRow.appendChild(nextBtn);
      box.appendChild(navRow);

      /* 교사용 관찰 기록: 학생 A~D 각각 기록 가능 (점수·실패 비노출) */
      var logCard = el('section', 'en-log-card');
      logCard.setAttribute('aria-label', '교사용 관찰 기록');
      logCard.appendChild(el('h3', null, '교사용 관찰 기록 (' + dayData.day + '일차 · ' + act.title + ')'));

      var rowsWrap = el('div', 'en-log-rows');
      var curSt = student();
      ['A', 'B', 'C', 'D'].forEach(function (id) {
        var r = el('div', 'en-log-row');
        var savedName = WS.Names.get(id);
        var labelStr = '학생 ' + id + (savedName ? ' (' + savedName + ')' : '') + (id === curSt ? ' · 현재' : '');
        r.appendChild(el('span', 'en-log-name', labelStr));

        var btnsWrap = el('div', 'en-log-btns');
        ['반응함', '도움받아 반응', '반응 없음'].forEach(function (res) {
          var b = el('button', null, res);
          b.type = 'button';
          b.setAttribute('aria-pressed', 'false');
          b.setAttribute('aria-label', '학생 ' + id + ' ' + res);
          b.addEventListener('click', function () {
            savedSet = false;
            chosen[id] = (chosen[id] === res) ? null : res;
            Array.prototype.forEach.call(btnsWrap.children, function (c) {
              var on = c.textContent === chosen[id];
              c.setAttribute('aria-pressed', on ? 'true' : 'false');
              c.classList.toggle('saved', on);
            });
          });
          btnsWrap.appendChild(b);
        });
        r.appendChild(btnsWrap);
        rowsWrap.appendChild(r);
      });

      var saveRow = el('div', 'en-log-save-row');
      var saveBtn = el('button', 'en-log-save-btn', '선택한 기록 저장');
      saveBtn.type = 'button';
      saveBtn.addEventListener('click', function () {
        var count = commitLogs();
        if (count === 0) statusText.textContent = '먼저 학생별 반응 버튼을 골라 주세요.';
      });
      saveRow.appendChild(saveBtn);

      logCard.appendChild(rowsWrap);
      logCard.appendChild(noteInput);
      logCard.appendChild(saveRow);
      logCard.appendChild(statusText);
      box.appendChild(logCard);

      stage.appendChild(box);
    }

    /* 첫 터치로 iPad Safari 소리 잠금 해제 뒤 시작 */
    WS.startGate(dayData.day + '일차 영어 (' + dayData.theme + ') 시작하려면 누르세요', function () {
      state.started = true;
      startActivity(state.actIndex);
    });
  }

  window.EN_APP = { initDayPage: initDayPage };
})();
