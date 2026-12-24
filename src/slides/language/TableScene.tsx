import { AnimatePresence, motion } from 'motion/react';
import { Guest, Waiter } from '../../art/People.tsx';
import type { Line } from '../NewLanguage.tsx';

/** The waiter and the guest act out the current line. */
export function TableScene({ line, talking }: { line: Line; talking: boolean }) {
  return (
    <div className="scene" data-mood={line.mood}>
      <svg className="scene-room" viewBox="0 0 900 320" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
        <g fill="#fff" opacity=".16">
          <rect x="60" y="36" width="120" height="150" rx="60" /><rect x="720" y="36" width="120" height="150" rx="60" />
        </g>
        <g className="scene-lamps"><path d="M330 0v46M450 0v26M570 0v46" stroke="#1c1440" strokeWidth="4" /><path d="M300 76a30 30 0 0 1 60 0zM420 56a30 30 0 0 1 60 0zM540 76a30 30 0 0 1 60 0z" fill="#1c1440" /><g fill="#ffc53d"><circle cx="330" cy="79" r="10" /><circle cx="450" cy="59" r="10" /><circle cx="570" cy="79" r="10" /></g></g>
      </svg>
      <div className="scene-person is-waiter"><Waiter mood={line.mood} talking={talking && line.speaker === 'waiter'} /></div>
      <div className="scene-person is-guest"><Guest mood={line.mood} talking={talking && line.speaker === 'guest'} /></div>
      <div className="scene-table gingham" />
      <AnimatePresence mode="wait">
        <motion.p
          key={line.text} className={`scene-bubble is-${line.speaker}`} aria-live="polite"
          initial={{ opacity: 0, scale: 0.6, y: 14 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.1 } }}
          transition={{ type: 'spring', stiffness: 420, damping: 24 }}
        >
          {line.text}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
