import { Check, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { VoiceBars } from '../../components/SpeakButton.tsx';
import { videoQuestions } from '../../content/lesson.ts';
import { formatTime } from '../../lib/useTimer.ts';

interface Props {
  outcomes: Record<string, 'solved' | 'revealed'>;
  playing: boolean;
  time: number;
  onOpen: (id: string) => void;
}

/** Between questions: the order tickets wait on the kitchen rail. */
export function TicketRail({ outcomes, playing, time, onOpen }: Props) {
  const next = videoQuestions.find((q) => !outcomes[q.id]);
  const wait = next ? Math.ceil(next.at - time) : 0;
  return (
    <section className="rail" aria-label="Questions">
      <div className="rail-bar" />
      <ol>
        {videoQuestions.map((q, i) => (
          <motion.li key={q.id} initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 16, delay: i * 0.05 }}>
            <button type="button" className="rail-ticket" data-outcome={outcomes[q.id]} data-next={q === next} aria-label={`Question ${i + 1}`} onClick={() => onOpen(q.id)}>
              {outcomes[q.id] === 'solved' ? <Check size={24} strokeWidth={3.5} aria-hidden /> : outcomes[q.id] ? <Eye size={22} aria-hidden /> : <b>{i + 1}</b>}
              <small>{formatTime(q.at)}</small>
            </button>
          </motion.li>
        ))}
      </ol>
      <p className="rail-status">
        {playing && <VoiceBars />}
        {!next ? 'All the questions are done.' : playing ? (wait > 0 ? `Listen. The next question comes in ${wait} s.` : 'Listen again.') : 'Play the video to get your first question, or open any ticket.'}
      </p>
    </section>
  );
}
