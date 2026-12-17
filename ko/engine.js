/* 국어 활동 엔진. 담당: Claude. 문항은 data.js 에 있다.
 * 공통 규칙
 *  - 모든 지시·선택지·칭찬을 소리로 낸다. 화면 글자는 학생 A와 교사를 위한 보조.
 *  - 틀려도 실패음을 내지 않는다. 부드러운 신호 뒤 정답을 다시 들려주고 정답 칸을 밝힌다(오류 없는 학습).
 *  - 학생 B·D(전맹): 한 번 누르면 읽어 주고, 같은 칸을 한 번 더 누르면 고른다.
 *  - 학생 C: 색 칸, 두드리기를 반응으로 받는다. 남는 두드리기에는 작은 소리만 낸다.
 *  - 학생 D: 매번 같은 시작 신호, 같은 문장 틀, 같은 칭찬, 같은 끝 신호.
 */
(function () {
  'use strict';
  var WS = window.WS;
  var day = WS.dayFromUrl();
  var D = window.KO_DAYS[day];
  var stage = document.getElementById('stage');
  var token = 0;
  var sayN = 0;   /* 다시 듣기마다 올라감: 이전 안내가 끝나며 입력을 여는 것을 막는다 */
  var current = { repeat: function () {}, next: function () {} };
  var actIndex = 0;

  /* 하루 활동 = 인사 루틴 + 데이터의 활동들 */
  var ACTS = [{ type: 'greet', title: '인사와 이름 부르기', min: 4 }].concat(D.acts);

  /* ---------- 작은 도구 ---------- */
  function mode() { return WS.Settings.get().student; }
  function audioOnly() { return WS.isAudioOnly(); }
  function newToken() { WS.stopSpeaking(); return ++token; }
  function alive(t) { return t === token; }
  /* 차례로 말하기(앞 말은 끊고) */
  function talk(list) { WS.stopSpeaking(); return WS.sayAll(list); }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function clear() { stage.innerHTML = ''; }
  function hasBatchim(word) {
    var c = word.replace(/[^가-힣]/g, '');
    if (!c) return false;
    var code = c.charCodeAt(c.length - 1) - 0xAC00;
    return code >= 0 && code % 28 !== 0;
  }
  function eul(w) { return w + (hasBatchim(w) ? '을' : '를'); }
  function eun(w) { return w + (hasBatchim(w) ? '은' : '는'); }
  var COUNT = ['', '한', '두', '세', '네', '다섯', '여섯'];
  var praiseN = 0;
  function praise() {
    if (mode() === 'D') return '잘했어요!';           /* 학생 D: 늘 같은 칭찬 */
    var p = ['잘했어요!', '좋아요!', '멋져요!'];
    return p[praiseN++ % p.length];
  }
  function header(title) {
    var h = el('div', 'ko-head');
    h.appendChild(el('span', '', '국어 ' + day + '일차 · ' + D.theme));
    h.appendChild(el('span', '', title));
    stage.appendChild(h);
  }
  function syllables(word) { return word.replace(/[^가-힣]/g, '').split(''); }

  /* ---------- 부드러운 소리 흉내(Web Audio, 작고 낮게) ---------- */
  /* 공용 AudioContext 를 쓴다: 시작 막을 누를 때 함께 잠금이 풀린다(아이패드 Safari). */
  function ac() {
    try { return WS.audio(); } catch (e) { return null; }
  }
  function softTone(freq, dur, delay, type) {
    var c = ac(); if (!c) return;
    var t = c.currentTime + (delay || 0);
    var o = c.createOscillator(), g = c.createGain();
    o.type = type || 'sine'; o.frequency.value = freq;
    var v = 0.1 * WS.Settings.get().volume;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(c.destination);
    o.start(t); o.stop(t + dur + 0.05);
  }
  function softWind(dur) {
    var c = ac(); if (!c) return;
    var len = Math.floor(c.sampleRate * dur);
    var buf = c.createBuffer(1, len, c.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    var src = c.createBufferSource(); src.buffer = buf;
    var f = c.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 500; f.Q.value = 1.2;
    var g = c.createGain(), t = c.currentTime, v = 0.12 * WS.Settings.get().volume;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(v, t + dur * 0.4);
    g.gain.linearRampToValueAtTime(0, t + dur);
    f.frequency.linearRampToValueAtTime(800, t + dur * 0.5);
    f.frequency.linearRampToValueAtTime(450, t + dur);
    src.connect(f); f.connect(g); g.connect(c.destination);
    src.start(t); src.stop(t + dur);
  }
  /* 소리를 내고 끝날 때까지 기다린다 */
  function sfx(name) {
    if (name === 'bell') { softTone(1047, 0.6); softTone(1319, 0.6, 0.35); softTone(1047, 0.6, 0.7); softTone(1319, 0.8, 1.05); return WS.wait(1800); }
    if (name === 'step') { [0, 0.45, 0.9, 1.35].forEach(function (d) { softTone(160, 0.18, d, 'triangle'); }); return WS.wait(1700); }
    if (name === 'wind') { softWind(2); return WS.wait(2100); }
    if (name === 'knock') { softTone(220, 0.1, 0, 'triangle'); softTone(220, 0.1, 0.3, 'triangle'); return WS.wait(800); }
    return Promise.resolve();
  }

  /* ---------- 활동 시작·끝 ---------- */
  function startAct(i) {
    actIndex = i;
    if (actSelect) actSelect.value = String(i);
    var act = ACTS[i];
    if (!act) { endOfDay(); return; }
    var t = newToken();
    /* 전환 중에는 이전 활동의 다시 듣기·다음이 실행되지 않게: 제목을 다시 말하거나 바로 엔진을 시작한다. */
    var launched = false;
    function launch() { if (launched || !alive(t)) return; launched = true; ENGINES[act.type](act); }
    current = {
      repeat: function () { if (alive(t) && !launched) talk([act.title + '. 시작해요.']); },
      next: function () { if (alive(t)) { WS.stopSpeaking(); launch(); } }
    };
    clear();
    header(act.title);
    var intro = el('div', 'ko-prompt', act.title);
    stage.appendChild(intro);
    WS.Sound.start();                                       /* 매번 같은 시작 신호 */
    WS.wait(700).then(function () {
      if (!alive(t)) return;
      return talk([act.title + '. 시작해요.']);
    }).then(function () {
      launch();
    });
  }

  /* 활동이 끝나면: 끝 신호 → 교사 관찰 기록(네 명 따로) → 다음 활동 */
  function finish(act, note) {
    var t = newToken();
    WS.Sound.end();
    talk(['끝! ' + praise()]);
    clear();
    header(act.title);
    var box = el('section', 'ko-log');
    box.setAttribute('aria-label', '관찰 기록, 교사용');
    box.appendChild(el('h2', '', '관찰 기록 (교사용, 학생에게는 보이지 않게)'));
    if (note) box.appendChild(el('p', 'ko-note', '엔진이 센 것: ' + note));
    var chosen = {};
    ['A', 'B', 'C', 'D'].forEach(function (id) {
      var row = el('div', 'ko-log-row');
      var nm = WS.Names.get(id);
      row.appendChild(el('span', 'ko-log-name', '학생 ' + id + (nm ? ' (' + nm + ')' : '')));
      ['반응함', '도움받아 반응', '반응 없음'].forEach(function (r) {
        var b = el('button', 'ko-log-btn', r);
        b.type = 'button';
        b.setAttribute('aria-pressed', 'false');
        b.setAttribute('aria-label', '학생 ' + id + ' ' + r);
        b.addEventListener('click', function () {
          chosen[id] = chosen[id] === r ? null : r;
          row.querySelectorAll('button').forEach(function (x) {
            x.setAttribute('aria-pressed', String(x.textContent === chosen[id]));
          });
        });
        row.appendChild(b);
      });
      box.appendChild(row);
    });
    var go = el('button', 'ko-next', '저장하고 다음 활동');
    go.type = 'button';
    var saved = false;
    go.addEventListener('click', function () {
      if (saved) return;                                   /* 연속으로 눌러도 한 번만 저장 */
      saved = true;
      Object.keys(chosen).forEach(function (id) {
        if (chosen[id]) WS.Log.add('ko', day, act.title, chosen[id], note || '', id);
      });
      startAct(actIndex + 1);
    });
    box.appendChild(go);
    stage.appendChild(box);
    focusFirst(box.querySelector('h2'));
    current = { repeat: function () { if (alive(t)) talk(['끝! ' + praise()]); }, next: function () { if (alive(t)) go.click(); } };
  }

  /* 화면이 바뀌면 키보드·스크린리더 초점을 새 화면의 주 조작으로 옮긴다 */
  function focusFirst(node) {
    if (!node) return;
    if (!/^(BUTTON|A|SELECT|INPUT)$/.test(node.tagName)) node.setAttribute('tabindex', '-1');
    try { node.focus({ preventScroll: true }); } catch (e) { node.focus(); }
  }

  function endOfDay() {
    newToken();
    clear();
    header('오늘 국어 끝');
    stage.appendChild(el('div', 'ko-prompt ko-huge', '오늘 국어 끝!'));
    var again = el('a', 'ko-next', '일차 고르기로 돌아가기');
    again.href = 'index.html';
    stage.appendChild(again);
    WS.Sound.end();
    var bye = ['오늘 국어 끝!', '잘했어요.', '다음에 또 만나요. 안녕!'];
    talk(bye);
    current = { repeat: function () { talk(bye); }, next: function () { location.href = 'index.html'; } };
  }

  /* 화면 전체를 덮는 큰 누름판(어디를 눌러도 반응). 학생 C는 색이 바뀐다. */
  function pad(label, colorIdx) {
    var b = el('button', 'ko-pad c' + ((colorIdx || 0) % 4));
    b.type = 'button';
    b.setAttribute('aria-label', label);
    return b;
  }

  /* ---------- 엔진 1: 인사와 이름 부르기(매일 같은 루틴) ---------- */
  function runGreet(act) {
    var ids = ['A', 'B', 'C', 'D'], i = -1;
    function step() {
      var t = newToken();
      i++;
      clear(); header(act.title);
      if (i >= ids.length) {
        stage.appendChild(el('div', 'ko-prompt ko-huge', '모두 반가워요!'));
        current = { repeat: step, next: function () { finish(act); } };
        talk(['모두 반가워요!', '오늘은 ' + D.theme + '.']).then(function () { if (alive(t)) finish(act); });
        return;
      }
      var id = ids[i], name = WS.Names.call(id);
      var p = pad(name + ', 대답하면 누르세요', i);
      p.appendChild(el('span', 'ko-huge', name));
      p.appendChild(el('span', 'ko-sub', '학생 ' + id + ' · 대답했으면 누르기'));
      stage.appendChild(p);
      focusFirst(p);
      var ready = false;
      var lines = [name + '!', '대답해 볼까? 네!', '대답하고 화면을 눌러요.'];
      function ask() { var my = ++sayN; ready = false; return talk(lines).then(function () { if (alive(t) && my === sayN) ready = true; }); }
      p.addEventListener('click', function () {
        WS.unlock();
        if (!ready) { WS.Sound.tap(); return; }
        ready = false;
        WS.Sound.good();
        talk(['네! ' + praise(), '반가워요, ' + name + '!']).then(function () { if (alive(t)) step(); });
      });
      current = { repeat: ask, next: function () { step(); } };
      if (i === 0) {
        talk(['안녕하세요! 국어 시간이에요.', '이름을 부르면 네! 하고 대답해요.']).then(function () { if (alive(t)) ask(); });
      } else ask();
    }
    i = -1;
    step();
  }

  /* ---------- 엔진 2: 낱말 듣고 고르기 ---------- */
  function positions(n) {
    if (n === 2) return ['왼쪽', '오른쪽'];
    if (n === 3) return ['왼쪽', '가운데', '오른쪽'];
    return ['위 왼쪽', '위 오른쪽', '아래 왼쪽', '아래 오른쪽'];
  }
  function runPick(act) {
    var items = act.items, i = 0, alone = 0, helped = 0;
    function round() {
      var t = newToken();
      if (i >= items.length) { finish(act, '스스로 고름 ' + alone + '번, 도움받아 고름 ' + helped + '번'); return; }
      var it = items[i];
      var n = mode() === 'A' ? Math.min(4, items.length) : 2;
      var others = WS.shuffle(items.filter(function (x) { return x !== it; })).slice(0, n - 1);
      var choices = WS.shuffle([it].concat(others));
      var pos = positions(n);
      clear(); header(act.title + ' (' + (i + 1) + '/' + items.length + ')');
      var prompt = el('div', 'ko-prompt', mode() !== 'A' ? '' : (act.sound ? '무슨 소리일까?' : eul(it.word) + ' 찾아요'));
      stage.appendChild(prompt);
      var grid = el('div', 'ws-grid ko-grid ' + (n === 4 ? 'n4' : 'n2'));
      stage.appendChild(grid);
      var ready = false, solved = false, missed = false, lastTap = null, cells = [];
      choices.forEach(function (c, k) {
        var b = el('button', 'ws-choice ko-cell c' + k);
        b.type = 'button';
        b.setAttribute('aria-label', c.word);
        if (c.em) b.appendChild(el('span', 'ko-em', c.em));
        b.appendChild(el('span', 'ko-word', c.word));
        b.addEventListener('click', function () { onTap(k); });
        grid.appendChild(b); cells.push(b);
      });
      focusFirst(cells[0]);
      var correctIdx = choices.indexOf(it);
      function question() {
        var list = [];
        if (act.sound && it.sfx) list.push('무슨 소리일까? 잘 들어 봐요.');
        else list.push(it.word + '.', '따라 해 볼까? ' + it.word + '!');
        return list;
      }
      function ask() {
        var my = ++sayN; ready = false; lastTap = null;
        var p = talk(question());
        if (act.sound && it.sfx) p = p.then(function () { return alive(t) && sfx(it.sfx); }).then(function () {
          return alive(t) && talk([it.word + ' 소리!', '따라 해 볼까? ' + it.word + '!']);
        });
        return p.then(function () {
          if (!alive(t)) return;
          var tail = [eul(it.word) + ' 찾아요.'];
          if (audioOnly()) {
            choices.forEach(function (c, k) { tail.push(eun(pos[k]) + ' ' + c.word + '.'); });
            tail.push('한 번 누르면 들려주고, 한 번 더 누르면 골라요.');
          }
          return talk(tail);
        }).then(function () { if (alive(t) && my === sayN) ready = true; });
      }
      function onTap(k) {
        WS.unlock();
        if (solved) { WS.Sound.tap(); return; }
        if (!ready) { WS.Sound.tap(); return; }
        if (audioOnly() && lastTap !== k) {
          lastTap = k;
          cells.forEach(function (c, j) { c.classList.toggle('picked', j === k); });
          WS.Sound.tap();
          WS.speak(choices[k].word);
          return;
        }
        choose(k);
      }
      function choose(k) {
        ready = false;
        cells.forEach(function (c, j) { c.classList.toggle('picked', j === k); });
        if (k === correctIdx) {
          solved = true;
          if (missed) helped++; else alone++;
          WS.Sound.good();
          talk(['맞아요, ' + it.word + '! ' + praise()]).then(function () {
            if (!alive(t)) return;
            return WS.wait(500);
          }).then(function () { if (alive(t)) { i++; round(); } });
          return;
        }
        /* 오류 없는 학습: 실패음 없음. 정답을 다시 들려주고 정답 칸을 밝힌다. */
        missed = true;
        WS.Sound.again();
        cells[correctIdx].classList.add('hint');
        lastTap = null;
        var my = ++sayN;
        talk(['이건 ' + choices[k].word + '.', eun(it.word) + ' ' + pos[correctIdx] + '!', '같이 ' + eul(it.word) + ' 골라 봐요.'])
          .then(function () { if (alive(t) && my === sayN) ready = true; });
      }
      current = { repeat: ask, next: function () { i++; round(); } };
      ask();
    }
    round();
  }

  /* ---------- 엔진 3: 따라 말하기(흉내말·짧은 이야기) ---------- */
  function runEcho(act) {
    var lines = act.lines, i = 0, count = 0;
    function line() {
      var t = newToken();
      if (i >= lines.length) { finish(act, '따라 하기 ' + count + '번 받음'); return; }
      var L = lines[i];
      clear(); header(act.title + ' (' + (i + 1) + '/' + lines.length + ')');
      stage.appendChild(el('div', 'ko-say', L.say));
      var p = pad('따라 했으면 누르세요. ' + L.echo, i);
      p.appendChild(el('span', 'ko-huge', L.echo));
      p.appendChild(el('span', 'ko-sub', '따라 했으면 누르기'));
      stage.appendChild(p);
      focusFirst(p);
      var ready = false;
      function play() {
        var my = ++sayN; ready = false;
        var pr = L.sfx ? sfx(L.sfx) : Promise.resolve();
        return pr.then(function () { return alive(t) && talk([L.say, '따라 해 볼까?', L.echo, '따라 하고 화면을 눌러요.']); })
          .then(function () { if (alive(t) && my === sayN) ready = true; });
      }
      p.addEventListener('click', function () {
        WS.unlock();
        if (!ready) { WS.Sound.tap(); return; }
        ready = false; count++;
        WS.Sound.good();
        talk([L.echo + ' ' + praise()]).then(function () { if (alive(t)) { i++; line(); } });
      });
      current = { repeat: play, next: function () { i++; line(); } };
      play();
    }
    line();
  }

  /* ---------- 엔진 4: 음절 톡톡(두드리기를 반응으로) ---------- */
  function runTap(act) {
    var words = act.words, i = 0, done = 0;
    function word() {
      var t = newToken();
      if (i >= words.length) { finish(act, '끝까지 톡톡 ' + done + '낱말'); return; }
      var w = words[i], syl = syllables(w), n = syl.length;
      clear(); header(act.title + ' (' + (i + 1) + '/' + words.length + ')');
      var p = pad(w + ', ' + COUNT[n] + ' 번 두드려요', i);
      var line = el('span', 'ko-syl');
      var spans = syl.map(function (s) { var x = el('span', '', s); line.appendChild(x); return x; });
      p.appendChild(line);
      var dots = el('span', 'ko-dots');
      var dotEls = syl.map(function () { var x = el('span', 'dot', '●'); dots.appendChild(x); return x; });
      p.appendChild(dots);
      stage.appendChild(p);
      focusFirst(p);
      var ready = false, k = 0, finished = false;
      function light(j) {
        spans.forEach(function (s, x) { s.classList.toggle('on', x <= j); });
        dotEls.forEach(function (s, x) { s.classList.toggle('on', x <= j); });
      }
      function model() {
        var my = ++sayN; ready = false; k = 0; light(-1);
        return talk([w + '.', '톡톡 세어 볼까?']).then(function () {
          /* 선생님 시범: 한 음절에 한 번 톡 */
          return syl.reduce(function (pr, s, j) {
            return pr.then(function () {
              if (!alive(t)) return;
              WS.Sound.tap(); light(j);
              return WS.speak(s, { interrupt: false }).then(function () { return WS.wait(250); });
            });
          }, Promise.resolve());
        }).then(function () {
          if (!alive(t)) return;
          light(-1);
          return talk(['이제 같이! 화면을 ' + COUNT[n] + ' 번 톡톡!']);
        }).then(function () { if (alive(t) && my === sayN) ready = true; });
      }
      p.addEventListener('click', function () {
        WS.unlock();
        if (!ready || finished) { WS.Sound.tap(); return; }   /* 남는 두드리기에도 작은 소리만 */
        WS.Sound.tap();
        light(k);
        WS.speak(syl[k]);
        k++;
        if (k >= n) {
          finished = true; done++;
          WS.wait(600).then(function () {
            if (!alive(t)) return;
            WS.Sound.good();
            return talk([w + '! ' + COUNT[n] + ' 번! ' + praise()]);
          }).then(function () { if (alive(t)) { i++; word(); } });
        }
      });
      current = { repeat: model, next: function () { i++; word(); } };
      model();
    }
    word();
  }

  /* ---------- 엔진 5: 낱말 읽기(학생 A) / 듣고 따라 말하기(B·C·D) ---------- */
  function runRead(act) {
    var words = act.words, i = 0, count = 0;
    function item() {
      var t = newToken();
      if (i >= words.length) { finish(act, (mode() === 'A' ? '읽기 ' : '따라 말하기 ') + count + '번'); return; }
      var w = words[i], isA = mode() === 'A';
      clear(); header(act.title + ' (' + (i + 1) + '/' + words.length + ')');
      var p = pad(isA ? '읽었으면 누르세요' : '따라 했으면 누르세요. ' + w, i);
      p.classList.add('ko-card');
      p.appendChild(el('span', 'ko-read', w));
      p.appendChild(el('span', 'ko-sub', isA ? '읽었으면 누르기. 모르면 다시 듣기' : '따라 했으면 누르기'));
      stage.appendChild(p);
      focusFirst(p);
      var ready = false;
      function prompt() {
        var my = ++sayN; ready = false;
        var list = isA ? ['읽어 볼까?', '읽고 화면을 눌러요.'] : [w + '.', '따라 해 볼까?', w + '!', '따라 하고 화면을 눌러요.'];
        return talk(list).then(function () { if (alive(t) && my === sayN) ready = true; });
      }
      /* 다시 듣기: 학생 A에게는 한 글자씩 천천히 들려준다 */
      function help() {
        var my = ++sayN; ready = false;
        var list = syllables(w).map(function (s) { return { text: s, rate: 0.8 }; });
        list.push(w + '!', '따라 해 볼까? ' + w + '!');
        WS.stopSpeaking();
        return WS.sayAll(list).then(function () { if (alive(t) && my === sayN) ready = true; });
      }
      p.addEventListener('click', function () {
        WS.unlock();
        if (!ready) { WS.Sound.tap(); return; }
        ready = false; count++;
        WS.Sound.good();
        talk([w + '! ' + (isA ? '잘 읽었어요.' : praise())]).then(function () { if (alive(t)) { i++; item(); } });
      });
      current = { repeat: isA ? help : prompt, next: function () { i++; item(); } };
      prompt();
    }
    item();
  }

  var ENGINES = { greet: runGreet, pick: runPick, echo: runEcho, tap: runTap, read: runRead };

  /* ---------- 교사 줄과 시작 ---------- */
  function applyMode() {
    document.body.classList.remove('mode-A', 'mode-B', 'mode-C', 'mode-D');
    document.body.classList.add('mode-' + mode());
  }
  applyMode();
  var bar = WS.teacherBar({
    home: 'index.html',
    onRepeat: function () { current.repeat(); },
    onNext: function () { current.next(); },
    onStudentChange: function () { applyMode(); startAct(actIndex); }
  });
  var actSelect = document.createElement('select');
  actSelect.setAttribute('aria-label', '활동 고르기');
  ACTS.forEach(function (a, k) {
    var o = document.createElement('option');
    o.value = String(k);
    o.textContent = (k + 1) + '. ' + a.title;
    actSelect.appendChild(o);
  });
  actSelect.addEventListener('change', function () { WS.unlock(); startAct(parseInt(actSelect.value, 10)); });
  bar.appendChild(actSelect);

  document.title = '국어 ' + day + '일차 ' + D.theme;
  var startAt = parseInt(new URLSearchParams(location.search).get('act'), 10);
  WS.startGate('국어 ' + day + '일차, ' + D.theme + '. 시작하려면 아무 곳이나 누르세요', function () {
    startAct(startAt >= 0 && startAt < ACTS.length ? startAt : 0);
  });
})();
