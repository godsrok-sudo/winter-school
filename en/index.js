/* 겨울 계절학교 영어 영역 1~10일차 선택 화면 스크립트. 담당: Antigravity. */
(function () {
  'use strict';

  var MODE_SUMMARY = {
    A: '학생 A 모드: 큰 글자 고대비 낱말 카드와 첫소리 알파벳 활동이 함께 나옵니다.',
    B: '학생 B 모드: 소리만으로 완결됩니다. 활동 1·2·4는 따라 말한 뒤 아무 곳이나 눌러 진행하고, 활동 3은 큰 칸을 한 번 누르면 읽어 주고 두 번 누르면 고릅니다.',
    C: '학생 C 모드: 고대비 색 칸을 두드리며 챈트와 낱말을 익힙니다.',
    D: '학생 D 모드: 매일 똑같은 시작·끝 신호음과 문장 틀로 안정감 있게 진행합니다.'
  };

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function initIndexPage() {
    var grid = document.getElementById('en-day-grid');
    var modeDesc = document.getElementById('en-mode-desc');
    var logList = document.getElementById('en-log-list');
    var logEmpty = document.getElementById('en-log-empty');
    var logSection = document.getElementById('en-log-viewer');

    function updateModeText() {
      var st = WS.Settings.get().student || 'A';
      if (modeDesc) modeDesc.textContent = MODE_SUMMARY[st] || '';
    }

    var bar = WS.teacherBar({
      home: '../index.html',
      onStudentChange: function () {
        updateModeText();
      }
    });

    /* 소리 확인 버튼 (아이패드 Safari 소리 잠금 해제 및 테스트용) */
    var testBtn = el('button', null, '소리 확인');
    testBtn.type = 'button';
    testBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      WS.unlock();
      WS.Sound.start();
      WS.sayAll([
        { text: '영어 수업 소리 확인입니다.', lang: 'ko-KR' },
        { text: 'Hello! Winter school!', lang: 'en-US', rate: 0.9 }
      ]);
    });
    bar.appendChild(testBtn);

    /* 관찰 기록 열기/닫기 버튼 */
    var logBtn = el('button', null, '영어 관찰 기록');
    logBtn.type = 'button';
    logBtn.setAttribute('aria-expanded', 'false');
    logBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var opening = logSection.hidden;
      logSection.hidden = !opening;
      logBtn.setAttribute('aria-expanded', opening ? 'true' : 'false');
      if (opening) renderLogs();
    });
    bar.appendChild(logBtn);

    updateModeText();

    /* 1~10일차 카드 생성 */
    var days = window.EN_DAYS || [];
    days.forEach(function (d) {
      var card = el('a', 'en-day-card');
      card.href = 'day.html?day=' + d.day;
      var wordLabels = d.words.map(function (w) { return w.display; }).join(' · ');
      card.setAttribute('aria-label', d.day + '일차, ' + d.theme + '. 오늘의 낱말: ' + d.words.map(function (w) { return w.display + ' ' + w.ko; }).join(', '));

      card.appendChild(el('span', 'en-day-num', d.day + '일차'));
      card.appendChild(el('span', 'en-day-theme', d.theme));
      card.appendChild(el('span', 'en-day-words', wordLabels));
      grid.appendChild(card);
    });

    function renderLogs() {
      logList.innerHTML = '';
      var enLogs = WS.Log.all().filter(function (entry) { return entry.subject === 'en'; }).reverse();
      if (!enLogs.length) {
        logEmpty.hidden = false;
        return;
      }
      logEmpty.hidden = true;
      enLogs.slice(0, 40).forEach(function (entry) {
        var stamp = entry.t ? entry.t.slice(0, 16).replace('T', ' ') : '';
        var text = '[' + entry.day + '일차] 학생 ' + entry.student + ' · ' + entry.activity + ' : ' + entry.result;
        if (entry.note) text += ' (' + entry.note + ')';
        if (stamp) text += ' [' + stamp + ']';
        logList.appendChild(el('li', null, text));
      });
    }
  }

  window.EN_INDEX = { initIndexPage: initIndexPage };
})();
