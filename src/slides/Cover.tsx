import { ArrowRight, ConciergeBell } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Component, lazy, Suspense, useCallback, useEffect, useState, type ReactNode } from 'react';
import { vocabularyArt } from '../art/Food.tsx';
import { lesson } from '../content/lesson.ts';
import { sfx } from '../lib/sfx.ts';
import { useLesson } from '../state/LessonContext.tsx';
import './cover.css';

const TableScene = lazy(() => import('./cover/TableScene.tsx'));

/** Shows a drawn plate when WebGL is not available. */
class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? <div className="cover-fallback">{vocabularyArt.dish}</div> : this.props.children;
  }
}

const words = lesson.title.split(' ');

export function Cover() {
  const { next } = useLesson();
  const still = useReducedMotion() ?? false;
  const [lifted, setLifted] = useState(still);

  // The first lift is automatic, so nobody misses it.
  useEffect(() => {
    if (still) return;
    const id = setTimeout(() => setLifted(true), 2300);
    return () => clearTimeout(id);
  }, [still]);

  const toggle = useCallback(() => {
    sfx.lift();
    setLifted((l) => !l);
  }, []);

  return (
    <div className="cover gingham">
      <motion.div className="cover-scene" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
        <SceneBoundary>
          <Suspense fallback={null}><TableScene lifted={lifted} still={still} onToggle={toggle} /></Suspense>
        </SceneBoundary>
      </motion.div>

      <div className="cover-text">
        <motion.p className="cover-unit" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          {lesson.level}. {lesson.unit}
        </motion.p>
        <h2 aria-label={lesson.title}>
          {words.map((word, w) => (
            <span key={word} className="cover-word" aria-hidden="true">
              {[...word].map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ y: '105%', rotate: 12 }}
                  animate={{ y: 0, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 210, damping: 17, delay: 0.2 + (w * words[0].length + i) * 0.028 }}
                >
                  {letter}
                </motion.span>
              ))}
            </span>
          ))}
        </h2>
        <motion.p className="cover-lead" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.85 }}>
          {lesson.lesson}. Say what is wrong, stay polite, and get your problem solved.
        </motion.p>
        <motion.div className="cover-actions" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1 }}>
          <button type="button" className="button is-butter is-large" onClick={next}>Start the lesson <ArrowRight size={20} aria-hidden /></button>
          <button type="button" className="button is-large cover-toggle" onClick={toggle} aria-pressed={lifted}>
            <ConciergeBell size={20} aria-hidden /> {lifted ? 'Cover the dish' : 'Lift the cloche'}
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {lifted && (
          <motion.p
            className="cover-bubble"
            initial={{ opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            transition={{ type: 'spring', stiffness: 340, damping: 19, delay: 0.55 }}
          >
            Excuse me… my pasta is cold!
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
