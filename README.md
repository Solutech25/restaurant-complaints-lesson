# Restaurant Complaints: interactive A2 English lesson

Front-end technical assessment for Boston English Center. Seven slides that teach learners to make a complaint in a restaurant, and to answer one politely.

**Live demo: https://restaurant-complaints-lesson.vercel.app**

![Cover slide](docs/cover.jpg)

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # type-check + production build in dist/
```

It is a static site: any host (Vercel, Netlify…) can serve `dist/`. No environment variables.

## The idea

The lesson is a meal. The cover shows the pasta from the video under a silver cloche, and it is cold. The score is a restaurant bill: each of the 29 questions costs $1.00, and solving it **removes it from the bill**, one of the expressions the lesson teaches. The goal is $0.00.

| Slide | Content | Interaction |
| --- | --- | --- |
| 1. Cover | Unit and lesson title | 3D table (three.js); lift the cloche |
| 2. Warm-up | 5 neighbour complaints and responses | Matching by drag and drop, by click or by keyboard; hint, show answer |
| 3. Video | Restaurant dialogue | Transcript synchronised line by line; click a line to hear it; hide the text |
| 4. Video quiz | 7 questions (choice, gap, true/false) | The video pauses by itself just after each answer is heard |
| 5. Vocabulary | 10 words | Drawing and audio for each word, slow audio, and a quick check |
| 6. New language | Apologizing, accepting, refusing | Two characters act out every expression; learners can record themselves |
| 7. Practice | 7 sentences | Reorder the words on one line; then the final bill |

The infographic on slide 6 of the Canva file is cropped. The hidden part (good practice, two scenarios, service tips) is included here too.

## What was kept from the original reader

Top bar with previous, counter and next; breadcrumb and title; collapsible slide list; Watch/Quiz switch; the progress, correct, mistakes and time counters; drawing tools, dark mode, fullscreen and teacher cue. On phones, the slide buttons move to the bottom of the screen.

## Code

```
src/
  content/     all lesson text, typed: edit lesson.ts to change the lesson
  state/       slide position, progress, theme (React context + localStorage)
  reader/      the reader: top bar, slide list, drawing layer, bill dialog
  slides/      one component per slide, with its parts in a folder of the same name
  components/  shared parts: score bar, receipt, voice button…
  art/         SVG illustrations and characters
  lib/         hooks and helpers: YouTube player, voice, sound effects, timer
  styles/      design tokens and base styles
tools/audio/   script that records the voices (not needed to run the site)
```

- **React 19, TypeScript, Vite**. Plain CSS with design tokens and container queries: slides adapt to their own width, so they also fit when the slide list is open.
- **Motion** for transitions and drag and drop. **react-three-fiber** for the cover, loaded only on that slide, with a drawn fallback when WebGL is missing.
- **Accessibility**: every drag also works with clicks or keys, visible focus, live feedback for screen readers, `prefers-reduced-motion` respected.
- **Links**: each slide has its own URL (`/#vocabulary`), and progress is saved in the browser.

### Audio

The 59 clips in `public/audio` were generated with [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) (Apache 2.0). After changing the text in `lesson.ts`, record the new lines with:

```bash
cd tools/audio && npm install && npm run generate
```

## Credits

Lesson content: Boston English Center. Video: “Complaining at a Restaurant” by Speak English with Lingbird, embedded from YouTube. Icons: Lucide. Fonts: Caprasimo, Plus Jakarta Sans, DM Mono (SIL OFL). Illustrations and 3D models were made for this project.
