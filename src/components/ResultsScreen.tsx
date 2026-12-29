import React, { useState } from 'react';
import {
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Info,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import { IrtResult } from '../types/exam';
import { IRT_MAX_SCORE, IRT_MIN_SCORE } from '../utils/irt';

interface ResultsScreenProps {
  result: IrtResult;
  elapsedSeconds: number;
  onReviewAll: () => void;
  onReviewQuestion: (questionNumber: number) => void;
  onRetakeTryOut: () => void;
  onGoHome: () => void;
}

function formatDuration(totalSec: number): string {
  const safe = Math.max(0, Math.round(totalSec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const ResultsScreen: React.FC<ResultsScreenProps> = ({
  result,
  elapsedSeconds,
  onReviewAll,
  onReviewQuestion,
  onRetakeTryOut,
  onGoHome,
}) => {
  const [showIrtDetails, setShowIrtDetails] = useState(false);

  const normalized = (result.score - IRT_MIN_SCORE) / (IRT_MAX_SCORE - IRT_MIN_SCORE);
  const clamped = Math.max(0, Math.min(1, normalized));
  const radius = 84;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - clamped);

  return (
    <section className="mx-auto w-full max-w-[1280px] flex-1 space-y-6 px-4 py-8 sm:px-6 lg:px-8">
      {/* Main Score Card */}
      <div className="wave-question-card">
        <div className="wave-question-card-inner p-6 sm:p-8">
          <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:justify-between">
            {/* Radial Gauge */}
            <div className="relative flex h-52 w-52 shrink-0 items-center justify-center">
              <svg
                className="h-full w-full -rotate-90"
                viewBox="0 0 200 200"
                aria-label={`Skor estimasi IRT ${result.score} dari rentang 200 sampai 800`}
              >
                <defs>
                  <linearGradient id="irtGaugeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="50%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#fbbf24" />
                  </linearGradient>
                </defs>
                <circle
                  cx="100"
                  cy="100"
                  r={radius}
                  fill="none"
                  stroke="#172542"
                  strokeWidth="14"
                />
                <circle
                  cx="100"
                  cy="100"
                  r={radius}
                  fill="none"
                  stroke="url(#irtGaugeGrad)"
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-xs font-medium text-cyan-300">Skor Estimasi IRT</span>
                <span className="mt-1 font-display text-5xl font-extrabold text-white font-mono-num">
                  {result.score}
                </span>
                <span className="mt-1 font-mono-num text-xs text-slate-400">
                  Rentang 200 – 800
                </span>
              </div>
            </div>

            {/* Performance Evaluation Summary */}
            <div className="min-w-0 flex-1 space-y-4 text-center lg:text-left">
              <div>
                <p className="text-xs font-semibold tracking-[0.16em] text-amber-300 uppercase">
                  Hasil Simulasi Try Out SNBT 2027
                </p>
                <h1 className="mt-1 font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Kategori Performa: {result.performanceLevel}
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                  {result.performanceDescription}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-y border-slate-800 py-3 text-sm text-slate-300 lg:justify-start">
                <span className="font-mono-num">
                  Theta (θ): <strong className="text-cyan-200">{result.theta >= 0 ? `+${result.theta}` : result.theta}</strong>
                </span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="font-mono-num">
                  Galat Baku (SE): <strong className="text-slate-100">{result.standardError}</strong>
                </span>
                <span className="text-slate-600" aria-hidden="true">·</span>
                <span className="font-mono-num">
                  Durasi: <strong className="text-slate-100">{formatDuration(elapsedSeconds)}</strong>
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 lg:justify-start">
                <button
                  type="button"
                  onClick={onReviewAll}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2.5 font-display text-sm font-bold text-white shadow-[0_0_24px_-6px_rgba(34,211,238,0.65)] transition-transform hover:-translate-y-0.5"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>Buka Pembahasan Semua Soal</span>
                </button>
                <button
                  type="button"
                  onClick={onRetakeTryOut}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-amber-400/50 bg-amber-500/12 px-5 py-2.5 font-display text-sm font-bold text-amber-200 transition-colors hover:bg-amber-500/20"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Ulangi Try Out</span>
                </button>
                <button
                  type="button"
                  onClick={onGoHome}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-400/50"
                >
                  Kembali ke Cover
                </button>
              </div>
            </div>
          </div>

          {/* Mandatory Disclaimer */}
          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-amber-400/30 bg-amber-500/10 p-3.5 text-xs leading-relaxed text-amber-100 sm:text-[13px]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" aria-hidden="true" />
            <p>
              <strong>Skor merupakan estimasi simulasi berbasis pendekatan IRT dan bukan skor resmi UTBK-SNBT.</strong>{' '}
              Estimasi dihitung menggunakan model 3-Parameter Logistic (3PL) dengan metode Bayesian Expected A Posteriori (EAP) berdasarkan asumsi parameter simulatif yang ditampilkan secara transparan di bawah ini.
            </p>
          </div>
        </div>
      </div>

      {/* Stat Strip */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-xl border border-emerald-500/25 bg-[#0b1427] p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-300">
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Jawaban Benar</span>
          </div>
          <p className="mt-2 font-display text-3xl font-extrabold text-white font-mono-num">
            {result.correctCount}
          </p>
          <p className="mt-0.5 text-xs text-slate-400 font-mono-num">
            Akurasi {result.accuracyPercent}%
          </p>
        </div>

        <div className="rounded-xl border border-rose-500/25 bg-[#0b1427] p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-rose-300">
            <XCircle className="h-4 w-4" aria-hidden="true" />
            <span>Jawaban Salah</span>
          </div>
          <p className="mt-2 font-display text-3xl font-extrabold text-white font-mono-num">
            {result.wrongCount}
          </p>
          <p className="mt-0.5 text-xs text-slate-400">Perlu ditinjau ulang</p>
        </div>

        <div className="rounded-xl border border-slate-700/80 bg-[#0b1427] p-4">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
            <HelpCircle className="h-4 w-4" aria-hidden="true" />
            <span>Tidak Dijawab</span>
          </div>
          <p className="mt-2 font-display text-3xl font-extrabold text-white font-mono-num">
            {result.unansweredCount}
          </p>
          <p className="mt-0.5 text-xs text-slate-400">Dari {result.totalQuestions} soal</p>
        </div>

        <div className="rounded-xl border border-cyan-500/25 bg-[#0b1427] p-4">
          <div className="text-xs font-medium text-cyan-300">Penyelesaian</div>
          <p className="mt-2 font-display text-3xl font-extrabold text-white font-mono-num">
            {result.completionPercent}%
          </p>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-cyan-400"
              style={{ width: `${result.completionPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Breakdown per Kelompok Stimulus */}
      <div className="rounded-2xl border border-slate-800 bg-[#0b1427] p-5 sm:p-6">
        <h2 className="font-display text-lg font-bold text-white">
          Evaluasi per Kelompok Stimulus
        </h2>
        <div className="mt-4 space-y-4">
          {result.groupBreakdown.map((g) => (
            <div key={g.groupId} className="space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                <span className="font-semibold text-slate-100">
                  {g.title} <span className="font-normal text-slate-400">· {g.subtitle}</span>
                </span>
                <span className="font-mono-num text-xs text-slate-300">
                  {g.correct}/{g.total} benar ({g.accuracyPercent}%)
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
                  style={{ width: `${g.accuracyPercent}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Collapsible Transparent IRT 3PL Assumption Table */}
      <div className="rounded-2xl border border-slate-800 bg-[#0b1427] overflow-hidden">
        <button
          type="button"
          onClick={() => setShowIrtDetails((prev) => !prev)}
          aria-expanded={showIrtDetails}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-slate-900/60 sm:px-6"
        >
          <div>
            <h2 className="font-display text-base font-bold text-white">
              Rincian Transparan Parameter IRT 3PL & Jawaban per Nomor
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              Model simulatif P(θ) = c + (1 − c) / (1 + e^(−1,702·a·(θ − b))) · Klik untuk meninjau setiap butir
            </p>
          </div>
          {showIrtDetails ? (
            <ChevronUp className="h-5 w-5 shrink-0 text-cyan-300" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-5 w-5 shrink-0 text-cyan-300" aria-hidden="true" />
          )}
        </button>

        {showIrtDetails && (
          <div className="overflow-x-auto border-t border-slate-800">
            <table className="w-full min-w-[680px] text-left text-xs sm:text-sm">
              <thead className="bg-slate-900/75 text-slate-300">
                <tr>
                  <th className="px-4 py-3 font-semibold">No.</th>
                  <th className="px-4 py-3 font-semibold">Topik</th>
                  <th className="px-4 py-3 font-semibold">Tingkat</th>
                  <th className="px-4 py-3 font-semibold font-mono-num">a</th>
                  <th className="px-4 py-3 font-semibold font-mono-num">b</th>
                  <th className="px-4 py-3 font-semibold font-mono-num">c</th>
                  <th className="px-4 py-3 font-semibold">Jawaban</th>
                  <th className="px-4 py-3 font-semibold">Kunci</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {result.itemDiagnostics.map((item) => (
                  <tr key={item.questionNumber} className="hover:bg-slate-900/40">
                    <td className="px-4 py-2.5 font-mono-num font-bold text-white">
                      {String(item.questionNumber).padStart(2, '0')}
                    </td>
                    <td className="px-4 py-2.5 text-slate-200">{item.topic}</td>
                    <td className="px-4 py-2.5 text-slate-300">{item.difficultyLabel}</td>
                    <td className="px-4 py-2.5 font-mono-num text-slate-300">{item.a.toFixed(2)}</td>
                    <td className="px-4 py-2.5 font-mono-num text-slate-300">{item.b.toFixed(2)}</td>
                    <td className="px-4 py-2.5 font-mono-num text-slate-300">{item.c.toFixed(2)}</td>
                    <td className="px-4 py-2.5 font-mono-num text-slate-200">
                      {item.userAnswer ?? '—'}
                    </td>
                    <td className="px-4 py-2.5 font-mono-num font-bold text-emerald-300">
                      {item.correctAnswer}
                    </td>
                    <td className="px-4 py-2.5">
                      {item.status === 'correct' && (
                        <span className="inline-flex items-center gap-1 font-medium text-emerald-300">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Benar
                        </span>
                      )}
                      {item.status === 'wrong' && (
                        <span className="inline-flex items-center gap-1 font-medium text-rose-300">
                          <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                          Salah
                        </span>
                      )}
                      {item.status === 'unanswered' && (
                        <span className="text-slate-400">Kosong</span>
                      )}
                    </td>
                    <td className="px-4 py-2.5">
                      <button
                        type="button"
                        onClick={() => onReviewQuestion(item.questionNumber)}
                        className="font-semibold text-cyan-300 underline decoration-cyan-500/40 underline-offset-4 hover:text-cyan-200"
                      >
                        Tinjau
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
};
