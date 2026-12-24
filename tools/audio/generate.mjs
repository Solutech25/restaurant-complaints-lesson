/**
 * Records every spoken line of the lesson as an MP3 in public/audio.
 * Voices come from Kokoro (Apache 2.0), which runs locally: no API key needed.
 * Existing clips are skipped, so only new or edited lines are recorded.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import ffmpeg from 'ffmpeg-static';
import { KokoroTTS } from 'kokoro-js';
import { clipName } from '../../src/lib/clipName.ts';
import * as content from '../../src/content/lesson.ts';

const OUT = fileURLToPath(new URL('../../public/audio/', import.meta.url));
const VOICES = { waiter: 'am_michael', guest: 'af_bella', narrator: 'af_heart' };

const lines = [
  ...content.complaintPairs.flatMap((p) => [[p.complaint, 'guest'], [p.response, 'waiter']]),
  ...content.vocabulary.flatMap((v) => [[v.word, 'narrator'], [v.example, 'narrator']]),
  ...content.languageGroups.flatMap((g) => [g.opener, ...g.expressions].map((t) => [t, g.speaker])),
  ...content.scenarios.flatMap((s) => [[s.waiter, 'waiter'], [s.guest, 'guest']]),
  ...content.reorderSentences.map((s) => [s.text, 'guest']),
];

mkdirSync(OUT, { recursive: true });
const tts = await KokoroTTS.from_pretrained('onnx-community/Kokoro-82M-v1.0-ONNX', { dtype: 'fp32', device: 'cpu' });

for (const [text, voice] of lines) {
  const target = OUT + clipName(text, voice);
  if (existsSync(target)) continue;
  const wav = `${target}.wav`;
  const audio = await tts.generate(text, { voice: VOICES[voice], speed: 0.92 });
  await audio.save(wav);
  execFileSync(ffmpeg, ['-y', '-loglevel', 'error', '-i', wav, '-af', 'loudnorm=I=-16:TP=-1.5', '-ar', '44100', '-b:a', '64k', target]);
  rmSync(wav);
  console.log('recorded', clipName(text, voice));
}
