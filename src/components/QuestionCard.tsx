import React from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Flag,
  Lock,
  Volume2,
  XCircle,
} from 'lucide-react';
import { ExamMode, Question } from '../types/exam';
import { isAnswerCorrect, isQuestionAnswered } from '../utils/irt';
import { RichText } from './RichText';
import { ExplanationPanel } from './ExplanationPanel';

interface QuestionCardProps {
  question: Question;
  isActive: boolean;
  mode: ExamMode;
  answer: string | undefined;
  isFlagged: boolean;
  isExplanationOpen: boolean;
  explanationsUnlocked: boolean;
  onFocus: () => void;
  onAnswer: (value: string) => void;
  onToggleFlag: () => void;
  onToggleExplanation: () => void;
  onPlayQuestion: () => void;
  onPlayFormal: () => void;
  onPlayFastTrick: () => void;
  playingKey: string | null;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  isActive,
  mode,
  answer,
  isFlagged,
  isExplanationOpen,
  explanationsUnlocked,
  onFocus,
  onAnswer,
  onToggleFlag,
  onToggleExplanation,
  onPlayQuestion,
  onPlayFormal,
  onPlayFastTrick,
  playingKey,
}) => {
  const answered = isQuestionAnswered(answer);
  const correct = answered && isAnswerCorrect(question, answer);
  const showFeedback = explanationsUnlocked && answered && (mode === 'practice' || isExplanationOpen);

  return (
    <div
      id={`question-${question.number}`}
      onClick={onFocus}
      className={`scroll-mt-24 transition-transform duration-200 ${
        isActive ? 'wave-question-card' : 'wave-question-card wave-question-card--subtle'
      }`}
    >
      <div className="wave-question-card-inner p-5 sm:p-6">
        {/* Card Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/80 pb-3.5">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex h-9 min-w-[2.25rem] items-center justify-center rounded-lg px-2.5 font-mono-num text-sm font-bold ${
                isActive
                  ? 'bg-blue-600 text-white shadow-[0_0_16px_-4px_rgba(59,130,246,0.9)]'
                  : 'bg-slate-800 text-cyan-200'
              }`}
            >
              {String(question.number).padStart(2, '0')}
            </span>
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span className="font-medium text-slate-200">{question.topic}</span>
              <span aria-hidden="true">·</span>
              <span>
                {question.type === 'short_numeric' ? 'Isian Singkat Angka' : 'Pilihan Ganda'}
              </span>
              {answered && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-emerald-300">Dijawab</span>
                </>
              )}
              {isFlagged && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-amber-300">Ditandai Tinjau</span>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleFlag();
              }}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                isFlagged
                  ? 'border-amber-400 bg-amber-500/20 text-amber-200'
                  : 'border-slate-700 bg-slate-900/70 text-slate-300 hover:border-amber-400/50 hover:text-amber-200'
              }`}
              aria-pressed={isFlagged}
              aria-label={`Tandai soal nomor ${question.number} untuk ditinjau`}
            >
              <Flag className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isFlagged ? 'Ditandai' : 'Tandai'}</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onPlayQuestion();
              }}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors whitespace-nowrap ${
                playingKey === `q-${question.number}-question`
                  ? 'border-cyan-400 bg-cyan-500/25 text-cyan-100'
                  : 'border-cyan-500/35 bg-cyan-500/10 text-cyan-200 hover:border-cyan-400/70'
              }`}
              aria-label={`Putar suara soal nomor ${question.number}`}
            >
              <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Putar Soal</span>
            </button>
          </div>
        </div>

        {/* Question Prompt */}
        <div className="mt-4 space-y-2">
          <p className="text-base leading-relaxed font-medium text-white sm:text-[17px]">
            <RichText segments={question.promptSegments} />
          </p>
          {question.promptSuffix && (
            <p className="text-sm italic text-slate-300">{question.promptSuffix}</p>
          )}
          {question.promptNote && (
            <p className="text-xs text-amber-300/80">{question.promptNote}</p>
          )}
        </div>

        {/* Options (MCQ) OR Numeric Input */}
        {question.type === 'mcq' && question.options ? (
          <div
            className="mt-5 space-y-2.5"
            role="radiogroup"
            aria-label={`Pilihan jawaban soal nomor ${question.number}`}
          >
            {question.options.map((opt) => {
              const selected = answer?.toUpperCase() === opt.key;
              const isCorrectOption = opt.key === question.correctAnswer;

              let styleClass =
                'border-slate-700/85 bg-slate-900/60 text-slate-200 hover:border-cyan-400/60 hover:bg-slate-800/75';
              if (showFeedback) {
                if (isCorrectOption) {
                  styleClass =
                    'border-emerald-400/75 bg-emerald-500/15 text-emerald-50 shadow-[0_0_16px_-8px_rgba(16,185,129,0.65)]';
                } else if (selected && !isCorrectOption) {
                  styleClass = 'border-rose-400/70 bg-rose-500/15 text-rose-100';
                } else {
                  styleClass = 'border-slate-800 bg-slate-900/40 text-slate-400';
                }
              } else if (selected) {
                styleClass =
                  'border-blue-400 bg-blue-600/22 text-white shadow-[0_0_18px_-8px_rgba(59,130,246,0.85)]';
              }

              return (
                <button
                  key={opt.key}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={(e) => {
                    e.stopPropagation();
                    onFocus();
                    onAnswer(opt.key);
                  }}
                  className={`flex w-full min-h-[48px] items-start gap-3.5 rounded-xl border px-4 py-3 text-left text-sm transition-all sm:text-[15.5px] ${styleClass}`}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border font-mono-num text-xs font-bold ${
                      showFeedback && isCorrectOption
                        ? 'border-emerald-400 bg-emerald-500 text-slate-950'
                        : showFeedback && selected && !isCorrectOption
                          ? 'border-rose-400 bg-rose-500 text-white'
                          : selected
                            ? 'border-cyan-300 bg-blue-500 text-white'
                            : 'border-slate-600 bg-slate-950/70 text-slate-300'
                    }`}
                  >
                    {opt.key}
                  </span>
                  <span className="min-w-0 flex-1 leading-relaxed">
                    {opt.htmlSegments ? (
                      <RichText segments={opt.htmlSegments} />
                    ) : (
                      opt.text
                    )}
                  </span>
                  {showFeedback && isCorrectOption && (
                    <CheckCircle2
                      className="mt-1 h-4 w-4 shrink-0 text-emerald-400"
                      aria-label="Jawaban benar"
                    />
                  )}
                  {showFeedback && selected && !isCorrectOption && (
                    <XCircle
                      className="mt-1 h-4 w-4 shrink-0 text-rose-400"
                      aria-label="Jawaban kurang tepat"
                    />
                  )}
                </button>
              );
            })}
          </div>
        ) : (
          <div className="mt-5 space-y-2.5">
            <label
              htmlFor={`numeric-q-${question.number}`}
              className="block text-sm font-medium text-slate-300"
            >
              Masukkan angka jawaban Anda:
            </label>
            <div className="flex flex-wrap items-center gap-3">
              <input
                id={`numeric-q-${question.number}`}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                maxLength={4}
                placeholder="Contoh: 5"
                value={answer ?? ''}
                onChange={(e) => {
                  onFocus();
                  onAnswer(e.target.value.replace(/[^0-9]/g, ''));
                }}
                onClick={(e) => e.stopPropagation()}
                className="min-h-[48px] w-40 rounded-xl border border-cyan-500/40 bg-[#060c1a] px-4 py-2.5 text-center font-mono-num text-xl font-bold text-white placeholder:text-slate-600 focus:border-cyan-300"
              />
              {showFeedback && (
                <span
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                    correct ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {correct ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Benar! (Kunci: {question.correctAnswer})
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4" aria-hidden="true" />
                      Kurang tepat (Kunci: {question.correctAnswer})
                    </>
                  )}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Footer action: BUKA PEMBAHASAN */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
          {explanationsUnlocked ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleExplanation();
              }}
              aria-expanded={isExplanationOpen}
              className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl border px-4 py-2 text-xs font-bold tracking-wide transition-all sm:text-sm ${
                isExplanationOpen
                  ? 'border-cyan-400 bg-cyan-500/20 text-cyan-100'
                  : 'border-cyan-500/45 bg-cyan-500/10 text-cyan-200 hover:border-cyan-300 hover:bg-cyan-500/20'
              }`}
            >
              <span>{isExplanationOpen ? 'TUTUP PEMBAHASAN' : 'BUKA PEMBAHASAN'}</span>
              {isExplanationOpen ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex min-h-[42px] cursor-not-allowed items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/60 px-4 py-2 text-xs font-semibold text-slate-400 sm:text-sm"
              title="Pembahasan akan terbuka setelah Anda menekan SELESAI UJIAN"
            >
              <Lock className="h-3.5 w-3.5 text-amber-400/80" aria-hidden="true" />
              <span>BUKA PEMBAHASAN (Terkunci hingga ujian selesai)</span>
            </button>
          )}

          {showFeedback && (
            <span
              className={`inline-flex items-center gap-1.5 text-xs font-semibold sm:text-sm ${
                correct ? 'text-emerald-300' : 'text-rose-300'
              }`}
            >
              {correct ? (
                <>
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Jawaban Benar
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4" aria-hidden="true" />
                  Jawaban Salah
                </>
              )}
            </span>
          )}
        </div>

        {/* Collapsible Explanation Panel */}
        {explanationsUnlocked && isExplanationOpen && (
          <ExplanationPanel
            questionNumber={question.number}
            explanation={question.explanation}
            onPlayFormal={onPlayFormal}
            onPlayFastTrick={onPlayFastTrick}
            isPlayingFormal={playingKey === `q-${question.number}-formal`}
            isPlayingFastTrick={playingKey === `q-${question.number}-fastTrick`}
          />
        )}
      </div>
    </div>
  );
};
