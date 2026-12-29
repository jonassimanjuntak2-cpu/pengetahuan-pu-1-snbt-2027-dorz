import {
  GroupScoreBreakdown,
  IrtItemDiagnostic,
  IrtParams,
  IrtResult,
  Question,
  StimulusGroup,
} from '../types/exam';

export const IRT_MIN_SCORE = 200;
export const IRT_MAX_SCORE = 800;

/**
 * Normalizes a numeric short answer input (e.g., "05", " 5 ") to canonical digits.
 */
export function normalizeNumericAnswer(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (/^\d+$/.test(trimmed)) {
    return String(parseInt(trimmed, 10));
  }
  return trimmed.toLowerCase();
}

export function isQuestionAnswered(answer: string | undefined): boolean {
  return typeof answer === 'string' && answer.trim().length > 0;
}

export function isAnswerCorrect(question: Question, rawAnswer: string | undefined): boolean {
  if (!isQuestionAnswered(rawAnswer)) return false;
  const answer = (rawAnswer as string).trim();

  if (question.type === 'short_numeric') {
    const normalized = normalizeNumericAnswer(answer);
    const expected = normalizeNumericAnswer(question.correctAnswer);
    if (normalized === expected) return true;
    if (question.acceptedNumericAnswers) {
      return question.acceptedNumericAnswers.some(
        (alt) => normalizeNumericAnswer(alt) === normalized
      );
    }
    return false;
  }

  return answer.toUpperCase() === question.correctAnswer.toUpperCase();
}

/**
 * 3-Parameter Logistic (3PL) Item Response Theory probability function.
 * P(correct | theta) = c + (1 - c) / (1 + exp(-D * a * (theta - b)))
 * Uses D = 1.702 scaling constant to approximate normal ogive metric.
 */
export function probability3PL(theta: number, params: IrtParams): number {
  const D = 1.702;
  const z = Math.max(-25, Math.min(25, D * params.a * (theta - params.b)));
  return params.c + (1 - params.c) / (1 + Math.exp(-z));
}

/**
 * Maps latent ability theta (~[-3, +3]) to SNBT-style simulation scale [200, 800].
 * 200 + 600 * logistic/linear clamped mapping centered at mean 500, SD 100.
 */
export function thetaToScaleScore(theta: number): number {
  const raw = Math.round(500 + 100 * theta);
  return Math.max(IRT_MIN_SCORE, Math.min(IRT_MAX_SCORE, raw));
}

function standardNormalLogPdf(x: number): number {
  return -0.5 * x * x;
}

export function getPerformanceLabel(score: number): { level: string; description: string } {
  if (score >= 700) {
    return {
      level: 'Istimewa',
      description: 'Penguasaan logika kebahasaan, struktur teks, dan penalaran analitis sangat matang. Pertahankan konsistensi dan ketelitian!',
    };
  }
  if (score >= 600) {
    return {
      level: 'Sangat Baik',
      description: 'Pemahaman gagasan utama dan analisis opsi sudah kuat. Fokuskan latihan pada butir sukar agar skor makin melesat.',
    };
  }
  if (score >= 500) {
    return {
      level: 'Baik',
      description: 'Dasar pengetahuan dan pemahaman umum sudah solid. Evaluasi kembali pembahasan soal yang masih keliru terutama pada analisis frasa dan koherensi.',
    };
  }
  if (score >= 400) {
    return {
      level: 'Perlu Penguatan',
      description: 'Fondasi mulai terbentuk, namun akurasi pada soal penalaran struktur kalimat dan kosakata kontekstual perlu diasah lebih rutin.',
    };
  }
  return {
    level: 'Awal Perjalanan',
    description: 'Jangan berkecil hati! Manfaatkan mode Latihan dan fitur pembahasan serta narator suara untuk memahami pola soal satu per satu.',
  };
}

/**
 * Computes a transparent, simulation-based IRT 3PL score using
 * Expected A Posteriori (EAP) Bayesian quadrature with N(0, 1) prior
 * over theta in [-3.5, +3.5].
 *
 * Unanswered items are scored as incorrect (0) in the response likelihood
 * when simulating exam conditions, matching standard UTBK-SNBT behavior
 * where blank items earn no credit.
 */
export function calculateIrtScore(
  questions: Question[],
  groups: StimulusGroup[],
  answers: Record<number, string>
): IrtResult {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  // Quadrature grid from -3.5 to +3.5 with step 0.1 (71 points)
  const gridPoints: number[] = [];
  for (let t = -35; t <= 35; t += 1) {
    gridPoints.push(t / 10);
  }

  const logPosteriors = gridPoints.map((theta) => {
    let logLik = standardNormalLogPdf(theta);
    for (const q of questions) {
      const answered = isQuestionAnswered(answers[q.number]);
      const correct = answered && isAnswerCorrect(q, answers[q.number]);
      const p = Math.min(0.999999, Math.max(0.000001, probability3PL(theta, q.irt)));
      logLik += Math.log(correct ? p : 1 - p);
    }
    return logLik;
  });

  // Log-sum-exp numerical stabilization
  const maxLog = Math.max(...logPosteriors);
  const weights = logPosteriors.map((lp) => Math.exp(lp - maxLog));
  const weightSum = weights.reduce((acc, w) => acc + w, 0);

  const normalizedWeights = weights.map((w) => w / weightSum);
  const theta = normalizedWeights.reduce((acc, w, i) => acc + w * gridPoints[i], 0);
  const variance = normalizedWeights.reduce(
    (acc, w, i) => acc + w * Math.pow(gridPoints[i] - theta, 2),
    0
  );
  const standardError = Math.sqrt(variance);

  // Stretch extreme perfect/zero runs slightly while staying rigorously inside [200, 800]
  const rawScore = thetaToScaleScore(theta);
  let score = rawScore;

  const itemDiagnostics: IrtItemDiagnostic[] = questions.map((q) => {
    const rawAns = answers[q.number];
    const answered = isQuestionAnswered(rawAns);
    const correct = answered && isAnswerCorrect(q, rawAns);
    let status: 'correct' | 'wrong' | 'unanswered' = 'unanswered';
    if (answered) {
      status = correct ? 'correct' : 'wrong';
      if (correct) correctCount += 1;
      else wrongCount += 1;
    } else {
      unansweredCount += 1;
    }

    return {
      questionNumber: q.number,
      topic: q.topic,
      difficultyLabel: q.irt.difficultyLabel,
      a: q.irt.a,
      b: q.irt.b,
      c: q.irt.c,
      userAnswer: answered ? rawAns.trim() : null,
      correctAnswer: q.correctAnswer,
      status,
      probabilityAtTheta: Number(probability3PL(theta, q.irt).toFixed(3)),
    };
  });

  // Ensure completely empty submission maps to floor score 200
  if (correctCount === 0 && unansweredCount === totalQuestions) {
    score = IRT_MIN_SCORE;
  }

  const answeredCount = correctCount + wrongCount;
  const completionPercent =
    totalQuestions > 0 ? Math.round((answeredCount / totalQuestions) * 100) : 0;
  const accuracyPercent =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  const groupBreakdown: GroupScoreBreakdown[] = groups.map((g) => {
    const gItems = itemDiagnostics.filter((d) => g.questionNumbers.includes(d.questionNumber));
    const gCorrect = gItems.filter((d) => d.status === 'correct').length;
    const gWrong = gItems.filter((d) => d.status === 'wrong').length;
    const gUnanswered = gItems.filter((d) => d.status === 'unanswered').length;
    return {
      groupId: g.id,
      title: g.title,
      subtitle: g.subtitle,
      total: gItems.length,
      correct: gCorrect,
      wrong: gWrong,
      unanswered: gUnanswered,
      accuracyPercent: gItems.length > 0 ? Math.round((gCorrect / gItems.length) * 100) : 0,
    };
  });

  const { level, description } = getPerformanceLabel(score);

  return {
    score,
    theta: Number(theta.toFixed(2)),
    standardError: Number(standardError.toFixed(2)),
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions,
    completionPercent,
    accuracyPercent,
    performanceLevel: level,
    performanceDescription: description,
    groupBreakdown,
    itemDiagnostics,
  };
}
