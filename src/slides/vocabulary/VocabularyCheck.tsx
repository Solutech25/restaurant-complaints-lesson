import { Check, Eye, RotateCcw, X } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useMemo, useState } from 'react';
import { vocabularyArt } from '../../art/Food.tsx';
import { Finish } from '../../components/Finish.tsx';
import { ScoreBar } from '../../components/ScoreBar.tsx';
import { vocabulary } from '../../content/lesson.ts';
import type { VocabularyArt } from '../../content/types.ts';
import { sfx } from '../../lib/sfx.ts';
import { shuffle } from '../../lib/shuffle.ts';
import { useTimer } from '../../lib/useTimer.ts';
import { speak } from '../../lib/voice.ts';
import { useLesson } from '../../state/LessonContext.tsx';

/** Pairs that look or mean almost the same are never offered together. */
const tooClose: VocabularyArt[][] = [['offer', 'freeDrink'], ['bill', 'removeBill']];

function createRounds() {
  return shuffle(vocabulary).map((item) => {
    const clash = tooClose.find((pair) => pair.includes(item.id)) ?? [];
    const others = shuffle(vocabulary.filter((v) => v.id !== item.id && !clash.includes(v.id))).slice(0, 3);
    return { item, options: shuffle([item, ...others]) };
  });
}

export function VocabularyCheck() {
  const { reportSolved } = useLesson();
  const [rounds, setRounds] = useState(createRounds);
  const [round, setRound] = useState(0);
  const [solved, setSolved] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [tried, setTried] = useState<VocabularyArt[]>([]);
  const [outcome, setOutcome] = useState<'solved' | 'revealed' | null>(null);
  const finished = round === rounds.length;
  const { seconds, reset } = useTimer(!finished);
  const current = useMemo(() => rounds[round], [rounds, round]);

  useEffect(() => {
    if (!outcome) return;
    const id = setTimeout(() => {
      setOutcome(null);
      setTried([]);
      setRound((r) => r + 1);
    }, 1500);
    return () => clearTimeout(id);
  }, [outcome]);

  const settle = (result: 'solved' | 'revealed') => {
    setOutcome(result);
    void speak(current.item.word, 'narrator');
    if (result === 'revealed') return;
    sfx.bell();
    setSolved(solved + 1);
    reportSolved('vocabulary', solved + 1);
  };

  const choose = (id: VocabularyArt) => {
    if (outcome || tried.includes(id)) return;
    if (id === current.item.id) return settle('solved');
    sfx.miss();
    setMistakes((m) => m + 1);
    setTried((t) => [...t, id]);
  };

  const restart = () => {
    setRounds(createRounds());
    setRound(0);
    setSolved(0);
    setMistakes(0);
    setTried([]);
    setOutcome(null);
    reset();
  };

  return (
    <>
      <ScoreBar done={round + (outcome ? 1 : 0)} total={rounds.length} correct={solved} mistakes={mistakes} seconds={seconds}>
        <button type="button" className="button is-quiet" disabled={finished || Boolean(outcome)} onClick={() => settle('revealed')}><Eye size={17} aria-hidden /> Show answer</button>
        <button type="button" className="button is-quiet" onClick={restart}><RotateCcw size={17} aria-hidden /> Restart</button>
      </ScoreBar>

      {finished ? (
        <Finish solved={solved} total={rounds.length} mistakes={mistakes} onRestart={restart} />
      ) : (
        <motion.div key={round} className="quiz" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.3 }}>
          <p className="quiz-meaning">“{current.item.meaning}”</p>
          <div className="quiz-options">
            {current.options.map((option, i) => {
              const right = outcome && option.id === current.item.id;
              const wrong = tried.includes(option.id);
              return (
                <motion.button
                  key={option.id} type="button" className="quiz-option" data-state={right ? 'right' : wrong ? 'wrong' : undefined} data-dim={Boolean(outcome) && !right} disabled={Boolean(outcome) || wrong}
                  onClick={() => choose(option.id)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={wrong ? { opacity: 1, y: 0, x: [0, -8, 8, -5, 5, 0] } : { opacity: 1, y: 0 }}
                  transition={{ delay: wrong ? 0 : 0.06 * i, duration: 0.35 }}
                >
                  <span className="quiz-art">{vocabularyArt[option.id]}</span>
                  <span className="quiz-word">{right && <Check size={18} strokeWidth={3.5} aria-label="Correct" />}{wrong && <X size={18} strokeWidth={3.5} aria-label="Wrong" />}{option.word}</span>
                </motion.button>
              );
            })}
          </div>
        </motion.div>
      )}
    </>
  );
}
