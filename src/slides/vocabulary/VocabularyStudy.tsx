import { ChevronLeft, ChevronRight, CirclePlay, Snail, Square, Volume2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { vocabularyArt } from '../../art/Food.tsx';
import { SpeakButton, VoiceBars } from '../../components/SpeakButton.tsx';
import { vocabulary } from '../../content/lesson.ts';
import { speak, stopVoice, useVoice } from '../../lib/voice.ts';

export function VocabularyStudy({ onCheck }: { onCheck: () => void }) {
  const [index, setIndex] = useState(0);
  const [touring, setTouring] = useState(false);
  const tour = useRef(0);
  const item = vocabulary[index];
  const { playing, toggle } = useVoice(item.word, 'narrator');

  useEffect(() => () => { tour.current = -1; }, []);

  const stopTour = () => {
    tour.current++;
    setTouring(false);
    stopVoice();
  };

  const select = (i: number) => {
    stopTour();
    setIndex(i);
    void speak(vocabulary[i].word, 'narrator');
  };

  /** Shows and reads every word, one after the other. */
  const startTour = async () => {
    const run = ++tour.current;
    setTouring(true);
    for (let i = 0; i < vocabulary.length; i++) {
      if (tour.current !== run) return;
      setIndex(i);
      await speak(vocabulary[i].word, 'narrator');
      await new Promise((r) => setTimeout(r, 900));
    }
    if (tour.current === run) setTouring(false);
  };

  return (
    <>
      <div className="study">
        <div className="study-art" data-tone={index % 4}>
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div key={item.id} initial={{ opacity: 0, scale: 0.7, rotate: -8 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.8, rotate: 6 }} transition={{ type: 'spring', stiffness: 260, damping: 20 }}>
              {vocabularyArt[item.id]}
            </motion.div>
          </AnimatePresence>
          <button type="button" className="study-arrow is-back" aria-label="Previous word" disabled={index === 0} onClick={() => select(index - 1)}><ChevronLeft size={24} /></button>
          <button type="button" className="study-arrow is-forward" aria-label="Next word" disabled={index === vocabulary.length - 1} onClick={() => select(index + 1)}><ChevronRight size={24} /></button>
        </div>

        <div className="study-text">
          <motion.div key={item.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}>
            <p className="study-count">Word {index + 1} of {vocabulary.length}</p>
            <h3>{item.word}</h3>
            <p className="study-meaning">{item.meaning}</p>
          </motion.div>
          <div className="study-listen">
            <button type="button" className="button is-primary" onClick={() => toggle()}>{playing ? <VoiceBars /> : <Volume2 size={19} aria-hidden />} Listen</button>
            <button type="button" className="button" onClick={() => { stopVoice(); toggle(0.7); }}><Snail size={19} aria-hidden /> Slowly</button>
          </div>
          <div className="study-example">
            <SpeakButton text={item.example} voice="narrator" />
            <p><Highlight text={item.example} word={item.word} /></p>
          </div>
        </div>
      </div>

      <ol className="word-strip">
        {vocabulary.map((word, i) => (
          <li key={word.id}>
            <button type="button" className="word-card" aria-current={i === index} onClick={() => select(i)}>
              <span className="word-card-art">{vocabularyArt[word.id]}</span>
              <span>{word.word}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className="study-foot">
        <button type="button" className="button" onClick={() => (touring ? stopTour() : void startTour())}>
          {touring ? <><Square size={16} fill="currentColor" aria-hidden /> Stop</> : <><CirclePlay size={19} aria-hidden /> Listen to all ten</>}
        </button>
        <button type="button" className="button is-primary" onClick={onCheck}>Start the quick check <ChevronRight size={18} aria-hidden /></button>
      </div>
    </>
  );
}

function Highlight({ text, word }: { text: string; word: string }) {
  // "remove from the bill" appears as "removed the dish from the bill".
  const target = word === 'remove from the bill' ? 'removed the dish from the bill' : word;
  const at = text.toLowerCase().indexOf(target);
  if (at < 0) return text;
  return <>{text.slice(0, at)}<mark>{text.slice(at, at + target.length)}</mark>{text.slice(at + target.length)}</>;
}
