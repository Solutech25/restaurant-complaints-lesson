import { motion } from 'motion/react';
import { useLesson, activities } from '../state/LessonContext.tsx';
import { formatMoney } from './Money.tsx';

interface Props {
  onNavigate?: () => void;
  onClose?: () => void;
}

/**
 * The lesson's score, written as a restaurant bill.
 * Each solved question is "removed from the bill" (one of the lesson's own expressions).
 */
export function Receipt({ onNavigate, onClose }: Props) {
  const { solved, goTo, amountDue, billTotal, resetProgress } = useLesson();
  const paid = billTotal - amountDue;
  const free = amountDue === 0;

  const open = (slide: number) => {
    goTo(slide);
    onNavigate?.();
  };

  return (
    <motion.div className="receipt" initial={{ clipPath: 'inset(0 0 100% 0)', y: -24 }} animate={{ clipPath: 'inset(0 0 0% 0)', y: 0 }} transition={{ duration: 0.75, ease: [0.3, 0.7, 0.2, 1] }}>
      <div className="receipt-head">
        <h2>{free ? "It's on the house!" : 'Your bill'}</h2>
        <p>Every question costs $1.00. Solve it and we remove it from the bill.</p>
      </div>
      <ul className="receipt-lines">
        {activities.map((activity) => {
          const count = Math.min(activity.total, solved[activity.id] ?? 0);
          const left = activity.total - count;
          return (
            <li key={activity.id}>
              <button type="button" className="receipt-line" onClick={() => open(activity.slide)}>
                <span className={left ? '' : 'is-cleared'}>{activity.label}</span>
                <span className={left ? '' : 'is-cleared'}>{formatMoney(activity.total)}</span>
                <small>{count} of {activity.total} solved</small>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="receipt-sum">
        <span>Subtotal</span><span>{formatMoney(billTotal)}</span>
        <span className="credit">Removed from the bill</span><span className="credit">-{formatMoney(paid)}</span>
        <span className="total">Total due</span><span className="total">{formatMoney(amountDue)}</span>
      </div>
      {free ? (
        <motion.span className="receipt-stamp" initial={{ scale: 2.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.8, type: 'spring', stiffness: 420, damping: 20 }}>
          All solved
        </motion.span>
      ) : (
        <p className="receipt-note">Choose a line to open its activity.</p>
      )}
      <div className="receipt-actions">
        {onClose && <button type="button" className="button is-primary" onClick={onClose}>Back to the lesson</button>}
        {paid > 0 && <button type="button" className="button is-quiet" onClick={() => { resetProgress(); open(0); }}>Start the lesson again</button>}
      </div>
    </motion.div>
  );
}
