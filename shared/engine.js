/* 3차 화면 엔진: 전자칠판(board) · 교사 아이패드(teacher) · 학생 A 아이패드(A) · 학생 B 아이폰(B).
 * 담당: Claude(조정자). 자료는 각 영역 <영역>/days.js 의 self.WS_DAYS[영역][일차] (docs/제작_규격.md).
 * 소리로 내는 문장은 자료 글자 그대로이거나 shared/speech.js 의 FIXED 문장뿐이다(미리 만든 mp3 와 맞추기 위해).
 */
(function () {
  'use strict';
  var W = window.WS, F = window.WSSpeech.FIXED;
  var SUBJ = { ko: '국어', math: '수학', en: '영어' };
  var ALBUM_KEY = 'ws.album';

  /* ---------- 작은 도구 ---------- */
  function txt(x) { return x == null ? '' : (typeof x === 'object' ? String(x.text) : String(x)); }
  function langOf(x) { return x && typeof x === 'object' && x.lang ? x.lang : 'ko-KR'; }
  function say(x, role) {
    if (x == null) return Promise.resolve();
    var o = typeof x === 'object' ? Object.assign({}, x) : { text: x };
    if (role && !o.role) o.role = role;
    return W.speak(o.text, o);
  }
  function sayList(list, role) { return W.sayAll((list || []).map(function (x) { var o = typeof x === 'object' ? Object.assign({}, x) : { text: x }; if (role && !o.role) o.role = role; return o; })); }
  function el(tag, attrs, kids) {
    var e = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === 'text') e.textContent = attrs[k];
      else if (k === 'html') e.innerHTML = attrs[k];
      else if (k === 'class') e.className = attrs[k];
      else if (k === 'on') Object.keys(attrs.on).forEach(function (ev) { e.addEventListener(ev, attrs.on[ev]); });
      else if (attrs[k] != null && attrs[k] !== false) e.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
    });
    (kids || []).forEach(function (k) { if (k) e.appendChild(typeof k === 'string' ? document.createTextNode(k) : k); });
    return e;
  }
  function button(label, fn, cls, attrs) {
    return el('button', Object.assign({ type: 'button', class: cls || '', text: label, on: { click: function (e) { W.unlock(); fn(e); } } }, attrs || {}));
  }
  function setLang(node, x) { if (langOf(x) !== 'ko-KR') node.setAttribute('lang', langOf(x).slice(0, 2)); return node; }
  function norm(s) { return String(s == null ? '' : s).toLowerCase().replace(/\s+/g, '').normalize('NFC'); }
  function album() { return W.load(ALBUM_KEY, []); }
  function addAlbum(entry) {
    var a = album(); a.push(entry);
    while (a.length > 30) a.shift();
    if (!W.save(ALBUM_KEY, a)) { a.shift(); W.save(ALBUM_KEY, a); }
  }

  var ctx = {};   /* {who, s, day, d, root} */

  /* ---------- 위 줄(교사용 작은 단추) ---------- */
  function goHome() { W.stopSpeaking(); W.Sfx.tap(); setTimeout(function () { location.href = 'index.html'; }, 200); }
  function topBar(extra, noHome) {
    var title = ctx.day + '일차 ' + SUBJ[ctx.s] + ' · ' + (ctx.d.title || '');
    var bar = el('nav', { class: 'top', 'aria-label': '메뉴' }, [
      noHome ? null : button('처음 화면', goHome, 'small'),
      el('span', { class: 'top-title', text: title })
    ].concat(extra || []));
    return bar;
  }

  /* ---------- 손가락 그리기 칸(칠판·학생 A 아이패드) ---------- */
  function drawPad(onDone, doneLabel) {
    var wrap = el('div', { class: 'pad' });
    var canvas = el('canvas', { class: 'pad-canvas', 'aria-label': '그림 그리는 칸' });
    var colors = ['#ffffff', '#ffd400', '#ff7043', '#e53935', '#43a047', '#1e88e5', '#8e24aa', '#5d4037'];
    var color = colors[3], width = 14, drawn = false;
    var tools = el('div', { class: 'pad-tools' });
    colors.forEach(function (c, i) {
      var b = el('button', { type: 'button', class: 'swatch' + (i === 3 ? ' on' : ''), style: 'background:' + c, 'aria-label': ['흰색', '노랑', '주황', '빨강', '초록', '파랑', '보라', '갈색'][i] });
      b.addEventListener('click', function () { W.Sfx.tap(); color = c; tools.querySelectorAll('.swatch').forEach(function (x) { x.classList.remove('on'); }); b.classList.add('on'); });
      tools.appendChild(b);
    });
    tools.appendChild(button('굵게', function (e) { W.Sfx.tap(); width = width === 14 ? 30 : 14; e.currentTarget.textContent = width === 14 ? '굵게' : '가늘게'; }, 'small'));
    tools.appendChild(button('모두 지우기', function () { W.Sfx.tap(); paint(); drawn = false; }, 'small'));
    tools.appendChild(button(doneLabel || '다 그렸어요', function () {
      W.Sfx.done();
      var url = '';
      try {
        var s = document.createElement('canvas'), k = Math.min(1, 640 / canvas.width);
        s.width = Math.round(canvas.width * k); s.height = Math.round(canvas.height * k);
        s.getContext('2d').drawImage(canvas, 0, 0, s.width, s.height);
        url = s.toDataURL('image/jpeg', 0.7);
      } catch (e) { /* 무시 */ }
      onDone(url, drawn);
    }, 'big go'));
    wrap.appendChild(tools); wrap.appendChild(canvas);
    var g = null;
    function paint() { g.fillStyle = '#13294a'; g.fillRect(0, 0, canvas.width, canvas.height); }
    function size() {
      var r = canvas.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(300, Math.round(r.width * dpr)); canvas.height = Math.max(200, Math.round(r.height * dpr));
      g = canvas.getContext('2d'); g.lineCap = 'round'; g.lineJoin = 'round'; paint();
    }
    var last = null;
    function pos(e) { var r = canvas.getBoundingClientRect(), k = canvas.width / r.width; return [(e.clientX - r.left) * k, (e.clientY - r.top) * k]; }
    canvas.addEventListener('pointerdown', function (e) { canvas.setPointerCapture(e.pointerId); last = pos(e); dot(last); });
    canvas.addEventListener('pointermove', function (e) {
      if (!last) return; var p = pos(e);
      g.strokeStyle = color; g.lineWidth = width * (window.devicePixelRatio || 1);
      g.beginPath(); g.moveTo(last[0], last[1]); g.lineTo(p[0], p[1]); g.stroke(); last = p; drawn = true;
    });
    function dot(p) { g.fillStyle = color; g.beginPath(); g.arc(p[0], p[1], width * (window.devicePixelRatio || 1) / 2, 0, 7); g.fill(); drawn = true; }
    ['pointerup', 'pointercancel', 'pointerleave'].forEach(function (ev) { canvas.addEventListener(ev, function () { last = null; }); });
    setTimeout(size, 0);
    return wrap;
  }

  /* ======================================================================
   * 전자칠판: 함께 보는 화면(시작 → (1일차) 이름 짓기 → 오늘 낱말 → 이야기 → 그리기 → 나누기 → 끝)
   * ==================================================================== */
  function board() {
    var d = ctx.d, b = d.board || {};
    var sceneId = b.scene || ({ 1: 'sky', 2: 'snow' })[ctx.day] || 'classroom';
    var steps = [];
    /* 동화 영상이 있는 날(국어): 첫 화면이 바로 동화 화면이다(2026-12-14 교사 지시). 저절로 틀지 않고, 트는 동안 눈송이 소리를 내지 않는다 */
    var hasVideo = !!(b.video && b.video.id), videoOn = false;
    if (hasVideo) steps.push({ label: '동화 보기', kind: 'video', lines: b.open, signal: true });
    else steps.push({ label: '시작', scene: 'classroom', pose: b.pose || 'hello', lines: b.open, signal: true });
    var lesson = ctx.s + '/' + ctx.day;
    var saved = history.state && history.state.lesson === lesson ? history.state : null;
    var includeName = saved ? saved.includeName : ctx.day === 1 && !W.Character.named();
    if (includeName) steps.push({ label: '이름 짓기', kind: 'name', scene: 'classroom', pose: 'wonder' });
    if ((d.words || []).length) steps.push({ label: '오늘 낱말', kind: 'words', pose: 'happy' });
    (b.story || []).forEach(function (line, i) { steps.push({ label: '이야기 ' + (i + 1), scene: sceneId, pose: i === 0 ? (b.pose || 'hello') : (i % 2 ? 'wonder' : 'happy'), lines: [line], caption: true }); });
    /* 함께하기(2026-12-14 전체 구성): 설명 화면(lines)과 함께 푸는 문제(문제 → 생각해 보세요 → 방법 한 단계씩 → 답과 까닭) */
    (b.together || []).forEach(function (t, n) {
      var name = t.title || ('함께하기 ' + (n + 1));
      if (t.q == null) { steps.push({ label: name, kind: 'together', t: t, phase: 'learn' }); return; }
      /* 정답이 늘 첫 보기로 나오지 않게 자리를 옮긴다. 다시 열어도 같은 차례가 되게 일차와 문제 번호로 정한다 */
      if (t.choices) {
        var ans = t.choices.filter(function (c) { return txt(c) === txt(t.answer); }), rest = t.choices.filter(function (c) { return txt(c) !== txt(t.answer); });
        rest.splice((n + ctx.day) % t.choices.length, 0, ans[0]);
        t = Object.assign({}, t, { choices: rest });
      }
      steps.push({ label: name + ' 문제', kind: 'together', t: t, phase: 'q' });
      (t.steps || []).forEach(function (x, k) { steps.push({ label: name + ' 방법 ' + (k + 1) + '/' + t.steps.length, kind: 'together', t: t, phase: 'step', k: k }); });
      steps.push({ label: name + ' 답', kind: 'together', t: t, phase: 'answer' });
    });
    if (b.draw) steps.push({ label: '그리기(하루 한 번)', kind: 'draw', pose: 'wonder' });
    if (b.share) steps.push({ label: '나누기', scene: 'classroom', pose: 'praise', lines: [b.share], caption: true, showAlbum: true });
    steps.push({ label: '끝', scene: 'night', pose: 'bye', lines: b.close, end: true, caption: true });

    var i = 0;
    var stage = el('main', { class: 'board-stage', id: 'stage' });
    var counter = el('span', { class: 'top-step' });
    var nav = el('nav', { class: 'board-nav', 'aria-label': '칠판 진행' }, [
      button('◀ 이전', function () { W.Sfx.tap(); if (i > 0) history.back(); }, 'nav-btn'),
      button('다시 듣기', function () { W.Sfx.tap(); play(steps[i]); }, 'nav-btn'),
      button('다음 ▶', function () { W.Sfx.next(); go(i + 1); }, 'nav-btn go')
    ]);
    ctx.root.appendChild(topBar([counter]));
    ctx.root.appendChild(stage);
    ctx.root.appendChild(nav);

    function charName() { return W.Character.named() ? W.Character.name() : '아기 눈송이'; }
    function sceneBox(st) {
      var box = el('div', { class: 'scene', html: window.WSChar.scene(st.scene || sceneId, st.pose, W.Character.named() ? W.Character.name() : '') });
      box.appendChild(el('div', { class: 'name-badge', text: charName() }));
      var gift = album().filter(function (x) { return x.gift; }).pop();
      if (gift && !st.showAlbum) box.appendChild(el('figure', { class: 'gift' }, [el('img', { src: gift.img, alt: '학생 A가 그린 선물' }), el('figcaption', { text: '선물' })]));
      return box;
    }
    /* before: 새 화면의 말보다 먼저 들려줄 문장(그림을 앨범에 넣은 뒤 눈송이 인사) */
    var closeVideo;
    function go(n, before) {
      if (n < 0 || n >= steps.length) return;
      history.pushState({ lesson: lesson, step: n, includeName: includeName }, '');
      showStep(n, before);
    }
    function showStep(n, before) {
      if (closeVideo) { closeVideo(); closeVideo = null; }
      W.stopSpeaking(); i = n; videoOn = false;
      var st = steps[i];
      counter.textContent = (i + 1) + ' / ' + steps.length + ' ' + st.label;
      stage.innerHTML = '';
      if (st.kind === 'words') renderWords(st);
      else if (st.kind === 'name') renderName(st);
      else if (st.kind === 'draw') renderDraw(st);
      else if (st.kind === 'video') renderVideo(st);
      else if (st.kind === 'together') renderTogether(st);
      else {
        stage.appendChild(sceneBox(st));
        if (st.caption && st.lines) stage.appendChild(el('p', { class: 'caption', text: st.lines.map(txt).join(' ') }));
        if (st.showAlbum) renderAlbumStrip();
        if (!st.caption && st.lines) stage.appendChild(el('p', { class: 'caption', text: st.lines.map(txt).join(' ') }));
      }
      play(st, before);
    }
    /* 신호음 뒤로 미룬 소리. 넘기거나 다시 들으면 취소해서 앞 화면 소리가 늦게 겹치지 않게 한다 */
    var laters = [];
    function later(fn, ms) { laters.push(setTimeout(fn, ms)); }
    function play(st, before) {
      laters.forEach(clearTimeout); laters = []; W.stopSpeaking();
      if (st.kind === 'words') { sayList([F.words].concat(d.words)); return; }
      if (st.kind === 'name') { W.Sfx.bell(); later(function () { sayList(F.naming.slice(0, 2), 'c'); }, 900); return; }
      if (st.kind === 'draw') { say(b.draw, 'c'); return; }
      if (st.kind === 'video' && videoOn) return;   /* 영상 소리와 겹치지 않게 */
      if (st.kind === 'together') {
        var t = st.t;
        if (st.phase === 'learn') sayList(t.lines);
        else if (st.phase === 'q') sayList((t.paras || []).concat([t.q], t.choices || [], [F.togetherThink]));
        else if (st.phase === 'step') say(t.steps[st.k]);
        else sayList([t.answer, t.why]);
        return;
      }
      if (st.signal) { W.Sound.start(); later(function () { W.Sfx.bell(); }, 700); later(function () { sayList(st.lines, 'c'); }, 1700); return; }
      var lines = (before || []).concat(st.lines || []);
      if (st.end) { sayList(lines, 'c').then(function () { W.Sound.end(); }); return; }
      sayList(lines, 'c');
    }
    function renderWords() {
      var g = el('div', { class: 'word-row' });
      (d.words || []).forEach(function (w) {
        g.appendChild(setLang(button(txt(w), function () { W.Sfx.pick(); say(w); }, 'word-card'), w));
      });
      stage.appendChild(el('div', { class: 'words-wrap' }, [el('div', { class: 'mini-char', html: window.WSChar.svg('happy') }), g]));
    }
    function renderName() {
      stage.appendChild(sceneBox({ scene: 'classroom', pose: 'wonder' }));
      var input = el('input', { type: 'text', class: 'name-input', maxlength: '12', 'aria-label': '눈송이 이름', placeholder: '학생 A가 지은 이름', autocomplete: 'off' });
      var form = el('div', { class: 'name-form' }, [
        el('p', { class: 'caption', text: '나는 아직 이름이 없어. 내 이름을 지어 줄래?' }),
        input,
        button('이 이름으로 정하기', function () {
          var v = input.value.trim(); if (!v) { input.focus(); return; }
          W.Character.setName(v); W.Sfx.done();
          stage.innerHTML = ''; stage.appendChild(sceneBox({ scene: 'classroom', pose: 'happy' }));
          stage.appendChild(el('p', { class: 'caption', text: '와, 고마워! 정말 마음에 들어.' }));
          say(F.naming[2], 'c');
        }, 'big go')
      ]);
      stage.appendChild(form);
    }
    function renderDraw() {
      var isGift = !album().some(function (x) { return x.gift; });
      stage.appendChild(el('p', { class: 'caption small', text: txt(b.draw) + (isGift ? ' (첫 그림은 눈송이에게 주는 선물이 돼요)' : '') }));
      stage.appendChild(drawPad(function (url, drawn) {
        if (url && drawn) addAlbum({ t: Date.now(), day: ctx.day, s: ctx.s, img: url, gift: isGift, who: 'A' });
        go(i + 1, [isGift ? F.gift[1] : F.drawDone]);
      }, '다 그렸어요(앨범에 넣기)'));
    }
    /* 영상 화면: 우리 단추로 틀기·멈추기·처음부터(센스리더로 재생기 안까지 들어가지 않아도 되게).
     * 영상이 안 열리면 「유튜브에서 열기」나 「우리 글 들려주기」(학생 A·B가 다시 볼 글을 안내 목소리로) */
    function renderVideo() {
      var v = b.video, playing = false, reading = false, readBtn = null;
      var origin = /^https?:$/.test(location.protocol) ? '&origin=' + encodeURIComponent(location.origin) : '';
      var frame = el('iframe', {
        class: 'story-video', title: '동화 영상: ' + v.title,
        src: 'https://www.youtube-nocookie.com/embed/' + v.id + '?enablejsapi=1&rel=0&playsinline=1' + origin,
        allow: 'autoplay; encrypted-media; picture-in-picture; fullscreen', referrerpolicy: 'strict-origin-when-cross-origin'
      });
      var host = new URL(frame.src).origin;
      var ready = false, pending = '', timer, probe;
      var appleTouch = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
      var status = el('p', { role: 'status', class: 'note' });
      function send(data) {
        if (frame.contentWindow) frame.contentWindow.postMessage(JSON.stringify(data), host);
      }
      function cmd(fn, args) { send({ event: 'command', func: fn, args: args || [] }); }
      function quiet() { laters.forEach(clearTimeout); laters = []; W.stopSpeaking(); reading = false; if (readBtn) readBtn.textContent = '우리 글 들려주기'; }
      function setPlaying(p) { playing = p; videoOn = p; toggle.textContent = p ? '동화 멈추기' : '동화 틀기'; }
      function cancelRequest() {
        clearTimeout(timer);
        pending = '';
        status.textContent = '';
      }
      function unavailable() {
        cancelRequest();
        cmd('pauseVideo');
        setPlaying(false);
        status.textContent = '이 화면에서 재생이 시작되지 않았어요. 영상 안의 재생 버튼이나 유튜브에서 열기를 눌러 주세요.';
      }
      function startMovie() {
        if (pending === 'restart') cmd('seekTo', [0, true]);
        cmd('playVideo');
      }
      function requestMovie(action) {
        quiet();
        cancelRequest();
        pending = action;
        status.textContent = '동화를 준비하고 있어요.';
        timer = setTimeout(unavailable, 10000);
        if (ready) startMovie();
        else listen();
      }
      function receive(event) {
        if (event.source !== frame.contentWindow || event.origin !== host) return;
        var data;
        try { data = JSON.parse(event.data); } catch (e) { return; }
        if (!data) return;
        if (!ready && (data.event === 'onReady' || data.event === 'initialDelivery')) {
          ready = true;
          clearInterval(probe);
          ['onStateChange', 'onError', 'onAutoplayBlocked'].forEach(function (name) {
            cmd('addEventListener', [name]);
          });
          if (pending) startMovie();
          return;
        }
        if (data.event === 'onError' || data.event === 'onAutoplayBlocked') {
          if (pending || playing) unavailable();
          return;
        }
        var state = data.event === 'onStateChange' ? data.info : data.info && data.info.playerState;
        if (state === 1) {
          if (!playing) quiet();
          cancelRequest();
          setPlaying(true);
        } else if (state === 0 || state === 2) setPlaying(false);
      }
      window.addEventListener('message', receive);
      function listen() {
        clearInterval(probe);
        var attempts = 0;
        probe = setInterval(function () {
          send({ event: 'listening', id: 'story' });
        if (++attempts >= 40) {
          clearInterval(probe);
        }
        }, 250);
      }
      listen();
      closeVideo = function () {
        clearInterval(probe);
        cancelRequest();
        window.removeEventListener('message', receive);
      };
      var toggle = button('동화 틀기', function () {
        if (playing) { cancelRequest(); cmd('pauseVideo'); }
        else requestMovie('play');
      }, 'big go');
      var restart = button('처음부터 다시', function () { requestMovie('restart'); }, 'big');
      var tx = (d.texts || [])[0];
      if (tx) readBtn = button('우리 글 들려주기', function () {
        if (reading) { quiet(); return; }
        cancelRequest(); quiet(); cmd('pauseVideo'); setPlaying(false);
        reading = true; readBtn.textContent = '우리 글 멈추기';
        sayList(tx.paras).then(function () { if (reading) { reading = false; readBtn.textContent = '우리 글 들려주기'; } });
      }, 'big');
      var link = el('a', { href: 'https://www.youtube.com/watch?v=' + v.id, target: '_blank', rel: 'noopener', class: 'big-link', text: '유튜브에서 열기' });
      stage.appendChild(el('h2', { class: 'video-title', text: '오늘의 동화 「' + v.title + '」' }));
      if (appleTouch) stage.appendChild(el('p', { class: 'note', text: '동영상 안의 재생 버튼을 눌러 주세요. 멈추거나 처음으로 돌릴 때도 동영상 안의 버튼을 사용해 주세요.' }));
      stage.appendChild(el('div', { class: 'video-wrap' }, [frame]));
      link.addEventListener('click', function () { cancelRequest(); quiet(); cmd('pauseVideo'); });
      stage.appendChild(el('div', { class: 'video-tools' }, appleTouch ? [readBtn, link] : [toggle, restart, readBtn, link]));
      stage.appendChild(status);
      if (tx) stage.appendChild(el('details', { class: 'video-text' }, [el('summary', { text: '우리 글 보기' })].concat(tx.paras.map(function (p) { return el('p', { class: 'para', text: txt(p) }); }))));
    }
    /* 함께하기 화면: 소리만 들어도 알 수 있게 화면 글과 읽는 말이 같다. 방법은 지금 단계까지 쌓아 보인다 */
    function renderTogether(st) {
      var t = st.t, box = el('section', { class: 'together' });
      box.appendChild(el('h2', { class: 'together-title', text: st.label }));
      function p(x, cls) { return setLang(el('p', { class: cls, text: txt(x) }), x); }
      if (st.phase === 'learn') (t.lines || []).forEach(function (x) { box.appendChild(p(x, 'para big-para')); });
      else {
        (t.paras || []).forEach(function (x) { box.appendChild(p(x, 'para')); });
        box.appendChild(p(t.q, 'q-text'));
        if (t.choices) box.appendChild(el('ol', { class: 'together-choices' }, t.choices.map(function (c) { return setLang(el('li', { text: txt(c) }), c); })));
        var upto = st.phase === 'step' ? st.k : (st.phase === 'answer' ? (t.steps || []).length - 1 : -1);
        if (upto >= 0) box.appendChild(el('ol', { class: 'together-steps' }, t.steps.slice(0, upto + 1).map(function (x, k) {
          return setLang(el('li', { class: k === upto && st.phase === 'step' ? 'now' : '', text: txt(x) }), x);
        })));
        if (st.phase === 'answer') box.appendChild(el('div', { class: 'together-answer' }, [p(t.answer, 'answer-line'), t.why ? p(t.why, 'why-line') : null]));
      }
      stage.appendChild(box);
    }
    function renderAlbumStrip() {
      var a = album().slice(-6);
      if (!a.length) return;
      var s = el('div', { class: 'album-strip', 'aria-label': '눈송이 앨범' });
      a.forEach(function (x) { s.appendChild(el('img', { src: x.img, alt: x.day + '일차 ' + SUBJ[x.s] + ' 그림' })); });
      stage.appendChild(s);
    }
    W.startGate('함께 시작하기', function () {
      var start = saved && steps[saved.step] ? saved.step : 0;
      history.replaceState({ lesson: lesson, step: start, includeName: includeName }, '');
      window.addEventListener('popstate', function (event) {
        var state = event.state;
        if (state && state.lesson === lesson && steps[state.step]) showStep(state.step);
      });
      showStep(start);
    });
  }

  /* ======================================================================
   * 교사 아이패드: 학생 C·D 차례. 교사가 들려주고 교사가 넘긴다.
   * ==================================================================== */
  function teacher() {
    var acts = ctx.d.teacher || [];
    if (acts.length && acts[0].kind) return teacherActs(acts);
    return teacherCards();
  }

  /* ======================================================================
   * 학생 C·D 활동(5차, reviews/CD회의_2026-12-14_결정.md). 하루 활동 4개, 둘째 뒤 쉬는 마디.
   * 교사용 글은 화면 글로만 두고 읽지 않는다. 학생 소리는 교사가 누를 때만 난다.
   * step: 칸을 누를 때마다 장면 한 단계(소리, 그림, 말). stop 이 있으면 「더」와 「그만」 두 칸.
   * choose: 왼쪽(노랑)·오른쪽(하늘색) 두 칸, 고른 쪽의 소리와 장면. 틀림 없음.
   * ==================================================================== */
  function teacherActs(acts) {
    /* 예전 play.html(scene.js 태그 없음)이 캐시에 남은 기기: 엔진 옆의 scene.js 를 직접 불러온다 */
    if (!window.WSScene) {
      var me = [].slice.call(document.scripts).filter(function (x) { return /shared\/engine\.js/.test(x.src); })[0];
      if (me) document.head.appendChild(el('script', { src: me.src.replace(/engine\.js.*$/, 'scene.js') }));
    }
    var ai = 0, k = 0, done = false, stopped = false, art = null, busy = false, busyTok = 0;
    var usePrompt = false, playing = false, playTok = 0, used = {}, restUsed = false, inRest = false;
    var session = Date.now().toString(36), pass = 1, passStart = Date.now();
    var stage = el('main', { class: 't-stage acts', id: 'stage' });
    var counter = el('span', { class: 'top-step' });
    /* 결과 글은 앱이 이미 소리로 읽으므로 자동 알림(status)으로 두지 않는다. 놓쳤을 때 탐색해 읽는 글 */
    var status = el('p', { class: 't-status' });
    var rest = null, timers = [];
    /* 이 화면에서 예약한 소리는 모두 모아 두었다가 쉬기·넘기기에서 한꺼번에 취소한다 */
    function later(fn, ms) { var id = setTimeout(function () { timers = timers.filter(function (x) { return x !== id; }); fn(); }, ms); timers.push(id); return id; }
    function quiet() { W.stopSpeaking(); timers.forEach(clearTimeout); timers = []; playing = false; playTok++; busy = false; busyTok++; syncPlay(); }
    var syncPlay = function () {};
    function toggleRest() {
      var bg = [stage, ctx.root.querySelector('nav.top')].filter(Boolean);
      if (rest) {
        rest.remove(); rest = null; W.Sfx.next();
        bg.forEach(function (x) { x.inert = false; x.removeAttribute('aria-hidden'); });
        var back = stage.querySelector('.t-rest') || stage.querySelector('.t-act-title'); if (back) back.focus();
        return;
      }
      quiet();
      /* 쉬는 동안 뒤 화면은 누를 수도, 스크린리더로 갈 수도 없게 */
      bg.forEach(function (x) { x.inert = true; x.setAttribute('aria-hidden', 'true'); });
      rest = el('div', { class: 'rest', role: 'dialog', 'aria-modal': 'true', 'aria-label': '잠깐 쉬기' }, [
        el('div', { class: 'rest-char', html: window.WSChar.svg('bye', { title: '쉬는 아기 눈송이' }) }),
        el('p', { text: '쉬는 시간이에요.' }),
        button('하던 활동으로 돌아가기', function () { toggleRest(); }, 'big go')
      ]);
      document.body.appendChild(rest);
      rest.querySelector('button').focus();
    }
    var menu = el('details', { class: 't-menu' });
    menu.appendChild(el('summary', { text: '메뉴' }));
    var promptBtn = button('학생 D 촉구로 들려주기: 꺼짐', function () {
      W.Sfx.tap(); usePrompt = !usePrompt; menu.open = false;
      promptBtn.textContent = '학생 D 촉구로 들려주기: ' + (usePrompt ? '켜짐' : '꺼짐');
      promptBtn.setAttribute('aria-pressed', String(usePrompt));
      syncPlay(); menu.querySelector('summary').focus();
    }, 'small t-prompt', { 'aria-pressed': 'false' });
    menu.appendChild(el('div', { class: 't-menu-list' }, [
      button('이 활동 소리와 결과 미리 듣기', function () { menu.open = false; menu.querySelector('summary').focus(); preview(); }, 'small t-preview'),
      promptBtn,
      button('◀ 이전 활동', function () { menu.open = false; W.Sfx.tap(); if (ai > 0) { ai--; open(); } }, 'small'),
      button('⏮ 처음 활동', function () { menu.open = false; W.Sfx.tap(); ai = 0; open(); }, 'small'),
      button('기록 보기', function () { quiet(); W.Sfx.tap(); setTimeout(function () { location.href = 'report.html'; }, 200); }, 'small'),
      button('처음 화면', goHome, 'small')
    ]));
    menu.addEventListener('toggle', function () { if (menu.open) W.Sfx.tap(); });
    ctx.root.appendChild(topBar([menu, counter], true));
    ctx.root.appendChild(stage);

    function act() { return acts[ai]; }
    function sceneBox() { return stage.querySelector('.t-scene'); }
    function drawArt(a, label) {
      art = a || art;
      var box = sceneBox(); if (!box) return;
      /* 기기에 예전 play.html 이 남아 scene.js 를 아직 못 읽었으면 그림만 건너뛴다(소리와 말은 그대로) */
      box.innerHTML = art && window.WSScene ? window.WSScene.svg(art, label || '') : '';
    }
    /* 칸 한 번 = 장면 소리, 그림, 말. 말이 끝나기 전 누름은 쌓지 않고 버린다 */
    function happen(stp) {
      if (busy) return false;
      busy = true; var tok = ++busyTok;
      used[ai] = true;
      var times = Math.max(1, Math.min(stp.times || 1, 6));
      W.Sfx.scene(stp.sfx);
      for (var j = 1; j < times; j++) later(function () { W.Sfx.scene(stp.sfx); }, j * 380);
      if (stp.art) drawArt(stp.art, txt(stp.say));
      status.textContent = txt(stp.say);
      later(function () {
        say(stp.say).then(function () { if (tok === busyTok) busy = false; });
      }, (times - 1) * 380);
      later(function () { if (tok === busyTok) busy = false; }, 12000);
      return true;
    }
    function preview() {
      quiet();
      var t = act();
      if (!t || inRest) { status.textContent = '활동 화면에서 쓸 수 있어요.'; return; }
      var list = t.kind === 'choose' ? (t.options || []) : (t.steps || []).concat(t.stop ? [{ sfx: '', say: t.stop.say }] : []);
      status.textContent = '미리 듣기: ' + (t.effect || '');
      var tok = busyTok;
      (function next(j) {
        if (j >= list.length || tok !== busyTok) return;
        var x = list[j];
        if (x.sfx) W.Sfx.scene(x.sfx);
        later(function () { if (tok !== busyTok) return; say(x.say).then(function () { if (tok === busyTok) later(function () { next(j + 1); }, 500); }); }, 300 + ((x.times || 1) - 1) * 380);
      })(0);
    }
    function padBtn(label, aria, fn, cls) {
      var b = el('button', { type: 'button', class: 't-pad ' + (cls || ''), 'aria-label': aria }, [el('span', { class: 't-pad-label', text: label })]);
      b.addEventListener('click', function () { W.unlock(); fn(b); });
      return b;
    }
    function guideLine(name, value) { return value ? el('p', {}, [el('strong', { text: name + ': ' }), txt(value)]) : null; }
    function open() {
      quiet();
      inRest = false;
      if (ai >= acts.length) return renderRecord();
      var t = act();
      k = 0; done = false; stopped = false; art = t.art || null;
      stage.innerHTML = ''; status.textContent = '';
      counter.textContent = '활동 ' + (ai + 1) + ' / ' + acts.length;
      var h = el('h2', { class: 't-act-title', tabindex: '-1', text: '활동 ' + (ai + 1) + '/' + acts.length + ' ' + t.title + (t.min ? ' (약 ' + t.min + '분)' : '') });
      stage.appendChild(h);
      var guide = el('section', { class: 't-guide', 'aria-label': '교사 안내' }, [
        guideLine('목적', t.goal), guideLine('누르면', t.effect),
        guideLine('학생 C에게', t.talkC), guideLine('학생 D에게', t.talkD)
      ]);
      var more = el('details', { class: 't-more' }, [el('summary', { text: '자세히(기대 반응, 다른 학생, 쉬운 단계, 한 걸음 더, 반응이 없을 때)' }),
        guideLine('학생 C 기대', t.expectC), guideLine('학생 D 기대', t.expectD), guideLine('다른 학생', t.other),
        guideLine('쉬운 단계', t.easy), guideLine('한 걸음 더', t.more), guideLine('반응이 없을 때', t.none)]);
      guide.appendChild(more);
      stage.appendChild(guide);
      stage.appendChild(el('div', { class: 't-scene', 'aria-hidden': 'true' }));
      drawArt(t.art || null);
      var pads = el('div', { class: 't-pads' });
      if (t.kind === 'choose') {
        (t.options || []).slice(0, 2).forEach(function (o, j) {
          pads.appendChild(padBtn(o.pad, o.pad, function () { happen(o); }, j ? 'right' : 'left'));
        });
      } else if (t.stop) {
        pads.appendChild(padBtn(t.pad, t.pad, function (b) {
          if (stopped && !busy) { stopped = false; k = 0; b.querySelector('.t-pad-label').textContent = t.pad; b.setAttribute('aria-label', t.pad); }
          if (!happen(t.steps[Math.min(k, t.steps.length - 1)])) return;
          k++;
          if (k >= t.steps.length) { b.querySelector('.t-pad-label').textContent = '마지막 장면 다시 듣기'; b.setAttribute('aria-label', '마지막 장면 다시 듣기'); }
        }, 'left'));
        pads.appendChild(padBtn(t.stop.pad || '그만', (t.stop.pad || '그만') + '. 끝 소리와 끝내는 말이 나와요', function () {
          if (busy) quiet();
          stopped = true; used[ai] = true; busy = true; var tok = ++busyTok;
          W.Sound.end(); status.textContent = txt(t.stop.say);
          later(function () { if (tok === busyTok) say(t.stop.say).then(function () { if (tok === busyTok) busy = false; }); }, 500);
        }, 'right'));
      } else {
        var one = padBtn(t.pad, t.pad, function (b) {
          if (done) {
            if (busy) return;
            k = 0; done = false; W.Sfx.next(); drawArt(t.art);
            b.querySelector('.t-pad-label').textContent = t.pad; b.setAttribute('aria-label', t.pad); b.classList.remove('again');
            status.textContent = '처음 단계로 돌아왔어요.';
            return;
          }
          if (!happen(t.steps[k])) return;
          k++;
          if (k >= t.steps.length) {
            done = true;
            b.querySelector('.t-pad-label').textContent = '처음부터 한 번 더';
            b.setAttribute('aria-label', '처음부터 한 번 더. 그림이 처음으로 돌아가요');
            b.classList.add('again');   /* 학생 C: 끝난 칸은 흰 바탕 점선 테로 달라 보이게 */
          }
        }, 'left');
        pads.appendChild(one);
      }
      stage.appendChild(pads);
      /* 무엇을 들려줄지 단추 이름으로 알 수 있게: 장면 / 학생 D 촉구 */
      function label() { return usePrompt && t.prompt ? '학생 D 촉구 들려주기' : '장면 들려주기'; }
      var playBtn = button(label(), function () {
        if (playing) { quiet(); return; }
        quiet(); W.Sound.start(); playing = true; playBtn.textContent = '멈추기';
        var tok = ++playTok, line = usePrompt && t.prompt ? t.prompt : t.model;
        /* 스크린리더가 단추 이름을 다 읽고 나서 시작(0.8초) */
        later(function () {
          if (tok !== playTok) return;
          say(line).then(function () { if (tok === playTok) { playing = false; playBtn.textContent = label(); } });
        }, 800);
      }, 't-btn t-play');
      syncPlay = function () { if (!playing) playBtn.textContent = label(); };
      var last = ai === acts.length - 1;
      stage.appendChild(el('div', { class: 't-buttons three' }, [
        playBtn,
        button('잠깐 쉬기', function () { toggleRest(); }, 't-btn t-rest'),
        button(last ? '마치고 기록하기' : '다음 활동', function () {
          W.Sfx.next();
          if (t.rest && !last) return restBreak();
          ai++; open();
        }, 't-btn go')
      ]));
      stage.appendChild(status);
      h.focus();
    }
    /* 둘째 활동 뒤 쉬는 마디: 소리 없이 약 2분. 교사가 끝낸다 */
    function restBreak() {
      quiet(); inRest = true; restUsed = true;
      stage.innerHTML = '';
      counter.textContent = '쉬는 마디';
      var h = el('h2', { class: 't-act-title', tabindex: '-1', text: '쉬는 마디 (약 2분)' });
      stage.appendChild(h);
      stage.appendChild(el('section', { class: 't-guide' }, [
        el('p', { text: '소리를 내지 않고 쉬어요. 이 동안 학생 A·B 기기를 잠깐 볼 수 있어요. 학생이 쉬기를 더 원하면 더 쉬어도 돼요.' })
      ]));
      stage.appendChild(el('div', { class: 't-scene rest-scene', 'aria-hidden': 'true', html: window.WSChar.svg('bye', { title: '' }) }));
      stage.appendChild(button('쉬는 마디 끝내기', function () { W.Sfx.next(); ai++; open(); }, 'big go t-rest-end'));
      h.focus();
    }
    var RESULTS = ['스스로 참여함', '듣고 따라 함', '손 잡아 함께 함', '쉬고 싶어 함', '반응 없음'];
    function renderRecord() {
      quiet();
      counter.textContent = '기록';
      W.Sound.end();
      stage.innerHTML = '';
      var picked = { C: '', D: '' }, note = { C: null, D: null };
      var names = acts.filter(function (x, j) { return used[j]; }).map(function (x) { return x.title; });
      var mins = Math.max(1, Math.round((Date.now() - passStart) / 60000));
      var together = '한 활동: ' + (names.length ? names.join(', ') : '없음') + (restUsed ? '. 쉬는 마디 씀' : '') + '. 약 ' + mins + '분';
      var h = el('h2', { class: 'rec-title', tabindex: '-1', text: '오늘 활동 기록 (학생 C·D)' });
      stage.appendChild(h);
      stage.appendChild(el('p', { class: 't-frame', text: together + '. 학생마다 오늘 모습에 가장 가까운 것을 하나 골라요. 따라 말한 것은 이해한 것과 같지 않아요. 오늘 함께하지 않은 학생은 고르지 않아요.' }));
      ['C', 'D'].forEach(function (id) {
        var g = el('div', { class: 'rec-row', role: 'group', 'aria-label': '학생 ' + id });
        g.appendChild(el('span', { class: 'rec-who', text: '학생 ' + id }));
        RESULTS.forEach(function (r) {
          var b = button(r, function () {
            W.Sfx.pick(); picked[id] = r;
            g.querySelectorAll('.rec-btn').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
            b.setAttribute('aria-pressed', 'true');
          }, 'rec-btn', { 'aria-pressed': 'false' });
          g.appendChild(b);
        });
        note[id] = el('input', { type: 'text', class: 'rec-note', maxlength: '80', 'aria-label': '학생 ' + id + ' 메모(선택). 이름·학교명은 쓰지 않아요', placeholder: '메모(이름·학교명 쓰지 않기)' });
        g.appendChild(note[id]);
        stage.appendChild(g);
      });
      var st = el('p', { class: 'rec-status', role: 'status' });
      stage.appendChild(button('기록 저장', function () {
        var n = 0, bad = 0;
        ['C', 'D'].forEach(function (id) {
          if (!picked[id]) return;
          var r = W.Log.record({
            id: session + '-' + pass + '-' + id, subject: ctx.s, day: ctx.day, device: ctx.who, student: id, item: '학생 C·D 활동',
            type: '학생 C·D 활동(' + acts.length + '개)', tries: '', hint: '', result: picked[id], sec: '', round: pass,
            note: (together + (note[id].value ? '. ' + note[id].value : '')).slice(0, 200)
          });
          n++; if (!r.saved) bad++;
        });
        W.Sfx.done();
        st.textContent = bad ? '기기 저장 공간이 모자라 기록을 저장하지 못했어요. 처음 화면 「수행 기록」에서 시트로 보낸 뒤 기기 기록을 지우고 다시 저장해 주세요.' : (n ? '저장했어요.' : '고른 것이 없어 저장하지 않았어요.');
      }, 'big go'));
      stage.appendChild(button('처음 활동부터 한 번 더', function () { W.Sfx.next(); ai = 0; pass++; used = {}; restUsed = false; passStart = Date.now(); open(); }, 'big'));
      stage.appendChild(st);
      h.focus();
    }
    W.startGate('학생 C·D 활동 시작하기', function () { W.Sound.start(); open(); });
  }

  /* 옛 카드(낱말 따라 말하기). 3~10일차 자료가 아직 이 모양이다 */
  function teacherCards() {
    /* 2026-12-14 교사 지시: 카드에서 늘 보이는 단추는 두드리기 칸 빼고 넷(들려주기, 칭찬, 다음, 메뉴).
     * 들려주기는 늘 모델. 메뉴에서 「학생 D 촉구로 들려주기」를 켜면 촉구. 소리가 나는 동안 다시 누르면 멈춘다.
     * 학생 C 틀은 녹음하지 않고 교사가 직접 말한다(화면 글). 회의 결정: reviews/회의_2026-12-14_결정.md 1절 다.
     * 기록은 카드마다 누르지 않는다. 엔진이 들려주기·두드리기 횟수와 시간을 모으고, 끝 화면에서 C·D를 한 번씩 고른다. */
    var list = ctx.d.teacher || [];
    var i = 0, praiseN = 0;
    var session = Date.now().toString(36), pass = 1, cards = {}, passStart = Date.now(), usePrompt = false, playing = false, playTok = 0;
    var stage = el('main', { class: 't-stage', id: 'stage' });
    var counter = el('span', { class: 'top-step' });
    /* 잠깐 쉬어요: 모든 소리를 멈추고 조용한 쉬기 화면. 다시 누르면 하던 카드로 */
    var rest = null;
    function toggleRest() {
      if (rest) { rest.remove(); rest = null; W.Sfx.next(); return; }
      W.stopSpeaking();
      rest = el('div', { class: 'rest', role: 'dialog', 'aria-label': '쉬는 시간' }, [
        el('div', { class: 'rest-char', html: window.WSChar.svg('bye', { title: '쉬는 아기 눈송이' }) }),
        el('p', { text: '쉬는 시간이에요.' }),
        button('다시 시작하기', function () { toggleRest(); }, 'big go')
      ]);
      document.body.appendChild(rest);
      rest.querySelector('button').focus();
    }
    /* 메뉴: 자주 쓰지 않는 것을 접어 둔다 */
    var menu = el('details', { class: 't-menu' });
    menu.appendChild(el('summary', { text: '메뉴' }));
    var promptBtn = button('학생 D 촉구로 들려주기: 꺼짐', function () {
      W.Sfx.tap(); usePrompt = !usePrompt; menu.open = false;
      promptBtn.textContent = '학생 D 촉구로 들려주기: ' + (usePrompt ? '켜짐' : '꺼짐');
      promptBtn.setAttribute('aria-pressed', String(usePrompt));
      if (i < list.length) render();
    }, 'small', { 'aria-pressed': 'false' });
    menu.appendChild(el('div', { class: 't-menu-list' }, [
      button('잠깐 쉬어요', function () { menu.open = false; toggleRest(); }, 'small'),
      promptBtn,
      button('◀ 이전 카드', function () { menu.open = false; W.Sfx.tap(); if (i > 0) { i--; render(); } }, 'small'),
      button('⏮ 처음 카드', function () { menu.open = false; W.Sfx.tap(); i = 0; render(); }, 'small'),
      button('기록 보기', function () { W.stopSpeaking(); W.Sfx.tap(); setTimeout(function () { location.href = 'report.html'; }, 200); }, 'small'),
      button('처음 화면', goHome, 'small')
    ]));
    menu.addEventListener('toggle', function () { if (menu.open) W.Sfx.tap(); });
    ctx.root.appendChild(topBar([menu, counter], true));
    ctx.root.appendChild(stage);

    function cardOf() { return cards[pass + '-' + i] || (cards[pass + '-' + i] = { plays: 0, taps: 0 }); }
    function render() {
      W.stopSpeaking(); playing = false;
      stage.innerHTML = '';
      if (i >= list.length) return renderRecord();
      var t = list[i], card = cardOf();
      counter.textContent = (i + 1) + ' / ' + list.length;
      var dots = el('div', { class: 'dots', 'aria-hidden': 'true' });
      for (var k = 0; k < (t.taps || 0); k++) dots.appendChild(el('span', { class: 'dot' }));
      var lit = 0;
      /* 두드리기 칸: 누를 때마다 북소리와 점 하나. 정해진 횟수를 채워야 넘어가는 구조는 없다 */
      var pad = el('button', { type: 'button', class: 't-pad', 'aria-label': '두드리기 칸. 학생 손을 잡고 함께 짚어요' }, [
        setLang(el('span', { class: 't-model', text: txt(t.model) }), t.model), dots
      ]);
      pad.addEventListener('click', function () {
        W.unlock(); card.taps++; W.Sfx.drum();
        var ds = dots.querySelectorAll('.dot');
        if (!ds.length) return;
        if (lit >= ds.length) { ds.forEach(function (x) { x.classList.remove('on'); }); lit = 0; }
        ds[lit++].classList.add('on');
      });
      var label = usePrompt && t.prompt ? '들려주기(D 촉구)' : '들려주기';
      var playBtn = button(label, function () {
        if (playing) { W.stopSpeaking(); playing = false; playBtn.textContent = label; return; }   /* 소리가 나는 동안 누르면 멈춤 */
        W.Sfx.tap(); card.plays++;
        playing = true; playBtn.textContent = '멈추기';
        var tok = ++playTok;
        say(usePrompt && t.prompt ? t.prompt : t.model).then(function () { if (tok === playTok) { playing = false; playBtn.textContent = label; } });
      }, 't-btn');
      var row = el('div', { class: 't-buttons three' }, [
        playBtn,
        button('칭찬', function () { var pl = ctx.s === 'en' ? F.praiseEn : F.praise; W.Sfx.right(); say(pl[praiseN++ % pl.length]); }, 't-btn praise'),
        button(i === list.length - 1 ? '끝내기 ▶' : '다음 ▶', function () { W.Sfx.next(); i++; render(); }, 't-btn go')
      ]);
      stage.appendChild(pad); stage.appendChild(row);
      if (t.frame) stage.appendChild(el('p', { class: 't-frame', text: '학생 C 틀(선생님이 직접 말하기): ' + txt(t.frame) }));
    }
    /* 최종안 2절: 학생 C 의 틀 따라 말하기를 이해로 뭉뚱그리지 않고 실제 모습대로 */
    var RESULTS = ['낱말만 말함', '틀 따라 말함', '손 잡아 함께 함', '반응 없음'];
    function renderRecord() {
      counter.textContent = '기록';
      W.Sound.end();
      var picked = { C: '', D: '' }, note = { C: null, D: null };
      var plays = 0, taps = 0;
      Object.keys(cards).forEach(function (k) { if (k.indexOf(pass + '-') === 0) { plays += cards[k].plays; taps += cards[k].taps; } });
      var secs = Math.round((Date.now() - passStart) / 100) / 10;
      stage.appendChild(el('h2', { class: 'rec-title', text: '오늘 차례 기록 (학생 C·D)' }));
      var together = '함께 한 차례: 카드 ' + list.length + '장, 들려주기 ' + plays + '번, 두드리기 ' + taps + '번, ' + Math.max(1, Math.round(secs / 60)) + '분';
      stage.appendChild(el('p', { class: 't-frame', text: together + '. 학생마다 오늘 모습에 가장 가까운 것을 하나 골라요. 오늘 함께하지 않은 학생은 고르지 않아요.' }));
      ['C', 'D'].forEach(function (id) {
        var g = el('div', { class: 'rec-row', role: 'group', 'aria-label': '학생 ' + id });
        g.appendChild(el('span', { class: 'rec-who', text: '학생 ' + id }));
        RESULTS.forEach(function (r) {
          var b = button(r, function () {
            W.Sfx.pick(); picked[id] = r;
            g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
            b.setAttribute('aria-pressed', 'true');
          }, 'rec-btn', { 'aria-pressed': 'false' });
          g.appendChild(b);
        });
        note[id] = el('input', { type: 'text', class: 'rec-note', maxlength: '100', 'aria-label': '학생 ' + id + ' 메모(선택). 이름·학교명은 쓰지 않아요', placeholder: '메모(이름·학교명 쓰지 않기)' });
        g.appendChild(note[id]);
        stage.appendChild(g);
      });
      var status = el('p', { class: 'rec-status', role: 'status' });
      var saveBtn = button('기록 저장', function () {
        var n = 0, bad = 0;
        ['C', 'D'].forEach(function (id) {
          if (!picked[id]) return;
          var r = W.Log.record({
            id: session + '-' + pass + '-' + id, subject: ctx.s, day: ctx.day, device: ctx.who, student: id, item: '교사 차례',
            /* C·D 가 함께 한 횟수·시간은 개인 값으로 복사하지 않고 메모에만 남긴다(회의 결정) */
            type: '교사 차례(' + list.length + '장)', tries: '', hint: '', result: picked[id], sec: '', round: pass,
            note: together + (note[id].value ? '. ' + note[id].value : '')
          });
          n++; if (!r.saved) bad++;
        });
        W.Sfx.done();
        status.textContent = bad ? '기기 저장 공간이 모자라 기록을 저장하지 못했어요. 처음 화면 「수행 기록」에서 시트로 보낸 뒤 기기 기록을 지우고 다시 저장해 주세요.' : (n ? '저장했어요.' : '고른 것이 없어 저장하지 않았어요.');
      }, 'big go');
      stage.appendChild(saveBtn);
      stage.appendChild(el('p', { class: 't-frame', text: '학생 C 친구 칭찬 차례: 선생님이 「친구한테 뭐라고 해?」 하고 물어 학생 C가 친구에게 칭찬하게 해요.' }));
      stage.appendChild(button('처음부터 한 번 더', function () { W.Sfx.next(); i = 0; pass++; passStart = Date.now(); render(); }, 'big'));
      stage.appendChild(status);
    }
    W.startGate('교사 차례 시작하기', function () { W.Sound.start(); render(); });
  }

  /* ======================================================================
   * 학생 A(아이패드) · 학생 B(아이폰 VoiceOver): 문항 풀기
   * ==================================================================== */
  function solo(who) {
    var isB = who === 'B';
    if (isB) { W.Sfx.setScale(0.55); document.body.classList.add('who-b'); }
    /* extra:true 는 「더 풀기」(빨리 끝난 학생용). 기본 차례에서는 빼고, 끝 화면의 단추로 푼다 */
    var mainItems = (ctx.d[who] || []).filter(function (x) { return !x.extra; });
    var extras = (ctx.d[who] || []).filter(function (x) { return x.extra; });
    var items = mainItems.slice(), inExtra = false;
    var i = 0, round = 1;
    var main = el('main', { class: 'solo', id: 'stage' });
    var counter = el('span', { class: 'top-step' });
    ctx.root.appendChild(topBar([counter]));
    ctx.root.appendChild(main);
    var status = null;

    /* 수행 기록: 문제 화면이 열린 때부터 끝날 때까지. 시도 횟수, 힌트·한 글자씩 듣기, 걸린 시간(초) */
    var session = Date.now().toString(36), cur = null;
    var TYPE_NAME = { choice: '고르기', build: '문장 만들기', draw: '그리기', type: '자판 치기' };
    function log(it, result, note) {
      if (!cur || cur.logged) return;
      cur.logged = true;
      /* 문제번호는 자료에 적힌 원래 순번(섞어도 같은 문제는 같은 번호). 섞은 판에서는 몇 번째로 나왔는지 메모에 덧붙인다. */
      var orig = qNum(ctx.d[who] || [], it) || qNum(items, it);
      var shownNo = qNum(items, it);
      if (orig !== shownNo) note = (note ? note + '. ' : '') + '섞어서 ' + shownNo + '번째';
      W.Log.record({
        id: session + '-' + who + '-' + round + '-' + orig, subject: ctx.s, day: ctx.day, device: ctx.who, student: who, item: orig,
        type: TYPE_NAME[it.type] || it.type, tries: cur.tries, hint: cur.hint, spell: it.type === 'type' ? cur.spell : '',
        result: result, sec: Math.round((Date.now() - cur.start) / 100) / 10, round: round, note: note || ''
      });
    }
    function questionText(it) { return it.q != null ? txt(it.q) : [].concat(it.say || []).map(txt).join(' '); }
    /* 읽어 줄 말: say 는 글자열, {text, lang}, 또는 그 배열(한국어 안내와 영어 문장을 섞을 때) */
    function sayParts(it) { return [].concat(it.say != null ? it.say : (it.q != null ? it.q : [])); }
    /* 문제 번호는 글 읽기 화면(read)을 빼고 센다 */
    function qNum(list, it) { var n = 0; for (var k = 0; k < list.length; k++) { if (list[k].type !== 'read') n++; if (list[k] === it) return list[k].type === 'read' ? 0 : n; } return 0; }
    /* 화면의 문제 수는 글 읽기와 그리기를 빼고 센다(그리기는 시간이 남을 때 하는 활동) */
    function qTotal() { return items.filter(function (x) { return x.type !== 'read' && x.type !== 'draw'; }).length; }
    function hintsOf(it) { return Array.isArray(it.hint) ? it.hint.filter(Boolean) : (it.hint ? [it.hint] : []); }
    function textOf(it) { var t = ctx.d.texts || []; return t[it.text || 0] || null; }

    /* 글 읽기: 한 화면에 한 문단. 단추는 「이 문단 듣기」와 「다음 문단」 둘(학생 B 는 VoiceOver 가 글을 읽고, 녹음은 단추로만).
     * box: 그려 넣을 곳, start: 처음 문단, done: 마지막 뒤에 할 일, doneLabel: 마지막 단추 글 */
    function reader(box, tx, start, done, doneLabel) {
      var k = start || 0;
      function page() {
        W.stopSpeaking();
        box.innerHTML = '';
        var h = el('h2', { class: 'q-num', tabindex: '-1', text: (tx.kind ? tx.kind + ' ' : '') + '「' + tx.title + '」 ' + (k + 1) + ' / ' + tx.paras.length + ' 문단' });
        box.appendChild(h);
        box.appendChild(setLang(el('p', { class: 'para' + (isB ? '' : ' big-para'), text: txt(tx.paras[k]) }), tx.paras[k]));
        var last = k === tx.paras.length - 1;
        box.appendChild(el('div', { class: 'read-tools' }, [
          button('이 문단 듣기', function () { W.Sfx.tap(); say(tx.paras[k]); }, 'listen'),
          button(last ? doneLabel : '다음 문단', function () { W.Sfx.next(); if (last) done(); else { k++; page(); } }, 'big go next-btn')
        ]));
        if (isB) h.focus();
      }
      page();
    }
    function renderRead(it) {
      var tx = textOf(it);
      if (!tx || !tx.paras || !tx.paras.length) { i++; render(); return; }
      cur = null;
      counter.textContent = '글 읽기';
      reader(main, tx, 0, function () { i++; render(); }, '문제 풀기');
    }
    /* 문제 화면에서 「글 다시 보기」: 문제 화면은 그대로 두고 위에 덮어 보인다(시간·시도 기록이 이어진다) */
    function rereadBtn(it) {
      var tx = textOf(it);
      if (it.text == null || !tx) return null;
      return button('글 다시 보기', function () {
        W.Sfx.tap();
        var kids = Array.prototype.slice.call(main.children);
        kids.forEach(function (n) { n.hidden = true; });
        var box = el('section', { class: 'reread', 'aria-label': '글 다시 보기' });
        main.appendChild(box);
        reader(box, tx, 0, function () {
          W.stopSpeaking(); box.remove(); kids.forEach(function (n) { n.hidden = false; });
          var h = main.querySelector('.q-num'); if (h) h.focus();
        }, '문제로 돌아가기');
      }, 'listen');
    }
    /* 두 번째 힌트 때 근거 문단을 문제 아래에 띄운다(단추 하나) */
    function showEvidence(it, area) {
      /* 문제에 딸린 지문은 이미 보이므로 근거 문단만 강조한다(다른 조건은 그대로) */
      if (it.paras && it.para != null) {
        var lp = main.querySelectorAll('.lead .para')[it.para];
        if (lp) { lp.classList.add('hl'); }
        if (lp && !main.querySelector('.evidence')) main.appendChild(el('div', { class: 'evidence' }, [
          el('p', { class: 'evidence-label', text: '위 ' + (it.para + 1) + '번째 문단을 다시 살펴보세요.' }),
          button('이 문단 듣기', function () { W.Sfx.tap(); say(it.paras[it.para]); }, 'listen')
        ]));
        return;
      }
      var paras = it.paras || (it.text != null && textOf(it) ? textOf(it).paras : null);
      if (it.para == null || !paras || !paras[it.para] || main.querySelector('.evidence')) return;
      var para = paras[it.para];
      /* 힌트 글(.fb) 아래에 둔다: 힌트 글이 화면 아래로 밀려나지 않게 */
      main.appendChild(el('div', { class: 'evidence' }, [
        el('p', { class: 'evidence-label', text: (it.para + 1) + '문단을 다시 살펴보세요.' }),
        setLang(el('p', { class: 'para', text: txt(para) }), para),
        button('이 문단 듣기', function () { W.Sfx.tap(); say(para); }, 'listen')
      ]));
    }
    function nextBtn() {
      var b = button(i === items.length - 1 ? '다 했어요' : '다음 문제', function () { W.Sfx.next(); i++; render(); }, 'big go next-btn');
      return b;
    }
    /* 피드백 소리 뒤 다음 단추로 초점(VoiceOver 낭독과 겹치지 않게) */
    var buddy = null;
    function cheer() { if (buddy) buddy.innerHTML = window.WSChar.svg('happy'); }
    /* 피드백: 화면에 쓰는 글과 소리로 읽는 문장을 같은 조각으로 만든다(조각은 모두 자료나 FIXED 의 글자 그대로) */
    function feedback(parts) {
      parts = parts.filter(function (x) { return x != null && txt(x).trim(); });
      status.textContent = parts.map(txt).join(' ');
      return sayList(parts);
    }
    function finish(it, result, area, shown, note) {
      cheer();
      var nb = nextBtn(); area.appendChild(nb);
      log(it, result, note);
      return feedback([F.right[(i + round) % 2], shown]).then(function () { if (isB) nb.focus(); });
    }

    function render() {
      W.stopSpeaking();
      main.innerHTML = '';
      if (i >= items.length) return renderDone();
      var it = items[i];
      if (it.type === 'read') return renderRead(it);
      if (isB && it.type === 'draw') { i++; render(); return; }
      cur = { start: Date.now(), tries: 0, hint: false, spell: false, logged: false };
      main.setAttribute('data-item', String((ctx.d[who] || []).indexOf(it)));   /* 시험 장치용: 자료 속 문항 위치 */
      var no = qNum(items, it) - items.slice(0, i).filter(function (x) { return x.type === 'draw'; }).length;
      var head = it.type === 'draw' ? '그리기(시간이 남을 때)' : (inExtra ? '더 풀기 ' : '문제 ') + no + ' / ' + qTotal();
      counter.textContent = it.type === 'draw' ? '그리기' : no + ' / ' + qTotal();
      var h = el('h2', { class: 'q-num', tabindex: '-1', text: head });
      var q = setLang(el('p', { class: 'q-text', text: questionText(it) }), it.q != null ? it.q : (Array.isArray(it.say) ? null : it.say));
      /* 문제에 딸린 짧은 지문(수학 상황 등): 문제 위에 문단으로 보이고, 「문제 듣기」가 지문부터 읽는다 */
      var lead = (it.paras || []).length ? el('div', { class: 'lead' }, it.paras.map(function (x) { return setLang(el('p', { class: 'para' + (isB ? '' : ' big-para'), text: txt(x) }), x); })) : null;
      var listen = button(isB ? '문제 듣기' : '🔊 듣기', function () { W.Sfx.tap(); sayList((it.paras || []).concat(sayParts(it))); }, 'listen');
      if (!isB) listen.setAttribute('aria-label', '문제 듣기');
      if (!isB) { buddy = el('div', { class: 'buddy', 'aria-hidden': 'true', html: window.WSChar.svg('wonder') }); main.appendChild(buddy); }
      main.appendChild(h); if (lead) main.appendChild(lead); main.appendChild(q);
      var rr = rereadBtn(it);
      main.appendChild(rr ? el('div', { class: 'read-tools' }, [listen, rr]) : listen);
      var area = el('div', { class: 'answer-area' });
      main.appendChild(area);
      status = el('p', { class: 'fb' });
      if (it.type === 'choice') choice(it, area);
      else if (it.type === 'build') build(it, area);
      else if (it.type === 'draw' && !isB) drawItem(it, area);
      else if (it.type === 'type') typeItem(it, area);
      else { i++; render(); return; }
      main.appendChild(status);
      if (isB) h.focus();
    }

    function choice(it, area) {
      var tries = 0, done = false, hints = hintsOf(it), maxWrong = hints.length >= 2 ? 3 : 2;
      var list = el('div', { class: 'choices' + (isB ? ' list' : ' n' + Math.min(4, it.choices.length)) });
      W.shuffle(it.choices).forEach(function (c) {
        var b = setLang(button(txt(c), function () {
          if (done || b.classList.contains('soft')) return;
          cur.tries++;
          if (norm(txt(c)) === norm(txt(it.answer))) {
            done = true; W.Sfx.right(); b.classList.add('right');
            finish(it, tries === 0 ? '스스로 맞음' : '힌트 듣고 맞음', area, c);
          } else {
            tries++; W.Sfx.think(); b.classList.add('soft'); b.setAttribute('aria-disabled', 'true');
            if (tries === 1) { if (hints[0]) cur.hint = true; feedback([F.think, hints[0]]); }
            else if (tries < maxWrong) { cur.hint = true; showEvidence(it, area); feedback([F.more, hints[1]]); }
            else {
              done = true;
              var right = Array.prototype.filter.call(list.children, function (x) { return norm(x.textContent) === norm(txt(it.answer)); })[0];
              if (right) right.classList.add('right', 'show');
              var nb = nextBtn(); area.appendChild(nb);
              log(it, '정답 보고 함');
              feedback([F.answerIs, it.answer]).then(function () { if (isB) nb.focus(); });
            }
          }
        }, 'choice'), c);
        list.appendChild(b);
      });
      area.appendChild(list);
    }

    function build(it, area) {
      var blocks = it.blocks || [], k = 0, miss = 0, helped = false, shown = false, hints = hintsOf(it), step = 0;
      var line = el('div', { class: 'build-line', 'aria-label': '만든 문장' });
      blocks.forEach(function () { line.appendChild(el('span', { class: 'slot', text: '　' })); });
      var pool = el('div', { class: 'choices' + (isB ? ' list' : ' pool') });
      W.shuffle(blocks.map(function (b, n) { return { b: b, n: n }; })).forEach(function (o) {
        var btn = setLang(button(txt(o.b), function () {
          if (btn.disabled) return;
          if (norm(txt(o.b)) === norm(txt(blocks[k]))) {
            W.Sfx.place();
            line.children[k].textContent = txt(o.b); line.children[k].classList.add('on');
            btn.disabled = true; btn.classList.add('used'); k++; miss = 0;
            if (k === blocks.length) {
              W.Sfx.right();
              var nb = nextBtn(); area.appendChild(nb);
              /* 시도횟수 = 잘못 놓은 낱말 수 + 완성 1번. 다음 낱말을 알려 준 적이 있으면 「정답 보고 함」 */
              cur.tries++; cur.hint = helped;
              log(it, shown ? '정답 보고 함' : (helped ? '힌트 듣고 맞음' : '스스로 맞음'), shown ? '다음 낱말 듣고 완성' : '');
              /* 완성 문장: fullText(대소문자·문장부호를 바르게 쓴 글)와 fullSay(이어서 읽을 말)가 있으면 그것으로 */
              if (it.fullText) { line.innerHTML = ''; line.appendChild(setLang(el('span', { class: 'slot on full', text: txt(it.fullText) }), it.fullSay || it.fullText)); }
              feedback([F.builtOk].concat(it.fullSay ? [it.fullSay] : blocks)).then(function () { if (isB) nb.focus(); });
            } else {
              feedback([o.b]);   /* 놓은 낱말을 읽어 준다 */
            }
          } else {
            miss++; cur.tries++; W.Sfx.think(); helped = true;
            /* 힌트 배열이 있으면 문장 전체에서 첫 오답 힌트 1, 둘째 오답 힌트 2, 그다음부터 다음 낱말 알려 주기 */
            if (hints.length && step < hints.length) { cur.hint = true; feedback(step === 0 ? [F.think, hints[step++]] : [F.more, hints[step++]]); }
            else if (hints.length || miss >= 2) {
              var r = Array.prototype.filter.call(pool.children, function (x) { return !x.disabled && norm(x.textContent) === norm(txt(blocks[k])); })[0];
              if (r) r.classList.add('show');
              shown = true;
              feedback([F.nextBlock, blocks[k]]);
            } else feedback([F.think]);
          }
        }, 'choice block'), o.b);
        pool.appendChild(btn);
      });
      area.appendChild(line); area.appendChild(pool);
    }

    function drawItem(it, area) {
      area.appendChild(drawPad(function (url, drawn) {
        if (url && drawn) addAlbum({ t: Date.now(), day: ctx.day, s: ctx.s, img: url, gift: false, who: 'A' });
        area.innerHTML = '';
        if (url) area.appendChild(el('img', { class: 'drawn', src: url, alt: '내가 그린 그림' }));
        var nb = nextBtn(); area.appendChild(nb);
        cur.tries = 1;
        log(it, drawn ? '그림 그림' : '그리지 않고 넘어감');
        feedback([F.drawDone]);
      }));
    }

    function typeItem(it, area) {
      var tries = 0, helped = false, copy = false, done = false, hints = hintsOf(it);
      var ans = txt(it.answer), en = /^[a-z\s]+$/i.test(ans);
      /* 피드백에 쓰는 정답: answerSay(같은 낱말을 바르게 읽게 적어 둔 것)가 있으면 그것을 보여 주고 읽는다 */
      var shownAnswer = it.answerSay || it.answer;
      var input = el('input', {
        type: 'text', class: 'type-input', 'aria-label': '여기에 쳐요', autocomplete: 'off', autocorrect: 'off',
        autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'done', lang: en ? 'en' : 'ko', inputmode: en ? 'latin' : 'text'
      });
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); check(); } });
      var tools = el('div', { class: 'type-tools' }, [
        button('다시 듣기', function () { W.Sfx.tap(); sayList((it.paras || []).concat(sayParts(it))); }, 'tool'),
        it.spell ? button('한 글자씩 듣기', function () { W.Sfx.tap(); helped = true; cur.spell = true; feedback([it.spell]); }, 'tool') : null,
        it.first ? button('첫 글자 힌트', function () {
          W.Sfx.tap(); helped = true; cur.hint = true;
          var f = txt(it.first);
          if (!input.value) input.value = f.length < ans.length ? f : f.charAt(0);
          feedback([F.firstHint, it.first]);
        }, 'tool') : null
      ]);
      var ok = button('확인', function () { check(); }, 'big go');
      if (en) area.appendChild(el('p', { class: 'note', text: '영문 자판으로 바꿔서 쳐요.' }));
      area.appendChild(input); area.appendChild(tools); area.appendChild(ok);
      function check() {
        if (done) return;
        if (!input.value.trim()) { input.focus(); return; }
        cur.tries++;
        /* accept: 정답으로 함께 인정할 다른 표기(띄어쓰기는 norm 이 이미 무시한다) */
        if ([ans].concat(it.accept || []).some(function (a) { return norm(input.value) === norm(txt(a)); })) {
          done = true; W.Sfx.right(); ok.disabled = true;
          finish(it, copy ? '정답 보고 함' : (helped || tries ? '힌트 듣고 맞음' : '스스로 맞음'), area, shownAnswer, copy ? '정답 듣고 따라 침' : '');
          return;
        }
        tries++; W.Sfx.think();
        if (copy) {
          /* 따라 치기도 다르면 더 붙잡지 않고 넘어간다 */
          done = true; ok.disabled = true;
          var nb = nextBtn(); area.appendChild(nb); log(it, '정답 보고 함', '정답 듣고 넘어감');
          feedback([F.answerIs, shownAnswer, F.tryLater]).then(function () { if (isB) nb.focus(); });
        } else if (hints.length && tries <= hints.length) {
          /* 힌트 배열이 있는 문항(뜻 떠올려 치기 등): 힌트 1, 힌트 2 뒤에 정답 따라 치기 */
          cur.hint = true;
          feedback(tries === 1 ? [F.think, hints[0]] : [F.more, hints[tries - 1]]);
        } else if (!hints.length && tries === 1) {
          cur.hint = true; if (it.spell) cur.spell = true;
          feedback([F.think, it.spell].concat(it.spell ? [] : sayParts(it)));
        } else {
          copy = true; input.value = '';
          feedback([F.answerIs, shownAnswer, F.copy]).then(function () { input.focus(); });
        }
      }
    }

    function renderDone() {
      counter.textContent = '끝';
      W.Sfx.done();
      main.appendChild(el('div', { class: 'done-char', html: window.WSChar.svg('praise', { title: '칭찬하는 아기 눈송이' }) }));
      var h = el('h2', { class: 'q-num', tabindex: '-1', text: '다 했어요! 선생님을 기다려요.' });
      main.appendChild(h);
      main.appendChild(button('잠깐 쉬기', function () {
        W.Sfx.tap(); W.stopSpeaking();
        var r = el('div', { class: 'rest', role: 'dialog', 'aria-label': '쉬는 시간' }, [
          el('div', { class: 'rest-char', html: window.WSChar.svg('bye', { title: '쉬는 아기 눈송이' }) }),
          el('p', { text: '쉬는 시간이에요.' }),
          button('쉬기 끝', function () { W.Sfx.next(); r.remove(); h.focus(); }, 'big go')
        ]);
        document.body.appendChild(r); r.querySelector('button').focus();
      }, 'big'));
      if (extras.length && !inExtra) main.appendChild(button('더 풀기(' + extras.length + '문제)', function () { W.Sfx.next(); items = extras.slice(); inExtra = true; i = 0; render(); }, 'big go more-btn'));
      main.appendChild(button('한 번 더 하기(문제 섞어서)', function () { W.Sfx.next(); var rest = mainItems.filter(function (x) { return x.type !== 'read' && !(isB && x.type === 'draw'); });
        inExtra = false; items = mainItems.filter(function (x) { return x.type === 'read'; }).concat(W.shuffle(rest)); i = 0; round++; render(); feedback([F.again]); }, 'big'));
      say(F.allDone).then(function () { if (isB) h.focus(); });
    }

    W.startGate(isB ? '시작하기' : '시작하려면 누르세요', function () { render(); });
  }

  /* ---------- 들어가기 ---------- */
  function start() {
    var p = new URLSearchParams(location.search);
    var who = p.get('who') || W.Device.get();
    var s = p.get('s');
    var day = W.dayFromUrl();
    var all = self.WS_DAYS || {};
    ctx = { who: who, s: s, day: day, d: all[s] && all[s][day], root: document.getElementById('app') };
    document.body.className = 'who-' + who;
    if (!W.Device.WHO[who] || !SUBJ[s] || !ctx.d) {
      ctx.root.appendChild(el('main', { class: 'solo' }, [
        el('h1', { text: '아직 준비되지 않은 화면이에요' }),
        el('p', { text: (SUBJ[s] || '과목') + ' ' + day + '일차 자료가 없거나 기기 표시가 없어요.' }),
        el('a', { href: 'index.html', class: 'big-link', text: '처음 화면으로' })
      ]));
      return;
    }
    document.title = day + '일차 ' + SUBJ[s] + ' · ' + W.Device.WHO[who];
    if (who === 'board') board();
    else if (who === 'teacher') teacher();
    else solo(who);
  }

  window.WSPlay = { start: start };
})();
