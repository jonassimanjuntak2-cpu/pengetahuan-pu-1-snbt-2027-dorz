import test from 'node:test';
import assert from 'node:assert/strict';
import { QUESTIONS, STIMULUS_GROUPS, PDF_SOURCE_METADATA } from '../data/questions';
import {
  COVER_MOTIVATION,
  GROUP_MOTIVATIONS,
  QUESTION_MOTIVATIONS,
  RESULTS_MOTIVATION,
} from '../data/motivations';

test('inventory matches PDF exactly: 20 sequential questions across 5 stimulus groups', () => {
  assert.equal(QUESTIONS.length, 20);
  assert.equal(PDF_SOURCE_METADATA.totalQuestions, 20);
  assert.equal(STIMULUS_GROUPS.length, 5);

  const numbers = QUESTIONS.map((q) => q.number);
  assert.deepEqual(
    numbers,
    Array.from({ length: 20 }, (_, i) => i + 1)
  );

  const groupedNumbers = STIMULUS_GROUPS.flatMap((g) => g.questionNumbers);
  assert.deepEqual(groupedNumbers, numbers);
});

test('every question has a complete explanation, valid correct key, and IRT parameters', () => {
  for (const q of QUESTIONS) {
    assert.ok(q.explanation.formal.length > 40, `Q${q.number} missing formal explanation`);
    assert.ok(q.explanation.fastTrick.length > 20, `Q${q.number} missing fastTrick`);
    assert.ok(q.explanation.coreConcept.length > 10, `Q${q.number} missing coreConcept`);
    assert.ok(q.explanation.optionAnalysis.length >= 4, `Q${q.number} missing option analysis`);
    assert.ok(q.irt.a > 0);
    assert.ok(q.irt.c >= 0 && q.irt.c < 0.5);

    if (q.type === 'mcq') {
      assert.equal(q.options?.length, 5, `Q${q.number} must have 5 options`);
      assert.ok(
        q.options?.some((o) => o.key === q.correctAnswer),
        `Q${q.number} correctAnswer must match one of its options`
      );
    }
  }
});

test('all motivational footer quotes are unique with zero repetition', () => {
  const allQuotes = [
    COVER_MOTIVATION,
    RESULTS_MOTIVATION,
    ...Object.values(GROUP_MOTIVATIONS),
    ...Object.values(QUESTION_MOTIVATIONS),
  ];
  const uniqueQuotes = new Set(allQuotes);
  assert.equal(uniqueQuotes.size, allQuotes.length, 'Found duplicate motivational quotes');
});
