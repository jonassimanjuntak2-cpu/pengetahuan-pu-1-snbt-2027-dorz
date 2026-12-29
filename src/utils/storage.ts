import { PDF_SOURCE_METADATA } from '../data/questions';
import { SavedProgress } from '../types/exam';

export const STORAGE_KEY = 'ppu_gacor_mister_jonas_1_v1';

export function createDefaultProgress(): SavedProgress {
  return {
    version: 1,
    mode: 'practice',
    activeGroupIndex: 0,
    activeQuestionNumber: 1,
    answers: {},
    flagged: [],
    revealedExplanations: [],
    tryoutStarted: false,
    tryoutSubmitted: false,
    tryoutRemainingSeconds: PDF_SOURCE_METADATA.recommendedSeconds,
    lastSummary: null,
    updatedAt: new Date().toISOString(),
  };
}

export function loadProgress(): SavedProgress {
  if (typeof window === 'undefined') return createDefaultProgress();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    if (!parsed || typeof parsed !== 'object') return createDefaultProgress();
    return {
      ...createDefaultProgress(),
      ...parsed,
      answers: parsed.answers && typeof parsed.answers === 'object' ? parsed.answers : {},
      flagged: Array.isArray(parsed.flagged) ? parsed.flagged : [],
      revealedExplanations: Array.isArray(parsed.revealedExplanations)
        ? parsed.revealedExplanations
        : [],
      tryoutRemainingSeconds:
        typeof parsed.tryoutRemainingSeconds === 'number' &&
        Number.isFinite(parsed.tryoutRemainingSeconds) &&
        parsed.tryoutRemainingSeconds >= 0
          ? parsed.tryoutRemainingSeconds
          : PDF_SOURCE_METADATA.recommendedSeconds,
    };
  } catch {
    return createDefaultProgress();
  }
}

export function saveProgress(progress: SavedProgress): void {
  if (typeof window === 'undefined') return;
  try {
    const payload: SavedProgress = {
      ...progress,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota errors gracefully
  }
}

export function clearAppProgress(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
}
