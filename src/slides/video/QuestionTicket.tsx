import { ArrowRight, Check, Eye, Rewind, X } from 'lucide-react';
import { motion, useAnimate } from 'motion/react';
import { useEffect, useState, type FormEvent } from 'react';
import type { VideoQuestion } from '../../content/types.ts';

interface Props {
  question: VideoQuestion;
  number: number;
  outcome?: 'solved' | 'revealed';
  isLast: boolean;
  onMistake: () => void;
  onSettle: (outcome: 'solved' | 'revealed') => void;
  /** Missing when the video is not available. */
  onReplay?: () => void;
  onContinue: () => void;
}

const instructions = { choice: 'Choose the correct answer', gap: 'Complete the sentence', boolean: 'True or false?' };
const label = (answer: string | boolean) => (typeof answer === 'boolean' ? (answer ? 'True' : 'False') : answer);

export function QuestionTicket({ question, number, outcome, isLast, onMistake, onSettle, onReplay, onContinue }: Props) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const [tried, setTried] = useState<string[]>([]);
  const [text, setText] = useState('');
  const [typedWrong, setTypedWrong] = useState(false);
  const answer = label(question.answer);

  // On phones the ticket is under the video: bring all of it into view.
  useEffect(() => {
    scope.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }, [scope, outcome]);

  const submit = (value: string) => {
    if (outcome) return;
    if (value.trim().toLowerCase().replace(/[.!]$/, '') === answer.toLowerCase()) return onSettle('solved');
    setTried((t) => [...t, value]);
    onMistake();
    void animate(scope.current, { x: [0, -10, 10, -6, 6, 0] }, { duration: 0.4 });
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!text.trim()) return;
    setTypedWrong(true);
    submit(text);
  };

  const options = question.kind === 'choice' ? question.options : ['True', 'False'];
  const [before, after] = question.prompt.split('___');

  return (
    <motion.div className="ticket-slot" initial={{ y: -36, rotate: -3, opacity: 0 }} animate={{ y: 0, rotate: 0, opacity: 1 }} transition={{ type: 'spring', stiffness: 240, damping: 18 }}>
      <div className="ticket" ref={scope}>
        <p className="ticket-kind"><span>Question {number}</span>{instructions[question.kind]}</p>

        {question.kind === 'gap' ? (
          <form className="ticket-gap" onSubmit={onSubmit}>
            <label className="ticket-prompt">
              {before}
              <input
                autoFocus autoComplete="off" autoCapitalize="none" spellCheck={false} size={7} aria-label="Missing word"
                value={outcome ? answer : text} readOnly={Boolean(outcome)} data-state={outcome ? 'right' : typedWrong ? 'wrong' : undefined}
                onChange={(e) => { setText(e.target.value); setTypedWrong(false); }}
              />
              {after}
            </label>
            {!outcome && <button type="submit" className="button is-primary" disabled={!text.trim()}>Check</button>}
            {!outcome && tried.length > 0 && <p className="ticket-help">Not that word. It starts with “{answer[0]}” and has {answer.length} letters.</p>}
          </form>
        ) : (
          <>
            <h3 className="ticket-prompt">{question.prompt}</h3>
            <div className="ticket-options" data-kind={question.kind}>
              {options.map((option, i) => {
                const right = outcome && option === answer;
                const wrong = tried.includes(option);
                return (
                  <button key={option} type="button" className="option" data-state={right ? 'right' : wrong ? 'wrong' : undefined} disabled={Boolean(outcome) || wrong} onClick={() => submit(option)}>
                    <i>{right ? <Check size={17} strokeWidth={3.5} /> : wrong ? <X size={17} strokeWidth={3.5} /> : question.kind === 'choice' ? 'abc'[i] : option[0]}</i>
                    {option}
                  </button>
                );
              })}
            </div>
          </>
        )}

        {outcome ? (
          <motion.div className="ticket-feedback" role="status" data-outcome={outcome} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <strong>{outcome === 'solved' ? (tried.length ? 'You got it.' : 'Correct!') : `The answer is “${answer}”.`}</strong>
            <span>In the video: “{question.evidence}”</span>
            <button type="button" className="button is-primary" onClick={onContinue}>{isLast ? 'See my result' : 'Keep watching'} <ArrowRight size={18} aria-hidden /></button>
          </motion.div>
        ) : (
          <div className="ticket-tools">
            {onReplay && <button type="button" className="button is-quiet" onClick={onReplay}><Rewind size={17} aria-hidden /> Listen again</button>}
            <button type="button" className="button is-quiet" onClick={() => onSettle('revealed')}><Eye size={17} aria-hidden /> Show answer</button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
