import React from 'react';
import { Maximize2, Minimize2, RotateCcw, Home } from 'lucide-react';
import { AppView, ExamMode } from '../types/exam';

interface AppHeaderProps {
  view: AppView;
  mode: ExamMode;
  isFullscreen: boolean;
  onGoHome: () => void;
  onToggleFullscreen: () => void;
  onRequestReset: () => void;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  view,
  mode,
  isFullscreen,
  onGoHome,
  onToggleFullscreen,
  onRequestReset,
}) => {
  return (
    <header className="sticky top-0 z-40 border-b border-cyan-500/15 bg-[#060b16]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <button
          type="button"
          onClick={onGoHome}
          className="flex min-w-0 items-center gap-3 text-left transition-opacity hover:opacity-90"
          aria-label="Kembali ke halaman cover"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-amber-400/40 bg-gradient-to-br from-cyan-500/20 via-blue-600/20 to-amber-500/20 font-display text-sm font-extrabold text-amber-300 shadow-[0_0_16px_-4px_rgba(34,211,238,0.45)]">
            MJ
          </span>
          <span className="min-w-0 truncate font-display text-xs font-bold tracking-wide text-slate-100 sm:text-sm lg:text-[15px]">
            PENGETAHUAN DAN PEMAHAMAN UMUM GACOR MISTER JONAS 1
          </span>
        </button>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          {view !== 'cover' && (
            <span className="hidden items-center gap-2 text-xs font-medium text-slate-400 md:inline-flex">
              <span className="whitespace-nowrap">
                {view === 'results'
                  ? 'Hasil Evaluasi IRT'
                  : mode === 'tryout'
                    ? 'Simulasi Try Out SNBT 2027'
                    : 'Mode Latihan'}
              </span>
            </span>
          )}

          {view !== 'cover' && (
            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 whitespace-nowrap shrink-0"
              aria-label="Ke Beranda Cover"
            >
              <Home className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Cover</span>
            </button>
          )}

          <button
            type="button"
            onClick={onToggleFullscreen}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200 whitespace-nowrap shrink-0"
            aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Masuk ke layar penuh'}
            title={isFullscreen ? 'Keluar Fullscreen' : 'Fullscreen'}
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Keluar Layar Penuh</span>
              </>
            ) : (
              <>
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Fullscreen</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onRequestReset}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-rose-500/35 bg-rose-950/35 px-3 py-1.5 text-xs font-semibold text-rose-200 transition-colors hover:border-rose-400/60 hover:bg-rose-900/45 whitespace-nowrap shrink-0"
            aria-label="Reset Progres"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">RESET PROGRES</span>
          </button>
        </div>
      </div>
    </header>
  );
};
