import type { ReactNode } from 'react';
import type { NeighbourTopic, ReorderArt, VocabularyArt } from '../content/types.ts';
import './art.css';
import { c } from './palette.ts';

const Frame = ({ children }: { children: ReactNode }) => (
  <svg className="art" viewBox="0 0 240 180" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">{children}</svg>
);

/* ---------- Reusable parts ---------- */

const Plate = ({ rim = c.lilac }: { rim?: string }) => (
  <>
    <circle cx="120" cy="96" r="78" fill={c.ink} opacity=".14" />
    <circle cx="120" cy="90" r="78" fill={c.white} />
    <circle cx="120" cy="90" r="78" fill="none" stroke={rim} strokeWidth="5" />
    <circle cx="120" cy="90" r="56" fill={c.mist} />
  </>
);

const Leaf = ({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0c10-12 24-12 32-2-10 11-23 12-32 2z" fill={c.basil} />
    <path d="M3 0c9 0 17-1 24-2" stroke={c.basilDeep} strokeWidth="2" fill="none" />
  </g>
);

const Pasta = () => (
  <g>
    <g fill="none" stroke={c.butterDeep} strokeWidth="10">
      <ellipse cx="120" cy="92" rx="40" ry="34" />
      <path d="M86 96c10 26 52 32 68 4M92 70c18-18 50-14 60 8" />
    </g>
    <g fill="none" stroke={c.noodle} strokeWidth="6.5">
      <ellipse cx="120" cy="92" rx="40" ry="34" />
      <path d="M86 96c10 26 52 32 68 4M92 70c18-18 50-14 60 8M98 92c4-20 40-22 44 0s-32 20-32 4 20-12 20-2" />
    </g>
    <path d="M84 84c10-10 28-8 34 2l-6 14c-12 4-26 0-28-16z" fill={c.wood} />
    <path d="M89 86c8-6 18-5 23 1" stroke="#eab07c" strokeWidth="3.5" fill="none" />
    <path d="M128 98c12-8 26-4 30 6l-8 12c-12 2-22-4-22-18z" fill={c.wood} />
    <path d="M133 100c7-4 15-3 19 3" stroke="#eab07c" strokeWidth="3.5" fill="none" />
    <Leaf x={116} y={74} r={-24} />
    <Leaf x={106} y={112} r={14} s={0.8} />
  </g>
);

const Steam = ({ x, y, color = c.lilac }: { x: number; y: number; color?: string }) => (
  <g color={color}>
    <path className="art-steam" d={`M${x} ${y}c-8-10 8-16 0-28`} />
    <path className="art-steam" d={`M${x + 20} ${y - 4}c-8-10 8-16 0-28`} />
    <path className="art-steam" d={`M${x + 40} ${y}c-8-10 8-16 0-28`} />
  </g>
);

const Flake = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g className="art-snow" stroke={c.ice} strokeWidth="4" fill="none">
      <path d="M0-13v26M-11-6.500l22 13M-11 6.500l22-13" />
    </g>
  </g>
);

const Chilli = ({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <path d="M0 0c14-2 18 8 32 26 4 6 2 10-4 8C10 28-4 16 0 0z" fill={c.tomato} />
    <path d="M6 6c6 2 9 8 14 14" stroke="#ff9d8d" strokeWidth="3" fill="none" />
    <path d="M1 3c-3-4-3-8-7-10" stroke={c.basil} strokeWidth="5" fill="none" />
  </g>
);

const Steak = ({ meat, edge, grill, middle }: { meat: string; edge: string; grill: string; middle?: string }) => (
  <g>
    <path d="M76 92c-2-26 22-40 48-38 30 2 48 20 44 42-4 24-28 34-50 30-22-4-40-12-42-34z" fill={edge} />
    <path d="M83 91c-1-20 19-31 41-30 25 2 40 16 37 34-4 19-24 27-42 24-19-3-34-10-36-28z" fill={meat} />
    {middle && <path d="M100 92c0-10 12-16 25-15 14 1 21 9 19 18-2 10-12 14-22 12-12-2-22-6-22-15z" fill={middle} />}
    <path d="M96 84l24-14M106 100l38-22M124 110l28-16" stroke={grill} strokeWidth="5.5" />
  </g>
);

const Paper = ({ children }: { children: ReactNode }) => (
  <>
    <path d="M70 26h108v136l-9-8-9 8-9-8-9 8-9-8-9 8-9-8-9 8-9-8-9 8-9-8-9 8z" fill={c.ink} opacity=".13" />
    <path d="M66 18h108v136l-9-8-9 8-9-8-9 8-9-8-9 8-9-8-9 8-9-8-9 8-9-8-9 8z" fill={c.white} />
    {children}
  </>
);

const Glass = ({ x = 0, y = 0 }: { x?: number; y?: number }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M58-22 44 8" stroke={c.tomato} strokeWidth="7" />
    <path d="M12 0h52l-6 78a7 7 0 0 1-7 6H25a7 7 0 0 1-7-6z" fill="#d6f0ff" />
    <path d="M14 24h48l-4 54a7 7 0 0 1-7 6H25a7 7 0 0 1-7-6z" fill={c.ice} />
    <rect x="22" y="30" width="16" height="16" rx="3" fill="#eaf8ff" transform="rotate(-12 30 38)" />
    <rect x="38" y="42" width="14" height="14" rx="3" fill="#eaf8ff" transform="rotate(16 45 49)" />
    <circle cx="14" cy="4" r="14" fill={c.butter} />
    <path d="M14-6v20M4 4h20" stroke="#fff3cf" strokeWidth="3" />
  </g>
);

const ReceiptLines = ({ rows }: { rows: number[] }) => (
  <>{rows.map((y) => <path key={y} d={`M82 ${y}h42M146 ${y}h14`} stroke={c.lilac} strokeWidth="6" />)}</>
);

/* ---------- Vocabulary ---------- */

export const vocabularyArt: Record<VocabularyArt, ReactNode> = {
  undercooked: (
    <Frame>
      <Plate />
      <g transform="rotate(-14 112 92)">
        <g stroke={c.butterDeep} fill={c.butterDeep}><path d="M148 92h30" strokeWidth="17" /><circle cx="181" cy="86" r="10" stroke="none" /><circle cx="181" cy="98" r="10" stroke="none" /></g>
        <g stroke="#fff1d6" fill="#fff1d6"><path d="M148 92h30" strokeWidth="11" /><circle cx="181" cy="86" r="7" stroke="none" /><circle cx="181" cy="98" r="7" stroke="none" /></g>
        <path d="M64 92c0-26 24-38 48-34 22 4 30 18 44 28 6 4 6 10 0 14-14 8-24 22-46 26-24 4-46-10-46-34z" fill={c.wood} />
        <path d="M76 74c8-8 20-10 30-8" stroke="#eab07c" strokeWidth="6" fill="none" />
        <path d="M68 104c8 18 26 26 44 22 12-2 20-8 27-14-10-16-18-20-32-18-16 2-24 12-39 10z" fill="#ffc7c0" />
        <path d="M82 110c8 10 20 13 31 11 7-1 12-4 16-7-8-10-14-11-23-10-10 1-14 6-24 6z" fill={c.pink} />
      </g>
      <g className="art-bob">
        <rect x="186" y="28" width="20" height="78" rx="10" fill={c.white} stroke={c.ink} strokeWidth="4" />
        <circle cx="196" cy="112" r="16" fill={c.ice} stroke={c.ink} strokeWidth="4" /><path d="M196 112V88" stroke={c.ice} strokeWidth="8" />
        <path d="M206 48h8M206 62h8M206 76h8" stroke={c.ink} strokeWidth="4" />
      </g>
    </Frame>
  ),
  dish: <Frame><Plate rim={c.indigo} /><Pasta /><Steam x={100} y={40} /></Frame>,
  kitchen: (
    <Frame>
      <path d="M62 0h116l-18 34H80z" fill={c.indigoDeep} /><path d="M74 34h92v8H74z" fill={c.butter} />
      <g className="art-sway"><path d="M30 14v32" stroke={c.ink} strokeWidth="5" /><path d="M20 46h20v20a10 10 0 0 1-20 0z" fill={c.tomato} /></g>
      <g className="art-sway"><path d="M208 14v28" stroke={c.ink} strokeWidth="5" /><circle cx="208" cy="56" r="15" fill={c.butter} /></g>
      <path d="M8 14h48M184 14h48" stroke={c.wood} strokeWidth="6" />
      <Steam x={100} y={76} color={c.white} />
      <rect x="34" y="124" width="172" height="56" rx="8" fill={c.ink} /><rect x="60" y="140" width="120" height="40" rx="6" fill="#3a2f72" />
      <path className="art-flicker" d="M70 172c-4-10 6-14 6-22 8 8 14 14 8 22z" fill={c.butter} /><path className="art-flicker" d="M112 172c-4-10 6-14 6-22 8 8 14 14 8 22z" fill={c.tomato} /><path className="art-flicker" d="M154 172c-4-10 6-14 6-22 8 8 14 14 8 22z" fill={c.butter} />
      <path d="M82 84h76v32a10 10 0 0 1-10 10H92a10 10 0 0 1-10-10z" fill={c.tomato} /><path d="M70 96h12M158 96h12" stroke={c.tomatoDeep} strokeWidth="9" />
      <rect x="78" y="78" width="84" height="10" rx="5" fill={c.tomatoDeep} />
    </Frame>
  ),
  chef: (
    <Frame>
      <path d="M58 180c0-34 24-48 62-48s62 14 62 48z" fill={c.white} /><path d="M120 140v40" stroke={c.lilac} strokeWidth="4" /><circle cx="107" cy="158" r="4" fill={c.ink} /><circle cx="133" cy="158" r="4" fill={c.ink} />
      <path d="M100 116h40v18c0 12-40 12-40 0z" fill="#8a4f32" /><path d="M94 132c16 14 36 14 52 0l-8 22-18-10-18 10z" fill={c.tomato} />
      <rect x="86" y="62" width="68" height="74" rx="32" fill="#a8643f" /><circle cx="85" cy="100" r="8" fill="#a8643f" /><circle cx="155" cy="100" r="8" fill="#a8643f" />
      <g className="art-blink" fill={c.ink}><circle cx="106" cy="94" r="4.5" /><circle cx="134" cy="94" r="4.5" /></g>
      <path d="M100 84c4-3 8-3 12-1M128 83c4-2 8-2 12 1" stroke={c.ink} strokeWidth="4" fill="none" />
      <path d="M106 112c8 12 20 12 28 0z" fill={c.white} /><path d="M120 96c4 4 4 8-1 9" stroke="#7a4026" strokeWidth="3.5" fill="none" />
      <g className="art-bob"><path d="M82 72V44c-20-4-18-32 4-32C92-4 116-6 122 6c12-12 34-4 34 10 20 2 20 26 2 28v28c-20-8-56-8-76 0z" fill={c.white} /><path d="M82 60c20-8 56-8 76 0v12c-20-8-56-8-76 0z" fill={c.lilac} /><path d="M106 46V30M134 46V30" stroke={c.lilac} strokeWidth="4" /></g>
    </Frame>
  ),
  patience: (
    <Frame>
      <g className="art-ring">
        <path d="M84 28c0 40 26 44 26 62s-26 22-26 62h72c0-40-26-44-26-62s26-22 26-62z" fill={c.white} />
        <path d="M92 46h56c-2 26-26 32-28 44-2-12-26-18-28-44z" fill={c.butter} /><path d="M88 150c2-22 16-26 32-26s30 4 32 26z" fill={c.butter} />
        <path d="M120 88v42" stroke={c.butter} strokeWidth="5" strokeDasharray="6 7"><animate attributeName="stroke-dashoffset" from="13" to="0" dur=".5s" repeatCount="indefinite" /></path>
        <path d="M84 28c0 40 26 44 26 62s-26 22-26 62M156 28c0 40-26 44-26 62s26 22 26 62" fill="none" stroke={c.lilac} strokeWidth="5" />
        <rect x="72" y="16" width="96" height="15" rx="7" fill={c.indigo} /><rect x="72" y="149" width="96" height="15" rx="7" fill={c.indigo} />
      </g>
      <path d="M190 128h34v14a14 14 0 0 1-14 14h-6a14 14 0 0 1-14-14z" fill={c.tomato} /><path d="M224 132c10 0 10 14-1 14" stroke={c.tomato} strokeWidth="5" fill="none" /><Steam x={198} y={120} />
    </Frame>
  ),
  offer: (
    <Frame>
      <g className="art-bob">
        <Glass x={82} y={26} />
        <ellipse cx="122" cy="116" rx="80" ry="11" fill={c.ink} opacity=".16" /><rect x="40" y="106" width="164" height="11" rx="5.5" fill={c.lilac} /><rect x="40" y="106" width="164" height="5" rx="2.5" fill={c.white} />
        <path d="M14 180c4-30 20-46 46-48l24-14h52c10 0 10 14 0 15l-26 3c20 0 38-2 54-8 10-3 14 8 6 13-24 15-50 22-80 22-14 0-22 6-26 17z" fill="#d99a6c" />
        <path d="M4 180c2-20 10-34 24-42l28 26-8 16z" fill={c.white} /><path d="M28 138l28 26" stroke={c.indigo} strokeWidth="6" />
      </g>
      <path className="art-wave" d="M212 60l14-8" stroke={c.tomato} strokeWidth="6" /><path className="art-wave" d="M214 78h16" stroke={c.tomato} strokeWidth="6" /><path className="art-wave" d="M204 44l8-14" stroke={c.tomato} strokeWidth="6" />
    </Frame>
  ),
  freeDrink: (
    <Frame>
      <ellipse cx="112" cy="156" rx="56" ry="9" fill={c.ink} opacity=".16" />
      <g transform="translate(56 34) scale(1.42)"><Glass /></g>
      <g className="art-sway"><path d="M146 66l22 6" stroke={c.ink} strokeWidth="3.5" /><path d="M166 58h50a6 6 0 0 1 6 6v36a6 6 0 0 1-6 6h-50l-14-18V76z" fill={c.basil} /><circle cx="164" cy="82" r="4.5" fill={c.white} /><text x="195" y="91" textAnchor="middle" fontFamily="var(--font-display)" fontSize="25" fill={c.white}>$0</text></g>
    </Frame>
  ),
  bill: (
    <Frame>
      <Paper>
        <circle cx="120" cy="40" r="11" fill={c.indigo} /><path d="M114 40h12" stroke={c.white} strokeWidth="4" />
        <ReceiptLines rows={[66, 82, 98]} /><path d="M82 112h78" stroke={c.ink} strokeWidth="3" strokeDasharray="5 7" />
        <text x="82" y="135" fontFamily="var(--font-receipt)" fontWeight="500" fontSize="14" fill={c.ink}>TOTAL</text><text x="162" y="135" textAnchor="end" fontFamily="var(--font-receipt)" fontWeight="500" fontSize="14" fill={c.ink}>$24</text>
      </Paper>
      <g className="art-bob"><circle cx="190" cy="126" r="22" fill={c.butter} stroke={c.butterDeep} strokeWidth="5" /><text x="190" y="135" textAnchor="middle" fontFamily="var(--font-display)" fontSize="25" fill="#7a4c00">$</text></g>
    </Frame>
  ),
  removeBill: (
    <Frame>
      <Paper>
        <ReceiptLines rows={[46, 126]} />
        <rect x="76" y="66" width="90" height="38" rx="7" fill="#ffe3dd" />
        <text x="82" y="91" fontFamily="var(--font-receipt)" fontWeight="500" fontSize="16" fill={c.ink}>Pasta</text><text x="161" y="91" textAnchor="end" fontFamily="var(--font-receipt)" fontWeight="500" fontSize="16" fill={c.ink}>$14</text>
        <path className="art-strike" pathLength="100" d="M74 90c30-8 62-8 96-6" stroke={c.tomato} strokeWidth="6" fill="none" />
      </Paper>
      <g className="art-bob"><circle cx="190" cy="46" r="23" fill={c.basil} /><path d="M179 46h22" stroke={c.white} strokeWidth="7" /></g>
    </Frame>
  ),
  makeSure: (
    <Frame>
      <Plate /><Pasta />
      <g className="art-scan">
        <path d="M152 124l32 34" stroke={c.ink} strokeWidth="15" /><path d="M152 124l32 34" stroke={c.wood} strokeWidth="8" />
        <circle cx="128" cy="96" r="38" fill="#fff" opacity=".6" /><circle cx="128" cy="96" r="38" fill="none" stroke={c.ink} strokeWidth="8" />
        <path d="M111 97l12 13 23-27" stroke={c.basil} strokeWidth="10" fill="none" />
      </g>
    </Frame>
  ),
};

/* ---------- Reorder activity ---------- */

export const reorderArt: Record<ReorderArt, ReactNode> = {
  spicyDish: (
    <Frame>
      <path className="art-flicker" d="M82 82c-12-26 14-34 12-64 22 16 30 42 20 64z" fill={c.tomato} /><path className="art-flicker" d="M124 82c-10-20 12-26 12-52 20 14 26 36 16 52z" fill={c.butter} />
      <path d="M40 84h160c0 48-32 76-80 76S40 132 40 84z" fill={c.indigo} /><path d="M54 104h132" stroke={c.white} strokeWidth="5" strokeDasharray="2 14" /><ellipse cx="120" cy="84" rx="80" ry="15" fill={c.tomatoDeep} />
      <Chilli x={82} y={66} r={-12} s={0.9} /><Chilli x={138} y={62} r={40} s={0.9} />
    </Frame>
  ),
  mistake: (
    <Frame>
      <Paper><ReceiptLines rows={[46, 62]} /><text x="120" y="130" textAnchor="middle" fontFamily="var(--font-display)" fontSize="66" fill={c.tomato}>?</text></Paper>
      <g className="art-ring"><path d="M178 116h48a24 24 0 0 0-48 0z" fill={c.butter} /><circle cx="202" cy="88" r="5" fill={c.butterDeep} /><rect x="170" y="117" width="64" height="9" rx="4.5" fill={c.indigo} /></g>
    </Frame>
  ),
  sandwich: (
    <Frame>
      <ellipse cx="120" cy="154" rx="86" ry="11" fill={c.lilac} />
      <path d="M44 126h152v10a14 14 0 0 1-14 14H58a14 14 0 0 1-14-14z" fill={c.wood} />
      <path d="M38 116c14-10 26 8 40 0s26 8 42 0 26 8 40 0 28 6 42 0v12H38z" fill={c.basil} />
      <rect x="44" y="98" width="152" height="17" rx="8" fill="#eab07c" /><path d="M56 98l24 16h20z" fill={c.butter} />
      <path d="M50 90h140" stroke={c.tomato} strokeWidth="12" /><path d="M44 82c0-34 32-48 76-48s76 14 76 48z" fill={c.wood} />
      <path d="M84 56l6-3M112 48h7M142 54l6 3M100 68l6-2M130 67h6M162 70l5 3" stroke="#fff3cf" strokeWidth="5" />
      <g className="art-bob"><Chilli x={106} y={-2} r={14} s={1.1} /></g>
    </Frame>
  ),
  cold: <Frame><Plate rim={c.ice} /><Pasta /><Flake x={52} y={34} s={1.2} /><Flake x={190} y={50} /><Flake x={120} y={42} s={1.3} /><Flake x={168} y={120} s={1.1} /><Flake x={70} y={110} /></Frame>,
  overcooked: <Frame><Plate /><Steak meat={c.char} edge="#120b14" grill="#5b4350" /><Leaf x={58} y={122} r={20} /><Steam x={98} y={52} color="#8d86a8" /></Frame>,
  undercooked: <Frame><Plate /><Steak meat="#e8485a" edge={c.crust} grill="#c42c41" middle={c.pink} /><Leaf x={58} y={122} r={20} /></Frame>,
  wrongOrder: (
    <Frame>
      <ellipse cx="120" cy="150" rx="96" ry="13" fill={c.ink} opacity=".14" /><rect x="26" y="136" width="188" height="13" rx="6.5" fill={c.lilac} />
      <path d="M58 118c18-24 62-28 88-6l24-14c-2 14-2 24 2 38l-26-12c-26 22-70 18-88-6z" fill={c.ice} /><circle cx="78" cy="115" r="4.5" fill={c.ink} /><path d="M96 104c6 8 6 18 0 26" stroke="#3b9fd6" strokeWidth="4" fill="none" />
      <g className="art-bob"><path d="M62 72a58 50 0 0 1 116 0z" fill={c.butter} transform="rotate(-8 120 72)" /><circle cx="112" cy="17" r="7" fill={c.butterDeep} /></g>
      <circle cx="196" cy="70" r="24" fill={c.tomato} /><path d="M187 61l18 18M205 61l-18 18" stroke={c.white} strokeWidth="7" />
    </Frame>
  ),
};

/* ---------- Warm-up ---------- */

const Icon = ({ children }: { children: ReactNode }) => (
  <svg className="art" viewBox="0 0 80 80" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round" fill="none">{children}</svg>
);

export const neighbourArt: Record<NeighbourTopic, ReactNode> = {
  music: <Icon><rect x="14" y="10" width="38" height="60" rx="8" fill={c.ink} /><circle cx="33" cy="50" r="13" fill={c.lilac} /><circle cx="33" cy="50" r="5" fill={c.tomato} /><circle cx="33" cy="24" r="7" fill={c.butter} /><path className="art-wave" d="M59 32c5 5 5 13 0 18" stroke={c.tomato} strokeWidth="5" /><path className="art-wave" d="M67 25c9 9 9 23 0 32" stroke={c.tomato} strokeWidth="5" /></Icon>,
  dog: <Icon><path d="M20 26c-10-2-14 14-10 28 8 2 12-6 12-12z" fill={c.crust} /><path d="M58 26c10-2 14 14 10 28-8 2-12-6-12-12z" fill={c.crust} /><path d="M18 34c0-14 9-20 21-20s21 6 21 20v14c0 12-9 20-21 20s-21-8-21-20z" fill={c.wood} /><path d="M28 48c0-6 5-9 11-9s11 3 11 9-5 17-11 17-11-11-11-17z" fill="#ffe9d2" /><circle cx="30" cy="33" r="3.5" fill={c.ink} /><circle cx="48" cy="33" r="3.5" fill={c.ink} /><ellipse cx="39" cy="43" rx="5" ry="3.5" fill={c.ink} /><ellipse className="art-talk" cx="39" cy="54" rx="6" ry="6" fill={c.tomato} /></Icon>,
  smell: <Icon><path d="M20 38h40l-5 30a5 5 0 0 1-5 4H30a5 5 0 0 1-5-4z" fill={c.ink} /><path d="M33 48l1 14M47 48l-1 14" stroke={c.lilac} strokeWidth="4" /><rect x="14" y="31" width="52" height="8" rx="4" fill={c.tomato} /><g color={c.basil}><path className="art-steam" d="M28 24c-6-7 6-10 0-18" /><path className="art-steam" d="M40 22c-6-7 6-10 0-18" /><path className="art-steam" d="M52 24c-6-7 6-10 0-18" /></g></Icon>,
  garage: <Icon><path d="M6 34 40 8l34 26v38H6z" fill={c.lilac} /><path d="M16 40h48v32H16z" fill={c.ink} /><path d="M20 50h40M20 60h40" stroke="#554a8f" strokeWidth="3" /><path d="M14 58l6-13a5 5 0 0 1 5-3h30a5 5 0 0 1 5 3l6 13v12a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3z" fill={c.tomato} /><path d="M22 56l4-8h28l4 8z" fill="#d6f0ff" /><circle cx="23" cy="64" r="3.5" fill={c.butter} /><circle cx="57" cy="64" r="3.5" fill={c.butter} /></Icon>,
  laundry: <Icon><g className="art-ring"><rect x="12" y="8" width="56" height="64" rx="9" fill={c.white} stroke={c.ink} strokeWidth="4" /><path d="M14 24h52" stroke={c.ink} strokeWidth="4" /><circle cx="22" cy="16" r="2.5" fill={c.tomato} /><circle cx="31" cy="16" r="2.5" fill={c.butter} /><circle cx="40" cy="48" r="17" fill={c.ice} stroke={c.ink} strokeWidth="4" /><g className="art-spin"><circle cx="40" cy="48" r="13" fill="none" /><path d="M29 48c6-8 16 8 22 0-1 8-6 12-11 12s-10-4-11-12z" fill={c.indigo} /></g></g></Icon>,
};
