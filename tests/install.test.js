'use strict';
const test = require('node:test'), assert = require('assert'), fs = require('fs'), path = require('path'), vm = require('vm');
function load() {
  const noop = () => {};
  const ctx = vm.createContext({ console, Date, Number, String, JSON, encodeURIComponent,
    document: { readyState: 'complete', getElementById: () => null, createElement: () => ({ style: {}, setAttribute: noop, querySelector: () => null, querySelectorAll: () => [] }), head: { appendChild: noop }, body: { appendChild: noop }, addEventListener: noop },
    localStorage: { getItem: () => null, setItem: noop }, sessionStorage: { getItem: () => null, setItem: noop },
    navigator: { userAgent: 'Mozilla/5.0 (Windows NT 10.0)' }, location: { href: 'https://x/' } });
  ctx.window = ctx; ctx.addEventListener = noop; ctx.matchMedia = () => ({ matches: false });
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'install.js'), 'utf8'), ctx);
  return ctx.sgInstall;
}
const IOS = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1';
const IOS_KAKAO = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 KAKAOTALK 25.9.0';
const AND_KAKAO = 'Mozilla/5.0 (Linux; Android 14; SM-S918N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36;KAKAOTALK 2510900';
const AND = 'Mozilla/5.0 (Linux; Android 14; SM-S918N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36';
const NAVER = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148 NAVER(inapp; search; 2000; 12.10.0)';
test('설치 안내 모드 판별', () => {
  const s = load();
  assert.strictEqual(s.detect(IOS, false), 'ios');
  assert.strictEqual(s.detect(IOS, true), 'installed');
  assert.strictEqual(s.detect(IOS_KAKAO, false), 'kakao-ios');
  assert.strictEqual(s.detect(AND_KAKAO, false), 'kakao-android');
  assert.strictEqual(s.detect(AND, false), 'android');
  assert.strictEqual(s.detect(NAVER, false), 'inapp-ios');
  assert.strictEqual(s.detect('Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/131', false), 'none');
});
