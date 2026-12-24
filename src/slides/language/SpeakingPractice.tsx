import { Mic, Play, Square, Volume2 } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { stopVoice } from '../../lib/voice.ts';
import type { Line } from '../NewLanguage.tsx';

/** Learners record themselves and compare. The recording never leaves the browser. */
export function SpeakingPractice({ line, onListen }: { line: Line; onListen: () => void }) {
  const [recording, setRecording] = useState(false);
  const [clip, setClip] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const recorder = useRef<MediaRecorder | null>(null);
  const mounted = useRef(true);

  // A recording belongs to one sentence.
  useEffect(() => setClip(null), [line.text]);
  useEffect(() => () => { if (clip) URL.revokeObjectURL(clip); }, [clip]);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (recorder.current?.state === 'recording') recorder.current.stop();
    };
  }, []);

  const start = async () => {
    stopVoice();
    setError(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const chunks: Blob[] = [];
      const media = new MediaRecorder(stream);
      recorder.current = media;
      media.ondataavailable = (e) => chunks.push(e.data);
      media.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        if (!mounted.current) return;
        setRecording(false);
        setClip(URL.createObjectURL(new Blob(chunks, { type: media.mimeType })));
      };
      if (!mounted.current) return stream.getTracks().forEach((t) => t.stop());
      media.start();
      setRecording(true);
    } catch {
      setError(true);
    }
  };

  return (
    <div className="speaking">
      <p>{error ? 'The microphone is not available. Allow it in your browser, or say the sentence aloud.' : recording ? 'Speak now, then stop the recording.' : clip ? 'Listen to yourself, then to the model.' : 'Now you say it.'}</p>
      <div>
        <button type="button" className="button is-quiet" disabled={recording} onClick={onListen}><Volume2 size={18} aria-hidden /> Model</button>
        <button type="button" className="button speaking-record" data-recording={recording} onClick={() => (recording ? recorder.current?.stop() : void start())}>
          {recording ? <><Square size={16} fill="currentColor" aria-hidden /> Stop</> : <><Mic size={18} aria-hidden /> Record</>}
        </button>
        {clip && !recording && <button type="button" className="button is-butter" onClick={() => { stopVoice(); void new Audio(clip).play(); }}><Play size={16} fill="currentColor" aria-hidden /> My voice</button>}
      </div>
    </div>
  );
}
