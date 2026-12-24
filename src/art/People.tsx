import { AnimatePresence, motion } from 'motion/react';
import type { ReactNode } from 'react';
import type { ApologyMood } from '../content/types.ts';
import './art.css';
import { c } from './palette.ts';

interface PersonProps {
  /** What is happening at the table. Both people react to it. */
  mood: ApologyMood;
  talking: boolean;
}

const spring = { type: 'spring', stiffness: 260, damping: 22 } as const;

function Eyes({ left, right, y }: { left: number; right: number; y: number }) {
  return (
    <g className="art-blink" fill={c.ink}>
      <ellipse cx={left} cy={y} rx="5" ry="6" /><ellipse cx={right} cy={y} rx="5" ry="6" />
    </g>
  );
}

/** Keeps the pose crossfade in one place. */
function Pose({ id, children }: { id: string; children: ReactNode }) {
  return (
    <AnimatePresence mode="popLayout" initial={false}>
      <motion.g key={id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>{children}</motion.g>
    </AnimatePresence>
  );
}

export function Waiter({ mood, talking }: PersonProps) {
  const skin = '#d99a6c';
  const shade = '#bd7c50';
  const worried = mood !== 'happy';
  return (
    <svg className="art" viewBox="0 0 260 300" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <path d="M36 300c0-66 34-98 94-98s94 32 94 98z" fill={c.white} />
      <path d="M112 156h38v44c0 16-38 16-38 0z" fill={shade} />
      <path d="M100 204l31 16 31-16-8-10-23 14-23-14z" fill={c.mist} />
      <path d="M84 300l6-62h82l6 62z" fill={c.indigoDeep} /><path d="M92 240l14-36M170 240l-14-36" stroke={c.indigoDeep} strokeWidth="9" />
      <path d="M131 217l-17-9v18zM131 217l17-9v18z" fill={c.tomato} stroke={c.tomato} strokeWidth="4" /><circle cx="131" cy="217" r="5" fill={c.tomatoDeep} />
      <motion.g animate={{ rotate: mood === 'sorry' ? 7 : 0, y: mood === 'sorry' ? 5 : 0 }} transition={spring} style={{ transformOrigin: '50% 100%' }}>
        <circle cx="88" cy="120" r="12" fill={shade} />
        <rect x="88" y="62" width="88" height="112" rx="42" fill={skin} />
        <path d="M84 118c-10-46 12-76 50-76 34 0 52 22 44 60-6-14-14-20-22-22-20 6-42 4-54 10-6 6-6 16-8 28z" fill={c.ink} />
        <path d="M100 58c12-10 34-12 48-6" stroke="#4b3f86" strokeWidth="5" fill="none" />
        <Eyes left={122} right={156} y={114} />
        <motion.path d="M113 100q9-5 18-1" stroke={c.ink} strokeWidth="5.5" fill="none" animate={{ rotate: worried ? -14 : 0, y: worried ? 0 : -4 }} transition={spring} />
        <motion.path d="M148 99q9-4 17 1" stroke={c.ink} strokeWidth="5.5" fill="none" animate={{ rotate: worried ? 14 : 0, y: worried ? 0 : -4 }} transition={spring} />
        <path d="M141 116c7 8 8 14-1 16" stroke={shade} strokeWidth="5" fill="none" />
        <circle cx="108" cy="134" r="9" fill={c.tomato} opacity=".22" /><circle cx="166" cy="134" r="8" fill={c.tomato} opacity=".22" />
        {talking ? <ellipse className="art-talk" cx="140" cy="155" rx="11" ry="9" fill="#7c2318" /> : worried ? <path d="M129 157q11-7 22 0" stroke="#7c2318" strokeWidth="5" fill="none" /> : <path d="M126 150q14 17 28 0z" fill={c.white} stroke="#7c2318" strokeWidth="4" />}
        <path d="M140 137c-8-5-20-3-24 7 10 3 20 2 24-3 4 5 14 6 24 3-4-10-16-12-24-7z" fill={c.ink} />
      </motion.g>
      <Pose id={mood === 'happy' ? 'open' : 'clasped'}>
        {mood === 'happy' ? (
          <>
            <path d="M54 250c0 30 4 40 10 50" stroke={c.lilac} strokeWidth="4" fill="none" />
            <path d="M206 244c10 22 18 26 32 14" stroke={c.lilac} strokeWidth="42" fill="none" /><path d="M206 244c10 22 18 26 32 14" stroke={c.white} strokeWidth="36" fill="none" /><path d="M192 262c12 24 34 30 52 10" stroke={c.lilac} strokeWidth="4" fill="none" />
            <g transform="translate(240 236) rotate(20)"><circle r="15" fill={skin} /><path d="M-6-8l-5-15M2-10l1-17M10-6l7-13" stroke={skin} strokeWidth="8" /></g>
          </>
        ) : (
          <>
            <path d="M54 252c6 34 30 40 62 22M208 252c-6 34-30 40-62 22" stroke={c.white} strokeWidth="36" fill="none" /><path d="M58 280c14 18 36 14 56 6M204 280c-14 18-36 14-56 6" stroke={c.lilac} strokeWidth="4" fill="none" />
            <path d="M116 276c-4-18 6-32 16-34 10 2 20 16 16 34-6 10-26 10-32 0z" fill={skin} /><path d="M132 244v34M123 258c4 4 6 6 9 6M141 258c-4 4-6 6-9 6" stroke={shade} strokeWidth="4" fill="none" />
          </>
        )}
      </Pose>
    </svg>
  );
}

export function Guest({ mood, talking }: PersonProps) {
  const skin = '#f4c3a0';
  const shade = '#e0a17a';
  const hair = '#8c3d1f';
  const upset = mood === 'upset';
  const happy = mood === 'happy';
  return (
    <svg className="art" viewBox="0 0 260 300" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
      <path d="M74 104c0-50 26-72 60-72 38 0 62 26 60 76-2 34 14 60 2 92-10 26-116 26-128 0-10-28 6-60 6-96z" fill={hair} />
      <path d="M38 300c0-64 34-96 92-96s92 32 92 96z" fill={c.butter} />
      <g fill={c.white}>{[[78, 244], [104, 270], [156, 270], [184, 244], [72, 284], [130, 246], [190, 284]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="5" />)}</g>
      <path d="M110 160h38v42c-6 18-32 18-38 0z" fill={shade} /><path d="M104 202c8 26 42 26 50 0" stroke={c.butterDeep} strokeWidth="5" fill="none" />
      <motion.g animate={{ rotate: upset ? 5 : happy ? -5 : 0 }} transition={spring} style={{ transformOrigin: '50% 100%' }}>
        <rect x="84" y="62" width="86" height="112" rx="42" fill={skin} />
        <path d="M80 124c-8-50 14-80 52-80 40 0 56 32 46 82-6-20-8-34-26-46-14 14-44 20-60 18-6 8-8 14-12 26z" fill={hair} /><path d="M110 58c12-8 32-8 42 2" stroke="#b9603a" strokeWidth="5" fill="none" />
        <Eyes left={104} right={138} y={118} />
        <motion.path d="M94 104q9-5 18-1" stroke={hair} strokeWidth="5" fill="none" animate={{ rotate: upset ? 20 : happy ? -4 : -10, y: upset ? 3 : happy ? -5 : 0 }} transition={spring} />
        <motion.path d="M130 103q9-4 18 1" stroke={hair} strokeWidth="5" fill="none" animate={{ rotate: upset ? -20 : happy ? 4 : 10, y: upset ? 3 : happy ? -5 : 0 }} transition={spring} />
        <path d="M120 120c-7 8-7 13 1 15" stroke={shade} strokeWidth="5" fill="none" />
        <circle cx="96" cy="138" r="9" fill={c.tomato} opacity={upset ? 0.45 : 0.22} /><circle cx="150" cy="138" r="9" fill={c.tomato} opacity={upset ? 0.45 : 0.22} />
        {talking ? <ellipse className="art-talk" cx="121" cy="153" rx="11" ry="9" fill="#8a1f2a" /> : happy ? <path d="M107 147q14 18 28 0z" fill={c.white} stroke="#8a1f2a" strokeWidth="4" /> : <path d={upset ? 'M109 158q12-11 25 0' : 'M111 154h20'} stroke="#8a1f2a" strokeWidth="5" fill="none" />}
        <circle cx="170" cy="146" r="5" fill={c.indigo} />
      </motion.g>
      <Pose id={mood}>
        {upset && (
          <>
            <path d="M58 256c8 36 60 28 98 14" stroke={c.butterDeep} strokeWidth="42" fill="none" /><path d="M58 256c8 36 60 28 98 14" stroke={c.butter} strokeWidth="36" fill="none" /><path d="M204 256c-6 40-62 34-100 18" stroke={c.butterDeep} strokeWidth="42" fill="none" /><path d="M204 256c-6 40-62 34-100 18" stroke="#ffd56e" strokeWidth="36" fill="none" /><path d="M196 284c-20 16-60 10-92-4" stroke={c.butterDeep} strokeWidth="4" fill="none" />
            <circle cx="92" cy="266" r="15" fill={skin} /><path d="M84 256l-10-7M80 264H68" stroke={skin} strokeWidth="8" />
          </>
        )}
        {happy && (
          <>
            <path d="M54 250c-14 14-22 8-28-8" stroke={c.butter} strokeWidth="36" fill="none" /><path d="M206 250c2 26 0 36-4 50" stroke={c.butterDeep} strokeWidth="4" fill="none" />
            <motion.g animate={{ rotate: [0, -14, 10, -8, 0] }} transition={{ duration: 1.1 }} style={{ transformOrigin: '50% 100%' }}><path d="M12 214c-2-16 26-16 26 0s-24 18-26 0z" fill={skin} /><path d="M15 206l-4-19M24 203l0-22M33 206l5-18M12 218l-9-6" stroke={skin} strokeWidth="8" /></motion.g>
          </>
        )}
        {mood === 'sorry' && <path d="M56 252c0 26 4 38 10 48M204 252c0 26-4 38-10 48" stroke={c.butterDeep} strokeWidth="4" fill="none" />}
      </Pose>
    </svg>
  );
}
