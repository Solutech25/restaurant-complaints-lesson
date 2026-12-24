import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { complaintPairs, reorderSentences, slides, videoQuestions, vocabulary } from '../content/lesson.ts';
import type { ActivityId } from '../content/types.ts';
import { setSfxMuted } from '../lib/sfx.ts';
import { useStoredState } from '../lib/storage.ts';
import { stopVoice } from '../lib/voice.ts';

export const activities: { id: ActivityId; label: string; total: number; slide: number }[] = [
  { id: 'warmup', label: 'Neighbour match', total: complaintPairs.length, slide: 1 },
  { id: 'video', label: 'Video quiz', total: videoQuestions.length, slide: 3 },
  { id: 'vocabulary', label: 'Vocabulary check', total: vocabulary.length, slide: 4 },
  { id: 'reorder', label: 'Word order', total: reorderSentences.length, slide: 6 },
];

type Solved = Partial<Record<ActivityId, number>>;

interface LessonState {
  index: number;
  direction: 1 | -1;
  goTo: (index: number) => void;
  next: () => void;
  previous: () => void;
  /** Best number of solved questions per activity. */
  solved: Solved;
  reportSolved: (activity: ActivityId, count: number) => void;
  resetProgress: () => void;
  /** The lesson is a restaurant bill: every question costs $1 until it is solved. */
  amountDue: number;
  billTotal: number;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  soundOn: boolean;
  toggleSound: () => void;
}

const LessonContext = createContext<LessonState | null>(null);
const billTotal = activities.reduce((sum, a) => sum + a.total, 0);

function slideFromHash(): number {
  const found = slides.findIndex((s) => `#${s.id}` === window.location.hash);
  return Math.max(0, found);
}

export function LessonProvider({ children }: { children: ReactNode }) {
  const [{ index, direction }, setPosition] = useState(() => ({ index: slideFromHash(), direction: 1 as 1 | -1 }));
  const [solved, setSolved] = useStoredState<Solved>('rc-solved', {});
  const [theme, setTheme] = useStoredState<'light' | 'dark'>('rc-theme', document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');
  const [soundOn, setSoundOn] = useStoredState('rc-sound', true);

  const goTo = useCallback((target: number) => {
    const clamped = Math.min(slides.length - 1, Math.max(0, target));
    stopVoice();
    setPosition((p) => (p.index === clamped ? p : { index: clamped, direction: clamped > p.index ? 1 : -1 }));
  }, []);

  useEffect(() => {
    const hash = `#${slides[index].id}`;
    if (window.location.hash !== hash) window.history.pushState(null, '', hash);
  }, [index]);

  useEffect(() => {
    const onPop = () => goTo(slideFromHash());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, [goTo]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => setSfxMuted(!soundOn), [soundOn]);

  const reportSolved = useCallback(
    (activity: ActivityId, count: number) =>
      setSolved((s) => (count > (s[activity] ?? 0) ? { ...s, [activity]: count } : s)),
    [setSolved],
  );

  const value = useMemo<LessonState>(
    () => ({
      index, direction, goTo,
      next: () => goTo(index + 1),
      previous: () => goTo(index - 1),
      solved, reportSolved,
      resetProgress: () => setSolved({}),
      billTotal,
      amountDue: billTotal - activities.reduce((sum, a) => sum + Math.min(a.total, solved[a.id] ?? 0), 0),
      theme, toggleTheme: () => setTheme((t) => (t === 'dark' ? 'light' : 'dark')),
      soundOn, toggleSound: () => setSoundOn((s) => !s),
    }),
    [index, direction, goTo, solved, reportSolved, setSolved, theme, setTheme, soundOn, setSoundOn],
  );

  return <LessonContext value={value}>{children}</LessonContext>;
}

export function useLesson(): LessonState {
  const value = useContext(LessonContext);
  if (!value) throw new Error('useLesson must be used inside <LessonProvider>');
  return value;
}
