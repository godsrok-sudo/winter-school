/* 겨울 계절학교 공용 틀. 담당: Claude(조정자). 다른 담당은 직접 고치지 말고 요청한다.
 * 쓰는 법: <script src="../shared/core.js"></script> 뒤에 window.WS 를 쓴다.
 *
 * 음성(3차): 미리 만들어 둔 음성 mp3(타입캐스트)(audio/*.mp3, audio/manifest.js)가 있으면 그것을 틀고,
 * 없으면(파일이 아직 없거나 재생 실패) 기계 음성(speechSynthesis)으로 읽는다.
 * mp3 는 이 컴퓨터에서 tools/speech.cjs 로 한 번만 만든다. API 키는 저장소에 넣지 않는다.
 */
(function () {
  'use strict';

  var SETTINGS_KEY = 'ws.settings';
  var NAMES_KEY = 'ws.names';
  var LOG_KEY = 'ws.log';
  var WHO_KEY = 'ws.who';
  var CHAR_KEY = 'ws.charname';

  function load(key, fallback) {
    try { var v = JSON.parse(localStorage.getItem(key)); return v == null ? fallback : v; }
    catch (e) { return fallback; }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (e) { return false; /* 저장 불가 기기 무시 */ }
  }

  /* 이 파일이 있는 곳 기준으로 사이트 뿌리 주소(audio/ 를 찾을 때) */
  var ROOT = (function () {
    var s = document.currentScript && document.currentScript.src;
    return s ? s.replace(/shared\/core\.js(\?.*)?$/, '') : '';
  })();

  /* ---------- 설정: 말 빠르기·소리 크기·학생 모드 ---------- */
  var Settings = {
    get: function () {
      return Object.assign({ rate: 0.85, volume: 0.8, student: 'A' }, load(SETTINGS_KEY, {}));
    },
    set: function (patch) { save(SETTINGS_KEY, Object.assign(Settings.get(), patch)); }
  };

  /* ---------- 학생 이름: 저장소에 넣지 않고 기기에만 저장 ---------- */
  var Names = {
    get: function (id) { var n = load(NAMES_KEY, {}); return n[id] || ''; },
    set: function (id, name) { var n = load(NAMES_KEY, {}); n[id] = name; save(NAMES_KEY, n); },
    /* 이름이 있으면 이름, 없으면 '친구' */
    call: function (id) { return Names.get(id || Settings.get().student) || '친구'; }
  };

  /* ---------- 이 기기는 누구 것인지(board | teacher | A | B), 기기에만 기억 ---------- */
  var Device = {
    WHO: { board: '전자칠판(함께 보는 화면)', teacher: '교사 아이패드(학생 C·D)', A: '학생 A 아이패드', B: '학생 B 아이폰' },
    get: function () { var w = load(WHO_KEY, ''); return Device.WHO[w] ? w : ''; },
    set: function (w) { if (Device.WHO[w]) save(WHO_KEY, w); }
  };

  /* ---------- 아기 눈송이 이름(학생 A가 지어 줌). 기기에만 저장, 화면 글자로만 쓰고 소리로는 「눈송이」 ---------- */
  var Character = {
    DEFAULT: '눈송이',
    name: function () { return load(CHAR_KEY, '') || Character.DEFAULT; },
    named: function () { return !!load(CHAR_KEY, ''); },
    setName: function (n) { n = String(n || '').trim().slice(0, 12); if (n) save(CHAR_KEY, n); else { try { localStorage.removeItem(CHAR_KEY); } catch (e) { /* 무시 */ } } }
  };

  /* ---------- 미리 만든 음성 파일 찾기 ----------
   * 열쇠 = 역할|언어|문장. 역할 n(안내), c(눈송이). 파일 이름은 열쇠의 FNV-1a 32비트 값(tools/speech.cjs 와 같은 계산). */
  function clipKey(text, lang, role) { return (role || 'n') + '|' + (lang || 'ko-KR') + '|' + String(text).trim(); }
  function fnv(str) {
    var h = 0x811c9dc5;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return ('0000000' + h.toString(16)).slice(-8);
  }
  function clipUrl(text, lang, role) {
    var files = window.WS_AUDIO;
    if (!files) return '';
    var id = fnv(clipKey(text, lang, role));
    return files[id] ? ROOT + 'audio/' + id + '.mp3' : '';
  }
  /* 시험용: 파일이 없어 기계 음성으로 읽은 문장 */
  var missing = {};

  /* ---------- 기계 음성(비상용) ---------- */
  var unlocked = false;
  var voices = [];
  function refreshVoices() { if (window.speechSynthesis) voices = speechSynthesis.getVoices() || []; }
  if (window.speechSynthesis) {
    refreshVoices();
    speechSynthesis.onvoiceschanged = refreshVoices;
  }
  function pickVoice(lang) {
    var exact = voices.filter(function (v) { return v.lang && v.lang.replace('_', '-').toLowerCase() === lang.toLowerCase(); });
    if (exact.length) return exact[0];
    var prefix = lang.split('-')[0].toLowerCase();
    return voices.filter(function (v) { return v.lang && v.lang.toLowerCase().indexOf(prefix) === 0; })[0] || null;
  }
  function machineSpeak(text, opts) {
    return new Promise(function (resolve) {
      if (!window.speechSynthesis) { resolve(); return; }
      var s = Settings.get();
      var u = new SpeechSynthesisUtterance(String(text));
      u.lang = opts.lang || 'ko-KR';
      var v = pickVoice(u.lang); if (v) u.voice = v;
      u.rate = (opts.rate || 1) * s.rate;
      u.volume = s.volume;
      var done = false;
      function finish() { if (!done) { done = true; resolve(); } }
      u.onend = finish; u.onerror = finish;
      /* 일부 브라우저에서 onend 가 안 오는 경우 대비 */
      setTimeout(finish, Math.min(20000, 1500 + String(text).length * 220));
      speechSynthesis.speak(u);
    });
  }

  /* ---------- mp3 재생기: <audio> 하나를 계속 쓴다(아이패드 Safari 는 첫 터치 때 한 번 틀어 두면 그 뒤로 재생 가능) ---------- */
  var audioEl = null, playing = null;
  function getAudioEl() {
    if (!audioEl) { audioEl = new Audio(); audioEl.preload = 'auto'; audioEl.setAttribute('playsinline', ''); }
    return audioEl;
  }
  function silentWavUrl() {
    var n = 800, buf = new ArrayBuffer(44 + n * 2), v = new DataView(buf);
    function str(o, s) { for (var i = 0; i < s.length; i++) v.setUint8(o + i, s.charCodeAt(i)); }
    str(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); str(8, 'WAVE'); str(12, 'fmt ');
    v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, 8000, true); v.setUint32(28, 16000, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true);
    str(36, 'data'); v.setUint32(40, n * 2, true);
    return URL.createObjectURL(new Blob([buf], { type: 'audio/wav' }));
  }
  /* 끝나거나 끊기면 true, 재생 자체가 안 되면 false(그때는 기계 음성으로) */
  function playUrl(url, opts) {
    return new Promise(function (resolve) {
      var el = getAudioEl(), s = Settings.get(), done = false, safety = null;
      function finish(ok) {
        if (done) return; done = true;
        el.onended = el.onerror = el.onloadedmetadata = null;
        clearTimeout(safety);
        if (playing === handle) playing = null;
        resolve(ok);
      }
      var handle = { stop: function () { try { el.pause(); } catch (e) { /* 무시 */ } finish(true); } };
      playing = handle;
      /* 기본 말 빠르기 0.85 = 원래 속도 */
      var rate = Math.max(0.5, Math.min(2, (opts.rate || 1) * s.rate / 0.85));
      el.src = url;
      el.defaultPlaybackRate = rate; el.playbackRate = rate;
      try { el.preservesPitch = true; el.webkitPreservesPitch = true; } catch (e) { /* 무시 */ }
      el.volume = Math.max(0, Math.min(1, s.volume));
      el.onended = function () { finish(true); };
      el.onerror = function () { finish(false); };
      el.onloadedmetadata = function () {
        el.playbackRate = rate;
        var sec = isFinite(el.duration) ? el.duration / rate : 20;
        clearTimeout(safety); safety = setTimeout(function () { finish(true); }, (sec + 3) * 1000);
      };
      safety = setTimeout(function () { finish(true); }, 30000);
      var p = el.play();
      if (p && p.catch) p.catch(function () { finish(false); });
    });
  }

  /* ---------- 말하기(공용 약속) ---------- */
  /* 말 끊기 세대: 끊을 때마다 1씩 올라간다. sayAll 은 시작할 때의 세대를 기억했다가
   * 세대가 바뀌면(누가 끊었으면) 남은 문장을 더 말하지 않는다. */
  var speechGen = 0;
  function hardStop() {
    if (window.speechSynthesis) speechSynthesis.cancel();
    if (playing) playing.stop();
  }

  /* speak(text, {lang:'ko-KR'|'en-US', role:'n'|'c', rate, interrupt:true}) -> Promise (끝나면 resolve) */
  function speak(text, opts) {
    opts = opts || {};
    if (text && typeof text === 'object') { opts = Object.assign({}, text, opts); text = text.text; }
    if (opts.interrupt !== false) { speechGen++; hardStop(); }
    var gen = speechGen;
    if (text == null || !String(text).trim()) return Promise.resolve();
    if (window.WSSpeech && window.WSSpeech.spoken) text = window.WSSpeech.spoken(text, opts.lang);   /* 수학 기호를 읽는 말로 */
    /* 방금 효과음이 났으면 그 소리가 끝난 뒤에 말한다(음성에 효과음이 묻히지 않게) */
    var hold = speechHoldUntil - Date.now();
    if (hold > 15) return wait(hold).then(function () { if (gen === speechGen) return speakNow(text, opts, gen); });
    return speakNow(text, opts, gen);
  }
  function speakNow(text, opts, gen) {
    var url = clipUrl(text, opts.lang, opts.role);
    if (!url) { missing[clipKey(text, opts.lang, opts.role)] = true; return machineSpeak(text, opts); }
    return playUrl(url, opts).then(function (ok) {
      if (!ok && gen === speechGen) return machineSpeak(text, opts);
    });
  }
  /* 차례로 말하기: sayAll(['하나', {text:'two', lang:'en-US'}])
   * 도중에 stopSpeaking() 이나 끊는 speak() 가 불리면 남은 문장은 건너뛴다. */
  function sayAll(list, common) {
    var gen = speechGen;
    return list.reduce(function (p, item) {
      return p.then(function () {
        if (gen !== speechGen) return;
        var o = Object.assign({}, common || {}, typeof item === 'string' ? {} : item, { interrupt: false });
        return speak(typeof item === 'string' ? item : item.text, o);
      });
    }, Promise.resolve());
  }
  function stopSpeaking() { speechGen++; hardStop(); }

  /* ---------- 효과음 ----------
   * 3차 수정: 녹음 효과음(audio/sfx/*.mp3, Kenney CC0, 출처 audio/sfx/CREDITS.md)을 Web Audio 로 낸다.
   * 파일을 아직 못 읽었거나 못 읽는 곳(파일로 직접 연 경우)에서는 코드 합성음으로 대신 낸다.
   * 1차 확인 때 정답 소리만 들린 까닭: 누름·고름·다시 생각·넘김 합성음이 정답보다 작고(최고 음량 0.05~0.07),
   * 짧고(0.07~0.2초), 음이 낮아(392~587Hz, 아이패드 스피커가 잘 못 내는 대역) 바로 이어지는 음성에 묻혔다.
   * 고친 점: 크기를 키우고 음을 올렸으며, 효과음이 나는 동안(약 0.15~0.4초)은 음성 시작을 미룬다(speak 참고). */
  var ctx = null, sessionSet = false, renderCtx = null;
  function audio() {
    if (renderCtx) return renderCtx;
    if (!sessionSet) {
      sessionSet = true;
      /* 아이폰·아이패드 무음 스위치가 켜져 있어도 효과음이 음성과 같이 나오게(Safari 17 이상) */
      try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { /* 무시 */ }
    }
    if (!ctx) { var AC = window.AudioContext || window.webkitAudioContext; if (AC) ctx = new AC(); }
    /* suspended(첫 터치 전)·interrupted(아이폰 전화·다른 앱 소리 뒤) 모두 다시 깨운다 */
    if (ctx && ctx.state !== 'running' && ctx.resume) { try { ctx.resume(); } catch (e) { /* 무시 */ } }
    return ctx;
  }
  var sfxScale = 1;
  function sfxVol(v) { return v * Settings.get().volume * sfxScale; }
  /* 음 하나: freq(Hz), dur(초), delay(초), o = {type, vol, to(끝 주파수), attack} */
  function note(freq, dur, delay, o) {
    var c = audio(); if (!c) return;
    o = o || {};
    var t = c.currentTime + 0.01 + (delay || 0);
    var osc = c.createOscillator(), g = c.createGain();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(freq, t);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + dur);
    var vol = sfxVol(o.vol || 0.1);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(vol, 0.0002), t + (o.attack || 0.012));
    g.gain.setValueAtTime(Math.max(vol, 0.0002), t + Math.max(o.attack || 0.012, dur * 0.35));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g); g.connect(c.destination);
    osc.start(t); osc.stop(t + dur + 0.05);
  }
  /* 잡음 한 줄기(학생 C·D 장면 소리: 톱질, 물, 바람, 쌀). 낮은 통과 필터로 부드럽게, 서서히 커졌다 작아진다.
   * o = {vol, freq(필터 Hz), q, attack} */
  var noiseBuf = null;
  function noise(dur, delay, o) {
    var c = audio(); if (!c) return;
    o = o || {};
    if (!noiseBuf || noiseBuf.sampleRate !== c.sampleRate) {
      noiseBuf = c.createBuffer(1, Math.floor(c.sampleRate * 1.5), c.sampleRate);
      var ch = noiseBuf.getChannelData(0);
      for (var k = 0; k < ch.length; k++) ch[k] = Math.random() * 2 - 1;
    }
    var t = c.currentTime + 0.01 + (delay || 0);
    var src = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    src.buffer = noiseBuf;
    f.type = o.type || 'lowpass'; f.frequency.value = o.freq || 1200; f.Q.value = o.q || 0.7;
    var vol = sfxVol(o.vol || 0.2), att = o.attack || dur * 0.4;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(vol, 0.0002), t + att);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f); f.connect(g); g.connect(c.destination);
    src.start(t); src.stop(t + dur + 0.05);
  }
  /* 학생 C·D 활동의 장면 소리(코드로 만듦, 파일 없음). 모두 부드럽게 시작하고 1초 안쪽. 이름은 제작 규격 6절 */
  var SCENE = {
    saw: function () { noise(0.32, 0, { freq: 900, vol: 0.32 }); noise(0.32, 0.36, { freq: 700, vol: 0.28 }); return 0.75; },
    open: function () { [523, 659, 784].forEach(function (f, i) { note(f, 0.7, i * 0.09, { type: 'triangle', vol: 0.16, attack: 0.04 }); }); return 0.8; },
    rice: function () { noise(0.7, 0, { type: 'highpass', freq: 2500, vol: 0.12, attack: 0.15 }); return 0.7; },
    hammer: function () { note(220, 0.14, 0, { type: 'triangle', vol: 0.32, attack: 0.008 }); note(220, 0.14, 0.3, { type: 'triangle', vol: 0.32, attack: 0.008 }); return 0.5; },
    cloth: function () { noise(0.45, 0, { type: 'bandpass', freq: 1800, q: 0.6, vol: 0.22, attack: 0.12 }); return 0.5; },
    bird: function () { note(1760, 0.12, 0, { vol: 0.13, to: 2093, attack: 0.02 }); note(1760, 0.14, 0.2, { vol: 0.13, to: 2349, attack: 0.02 }); return 0.4; },
    water: function () { noise(0.8, 0, { freq: 500, vol: 0.35, attack: 0.3 }); note(330, 0.5, 0.1, { vol: 0.08, to: 262, attack: 0.1 }); return 0.85; },
    hop: function () { note(392, 0.16, 0, { type: 'triangle', vol: 0.24, to: 784, attack: 0.01 }); note(523, 0.16, 0.2, { type: 'triangle', vol: 0.2, to: 1047, attack: 0.01 }); return 0.4; },
    place: function () { note(330, 0.14, 0, { type: 'triangle', vol: 0.32, to: 262, attack: 0.006 }); return 0.2; },
    sparkle: function () { [1319, 1568, 2093].forEach(function (f, i) { note(f, 0.3, i * 0.07, { vol: 0.18, attack: 0.03 }); }); return 0.45; },
    knock: function () { note(180, 0.12, 0, { type: 'triangle', vol: 0.4, attack: 0.004 }); note(180, 0.12, 0.22, { type: 'triangle', vol: 0.4, attack: 0.004 }); return 0.4; },
    page: function () { noise(0.3, 0, { type: 'bandpass', freq: 1800, q: 0.8, vol: 0.22, attack: 0.08 }); return 0.35; },
    step: function () { note(150, 0.12, 0, { type: 'triangle', vol: 0.3, attack: 0.01 }); noise(0.12, 0, { freq: 600, vol: 0.12, attack: 0.02 }); return 0.25; },
    wind: function () { noise(1.0, 0, { type: 'bandpass', freq: 700, q: 1.2, vol: 0.25, attack: 0.4 }); return 1.0; },
    snow: function () { [1568, 1319, 1175].forEach(function (f, i) { note(f, 0.5, i * 0.16, { vol: 0.18, attack: 0.05 }); }); return 0.75; },
    chime: function () { note(880, 0.8, 0, { vol: 0.12, attack: 0.01 }); note(1318, 0.6, 0.12, { vol: 0.06, attack: 0.01 }); return 0.8; },
    /* 3~10일차(2026-12-16) */
    bell: function () { note(392, 0.95, 0, { vol: 0.2, attack: 0.008 }); note(784, 0.8, 0, { vol: 0.07, attack: 0.008 }); note(1176, 0.5, 0, { vol: 0.04, attack: 0.008 }); return 0.95; },
    drum: function () { note(110, 0.28, 0, { type: 'triangle', vol: 0.42, to: 70, attack: 0.006 }); noise(0.1, 0, { freq: 300, vol: 0.12, attack: 0.01 }); return 0.35; },
    whoosh: function () { noise(0.7, 0, { type: 'bandpass', freq: 1400, q: 1.5, vol: 0.28, attack: 0.25 }); note(600, 0.6, 0.05, { vol: 0.05, to: 1200, attack: 0.2 }); return 0.75; },
    stir: function () { noise(0.45, 0, { type: 'bandpass', freq: 600, q: 1.0, vol: 0.22, attack: 0.15 }); noise(0.45, 0.42, { type: 'bandpass', freq: 800, q: 1.0, vol: 0.22, attack: 0.15 }); return 0.9; },
    crack: function () { note(900, 0.06, 0, { type: 'triangle', vol: 0.35, to: 500, attack: 0.003 }); noise(0.08, 0, { type: 'highpass', freq: 2000, vol: 0.18, attack: 0.005 }); return 0.2; }
  };
  /* 1차 화면과의 호환용 */
  function tone(freq, dur, delay) { note(freq, dur, delay, { vol: 0.12, attack: 0.03 }); }
  var Sound = {
    tap: function () { tone(660, 0.12); },
    good: function () { tone(523, 0.18); tone(659, 0.18, 0.15); tone(784, 0.3, 0.3); },
    /* 틀렸을 때도 실패음 대신 '다시 해 보자' 신호 */
    again: function () { tone(440, 0.2); },
    start: function () { tone(392, 0.2); tone(523, 0.3, 0.2); },  /* 활동 시작 신호(학생 D 루틴용, 매번 같게) */
    end: function () { tone(523, 0.2); tone(392, 0.35, 0.2); }     /* 활동 끝 신호 */
  };

  /* 녹음 효과음: 페이지를 열 때 파일을 미리 받아 두고, 소리 장치가 생기면 풀어 둔다 */
  var SFX_FILES = ['tap', 'pick', 'right', 'think', 'next', 'place', 'done'];
  var sfxRaw = {}, sfxBuf = {}, sfxForceSynth = false;
  function decodeSfx() {
    var c = renderCtx || ctx; if (!c) return;
    Object.keys(sfxRaw).forEach(function (n) {
      if (sfxBuf[n] || !sfxRaw[n] || sfxRaw[n].busy) return;
      var raw = sfxRaw[n]; raw.busy = true;
      try {
        var p = c.decodeAudioData(raw.data.slice(0), function (b) { sfxBuf[n] = b; }, function () { raw.busy = false; });
        if (p && p.catch) p.catch(function () { raw.busy = false; });
      } catch (e) { raw.busy = false; }
    });
  }
  if (window.fetch && location.protocol !== 'file:') {
    SFX_FILES.forEach(function (n) {
      fetch(ROOT + 'audio/sfx/' + n + '.mp3').then(function (r) { return r.ok ? r.arrayBuffer() : null; })
        .then(function (d) { if (d) { sfxRaw[n] = { data: d }; decodeSfx(); } }).catch(function () { /* 합성음으로 */ });
    });
  }
  /* 효과음이 나는 동안 음성을 미루는 시각(ms) */
  var speechHoldUntil = 0;
  function holdSpeech(sec) { if (sec > 0) speechHoldUntil = Math.max(speechHoldUntil, Date.now() + sec * 1000); }
  /* 음량(gain)은 녹음 파일 기준. 파일은 최고 음량 -3dB 안쪽으로 맞춰 두었다 */
  var SFX_GAIN = { tap: 1, pick: 0.9, right: 0.8, think: 0.75, next: 0.85, place: 0.9, done: 0.85 };
  /* 음성을 미루는 시간(초): 효과음이 끝날 즈음 음성이 시작되게 */
  var SFX_HOLD = { tap: 0.18, pick: 0.25, right: 0.4, think: 0.3, next: 0.22, place: 0.16, done: 0.45 };
  function playSfx(name, synth) {
    var c = audio(); if (!c) return;
    decodeSfx();
    var b = sfxForceSynth ? null : sfxBuf[name];
    if (b) {
      var src = c.createBufferSource(), g = c.createGain();
      src.buffer = b; g.gain.value = sfxVol(SFX_GAIN[name] || 1);
      src.connect(g); g.connect(c.destination);
      src.start(c.currentTime + 0.005);
    } else synth();
    holdSpeech(SFX_HOLD[name] || 0);
  }
  /* 누를 때 재미있는 효과음. 실패음 없음, 짧고 부드럽게. 눈송이 종소리(bell)와 겹치지 않게
   * 효과음은 짧은 「뽁」「또롱」「반짝」 계열만 쓴다. 합성음은 녹음 파일이 없을 때만 쓴다. */
  var Sfx = {
    /* 단추 누름: 물방울 「뽁」 */
    tap: function () { playSfx('tap', function () { note(880, 0.13, 0, { type: 'triangle', to: 1320, vol: 0.3 }); }); },
    /* 선택지 고름: 위로 올라가는 「또롱」 */
    pick: function () { playSfx('pick', function () { note(988, 0.08, 0, { type: 'triangle', vol: 0.25 }); note(1175, 0.08, 0.07, { type: 'triangle', vol: 0.25 }); note(1480, 0.12, 0.14, { type: 'triangle', vol: 0.25 }); }); },
    /* 정답: 짧은 「반짝반짝」 */
    right: function () { playSfx('right', function () { note(1047, 0.14, 0, { vol: 0.25 }); note(1319, 0.14, 0.09, { vol: 0.25 }); note(1568, 0.24, 0.18, { vol: 0.22 }); note(2093, 0.2, 0.28, { vol: 0.1 }); }); },
    /* 다시 생각해 보기: 실패음이 아니라 부드러운 「음?」 한 번(낮아지지 않고 살짝 올라감) */
    think: function () { playSfx('think', function () { note(880, 0.24, 0, { type: 'triangle', to: 1175, vol: 0.22 }); }); },
    /* 다음 넘김: 짧게 올라가는 「슝」 */
    next: function () { playSfx('next', function () { note(660, 0.2, 0, { type: 'triangle', to: 1320, vol: 0.24 }); }); },
    /* 블록 하나 맞게 놓음: 「톡」 */
    place: function () { playSfx('place', function () { note(1319, 0.11, 0, { type: 'triangle', vol: 0.26 }); }); },
    /* 두드림 하나(교사 화면 큰 칸): 「통」 둥근 소리. 아이패드 스피커에서 들리게 배음을 섞는다. */
    drum: function () { note(392, 0.18, 0, { type: 'triangle', to: 262, vol: 0.4, attack: 0.005 }); note(784, 0.1, 0, { vol: 0.12, attack: 0.005 }); },
    /* 다 했어요: 짧은 가락 */
    done: function () { playSfx('done', function () { note(523, 0.14, 0, { type: 'triangle', vol: 0.24 }); note(659, 0.14, 0.12, { type: 'triangle', vol: 0.24 }); note(784, 0.3, 0.24, { type: 'triangle', vol: 0.24 }); note(1047, 0.3, 0.24, { vol: 0.1 }); }); },
    /* 아기 눈송이 종소리: 날마다 같은 맑은 세 음(배음 섞은 종). 등장할 때만 쓴다. 효과음과 구분되게 길고 울린다. */
    bell: function () {
      [[1175, 0], [1397, 0.22], [1760, 0.44]].forEach(function (n) {
        note(n[0], 0.9, n[1], { vol: 0.12, attack: 0.004 });
        note(n[0] * 2.76, 0.4, n[1], { vol: 0.025, attack: 0.004 });
      });
    },
    /* 학생 C·D 장면 소리: 이름이 없으면 조용히 넘어간다. 소리가 끝날 즈음 음성이 시작되게 미룬다 */
    scene: function (name) { var f = SCENE[name]; if (!f || !audio()) return; holdSpeech(f() || 0); },
    SCENES: Object.keys(SCENE),
    /* 학생 B 화면처럼 VoiceOver 와 겹치면 안 되는 곳: 음량을 줄인다(들리기는 하게) */
    setScale: function (x) { sfxScale = x; },
    /* 시험용: 이름별 소리를 OfflineAudioContext 로 그려 최고·평균 음량을 잰다(tools/sfx_test.html) */
    render: function (name, synth) {
      var OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext;
      if (!OAC) return Promise.resolve(null);
      var oc = new OAC(1, 44100 * 1.5, 44100);
      renderCtx = oc; sfxForceSynth = !!synth;
      var keep = speechHoldUntil;
      try { decodeSfx(); Sfx[name](); } finally { renderCtx = null; sfxForceSynth = false; speechHoldUntil = keep; }
      return oc.startRendering().then(function (buf) {
        var d = buf.getChannelData(0), pk = 0, sum = 0, n = 0;
        for (var k = 0; k < d.length; k++) { var v = Math.abs(d[k]); if (v > pk) pk = v; if (v > 0.001) { sum += v * v; n++; } }
        return { peak: pk, rms: n ? Math.sqrt(sum / n) : 0, sec: n / 44100 };
      });
    }
  };

  /* ---------- 첫 터치로 소리 잠금 풀기(효과음·기계 음성·mp3 재생기 모두) ----------
   * 단추를 누를 때마다 불러도 된다: 소리 장치 깨우기는 매번, 나머지는 처음 한 번만. */
  function unlock() {
    var c = audio();
    if (unlocked) return;
    unlocked = true;
    decodeSfx();
    /* 아이패드 Safari: 터치 안에서 빈소리 한 번을 내야 Web Audio 가 확실히 풀린다 */
    try { var sb = c.createBuffer(1, 1, 22050), ss = c.createBufferSource(); ss.buffer = sb; ss.connect(c.destination); ss.start(0); } catch (e) { /* 무시 */ }
    if (window.speechSynthesis) { var u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); }
    try {
      var el = getAudioEl(); el.src = silentWavUrl(); el.volume = 0;
      var p = el.play(); if (p && p.catch) p.catch(function () { /* 무시 */ });
    } catch (e) { /* 무시 */ }
  }
  /* 화면 전체를 덮는 '시작' 막을 띄우고, 누르면 onStart 실행 */
  function startGate(label, onStart) {
    var gate = document.createElement('button');
    gate.className = 'ws-gate';
    gate.type = 'button';
    gate.textContent = label || '시작하려면 아무 곳이나 누르세요';
    gate.setAttribute('aria-label', gate.textContent);
    /* 막이 있는 동안 뒤 화면은 스크린리더·탭으로도 갈 수 없게 한다. 전에는 센스리더·VoiceOver 로 막 뒤의
     * 「다시 듣기」「다음」에 바로 갈 수 있어, 시작을 누르지 않은 첫 화면에서 소리가 안 나왔다(2026-12-14). */
    var behind = [].slice.call(document.body.children).filter(function (n) { return !/^(SCRIPT|STYLE|LINK)$/.test(n.tagName) && !n.hasAttribute('inert') && !n.hasAttribute('aria-hidden'); });
    behind.forEach(function (n) { n.setAttribute('inert', ''); n.setAttribute('aria-hidden', 'true'); });
    gate.addEventListener('click', function () {
      unlock();
      behind.forEach(function (n) { n.removeAttribute('inert'); n.removeAttribute('aria-hidden'); });
      gate.remove();
      if (onStart) onStart();
    });
    document.body.appendChild(gate);
    gate.focus();
  }

  /* ---------- 수행 기록(점수 아님) ----------
   * 2026-12-11 최종안 12절 3번: 문제마다 한 줄. 기기에 남기고(ws.log), 구글 시트 웹 앱을 설정한 기기는
   * 보낼 상자(ws.outbox)에 넣었다가 보낸다. 인터넷이 끊기면 상자에 남겨 두었다가 연결되면 보낸다.
   * 열 이름은 tools/sheet/Code.gs 와 같다. 학생은 별칭(A~D)만, 교사도 별칭(교사 1 등)만. */
  var OUTBOX_KEY = 'ws.outbox', SYNC_KEY = 'ws.sync';
  var COLUMNS = [
    ['id', '기록번호'], ['t', '기록시각'], ['date', '날짜'], ['day', '일차'], ['subject', '과목'], ['student', '학생'],
    ['item', '문제번호'], ['type', '유형'], ['tries', '시도횟수'], ['hint', '힌트사용'], ['spell', '한글자듣기'],
    ['result', '결과'], ['sec', '걸린초'], ['round', '판'], ['device', '기기'], ['teacher', '교사'], ['note', '메모']
  ];
  var SUBJ_NAME = { ko: '국어', math: '수학', en: '영어' };
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function localDate(d) { d = d || new Date(); return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function newId() { return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8); }
  function yesNo(v) { return v === true || v === '예' ? '예' : (v === false || v === '아니오' ? '아니오' : ''); }
  /* 예전 모양(1차·3차 첫판: subject 코드, activity) 기록도 같은 열로 맞춘다 */
  function normRow(r, n) {
    var o = {};
    COLUMNS.forEach(function (c) { o[c[0]] = r[c[0]] == null ? '' : r[c[0]]; });
    if (!o.id) o.id = 'old-' + (r.t || '') + '-' + (n || 0);
    if (!o.date && r.t) o.date = localDate(new Date(r.t));
    if (SUBJ_NAME[o.subject]) o.subject = SUBJ_NAME[o.subject];
    if (!o.type && r.activity) o.type = r.activity;
    o.hint = yesNo(o.hint); o.spell = yesNo(o.spell);
    ['day', 'tries', 'sec', 'round'].forEach(function (k) { if (o[k] !== '' && !isNaN(o[k])) o[k] = Number(o[k]); });
    return o;
  }
  /* 교사 별칭은 「교사 1」~「교사 9」만, 메모에는 기기에 넣은 학생 이름이 들어가지 않게 */
  function cleanTeacher(v) { v = String(v || '').replace(/\s+/g, ' ').trim(); return /^교사 [1-9]$/.test(v) ? v : ''; }
  function nameHit(v) {
    var n = load(NAMES_KEY, {}), hit = '';
    Object.keys(n).forEach(function (k) { var x = String(n[k] || '').trim(); if (x.length >= 2 && String(v).indexOf(x) >= 0) hit = x; });
    return hit;
  }
  function cleanNote(v) {
    v = String(v == null ? '' : v).slice(0, 200);
    var hit = nameHit(v);
    return hit ? v.split(hit).join('(이름)') : v;
  }
  var failListeners = [], needRequeue = false, failBox = null;
  function logFail(r) {
    if (failListeners.length) { failListeners.forEach(function (f) { try { f(r); } catch (e) { /* 무시 */ } }); return; }
    if (!document.body) return;
    if (!failBox) {
      failBox = document.createElement('div');
      failBox.className = 'ws-fail'; failBox.setAttribute('role', 'alert');
      document.body.insertBefore(failBox, document.body.firstChild);
    }
    failBox.textContent = LOG_FAIL_MSG;
  }
  var LOG_FAIL_MSG = '기록을 이 기기에 저장하지 못했어요. 저장 공간이 찼을 수 있어요. 처음 화면 「수행 기록」에서 시트로 보낸 뒤 「이 기기 기록 지우기」를 해 주세요.';
  function upsert(list, row) {
    for (var k = 0; k < list.length; k++) if (list[k].id === row.id) { list[k] = row; return list; }
    list.push(row); return list;
  }
  var Log = {
    COLUMNS: COLUMNS,
    /* record({subject:'ko'|'국어', day, student, item, type, tries, hint, spell, result, sec, round, note, id}) -> 저장한 한 줄.
     * 같은 id 로 다시 부르면 그 줄을 고친다(교사가 반응 기록을 바꿀 때). */
    record: function (r) {
      var now = new Date();
      var row = normRow(Object.assign({
        id: newId(), t: now.toISOString(), date: localDate(now), device: Device.get() || '', teacher: Sync.get().teacher || ''
      }, r));
      row.t = now.toISOString();
      row.teacher = cleanTeacher(row.teacher);
      row.note = cleanNote(row.note);
      /* 저장 공간이 차도 예전 기록을 몰래 지우지 않는다. 실패하면 알리고(Log.onFail), 결과를 돌려준다. */
      var logOk = save(LOG_KEY, upsert(load(LOG_KEY, []), row));
      var boxOk = true;
      if (Sync.configured()) {
        boxOk = save(OUTBOX_KEY, upsert(load(OUTBOX_KEY, []), row));
        if (!boxOk) needRequeue = true;   /* 상자 저장 실패: 다음 보내기 때 기기 기록 전체를 다시 넣어 맞춘다 */
        Sync.soon();
      }
      var out = Object.assign({}, row, { saved: logOk, queued: boxOk });
      if (!logOk || !boxOk) logFail(out);
      return out;
    },
    /* 저장 실패 알림 받기. 따로 받는 곳이 없으면 화면 위에 알림 글을 띄운다. */
    onFail: function (f) { failListeners.push(f); },
    /* 예전 약속(1차 화면): add('ko', 1, '활동', '결과', '메모', 학생) */
    add: function (subject, day, activity, result, note, student) {
      return Log.record({ subject: subject, day: day, type: activity, result: result, note: note || '', student: student || Settings.get().student });
    },
    all: function () { return load(LOG_KEY, []).map(normRow); },
    /* 기기 기록만 지운다(아직 못 보낸 기록은 보낼 상자에 남는다) */
    clear: function () { save(LOG_KEY, []); }
  };

  /* ---------- 구글 시트 웹 앱으로 보내기(설정한 기기만) ---------- */
  var syncTimer = null, syncBusy = null, syncListeners = [];
  function syncNotify(st) { syncListeners.forEach(function (f) { try { f(st); } catch (e) { /* 무시 */ } }); }
  function withTimeout(p, ms) {
    return Promise.race([p, new Promise(function (_, rej) { setTimeout(function () { rej(new Error('timeout')); }, ms); })]);
  }
  /* 앱스 스크립트 웹 앱은 미리 묻기(preflight) 없는 단순 요청이어야 하므로 text/plain 으로 JSON 을 보낸다 */
  function callApp(payload, method) {
    var s = Sync.get();
    if (method === 'GET') {
      var q = Object.keys(payload).map(function (k) { return encodeURIComponent(k) + '=' + encodeURIComponent(payload[k]); }).join('&');
      return withTimeout(fetch(s.url + (s.url.indexOf('?') < 0 ? '?' : '&') + q, { method: 'GET', redirect: 'follow', cache: 'no-store' }), 20000)
        .then(function (r) { return r.json(); });
    }
    return withTimeout(fetch(s.url, { method: 'POST', redirect: 'follow', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(payload) }), 20000)
      .then(function (r) { return r.json(); });
  }
  var SYNC_ERR = { code: '반 코드가 맞지 않아요.', nocode: '시트의 「설정」 탭 B1 칸에 반 코드가 아직 없어요.', bad: '웹 앱이 기록을 읽지 못했어요.' };
  var Sync = {
    /* {url: 웹 앱 주소, code: 반 코드, teacher: 진행 교사 별칭} 기기에만 저장 */
    get: function () { return Object.assign({ url: '', code: '', teacher: '' }, load(SYNC_KEY, {})); },
    set: function (o) {
      var s = Object.assign(Sync.get(), o);
      s.url = String(s.url || '').trim(); s.code = String(s.code || '').trim(); s.teacher = cleanTeacher(s.teacher);
      save(SYNC_KEY, s);
      /* 처음 설정하면 이 기기에 이미 있는 기록도 보낼 상자에 넣는다 */
      if (Sync.configured()) { Sync.requeue(); Sync.soon(); }
      return s;
    },
    /* 이 기기 기록 전체를 보낼 상자에 다시 넣는다(시트는 같은 기록번호를 고치므로 겹치지 않는다) -> 저장 성공 여부 */
    requeue: function () {
      var box = load(OUTBOX_KEY, []);
      Log.all().forEach(function (r) { upsert(box, r); });
      var ok = save(OUTBOX_KEY, box);
      if (ok) needRequeue = false;
      return ok;
    },
    configured: function () { var s = Sync.get(); return /^https?:\/\//.test(s.url) && !!s.code; },
    pending: function () { return load(OUTBOX_KEY, []).length; },
    onChange: function (f) { syncListeners.push(f); },
    soon: function (ms) { clearTimeout(syncTimer); syncTimer = setTimeout(function () { Sync.flush(); }, ms == null ? 1500 : ms); },
    /* 보낼 상자의 기록을 50줄씩 보낸다. -> Promise({sent, left, error}) */
    flush: function () {
      if (syncBusy) return syncBusy;
      if (!Sync.configured()) return Promise.resolve({ sent: 0, left: Sync.pending(), error: 'off' });
      if (!window.fetch) return Promise.resolve({ sent: 0, left: Sync.pending(), error: 'nofetch' });
      var sent = 0;
      if (needRequeue) Sync.requeue();
      function step() {
        var box = load(OUTBOX_KEY, []);
        if (!box.length) return { sent: sent, left: 0, error: '' };
        var batch = box.slice(0, 50);
        return callApp({ action: 'add', code: Sync.get().code, rows: batch }).then(function (res) {
          if (!res || !res.ok) return { sent: sent, left: load(OUTBOX_KEY, []).length, error: (res && SYNC_ERR[res.error]) || (res && res.error) || SYNC_ERR.bad };
          var done = {}; batch.forEach(function (r) { done[r.id] = r.t; });
          /* 보내는 사이에 고쳐진 줄(같은 id, 새 시각)은 남겨서 다음에 다시 보낸다 */
          save(OUTBOX_KEY, load(OUTBOX_KEY, []).filter(function (r) { return done[r.id] !== r.t; }));
          sent += batch.length;
          return step();
        });
      }
      syncBusy = Promise.resolve().then(step).catch(function (e) {
        return { sent: sent, left: load(OUTBOX_KEY, []).length, error: '인터넷 연결이 없거나 웹 앱 주소가 맞지 않아요. 기록은 이 기기에 남아 있고 연결되면 다시 보내요.' };
      }).then(function (st) { syncBusy = null; syncNotify(st); return st; });
      return syncBusy;
    },
    /* 시트에 모인 기록 모두(동료 교사 기기 것까지) -> Promise(rows) */
    fetchRows: function () {
      if (!Sync.configured()) return Promise.reject(new Error('off'));
      return callApp({ action: 'rows', code: Sync.get().code }, 'GET').then(function (res) {
        if (!res || !res.ok) throw new Error((res && SYNC_ERR[res.error]) || SYNC_ERR.bad);
        return (res.rows || []).map(normRow);
      });
    },
    /* 연결 시험 -> Promise({ok, message}) */
    ping: function () {
      if (!Sync.configured()) return Promise.resolve({ ok: false, message: '웹 앱 주소와 반 코드를 먼저 넣어 주세요.' });
      return callApp({ action: 'ping', code: Sync.get().code }, 'GET').then(function (res) {
        return res && res.ok ? { ok: true, message: '연결됐어요. 시트에 기록 ' + (res.count || 0) + '줄이 있어요.' } : { ok: false, message: (res && SYNC_ERR[res.error]) || SYNC_ERR.bad };
      }).catch(function () { return { ok: false, message: '연결하지 못했어요. 인터넷과 웹 앱 주소를 확인해 주세요.' }; });
    }
  };
  /* 연결되면, 화면을 열 때, 그리고 1분마다(보낼 것이 있을 때만) 보낸다 */
  if (window.addEventListener) {
    window.addEventListener('online', function () { Sync.soon(300); });
    setTimeout(function () { if (Sync.configured() && Sync.pending()) Sync.flush(); }, 2000);
    setInterval(function () { if (Sync.configured() && Sync.pending()) Sync.flush(); }, 60000);
  }

  /* ---------- 교사 줄(1차 화면용): 다시 듣기·다음·처음으로·학생 모드 ---------- */
  function teacherBar(opts) {
    opts = opts || {};
    var bar = document.createElement('nav');
    bar.className = 'ws-teacher';
    bar.setAttribute('aria-label', '교사 메뉴');
    function btn(text, fn) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = text;
      b.addEventListener('click', function (e) { e.stopPropagation(); unlock(); fn(); });
      bar.appendChild(b); return b;
    }
    if (opts.home !== false) btn('처음으로', function () { stopSpeaking(); location.href = opts.home || '../index.html'; });
    if (opts.onRepeat) btn('다시 듣기', opts.onRepeat);
    if (opts.onNext) btn('다음', opts.onNext);
    var sel = document.createElement('select');
    sel.setAttribute('aria-label', '학생 모드');
    ['A', 'B', 'C', 'D'].forEach(function (id) {
      var o = document.createElement('option'); o.value = id; o.textContent = '학생 ' + id; sel.appendChild(o);
    });
    sel.value = Settings.get().student;
    sel.addEventListener('change', function () { Settings.set({ student: sel.value }); if (opts.onStudentChange) opts.onStudentChange(sel.value); });
    bar.appendChild(sel);
    document.body.insertBefore(bar, document.body.firstChild);
    return bar;
  }

  /* ---------- 유틸 ---------- */
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  /* 학생 B·D(전맹)인지 */
  function isAudioOnly(id) { id = id || Settings.get().student; return id === 'B' || id === 'D'; }
  /* URL ?day=3 읽기(기본 1) */
  function dayFromUrl() { var d = parseInt(new URLSearchParams(location.search).get('day'), 10); return d >= 1 && d <= 10 ? d : 1; }

  window.WS = {
    Settings: Settings, Names: Names, Log: Log, Sync: Sync, localDate: localDate, Sound: Sound, Sfx: Sfx, Device: Device, Character: Character,
    speak: speak, sayAll: sayAll, stopSpeaking: stopSpeaking, unlock: unlock, startGate: startGate,
    /* 공용 AudioContext. 영역별 효과음도 이것을 쓰면 시작 막에서 함께 잠금이 풀린다(아이패드 Safari). */
    audio: audio,
    teacherBar: teacherBar, shuffle: shuffle, wait: wait, isAudioOnly: isAudioOnly, dayFromUrl: dayFromUrl,
    load: load, save: save, ROOT: ROOT,
    clip: { key: clipKey, hash: fnv, url: clipUrl, missing: missing }
  };
})();
