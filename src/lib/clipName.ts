import type { Voice } from '../content/types.ts';

/** File name of a recorded line. Shared by the app and by tools/audio. */
export function clipName(text: string, voice: Voice): string {
  const slug = text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60);
  return `${voice}-${slug}.mp3`;
}
