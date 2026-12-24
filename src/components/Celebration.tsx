import { motion, useReducedMotion } from 'motion/react';
import { useMemo } from 'react';
import { createPortal } from 'react-dom';

const colors = ['#4a3aff', '#f4442e', '#ffc53d', '#0b9a64'];
/** Basil leaf, tomato, farfalle, star. */
const shapes = [
  'M12 2c7 4 8 12 0 20C4 14 5 6 12 2z',
  'M12 4a9 9 0 1 0 .01 0zM12 4c1-2 3-2 4-2-1 2-2 3-4 3s-3-1-4-3c1 0 3 0 4 2z',
  'M2 5l7 4h6l7-4v14l-7-4H9l-7 4z',
  'M12 2l3 7 7 .6-5.4 4.8L18.3 22 12 18l-6.3 4 1.7-7.6L2 9.6 9 9z',
];

/** A burst of ingredients. Mount it to play it once. */
export function Celebration({ size = 46 }: { size?: number }) {
  const reduced = useReducedMotion();
  const pieces = useMemo(
    () => Array.from({ length: size }, (_, i) => {
      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 2.4;
      const power = 240 + Math.random() * 520;
      return {
        id: i, x: Math.cos(angle) * power, y: Math.sin(angle) * power, spin: (Math.random() - 0.5) * 900,
        scale: 0.7 + Math.random() * 1.1, delay: Math.random() * 0.12, color: colors[i % colors.length], shape: shapes[(i * 7 + (i >> 2)) % shapes.length],
      };
    }),
    [size],
  );
  if (reduced) return null;
  return createPortal(
    <div className="celebration" aria-hidden="true">
      {pieces.map((p) => (
        <motion.svg
          key={p.id} width="24" height="24" viewBox="0 0 24 24" fill={p.color}
          initial={{ x: 0, y: 0, scale: 0, opacity: 1 }}
          animate={{ x: [0, p.x, p.x * 1.25], y: [0, p.y, p.y + 900], scale: p.scale, rotate: p.spin, opacity: [1, 1, 0] }}
          transition={{ duration: 2.4, delay: p.delay, times: [0, 0.32, 1], ease: ['easeOut', 'easeIn'] }}
        >
          <path d={p.shape} />
        </motion.svg>
      ))}
    </div>,
    document.body,
  );
}
