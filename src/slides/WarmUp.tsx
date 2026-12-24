import { Check, Eye, GripVertical, Lightbulb, RotateCcw } from 'lucide-react';
import { motion, type PanInfo } from 'motion/react';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { neighbourArt } from '../art/Food.tsx';
import { Finish } from '../components/Finish.tsx';
import { ScoreBar } from '../components/ScoreBar.tsx';
import { SlideTitle } from '../components/SlideTitle.tsx';
import { SpeakButton } from '../components/SpeakButton.tsx';
import { complaintPairs } from '../content/lesson.ts';
import type { NeighbourTopic } from '../content/types.ts';
import { sfx } from '../lib/sfx.ts';
import { scramble } from '../lib/shuffle.ts';
import { useTimer } from '../lib/useTimer.ts';
import { useStopVoiceOnLeave } from '../lib/voice.ts';
import { useLesson } from '../state/LessonContext.tsx';
import './warm-up.css';

type Outcome = 'solved' | 'revealed';
const ids = complaintPairs.map((p) => p.id);
const byId = Object.fromEntries(complaintPairs.map((p) => [p.id, p])) as Record<NeighbourTopic, (typeof complaintPairs)[number]>;
/** Grid row on wide screens, reading order of the finished pairs on narrow ones. */
const place = (row: number, side: 0 | 1) => ({ gridRow: row + 2, '--pair': row * 2 + side }) as CSSProperties;
const spring = { type: 'spring', stiffness: 330, damping: 30 } as const;

export function WarmUp() {
  const { reportSolved } = useLesson();
  const [order, setOrder] = useState(() => scramble(ids));
  const [outcomes, setOutcomes] = useState<Partial<Record<NeighbourTopic, Outcome>>>({});
  const [active, setActive] = useState<NeighbourTopic>(ids[0]);
  const [mistakes, setMistakes] = useState(0);
  const [wrong, setWrong] = useState<NeighbourTopic | null>(null);
  const [hinted, setHinted] = useState<NeighbourTopic | null>(null);
  const [target, setTarget] = useState<NeighbourTopic | null>(null);
  const complaintRefs = useRef(new Map<NeighbourTopic, HTMLElement>());
  const dragged = useRef(false);

  const doneCount = Object.keys(outcomes).length;
  const solvedCount = Object.values(outcomes).filter((o) => o === 'solved').length;
  const finished = doneCount === ids.length;
  const { seconds, reset } = useTimer(!finished);
  useStopVoiceOnLeave();

  // Leave the finished pair on screen for a moment, then move on.
  useEffect(() => {
    if (!outcomes[active] || finished) return;
    const id = setTimeout(() => setActive(ids.find((i) => !outcomes[i])!), 1100);
    return () => clearTimeout(id);
  }, [active, outcomes, finished]);

  useEffect(() => {
    if (!wrong) return;
    const id = setTimeout(() => setWrong(null), 600);
    return () => clearTimeout(id);
  }, [wrong]);

  const settle = (id: NeighbourTopic, outcome: Outcome) => {
    const next = { ...outcomes, [id]: outcome };
    setOutcomes(next);
    setHinted(null);
    // The reply takes its place opposite the complaint.
    setOrder((current) => {
      const result = [...current];
      const from = result.indexOf(id);
      const to = ids.indexOf(id);
      [result[from], result[to]] = [result[to], result[from]];
      return result;
    });
    reportSolved('warmup', Object.values(next).filter((o) => o === 'solved').length);
  };

  const attempt = (complaint: NeighbourTopic, response: NeighbourTopic) => {
    if (outcomes[complaint] || outcomes[response]) return;
    setActive(complaint);
    if (complaint === response) {
      sfx.bell();
      settle(complaint, 'solved');
    } else {
      sfx.miss();
      setMistakes((m) => m + 1);
      setWrong(response);
    }
  };

  const complaintAt = ({ point }: PanInfo) => {
    const x = point.x - window.scrollX;
    const y = point.y - window.scrollY;
    return ids.find((id) => {
      const box = complaintRefs.current.get(id)?.getBoundingClientRect();
      return box && !outcomes[id] && x > box.left && x < box.right && y > box.top && y < box.bottom;
    }) ?? null;
  };

  const restart = () => {
    setOrder(scramble(ids));
    setOutcomes({});
    setActive(ids[0]);
    setMistakes(0);
    setHinted(null);
    reset();
  };

  return (
    <div className="slide-body warm-up">
      <SlideTitle title="Warm-up: neighbour complaints">Match each complaint with its response. Drag a reply to the left, or choose a complaint and then its reply.</SlideTitle>
      <ScoreBar done={doneCount} total={ids.length} correct={solvedCount} mistakes={mistakes} seconds={seconds}>
        <button type="button" className="button is-quiet" disabled={finished || Boolean(outcomes[active])} onClick={() => setHinted(active)}><Lightbulb size={17} aria-hidden /> Hint</button>
        <button type="button" className="button is-quiet" disabled={finished || Boolean(outcomes[active])} onClick={() => settle(active, 'revealed')}><Eye size={17} aria-hidden /> Show answer</button>
        <button type="button" className="button is-quiet" onClick={restart}><RotateCcw size={17} aria-hidden /> Restart</button>
      </ScoreBar>

      <div className="match" data-finished={finished}>
        <h3 className="match-head" style={{ gridColumn: 1 }}>Tenant</h3>
        <h3 className="match-head" style={{ gridColumn: 2 }}>Neighbour</h3>

        {complaintPairs.map(({ id, complaint }, row) => (
          <motion.article
            key={id}
            ref={(node: HTMLElement | null) => { if (node) complaintRefs.current.set(id, node); }}
            className="match-card is-complaint"
            style={place(row, 0)}
            data-active={active === id && !finished}
            data-target={target === id}
            data-outcome={outcomes[id]}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...spring, delay: row * 0.06 }}
          >
            <button type="button" className="match-main" aria-pressed={active === id} disabled={Boolean(outcomes[id])} onClick={() => { sfx.tap(); setActive(id); }}>
              <span className="match-art">{neighbourArt[id]}</span>
              <span>{complaint}</span>
            </button>
            <SpeakButton text={complaint} voice="guest" />
            {outcomes[id] && (
              <motion.span className="match-link" initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 420, damping: 16, delay: 0.18 }}>
                {outcomes[id] === 'solved' ? <Check size={20} strokeWidth={3.5} aria-label="Matched" /> : <Eye size={18} aria-label="Answer shown" />}
              </motion.span>
            )}
          </motion.article>
        ))}

        {order.map((id, row) => {
          const { response, hint } = byId[id];
          const outcome = outcomes[id];
          const [before, after] = hinted === id ? response.split(hint) : [];
          return (
            <motion.article
              key={id}
              layout="position"
              className="match-card is-response"
              style={place(row, 1)}
              data-outcome={outcome}
              data-current={id === active}
              drag={!outcome}
              dragSnapToOrigin
              dragElastic={1}
              whileDrag={{ scale: 1.04, rotate: -2, zIndex: 10 }}
              onDragStart={() => { dragged.current = true; }}
              onDrag={(_, info) => setTarget(complaintAt(info))}
              onDragEnd={(_, info) => {
                const over = complaintAt(info);
                setTarget(null);
                setTimeout(() => { dragged.current = false; });
                if (over) attempt(over, id);
              }}
              animate={wrong === id ? { x: [0, -9, 9, -6, 6, 0] } : undefined}
              transition={{ layout: spring, x: { duration: 0.4 } }}
              data-wrong={wrong === id}
            >
              <button type="button" className="match-main" disabled={Boolean(outcome)} onClick={() => { if (!dragged.current) attempt(active, id); }}>
                {!outcome && <GripVertical className="match-grip" size={20} aria-hidden />}
                <span>{hinted === id ? <>{before}<mark>{hint}</mark>{after}</> : response}</span>
              </button>
              <SpeakButton text={response} voice="waiter" />
            </motion.article>
          );
        })}
      </div>
      {finished && <Finish solved={solvedCount} total={ids.length} mistakes={mistakes} onRestart={restart} />}
    </div>
  );
}
