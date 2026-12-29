import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Grid2x2,
  Timer,
  X,
} from 'lucide-react';
import {
  PDF_SOURCE_METADATA,
  QUESTIONS,
  STIMULUS_GROUPS,
  getQuestionsForGroup,
} from './data/questions';
import { getSlideMotivation } from './data/motivations';
import { AppView, ExamMode, SavedProgress } from './types/exam';
import { calculateIrtScore, isQuestionAnswered } from './utils/irt';
import {
  clearAppProgress,
  createDefaultProgress,
  loadProgress,
  saveProgress,
} from './utils/storage';
import {
  buildFastTrickChunks,
  buildFormalExplanationChunks,
  buildQuestionSpeechChunks,
  buildStimulusSpeechChunks,
} from './utils/tts';
import { useSpeechNarrator } from './hooks/useSpeechNarrator';
import { AppHeader } from './components/AppHeader';
import { AppFooter } from './components/AppFooter';
import { CoverScreen } from './components/CoverScreen';
import { StimulusPanel } from './components/StimulusPanel';
import { QuestionCard } from './components/QuestionCard';
import { QuestionNavigator } from './components/QuestionNavigator';
import { AudioNarratorBar } from './components/AudioNarratorBar';
import { ResultsScreen } from './components/ResultsScreen';
import { ConfirmDialog } from './components/ConfirmDialog';

function formatTimer(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function getInitialViewFromUrl(): { view: AppView; modeOverride?: ExamMode } {
  if (typeof window === 'undefined') return { view: 'cover' };
  const params = new URLSearchParams(window.location.search);
  if (params.get('mode') === 'tryout') return { view: 'workspace', modeOverride: 'tryout' };
  if (params.get('autostart') === '1') return { view: 'workspace', modeOverride: 'practice' };
  return { view: 'cover' };
}

export default function App() {
  const initialProgress = useMemo(() => loadProgress(), []);
  const urlInit = useMemo(() => getInitialViewFromUrl(), []);

  const [view, setView] = useState<AppView>(urlInit.view);
  const [progress, setProgress] = useState<SavedProgress>(() => {
    if (urlInit.modeOverride === 'tryout') {
      return {
        ...initialProgress,
        mode: 'tryout',
        tryoutStarted: true,
        tryoutSubmitted: false,
      };
    }
    if (urlInit.modeOverride === 'practice') {
      return {
        ...initialProgress,
        mode: 'practice',
      };
    }
    return initialProgress;
  });

  const [fontScale, setFontScale] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [showFinishDialog, setShowFinishDialog] = useState(false);

  const narrator = useSpeechNarrator();
  const scrollTopRef = useRef<HTMLDivElement>(null);

  // Persist every progress change to namespaced localStorage
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Listen to browser fullscreen state changes
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const finishTryOut = useCallback(() => {
    narrator.stop();
    setShowFinishDialog(false);
    setProgress((prev) => {
      const result = calculateIrtScore(QUESTIONS, STIMULUS_GROUPS, prev.answers);
      const elapsed = Math.max(
        0,
        PDF_SOURCE_METADATA.recommendedSeconds - prev.tryoutRemainingSeconds
      );
      return {
        ...prev,
        tryoutSubmitted: true,
        tryoutStarted: false,
        lastSummary: {
          completedAt: new Date().toISOString(),
          elapsedSeconds: elapsed,
          score: result.score,
          theta: result.theta,
          correctCount: result.correctCount,
          wrongCount: result.wrongCount,
          unansweredCount: result.unansweredCount,
        },
      };
    });
    setView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [narrator]);

  // Countdown timer strictly active while in Try Out workspace before submission
  useEffect(() => {
    if (view !== 'workspace' || progress.mode !== 'tryout' || progress.tryoutSubmitted) {
      return;
    }

    const id = window.setInterval(() => {
      setProgress((prev) => {
        if (prev.tryoutSubmitted || prev.mode !== 'tryout') return prev;
        if (prev.tryoutRemainingSeconds <= 1) {
          return { ...prev, tryoutRemainingSeconds: 0 };
        }
        return { ...prev, tryoutRemainingSeconds: prev.tryoutRemainingSeconds - 1 };
      });
    }, 1000);

    return () => window.clearInterval(id);
  }, [view, progress.mode, progress.tryoutSubmitted]);

  // Auto-submit when Try Out timer reaches zero
  useEffect(() => {
    if (
      view === 'workspace' &&
      progress.mode === 'tryout' &&
      !progress.tryoutSubmitted &&
      progress.tryoutRemainingSeconds === 0
    ) {
      finishTryOut();
    }
  }, [view, progress.mode, progress.tryoutSubmitted, progress.tryoutRemainingSeconds, finishTryOut]);

  const handleToggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if environment denies fullscreen permission
    }
  }, []);

  const handleStartPractice = useCallback(() => {
    narrator.stop();
    setProgress((prev) => ({
      ...prev,
      mode: 'practice',
      activeGroupIndex: 0,
      activeQuestionNumber: STIMULUS_GROUPS[0].questionNumbers[0],
    }));
    setView('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [narrator]);

  const handleStartTryOut = useCallback(() => {
    narrator.stop();
    setProgress((prev) => ({
      ...prev,
      mode: 'tryout',
      activeGroupIndex: 0,
      activeQuestionNumber: STIMULUS_GROUPS[0].questionNumbers[0],
      tryoutStarted: true,
      tryoutSubmitted: false,
      tryoutRemainingSeconds: PDF_SOURCE_METADATA.recommendedSeconds,
      revealedExplanations: [],
      answers: {},
      flagged: [],
    }));
    setView('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [narrator]);

  const handleResume = useCallback(() => {
    narrator.stop();
    setView('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [narrator]);

  const handleGoHome = useCallback(() => {
    narrator.stop();
    setMobileNavOpen(false);
    setView('cover');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [narrator]);

  const handleConfirmReset = useCallback(() => {
    narrator.stop();
    clearAppProgress();
    setProgress(createDefaultProgress());
    setShowResetDialog(false);
    setShowFinishDialog(false);
    setMobileNavOpen(false);
    setView('cover');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [narrator]);

  const handleSelectGroup = useCallback(
    (groupIndex: number) => {
      narrator.stop();
      const targetGroup = STIMULUS_GROUPS[groupIndex];
      if (!targetGroup) return;
      setProgress((prev) => ({
        ...prev,
        activeGroupIndex: groupIndex,
        activeQuestionNumber: targetGroup.questionNumbers[0],
      }));
      setMobileNavOpen(false);
      scrollTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    },
    [narrator]
  );

  const handleSelectQuestion = useCallback(
    (groupIndex: number, questionNumber: number) => {
      setProgress((prev) => ({
        ...prev,
        activeGroupIndex: groupIndex,
        activeQuestionNumber: questionNumber,
      }));
      setMobileNavOpen(false);
      // Scroll smoothly to question card after render
      window.setTimeout(() => {
        const el = document.getElementById(`question-${questionNumber}`);
        el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    },
    []
  );

  const handleAnswer = useCallback((questionNumber: number, value: string) => {
    setProgress((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionNumber]: value,
      },
    }));
  }, []);

  const handleToggleFlag = useCallback((questionNumber: number) => {
    setProgress((prev) => {
      const exists = prev.flagged.includes(questionNumber);
      return {
        ...prev,
        flagged: exists
          ? prev.flagged.filter((n) => n !== questionNumber)
          : [...prev.flagged, questionNumber],
      };
    });
  }, []);

  const handleToggleExplanation = useCallback((questionNumber: number) => {
    setProgress((prev) => {
      const exists = prev.revealedExplanations.includes(questionNumber);
      return {
        ...prev,
        revealedExplanations: exists
          ? prev.revealedExplanations.filter((n) => n !== questionNumber)
          : [...prev.revealedExplanations, questionNumber],
      };
    });
  }, []);

  const handleReviewAllFromResults = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      activeGroupIndex: 0,
      activeQuestionNumber: 1,
      revealedExplanations: QUESTIONS.map((q) => q.number),
    }));
    setView('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleReviewSingleFromResults = useCallback((questionNumber: number) => {
    const groupIdx = STIMULUS_GROUPS.findIndex((g) => g.questionNumbers.includes(questionNumber));
    setProgress((prev) => ({
      ...prev,
      activeGroupIndex: Math.max(0, groupIdx),
      activeQuestionNumber: questionNumber,
      revealedExplanations: prev.revealedExplanations.includes(questionNumber)
        ? prev.revealedExplanations
        : [...prev.revealedExplanations, questionNumber],
    }));
    setView('workspace');
    window.setTimeout(() => {
      document.getElementById(`question-${questionNumber}`)?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }, 80);
  }, []);

  const activeGroup = STIMULUS_GROUPS[progress.activeGroupIndex] ?? STIMULUS_GROUPS[0];
  const groupQuestions = useMemo(
    () => getQuestionsForGroup(activeGroup.id),
    [activeGroup.id]
  );

  const activeQuestion = useMemo(
    () =>
      groupQuestions.find((q) => q.number === progress.activeQuestionNumber) ??
      groupQuestions[0],
    [groupQuestions, progress.activeQuestionNumber]
  );

  const explanationsUnlocked =
    progress.mode === 'practice' || progress.tryoutSubmitted;

  const answeredCount = useMemo(
    () => QUESTIONS.filter((q) => isQuestionAnswered(progress.answers[q.number])).length,
    [progress.answers]
  );

  const unansweredCount = QUESTIONS.length - answeredCount;

  const irtResult = useMemo(
    () => calculateIrtScore(QUESTIONS, STIMULUS_GROUPS, progress.answers),
    [progress.answers]
  );

  const slideMotivation = getSlideMotivation(
    view,
    view === 'workspace' ? activeGroup.id : undefined,
    view === 'workspace' ? activeQuestion?.number : undefined
  );

  const slideLabel =
    view === 'cover'
      ? 'Cover'
      : view === 'results'
        ? 'Evaluasi IRT'
        : `Slide ${activeGroup.order}/${STIMULUS_GROUPS.length} · Soal ${String(
            activeQuestion.number
          ).padStart(2, '0')}`;

  const timerUrgent = progress.tryoutRemainingSeconds <= 60;
  const timerWarn = progress.tryoutRemainingSeconds <= 180 && !timerUrgent;

  return (
    <div className="flex min-h-screen flex-col bg-[#060b16] text-slate-100">
      <AppHeader
        view={view}
        mode={progress.mode}
        isFullscreen={isFullscreen}
        onGoHome={handleGoHome}
        onToggleFullscreen={handleToggleFullscreen}
        onRequestReset={() => setShowResetDialog(true)}
      />

      <main className="flex flex-1 flex-col">
        {view === 'cover' && (
          <CoverScreen
            answeredCount={answeredCount}
            savedMode={progress.mode}
            tryoutSubmitted={progress.tryoutSubmitted}
            onStartPractice={handleStartPractice}
            onStartTryOut={handleStartTryOut}
            onResume={handleResume}
            onOpenResults={() => setView('results')}
          />
        )}

        {view === 'results' && (
          <ResultsScreen
            result={irtResult}
            elapsedSeconds={
              progress.lastSummary?.elapsedSeconds ??
              Math.max(0, PDF_SOURCE_METADATA.recommendedSeconds - progress.tryoutRemainingSeconds)
            }
            onReviewAll={handleReviewAllFromResults}
            onReviewQuestion={handleReviewSingleFromResults}
            onRetakeTryOut={handleStartTryOut}
            onGoHome={handleGoHome}
          />
        )}

        {view === 'workspace' && (
          <div
            ref={scrollTopRef}
            className="mx-auto flex w-full max-w-[1600px] flex-1 flex-col gap-5 px-4 py-5 sm:px-6 lg:px-8"
          >
            {/* Workspace Control Strip: Mode switcher/Timer + Group Tabs + Finish */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-cyan-500/20 bg-[#0b1427]/95 px-4 py-3 sm:px-5">
              {/* Group Slide Tabs */}
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="tablist"
                aria-label="Kelompok stimulus PDF"
              >
                {STIMULUS_GROUPS.map((g, idx) => {
                  const isCurrent = idx === progress.activeGroupIndex;
                  const gAnswered = g.questionNumbers.filter((n) =>
                    isQuestionAnswered(progress.answers[n])
                  ).length;
                  const gComplete = gAnswered === g.questionNumbers.length;

                  return (
                    <button
                      key={g.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      onClick={() => handleSelectGroup(idx)}
                      className={`inline-flex min-h-[38px] items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all whitespace-nowrap ${
                        isCurrent
                          ? 'border-cyan-400 bg-blue-600/30 text-white shadow-[0_0_16px_-6px_rgba(34,211,238,0.85)]'
                          : 'border-slate-800 bg-slate-900/70 text-slate-300 hover:border-cyan-500/40 hover:text-cyan-200'
                      }`}
                    >
                      <span>{g.kind === 'code_puzzle' ? 'Soal 20' : g.title}</span>
                      <span
                        className={`font-mono-num text-[11px] ${
                          gComplete
                            ? 'text-emerald-300'
                            : isCurrent
                              ? 'text-cyan-200'
                              : 'text-slate-400'
                        }`}
                      >
                        {gAnswered}/{g.questionNumbers.length}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Right Utilities: Timer (Try Out) + Navigator Toggle + Finish */}
              <div className="flex flex-wrap items-center gap-2.5">
                {progress.mode === 'tryout' && !progress.tryoutSubmitted && (
                  <div
                    className={`inline-flex min-h-[38px] items-center gap-2 rounded-xl border px-3.5 py-1.5 font-mono-num text-sm font-bold ${
                      timerUrgent
                        ? 'border-rose-400 bg-rose-950/60 text-rose-200 animate-pulse'
                        : timerWarn
                          ? 'border-amber-400 bg-amber-950/50 text-amber-200'
                          : 'border-cyan-500/35 bg-slate-950/80 text-cyan-200'
                    }`}
                    aria-live="polite"
                    aria-label="Sisa waktu try out"
                  >
                    <Clock className="h-4 w-4" aria-hidden="true" />
                    <span>{formatTimer(progress.tryoutRemainingSeconds)}</span>
                  </div>
                )}

                {progress.mode === 'practice' && (
                  <button
                    type="button"
                    onClick={handleStartTryOut}
                    aria-label="Beralih ke Mode Try Out"
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-amber-400/45 bg-amber-500/12 px-3 py-1.5 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500/20 whitespace-nowrap"
                  >
                    <Timer className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Try Out</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setMobileNavOpen((prev) => !prev)}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 lg:hidden whitespace-nowrap"
                  aria-expanded={mobileNavOpen}
                  aria-label="Tampilkan navigasi soal"
                >
                  <Grid2x2 className="h-3.5 w-3.5 text-cyan-300" aria-hidden="true" />
                  <span>
                    Soal ({answeredCount}/{QUESTIONS.length})
                  </span>
                </button>

                {progress.mode === 'tryout' && !progress.tryoutSubmitted ? (
                  <button
                    type="button"
                    onClick={() => setShowFinishDialog(true)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-1.5 text-xs font-bold text-slate-950 shadow-[0_0_20px_-6px_rgba(16,185,129,0.75)] transition-transform hover:-translate-y-0.5 whitespace-nowrap"
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>SELESAI UJIAN</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setView('results')}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-cyan-400/45 bg-cyan-500/15 px-3.5 py-1.5 text-xs font-bold text-cyan-100 transition-colors hover:bg-cyan-500/25 whitespace-nowrap"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Skor IRT</span>
                  </button>
                )}
              </div>
            </div>

            {/* In-Group Question Jump Bar (stays connected to stimulus group) */}
            {groupQuestions.length > 1 && (
              <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                <p className="text-xs text-slate-400">
                  Kelompok ini memuat <strong className="text-slate-200">{groupQuestions.length} soal</strong> dari stimulus yang sama ({activeGroup.title}):
                </p>
                <div className="flex flex-wrap items-center gap-1.5">
                  {groupQuestions.map((q) => {
                    const isAct = q.number === activeQuestion.number;
                    const ans = isQuestionAnswered(progress.answers[q.number]);
                    const flg = progress.flagged.includes(q.number);
                    let pillCls = 'border-slate-700 bg-slate-900 text-slate-300 hover:border-cyan-400/50';
                    if (isAct) {
                      pillCls = 'border-cyan-300 bg-blue-600 text-white';
                    } else if (flg) {
                      pillCls = 'border-amber-400 bg-amber-500/25 text-amber-200';
                    } else if (ans) {
                      pillCls = 'border-emerald-400/80 bg-emerald-600/30 text-emerald-100';
                    }
                    return (
                      <button
                        key={q.number}
                        type="button"
                        onClick={() => handleSelectQuestion(progress.activeGroupIndex, q.number)}
                        className={`min-h-[34px] rounded-lg border px-3 py-1 font-mono-num text-xs font-bold transition-colors ${pillCls}`}
                      >
                        No. {String(q.number).padStart(2, '0')}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Main 2-Zone Workspace + Desktop Navigator Rail */}
            <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
              {/* Left Zone: Sticky Stimulus Panel (never duplicated inside group!) */}
              <div className="space-y-5 lg:sticky lg:top-[76px] lg:col-span-5 lg:max-h-[calc(100vh-92px)] lg:overflow-y-auto lg:pr-1 xl:col-span-5">
                <StimulusPanel
                  group={activeGroup}
                  referencedSentences={activeQuestion?.referencedSentences}
                  fontScale={fontScale}
                  onChangeFontScale={setFontScale}
                  onPlayStimulus={() =>
                    narrator.play(
                      `stimulus-${activeGroup.id}`,
                      'stimulus',
                      `Stimulus ${activeGroup.title}`,
                      buildStimulusSpeechChunks(activeGroup)
                    )
                  }
                  isPlayingThis={narrator.activeKey === `stimulus-${activeGroup.id}`}
                />

                {/* Desktop Navigator Panel placed cleanly under Stimulus on wide screens */}
                <div className="hidden lg:block">
                  <QuestionNavigator
                    groups={STIMULUS_GROUPS}
                    questions={QUESTIONS}
                    answers={progress.answers}
                    flagged={progress.flagged}
                    activeGroupIndex={progress.activeGroupIndex}
                    activeQuestionNumber={activeQuestion.number}
                    onSelectQuestion={handleSelectQuestion}
                  />
                </div>
              </div>

              {/* Right Zone: All Questions belonging to this Stimulus Group */}
              <div className="space-y-5 lg:col-span-7 xl:col-span-7 pb-10">
                {groupQuestions.map((q) => (
                  <QuestionCard
                    key={q.number}
                    question={q}
                    isActive={q.number === activeQuestion.number}
                    mode={progress.mode}
                    answer={progress.answers[q.number]}
                    isFlagged={progress.flagged.includes(q.number)}
                    isExplanationOpen={progress.revealedExplanations.includes(q.number)}
                    explanationsUnlocked={explanationsUnlocked}
                    onFocus={() =>
                      setProgress((prev) =>
                        prev.activeQuestionNumber === q.number
                          ? prev
                          : { ...prev, activeQuestionNumber: q.number }
                      )
                    }
                    onAnswer={(val) => handleAnswer(q.number, val)}
                    onToggleFlag={() => handleToggleFlag(q.number)}
                    onToggleExplanation={() => handleToggleExplanation(q.number)}
                    onPlayQuestion={() =>
                      narrator.play(
                        `q-${q.number}-question`,
                        'question',
                        `Soal Nomor ${q.number} & Opsi`,
                        buildQuestionSpeechChunks(q)
                      )
                    }
                    onPlayFormal={() =>
                      narrator.play(
                        `q-${q.number}-formal`,
                        'formal',
                        `Pembahasan Formal Soal ${q.number}`,
                        buildFormalExplanationChunks(q)
                      )
                    }
                    onPlayFastTrick={() =>
                      narrator.play(
                        `q-${q.number}-fastTrick`,
                        'fastTrick',
                        `Cara Cepat Soal ${q.number}`,
                        buildFastTrickChunks(q)
                      )
                    }
                    playingKey={narrator.activeKey}
                  />
                ))}

                {/* Prev / Next Group Navigation Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-[#0b1427] p-4">
                  <button
                    type="button"
                    disabled={progress.activeGroupIndex === 0}
                    onClick={() => handleSelectGroup(progress.activeGroupIndex - 1)}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-4 py-2 text-sm font-semibold text-slate-200 transition-colors hover:border-cyan-400/50 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Kelompok Sebelumnya</span>
                  </button>

                  {progress.activeGroupIndex < STIMULUS_GROUPS.length - 1 ? (
                    <button
                      type="button"
                      onClick={() => handleSelectGroup(progress.activeGroupIndex + 1)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-2 text-sm font-bold text-white shadow-[0_0_22px_-8px_rgba(34,211,238,0.75)] transition-transform hover:-translate-y-0.5"
                    >
                      <span>Kelompok Berikutnya ({STIMULUS_GROUPS[progress.activeGroupIndex + 1].title.split(' · ')[0]})</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  ) : progress.mode === 'tryout' && !progress.tryoutSubmitted ? (
                    <button
                      type="button"
                      onClick={() => setShowFinishDialog(true)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 px-5 py-2 text-sm font-bold text-slate-950"
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>SELESAI UJIAN</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setView('results')}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-2 text-sm font-bold text-slate-950"
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Lihat Evaluasi Skor IRT</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Navigation Drawer */}
      {mobileNavOpen && view === 'workspace' && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-3 backdrop-blur-sm lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Panel navigasi nomor soal"
        >
          <div className="max-h-[82vh] w-full max-w-md overflow-y-auto rounded-2xl border border-cyan-500/30 bg-[#0b1427] p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between">
              <span className="font-display text-sm font-bold text-white">
                Daftar & Status Soal
              </span>
              <button
                type="button"
                onClick={() => setMobileNavOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
                aria-label="Tutup navigasi soal"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <QuestionNavigator
              groups={STIMULUS_GROUPS}
              questions={QUESTIONS}
              answers={progress.answers}
              flagged={progress.flagged}
              activeGroupIndex={progress.activeGroupIndex}
              activeQuestionNumber={activeQuestion.number}
              onSelectQuestion={handleSelectQuestion}
            />
          </div>
        </div>
      )}

      {/* Floating Audio Narrator Control Bar */}
      <AudioNarratorBar
        supported={narrator.supported}
        status={narrator.status}
        activeTarget={narrator.activeTarget}
        activeLabel={narrator.activeLabel}
        activeLangSummary={narrator.activeLangSummary}
        rate={narrator.rate}
        errorMessage={narrator.errorMessage}
        onPause={narrator.pause}
        onResume={narrator.resume}
        onStop={narrator.stop}
        onRepeat={narrator.repeat}
        onChangeRate={narrator.changeRate}
      />

      {/* Reset Progress Confirmation Dialog */}
      <ConfirmDialog
        open={showResetDialog}
        variant="danger"
        title="Reset Seluruh Progres?"
        description="Seluruh jawaban, tanda tinjau, waktu try out, dan riwayat evaluasi pada aplikasi ini akan dihapus secara permanen. Data aplikasi lain di browser Anda tidak akan terpengaruh."
        confirmLabel="Ya, Reset Progres"
        cancelLabel="Batal"
        onConfirm={handleConfirmReset}
        onCancel={() => setShowResetDialog(false)}
      />

      {/* Finish Try Out Confirmation Dialog */}
      <ConfirmDialog
        open={showFinishDialog}
        variant="primary"
        title="Akhiri Simulasi Try Out?"
        description={
          unansweredCount > 0
            ? `Anda telah menjawab ${answeredCount} dari ${QUESTIONS.length} soal (${unansweredCount} soal belum dijawab). Setelah ujian diakhiri, estimasi skor IRT 200–800 dan seluruh pembahasan akan dibuka.`
            : `Mantap! Seluruh ${QUESTIONS.length} soal telah dijawab. Yakin ingin mengakhiri ujian dan melihat estimasi skor IRT 200–800?`
        }
        confirmLabel="Ya, Selesai Ujian"
        cancelLabel="Kembali Mengerjakan"
        onConfirm={finishTryOut}
        onCancel={() => setShowFinishDialog(false)}
      />

      <AppFooter motivation={slideMotivation} slideLabel={slideLabel} />
    </div>
  );
}
