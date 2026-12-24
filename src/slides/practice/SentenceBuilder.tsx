import { ArrowRight } from 'lucide-react';
import { motion, Reorder } from 'motion/react';
import { useMemo, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { reorderArt } from '../../art/Food.tsx';
import { SpeakButton } from '../../components/SpeakButton.tsx';
import type { ReorderSentence } from '../../content/types.ts';
import { sfx } from '../../lib/sfx.ts';
import { scramble } from '../../lib/shuffle.ts';

interface Props {
  sentence: ReorderSentence;
  outcome?: 'solved' | 'revealed';
  isLast: boolean;
  onSolve: () => void;
  onMistake: () => void;
  onNext: () => void;
}

/** One line of word tickets. Works with drag, with two taps, and with the arrow keys. */
export function SentenceBuilder({ sentence, outcome, isLast, onSolve, onMistake, onNext }: Props) {
  const words = useMemo(() => sentence.text.split(' '), [sentence.text]);
  const answer = useMemo(() => words.map((_, i) => i), [words]);
  const [order, setOrder] = useState(() => scramble(answer));
  const [picked, setPicked] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const moved = useRef(false);
  const shown = outcome ? answer : order;

  const change = (next: number[]) => {
    setOrder(next);
    setChecked(false);
  };

  const swap = (a: number, b: number) => {
    const next = [...order];
    const [i, j] = [next.indexOf(a), next.indexOf(b)];
    [next[i], next[j]] = [next[j], next[i]];
    change(next);
  };

  const onTap = (id: number) => {
    if (outcome || moved.current) return;
    sfx.tap();
    if (picked === null) setPicked(id);
    else {
      if (picked !== id) swap(picked, id);
      setPicked(null);
    }
  };

  const onKeyDown = (event: KeyboardEvent, id: number) => {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step || outcome) return;
    event.preventDefault();
    const neighbour = order[order.indexOf(id) + step];
    if (neighbour !== undefined) swap(id, neighbour);
  };

  const check = () => {
    setPicked(null);
    if (order.every((id, i) => id === i)) return onSolve();
    setChecked(true);
    onMistake();
  };

  return (
    <motion.div className="builder" initial={{ opacity: 0, x: 44 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.32, ease: [0.2, 0.8, 0.2, 1] }}>
      <motion.div className="builder-art" animate={outcome ? { scale: [1, 1.12, 1], rotate: [0, -3, 0] } : {}} transition={{ duration: 0.5 }}>{reorderArt[sentence.id]}</motion.div>

      <div className="line-box" style={{ containerType: 'inline-size' }}>
        <div className="line-rail" />
        <Reorder.Group
          axis="x" as="ol" className="line" data-arrow-keys data-solved={Boolean(outcome)} values={shown} onReorder={change} aria-label="Words of the sentence"
          style={{ '--chars': sentence.text.length, '--words': words.length } as CSSProperties}
          animate={checked ? { x: [0, -8, 8, -5, 5, 0] } : { x: 0 }} transition={{ duration: 0.4 }}
        >
          {shown.map((id, position) => (
            <Reorder.Item
              key={id} value={id} className="word" drag={outcome ? false : 'x'}
              data-picked={picked === id} data-state={outcome ? 'right' : checked ? (id === position ? 'right' : 'wrong') : undefined}
              whileDrag={{ scale: 1.08, rotate: -2, zIndex: 5 }}
              onDragStart={() => { moved.current = true; setPicked(null); }}
              onDragEnd={() => { sfx.tap(); setTimeout(() => { moved.current = false; }); }}
              transition={{ type: 'spring', stiffness: 480, damping: 34 }}
            >
              <button type="button" onClick={() => onTap(id)} onKeyDown={(e) => onKeyDown(e, id)} aria-pressed={picked === id} disabled={Boolean(outcome)}>{words[id]}</button>
            </Reorder.Item>
          ))}
        </Reorder.Group>
      </div>

      <div className="builder-foot" role="status">
        {outcome ? (
          <>
            <SpeakButton text={sentence.text} voice="guest" />
            <strong>{outcome === 'solved' ? 'Correct! Now say it aloud.' : 'This is the right order.'}</strong>
            <button type="button" className="button is-primary is-large" onClick={onNext}>{isLast ? 'Get the bill' : 'Next sentence'} <ArrowRight size={19} aria-hidden /></button>
          </>
        ) : (
          <>
            {checked && <strong>{order.some((id, i) => id === i) ? 'Green words are in the right place. Move the red ones.' : 'Not yet. Every word needs a new place.'}</strong>}
            <button type="button" className="button is-primary is-large" onClick={check}>Check the sentence</button>
          </>
        )}
      </div>
    </motion.div>
  );
}
