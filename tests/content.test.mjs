import test from 'node:test';
import assert from 'node:assert/strict';
import { SCENARIOS } from '../js/troubleshoot.js';
import { QUESTIONS } from '../js/quiz.js';

const valid = (it) => it.question && Array.isArray(it.options) && it.options.length >= 3 &&
  Number.isInteger(it.answer) && it.answer >= 0 && it.answer < it.options.length && it.explain;

test('at least six troubleshooting scenarios, each complete', () => {
  assert.ok(SCENARIOS.length >= 6);
  SCENARIOS.forEach((s) => { assert.ok(valid(s) && s.symptom && s.evidence && s.fix, s.title); });
});
test('exactly ten quiz questions, each complete', () => {
  assert.equal(QUESTIONS.length, 10);
  QUESTIONS.forEach((q) => assert.ok(valid(q), q.question));
});
test('options within a question are distinct', () => {
  [...SCENARIOS, ...QUESTIONS].forEach((q) => assert.equal(new Set(q.options).size, q.options.length));
});
