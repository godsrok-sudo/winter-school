(function () {
  'use strict';
  var W = window.WS, days = window.MATH_DAYS, main = document.getElementById('main');
  var day = 0, step = 0, taps = 0, selected = -1, completed = false, advanced = false, epoch = 0;
  var prompt = '', feedback, active, running = false;
  function el(tag, text, cls) { var e = document.createElement(tag); if (text) e.textContent = text; if (cls) e.className = cls; return e; }
  function button(text, fn, parent, cls) { var b = el('button', text, cls); b.type = 'button'; b.addEventListener('click', function () { W.unlock(); fn(); }); parent.appendChild(b); return b; }
  function cancel() { epoch++; running = false; W.stopSpeaking(); }
  function say(text) { return W.speak(text, { lang: 'ko-KR' }); }
  function status(text) { if (feedback) feedback.textContent = text; return say(text); }
  function focusHeading() { var h = main.querySelector('h1'); h.tabIndex = -1; h.focus(); }
  function home() {
    cancel(); day = 0; active = null; completed = false; main.replaceChildren(); teacherNotes.replaceChildren(); advancedButton.hidden = true;
    main.appendChild(el('h1', '겨울 수학 놀이'));
    main.appendChild(el('p', '교사가 일차와 학생 모드를 고른 뒤 시작해요.', 'instruction'));
    var grid = el('div', '', 'days'); main.appendChild(grid);
    days.forEach(function (d, i) { button((i + 1) + '일차 ' + d.title, function () { day = i + 1; step = 0; advanced = false; render(); }, grid, 'ws-choice'); });
    var link = el('a', '전체 영역 처음으로'); link.href = '../index.html'; main.appendChild(link); focusHeading();
  }
  function current() { var a = days[day - 1].activities[step]; return advanced && a.advanced && W.Settings.get().student === 'A' ? Object.assign({}, a, a.advanced) : a; }
  async function repeat(signal) {
    cancel();
    var ticket = epoch; running = true;
    if (signal === 'start' || signal === 'end') {
      W.Sound[signal](); await W.wait(600);
      if (ticket !== epoch) return;
    }
    if (completed && active) { await say('이 활동 끝. 다음 활동을 기다려요.'); if (ticket === epoch) running = false; return; }
    if (!day) { await say('겨울 수학 놀이. 교사가 1일차부터 10일차 중 하나를 골라 주세요.'); if (ticket === epoch) running = false; return; }
    if (step >= days[day - 1].activities.length) { await say('오늘 수학 놀이 끝. 함께해서 즐거웠어요. 일차 선택으로 돌아갈 수 있어요.'); if (ticket === epoch) running = false; return; }
    var a = active;
    await say(prompt);
    if (ticket !== epoch) return;
    if (a.type === 'tap') {
      await say('소리 모델을 들어요.');
      for (var i = 0; i < a.count && ticket === epoch; i++) { W.Sound.tap(); await W.wait(650); }
      if (ticket === epoch) await say('이제 톡톡 칸을 눌러요. 책상을 두드려도 좋아요.');
    } else {
      for (var j = 0; j < a.options.length && ticket === epoch; j++) await say((j + 1) + '번 칸. ' + a.options[j]);
      if (ticket === epoch) await say('한 번 누르면 듣고, 같은 칸을 한 번 더 누르면 골라요.');
    }
    if (ticket === epoch) running = false;
  }
  async function finishActivity() {
    completed = true; running = true; var ticket = epoch;
    W.Sound.end(); await W.wait(600);
    if (ticket !== epoch) return;
    await status('함께했어요. 이 활동 끝. 교사가 기록하고 다음을 눌러 주세요.');
    if (ticket === epoch) running = false;
  }
  function tap() {
    if (running || completed) { W.Sound.tap(); return; }
    cancel(); taps++; W.Sound.tap();
    feedback.textContent = taps + '번';
    if (taps >= active.count) finishActivity(); else say(['', '하나', '둘', '셋', '넷', '다섯'][taps] || String(taps));
  }
  function choose(i, b, grid) {
    if (running || completed) { W.Sound.tap(); return; }
    cancel();
    if (selected !== i) {
      selected = i; Array.from(grid.children).forEach(function (x) { x.classList.remove('picked'); x.setAttribute('aria-pressed', 'false'); });
      b.classList.add('picked'); b.setAttribute('aria-pressed', 'true'); status(active.options[i] + '. 이 칸을 한 번 더 누르면 골라요.'); return;
    }
    selected = -1;
    if (i === active.answer) finishActivity();
    else {
      Array.from(grid.children).forEach(function (x) { x.classList.remove('picked'); x.setAttribute('aria-pressed', 'false'); });
      grid.children[active.answer].classList.add('hint');
      running = true; var ticket = epoch;
      status('함께 골라요. ' + active.options[active.answer] + '. ' + (active.answer + 1) + '번 칸이에요.').then(function () { if (ticket === epoch) running = false; });
    }
  }
  function notes(a) {
    var box = el('details', '', 'teacher-notes'); box.appendChild(el('summary', '교사용 진행 안내와 관찰 기록'));
    box.appendChild(el('p', '목표: ' + a.goal)); box.appendChild(el('p', '준비물: ' + a.material)); box.appendChild(el('p', '진행: ' + a.steps));
    ['A', 'B', 'C', 'D'].forEach(function (id) { box.appendChild(el('p', '학생 ' + id + ': ' + a.modes[id])); });
    box.appendChild(el('p', '책상 두드리기, 말, 몸짓을 관찰해 대신 입력할 수 있습니다. 반응이 없으면 재촉하지 않고 다음으로 넘어갑니다. 기록은 버튼을 누를 때만 이 기기에 저장됩니다.'));
    var record = el('div', '', 'controls'), confirmation = el('p', '', 'record-confirmation');
    ['A', 'B', 'C', 'D'].forEach(function (id) {
      var row = el('div'); row.appendChild(el('span', '학생 ' + id + ' '));
      ['반응함', '도움받아 반응', '반응 없음'].forEach(function (r) { button('학생 ' + id + ' ' + r + ' 기록', function () {
        W.Log.add('math', day, a.title, r, advanced ? '심화' : '기본', id);
        confirmation.textContent = '학생 ' + id + ', ' + r + ' 기록 버튼을 처리했습니다. 저장 허용 기기에서 기록을 확인해 주세요.';
      }, row); }); record.appendChild(row);
    });
    box.appendChild(record); box.appendChild(confirmation); teacherNotes.appendChild(box);
  }
  function render() {
    cancel(); main.replaceChildren(); teacherNotes.replaceChildren(); taps = 0; selected = -1; completed = false;
    advancedButton.hidden = true;
    if (step >= days[day - 1].activities.length) { endDay(); return; }
    active = current();
    main.appendChild(el('h1', day + '일차 · ' + (step + 1) + '/3 · ' + active.title));
    prompt = '수학 놀이 시작. ' + active.prompt;
    main.appendChild(el('p', active.prompt, 'instruction'));
    var grid = el('div', '', 'choices' + (active.type === 'tap' ? ' single' : '')); main.appendChild(grid);
    if (active.type === 'tap') button('톡톡', tap, grid, 'ws-choice');
    else active.options.forEach(function (s, i) { var b = button((i + 1) + '번 · ' + s, function () { choose(i, b, grid); }, grid, 'ws-choice'); b.setAttribute('aria-label', (i + 1) + '번 ' + s + '. 한 번 활성화하면 듣기, 다시 활성화하면 선택'); b.setAttribute('aria-pressed', 'false'); });
    feedback = el('p', '', 'feedback'); main.appendChild(feedback);
    if (W.Settings.get().student === 'A' && active.advanced) { advancedButton.hidden = false; advancedButton.textContent = advanced ? '기본 활동' : '학생 A 심화'; }
    notes(active); focusHeading(); repeat('start');
  }
  function endDay() {
    active = null; main.appendChild(el('h1', day + '일차 수학 놀이 끝'));
    main.appendChild(el('p', '함께해서 즐거웠어요.', 'instruction'));
    var controls = el('div', '', 'controls'); button('일차 선택', home, controls); button('같은 일차 다시 하기', function () { step = 0; advanced = false; render(); }, controls); main.appendChild(controls);
    var list = el('ul', '', 'summary');
    W.Log.all().filter(function (r) { return r.subject === 'math' && r.day === day; }).slice(-30).forEach(function (r) { list.appendChild(el('li', '학생 ' + r.student + ' · ' + r.activity + ' · ' + r.result)); });
    var box = el('details', '', 'teacher-notes'); box.appendChild(el('summary', '이 기기의 해당 일차 최근 관찰 기록')); box.appendChild(list); main.appendChild(box);
    focusHeading(); repeat('end');
  }
  var bar = W.teacherBar({ home: '../index.html', onRepeat: repeat, onNext: function () { if (day && active) { step++; advanced = false; render(); } else repeat(); }, onStudentChange: function () { advanced = false; if (day) render(); } });
  button('이 활동 다시 하기', function () { if (day && active) render(); }, bar);
  button('일차 선택', home, bar);
  var advancedButton = button('학생 A 심화', function () { if (active && active.advanced) { advanced = !advanced; render(); } }, bar);
  var teacherNotes = el('div', '', 'teacher-notes-host'); bar.appendChild(teacherNotes);
  function setting(label, key, values) { var wrap = el('label', label + ' '), select = el('select'); select.setAttribute('aria-label', label); values.forEach(function (v) { var o = el('option', v[1]); o.value = v[0]; select.appendChild(o); }); select.value = W.Settings.get()[key]; select.addEventListener('change', function () { var p = {}; p[key] = Number(select.value); W.Settings.set(p); repeat(); }); wrap.appendChild(select); bar.appendChild(wrap); }
  setting('소리 크기', 'volume', [[0, '무음'], [0.2, '아주 작게'], [0.4, '작게'], [0.6, '중간'], [0.8, '보통'], [1, '크게']]); setting('말 빠르기', 'rate', [[0.6, '아주 천천히'], [0.75, '천천히'], [0.85, '보통'], [1, '빠르게']]);
  button('소리 멈춤', cancel, bar);
  home();
  W.startGate('겨울 수학 놀이 시작. 눌러 주세요.', function () { if (new URLSearchParams(location.search).has('day')) { day = W.dayFromUrl(); step = 0; render(); } else repeat(); });
})();
