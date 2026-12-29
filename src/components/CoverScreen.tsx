import React, { useState } from 'react';
import { ArrowRight, BookOpenCheck, Clock, Layers, Timer } from 'lucide-react';
import { PDF_SOURCE_METADATA } from '../data/questions';
import { ExamMode } from '../types/exam';

const COVER_IMAGE_PATH = '/src/assets/images/cover_snbt_futuristic_1798529931667.jpg';

interface CoverScreenProps {
  answeredCount: number;
  savedMode: ExamMode;
  tryoutSubmitted: boolean;
  onStartPractice: () => void;
  onStartTryOut: () => void;
  onResume: () => void;
  onOpenResults: () => void;
}

export const CoverScreen: React.FC<CoverScreenProps> = ({
  answeredCount,
  savedMode,
  tryoutSubmitted,
  onStartPractice,
  onStartTryOut,
  onResume,
  onOpenResults,
}) => {
  const [imgError, setImgError] = useState(false);

  return (
    <section className="relative flex flex-1 flex-col justify-center overflow-hidden bg-[#050914]">
      {/* High-fidelity futuristic generated backdrop with zero-broken-image fallback */}
      <div className="pointer-events-none absolute inset-0">
        {!imgError ? (
          <img
            src={COVER_IMAGE_PATH}
            alt="Latar futuristik pengetahuan, literasi, dan jaringan kecerdasan SNBT 2027"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center opacity-70"
          />
        ) : (
          <div className="h-full w-full bg-[radial-gradient(circle_at_75%_35%,rgba(34,211,238,0.22),transparent_45%),radial-gradient(circle_at_20%_80%,rgba(245,158,11,0.12),transparent_40%),linear-gradient(135deg,#050914_0%,#0b152a_100%)]" />
        )}
        {/* Measured scrim to guarantee crisp WCAG AA legibility over artwork */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#050914]/95 via-[#060c1b]/72 to-[#060c1b]/18" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050914] via-transparent to-[#050914]/55" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-center px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="max-w-3xl">
          {/* Refined Mister Jonas Identity */}
          <p className="text-xs font-semibold tracking-[0.2em] text-amber-300/95 uppercase sm:text-sm">
            Edisi Khusus · Mister Jonas
          </p>

          <h1 className="mt-4 font-display text-[clamp(2.1rem,4.7vw,4.1rem)] font-extrabold leading-[1.08] tracking-tight text-white text-balance">
            PENGETAHUAN DAN{' '}
            <br />
            PEMAHAMAN UMUM
            <span className="mt-2 block bg-gradient-to-r from-cyan-300 via-blue-400 to-amber-300 bg-clip-text text-transparent">
              GACOR MISTER JONAS 1
            </span>
          </h1>

          <p className="mt-5 font-display text-sm font-semibold tracking-[0.14em] text-cyan-200/95 uppercase sm:text-base lg:text-lg">
            PLATFORM LATIHAN DAN SIMULASI TRY OUT SNBT 2027
          </p>

          <p className="mt-4 max-w-2xl text-base leading-relaxed text-amber-100/90 sm:text-lg italic">
            “TAJAMKAN LOGIKA, PERLUAS WAWASAN, TAKLUKKAN SNBT!”
          </p>

          {/* Clean unboxed metadata pulled directly from PDF */}
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-cyan-500/20 py-3.5 text-sm text-slate-200">
            <span className="inline-flex items-center gap-2 font-mono-num">
              <BookOpenCheck className="h-4 w-4 text-cyan-400" aria-hidden="true" />
              <strong className="font-semibold text-white">
                {PDF_SOURCE_METADATA.totalQuestions}
              </strong>{' '}
              Soal Asli PDF
            </span>
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-2 font-mono-num">
              <Layers className="h-4 w-4 text-blue-400" aria-hidden="true" />
              <strong className="font-semibold text-white">
                {PDF_SOURCE_METADATA.totalGroups}
              </strong>{' '}
              Kelompok Stimulus
            </span>
            <span className="text-slate-600" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-2 font-mono-num">
              <Clock className="h-4 w-4 text-amber-400" aria-hidden="true" />
              <strong className="font-semibold text-white">
                {PDF_SOURCE_METADATA.recommendedMinutes}
              </strong>{' '}
              Menit Try Out
            </span>
          </div>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="button"
              onClick={onStartPractice}
              className="group inline-flex min-h-[54px] items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-blue-700 px-7 py-3.5 font-display text-sm font-bold tracking-wide text-white shadow-[0_0_28px_-6px_rgba(34,211,238,0.65)] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_36px_-4px_rgba(34,211,238,0.85)] sm:text-base whitespace-nowrap"
            >
              <span>MULAI LATIHAN</span>
              <ArrowRight
                className="h-5 w-5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={onStartTryOut}
              className="inline-flex min-h-[54px] items-center justify-center gap-3 rounded-xl border border-amber-400/55 bg-amber-500/12 px-7 py-3.5 font-display text-sm font-bold tracking-wide text-amber-200 transition-all hover:-translate-y-0.5 hover:border-amber-300 hover:bg-amber-500/20 sm:text-base whitespace-nowrap"
            >
              <Timer className="h-5 w-5 text-amber-300" aria-hidden="true" />
              <span>SIMULASI TRY OUT</span>
            </button>
          </div>

          {/* Contextual Resume / Last Evaluation row */}
          {(answeredCount > 0 || tryoutSubmitted) && (
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-slate-300">
              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={onResume}
                  className="font-medium text-cyan-300 underline decoration-cyan-500/40 underline-offset-4 transition-colors hover:text-cyan-200"
                >
                  Lanjutkan progres tersimpan ({answeredCount}/{PDF_SOURCE_METADATA.totalQuestions} terjawab ·{' '}
                  {savedMode === 'tryout' ? 'Try Out' : 'Latihan'})
                </button>
              )}
              {tryoutSubmitted && (
                <button
                  type="button"
                  onClick={onOpenResults}
                  className="font-medium text-amber-300 underline decoration-amber-500/40 underline-offset-4 transition-colors hover:text-amber-200"
                >
                  Lihat hasil evaluasi IRT terakhir
                </button>
              )}
            </div>
          )}

          {/* Subtle Source Note */}
          <p className="mt-8 text-xs text-slate-400">
            Sumber naskah: {PDF_SOURCE_METADATA.provider} ({PDF_SOURCE_METADATA.pageRange}) · Seluruh
            teks, penomoran, dan bentuk soal dipertahankan sesuai dokumen PDF asli.
          </p>
        </div>
      </div>
    </section>
  );
};
