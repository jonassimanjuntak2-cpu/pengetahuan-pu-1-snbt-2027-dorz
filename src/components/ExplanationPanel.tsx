import React from 'react';
import {
  CheckCircle2,
  Lightbulb,
  BookMarked,
  Zap,
  Volume2,
  XCircle,
  KeyRound,
} from 'lucide-react';
import { Explanation } from '../types/exam';

interface ExplanationPanelProps {
  questionNumber: number;
  explanation: Explanation;
  onPlayFormal: () => void;
  onPlayFastTrick: () => void;
  isPlayingFormal: boolean;
  isPlayingFastTrick: boolean;
}

export const ExplanationPanel: React.FC<ExplanationPanelProps> = ({
  questionNumber,
  explanation,
  onPlayFormal,
  onPlayFastTrick,
  isPlayingFormal,
  isPlayingFastTrick,
}) => {
  return (
    <div
      className="mt-4 space-y-5 rounded-xl border border-cyan-500/25 bg-[#070f20] p-4 sm:p-6"
      aria-label={`Pembahasan soal nomor ${questionNumber}`}
    >
      {/* 1. Kunci Jawaban */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div className="flex items-start gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-500/15 text-emerald-300">
            <KeyRound className="h-4 w-4" aria-hidden="true" />
          </div>
          <div>
            <p className="text-xs font-medium text-emerald-300">Kunci Jawaban Benar</p>
            <p className="mt-0.5 font-display text-base font-bold text-white sm:text-lg">
              {explanation.correctKey}
              {explanation.correctLabel &&
              explanation.correctLabel.toLowerCase() !== explanation.correctKey.toLowerCase()
                ? ` — ${explanation.correctLabel}`
                : ''}
            </p>
          </div>
        </div>
      </div>

      {/* 2. Penjelasan Formal */}
      <section className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="flex items-center gap-2 font-display text-sm font-bold text-cyan-200 sm:text-[15px]">
            <BookMarked className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            Penjelasan Formal
          </h4>
          <button
            type="button"
            onClick={onPlayFormal}
            className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
              isPlayingFormal
                ? 'border-cyan-400 bg-cyan-500/25 text-cyan-100'
                : 'border-slate-700 bg-slate-900/80 text-cyan-200 hover:border-cyan-400/50'
            }`}
            aria-label={`Dengarkan pembahasan formal soal ${questionNumber}`}
          >
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Dengar Formal</span>
          </button>
        </div>
        <p className="whitespace-pre-line text-sm leading-relaxed text-slate-200 sm:text-[15px]">
          {explanation.formal}
        </p>
      </section>

      {/* 3. Cara Cepat */}
      <section className="space-y-2 rounded-xl border border-amber-400/25 bg-amber-500/8 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="flex items-center gap-2 font-display text-sm font-bold text-amber-200 sm:text-[15px]">
            <Zap className="h-4 w-4 text-amber-400" aria-hidden="true" />
            Cara Cepat (Strategi SNBT)
          </h4>
          <button
            type="button"
            onClick={onPlayFastTrick}
            className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors ${
              isPlayingFastTrick
                ? 'border-amber-300 bg-amber-500/25 text-amber-100'
                : 'border-amber-400/35 bg-slate-900/70 text-amber-200 hover:border-amber-300/70'
            }`}
            aria-label={`Dengarkan cara cepat soal ${questionNumber}`}
          >
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Dengar Cara Cepat</span>
          </button>
        </div>
        <p className="text-sm leading-relaxed text-amber-50/95 sm:text-[15px]">
          {explanation.fastTrick}
        </p>
      </section>

      {/* 4. Analisis Opsi */}
      <section className="space-y-2.5">
        <h4 className="font-display text-sm font-bold text-slate-100 sm:text-[15px]">
          Analisis Opsi & Alternatif Jawaban
        </h4>
        <ul className="space-y-2">
          {explanation.optionAnalysis.map((item) => (
            <li
              key={item.label}
              className={`flex items-start gap-2.5 rounded-lg border px-3.5 py-2.5 text-sm ${
                item.isCorrect
                  ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-50'
                  : 'border-slate-800/90 bg-slate-900/50 text-slate-300'
              }`}
            >
              {item.isCorrect ? (
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
              ) : (
                <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
              )}
              <div className="min-w-0 leading-relaxed">
                <span className={`font-semibold ${item.isCorrect ? 'text-emerald-200' : 'text-slate-100'}`}>
                  {item.label}:
                </span>{' '}
                <span>{item.explanation}</span>
                {item.isCorrect && (
                  <span className="ml-1.5 text-xs font-semibold text-emerald-300"> (Benar)</span>
                )}
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* 5. Konsep Utama */}
      <section className="flex items-start gap-3 border-t border-slate-800 pt-4">
        <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" aria-hidden="true" />
        <div className="text-sm leading-relaxed text-slate-200">
          <span className="font-semibold text-violet-200">Konsep Utama: </span>
          {explanation.coreConcept}
        </div>
      </section>
    </div>
  );
};
