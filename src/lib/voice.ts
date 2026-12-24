import { useCallback, useEffect, useSyncExternalStore } from 'react';
import type { Voice } from '../content/types.ts';
import { clipName } from './clipName.ts';

/** One line plays at a time, whichever component started it. */
let current: { key: string; audio: HTMLAudioElement; done: () => void } | undefined;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => void listeners.delete(listener);
};

export function stopVoice() {
  if (!current) return;
  const { audio, done } = current;
  current = undefined;
  audio.pause();
  window.speechSynthesis?.cancel();
  done();
  emit();
}

/** Plays a recorded line. Resolves when it ends or is stopped. */
export function speak(text: string, voice: Voice, rate = 1): Promise<void> {
  stopVoice();
  return new Promise((resolve) => {
    const key = clipName(text, voice);
    const audio = new Audio(`/audio/${key}`);
    audio.playbackRate = rate;
    const session = { key, audio, done: resolve };
    current = session;
    const finish = () => {
      if (current === session) stopVoice();
    };
    // If the clip cannot be loaded, the browser's own voice reads the line.
    const fallback = () => {
      if (current !== session) return;
      if (!('speechSynthesis' in window)) return finish();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = rate * 0.95;
      utterance.onend = finish;
      utterance.onerror = finish;
      window.speechSynthesis.speak(utterance);
    };
    audio.onended = finish;
    audio.onerror = fallback;
    audio.play().catch((error: DOMException) => {
      if (error.name === 'NotAllowedError') finish();
    });
    emit();
  });
}

export function useVoice(text: string, voice: Voice) {
  const key = clipName(text, voice);
  const playing = useSyncExternalStore(subscribe, () => current?.key === key);
  const toggle = useCallback(
    (rate?: number) => {
      if (current?.key === key) stopVoice();
      else void speak(text, voice, rate);
    },
    [key, text, voice],
  );
  return { playing, toggle };
}

/** Stops any voice when the component goes away, e.g. on slide change. */
export function useStopVoiceOnLeave() {
  useEffect(() => stopVoice, []);
}
