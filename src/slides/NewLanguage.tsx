import { HandHeart, Lightbulb, MessageCircleHeart, MessageCircleX, Play, Square } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { SlideTitle } from '../components/SlideTitle.tsx';
import { VoiceBars } from '../components/SpeakButton.tsx';
import { languageGroups, scenarios } from '../content/lesson.ts';
import type { ApologyMood, LanguageGroup, Scenario } from '../content/types.ts';
import { speak, stopVoice } from '../lib/voice.ts';
import { ServiceTips } from './language/ServiceTips.tsx';
import { SpeakingPractice } from './language/SpeakingPractice.tsx';
import { TableScene } from './language/TableScene.tsx';
import './new-language.css';

export interface Line {
  text: string;
  speaker: 'waiter' | 'guest';
  mood: ApologyMood;
}

const icons = { apologizing: HandHeart, accepting: MessageCircleHeart, refusing: MessageCircleX };
const firstLine: Line = { text: languageGroups[0].opener, speaker: 'waiter', mood: 'sorry' };

export function NewLanguage() {
  const [line, setLine] = useState<Line>(firstLine);
  const [talking, setTalking] = useState(false);
  const [scenario, setScenario] = useState<Scenario['id'] | null>(null);
  const run = useRef(0);
  const sceneRef = useRef<HTMLDivElement>(null);

  useEffect(() => () => { run.current = -1; stopVoice(); }, []);

  /** Acts out one or more lines at the table. */
  const perform = async (lines: Line[], id: Scenario['id'] | null = null) => {
    const current = ++run.current;
    setScenario(id);
    if (id) sceneRef.current?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    for (const next of lines) {
      setLine(next);
      setTalking(true);
      await speak(next.text, next.speaker);
      if (run.current !== current) return;
      setTalking(false);
      if (lines.length > 1) await new Promise((r) => setTimeout(r, 450));
      if (run.current !== current) return;
    }
    setScenario(null);
  };

  const stop = () => {
    run.current++;
    stopVoice();
    setTalking(false);
    setScenario(null);
  };

  const say = (group: LanguageGroup, text: string) =>
    talking && line.text === text ? stop() : void perform([{ text, speaker: group.speaker, mood: group.mood }]);

  return (
    <div className="slide-body new-language">
      <SlideTitle title="New language: apologies in a restaurant">Choose a sentence to hear it, and watch how the other person reacts.</SlideTitle>

      <div className="scene-wrap" ref={sceneRef}>
        <TableScene line={line} talking={talking} />
      </div>
      <SpeakingPractice line={line} onListen={() => void perform([line])} />

      <div className="groups">
        {languageGroups.map((group) => {
          const Icon = icons[group.id];
          return (
            <section key={group.id} className="group" data-group={group.id} data-active={line.mood === group.mood && !scenario}>
              <header>
                <span><Icon size={24} aria-hidden /></span>
                <div><h3>{group.title}</h3><p>{group.description}</p></div>
              </header>
              <ul aria-label="Useful expressions">
                {[group.opener, ...group.expressions].map((text) => {
                  const current = line.text === text;
                  return (
                    <li key={text}>
                      <button type="button" className="expression" aria-pressed={current} onClick={() => say(group, text)}>
                        <span className="expression-icon">{current && talking ? <VoiceBars /> : <Play size={14} fill="currentColor" aria-hidden />}</span>
                        {text}
                      </button>
                    </li>
                  );
                })}
              </ul>
              <p className="group-practice"><Lightbulb size={20} aria-hidden /><span><b>Good practice:</b> {group.practice}</span></p>
            </section>
          );
        })}
      </div>

      <h3 className="section-title">Example scenarios</h3>
      <div className="scenarios">
        {scenarios.map((s) => {
          const playing = scenario === s.id;
          return (
            <section key={s.id} className="scenario" data-group={s.id}>
              <header>
                <h4>{s.title}</h4>
                <button
                  type="button" className="button is-primary"
                  onClick={() => (playing ? stop() : void perform([{ text: s.waiter, speaker: 'waiter', mood: 'sorry' }, { text: s.guest, speaker: 'guest', mood: s.mood }], s.id))}
                >
                  {playing ? <><Square size={15} fill="currentColor" aria-hidden /> Stop</> : <><Play size={15} fill="currentColor" aria-hidden /> Act it out</>}
                </button>
              </header>
              <p className="said is-waiter" data-now={playing && line.speaker === 'waiter'}><small>Waiter</small>{s.waiter}</p>
              <p className="said is-guest" data-now={playing && line.speaker === 'guest'}><small>Customer</small>{s.guest}</p>
              <details>
                <summary>{s.question}</summary>
                <p>{s.outcome}</p>
              </details>
            </section>
          );
        })}
      </div>
      <ServiceTips />
    </div>
  );
}
