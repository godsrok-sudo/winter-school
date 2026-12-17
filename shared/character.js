/* 아기 눈송이 캐릭터와 장면 그림(SVG). 담당: Claude(조정자).
 * 외부 그림 파일 없이 코드로 그린다. 고대비(짙은 남색 바탕 + 흰 몸 + 굵은 파란 윤곽), 큰 윤곽, 정돈된 색.
 * WSChar.svg(pose, {size}) -> SVG 글자열. pose: hello | wonder | happy | praise | bye
 * WSChar.scene(sceneId, pose, name) -> 장면 SVG(배경 + 눈송이). sceneId: sky | snow | classroom | night
 * 2026-12-11: 교사가 Flow로 만든 그림을 images/flow/ 에 넣으면 그 그림을 쓴다(파일 이름은 docs/캐릭터_Flow_요청문.md).
 *   눈송이 char_<pose>.png(정사각형), 장면 배경 scene_<sceneId>.jpg(1600x900, 눈송이 없이 배경만).
 *   파일이 없거나 못 읽으면 지금 SVG 그대로. 그림마다 대체 텍스트(ALT)를 붙인다.
 */
(function () {
  'use strict';

  var C = {
    line: '#1b4f9c',     /* 굵은 윤곽: 짙은 파랑 */
    body: '#ffffff',
    shade: '#d9ecff',    /* 몸 아래쪽 옅은 그늘 */
    crystal: '#bfe3ff',  /* 눈 결정 팔 */
    cheek: '#ff9eb5',
    eye: '#14213d',
    mouth: '#c2185b',
    star: '#ffd400',
    mitten: '#ff7043'    /* 작은 손(벙어리장갑 느낌) */
  };

  /* 눈 결정 팔 하나(위쪽 방향). 굵은 윤곽 위에 옅은 파랑 */
  function arm() {
    return '<g>' +
      '<path d="M0 -58 L0 -118 M0 -92 L-16 -108 M0 -92 L16 -108 M0 -72 L-12 -84 M0 -72 L12 -84" stroke="' + C.line + '" stroke-width="15" stroke-linecap="round" fill="none"/>' +
      '<path d="M0 -58 L0 -118 M0 -92 L-16 -108 M0 -92 L16 -108 M0 -72 L-12 -84 M0 -72 L12 -84" stroke="' + C.crystal + '" stroke-width="7" stroke-linecap="round" fill="none"/>' +
      '<circle cx="0" cy="-121" r="9" fill="' + C.crystal + '" stroke="' + C.line + '" stroke-width="4"/>' +
      '</g>';
  }
  function crystal(rot) {
    var s = '';
    for (var i = 0; i < 6; i++) s += '<g transform="rotate(' + (i * 60 + (rot || 0)) + ')">' + arm() + '</g>';
    return s;
  }
  function eyes(kind) {
    if (kind === 'closed') {
      /* 웃는 눈(아치) */
      return '<path d="M-34 -6 Q-24 -20 -14 -6" stroke="' + C.eye + '" stroke-width="7" fill="none" stroke-linecap="round"/>' +
             '<path d="M14 -6 Q24 -20 34 -6" stroke="' + C.eye + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
    }
    var big = kind === 'big';
    var r = big ? 13 : 11;
    return '<ellipse cx="-24" cy="-8" rx="' + r + '" ry="' + (r + 3) + '" fill="' + C.eye + '"/>' +
           '<ellipse cx="24" cy="-8" rx="' + r + '" ry="' + (r + 3) + '" fill="' + C.eye + '"/>' +
           '<circle cx="-20" cy="-14" r="4.5" fill="#fff"/><circle cx="28" cy="-14" r="4.5" fill="#fff"/>' +
           '<circle cx="-27" cy="-3" r="2" fill="#fff"/><circle cx="21" cy="-3" r="2" fill="#fff"/>';
  }
  function mouth(kind) {
    if (kind === 'open') return '<path d="M-14 16 Q0 36 14 16 Z" fill="' + C.mouth + '" stroke="' + C.eye + '" stroke-width="4" stroke-linejoin="round"/><path d="M-6 26 Q0 31 6 26" stroke="#ff8a80" stroke-width="4" fill="none"/>';
    if (kind === 'o') return '<ellipse cx="0" cy="22" rx="7" ry="9" fill="' + C.mouth + '" stroke="' + C.eye + '" stroke-width="4"/>';
    return '<path d="M-12 16 Q0 28 12 16" stroke="' + C.eye + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
  }
  function hand(x, y, rot) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (rot || 0) + ')">' +
      '<ellipse cx="0" cy="0" rx="17" ry="14" fill="' + C.mitten + '" stroke="' + C.line + '" stroke-width="5"/>' +
      '<ellipse cx="-12" cy="-9" rx="7" ry="6" fill="' + C.mitten + '" stroke="' + C.line + '" stroke-width="4"/>' +
      '</g>';
  }
  function sparkle(x, y, s, color) {
    s = s || 1;
    return '<path transform="translate(' + x + ' ' + y + ') scale(' + s + ')" d="M0 -16 L4 -4 L16 0 L4 4 L0 16 L-4 4 L-16 0 L-4 -4 Z" fill="' + (color || C.star) + '" stroke="' + C.line + '" stroke-width="2.5" stroke-linejoin="round"/>';
  }

  var POSES = {
    /* 인사: 오른손 들어 흔들기 */
    hello: { eyes: 'big', mouth: 'open', tilt: 0, hands: [[-70, 40, -20], [82, -38, 25]], extra: '<path d="M104 -70 q10 -8 20 0 M110 -84 q12 -10 24 0" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/>' },
    /* 궁금해: 고개 갸웃, 물음표 */
    wonder: { eyes: 'big', mouth: 'o', tilt: -10, hands: [[-62, 34, -10], [52, 30, 30]],
      extra: '<g transform="translate(118 -112)"><circle r="30" fill="#ffffff" stroke="' + C.line + '" stroke-width="5"/><text x="0" y="14" text-anchor="middle" font-size="44" font-weight="900" fill="' + C.line + '" font-family="sans-serif">?</text></g>' },
    /* 기뻐: 두 손 번쩍, 웃는 눈 */
    happy: { eyes: 'closed', mouth: 'open', tilt: 0, hands: [[-86, -40, -30], [86, -40, 30]],
      extra: sparkle(-128, -96, 1.1) + sparkle(130, -100, 0.9) + sparkle(-120, 40, 0.6) },
    /* 칭찬: 두 손 모아 박수, 별 */
    praise: { eyes: 'closed', mouth: 'smile', tilt: 0, hands: [[-14, 58, -10], [16, 58, 10]],
      extra: '<g transform="translate(124 -104)">' + sparkle(0, 0, 1.6) + '</g>' + sparkle(-126, -70, 0.8) },
    /* 잘 자 / 또 만나: 손 흔들며 웃는 눈, 달 */
    bye: { eyes: 'closed', mouth: 'smile', tilt: 6, hands: [[-70, 40, -20], [84, -30, 20]],
      extra: '<path d="M-130 -120 a26 26 0 1 0 30 34 a20 20 0 1 1 -30 -34 Z" fill="' + C.star + '" stroke="' + C.line + '" stroke-width="4"/>' }
  };

  /* ---------- 대체 텍스트(센스리더·VoiceOver가 읽는 그림 설명) ---------- */
  var POSE_ALT = {
    hello: '손을 흔들며 인사하는 아기 눈송이',
    wonder: '고개를 갸웃하며 궁금해하는 아기 눈송이',
    happy: '두 손을 번쩍 들고 기뻐하는 아기 눈송이',
    praise: '두 손을 모아 박수 치며 칭찬하는 아기 눈송이',
    bye: '초승달 아래에서 손을 흔들며 또 만나자고 인사하는 아기 눈송이'
  };
  var SCENE_ALT = { sky: '구름 마을 하늘', snow: '눈이 펑펑 오는 마을', classroom: '우리 교실 창가', night: '초승달이 뜬 밤하늘' };
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
  function withName(t, name) { return name && name !== '아기 눈송이' ? t.replace('아기 눈송이', '아기 눈송이 「' + name + '」') : t; }

  /* ---------- Flow 그림 파일(있으면 SVG 대신) ---------- */
  var FLOW_DIR = ((window.WS && window.WS.ROOT) || '') + 'images/flow/';
  var flowOk = {};   /* 파일 이름 -> true(있음) | false(없음) | null(확인 중) */
  function charFile(pose) { return 'char_' + (POSES[pose] ? pose : 'hello') + '.png'; }
  function sceneFile(id) { return 'scene_' + (SCENES[id] ? id : 'sky') + '.jpg'; }
  function probe(file) {
    if (file in flowOk || location.protocol === 'file:') return;
    flowOk[file] = null;
    var im = new Image();
    im.onload = function () { flowOk[file] = true; upgrade(); };
    im.onerror = function () { flowOk[file] = false; };
    im.src = FLOW_DIR + file;
  }
  /* 그림 파일이 늦게 읽혔으면 이미 화면에 그린 SVG 를 다시 그린다 */
  function upgrade() {
    if (!window.document) return;
    document.querySelectorAll('svg[data-ws-char]').forEach(function (n) {
      var pose = n.getAttribute('data-ws-char');
      if (flowOk[charFile(pose)]) n.outerHTML = svg(pose, { title: n.getAttribute('aria-label'), size: n.getAttribute('width') });
    });
    document.querySelectorAll('svg[data-ws-scene]').forEach(function (n) {
      var id = n.getAttribute('data-ws-scene'), pose = n.getAttribute('data-ws-pose');
      if (flowOk[sceneFile(id)] || flowOk[charFile(pose)]) n.outerHTML = scene(id, pose, n.getAttribute('data-ws-name'));
    });
  }
  function flowImage(file, x, y, w, h, slice) {
    return '<image href="' + esc(FLOW_DIR + file) + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" preserveAspectRatio="xMidYMid ' + (slice ? 'slice' : 'meet') + '"/>';
  }

  /* 눈송이 하나. viewBox -160 -160 320 320 */
  function svg(pose, opts) {
    opts = opts || {};
    if (!POSES[pose]) pose = 'hello';
    var p = POSES[pose];
    var title = esc(opts.title || POSE_ALT[pose]);
    var size = opts.size ? ' width="' + opts.size + '" height="' + opts.size + '"' : '';
    var file = charFile(pose);
    probe(file);
    if (flowOk[file]) return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-160 -160 320 320"' + size + ' role="img" aria-label="' + title + '"><title>' + title + '</title>' + flowImage(file, -160, -160, 320, 320) + '</svg>';
    var inner =
      '<g transform="rotate(' + p.tilt + ')">' +
        '<g>' + crystal(0) + '</g>' +
        /* 몸(둥근 얼굴): 굵은 윤곽 + 아래쪽 옅은 그늘 */
        '<circle cx="0" cy="0" r="72" fill="' + C.body + '" stroke="' + C.line + '" stroke-width="8"/>' +
        '<path d="M-66 26 A72 72 0 0 0 66 26 A78 56 0 0 1 -66 26 Z" fill="' + C.shade + '"/>' +
        '<circle cx="0" cy="0" r="72" fill="none" stroke="' + C.line + '" stroke-width="8"/>' +
        /* 머리 위 작은 결정 장식 */
        '<path d="M0 -72 L0 -58 M-7 -65 L7 -65" stroke="' + C.line + '" stroke-width="5" stroke-linecap="round"/>' +
        eyes(p.eyes) +
        '<ellipse cx="-40" cy="14" rx="12" ry="8" fill="' + C.cheek + '" opacity=".85"/>' +
        '<ellipse cx="40" cy="14" rx="12" ry="8" fill="' + C.cheek + '" opacity=".85"/>' +
        mouth(p.mouth) +
        p.hands.map(function (h) { return hand(h[0], h[1], h[2]); }).join('') +
      '</g>' + (p.extra || '');
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-160 -160 320 320"' + size + ' role="img" aria-label="' + title + '" data-ws-char="' + pose + '"><title>' + title + '</title>' + inner + '</svg>';
  }

  /* ---------- 장면 배경(1600x900). 큰 덩어리, 잔무늬 없음 ---------- */
  function flakes(n, seed, area) {
    var s = '', x = seed;
    function rnd() { x = (x * 9301 + 49297) % 233280; return x / 233280; }
    for (var i = 0; i < n; i++) {
      var cx = Math.round(rnd() * 1600), cy = Math.round(rnd() * (area || 640)), r = 5 + Math.round(rnd() * 9);
      s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="#ffffff" opacity="' + (0.55 + rnd() * 0.45).toFixed(2) + '"/>';
    }
    return s;
  }
  var SCENES = {
    /* 하늘 구름 마을에서 내려오는 장면(1일차) */
    sky: function () {
      return '<rect width="1600" height="900" fill="#0b1a2e"/>' +
        '<rect y="560" width="1600" height="340" fill="#13294a"/>' +
        cloud(220, 170, 1.3) + cloud(1280, 130, 1.1) + cloud(760, 90, 0.8) +
        flakes(26, 7, 520) +
        '<path d="M0 700 Q400 640 800 690 T1600 680 L1600 900 L0 900 Z" fill="#e8f4ff"/>' +
        '<path d="M0 700 Q400 640 800 690 T1600 680" stroke="#1b4f9c" stroke-width="8" fill="none"/>';
    },
    /* 눈이 펑펑 오는 마을(2일차) */
    snow: function () {
      return '<rect width="1600" height="900" fill="#0f2240"/>' +
        house(180, 470, '#e53935') + house(1240, 490, '#1e88e5') +
        flakes(70, 21, 700) +
        '<path d="M0 690 Q300 650 620 680 T1200 670 T1600 690 L1600 900 L0 900 Z" fill="#ffffff"/>' +
        '<path d="M0 690 Q300 650 620 680 T1200 670 T1600 690" stroke="#1b4f9c" stroke-width="8" fill="none"/>';
    },
    /* 우리 교실 창가(만남, 나누기) */
    classroom: function () {
      return '<rect width="1600" height="900" fill="#13294a"/>' +
        '<rect x="160" y="120" width="560" height="440" rx="20" fill="#0b1a2e" stroke="#ffd400" stroke-width="14"/>' +
        '<path d="M440 120 V560 M160 340 H720" stroke="#ffd400" stroke-width="12"/>' +
        '<g clip-path="url(#win)">' + flakes(18, 3, 560) + '</g>' +
        '<clipPath id="win"><rect x="167" y="127" width="546" height="426"/></clipPath>' +
        '<rect y="700" width="1600" height="200" fill="#5d4037"/><rect y="700" width="1600" height="16" fill="#3e2723"/>';
    },
    /* 밤하늘(끝 인사) */
    night: function () {
      return '<rect width="1600" height="900" fill="#08132a"/>' +
        '<circle cx="1320" cy="170" r="90" fill="#ffd400"/><circle cx="1360" cy="140" r="84" fill="#08132a"/>' +
        flakes(40, 13, 600) +
        '<path d="M0 720 Q500 670 1000 710 T1600 700 L1600 900 L0 900 Z" fill="#e8f4ff"/>';
    }
  };
  function cloud(x, y, s) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' +
      '<path d="M-130 40 a50 50 0 0 1 40 -70 a70 70 0 0 1 120 -20 a55 55 0 0 1 90 40 a45 45 0 0 1 0 50 Z" fill="#e8f4ff" stroke="#1b4f9c" stroke-width="8" stroke-linejoin="round"/></g>';
  }
  function house(x, y, roof) {
    return '<g transform="translate(' + x + ' ' + y + ')">' +
      '<rect x="0" y="60" width="200" height="170" fill="#fff3e0" stroke="#1b4f9c" stroke-width="8"/>' +
      '<path d="M-20 70 L100 -20 L220 70 Z" fill="' + roof + '" stroke="#1b4f9c" stroke-width="8" stroke-linejoin="round"/>' +
      '<path d="M-20 70 L100 -20 L220 70" stroke="#ffffff" stroke-width="14" fill="none" stroke-linejoin="round" opacity=".95"/>' +
      '<rect x="74" y="140" width="52" height="90" fill="#8d6e63" stroke="#1b4f9c" stroke-width="6"/>' +
      '<rect x="20" y="96" width="44" height="40" fill="#ffd400" stroke="#1b4f9c" stroke-width="6"/>' +
      '</g>';
  }
  var POS = { classroom: 1100 };
  /* name: 학생 A가 지은 눈송이 이름(있으면 대체 텍스트에 넣는다) */
  function scene(sceneId, pose, name) {
    if (!SCENES[sceneId]) sceneId = 'sky';
    if (!POSES[pose]) pose = 'hello';
    var bgFile = sceneFile(sceneId);
    probe(bgFile);
    var bg = flowOk[bgFile] ? flowImage(bgFile, 0, 0, 1600, 900, true) : SCENES[sceneId]();
    var t = esc(withName(SCENE_ALT[sceneId] + '에서 ' + POSE_ALT[pose], name));
    var who = svg(pose).replace(/^<svg[^>]*>/, '<g>').replace(/<title>.*?<\/title>/, '').replace(/<\/svg>$/, '</g>');
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="img" aria-label="' + t + '"' +
      ' data-ws-scene="' + sceneId + '" data-ws-pose="' + pose + '" data-ws-name="' + esc(name || '') + '"><title>' + t + '</title>' + bg +
      '<g transform="translate(' + (POS[sceneId] || 800) + ' 430) scale(2.15)">' + who + '</g></svg>';
  }
  /* 화면을 열 때 미리 확인해 두면 첫 장면부터 Flow 그림이 나온다 */
  Object.keys(POSES).forEach(function (p) { probe(charFile(p)); });
  Object.keys(SCENES).forEach(function (id) { probe(sceneFile(id)); });

  window.WSChar = { svg: svg, scene: scene, poses: Object.keys(POSES), scenes: Object.keys(SCENES), alt: { pose: POSE_ALT, scene: SCENE_ALT }, flowDir: FLOW_DIR, flowStatus: function () { return Object.assign({}, flowOk); } };
})();
