import React from 'react';
import { Pause, Play, RotateCcw, Square, Volume2 } from 'lucide-react';
import { AudioTarget } from '../types/exam';

export type SpeechStatus = 'idle' | 'playing' | 'paused' | 'error';

interface AudioNarratorBarProps {
  supported: boolean;
  status: SpeechStatus;
  activeTarget: AudioTarget | null;
  activeLabel: string;
  activeLangSummary: 'ID' | 'EN' | 'ID + EN' | null;
  rate: number;
  errorMessage: string | null;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  onRepeat: () => void;
  onChangeRate: (rate: number) => void;
}

const RATES = [0.75, 1, 1.25, 1.5];

export const AudioNarratorBar: React.FC<AudioNarratorBarProps> = ({
  supported,
  status,
  activeTarget,
  activeLabel,
  activeLangSummary,
  rate,
  errorMessage,
  onPause,
  onResume,
  onStop,
  onRepeat,
  onChangeRate,
}) => {
  if (!supported) {
    return (
      <div className="rounded-xl border border-amber-500/30 bg-amber-950/25 px-4 py-2.5 text-xs text-amber-200">
        Browser ini belum mendukung fitur narator suara (Web Speech API). Gunakan Chrome, Edge, atau Safari terbaru untuk menikmati audio otomatis.
      </div>
    );
  }

  const isVisible = status !== 'idle' || Boolean(errorMessage);
  if (!isVisible) return null;

  return (
    <div
      className="fixed bottom-4 left-1/2 z-40 w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 rounded-2xl border border-cyan-400/40 bg-[#081226]/95 p-3 shadow-[0_12px_40px_rgba(0,0,0,0.85)] backdrop-blur-md"
      role="region"
      aria-label="Kontrol narator suara"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-400/40 bg-cyan-500/15 text-cyan-300">
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-xs font-semibold text-white">
              {status === 'paused' ? 'Dijeda · ' : status === 'playing' ? 'Membacakan · ' : ''}
              {activeLabel || (activeTarget ?? 'Audio')}
            </p>
            <p className="text-[11px] text-slate-400">
              {errorMessage ? (
                <span className="text-rose-300">{errorMessage}</span>
              ) : (
                <>Bahasa otomatis: {activeLangSummary ?? 'ID'}</>
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {status === 'playing' ? (
            <button
              type="button"
              onClick={onPause}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-amber-400/40 bg-amber-500/15 px-3 py-1.5 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500/25"
              aria-label="Pause narator suara"
            >
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pause</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onResume}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/20 px-3 py-1.5 text-xs font-semibold text-cyan-100 transition-colors hover:bg-cyan-500/30"
              aria-label="Lanjutkan narator suara"
            >
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Lanjutkan</span>
            </button>
          )}

          <button
            type="button"
            onClick={onRepeat}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-cyan-400/40 hover:text-cyan-200"
            aria-label="Ulangi audio"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Ulangi</span>
          </button>

          <button
            type="button"
            onClick={onStop}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-rose-500/35 bg-rose-950/40 px-2.5 py-1.5 text-xs font-medium text-rose-200 transition-colors hover:bg-rose-900/50"
            aria-label="Hentikan audio"
          >
            <Square className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Stop</span>
          </button>

          <label className="ml-1 inline-flex items-center gap-1 text-[11px] text-slate-400">
            <span className="sr-only">Kecepatan suara</span>
            <select
              value={rate}
              onChange={(e) => onChangeRate(Number(e.target.value))}
              className="min-h-[36px] rounded-lg border border-slate-700 bg-slate-900 px-2 py-1 text-xs font-mono-num text-slate-200 focus:border-cyan-400"
            >
              {RATES.map((r) => (
                <option key={r} value={r}>
                  {r}x
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </div>
  );
};
