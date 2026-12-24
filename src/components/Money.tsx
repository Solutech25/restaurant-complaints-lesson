import { AnimatePresence, motion } from 'motion/react';

export const formatMoney = (amount: number) => `$${amount.toFixed(2)}`;

/** Price that rolls when it changes. */
export function Money({ amount }: { amount: number }) {
  return (
    <strong style={{ display: 'inline-grid', overflow: 'clip', overflowClipMargin: 4 }}>
      <AnimatePresence initial={false} mode="popLayout">
        <motion.span key={amount} initial={{ y: '-110%' }} animate={{ y: 0 }} exit={{ y: '110%' }} transition={{ type: 'spring', stiffness: 320, damping: 26 }}>
          {formatMoney(amount)}
        </motion.span>
      </AnimatePresence>
    </strong>
  );
}
