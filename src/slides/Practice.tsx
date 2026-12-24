import { useMemo, useState } from 'react';
import { Check, Eye, RotateCcw } from 'lucide-react';
import { Celebration } from '../components/Celebration.tsx';
import { Receipt } from '../components/Receipt.tsx';
import { ScoreBar } from '../components/ScoreBar.tsx';
import { SlideTitle } from '../components/SlideTitle.tsx';
import { reorderSentences } from '../content/lesson.ts';
import type { ReorderArt } from '../content/types.ts';
import { sfx } from '../lib/sfx.ts';
import { useTimer } from '../lib/useTimer.ts';
import { speak, useStopVoiceOnLeave } from '../lib/voice.ts';
import { useLesson } from '../state/LessonContext.tsx';
import { SentenceBuilder } from './practice/SentenceBuilder.tsx';
import './practice.css';

type Outcome = 'solved' | 'revealed';

export function Practice() {
  const { reportSolved } = useLesson();
  const [index, setIndex] = useState(0);
  const [outcomes, setOutcomes] = useState<Partial<Record<ReorderArt, Outcome>>>({});
  const [mistakes, setMistakes] = useState(0);
  const [attempt, setAttempt] = useState(0);
  const [showBill, setShowBill] = useState(false);
  useStopVoiceOnLeave();

  const sentence = reorderSentences[index];
  const done = Object.keys(outcomes).length;
  const solved = useMemo(() => Object.values(outcomes).filter((o) => o === 'solved').length, [outcomes]);
  const finished = done === reorderSentences.length;
  const { seconds, reset } = useTimer(!finished);

  const settle = (outcome: Outcome) => {
    const next = { ...outcomes, [sentence.id]: outcome };
    setOutcomes(next);
    if (outcome === 'solved') sfx.bell();
    void speak(sentence.text, 'guest');
    reportSolved('reorder', Object.values(next).filter((o) => o === 'solved').length);
  };

  const advance = () => {
    if (finished) {
      sfx.finale();
      setShowBill(true);
      return;
    }
    for (let step = 1; step <= reorderSentences.length; step++) {
      const candidate = (index + step) % reorderSentences.length;
      if (!outcomes[reorderSentences[candidate].id]) return setIndex(candidate);
    }
  };

  const restart = () => {
    setIndex(0);
    setOutcomes({});
    setMistakes(0);
    setShowBill(false);
    setAttempt((a) => a + 1);
    reset();
  };

  return (
    <div className="slide-body practice">
      <SlideTitle title="Let's practise!">
        {showBill ? 'You finished the lesson. Here is your bill.' : 'Put the words in the right order. Drag them along the line, or choose two words to swap them.'}
      </SlideTitle>
      <ScoreBar done={done} total={reorderSentences.length} correct={solved} mistakes={mistakes} seconds={seconds}>
        {!showBill && <button type="button" className="button is-quiet" disabled={Boolean(outcomes[sentence.id])} onClick={() => settle('revealed')}><Eye size={17} aria-hidden /> Show answer</button>}
        <button type="button" className="button is-quiet" onClick={restart}><RotateCcw size={17} aria-hidden /> Restart</button>
      </ScoreBar>

      {showBill ? (
        <div className="practice-bill"><Celebration size={64} /><Receipt /></div>
      ) : (
        <>
          <nav className="practice-steps" aria-label="Sentences">
            {reorderSentences.map((s, i) => (
              <button key={s.id} type="button" aria-label={`Sentence ${i + 1}`} aria-current={i === index} data-outcome={outcomes[s.id]} onClick={() => setIndex(i)}>
                {outcomes[s.id] === 'solved' ? <Check size={18} strokeWidth={3.5} aria-hidden /> : outcomes[s.id] ? <Eye size={17} aria-hidden /> : i + 1}
              </button>
            ))}
          </nav>
          <SentenceBuilder
            key={`${sentence.id}-${attempt}`}
            sentence={sentence}
            outcome={outcomes[sentence.id]}
            isLast={finished}
            onSolve={() => settle('solved')}
            onMistake={() => { sfx.miss(); setMistakes((m) => m + 1); }}
            onNext={advance}
          />
        </>
      )}
    </div>
  );
}
