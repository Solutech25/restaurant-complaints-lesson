import { CircleCheck, CircleDashed, CircleX, Timer } from 'lucide-react';
import { motion } from 'motion/react';
import type { ReactNode } from 'react';
import { formatTime } from '../lib/useTimer.ts';

interface Props {
  done: number;
  total: number;
  correct: number;
  mistakes: number;
  seconds?: number;
  children?: ReactNode;
}

/** Same four counters as the original reader, plus room for the activity's own buttons. */
export function ScoreBar({ done, total, correct, mistakes, seconds, children }: Props) {
  return (
    <div className="score">
      <Item icon={<CircleDashed size={21} />} label="Progress" value={`${done}/${total}`} />
      <Item icon={<CircleCheck size={21} />} label="Correct" value={correct} tone="is-good" />
      <Item icon={<CircleX size={21} />} label="Mistakes" value={mistakes} tone="is-bad" />
      {seconds !== undefined && <Item icon={<Timer size={21} />} label="Time" value={formatTime(seconds)} still />}
      {children && <div className="score-actions">{children}</div>}
    </div>
  );
}

function Item({ icon, label, value, tone = '', still }: { icon: ReactNode; label: string; value: ReactNode; tone?: string; still?: boolean }) {
  return (
    <div className={`score-item ${tone}`}>
      {icon}
      <span>{label}</span>
      <motion.b key={still ? 'still' : String(value)} initial={still ? false : { scale: 1.6 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 14 }}>
        {value}
      </motion.b>
    </div>
  );
}
