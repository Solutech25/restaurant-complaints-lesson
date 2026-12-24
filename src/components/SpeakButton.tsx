import { Volume2 } from 'lucide-react';
import type { Voice } from '../content/types.ts';
import { useVoice } from '../lib/voice.ts';

export function VoiceBars() {
  return <span className="voice-bars" aria-hidden="true"><i /><i /><i /><i /></span>;
}

export function SpeakButton({ text, voice }: { text: string; voice: Voice }) {
  const { playing, toggle } = useVoice(text, voice);
  return (
    <button type="button" className="speak" data-playing={playing} aria-label={playing ? 'Stop' : `Listen: ${text}`} onClick={() => toggle()}>
      {playing ? <VoiceBars /> : <Volume2 size={20} />}
    </button>
  );
}
