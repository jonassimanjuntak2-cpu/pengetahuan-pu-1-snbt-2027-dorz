import React from 'react';
import { Sparkles } from 'lucide-react';

interface AppFooterProps {
  motivation: string;
  slideLabel: string;
}

export const AppFooter: React.FC<AppFooterProps> = ({ motivation, slideLabel }) => {
  return (
    <footer className="mt-auto border-t border-cyan-500/15 bg-[#050913]/95">
      <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-2 px-4 py-3.5 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <p className="flex items-center justify-center gap-2 text-xs font-medium text-amber-200/90 sm:justify-start sm:text-sm">
          <Sparkles className="h-4 w-4 shrink-0 text-amber-400" aria-hidden="true" />
          <span>“{motivation}”</span>
        </p>
        <div className="shrink-0 text-xs text-slate-400 font-mono-num">
          {slideLabel} · Mister Jonas SNBT 2027
        </div>
      </div>
    </footer>
  );
};
