/* 「가상」으로 시작하는 원장님 체험용 계정은 인원수·배정·풀이 기록에서 빠져요 */
'use strict';
const test = require('node:test'), assert = require('node:assert'), vm = require('vm');
const { loadApp } = require('./load-app');
const load = async (pvOnly) => {
  const c = loadApp();
  c.__db = {
    profiles: [{ id: 'p', name: '가상 연습', role: 'student' }, { id: 's', name: '연습하나', role: 'student' }],
    assignments: [{ id: 'a1', student_id: 'p' }, { id: 'a2', student_id: 's' }],
    attempts: [{ id: 't1', student_id: 'p', question_id: 'q', attempt_no: 1, status: 'needs_review' }, { id: 't2', student_id: 's', question_id: 'q', attempt_no: 1, status: 'graded' }]
  };
  vm.runInContext(`S.sb = { from: n => { const p = new Proxy(function () {}, { get: (_, k) => k === 'then' ? (a, b) => Promise.resolve({ data: __db[n] || [], error: null }).then(a, b) : () => p }); return p; } }; T.pvOnly = ${pvOnly};`, c);
  await vm.runInContext('loadTeacher()', c);
  await vm.runInContext('loadTeacher(true)', c);   // 새로고침 뒤에도 그대로
  return JSON.parse(vm.runInContext('JSON.stringify([T.students.map(s => s.id), T.asg.map(a => a.id), T.attempts.map(a => a.id), T.allStu.length, reviewBadge()])', c));
};
test('평소 화면에는 진짜 학생만', async () => assert.deepStrictEqual(await load(false), [['s'], ['a2'], ['t2'], 2, '']));
test('체험용 배정 화면에는 체험용 계정만', async () => { const r = await load(true); assert.deepStrictEqual(r.slice(0, 4), [['p'], ['a1'], ['t1'], 2]); });
