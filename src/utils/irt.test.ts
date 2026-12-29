import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, STIMULUS_GROUPS } from '../data/questions';
import {
  IRT_MAX_SCORE,
  IRT_MIN_SCORE,
  calculateIrtScore,
  isAnswerCorrect,
  normalizeNumericAnswer,
  probability3PL,
} from './irt';

test('normalizeNumericAnswer trims whitespace and leading zeros', () => {
  assert.equal(normalizeNumericAnswer(' 05 '), '5');
  assert.equal(normalizeNumericAnswer('5'), '5');
  assert.equal(normalizeNumericAnswer(''), '');
});

test('isAnswerCorrect validates both MCQ and short numeric questions', () => {
  const q1 = QUESTIONS.find((q) => q.number === 1)!;
  assert.equal(isAnswerCorrect(q1, 'C'), true);
  assert.equal(isAnswerCorrect(q1, 'c'), true);
  assert.equal(isAnswerCorrect(q1, 'A'), false);

  const q11 = QUESTIONS.find((q) => q.number === 11)!;
  assert.equal(q11.type, 'short_numeric');
  assert.equal(isAnswerCorrect(q11, '5'), true);
  assert.equal(isAnswerCorrect(q11, '05'), true);
  assert.equal(isAnswerCorrect(q11, '6'), false);
  assert.equal(isAnswerCorrect(q11, ''), false);
});

test('probability3PL obeys lower asymptote c and increases monotonically with theta', () => {
  const params = { a: 1.3, b: 0.2, c: 0.2, difficultyLabel: 'Sedang' as const };
  const pLow = probability3PL(-4, params);
  const pMid = probability3PL(0.2, params);
  const pHigh = probability3PL(4, params);

  assert.ok(pLow >= 0.2 && pLow < 0.22);
  assert.ok(Math.abs(pMid - 0.6) < 0.01);
  assert.ok(pHigh > 0.99);
  assert.ok(pLow < pMid && pMid < pHigh);
});

test('calculateIrtScore stays in 200-800 and rewards more correct answers', () => {
  const emptyRes = calculateIrtScore(QUESTIONS, STIMULUS_GROUPS, {});
  assert.equal(emptyRes.score, IRT_MIN_SCORE);
  assert.equal(emptyRes.unansweredCount, 20);
  assert.equal(emptyRes.completionPercent, 0);

  const halfAnswers: Record<number, string> = {};
  for (let i = 1; i <= 10; i++) {
    halfAnswers[i] = QUESTIONS[i - 1].correctAnswer;
  }
  const halfRes = calculateIrtScore(QUESTIONS, STIMULUS_GROUPS, halfAnswers);
  assert.equal(halfRes.correctCount, 10);
  assert.equal(halfRes.unansweredCount, 10);
  assert.ok(halfRes.score > emptyRes.score);

  const allCorrect: Record<number, string> = {};
  for (const q of QUESTIONS) {
    allCorrect[q.number] = q.correctAnswer;
  }
  const perfectRes = calculateIrtScore(QUESTIONS, STIMULUS_GROUPS, allCorrect);
  assert.equal(perfectRes.correctCount, 20);
  assert.equal(perfectRes.wrongCount, 0);
  assert.equal(perfectRes.completionPercent, 100);
  assert.ok(perfectRes.score > halfRes.score);
  assert.ok(perfectRes.score <= IRT_MAX_SCORE);
});

test('calculateIrtScore distinguishes zero-guessing numeric item from guessing-adjusted easy MCQ', () => {
  const easiestMcq = [...QUESTIONS]
    .filter((q) => q.type === 'mcq')
    .sort((x, y) => x.irt.b - y.irt.b)[0];
  const numericHard = QUESTIONS.find((q) => q.type === 'short_numeric')!; // Q11: c = 0, b = 1.15

  const easyOnlyScore = calculateIrtScore(QUESTIONS, STIMULUS_GROUPS, {
    [easiestMcq.number]: easiestMcq.correctAnswer,
  }).score;
  const hardNumericScore = calculateIrtScore(QUESTIONS, STIMULUS_GROUPS, {
    [numericHard.number]: numericHard.correctAnswer,
  }).score;

  assert.ok(
    hardNumericScore > easyOnlyScore,
    `Expected non-guessing hard numeric (${hardNumericScore}) > easy MCQ (${easyOnlyScore})`
  );
});
