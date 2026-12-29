import React from 'react';
import { Volume2, Type, BookOpen, Code2 } from 'lucide-react';
import { StimulusGroup } from '../types/exam';
import { RichText } from './RichText';

interface StimulusPanelProps {
  group: StimulusGroup;
  referencedSentences?: number[];
  fontScale: 'normal' | 'large' | 'xlarge';
  onChangeFontScale: (scale: 'normal' | 'large' | 'xlarge') => void;
  onPlayStimulus: () => void;
  isPlayingThis: boolean;
}

const SCALE_CLASSES: Record<'normal' | 'large' | 'xlarge', string> = {
  normal: 'text-[15.5px] sm:text-[16px]',
  large: 'text-[17.5px] sm:text-[18.5px]',
  xlarge: 'text-[20px] sm:text-[21px]',
};

export const StimulusPanel: React.FC<StimulusPanelProps> = ({
  group,
  referencedSentences = [],
  fontScale,
  onChangeFontScale,
  onPlayStimulus,
  isPlayingThis,
}) => {
  const refSet = new Set(referencedSentences);

  return (
    <article
      className="wave-stimulus-frame flex flex-col overflow-hidden"
      aria-label={`Stimulus ${group.title}`}
    >
      {/* Stimulus Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cyan-500/15 bg-slate-900/55 px-5 py-4 sm:px-6">
        <div className="min-w-0">
          <div className="flex items-center gap-2 text-cyan-300">
            {group.kind === 'code_puzzle' ? (
              <Code2 className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <h2 className="font-display text-lg font-bold tracking-tight text-white sm:text-xl">
              {group.title}
            </h2>
          </div>
          <p className="mt-0.5 text-xs text-slate-400">{group.subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Font size control for comfort on mobile & 75" IFP */}
          <div
            className="inline-flex items-center rounded-lg border border-slate-700/80 bg-slate-950/70 p-0.5"
            role="group"
            aria-label="Ukuran teks stimulus"
          >
            <Type className="mx-1.5 h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
            {(['normal', 'large', 'xlarge'] as const).map((s, idx) => (
              <button
                key={s}
                type="button"
                onClick={() => onChangeFontScale(s)}
                className={`min-h-[30px] rounded-md px-2 text-xs font-semibold transition-colors ${
                  fontScale === s
                    ? 'bg-cyan-500/25 text-cyan-200'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
                aria-label={`Ukuran teks ${s === 'normal' ? 'standar' : s === 'large' ? 'besar' : 'sangat besar'}`}
                aria-pressed={fontScale === s}
              >
                {idx === 0 ? 'A' : idx === 1 ? 'A+' : 'A++'}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onPlayStimulus}
            className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
              isPlayingThis
                ? 'border-cyan-400 bg-cyan-500/25 text-cyan-100'
                : 'border-cyan-500/35 bg-cyan-500/12 text-cyan-200 hover:border-cyan-400/70 hover:bg-cyan-500/20'
            }`}
            aria-label={`Putar suara stimulus ${group.title}`}
          >
            <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>PUTAR SUARA</span>
          </button>
        </div>
      </div>

      {/* Stimulus Body */}
      <div className="space-y-5 px-5 py-6 sm:px-7 sm:py-7">
        {group.kind === 'passage' && group.paragraphs && (
          <div className={`passage-prose space-y-5 text-left ${SCALE_CLASSES[fontScale]}`}>
            {group.paragraphs.map((para) => (
              <p key={para.id} className="indent-5 sm:indent-7">
                {para.sentences.map((sent, idx) => {
                  const isRef = refSet.has(sent.number);
                  return (
                    <span
                      key={sent.number}
                      className={`rounded transition-colors duration-200 ${
                        isRef
                          ? 'bg-cyan-500/10 decoration-cyan-400/40 underline-offset-4'
                          : ''
                      }`}
                    >
                      <sup>{sent.number}</sup>
                      <RichText segments={sent.segments} />
                      {idx < para.sentences.length - 1 ? ' ' : ''}
                    </span>
                  );
                })}
              </p>
            ))}
          </div>
        )}

        {group.kind === 'code_puzzle' && group.codeLines && (
          <div className="space-y-3 rounded-xl border border-cyan-500/20 bg-[#060c1a] p-5">
            <p className="text-xs font-medium text-slate-400">
              Informasi Kode dari Naskah PDF Asli:
            </p>
            <div className="space-y-2.5">
              {group.codeLines.map((line) => (
                <div
                  key={line.code}
                  className="flex flex-wrap items-center gap-3 rounded-lg border border-slate-800 bg-slate-900/70 px-4 py-3"
                >
                  <span className="font-mono-num text-lg font-bold tracking-[0.2em] text-cyan-300 sm:text-xl">
                    {line.code}
                  </span>
                  <span className="text-slate-500" aria-hidden="true">
                    :
                  </span>
                  <span className={`font-medium text-slate-100 ${SCALE_CLASSES[fontScale]}`}>
                    {line.meaning}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Source Attribution & PDF Instruction */}
        {(group.sourceAttribution || group.instruction) && (
          <div className="space-y-2 border-t border-slate-800/80 pt-4 text-xs leading-relaxed sm:text-[13px]">
            {group.sourceAttribution && (
              <p className="italic text-slate-400">{group.sourceAttribution}</p>
            )}
            {group.instruction && (
              <p className="italic text-slate-300">{group.instruction}</p>
            )}
            {group.instructionNote && (
              <p className="text-[11px] text-amber-300/80">{group.instructionNote}</p>
            )}
          </div>
        )}
      </div>
    </article>
  );
};
