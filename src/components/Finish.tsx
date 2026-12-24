import { ArrowRight, RotateCcw } from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useRef } from 'react';
import { sfx } from '../lib/sfx.ts';
import { useLesson } from '../state/LessonContext.tsx';
import { Celebration } from './Celebration.tsx';
import './finish.css';

interface Props {
  solved: number;
  total: number;
  mistakes: number;
  onRestart: () => void;
}

/** Closing banner of an activity. */
export function Finish({ solved, total, mistakes, onRestart }: Props) {
  const { next } = useLesson();
  const perfect = solved === total;
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    ref.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, []);
  useEffect(() => {
    if (perfect) sfx.finale();
  }, [perfect]);

  return (
    <motion.div ref={ref} className="finish" role="status" initial={{ opacity: 0, y: 26, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 22 }}>
      {perfect && <Celebration />}
      <div>
        <h3>{perfect ? (mistakes ? 'All solved!' : 'Perfect service!') : `${solved} of ${total} solved`}</h3>
        <p>
          {perfect ? `We removed $${total}.00 from your bill.` : 'Answers you revealed stay on your bill. Try again to remove them.'}
          {perfect && mistakes === 0 && ' And not one mistake.'}
        </p>
      </div>
      <div className="finish-actions">
        <button type="button" className="button finish-again" onClick={onRestart}><RotateCcw size={18} aria-hidden /> Try again</button>
        <button type="button" className="button is-butter" onClick={next}>Next slide <ArrowRight size={18} aria-hidden /></button>
      </div>
    </motion.div>
  );
}
