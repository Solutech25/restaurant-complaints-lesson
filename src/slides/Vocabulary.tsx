import { useState } from 'react';
import { Segmented } from '../components/Segmented.tsx';
import { SlideTitle } from '../components/SlideTitle.tsx';
import { useStopVoiceOnLeave } from '../lib/voice.ts';
import { VocabularyCheck } from './vocabulary/VocabularyCheck.tsx';
import { VocabularyStudy } from './vocabulary/VocabularyStudy.tsx';
import './vocabulary.css';

type Mode = 'learn' | 'check';

export function Vocabulary() {
  const [mode, setMode] = useState<Mode>('learn');
  useStopVoiceOnLeave();
  return (
    <div className="slide-body vocabulary">
      <div className="vocabulary-top">
        <SlideTitle title="New vocabulary">
          {mode === 'learn' ? 'Ten words from the video. Look, listen and repeat.' : 'Read the meaning and choose the right word.'}
        </SlideTitle>
        <Segmented label="Vocabulary mode" value={mode} options={[{ value: 'learn', label: 'Learn' }, { value: 'check', label: 'Quick check' }]} onChange={setMode} />
      </div>
      {mode === 'learn' ? <VocabularyStudy onCheck={() => setMode('check')} /> : <VocabularyCheck />}
    </div>
  );
}
