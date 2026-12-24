import { Eye, EyeOff } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { dialogue } from '../../content/lesson.ts';

interface Props {
  time: number;
  started: boolean;
  onSelect: (seconds: number) => void;
}

const names = { waiter: 'Waiter', guest: 'Customer' };

export function Transcript({ time, started, onSelect }: Props) {
  const [hidden, setHidden] = useState(false);
  const list = useRef<HTMLOListElement>(null);
  const current = started ? dialogue.findLastIndex((line) => time >= line.at) : -1;

  // Scroll the list only, never the page.
  useEffect(() => {
    const line = list.current?.children[current] as HTMLElement | undefined;
    if (!line || !list.current) return;
    list.current.scrollTo({ top: line.offsetTop - list.current.clientHeight / 2 + line.clientHeight / 2, behavior: 'smooth' });
  }, [current]);

  return (
    <section className="transcript" aria-label="Transcript">
      <header>
        <h3>Transcript</h3>
        <button type="button" className="button is-quiet" aria-pressed={hidden} onClick={() => setHidden((h) => !h)}>
          {hidden ? <Eye size={17} aria-hidden /> : <EyeOff size={17} aria-hidden />} {hidden ? 'Show the text' : 'Hide the text'}
        </button>
      </header>
      <ol ref={list} data-hidden={hidden}>
        {dialogue.map((line, i) => (
          <li key={line.at} data-speaker={line.speaker}>
            <button type="button" aria-current={i === current} onClick={() => onSelect(line.at)}>
              <small>{names[line.speaker]}</small>
              <span aria-hidden={hidden}>{line.text}</span>
            </button>
          </li>
        ))}
      </ol>
    </section>
  );
}
