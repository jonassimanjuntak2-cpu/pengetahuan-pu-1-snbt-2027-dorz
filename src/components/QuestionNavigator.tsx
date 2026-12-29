import React from 'react';
import { Check, Flag } from 'lucide-react';
import { Question, StimulusGroup } from '../types/exam';
import { isQuestionAnswered } from '../utils/irt';

interface QuestionNavigatorProps {
  groups: StimulusGroup[];
  questions: Question[];
  answers: Record<number, string>;
  flagged: number[];
  activeGroupIndex: number;
  activeQuestionNumber: number;
  onSelectQuestion: (groupIndex: number, questionNumber: number) => void;
}

export const QuestionNavigator: React.FC<QuestionNavigatorProps> = ({
  groups,
  questions,
  answers,
  flagged,
  activeQuestionNumber,
  onSelectQuestion,
}) => {
  const flaggedSet = new Set(flagged);
  const answeredCount = questions.filter((q) => isQuestionAnswered(answers[q.number])).length;
  const percent = Math.round((answeredCount / questions.length) * 100);

  return (
    <nav
      className="rounded-2xl border border-cyan-500/20 bg-[#0b1427]/95 p-4 sm:p-5"
      aria-label="Navigasi nomor soal"
    >
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-sm font-bold text-white">Navigasi Soal</h3>
        <span className="font-mono-num text-xs font-semibold text-cyan-300">
          {answeredCount}/{questions.length} ({percent}%)
        </span>
      </div>

      {/* Progress Bar */}
      <div
        className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-800"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progres pengerjaan soal"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-emerald-400 transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Grouped Question Numbers */}
      <div className="mt-4 space-y-3.5">
        {groups.map((group, groupIdx) => (
          <div key={group.id} className="space-y-1.5">
            <p className="text-[11px] font-semibold tracking-wide text-slate-400">
              {group.title}
            </p>
            <div className="grid grid-cols-5 gap-1.5">
              {group.questionNumbers.map((num) => {
                const answered = isQuestionAnswered(answers[num]);
                const isFlag = flaggedSet.has(num);
                const isActive = num === activeQuestionNumber;

                // Consistent status colors:
                // Gray: belum dikerjakan, Green: sudah dijawab, Yellow: ditandai tinjau, Electric blue: aktif
                let cls = 'border-slate-600/80 bg-slate-800/80 text-slate-300 hover:border-slate-400';
                let statusText = 'belum dikerjakan';

                if (isActive) {
                  cls =
                    'border-cyan-300 bg-blue-600 text-white shadow-[0_0_14px_-3px_rgba(59,130,246,0.9)]';
                  statusText = 'aktif';
                } else if (isFlag) {
                  cls = 'border-amber-400 bg-amber-500/25 text-amber-200 hover:bg-amber-500/35';
                  statusText = 'ditandai untuk ditinjau';
                } else if (answered) {
                  cls = 'border-emerald-400/80 bg-emerald-600/30 text-emerald-100 hover:bg-emerald-600/45';
                  statusText = 'sudah dijawab';
                }

                return (
                  <button
                    key={num}
                    type="button"
                    onClick={() => onSelectQuestion(groupIdx, num)}
                    aria-label={`Soal nomor ${num}, ${statusText}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative flex min-h-[38px] items-center justify-center rounded-lg border font-mono-num text-xs font-bold transition-all ${cls}`}
                  >
                    <span>{String(num).padStart(2, '0')}</span>
                    {isFlag && !isActive && (
                      <Flag
                        className="absolute top-0.5 right-0.5 h-2.5 w-2.5 text-amber-300"
                        aria-hidden="true"
                      />
                    )}
                    {answered && !isFlag && !isActive && (
                      <Check
                        className="absolute top-0.5 right-0.5 h-2.5 w-2.5 text-emerald-300"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Consistent Legend */}
      <div className="mt-4 grid grid-cols-2 gap-x-2 gap-y-1.5 border-t border-slate-800/80 pt-3.5 text-[11px] text-slate-300">
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded border border-slate-500 bg-slate-800" aria-hidden="true" />
          <span>Belum dijawab</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded border border-emerald-400 bg-emerald-600/40" aria-hidden="true" />
          <span>Sudah dijawab</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded border border-amber-400 bg-amber-500/35" aria-hidden="true" />
          <span>Ditandai tinjau</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-3 w-3 rounded border border-cyan-300 bg-blue-600" aria-hidden="true" />
          <span>Soal aktif</span>
        </div>
      </div>
    </nav>
  );
};
