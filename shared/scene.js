/* 학생 C·D 활동 그림: 크고 단순하고 대비가 큰 SVG(짙은 남색 바탕 위 노랑·흰색·주황·하늘색).
 * art = { shape, n, state }. n 이 있으면 같은 모양을 n개 늘어놓는다(수 세기). 깜빡임·움직임 없음.
 * 모양 목록과 뜻: docs/제작_규격.md 6절. 그림 바뀜은 늘 소리(say)로도 알린다(학생 D). */
(function () {
  'use strict';
  var Y = '#ffd400', W = '#ffffff', O = '#ff8c1a', B = '#4fc3f7', G = '#66dd66', R = '#ff5a5a', K = '#0b1a2e', N = '#13294a';
  var S = 'stroke="' + K + '" stroke-width="3" stroke-linejoin="round"';
  /* 모양 하나 = 0~100 칸 안의 SVG 조각. state 를 받는 것은 함수 */
  var SHAPES = {
    swallow: function (st) {
      return '<path d="M10 45 Q35 25 55 40 L90 20 L70 50 L90 75 L55 58 Q35 70 10 45Z" fill="' + B + '" ' + S + '/>' +
        '<circle cx="24" cy="42" r="4" fill="' + K + '"/><path d="M8 46 L0 49 L8 51Z" fill="' + O + '"/>' +
        '<path d="M40 60 L40 82 M54 60 L54 82" stroke="' + Y + '" stroke-width="7"/>' +
        /* 붕대: 단계마다 흰 띠가 넓어진다(1, 2), 3은 다 감고 둘레에 노란 테 */
        (st ? '<rect x="32" y="60" width="30" height="' + [0, 9, 17, 24][Math.min(st, 3)] + '" rx="4" fill="' + W + '" ' + S + '/>' : '') +
        (st >= 3 ? '<circle cx="50" cy="50" r="46" fill="none" stroke="' + Y + '" stroke-width="6"/>' : '');
    },
    gourd: function (st) {
      st = st || 0;
      if (st >= 3) return '<path d="M8 55 A42 34 0 0 0 92 55Z" fill="' + O + '" ' + S + '/><ellipse cx="50" cy="55" rx="42" ry="10" fill="' + W + '" ' + S + '/>' +
        '<circle cx="38" cy="52" r="4" fill="' + Y + '"/><circle cx="52" cy="50" r="4" fill="' + Y + '"/><circle cx="64" cy="54" r="4" fill="' + Y + '"/>';
      /* 1: 가운데 굵은 금, 2: 두 쪽이 벌어져 안쪽 흰색이 크게 보임 */
      if (st === 2) return '<path d="M46 22 A40 34 0 0 0 46 90Z" fill="' + Y + '" ' + S + ' transform="translate(-6 0)"/><path d="M54 22 A40 34 0 0 1 54 90Z" fill="' + Y + '" ' + S + ' transform="translate(6 0)"/><rect x="42" y="24" width="16" height="64" fill="' + W + '"/><rect x="46" y="10" width="8" height="14" fill="' + G + '" ' + S + '/>';
      return '<ellipse cx="50" cy="56" rx="40" ry="34" fill="' + Y + '" ' + S + '/><rect x="46" y="10" width="8" height="14" fill="' + G + '" ' + S + '/>' + (st === 1 ? '<rect x="44" y="22" width="12" height="68" fill="' + K + '"/>' : '');
    },
    rice: function () { return '<path d="M12 50 L88 50 L78 88 L22 88Z" fill="' + O + '" ' + S + '/><ellipse cx="50" cy="48" rx="38" ry="18" fill="' + W + '" ' + S + '/>'; },
    cloth: function () { return '<path d="M15 25 L85 25 L80 85 L20 85Z" fill="' + R + '" ' + S + '/><path d="M20 45 L80 45 M22 65 L78 65" stroke="' + Y + '" stroke-width="6"/>'; },
    house: function () { return '<path d="M8 48 L50 15 L92 48Z" fill="' + O + '" ' + S + '/><rect x="18" y="48" width="64" height="40" fill="' + W + '" ' + S + '/><rect x="42" y="62" width="16" height="26" fill="' + K + '"/>'; },
    turtle: function () { return '<ellipse cx="48" cy="58" rx="34" ry="22" fill="' + G + '" ' + S + '/><circle cx="88" cy="56" r="9" fill="' + G + '" ' + S + '/><path d="M30 50 L66 50 M48 38 L48 76" stroke="' + K + '" stroke-width="3"/>'; },
    rabbit: function () { return '<ellipse cx="36" cy="22" rx="7" ry="20" fill="' + W + '" ' + S + '/><ellipse cx="58" cy="22" rx="7" ry="20" fill="' + W + '" ' + S + '/><circle cx="47" cy="58" r="28" fill="' + W + '" ' + S + '/><circle cx="38" cy="54" r="4" fill="' + K + '"/><circle cx="56" cy="54" r="4" fill="' + K + '"/>'; },
    wave: function (st) {
      st = st || 0; var out = '';
      for (var k = 0; k < 3; k++) out += '<path d="M0 ' + (40 + k * 18) + ' Q12 ' + (30 + k * 18) + ' 25 ' + (40 + k * 18) + ' T50 ' + (40 + k * 18) + ' T75 ' + (40 + k * 18) + ' T100 ' + (40 + k * 18) + '" stroke="' + (k < st ? Y : B) + '" stroke-width="13" fill="none"/>';
      return out;
    },
    palace: function () { return '<path d="M10 40 L50 12 L90 40Z" fill="' + R + '" ' + S + '/><rect x="18" y="40" width="64" height="46" fill="' + Y + '" ' + S + '/><path d="M40 86 L40 62 A10 10 0 0 1 60 62 L60 86" fill="' + K + '"/>'; },
    rock: function () { return '<path d="M10 85 L22 45 L50 30 L80 42 L92 85Z" fill="#9e9e9e" ' + S + '/>'; },
    forest: function () { return '<path d="M25 15 L45 60 L5 60Z M70 10 L95 62 L45 62Z" fill="' + G + '" ' + S + '/><rect x="21" y="60" width="8" height="22" fill="' + O + '"/><rect x="66" y="62" width="8" height="22" fill="' + O + '"/>'; },
    envelope: function () { return '<rect x="10" y="25" width="80" height="54" rx="4" fill="' + W + '" ' + S + '/><path d="M10 25 L50 58 L90 25" fill="none" stroke="' + K + '" stroke-width="4"/>'; },
    cup: function () { return '<path d="M22 22 L78 22 L70 88 L30 88Z" fill="' + B + '" ' + S + '/><rect x="18" y="16" width="64" height="8" rx="3" fill="' + W + '" ' + S + '/>'; },
    tangerine: function () { return '<circle cx="50" cy="56" r="34" fill="' + O + '" ' + S + '/><path d="M50 22 Q60 8 72 14 Q60 22 50 22Z" fill="' + G + '" ' + S + '/>'; },
    cookie: function () { return '<circle cx="50" cy="50" r="36" fill="#d9a066" ' + S + '/><circle cx="38" cy="40" r="5" fill="' + K + '"/><circle cx="60" cy="46" r="5" fill="' + K + '"/><circle cx="46" cy="64" r="5" fill="' + K + '"/>'; },
    chair: function () { return '<rect x="28" y="12" width="44" height="42" rx="4" fill="' + O + '" ' + S + '/><rect x="22" y="52" width="56" height="10" fill="' + O + '" ' + S + '/><path d="M28 62 L28 92 M72 62 L72 92" stroke="' + W + '" stroke-width="7"/>'; },
    star: function () { return '<path d="M50 8 L61 38 L93 38 L67 57 L77 90 L50 70 L23 90 L33 57 L7 38 L39 38Z" fill="' + Y + '" ' + S + '/>'; },
    snowball: function () { return '<circle cx="50" cy="52" r="36" fill="' + W + '" ' + S + '/>'; },
    box: function () { return '<rect x="12" y="35" width="76" height="52" fill="' + O + '" ' + S + '/><path d="M12 35 L50 18 L88 35" fill="' + Y + '" ' + S + '/>'; },
    window: function () { return '<rect x="12" y="12" width="76" height="76" fill="' + B + '" ' + S + '/><path d="M50 12 L50 88 M12 50 L88 50" stroke="' + W + '" stroke-width="7"/>'; },
    door: function (st) {
      return st ? '<rect x="20" y="8" width="60" height="86" fill="' + K + '" stroke="' + W + '" stroke-width="4"/><path d="M20 8 L44 16 L44 88 L20 94Z" fill="' + O + '" ' + S + '/><circle cx="62" cy="50" r="18" fill="' + Y + '" ' + S + '/>'
        : '<rect x="20" y="8" width="60" height="86" fill="' + O + '" ' + S + '/><circle cx="68" cy="54" r="5" fill="' + Y + '"/>';
    },
    leo: function () { return '<circle cx="50" cy="38" r="24" fill="' + Y + '" ' + S + '/><circle cx="42" cy="34" r="4" fill="' + K + '"/><circle cx="58" cy="34" r="4" fill="' + K + '"/><path d="M40 46 Q50 54 60 46" stroke="' + K + '" stroke-width="4" fill="none"/><path d="M20 96 Q20 64 50 64 Q80 64 80 96Z" fill="' + B + '" ' + S + '/>'; },
    hand: function () { return '<rect x="30" y="45" width="42" height="45" rx="10" fill="' + Y + '" ' + S + '/>' + [30, 41, 52, 63].map(function (x) { return '<rect x="' + x + '" y="14" width="10" height="38" rx="5" fill="' + Y + '" ' + S + '/>'; }).join('') + '<rect x="12" y="50" width="26" height="10" rx="5" fill="' + Y + '" ' + S + '/>'; },
    book: function (st) {
      return st ? '<path d="M50 25 L10 18 L10 82 L50 88Z M50 25 L90 18 L90 82 L50 88Z" fill="' + W + '" ' + S + '/><path d="M18 35 L42 38 M18 50 L42 53 M58 38 L82 35 M58 53 L82 50" stroke="' + K + '" stroke-width="3"/>'
        : '<rect x="22" y="14" width="56" height="74" rx="4" fill="' + R + '" ' + S + '/><rect x="30" y="26" width="40" height="12" fill="' + Y + '"/>';
    },
    sun: function () { return '<circle cx="50" cy="50" r="24" fill="' + Y + '" ' + S + '/>' + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { var r = a * Math.PI / 180; return '<path d="M' + (50 + 32 * Math.cos(r)) + ' ' + (50 + 32 * Math.sin(r)) + ' L' + (50 + 44 * Math.cos(r)) + ' ' + (50 + 44 * Math.sin(r)) + '" stroke="' + Y + '" stroke-width="7"/>'; }).join(''); },
    snow: function () { return [0, 60, 120].map(function (a) { return '<path d="M50 50 L' + (50 + 40 * Math.cos(a * Math.PI / 180)) + ' ' + (50 + 40 * Math.sin(a * Math.PI / 180)) + ' M50 50 L' + (50 - 40 * Math.cos(a * Math.PI / 180)) + ' ' + (50 - 40 * Math.sin(a * Math.PI / 180)) + '" stroke="' + W + '" stroke-width="8" stroke-linecap="round"/>'; }).join(''); },
    mitten: function () { return '<path d="M30 90 L30 35 Q30 12 50 12 Q70 12 70 35 L70 90Z" fill="' + R + '" ' + S + '/><path d="M30 50 Q12 48 16 30 Q22 24 30 34" fill="' + R + '" ' + S + '/><rect x="28" y="78" width="44" height="12" fill="' + W + '" ' + S + '/>'; },
    hat: function () { return '<path d="M18 70 Q18 20 50 20 Q82 20 82 70Z" fill="' + Y + '" ' + S + '/><rect x="12" y="66" width="76" height="16" rx="6" fill="' + W + '" ' + S + '/><circle cx="50" cy="16" r="8" fill="' + W + '" ' + S + '/>'; },
    path: function (st) {
      st = st || 0; var out = '<path d="M30 96 L44 4 L56 4 L70 96Z" fill="#9e9e9e" ' + S + '/>';
      for (var k = 0; k < Math.min(st, 4); k++) out += '<ellipse cx="' + (k % 2 ? 60 : 40) + '" cy="' + (82 - k * 21) + '" rx="11" ry="13" fill="' + Y + '" ' + S + '/>';
      return out;
    },
    library: function () { return '<path d="M8 36 L50 10 L92 36Z" fill="' + B + '" ' + S + '/><rect x="14" y="36" width="72" height="52" fill="' + W + '" ' + S + '/>' + [24, 44, 64].map(function (x) { return '<rect x="' + x + '" y="44" width="10" height="44" fill="' + B + '"/>'; }).join(''); },
    /* ---- 3~10일차(2026-12-16 회의) ---- */
    tiger: function () { return '<circle cx="50" cy="52" r="34" fill="' + O + '" ' + S + '/><path d="M22 28 L28 12 L40 24Z M78 28 L72 12 L60 24Z" fill="' + O + '" ' + S + '/>' +
      '<path d="M50 20 L50 32 M30 40 L40 44 M70 40 L60 44 M24 58 L36 58 M76 58 L64 58" stroke="' + K + '" stroke-width="5"/><circle cx="40" cy="50" r="5" fill="' + K + '"/><circle cx="60" cy="50" r="5" fill="' + K + '"/><path d="M42 68 Q50 74 58 68" stroke="' + K + '" stroke-width="4" fill="none"/>'; },
    /* 솥: 0 빈 솥, 1 김 한 줄, 2 김 두 줄, 3 김 셋과 노란 테(다 됨) */
    pot: function (st) {
      st = st || 0; var out = '<path d="M14 48 L86 48 L78 88 L22 88Z" fill="#555" ' + S + '/><rect x="8" y="42" width="84" height="10" rx="4" fill="#777" ' + S + '/>' + (st ? '<ellipse cx="50" cy="47" rx="38" ry="6" fill="' + R + '"/>' : '');
      for (var k = 0; k < Math.min(st, 3); k++) out += '<path d="M' + (32 + k * 18) + ' 38 Q' + (26 + k * 18) + ' 26 ' + (32 + k * 18) + ' 16" stroke="' + W + '" stroke-width="6" fill="none" stroke-linecap="round"/>';
      return out + (st >= 3 ? '<circle cx="50" cy="52" r="46" fill="none" stroke="' + Y + '" stroke-width="5"/>' : '');
    },
    bowl: function () { return '<path d="M12 44 L88 44 Q86 86 50 86 Q14 86 12 44Z" fill="' + W + '" ' + S + '/><ellipse cx="50" cy="44" rx="38" ry="9" fill="' + R + '" ' + S + '/><rect x="38" y="84" width="24" height="8" fill="' + W + '" ' + S + '/>'; },
    chestnut: function () { return '<path d="M50 14 Q86 40 80 70 Q72 92 50 92 Q28 92 20 70 Q14 40 50 14Z" fill="#8b4a1c" ' + S + '/><path d="M24 74 Q50 86 76 74" stroke="' + Y + '" stroke-width="6" fill="none"/>'; },
    /* 멍석: 0 펼침, 1 반쯤 말림, 2 다 말림 */
    mat: function (st) {
      if (st >= 2) return '<rect x="10" y="38" width="80" height="34" rx="17" fill="' + Y + '" ' + S + '/><circle cx="18" cy="55" r="14" fill="' + O + '" ' + S + '/>';
      if (st === 1) return '<rect x="10" y="52" width="50" height="30" fill="' + Y + '" ' + S + '/><circle cx="68" cy="58" r="22" fill="' + O + '" ' + S + '/>';
      return '<rect x="10" y="40" width="80" height="42" fill="' + Y + '" ' + S + '/><path d="M10 54 L90 54 M10 68 L90 68" stroke="' + O + '" stroke-width="4"/>';
    },
    millstone: function () { return '<ellipse cx="50" cy="64" rx="40" ry="20" fill="#9e9e9e" ' + S + '/><ellipse cx="50" cy="46" rx="40" ry="20" fill="#bdbdbd" ' + S + '/><circle cx="50" cy="46" r="6" fill="' + K + '"/><rect x="80" y="30" width="8" height="20" fill="' + O + '"/>'; },
    /* 나무: state 0~3 은 노란 동그라미(오른 자리)가 아래에서 위로 */
    tree: function (st) {
      st = st || 0; var out = '<rect x="42" y="40" width="16" height="56" fill="#8b4a1c" ' + S + '/><circle cx="50" cy="30" r="26" fill="' + G + '" ' + S + '/>';
      if (st) out += '<circle cx="50" cy="' + [0, 84, 62, 26][Math.min(st, 3)] + '" r="10" fill="' + Y + '" ' + S + '/>';
      return out;
    },
    rope: function () { return '<path d="M50 0 L50 96" stroke="' + Y + '" stroke-width="12"/>' + [12, 30, 48, 66, 84].map(function (y) { return '<path d="M44 ' + y + ' L56 ' + (y + 8) + '" stroke="' + O + '" stroke-width="4"/>'; }).join(''); },
    moon: function () { return '<circle cx="46" cy="50" r="38" fill="' + Y + '" ' + S + '/><circle cx="64" cy="40" r="32" fill="' + N + '"/>'; },
    /* 도끼: 0 쇠, 1 은, 2 금 */
    axe: function (st) {
      var c = st >= 2 ? Y : st === 1 ? W : '#777';
      return '<rect x="46" y="20" width="10" height="74" rx="3" fill="#8b4a1c" ' + S + '/><path d="M54 16 L88 10 Q96 32 88 52 L54 46Z" fill="' + c + '" ' + S + '/>';
    },
    bell: function () { return '<path d="M22 76 Q24 24 50 22 Q76 24 78 76Z" fill="' + Y + '" ' + S + '/><rect x="14" y="72" width="72" height="10" rx="4" fill="' + O + '" ' + S + '/><circle cx="50" cy="88" r="7" fill="' + O + '" ' + S + '/><rect x="44" y="10" width="12" height="14" fill="' + O + '" ' + S + '/>'; },
    magpie: function () { return '<path d="M14 48 Q36 24 60 40 L92 28 L78 52 L92 70 L60 60 Q36 72 14 48Z" fill="' + K + '" stroke="' + W + '" stroke-width="3"/><path d="M34 50 Q50 40 60 52 Q48 62 34 50Z" fill="' + W + '"/><circle cx="26" cy="44" r="4" fill="' + W + '"/><path d="M12 48 L2 50 L12 53Z" fill="' + O + '"/>'; },
    ant: function () { return '<circle cx="22" cy="54" r="12" fill="' + O + '" ' + S + '/><ellipse cx="46" cy="54" rx="10" ry="9" fill="' + O + '" ' + S + '/><ellipse cx="74" cy="54" rx="18" ry="14" fill="' + O + '" ' + S + '/>' +
      '<path d="M40 62 L32 82 M46 63 L46 84 M52 62 L60 82 M18 44 L10 28 M26 44 L32 28" stroke="' + W + '" stroke-width="4"/>'; },
    /* 곡식 자루(볏단·먹이 자루) */
    sack: function () { return '<path d="M26 30 Q18 90 30 90 L70 90 Q82 90 74 30Z" fill="#d9a066" ' + S + '/><path d="M30 30 L40 16 L60 16 L70 30Z" fill="' + Y + '" ' + S + '/><path d="M34 30 L66 30" stroke="' + O + '" stroke-width="6"/>'; },
    sheaf: function () { return '<path d="M50 50 L22 8 M50 50 L36 6 M50 50 L50 4 M50 50 L64 6 M50 50 L78 8" stroke="' + Y + '" stroke-width="6"/><path d="M38 48 L62 48 L68 94 L32 94Z" fill="' + Y + '" ' + S + '/><rect x="34" y="56" width="32" height="8" fill="' + O + '"/>'; },
    persimmon: function () { return '<path d="M20 50 Q20 20 50 20 Q80 20 80 50 Q80 86 50 86 Q20 86 20 50Z" fill="' + O + '" ' + S + '/><path d="M36 20 L50 30 L64 20 L50 12Z" fill="' + G + '" ' + S + '/><path d="M50 12 L50 2" stroke="#8b4a1c" stroke-width="5"/>'; },
    club: function () { return '<path d="M40 92 L46 40 L54 40 L60 92Z" fill="#8b4a1c" ' + S + '/><ellipse cx="50" cy="28" rx="22" ry="24" fill="#c47a2c" ' + S + '/>' + [[40, 20], [58, 18], [50, 36], [36, 34], [62, 32]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" fill="' + Y + '"/>'; }).join(''); },
    /* 눈사람: 0 아래 눈덩이, 1 머리, 2 눈·코, 3 단추와 모자 */
    snowman: function (st) {
      st = st || 0; var out = '<circle cx="50" cy="70" r="26" fill="' + W + '" ' + S + '/>';
      if (st >= 1) out += '<circle cx="50" cy="32" r="18" fill="' + W + '" ' + S + '/>';
      if (st >= 2) out += '<circle cx="44" cy="29" r="3" fill="' + K + '"/><circle cx="56" cy="29" r="3" fill="' + K + '"/><path d="M50 33 L62 36 L50 38Z" fill="' + O + '"/>';
      if (st >= 3) out += '<circle cx="50" cy="62" r="4" fill="' + K + '"/><circle cx="50" cy="76" r="4" fill="' + K + '"/><rect x="36" y="8" width="28" height="8" fill="' + R + '" ' + S + '/><rect x="30" y="15" width="40" height="5" fill="' + R + '"/>';
      return out;
    },
    scarf: function () { return '<path d="M14 30 Q50 46 86 30 L86 46 Q50 62 14 46Z" fill="' + R + '" ' + S + '/><rect x="58" y="44" width="16" height="46" fill="' + R + '" ' + S + '/><path d="M58 80 L74 80" stroke="' + W + '" stroke-width="5"/>'; },
    coat: function () { return '<path d="M30 14 L70 14 L90 40 L80 48 L74 40 L74 92 L26 92 L26 40 L20 48 L10 40Z" fill="' + B + '" ' + S + '/><path d="M50 14 L50 92" stroke="' + K + '" stroke-width="3"/><circle cx="56" cy="40" r="3" fill="' + Y + '"/><circle cx="56" cy="58" r="3" fill="' + Y + '"/><circle cx="56" cy="76" r="3" fill="' + Y + '"/>'; },
    fishbread: function () { return '<path d="M12 50 Q36 22 68 40 L90 24 L86 50 L90 76 L68 60 Q36 78 12 50Z" fill="#d9a066" ' + S + '/><circle cx="28" cy="46" r="4" fill="' + K + '"/><path d="M42 42 Q46 50 42 58 M54 42 Q58 50 54 58" stroke="' + O + '" stroke-width="4" fill="none"/>'; },
    ricecake: function () { return '<ellipse cx="50" cy="56" rx="36" ry="22" fill="' + W + '" ' + S + '/><ellipse cx="50" cy="50" rx="36" ry="22" fill="' + W + '" ' + S + '/><path d="M30 46 Q50 56 70 46" stroke="' + G + '" stroke-width="4" fill="none"/>'; },
    bear: function () { return '<circle cx="26" cy="24" r="12" fill="#8b4a1c" ' + S + '/><circle cx="74" cy="24" r="12" fill="#8b4a1c" ' + S + '/><circle cx="50" cy="52" r="36" fill="#8b4a1c" ' + S + '/><ellipse cx="50" cy="64" rx="16" ry="12" fill="#d9a066"/><circle cx="50" cy="60" r="5" fill="' + K + '"/><circle cx="38" cy="44" r="5" fill="' + K + '"/><circle cx="62" cy="44" r="5" fill="' + K + '"/>'; },
    penguin: function () { return '<ellipse cx="50" cy="54" rx="30" ry="40" fill="' + K + '" stroke="' + W + '" stroke-width="3"/><ellipse cx="50" cy="62" rx="20" ry="30" fill="' + W + '"/><circle cx="42" cy="30" r="4" fill="' + W + '"/><circle cx="58" cy="30" r="4" fill="' + W + '"/><path d="M44 38 L56 38 L50 46Z" fill="' + O + '"/><path d="M34 94 L44 90 M66 94 L56 90" stroke="' + O + '" stroke-width="6"/>'; },
    sled: function () { return '<rect x="16" y="40" width="68" height="18" rx="4" fill="' + R + '" ' + S + '/><path d="M22 58 L22 72 M78 58 L78 72" stroke="' + W + '" stroke-width="5"/><path d="M8 72 L84 72 Q96 72 94 60" stroke="' + Y + '" stroke-width="7" fill="none"/>'; },
    gift: function () { return '<rect x="14" y="40" width="72" height="50" fill="' + R + '" ' + S + '/><rect x="10" y="28" width="80" height="14" fill="' + R + '" ' + S + '/><path d="M50 28 L50 90" stroke="' + Y + '" stroke-width="10"/><path d="M50 28 Q34 6 26 22 Q34 30 50 28 Q66 6 74 22 Q66 30 50 28Z" fill="' + Y + '" ' + S + '/>'; },
    drum: function () { return '<rect x="16" y="36" width="68" height="44" fill="' + R + '" ' + S + '/><ellipse cx="50" cy="36" rx="34" ry="12" fill="' + W + '" ' + S + '/><ellipse cx="50" cy="80" rx="34" ry="12" fill="' + R + '" ' + S + '/><path d="M16 44 L34 72 L50 44 L66 72 L84 44" stroke="' + Y + '" stroke-width="4" fill="none"/>'; },
    pouch: function () { return '<path d="M26 40 Q10 92 50 92 Q90 92 74 40Z" fill="' + R + '" ' + S + '/><path d="M30 40 L38 18 L62 18 L70 40Z" fill="' + R + '" ' + S + '/><path d="M30 40 L70 40" stroke="' + Y + '" stroke-width="6"/><circle cx="50" cy="64" r="10" fill="' + Y + '"/>'; },
    coin: function () { return '<circle cx="50" cy="50" r="38" fill="' + Y + '" ' + S + '/><rect x="42" y="42" width="16" height="16" fill="' + N + '"/>'; },
    nest: function () { return '<path d="M10 56 Q50 96 90 56Z" fill="#8b4a1c" ' + S + '/><path d="M14 58 Q50 70 86 58" stroke="' + Y + '" stroke-width="4" fill="none"/><ellipse cx="38" cy="54" rx="9" ry="7" fill="' + W + '"/><ellipse cx="60" cy="54" rx="9" ry="7" fill="' + W + '"/>'; },
    goblin: function () { return '<circle cx="50" cy="56" r="32" fill="' + B + '" ' + S + '/><path d="M40 26 L46 6 L54 26Z" fill="' + Y + '" ' + S + '/><circle cx="38" cy="52" r="6" fill="' + W + '"/><circle cx="62" cy="52" r="6" fill="' + W + '"/><circle cx="38" cy="52" r="3" fill="' + K + '"/><circle cx="62" cy="52" r="3" fill="' + K + '"/><path d="M36 70 Q50 80 64 70" stroke="' + K + '" stroke-width="4" fill="none"/>'; },
    stage: function () { return '<rect x="6" y="60" width="88" height="30" fill="#8b4a1c" ' + S + '/><path d="M6 10 L30 10 Q24 40 6 56Z M94 10 L70 10 Q76 40 94 56Z" fill="' + R + '" ' + S + '/><rect x="6" y="6" width="88" height="8" fill="' + Y + '"/>'; }
  };
  function one(shape, state) {
    var f = SHAPES[shape]; if (!f) return '';
    return typeof f === 'function' ? f(state) : f;
  }
  /* art 하나를 SVG 문자열로. n 개면 두 줄까지 고르게 놓는다 */
  function svg(art, title) {
    art = art || {};
    if (art.rows) {
      var cw = Math.max.apply(null, art.rows.concat([1])) * 110, rh = art.rows.length * 110, rb = '';
      art.rows.forEach(function (c, r) { for (var j = 0; j < c; j++) rb += '<g transform="translate(' + (j * 110 + 5) + ' ' + (r * 110 + 5) + ')">' + one(art.shape, art.state) + '</g>'; });
      return '<svg viewBox="0 0 ' + cw + ' ' + rh + '" role="img" aria-label="' + String(title || '').replace(/"/g, '') + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + cw + '" height="' + rh + '" fill="' + N + '"/>' + rb + '<path d="M0 110 L' + cw + ' 110" stroke="' + W + '" stroke-width="3" stroke-dasharray="10 8"/></svg>';
    }
    var n = Math.max(1, Math.min(art.n || 1, 10)), cols = n <= 5 ? n : Math.ceil(n / 2), rows = n <= 5 ? 1 : 2;
    var w = cols * 110, h = rows * 110, body = '';
    if (art.n === 0) { w = 110; h = 110; body = ''; }
    else for (var k = 0; k < n; k++) body += '<g transform="translate(' + ((k % cols) * 110 + 5) + ' ' + (Math.floor(k / cols) * 110 + 5) + ')">' + one(art.shape, art.state) + '</g>';
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + String(title || '').replace(/"/g, '') + '" xmlns="http://www.w3.org/2000/svg"><rect width="' + w + '" height="' + h + '" fill="' + N + '"/>' + body + '</svg>';
  }
  window.WSScene = { svg: svg, SHAPES: Object.keys(SHAPES), has: function (s) { return !!SHAPES[s]; } };
})();
