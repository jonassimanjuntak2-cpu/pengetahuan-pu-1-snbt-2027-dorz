export type QuestionType = 'mcq' | 'short_numeric';

export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export interface QuestionOption {
  key: OptionKey;
  /** Plain text for TTS and matching */
  text: string;
  /** Optional rich formatted segments (italic, plain) */
  htmlSegments?: TextSegment[];
}

export interface TextSegment {
  text: string;
  italic?: boolean;
  bold?: boolean;
  /** Language override for TTS pronunciation (defaults to Indonesian 'id-ID') */
  lang?: 'id-ID' | 'en-US';
}

export interface StimulusSentence {
  number: number;
  segments: TextSegment[];
}

export interface StimulusParagraph {
  id: string;
  sentences: StimulusSentence[];
}

export interface StimulusGroup {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  kind: 'passage' | 'code_puzzle';
  paragraphs?: StimulusParagraph[];
  codeLines?: { code: string; meaning: string }[];
  sourceAttribution?: string;
  instruction?: string;
  instructionNote?: string;
  questionNumbers: number[];
}

export interface OptionAnalysisItem {
  label: string;
  isCorrect: boolean;
  explanation: string;
}

export interface Explanation {
  correctKey: string;
  correctLabel: string;
  formal: string;
  fastTrick: string;
  optionAnalysis: OptionAnalysisItem[];
  coreConcept: string;
}

export interface IrtParams {
  /** Discrimination parameter (a > 0) */
  a: number;
  /** Difficulty parameter (b, typically -3 to +3) */
  b: number;
  /** Pseudo-guessing parameter (c, ~0.20 for 5-option MCQ, 0 for numeric) */
  c: number;
  difficultyLabel: 'Mudah' | 'Sedang' | 'Sukar';
}

export interface Question {
  number: number;
  groupId: string;
  type: QuestionType;
  promptSegments: TextSegment[];
  promptSuffix?: string;
  promptNote?: string;
  /** Optional sentence numbers in the stimulus referenced by this question */
  referencedSentences?: number[];
  options?: QuestionOption[];
  correctAnswer: string;
  /** Optional accepted alternate numeric strings (e.g. "05" for "5") */
  acceptedNumericAnswers?: string[];
  explanation: Explanation;
  irt: IrtParams;
  topic: string;
}

export type ExamMode = 'practice' | 'tryout';

export type AppView = 'cover' | 'workspace' | 'results';

export type AudioTarget = 'stimulus' | 'question' | 'formal' | 'fastTrick';

export interface TryOutSummarySnapshot {
  completedAt: string;
  elapsedSeconds: number;
  score: number;
  theta: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
}

export interface SavedProgress {
  version: number;
  mode: ExamMode;
  activeGroupIndex: number;
  activeQuestionNumber: number;
  answers: Record<number, string>;
  flagged: number[];
  revealedExplanations: number[];
  tryoutStarted: boolean;
  tryoutSubmitted: boolean;
  tryoutRemainingSeconds: number;
  lastSummary: TryOutSummarySnapshot | null;
  updatedAt: string;
}

export interface GroupScoreBreakdown {
  groupId: string;
  title: string;
  subtitle: string;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  accuracyPercent: number;
}

export interface IrtItemDiagnostic {
  questionNumber: number;
  topic: string;
  difficultyLabel: 'Mudah' | 'Sedang' | 'Sukar';
  a: number;
  b: number;
  c: number;
  userAnswer: string | null;
  correctAnswer: string;
  status: 'correct' | 'wrong' | 'unanswered';
  probabilityAtTheta: number;
}

export interface IrtResult {
  score: number;
  theta: number;
  standardError: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  completionPercent: number;
  accuracyPercent: number;
  performanceLevel: string;
  performanceDescription: string;
  groupBreakdown: GroupScoreBreakdown[];
  itemDiagnostics: IrtItemDiagnostic[];
}
