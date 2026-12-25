/* 앱 설치 안내 — 카톡에서 주소를 누르면 사파리(안드로이드는 크롬)로 넘겨 주고, 거기서 홈 화면에 추가하는 방법을 보여 줘요.
   아이폰은 애플 정책상 웹사이트가 스스로 설치할 수 없어서 「공유 → 홈 화면에 추가」를 한 번 눌러야 해요. */
(function () {
  'use strict';
  var HIDE_KEY = 'sgInstallHideUntil';

  function detect(ua, standalone) {
    ua = ua || '';
    var ios = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/i.test(ua) && /Mobile/i.test(ua));
    var android = /Android/i.test(ua);
    if (standalone) return 'installed';
    if (/KAKAOTALK/i.test(ua)) return ios ? 'kakao-ios' : (android ? 'kakao-android' : 'none');
    if (/NAVER\(inapp|Instagram|FBAN|FBAV|Line\/|DaumApps|everytimeApp|BAND\//i.test(ua)) return ios ? 'inapp-ios' : (android ? 'inapp-android' : 'none');
    if (ios) return 'ios';
    if (android) return 'android';
    return 'none';
  }

  function isStandalone() {
    try { return !!(navigator.standalone || (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches)); } catch (e) { return false; }
  }

  function hiddenNow() {
    try { return Date.now() < Number(localStorage.getItem(HIDE_KEY) || 0); } catch (e) { return false; }
  }
  function hideFor(days) {
    try { localStorage.setItem(HIDE_KEY, String(Date.now() + days * 864e5)); } catch (e) {}
  }

  var CSS = '#sgInst{position:fixed;left:0;right:0;bottom:0;z-index:99999;padding:12px 12px calc(12px + env(safe-area-inset-bottom));font-family:inherit}'
    + '#sgInst .b{max-width:460px;margin:0 auto;background:#fff;border-radius:18px;box-shadow:0 8px 30px rgba(0,0,0,.25);padding:18px 18px 14px;color:#1f2937;font-size:15px;line-height:1.55}'
    + '#sgInst .t{display:flex;align-items:center;gap:10px;font-weight:700;font-size:17px;margin-bottom:8px}'
    + '#sgInst .t img{width:40px;height:40px;border-radius:10px}'
    + '#sgInst ol{margin:6px 0 10px;padding-left:22px}#sgInst li{margin:4px 0}'
    + '#sgInst .k{display:inline-flex;align-items:center;gap:3px;background:#eef2ff;color:#4338ca;border-radius:6px;padding:0 6px;font-weight:700}'
    + '#sgInst .r{display:flex;gap:8px;justify-content:flex-end;margin-top:6px}'
    + '#sgInst button{border:0;border-radius:10px;padding:10px 14px;font-size:15px;font-weight:700;cursor:pointer}'
    + '#sgInst .p{background:#4f46e5;color:#fff}#sgInst .s{background:#f1f5f9;color:#475569}'
    + '#sgInst .arrow{text-align:center;font-size:26px;color:#4f46e5;margin-top:4px;animation:sgB 1.2s infinite}'
    + '@keyframes sgB{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}';
  var SHARE = '<svg width="16" height="18" viewBox="0 0 16 20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 13V1M4 5l4-4 4 4"/><path d="M5 8H2v11h12V8h-3"/></svg>';

  function box(html) {
    var old = document.getElementById('sgInst'); if (old) old.remove();
    if (!document.getElementById('sgInstCss')) { var st = document.createElement('style'); st.id = 'sgInstCss'; st.textContent = CSS; document.head.appendChild(st); }
    var d = document.createElement('div'); d.id = 'sgInst'; d.setAttribute('role', 'dialog');
    d.innerHTML = '<div class="b"><div class="t"><img src="apple-touch-icon.png" alt="">심쿵에듀 앱 설치</div>' + html + '</div>';
    document.body.appendChild(d);
    var later = d.querySelector('[data-later]');
    if (later) later.onclick = function () { hideFor(1); d.remove(); };
    return d;
  }

  function copyBtn(d) {
    var b = d.querySelector('[data-copy]'); if (!b) return;
    b.onclick = function () {
      var url = location.href.split('#')[0];
      var done = function () { b.textContent = '복사했어요 ✓'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, function () { prompt('주소를 길게 눌러 복사하세요', url); });
      else prompt('주소를 길게 눌러 복사하세요', url);
    };
  }

  function openExternal() {
    location.href = 'kakaotalk://web/openExternal?url=' + encodeURIComponent(location.href.split('#')[0]);
  }

  var deferred = null;

  function show(mode) {
    var d;
    if (mode === 'kakao-ios' || mode === 'kakao-android') {
      var where = mode === 'kakao-ios' ? '사파리' : '크롬';
      d = box('<p>카카오톡 안에서는 앱을 설치할 수 없어요. <b>' + where + '</b>로 열어서 설치해 주세요.</p>'
        + '<div class="r"><button class="s" data-later>나중에</button><button class="p" data-ext>' + where + '로 열기</button></div>');
      d.querySelector('[data-ext]').onclick = openExternal;
      return;
    }
    if (mode === 'inapp-ios' || mode === 'inapp-android') {
      d = box('<p>이 앱 안에서는 설치할 수 없어요. 화면의 <span class="k">⋯</span> 또는 <span class="k">공유</span> 메뉴에서 <b>' + (mode === 'inapp-ios' ? '사파리' : '크롬') + '로 열기</b>를 눌러 주세요.</p>'
        + '<div class="r"><button class="s" data-later>나중에</button><button class="p" data-copy>주소 복사</button></div>');
      copyBtn(d);
      return;
    }
    if (mode === 'ios') {
      var safari = !/CriOS|FxiOS|EdgiOS|Whale/i.test(navigator.userAgent || '');
      d = box('<p>홈 화면에 추가하면 앱처럼 바로 열 수 있어요.</p><ol>'
        + '<li>' + (safari ? '아래쪽' : '위쪽') + ' <span class="k">' + SHARE + ' 공유</span> 버튼을 눌러요.' + (safari ? ' (안 보이면 오른쪽 아래 <span class="k">⋯</span>를 먼저 눌러요)' : '') + '</li>'
        + '<li>목록을 올려서 <span class="k">홈 화면에 추가</span>를 눌러요. (안 보이면 <span class="k">더 보기</span>)</li>'
        + '<li>오른쪽 위 <span class="k">추가</span>를 누르면 끝!</li></ol>'
        + '<div class="r"><button class="s" data-later>나중에</button><button class="p" data-later>알겠어요</button></div>'
        + (safari ? '<div class="arrow">⬇</div>' : ''));
      d.querySelectorAll('[data-later]').forEach(function (b) { b.onclick = function () { hideFor(1); d.remove(); }; });
      return;
    }
    if (mode === 'android' && deferred) {
      d = box('<p>버튼 하나로 홈 화면에 앱을 설치할 수 있어요.</p>'
        + '<div class="r"><button class="s" data-later>나중에</button><button class="p" data-go>앱 설치</button></div>');
      d.querySelector('[data-go]').onclick = function () { var p = deferred; deferred = null; d.remove(); p.prompt(); };
    }
  }

  function run(ua) {
    var mode = detect(ua || window.__SG_UA || navigator.userAgent, isStandalone());
    if (mode === 'installed' || mode === 'none') return mode;
    if (mode === 'kakao-ios' || mode === 'kakao-android') {
      /* 카톡에서 처음 열면 바로 사파리·크롬으로 넘겨요. 넘어가지 않으면 버튼 안내가 남아 있어요. */
      var tried = false; try { tried = sessionStorage.getItem('sgExtTried') === '1'; sessionStorage.setItem('sgExtTried', '1'); } catch (e) {}
      if (!tried && !window.__SG_UA) openExternal();
      show(mode);
      return mode;
    }
    if (hiddenNow()) return mode;
    if (mode === 'android') { if (deferred) show(mode); return mode; }
    show(mode);
    return mode;
  }

  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferred = e;
    if (!hiddenNow() && detect(window.__SG_UA || navigator.userAgent, isStandalone()) === 'android') show('android');
  });
  window.addEventListener('appinstalled', function () { var d = document.getElementById('sgInst'); if (d) d.remove(); });

  window.sgInstall = { detect: detect, run: run, show: show };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { run(); });
  else run();
})();
